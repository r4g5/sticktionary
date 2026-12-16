import type { ImageSource } from 'expo-image';
import type { StickerManifestEntry, VocabWord } from '@/types/vocab';

export type ManifestMap = Record<string, StickerManifestEntry>;

export function buildWord(
  manifest: ManifestMap,
  id: string,
  word: string,
  phonetic: string,
  example: string,
  image: ImageSource | number,
  partOfSpeech: VocabWord['partOfSpeech'] = 'noun',
): VocabWord {
  const m = manifest[id];
  return {
    id,
    word,
    phonetic,
    partOfSpeech,
    example,
    image,
    width: m.width,
    height: m.height,
    hitmaskSize: m.hitmaskSize,
    hitmaskHex: m.hitmaskHex,
  };
}
