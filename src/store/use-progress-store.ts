import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { ArtStyleId, PackProgress } from '@/types/vocab';

const DEFAULT_PACK_PROGRESS: PackProgress = {
  preTeachCompleted: false,
  stars: 0,
  bestTimeMs: null,
  bestBlitzScore: 0,
  bestStreak: 0,
  masteredWordIds: [],
};

interface ProgressState {
  activeStyle: ArtStyleId;
  unlockedStyles: ArtStyleId[];
  packProgress: Record<string, PackProgress>;
  soundEnabled: boolean;

  setActiveStyle: (style: ArtStyleId) => void;
  toggleSound: () => void;
  markPreTeachDone: (packId: string) => void;
  recordRoundResult: (params: {
    packId: string;
    stars: number;
    timeMs?: number;
    blitzScore?: number;
    streak: number;
    masteredWordIds: string[];
  }) => void;
  getTotalStars: () => number;
  getPackProgress: (packId: string) => PackProgress;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set, get) => ({
      activeStyle: 'indie-vinyl',
      unlockedStyles: ['indie-vinyl'],
      packProgress: {},
      soundEnabled: true,

      setActiveStyle: (style) => set({ activeStyle: style }),

      toggleSound: () => set((s) => ({ soundEnabled: !s.soundEnabled })),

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
                bestTimeMs,
                bestBlitzScore: Math.max(prev.bestBlitzScore, blitzScore ?? 0),
                bestStreak: Math.max(prev.bestStreak, streak),
                masteredWordIds: mergedMastered,
              },
            },
          };
        }),

      getTotalStars: () => {
        const all = Object.values(get().packProgress);
        return all.reduce((sum, p) => sum + p.stars, 0);
      },

      getPackProgress: (packId) =>
        get().packProgress[packId] ?? DEFAULT_PACK_PROGRESS,
    }),
    {
      name: 'sticktionary-progress-v1',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
