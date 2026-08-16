"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Route,
  CheckCircle2,
  Circle,
  ArrowRight,
  GraduationCap,
  Rocket,
  Trophy,
  Network,
  Cpu,
  Layers
} from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { PROBLEMS } from "@/data/problems";

interface PathItem {
  title: string;
  slug?: string;
  available: boolean;
}

interface LearningPath {
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  items: PathItem[];
}

// We'll dynamically generate the paths from PROBLEMS array based on predefined categories
const generatePaths = (): LearningPath[] => {
  const seenSlugs = new Set<string>();
  
  const getProblemsByPatterns = (patterns: string[]) => {
    const matched = PROBLEMS.filter(p => p.patterns.some(pat => patterns.includes(pat)) && !seenSlugs.has(p.slug));
    matched.forEach(p => seenSlugs.add(p.slug));
    return matched.map(p => ({ title: p.title, slug: p.slug, available: true }));
  };

  return [
    {
      title: "Beginner Foundations",
      description: "Master the essential data structures and techniques like Arrays, Hash Maps, and Two Pointers.",
      icon: GraduationCap,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      items: getProblemsByPatterns(["Arrays", "Hash Map", "String", "Two Pointers"]).slice(0, 25), // Show first 25
    },
    {
      title: "Intermediate Patterns",
      description: "Level up with Sliding Window, Stack, Intervals, and Linked Lists.",
      icon: Rocket,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      items: getProblemsByPatterns(["Sliding Window", "Stack", "Intervals", "Linked List"]).slice(0, 25),
    },
    {
      title: "Advanced Data Structures",
      description: "Tackle Trees, Graphs, Heaps, and Tries to ace the toughest interviews.",
      icon: Network,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      items: getProblemsByPatterns(["Trees", "Graphs", "Heap", "Heap / Priority Queue", "Tries", "Binary Search"]).slice(0, 35),
    },
    {
      title: "Algorithmic Paradigms",
      description: "Master Dynamic Programming, Greedy, Backtracking, and Math.",
      icon: Cpu,
      color: "text-rose-400",
      bgColor: "bg-rose-400/10",
      items: getProblemsByPatterns(["Dynamic Programming", "Greedy", "Backtracking", "Math", "Bit Manipulation"]).slice(0, 35),
    }
  ];
};

const PATHS: LearningPath[] = generatePaths();

export default function PathsPage() {
  const { completedProblems } = useUserStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen">
      <div className="bg-grid fixed inset-0 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Route className="w-8 h-8 text-accent-2" />
            Learning Paths
          </h1>
          <p className="text-muted mb-10">
            Follow a structured progression from beginner to advanced. Each path builds on the previous one.
          </p>
        </motion.div>

        <div className="space-y-8">
          {PATHS.map((path, pathIdx) => {
            const Icon = path.icon;
            const availableCount = path.items.filter((i) => i.available).length;

            return (
              <motion.div
                key={path.title}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: pathIdx * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl ${path.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${path.color}`} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold">{path.title}</h2>
                    <p className="text-sm text-muted">{path.description}</p>
                  </div>
                  <div className="ml-auto text-right">
                    <div className="text-sm font-semibold">
                      {mounted ? path.items.filter(i => i.slug && completedProblems.includes(i.slug)).length : 0}/{availableCount}
                    </div>
                    <div className="text-xs text-muted">completed</div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-1.5 rounded-full bg-surface-2 mb-4">
                  <div
                    className={`h-full rounded-full ${path.color.replace("text-", "bg-")} transition-all`}
                    style={{ width: mounted ? `${(path.items.filter(i => i.slug && completedProblems.includes(i.slug)).length / availableCount || 0) * 100}%` : '0%' }}
                  />
                </div>

                {/* Items */}
                <div className="space-y-1">
                  {path.items.map((item, i) => {
                    const isCompleted = mounted && item.slug ? completedProblems.includes(item.slug) : false;
                    
                    return (
                      <div key={i} className="flex items-center gap-3">
                        {isCompleted ? (
                          <CheckCircle2 className={`w-4 h-4 ${path.color} shrink-0`} />
                        ) : item.available ? (
                          <Circle className={`w-4 h-4 ${path.color} shrink-0`} />
                        ) : (
                          <Circle className="w-4 h-4 text-border-2 shrink-0" />
                        )}
                        {item.available ? (
                        <Link
                          href={`/problems/${item.slug}`}
                          className="flex-1 flex items-center justify-between py-2 text-sm hover:text-accent-2 transition-colors group"
                        >
                          <span>{item.title}</span>
                          <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                      ) : (
                        <span className="flex-1 py-2 text-sm text-muted/50">
                          {item.title}
                          <span className="ml-2 text-xs text-muted/30">Coming soon</span>
                        </span>
                      )}
                    </div>
                  )})}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
