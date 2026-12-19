import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import type { JourneyWorld } from '@/data/journey';
import { getPackById } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { playCombo, playMiss, playWin } from '@/services/sounds';
import { hapticError, hapticSuccess, hapticTap, playCallout, speakWord } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';
import type { VocabWord } from '@/types/vocab';

interface WorldJumpModalProps {
  world: JourneyWorld | null;
  onClose: () => void;
  onUnlocked: (worldIndex: number) => void;
}

interface Question {
  target: VocabWord;
  options: VocabWord[];
}

const QUESTION_COUNT = 5;
const PASS_SCORE = 4;

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function WorldJumpModal({ world, onClose, onUnlocked }: WorldJumpModalProps) {
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const [seed, setSeed] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const questions = useMemo<Question[]>(() => {
    if (!world) return [];
    const pool: VocabWord[] = [];
    const seen = new Set<string>();
    for (const pid of world.packIds) {
      const pack = getPackById(pid);
      if (!pack) continue;
      for (const w of pack.words) {
        if (!seen.has(w.id)) {
          seen.add(w.id);
          pool.push(w);
        }
      }
    }
    if (pool.length < 4) return [];
    const targets = shuffle(pool).slice(0, QUESTION_COUNT);
    return targets.map((target) => {
      const distractors = shuffle(pool.filter((w) => w.id !== target.id)).slice(0, 3);
      return {
        target,
        options: shuffle([target, ...distractors]),
      };
    });
  }, [world, seed]);

  // Reset state when modal opens for a new world
  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (world) {
      setSeed((s) => s + 1);
      setQIndex(0);
      setScore(0);
      setSelectedId(null);
      setFinished(false);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [world]);

  // Speak current target word on question change
  const currentQ = questions[qIndex];
  useEffect(() => {
    if (!world || finished || !currentQ) return;
    const t = setTimeout(() => {
      speakWord(currentQ.target.word);
    }, 180);
    return () => clearTimeout(t);
  }, [world, finished, qIndex, currentQ]);

  if (!world) return null;

  const passed = score >= PASS_SCORE;

  const handleSelect = (option: VocabWord) => {
    if (!currentQ || selectedId !== null || finished) return;
    setSelectedId(option.id);
    const isCorrect = option.id === currentQ.target.id;
    const nextScore = score + (isCorrect ? 1 : 0);

    if (isCorrect) {
      setScore(nextScore);
      hapticSuccess();
      playCombo(nextScore);
    } else {
      hapticError();
      playMiss();
    }

    timerRef.current = setTimeout(() => {
      if (qIndex + 1 >= questions.length) {
        setFinished(true);
        if (nextScore >= PASS_SCORE) {
          playWin();
          hapticSuccess();
          setTimeout(() => playCallout('world_unlocked'), 380);
        }
      } else {
        setQIndex((i) => i + 1);
        setSelectedId(null);
      }
    }, 620);
  };

  return (
    <Modal visible={Boolean(world)} transparent animationType="fade" onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(15, 23, 42, 0.62)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
        }}
      >
        <View
          style={{
            width: '100%',
            maxWidth: 400,
            backgroundColor: COLORS.card,
            borderRadius: 28,
            borderCurve: 'continuous',
            borderWidth: 2,
            borderColor: world.borderColor,
            padding: 20,
            gap: 16,
          }}
        >
          {/* Header */}
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
              <View
                style={{
                  backgroundColor: world.softBg,
                  borderRadius: 12,
                  paddingHorizontal: 10,
                  paddingVertical: 4,
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: '900', color: world.accentColor }}>
                  ⚡ JUMP CHECK
                </Text>
              </View>
              <Text
                numberOfLines={1}
                style={{ fontFamily: FONTS.bold, fontSize: 16, fontWeight: '900', color: COLORS.ink, flex: 1 }}
              >
                {world.title}
              </Text>
            </View>
            <Pressable
              onPress={() => {
                hapticTap();
                onClose();
              }}
              style={{
                width: 32,
                height: 32,
                borderRadius: 16,
                backgroundColor: COLORS.paper,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="close" size={18} color={COLORS.ink} />
            </Pressable>
          </View>

          {!finished && currentQ ? (
            <>
              {/* Progress Dots */}
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  {questions.map((_, i) => (
                    <View
                      key={i}
                      style={{
                        width: i === qIndex ? 22 : 10,
                        height: 8,
                        borderRadius: 999,
                        backgroundColor:
                          i < qIndex
                            ? world.accentColor
                            : i === qIndex
                              ? COLORS.ink
                              : '#E5E7EB',
                      }}
                    />
                  ))}
                </View>
                <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted }}>
                  Score {score}/{QUESTION_COUNT} • Need {PASS_SCORE}
                </Text>
              </View>

              {/* Target Word Prompt */}
              <Pressable
                onPress={() => {
                  hapticTap();
                  speakWord(currentQ.target.word);
                }}
                style={{
                  backgroundColor: world.softBg,
                  borderRadius: 18,
                  borderCurve: 'continuous',
                  paddingVertical: 14,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 10,
                }}
              >
                <Ionicons name="volume-high" size={22} color={world.accentColor} />
                <Text
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 24,
                    fontWeight: '900',
                    color: COLORS.ink,
                  }}
                >
                  {currentQ.target.word}
                </Text>
              </Pressable>

              {/* 2x2 Sticker Options */}
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                {currentQ.options.map((opt) => {
                  const isPicked = selectedId === opt.id;
                  const isCorrectOpt = opt.id === currentQ.target.id;
                  const showCorrect = selectedId !== null && isCorrectOpt;
                  const showWrong = isPicked && !isCorrectOpt;

                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => handleSelect(opt)}
                      disabled={selectedId !== null}
                      style={({ pressed }) => ({
                        width: '48%',
                        height: 112,
                        backgroundColor: showCorrect
                          ? '#DCFCE7'
                          : showWrong
                            ? '#FEE2E2'
                            : COLORS.paper,
                        borderRadius: 20,
                        borderCurve: 'continuous',
                        borderWidth: 2,
                        borderColor: showCorrect
                          ? '#22C55E'
                          : showWrong
                            ? '#EF4444'
                            : COLORS.cardBorder,
                        alignItems: 'center',
                        justifyContent: 'center',
                        transform: [{ scale: pressed ? 0.95 : 1 }],
                      })}
                    >
                      <Image
                        source={resolveStickerImage(opt, activeStyle)}
                        contentFit="contain"
                        style={{ width: 82, height: 82 }}
                      />
                    </Pressable>
                  );
                })}
              </View>
            </>
          ) : (
            <View style={{ alignItems: 'center', gap: 12, paddingVertical: 8 }}>
              <Text style={{ fontSize: 44 }}>{passed ? '🚀' : '💪'}</Text>
              <Text
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 22,
                  fontWeight: '900',
                  color: COLORS.ink,
                  textAlign: 'center',
                }}
              >
                {passed ? `${world.title} Unlocked!` : `So Close! (${score}/${QUESTION_COUNT})`}
              </Text>
              <Text
                style={{
                  fontSize: 13.5,
                  color: COLORS.inkMuted,
                  textAlign: 'center',
                  lineHeight: 19,
                }}
              >
                {passed
                  ? `You nailed ${score}/${QUESTION_COUNT}! Earlier worlds stay open anytime if you want to collect their stickers too.`
                  : `Score at least ${PASS_SCORE}/${QUESTION_COUNT} to fast-track straight to ${world.title}.`}
              </Text>

              <View style={{ flexDirection: 'row', gap: 10, width: '100%', marginTop: 4 }}>
                {passed ? (
                  <Pressable
                    onPress={() => {
                      hapticSuccess();
                      onUnlocked(world.index);
                      onClose();
                    }}
                    style={{
                      flex: 1,
                      backgroundColor: world.accentColor,
                      borderRadius: 16,
                      paddingVertical: 14,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 15, fontWeight: '900', color: '#FFFFFF' }}>
                      Start {world.title} →
                    </Text>
                  </Pressable>
                ) : (
                  <>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        onClose();
                      }}
                      style={{
                        flex: 1,
                        backgroundColor: COLORS.paper,
                        borderRadius: 16,
                        paddingVertical: 13,
                        alignItems: 'center',
                        borderWidth: 1.5,
                        borderColor: COLORS.cardBorder,
                      }}
                    >
                      <Text style={{ fontSize: 14, fontWeight: '800', color: COLORS.ink }}>
                        Keep Climbing
                      </Text>
                    </Pressable>
                    <Pressable
                      onPress={() => {
                        hapticTap();
                        setSeed((s) => s + 1);
                        setQIndex(0);
                        setScore(0);
                        setSelectedId(null);
                        setFinished(false);
                      }}
                      style={{
                        flex: 1,
                        backgroundColor: world.accentColor,
                        borderRadius: 16,
                        paddingVertical: 13,
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 14, fontWeight: '900', color: '#FFFFFF' }}>
                        Try Again
                      </Text>
                    </Pressable>
                  </>
                )}
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}
