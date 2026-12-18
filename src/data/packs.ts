import { ACTIONS_PACKS } from '@/data/categories/actions';
import { ANIMALS_PACKS } from '@/data/categories/animals';
import { BODY_HEALTH_PACKS } from '@/data/categories/body-health';
import { CLOTHES_PACKS } from '@/data/categories/clothes';
import { FOOD_PACKS } from '@/data/categories/food';
import { GARDEN_SPACE_PACKS } from '@/data/categories/garden-space';
import { HOBBIES_PACKS } from '@/data/categories/hobbies';
import { HOME_PACKS } from '@/data/categories/home';
import { PEOPLE_PACKS } from '@/data/categories/people';
import { SCHOOL_PACKS } from '@/data/categories/school';
import { TRAVEL_PACKS } from '@/data/categories/travel';
import { CHECKPOINT_SPECS } from '@/data/checkpoint-specs';
import type { VocabCategory, VocabPack, VocabWord } from '@/types/vocab';

export const VOCAB_PACKS: VocabPack[] = [
  ...FOOD_PACKS,
  ...ANIMALS_PACKS,
  ...CLOTHES_PACKS,
  ...HOME_PACKS,
  ...SCHOOL_PACKS,
  ...TRAVEL_PACKS,
  ...HOBBIES_PACKS,
  ...BODY_HEALTH_PACKS,
  ...GARDEN_SPACE_PACKS,
  ...ACTIONS_PACKS,
  ...PEOPLE_PACKS,
];

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: 'food',
    title: 'Food & Drink',
    description: '72 stickers • 7 packs + Exotic Fruit Bonus + Mega Pile',
    emoji: '🍎',
    accentColor: '#FF6B4A',
    packIds: FOOD_PACKS.map((p) => p.id),
  },
  {
    id: 'animals',
    title: 'Animals & Nature',
    description: '54 stickers • 5 packs + Exotic Wildlife Bonus + Mega Pile',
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
    description: '27 stickers • 2 packs + Science Lab Bonus + Mega Pile',
    emoji: '💻',
    accentColor: '#3B82F6',
    packIds: SCHOOL_PACKS.map((p) => p.id),
  },
  {
    id: 'travel',
    title: 'City & Travel',
    description: '27 stickers • 2 packs + Travel & Adventure Bonus + Mega Pile',
    emoji: '✈️',
    accentColor: '#0EA5E9',
    packIds: TRAVEL_PACKS.map((p) => p.id),
  },
  {
    id: 'hobbies',
    title: 'Hobbies, Sports & Music',
    description: '27 stickers • 2 packs + Rare Instruments Bonus + Mega Pile',
    emoji: '🎸',
    accentColor: '#8B5CF6',
    packIds: HOBBIES_PACKS.map((p) => p.id),
  },
  {
    id: 'body-health',
    title: 'Body & Health',
    description: '18 stickers • Body & Face + Doctor & First Aid Bonus + Mega Pile',
    emoji: '🩺',
    accentColor: '#EC4899',
    packIds: BODY_HEALTH_PACKS.map((p) => p.id),
  },
  {
    id: 'garden-space',
    title: 'Nature, Space & Dinosaurs',
    description: '27 stickers • Garden, Space & Dinosaurs + Mega Pile',
    emoji: '🦕',
    accentColor: '#10B981',
    packIds: GARDEN_SPACE_PACKS.map((p) => p.id),
  },
  {
    id: 'actions',
    title: 'Visual Action Verbs',
    description: '27 stickers • Everyday, Daily Routine & Active Verbs + Mega Pile',
    emoji: '🏃',
    accentColor: '#EF4444',
    packIds: ACTIONS_PACKS.map((p) => p.id),
  },
  {
    id: 'people',
    title: 'People, Jobs & Feelings',
    description: '18 stickers • Jobs & Uniforms + Emotions & Feelings + Mega Pile',
    emoji: '🧑‍⚕️',
    accentColor: '#F59E0B',
    packIds: PEOPLE_PACKS.map((p) => p.id),
  },
];

export const CHECKPOINT_PACKS: VocabPack[] = CHECKPOINT_SPECS.map((spec) => {
  const words: VocabWord[] = [];
  const seen = new Set<string>();
  for (const pid of spec.sourcePackIds) {
    const src = VOCAB_PACKS.find((p) => p.id === pid);
    if (!src) continue;
    // Take 4 evenly spaced stickers from each of the 3 source packs = 12 mixed stickers
    const picks = [src.words[0], src.words[2], src.words[5], src.words[8]].filter(Boolean);
    for (const w of picks) {
      if (w && !seen.has(w.id)) {
        seen.add(w.id);
        words.push(w);
      }
    }
  }
  return {
    id: spec.id,
    categoryId: 'journey-checkpoint',
    title: spec.title,
    subtitle: spec.subtitle,
    level: spec.level,
    accentColor: spec.accentColor,
    availableNow: true,
    isCheckpointMix: true,
    words,
  };
});

export function getPackById(packId: string): VocabPack | undefined {
  return (
    VOCAB_PACKS.find((p) => p.id === packId) ??
    CHECKPOINT_PACKS.find((p) => p.id === packId)
  );
}

export function getCategoryById(categoryId: string): VocabCategory | undefined {
  return VOCAB_CATEGORIES.find((c) => c.id === categoryId);
}

export function getPacksForCategory(categoryId: string): VocabPack[] {
  return VOCAB_PACKS.filter((p) => p.categoryId === categoryId);
}

export function getCategoryPreviewStickers(categoryId: string, count = 3) {
  const packs = getPacksForCategory(categoryId).filter((p) => p.availableNow && !p.isMegaPile);
  const picks = [];
  for (let i = 0; i < count; i++) {
    const p = packs[i % Math.max(1, packs.length)];
    if (!p) break;
    const word = p.words[Math.floor(i / Math.max(1, packs.length))] ?? p.words[0];
    if (word) picks.push(word);
  }
  return picks;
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
