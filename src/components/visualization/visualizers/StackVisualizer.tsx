"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { StackState } from "@/types/problem";

interface Props {
  state: StackState;
}

export function StackVisualizer({ state }: Props) {
  return (
    <div className="space-y-2">
      <div className="text-xs font-mono text-muted flex items-center gap-2">
        <span>{state.label}</span>
        {state.pushing && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-emerald-400 text-[11px]"
          >
            pushing: {state.pushing}
          </motion.span>
        )}
        {state.popping && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-amber-400 text-[11px]"
          >
            popping...
          </motion.span>
        )}
      </div>

      <div className="flex flex-col-reverse items-center gap-1 min-h-[60px]">
        <div className="text-[10px] font-mono text-muted border-t-2 border-border pt-1 px-8">
          ─── BOTTOM ───
        </div>
        <AnimatePresence mode="popLayout">
          {state.values.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="py-4 text-xs text-muted font-mono"
            >
              (empty)
            </motion.div>
          ) : (
            state.values.map((val, i) => {
              const isTop = i === state.values.length - 1;
              return (
                <motion.div
                  key={`${val}-${i}`}
                  initial={{ opacity: 0, y: -20, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className={`
                    relative w-24 py-2.5 text-center rounded-lg border-2 font-mono text-sm font-bold
                    transition-all duration-300
                    ${
                      isTop && state.topHighlight === "green"
                        ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-md shadow-emerald-400/20"
                        : isTop && state.popping
                          ? "border-amber-400 bg-amber-400/15 text-amber-300"
                          : isTop
                            ? "border-accent bg-accent/10 text-accent-2"
                            : "border-border bg-surface text-foreground"
                    }
                  `}
                >
                  {val}
                  {isTop && (
                    <span className="absolute -left-10 top-1/2 -translate-y-1/2 text-[10px] font-mono text-accent-2">
                      TOP →
                    </span>
                  )}
                </motion.div>
              );
            })
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
