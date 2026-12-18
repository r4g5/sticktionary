import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React, { useEffect, useRef } from 'react';
import { Alert, Animated, Pressable, Text, View } from 'react-native';
import {
  JOURNEY_WORLDS,
  type FastTrackOffer,
  type JourneyStop,
  type JourneyWorld,
} from '@/data/journey';
import { resolveStickerImage } from '@/data/style-skins';
import { MEDAL_META } from '@/engine/medals';
import { hapticError, hapticSuccess, hapticTap } from '@/services/speech';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';
import type { ArtStyleId } from '@/types/vocab';

interface JourneyPathProps {
  stopsByWorld: JourneyStop[][];
  activeStyle: ArtStyleId;
  fastTrackOffer: FastTrackOffer | null;
  ghostJourneyActive?: boolean;
  ghostClearedPackIds?: string[];
  onOpenStop: (stop: JourneyStop) => void;
  onAcceptFastTrack: (targetWorldIndex: number) => void;
  onDismissFastTrack: (targetWorldIndex: number) => void;
  onRequestJumpWorld: (world: JourneyWorld) => void;
}

// Winding S-curve horizontal offsets (px from center) for up to 8 stops per world
const CURVE_OFFSETS = [-64, -18, 52, 72, 24, -46, -68, 0];

function getOffsetForStop(stopIndex: number, isBoss: boolean): number {
  if (isBoss) return 0;
  return CURVE_OFFSETS[stopIndex % CURVE_OFFSETS.length];
}

function PulsingHalo({ color }: { color: string }) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1100,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1100,
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const scale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.24],
  });
  const opacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.55, 0.05],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        width: 96,
        height: 96,
        borderRadius: 48,
        borderWidth: 4,
        borderColor: color,
        transform: [{ scale }],
        opacity,
      }}
    />
  );
}

