import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getAllLiveWords, getPackById } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { computeRoundMedal, MEDAL_META } from '@/engine/medals';
import { playCombo, playMiss, playPeel, playStick, playWin } from '@/services/sounds';
import {
  hapticError,
  hapticImpact,
  hapticSuccess,
  hapticTap,
  playPraise,
  speakWord,
  stopSpeaking,
} from '@/services/speech';
import { getDueWordIds } from '@/services/srs';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import type { VocabWord } from '@/types/vocab';

interface LetterTile {
  id: string;
  char: string;
  used: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildTilesForWord(word: string): LetterTile[] {
  const letters = word.toUpperCase().replace(/[^A-Z]/g, '').split('');
  // Add 2 extra distractor letters for gentle challenge
  const alphabet = 'AEIOURSTLNMDCPBG';
  const extras: string[] = [];
  while (extras.length < 2) {
    const ch = alphabet[Math.floor(Math.random() * alphabet.length)];
    extras.push(ch);
  }
  return shuffle([...letters, ...extras]).map((char, idx) => ({
    id: `${char}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
    char,
    used: false,
  }));
}

export default function SpellStickerScreen() {
  const { packId } = useLocalSearchParams<{ packId: string }>();
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const srsCards = useProgressStore((s) => s.srsCards);
  const reviewWordSRS = useProgressStore((s) => s.reviewWordSRS);
  const recordRoundResult = useProgressStore((s) => s.recordRoundResult);
  const recordStreakProgress = useProgressStore((s) => s.recordStreakProgress);
  const incrementDailyStickers = useProgressStore((s) => s.incrementDailyStickers);

  const allLiveWords = useMemo(() => getAllLiveWords() as VocabWord[], []);
  const isDueReview = packId === '__due__';
  const pack = isDueReview ? null : getPackById(packId ?? '');

  const poolWords = useMemo(() => {
    if (isDueReview) {
      const dueIds = new Set(
        getDueWordIds(
          srsCards,
          allLiveWords.map((w) => w.id),
        ),
      );
      const dueWords = allLiveWords.filter((w) => dueIds.has(w.id));
      return dueWords.length > 0 ? dueWords : shuffle(allLiveWords).slice(0, 9);
    }
    return pack?.words ?? [];
  }, [isDueReview, pack, allLiveWords]);

  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [index, setIndex] = useState(0);
  const [tiles, setTiles] = useState<LetterTile[]>([]);
  const [typed, setTyped] = useState<(LetterTile & { isClue?: boolean })[]>([]);
  const [usedClue, setUsedClue] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [statusFlash, setStatusFlash] = useState<'none' | 'ok' | 'err'>('none');
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
  }, []);

  const currentWord = queue[index] ?? null;
  const targetClean = currentWord
    ? currentWord.word.toUpperCase().replace(/[^A-Z]/g, '')
    : '';

  const setupWord = useCallback((w: VocabWord) => {
    const clean = w.word.toUpperCase().replace(/[^A-Z]/g, '');
    setTiles(buildTilesForWord(clean));
    setTyped([]);
    setUsedClue(false);
    setHadWrongAttempt(false);
    setStatusFlash('none');
    const t = setTimeout(() => speakWord(w.word), 120);
    timersRef.current.push(t);
  }, []);

  const startRound = useCallback(() => {
    if (poolWords.length === 0) return;
    clearTimers();
    const q = shuffle(poolWords);
    setQueue(q);
    setIndex(0);
    setStreak(0);
    setBestStreak(0);
    setMistakes(0);
    setFinished(false);
    if (q[0]) setupWord(q[0]);
  }, [poolWords, setupWord, clearTimers]);

  useEffect(() => {
    startRound();
    return () => {
      clearTimers();
      stopSpeaking();
    };
  }, [startRound, clearTimers]);

  useEffect(() => {
    if (!finished) return;
    playWin();
    const t = setTimeout(() => playPraise(), 420);
    timersRef.current.push(t);
    hapticSuccess();
    if (pack) {
      const { medal } = computeRoundMedal({
        mode: 'spell',
        wordCount: pack.words.length,
        mistakes,
      });
      const stars = medal === 'gold' ? 3 : medal === 'silver' ? 2 : 1;
      recordRoundResult({
        packId: pack.id,
        stars,
        medal,
        streak: bestStreak,
        masteredWordIds: pack.words.map((w) => w.id),
      });
    }
  }, [finished]);

  const checkCompletion = (nextTyped: (LetterTile & { isClue?: boolean })[]) => {
    if (!currentWord) return;
    if (nextTyped.length < targetClean.length) return;

    const attempt = nextTyped.map((t) => t.char).join('');
    if (attempt === targetClean) {
      setStatusFlash('ok');
      hapticImpact();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      recordStreakProgress(nextStreak);
      reviewWordSRS(
        currentWord.id,
        hadWrongAttempt ? 'again' : usedClue ? 'hard' : 'good',
      );
      incrementDailyStickers(1);
      if (nextStreak >= 3) playCombo(nextStreak);
      else playPeel();

      const t = setTimeout(() => {
        const nextIdx = index + 1;
        if (nextIdx >= queue.length) {
          setFinished(true);
        } else {
          setIndex(nextIdx);
          setupWord(queue[nextIdx]);
        }
      }, 420);
      timersRef.current.push(t);
    } else {
      setStatusFlash('err');
      playMiss();
      hapticError();
      setStreak(0);
      setMistakes((m) => m + 1);
      setHadWrongAttempt(true);
      const t = setTimeout(() => {
        // Return non-clue tiles back to bank so learner can retry cleanly
        setTyped((prev) => {
          const keptClues = prev.filter((t) => t.isClue);
          const returnedIds = new Set(prev.filter((t) => !t.isClue).map((t) => t.id));
          setTiles((allT) =>
            allT.map((t) => (returnedIds.has(t.id) ? { ...t, used: false } : t)),
          );
          return keptClues;
        });
        setStatusFlash('none');
      }, 460);
      timersRef.current.push(t);
    }
  };

  const handleTilePress = (tile: LetterTile) => {
    if (tile.used || statusFlash !== 'none' || typed.length >= targetClean.length) return;
    playStick();
    hapticTap();
    setTiles((prev) => prev.map((t) => (t.id === tile.id ? { ...t, used: true } : t)));
    const nextTyped = [...typed, tile];
    setTyped(nextTyped);
    checkCompletion(nextTyped);
  };

  const handleUndoSlot = (slotIdx: number) => {
    if (statusFlash !== 'none') return;
    const item = typed[slotIdx];
    if (!item || item.isClue) return;
    hapticTap();
    setTyped((prev) => prev.filter((_, i) => i !== slotIdx));
    setTiles((prev) => prev.map((t) => (t.id === item.id ? { ...t, used: false } : t)));
  };

  const handleClueLetter = () => {
    if (!currentWord || statusFlash !== 'none' || typed.length >= targetClean.length) return;
    // Find first slot that is missing or wrong, so Clue Letter never softlocks
    let nextTyped = [...typed];
    let nextTiles = [...tiles];
    let targetPos = 0;
    while (targetPos < nextTyped.length && nextTyped[targetPos].char === targetClean[targetPos]) {
      targetPos += 1;
    }
    if (targetPos < nextTyped.length) {
      // Return wrong trailing letters back to the bank first
      const removed = nextTyped.slice(targetPos);
      const removedIds = new Set(removed.map((t) => t.id));
      nextTyped = nextTyped.slice(0, targetPos);
      nextTiles = nextTiles.map((t) => (removedIds.has(t.id) ? { ...t, used: false } : t));
    }
    const nextChar = targetClean[targetPos];
    const matchTile = nextTiles.find((t) => !t.used && t.char === nextChar);
    if (!matchTile) return;

    playStick();
    hapticTap();
    setUsedClue(true);
    nextTiles = nextTiles.map((t) => (t.id === matchTile.id ? { ...t, used: true } : t));
    nextTyped = [...nextTyped, { ...matchTile, isClue: true }];
    setTiles(nextTiles);
    setTyped(nextTyped);
    checkCompletion(nextTyped);
  };

  if (poolWords.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.inkMuted }}>No stickers available.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen
        options={{
          title: isDueReview ? 'FSRS Spelling' : `${pack?.title ?? 'Pack'} • Spell`,
        }}
      />

      {!finished && currentWord ? (
        <View style={{ flex: 1, paddingHorizontal: 18, paddingTop: 10, paddingBottom: 20, justifyContent: 'space-between' }}>
          {/* Top Progress & Clue Button */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 14, fontWeight: '800', color: COLORS.inkMuted, fontVariant: ['tabular-nums'] }}>
              {index + 1} / {queue.length}
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              {streak >= 2 && (
                <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.gold }}>
                  🔥 {streak}x
                </Text>
              )}
              <Pressable
                onPress={handleClueLetter}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 5,
                  backgroundColor: COLORS.goldSoft,
                  borderWidth: 1.5,
                  borderColor: '#FCD34D',
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 999,
                  opacity: pressed ? 0.78 : 1,
                })}
              >
                <Ionicons name="bulb" size={14} color="#B45309" />
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#B45309' }}>
                  Clue Letter
                </Text>
              </Pressable>
            </View>
          </View>

          {/* Sticker Hero Card */}
          <View
            style={{
              backgroundColor: COLORS.card,
              borderRadius: 28,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: COLORS.cardBorder,
              padding: 20,
              alignItems: 'center',
              gap: 12,
            }}
          >
            <Pressable
              onPress={() => {
                hapticTap();
                speakWord(currentWord.word);
              }}
              style={{ alignItems: 'center', gap: 8 }}
            >
              <Image
                source={resolveStickerImage(currentWord, activeStyle)}
                contentFit="contain"
                style={{ width: 155, height: 155 }}
              />
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <Ionicons name="volume-high" size={18} color={COLORS.coral} />
                <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.inkMuted }}>
                  Tap sticker to hear it
                </Text>
              </View>
            </Pressable>

            {/* Letter Answer Slots */}
            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 6,
                marginTop: 6,
              }}
            >
              {Array.from({ length: targetClean.length }).map((_, idx) => {
                const filled = typed[idx];
                return (
                  <Pressable
                    key={idx}
                    onPress={() => handleUndoSlot(idx)}
                    style={{
                      width: targetClean.length > 9 ? 30 : 38,
                      height: 44,
                      borderRadius: 12,
                      borderCurve: 'continuous',
                      backgroundColor:
                        statusFlash === 'ok'
                          ? COLORS.mintSoft
                          : statusFlash === 'err'
                            ? COLORS.dangerSoft
                            : filled?.isClue
                              ? COLORS.goldSoft
                              : filled
                                ? COLORS.coralSoft
                                : COLORS.paper,
                      borderWidth: 2,
                      borderColor:
                        statusFlash === 'ok'
                          ? COLORS.mint
                          : statusFlash === 'err'
                            ? COLORS.danger
                            : filled?.isClue
                              ? COLORS.gold
                              : filled
                                ? COLORS.coral
                                : '#DDD2C0',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: targetClean.length > 9 ? 16 : 20,
                        fontWeight: '900',
                        color: filled?.isClue ? '#B45309' : COLORS.ink,
                      }}
                    >
                      {filled ? filled.char : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* Scrambled Letter Tile Bank */}
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 8,
            }}
          >
            {tiles.map((tile) => (
              <Pressable
                key={tile.id}
                disabled={tile.used}
                onPress={() => handleTilePress(tile)}
                style={({ pressed }) => ({
                  width: 48,
                  height: 52,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  backgroundColor: tile.used ? '#ECE3D3' : COLORS.card,
                  borderWidth: 1.5,
                  borderColor: tile.used ? 'transparent' : COLORS.cardBorder,
                  alignItems: 'center',
                  justifyContent: 'center',
                  opacity: tile.used ? 0.35 : pressed ? 0.78 : 1,
                  boxShadow: tile.used ? 'none' : '0 3px 6px rgba(30, 36, 48, 0.08)',
                })}
              >
                <Text style={{ fontSize: 20, fontWeight: '900', color: COLORS.ink }}>
                  {tile.char}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      ) : (
        <View
          style={{
            flex: 1,
            margin: 20,
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            backgroundColor: COLORS.card,
            borderRadius: 28,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 26,
          }}
        >
          <Text style={{ fontSize: 44 }}>
            {MEDAL_META[mistakes === 0 ? 'gold' : mistakes <= 1 ? 'silver' : 'bronze'].emoji}
          </Text>
          <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.ink }}>
            Spelling Complete!
          </Text>
          <Text style={{ fontSize: 14, color: COLORS.inkMuted, textAlign: 'center' }}>
            Best streak: {bestStreak}x • Mistakes: {mistakes} • FSRS intervals updated.
          </Text>
          <View style={{ width: '100%', gap: 10 }}>
            <Pressable
              onPress={startRound}
              style={{
                backgroundColor: COLORS.coral,
                borderRadius: 16,
                paddingVertical: 14,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: '800', color: '#FFFFFF' }}>
                Spell Again
              </Text>
            </Pressable>
            <Pressable
              onPress={() => router.back()}
              style={{
                backgroundColor: COLORS.paper,
                borderRadius: 16,
                paddingVertical: 13,
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 15, fontWeight: '700', color: COLORS.ink }}>
                Back
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}
