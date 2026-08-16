"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { HashMapState } from "@/types/problem";
import { Search, Check, X } from "lucide-react";

interface Props {
  state: HashMapState;
}

export function HashMapVisualizer({ state }: Props) {
  return (
    <div className="space-y-2">
      {/* Label with lookup status */}
      <div className="flex items-center gap-2 text-xs font-mono text-muted">
        <span>{state.label}</span>
        <AnimatePresence>
          {state.lookingUp && (
            <motion.span
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -5 }}
              className={`flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium ${
                state.found
                  ? "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
                  : "bg-amber-400/10 text-amber-400 border border-amber-400/20"
              }`}
            >
              {state.found ? (
                <>
                  <Check className="w-3 h-3" />
                  Found {state.lookingUp}!
                </>
              ) : (
                <>
                  <Search className="w-3 h-3" />
                  Looking for {state.lookingUp}...
                </>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Entries */}
      <div className="min-h-[48px] flex gap-2 flex-wrap">
        <AnimatePresence mode="popLayout">
          {state.entries.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center px-4 py-3 rounded-lg border-2 border-dashed border-border text-xs font-mono text-muted"
            >
              {"{ empty }"}
            </motion.div>
          ) : (
            state.entries.map((entry) => (
              <motion.div
                key={entry.key}
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`
                  flex items-center gap-2 px-3 py-2.5 rounded-lg border-2 font-mono text-sm
                  transition-all duration-300
                  ${
                    entry.highlight === "green"
                      ? "border-emerald-400 bg-emerald-400/15 text-emerald-300 shadow-md shadow-emerald-400/20"
                      : entry.highlight === "red"
                        ? "border-rose-400 bg-rose-400/15 text-rose-300"
                        : "border-border bg-surface text-foreground"
                  }
                `}
              >
                <span className="text-muted">{entry.key}</span>
                <span className="text-muted/50">→</span>
                <span className="font-bold">{entry.value}</span>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
