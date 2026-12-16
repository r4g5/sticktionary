import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS } from '@/theme/colors';

export interface TapBurstEvent {
  id: number;
  x: number;
  y: number;
  kind: 'hit' | 'miss';
  label: string;
}

const PARTICLE_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const PARTICLE_COLORS = [
  '#FF6B4A',
  '#F59E0B',
  '#10B981',
  '#38BDF8',
  '#EC4899',
  '#A855F7',
  '#FBBF24',
  '#34D399',
];

function ParticleDot({ angleDeg, color }: { angleDeg: number; color: string }) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(1, {
      duration: 460,
      easing: Easing.out(Easing.cubic),
    });
  }, []);

  const rad = (angleDeg * Math.PI) / 180;
  const dist = 48;

  const style = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [
      { translateX: Math.cos(rad) * dist * progress.value },
      { translateY: Math.sin(rad) * dist * progress.value },
      { scale: 1 - progress.value * 0.55 },
    ],
  }));

  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          width: 9,
          height: 9,
          borderRadius: 4.5,
          backgroundColor: color,
        },
        style,
      ]}
    />
  );
}

export function TapBurst({ event }: { event: TapBurstEvent }) {
  const floatY = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    floatY.value = withTiming(-36, {
      duration: 620,
      easing: Easing.out(Easing.quad),
    });
    opacity.value = withTiming(0, {
      duration: 620,
      easing: Easing.in(Easing.quad),
    });
  }, [event.id]);

  const labelStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: floatY.value }],
  }));

  return (
    <View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: event.x,
        top: event.y,
        zIndex: 800,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {event.kind === 'hit' &&
        PARTICLE_ANGLES.map((deg, idx) => (
          <ParticleDot
            key={deg}
            angleDeg={deg}
            color={PARTICLE_COLORS[idx % PARTICLE_COLORS.length]}
          />
        ))}

      <Animated.View
        style={[
          {
            position: 'absolute',
            backgroundColor: event.kind === 'hit' ? COLORS.mint : COLORS.danger,
            paddingHorizontal: 11,
            paddingVertical: 5,
            borderRadius: 999,
            boxShadow: '0 4px 10px rgba(0,0,0,0.18)',
          },
          labelStyle,
        ]}
      >
        <Text
          numberOfLines={1}
          style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '800' }}
        >
          {event.label}
        </Text>
      </Animated.View>
    </View>
  );
}
