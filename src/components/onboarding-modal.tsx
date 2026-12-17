import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { Modal, Pressable, Text, View } from 'react-native';
import { TapBurst, type TapBurstEvent } from '@/components/tap-burst';
import { playMiss, playPeel, playWin } from '@/services/sounds';
import {
  hapticError,
  hapticSuccess,
  hapticTap,
  playPraise,
  playWelcome,
  speakWord,
  stopSpeaking,
} from '@/services/speech';
import { COLORS } from '@/theme/colors';

const DEMO_STICKERS = [
  {
    id: 'pizza',
    label: 'Pizza',
    image: require('../../assets/stickers/indie-vinyl/meals-and-street-food/pizza.webp'),
    left: 26,
    top: 24,
    rot: '-14deg',
  },
  {
    id: 'fox',
    label: 'Fox',
    image: require('../../assets/stickers/indie-vinyl/wild-and-forest/fox.webp'),
    left: 168,
    top: 22,
    rot: '12deg',
  },
  {
    id: 'apple',
    label: 'Apple',
    image: require('../../assets/stickers/indie-vinyl/fruit-and-veg/apple.webp'),
    left: 94,
    top: 96,
    rot: '-6deg',
  },
  {
    id: 'donut',
    label: 'Donut',
    image: require('../../assets/stickers/indie-vinyl/cafe-and-bakery/donut.webp'),
    left: 184,
    top: 138,
    rot: '18deg',
  },
] as const;

interface OnboardingModalProps {
  visible: boolean;
  onComplete: () => void;
}

export function OnboardingModal({ visible, onComplete }: OnboardingModalProps) {
  const [peeledApple, setPeeledApple] = useState(false);
  const [burst, setBurst] = useState<TapBurstEvent | null>(null);

  useEffect(() => {
    if (visible) {
      setPeeledApple(false);
      const t = setTimeout(() => playWelcome(), 300);
      return () => {
        clearTimeout(t);
        stopSpeaking();
      };
    }
  }, [visible]);

  const handleTap = (id: string, label: string, x: number, y: number) => {
    if (peeledApple) return;
    if (id === 'apple') {
      setPeeledApple(true);
      playPeel();
      setTimeout(() => playWin(), 180);
      setTimeout(() => playPraise(), 320);
      hapticSuccess();
      setBurst({ id: Date.now(), x, y, kind: 'hit', label: 'Peeled!' });
    } else {
      playMiss();
      hapticError();
      speakWord(label);
      setBurst({ id: Date.now(), x, y, kind: 'miss', label: `That's ${label}!` });
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onComplete}>
      <View
        style={{
          flex: 1,
          backgroundColor: 'rgba(30, 36, 48, 0.65)',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 22,
        }}
      >
        <View
          style={{
            width: '100%',
            maxWidth: 360,
            backgroundColor: COLORS.card,
            borderRadius: 30,
            borderCurve: 'continuous',
            padding: 24,
            alignItems: 'center',
            gap: 16,
            boxShadow: '0 18px 44px rgba(0,0,0,0.28)',
          }}
        >
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.coral, letterSpacing: 1 }}>
              WELCOME TO STICKTIONARY
            </Text>
            <Text style={{ fontSize: 22, fontWeight: '900', color: COLORS.ink, textAlign: 'center' }}>
              {peeledApple ? 'You’re a natural!' : 'Tap the APPLE to peel it'}
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.inkMuted, textAlign: 'center' }}>
              {peeledApple
                ? 'Explore 162 die-cut stickers across Piles, Quick Pick, Spelling & FSRS Smart Review.'
                : 'Learn English vocabulary by spotting & peeling die-cut vinyl stickers.'}
            </Text>
          </View>

          {/* Mini Interactive Sticker Board */}
          <View
            style={{
              width: 296,
              height: 236,
              backgroundColor: COLORS.paper,
              borderRadius: 24,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: COLORS.cardBorder,
              overflow: 'hidden',
            }}
          >
            {DEMO_STICKERS.map((st) => {
              if (st.id === 'apple' && peeledApple) return null;
              return (
                <Pressable
                  key={st.id}
                  onPress={() => handleTap(st.id, st.label, st.left + 48, st.top + 48)}
                  style={{
                    position: 'absolute',
                    left: st.left,
                    top: st.top,
                    width: 96,
                    height: 96,
                    transform: [{ rotate: st.rot }],
                  }}
                >
                  <Image
                    source={st.image}
                    contentFit="contain"
                    style={{
                      width: 96,
                      height: 96,
                      filter: 'drop-shadow(0px 5px 5px rgba(20, 18, 25, 0.22))',
                    }}
                  />
                </Pressable>
              );
            })}

            {peeledApple && (
              <View
                pointerEvents="none"
                style={{
                  position: 'absolute',
                  left: 94,
                  top: 108,
                  width: 96,
                  alignItems: 'center',
                }}
              >
                <Ionicons name="checkmark-circle" size={44} color={COLORS.mint} />
              </View>
            )}

            {burst && <TapBurst key={burst.id} event={burst} />}
          </View>

          <Pressable
            onPress={() => {
              hapticTap();
              onComplete();
            }}
            style={({ pressed }) => ({
              width: '100%',
              backgroundColor: peeledApple ? COLORS.mint : COLORS.paper,
              borderRadius: 16,
              borderCurve: 'continuous',
              paddingVertical: 14,
              alignItems: 'center',
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Text
              style={{
                fontSize: 15,
                fontWeight: '800',
                color: peeledApple ? '#FFFFFF' : COLORS.inkMuted,
              }}
            >
              {peeledApple ? 'Start Exploring!' : 'Skip Intro'}
            </Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}
