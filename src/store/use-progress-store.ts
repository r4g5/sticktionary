import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { BoardThemeId } from '@/data/boards';
import {
  areAllDailyQuestsDone,
  createFreshDailyQuests,
  diffDateKeys,
  type DailyQuestState,
  type FoilTier,
} from '@/engine/daily-quests';
import { bestMedalOf } from '@/engine/medals';
import {
  computeNextSRSState,
  todayDateKey,
  type CardSRSState,
  type ReviewGrade,
} from '@/services/srs';
import type { ArtStyleId, MedalTier, PackProgress } from '@/types/vocab';

/** 0 = Off (Red), 1 = Low (Orange), 2 = Medium (Yellow), 3 = Max (Green) */
export type FeedbackLevel = 0 | 1 | 2 | 3;

export const DAILY_STICKER_GOALS = [10, 20, 35, 50] as const;
export type DailyStickerGoal = (typeof DAILY_STICKER_GOALS)[number];

export type VoiceChoice = 'mix' | 'female' | 'male';

const DEFAULT_PACK_PROGRESS: PackProgress = {
  preTeachCompleted: false,
  stars: 0,
  bestMedal: 'none',
  bestTimeMs: null,
  bestBlitzScore: 0,
  bestStreak: 0,
  masteredWordIds: [],
};

export interface StickerBookItem {
  id: string;
  wordId: string;
  x: number;
  y: number;
  rotation: number;
  scale?: number;
}

interface ProgressState {
  activeStyle: ArtStyleId;
  unlockedStyles: ArtStyleId[];
  activeBoard: BoardThemeId;
  packProgress: Record<string, PackProgress>;

  // Lingevo Vocab Magic–aligned traffic-light preferences
  soundEnabled: boolean; // Voice pronunciation (studio audio + TTS fallback)
  voiceChoice: VoiceChoice;
  sfxLevel: FeedbackLevel;
  hapticsLevel: FeedbackLevel;
  notificationsCadence: FeedbackLevel;
  notificationsHour: number;
  dailyStickerGoal: DailyStickerGoal;

  // Daily Pile & Daily Goal state
  dailyStreak: number;
  lastDailyDate: string | null;
  bestDailyScore: number;
  dailyGoalDate: string | null;
  dailyStickersToday: number;

  // Retention loop: Streak Freeze, Daily 3-Quests & Foil Blind-Bag collection
  streakFreezes: number;
  lastFreezeUsedDate: string | null;
  dailyQuests: DailyQuestState;
  unopenedFoilPacks: number;
  foilStickers: Record<string, FoilTier>;

  // Sticker Book canvas placements
  stickerBookItems: StickerBookItem[];
  lastPlayedPackId: string | null;
  hasCompletedOnboarding: boolean;

  // Sticker Journey progression & adaptive Fast-Track
  unlockedWorldIndex: number;
  dismissedFastTrackWorld: number;

  // Secret New Game+ Ghost Mode (white-vinyl fade challenge)
  ghostModeUnlocked: boolean;
  ghostClearedPackIds: string[];

  // FSRS spaced repetition state per wordId
  srsCards: Record<string, CardSRSState>;

  setActiveStyle: (style: ArtStyleId) => void;
  setActiveBoard: (board: BoardThemeId) => void;
  setLastPlayedPack: (packId: string) => void;
  setOnboardingCompleted: (done: boolean) => void;
  unlockWorldViaFastTrack: (targetWorldIndex: number) => void;
  dismissFastTrackOffer: (targetWorldIndex: number) => void;
  unlockGhostMode: () => void;
  recordGhostClear: (packId: string) => void;
  toggleSound: () => void;
  setVoiceChoice: (choice: VoiceChoice) => void;
  setSfxLevel: (level: FeedbackLevel) => void;
  setHapticsLevel: (level: FeedbackLevel) => void;
  setNotificationsCadence: (level: FeedbackLevel) => void;
  setNotificationsHour: (hour: number) => void;
  setDailyStickerGoal: (goal: DailyStickerGoal) => void;

