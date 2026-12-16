import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BOARD_THEMES } from '@/data/boards';
import { ART_STYLES } from '@/data/styles';
import { playStick } from '@/services/sounds';
import { hapticTap } from '@/services/speech';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import type { ArtStyleMeta } from '@/types/vocab';

export default function StylesScreen() {
  const router = useRouter();
  const activeStyle = useProgressStore((s) => s.activeStyle);
  const setActiveStyle = useProgressStore((s) => s.setActiveStyle);
  const activeBoard = useProgressStore((s) => s.activeBoard);
  const setActiveBoard = useProgressStore((s) => s.setActiveBoard);
  const totalStars = useProgressStore((s) => s.getTotalStars());

  const handleSelectStyle = (style: ArtStyleMeta) => {
    hapticTap();
    if (!style.availableNow) {
      Alert.alert(
        `${style.name} Art Pack`,
        `Coming soon! Unlock with ${style.unlockStars} stars or Sticktionary Pro to restyle every single sticker in the app.`,
      );
      return;
    }
    setActiveStyle(style.id);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['top']}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 14, paddingBottom: 40, gap: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={{ fontSize: 28, fontWeight: '900', color: COLORS.ink, letterSpacing: -0.5 }}>
              Styles & Boards
            </Text>
            <Text style={{ fontSize: 14, color: COLORS.inkMuted }}>
              Customize your sticker art & play surface
            </Text>
          </View>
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
            <Text style={{ fontSize: 16, fontWeight: '800', color: COLORS.ink, fontVariant: ['tabular-nums'] }}>
              {totalStars}
            </Text>
          </View>
        </View>

        {/* Board Surface Picker (Star-Unlock Progression!) */}
        <View style={{ gap: 12 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
              PLAY SURFACES
            </Text>
            <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
              Unlock with stars
            </Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {BOARD_THEMES.map((board) => {
              const unlocked = totalStars >= board.unlockStars;
              const selected = activeBoard === board.id;
              return (
                <Pressable
                  key={board.id}
                  onPress={() => {
                    hapticTap();
                    if (!unlocked) {
                      const remaining = board.unlockStars - totalStars;
                      Alert.alert(
                        `${board.name} Locked`,
                        `Earn ${remaining} more star${remaining === 1 ? '' : 's'} (${totalStars}/${board.unlockStars}★) in any Sticker Pile, Quick Pick, or Spelling round to unlock this play surface!`,
                      );
                      return;
                    }
                    playStick();
                    setActiveBoard(board.id);
                  }}
                  style={({ pressed }) => ({
                    width: '47.5%',
                    backgroundColor: COLORS.card,
                    borderRadius: 20,
                    borderCurve: 'continuous',
                    borderWidth: 2,
                    borderColor: selected ? COLORS.coral : COLORS.cardBorder,
                    padding: 12,
                    gap: 10,
                    opacity: !unlocked ? 0.65 : pressed ? 0.85 : 1,
                  })}
                >
                  <View
                    style={{
                      height: 62,
                      borderRadius: 12,
                      borderCurve: 'continuous',
                      backgroundColor: board.background,
                      borderWidth: 1.5,
                      borderColor: board.border,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {!unlocked ? (
                      <View
                        style={{
                          flexDirection: 'row',
                          alignItems: 'center',
                          gap: 4,
                          backgroundColor: 'rgba(30, 36, 48, 0.78)',
                          paddingHorizontal: 10,
                          paddingVertical: 4,
                          borderRadius: 999,
                        }}
                      >
                        <Ionicons name="lock-closed" size={12} color="#FBBF24" />
                        <Text style={{ fontSize: 11, fontWeight: '800', color: '#FFFFFF' }}>
                          {board.unlockStars}★
                        </Text>
                      </View>
                    ) : selected ? (
                      <Ionicons
                        name="checkmark-circle"
                        size={24}
                        color={board.isDark ? '#FFFFFF' : COLORS.coral}
                      />
                    ) : null}
                  </View>
                  <View style={{ gap: 2 }}>
                    <Text style={{ fontSize: 14, fontWeight: '800', color: COLORS.ink }}>
                      {board.name}
                    </Text>
                    <Text style={{ fontSize: 11, color: COLORS.inkMuted }}>
                      {board.tagline}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Sticker Art Styles */}
        <View style={{ gap: 12 }}>
          <Text style={{ fontSize: 13, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            STICKER ART PACKS
          </Text>
          <View style={{ gap: 10 }}>
            {ART_STYLES.map((style) => {
              const selected = activeStyle === style.id;
              return (
                <Pressable
                  key={style.id}
                  onPress={() => handleSelectStyle(style)}
                  style={({ pressed }) => ({
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 14,
                    backgroundColor: selected ? COLORS.ink : COLORS.card,
                    borderRadius: 20,
                    borderCurve: 'continuous',
                    borderWidth: 1.5,
                    borderColor: selected ? COLORS.ink : COLORS.cardBorder,
                    padding: 16,
                    opacity: pressed ? 0.85 : 1,
                  })}
                >
                  <View
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      borderCurve: 'continuous',
                      backgroundColor: style.accentColor,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Ionicons
                      name={style.availableNow ? 'sparkles' : 'lock-closed'}
                      size={20}
                      color="#FFFFFF"
                    />
                  </View>
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={{ fontSize: 16, fontWeight: '800', color: selected ? '#FFFFFF' : COLORS.ink }}>
                      {style.name}
                    </Text>
                    <Text style={{ fontSize: 12, color: selected ? '#D1D5DB' : COLORS.inkMuted }}>
                      {style.tagline}
                    </Text>
                  </View>
                  <View
                    style={{
                      backgroundColor: selected ? 'rgba(255,255,255,0.16)' : COLORS.paper,
                      paddingHorizontal: 10,
                      paddingVertical: 5,
                      borderRadius: 999,
                    }}
                  >
                    <Text style={{ fontSize: 11, fontWeight: '800', color: selected ? '#FFFFFF' : COLORS.inkMuted }}>
                      {selected ? 'Active' : style.badgeText}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Link to Full Traffic-Light Settings */}
        <Pressable
          onPress={() => {
            hapticTap();
            router.push('/settings');
          }}
          style={({ pressed }) => ({
            backgroundColor: COLORS.card,
            borderRadius: 20,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            opacity: pressed ? 0.8 : 1,
          })}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Ionicons name="options-outline" size={22} color={COLORS.coral} />
            <View>
              <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>
                Sound, Haptics & Goals
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
                Traffic-light audio, vibration & daily reminders
              </Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={COLORS.inkMuted} />
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
