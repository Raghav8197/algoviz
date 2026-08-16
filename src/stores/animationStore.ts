import { create } from 'zustand';
import { AnimationStep } from '@/types/problem';

interface AnimationStore {
  // State
  steps: AnimationStep[];
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  mode: 'brute-force' | 'optimal';

  // Actions
  setSteps: (steps: AnimationStep[]) => void;
  setCurrentStep: (step: number) => void;
  play: () => void;
  pause: () => void;
  togglePlay: () => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  restart: () => void;
  setSpeed: (speed: number) => void;
  setMode: (mode: 'brute-force' | 'optimal') => void;

  // Derived
  totalSteps: number;
  isFirstStep: boolean;
  isLastStep: boolean;
  currentStepData: AnimationStep | null;
  progress: number;
}

export const useAnimationStore = create<AnimationStore>((set, get) => ({
  steps: [],
  currentStep: 0,
  isPlaying: false,
  speed: 1,
  mode: 'optimal',

  totalSteps: 0,
  isFirstStep: true,
  isLastStep: false,
  currentStepData: null,
  progress: 0,

  setSteps: (steps) =>
    set({
      steps,
      currentStep: 0,
      isPlaying: false,
      totalSteps: steps.length,
      isFirstStep: true,
      isLastStep: steps.length <= 1,
      currentStepData: steps[0] || null,
      progress: 0,
    }),

  setCurrentStep: (step) => {
    const { steps } = get();
    const clamped = Math.max(0, Math.min(step, steps.length - 1));
    set({
      currentStep: clamped,
      isFirstStep: clamped === 0,
      isLastStep: clamped === steps.length - 1,
      currentStepData: steps[clamped] || null,
      progress: steps.length > 1 ? (clamped / (steps.length - 1)) * 100 : 100,
    });
  },

  play: () => set({ isPlaying: true }),
  pause: () => set({ isPlaying: false }),

  togglePlay: () => {
    const { isPlaying, isLastStep } = get();
    if (isLastStep && !isPlaying) {
      // Restart from beginning if at end
      get().restart();
      set({ isPlaying: true });
    } else {
      set({ isPlaying: !isPlaying });
    }
  },

  nextStep: () => {
    const { currentStep, steps } = get();
    if (currentStep < steps.length - 1) {
      get().setCurrentStep(currentStep + 1);
    } else {
      set({ isPlaying: false });
    }
  },

  prevStep: () => {
    const { currentStep } = get();
    if (currentStep > 0) {
      get().setCurrentStep(currentStep - 1);
    }
  },

  goToStep: (step) => {
    get().setCurrentStep(step);
  },

  restart: () => {
    set({ isPlaying: false });
    get().setCurrentStep(0);
  },

  setSpeed: (speed) => set({ speed }),

  setMode: (mode) => set({ mode }),
}));
