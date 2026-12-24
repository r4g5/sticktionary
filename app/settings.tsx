import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import * as Haptics from 'expo-haptics';
import { Stack, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  Linking,
  Pressable,
  ScrollView,
  Switch,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TrafficLightRow } from '@/components/traffic-light-row';
import { syncStudyReminders } from '@/services/notifications';
import { playPeel } from '@/services/sounds';
import { hapticImpact, hapticSuccess, hapticTap, playPraise } from '@/services/speech';
import {
  DAILY_STICKER_GOALS,
  useProgressStore,
  type FeedbackLevel,
} from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';

const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

const REMINDER_HOURS = [8, 12, 18, 19, 20, 21] as const;

function formatHour(h: number): string {
  if (h === 0) return '12:00 AM';
  if (h < 12) return `${h}:00 AM`;
  if (h === 12) return '12:00 PM';
  return `${h - 12}:00 PM`;
}

const FAQS = [
  {
    q: 'How do the Sticker Piles work?',
    a: 'Start with "Learn Words" to hear and inspect each die-cut sticker, then jump into the overlapping pile. Taps use pixel-accurate hitboxes so transparent sticker edges never steal your click.',
  },
  {
    q: 'What is Rummage Mode?',
    a: 'In Rummage Mode, stickers are piled deeply in the center of the desk. Drag top stickers aside with your finger to uncover hidden stickers underneath, then tap the target to peel it!',
  },
  {
    q: 'What are Bonus Advanced Rounds?',
    a: 'Each category ends with an optional B1/B2 Bonus pack (like Exotic Fruit or Parts of Clothing) plus a Category Mega Pile combining every sticker in that topic.',
  },
  {
    q: 'How do Traffic-Light Sound & Haptics work?',
    a: 'Red = Off, Orange = Subtle / Alerts only, Yellow = Balanced, Green = Full tactile vinyl feedback. Tap any color bar to preview the level live.',
  },
] as const;

