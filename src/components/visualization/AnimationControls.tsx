"use client";

import { useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Gauge,
} from "lucide-react";
import { useAnimationStore } from "@/stores/animationStore";

const SPEED_OPTIONS = [0.25, 0.5, 1, 1.5, 2];

export function AnimationControls() {
  const {
    isPlaying,
    speed,
    currentStep,
    totalSteps,
    isFirstStep,
    isLastStep,
    progress,
    togglePlay,
    nextStep,
    prevStep,
    restart,
    setSpeed,
    goToStep,
  } = useAnimationStore();

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play logic
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(
        () => {
          nextStep();
        },
        1800 / speed
      );
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, speed, nextStep]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key) {
        case " ":
          e.preventDefault();
          togglePlay();
          break;
        case "ArrowRight":
          e.preventDefault();
          nextStep();
          break;
        case "ArrowLeft":
          e.preventDefault();
          prevStep();
          break;
        case "r":
          e.preventDefault();
          restart();
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlay, nextStep, prevStep, restart]);

  const cycleSpeed = useCallback(() => {
    const currentIndex = SPEED_OPTIONS.indexOf(speed);
    const nextIndex = (currentIndex + 1) % SPEED_OPTIONS.length;
    setSpeed(SPEED_OPTIONS[nextIndex]);
  }, [speed, setSpeed]);

  return (
    <div className="space-y-3">
      {/* Progress bar */}
      <div className="relative">
        <div className="w-full h-1.5 rounded-full bg-surface-2 overflow-hidden">
          <motion.div
            className="h-full bg-accent-2 rounded-full"
            initial={false}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          />
        </div>
        {/* Step dots */}
        <div className="flex justify-between mt-0.5 px-0.5">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToStep(i)}
              className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                i === currentStep
                  ? "bg-accent-2 scale-125"
                  : i < currentStep
                    ? "bg-accent-2/50"
                    : "bg-border-2 hover:bg-muted"
              }`}
              aria-label={`Go to step ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {/* Restart */}
          <button
            onClick={restart}
            className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors"
            aria-label="Restart"
            title="Restart (R)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {/* Previous */}
          <button
            onClick={prevStep}
            disabled={isFirstStep}
            className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Previous step"
            title="Previous (←)"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="p-3 rounded-xl bg-accent text-white hover:bg-accent/90 transition-colors shadow-lg shadow-accent/25"
            aria-label={isPlaying ? "Pause" : "Play"}
            title="Play/Pause (Space)"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>

          {/* Next */}
          <button
            onClick={nextStep}
            disabled={isLastStep}
            className="p-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors disabled:opacity-30 disabled:pointer-events-none"
            aria-label="Next step"
            title="Next (→)"
          >
            <SkipForward className="w-4 h-4" />
          </button>

          {/* Speed */}
          <button
            onClick={cycleSpeed}
            className="flex items-center gap-1 px-3 py-2 rounded-lg text-muted hover:text-foreground hover:bg-surface-2 transition-colors text-xs font-mono"
            title="Cycle speed"
          >
            <Gauge className="w-3.5 h-3.5" />
            {speed}x
          </button>
        </div>

        {/* Step counter */}
        <div className="text-xs text-muted font-mono">
          Step {currentStep + 1} / {totalSteps}
        </div>
      </div>
    </div>
  );
}
