import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getPackById } from '@/data/packs';
import { resolveStickerImage } from '@/data/style-skins';
import { MEDAL_META } from '@/engine/medals';
import { hapticTap, speakWord } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';

export default function PackHubScreen() {
  const { packId } = useLocalSearchParams<{ packId: string }>();
  const router = useRouter();
  const pack = getPackById(packId ?? '');
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const progress = useProgressStore((s) => s.getPackProgress(packId ?? ''));
  const setLastPlayedPack = useProgressStore((s) => s.setLastPlayedPack);

  if (!pack) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: COLORS.inkMuted }}>Pack not found.</Text>
      </View>
    );
  }

  const medal = progress.bestMedal && progress.bestMedal !== 'none' ? MEDAL_META[progress.bestMedal] : null;

  const launch = (route: string) => {
    hapticTap();
    setLastPlayedPack(pack.id);
    router.push(route as never);
  };

  const modes = [
    {
      title: progress.preTeachCompleted ? '1. Review Words' : '1. Stick & Learn',
      subtitle: 'Tap each sticker to hear US/UK studio voices & examples',
      icon: (progress.preTeachCompleted ? 'checkmark-circle' : 'book-outline') as keyof typeof Ionicons.glyphMap,
      bg: progress.preTeachCompleted ? COLORS.mintSoft : COLORS.coralSoft,
      iconColor: progress.preTeachCompleted ? COLORS.mint : COLORS.coralDark,
      route: `/preteach/${pack.id}`,
    },
    {
      title: '2. Sticker Pile',
      subtitle: 'Classic mound • Blitz 45s • Listen • Rummage • Context',
      icon: 'sparkles' as keyof typeof Ionicons.glyphMap,
      bg: COLORS.coral,
      iconColor: '#FFFFFF',
      primary: true,
      route: `/play/${pack.id}`,
    },
    {
      title: '3. Quick Pick (3 or 6)',
      subtitle: 'Fast Word or Fill-in-the-Blank Sentence matching',
      icon: 'grid-outline' as keyof typeof Ionicons.glyphMap,
      bg: COLORS.indigoSoft,
      iconColor: COLORS.indigo,
      route: `/pick/${pack.id}`,
    },
    {
      title: '4. Spell the Sticker',
      subtitle: 'Tap letter tiles to spell each word with Clue Letters',
      icon: 'create-outline' as keyof typeof Ionicons.glyphMap,
      bg: COLORS.goldSoft,
      iconColor: '#B45309',
      route: `/spell/${pack.id}`,
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen options={{ title: pack.title }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 36, gap: 18 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Pack Hero Stats */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 24,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 18,
            gap: 14,
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, gap: 3 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <Text style={{ fontSize: 22, fontWeight: '900', color: COLORS.ink }}>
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
              <Text style={{ fontSize: 13, color: COLORS.inkMuted }}>{pack.subtitle}</Text>
            </View>

            {medal && (
              <View
                style={{
                  alignItems: 'center',
                  backgroundColor: medal.bg,
                  borderWidth: 1.5,
                  borderColor: medal.border,
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 16,
                }}
              >
                <Text style={{ fontSize: 20 }}>{medal.emoji}</Text>
                <Text style={{ fontSize: 10, fontWeight: '800', color: medal.text }}>
                  {medal.label}
                </Text>
              </View>
            )}
          </View>

          {/* Interactive Sticker Preview Strip */}
          <View style={{ gap: 6 }}>
            <Text style={{ fontSize: 11, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.7 }}>
              TAP ANY STICKER TO HEAR IT ({pack.words.length})
            </Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ gap: 8, paddingVertical: 2 }}
            >
              {pack.words.map((w) => (
                <Pressable
                  key={w.id}
                  onPress={() => {
                    hapticTap();
                    speakWord(w.word);
                  }}
                  style={({ pressed }) => ({
                    width: 68,
                    backgroundColor: COLORS.paper,
                    borderRadius: 16,
                    borderCurve: 'continuous',
                    paddingVertical: 8,
                    paddingHorizontal: 4,
                    alignItems: 'center',
                    gap: 4,
                    opacity: pressed ? 0.75 : 1,
                  })}
                >
                  <Image source={resolveStickerImage(w, activeStyle)} contentFit="contain" style={{ width: 46, height: 46 }} />
                  <Text numberOfLines={1} style={{ fontSize: 10, fontWeight: '700', color: COLORS.ink }}>
                    {w.word}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>
        </View>

        {/* Clean 4-Mode Launcher Cards */}
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            CHOOSE HOW TO PRACTICE
          </Text>

          {modes.map((m) => (
            <Pressable
              key={m.title}
              onPress={() => launch(m.route)}
              style={({ pressed }) => ({
                flexDirection: 'row',
                alignItems: 'center',
                gap: 14,
                backgroundColor: m.primary ? COLORS.coral : COLORS.card,
                borderRadius: 22,
                borderCurve: 'continuous',
                borderWidth: 1.5,
                borderColor: m.primary ? COLORS.coral : COLORS.cardBorder,
                padding: 16,
                opacity: pressed ? 0.86 : 1,
                boxShadow: m.primary
                  ? '0 6px 18px rgba(255, 107, 74, 0.28)'
                  : '0 3px 10px rgba(30, 36, 48, 0.04)',
              })}
            >
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 16,
                  borderCurve: 'continuous',
                  backgroundColor: m.primary ? 'rgba(255,255,255,0.2)' : m.bg,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Ionicons name={m.icon} size={23} color={m.iconColor} />
              </View>

              <View style={{ flex: 1, gap: 2 }}>
                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: '900',
                    color: m.primary ? '#FFFFFF' : COLORS.ink,
                  }}
                >
                  {m.title}
                </Text>
                <Text
                  style={{
                    fontSize: 12,
                    color: m.primary ? 'rgba(255,255,255,0.88)' : COLORS.inkMuted,
                  }}
                >
                  {m.subtitle}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={20}
                color={m.primary ? '#FFFFFF' : COLORS.inkMuted}
              />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
