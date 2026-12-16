import { ANIMALS_PACKS } from '@/data/categories/animals';
import { CLOTHES_PACKS } from '@/data/categories/clothes';
import { FOOD_PACKS } from '@/data/categories/food';
import { HOME_PACKS } from '@/data/categories/home';
import { SCHOOL_PACKS } from '@/data/categories/school';
import { TRAVEL_PACKS } from '@/data/categories/travel';
import type { VocabCategory, VocabPack } from '@/types/vocab';

const UPCOMING_PACKS: VocabPack[] = [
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
  ...CLOTHES_PACKS,
  ...HOME_PACKS,
  ...SCHOOL_PACKS,
  ...TRAVEL_PACKS,
  ...UPCOMING_PACKS,
];

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: 'food',
    title: 'Food & Drink',
    description: '54 stickers • 5 packs + Exotic Fruit Bonus + Mega Pile',
    emoji: '🍎',
    accentColor: '#FF6B4A',
    packIds: FOOD_PACKS.map((p) => p.id),
  },
  {
    id: 'animals',
    title: 'Animals & Nature',
    description: '45 stickers • 5 packs + Exotic Wildlife Bonus + Mega Pile',
    emoji: '🦊',
    accentColor: '#22C55E',
    packIds: ANIMALS_PACKS.map((p) => p.id),
  },
  {
    id: 'clothes',
    title: 'Clothes & Style',
    description: '27 stickers • 2 packs + Parts of Clothing Bonus + Mega Pile',
    emoji: '👟',
    accentColor: '#6366F1',
    packIds: CLOTHES_PACKS.map((p) => p.id),
  },
  {
    id: 'home',
    title: 'Home & Objects',
    description: '27 stickers • 2 packs + Tools & DIY Bonus + Mega Pile',
    emoji: '🛋️',
    accentColor: '#14B8A6',
    packIds: HOME_PACKS.map((p) => p.id),
  },
  {
    id: 'school-office',
    title: 'School & Tech',
    description: '9 stickers live • Desk & Classroom (2 more queued)',
    emoji: '💻',
    accentColor: '#3B82F6',
    packIds: SCHOOL_PACKS.map((p) => p.id),
  },
  {
    id: 'travel',
    title: 'City & Travel',
    description: '9 stickers live • Travel & Adventure Bonus (2 more queued)',
    emoji: '✈️',
    accentColor: '#0EA5E9',
    packIds: TRAVEL_PACKS.map((p) => p.id),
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
