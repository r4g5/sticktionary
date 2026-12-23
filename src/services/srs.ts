import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  type Card,
} from 'ts-fsrs';

// Matches Lingevo Vocab Magic: disable short-term 1m/10m steps so Good immediately
// graduates into a multi-day review interval.
const params = generatorParameters({ enable_short_term: false });
const scheduler = fsrs(params);

export interface CardSRSState {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days: number;
  scheduled_days: number;
  reps: number;
  lapses: number;
  learning_steps: number;
  state: 0 | 1 | 2 | 3;
  last_review: string | null;
}

export type ReviewGrade = 'good' | 'hard' | 'again';

function cardToState(card: Card): CardSRSState {
  return {
    due: card.due.toISOString(),
    stability: card.stability,
    difficulty: card.difficulty,
    elapsed_days: card.elapsed_days,
    scheduled_days: card.scheduled_days,
    reps: card.reps,
    lapses: card.lapses,
    learning_steps: card.learning_steps,
    state: card.state as 0 | 1 | 2 | 3,
    last_review: card.last_review ? card.last_review.toISOString() : null,
  };
}

function stateToCard(s: CardSRSState): Card {
  return {
    due: new Date(s.due),
    stability: s.stability,
    difficulty: s.difficulty,
    elapsed_days: s.elapsed_days,
    scheduled_days: s.scheduled_days,
    reps: s.reps,
    lapses: s.lapses,
    learning_steps: s.learning_steps ?? 0,
    state: s.state,
    last_review: s.last_review ? new Date(s.last_review) : undefined,
  };
}

export function computeNextSRSState(
  existing: CardSRSState | undefined,
  grade: ReviewGrade,
): CardSRSState {
  const card: Card = existing ? stateToCard(existing) : createEmptyCard();
  const now = new Date();
  const rating =
    grade === 'good'
      ? Rating.Good
      : grade === 'hard'
        ? Rating.Hard
        : Rating.Again;
  const result = scheduler.repeat(card, now);
  return cardToState(result[rating].card);
}

/** YYYY-MM-DD in the device's time zone */
function localDateKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function todayDateKey(): string {
  return localDateKey(new Date());
}

export function isCardDue(card: CardSRSState | undefined): boolean {
  if (!card) return false;
  // `due` is stored in UTC, so convert before comparing calendar days
  return localDateKey(new Date(card.due)) <= todayDateKey();
}

export function getDueWordIds(
  srsCards: Record<string, CardSRSState>,
  validWordIds: string[],
): string[] {
  const valid = new Set(validWordIds);
  const due: { id: string; due: string }[] = [];
  for (const [id, card] of Object.entries(srsCards)) {
    if (valid.has(id) && isCardDue(card)) {
      due.push({ id, due: card.due });
    }
  }
  due.sort((a, b) => a.due.localeCompare(b.due));
  return due.map((d) => d.id);
}
