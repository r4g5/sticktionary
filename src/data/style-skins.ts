import type { ImageSource } from 'expo-image';
import type { ArtStyleId, VocabWord } from '@/types/vocab';

export type StickerImageAsset = ImageSource | number;

/**
 * Per-style sticker image overrides (`wordId -> require('...webp')`).
 * Any word not yet skinned in a secondary style gracefully falls back to `indie-vinyl`.
 */
const STYLE_IMAGE_OVERRIDES: Partial<Record<ArtStyleId, Record<string, StickerImageAsset>>> = {
  'cute-kawaii': {},
  'anime-cel': {},
  illustrated: {},
};

/**
 * Resolves the display image for a vocabulary word in the currently active art style,
 * falling back seamlessly to the default `indie-vinyl` sticker when a secondary style
 * does not yet include that word.
 */
export function resolveStickerImage(
  word: Pick<VocabWord, 'id' | 'image'>,
  activeStyle: ArtStyleId,
): StickerImageAsset {
  if (activeStyle === 'indie-vinyl') return word.image;
  return STYLE_IMAGE_OVERRIDES[activeStyle]?.[word.id] ?? word.image;
}

/**
 * Returns how many stickers are currently skinned for a given ArtStyleId.
 */
export function getSkinnedCount(styleId: ArtStyleId, totalLiveWords: number): number {
  if (styleId === 'indie-vinyl') return totalLiveWords;
  return Object.keys(STYLE_IMAGE_OVERRIDES[styleId] ?? {}).length;
}
