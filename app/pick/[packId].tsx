import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CountdownBar } from '@/components/countdown-bar';
import { getAllLiveWords, getPackById } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { computeRoundMedal, MEDAL_META } from '@/engine/medals';
import { maskWordInSentence } from '@/engine/sentence-cloze';
import { playCombo, playMiss, playPeel, playWin } from '@/services/sounds';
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

const TIMED_SECONDS = 30;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuickPickScreen() {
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
      return dueWords.length > 0 ? dueWords : shuffle(allLiveWords).slice(0, 12);
    }
    return pack?.words ?? [];
  }, [isDueReview, pack, allLiveWords]);

  const [choiceCount, setChoiceCount] = useState<3 | 6>(3);
  const [promptStyle, setPromptStyle] = useState<'word' | 'sentence'>('word');
  const [timedMode, setTimedMode] = useState(false);
  const [queue, setQueue] = useState<VocabWord[]>([]);
  const [index, setIndex] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMED_SECONDS);
  const [finished, setFinished] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [correctFlashId, setCorrectFlashId] = useState<string | null>(null);

  const startRef = useRef(Date.now());
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const currentTarget = queue[index] ?? null;

  const clearTimers = useCallback(() => {
    for (const t of timersRef.current) clearTimeout(t);
    timersRef.current = [];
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
    setScore(0);
    setTimeLeft(TIMED_SECONDS);
    setFinished(false);
    setWrongId(null);
    setCorrectFlashId(null);
    startRef.current = Date.now();
    if (q[0] && promptStyle === 'word') {
      const t = setTimeout(() => speakWord(q[0].word), 120);
      timersRef.current.push(t);
    }
  }, [poolWords, promptStyle, clearTimers]);

  useEffect(() => {
    startRound();
    return () => {
      clearTimers();
      stopSpeaking();
    };
  }, [startRound, choiceCount, timedMode, clearTimers]);

  useEffect(() => {
    if (!timedMode || finished || queue.length === 0) return;
    const id = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startRef.current) / 1000);
      const rem = Math.max(0, TIMED_SECONDS - elapsed);
      setTimeLeft(rem);
      if (rem <= 0) setFinished(true);
    }, 150);
    return () => clearInterval(id);
  }, [timedMode, finished, queue.length]);

  useEffect(() => {
    if (!finished) return;
    playWin();
    const t = setTimeout(() => playPraise(), 420);
    timersRef.current.push(t);
    hapticSuccess();
    if (pack) {
      const { medal } = computeRoundMedal({
        mode: 'pick',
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

  // Build 3 or 6 shuffled choices including currentTarget
  const choices = useMemo(() => {
    if (!currentTarget) return [];
    const distractorPool = (poolWords.length >= choiceCount ? poolWords : allLiveWords).filter(
      (w) => w.id !== currentTarget.id,
    );
    const distractors = shuffle(distractorPool).slice(0, choiceCount - 1);
    return shuffle([currentTarget, ...distractors]);
  }, [currentTarget?.id, choiceCount, index]);

  const handlePick = (picked: VocabWord) => {
    if (finished || !currentTarget || correctFlashId) return;

    if (picked.id === currentTarget.id) {
      hapticImpact();
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setBestStreak((b) => Math.max(b, nextStreak));
      recordStreakProgress(nextStreak);
      setScore((s) => s + 1);
      setCorrectFlashId(picked.id);
      reviewWordSRS(currentTarget.id, wrongId ? 'hard' : 'good');
      incrementDailyStickers(1);
      if (nextStreak >= 3) playCombo(nextStreak);
      else playPeel();

      const t = setTimeout(() => {
        setCorrectFlashId(null);
        setWrongId(null);
        const nextIdx = index + 1;
        if (nextIdx >= queue.length) {
          if (timedMode) {
            const reshuffled = shuffle(poolWords);
            setQueue(reshuffled);
            setIndex(0);
            if (reshuffled[0] && promptStyle === 'word') speakWord(reshuffled[0].word);
          } else {
            setFinished(true);
          }
        } else {
          setIndex(nextIdx);
          if (promptStyle === 'word') speakWord(queue[nextIdx].word);
        }
      }, 260);
      timersRef.current.push(t);
    } else {
      playMiss();
      hapticError();
      setStreak(0);
      setMistakes((m) => m + 1);
      setWrongId(picked.id);
      reviewWordSRS(currentTarget.id, 'again');
    }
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
          title: isDueReview ? 'FSRS Quick Pick' : `${pack?.title ?? 'Pack'} • Pick`,
        }}
      />

      <View style={{ flex: 1, paddingHorizontal: 18, paddingTop: 8, paddingBottom: 18, gap: 12 }}>
        {/* Controls Bar: 3 Pics vs 6 Pics + Timed Toggle */}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              backgroundColor: '#EFE7D8',
              borderRadius: 14,
              borderCurve: 'continuous',
              padding: 4,
              gap: 4,
            }}
          >
            {([3, 6] as const).map((cnt) => {
              const active = choiceCount === cnt;
              return (
                <Pressable
                  key={cnt}
                  onPress={() => {
                    hapticTap();
                    setChoiceCount(cnt);
                  }}
                  style={{
                    flex: 1,
                    paddingVertical: 8,
                    borderRadius: 10,
                    backgroundColor: active ? COLORS.card : 'transparent',
                    alignItems: 'center',
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: active ? '800' : '600',
                      color: active ? COLORS.ink : COLORS.inkMuted,
                    }}
                  >
                    {cnt} Stickers
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Pressable
            onPress={() => {
              hapticTap();
              setPromptStyle((p) => (p === 'word' ? 'sentence' : 'word'));
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              paddingHorizontal: 12,
              borderRadius: 14,
              borderCurve: 'continuous',
              backgroundColor: promptStyle === 'sentence' ? COLORS.indigo : COLORS.card,
              borderWidth: 1.5,
              borderColor: promptStyle === 'sentence' ? COLORS.indigo : COLORS.cardBorder,
            }}
          >
            <Ionicons
              name="chatbox-ellipses-outline"
              size={15}
              color={promptStyle === 'sentence' ? '#FFFFFF' : COLORS.ink}
            />
            <Text
              style={{
                fontSize: 12,
                fontWeight: '800',
                color: promptStyle === 'sentence' ? '#FFFFFF' : COLORS.ink,
              }}
            >
              Cloze
            </Text>
          </Pressable>

          <Pressable
            onPress={() => {
              hapticTap();
              setTimedMode((t) => !t);
            }}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 5,
              paddingHorizontal: 14,
              borderRadius: 14,
              borderCurve: 'continuous',
              backgroundColor: timedMode ? COLORS.coral : COLORS.card,
              borderWidth: 1.5,
              borderColor: timedMode ? COLORS.coral : COLORS.cardBorder,
            }}
          >
            <Ionicons
              name="timer-outline"
              size={16}
              color={timedMode ? '#FFFFFF' : COLORS.ink}
            />
            <Text
              style={{
                fontSize: 13,
                fontWeight: '800',
                color: timedMode ? '#FFFFFF' : COLORS.ink,
              }}
            >
              30s
            </Text>
          </Pressable>
        </View>

        {/* Prompt Card */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 22,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 16,
            gap: 10,
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.inkMuted, fontVariant: ['tabular-nums'] }}>
              {timedMode ? `${timeLeft}s left • ${score} pts` : `${Math.min(index + 1, queue.length)} / ${queue.length}`}
            </Text>
            {streak >= 2 && (
              <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.gold }}>
                🔥 {streak}x
              </Text>
            )}
          </View>

          {timedMode && <CountdownBar remainingSec={timeLeft} totalSec={TIMED_SECONDS} />}

          <Pressable
            onPress={() => currentTarget && speakWord(currentTarget.word)}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, paddingVertical: 4 }}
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
            {promptStyle === 'sentence' ? (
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
                  : 'DONE!'}
              </Text>
            ) : (
              <Text style={{ fontSize: 30, fontWeight: '900', color: COLORS.ink }}>
                {currentTarget ? currentTarget.word.toUpperCase() : 'DONE!'}
              </Text>
            )}
          </Pressable>
        </View>

        {/* Sticker Choices Grid */}
        {!finished ? (
          <View
            style={{
              flex: 1,
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 12,
              alignContent: 'center',
              justifyContent: 'center',
            }}
          >
            {choices.map((w) => {
              const isCorrect = correctFlashId === w.id;
              const isWrong = wrongId === w.id;
              return (
                <Pressable
                  key={w.id}
                  onPress={() => handlePick(w)}
                  style={({ pressed }) => ({
                    width: choiceCount === 3 ? '100%' : '47.5%',
                    height: choiceCount === 3 ? 132 : 148,
                    backgroundColor: isCorrect
                      ? COLORS.mintSoft
                      : isWrong
                        ? COLORS.dangerSoft
                        : COLORS.card,
                    borderRadius: 24,
                    borderCurve: 'continuous',
                    borderWidth: 2,
                    borderColor: isCorrect
                      ? COLORS.mint
                      : isWrong
                        ? COLORS.danger
                        : COLORS.cardBorder,
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: pressed ? 0.85 : 1,
                    boxShadow: '0 4px 12px rgba(30, 36, 48, 0.05)',
                  })}
                >
                  <Image
                    source={resolveStickerImage(w, activeStyle)}
                    contentFit="contain"
                    style={{
                      width: choiceCount === 3 ? 104 : 96,
                      height: choiceCount === 3 ? 104 : 96,
                    }}
                  />
                </Pressable>
              );
            })}
          </View>
        ) : (
          <View
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              gap: 16,
              backgroundColor: COLORS.card,
              borderRadius: 28,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: COLORS.cardBorder,
              padding: 24,
            }}
          >
            <Text style={{ fontSize: 44 }}>
              {MEDAL_META[mistakes === 0 ? 'gold' : mistakes <= 1 ? 'silver' : 'bronze'].emoji}
            </Text>
            <Text style={{ fontSize: 24, fontWeight: '900', color: COLORS.ink }}>
              {timedMode ? `Score: ${score}!` : 'Quick Pick Complete!'}
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.inkMuted, textAlign: 'center' }}>
              Best streak: {bestStreak}x • Mistakes: {mistakes} • FSRS schedule updated.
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
                  Play Again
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
      </View>
    </SafeAreaView>
  );
}
