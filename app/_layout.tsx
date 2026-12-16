import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { COLORS } from '@/theme/colors';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: COLORS.paper },
            headerTintColor: COLORS.ink,
            headerShadowVisible: false,
            headerTitleStyle: { fontWeight: '800', fontSize: 18 },
            contentStyle: { backgroundColor: COLORS.paper },
          }}
        >
          <Stack.Screen
            name="index"
            options={{
              title: 'Sticktionary',
              headerShown: false,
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
        </Stack>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