  markPreTeachDone: (packId: string) => void;
  recordRoundResult: (params: {
    packId: string;
    stars: number;
    medal?: MedalTier;
    timeMs?: number;
    blitzScore?: number;
    streak: number;
    masteredWordIds: string[];
  }) => void;
  recordDailyResult: (dateKey: string, score: number, bestStreak?: number) => { earnedFoilPack: boolean; usedFreeze: boolean };
  incrementDailyStickers: (delta?: number) => boolean;
  recordStreakProgress: (streak: number) => void;
  openFoilPack: (candidateWordIds: string[]) => { wordId: string; tier: FoilTier } | null;
  getDailyStickersToday: () => number;
  addStickerToBook: (wordId: string) => void;
  moveStickerInBook: (id: string, x: number, y: number) => void;
  rotateStickerInBook: (id: string, deltaDeg: number) => void;
  resizeStickerInBook: (id: string, deltaScale: number) => void;
  removeStickerFromBook: (id: string) => void;
  clearStickerBook: () => void;
  reviewWordSRS: (wordId: string, grade: ReviewGrade) => void;
  resetAllProgress: () => void;
  getTotalStars: () => number;
  getAllMasteredWordIds: () => string[];
  getPackProgress: (packId: string) => PackProgress;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      activeStyle: 'indie-vinyl',
      unlockedStyles: ['indie-vinyl'],
      activeBoard: 'notebook',
      packProgress: {},
      soundEnabled: true,
      voiceChoice: 'mix',
      sfxLevel: 3,
      hapticsLevel: 3,
      notificationsCadence: 2,
      notificationsHour: 19,
      dailyStickerGoal: 20,
      dailyStreak: 0,
      lastDailyDate: null,
      bestDailyScore: 0,
      dailyGoalDate: null,
      dailyStickersToday: 0,
      streakFreezes: 1,
      lastFreezeUsedDate: null,
      dailyQuests: createFreshDailyQuests(todayDateKey()),
      unopenedFoilPacks: 0,
      foilStickers: {},
      stickerBookItems: [],
      lastPlayedPackId: null,
      hasCompletedOnboarding: false,
      unlockedWorldIndex: 0,
      dismissedFastTrackWorld: -1,
      ghostModeUnlocked: false,
      ghostClearedPackIds: [],
      srsCards: {},

