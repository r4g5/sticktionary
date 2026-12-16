import { ANIMALS_PACKS } from '@/data/categories/animals';
import { FOOD_PACKS } from '@/data/categories/food';
import type { VocabCategory, VocabPack } from '@/types/vocab';

const UPCOMING_PACKS: VocabPack[] = [
  {
    id: 'everyday-wear',
    categoryId: 'clothes',
    title: 'Everyday Wear',
    subtitle: 'T-shirt, jeans, hoodie, sneakers & jacket',
    level: 'A1',
    accentColor: '#6366F1',
    availableNow: false,
    words: [],
  },
  {
    id: 'parts-of-clothing',
    categoryId: 'clothes',
    title: 'Parts of Clothing',
    subtitle: 'Zipper, button, collar, pocket, lace & cuff',
    level: 'B1',
    accentColor: '#EC4899',
    availableNow: false,
    isBonusAdvanced: true,
    words: [],
  },
  {
    id: 'home-objects',
    categoryId: 'home',
    title: 'Living & Bedroom',
    subtitle: 'Sofa, lamp, pillow, clock, rug & candle',
    level: 'A1',
    accentColor: '#14B8A6',
    availableNow: false,
    words: [],
  },
  {
    id: 'tools-and-diy',
    categoryId: 'home',
    title: 'Tools & DIY',
    subtitle: 'Hammer, wrench, saw, drill, padlock & level',
    level: 'B1',
    accentColor: '#F59E0B',
    availableNow: false,
    isBonusAdvanced: true,
    words: [],
  },
  {
    id: 'vehicles-and-travel',
    categoryId: 'travel',
    title: 'Vehicles & Airport',
    subtitle: 'Train, airplane, sailboat, passport & compass',
    level: 'A1',
    accentColor: '#0EA5E9',
    availableNow: false,
    words: [],
  },
  {
    id: 'sports-and-music',
    categoryId: 'hobbies',
    title: 'Sports & Music',
    subtitle: 'Guitar, violin, skateboard, trophy & headphones',
    level: 'A2',
    accentColor: '#8B5CF6',
    availableNow: false,
    words: [],
  },
  {
    id: 'action-verbs',
    categoryId: 'actions',
    title: 'Everyday Actions',
    subtitle: 'Run, swim, cook, read, sleep, paint & climb',
    level: 'A2',
    accentColor: '#EF4444',
    availableNow: false,
    words: [],
  },
];

export const VOCAB_PACKS: VocabPack[] = [
  ...FOOD_PACKS,
  ...ANIMALS_PACKS,
  ...UPCOMING_PACKS,
];

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: 'food',
    title: 'Food & Drink',
    description: '45 stickers • 4 packs + Exotic Fruit Bonus + Mega Pile',
    emoji: '🍎',
    accentColor: '#FF6B4A',
    packIds: FOOD_PACKS.map((p) => p.id),
  },
  {
    id: 'animals',
    title: 'Animals & Nature',
    description: '27 stickers live • 3 packs + Mega Pile (2 more queued)',
    emoji: '🦊',
    accentColor: '#22C55E',
    packIds: ANIMALS_PACKS.map((p) => p.id),
  },
  {
    id: 'clothes',
    title: 'Clothes & Style',
    description: 'Everyday outfits, accessories & Parts of Clothing Bonus',
    emoji: '👟',
    accentColor: '#6366F1',
    packIds: ['everyday-wear', 'parts-of-clothing'],
  },
  {
    id: 'home',
    title: 'Home & Objects',
    description: 'Rooms, self-care, school desk & Tools DIY Bonus',
    emoji: '🛋️',
    accentColor: '#14B8A6',
    packIds: ['home-objects', 'tools-and-diy'],
  },
  {
    id: 'travel',
    title: 'City & Travel',
    description: 'Vehicles, landmarks, camping & airport gear',
    emoji: '✈️',
    accentColor: '#0EA5E9',
    packIds: ['vehicles-and-travel'],
  },
  {
    id: 'hobbies',
    title: 'Hobbies, Sports & Music',
    description: 'Instruments, sports equipment, art & tech',
    emoji: '🎸',
    accentColor: '#8B5CF6',
    packIds: ['sports-and-music'],
  },
  {
    id: 'actions',
    title: 'Visual Action Verbs',
    description: 'Clear single-character pose stickers for everyday verbs',
    emoji: '🏃',
    accentColor: '#EF4444',
    packIds: ['action-verbs'],
  },
];

export function getPackById(packId: string): VocabPack | undefined {
  return VOCAB_PACKS.find((p) => p.id === packId);
}

export function getPacksForCategory(categoryId: string): VocabPack[] {
  return VOCAB_PACKS.filter((p) => p.categoryId === categoryId);
}

export function getAllLiveWords() {
  const seen = new Set<string>();
  const words = [];
  for (const pack of VOCAB_PACKS) {
    if (!pack.availableNow || pack.isMegaPile) continue;
    for (const w of pack.words) {
      if (!seen.has(w.id)) {
        seen.add(w.id);
        words.push({ ...w, packTitle: pack.title, categoryId: pack.categoryId });
      }
    }
  }
  return words;
}
