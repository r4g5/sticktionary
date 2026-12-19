import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';
import * as Speech from 'expo-speech';
import { Platform } from 'react-native';
import {
  PRAISE_AUDIO,
  WELCOME_AUDIO,
  WORD_AUDIO_FEMALE,
  WORD_AUDIO_MALE,
} from '@/data/audio-registry';
import {
  CALLOUT_AUDIO_FEMALE,
  CALLOUT_AUDIO_MALE,
  type CalloutId,
} from '@/data/callout-audio-registry';
import {
  EXAMPLE_AUDIO_FEMALE,
  EXAMPLE_AUDIO_MALE,
} from '@/data/example-audio-registry';
import {
  useProgressStore,
  type FeedbackLevel,
  type VoiceChoice,
} from '@/store/use-progress-store';

let persistentVoicePlayer: AudioPlayer | null = null;
let lastLoadedAsset: number | null = null;
let voicePlaySeq = 0;
let pendingPlaySeq = 0;
let audioModePromise: Promise<void> | null = null;
let mixToggle = false;

function ensureVoiceAudioMode(): Promise<void> {
  if (Platform.OS === 'web') return Promise.resolve();
  if (!audioModePromise) {
    audioModePromise = setAudioModeAsync({
      playsInSilentMode: true,
      allowsRecording: false,
      shouldPlayInBackground: false,
      interruptionMode: 'mixWithOthers',
    }).catch(() => {});
  }
  return audioModePromise;
}

function pickGender(override?: VoiceChoice): 'female' | 'male' {
  const choice = override ?? useProgressStore.getState().voiceChoice;
  if (choice === 'female') return 'female';
  if (choice === 'male') return 'male';
  mixToggle = !mixToggle;
  return mixToggle ? 'female' : 'male';
}

function stopActiveVoicePlayer(): void {
  voicePlaySeq += 1;
  pendingPlaySeq = 0;
  if (!persistentVoicePlayer) return;
  try {
    persistentVoicePlayer.pause();
  } catch {
    // ignore
  }
}

function getOrCreateVoicePlayer(initialAsset: number): AudioPlayer {
  if (persistentVoicePlayer) return persistentVoicePlayer;
  const player = createAudioPlayer(initialAsset);
  lastLoadedAsset = initialAsset;
  player.addListener('playbackStatusUpdate', (status) => {
    if (status.playing && pendingPlaySeq === voicePlaySeq) {
      pendingPlaySeq = 0;
      return;
    }
    if (status.didJustFinish) {
      pendingPlaySeq = 0;
      return;
    }
    // Re-trigger once on Android ExoPlayer as soon as replace() finishes loading
    if (status.isLoaded && !status.playing && !status.didJustFinish && pendingPlaySeq === voicePlaySeq) {
      pendingPlaySeq = 0;
      try {
        player.play();
      } catch {
        // ignore
      }
    }
  });
  persistentVoicePlayer = player;
  return player;
}

async function playBundledAudio(asset: number, playbackRate = 1.0): Promise<void> {
  stopActiveVoicePlayer();
  const mySeq = voicePlaySeq;
  try {
    await ensureVoiceAudioMode();
    // Race guard: another speakWord() or stopSpeaking() arrived while awaiting audio mode
    if (mySeq !== voicePlaySeq) return;

    const existed = persistentVoicePlayer !== null;
    const player = getOrCreateVoicePlayer(asset);
    pendingPlaySeq = mySeq;

    if (existed) {
      if (lastLoadedAsset === asset) {
        await player.seekTo(0).catch(() => {});
      } else {
        lastLoadedAsset = asset;
        player.replace(asset);
      }
    }

    if (mySeq !== voicePlaySeq) return;

    if (typeof player.setPlaybackRate === 'function') {
      try {
        player.setPlaybackRate(playbackRate);
      } catch {
        // ignore unsupported rate
      }
    }

    player.play();
  } catch {
    // ignore playback failures
  }
}

const KEY_ALIASES: Record<string, string> = {
  firstaidkit: 'firstaid',
  policeofficer: 'police',
};

function normalizeWordKey(text: string): string {
  const raw = text
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return KEY_ALIASES[raw] ?? raw;
}

/**
 * Speaks a vocabulary word using bundled ElevenLabs studio audio (Sarah US / George UK),
 * falling back to on-device expo-speech for full example sentences or future words.
 */
export function speakWord(
  text: string,
  rate = 0.92,
  force = false,
  voiceOverride?: VoiceChoice,
): void {
  if (!force && !useProgressStore.getState().soundEnabled) return;

  const key = normalizeWordKey(text);
  const gender = pickGender(voiceOverride);
  const studioAsset =
    gender === 'female' ? WORD_AUDIO_FEMALE[key] : WORD_AUDIO_MALE[key];

  if (studioAsset) {
    try {
      Speech.stop();
    } catch {
      // ignore
    }
    const clipRate = rate < 0.85 ? 0.78 : 1.0;
    void playBundledAudio(studioAsset, clipRate);
    return;
  }

  // Fallback to on-device TTS for full example sentences
  stopActiveVoicePlayer();
  try {
    Speech.stop();
    Speech.speak(text, {
      language: gender === 'male' ? 'en-GB' : 'en-US',
      rate,
      pitch: 1.0,
    });
  } catch {
    // Ignore speech errors on unsupported environments
  }
}

export function speakExample(
  wordId: string,
  fallbackText?: string,
  force = true,
  voiceOverride?: VoiceChoice,
): void {
  if (!force && !useProgressStore.getState().soundEnabled) return;
  const key = normalizeWordKey(wordId);
  const gender = pickGender(voiceOverride);
  const studioAsset =
    gender === 'female' ? EXAMPLE_AUDIO_FEMALE[key] : EXAMPLE_AUDIO_MALE[key];

  if (studioAsset) {
    try {
      Speech.stop();
    } catch {
      // ignore
    }
    void playBundledAudio(studioAsset, 1.0);
    return;
  }

  if (fallbackText) {
    speakWord(fallbackText, 0.95, force, voiceOverride);
  }
}

export function playWelcome(voiceOverride?: VoiceChoice): void {
  if (!useProgressStore.getState().soundEnabled) return;
  const gender = pickGender(voiceOverride);
  void playBundledAudio(WELCOME_AUDIO[gender], 1.0);
}

export function playPraise(voiceOverride?: VoiceChoice): void {
  if (!useProgressStore.getState().soundEnabled) return;
  const gender = pickGender(voiceOverride);
  const list = PRAISE_AUDIO[gender];
  const clip = list[Math.floor(Math.random() * list.length)];
  if (clip) {
    void playBundledAudio(clip, 1.0);
  }
}

export function playCallout(id: CalloutId, voiceOverride?: VoiceChoice): void {
  if (!useProgressStore.getState().soundEnabled) return;
  const gender = pickGender(voiceOverride);
  const clip = gender === 'female' ? CALLOUT_AUDIO_FEMALE[id] : CALLOUT_AUDIO_MALE[id];
  if (clip) {
    void playBundledAudio(clip, 1.0);
  }
}

export function stopSpeaking(): void {
  stopActiveVoicePlayer();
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
