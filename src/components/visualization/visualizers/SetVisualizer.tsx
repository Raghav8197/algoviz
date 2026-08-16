"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { SetState } from "@/types/problem";
import { Check, Search } from "lucide-react";

interface Props {
  state: SetState;
}

export function SetVisualizer({ state }: Props) {
  return (
    <div className="space-y-2">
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
                  ? "bg-rose-400/10 text-rose-400 border border-rose-400/20"
                  : "bg-emerald-400/10 text-emerald-400 border border-emerald-400/20"
              }`}
            >
              {state.found ? (
                <>
                  <Check className="w-3 h-3" />
                  {state.lookingUp} exists! Duplicate!
                </>
              ) : (
                <>
                  <Search className="w-3 h-3" />
                  {state.lookingUp} not in set
                </>
              )}
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="min-h-[48px] flex gap-2 flex-wrap items-center">
        <span className="text-muted font-mono text-sm">{"{"}</span>
        <AnimatePresence mode="popLayout">
          {state.values.length === 0 ? (
            <motion.span
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="text-xs text-muted font-mono"
            >
              empty
            </motion.span>
          ) : (
            state.values.map((val, i) => (
              <motion.div
                key={val}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className={`
                  px-3 py-2 rounded-lg border-2 font-mono text-sm font-bold
                  ${
                    state.lookingUp === val && state.found
                      ? "border-rose-400 bg-rose-400/15 text-rose-300 shadow-md shadow-rose-400/20"
                      : state.highlight === "green"
                        ? "border-emerald-400/50 bg-emerald-400/10 text-emerald-300"
                        : "border-border bg-surface text-foreground"
                  }
                `}
              >
                {val}
              </motion.div>
            ))
          )}
        </AnimatePresence>
        <span className="text-muted font-mono text-sm">{"}"}</span>
      </div>
    </div>
  );
}
