import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { BoardThemeId } from '@/data/boards';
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

  // Sticker Book canvas placements
  stickerBookItems: StickerBookItem[];
  lastPlayedPackId: string | null;
  hasCompletedOnboarding: boolean;

  // FSRS spaced repetition state per wordId
  srsCards: Record<string, CardSRSState>;

  setActiveStyle: (style: ArtStyleId) => void;
  setActiveBoard: (board: BoardThemeId) => void;
  setLastPlayedPack: (packId: string) => void;
  setOnboardingCompleted: (done: boolean) => void;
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
  recordDailyResult: (dateKey: string, score: number) => void;
  incrementDailyStickers: (delta?: number) => boolean;
  getDailyStickersToday: () => number;
  addStickerToBook: (wordId: string) => void;
  moveStickerInBook: (id: string, x: number, y: number) => void;
  rotateStickerInBook: (id: string, deltaDeg: number) => void;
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
      stickerBookItems: [],
      lastPlayedPackId: null,
      hasCompletedOnboarding: false,
      srsCards: {},

      setActiveStyle: (style) => set({ activeStyle: style }),
      setActiveBoard: (board) => set({ activeBoard: board }),
      setLastPlayedPack: (packId) => set({ lastPlayedPackId: packId }),
      setOnboardingCompleted: (hasCompletedOnboarding) => set({ hasCompletedOnboarding }),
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

          return {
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

      recordDailyResult: (dateKey, score) =>
        set((state) => {
          const isNewDay = state.lastDailyDate !== dateKey;
          return {
            lastDailyDate: dateKey,
            dailyStreak: isNewDay ? state.dailyStreak + 1 : state.dailyStreak,
            bestDailyScore: Math.max(state.bestDailyScore, score),
          };
        }),

      incrementDailyStickers: (delta = 1) => {
        const today = todayDateKey();
        const state = get();
        const prevCount = state.dailyGoalDate === today ? state.dailyStickersToday : 0;
        const nextCount = prevCount + delta;
        const justHitGoal =
          prevCount < state.dailyStickerGoal && nextCount >= state.dailyStickerGoal;
        set({
          dailyGoalDate: today,
          dailyStickersToday: nextCount,
        });
        return justHitGoal;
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
          stickerBookItems: [],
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
