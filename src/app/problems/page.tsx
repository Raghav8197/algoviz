"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  ChevronDown,
  ArrowRight,
  Building2,
  Tag,
  Brain,
} from "lucide-react";
import {
  PROBLEMS,
  ALL_CATEGORIES,
  ALL_PATTERNS,
  filterProblems,
} from "@/data/problems";
import { DIFFICULTY_CONFIG, type Difficulty } from "@/types/problem";

const DIFFICULTY_ORDER: Difficulty[] = [
  "beginner",
  "easy",
  "medium",
  "hard",
  "expert",
];

export default function ProblemsPage() {
  const [search, setSearch] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPatterns, setSelectedPatterns] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(
    () =>
      filterProblems(PROBLEMS, {
        search,
        difficulty: selectedDifficulty,
        categories: selectedCategories,
        patterns: selectedPatterns,
      }),
    [search, selectedDifficulty, selectedCategories, selectedPatterns]
  );

  const toggleFilter = (
    list: string[],
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    val: string
  ) => {
    setList((prev) =>
      prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]
    );
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedDifficulty([]);
    setSelectedCategories([]);
    setSelectedPatterns([]);
  };

  const hasFilters =
    search ||
    selectedDifficulty.length ||
    selectedCategories.length ||
    selectedPatterns.length;

  return (
    <div className="relative min-h-screen">
      <div className="bg-grid fixed inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-2">Problem Explorer</h1>
          <p className="text-muted">
            {PROBLEMS.length} problems with interactive visual explanations
          </p>
        </motion.div>

        {/* Search & Filters */}
        <div className="space-y-4 mb-8">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted" />
              <input
                type="text"
                placeholder="Search problems... (e.g., 'two sum', 'sliding window', 'easy array')"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-surface border border-border text-sm focus:outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/20 transition-all placeholder:text-muted/50"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${
                showFilters
                  ? "bg-accent/10 border-accent/30 text-accent-2"
                  : "bg-surface border-border text-muted hover:text-foreground"
              }`}
            >
              <Filter className="w-4 h-4" />
              Filters
              {hasFilters && (
                <span className="px-1.5 py-0.5 rounded-md bg-accent text-white text-xs">
                  {selectedDifficulty.length +
                    selectedCategories.length +
                    selectedPatterns.length}
                </span>
              )}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
              />
            </button>
          </div>

          {/* Filter panels */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="glass-card p-5 space-y-4"
            >
              {/* Difficulty */}
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                  Difficulty
                </h3>
                <div className="flex flex-wrap gap-2">
                  {DIFFICULTY_ORDER.map((d) => {
                    const config = DIFFICULTY_CONFIG[d];
                    const selected = selectedDifficulty.includes(d);
                    return (
                      <button
                        key={d}
                        onClick={() =>
                          toggleFilter(
                            selectedDifficulty,
                            setSelectedDifficulty,
                            d
                          )
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          selected
                            ? `${config.bgColor} ${config.color} ${config.borderColor}`
                            : "bg-surface border-border text-muted hover:border-border-2"
                        }`}
                      >
                        {config.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Categories */}
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                  Category
                </h3>
                <div className="flex flex-wrap gap-2">
                  {ALL_CATEGORIES.map((cat) => {
                    const selected = selectedCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        onClick={() =>
                          toggleFilter(
                            selectedCategories,
                            setSelectedCategories,
                            cat
                          )
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          selected
                            ? "bg-accent/10 text-accent-2 border-accent/30"
                            : "bg-surface border-border text-muted hover:border-border-2"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Patterns */}
              <div>
                <h3 className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">
                  Pattern
                </h3>
                <div className="flex flex-wrap gap-2">
                  {ALL_PATTERNS.map((pat) => {
                    const selected = selectedPatterns.includes(pat);
                    return (
                      <button
                        key={pat}
                        onClick={() =>
                          toggleFilter(
                            selectedPatterns,
                            setSelectedPatterns,
                            pat
                          )
                        }
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          selected
                            ? "bg-purple-400/10 text-purple-400 border-purple-400/30"
                            : "bg-surface border-border text-muted hover:border-border-2"
                        }`}
                      >
                        {pat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {hasFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-muted hover:text-foreground transition-colors"
                >
                  Clear all filters
                </button>
              )}
            </motion.div>
          )}
        </div>

        {/* Problem Grid */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted">
              <Brain className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="text-lg font-medium mb-1">No problems found</p>
              <p className="text-sm">Try adjusting your search or filters</p>
            </div>
          ) : (
            filtered.map((problem, i) => {
              const diffConfig = DIFFICULTY_CONFIG[problem.difficulty];
              return (
                <motion.div
                  key={problem.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={`/problems/${problem.slug}`}
                    className="group block glass-card p-5 hover:border-accent/30 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-2">
                          <h2 className="text-base font-semibold group-hover:text-accent-2 transition-colors truncate">
                            {problem.title}
                          </h2>
                          <span
                            className={`shrink-0 px-2 py-0.5 rounded text-xs font-medium ${diffConfig.bgColor} ${diffConfig.color} border ${diffConfig.borderColor}`}
                          >
                            {diffConfig.label}
                          </span>
                        </div>

                        <p className="text-sm text-muted line-clamp-1 mb-3">
                          {problem.description
                            .replace(/`/g, "")
                            .replace(/\*\*/g, "")
                            .substring(0, 120)}
                          ...
                        </p>

                        <div className="flex items-center gap-4 text-xs text-muted">
                          <div className="flex items-center gap-1.5">
                            <Tag className="w-3 h-3" />
                            {problem.categories.slice(0, 3).join(", ")}
                          </div>
                          {problem.patterns.length > 0 && (
                            <div className="flex items-center gap-1.5">
                              <Brain className="w-3 h-3" />
                              {problem.patterns.slice(0, 2).join(", ")}
                            </div>
                          )}
                          {problem.companies.length > 0 && (
                            <div className="hidden sm:flex items-center gap-1.5">
                              <Building2 className="w-3 h-3" />
                              {problem.companies.slice(0, 3).join(", ")}
                            </div>
                          )}
                        </div>
                      </div>

                      <ArrowRight className="w-5 h-5 text-muted group-hover:text-accent-2 group-hover:translate-x-1 transition-all shrink-0 mt-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
