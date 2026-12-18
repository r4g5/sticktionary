import * as Updates from 'expo-updates';
import { Platform } from 'react-native';

export interface OtaCheckResult {
  status: 'updated' | 'up-to-date' | 'unavailable' | 'error';
  message: string;
}

/**
 * Checks EAS Update for a new OTA bundle (new sticker packs, audio, or JS fixes).
 * Safe no-op in __DEV__, on web, or in local builds without an EAS updates URL.
 */
export async function checkAndFetchOtaUpdate(reloadIfReady = false): Promise<OtaCheckResult> {
  if (__DEV__ || Platform.OS === 'web' || !Updates.isEnabled) {
    return {
      status: 'unavailable',
      message: 'OTA updates are active on EAS preview/production builds.',
    };
  }

  try {
    const check = await Updates.checkForUpdateAsync();
    if (!check.isAvailable) {
      return {
        status: 'up-to-date',
        message: 'You already have the latest Sticker Packs & updates!',
      };
    }

    await Updates.fetchUpdateAsync();
    if (reloadIfReady) {
      await Updates.reloadAsync();
    }
    return {
      status: 'updated',
      message: 'New update downloaded! Restarting Sticktionary...',
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Unable to check for updates right now.';
    return { status: 'error', message: msg };
  }
}
