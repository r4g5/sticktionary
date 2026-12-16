import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import { useProgressStore, type FeedbackLevel } from '@/store/use-progress-store';

export function speakWord(text: string, rate = 0.92, force = false): void {
  if (!force && !useProgressStore.getState().soundEnabled) return;
  try {
    Speech.stop();
    Speech.speak(text, {
      language: 'en-US',
      rate,
      pitch: 1.0,
    });
  } catch {
    // Ignore speech errors on unsupported environments
  }
}

export function stopSpeaking(): void {
  try {
    Speech.stop();
  } catch {
    // Ignore
  }
}

function getHapticsLevel(override?: FeedbackLevel): FeedbackLevel {
  return override ?? useProgressStore.getState().hapticsLevel;
}

/** Level >= 1: Important success alerts */
export function hapticSuccess(override?: FeedbackLevel): void {
  if (Platform.OS === 'web' || getHapticsLevel(override) < 1) return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
}

/** Level >= 1: Important error alerts */
export function hapticError(override?: FeedbackLevel): void {
  if (Platform.OS === 'web' || getHapticsLevel(override) < 1) return;
  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error).catch(() => {});
}

/** Level >= 2: Tactile peel/stick impacts */
export function hapticImpact(
  style: Haptics.ImpactFeedbackStyle = Haptics.ImpactFeedbackStyle.Medium,
  override?: FeedbackLevel,
): void {
  if (Platform.OS === 'web' || getHapticsLevel(override) < 2) return;
  Haptics.impactAsync(style).catch(() => {});
}

/** Level >= 3: Fine UI selection ticks */
export function hapticTap(override?: FeedbackLevel): void {
  if (Platform.OS === 'web' || getHapticsLevel(override) < 3) return;
  Haptics.selectionAsync().catch(() => {});
}
