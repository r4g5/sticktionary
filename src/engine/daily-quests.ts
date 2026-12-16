export type FoilTier = 'holo' | 'gold';

export interface DailyQuestState {
  dateKey: string;
  peeled: number;
  bestStreak: number;
  roundsCompleted: number;
  dailyDone: boolean;
  questsRewarded: boolean;
  dailyRewarded: boolean;
}

export interface DailyQuestItem {
  id: string;
  title: string;
  progress: number;
  target: number;
  done: boolean;
  icon: 'sparkles' | 'flame' | 'trophy' | 'flash';
}

export function createFreshDailyQuests(dateKey: string): DailyQuestState {
  return {
    dateKey,
    peeled: 0,
    bestStreak: 0,
    roundsCompleted: 0,
    dailyDone: false,
    questsRewarded: false,
    dailyRewarded: false,
  };
}

function dateSeed(dateKey: string): number {
  let h = 0;
  for (let i = 0; i < dateKey.length; i++) {
    h = (h * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return h;
}

export function getDailyQuests(raw: DailyQuestState | undefined, todayKey: string): DailyQuestItem[] {
  const q = raw && raw.dateKey === todayKey ? raw : createFreshDailyQuests(todayKey);
  const seed = dateSeed(todayKey);

  const peelTargets = [10, 12, 15];
  const streakTargets = [4, 5, 6];
  const peelTarget = peelTargets[seed % peelTargets.length];
  const streakTarget = streakTargets[(seed >> 2) % streakTargets.length];
  const thirdIsDaily = (seed >> 4) % 2 === 0;

  return [
    {
      id: 'peel',
      title: `Peel ${peelTarget} stickers`,
      progress: Math.min(q.peeled, peelTarget),
      target: peelTarget,
      done: q.peeled >= peelTarget,
      icon: 'sparkles',
    },
    {
      id: 'streak',
      title: `Hit a ${streakTarget}× streak`,
      progress: Math.min(q.bestStreak, streakTarget),
      target: streakTarget,
      done: q.bestStreak >= streakTarget,
      icon: 'flame',
    },
    thirdIsDaily
      ? {
          id: 'daily',
          title: 'Play Daily Pile',
          progress: q.dailyDone ? 1 : 0,
          target: 1,
          done: q.dailyDone,
          icon: 'flash',
        }
      : {
          id: 'round',
          title: 'Finish 1 pack round',
          progress: Math.min(q.roundsCompleted, 1),
          target: 1,
          done: q.roundsCompleted >= 1,
          icon: 'trophy',
        },
  ];
}

export function areAllDailyQuestsDone(raw: DailyQuestState | undefined, todayKey: string): boolean {
  return getDailyQuests(raw, todayKey).every((q) => q.done);
}

/** Days elapsed between two YYYY-MM-DD local date keys */
export function diffDateKeys(prevKey: string, nextKey: string): number {
  const [py, pm, pd] = prevKey.split('-').map(Number);
  const [ny, nm, nd] = nextKey.split('-').map(Number);
  if (!py || !pm || !pd || !ny || !nm || !nd) return 999;
  const a = Date.UTC(py, pm - 1, pd);
  const b = Date.UTC(ny, nm - 1, nd);
  return Math.round((b - a) / 86_400_000);
}

/** Edition number for Wordle-style daily share header (e.g. Daily #17) */
export function getDailyEditionNumber(dateKey: string): number {
  return Math.max(1, diffDateKeys('2026-12-01', dateKey) + 1);
}

export function buildDailyShareText(params: {
  dateKey: string;
  score: number;
  bestStreak: number;
  outcomes: ('hit' | 'miss')[];
}): string {
  const { dateKey, score, bestStreak, outcomes } = params;
  const edition = getDailyEditionNumber(dateKey);
  const hits = outcomes.filter((o) => o === 'hit').length;
  const acc = outcomes.length > 0 ? Math.round((hits / outcomes.length) * 100) : 100;
  const medal = score >= 18 ? '🥇' : score >= 11 ? '🥈' : '🥉';

  const squares = outcomes.slice(0, 30).map((o) => (o === 'hit' ? '🟩' : '🟨'));
  const rows: string[] = [];
  for (let i = 0; i < squares.length; i += 10) {
    rows.push(squares.slice(i, i + 10).join(''));
  }

  return [
    `Sticktionary Daily #${edition} 🏷️`,
    `${medal} ${score} stickers • ${acc}% • ${bestStreak}× streak`,
    ...rows,
  ].join('\n');
}
