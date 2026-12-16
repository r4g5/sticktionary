import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OnboardingModal } from '@/components/onboarding-modal';
import { getAllLiveWords, getPackById, getPacksForCategory, VOCAB_CATEGORIES } from '@/data/packs';
import { ART_STYLES } from '@/data/styles';
import { MEDAL_META } from '@/engine/medals';
import { hapticTap } from '@/services/speech';
import { getDueWordIds } from '@/services/srs';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import type { ArtStyleMeta, VocabPack } from '@/types/vocab';

function formatBestTime(ms: number | null): string {
  if (ms == null) return '--';
  return `${(ms / 1000).toFixed(1)}s`;
}

export default function HomeScreen() {
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const setActiveStyle = useProgressStore((s) => s.setActiveStyle);
  const packProgress = useProgressStore((s) => s.packProgress);
  const srsCards = useProgressStore((s) => s.srsCards);
  const lastPlayedPackId = useProgressStore((s) => s.lastPlayedPackId);
  const setLastPlayedPack = useProgressStore((s) => s.setLastPlayedPack);
  const hasCompletedOnboarding = useProgressStore((s) => s.hasCompletedOnboarding);
  const setOnboardingCompleted = useProgressStore((s) => s.setOnboardingCompleted);
  const totalStars = useProgressStore((s) => s.getTotalStars());

  const allLiveWordIds = useMemo(() => getAllLiveWords().map((w) => w.id), []);
  const dueWordIds = useMemo(
    () => getDueWordIds(srsCards, allLiveWordIds),
    [srsCards, allLiveWordIds],
  );

  // Expand live categories by default; collapse upcoming ones so Home stays crisp
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    food: true,
    animals: true,
    clothes: true,
    home: true,
    'school-office': true,
    travel: true,
  });

  const jumpBackPack = useMemo(() => {
    const found = lastPlayedPackId ? getPackById(lastPlayedPackId) : null;
    if (found && found.availableNow) return found;
    return getPackById('fruit-and-veg')!;
  }, [lastPlayedPackId]);

  const toggleCategory = (catId: string) => {
    hapticTap();
    setExpanded((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const openPreTeach = (packId: string) => {
    hapticTap();
    setLastPlayedPack(packId);
    router.push(`/preteach/${packId}`);
  };

  const openPlay = (packId: string) => {
    hapticTap();
    setLastPlayedPack(packId);
    router.push(`/play/${packId}`);
  };

  const handleStylePress = (style: ArtStyleMeta) => {
    hapticTap();
    if (!style.availableNow) {
      Alert.alert(
        `${style.name} Style Pack`,
        `Coming soon! Earn ${style.unlockStars} stars (or unlock with Pro) to reskin every vocabulary pack in ${style.name} style.`,
      );
      return;
    }
    setActiveStyle(style.id);
  };

  const renderPackCard = (pack: VocabPack) => {
    const progress = packProgress[pack.id];
    const stars = progress?.stars ?? 0;
    const preTaught = progress?.preTeachCompleted ?? false;
    const previewStickers = pack.words.slice(0, 3);

    return (
      <View
        key={pack.id}
        style={{
          backgroundColor: COLORS.card,
          borderRadius: 24,
          borderCurve: 'continuous',
          borderWidth: 1.5,
          borderColor: pack.isMegaPile
            ? '#D8B4FE'
            : pack.isBonusAdvanced
              ? '#FCD34D'
              : pack.availableNow
                ? COLORS.cardBorder
                : '#EFE8DC',
          padding: 16,
          gap: 13,
          opacity: pack.availableNow ? 1 : 0.68,
          boxShadow: pack.availableNow
            ? '0 6px 18px rgba(30, 36, 48, 0.06)'
            : 'none',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          <View
            style={{
              width: 82,
              height: 74,
              borderRadius: 18,
              borderCurve: 'continuous',
              backgroundColor: COLORS.paper,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {previewStickers.length > 0 ? (
              <View style={{ width: 82, height: 74 }}>
                {previewStickers.map((w, idx) => {
                  const offsets = [
                    { left: 4, top: 14, rot: '-16deg' },
                    { left: 32, top: 8, rot: '14deg' },
                    { left: 18, top: 24, rot: '-4deg' },
                  ][idx];
                  return (
                    <Image
                      key={w.id}
                      source={w.image}
                      contentFit="contain"
                      style={{
                        position: 'absolute',
                        left: offsets.left,
                        top: offsets.top,
                        width: 44,
                        height: 44,
                        transform: [{ rotate: offsets.rot }],
                      }}
                    />
                  );
                })}
              </View>
            ) : (
              <Ionicons name="lock-closed" size={24} color={COLORS.inkMuted} />
            )}
          </View>

          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Text style={{ fontSize: 17, fontWeight: '800', color: COLORS.ink }}>
                {pack.title}
              </Text>
              <View
                style={{
                  backgroundColor: pack.isBonusAdvanced ? COLORS.goldSoft : COLORS.paper,
                  paddingHorizontal: 8,
                  paddingVertical: 2,
                  borderRadius: 999,
                }}
              >
                <Text
                  style={{
                    fontSize: 11,
                    fontWeight: '800',
                    color: pack.isBonusAdvanced ? '#B45309' : COLORS.inkMuted,
                  }}
                >
                  {pack.isBonusAdvanced ? `BONUS • ${pack.level}` : pack.level}
                </Text>
              </View>
            </View>
            <Text style={{ fontSize: 13, color: COLORS.inkMuted }}>
              {pack.subtitle}
            </Text>

            {pack.availableNow ? (
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 2, flexWrap: 'wrap' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  {[1, 2, 3].map((n) => (
                    <Ionicons
                      key={n}
                      name={n <= stars ? 'star' : 'star-outline'}
                      size={15}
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
                      fontSize: 12,
                      fontWeight: '600',
                      color: COLORS.inkMuted,
                      fontVariant: ['tabular-nums'],
                    }}
                  >
                    Best {formatBestTime(progress.bestTimeMs)}
                  </Text>
                )}
              </View>
            ) : (
              <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.inkMuted, marginTop: 2 }}>
                Coming soon
              </Text>
            )}
          </View>
        </View>

        {pack.availableNow && (
          <View style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {!pack.isMegaPile && (
                <Pressable
                  onPress={() => openPreTeach(pack.id)}
                  style={({ pressed }) => ({
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    backgroundColor: preTaught ? COLORS.mintSoft : COLORS.coralSoft,
                    borderRadius: 14,
                    borderCurve: 'continuous',
                    paddingVertical: 10,
                    opacity: pressed ? 0.8 : 1,
                  })}
                >
                  <Ionicons
                    name={preTaught ? 'checkmark-circle' : 'book-outline'}
                    size={16}
                    color={preTaught ? COLORS.mint : COLORS.coralDark}
                  />
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: '700',
                      color: preTaught ? COLORS.mint : COLORS.coralDark,
                    }}
                  >
                    {preTaught ? 'Review' : 'Learn'}
                  </Text>
                </Pressable>
              )}

              <Pressable
                onPress={() => openPlay(pack.id)}
                style={({ pressed }) => ({
                  flex: 1.3,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  backgroundColor: pack.isMegaPile ? '#9333EA' : COLORS.coral,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  paddingVertical: 10,
                  opacity: pressed ? 0.85 : 1,
                  boxShadow: pack.isMegaPile
                    ? '0 4px 12px rgba(147, 51, 234, 0.30)'
                    : '0 4px 12px rgba(255, 107, 74, 0.28)',
                })}
              >
                <Ionicons name={pack.isMegaPile ? 'flame' : 'sparkles'} size={15} color="#FFFFFF" />
                <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>
                  {pack.isMegaPile ? `Play ${pack.words.length}-Sticker Mega Pile` : 'Play Pile'}
                </Text>
              </Pressable>
            </View>

            {!pack.isMegaPile && (
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <Pressable
                  onPress={() => {
                    hapticTap();
                    setLastPlayedPack(pack.id);
                    router.push(`/pick/${pack.id}`);
                  }}
                  style={({ pressed }) => ({
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    backgroundColor: COLORS.paper,
                    borderRadius: 12,
                    borderCurve: 'continuous',
                    paddingVertical: 8,
                    opacity: pressed ? 0.78 : 1,
                  })}
                >
                  <Ionicons name="grid-outline" size={14} color={COLORS.ink} />
                  <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.ink }}>
                    Pick 3 / 6
                  </Text>
                </Pressable>

                <Pressable
                  onPress={() => {
                    hapticTap();
                    setLastPlayedPack(pack.id);
                    router.push(`/spell/${pack.id}`);
                  }}
                  style={({ pressed }) => ({
                    flex: 1,
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 5,
                    backgroundColor: COLORS.paper,
                    borderRadius: 12,
                    borderCurve: 'continuous',
                    paddingVertical: 8,
                    opacity: pressed ? 0.78 : 1,
                  })}
                >
                  <Ionicons name="create-outline" size={14} color={COLORS.ink} />
                  <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.ink }}>
                    Spell It
                  </Text>
                </Pressable>
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['top']}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 40,
          gap: 20,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 30, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.6 }}>
              Sticktionary
            </Text>
            <Text style={{ fontSize: 13, color: COLORS.inkMuted, fontWeight: '500' }}>
              Visual English • Peel, Spot & Learn
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                gap: 6,
                backgroundColor: COLORS.card,
                borderWidth: 1.5,
                borderColor: COLORS.cardBorder,
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 999,
              }}
            >
              <Ionicons name="star" size={18} color={COLORS.gold} />
              <Text
                style={{
                  fontSize: 16,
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
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: COLORS.card,
                borderWidth: 1.5,
                borderColor: COLORS.cardBorder,
                alignItems: 'center',
                justifyContent: 'center',
                opacity: pressed ? 0.75 : 1,
              })}
            >
              <Ionicons name="settings-outline" size={20} color={COLORS.ink} />
            </Pressable>
          </View>
        </View>

        {/* FSRS Smart Review Banner (appears when words are due) */}
        {dueWordIds.length > 0 && (
          <View
            style={{
              backgroundColor: COLORS.indigoSoft,
              borderRadius: 22,
              borderCurve: 'continuous',
              borderWidth: 1.5,
              borderColor: '#C7D2FE',
              padding: 16,
              gap: 10,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Ionicons name="sparkles" size={18} color={COLORS.indigo} />
                <Text style={{ fontSize: 15, fontWeight: '900', color: COLORS.ink }}>
                  FSRS Smart Review
                </Text>
              </View>
              <View
                style={{
                  backgroundColor: COLORS.indigo,
                  paddingHorizontal: 9,
                  paddingVertical: 3,
                  borderRadius: 999,
                }}
              >
                <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF', fontVariant: ['tabular-nums'] }}>
                  {dueWordIds.length} due
                </Text>
              </View>
            </View>

            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable
                onPress={() => {
                  hapticTap();
                  router.push('/pick/__due__');
                }}
                style={{
                  flex: 1,
                  backgroundColor: COLORS.indigo,
                  borderRadius: 12,
                  paddingVertical: 10,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '800', color: '#FFFFFF' }}>
                  Quick Pick Review
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  hapticTap();
                  router.push('/spell/__due__');
                }}
                style={{
                  flex: 1,
                  backgroundColor: COLORS.card,
                  borderRadius: 12,
                  paddingVertical: 10,
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.indigo }}>
                  Spell Review
                </Text>
              </Pressable>
            </View>
          </View>
        )}

        {/* Jump Back In Hero Card */}
        <Pressable
          onPress={() => openPlay(jumpBackPack.id)}
          style={({ pressed }) => ({
            backgroundColor: COLORS.ink,
            borderRadius: 24,
            borderCurve: 'continuous',
            padding: 18,
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
            opacity: pressed ? 0.9 : 1,
            boxShadow: '0 8px 22px rgba(30, 36, 48, 0.16)',
          })}
        >
          <View style={{ flex: 1, gap: 4 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: '#FBBF24', letterSpacing: 0.9 }}>
              {lastPlayedPackId ? 'JUMP BACK IN' : 'QUICK START'}
            </Text>
            <Text style={{ fontSize: 20, fontWeight: '900', color: '#FFFFFF' }}>
              {jumpBackPack.title}
            </Text>
            <Text style={{ fontSize: 12, color: '#D1D5DB' }}>
              Tap to launch the sticker pile right away
            </Text>
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {jumpBackPack.words.slice(0, 2).map((w, i) => (
              <Image
                key={w.id}
                source={w.image}
                contentFit="contain"
                style={{
                  width: 52,
                  height: 52,
                  marginLeft: i === 0 ? 0 : -18,
                  transform: [{ rotate: i === 0 ? '-12deg' : '12deg' }],
                }}
              />
            ))}
          </View>
        </Pressable>

        {/* Unlockable Art Style Picker */}
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
              STICKER ART STYLE
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
              Unlockable themes
            </Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 10, paddingRight: 8 }}
          >
            {ART_STYLES.map((style) => {
              const isSelected = activeStyle === style.id;
              return (
                <Pressable
                  key={style.id}
                  onPress={() => handleStylePress(style)}
                  style={({ pressed }) => ({
                    width: 142,
                    backgroundColor: isSelected ? COLORS.ink : COLORS.card,
                    borderRadius: 18,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: isSelected ? COLORS.ink : COLORS.cardBorder,
                    padding: 12,
                    gap: 5,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                    <View
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: style.accentColor,
                      }}
                    />
                    <Ionicons
                      name={style.availableNow ? 'checkmark-circle' : 'lock-closed'}
                      size={15}
                      color={isSelected ? '#FFFFFF' : COLORS.inkMuted}
                    />
                  </View>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: '800',
                      color: isSelected ? '#FFFFFF' : COLORS.ink,
                    }}
                  >
                    {style.name}
                  </Text>
                  <Text
                    style={{
                      fontSize: 11,
                      fontWeight: '600',
                      color: isSelected ? '#D1D5DB' : COLORS.inkMuted,
                    }}
                  >
                    {style.badgeText}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* Collapsible Vocabulary Categories */}
        <View style={{ gap: 14 }}>
          {VOCAB_CATEGORIES.map((category) => {
            const packs = getPacksForCategory(category.id);
            const isOpen = !!expanded[category.id];
            const livePacks = packs.filter((p) => p.availableNow && !p.isMegaPile);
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

            return (
              <View key={category.id} style={{ gap: 10 }}>
                <Pressable
                  onPress={() => toggleCategory(category.id)}
                  style={({ pressed }) => ({
                    backgroundColor: COLORS.card,
                    borderRadius: 20,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: isOpen ? category.accentColor : COLORS.cardBorder,
                    padding: 14,
                    gap: 10,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <Text style={{ fontSize: 26 }}>{category.emoji}</Text>
                    <View style={{ flex: 1, gap: 2 }}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                        <Text style={{ fontSize: 18, fontWeight: '900', color: COLORS.ink }}>
                          {category.title}
                        </Text>
                        {uniqueLiveWordIds.length === 0 && (
                          <View
                            style={{
                              backgroundColor: COLORS.paper,
                              paddingHorizontal: 8,
                              paddingVertical: 2,
                              borderRadius: 999,
                            }}
                          >
                            <Text style={{ fontSize: 10, fontWeight: '800', color: COLORS.inkMuted }}>
                              COMING SOON
                            </Text>
                          </View>
                        )}
                      </View>
                      <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
                        {category.description}
                      </Text>
                    </View>
                    <Ionicons
                      name={isOpen ? 'chevron-up' : 'chevron-down'}
                      size={20}
                      color={COLORS.inkMuted}
                    />
                  </View>

                  {uniqueLiveWordIds.length > 0 && (
                    <View style={{ gap: 5 }}>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted }}>
                          {masteredCount} / {uniqueLiveWordIds.length} stickers mastered
                        </Text>
                        <Text
                          style={{
                            fontSize: 11,
                            fontWeight: '800',
                            color: category.accentColor,
                            fontVariant: ['tabular-nums'],
                          }}
                        >
                          {pct}%
                        </Text>
                      </View>
                      <View
                        style={{
                          height: 6,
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
                  )}
                </Pressable>

                {isOpen && <View style={{ gap: 12 }}>{packs.map(renderPackCard)}</View>}
              </View>
            );
          })}
        </View>
      </ScrollView>

      <OnboardingModal
        visible={!hasCompletedOnboarding}
        onComplete={() => setOnboardingCompleted(true)}
      />
    </SafeAreaView>
  );
}
