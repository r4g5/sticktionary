import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  getCategoryById,
  getCategoryPreviewStickers,
  getPacksForCategory,
} from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { MEDAL_META } from '@/engine/medals';
import { hapticTap } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';
import type { VocabPack } from '@/types/vocab';

function formatBestTime(ms: number | null): string {
  if (ms == null) return '--';
  return `${(ms / 1000).toFixed(1)}s`;
}

export default function CategoryScreen() {
  const { categoryId } = useLocalSearchParams<{ categoryId: string }>();
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const packProgress = useProgressStore((s) => s.packProgress);
  const setLastPlayedPack = useProgressStore((s) => s.setLastPlayedPack);

  const category = getCategoryById(categoryId ?? '');
  const packs = useMemo(
    () => (category ? getPacksForCategory(category.id) : []),
    [category],
  );
  const heroStickers = useMemo(
    () => (category ? getCategoryPreviewStickers(category.id, 3) : []),
    [category],
  );

  if (!category) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.inkMuted, fontSize: 15 }}>Category not found.</Text>
      </SafeAreaView>
    );
  }

  const livePacks = packs.filter((p) => p.availableNow && !p.isMegaPile);
  const uniqueWordIds = Array.from(new Set(livePacks.flatMap((p) => p.words.map((w) => w.id))));
  const masteredCount = uniqueWordIds.filter((wid) =>
    livePacks.some((p) => (packProgress[p.id]?.masteredWordIds ?? []).includes(wid)),
  ).length;
  const pct = uniqueWordIds.length > 0 ? Math.round((masteredCount / uniqueWordIds.length) * 100) : 0;

  const renderPackCard = (pack: VocabPack) => {
    const progress = packProgress[pack.id];
    const stars = progress?.stars ?? 0;
    const previewStickers = pack.words.slice(0, 3);

    return (
      <Pressable
        key={pack.id}
        onPress={() => {
          hapticTap();
          setLastPlayedPack(pack.id);
          router.push(`/pack/${pack.id}`);
        }}
        style={({ pressed }) => ({
          backgroundColor: pack.isMegaPile ? '#FAF5FF' : COLORS.card,
          borderRadius: 22,
          borderCurve: 'continuous',
          borderWidth: 1.5,
          borderColor: pack.isMegaPile
            ? '#D8B4FE'
            : pack.isBonusAdvanced
              ? '#FCD34D'
              : COLORS.cardBorder,
          padding: 14,
          transform: [{ scale: pressed ? 0.97 : 1 }],
          boxShadow: '0 4px 14px rgba(30, 36, 48, 0.05)',
        })}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View
            style={{
              width: 76,
              height: 68,
              borderRadius: 16,
              borderCurve: 'continuous',
              backgroundColor: COLORS.paper,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            <View style={{ width: 76, height: 68 }}>
              {previewStickers.map((w, idx) => {
                const offsets = [
                  { left: 3, top: 12, rot: '-16deg' },
                  { left: 28, top: 6, rot: '14deg' },
                  { left: 16, top: 22, rot: '-4deg' },
                ][idx];
                return (
                  <Image
                    key={w.id}
                    source={resolveStickerImage(w, activeStyle)}
                    contentFit="contain"
                    style={{
                      position: 'absolute',
                      left: offsets.left,
                      top: offsets.top,
                      width: 42,
                      height: 42,
                      transform: [{ rotate: offsets.rot }],
                    }}
                  />
                );
              })}
            </View>
          </View>

          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Text style={{ fontSize: 17, fontWeight: '800', color: COLORS.ink }}>
                {pack.title}
              </Text>
              <View
                style={{
                  backgroundColor: pack.isMegaPile
                    ? '#F3E8FF'
                    : pack.isBonusAdvanced
                      ? '#FEF3C7'
                      : COLORS.paper,
                  paddingHorizontal: 7,
                  paddingVertical: 2,
                  borderRadius: 6,
                }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    fontWeight: '800',
                    color: pack.isMegaPile
                      ? '#7E22CE'
                      : pack.isBonusAdvanced
                        ? '#B45309'
                        : COLORS.inkMuted,
                  }}
                >
                  {pack.isMegaPile ? 'MEGA' : pack.isBonusAdvanced ? `BONUS • ${pack.level}` : pack.level}
                </Text>
              </View>
            </View>

            <Text style={{ fontSize: 12.5, color: COLORS.inkMuted }} numberOfLines={1}>
              {pack.subtitle}
            </Text>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2 }}>
              <View style={{ flexDirection: 'row', gap: 2 }}>
                {[1, 2, 3].map((i) => (
                  <Ionicons
                    key={i}
                    name={i <= stars ? 'star' : 'star-outline'}
                    size={13}
                    color={i <= stars ? COLORS.gold : '#D1D5DB'}
                  />
                ))}
              </View>
              {progress?.bestMedal && progress.bestMedal !== 'none' && (
                <View
                  style={{
                    backgroundColor: MEDAL_META[progress.bestMedal].bg,
                    borderWidth: 1,
                    borderColor: MEDAL_META[progress.bestMedal].border,
                    paddingHorizontal: 6,
                    paddingVertical: 1,
                    borderRadius: 6,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 10,
                      fontWeight: '800',
                      color: MEDAL_META[progress.bestMedal].text,
                    }}
                  >
                    {MEDAL_META[progress.bestMedal].emoji} {MEDAL_META[progress.bestMedal].label}
                  </Text>
                </View>
              )}
              {progress?.bestTimeMs != null && (
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: '700',
                    color: COLORS.inkMuted,
                    fontVariant: ['tabular-nums'],
                  }}
                >
                  Best {formatBestTime(progress.bestTimeMs)}
                </Text>
              )}
            </View>
          </View>

          <Ionicons
            name={pack.isMegaPile ? 'flame' : 'chevron-forward'}
            size={20}
            color={pack.isMegaPile ? '#9333EA' : COLORS.inkMuted}
          />
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen options={{ title: category.title }} />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 12, paddingBottom: 36, gap: 14 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Category Hero Banner */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 24,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: category.accentColor,
            padding: 18,
            gap: 12,
            boxShadow: '0 6px 18px rgba(30, 36, 48, 0.06)',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View
              style={{
                width: 90,
                height: 76,
                borderRadius: 18,
                borderCurve: 'continuous',
                backgroundColor: COLORS.paper,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {heroStickers.map((w, idx) => {
                const pos = [
                  { left: 4, top: 14, rot: '-16deg' },
                  { left: 38, top: 8, rot: '15deg' },
                  { left: 20, top: 22, rot: '-3deg' },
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
                      width: 48,
                      height: 48,
                      transform: [{ rotate: pos.rot }],
                    }}
                  />
                );
              })}
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <Text style={{ fontFamily: FONTS.display, fontSize: 23, fontWeight: '900', color: COLORS.ink }}>
                {category.title}
              </Text>
              <Text style={{ fontSize: 13, color: COLORS.inkMuted, lineHeight: 18 }}>
                {category.description}
              </Text>
            </View>
          </View>

          <View style={{ gap: 5 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted }}>
                {masteredCount} / {uniqueWordIds.length} stickers mastered
              </Text>
              <Text style={{ fontSize: 12, fontWeight: '900', color: category.accentColor }}>
                {pct}%
              </Text>
            </View>
            <View
              style={{
                height: 7,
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
                  backgroundColor: category.accentColor,
                }}
              />
            </View>
          </View>
        </View>

        {/* Pack List */}
        <View style={{ gap: 12 }}>{packs.map(renderPackCard)}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
