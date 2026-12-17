/**
 * Tactile vinyl SFX engine (modeled on Lingevo Vocab Magic's sounds.ts):
 * Web Audio API on web, procedural PCM16 WAV + expo-audio on iOS/Android.
 * Respects the 4-tier traffic-light sfxLevel (0=Off, 1=Low, 2=Med, 3=Max).
 */

import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';
import { Platform } from 'react-native';
import { floatSamplesToWavBase64 } from '@/services/wav';
import { useProgressStore, type FeedbackLevel } from '@/store/use-progress-store';

const IS_WEB = Platform.OS === 'web';
const NATIVE_SR = 22050;

const LEVEL_MULTIPLIER: Record<FeedbackLevel, number> = {
  0: 0,
  1: 0.35,
  2: 0.68,
  3: 1.0,
};

function getSfxMultiplier(overrideLevel?: FeedbackLevel): number {
  const lvl = overrideLevel ?? useProgressStore.getState().sfxLevel;
  return LEVEL_MULTIPLIER[lvl] ?? 0;
}

type AnyAudioContext = AudioContext & { state: string };
let webCtx: AnyAudioContext | null = null;

function getWebCtx(overrideLevel?: FeedbackLevel): AnyAudioContext | null {
  if (!IS_WEB || getSfxMultiplier(overrideLevel) <= 0) return null;
  try {
    const g = globalThis as unknown as {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const Ctor = g.AudioContext ?? g.webkitAudioContext;
    if (!Ctor) return null;
    if (!webCtx) webCtx = new Ctor() as AnyAudioContext;
    if (webCtx.state === 'suspended') void webCtx.resume();
    return webCtx;
  } catch {
    return null;
  }
}

function webOsc(
  c: AudioContext,
  type: OscillatorType,
  freqFrom: number,
  freqTo: number,
  duration: number,
  gain: number,
  mul: number,
  startDelay = 0,
) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.connect(g);
  g.connect(c.destination);
  o.type = type;
  const t0 = c.currentTime + startDelay;
  o.frequency.setValueAtTime(freqFrom, t0);
  if (freqTo !== freqFrom) {
    o.frequency.exponentialRampToValueAtTime(Math.max(freqTo, 1), t0 + duration * 0.85);
  }
  g.gain.setValueAtTime(Math.max(0.001, gain * mul), t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + duration);
  o.start(t0);
  o.stop(t0 + duration + 0.01);
}

function mixInto(out: Float32Array, add: Float32Array) {
  const n = Math.min(out.length, add.length);
  for (let i = 0; i < n; i++) out[i] = (out[i] ?? 0) + (add[i] ?? 0);
}

function renderOsc(
  freqFrom: number,
  freqTo: number,
  duration: number,
  gain: number,
  startDelay = 0,
  type: 'sine' | 'triangle' = 'sine',
): Float32Array {
  const i0 = Math.floor(NATIVE_SR * startDelay);
  const len = Math.max(1, Math.floor(NATIVE_SR * duration));
  const out = new Float32Array(i0 + len);
  let phase = 0;
  for (let i = i0; i < i0 + len; i++) {
    const t = (i - i0) / NATIVE_SR;
    const fr = freqFrom + (freqTo - freqFrom) * Math.min(1, (t / duration) * 0.85);
    phase += (2 * Math.PI * fr) / NATIVE_SR;
    const v =
      type === 'sine'
        ? Math.sin(phase)
        : (2 / Math.PI) * Math.asin(Math.sin(phase));
    const env = gain * Math.pow(0.001 / Math.max(gain, 0.002), Math.min(1, t / duration));
    out[i] = v * env;
  }
  return out;
}

let audioModeReady: Promise<void> | null = null;
function ensureNativeAudioMode(): Promise<void> {
  if (!audioModeReady) {
    audioModeReady = setAudioModeAsync({
      playsInSilentMode: true,
      allowsRecording: false,
      shouldPlayInBackground: false,
      interruptionMode: 'mixWithOthers',
    }).catch(() => {});
  }
  return audioModeReady;
}

// Persistent 2-slot SFX player pool prevents Android AudioTrack/ExoPlayer pool exhaustion
// during rapid taps (e.g., tapping 6 letter tiles in 1 second in Spell mode).
const sfxPool: (AudioPlayer | null)[] = [null, null];
let sfxSlot = 0;

async function playNativePcm(samples: Float32Array, overrideLevel?: FeedbackLevel) {
  if (IS_WEB) return;
  const mul = getSfxMultiplier(overrideLevel);
  if (mul <= 0) return;

  try {
    await ensureNativeAudioMode();
    const b64 = floatSamplesToWavBase64(samples, NATIVE_SR);
    const source = { uri: `data:audio/wav;base64,${b64}` };
    const slot = sfxSlot;
    sfxSlot = (sfxSlot + 1) % sfxPool.length;

    let player = sfxPool[slot];
    if (!player) {
      player = createAudioPlayer(source);
      sfxPool[slot] = player;
    } else {
      try {
        player.pause();
      } catch {
        // ignore
      }
      player.replace(source);
    }
    player.volume = Math.min(1, 0.92 * mul);
    player.play();
  } catch {
    // ignore native SFX failures
  }
}

