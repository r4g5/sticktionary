import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { FeedbackLevel } from '@/store/use-progress-store';
import { COLORS } from '@/theme/colors';

const LEVELS: FeedbackLevel[] = [0, 1, 2, 3];

/** Exact Lingevo Vocab Magic traffic-light palette: Off (Red) → Low (Orange) → Med (Yellow) → Max (Green) */
const FEEDBACK_TIER_STYLES = [
  { fill: '#EF4444', border: '#B91C1C', track: 'rgba(239, 68, 68, 0.22)' },
  { fill: '#F97316', border: '#C2410C', track: 'rgba(249, 115, 22, 0.26)' },
  { fill: '#EAB308', border: '#A16207', track: 'rgba(234, 179, 8, 0.28)' },
  { fill: '#22C55E', border: '#15803D', track: 'rgba(34, 197, 94, 0.22)' },
] as const;

interface TrafficLightRowProps {
  label: string;
  sublabel?: string;
  value: FeedbackLevel;
  onValueChange: (level: FeedbackLevel) => void;
  leftLabel?: string;
  rightLabel?: string;
  levelNames?: readonly [string, string, string, string];
}

export function TrafficLightRow({
  label,
  sublabel,
  value,
  onValueChange,
  leftLabel = 'Off',
  rightLabel = 'Max',
  levelNames = ['Off', 'Low', 'Medium', 'Max'],
}: TrafficLightRowProps) {
  return (
    <View style={{ gap: 10 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontSize: 15, fontWeight: '800', color: COLORS.ink }}>{label}</Text>
          {sublabel ? (
            <Text style={{ fontSize: 12, color: COLORS.inkMuted }}>{sublabel}</Text>
          ) : null}
        </View>
        <View
          style={{
            backgroundColor: FEEDBACK_TIER_STYLES[value].track,
            paddingHorizontal: 10,
            paddingVertical: 3,
            borderRadius: 999,
          }}
        >
          <Text
            style={{
              fontSize: 11,
              fontWeight: '800',
              color: FEEDBACK_TIER_STYLES[value].border,
            }}
          >
            {levelNames[value]}
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Text style={{ fontSize: 11, fontWeight: '700', color: COLORS.inkMuted, width: 28 }}>
          {leftLabel}
        </Text>

        <View style={{ flex: 1, flexDirection: 'row', gap: 8 }}>
          {LEVELS.map((lvl) => {
            const selected = value === lvl;
            const tier = FEEDBACK_TIER_STYLES[lvl];
            return (
              <Pressable
                key={lvl}
                accessibilityRole="button"
                accessibilityState={{ selected }}
                accessibilityLabel={`${label}: ${levelNames[lvl]}`}
                hitSlop={{ top: 10, bottom: 10, left: 2, right: 2 }}
                onPress={() => onValueChange(lvl)}
                style={({ pressed }) => ({
                  flex: 1,
                  height: 22,
                  borderRadius: 999,
                  borderWidth: selected ? 2.5 : 1.5,
                  borderColor: tier.border,
                  backgroundColor: selected ? tier.fill : tier.track,
                  opacity: pressed ? 0.78 : 1,
                  transform: [{ scale: selected ? 1.04 : 1 }],
                })}
              />
            );
          })}
        </View>

        <Text
          style={{
            fontSize: 11,
            fontWeight: '700',
            color: COLORS.inkMuted,
            width: 34,
            textAlign: 'right',
          }}
        >
          {rightLabel}
        </Text>
      </View>
    </View>
  );
}
