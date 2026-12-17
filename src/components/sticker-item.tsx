import { Image } from 'expo-image';
import React, { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { resolveStickerImage } from '@/data/style-skins';
import { useProgressStore } from '@/store/use-progress-store';
import type { PlacedSticker } from '@/types/vocab';

interface StickerItemProps {
  sticker: PlacedSticker;
  dealIndex?: number;
  isWrongFlash: boolean;
  isHintPulse: boolean;
  isDragging?: boolean;
}

export const StickerItem = React.memo(function StickerItem({
  sticker,
  dealIndex = 0,
  isWrongFlash,
  isHintPulse,
  isDragging = false,
}: StickerItemProps) {
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const scale = useSharedValue(0.45);
  const opacity = useSharedValue(0);
  const shakeX = useSharedValue(0);
  const peelY = useSharedValue(-28);

  // Staggered tumble-in deal animation
  useEffect(() => {
    const delay = Math.min(dealIndex * 18, 340);
    scale.value = withDelay(delay, withSpring(1, { damping: 13, stiffness: 190 }));
    peelY.value = withDelay(delay, withSpring(0, { damping: 14, stiffness: 180 }));
    opacity.value = withDelay(delay, withTiming(1, { duration: 180 }));
  }, []);

  // Rummage Mode pickup lift
  useEffect(() => {
    if (sticker.collected) return;
    scale.value = withSpring(isDragging ? 1.14 : 1, { damping: 14, stiffness: 240 });
  }, [isDragging, sticker.collected]);

  // Peel-off animation when collected
  useEffect(() => {
    if (sticker.collected) {
      scale.value = withSequence(
        withTiming(1.24, { duration: 105, easing: Easing.out(Easing.quad) }),
        withTiming(0.2, { duration: 195, easing: Easing.in(Easing.back(1.5)) }),
      );
      peelY.value = withTiming(-52, { duration: 280 });
      opacity.value = withTiming(0, { duration: 240 });
    }
  }, [sticker.collected]);

  // Wrong-tap wiggle
  useEffect(() => {
    if (!isWrongFlash) return;
    shakeX.value = withSequence(
      withTiming(-9, { duration: 42 }),
      withTiming(9, { duration: 42 }),
      withTiming(-6, { duration: 42 }),
      withTiming(6, { duration: 42 }),
      withTiming(0, { duration: 42 }),
    );
  }, [isWrongFlash]);

  // Hint gentle bounce
  useEffect(() => {
    if (!isHintPulse) return;
    scale.value = withSequence(
      withTiming(1.2, { duration: 140 }),
      withSpring(1, { damping: 8, stiffness: 200 }),
    );
  }, [isHintPulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [
      { translateX: shakeX.value },
      { translateY: peelY.value },
      { rotate: `${sticker.rotation}deg` },
      { scale: scale.value },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left: sticker.cx - sticker.renderWidth / 2,
          top: sticker.cy - sticker.renderHeight / 2,
          width: sticker.renderWidth,
          height: sticker.renderHeight,
          zIndex: sticker.zIndex,
        },
        animatedStyle,
      ]}
    >
      <Image
        source={resolveStickerImage(sticker.word, activeStyle)}
        contentFit="contain"
        style={{
          width: '100%',
          height: '100%',
          filter: isDragging
            ? 'drop-shadow(0px 14px 12px rgba(20, 18, 25, 0.34))'
            : 'drop-shadow(0px 5px 5px rgba(20, 18, 25, 0.22))',
        }}
      />
    </Animated.View>
  );
});
