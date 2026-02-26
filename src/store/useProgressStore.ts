import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { UserProgress } from '@/types';

interface ProgressState {
  progress: UserProgress;
  xp: number;
  markComplete: (planetId: string, score: number, total: number) => void;
  addXp: (amount: number) => void;
}

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      progress: { completedPlanets: [] },
      xp: 0,

      markComplete: (planetId, score, total) =>
        set((state) => {
          const alreadyDone = state.progress.completedPlanets.includes(planetId);
          const earnedXp = Math.round((score / total) * 100);
          return {
            progress: {
              ...state.progress,
              completedPlanets: alreadyDone
                ? state.progress.completedPlanets
                : [...state.progress.completedPlanets, planetId],
              [`${planetId}_score`]: Math.max(
                (state.progress[`${planetId}_score`] as number) ?? 0,
                earnedXp,
              ),
              lastCompleted: new Date().toISOString(),
            },
            xp: state.xp + (alreadyDone ? 0 : earnedXp),
          };
        }),

      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),
    }),
    {
      name: 'spacey-progress', // localStorage key
    },
  ),
);
