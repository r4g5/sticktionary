import type { MedalTier } from '@/types/vocab';

const MEDAL_RANK: Record<MedalTier, number> = {
  none: 0,
  bronze: 1,
  silver: 2,
  gold: 3,
};

export function bestMedalOf(a: MedalTier | undefined, b: MedalTier | undefined): MedalTier {
  const ma = a ?? 'none';
  const mb = b ?? 'none';
  return MEDAL_RANK[ma] >= MEDAL_RANK[mb] ? ma : mb;
}

export function getMedalTargets(wordCount: number) {
  return {
    goldSec: Math.max(12, Math.round(wordCount * 3.2)),
    silverSec: Math.max(20, Math.round(wordCount * 5.2)),
    blitzSilver: 100,
    blitzGold: 180,
  };
}

export function computeRoundMedal(params: {
  mode: 'classic' | 'blitz' | 'listen' | 'rummage' | 'context' | 'pick' | 'spell';
  wordCount: number;
  mistakes: number;
  elapsedMs?: number;
  blitzScore?: number;
}): { medal: MedalTier; nextTip: string | null } {
  const { mode, wordCount, mistakes, elapsedMs = 0, blitzScore = 0 } = params;
  const { goldSec: goldTargetSec, silverSec: silverTargetSec, blitzSilver, blitzGold } =
    getMedalTargets(wordCount);

  if (mode === 'blitz') {
    if (blitzScore >= blitzGold) {
      return { medal: 'gold', nextTip: 'Top Gold Blitz mastery!' };
    }
    if (blitzScore >= blitzSilver) {
      return { medal: 'silver', nextTip: `Score ${blitzGold}+ pts in Blitz for 🥇 Gold!` };
    }
    return { medal: 'bronze', nextTip: `Score ${blitzSilver}+ pts in Blitz for 🥈 Silver!` };
  }

  const elapsedSec = elapsedMs > 0 ? elapsedMs / 1000 : 0;

  if (mistakes === 0 && (elapsedSec === 0 || elapsedSec <= goldTargetSec)) {
    return { medal: 'gold', nextTip: 'Flawless speed & accuracy!' };
  }
  if (mistakes <= 1 && (elapsedSec === 0 || elapsedSec <= silverTargetSec)) {
    return {
      medal: 'silver',
      nextTip:
        elapsedSec > 0
          ? `0 mistakes under ${goldTargetSec}s unlocks 🥇 Gold!`
          : 'Finish with 0 mistakes for 🥇 Gold!',
    };
  }
  return {
    medal: 'bronze',
    nextTip:
      elapsedSec > 0
        ? `≤ 1 mistake under ${silverTargetSec}s unlocks 🥈 Silver!`
        : 'Finish with ≤ 1 mistake for 🥈 Silver!',
  };
}

export const MEDAL_META: Record<
  Exclude<MedalTier, 'none'>,
  { label: string; emoji: string; bg: string; border: string; text: string }
> = {
  gold: {
    label: 'Gold',
    emoji: '🥇',
    bg: '#FEF3C7',
    border: '#F59E0B',
    text: '#B45309',
  },
  silver: {
    label: 'Silver',
    emoji: '🥈',
    bg: '#F1F5F9',
    border: '#94A3B8',
    text: '#475569',
  },
  bronze: {
    label: 'Bronze',
    emoji: '🥉',
    bg: '#FFEDD5',
    border: '#EA580C',
    text: '#C2410C',
  },
};