function SteppingConnector({
  fromX,
  toX,
  completed,
  accentColor,
}: {
  fromX: number;
  toX: number;
  completed: boolean;
  accentColor: string;
}) {
  const dots = [0.22, 0.5, 0.78];
  return (
    <View style={{ height: 30, width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      {dots.map((t, idx) => {
        const x = fromX + (toX - fromX) * t;
        const y = (idx - 1) * 9;
        return (
          <View
            key={idx}
            style={{
              position: 'absolute',
              width: completed ? 8 : 7,
              height: completed ? 8 : 7,
              borderRadius: 4,
              backgroundColor: completed ? accentColor : '#DDD5C7',
              transform: [{ translateX: x }, { translateY: y }],
            }}
          />
        );
      })}
    </View>
  );
}

export function JourneyPath({
  stopsByWorld,
  activeStyle,
  fastTrackOffer,
  ghostJourneyActive = false,
  ghostClearedPackIds = [],
  onOpenStop,
  onAcceptFastTrack,
  onDismissFastTrack,
  onRequestJumpWorld,
}: JourneyPathProps) {
  const ghostSet = new Set(ghostClearedPackIds);
  return (
    <View style={{ gap: 22 }}>
      {/* Smart Auto Fast-Track Offer Card */}
      {fastTrackOffer && (
        <View
          style={{
            backgroundColor: '#312E81',
            borderRadius: 24,
            borderCurve: 'continuous',
            borderWidth: 2,
            borderColor: '#A5B4FC',
            padding: 16,
            gap: 10,
            boxShadow: '0 8px 20px rgba(49, 46, 129, 0.22)',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 28 }}>🚀</Text>
            <View style={{ flex: 1, gap: 2 }}>
              <Text
                style={{
                  fontSize: 11,
                  fontWeight: '900',
                  color: '#FDE68A',
                  letterSpacing: 0.8,
                }}
              >
                SMART FAST-TRACK AVAILABLE
              </Text>
              <Text
                style={{
                  fontFamily: FONTS.bold,
                  fontSize: 16,
                  fontWeight: '900',
                  color: '#FFFFFF',
                }}
              >
                Too easy? Jump to {fastTrackOffer.targetWorldTitle}!
              </Text>
              <Text style={{ fontSize: 12.5, color: '#E0E7FF', lineHeight: 17 }}>
                {fastTrackOffer.reason}
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Pressable
              onPress={() => {
                hapticSuccess();
                onAcceptFastTrack(fastTrackOffer.targetWorldIndex);
              }}
              style={({ pressed }) => ({
                flex: 1,
                backgroundColor: '#FBBF24',
                borderRadius: 14,
                paddingVertical: 11,
                alignItems: 'center',
                opacity: pressed ? 0.88 : 1,
              })}
            >
              <Text style={{ fontSize: 13.5, fontWeight: '900', color: '#1E1B4B' }}>
                🚀 Fast-Track ({fastTrackOffer.targetCefr})
              </Text>
            </Pressable>
            <Pressable
              onPress={() => {
                hapticTap();
                onDismissFastTrack(fastTrackOffer.targetWorldIndex);
              }}
              style={({ pressed }) => ({
                backgroundColor: 'rgba(255,255,255,0.14)',
                borderRadius: 14,
                paddingVertical: 11,
                paddingHorizontal: 14,
                alignItems: 'center',
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <Text style={{ fontSize: 13, fontWeight: '800', color: '#E0E7FF' }}>
                Later
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      {/* 6 Themed Worlds */}
      {JOURNEY_WORLDS.map((world, wIdx) => {
        const stops = stopsByWorld[wIdx] ?? [];
        const completedInWorld = stops.filter((s) => s.completed).length;
        const worldUnlocked = stops.some((s) => s.unlocked);
        const worldCompleted = stops.length > 0 && completedInWorld >= stops.length;

        return (
          <View key={world.id} style={{ gap: 6 }}>
            {/* World Banner */}
            <View
              style={{
                backgroundColor: worldUnlocked ? world.accentColor : '#EFECE6',
                borderRadius: 22,
                borderCurve: 'continuous',
                borderWidth: 1.5,
                borderColor: worldUnlocked ? world.accentColor : '#DDD5C7',
                paddingHorizontal: 16,
                paddingVertical: 14,
                gap: 8,
                boxShadow: worldUnlocked
                  ? '0 6px 16px rgba(30, 36, 48, 0.12)'
                  : 'none',
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <View style={{ flex: 1, gap: 2 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <View
                      style={{
                        backgroundColor: worldUnlocked
                          ? 'rgba(255,255,255,0.22)'
                          : '#E5DFD3',
                        paddingHorizontal: 8,
                        paddingVertical: 2,
                        borderRadius: 999,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 10.5,
                          fontWeight: '900',
                          color: worldUnlocked ? '#FFFFFF' : COLORS.inkMuted,
                        }}
                      >
                        {world.cefrBadge}
                      </Text>
                    </View>
                    <Text
                      style={{
                        fontSize: 11.5,
                        fontWeight: '800',
                        color: worldUnlocked ? 'rgba(255,255,255,0.9)' : COLORS.inkMuted,
                        fontVariant: ['tabular-nums'],
                      }}
                    >
                      {completedInWorld}/{stops.length} cleared
                    </Text>
                  </View>
                  <Text
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 19,
                      fontWeight: '900',
                      color: worldUnlocked ? '#FFFFFF' : COLORS.ink,
                    }}
                  >
                    {world.title} {worldCompleted ? '👑' : ''}
                  </Text>
                  <Text
                    style={{
                      fontSize: 12,
                      fontWeight: '600',
                      color: worldUnlocked ? 'rgba(255,255,255,0.88)' : COLORS.inkMuted,
                    }}
                  >
                    {world.subtitle}
                  </Text>
                </View>

                {/* Manual "Jump Here" button on locked Worlds */}
                {!worldUnlocked && (
                  <Pressable
                    onPress={() => {
                      hapticTap();
                      onRequestJumpWorld(world);
                    }}
                    style={({ pressed }) => ({
                      backgroundColor: COLORS.ink,
                      borderRadius: 14,
                      paddingHorizontal: 12,
                      paddingVertical: 9,
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 4,
                      opacity: pressed ? 0.85 : 1,
                    })}
                  >
                    <Text style={{ fontSize: 12, fontWeight: '900', color: '#FDE68A' }}>
                      ⚡ Jump Here
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>

            {/* Winding S-Curve Stepping Stones */}
            <View style={{ paddingVertical: 14, alignItems: 'center' }}>
              {stops.map((stop, sIdx) => {
                const xOffset = getOffsetForStop(sIdx, stop.isBoss);
                const nextStopInWorld = stops[sIdx + 1];
                const nextXOffset = nextStopInWorld
                  ? getOffsetForStop(sIdx + 1, nextStopInWorld.isBoss)
                  : 0;
                const isGhostCleared = ghostSet.has(stop.packId);
                const heroWord = stop.pack.words[0];
                const checkpointPreview = stop.isCheckpoint
                  ? [stop.pack.words[0], stop.pack.words[4], stop.pack.words[8]].filter(Boolean)
                  : [];
                const nodeSize = stop.isBoss ? 92 : stop.isCheckpoint ? 86 : 80;

                const ringColor = !stop.unlocked
                  ? '#D6CEC0'
                  : ghostJourneyActive
                    ? isGhostCleared
                      ? '#7C3AED'
                      : '#A78BFA'
                    : stop.isGold
                      ? '#F59E0B'
                      : stop.isCheckpoint
                        ? '#4F46E5'
                        : stop.completed
                          ? world.accentColor
                          : stop.isNext
                            ? world.accentColor
                            : world.borderColor;

                const fillBg = !stop.unlocked
                  ? '#EDE8DE'
                  : ghostJourneyActive
                    ? isGhostCleared
                      ? '#EDE9FE'
                      : '#F5F3FF'
                    : stop.isBoss
                      ? '#FAF5FF'
                      : stop.isCheckpoint
                        ? '#EEF2FF'
                        : stop.isGold
                          ? '#FFFBEB'
                          : COLORS.card;

                return (
                  <React.Fragment key={stop.packId}>
                    <View
                      style={{
                        alignItems: 'center',
                        transform: [{ translateX: xOffset }],
                      }}
                    >
                      {/* Floating NEXT / BOSS pill */}
                      {stop.isNext && (
                        <View
                          style={{
                            marginBottom: 6,
                            backgroundColor: world.accentColor,
                            paddingHorizontal: 12,
                            paddingVertical: 4,
                            borderRadius: 999,
                            boxShadow: '0 4px 10px rgba(30, 36, 48, 0.16)',
                          }}
                        >
                          <Text
                            style={{
                              fontSize: 11,
                              fontWeight: '900',
                              color: '#FFFFFF',
                              letterSpacing: 0.7,
                            }}
                          >
                            {stop.isBoss
                              ? '🔥 WORLD BOSS'
                              : stop.isCheckpoint
                                ? '🔀 MIXED REVIEW'
                                : '▶ NEXT STOP'}
                          </Text>
                        </View>
                      )}

                      {/* Circular 3D Sticker Node */}
                      <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                        {stop.isNext && <PulsingHalo color={world.accentColor} />}

                        <Pressable
                          onPress={() => {
                            if (!stop.unlocked) {
                              hapticError();
                              Alert.alert(
                                'Stop Locked 🔒',
                                `Clear the previous stop to unlock ${stop.pack.title} — or tap "⚡ Jump Here" on ${world.title} to fast-track ahead!`,
                              );
                              return;
                            }
                            hapticTap();
                            onOpenStop(stop);
                          }}
                          style={({ pressed }) => ({
                            width: nodeSize,
                            height: nodeSize,
                            borderRadius: nodeSize / 2,
                            backgroundColor: fillBg,
                            borderWidth: stop.isNext ? 4 : 3,
                            borderBottomWidth: pressed ? 3 : 7,
                            borderColor: ringColor,
                            alignItems: 'center',
                            justifyContent: 'center',
                            transform: [{ scale: pressed ? 0.94 : 1 }],
                            boxShadow: stop.unlocked
                              ? '0 6px 14px rgba(30, 36, 48, 0.12)'
                              : 'none',
                          })}
                        >
                          {stop.isCheckpoint && checkpointPreview.length >= 2 ? (
                            <View style={{ width: 64, height: 52, opacity: stop.unlocked ? 1 : 0.35 }}>
                              {checkpointPreview.map((w, idx) => {
                                const pos = [
                                  { left: 0, top: 10, rot: '-16deg' },
                                  { left: 26, top: 8, rot: '16deg' },
                                  { left: 13, top: 14, rot: '-3deg' },
                                ][idx];
                                return (
                                  <Image
                                    key={w.id}
                                    source={resolveStickerImage(w, activeStyle)}
                                    contentFit="contain"
                                    style={{
                                      position: 'absolute',
                                      left: pos.left,
                                      top: pos.top,
                                      width: 36,
                                      height: 36,
                                      transform: [{ rotate: pos.rot }],
                                    }}
                                  />
                                );
                              })}
                            </View>
                          ) : heroWord ? (
                            <Image
                              source={resolveStickerImage(heroWord, activeStyle)}
                              contentFit="contain"
                              style={{
                                width: stop.isBoss ? 58 : 50,
                                height: stop.isBoss ? 58 : 50,
                                opacity: stop.unlocked ? 1 : 0.35,
                              }}
                            />
                          ) : (
                            <Ionicons name="sparkles" size={28} color={world.accentColor} />
                          )}

                          {/* Locked Padlock Overlay */}
                          {!stop.unlocked && (
                            <View
                              style={{
                                position: 'absolute',
                                bottom: -4,
                                right: -2,
                                width: 28,
                                height: 28,
                                borderRadius: 14,
                                backgroundColor: '#9CA3AF',
                                borderWidth: 2,
                                borderColor: '#FFFFFF',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                            >
                              <Ionicons name="lock-closed" size={13} color="#FFFFFF" />
                            </View>
                          )}

                          {/* Phantom Crown Badge (Ghost Mode Cleared) */}
                          {stop.unlocked && isGhostCleared && (
                            <View
                              style={{
                                position: 'absolute',
                                top: -6,
                                left: -6,
                                backgroundColor: '#4C1D95',
                                borderWidth: 1.5,
                                borderColor: '#FFFFFF',
                                borderRadius: 999,
                                paddingHorizontal: 5,
                                paddingVertical: 2,
                              }}
                            >
                              <Text style={{ fontSize: 11 }}>👻</Text>
                            </View>
                          )}

                          {/* Medal / Boss Badge */}
                          {stop.unlocked && stop.bestMedal !== 'none' && (
                            <View
                              style={{
                                position: 'absolute',
                                top: -6,
                                right: -6,
                                backgroundColor: MEDAL_META[stop.bestMedal].bg,
                                borderWidth: 1.5,
                                borderColor: '#FFFFFF',
                                borderRadius: 999,
                                paddingHorizontal: 5,
                                paddingVertical: 2,
                              }}
                            >
                              <Text style={{ fontSize: 12 }}>
                                {MEDAL_META[stop.bestMedal].emoji}
                              </Text>
                            </View>
                          )}

                          {stop.unlocked && stop.isCheckpoint && stop.bestMedal === 'none' && (
                            <View
                              style={{
                                position: 'absolute',
                                top: -6,
                                right: -6,
                                backgroundColor: '#4F46E5',
                                borderWidth: 1.5,
                                borderColor: '#FFFFFF',
                                borderRadius: 999,
                                paddingHorizontal: 6,
                                paddingVertical: 2,
                              }}
                            >
                              <Text style={{ fontSize: 9.5, fontWeight: '900', color: '#FFFFFF' }}>
                                MIX
                              </Text>
                            </View>
                          )}

                          {stop.unlocked && stop.isBoss && stop.bestMedal === 'none' && (
                            <View
                              style={{
                                position: 'absolute',
                                top: -6,
                                right: -6,
                                backgroundColor: '#7E22CE',
                                borderWidth: 1.5,
                                borderColor: '#FFFFFF',
                                borderRadius: 999,
                                paddingHorizontal: 6,
                                paddingVertical: 2,
                              }}
                            >
                              <Text style={{ fontSize: 10, fontWeight: '900', color: '#FFFFFF' }}>
                                BOSS
                              </Text>
                            </View>
                          )}
                        </Pressable>
                      </View>

                      {/* Label + Mini Stars */}
                      <View style={{ alignItems: 'center', marginTop: 6, maxWidth: 156 }}>
                        <Text
                          numberOfLines={1}
                          style={{
                            fontFamily: FONTS.bold,
                            fontSize: 13,
                            fontWeight: '900',
                            color: stop.unlocked ? COLORS.ink : COLORS.inkMuted,
                            textAlign: 'center',
                          }}
                        >
                          {stop.isBoss
                            ? `🏆 ${stop.pack.title}`
                            : stop.isCheckpoint
                              ? `🔀 ${stop.pack.title}`
                              : stop.pack.title}
                        </Text>

                        {stop.unlocked && (
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2, marginTop: 2 }}>
                            {[1, 2, 3].map((n) => (
                              <Ionicons
                                key={n}
                                name={n <= stop.stars ? 'star' : 'star-outline'}
                                size={12}
                                color={n <= stop.stars ? COLORS.gold : '#D6CEC0'}
                              />
                            ))}
                          </View>
                        )}
                      </View>
                    </View>

                    {/* Dotted Stepping-Stone Connector to Next Stop */}
                    {nextStopInWorld && (
                      <SteppingConnector
                        fromX={xOffset}
                        toX={nextXOffset}
                        completed={stop.completed}
                        accentColor={world.accentColor}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </View>
          </View>
        );
      })}
    </View>
  );
}