      setActiveStyle: (style) => set({ activeStyle: style }),
      setActiveBoard: (board) => set({ activeBoard: board }),
      setLastPlayedPack: (packId) => set({ lastPlayedPackId: packId }),
      setOnboardingCompleted: (hasCompletedOnboarding) => set({ hasCompletedOnboarding }),
      unlockWorldViaFastTrack: (targetWorldIndex) =>
        set((state) => ({
          unlockedWorldIndex: Math.max(state.unlockedWorldIndex ?? 0, targetWorldIndex),
        })),
      dismissFastTrackOffer: (targetWorldIndex) =>
        set((state) => ({
          dismissedFastTrackWorld: Math.max(
            state.dismissedFastTrackWorld ?? -1,
            targetWorldIndex,
          ),
        })),
      unlockGhostMode: () => set({ ghostModeUnlocked: true }),
      recordGhostClear: (packId) =>
        set((state) => {
          const prev = state.ghostClearedPackIds ?? [];
          if (prev.includes(packId)) return { ghostModeUnlocked: true };
          return {
            ghostModeUnlocked: true,
            ghostClearedPackIds: [...prev, packId],
          };
        }),
      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),
      setVoiceChoice: (voiceChoice) => set({ voiceChoice }),
      setSfxLevel: (sfxLevel) => set({ sfxLevel }),
      setHapticsLevel: (hapticsLevel) => set({ hapticsLevel }),
      setNotificationsCadence: (notificationsCadence) => set({ notificationsCadence }),
      setNotificationsHour: (notificationsHour) => set({ notificationsHour }),
      setDailyStickerGoal: (dailyStickerGoal) => set({ dailyStickerGoal }),

      markPreTeachDone: (packId) =>
        set((state) => {
          const prev = state.packProgress[packId] ?? DEFAULT_PACK_PROGRESS;
          return {
            packProgress: {
              ...state.packProgress,
              [packId]: { ...prev, preTeachCompleted: true },
            },
          };
        }),

      recordRoundResult: ({
        packId,
        stars,
        medal,
        timeMs,
        blitzScore,
        streak,
        masteredWordIds,
      }) =>
        set((state) => {
          const prev = state.packProgress[packId] ?? DEFAULT_PACK_PROGRESS;
          const mergedMastered = Array.from(
            new Set([...prev.masteredWordIds, ...masteredWordIds]),
          );
          const bestTimeMs =
            timeMs != null
              ? prev.bestTimeMs == null
                ? timeMs
                : Math.min(prev.bestTimeMs, timeMs)
              : prev.bestTimeMs;

          const today = todayDateKey();
          const prevQ =
            state.dailyQuests && state.dailyQuests.dateKey === today
              ? state.dailyQuests
              : createFreshDailyQuests(today);
          const nextQ: DailyQuestState = {
            ...prevQ,
            roundsCompleted: prevQ.roundsCompleted + 1,
            bestStreak: Math.max(prevQ.bestStreak, streak),
          };
          const awardQuestPack = !nextQ.questsRewarded && areAllDailyQuestsDone(nextQ, today);
          if (awardQuestPack) nextQ.questsRewarded = true;

          return {
            dailyQuests: nextQ,
            unopenedFoilPacks: (state.unopenedFoilPacks ?? 0) + (awardQuestPack ? 1 : 0),
            packProgress: {
              ...state.packProgress,
              [packId]: {
                ...prev,
                stars: Math.max(prev.stars, stars),
                bestMedal: bestMedalOf(prev.bestMedal, medal ?? (stars >= 3 ? 'gold' : stars === 2 ? 'silver' : 'bronze')),
                bestTimeMs,
                bestBlitzScore: Math.max(prev.bestBlitzScore, blitzScore ?? 0),
                bestStreak: Math.max(prev.bestStreak, streak),
                masteredWordIds: mergedMastered,
              },
            },
          };
        }),

      recordDailyResult: (dateKey, score, bestStreak = 0) => {
        const state = get();
        let nextStreak = state.dailyStreak;
        let nextFreezes = state.streakFreezes ?? 1;
        let usedFreeze = false;
        let nextLastFreezeUsed = state.lastFreezeUsedDate ?? null;

        if (!state.lastDailyDate) {
          nextStreak = 1;
        } else {
          const diff = diffDateKeys(state.lastDailyDate, dateKey);
          if (diff === 0) {
            nextStreak = Math.max(1, state.dailyStreak);
          } else if (diff === 1) {
            nextStreak = state.dailyStreak + 1;
            if (nextStreak % 5 === 0 && nextFreezes < 2) {
              nextFreezes += 1;
            }
          } else if (diff === 2 && nextFreezes > 0) {
            nextFreezes -= 1;
            usedFreeze = true;
            nextLastFreezeUsed = dateKey;
            nextStreak = state.dailyStreak + 1;
          } else {
            nextStreak = 1;
          }
        }

        const prevQ =
          state.dailyQuests && state.dailyQuests.dateKey === dateKey
            ? state.dailyQuests
            : createFreshDailyQuests(dateKey);
        const nextQ: DailyQuestState = {
          ...prevQ,
          dailyDone: true,
          bestStreak: Math.max(prevQ.bestStreak, bestStreak),
        };

        let packsEarned = 0;
        if (!nextQ.dailyRewarded) {
          nextQ.dailyRewarded = true;
          packsEarned += 1;
        }
        if (!nextQ.questsRewarded && areAllDailyQuestsDone(nextQ, dateKey)) {
          nextQ.questsRewarded = true;
          packsEarned += 1;
        }

        set({
          lastDailyDate: dateKey,
          dailyStreak: nextStreak,
          streakFreezes: nextFreezes,
          lastFreezeUsedDate: nextLastFreezeUsed,
          bestDailyScore: Math.max(state.bestDailyScore, score),
          dailyQuests: nextQ,
          unopenedFoilPacks: (state.unopenedFoilPacks ?? 0) + packsEarned,
        });

        return { earnedFoilPack: packsEarned > 0, usedFreeze };
      },

      incrementDailyStickers: (delta = 1) => {
        const today = todayDateKey();
        const state = get();
        const prevCount = state.dailyGoalDate === today ? state.dailyStickersToday : 0;
        const nextCount = prevCount + delta;
        const justHitGoal =
          prevCount < state.dailyStickerGoal && nextCount >= state.dailyStickerGoal;

        const prevQ =
          state.dailyQuests && state.dailyQuests.dateKey === today
            ? state.dailyQuests
            : createFreshDailyQuests(today);
        const nextQ: DailyQuestState = {
          ...prevQ,
          peeled: prevQ.peeled + delta,
        };
        const awardQuestPack = !nextQ.questsRewarded && areAllDailyQuestsDone(nextQ, today);
        if (awardQuestPack) nextQ.questsRewarded = true;

        set({
          dailyGoalDate: today,
          dailyStickersToday: nextCount,
          dailyQuests: nextQ,
          unopenedFoilPacks: (state.unopenedFoilPacks ?? 0) + (awardQuestPack ? 1 : 0),
        });
        return justHitGoal;
      },

      recordStreakProgress: (streak) => {
        const today = todayDateKey();
        const state = get();
        const prevQ =
          state.dailyQuests && state.dailyQuests.dateKey === today
            ? state.dailyQuests
            : createFreshDailyQuests(today);
        if (streak <= prevQ.bestStreak) return;
        const nextQ: DailyQuestState = {
          ...prevQ,
          bestStreak: streak,
        };
        const awardQuestPack = !nextQ.questsRewarded && areAllDailyQuestsDone(nextQ, today);
        if (awardQuestPack) nextQ.questsRewarded = true;
        set({
          dailyQuests: nextQ,
          unopenedFoilPacks: (state.unopenedFoilPacks ?? 0) + (awardQuestPack ? 1 : 0),
        });
      },

      openFoilPack: (candidateWordIds) => {
        const state = get();
        const availablePacks = state.unopenedFoilPacks ?? 0;
        if (availablePacks <= 0 || candidateWordIds.length === 0) return null;

        const existing = state.foilStickers ?? {};
        const mastered = state.getAllMasteredWordIds();
        const poolBase = mastered.length >= 3 ? mastered : candidateWordIds;
        const nonGold = poolBase.filter((id) => existing[id] !== 'gold');
        const pool = nonGold.length > 0 ? nonGold : candidateWordIds;
        const pickedId = pool[Math.floor(Math.random() * pool.length)];

        const prevTier = existing[pickedId];
        const tier: FoilTier =
          prevTier === 'holo' ? 'gold' : Math.random() < 0.25 ? 'gold' : 'holo';

        set({
          unopenedFoilPacks: availablePacks - 1,
          foilStickers: {
            ...existing,
            [pickedId]: tier,
          },
        });
        return { wordId: pickedId, tier };
      },

      getDailyStickersToday: () => {
        const state = get();
        return state.dailyGoalDate === todayDateKey() ? state.dailyStickersToday : 0;
      },

      addStickerToBook: (wordId) =>
        set((state) => ({
          stickerBookItems: [
            ...state.stickerBookItems,
            {
              id: `${wordId}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              wordId,
              x: 0.22 + Math.random() * 0.56,
              y: 0.22 + Math.random() * 0.56,
              rotation: (Math.random() - 0.5) * 36,
              scale: 1,
            },
          ],
        })),

      moveStickerInBook: (id, x, y) =>
        set((state) => ({
          stickerBookItems: state.stickerBookItems.map((item) =>
            item.id === id
              ? {
                  ...item,
                  x: Math.max(0.08, Math.min(0.92, x)),
                  y: Math.max(0.08, Math.min(0.92, y)),
                }
              : item,
          ),
        })),

      rotateStickerInBook: (id, deltaDeg) =>
        set((state) => ({
          stickerBookItems: state.stickerBookItems.map((item) =>
            item.id === id
              ? { ...item, rotation: item.rotation + deltaDeg }
              : item,
          ),
        })),

      resizeStickerInBook: (id, deltaScale) =>
        set((state) => ({
          stickerBookItems: state.stickerBookItems.map((item) =>
            item.id === id
              ? {
                  ...item,
                  scale: Math.max(0.6, Math.min(1.65, (item.scale ?? 1) + deltaScale)),
                }
              : item,
          ),
        })),

      removeStickerFromBook: (id) =>
        set((state) => ({
          stickerBookItems: state.stickerBookItems.filter((item) => item.id !== id),
        })),

      clearStickerBook: () => set({ stickerBookItems: [] }),

      reviewWordSRS: (wordId, grade) =>
        set((state) => ({
          srsCards: {
            ...state.srsCards,
            [wordId]: computeNextSRSState(state.srsCards[wordId], grade),
          },
        })),

      resetAllProgress: () =>
        set({
          packProgress: {},
          dailyStreak: 0,
          lastDailyDate: null,
          bestDailyScore: 0,
          streakFreezes: 1,
          lastFreezeUsedDate: null,
          dailyQuests: createFreshDailyQuests(todayDateKey()),
          unopenedFoilPacks: 0,
          foilStickers: {},
          stickerBookItems: [],
          unlockedWorldIndex: 0,
          dismissedFastTrackWorld: -1,
          ghostModeUnlocked: false,
          ghostClearedPackIds: [],
          srsCards: {},
        }),

      getTotalStars: () => {
        const all = Object.values(get().packProgress);
        return all.reduce((sum, p) => sum + p.stars, 0);
      },

      getAllMasteredWordIds: () => {
        const all = Object.values(get().packProgress);
        return Array.from(new Set(all.flatMap((p) => p.masteredWordIds)));
      },

      getPackProgress: (packId) =>
        get().packProgress[packId] ?? DEFAULT_PACK_PROGRESS,
    }),
    {
      name: 'sticktionary-progress-v3',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
