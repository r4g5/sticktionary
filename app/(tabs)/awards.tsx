import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GoldenStickerTrophy } from '@/components/golden-sticker-trophy';
import { getPacksForCategory, VOCAB_CATEGORIES, VOCAB_PACKS } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { MEDAL_META } from '@/engine/medals';
import { playCombo } from '@/services/sounds';
import { hapticSuccess, hapticTap, playPraise } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import type { MedalTier } from '@/types/vocab';

export default function AwardsScreen() {
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const packProgress = useProgressStore((s) => s.packProgress);
  const dailyStreak = useProgressStore((s) => s.dailyStreak);
  const totalStars = useProgressStore((s) => s.getTotalStars());
  const masteredCount = useProgressStore((s) => s.getAllMasteredWordIds().length);

  const livePacks = useMemo(
    () => VOCAB_PACKS.filter((p) => p.availableNow && !p.isMegaPile),
    [],
  );

  const medalCounts = useMemo(() => {
    let gold = 0;
    let silver = 0;
    let bronze = 0;
    for (const p of VOCAB_PACKS) {
      if (!p.availableNow) continue;
      const m: MedalTier = packProgress[p.id]?.bestMedal ?? 'none';
      if (m === 'gold') gold++;
      else if (m === 'silver') silver++;
      else if (m === 'bronze') bronze++;
    }
    return { gold, silver, bronze };
  }, [packProgress]);

  const bestOverallStreak = useMemo(() => {
    let best = 0;
    for (const pr of Object.values(packProgress)) {
      if (pr.bestStreak > best) best = pr.bestStreak;
    }
    return best;
  }, [packProgress]);

  const liveCategories = useMemo(() => {
    return VOCAB_CATEGORIES.map((cat) => {
      const catLivePacks = getPacksForCategory(cat.id).filter(
        (p) => p.availableNow && !p.isMegaPile,
      );
      if (catLivePacks.length === 0) return null;
      const heroWord = catLivePacks[0].words[0];
      if (!heroWord) return null;
      const heroImage = resolveStickerImage(heroWord, activeStyle);
      const completedPacks = catLivePacks.filter(
        (p) => (packProgress[p.id]?.bestMedal ?? 'none') !== 'none' || (packProgress[p.id]?.stars ?? 0) > 0,
      ).length;
      const allGold = catLivePacks.every(
        (p) => packProgress[p.id]?.bestMedal === 'gold',
      );
      return {
        cat,
        heroImage,
        completedPacks,
        totalPacks: catLivePacks.length,
        unlocked: completedPacks >= catLivePacks.length,
        allGold,
      };
    }).filter((x): x is NonNullable<typeof x> => x !== null && Boolean(x.heroImage));
  }, [packProgress]);

  const milestones = useMemo(
    () => [
      {
        id: 'first-medal',
        title: 'First Sticker Peel',
        desc: 'Earn your first Bronze, Silver, or Gold medal',
        icon: 'ribbon' as const,
        done: medalCounts.bronze + medalCounts.silver + medalCounts.gold > 0,
      },
      {
        id: 'streak-5',
        title: 'Hot Streak (5×)',
        desc: 'Spot 5 stickers in a row without a miss',
        icon: 'flame' as const,
        done: bestOverallStreak >= 5,
      },
      {
        id: 'gold-hunter',
        title: 'Gold Hunter',
        desc: 'Earn 3 Gold medals for speed & 0 mistakes',
        icon: 'trophy' as const,
        done: medalCounts.gold >= 3,
      },
      {
        id: 'collector-50',
        title: 'Sticker Collector (50)',
        desc: 'Master 50 different English stickers',
        icon: 'sparkles' as const,
        done: masteredCount >= 50,
      },
      {
        id: 'daily-3',
        title: 'Daily Habit (3 Days)',
        desc: 'Keep a 3-day Daily Pile streak',
        icon: 'calendar' as const,
        done: dailyStreak >= 3,
      },
    ],
    [medalCounts, bestOverallStreak, masteredCount, dailyStreak],
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['top']}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 40, gap: 22 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 28, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.5 }}>
              Awards
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.inkMuted, fontWeight: '600' }}>
              Collect Golden Stickers & upgrade every medal to Gold
            </Text>
          </View>
          <Image
            source={require('../../assets/stickers/indie-vinyl/sports-gear/trophy.webp')}
            contentFit="contain"
            style={{ width: 52, height: 52 }}
          />
        </View>

        {/* Medal Case Tally Card */}
        <View
          style={{
            backgroundColor: COLORS.ink,
            borderRadius: 24,
            borderCurve: 'continuous',
            padding: 18,
            gap: 14,
            boxShadow: '0 8px 22px rgba(30, 36, 48, 0.16)',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: '#FBBF24', letterSpacing: 0.9 }}>
              MEDAL CASE
            </Text>
            <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF', fontVariant: ['tabular-nums'] }}>
              ★ {totalStars} Stars
            </Text>
          </View>

          <View style={{ flexDirection: 'row', gap: 10 }}>
            {(
              [
                { emoji: '🥇', label: 'Gold', count: medalCounts.gold, tint: '#FEF3C7', text: '#B45309' },
                { emoji: '🥈', label: 'Silver', count: medalCounts.silver, tint: '#F1F5F9', text: '#475569' },
                { emoji: '🥉', label: 'Bronze', count: medalCounts.bronze, tint: '#FFEDD5', text: '#C2410C' },
              ] as const
            ).map((m) => (
              <View
                key={m.label}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(255,255,255,0.09)',
                  borderRadius: 16,
                  borderCurve: 'continuous',
                  paddingVertical: 12,
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Text style={{ fontSize: 24 }}>{m.emoji}</Text>
                <Text style={{ fontSize: 20, fontWeight: '900', color: '#FFFFFF', fontVariant: ['tabular-nums'] }}>
                  {m.count}
                </Text>
                <Text style={{ fontSize: 11, fontWeight: '700', color: '#D1D5DB' }}>
                  {m.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Golden Sparkly Category Stickers */}
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
              GOLDEN CATEGORY STICKERS
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
              Finish all packs to unlock
            </Text>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {liveCategories.map((item) => (
              <GoldenStickerTrophy
                key={item.cat.id}
                title={item.cat.title}
                image={item.heroImage}
                unlocked={item.unlocked}
                allGold={item.allGold}
                completedPacks={item.completedPacks}
                totalPacks={item.totalPacks}
                onPress={() => {
                  if (item.unlocked) {
                    playCombo(5);
                    playPraise();
                    hapticSuccess();
                  } else {
                    hapticTap();
                    Alert.alert(
                      `${item.cat.title} Golden Sticker`,
                      `Complete all ${item.totalPacks} packs in ${item.cat.title} (${item.completedPacks}/${item.totalPacks} done) to unlock this sparkling Golden Sticker!`,
                    );
                  }
                }}
              />
            ))}
          </View>
        </View>

        {/* Pack Medals Upgrade List */}
        <View style={{ gap: 10 }}>
          <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            PACK MEDALS (TAP TO UPGRADE)
          </Text>
          <View style={{ gap: 8 }}>
            {livePacks.map((pack) => {
              const pr = packProgress[pack.id];
              const medal: MedalTier = pr?.bestMedal ?? 'none';
              const meta = medal !== 'none' ? MEDAL_META[medal] : null;
              return (
                <Pressable
                  key={pack.id}
                  onPress={() => {
                    hapticTap();
                    router.push(`/play/${pack.id}`);
                  }}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: COLORS.card,
                    borderRadius: 18,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: meta ? meta.border : COLORS.cardBorder,
                    paddingHorizontal: 14,
                    paddingVertical: 12,
                    opacity: pressed ? 0.8 : 1,
                  })}
                >
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>
                      {pack.title}
                    </Text>
                    <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
                      {pr?.bestTimeMs != null
                        ? `Best time: ${(pr.bestTimeMs / 1000).toFixed(1)}s`
                        : 'Not completed yet'}
                    </Text>
                  </View>

                  {meta ? (
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 5,
                        backgroundColor: meta.bg,
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        borderRadius: 999,
                      }}
                    >
                      <Text style={{ fontSize: 14 }}>{meta.emoji}</Text>
                      <Text style={{ fontSize: 12, fontWeight: '800', color: meta.text }}>
                        {meta.label}
                      </Text>
                    </View>
                  ) : (
                    <View
                      style={{
                        backgroundColor: COLORS.paper,
                        paddingHorizontal: 10,
                        paddingVertical: 5,
                        borderRadius: 999,
                      }}
                    >
                      <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted }}>
                        Play →
                      </Text>
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Milestone Achievements */}
        <View style={{ gap: 10 }}>
          <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            MILESTONES
          </Text>
          <View style={{ gap: 8 }}>
            {milestones.map((m) => (
              <View
                key={m.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  backgroundColor: m.done ? COLORS.mintSoft : COLORS.card,
                  borderRadius: 18,
                  borderCurve: 'continuous',
                  borderWidth: 1.5,
                  borderColor: m.done ? '#A7F3D0' : COLORS.cardBorder,
                  padding: 14,
                }}
              >
                <View
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 14,
                    backgroundColor: m.done ? COLORS.mint : COLORS.paper,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Ionicons
                    name={m.done ? 'checkmark' : m.icon}
                    size={20}
                    color={m.done ? '#FFFFFF' : COLORS.inkMuted}
                  />
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={{ fontSize: 14, fontWeight: '800', color: COLORS.ink }}>
                    {m.title}
                  </Text>
                  <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>{m.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
