import { Image } from 'expo-image';
import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { COLORS } from '@/theme/colors';

const MASCOT_STICKER = require('../../assets/stickers/indie-vinyl/wild-and-forest/fox.webp');

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  State
> {
  state: State = { hasError: false, errorMessage: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error) {
    // Keep silent in production; avoids unrecoverable crash loop
    if (__DEV__) {
      console.error('Sticktionary ErrorBoundary caught:', error);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.paper,
            alignItems: 'center',
            justifyContent: 'center',
            padding: 28,
            gap: 14,
          }}
        >
          <Image
            source={MASCOT_STICKER}
            contentFit="contain"
            style={{ width: 88, height: 88 }}
          />
          <Text
            style={{
              fontSize: 22,
              fontWeight: '900',
              color: COLORS.ink,
              textAlign: 'center',
            }}
          >
            Oops, a sticker got stuck!
          </Text>
          <Text
            style={{
              fontSize: 14,
              color: COLORS.inkMuted,
              textAlign: 'center',
              lineHeight: 20,
            }}
          >
            Your progress is safely saved. Tap below to unstick and continue.
          </Text>
          <Pressable
            onPress={this.handleReset}
            style={({ pressed }) => ({
              marginTop: 6,
              backgroundColor: COLORS.coral,
              borderRadius: 16,
              paddingHorizontal: 24,
              paddingVertical: 14,
              opacity: pressed ? 0.85 : 1,
            })}
          >
            <Text style={{ fontSize: 15, fontWeight: '800', color: '#FFFFFF' }}>
              Tap to Reload
            </Text>
          </Pressable>
        </View>
      );
    }

    return this.props.children;
  }
}
