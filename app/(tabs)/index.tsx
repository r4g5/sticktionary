import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FoilPackModal } from '@/components/foil-pack-modal';
import { JourneyPath } from '@/components/journey-path';
import { OnboardingModal } from '@/components/onboarding-modal';
import { WorldJumpModal } from '@/components/world-jump-modal';
import {
  computeJourneyStops,
  getAutoFastTrackOffer,
  type JourneyStop,
  type JourneyWorld,
} from '@/data/journey';
import {
  getAllLiveWords,
  getCategoryPreviewStickers,
  getPacksForCategory,
  VOCAB_CATEGORIES,
} from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { getDailyQuests } from '@/engine/daily-quests';
import { MEDAL_META } from '@/engine/medals';
import { hapticSuccess, hapticTap, playCallout } from '@/services/speech';
import { getDueWordIds, todayDateKey } from '@/services/srs';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';
import type { VocabPack } from '@/types/vocab';

function formatBestTime(ms: number | null): string {
  if (ms == null) return '--';
  return `${(ms / 1000).toFixed(1)}s`;
}

export default function HomeScreen() {
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const packProgress = useProgressStore((s) => s.packProgress);
  const srsCards = useProgressStore((s) => s.srsCards);
  const setLastPlayedPack = useProgressStore((s) => s.setLastPlayedPack);
  const hasCompletedOnboarding = useProgressStore((s) => s.hasCompletedOnboarding);
  const setOnboardingCompleted = useProgressStore((s) => s.setOnboardingCompleted);
  const dailyStickerGoal = useProgressStore((s) => s.dailyStickerGoal);
  const dailyStickersToday = useProgressStore((s) => s.getDailyStickersToday());
  const streakFreezes = useProgressStore((s) => s.streakFreezes ?? 1);
  const dailyQuestsRaw = useProgressStore((s) => s.dailyQuests);
  const unopenedFoilPacks = useProgressStore((s) => s.unopenedFoilPacks ?? 0);
  const totalStars = useProgressStore((s) => s.getTotalStars());
  const unlockedWorldIndex = useProgressStore((s) => s.unlockedWorldIndex ?? 0);
  const dismissedFastTrackWorld = useProgressStore((s) => s.dismissedFastTrackWorld ?? -1);
  const unlockWorldViaFastTrack = useProgressStore((s) => s.unlockWorldViaFastTrack);
  const dismissFastTrackOffer = useProgressStore((s) => s.dismissFastTrackOffer);
  const ghostModeUnlocked = useProgressStore((s) => s.ghostModeUnlocked ?? false);
  const ghostClearedPackIds = useProgressStore((s) => s.ghostClearedPackIds ?? []);
  const unlockGhostMode = useProgressStore((s) => s.unlockGhostMode);

  const [homeMode, setHomeMode] = useState<'journey' | 'packs'>('journey');
  const [ghostJourney, setGhostJourney] = useState(false);
  const [foxTapCount, setFoxTapCount] = useState(0);
  const [questsExpanded, setQuestsExpanded] = useState(false);
  const [foilModalOpen, setFoilModalOpen] = useState(false);
  const [jumpWorld, setJumpWorld] = useState<JourneyWorld | null>(null);
  const [levelFilter, setLevelFilter] = useState<'all' | 'A1' | 'A2' | 'B1+'>('all');

  const todayKey = todayDateKey();
  const dailyQuests = useMemo(
    () => getDailyQuests(dailyQuestsRaw, todayKey),
    [dailyQuestsRaw, todayKey],
  );
  const questsDoneCount = dailyQuests.filter((q) => q.done).length;

  const allLiveWordIds = useMemo(() => getAllLiveWords().map((w) => w.id), []);
  const dueWordIds = useMemo(
    () => getDueWordIds(srsCards, allLiveWordIds),
    [srsCards, allLiveWordIds],
  );

  const journey = useMemo(
    () => computeJourneyStops(packProgress, unlockedWorldIndex),
    [packProgress, unlockedWorldIndex],
  );

  const fastTrackOffer = useMemo(
    () =>
      getAutoFastTrackOffer(
        journey.stopsByWorld,
        unlockedWorldIndex,
        dismissedFastTrackWorld,
      ),
    [journey.stopsByWorld, unlockedWorldIndex, dismissedFastTrackWorld],
  );

  const openPlay = (packId: string) => {
    hapticTap();
    setLastPlayedPack(packId);
    router.push(`/play/${packId}`);
  };

  const handleOpenStop = (stop: JourneyStop) => {
    setLastPlayedPack(stop.packId);
    if (ghostJourney) {
      playCallout('ghost_start');
      router.push(`/play/${stop.packId}?ghost=1`);
      return;
    }
    if (stop.isBoss || stop.pack.isMegaPile) {
      playCallout('boss_start');
      router.push(`/play/${stop.packId}`);
    } else if (stop.isCheckpoint || stop.pack.isCheckpointMix) {
      playCallout('checkpoint_start');
      router.push(`/play/${stop.packId}`);
    } else {
      router.push(`/pack/${stop.packId}`);
    }
  };

  const handleFoxMascotTap = () => {
    hapticTap();
    if (ghostModeUnlocked) {
      setGhostJourney((v) => !v);
      return;
    }
    const next = foxTapCount + 1;
    if (next >= 5) {
      setFoxTapCount(0);
      unlockGhostMode();
      setGhostJourney(true);
      hapticSuccess();
      playCallout('ghost_start');
      Alert.alert(
        '👻 Secret Mode Unlocked!',
        'You discovered Ghost Mode! Stickers appear normal at the start of each round, then fade to pure white vinyl blanks over 3 seconds. Replay any stop to collect Phantom Crowns!',
      );
    } else {
      setFoxTapCount(next);
    }
  };

  const renderPackCard = (pack: VocabPack) => {
    const progress = packProgress[pack.id];
    const stars = progress?.stars ?? 0;
    const previewStickers = pack.words.slice(0, 3);

    return (
      <Pressable
        key={pack.id}
        disabled={!pack.availableNow}
        onPress={() => {
          if (pack.isMegaPile) {
            openPlay(pack.id);
          } else {
            hapticTap();
            setLastPlayedPack(pack.id);
            router.push(`/pack/${pack.id}`);
          }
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
              : pack.availableNow
                ? COLORS.cardBorder
                : '#EFE8DC',
          padding: 14,
          opacity: !pack.availableNow ? 0.65 : pressed ? 0.85 : 1,
          boxShadow: pack.availableNow
            ? '0 4px 14px rgba(30, 36, 48, 0.05)'
            : 'none',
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
            {previewStickers.length > 0 ? (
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
            ) : (
              <Ionicons name="lock-closed" size={22} color={COLORS.inkMuted} />
            )}
          </View>

          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.ink }}>
                {pack.title}
              </Text>
              <View
                style={{
                  backgroundColor: pack.isMegaPile
                    ? '#F3E8FF'
                    : pack.isBonusAdvanced
                      ? COLORS.goldSoft
                      : COLORS.paper,
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  borderRadius: 999,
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
                  {pack.isMegaPile
                    ? `MEGA • ${pack.words.length}`
                    : pack.isBonusAdvanced
                      ? `BONUS • ${pack.level}`
                      : pack.level}
                </Text>
              </View>
            </View>
            <Text numberOfLines={1} style={{ fontSize: 12, color: COLORS.inkMuted }}>
              {pack.subtitle}
            </Text>

            {pack.availableNow ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2, flexWrap: 'wrap' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  {[1, 2, 3].map((n) => (
                    <Ionicons
                      key={n}
                      name={n <= stars ? 'star' : 'star-outline'}
                      size={14}
                      color={n <= stars ? COLORS.gold : '#D1C7B7'}
                    />
                  ))}
                </View>
                {progress?.bestMedal && progress.bestMedal !== 'none' && (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 3,
                      backgroundColor: MEDAL_META[progress.bestMedal].bg,
                      paddingHorizontal: 7,
                      paddingVertical: 1,
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ fontSize: 11 }}>{MEDAL_META[progress.bestMedal].emoji}</Text>
                    <Text style={{ fontSize: 10, fontWeight: '800', color: MEDAL_META[progress.bestMedal].text }}>
                      {MEDAL_META[progress.bestMedal].label}
                    </Text>
                  </View>
                )}
                {progress?.bestTimeMs != null && (
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: COLORS.inkMuted,
                      fontVariant: ['tabular-nums'],
                    }}
                  >
                    {formatBestTime(progress.bestTimeMs)}
                  </Text>
                )}
              </View>
            ) : (
              <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted, marginTop: 2 }}>
                Coming soon
              </Text>
            )}
          </View>

          {pack.availableNow && (
            <Ionicons
              name={pack.isMegaPile ? 'flame' : 'chevron-forward'}
              size={20}
              color={pack.isMegaPile ? '#9333EA' : COLORS.inkMuted}
            />
          )}
        </View>
      </Pressable>
    );
  };

  const goalPct = Math.min(
    100,
    Math.round((dailyStickersToday / Math.max(1, dailyStickerGoal)) * 100),
  );
  const goalMet = dailyStickersToday >= dailyStickerGoal;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['top']}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 44,
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Pressable onPress={handleFoxMascotTap} accessibilityLabel="Sticktionary Fox Mascot">
              <Image
                source={require('../../assets/stickers/indie-vinyl/wild-and-forest/fox.webp')}
                contentFit="contain"
                style={{
                  width: 42,
                  height: 42,
                  transform: [{ rotate: '-6deg' }],
                }}
              />
            </Pressable>
            <View>
              <Text
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 27,
                  fontWeight: '900',
                  color: COLORS.ink,
                  letterSpacing: -0.5,
                }}
              >
                Sticktionary
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.inkMuted, fontWeight: '600' }}>
                {journey.completedCount}/{journey.totalCount} Journey stops cleared
              </Text>
            </View>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 5,
                backgroundColor: COLORS.card,
                borderWidth: 1.5,
                borderColor: COLORS.cardBorder,
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 999,
              }}
            >
              <Ionicons name="star" size={16} color={COLORS.gold} />
              <Text
                style={{
                  fontSize: 15,
                  fontWeight: '800',
                  color: COLORS.ink,
                  fontVariant: ['tabular-nums'],
                }}
              >
                {totalStars}
              </Text>
            </View>

            <Pressable
              onPress={() => {
                hapticTap();
                router.push('/settings');
              }}
              accessibilityLabel="Settings"
              style={({ pressed }) => ({
                width: 38,
                height: 38,
                borderRadius: 19,
                backgroundColor: COLORS.card,
                borderWidth: 1.5,
                borderColor: COLORS.cardBorder,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <Ionicons name="settings-outline" size={19} color={COLORS.ink} />
            </Pressable>
          </View>
        </View>

        {/* Compact Collapsible Daily Goal + Quests Pill */}
        <View
          style={{
            backgroundColor: goalMet ? COLORS.mintSoft : COLORS.card,
            borderRadius: 18,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: goalMet ? '#A7F3D0' : COLORS.cardBorder,
            paddingHorizontal: 14,
            paddingVertical: 10,
            gap: 8,
          }}
        >
          <Pressable
            onPress={() => {
              hapticTap();
              setQuestsExpanded((v) => !v);
            }}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Ionicons
                name={goalMet ? 'checkmark-circle' : 'flag'}
                size={15}
                color={goalMet ? COLORS.mint : COLORS.coral}
              />
              <Text style={{ fontSize: 12.5, fontWeight: '800', color: COLORS.ink }}>
                Today: {dailyStickersToday}/{dailyStickerGoal}
              </Text>
              <Text style={{ fontSize: 11.5, fontWeight: '700', color: COLORS.inkMuted }}>
                • Quests {questsDoneCount}/3
              </Text>
            </View>

            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <Pressable
                onPress={(e) => {
                  e.stopPropagation();
                  hapticTap();
                  Alert.alert(
                    '🧊 Streak Freeze',
                    `You have ${streakFreezes} Streak Freeze${streakFreezes === 1 ? '' : 's'} banked (max 2). If you miss a day, a Freeze automatically protects your Daily Streak. Earn +1 Freeze every 5-day streak!`,
                  );
                }}
                style={{
                  backgroundColor: '#E0F2FE',
                  paddingHorizontal: 7,
                  paddingVertical: 2,
                  borderRadius: 999,
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#0369A1' }}>
                  🧊 {streakFreezes}
                </Text>
              </Pressable>
              <Ionicons
                name={questsExpanded ? 'chevron-up' : 'chevron-down'}
                size={16}
                color={COLORS.inkMuted}
              />
            </View>
          </Pressable>

          {/* Thin Goal Progress Track */}
          <View
            style={{
              height: 6,
              borderRadius: 999,
              backgroundColor: goalMet ? '#D1FAE5' : COLORS.paper,
              overflow: 'hidden',
            }}
          >
            <View
              style={{
                width: `${goalPct}%`,
                height: '100%',
                borderRadius: 999,
                backgroundColor: goalMet ? COLORS.mint : COLORS.coral,
              }}
            />
          </View>

          {/* Expandable 3-Quest Micro-Checklist */}
          {questsExpanded && (
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 2 }}>
              {dailyQuests.map((q) => (
                <View
                  key={q.id}
                  style={{
                    flex: 1,
                    backgroundColor: q.done ? '#DCFCE7' : COLORS.paper,
                    borderRadius: 12,
                    borderCurve: 'continuous',
                    borderWidth: 1,
                    borderColor: q.done ? '#86EFAC' : COLORS.cardBorder,
                    paddingHorizontal: 8,
                    paddingVertical: 7,
                    gap: 3,
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Ionicons
                      name={q.done ? 'checkmark-circle' : q.icon}
                      size={13}
                      color={q.done ? '#16A34A' : COLORS.coral}
                    />
                    <Text
                      style={{
                        fontSize: 10,
                        fontWeight: '800',
                        color: q.done ? '#15803D' : COLORS.inkMuted,
                        fontVariant: ['tabular-nums'],
                      }}
                    >
                      {q.progress}/{q.target}
                    </Text>
                  </View>
                  <Text
                    numberOfLines={2}
                    style={{
                      fontSize: 10.5,
                      fontWeight: '700',
                      color: q.done ? '#166534' : COLORS.ink,
                      lineHeight: 13,
                    }}
                  >
                    {q.title}
                  </Text>
                </View>
              ))}
            </View>
          )}

          {unopenedFoilPacks > 0 && (
            <Pressable
              onPress={() => {
                hapticTap();
                setFoilModalOpen(true);
              }}
              style={({ pressed }) => ({
                marginTop: 2,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                backgroundColor: '#7E22CE',
                borderRadius: 12,
                borderCurve: 'continuous',
                borderWidth: 1.5,
                borderColor: '#FDE68A',
                paddingVertical: 9,
                paddingHorizontal: 14,
                opacity: pressed ? 0.85 : 1,
              })}
            >
              <Text style={{ fontSize: 14 }}>✨</Text>
              <Text style={{ fontSize: 12.5, fontWeight: '900', color: '#FEF3C7' }}>
                Rip Open Foil Pack ({unopenedFoilPacks} ready!)
              </Text>
            </Pressable>
          )}
        </View>

        {/* FSRS Smart Review Pill (only when words are due) */}
        {dueWordIds.length > 0 && (
          <View
            style={{
              backgroundColor: COLORS.indigoSoft,
              borderRadius: 18,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: '#C7D2FE',
              padding: 12,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 }}>
              <Ionicons name="sparkles" size={16} color={COLORS.indigo} />
              <Text style={{ fontSize: 13, fontWeight: '900', color: COLORS.ink }}>
                {dueWordIds.length} FSRS Due
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <Pressable
                onPress={() => {
                  hapticTap();
                  router.push('/pick/__due__');
                }}
                style={{
                  backgroundColor: COLORS.indigo,
                  borderRadius: 10,
                  paddingHorizontal: 11,
                  paddingVertical: 7,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '800', color: '#FFFFFF' }}>
                  Quick Pick
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  hapticTap();
                  router.push('/spell/__due__');
                }}
                style={{
                  backgroundColor: COLORS.card,
                  borderRadius: 10,
                  paddingHorizontal: 11,
                  paddingVertical: 7,
                }}
              >
                <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.indigo }}>
                  Spell
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Primary Mode Switch: Sticker Journey | All Packs */}
        <View
          style={{
            flexDirection: 'row',
            backgroundColor: '#EFECE6',
            borderRadius: 16,
            borderCurve: 'continuous',
            padding: 4,
            gap: 4,
          }}
        >
          {(
            [
              { id: 'journey', label: '🗺️ Sticker Journey' },
              { id: 'packs', label: '📦 All Packs' },
            ] as const
          ).map((tab) => {
            const active = homeMode === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => {
                  hapticTap();
                  setHomeMode(tab.id);
                }}
                style={{
                  flex: 1,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 10,
                  borderRadius: 12,
                  borderCurve: 'continuous',
                  backgroundColor: active ? COLORS.card : 'transparent',
                  boxShadow: active ? '0 3px 10px rgba(30, 36, 48, 0.08)' : 'none',
                }}
              >
                <Text
                  style={{
                    fontFamily: FONTS.bold,
                    fontSize: 14,
                    fontWeight: active ? '900' : '700',
                    color: active ? COLORS.ink : COLORS.inkMuted,
                  }}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {/* MODE 1: LOCKED 6-WORLD STICKER JOURNEY */}
        {homeMode === 'journey' ? (
          <View style={{ gap: 18 }}>
            {/* Secret New Game+ Ghost Journey Toggle (visible once unlocked) */}
            {ghostModeUnlocked && (
              <Pressable
                onPress={() => {
                  hapticTap();
                  setGhostJourney((v) => !v);
                }}
                style={({ pressed }) => ({
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: ghostJourney ? '#4C1D95' : '#F5F3FF',
                  borderRadius: 18,
                  borderCurve: 'continuous',
                  borderWidth: 1.5,
                  borderColor: ghostJourney ? '#C4B5FD' : '#DDD6FE',
                  paddingHorizontal: 14,
                  paddingVertical: 11,
                  opacity: pressed ? 0.9 : 1,
                })}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1 }}>
                  <Text style={{ fontSize: 18 }}>👻</Text>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontFamily: FONTS.bold,
                        fontSize: 13.5,
                        fontWeight: '900',
                        color: ghostJourney ? '#FFFFFF' : '#4C1D95',
                      }}
                    >
                      {ghostJourney ? 'Ghost Journey Active (New Game+)' : 'Switch to Ghost Journey (New Game+)'}
                    </Text>
                    <Text
                      style={{
                        fontSize: 11.5,
                        fontWeight: '600',
                        color: ghostJourney ? '#DDD6FE' : '#6D28D9',
                      }}
                    >
                      Stickers fade to white in 3s • {ghostClearedPackIds.length}/{journey.totalCount} Phantom Crowns
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    backgroundColor: ghostJourney ? '#A78BFA' : '#EDE9FE',
                    paddingHorizontal: 10,
                    paddingVertical: 4,
                    borderRadius: 999,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '900',
                      color: ghostJourney ? '#1E1B4B' : '#5B21B6',
                    }}
                  >
                    {ghostJourney ? 'ON' : 'OFF'}
                  </Text>
                </View>
              </Pressable>
            )}

            {/* One-Tap Next Stop Hero Card */}
            {journey.nextStop && (
              <Pressable
                onPress={() => {
                  hapticTap();
                  handleOpenStop(journey.nextStop!);
                }}
                style={({ pressed }) => ({
                  backgroundColor: COLORS.ink,
                  borderRadius: 22,
                  borderCurve: 'continuous',
                  padding: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  opacity: pressed ? 0.9 : 1,
                  boxShadow: '0 8px 20px rgba(30, 36, 48, 0.16)',
                })}
              >
                <View style={{ flex: 1, gap: 3 }}>
                  <Text
                    style={{
                      fontSize: 10.5,
                      fontWeight: '900',
                      color: '#FBBF24',
                      letterSpacing: 0.9,
                    }}
                  >
                    {journey.nextStop.isBoss
                      ? '🔥 NEXT BOSS STOP'
                      : journey.nextStop.isCheckpoint
                        ? '🔀 MIXED REVIEW CHECKPOINT'
                        : '▶ CONTINUE JOURNEY'}
                  </Text>
                  <Text
                    style={{
                      fontFamily: FONTS.display,
                      fontSize: 19,
                      fontWeight: '900',
                      color: '#FFFFFF',
                    }}
                  >
                    {journey.nextStop.pack.title}
                  </Text>
                  <Text numberOfLines={1} style={{ fontSize: 12, color: '#D1D5DB' }}>
                    {journey.nextStop.pack.subtitle}
                  </Text>
                </View>

                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  {journey.nextStop.pack.words.slice(0, 2).map((w, i) => (
                    <Image
                      key={w.id}
                      source={resolveStickerImage(w, activeStyle)}
                      contentFit="contain"
                      style={{
                        width: 48,
                        height: 48,
                        marginLeft: i === 0 ? 0 : -16,
                        transform: [{ rotate: i === 0 ? '-12deg' : '12deg' }],
                      }}
                    />
                  ))}
                </View>
              </Pressable>
            )}

            {/* Winding 6-World Path */}
            <JourneyPath
              stopsByWorld={journey.stopsByWorld}
              activeStyle={activeStyle}
              fastTrackOffer={fastTrackOffer}
              ghostJourneyActive={ghostJourney}
              ghostClearedPackIds={ghostClearedPackIds}
              onOpenStop={handleOpenStop}
              onAcceptFastTrack={(targetIdx) => {
                unlockWorldViaFastTrack(targetIdx);
                hapticSuccess();
                playCallout('fast_track');
              }}
              onDismissFastTrack={(targetIdx) => {
                dismissFastTrackOffer(targetIdx);
              }}
              onRequestJumpWorld={(world) => setJumpWorld(world)}
            />
          </View>
        ) : (
          /* MODE 2: ALL PACKS & CATEGORIES BROWSER */
          <View style={{ gap: 16 }}>
            {/* CEFR Level Filter Bar */}
            <View style={{ gap: 8 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
                  BROWSE BY LEVEL
                </Text>
                <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
                  {allLiveWordIds.length} stickers live
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(
                  [
                    { id: 'all', label: 'All Packs' },
                    { id: 'A1', label: 'A1 Starter' },
                    { id: 'A2', label: 'A2 Explorer' },
                    { id: 'B1+', label: 'B1+ Bonus' },
                  ] as const
                ).map((opt) => {
                  const active = levelFilter === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => {
                        hapticTap();
                        setLevelFilter(opt.id);
                      }}
                      style={{
                        flex: 1,
                        alignItems: 'center',
                        paddingVertical: 8,
                        borderRadius: 12,
                        borderCurve: 'continuous',
                        borderWidth: 1.5,
                        borderColor: active ? COLORS.coral : COLORS.cardBorder,
                        backgroundColor: active ? COLORS.coralSoft : COLORS.card,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: active ? '900' : '700',
                          color: active ? COLORS.coral : COLORS.inkMuted,
                        }}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {/* 2-Column Visual Category Grid OR Filtered Pack List */}
            {levelFilter === 'all' ? (
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                {VOCAB_CATEGORIES.map((category) => {
                  const allCatPacks = getPacksForCategory(category.id);
                  const livePacks = allCatPacks.filter((p) => p.availableNow && !p.isMegaPile);
                  const uniqueLiveWordIds = Array.from(
                    new Set(livePacks.flatMap((p) => p.words.map((w) => w.id))),
                  );
                  const masteredCount = uniqueLiveWordIds.filter((wid) =>
                    livePacks.some((p) =>
                      (packProgress[p.id]?.masteredWordIds ?? []).includes(wid),
                    ),
                  ).length;
                  const pct =
                    uniqueLiveWordIds.length > 0
                      ? Math.round((masteredCount / uniqueLiveWordIds.length) * 100)
                      : 0;
                  const completedPacks = livePacks.filter(
                    (p) =>
                      (packProgress[p.id]?.bestMedal ?? 'none') !== 'none' ||
                      (packProgress[p.id]?.stars ?? 0) > 0,
                  ).length;
                  const trophyUnlocked = livePacks.length > 0 && completedPacks >= livePacks.length;
                  const previewStickers = getCategoryPreviewStickers(category.id, 3);

                  return (
                    <Pressable
                      key={category.id}
                      onPress={() => {
                        hapticTap();
                        router.push(`/category/${category.id}`);
                      }}
                      style={({ pressed }) => ({
                        width: '48%',
                        backgroundColor: COLORS.card,
                        borderRadius: 22,
                        borderCurve: 'continuous',
                        borderWidth: 1.5,
                        borderColor: trophyUnlocked ? '#F59E0B' : COLORS.cardBorder,
                        overflow: 'hidden',
                        transform: [{ scale: pressed ? 0.96 : 1 }],
                        boxShadow: '0 5px 14px rgba(30, 36, 48, 0.06)',
                      })}
                    >
                      <View
                        style={{
                          height: 92,
                          backgroundColor: `${category.accentColor}16`,
                          alignItems: 'center',
                          justifyContent: 'center',
                          borderBottomWidth: 1,
                          borderBottomColor: `${category.accentColor}28`,
                        }}
                      >
                        <View style={{ width: 124, height: 78 }}>
                          {previewStickers.map((w, idx) => {
                            const layout = [
                              { left: 4, top: 14, rot: '-16deg', size: 52 },
                              { left: 68, top: 14, rot: '16deg', size: 52 },
                              { left: 34, top: 8, rot: '-3deg', size: 60 },
                            ][idx];
                            return (
                              <Image
                                key={w.id}
                                source={resolveStickerImage(w, activeStyle)}
                                contentFit="contain"
                                style={{
                                  position: 'absolute',
                                  left: layout.left,
                                  top: layout.top,
                                  width: layout.size,
                                  height: layout.size,
                                  transform: [{ rotate: layout.rot }],
                                  filter: 'drop-shadow(0px 4px 4px rgba(30, 36, 48, 0.16))',
                                }}
                              />
                            );
                          })}
                        </View>

                        {trophyUnlocked && (
                          <View
                            style={{
                              position: 'absolute',
                              top: 8,
                              right: 8,
                              backgroundColor: '#FEF3C7',
                              borderWidth: 1,
                              borderColor: '#F59E0B',
                              borderRadius: 999,
                              paddingHorizontal: 6,
                              paddingVertical: 2,
                            }}
                          >
                            <Text style={{ fontSize: 10, fontWeight: '900', color: '#B45309' }}>
                              🏆
                            </Text>
                          </View>
                        )}
                      </View>

                      <View style={{ padding: 12, gap: 6 }}>
                        <Text
                          numberOfLines={1}
                          style={{ fontFamily: FONTS.bold, fontSize: 15, fontWeight: '900', color: COLORS.ink }}
                        >
                          {category.title}
                        </Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                          <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted }}>
                            {livePacks.length} packs • {uniqueLiveWordIds.length}w
                          </Text>
                          <Text
                            style={{
                              fontSize: 11,
                              fontWeight: '900',
                              color: category.accentColor,
                              fontVariant: ['tabular-nums'],
                            }}
                          >
                            {pct}%
                          </Text>
                        </View>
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
                              backgroundColor: category.accentColor,
                            }}
                          />
                        </View>
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            ) : (
              <View style={{ gap: 12 }}>
                {VOCAB_CATEGORIES.flatMap((category) => {
                  const allCatPacks = getPacksForCategory(category.id);
                  const packs = allCatPacks.filter((p) => {
                    if (levelFilter === 'A1') return p.level === 'A1';
                    if (levelFilter === 'A2') return p.level === 'A2';
                    return p.level === 'B1' || p.level === 'B2' || p.isBonusAdvanced || p.isMegaPile;
                  });
                  return packs.map(renderPackCard);
                })}
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <OnboardingModal
        visible={!hasCompletedOnboarding}
        onComplete={() => setOnboardingCompleted(true)}
      />

      <FoilPackModal
        visible={foilModalOpen}
        onClose={() => setFoilModalOpen(false)}
      />

      <WorldJumpModal
        world={jumpWorld}
        onClose={() => setJumpWorld(null)}
        onUnlocked={(worldIndex) => {
          unlockWorldViaFastTrack(worldIndex);
        }}
      />
    </SafeAreaView>
  );
}
