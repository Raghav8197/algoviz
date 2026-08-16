import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  completedProblems: string[];
  savedCode: Record<string, string>;
  streak: number;
  lastActiveDate: string | null;
  
  // Actions
  markProblemComplete: (problemId: string) => void;
  saveCode: (problemId: string, code: string) => void;
  updateStreak: () => void;
  isProblemCompleted: (problemId: string) => boolean;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      completedProblems: [],
      savedCode: {},
      streak: 0,
      lastActiveDate: null,

      markProblemComplete: (problemId) => {
        set((state) => {
          if (state.completedProblems.includes(problemId)) {
            return state; // Already completed
          }
          return {
            completedProblems: [...state.completedProblems, problemId],
          };
        });
      },

      saveCode: (problemId, code) => {
        set((state) => ({
          savedCode: {
            ...state.savedCode,
            [problemId]: code,
          },
        }));
      },

      updateStreak: () => {
        set((state) => {
          const today = new Date().toDateString();
          
          if (!state.lastActiveDate) {
            // First time ever
            return { streak: 1, lastActiveDate: today };
          }

          const lastActive = new Date(state.lastActiveDate);
          const currentDate = new Date(today);
          
          // Calculate difference in days
          const diffTime = Math.abs(currentDate.getTime() - lastActive.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

          if (diffDays === 0) {
            // Already active today
            return state;
          } else if (diffDays === 1) {
            // Consecutive day!
            return { streak: state.streak + 1, lastActiveDate: today };
          } else {
            // Streak broken
            return { streak: 1, lastActiveDate: today };
          }
        });
      },

      isProblemCompleted: (problemId) => {
        return get().completedProblems.includes(problemId);
      },
    }),
    {
      name: 'algoviz-user-storage', // key in localStorage
    }
  )
);