/** Crisp rising vinyl peel-pop when tapping the correct sticker */
export function playPeel(overrideLevel?: FeedbackLevel): void {
  const mul = getSfxMultiplier(overrideLevel);
  if (mul <= 0) return;

  if (IS_WEB) {
    const c = getWebCtx(overrideLevel);
    if (!c) return;
    webOsc(c, 'sine', 340, 880, 0.095, 0.24, mul, 0);
    webOsc(c, 'triangle', 620, 1240, 0.08, 0.16, mul, 0.045);
    return;
  }

  const total = new Float32Array(Math.floor(NATIVE_SR * 0.15));
  mixInto(total, renderOsc(340, 880, 0.095, 0.45, 0, 'sine'));
  mixInto(total, renderOsc(620, 1240, 0.08, 0.3, 0.045, 'triangle'));
  void playNativePcm(total, overrideLevel);
}

/** Soft tactile slap when placing a sticker on My Board or flipping Pre-Teach */
export function playStick(overrideLevel?: FeedbackLevel): void {
  const mul = getSfxMultiplier(overrideLevel);
  if (mul <= 0) return;

  if (IS_WEB) {
    const c = getWebCtx(overrideLevel);
    if (!c) return;
    webOsc(c, 'triangle', 260, 130, 0.075, 0.22, mul, 0);
    return;
  }

  const total = renderOsc(260, 130, 0.075, 0.42, 0, 'triangle');
  void playNativePcm(total, overrideLevel);
}

/** Tiny tick when picking up a sticker in Rummage Mode */
export function playPickup(): void {
  const mul = getSfxMultiplier();
  if (mul <= 0) return;

  if (IS_WEB) {
    const c = getWebCtx();
    if (!c) return;
    webOsc(c, 'sine', 520, 740, 0.045, 0.12, mul, 0);
    return;
  }

  const total = renderOsc(520, 740, 0.045, 0.25, 0, 'sine');
  void playNativePcm(total);
}

/** Friendly low woody bump when tapping the wrong sticker */
export function playMiss(): void {
  const mul = getSfxMultiplier();
  if (mul <= 0) return;

  if (IS_WEB) {
    const c = getWebCtx();
    if (!c) return;
    webOsc(c, 'triangle', 195, 135, 0.11, 0.22, mul, 0);
    webOsc(c, 'sine', 145, 105, 0.11, 0.18, mul, 0.055);
    return;
  }

  const total = new Float32Array(Math.floor(NATIVE_SR * 0.18));
  mixInto(total, renderOsc(195, 135, 0.11, 0.38, 0, 'triangle'));
  mixInto(total, renderOsc(145, 105, 0.11, 0.32, 0.055, 'sine'));
  void playNativePcm(total);
}

/** Pitch-escalating chime for combo streaks (2x, 3x, 5x...) */
export function playCombo(streak: number): void {
  const mul = getSfxMultiplier();
  if (mul <= 0) return;

  const base = 523.25 * Math.pow(1.06, Math.min(streak, 10)); // C5 scaling up
  const fifth = base * 1.498;

  if (IS_WEB) {
    const c = getWebCtx();
    if (!c) return;
    webOsc(c, 'sine', base, base, 0.14, 0.2, mul, 0);
    webOsc(c, 'sine', fifth, fifth, 0.2, 0.22, mul, 0.06);
    return;
  }

  const total = new Float32Array(Math.floor(NATIVE_SR * 0.28));
  mixInto(total, renderOsc(base, base, 0.14, 0.35, 0, 'sine'));
  mixInto(total, renderOsc(fifth, fifth, 0.2, 0.38, 0.06, 'sine'));
  void playNativePcm(total);
}

/** Cheerful 4-note chord arpeggio when clearing a pile or finishing Daily Pile */
export function playWin(): void {
  const mul = getSfxMultiplier();
  if (mul <= 0) return;

  const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
  if (IS_WEB) {
    const c = getWebCtx();
    if (!c) return;
    notes.forEach((freq, i) => {
      webOsc(c, 'sine', freq, freq, 0.28, 0.18, mul, i * 0.075);
    });
    return;
  }

  const total = new Float32Array(Math.floor(NATIVE_SR * 0.6));
  notes.forEach((freq, i) => {
    mixInto(total, renderOsc(freq, freq, 0.28, 0.32, i * 0.075, 'sine'));
  });
  void playNativePcm(total);
}
