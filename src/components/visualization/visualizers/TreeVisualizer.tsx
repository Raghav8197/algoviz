"use client";

import { motion } from "framer-motion";
import type { TreeState, TreeNodeState } from "@/types/problem";

interface Props {
  state: TreeState;
}

export function TreeVisualizer({ state }: Props) {
  // Recursively render tree nodes
  const renderNode = (node: TreeNodeState | null | undefined, depth = 0): React.ReactNode => {
    if (!node) return null;

    const isLeaf = !node.left && !node.right;

    return (
      <div className="flex flex-col items-center">
        {/* Node */}
        <motion.div
          layout
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className={`
            w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-sm font-bold z-10
            transition-colors duration-300
            ${
              node.highlight === "green"
                ? "border-emerald-400 bg-emerald-400/20 text-emerald-300 shadow-lg shadow-emerald-400/20"
                : node.highlight === "blue"
                ? "border-blue-400 bg-blue-400/20 text-blue-300 shadow-lg shadow-blue-400/20"
                : node.highlight === "red"
                ? "border-rose-400 bg-rose-400/20 text-rose-300 shadow-lg shadow-rose-400/20"
                : "border-border bg-surface text-foreground"
            }
          `}
        >
          {node.value}
        </motion.div>

        {/* Children (if any) */}
        {!isLeaf && (
          <div className="flex gap-8 mt-4 relative">
            {/* SVG Lines for branches - simplified rendering */}
            <div className="absolute top-[-16px] left-1/2 w-full h-4 -translate-x-1/2 flex justify-between pointer-events-none">
              {node.left && <div className="w-1/2 h-full border-l-2 border-t-2 border-border/50 rounded-tl-lg" />}
              {node.right && <div className="w-1/2 h-full border-r-2 border-t-2 border-border/50 rounded-tr-lg" />}
            </div>

            <div className="flex-1 flex justify-center pt-2">
              {renderNode(node.left, depth + 1)}
            </div>
            <div className="flex-1 flex justify-center pt-2">
              {renderNode(node.right, depth + 1)}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="text-xs font-mono text-muted">{state.label}</div>
      <div className="flex justify-center p-4 bg-surface-2/20 rounded-xl border border-border/50 overflow-x-auto min-h-[150px]">
        {state.root ? renderNode(state.root) : <div className="text-sm text-muted">Empty Tree</div>}
      </div>
    </div>
  );
}
