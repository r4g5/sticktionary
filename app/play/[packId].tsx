import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  GestureResponderEvent,
  LayoutChangeEvent,
  Pressable,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BoardSurface } from '@/components/board-surface';
import { CountdownBar } from '@/components/countdown-bar';
import { StickerItem } from '@/components/sticker-item';
import { TapBurst, type TapBurstEvent } from '@/components/tap-burst';
import { getBoardTheme } from '@/data/boards';
import { getPackById } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { findTopHitSticker } from '@/engine/hitmask';
import { computeRoundMedal, getMedalTargets, MEDAL_META } from '@/engine/medals';
import { clampPileToBoard, generateStickerPile } from '@/engine/pile-layout';
import { maskWordInSentence } from '@/engine/sentence-cloze';
import { playCombo, playMiss, playPeel, playPickup, playWin } from '@/services/sounds';
import {
  hapticError,
  hapticImpact,
  hapticSuccess,
  hapticTap,
  playCallout,
  playPraise,
  speakWord,
  stopSpeaking,
} from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';
import type { GameMode, PlacedSticker, VocabWord } from '@/types/vocab';

const BLITZ_DURATION_SEC = 45;

const MODE_LABELS: { id: GameMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'classic', label: 'Classic', icon: 'layers-outline' },
  { id: 'blitz', label: 'Blitz', icon: 'timer-outline' },
  { id: 'listen', label: 'Listen', icon: 'ear-outline' },
  { id: 'rummage', label: 'Rummage', icon: 'hand-left-outline' },
  { id: 'context', label: 'Sentence', icon: 'chatbox-ellipses-outline' },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function PlayPileScreen() {
  const { packId, ghost } = useLocalSearchParams<{ packId: string; ghost?: string }>();
  const router = useRouter();
  const recordRoundResult = useProgressStore((s) => s.recordRoundResult);
  const recordStreakProgress = useProgressStore((s) => s.recordStreakProgress);
  const reviewWordSRS = useProgressStore((s) => s.reviewWordSRS);
  const incrementDailyStickers = useProgressStore((s) => s.incrementDailyStickers);
  const ghostModeUnlocked = useProgressStore((s) => s.ghostModeUnlocked ?? false);
  const unlockGhostMode = useProgressStore((s) => s.unlockGhostMode);
  const recordGhostClear = useProgressStore((s) => s.recordGhostClear);
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const activeBoard = useProgressStore((s) => s.activeBoard);
  const boardTheme = getBoardTheme(activeBoard);
  const pack = getPackById(packId ?? '');

  const [mode, setMode] = useState<GameMode>('classic');
  const [ghostMode, setGhostMode] = useState<boolean>(ghost === '1');
  const [ghostPeekSeq, setGhostPeekSeq] = useState(0);
  const [showModePicker, setShowModePicker] = useState(false);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);

  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [missesOnWord, setMissesOnWord] = useState(0);
  const [trickyWordIds, setTrickyWordIds] = useState<string[]>([]);
  const [blitzScore, setBlitzScore] = useState(0);
  const [revealedWord, setRevealedWord] = useState<string | null>(null);
  const [timeLeftSec, setTimeLeftSec] = useState(BLITZ_DURATION_SEC);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [roundFinished, setRoundFinished] = useState(false);

  const [wrongInstanceId, setWrongInstanceId] = useState<string | null>(null);
  const [draggingInstanceId, setDraggingInstanceId] = useState<string | null>(null);
  const [hintWordId, setHintWordId] = useState<string | null>(null);
  const [canSkip, setCanSkip] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [burst, setBurst] = useState<TapBurstEvent | null>(null);

  const startTimeRef = useRef<number>(Date.now());
  const dragStateRef = useRef<{
    instanceId: string;
    startX: number;
    startY: number;
    origCx: number;
    origCy: number;
    moved: boolean;
  } | null>(null);
  const maxZRef = useRef<number>(100);
  const collectedIdsRef = useRef<Set<string>>(new Set());
  const pendingTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const activeRoundKeyRef = useRef<string | null>(null);
  const currentTarget = queue[queueIndex] ?? null;

  const clearPendingTimers = useCallback(() => {
    for (const t of pendingTimersRef.current) clearTimeout(t);
    pendingTimersRef.current = [];
  }, []);

  const initRound = useCallback(
    (targetMode: GameMode, w: number, h: number) => {
      if (!pack || w < 100 || h < 100) return;
      clearPendingTimers();
      collectedIdsRef.current.clear();

      // Distinct pile density & layout per mode:
      // - classic: 1 exact sticker per word in a cohesive central mound that shrinks to 0
      // - listen: 1 exact sticker per word spread cleanly for audio-only recall
      // - blitz: dense 2x pile that continuously refills on a 45s timer
      // - rummage: deep 3x buried stack compressed tightly in the center
      const copies =
        pack.words.length >= 16
          ? 1
          : targetMode === 'rummage'
            ? 3
            : targetMode === 'blitz'
              ? 2
              : 1;

      const newPile = generateStickerPile(pack.words, w, h, {
        copiesPerWord: copies,
        style: useProgressStore.getState().activeStyle,
      });

      const compressFactor =
        targetMode === 'rummage' ? 0.56 : targetMode === 'classic' ? 0.78 : 1.0;

      const arrangedPile =
        compressFactor < 1
          ? newPile.map((s) => ({
              ...s,
              cx: w / 2 + (s.cx - w / 2) * compressFactor,
              cy: h / 2 + (s.cy - h / 2) * compressFactor,
            }))
          : newPile;

      maxZRef.current = arrangedPile.length + 10;
      const newQueue = shuffleArray(pack.words);

      setStickers(arrangedPile);
      setQueue(newQueue);
      setQueueIndex(0);
      setStreak(0);
      setBestStreak(0);
      setMistakes(0);
      setMissesOnWord(0);
      setTrickyWordIds([]);
      setBlitzScore(0);
      setRevealedWord(null);
      setTimeLeftSec(BLITZ_DURATION_SEC);
      setElapsedMs(0);
      setRoundFinished(false);
      setWrongInstanceId(null);
      setHintWordId(null);
      setFeedbackBanner(null);
      startTimeRef.current = Date.now();

      if (newQueue[0] && targetMode !== 'context') {
        speakWord(newQueue[0].word);
      }
    },
    [pack],
  );

  // Initialize pile once per (packId, mode) as soon as board dimensions are measured.
  // Never reset an active round if HUD height shifts slightly during play!
  useEffect(() => {
    if (!pack || boardSize.width <= 0 || boardSize.height <= 0) return;
    const roundKey = `${pack.id}::${mode}`;
    if (activeRoundKeyRef.current === roundKey) return;
    activeRoundKeyRef.current = roundKey;
    initRound(mode, boardSize.width, boardSize.height);
  }, [pack, mode, boardSize.width, boardSize.height, initRound]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
      stopSpeaking();
    };
  }, [clearPendingTimers]);

  // Timer loop (countdown for Blitz, elapsed stopwatch for Classic/Listen)
  useEffect(() => {
    if (roundFinished || stickers.length === 0) return;

    const interval = setInterval(() => {
      if (mode === 'blitz') {
        const elapsedSec = Math.floor((Date.now() - startTimeRef.current) / 1000);
        const remaining = Math.max(0, BLITZ_DURATION_SEC - elapsedSec);
        setTimeLeftSec(remaining);
        if (remaining <= 0) {
          setRoundFinished(true);
        }
      } else {
        setElapsedMs(Date.now() - startTimeRef.current);
      }
    }, 150);

    return () => clearInterval(interval);
  }, [mode, roundFinished, stickers.length]);

  const roundMedalResult = useMemo(() => {
    if (!pack) return { medal: 'bronze' as const, nextTip: null };
    return computeRoundMedal({
      mode,
      wordCount: pack.words.length,
      mistakes,
      elapsedMs,
      blitzScore,
    });
  }, [pack, mode, mistakes, elapsedMs, blitzScore]);

  // Persist results & play victory fanfare + studio praise whenever a round finishes
  useEffect(() => {
    if (!roundFinished || !pack) return;
    playWin();
    const praiseTimer = setTimeout(
      () => (ghostMode ? playCallout('ghost_win') : playPraise()),
      420,
    );
    pendingTimersRef.current.push(praiseTimer);
    hapticSuccess();
    const finalElapsed = Date.now() - startTimeRef.current;
    setElapsedMs(finalElapsed);

    const { medal } = computeRoundMedal({
      mode,
      wordCount: pack.words.length,
      mistakes,
      elapsedMs: finalElapsed,
      blitzScore,
    });
    const earnedStarsVal = medal === 'gold' ? 3 : medal === 'silver' ? 2 : 1;

    recordRoundResult({
      packId: pack.id,
      stars: earnedStarsVal,
      medal,
      timeMs: mode === 'blitz' ? undefined : finalElapsed,
      blitzScore: mode === 'blitz' ? blitzScore : undefined,
      streak: bestStreak,
      masteredWordIds: pack.words.map((w) => w.id),
    });
    if (ghostMode) {
      recordGhostClear(pack.id);
    } else if (
      !ghostModeUnlocked &&
      (pack.id === 'food-mega-pile' || useProgressStore.getState().getTotalStars() >= 30)
    ) {
      unlockGhostMode();
    }
  }, [roundFinished]);

  const earnedStars = useMemo(() => {
    if (mode === 'blitz') {
      if (blitzScore >= 16) return 3;
      if (blitzScore >= 9) return 2;
      return 1;
    }
    if (mistakes === 0) return 3;
    if (mistakes <= 2) return 2;
    return 1;
  }, [mode, blitzScore, mistakes]);

  // Reveal safety Skip button after 5s on the same target so players can never get stuck
  useEffect(() => {
    setCanSkip(false);
    if (roundFinished || !currentTarget) return;
    const t = setTimeout(() => setCanSkip(true), 5000);
    return () => clearTimeout(t);
  }, [roundFinished, currentTarget, queueIndex]);

  const handleSkipWord = () => {
    if (!currentTarget || roundFinished) return;
    hapticTap();
    setMissesOnWord(0);
    if (mode === 'blitz') {
      const remaining = stickers.filter((s) => !s.collected && s.wordId !== currentTarget.id);
      if (remaining.length > 0) {
        const nextWord = remaining[Math.floor(Math.random() * remaining.length)].word;
        setQueue([nextWord]);
        setQueueIndex(0);
        speakWord(nextWord.word);
      }
      return;
    }
    const remainingQueue = queue.slice(queueIndex + 1);
    if (remainingQueue.length > 0) {
      const updated = [...queue.slice(0, queueIndex), ...remainingQueue, currentTarget];
      setQueue(updated);
      setRevealedWord(null);
      if (mode !== 'context') {
        speakWord(updated[queueIndex].word);
      }
    } else {
      maxZRef.current += 1;
      const topZ = maxZRef.current;
      setStickers((prev) =>
        prev.map((s) => (s.wordId === currentTarget.id && !s.collected ? { ...s, zIndex: topZ } : s)),
      );
      setHintWordId(null);
      requestAnimationFrame(() => setHintWordId(currentTarget.id));
      speakWord(currentTarget.word);
    }
  };

  const handleBoardLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (Math.abs(width - boardSize.width) > 4 || Math.abs(height - boardSize.height) > 4) {
      setBoardSize({ width, height });
      setStickers((prev) => (prev.length > 0 ? clampPileToBoard(prev, width, height) : prev));
    }
  };

  const handleBoardPressAt = (locationX: number, locationY: number) => {
    if (roundFinished || !currentTarget || !pack) return;
    const hit = findTopHitSticker(stickers, locationX, locationY);
    if (!hit || collectedIdsRef.current.has(hit.instanceId)) return;

    if (hit.wordId === currentTarget.id) {
      collectedIdsRef.current.add(hit.instanceId);
      // Correct hit! Peel off ALL matching copies (or just the tapped copy in Blitz)
      reviewWordSRS(currentTarget.id, missesOnWord > 0 ? 'hard' : 'good');
      incrementDailyStickers(1);
      hapticImpact();
      setHintWordId(null);
      setMissesOnWord(0);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      recordStreakProgress(nextStreak);
      if (nextStreak >= 3) {
        playCombo(nextStreak);
        hapticSuccess();
      } else {
        playPeel();
      }
      setFeedbackBanner(nextStreak >= 3 ? `Nice! ${nextStreak}x Streak` : 'Nice!');
      setBurst({
        id: Date.now(),
        x: locationX,
        y: locationY,
        kind: 'hit',
        label: nextStreak >= 3 ? `🔥 ${nextStreak}x!` : '+1',
      });

      if (mode === 'blitz') {
        const pointsEarned = nextStreak >= 5 ? 30 : nextStreak >= 3 ? 20 : 10;
        const nextScore = blitzScore + pointsEarned;
        setBlitzScore(nextScore);
        setBurst({
          id: Date.now(),
          x: locationX,
          y: locationY,
          kind: 'hit',
          label: `+${pointsEarned}`,
        });

        // Peel just the tapped sticker; refill pile if running low
        const remainingActive = stickers.filter(
          (s) => !s.collected && s.instanceId !== hit.instanceId,
        );

        if (remainingActive.length <= 5) {
          collectedIdsRef.current.clear();
          const freshPile = generateStickerPile(
            pack.words,
            boardSize.width,
            boardSize.height,
            { copiesPerWord: pack.words.length >= 16 ? 1 : 2, style: useProgressStore.getState().activeStyle },
          );
          setStickers(freshPile);
          const nextWord = pack.words[Math.floor(Math.random() * pack.words.length)];
          setQueue([nextWord]);
          setQueueIndex(0);
          speakWord(nextWord.word);
        } else {
          setStickers((prev) =>
            prev.map((s) =>
              s.instanceId === hit.instanceId ? { ...s, collected: true } : s,
            ),
          );
          const remainingWordIds = Array.from(new Set(remainingActive.map((s) => s.wordId)));
          const pickId =
            remainingWordIds[Math.floor(Math.random() * remainingWordIds.length)];
          const nextWord = pack.words.find((w) => w.id === pickId) ?? pack.words[0];
          setQueue([nextWord]);
          setQueueIndex(0);
          speakWord(nextWord.word);
        }
      } else {
        // Classic, Listen & Rummage: peel the found word so the mound shrinks to 0
        if (mode === 'listen') {
          setRevealedWord(currentTarget.word);
        }
        setStickers((prev) =>
          prev.map((s) =>
            s.wordId === currentTarget.id ? { ...s, collected: true } : s,
          ),
        );

        const nextIdx = queueIndex + 1;
        if (nextIdx >= queue.length) {
          setRoundFinished(true);
        } else {
          setQueueIndex(nextIdx);
          const nextTimer = setTimeout(() => {
            setRevealedWord(null);
            if (mode !== 'context') {
              speakWord(queue[nextIdx].word);
            }
          }, mode === 'listen' ? 520 : 220);
          pendingTimersRef.current.push(nextTimer);
        }
      }
    } else {
      // Wrong sticker tapped
      reviewWordSRS(currentTarget.id, 'again');
      playMiss();
      hapticError();
      setStreak(0);
      setMistakes((m) => m + 1);
      setTrickyWordIds((prev) =>
        prev.includes(currentTarget.id) ? prev : [...prev, currentTarget.id],
      );
      const nextMissesOnWord = missesOnWord + 1;
      setMissesOnWord(nextMissesOnWord);
      setWrongInstanceId(null);
      requestAnimationFrame(() => setWrongInstanceId(hit.instanceId));
      if (ghostMode) {
        setGhostPeekSeq((n) => n + 1);
      }
      setFeedbackBanner(`That's ${hit.word.word}!`);
      setBurst({
        id: Date.now(),
        x: locationX,
        y: locationY,
        kind: 'miss',
        label: `That's ${hit.word.word}!`,
      });
      // Smart auto-hint after 2 consecutive misses on the same word
      if (nextMissesOnWord >= 2) {
        setHintWordId(null);
        requestAnimationFrame(() => setHintWordId(currentTarget.id));
        speakWord(currentTarget.word, 0.76);
      }
    }
  };

  const handleBoardResponderGrant = (e: GestureResponderEvent) => {
    if (roundFinished) return;
    const { locationX, locationY } = e.nativeEvent;
    if (mode !== 'rummage') {
      handleBoardPressAt(locationX, locationY);
      return;
    }
    const hit = findTopHitSticker(stickers, locationX, locationY);
    if (!hit) return;
    maxZRef.current += 1;
    const bumpedZ = maxZRef.current;
    dragStateRef.current = {
      instanceId: hit.instanceId,
      startX: locationX,
      startY: locationY,
      origCx: hit.cx,
      origCy: hit.cy,
      moved: false,
    };
    setStickers((prev) =>
      prev.map((s) => (s.instanceId === hit.instanceId ? { ...s, zIndex: bumpedZ } : s)),
    );
  };

  const handleBoardResponderMove = (e: GestureResponderEvent) => {
    const drag = dragStateRef.current;
    if (!drag || mode !== 'rummage') return;
    const { locationX, locationY } = e.nativeEvent;
    const dx = locationX - drag.startX;
    const dy = locationY - drag.startY;
    if (!drag.moved && Math.hypot(dx, dy) > 9) {
      drag.moved = true;
      setDraggingInstanceId(drag.instanceId);
      playPickup();
      hapticTap();
    }
    if (drag.moved) {
      const nextCx = Math.max(40, Math.min(boardSize.width - 40, drag.origCx + dx));
      const nextCy = Math.max(40, Math.min(boardSize.height - 40, drag.origCy + dy));
      setStickers((prev) =>
        prev.map((s) =>
          s.instanceId === drag.instanceId ? { ...s, cx: nextCx, cy: nextCy } : s,
        ),
      );
    }
  };

  const handleBoardResponderRelease = (e: GestureResponderEvent) => {
    const drag = dragStateRef.current;
    dragStateRef.current = null;
    setDraggingInstanceId(null);
    if (!drag || mode !== 'rummage') return;
    if (!drag.moved) {
      const { locationX, locationY } = e.nativeEvent;
      handleBoardPressAt(locationX, locationY);
    }
  };

  const handleHint = () => {
    if (!currentTarget || roundFinished) return;
    hapticTap();
    setHintWordId(null);
    requestAnimationFrame(() => setHintWordId(currentTarget.id));
    if (ghostMode) {
      setGhostPeekSeq((n) => n + 1);
    }
    speakWord(currentTarget.word);
  };

  if (!pack) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.inkMuted }}>Pack not found.</Text>
      </View>
    );
  }

  const activeModeMeta = MODE_LABELS.find((m) => m.id === mode) ?? MODE_LABELS[0];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: pack.title,
          headerRight: () => (
            <Pressable
              onPress={() => {
                hapticTap();
                setShowModePicker((v) => !v);
              }}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: showModePicker ? COLORS.coralSoft : COLORS.card,
                borderWidth: 1.5,
                borderColor: showModePicker ? COLORS.coral : COLORS.cardBorder,
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 999,
                opacity: pressed ? 0.8 : 1,
              })}
            >
              <Ionicons name={activeModeMeta.icon} size={14} color={COLORS.coral} />
              <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.ink }}>
                {ghostMode ? `👻 ${activeModeMeta.label}` : activeModeMeta.label}
              </Text>
              <Ionicons
                name={showModePicker ? 'chevron-up' : 'chevron-down'}
                size={13}
                color={COLORS.inkMuted}
              />
            </Pressable>
          ),
        }}
      />

      <View style={{ flex: 1, paddingHorizontal: 14, paddingBottom: 10, gap: 8 }}>
        {/* Collapsible Mode Switcher (floats over content so board height never shifts) */}
        {showModePicker && (
          <View
            style={{
              position: 'absolute',
              top: 4,
              left: 14,
              right: 14,
              zIndex: 900,
              backgroundColor: '#EFE7D8',
              borderRadius: 16,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: COLORS.cardBorder,
              padding: 6,
              gap: 6,
              boxShadow: '0 8px 20px rgba(30, 36, 48, 0.16)',
            }}
          >
            <View style={{ flexDirection: 'row', gap: 4 }}>
              {MODE_LABELS.map((m) => {
                const active = mode === m.id;
                return (
                  <Pressable
                    key={m.id}
                    onPress={() => {
                      hapticTap();
                      setMode(m.id);
                      setShowModePicker(false);
                    }}
                    style={{
                      flex: 1,
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 4,
                      paddingVertical: 8,
                      borderRadius: 12,
                      borderCurve: 'continuous',
                      backgroundColor: active ? COLORS.card : 'transparent',
                      boxShadow: active ? '0 2px 6px rgba(0,0,0,0.08)' : 'none',
                    }}
                  >
                    <Ionicons
                      name={m.icon}
                      size={14}
                      color={active ? COLORS.coral : COLORS.inkMuted}
                    />
                    <Text
                      style={{
                        fontSize: 11.5,
                        fontWeight: active ? '800' : '600',
                        color: active ? COLORS.ink : COLORS.inkMuted,
                      }}
                    >
                      {m.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Secret Ghost Mode Toggle Row */}
            <Pressable
              onPress={() => {
                hapticTap();
                if (!ghostModeUnlocked) {
                  Alert.alert(
                    '👻 Secret Ghost Mode',
                    'Earn 30★ (or clear World 6) to unlock Ghost Mode — stickers fade to pure white vinyl blanks over 3 seconds!',
                  );
                  return;
                }
                const next = !ghostMode;
                setGhostMode(next);
                setShowModePicker(false);
                if (next) {
                  playCallout('ghost_start');
                }
                if (boardSize.width > 0 && boardSize.height > 0) {
                  initRound(mode, boardSize.width, boardSize.height);
                }
              }}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                backgroundColor: ghostMode ? '#4C1D95' : COLORS.card,
                borderRadius: 12,
                paddingHorizontal: 12,
                paddingVertical: 8,
                borderWidth: 1.5,
                borderColor: ghostMode ? '#A78BFA' : COLORS.cardBorder,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Text style={{ fontSize: 14 }}>👻</Text>
                <Text
                  style={{
                    fontSize: 12.5,
                    fontWeight: '900',
                    color: ghostMode ? '#F5F3FF' : COLORS.ink,
                  }}
                >
                  {ghostModeUnlocked
                    ? ghostMode
                      ? 'Ghost Mode ON (3s White Fade)'
                      : 'Enable Ghost Mode (3s White Fade)'
                    : 'Secret Mode: ??? (Unlock at 30★)'}
                </Text>
              </View>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '900',
                  color: ghostMode ? '#DDD6FE' : COLORS.inkMuted,
                }}
              >
                {ghostModeUnlocked ? (ghostMode ? 'ON' : 'OFF') : '🔒'}
              </Text>
            </Pressable>
          </View>
        )}

        {/* Compact Label-Maker Prompt & HUD Strip */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 20,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            paddingHorizontal: 14,
            paddingVertical: 10,
            gap: 6,
            boxShadow: '0 4px 12px rgba(30, 36, 48, 0.06)',
          }}
        >
          {/* Top HUD row */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <View
                style={{
                  backgroundColor: mode === 'blitz' && timeLeftSec <= 10 ? COLORS.dangerSoft : COLORS.paper,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                  borderRadius: 999,
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: '800',
                    color: mode === 'blitz' && timeLeftSec <= 10 ? COLORS.danger : COLORS.ink,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {mode === 'blitz'
                    ? `${timeLeftSec}s`
                    : `${(elapsedMs / 1000).toFixed(1)}s`}
                </Text>
              </View>

              <Text
                style={{
                  fontSize: 13,
                  fontWeight: '700',
                  color: COLORS.inkMuted,
                  fontVariant: ['tabular-nums'],
                }}
              >
                {mode === 'blitz'
                  ? `Score: ${blitzScore}`
                  : `${Math.max(0, queue.length - queueIndex)} left`}
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              {streak >= 2 && (
                <View
                  style={{
                    backgroundColor: COLORS.goldSoft,
                    paddingHorizontal: 9,
                    paddingVertical: 3,
                    borderRadius: 999,
                  }}
                >
                  <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.gold }}>
                    🔥 {streak}x
                  </Text>
                </View>
              )}

              <Pressable
                onPress={handleHint}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 4,
                  backgroundColor: COLORS.indigoSoft,
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 999,
                  opacity: pressed ? 0.75 : 1,
                })}
              >
                <Ionicons name="bulb-outline" size={14} color={COLORS.indigo} />
                <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.indigo }}>
                  Hint
                </Text>
              </Pressable>
            </View>
          </View>

          {mode === 'blitz' ? (
            <View style={{ gap: 6 }}>
              <CountdownBar remainingSec={timeLeftSec} totalSec={BLITZ_DURATION_SEC} />
              {(() => {
                const { blitzSilver, blitzGold } = getMedalTargets(pack.words.length);
                const pct = Math.min(100, Math.round((blitzScore / blitzGold) * 100));
                const paceLabel =
                  blitzScore >= blitzGold
                    ? '🥇 Gold Unlocked!'
                    : blitzScore >= blitzSilver
                      ? `🥈 Silver • ${blitzGold - blitzScore} pts to 🥇`
                      : `🥉 Bronze • ${blitzSilver - blitzScore} pts to 🥈`;
                const barColor =
                  blitzScore >= blitzGold ? '#F59E0B' : blitzScore >= blitzSilver ? '#64748B' : '#EA580C';
                return (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <View
                      style={{
                        flex: 1,
                        height: 5,
                        borderRadius: 999,
                        backgroundColor: COLORS.paper,
                        overflow: 'hidden',
                      }}
                    >
                      <View
                        style={{
                          width: `${pct}%`,
                          height: '100%',
                          borderRadius: 999,
                          backgroundColor: barColor,
                        }}
                      />
                    </View>
                    <Text
                      style={{
                        fontSize: 10.5,
                        fontWeight: '800',
                        color: COLORS.inkMuted,
                        fontVariant: ['tabular-nums'],
                      }}
                    >
                      {paceLabel}
                    </Text>
                  </View>
                );
              })()}
            </View>
          ) : (
            (() => {
              const { goldSec, silverSec } = getMedalTargets(Math.max(1, queue.length || pack.words.length));
              const elapsedSec = elapsedMs / 1000;
              const onGold = mistakes === 0 && elapsedSec <= goldSec;
              const onSilver = !onGold && mistakes <= 1 && elapsedSec <= silverSec;
              const targetSec = onGold ? goldSec : silverSec;
              const remPct = onGold
                ? Math.max(0, Math.min(100, ((goldSec - elapsedSec) / goldSec) * 100))
                : onSilver
                  ? Math.max(0, Math.min(100, ((silverSec - elapsedSec) / silverSec) * 100))
                  : 0;
              const barColor = onGold ? '#F59E0B' : onSilver ? '#64748B' : '#EA580C';
              const paceLabel = onGold
                ? `🥇 Gold pace (${Math.max(0, Math.ceil(targetSec - elapsedSec))}s)`
                : onSilver
                  ? `🥈 Silver pace (${Math.max(0, Math.ceil(targetSec - elapsedSec))}s)`
                  : '🥉 Bronze pace';
              return (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <View
                    style={{
                      flex: 1,
                      height: 5,
                      borderRadius: 999,
                      backgroundColor: COLORS.paper,
                      overflow: 'hidden',
                    }}
                  >
                    <View
                      style={{
                        width: `${Math.round(remPct)}%`,
                        height: '100%',
                        borderRadius: 999,
                        backgroundColor: barColor,
                      }}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 10.5,
                      fontWeight: '800',
                      color: onGold ? '#B45309' : COLORS.inkMuted,
                      fontVariant: ['tabular-nums'],
                    }}
                  >
                    {paceLabel}
                  </Text>
                </View>
              );
            })()
          )}

          {/* Target Word / Audio Prompt */}
          <Pressable
            onPress={() => {
              if (!currentTarget) return;
              hapticTap();
              speakWord(currentTarget.word);
            }}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              paddingVertical: 4,
              opacity: pressed ? 0.75 : 1,
            })}
          >
            <View
              style={{
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: COLORS.coralSoft,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="volume-high" size={20} color={COLORS.coral} />
            </View>

            {mode === 'context' ? (
              <Text
                style={{
                  flex: 1,
                  fontSize: 16,
                  fontWeight: '800',
                  color: COLORS.ink,
                  lineHeight: 22,
                }}
              >
                {currentTarget
                  ? maskWordInSentence(currentTarget.example, currentTarget.word)
                  : 'ALL DONE!'}
              </Text>
            ) : mode === 'listen' ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontSize: 22, fontWeight: '900', color: revealedWord ? COLORS.mint : COLORS.ink }}>
                  {revealedWord ? revealedWord.toUpperCase() : 'Listen & Spot'}
                </Text>
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation();
                    if (!currentTarget) return;
                    hapticTap();
                    speakWord(currentTarget.word, 0.72, true);
                  }}
                  style={{
                    backgroundColor: COLORS.paper,
                    paddingHorizontal: 10,
                    paddingVertical: 5,
                    borderRadius: 999,
                  }}
                >
                  <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.ink }}>
                    0.75× Slow
                  </Text>
                </Pressable>
              </View>
            ) : (
              <Text
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 31,
                  fontWeight: '900',
                  color: COLORS.ink,
                  letterSpacing: 0.4,
                }}
              >
                {currentTarget ? currentTarget.word.toUpperCase() : 'ALL DONE!'}
              </Text>
            )}

            {canSkip && !roundFinished && (
              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  handleSkipWord();
                }}
                style={({ pressed }) => ({
                  backgroundColor: '#FEF3C7',
                  borderWidth: 1,
                  borderColor: '#F59E0B',
                  paddingHorizontal: 10,
                  paddingVertical: 5,
                  borderRadius: 999,
                  opacity: pressed ? 0.75 : 1,
                })}
              >
                <Text style={{ fontSize: 11.5, fontWeight: '900', color: '#B45309' }}>
                  Skip ⏭
                </Text>
              </Pressable>
            )}
          </Pressable>

          <Text
            style={{
              textAlign: 'center',
              fontSize: 12,
              fontWeight: '700',
              height: 16,
              color: feedbackBanner?.startsWith('That') ? COLORS.danger : COLORS.mint,
            }}
          >
            {feedbackBanner ?? ' '}
          </Text>
        </View>

        {/* Interactive Sticker Pile Canvas */}
        <View
          onLayout={handleBoardLayout}
          onStartShouldSetResponder={() => true}
          onMoveShouldSetResponder={() => mode === 'rummage'}
          onResponderGrant={handleBoardResponderGrant}
          onResponderMove={handleBoardResponderMove}
          onResponderRelease={handleBoardResponderRelease}
          style={{
            flex: 1,
            backgroundColor: boardTheme.background,
            borderRadius: 28,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: boardTheme.border,
            overflow: 'hidden',
          }}
        >
          <BoardSurface
            theme={boardTheme}
            width={boardSize.width}
            height={boardSize.height}
          />
          {mode === 'rummage' && !roundFinished && (
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                bottom: 10,
                alignSelf: 'center',
                backgroundColor: 'rgba(30, 36, 48, 0.72)',
                paddingHorizontal: 12,
                paddingVertical: 5,
                borderRadius: 999,
                zIndex: 500,
              }}
            >
              <Text style={{ fontSize: 11, fontWeight: '700', color: '#FFFFFF' }}>
                Drag top stickers aside • Tap target to peel
              </Text>
            </View>
          )}
          {ghostMode && !roundFinished && (
            <View
              pointerEvents="none"
              style={{
                position: 'absolute',
                top: 10,
                alignSelf: 'center',
                backgroundColor: 'rgba(76, 29, 149, 0.86)',
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 999,
                zIndex: 500,
              }}
            >
              <Text style={{ fontSize: 11, fontWeight: '900', color: '#F5F3FF' }}>
                👻 GHOST MODE • Stickers fade to white in 3s!
              </Text>
            </View>
          )}
          {stickers.map((sticker, idx) => (
            <StickerItem
              key={sticker.instanceId}
              sticker={sticker}
              dealIndex={idx}
              isWrongFlash={wrongInstanceId === sticker.instanceId}
              isHintPulse={hintWordId === sticker.wordId && !sticker.collected}
              isDragging={draggingInstanceId === sticker.instanceId}
              ghostMode={ghostMode}
              ghostPeekSeq={ghostPeekSeq}
            />
          ))}

          {burst && <TapBurst key={burst.id} event={burst} />}

          {/* Round Complete Overlay */}
          {roundFinished && (
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(30, 36, 48, 0.55)',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
                zIndex: 999,
              }}
            >
              <View
                style={{
                  width: '100%',
                  maxWidth: 340,
                  backgroundColor: COLORS.card,
                  borderRadius: 28,
                  borderCurve: 'continuous',
                  padding: 26,
                  alignItems: 'center',
                  gap: 16,
                  boxShadow: '0 16px 40px rgba(0,0,0,0.22)',
                }}
              >
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {[1, 2, 3].map((n) => (
                    <Ionicons
                      key={n}
                      name={n <= earnedStars ? 'star' : 'star-outline'}
                      size={38}
                      color={n <= earnedStars ? COLORS.gold : '#DDD3C2'}
                    />
                  ))}
                </View>

                {ghostMode && (
                  <View
                    style={{
                      backgroundColor: '#4C1D95',
                      borderWidth: 1.5,
                      borderColor: '#C4B5FD',
                      paddingHorizontal: 12,
                      paddingVertical: 5,
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '900', color: '#F5F3FF' }}>
                      👻 PHANTOM CROWN EARNED!
                    </Text>
                  </View>
                )}

                <View style={{ alignItems: 'center', gap: 6 }}>
                  {roundMedalResult.medal !== 'none' && (
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 6,
                        backgroundColor: MEDAL_META[roundMedalResult.medal].bg,
                        borderWidth: 1.5,
                        borderColor: MEDAL_META[roundMedalResult.medal].border,
                        paddingHorizontal: 14,
                        paddingVertical: 6,
                        borderRadius: 999,
                      }}
                    >
                      <Text style={{ fontSize: 18 }}>
                        {MEDAL_META[roundMedalResult.medal].emoji}
                      </Text>
                      <Text
                        style={{
                          fontSize: 13,
                          fontWeight: '900',
                          color: MEDAL_META[roundMedalResult.medal].text,
                        }}
                      >
                        {MEDAL_META[roundMedalResult.medal].label.toUpperCase()} MEDAL
                      </Text>
                    </View>
                  )}

                  <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.ink }}>
                    {mode === 'blitz' ? 'Time Up!' : 'Pile Cleared!'}
                  </Text>
                  <Text style={{ fontSize: 14, color: COLORS.inkMuted, textAlign: 'center' }}>
                    {mode === 'blitz'
                      ? `Score: ${blitzScore} pts • ${bestStreak}x best streak.`
                      : `Finished in ${(elapsedMs / 1000).toFixed(1)}s • ${mistakes} mistake${mistakes === 1 ? '' : 's'}.`}
                  </Text>
                  {roundMedalResult.nextTip && (
                    <Text
                      style={{
                        fontSize: 12,
                        fontWeight: '700',
                        color: COLORS.coralDark,
                        textAlign: 'center',
                      }}
                    >
                      {roundMedalResult.nextTip}
                    </Text>
                  )}
                </View>

                <View style={{ width: '100%', gap: 10 }}>
                  {trickyWordIds.length > 0 && !pack.isMegaPile && (
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        router.replace(
                          `/preteach/${pack.id}?words=${trickyWordIds.join(',')}`,
                        );
                      }}
                      style={({ pressed }) => ({
                        backgroundColor: COLORS.goldSoft,
                        borderWidth: 1.5,
                        borderColor: '#FCD34D',
                        borderRadius: 16,
                        borderCurve: 'continuous',
                        paddingVertical: 13,
                        alignItems: 'center',
                        opacity: pressed ? 0.85 : 1,
                      })}
                    >
                      <Text style={{ fontSize: 15, fontWeight: '800', color: '#B45309' }}>
                        Review {trickyWordIds.length} Tricky Word
                        {trickyWordIds.length === 1 ? '' : 's'}
                      </Text>
                    </Pressable>
                  )}

                  <Pressable
                    onPress={() => {
                      hapticTap();
                      initRound(mode, boardSize.width, boardSize.height);
                    }}
                    style={({ pressed }) => ({
                      backgroundColor: COLORS.coral,
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      paddingVertical: 14,
                      alignItems: 'center',
                      opacity: pressed ? 0.85 : 1,
                    })}
                  >
                    <Text style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>
                      Play Again
                    </Text>
                  </Pressable>

                  <Pressable
                    onPress={() => {
                      hapticTap();
                      router.back();
                    }}
                    style={({ pressed }) => ({
                      backgroundColor: COLORS.paper,
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      paddingVertical: 13,
                      alignItems: 'center',
                      opacity: pressed ? 0.8 : 1,
                    })}
                  >
                    <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.ink }}>
                      Back to Packs
                    </Text>
                  </Pressable>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Subtle Peeled Sticker Tray (Classic / Listen / Rummage / Sentence) */}
        {mode !== 'blitz' && queueIndex > 0 && !roundFinished && (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              backgroundColor: COLORS.card,
              borderRadius: 14,
              borderCurve: 'continuous',
              borderWidth: 1,
              borderColor: COLORS.cardBorder,
              paddingHorizontal: 10,
              paddingVertical: 5,
            }}
          >
            <Text style={{ fontSize: 10.5, fontWeight: '800', color: COLORS.inkMuted, marginRight: 4 }}>
              PEELED ({queueIndex}/{queue.length})
            </Text>
            {queue.slice(Math.max(0, queueIndex - 8), queueIndex).map((w) => (
              <Image
                key={w.id}
                source={resolveStickerImage(w, activeStyle)}
                contentFit="contain"
                style={{ width: 26, height: 26 }}
              />
            ))}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}
