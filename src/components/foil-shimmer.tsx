import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import type { FoilTier } from '@/engine/daily-quests';

interface FoilShimmerProps {
  tier: FoilTier;
  borderRadius?: number;
}

/**
 * Lightweight animated diagonal glint overlay for Holographic and Gold-Foil stickers.
 * Zero extra dependencies — pure native-driver Animated sweep.
 */
export function FoilShimmer({ tier, borderRadius = 18 }: FoilShimmerProps) {
  const sweep = useRef(new Animated.Value(-1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(sweep, {
          toValue: 1,
          duration: 1850,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.delay(1400),
        Animated.timing(sweep, {
          toValue: -1,
          duration: 0,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [sweep]);

  const translateX = sweep.interpolate({
    inputRange: [-1, 1],
    outputRange: [-160, 180],
  });

  const sheenColor =
    tier === 'gold'
      ? 'rgba(254, 240, 138, 0.52)'
      : 'rgba(196, 181, 253, 0.48)';

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        borderRadius,
        overflow: 'hidden',
      }}
    >
      <Animated.View
        style={{
          position: 'absolute',
          top: -40,
          bottom: -40,
          width: 44,
          backgroundColor: sheenColor,
          transform: [{ translateX }, { rotate: '24deg' }],
        }}
      />
    </View>
  );
}
