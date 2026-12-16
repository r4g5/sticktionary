import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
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
import { getAllLiveWords } from '@/data/packs';
import { findTopHitSticker } from '@/engine/hitmask';
import { generateStickerPile } from '@/engine/pile-layout';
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

  const activeBoard = useProgressStore((s) => s.activeBoard);
  const boardTheme = getBoardTheme(activeBoard);
  const dailyStreak = useProgressStore((s) => s.dailyStreak);
  const lastDailyDate = useProgressStore((s) => s.lastDailyDate);
  const bestDailyScore = useProgressStore((s) => s.bestDailyScore);
  const recordDailyResult = useProgressStore((s) => s.recordDailyResult);
  const reviewWordSRS = useProgressStore((s) => s.reviewWordSRS);
  const incrementDailyStickers = useProgressStore((s) => s.incrementDailyStickers);

  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
  const [stickers, setStickers] = useState<PlacedSticker[]>([]);
  const [target, setTarget] = useState<VocabWord | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DAILY_DURATION_SEC);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [burst, setBurst] = useState<TapBurstEvent | null>(null);

  const startTimeRef = useRef<number>(Date.now());
  const playedToday = lastDailyDate === todayKey;

  const startDaily = useCallback(
    (w: number, h: number) => {
      if (w < 100 || h < 100) return;
      const pile = generateStickerPile(dailyWords, w, h, { copiesPerWord: 1 });
      const first = dailyWords[Math.floor(Math.random() * dailyWords.length)];
      setStickers(pile);
      setTarget(first);
      setScore(0);
      setStreak(0);
      setTimeLeft(DAILY_DURATION_SEC);
      setFinished(false);
      setStarted(true);
      setWrongId(null);
      startTimeRef.current = Date.now();
      if (first) speakWord(first.word);
    },
    [dailyWords],
  );

  useEffect(() => {
    return () => stopSpeaking();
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
      setTimeout(() => playPraise(), 420);
      hapticSuccess();
      recordDailyResult(todayKey, score);
    }
  }, [finished]);

  const handleLayout = (e: LayoutChangeEvent) => {
    const { width, height } = e.nativeEvent.layout;
    if (Math.abs(width - boardSize.width) > 4 || Math.abs(height - boardSize.height) > 4) {
      setBoardSize({ width, height });
    }
  };

  const handlePress = (e: GestureResponderEvent) => {
    if (!started || finished || !target) return;
    const { locationX, locationY } = e.nativeEvent;
    const hit = findTopHitSticker(stickers, locationX, locationY);
    if (!hit) return;

    if (hit.wordId === target.id) {
      reviewWordSRS(target.id, 'good');
      incrementDailyStickers(1);
      hapticImpact();
      const nextStreak = streak + 1;
      setScore((s) => s + 1);
      setStreak(nextStreak);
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
        const fresh = generateStickerPile(dailyWords, boardSize.width, boardSize.height, {
          copiesPerWord: 1,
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

              <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.mint, fontVariant: ['tabular-nums'] }}>
                {score} pts
              </Text>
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
                    width: 60,
                    height: 60,
                    borderRadius: 20,
                    borderCurve: 'continuous',
                    backgroundColor: COLORS.coralSoft,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons name={finished ? 'trophy' : 'flame'} size={30} color={COLORS.coral} />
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
                    : '60 seconds to spot as many Food & Animal stickers as you can from today’s shuffled 24-sticker mix.'}
                </Text>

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
    </SafeAreaView>
  );
}
