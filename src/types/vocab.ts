import type { ImageSource } from 'expo-image';

export type ArtStyleId = 'indie-vinyl' | 'cute-kawaii' | 'anime-cel' | 'illustrated';

export interface ArtStyleMeta {
  id: ArtStyleId;
  name: string;
  tagline: string;
  accentColor: string;
  badgeText: string;
  unlockStars: number;
  availableNow: boolean;
}

export interface StickerManifestEntry {
  width: number;
  height: number;
  hitmaskSize: number;
  hitmaskHex: string;
}

export interface VocabWord {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: 'noun' | 'verb' | 'adjective';
  example: string;
  image: ImageSource | number;
  width: number;
  height: number;
  hitmaskSize: number;
  hitmaskHex: string;
}

export interface VocabPack {
  id: string;
  categoryId: string;
  title: string;
  subtitle: string;
  level: 'A1' | 'A2' | 'B1' | 'B2';
  accentColor: string;
  availableNow: boolean;
  isMegaPile?: boolean;
  isBonusAdvanced?: boolean;
  isCheckpointMix?: boolean;
  words: VocabWord[];
}

export interface VocabCategory {
  id: string;
  title: string;
  description: string;
  emoji: string;
  accentColor: string;
  packIds: string[];
}

export type GameMode = 'classic' | 'blitz' | 'listen' | 'rummage' | 'context';

export interface PlacedSticker {
  instanceId: string;
  wordId: string;
  word: VocabWord;
  /** Center X on the board in px */
  cx: number;
  /** Center Y on the board in px */
  cy: number;
  /** Rendered width in px */
  renderWidth: number;
  /** Rendered height in px */
  renderHeight: number;
  /** Rotation in degrees */
  rotation: number;
  /** Higher zIndex sits on top */
  zIndex: number;
  /** True once peeled/collected in Classic or Listen mode */
  collected: boolean;
}

export type MedalTier = 'none' | 'bronze' | 'silver' | 'gold';

export interface PackProgress {
  preTeachCompleted: boolean;
  stars: number; // 0..3
  bestMedal?: MedalTier;
  bestTimeMs: number | null;
  bestBlitzScore: number;
  bestStreak: number;
  masteredWordIds: string[];
}
