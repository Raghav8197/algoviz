"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { DataStructureState, AnimationStep } from "@/types/problem";
import { ArrayVisualizer } from "./visualizers/ArrayVisualizer";
import { HashMapVisualizer } from "./visualizers/HashMapVisualizer";
import { StackVisualizer } from "./visualizers/StackVisualizer";
import { SetVisualizer } from "./visualizers/SetVisualizer";
import { LinkedListVisualizer } from "./visualizers/LinkedListVisualizer";
import { TreeVisualizer } from "./visualizers/TreeVisualizer";
import { GraphVisualizer } from "./visualizers/GraphVisualizer";
import { DPTableVisualizer } from "./visualizers/DPTableVisualizer";
import { MatrixVisualizer } from "./visualizers/MatrixVisualizer";

interface Props {
  step: AnimationStep | null;
}

function renderDataStructure(ds: DataStructureState, index: number) {
  switch (ds.type) {
    case "array":
      return <ArrayVisualizer key={`arr-${index}`} state={ds} />;
    case "hashmap":
      return <HashMapVisualizer key={`hm-${index}`} state={ds} />;
    case "stack":
      return <StackVisualizer key={`stk-${index}`} state={ds} />;
    case "set":
      return <SetVisualizer key={`set-${index}`} state={ds} />;
    case "linked-list":
      return <LinkedListVisualizer key={`ll-${index}`} state={ds} />;
    case "tree":
      return <TreeVisualizer key={`tree-${index}`} state={ds} />;
    case "graph":
      return <GraphVisualizer key={`graph-${index}`} state={ds} />;
    case "dp-table":
      return <DPTableVisualizer key={`dp-${index}`} state={ds} />;
    case "matrix":
      return <MatrixVisualizer key={`matrix-${index}`} state={ds} />;
    default:
      return (
        <div key={`unknown-${index}`} className="text-xs text-muted">
          Visualization for {(ds as DataStructureState).type} coming soon
        </div>
      );
  }
}

export function VisualizationPanel({ step }: Props) {
  if (!step) {
    return (
      <div className="flex items-center justify-center h-64 text-muted text-sm">
        No visualization available
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Step Title & Description */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="space-y-2"
        >
          <h3 className="text-sm font-semibold text-accent-2">
            {step.title}
          </h3>
          <p className="text-sm text-muted leading-relaxed">
            {step.explanation}
          </p>
          {step.emphasis && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-block px-3 py-1.5 rounded-lg bg-accent/10 border border-accent/20 text-sm font-mono font-semibold text-accent-2"
            >
              {step.emphasis}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Data Structures */}
      <div className="space-y-6">
        {step.dataStructures.map((ds, i) => (
          <motion.div
            key={`${ds.type}-${ds.label}-${i}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            {renderDataStructure(ds, i)}
          </motion.div>
        ))}
      </div>

      {/* Variables */}
      {Object.keys(step.variables).length > 0 && (
        <div className="space-y-2">
          <h4 className="text-xs font-mono text-muted uppercase tracking-wider">
            Variables
          </h4>
          <div className="flex flex-wrap gap-2">
            {Object.entries(step.variables).map(([key, value]) => (
              <motion.div
                key={key}
                layout
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-surface border border-border text-xs font-mono"
              >
                <span className="text-muted">{key}</span>
                <span className="text-muted/50">=</span>
                <motion.span
                  key={`${key}-${value}`}
                  initial={{ color: "rgb(129, 140, 248)" }}
                  animate={{ color: "rgb(232, 234, 237)" }}
                  transition={{ duration: 1 }}
                  className="font-bold"
                >
                  {String(value)}
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
