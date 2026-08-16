"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Brain,
  Layers,
  Search as SearchIcon,
  GitBranch,
  Network,
  Binary,
  Hash,
  ArrowLeftRight,
  Maximize2,
  BarChart3,
  Boxes,
} from "lucide-react";
import { ALL_PATTERNS, PROBLEMS } from "@/data/problems";

const PATTERN_DETAILS: Record<string, { icon: React.ElementType; description: string; clues: string[]; color: string }> = {
  "Hash Map": {
    icon: Hash,
    description: "Use a dictionary/map to store and look up values in O(1). Perfect for counting, grouping, or finding complements.",
    clues: ["Need fast lookup", "Finding pairs/complements", "Counting frequencies", "Grouping elements"],
    color: "text-emerald-400",
  },
  "Two Pointers": {
    icon: ArrowLeftRight,
    description: "Use two pointers moving toward each other or in the same direction to process sorted/paired data efficiently.",
    clues: ["Sorted array", "Finding pairs", "Comparing from both ends", "In-place operations"],
    color: "text-blue-400",
  },
  "Sliding Window": {
    icon: Maximize2,
    description: "Maintain a window of elements that expands/shrinks as you scan. Great for contiguous subarray/substring problems.",
    clues: ["Contiguous subarray/substring", "Maximum/minimum with constraint", "Fixed or variable window size"],
    color: "text-amber-400",
  },
  "Stack": {
    icon: Layers,
    description: "LIFO structure for matching, nesting, and nearest-previous/next problems.",
    clues: ["Matching brackets/parentheses", "Nested structures", "Nearest smaller/greater element", "Monotonic problems"],
    color: "text-purple-400",
  },
  "Binary Search": {
    icon: SearchIcon,
    description: "Divide search space in half each step. Works on sorted data or when you can binary search on the answer.",
    clues: ["Sorted array", "Finding boundary", "Minimize/maximize answer", "Search space reduction"],
    color: "text-cyan-400",
  },
  "BFS": {
    icon: Network,
    description: "Level-by-level graph/tree traversal using a queue. Best for shortest path in unweighted graphs.",
    clues: ["Shortest path (unweighted)", "Level-order traversal", "Spreading from source", "Minimum steps"],
    color: "text-rose-400",
  },
  "DFS": {
    icon: GitBranch,
    description: "Depth-first exploration of graphs/trees using recursion or a stack. Great for connectivity and path finding.",
    clues: ["Connected components", "Path existence", "Tree traversal", "Exhaustive search"],
    color: "text-orange-400",
  },
  "Dynamic Programming": {
    icon: BarChart3,
    description: "Break problem into overlapping subproblems. Store results to avoid recomputation. Bottom-up or top-down.",
    clues: ["Optimal substructure", "Overlapping subproblems", "Counting ways", "Min/max optimization"],
    color: "text-pink-400",
  },
  "Frequency Counter": {
    icon: Boxes,
    description: "Count occurrences of elements to compare distributions, find duplicates, or validate properties.",
    clues: ["Anagram checking", "Duplicate detection", "Character/element counting", "Distribution comparison"],
    color: "text-teal-400",
  },
  "Greedy": {
    icon: Binary,
    description: "Make the locally optimal choice at each step. Works when local optimality leads to global optimality.",
    clues: ["Interval scheduling", "Activity selection", "Making change", "Huffman coding"],
    color: "text-lime-400",
  },
};

export default function PatternsPage() {
  return (
    <div className="relative min-h-screen">
      <div className="bg-grid fixed inset-0 pointer-events-none" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Brain className="w-8 h-8 text-accent-2" />
            Algorithm Patterns
          </h1>
          <p className="text-muted mb-8">
            Recognizing patterns is the key to solving new problems. Learn the core patterns that appear in 90% of coding interviews.
          </p>
        </motion.div>

        <div className="space-y-4">
          {ALL_PATTERNS.map((pattern, i) => {
            const details = PATTERN_DETAILS[pattern];
            const problemCount = PROBLEMS.filter((p) => p.patterns.includes(pattern)).length;
            const Icon = details?.icon || Brain;

            return (
              <motion.div
                key={pattern}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-6 hover:border-accent/30 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className={`shrink-0 w-10 h-10 rounded-lg bg-surface-2 flex items-center justify-center ${details?.color || "text-accent-2"}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h2 className="text-base font-semibold">{pattern}</h2>
                      <span className="text-xs text-muted px-2 py-0.5 rounded bg-surface-2">
                        {problemCount} {problemCount === 1 ? "problem" : "problems"}
                      </span>
                    </div>
                    {details && (
                      <>
                        <p className="text-sm text-muted mb-3">{details.description}</p>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-xs text-muted font-medium">When to use:</span>
                          {details.clues.map((clue) => (
                            <span key={clue} className="text-xs px-2 py-0.5 rounded bg-surface-2 text-muted border border-border">
                              {clue}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                  <Link
                    href={`/problems?pattern=${encodeURIComponent(pattern)}`}
                    className="shrink-0 flex items-center gap-1 text-xs text-accent-2 hover:underline"
                  >
                    View problems <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
