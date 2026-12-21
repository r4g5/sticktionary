import { CHECKPOINT_SPECS } from '@/data/checkpoint-specs';
import { getPackById } from '@/data/packs';
import type { MedalTier, PackProgress, VocabPack } from '@/types/vocab';

export interface JourneyWorld {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  cefrBadge: string;
  accentColor: string;
  softBg: string;
  borderColor: string;
  packIds: string[];
  bossPackId: string;
}

export interface JourneyStop {
  globalIndex: number;
  worldIndex: number;
  stopIndexInWorld: number;
  packId: string;
  pack: VocabPack;
  isBoss: boolean;
  isCheckpoint: boolean;
  unlocked: boolean;
  completed: boolean;
  isGold: boolean;
  isNext: boolean;
  stars: number;
  bestMedal: MedalTier;
}

export interface FastTrackOffer {
  targetWorldIndex: number;
  targetWorldTitle: string;
  targetCefr: string;
  reason: string;
}

export const JOURNEY_WORLDS: JourneyWorld[] = [
  {
    id: 'world-1',
    index: 0,
    title: 'World 1: First Words',
    subtitle: 'Essential everyday stickers to kick off your collection',
    cefrBadge: 'A1 Starter',
    accentColor: '#FF6B4A',
    softBg: '#FFF1ED',
    borderColor: '#FDBA74',
    packIds: [
      'fruit-and-veg',
      'pets-and-farm',
      'everyday-wear',
      'body-and-face',
      'living-and-bedroom',
      'everyday-actions',
      'shapes-and-patterns',
      'supermarket-and-pantry',
    ],
    bossPackId: 'body-health-mega-pile',
  },
  {
    id: 'world-2',
    index: 1,
    title: 'World 2: Daily Life',
    subtitle: 'Mornings, school, feelings & community helpers',
    cefrBadge: 'A1 Core',
    accentColor: '#0D9488',
    softBg: '#F0FDFA',
    borderColor: '#5EEAD4',
    packIds: [
      'cafe-and-bakery',
      'bathroom-and-care',
      'desk-and-school',
      'daily-routine-verbs',
      'emotions-and-feelings',
      'jobs-and-uniforms',
      'shopping-and-money',
      'visual-adjectives',
    ],
    bossPackId: 'people-mega-pile',
  },
  {
    id: 'world-3',
    index: 2,
    title: 'World 3: Out & About',
    subtitle: 'Street food, vehicles, sports & city adventures',
    cefrBadge: 'A1–A2',
    accentColor: '#0284C7',
    softBg: '#F0F9FF',
    borderColor: '#7DD3FC',
    packIds: [
      'meals-and-street-food',
      'vehicles',
      'weather-and-accessories',
      'sports-gear',
      'desserts-and-sweets',
      'party-and-celebrations',
      'beach-and-summer',
      'gadgets-and-tech',
      'around-town',
    ],
    bossPackId: 'clothes-mega-pile',
  },
  {
    id: 'world-4',
    index: 3,
    title: 'World 4: Wild & Harvest',
    subtitle: 'Forests, safaris, oceans, weather & kitchen gear',
    cefrBadge: 'A2 Explorer',
    accentColor: '#16A34A',
    softBg: '#F0FDF4',
    borderColor: '#86EFAC',
    packIds: [
      'wild-and-forest',
      'fruit-and-veg-2',
      'safari-and-zoo',
      'kitchen-gear',
      'ocean-and-bugs',
      'weather-and-sky',
      'garden-and-plants',
      'camping-and-outdoors',
    ],
    bossPackId: 'travel-mega-pile',
  },
  {
    id: 'world-5',
    index: 4,
    title: 'World 5: Explorers',
    subtitle: 'Creative arts, workshops, first aid & active verbs',
    cefrBadge: 'A2–B1',
    accentColor: '#6366F1',
    softBg: '#EEF2FF',
    borderColor: '#A5B4FC',
    packIds: [
      'fruit-and-veg-3',
      'music-and-art',
      'outdoor-actions',
      'tools-and-diy',
      'construction-and-machines',
      'airport-and-adventure',
      'health-and-medical',
      'parts-of-clothing',
    ],
    bossPackId: 'animals-mega-pile',
  },
  {
    id: 'world-6',
    index: 5,
    title: 'World 6: Master Vault',
    subtitle: 'Exotic wonders, science labs, space & prehistoric giants',
    cefrBadge: 'B1–B2 Bonus',
    accentColor: '#D97706',
    softBg: '#FFFBEB',
    borderColor: '#FCD34D',
    packIds: [
      'exotic-fruit',
      'exotic-wildlife',
      'science-lab',
      'space-and-cosmos',
      'dinosaurs-and-prehistoric',
      'fantasy-and-fairy-tales',
      'rare-instruments',
    ],
    bossPackId: 'food-mega-pile',
  },
];

export function isPackCleared(progress?: PackProgress): boolean {
  if (!progress) return false;
  return progress.stars > 0 || (progress.bestMedal != null && progress.bestMedal !== 'none');
}

