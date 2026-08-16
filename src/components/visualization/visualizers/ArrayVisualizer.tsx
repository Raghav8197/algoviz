"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ArrayState } from "@/types/problem";

interface Props {
  state: ArrayState;
}

const HIGHLIGHT_STYLES: Record<string, string> = {
  blue: "border-blue-400 bg-blue-400/15 shadow-[0_0_12px_rgba(96,165,250,0.25)]",
  green: "border-emerald-400 bg-emerald-400/15 shadow-[0_0_12px_rgba(52,211,153,0.25)]",
  amber: "border-amber-400 bg-amber-400/15 shadow-[0_0_12px_rgba(251,191,36,0.25)]",
  red: "border-rose-400 bg-rose-400/15 shadow-[0_0_12px_rgba(248,113,113,0.25)]",
  slate: "border-slate-500 bg-slate-400/10",
  purple: "border-purple-400 bg-purple-400/15 shadow-[0_0_12px_rgba(167,139,250,0.25)]",
};

const POINTER_COLORS: Record<string, string> = {
  blue: "text-blue-400",
  green: "text-emerald-400",
  amber: "text-amber-400",
  red: "text-rose-400",
  purple: "text-purple-400",
};

export function ArrayVisualizer({ state }: Props) {
  return (
    <div className="space-y-1">
      {/* Label */}
      <div className="text-xs font-mono text-muted mb-2">{state.label}</div>

      {/* Array cells */}
      <div className="flex gap-2 flex-wrap">
        {state.values.map((val, i) => {
          const highlight = state.highlights[i];
          const pointers = state.pointers.filter((p) => p.index === i);
          const annotation = state.annotations?.[i];

          return (
            <div key={i} className="flex flex-col items-center gap-1">
              {/* Pointers above */}
              <div className="h-5 flex flex-col items-center">
                <AnimatePresence>
                  {pointers.map((ptr) => (
                    <motion.div
                      key={ptr.label}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`text-[10px] font-mono font-bold pointer-label ${POINTER_COLORS[ptr.color] || "text-blue-400"}`}
                    >
                      ▼ {ptr.label}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Cell */}
              <motion.div
                layout
                animate={{
                  scale: highlight ? 1.05 : 1,
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`
                  w-14 h-14 flex items-center justify-center rounded-lg border-2 font-mono text-base font-bold
                  transition-all duration-400
                  ${highlight ? HIGHLIGHT_STYLES[highlight] || HIGHLIGHT_STYLES.blue : "border-border bg-surface text-foreground"}
                `}
              >
                {String(val)}
              </motion.div>

              {/* Index */}
              <span className="text-[10px] font-mono text-muted">[{i}]</span>

              {/* Annotation */}
              {annotation && (
                <motion.span
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-[10px] font-mono text-accent-2 text-center max-w-16 leading-tight"
                >
                  {annotation}
                </motion.span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
