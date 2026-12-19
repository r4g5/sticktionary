import {
  Nunito_700Bold,
  Nunito_800ExtraBold,
  Nunito_900Black,
  useFonts,
} from '@expo-google-fonts/nunito';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppErrorBoundary } from '@/components/app-error-boundary';
import { syncStudyReminders } from '@/services/notifications';
import { checkAndFetchOtaUpdate } from '@/services/ota-updates';
import { useProgressStore } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';
import { FONTS } from '@/theme/typography';

SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    Nunito_700Bold,
    Nunito_800ExtraBold,
    Nunito_900Black,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      SplashScreen.hideAsync().catch(() => {});
    }, fontsLoaded ? 80 : 600);
    return () => clearTimeout(timer);
  }, [fontsLoaded]);

  useEffect(() => {
    void checkAndFetchOtaUpdate(false);
    // Silently top up the shuffled local notification queue if permission is already granted
    const { notificationsCadence, notificationsHour } = useProgressStore.getState();
    void syncStudyReminders({
      cadence: notificationsCadence,
      hour: notificationsHour,
      requestPermission: false,
    });
  }, []);

  return (
    <AppErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.paper },
            headerTintColor: COLORS.ink,
            headerShadowVisible: false,
            headerTitleStyle: { fontFamily: FONTS.bold, fontWeight: '800', fontSize: 19 },
            contentStyle: { backgroundColor: COLORS.paper },
          }}
        >
          <Stack.Screen
            name="(tabs)"
            options={{
              headerShown: false,
            }}
          />
          <Stack.Screen
            name="category/[categoryId]"
            options={{
              title: 'Category',
              headerBackTitle: 'Packs',
            }}
          />
          <Stack.Screen
            name="pack/[packId]"
            options={{
              title: 'Pack',
              headerBackTitle: 'Packs',
            }}
          />
          <Stack.Screen
            name="preteach/[packId]"
            options={{
              title: 'Stick & Learn',
              headerBackTitle: 'Packs',
            }}
          />
          <Stack.Screen
            name="play/[packId]"
            options={{
              title: 'Sticker Pile',
              headerBackTitle: 'Packs',
            }}
          />
          <Stack.Screen
            name="pick/[packId]"
            options={{
              title: 'Quick Pick',
              headerBackTitle: 'Packs',
            }}
          />
          <Stack.Screen
            name="spell/[packId]"
            options={{
              title: 'Spell Sticker',
              headerBackTitle: 'Packs',
            }}
          />
          <Stack.Screen
            name="settings"
            options={{
              title: 'Settings',
              headerBackTitle: 'Back',
            }}
          />
          <Stack.Screen
            name="more-from-lingevo"
            options={{
              title: '',
              headerBackTitle: 'Settings',
            }}
          />
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
    </AppErrorBoundary>
  );
}
