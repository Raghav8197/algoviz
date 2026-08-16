"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface HeroStep {
  arrayHighlights: Record<number, string>;
  pointer: number;
  needed: number | null;
  hashMap: { key: number; value: number; highlight?: boolean }[];
  lookingUp: number | null;
  found: boolean;
  description: string;
  emphasis?: string;
  result?: number[];
}

const ARRAY = [2, 7, 11, 15];
const TARGET = 9;

const STEPS: HeroStep[] = [
  {
    arrayHighlights: {},
    pointer: -1,
    needed: null,
    hashMap: [],
    lookingUp: null,
    found: false,
    description: "Find two numbers in the array that add up to 9",
  },
  {
    arrayHighlights: { 0: "blue" },
    pointer: 0,
    needed: 7,
    hashMap: [],
    lookingUp: 7,
    found: false,
    description: "Check: 9 - 2 = 7. Is 7 in the map?",
    emphasis: "needed = 9 - 2 = 7",
  },
  {
    arrayHighlights: { 0: "slate" },
    pointer: 0,
    needed: 7,
    hashMap: [{ key: 2, value: 0 }],
    lookingUp: null,
    found: false,
    description: "Not found. Store 2 → index 0",
  },
  {
    arrayHighlights: { 1: "blue" },
    pointer: 1,
    needed: 2,
    hashMap: [{ key: 2, value: 0, highlight: true }],
    lookingUp: 2,
    found: true,
    description: "Check: 9 - 7 = 2. Is 2 in the map? YES!",
    emphasis: "needed = 9 - 7 = 2 → FOUND!",
  },
  {
    arrayHighlights: { 0: "green", 1: "green" },
    pointer: -1,
    needed: null,
    hashMap: [{ key: 2, value: 0, highlight: true }],
    lookingUp: null,
    found: true,
    description: "2 + 7 = 9 ✓",
    emphasis: "Return [0, 1]",
    result: [0, 1],
  },
];

const COLORS: Record<string, string> = {
  blue: "border-blue-400 bg-blue-400/15 text-blue-300 shadow-blue-400/20",
  green: "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-emerald-400/20",
  slate: "border-slate-500 bg-slate-400/10 text-slate-400",
};

export function HeroAnimation() {
  const [step, setStep] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const advanceStep = useCallback(() => {
    setStep((prev) => (prev >= STEPS.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(advanceStep, 2200);
    return () => clearInterval(interval);
  }, [isAutoPlaying, advanceStep]);

  const currentStep = STEPS[step];

  return (
    <div
      className="space-y-5 select-none"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {/* Array visualization */}
      <div>
        <div className="text-xs text-muted mb-2 font-mono">
          nums = [{ARRAY.join(", ")}] &nbsp; target = {TARGET}
        </div>
        <div className="flex gap-2">
          {ARRAY.map((val, i) => {
            const highlight = currentStep.arrayHighlights[i];
            return (
              <motion.div
                key={i}
                layout
                className={`
                  relative flex flex-col items-center gap-1
                `}
              >
                {/* Pointer */}
                <AnimatePresence>
                  {currentStep.pointer === i && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-[10px] font-mono text-blue-400 pointer-label"
                    >
                      ▼ i={i}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Cell */}
                <motion.div
                  animate={{
                    scale: highlight ? 1.05 : 1,
                    boxShadow: highlight
                      ? `0 0 16px ${highlight === "green" ? "rgba(52,211,153,0.3)" : highlight === "blue" ? "rgba(96,165,250,0.3)" : "transparent"}`
                      : "none",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`
                    w-14 h-14 flex items-center justify-center rounded-lg border-2 font-mono text-lg font-bold
                    transition-colors duration-300
                    ${highlight ? COLORS[highlight] : "border-border bg-surface text-foreground"}
                  `}
                >
                  {val}
                </motion.div>

                {/* Index label */}
                <span className="text-[10px] font-mono text-muted">[{i}]</span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Hash Map */}
      <div>
        <div className="text-xs text-muted mb-2 font-mono flex items-center gap-2">
          HashMap
          {currentStep.lookingUp !== null && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-xs ${currentStep.found ? "text-emerald-400" : "text-amber-400"}`}
            >
              {currentStep.found ? `✓ found ${currentStep.lookingUp}!` : `looking for ${currentStep.lookingUp}...`}
            </motion.span>
          )}
        </div>
        <div className="min-h-[44px] flex gap-2 flex-wrap">
          <AnimatePresence mode="popLayout">
            {currentStep.hashMap.length === 0 ? (
              <motion.span
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-xs text-muted font-mono py-2"
              >
                {"{ }"}
              </motion.span>
            ) : (
              currentStep.hashMap.map((entry) => (
                <motion.div
                  key={entry.key}
                  initial={{ opacity: 0, scale: 0.8, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`
                    px-3 py-2 rounded-lg border font-mono text-sm
                    ${
                      entry.highlight
                        ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-md shadow-emerald-400/20"
                        : "border-border bg-surface text-muted"
                    }
                  `}
                >
                  {entry.key} → {entry.value}
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Description */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="space-y-1"
        >
          <p className="text-sm text-foreground">{currentStep.description}</p>
          {currentStep.emphasis && (
            <p className="text-sm font-semibold font-mono text-accent-2">
              {currentStep.emphasis}
            </p>
          )}
          {currentStep.result && (
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-sm font-mono font-bold"
            >
              ✓ Answer: [{currentStep.result.join(", ")}]
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Step indicators */}
      <div className="flex gap-1.5 pt-1">
        {STEPS.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setStep(i);
              setIsAutoPlaying(false);
            }}
            className={`
              h-1.5 rounded-full transition-all duration-300 cursor-pointer
              ${i === step ? "w-6 bg-accent-2" : "w-1.5 bg-border-2 hover:bg-muted"}
            `}
            aria-label={`Go to step ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
