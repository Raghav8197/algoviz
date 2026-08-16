"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { MatrixState } from "@/types/problem";

interface Props {
  state: MatrixState;
}

const POINTER_COLORS: Record<string, string> = {
  blue: "bg-blue-400 text-blue-900 ring-blue-400/50",
  green: "bg-emerald-400 text-emerald-900 ring-emerald-400/50",
  amber: "bg-amber-400 text-amber-900 ring-amber-400/50",
  red: "bg-rose-400 text-rose-900 ring-rose-400/50",
  purple: "bg-purple-400 text-purple-900 ring-purple-400/50",
};

export function MatrixVisualizer({ state }: Props) {
  return (
    <div className="space-y-4">
      <div className="text-xs font-mono text-muted">{state.label}</div>

      <div className="inline-flex flex-col gap-1 p-2 rounded-xl border border-border bg-surface shadow-sm">
        {state.values.map((row, rIdx) => (
          <div key={`r-${rIdx}`} className="flex gap-1">
            {row.map((val, cIdx) => {
              const key = `${rIdx},${cIdx}`;
              const highlight = state.highlights[key];
              const pointers = state.pointers.filter(p => p.row === rIdx && p.col === cIdx);

              return (
                <div key={`c-${cIdx}`} className="relative">
                  {/* Pointers (rendered as little badges on the corner of the cell) */}
                  <AnimatePresence>
                    {pointers.map((ptr, pIdx) => (
                      <motion.div
                        key={ptr.label}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className={`absolute -top-2 -right-2 z-20 px-1 rounded-sm text-[8px] font-bold shadow-sm ring-1 ${POINTER_COLORS[ptr.color] || POINTER_COLORS.blue}`}
                        style={{ marginTop: pIdx * -10 }} // stack them if multiple
                      >
                        {ptr.label}
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  <motion.div
                    layout
                    animate={{
                      scale: highlight ? 1.05 : 1,
                    }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    className={`
                      w-12 h-12 flex items-center justify-center rounded-md border text-sm font-mono transition-colors duration-300 relative z-10
                      ${
                        highlight === "green"
                          ? "border-emerald-400 bg-emerald-400/15 text-emerald-400 font-bold shadow-[0_0_12px_rgba(52,211,153,0.25)]"
                          : highlight === "blue"
                          ? "border-blue-400 bg-blue-400/15 text-blue-400 font-bold shadow-[0_0_12px_rgba(96,165,250,0.25)]"
                          : highlight === "red"
                          ? "border-rose-400 bg-rose-400/15 text-rose-400 font-bold shadow-[0_0_12px_rgba(248,113,113,0.25)]"
                          : "border-border/50 bg-surface-2 text-foreground"
                      }
                    `}
                  >
                    {val}
                  </motion.div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