export function isPackGold(progress?: PackProgress): boolean {
  if (!progress) return false;
  return progress.bestMedal === 'gold' || progress.stars >= 3;
}

export function computeJourneyStops(
  packProgress: Record<string, PackProgress>,
  unlockedWorldIndex: number,
): {
  stopsByWorld: JourneyStop[][];
  allStops: JourneyStop[];
  nextStop: JourneyStop | null;
  completedCount: number;
  totalCount: number;
} {
  const allStops: JourneyStop[] = [];
  const stopsByWorld: JourneyStop[][] = [];
  let globalIndex = 0;

  for (const world of JOURNEY_WORLDS) {
    const worldStops: JourneyStop[] = [];
    const checkpoint = CHECKPOINT_SPECS.find((c) => c.worldIndex === world.index);
    const orderedIds: string[] = [];
    world.packIds.forEach((pid, idx) => {
      orderedIds.push(pid);
      if (checkpoint && idx === checkpoint.insertAfterIndex) {
        orderedIds.push(checkpoint.id);
      }
    });
    orderedIds.push(world.bossPackId);

    for (let sIdx = 0; sIdx < orderedIds.length; sIdx++) {
      const packId = orderedIds[sIdx];
      const pack = getPackById(packId);
      if (!pack) continue;

      const prog = packProgress[packId];
      const completed = isPackCleared(prog);
      const isGold = isPackGold(prog);
      const prevStop = allStops[allStops.length - 1];

      const unlocked =
        globalIndex === 0 ||
        completed ||
        Boolean(prevStop?.completed) ||
        world.index < unlockedWorldIndex ||
        (world.index <= unlockedWorldIndex && sIdx === 0);

      const stop: JourneyStop = {
        globalIndex,
        worldIndex: world.index,
        stopIndexInWorld: sIdx,
        packId,
        pack,
        isBoss: packId === world.bossPackId,
        isCheckpoint: Boolean(pack.isCheckpointMix),
        unlocked,
        completed,
        isGold,
        isNext: false,
        stars: prog?.stars ?? 0,
        bestMedal: prog?.bestMedal ?? 'none',
      };

      worldStops.push(stop);
      allStops.push(stop);
      globalIndex += 1;
    }

    stopsByWorld.push(worldStops);
  }

  // Pick the "NEXT" stop: prefer the first unlocked uncompleted stop in the highest unlocked world
  // so Fast-Tracking immediately spotlights the new world's entry stop.
  let nextStop: JourneyStop | null = null;
  if (unlockedWorldIndex > 0) {
    const fastTrackedStops = stopsByWorld[unlockedWorldIndex] ?? [];
    nextStop = fastTrackedStops.find((s) => s.unlocked && !s.completed) ?? null;
  }
  if (!nextStop) {
    nextStop = allStops.find((s) => s.unlocked && !s.completed) ?? allStops[allStops.length - 1] ?? null;
  }
  if (nextStop) {
    nextStop.isNext = true;
  }

  const completedCount = allStops.filter((s) => s.completed).length;

  return {
    stopsByWorld,
    allStops,
    nextStop,
    completedCount,
    totalCount: allStops.length,
  };
}

export function getAutoFastTrackOffer(
  stopsByWorld: JourneyStop[][],
  unlockedWorldIndex: number,
  dismissedFastTrackWorld: number,
): FastTrackOffer | null {
  // If user is cruising through A1 (Worlds 1–2) with 2+ Golds, offer Fast-Track to World 3 (A2)
  if (unlockedWorldIndex < 2 && dismissedFastTrackWorld < 2) {
    const world3FirstUnlocked = stopsByWorld[2]?.[0]?.unlocked ?? false;
    if (!world3FirstUnlocked) {
      const a1GoldCount = [...(stopsByWorld[0] ?? []), ...(stopsByWorld[1] ?? [])].filter(
        (s) => s.isGold,
      ).length;
      if (a1GoldCount >= 2) {
        return {
          targetWorldIndex: 2,
          targetWorldTitle: JOURNEY_WORLDS[2].title,
          targetCefr: JOURNEY_WORLDS[2].cefrBadge,
          reason: `You aced ${a1GoldCount} starter packs with Gold! Ready to jump ahead?`,
        };
      }
    }
  }

  // If user is cruising through Worlds 3–4 with 2+ Golds, offer Fast-Track to World 5 (B1 Explorers)
  if (unlockedWorldIndex < 4 && dismissedFastTrackWorld < 4) {
    const world5FirstUnlocked = stopsByWorld[4]?.[0]?.unlocked ?? false;
    if (!world5FirstUnlocked) {
      const a2GoldCount = [...(stopsByWorld[2] ?? []), ...(stopsByWorld[3] ?? [])].filter(
        (s) => s.isGold,
      ).length;
      if (a2GoldCount >= 2) {
        return {
          targetWorldIndex: 4,
          targetWorldTitle: JOURNEY_WORLDS[4].title,
          targetCefr: JOURNEY_WORLDS[4].cefrBadge,
          reason: `You crushed ${a2GoldCount} explorer packs with Gold! Jump straight to B1?`,
        };
      }
    }
  }

  return null;
}