export default function SettingsScreen() {
  const router = useRouter();
  const sfxLevel = useProgressStore((s) => s.sfxLevel);
  const setSfxLevel = useProgressStore((s) => s.setSfxLevel);
  const hapticsLevel = useProgressStore((s) => s.hapticsLevel);
  const setHapticsLevel = useProgressStore((s) => s.setHapticsLevel);
  const soundEnabled = useProgressStore((s) => s.soundEnabled);
  const toggleSound = useProgressStore((s) => s.toggleSound);
  const voiceChoice = useProgressStore((s) => s.voiceChoice);
  const setVoiceChoice = useProgressStore((s) => s.setVoiceChoice);
  const notificationsCadence = useProgressStore((s) => s.notificationsCadence);
  const setNotificationsCadence = useProgressStore((s) => s.setNotificationsCadence);
  const notificationsHour = useProgressStore((s) => s.notificationsHour);
  const setNotificationsHour = useProgressStore((s) => s.setNotificationsHour);
  const dailyStickerGoal = useProgressStore((s) => s.dailyStickerGoal);
  const setDailyStickerGoal = useProgressStore((s) => s.setDailyStickerGoal);
  const setOnboardingCompleted = useProgressStore((s) => s.setOnboardingCompleted);
  const resetAllProgress = useProgressStore((s) => s.resetAllProgress);

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSfxChange = (lvl: FeedbackLevel) => {
    setSfxLevel(lvl);
    if (lvl > 0) {
      playPeel(lvl);
    }
  };

  const handleHapticsChange = (lvl: FeedbackLevel) => {
    setHapticsLevel(lvl);
    if (lvl === 1) hapticSuccess(lvl);
    else if (lvl === 2) hapticImpact(Haptics.ImpactFeedbackStyle.Medium, lvl);
    else if (lvl === 3) hapticImpact(Haptics.ImpactFeedbackStyle.Heavy, lvl);
  };

  const handleReset = () => {
    Alert.alert(
      'Reset All Progress?',
      'This will clear your earned stars, best times, daily streak, and Sticker Board placements.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset Everything',
          style: 'destructive',
          onPress: () => {
            resetAllProgress();
            hapticSuccess();
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen options={{ title: 'Settings' }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 44, gap: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Sound & Haptics Traffic-Light Card */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 24,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 18,
            gap: 20,
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            FEEDBACK & AUDIO
          </Text>

          <TrafficLightRow
            label="Sound Effects"
            sublabel="Vinyl peel, combo chimes & fanfare"
            value={sfxLevel}
            onValueChange={handleSfxChange}
          />

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <TrafficLightRow
            label="Haptics & Vibration"
            sublabel="Tactile taps, peels & streak pulses"
            value={hapticsLevel}
            onValueChange={handleHapticsChange}
          />

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>
                Voice Pronunciation
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
                Speak English words aloud automatically
              </Text>
            </View>
            <Switch
              value={soundEnabled}
              onValueChange={toggleSound}
              trackColor={{ false: '#D1D5DB', true: COLORS.coral }}
            />
          </View>

          {soundEnabled && (
            <View style={{ gap: 8 }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.inkMuted }}>
                Studio Voice Accent
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(
                  [
                    { id: 'mix', label: 'Mix (US + UK)' },
                    { id: 'female', label: 'Sarah (US)' },
                    { id: 'male', label: 'George (UK)' },
                  ] as const
                ).map((opt) => {
                  const active = voiceChoice === opt.id;
                  return (
                    <Pressable
                      key={opt.id}
                      onPress={() => {
                        hapticTap();
                        setVoiceChoice(opt.id);
                        playPraise(opt.id);
                      }}
                      style={{
                        flex: 1,
                        paddingVertical: 9,
                        borderRadius: 12,
                        borderCurve: 'continuous',
                        backgroundColor: active ? COLORS.ink : COLORS.paper,
                        alignItems: 'center',
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '800',
                          color: active ? '#FFFFFF' : COLORS.ink,
                        }}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        {/* Goals & Reminders Card */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 24,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 18,
            gap: 18,
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            STUDY HABITS
          </Text>

          {/* Daily Goal */}
          <View style={{ gap: 10 }}>
            <View>
              <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>
                Daily Sticker Goal
              </Text>
              <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>
                How many stickers you aim to spot each day
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {DAILY_STICKER_GOALS.map((goal) => {
                const active = dailyStickerGoal === goal;
                return (
                  <Pressable
                    key={goal}
                    onPress={() => {
                      hapticTap();
                      setDailyStickerGoal(goal);
                    }}
                    style={{
                      flex: 1,
                      paddingVertical: 10,
                      borderRadius: 12,
                      borderCurve: 'continuous',
                      backgroundColor: active ? COLORS.coral : COLORS.paper,
                      alignItems: 'center',
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 14,
                        fontWeight: '800',
                        color: active ? '#FFFFFF' : COLORS.ink,
                        fontVariant: ['tabular-nums'],
                      }}
                    >
                      {goal}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <TrafficLightRow
            label="Study Reminders"
            sublabel="Gentle nudges to keep your Daily Pile streak"
            value={notificationsCadence}
            onValueChange={(lvl) => {
              hapticTap();
              setNotificationsCadence(lvl);
              void syncStudyReminders({
                cadence: lvl,
                hour: notificationsHour,
                requestPermission: lvl > 0,
              }).then(({ granted }) => {
                if (lvl > 0 && !granted) {
                  Alert.alert(
                    'Notifications Disabled',
                    'Please allow notifications for Sticktionary in your device Settings to receive study reminders.',
                  );
                }
              });
            }}
            leftLabel="Off"
            rightLabel="Daily"
            levelNames={['Off', 'Weekly', '3x/wk', 'Daily']}
          />

          {notificationsCadence > 0 && (
            <View style={{ gap: 8 }}>
              <Text style={{ fontSize: 12, fontWeight: '700', color: COLORS.inkMuted }}>
                Preferred reminder time
              </Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {REMINDER_HOURS.map((h) => {
                  const active = notificationsHour === h;
                  return (
                    <Pressable
                      key={h}
                      onPress={() => {
                        hapticTap();
                        setNotificationsHour(h);
                        void syncStudyReminders({
                          cadence: notificationsCadence,
                          hour: h,
                          requestPermission: true,
                        });
                      }}
                      style={{
                        paddingHorizontal: 12,
                        paddingVertical: 7,
                        borderRadius: 999,
                        backgroundColor: active ? COLORS.ink : COLORS.paper,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: 12,
                          fontWeight: '700',
                          color: active ? '#FFFFFF' : COLORS.ink,
                        }}
                      >
                        {formatHour(h)}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}
        </View>

        {/* FAQ Card */}
        <View
          style={{
            backgroundColor: COLORS.card,
            borderRadius: 24,
            borderCurve: 'continuous',
            borderWidth: 1.5,
            borderColor: COLORS.cardBorder,
            padding: 18,
            gap: 12,
          }}
        >
          <Text style={{ fontSize: 12, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.8 }}>
            FAQ
          </Text>
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <View key={item.q} style={{ gap: 6 }}>
                <Pressable
                  onPress={() => {
                    hapticTap();
                    setOpenFaq(isOpen ? null : idx);
                  }}
                  style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 4 }}
                >
                  <Text style={{ flex: 1, fontSize: 14, fontWeight: '700', color: COLORS.ink }}>
                    {item.q}
                  </Text>
                  <Ionicons
                    name={isOpen ? 'chevron-up' : 'chevron-down'}
                    size={18}
                    color={COLORS.inkMuted}
                  />
                </Pressable>
                {isOpen && (
                  <Text style={{ fontSize: 13, color: COLORS.inkMuted, lineHeight: 19, paddingBottom: 6 }}>
                    {item.a}
                  </Text>
                )}
              </View>
            );
          })}
        </View>

        {/* More from Lingevo + Legal & Danger Zone */}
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
          <Pressable
            onPress={() => {
              hapticTap();
              router.push('/more-from-lingevo');
            }}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Ionicons name="apps-outline" size={19} color={COLORS.coral} />
              <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>
                More from Lingevo
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.inkMuted} />
          </Pressable>

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <Pressable
            onPress={() => {
              hapticTap();
              setOnboardingCompleted(false);
              router.back();
            }}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.ink }}>
              Replay Quick Intro
            </Text>
            <Ionicons name="play-circle-outline" size={18} color={COLORS.inkMuted} />
          </Pressable>

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <Pressable
            onPress={() => Linking.openURL('https://lingevo.com/legal/sticktionary/privacy/')}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.ink }}>
              Privacy Policy
            </Text>
            <Ionicons name="open-outline" size={18} color={COLORS.inkMuted} />
          </Pressable>

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <Pressable
            onPress={() => Linking.openURL('https://lingevo.com/legal/sticktionary/terms/')}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Text style={{ fontSize: 14, fontWeight: '700', color: COLORS.ink }}>
              Terms of Service
            </Text>
            <Ionicons name="open-outline" size={18} color={COLORS.inkMuted} />
          </Pressable>

          <View style={{ height: 1, backgroundColor: COLORS.paper }} />

          <Pressable
            onPress={handleReset}
            style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}
          >
            <Text style={{ fontSize: 14, fontWeight: '800', color: COLORS.danger }}>
              Reset All Progress
            </Text>
            <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
          </Pressable>
        </View>

        <Text style={{ textAlign: 'center', fontSize: 12, color: COLORS.inkMuted }}>
          Sticktionary by Lingevo • v{APP_VERSION}
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}
