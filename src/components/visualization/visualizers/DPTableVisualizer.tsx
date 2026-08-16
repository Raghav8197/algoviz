"use client";

import { motion } from "framer-motion";
import type { DPTableState } from "@/types/problem";

interface Props {
  state: DPTableState;
}

export function DPTableVisualizer({ state }: Props) {
  return (
    <div className="space-y-4">
      <div className="text-xs font-mono text-muted">{state.label}</div>

      <div className="overflow-x-auto rounded-xl border border-border bg-surface shadow-sm">
        <table className="w-full text-sm font-mono border-collapse">
          {/* Column Headers */}
          {state.headers && (
            <thead>
              <tr>
                {state.rowHeaders && <th className="p-2 border-b border-r border-border bg-surface-2/50 text-muted"></th>}
                {state.headers.map((h, i) => (
                  <th key={`h-${i}`} className="p-2 border-b border-r border-border bg-surface-2/50 text-muted text-center min-w-[3rem]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          
          <tbody>
            {state.values.map((row, rIdx) => (
              <tr key={`r-${rIdx}`}>
                {/* Row Header */}
                {state.rowHeaders && (
                  <td className="p-2 border-b border-r border-border bg-surface-2/50 text-muted text-center font-semibold">
                    {state.rowHeaders[rIdx]}
                  </td>
                )}
                
                {/* Cells */}
                {row.map((val, cIdx) => {
                  const key = `${rIdx},${cIdx}`;
                  const highlight = state.highlights[key];
                  const isCurrent = state.currentCell?.row === rIdx && state.currentCell?.col === cIdx;

                  return (
                    <motion.td
                      key={`c-${cIdx}`}
                      layout
                      animate={{
                        backgroundColor: highlight === "green"
                          ? "rgba(52, 211, 153, 0.15)"
                          : highlight === "blue"
                          ? "rgba(96, 165, 250, 0.15)"
                          : highlight === "red"
                          ? "rgba(248, 113, 113, 0.15)"
                          : isCurrent
                          ? "rgba(167, 139, 250, 0.2)"
                          : "transparent",
                      }}
                      className={`
                        p-2 border-b border-r border-border text-center relative transition-colors duration-300
                        ${isCurrent ? "ring-2 ring-inset ring-purple-400 z-10" : ""}
                        ${highlight === "green" ? "text-emerald-400 font-bold" : highlight === "blue" ? "text-blue-400 font-bold" : highlight === "red" ? "text-rose-400 font-bold" : "text-foreground"}
                      `}
                    >
                      {val}
                    </motion.td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
