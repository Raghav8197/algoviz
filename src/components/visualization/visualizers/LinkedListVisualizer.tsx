"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { LinkedListState } from "@/types/problem";
import { ArrowRight } from "lucide-react";

interface Props {
  state: LinkedListState;
}

const POINTER_COLORS: Record<string, string> = {
  blue: "text-blue-400 bg-blue-400/10 border-blue-400/30",
  green: "text-emerald-400 bg-emerald-400/10 border-emerald-400/30",
  amber: "text-amber-400 bg-amber-400/10 border-amber-400/30",
  red: "text-rose-400 bg-rose-400/10 border-rose-400/30",
  purple: "text-purple-400 bg-purple-400/10 border-purple-400/30",
};

export function LinkedListVisualizer({ state }: Props) {
  return (
    <div className="space-y-4">
      <div className="text-xs font-mono text-muted">{state.label}</div>

      <div className="flex flex-wrap items-center gap-2 min-h-[80px]">
        {state.nodes.map((node, i) => {
          const isLast = i === state.nodes.length - 1;
          const pointers = state.pointers.filter((p) => p.nodeIndex === i);

          return (
            <div key={i} className="flex flex-col items-center gap-2">
              {/* Pointers above */}
              <div className="h-6 flex items-end justify-center">
                <AnimatePresence>
                  {pointers.map((ptr) => (
                    <motion.div
                      key={ptr.label}
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${POINTER_COLORS[ptr.color] || "text-blue-400 bg-blue-400/10 border-blue-400/30"}`}
                    >
                      {ptr.label} ▼
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              <div className="flex items-center gap-2">
                {/* Node Box */}
                <motion.div
                  layout
                  animate={{ scale: node.highlight ? 1.05 : 1 }}
                  className={`
                    flex border-2 rounded-lg font-mono text-sm overflow-hidden transition-all duration-300
                    ${
                      node.highlight === "green"
                        ? "border-emerald-400 bg-emerald-400/10 text-emerald-300 shadow-md shadow-emerald-400/20"
                        : node.highlight === "blue"
                        ? "border-blue-400 bg-blue-400/10 text-blue-300 shadow-md shadow-blue-400/20"
                        : node.highlight === "red"
                        ? "border-rose-400 bg-rose-400/10 text-rose-300 shadow-md shadow-rose-400/20"
                        : "border-border bg-surface text-foreground"
                    }
                  `}
                >
                  <div className="px-4 py-2 border-r border-inherit">
                    {node.value}
                  </div>
                  <div className="px-2 py-2 flex items-center justify-center bg-surface-2/50 border-inherit">
                    •
                  </div>
                </motion.div>

                {/* Arrow (except last) */}
                {!isLast && (
                  <motion.div layout className="text-muted/50">
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                )}
              </div>
              
              {/* Optional Null for the last element can be indicated here if needed */}
              {isLast && (
                  <div className="text-xs text-muted/50 font-mono mt-1">null</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
