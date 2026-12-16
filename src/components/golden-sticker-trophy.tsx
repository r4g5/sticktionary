import { Ionicons } from '@expo/vector-icons';
import { Image, type ImageSource } from 'expo-image';
import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { COLORS } from '@/theme/colors';

function TwinkleSparkle({
  left,
  top,
  size,
  delayMs,
}: {
  left: number;
  top: number;
  size: number;
  delayMs: number;
}) {
  const pulse = useSharedValue(0.35);

  useEffect(() => {
    pulse.value = withDelay(
      delayMs,
      withRepeat(
        withSequence(
          withTiming(1, { duration: 700, easing: Easing.inOut(Easing.quad) }),
          withTiming(0.25, { duration: 700, easing: Easing.inOut(Easing.quad) }),
        ),
        -1,
        false,
      ),
    );
  }, [delayMs]);

  const animStyle = useAnimatedStyle(() => ({
    opacity: pulse.value,
    transform: [{ scale: 0.7 + pulse.value * 0.45 }],
  }));

  return (
    <Animated.Text
      pointerEvents="none"
      style={[
        {
          position: 'absolute',
          left,
          top,
          fontSize: size,
          color: '#F59E0B',
          fontWeight: '900',
        },
        animStyle,
      ]}
    >
      ✦
    </Animated.Text>
  );
}

interface GoldenStickerTrophyProps {
  title: string;
  image: ImageSource | number;
  unlocked: boolean;
  allGold: boolean;
  completedPacks: number;
  totalPacks: number;
  onPress: () => void;
}

export function GoldenStickerTrophy({
  title,
  image,
  unlocked,
  allGold,
  completedPacks,
  totalPacks,
  onPress,
}: GoldenStickerTrophyProps) {
  const shimmerScale = useSharedValue(1);

  useEffect(() => {
    if (!unlocked) return;
    shimmerScale.value = withRepeat(
      withSequence(
        withTiming(1.04, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
        withTiming(1.0, { duration: 1500, easing: Easing.inOut(Easing.sin) }),
      ),
      -1,
      false,
    );
  }, [unlocked]);

  const stickerAnimStyle = useAnimatedStyle(() => ({
    transform: [{ scale: shimmerScale.value }],
  }));

  const pct = totalPacks > 0 ? Math.round((completedPacks / totalPacks) * 100) : 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        width: '47.5%',
        backgroundColor: unlocked ? '#FFFDF5' : COLORS.card,
        borderRadius: 24,
        borderCurve: 'continuous',
        borderWidth: unlocked ? 2 : 1.5,
        borderColor: allGold ? '#D97706' : unlocked ? '#F59E0B' : COLORS.cardBorder,
        padding: 14,
        alignItems: 'center',
        gap: 10,
        opacity: pressed ? 0.85 : 1,
        boxShadow: unlocked
          ? '0 8px 22px rgba(245, 158, 11, 0.24)'
          : '0 2px 8px rgba(30, 36, 48, 0.04)',
      })}
    >
      {/* Golden Medallion Backdrop */}
      <View
        style={{
          width: 104,
          height: 104,
          borderRadius: 52,
          backgroundColor: unlocked ? '#FEF3C7' : COLORS.paper,
          borderWidth: unlocked ? 4 : 2,
          borderStyle: unlocked ? 'solid' : 'dashed',
          borderColor: unlocked ? '#F59E0B' : '#D6CBB9',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Animated.View style={unlocked ? stickerAnimStyle : undefined}>
          <Image
            source={image}
            contentFit="contain"
            style={{
              width: 72,
              height: 72,
              opacity: unlocked ? 1 : 0.28,
              filter: unlocked
                ? 'drop-shadow(0px 0px 8px rgba(245, 158, 11, 0.65))'
                : 'grayscale(100%)',
            }}
          />
        </Animated.View>

        {unlocked ? (
          <>
            <TwinkleSparkle left={6} top={8} size={15} delayMs={0} />
            <TwinkleSparkle left={84} top={12} size={13} delayMs={350} />
            <TwinkleSparkle left={80} top={78} size={16} delayMs={700} />
            <TwinkleSparkle left={10} top={76} size={12} delayMs={1050} />
          </>
        ) : (
          <View
            style={{
              position: 'absolute',
              bottom: 4,
              right: 4,
              width: 24,
              height: 24,
              borderRadius: 12,
              backgroundColor: COLORS.ink,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="lock-closed" size={12} color="#FFFFFF" />
          </View>
        )}
      </View>

      <View style={{ alignItems: 'center', gap: 3, width: '100%' }}>
        <Text
          numberOfLines={1}
          style={{ fontSize: 14, fontWeight: '900', color: COLORS.ink, textAlign: 'center' }}
        >
          {title}
        </Text>

        {unlocked ? (
          <View
            style={{
              backgroundColor: allGold ? '#F59E0B' : '#FEF3C7',
              paddingHorizontal: 9,
              paddingVertical: 3,
              borderRadius: 999,
            }}
          >
            <Text
              style={{
                fontSize: 10,
                fontWeight: '900',
                color: allGold ? '#FFFFFF' : '#B45309',
              }}
            >
              {allGold ? '✦ ALL-GOLD MASTER' : '✦ GOLDEN STICKER'}
            </Text>
          </View>
        ) : (
          <View style={{ width: '100%', gap: 4 }}>
            <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted, textAlign: 'center' }}>
              {completedPacks} / {totalPacks} packs
            </Text>
            <View
              style={{
                height: 5,
                borderRadius: 999,
                backgroundColor: COLORS.paper,
                overflow: 'hidden',
              }}
            >
              <View
                style={{
                  width: `${pct}%`,
                  height: '100%',
                  borderRadius: 999,
                  backgroundColor: '#F59E0B',
                }}
              />
            </View>
          </View>
        )}
      </View>
    </Pressable>
  );
}
