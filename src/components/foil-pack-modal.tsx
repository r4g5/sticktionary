import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, Text, View } from 'react-native';
import { FoilShimmer } from '@/components/foil-shimmer';
import { getAllLiveWords } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import type { FoilTier } from '@/engine/daily-quests';
import { playCombo, playPeel, playStick, playWin } from '@/services/sounds';
import { hapticImpact, hapticSuccess, hapticTap, playCallout, speakWord } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';

const TROPHY_STICKER = require('../../assets/stickers/indie-vinyl/sports-gear/trophy.webp');

interface FoilPackModalProps {
  visible: boolean;
  onClose: () => void;
}

export function FoilPackModal({ visible, onClose }: FoilPackModalProps) {
  const allWords = useMemo(() => getAllLiveWords(), []);
  const allWordIds = useMemo(() => allWords.map((w) => w.id), [allWords]);
  const wordById = useMemo(() => new Map(allWords.map((w) => [w.id, w])), [allWords]);

  const activeStyle = useProgressStore((s) => s.activeStyle);
  const unopenedFoilPacks = useProgressStore((s) => s.unopenedFoilPacks ?? 0);
  const openFoilPack = useProgressStore((s) => s.openFoilPack);
  const addStickerToBook = useProgressStore((s) => s.addStickerToBook);

  const [revealed, setRevealed] = useState<{ wordId: string; tier: FoilTier } | null>(null);
  const [stuckToBoard, setStuckToBoard] = useState(false);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const popAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    if (!visible) {
      setRevealed(null);
      setStuckToBoard(false);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.05, duration: 750, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1.0, duration: 750, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [visible, pulseAnim]);

  const handleRipOpen = () => {
    const result = openFoilPack(allWordIds);
    if (!result) {
      onClose();
      return;
    }
    setRevealed(result);
    setStuckToBoard(false);
    popAnim.setValue(0.3);
    Animated.spring(popAnim, {
      toValue: 1,
      friction: 5,
      tension: 120,
      useNativeDriver: true,
    }).start();

    hapticSuccess();
    playWin();
    const w = wordById.get(result.wordId);
    if (w) {
      setTimeout(() => speakWord(w.word), 320);
      setTimeout(() => playCallout('foil_rip'), 950);
    }
  };

  const handleStickOnBoard = () => {
    if (!revealed) return;
    addStickerToBook(revealed.wordId);
    setStuckToBoard(true);
    playStick();
    hapticImpact();
  };

  const handleOpenNext = () => {
    hapticTap();
    playPeel();
    setRevealed(null);
    setStuckToBoard(false);
  };

  const revealedWord = revealed ? wordById.get(revealed.wordId) : null;
  const isGold = revealed?.tier === 'gold';

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(15, 23, 42, 0.72)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
        }}
      >
        <View
          style={{
            width: '100%',
            maxWidth: 340,
            backgroundColor: COLORS.card,
            borderRadius: 30,
            borderCurve: 'continuous',
            borderWidth: 2,
            borderColor: revealed ? (isGold ? '#F59E0B' : '#818CF8') : '#C084FC',
            padding: 24,
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 18px 44px rgba(0, 0, 0, 0.28)',
          }}
        >
          {!revealed ? (
            <>
              <View
                style={{
                  backgroundColor: '#F3E8FF',
                  paddingHorizontal: 12,
                  paddingVertical: 5,
                  borderRadius: 999,
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: '900', color: '#7E22CE', letterSpacing: 0.7 }}>
                  ✨ PEEL OF THE DAY • {unopenedFoilPacks} PACK{unopenedFoilPacks === 1 ? '' : 'S'}
                </Text>
              </View>

              <Text style={{ fontFamily: FONTS.display, fontSize: 24, fontWeight: '900', color: COLORS.ink, textAlign: 'center' }}>
                Mystery Foil Blind-Bag!
              </Text>
              <Text style={{ fontSize: 13.5, color: COLORS.inkMuted, textAlign: 'center', lineHeight: 19 }}>
                Rip open to unlock a rare Holographic or Gold-Foil vinyl sticker for your Sticktionary & Board.
              </Text>

              <Animated.View style={{ transform: [{ scale: pulseAnim }], marginVertical: 6 }}>
                <Pressable
                  onPress={() => {
                    playCombo(4);
                    handleRipOpen();
                  }}
                  style={({ pressed }) => ({
                    width: 168,
                    height: 204,
                    borderRadius: 24,
                    borderCurve: 'continuous',
                    backgroundColor: '#6D28D9',
                    borderWidth: 3,
                    borderColor: '#FDE68A',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    padding: 16,
                    opacity: pressed ? 0.9 : 1,
                    boxShadow: '0 14px 30px rgba(109, 40, 217, 0.4)',
                  })}
                >
                  <FoilShimmer tier="gold" borderRadius={22} />
                  <View
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 14,
                      right: 14,
                      height: 4,
                      borderRadius: 2,
                      backgroundColor: 'rgba(253, 230, 138, 0.65)',
                    }}
                  />
                  <Image
                    source={TROPHY_STICKER}
                    contentFit="contain"
                    style={{
                      width: 78,
                      height: 78,
                      filter: 'drop-shadow(0px 4px 10px rgba(253, 230, 138, 0.55))',
                    }}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: '900',
                      color: '#FEF3C7',
                      textAlign: 'center',
                      letterSpacing: 0.6,
                    }}
                  >
                    FOIL PACK
                  </Text>
                  <View
                    style={{
                      backgroundColor: '#FDE68A',
                      paddingHorizontal: 12,
                      paddingVertical: 5,
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ fontSize: 11, fontWeight: '900', color: '#581C87' }}>
                      TAP TO RIP OPEN
                    </Text>
                  </View>
                </Pressable>
              </Animated.View>

              <Pressable onPress={onClose} style={{ paddingVertical: 6 }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: COLORS.inkMuted }}>
                  Save for later
                </Text>
              </Pressable>
            </>
          ) : (
            <>
              <View
                style={{
                  backgroundColor: isGold ? '#FEF3C7' : '#E0E7FF',
                  paddingHorizontal: 14,
                  paddingVertical: 6,
                  borderRadius: 999,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    fontWeight: '900',
                    color: isGold ? '#B45309' : '#4338CA',
                    letterSpacing: 0.8,
                  }}
                >
                  {isGold ? '👑 ULTRA-RARE GOLD FOIL!' : '✨ HOLOGRAPHIC FOIL!'}
                </Text>
              </View>

              <Animated.View
                style={{
                  transform: [{ scale: popAnim }],
                  width: 174,
                  height: 174,
                  borderRadius: 28,
                  borderCurve: 'continuous',
                  backgroundColor: isGold ? '#FFFBEB' : '#EEF2FF',
                  borderWidth: 3,
                  borderColor: isGold ? '#F59E0B' : '#6366F1',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: isGold
                    ? '0 10px 28px rgba(245, 158, 11, 0.35)'
                    : '0 10px 28px rgba(99, 102, 241, 0.35)',
                }}
              >
                <FoilShimmer tier={revealed.tier} borderRadius={26} />
                {revealedWord && (
                  <Image
                    source={resolveStickerImage(revealedWord, activeStyle)}
                    contentFit="contain"
                    style={{ width: 130, height: 130 }}
                  />
                )}
                <View style={{ position: 'absolute', top: 10, left: 12 }}>
                  <Text style={{ fontSize: 18 }}>{isGold ? '🌟' : '✨'}</Text>
                </View>
                <View style={{ position: 'absolute', bottom: 10, right: 12 }}>
                  <Text style={{ fontSize: 18 }}>{isGold ? '👑' : '💎'}</Text>
                </View>
              </Animated.View>

              <View style={{ alignItems: 'center', gap: 2 }}>
                <Text style={{ fontFamily: FONTS.display, fontSize: 26, fontWeight: '900', color: COLORS.ink }}>
                  {revealedWord?.word ?? revealed.wordId}
                </Text>
                <Text style={{ fontSize: 13, fontWeight: '600', color: COLORS.inkMuted }}>
                  Added to your Sticktionary Foil Collection
                </Text>
              </View>

              <View style={{ width: '100%', gap: 10 }}>
                <Pressable
                  onPress={handleStickOnBoard}
                  disabled={stuckToBoard}
                  style={({ pressed }) => ({
                    width: '100%',
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    backgroundColor: stuckToBoard ? COLORS.mintSoft : COLORS.indigo,
                    borderRadius: 16,
                    borderCurve: 'continuous',
                    paddingVertical: 13,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <Ionicons
                    name={stuckToBoard ? 'checkmark-circle' : 'easel'}
                    size={18}
                    color={stuckToBoard ? COLORS.mint : '#FFFFFF'}
                  />
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: '800',
                      color: stuckToBoard ? COLORS.mint : '#FFFFFF',
                    }}
                  >
                    {stuckToBoard ? 'Stuck on My Board!' : 'Stick on My Board'}
                  </Text>
                </Pressable>

                {unopenedFoilPacks > 0 ? (
                  <Pressable
                    onPress={handleOpenNext}
                    style={({ pressed }) => ({
                      width: '100%',
                      backgroundColor: '#7E22CE',
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      paddingVertical: 13,
                      alignItems: 'center',
                      opacity: pressed ? 0.85 : 1,
                    })}
                  >
                    <Text style={{ fontSize: 15, fontWeight: '800', color: '#FFFFFF' }}>
                      Open Next Foil Pack ({unopenedFoilPacks} left)
                    </Text>
                  </Pressable>
                ) : (
                  <Pressable
                    onPress={onClose}
                    style={({ pressed }) => ({
                      width: '100%',
                      backgroundColor: COLORS.coral,
                      borderRadius: 16,
                      borderCurve: 'continuous',
                      paddingVertical: 13,
                      alignItems: 'center',
                      opacity: pressed ? 0.85 : 1,
                    })}
                  >
                    <Text style={{ fontSize: 15, fontWeight: '800', color: '#FFFFFF' }}>
                      Awesome!
                    </Text>
                  </Pressable>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}
