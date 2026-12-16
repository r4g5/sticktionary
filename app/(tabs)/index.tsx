import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPacksForCategory, VOCAB_CATEGORIES } from '@/data/packs';
import { ART_STYLES } from '@/data/styles';
import { hapticTap } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import type { ArtStyleMeta, VocabPack } from '@/types/vocab';

function formatBestTime(ms: number | null): string {
  if (ms == null) return '--';
  const secs = (ms / 1000).toFixed(1);
  return `${secs}s`;
}

export default function HomeScreen() {
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const setActiveStyle = useProgressStore((s) => s.setActiveStyle);
  const packProgress = useProgressStore((s) => s.packProgress);
  const totalStars = useProgressStore((s) => s.getTotalStars());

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
          padding: 18,
          gap: 14,
          opacity: pack.availableNow ? 1 : 0.68,
          boxShadow: pack.availableNow
            ? '0 6px 18px rgba(30, 36, 48, 0.06)'
            : 'none',
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
          {/* Mini fanned sticker preview */}
          <View
            style={{
              width: 84,
              height: 76,
              borderRadius: 18,
              borderCurve: 'continuous',
              backgroundColor: COLORS.paper,
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            {previewStickers.length > 0 ? (
              <View style={{ width: 84, height: 76 }}>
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
                        width: 46,
                        height: 46,
                        transform: [{ rotate: offsets.rot }],
                      }}
                    />
                  );
                })}
              </View>
            ) : (
              <Ionicons name="lock-closed" size={26} color={COLORS.inkMuted} />
            )}
          </View>

          <View style={{ flex: 1, gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Text style={{ fontSize: 18, fontWeight: '800', color: COLORS.ink }}>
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
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  {[1, 2, 3].map((n) => (
                    <Ionicons
                      key={n}
                      name={n <= stars ? 'star' : 'star-outline'}
                      size={16}
                      color={n <= stars ? COLORS.gold : '#D1C7B7'}
                    />
                  ))}
                </View>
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
              <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.inkMuted, marginTop: 4 }}>
                Coming soon
              </Text>
            )}
          </View>
        </View>

        {pack.availableNow && (
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {!pack.isMegaPile && (
              <Pressable
                onPress={() => {
                  hapticTap();
                  router.push(`/preteach/${pack.id}`);
                }}
                style={({ pressed }) => ({
                  flex: 1,
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 6,
                  backgroundColor: preTaught ? COLORS.mintSoft : COLORS.coralSoft,
                  borderRadius: 14,
                  borderCurve: 'continuous',
                  paddingVertical: 12,
                  opacity: pressed ? 0.8 : 1,
                })}
              >
                <Ionicons
                  name={preTaught ? 'checkmark-circle' : 'book-outline'}
                  size={18}
                  color={preTaught ? COLORS.mint : COLORS.coralDark}
                />
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: '700',
                    color: preTaught ? COLORS.mint : COLORS.coralDark,
                  }}
                >
                  {preTaught ? 'Review Words' : '1. Learn Words'}
                </Text>
              </Pressable>
            )}

            <Pressable
              onPress={() => {
                hapticTap();
                router.push(`/play/${pack.id}`);
              }}
              style={({ pressed }) => ({
                flex: 1,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                backgroundColor: pack.isMegaPile ? '#9333EA' : COLORS.coral,
                borderRadius: 14,
                borderCurve: 'continuous',
                paddingVertical: 12,
                opacity: pressed ? 0.85 : 1,
                boxShadow: pack.isMegaPile
                  ? '0 4px 12px rgba(147, 51, 234, 0.30)'
                  : '0 4px 12px rgba(255, 107, 74, 0.28)',
              })}
            >
              <Ionicons name={pack.isMegaPile ? 'flame' : 'sparkles'} size={17} color="#FFFFFF" />
              <Text style={{ fontSize: 14, fontWeight: '800', color: '#FFFFFF' }}>
                {pack.isMegaPile ? `Play ${pack.words.length}-Sticker Mega Pile` : '2. Play Pile'}
              </Text>
            </Pressable>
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
          gap: 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Brand Header */}
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 30, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.6 }}>
              Sticktionary
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.inkMuted, fontWeight: '500' }}>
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

        {/* Unlockable Art Style Picker */}
        <View style={{ gap: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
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
                    width: 148,
                    backgroundColor: isSelected ? COLORS.ink : COLORS.card,
                    borderRadius: 18,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: isSelected ? COLORS.ink : COLORS.cardBorder,
                    padding: 12,
                    gap: 6,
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

        {/* Vocabulary Categories */}
        {VOCAB_CATEGORIES.map((category) => {
          const packs = getPacksForCategory(category.id);
          return (
            <View key={category.id} style={{ gap: 12 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Text style={{ fontSize: 24 }}>{category.emoji}</Text>
                <View>
                  <Text style={{ fontSize: 20, fontWeight: '800', color: COLORS.ink }}>
                    {category.title}
                  </Text>
                  <Text style={{ fontSize: 13, color: COLORS.inkMuted }}>
                    {category.description}
                  </Text>
                </View>
              </View>

              <View style={{ gap: 12 }}>{packs.map(renderPackCard)}</View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
