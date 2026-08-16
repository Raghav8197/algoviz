"use client";

import { motion } from "framer-motion";
import type { GraphState } from "@/types/problem";

interface Props {
  state: GraphState;
}

export function GraphVisualizer({ state }: Props) {
  // A simplistic graph renderer. In a production app, we'd use D3 or a force-directed layout.
  // For algorithmic visualization, we'll arrange nodes in a circle if x/y aren't provided.
  
  const radius = 100;
  const centerX = 150;
  const centerY = 150;

  const positionedNodes = state.nodes.map((node, i) => {
    const angle = (i / state.nodes.length) * 2 * Math.PI - Math.PI / 2;
    const x = node.x ?? centerX + radius * Math.cos(angle);
    const y = node.y ?? centerY + radius * Math.sin(angle);
    return { ...node, x, y };
  });

  return (
    <div className="space-y-4">
      <div className="text-xs font-mono text-muted">{state.label}</div>

      <div className="flex gap-4">
        {/* Graph Canvas */}
        <div className="relative w-[300px] h-[300px] bg-surface-2/20 rounded-xl border border-border/50 shrink-0">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {state.edges.map((edge, i) => {
              const fromNode = positionedNodes.find(n => n.id === edge.from);
              const toNode = positionedNodes.find(n => n.id === edge.to);
              if (!fromNode || !toNode) return null;

              const isHighlighted = edge.highlight === "green" || edge.highlight === "blue" || edge.highlight === "red";
              const strokeColor = edge.highlight === "green" 
                ? "#34d399" 
                : edge.highlight === "blue" 
                ? "#60a5fa" 
                : edge.highlight === "red"
                ? "#f87171"
                : "#363944"; // var(--border-2)

              return (
                <motion.line
                  key={`edge-${i}`}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  x1={fromNode.x}
                  y1={fromNode.y}
                  x2={toNode.x}
                  y2={toNode.y}
                  stroke={strokeColor}
                  strokeWidth={isHighlighted ? 3 : 2}
                  className="transition-colors duration-300"
                />
              );
            })}
          </svg>

          {positionedNodes.map(node => (
            <motion.div
              key={node.id}
              layout
              className={`
                absolute w-10 h-10 -ml-5 -mt-5 rounded-full border-2 flex items-center justify-center font-mono text-sm font-bold z-10
                transition-colors duration-300 shadow-sm
                ${
                  node.highlight === "green"
                    ? "border-emerald-400 bg-emerald-400/20 text-emerald-300 shadow-emerald-400/20"
                    : node.highlight === "blue"
                    ? "border-blue-400 bg-blue-400/20 text-blue-300 shadow-blue-400/20"
                    : node.highlight === "red"
                    ? "border-rose-400 bg-rose-400/20 text-rose-300 shadow-rose-400/20"
                    : "border-border bg-surface text-foreground"
                }
              `}
              style={{ left: node.x, top: node.y }}
            >
              {node.label}
            </motion.div>
          ))}
        </div>

        {/* Queues / Stacks / Visited for BFS/DFS */}
        <div className="flex-1 space-y-4">
          {state.visited && (
            <div>
              <div className="text-xs text-muted mb-1 font-mono">Visited</div>
              <div className="flex flex-wrap gap-1">
                {state.visited.map(v => (
                  <span key={v} className="px-2 py-1 rounded bg-emerald-400/10 border border-emerald-400/30 text-emerald-400 text-xs font-mono">
                    {v}
                  </span>
                ))}
              </div>
            </div>
          )}
          {state.queue && (
            <div>
              <div className="text-xs text-muted mb-1 font-mono">Queue (BFS)</div>
              <div className="flex gap-1 border-x-2 border-b-2 border-border p-2 rounded-b-md">
                {state.queue.map(q => (
                  <span key={q} className="w-6 h-6 flex items-center justify-center rounded bg-blue-400/10 border border-blue-400/30 text-blue-400 text-xs font-mono">
                    {q}
                  </span>
                ))}
              </div>
            </div>
          )}
          {state.stack && (
            <div>
              <div className="text-xs text-muted mb-1 font-mono">Stack (DFS)</div>
              <div className="flex flex-col gap-1 border-x-2 border-b-2 border-border p-2 rounded-b-md w-12 items-center">
                {[...state.stack].reverse().map(s => (
                  <span key={s} className="w-8 h-6 flex items-center justify-center rounded bg-purple-400/10 border border-purple-400/30 text-purple-400 text-xs font-mono">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
