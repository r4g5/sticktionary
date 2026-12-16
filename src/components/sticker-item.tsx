import { Image } from 'expo-image';
import React, { useEffect } from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import type { PlacedSticker } from '@/types/vocab';

interface StickerItemProps {
  sticker: PlacedSticker;
  isWrongFlash: boolean;
  isHintPulse: boolean;
}

export const StickerItem = React.memo(function StickerItem({
  sticker,
  isWrongFlash,
  isHintPulse,
}: StickerItemProps) {
  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  const shakeX = useSharedValue(0);
  const peelY = useSharedValue(0);

  // Entry pop-in
  useEffect(() => {
    scale.value = withSpring(1, { damping: 14, stiffness: 180 });
    opacity.value = withTiming(1, { duration: 220 });
  }, []);

  // Peel-off animation when collected
  useEffect(() => {
    if (sticker.collected) {
      scale.value = withSequence(
        withTiming(1.22, { duration: 110, easing: Easing.out(Easing.quad) }),
        withTiming(0.2, { duration: 200, easing: Easing.in(Easing.back(1.5)) }),
      );
      peelY.value = withTiming(-48, { duration: 280 });
      opacity.value = withTiming(0, { duration: 240 });
    }
  }, [sticker.collected]);

  // Wrong-tap wiggle
  useEffect(() => {
    if (!isWrongFlash) return;
    shakeX.value = withSequence(
      withTiming(-8, { duration: 45 }),
      withTiming(8, { duration: 45 }),
      withTiming(-6, { duration: 45 }),
      withTiming(6, { duration: 45 }),
      withTiming(0, { duration: 45 }),
    );
  }, [isWrongFlash]);

  // Hint gentle bounce
  useEffect(() => {
    if (!isHintPulse) return;
    scale.value = withSequence(
      withTiming(1.18, { duration: 150 }),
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
        source={sticker.word.image}
        contentFit="contain"
        style={{
          width: '100%',
          height: '100%',
          // Drop shadow for tactile vinyl depth (supported on web & RN New Arch)
          filter: 'drop-shadow(0px 5px 5px rgba(20, 18, 25, 0.22))',
        }}
      />
    </Animated.View>
  );
});
