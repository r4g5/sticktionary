import React from 'react';
import { View } from 'react-native';
import { COLORS } from '@/theme/colors';

interface CountdownBarProps {
  remainingSec: number;
  totalSec: number;
}

export function CountdownBar({ remainingSec, totalSec }: CountdownBarProps) {
  const ratio = Math.max(0, Math.min(1, remainingSec / Math.max(1, totalSec)));
  const fillColor =
    ratio <= 0.22 ? COLORS.danger : ratio <= 0.45 ? COLORS.gold : COLORS.mint;

  return (
    <View
      style={{
        height: 7,
        width: '100%',
        borderRadius: 999,
        backgroundColor: '#EAE1D2',
        overflow: 'hidden',
      }}
    >
      <View
        style={{
          width: `${Math.round(ratio * 100)}%`,
          height: '100%',
          borderRadius: 999,
          backgroundColor: fillColor,
        }}
      />
    </View>
  );
}
