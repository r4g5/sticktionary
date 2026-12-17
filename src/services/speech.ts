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
  EXAMPLE_AUDIO_FEMALE,
  EXAMPLE_AUDIO_MALE,
} from '@/data/example-audio-registry';
import {
  useProgressStore,
  type FeedbackLevel,
  type VoiceChoice,
} from '@/store/use-progress-store';

let activeVoicePlayer: AudioPlayer | null = null;
let activeVoiceCleanupTimer: ReturnType<typeof setTimeout> | null = null;
let voicePlaySeq = 0;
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
  if (activeVoiceCleanupTimer) {
    clearTimeout(activeVoiceCleanupTimer);
    activeVoiceCleanupTimer = null;
  }
  if (!activeVoicePlayer) return;
  const old = activeVoicePlayer;
  activeVoicePlayer = null;
  try {
    old.pause();
    old.remove();
  } catch {
    // ignore
  }
}

async function playBundledAudio(asset: number, playbackRate = 1.0): Promise<void> {
  stopActiveVoicePlayer();
  const mySeq = voicePlaySeq;
  try {
    await ensureVoiceAudioMode();
    // Race guard: another speakWord() or stopSpeaking() arrived while awaiting audio mode
    if (mySeq !== voicePlaySeq) return;

    const player = createAudioPlayer(asset);
    activeVoicePlayer = player;
    if (playbackRate !== 1.0 && typeof player.setPlaybackRate === 'function') {
      try {
        player.setPlaybackRate(playbackRate);
      } catch {
        // ignore unsupported rate
      }
    }

    let released = false;
    const release = () => {
      if (released) return;
      released = true;
      if (activeVoicePlayer === player) {
        activeVoicePlayer = null;
      }
      if (activeVoiceCleanupTimer) {
        clearTimeout(activeVoiceCleanupTimer);
        activeVoiceCleanupTimer = null;
      }
      try {
        player.remove();
      } catch {
        // ignore
      }
    };

    let startedPlaying = false;
    const sub = player.addListener('playbackStatusUpdate', (status) => {
      if (status.playing) {
        startedPlaying = true;
      }
      if (status.didJustFinish) {
        sub.remove();
        release();
        return;
      }
      // On Android ExoPlayer, calling play() before isLoaded can occasionally be ignored.
      // Re-trigger once as soon as the bundled asset finishes loading.
      if (status.isLoaded && !status.playing && !startedPlaying && mySeq === voicePlaySeq) {
        startedPlaying = true;
        try {
          player.play();
        } catch {
          // ignore
        }
      }
    });

    // Safety fallback so native AudioPlayer can never leak if didJustFinish is missed
    activeVoiceCleanupTimer = setTimeout(() => {
      sub.remove();
      release();
    }, 10000);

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
  const raw = text.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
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
