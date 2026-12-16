import { Stack } from 'expo-router';
import React from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OtherApps } from '@/components/lingevo-other-apps/OtherApps';
import type { OtherAppId } from '@/components/lingevo-other-apps/other-apps-data';
import { COLORS } from '@/theme/colors';

export default function MoreFromLingevoScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.paper }} edges={['bottom']}>
      <Stack.Screen options={{ title: '' }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        contentContainerStyle={{ paddingHorizontal: 18, paddingTop: 8, paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        <OtherApps
          currentAppId={'sticktionary' as OtherAppId}
          colors={{
            card: COLORS.card,
            border: COLORS.cardBorder,
            text: COLORS.ink,
            textMuted: COLORS.inkMuted,
            accent: COLORS.coral,
            accentOn: '#FFFFFF',
          }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
