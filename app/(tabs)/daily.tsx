import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  GestureResponderEvent,
  LayoutChangeEvent,
  Pressable,
  Share,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BoardSurface } from '@/components/board-surface';
import { CountdownBar } from '@/components/countdown-bar';
import { FoilPackModal } from '@/components/foil-pack-modal';
import { StickerItem } from '@/components/sticker-item';
import { TapBurst, type TapBurstEvent } from '@/components/tap-burst';
import { getBoardTheme } from '@/data/boards';
import { getAllLiveWords } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { buildDailyShareText } from '@/engine/daily-quests';
import { findTopHitSticker } from '@/engine/hitmask';
import { clampPileToBoard, generateStickerPile, restylePile } from '@/engine/pile-layout';
import { playCombo, playMiss, playPeel, playWin } from '@/services/sounds';
import {
  hapticError,
  hapticImpact,
  hapticSuccess,
  hapticTap,
  playCallout,
  speakWord,
  stopSpeaking,
} from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import type { PlacedSticker, VocabWord } from '@/types/vocab';

const DAILY_DURATION_SEC = 60;

function getTodayKey(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function seededPick<T>(items: T[], count: number, seedStr: string): T[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(count, arr.length));
}

export default function DailyPileScreen() {
  const todayKey = useMemo(() => getTodayKey(), []);
  const allLiveWords = useMemo(() => getAllLiveWords() as VocabWord[], []);
  const dailyWords = useMemo(
    () => seededPick(allLiveWords, 24, todayKey),
    [allLiveWords, todayKey],
  );

  const activeStyle = useProgressStore((s) => s.activeStyle);
  const activeBoard = useProgressStore((s) => s.activeBoard);
  const boardTheme = getBoardTheme(activeBoard);
  const dailyStreak = useProgressStore((s) => s.dailyStreak);
  const lastDailyDate = useProgressStore((s) => s.lastDailyDate);
  const bestDailyScore = useProgressStore((s) => s.bestDailyScore);
  const unopenedFoilPacks = useProgressStore((s) => s.unopenedFoilPacks ?? 0);
  const recordDailyResult = useProgressStore((s) => s.recordDailyResult);
  const recordStreakProgress = useProgressStore((s) => s.recordStreakProgress);
  const reviewWordSRS = useProgressStore((s) => s.reviewWordSRS);
  const incrementDailyStickers = useProgressStore((s) => s.incrementDailyStickers);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [target, setTarget] = useState<VocabWord | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [outcomes, setOutcomes] = useState<('hit' | 'miss')[]>([]);
  const [usedFreezeNotice, setUsedFreezeNotice] = useState(false);
  const [foilModalOpen, setFoilModalOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(DAILY_DURATION_SEC);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [canSkip, setCanSkip] = useState(false);
  const [burst, setBurst] = useState<TapBurstEvent | null>(null);

  const startTimeRef = useRef<number>(Date.now());
  const collectedIdsRef = useRef<Set<string>>(new Set());
  const praiseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const playedToday = lastDailyDate === todayKey;

  const startDaily = useCallback(
    (w: number, h: number) => {
      if (w < 100 || h < 100) return;
      if (praiseTimerRef.current) {
        clearTimeout(praiseTimerRef.current);
        praiseTimerRef.current = null;
      }
      collectedIdsRef.current.clear();
      const pile = generateStickerPile(dailyWords, w, h, {
        copiesPerWord: 1,
        style: useProgressStore.getState().activeStyle,
      });
      const first = dailyWords[Math.floor(Math.random() * dailyWords.length)];
      setStickers(pile);
      setTarget(first);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setOutcomes([]);
      setUsedFreezeNotice(false);
      setTimeLeft(DAILY_DURATION_SEC);
      setFinished(false);
      setStarted(true);
      setWrongId(null);
      startTimeRef.current = Date.now();
      if (first) speakWord(first.word);
    },
    [dailyWords],
  );

  // The Styles tab can change the art while a pile is live on this tab
  useEffect(() => {
    setStickers((prev) =>
      restylePile(prev, dailyWords, activeStyle, boardSize.width, boardSize.height),
    );
  }, [activeStyle]);

  useEffect(() => {
    return () => {
      if (praiseTimerRef.current) clearTimeout(praiseTimerRef.current);
      stopSpeaking();
    };
  }, []);

  useEffect(() => {
    if (!started || finished) return;
    const id = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
      const rem = Math.max(0, DAILY_DURATION_SEC - elapsed);
      setTimeLeft(rem);
      if (rem <= 0) {
        setFinished(true);
      }
    }, 150);
    return () => clearInterval(id);
  }, [started, finished]);

  useEffect(() => {
    if (finished) {
      playWin();
      praiseTimerRef.current = setTimeout(() => playCallout('daily_win'), 420);
      hapticSuccess();
      const res = recordDailyResult(todayKey, score, bestStreak);
      if (res.usedFreeze) setUsedFreezeNotice(true);
    }
  }, [finished]);

  // Reveal safety Skip button after 5 seconds on the same word so player never gets stuck
  useEffect(() => {
    setCanSkip(false);
    if (!started || finished || !target) return;
    const t = setTimeout(() => setCanSkip(true), 5000);
    return () => clearTimeout(t);
  }, [started, finished, target]);

  const handleSkipTarget = () => {
    if (!started || finished || !target) return;
    hapticTap();
    const remaining = stickers.filter((s) => !s.collected && s.wordId !== target.id);
    if (remaining.length > 0) {
      const nextSticker = remaining[Math.floor(Math.random() * remaining.length)];
      setTarget(nextSticker.word);
      speakWord(nextSticker.word.word);
    } else {
      collectedIdsRef.current.clear();
      const fresh = generateStickerPile(dailyWords, boardSize.width, boardSize.height, {
        copiesPerWord: 1,
        style: useProgressStore.getState().activeStyle,
      });
      setStickers(fresh);
      const next = dailyWords[Math.floor(Math.random() * dailyWords.length)];
      setTarget(next);
      if (next) speakWord(next.word);
    }
  };

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (Math.abs(width - boardSize.width) > 4 || Math.abs(height - boardSize.height) > 4) {
      setBoardSize({ width, height });
      // Re-clamp active pile whenever the board resizes (e.g. prompt bar mounts) so no sticker clips off-screen
      setStickers((prev) => (prev.length > 0 ? clampPileToBoard(prev, width, height) : prev));
    }
  };

  const handlePress = (e: GestureResponderEvent) => {
    if (!started || finished || !target) return;
    const { locationX, locationY } = e.nativeEvent;
    const hit = findTopHitSticker(stickers, locationX, locationY);
    if (!hit || collectedIdsRef.current.has(hit.instanceId)) return;

    if (hit.wordId === target.id) {
      collectedIdsRef.current.add(hit.instanceId);
      reviewWordSRS(target.id, 'good');
      incrementDailyStickers(1);
      hapticImpact();
      const nextStreak = streak + 1;
      setScore((s) => s + 1);
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      recordStreakProgress(nextStreak);
      setOutcomes((prev) => [...prev, 'hit']);
      if (nextStreak >= 3) playCombo(nextStreak);
      else playPeel();
      setBurst({
        id: Date.now(),
        x: locationX,
        y: locationY,
        kind: 'hit',
        label: nextStreak >= 3 ? `🔥 ${nextStreak}x!` : '+1',
      });

      const remaining = stickers.filter((s) => !s.collected && s.instanceId !== hit.instanceId);
      if (remaining.length <= 4) {
        collectedIdsRef.current.clear();
        const fresh = generateStickerPile(dailyWords, boardSize.width, boardSize.height, {
          copiesPerWord: 1,
          style: useProgressStore.getState().activeStyle,
        });
        setStickers(fresh);
        const next = dailyWords[Math.floor(Math.random() * dailyWords.length)];
        setTarget(next);
        speakWord(next.word);
      } else {
        setStickers((prev) =>
          prev.map((s) => (s.instanceId === hit.instanceId ? { ...s, collected: true } : s)),
        );
        const nextSticker = remaining[Math.floor(Math.random() * remaining.length)];
        setTarget(nextSticker.word);
        speakWord(nextSticker.word.word);
      }
    } else {
      reviewWordSRS(target.id, 'again');
      playMiss();
      hapticError();
      setStreak(0);
      setOutcomes((prev) => [...prev, 'miss']);
      setWrongId(null);
      requestAnimationFrame(() => setWrongId(hit.instanceId));
      setBurst({
        id: Date.now(),
        x: locationX,
        y: locationY,
        kind: 'miss',
        label: `That's ${hit.word.word}!`,
      });
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['top']}>
      <View style={{ flex: 1, paddingHorizontal: 16, paddingTop: 12, paddingBottom: 14, gap: 12 }}>
        {/* Header Stats */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 26, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.5 }}>
              Daily Pile
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.inkMuted, fontWeight: '600' }}>
              {todayKey} • 24 mixed stickers
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: COLORS.goldSoft,
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 999,
              }}
            >
              <Ionicons name="flame" size={16} color={COLORS.gold} />
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#B45309', fontVariant: ['tabular-nums'] }}>
                {dailyStreak}d
              </Text>
            </View>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: COLORS.card,
                borderWidth: 1.5,
                borderColor: COLORS.cardBorder,
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 999,
              }}
            >
              <Ionicons name="trophy" size={15} color={COLORS.coral} />
              <Text style={{ fontSize: 14, fontWeight: '800', color: COLORS.ink, fontVariant: ['tabular-nums'] }}>
                {bestDailyScore}
              </Text>
            </View>
          </View>
        </View>

        {/* Active Prompt Bar */}
        {started && (
          <View
            style={{
              backgroundColor: COLORS.card,
              borderRadius: 20,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: COLORS.cardBorder,
              paddingHorizontal: 16,
              paddingVertical: 12,
              gap: 10,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View
                style={{
                  backgroundColor: timeLeft <= 10 ? COLORS.dangerSoft : COLORS.paper,
                  paddingHorizontal: 11,
                  paddingVertical: 6,
                  borderRadius: 999,
                }}
              >
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '800',
                    color: timeLeft <= 10 ? COLORS.danger : COLORS.ink,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  {timeLeft}s
                </Text>
              </View>

              <Pressable
                onPress={() => target && speakWord(target.word)}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}
              >
                <Ionicons name="volume-high" size={20} color={COLORS.coral} />
                <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.ink }}>
                  {target ? target.word.toUpperCase() : 'DONE'}
                </Text>
              </Pressable>

              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                {canSkip && !finished && (
                  <Pressable
                    onPress={handleSkipTarget}
                    style={({ pressed }) => ({
                      backgroundColor: '#FEF3C7',
                      borderWidth: 1,
                      borderColor: '#F59E0B',
                      paddingHorizontal: 9,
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
                <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.mint, fontVariant: ['tabular-nums'] }}>
                  {score} pts
                </Text>
              </View>
            </View>
            <CountdownBar remainingSec={timeLeft} totalSec={DAILY_DURATION_SEC} />
          </View>
        )}

        {/* Interactive Board */}
        <Pressable
          onLayout={handleLayout}
          onPress={handlePress}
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
          {started &&
            stickers.map((s, idx) => (
              <StickerItem
                key={s.instanceId}
                sticker={s}
                dealIndex={idx}
                isWrongFlash={wrongId === s.instanceId}
                isHintPulse={false}
              />
            ))}

          {burst && <TapBurst key={burst.id} event={burst} />}

          {(!started || finished) && (
            <View
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: started ? 'rgba(30, 36, 48, 0.55)' : 'transparent',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 24,
              }}
            >
              <View
                style={{
                  width: '100%',
                  maxWidth: 330,
                  backgroundColor: COLORS.card,
                  borderRadius: 28,
                  borderCurve: 'continuous',
                  borderWidth: 1.5,
                  borderColor: COLORS.cardBorder,
                  padding: 26,
                  alignItems: 'center',
                  gap: 14,
                  boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
                }}
              >
                <View
                  style={{
                    width: 126,
                    height: 76,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {dailyWords.slice(0, 3).map((w, idx) => {
                    const pos = [
                      { left: 4, top: 12, rot: '-16deg', size: 54 },
                      { left: 68, top: 12, rot: '16deg', size: 54 },
                      { left: 32, top: 4, rot: '-2deg', size: 64 },
                    ][idx];
                    return (
                      <Image
                        key={w.id}
                        source={resolveStickerImage(w, activeStyle)}
                        contentFit="contain"
                        style={{
                          position: 'absolute',
                          left: pos.left,
                          top: pos.top,
                          width: pos.size,
                          height: pos.size,
                          transform: [{ rotate: pos.rot }],
                          filter: 'drop-shadow(0px 4px 5px rgba(30, 36, 48, 0.18))',
                        }}
                      />
                    );
                  })}
                </View>

                <Text style={{ fontSize: 22, fontWeight: '900', color: COLORS.ink, textAlign: 'center' }}>
                  {finished
                    ? `Daily Score: ${score}`
                    : playedToday
                      ? 'Beat Your Daily Score!'
                      : "Today's Mixed Pile"}
                </Text>

                <Text style={{ fontSize: 14, color: COLORS.inkMuted, textAlign: 'center', lineHeight: 20 }}>
                  {finished
                    ? `Awesome focus! Your daily streak is now ${dailyStreak} day${dailyStreak === 1 ? '' : 's'}.`
                    : '60 seconds to spot as many stickers as you can from today’s shuffled 24-sticker mix.'}
                </Text>

                {finished && usedFreezeNotice && (
                  <View
                    style={{
                      backgroundColor: '#E0F2FE',
                      paddingHorizontal: 12,
                      paddingVertical: 6,
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '800', color: '#0369A1' }}>
                      🧊 Streak Freeze saved your streak!
                    </Text>
                  </View>
                )}

                {finished && outcomes.length > 0 && (
                  <View
                    style={{
                      width: '100%',
                      backgroundColor: COLORS.paper,
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      paddingVertical: 10,
                      paddingHorizontal: 12,
                      alignItems: 'center',
                      gap: 4,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        letterSpacing: 1.5,
                        textAlign: 'center',
                        lineHeight: 20,
                      }}
                    >
                      {outcomes
                        .slice(0, 20)
                        .map((o) => (o === 'hit' ? '🟩' : '🟨'))
                        .join('')}
                    </Text>
                    <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted }}>
                      Best streak: {bestStreak}× • {outcomes.filter((o) => o === 'hit').length}/{outcomes.length} accurate
                    </Text>
                  </View>
                )}

                {finished && unopenedFoilPacks > 0 && (
                  <Pressable
                    onPress={() => {
                      hapticTap();
                      setFoilModalOpen(true);
                    }}
                    style={({ pressed }) => ({
                      width: '100%',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      backgroundColor: '#7E22CE',
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      borderWidth: 1.5,
                      borderColor: '#FDE68A',
                      paddingVertical: 13,
                      opacity: pressed ? 0.85 : 1,
                    })}
                  >
                    <Text style={{ fontSize: 15 }}>✨</Text>
                    <Text style={{ fontSize: 15, fontWeight: '900', color: '#FEF3C7' }}>
                      Rip Open Foil Pack ({unopenedFoilPacks})
                    </Text>
                  </Pressable>
                )}

                {finished && (
                  <Pressable
                    onPress={() => {
                      hapticTap();
                      const message = buildDailyShareText({
                        dateKey: todayKey,
                        score,
                        bestStreak,
                        outcomes,
                      });
                      Share.share({ message }).catch(() => {});
                    }}
                    style={({ pressed }) => ({
                      width: '100%',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 8,
                      backgroundColor: COLORS.indigo,
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      paddingVertical: 13,
                      opacity: pressed ? 0.85 : 1,
                    })}
                  >
                    <Ionicons name="share-social" size={18} color="#FFFFFF" />
                    <Text style={{ fontSize: 15, fontWeight: '800', color: '#FFFFFF' }}>
                      Share Daily Result
                    </Text>
                  </Pressable>
                )}

                <Pressable
                  onPress={() => {
                    hapticTap();
                    startDaily(boardSize.width, boardSize.height);
                  }}
                  style={({ pressed }) => ({
                    width: '100%',
                    backgroundColor: COLORS.coral,
                    borderRadius: 16,
                    borderCurve: 'continuous',
                    paddingVertical: 14,
                    alignItems: 'center',
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <Text style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>
                    {finished ? 'Play Daily Again' : 'Start 60s Daily Pile'}
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        </Pressable>
      </View>

      <FoilPackModal visible={foilModalOpen} onClose={() => setFoilModalOpen(false)} />
    </SafeAreaView>
  );
}
