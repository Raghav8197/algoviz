"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen,
  Eye,
  Lightbulb,
  Brain,
  Code2,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  MessageSquare,
  Zap,
  Target,
  Baby,
  ArrowLeft,
  Terminal,
  CheckCircle2,
} from "lucide-react";
import Link from "next/link";
import dynamic from "next/dynamic";
import confetti from "canvas-confetti";
import { PROBLEMS_BY_SLUG } from "@/data/problems";
import { DIFFICULTY_CONFIG, LANGUAGE_LABELS, MONACO_LANGUAGE_MAP } from "@/types/problem";
import type { Problem, Language, AnimationStep, InteractiveQuestion, DataStructureType, DataStructureState } from "@/types/problem";
import { useAnimationStore } from "@/stores/animationStore";
import { AnimationControls } from "@/components/visualization/AnimationControls";
import { VisualizationPanel } from "@/components/visualization/VisualizationPanel";
import { CodeRunner } from "@/components/visualization/CodeRunner";
import { useUserStore } from "@/store/userStore";

const MonacoEditor = dynamic(() => import("@monaco-editor/react").then(m => m.default), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-64 bg-surface rounded-lg border border-border">
      <div className="text-sm text-muted">Loading editor...</div>
    </div>
  ),
});

type Tab = "understand" | "sandbox" | "visualize" | "code" | "hints" | "eli5";

const ALL_TABS: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "understand", label: "Understand", icon: BookOpen },
  { id: "sandbox", label: "Try It", icon: Terminal },
  { id: "visualize", label: "Visualize", icon: Eye },
  { id: "code", label: "Solution", icon: Code2 },
  { id: "hints", label: "Hints", icon: Lightbulb },
  { id: "eli5", label: "ELI5", icon: Baby },
];

const AVAILABLE_LANGUAGES: Language[] = [
  "python", "javascript", "typescript", "java", "cpp", "go", "rust",
];

function getFallbackQuestions(problem: Problem): InteractiveQuestion[] {
  const time = problem.optimal.complexity.time || "O(N)";
  const space = problem.optimal.complexity.space || "O(1)";
  const category = problem.categories[0] || "Algorithm";
  const pattern = problem.patterns[0] || category;

  const baseQuestions = [
    {
      question: `What is the optimal time complexity to solve the "${problem.title}" problem?`,
      options: ["O(N^2)", time, "O(1)", "O(N log N)"].filter((v, i, a) => a.indexOf(v) === i || v === time),
      correctIndex: 0,
      explanation: `The optimal approach solves this problem in ${time} time.`,
    },
    {
      question: `What is the space complexity of the optimal solution?`,
      options: ["O(N)", "O(N^2)", space, "O(log N)"].filter((v, i, a) => a.indexOf(v) === i || v === space),
      correctIndex: 0,
      explanation: `The space complexity is ${space} because of the memory allocation described in the complexity analysis.`,
    },
    {
      question: `Which technique is primarily used in the optimal approach for "${problem.title}"?`,
      options: ["Brute force iteration", "Randomized guess", pattern, "Recursion without memoization"].filter((v, i, a) => a.indexOf(v) === i || v === pattern),
      correctIndex: 0,
      explanation: `The optimal solution is based on the ${pattern} pattern.`,
    }
  ];

  return baseQuestions.map(q => {
    let targetVal = "";
    if (q.explanation.includes("time")) targetVal = time;
    else if (q.explanation.includes("space")) targetVal = space;
    else targetVal = pattern;

    let idx = q.options.indexOf(targetVal);
    if (idx === -1) {
      q.options.push(targetVal);
      idx = q.options.length - 1;
    }
    return { ...q, correctIndex: idx };
  });
}

function getFallbackAnimationSteps(problem: Problem, isOptimal: boolean): AnimationStep[] {
  const approach = isOptimal ? problem.optimal : problem.bruteForce;
  const complexity = approach.complexity;
  
  let dsType: DataStructureType = 'array';
  const cats = problem.categories.map(c => c.toLowerCase());
  if (cats.some(c => c.includes('string'))) dsType = 'array';
  else if (cats.some(c => c.includes('tree'))) dsType = 'tree';
  else if (cats.some(c => c.includes('list'))) dsType = 'linked-list';
  else if (cats.some(c => c.includes('graph'))) dsType = 'graph';
  else if (cats.some(c => c.includes('map') || c.includes('hash'))) dsType = 'hashmap';
  else if (cats.some(c => c.includes('stack'))) dsType = 'stack';
  else if (cats.some(c => c.includes('queue'))) dsType = 'queue';
  else if (cats.some(c => c.includes('matrix'))) dsType = 'matrix';
  else if (cats.some(c => c.includes('dynamic programming'))) dsType = 'dp-table';

  let dsState: DataStructureState;
  if (dsType === 'tree') {
    dsState = {
      type: 'tree',
      label: 'Binary Tree',
      root: {
        value: 1,
        left: { value: 2 },
        right: { value: 3 }
      }
    };
  } else if (dsType === 'linked-list') {
    dsState = {
      type: 'linked-list',
      label: 'Linked List',
      nodes: [
        { value: 'Head' },
        { value: 'Node 1' },
        { value: 'Tail' }
      ],
      pointers: [{ nodeIndex: 0, label: 'curr', color: 'blue' }]
    };
  } else if (dsType === 'hashmap') {
    dsState = {
      type: 'hashmap',
      label: 'Frequency Map / Cache',
      entries: [
        { key: 'key1', value: 'val1' },
        { key: 'key2', value: 'val2' }
      ]
    };
  } else if (dsType === 'dp-table') {
    dsState = {
      type: 'dp-table',
      label: 'DP Table / Array',
      values: [
        [0, 1, 2],
        [0, 1, 2]
      ],
      highlights: {}
    };
  } else {
    dsState = {
      type: 'array',
      label: 'Input Data / Array',
      values: [1, 2, 3, 4, 5],
      highlights: { 0: 'bg-accent/20' },
      pointers: [{ index: 0, label: 'i', color: 'blue' }]
    };
  }

  return [
    {
      id: 1,
      title: 'Initialize',
      description: `Prepare inputs and variables for the ${isOptimal ? 'optimal' : 'brute force'} approach.`,
      explanation: `We begin by initializing parameters. Time complexity is expected to be ${complexity.time}.`,
      variables: { index: 0, result: 'null', state: 'init' },
      dataStructures: [dsState]
    },
    {
      id: 2,
      title: 'Process Data',
      description: `Iterate and apply ${problem.patterns[0] || 'algorithm logic'}.`,
      explanation: approach.explanation.slice(0, 150) + '...',
      variables: { index: 2, result: 'processing', state: 'active' },
      dataStructures: [{
        ...dsState,
        ...((dsState.type === 'array') ? {
          highlights: { 2: 'bg-emerald-500/20' },
          pointers: [{ index: 2, label: 'i', color: 'green' }]
        } : {})
      } as any]
    },
    {
      id: 3,
      title: 'Compute and Return',
      description: `Return the finalized solution meeting the ${complexity.space} space constraint.`,
      explanation: `Successfully processed all elements. Space complexity used: ${complexity.space}.`,
      variables: { index: 5, result: 'solved', state: 'done' },
      dataStructures: [{
        ...dsState,
        ...((dsState.type === 'array') ? {
          highlights: { 4: 'bg-emerald-500/20' },
          pointers: [{ index: 4, label: 'done', color: 'green' }]
        } : {})
      } as any]
    }
  ];
}

export default function ProblemPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const problem = PROBLEMS_BY_SLUG[slug];

  const [activeTab, setActiveTab] = useState<Tab>("understand");
  const [language, setLanguage] = useState<Language>("python");
  const [revealedHints, setRevealedHints] = useState(0);
  const [showEli5, setShowEli5] = useState(false);

  const { setSteps, currentStepData, mode, setMode } = useAnimationStore();
  const { markProblemComplete, isProblemCompleted, updateStreak } = useUserStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isCompleted = mounted && problem ? isProblemCompleted(problem.id) : false;

  const handleMarkComplete = () => {
    if (problem && !isCompleted) {
      markProblemComplete(problem.id);
      updateStreak();
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#10b981", "#3b82f6", "#8b5cf6"]
      });
    }
  };

  // Set animation steps when mode changes
  useEffect(() => {
    if (problem) {
      const steps = mode === "brute-force" 
        ? (problem.bruteForce.animationSteps?.length ? problem.bruteForce.animationSteps : getFallbackAnimationSteps(problem, false))
        : (problem.optimal.animationSteps?.length ? problem.optimal.animationSteps : getFallbackAnimationSteps(problem, true));
      if (steps) {
        setSteps(steps);
      }
    }
  }, [problem, mode, setSteps]);

  const hasAnimations = true; // Always enable visualization page (with fallbacks if needed)
  const TABS = useMemo(() => {
    if (hasAnimations) return ALL_TABS;
    return ALL_TABS.filter(t => t.id !== "visualize");
  }, [hasAnimations]);

  const currentCode = useMemo(() => {
    if (!problem) return "";
    const approach = mode === "brute-force" ? problem.bruteForce : problem.optimal;
    return approach.code[language]?.code || approach.code.python?.code || "// Solution not available for this language yet";
  }, [problem, mode, language]);

  if (!problem) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-muted">
        <Brain className="w-16 h-16 mb-4 opacity-30" />
        <h2 className="text-xl font-semibold mb-2">Problem Not Found</h2>
        <p className="mb-4">The problem "{slug}" doesn't exist yet.</p>
        <Link href="/problems" className="text-accent-2 hover:underline flex items-center gap-1">
          <ArrowLeft className="w-4 h-4" /> Back to Problems
        </Link>
      </div>
    );
  }

  const diffConfig = DIFFICULTY_CONFIG[problem.difficulty];

  return (
    <div className="relative min-h-screen">
      <div className="bg-grid fixed inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link href="/problems" className="text-xs text-muted hover:text-foreground flex items-center gap-1 mb-3">
            <ArrowLeft className="w-3 h-3" /> All Problems
          </Link>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-bold">{problem.title}</h1>
            <span className={`px-2.5 py-1 rounded text-xs font-medium ${diffConfig.bgColor} ${diffConfig.color} border ${diffConfig.borderColor}`}>
              {diffConfig.label}
            </span>
            {problem.patterns.map((p) => (
              <span key={p} className="px-2 py-0.5 rounded text-xs bg-purple-400/10 text-purple-400 border border-purple-400/20">
                {p}
              </span>
            ))}
            
            <div className="ml-auto">
              {mounted && (
                isCompleted ? (
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
                    <CheckCircle2 className="w-4 h-4" />
                    Completed
                  </div>
                ) : (
                  <button
                    onClick={handleMarkComplete}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-border hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-400 transition-all text-sm font-semibold text-muted"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Complete
                  </button>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex gap-1 mb-6 overflow-x-auto pb-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all
                  ${isActive ? "text-accent-2 bg-accent/10" : "text-muted hover:text-foreground hover:bg-surface-2"}
                `}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {isActive && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent-2 rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {/* ── UNDERSTAND TAB ── */}
            {activeTab === "understand" && (
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Left: Problem description */}
                <div className="space-y-6">
                  <div className="glass-card p-6">
                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-accent-2" />
                      Problem Description
                    </h2>
                    <div className="prose prose-sm prose-invert max-w-none text-sm text-muted leading-relaxed whitespace-pre-line">
                      {problem.description}
                    </div>
                  </div>

                  {/* Examples */}
                  <div className="glass-card p-6">
                    <h3 className="text-base font-semibold mb-4">Examples</h3>
                    <div className="space-y-4">
                      {problem.examples.map((ex, i) => (
                        <div key={i} className="p-4 rounded-lg bg-surface border border-border">
                          <div className="font-mono text-sm space-y-1">
                            <div><span className="text-muted">Input:</span> <span className="text-blue-300">{ex.input}</span></div>
                            <div><span className="text-muted">Output:</span> <span className="text-emerald-300">{ex.output}</span></div>
                            {ex.explanation && (
                              <div className="text-xs text-muted mt-2 pt-2 border-t border-border">{ex.explanation}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Constraints */}
                  <div className="glass-card p-6">
                    <h3 className="text-base font-semibold mb-3">Constraints</h3>
                    <ul className="space-y-1">
                      {problem.constraints.map((c, i) => (
                        <li key={i} className="text-sm text-muted font-mono flex items-start gap-2">
                          <span className="text-accent-2 mt-0.5">•</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right: Core insight + Interactive questions */}
                <div className="space-y-6">
                  {/* Core Insight */}
                  <div className="glass-card p-6 border-accent/20">
                    <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                      <Zap className="w-5 h-5 text-amber-400" />
                      Core Insight
                    </h3>
                    <div className="p-4 rounded-lg bg-amber-400/5 border border-amber-400/20">
                      <p className="text-sm font-semibold text-amber-300 mb-2">{problem.coreInsight.title}</p>
                      <p className="text-sm text-muted">{problem.coreInsight.explanation}</p>
                      {problem.coreInsight.formula && (
                        <div className="mt-3 px-3 py-2 rounded bg-surface font-mono text-sm text-accent-2 border border-border">
                          {problem.coreInsight.formula}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Interactive Questions */}
                  <div className="glass-card p-6">
                    <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5 text-purple-400" />
                      Think Like an Interviewer
                    </h3>
                    <InteractiveQuestions questions={problem.interactiveQuestions?.length ? problem.interactiveQuestions : getFallbackQuestions(problem)} />
                  </div>

                  {/* Interview Tips */}
                  <div className="glass-card p-6">
                    <h3 className="text-base font-semibold mb-3 flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-cyan-400" />
                      Interview Tips
                    </h3>
                    <ul className="space-y-2">
                      {problem.interviewTips.map((tip, i) => (
                        <li key={i} className="text-sm text-muted flex items-start gap-2">
                          <span className="text-cyan-400 shrink-0 mt-0.5">💡</span>
                          {tip}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* ── SANDBOX TAB ── */}
            {activeTab === "sandbox" && (
              <div className="space-y-6">
                <div className="glass-card p-6 border-emerald-400/20">
                  <h2 className="text-lg font-semibold mb-2 flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-emerald-400" />
                    Code Sandbox
                  </h2>
                  <p className="text-sm text-muted mb-4">
                    {problem.playground?.instructions || "Write your solution below and run it against the test cases."}
                  </p>
                  
                  {(() => {
                    let defaultInput = problem.playground?.defaultInput || "";
                    // If defaultInput is not code, try to build a stub from the optimal solution
                    if (!defaultInput.includes("function") && !defaultInput.includes("class") && !defaultInput.includes("def ")) {
                      const optCode = problem.optimal?.code?.javascript?.code || "";
                      const sigMatch = optCode.match(/function\s+[^{]+\{/);
                      if (sigMatch) {
                        defaultInput = `// Write your code here\n${sigMatch[0]}\n  \n}\n`;
                      } else {
                        defaultInput = `// Write your code here\nfunction solve() {\n  \n}\n`;
                      }
                    }
                    const match = defaultInput.match(/function\s+([a-zA-Z0-9_]+)\s*\(/);
                    const functionName = match ? match[1] : "solve";

                    return (
                      <CodeRunner 
                        problemId={problem.id}
                        initialCode={defaultInput} 
                        functionName={functionName}
                        testCases={problem.testCases.map(tc => ({
                          args: tc.input.split("\n").map(arg => {
                            try { return JSON.parse(arg); } catch { return arg; }
                          }), // simple arg parsing
                          expected: (() => { try { return JSON.parse(tc.expectedOutput); } catch { return tc.expectedOutput; } })(),
                          description: tc.description
                        }))}
                      />
                    );
                  })()}
                </div>
              </div>
            )}

            {/* ── VISUALIZE TAB ── */}
            {activeTab === "visualize" && (
              <div className="space-y-6">
                {/* Mode selector */}
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted">Approach:</span>
                  <div className="flex gap-1 p-1 rounded-lg bg-surface border border-border">
                    <button
                      onClick={() => setMode("brute-force")}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        mode === "brute-force"
                          ? "bg-accent/15 text-accent-2 border border-accent/30"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      Brute Force
                    </button>
                    <button
                      onClick={() => setMode("optimal")}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        mode === "optimal"
                          ? "bg-accent/15 text-accent-2 border border-accent/30"
                          : "text-muted hover:text-foreground"
                      }`}
                    >
                      ✨ Optimal
                    </button>
                  </div>
                </div>

                <div className="grid lg:grid-cols-5 gap-6">
                  {/* Visualization - takes 3 cols */}
                  <div className="lg:col-span-3 glass-card p-6">
                    <VisualizationPanel step={currentStepData} />
                    <div className="mt-6 pt-4 border-t border-border">
                      <AnimationControls />
                    </div>
                  </div>

                  {/* Code + Complexity - takes 2 cols */}
                  <div className="lg:col-span-2 space-y-4">
                    {/* Code with line highlighting */}
                    <div className="glass-card overflow-hidden">
                      {/* Language selector */}
                      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border overflow-x-auto">
                        {AVAILABLE_LANGUAGES.map((lang) => {
                          const hasCode = mode === "brute-force"
                            ? !!problem.bruteForce.code[lang]
                            : !!problem.optimal.code[lang];
                          if (!hasCode) return null;
                          return (
                            <button
                              key={lang}
                              onClick={() => setLanguage(lang)}
                              className={`px-3 py-1 rounded text-xs font-medium whitespace-nowrap transition-all ${
                                language === lang
                                  ? "bg-accent/15 text-accent-2 border border-accent/30"
                                  : "text-muted hover:text-foreground"
                              }`}
                            >
                              {LANGUAGE_LABELS[lang]}
                            </button>
                          );
                        })}
                      </div>
                      <div className="h-64">
                        <MonacoEditor
                          height="100%"
                          language={MONACO_LANGUAGE_MAP[language]}
                          value={currentCode}
                          theme="vs-dark"
                          options={{
                            readOnly: true,
                            minimap: { enabled: false },
                            fontSize: 13,
                            lineNumbers: "on",
                            scrollBeyondLastLine: false,
                            padding: { top: 12 },
                            fontFamily: "'JetBrains Mono', monospace",
                            renderLineHighlight: "none",
                            overviewRulerBorder: false,
                            hideCursorInOverviewRuler: true,
                            scrollbar: { vertical: "hidden" },
                          }}
                        />
                      </div>
                    </div>

                    {/* Complexity */}
                    <div className="glass-card p-5">
                      <h4 className="text-sm font-semibold mb-3">Complexity</h4>
                      {(() => {
                        const approach = mode === "brute-force" ? problem.bruteForce : problem.optimal;
                        return (
                          <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 rounded-lg bg-surface border border-border">
                              <span className="text-xs text-muted">Time</span>
                              <span className="font-mono text-sm font-bold text-accent-2">{approach.complexity.time}</span>
                            </div>
                            <div className="text-xs text-muted">{approach.complexity.timeExplanation}</div>
                            <div className="flex items-center justify-between p-3 rounded-lg bg-surface border border-border">
                              <span className="text-xs text-muted">Space</span>
                              <span className="font-mono text-sm font-bold text-emerald-400">{approach.complexity.space}</span>
                            </div>
                            <div className="text-xs text-muted">{approach.complexity.spaceExplanation}</div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>

                {/* Approach explanation */}
                <div className="glass-card p-6">
                  <h3 className="text-base font-semibold mb-3">
                    {mode === "brute-force" ? "Brute Force Approach" : "Optimal Approach"}
                  </h3>
                  <p className="text-sm text-muted whitespace-pre-line leading-relaxed">
                    {mode === "brute-force" ? problem.bruteForce.explanation : problem.optimal.explanation}
                  </p>
                </div>
              </div>
            )}

            {/* ── CODE TAB ── */}
            {activeTab === "code" && (
              <div className="space-y-6">
                {/* Mode + Language selection */}
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex gap-1 p-1 rounded-lg bg-surface border border-border">
                    <button
                      onClick={() => setMode("brute-force")}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        mode === "brute-force" ? "bg-accent/15 text-accent-2" : "text-muted hover:text-foreground"
                      }`}
                    >
                      Brute Force
                    </button>
                    <button
                      onClick={() => setMode("optimal")}
                      className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                        mode === "optimal" ? "bg-accent/15 text-accent-2" : "text-muted hover:text-foreground"
                      }`}
                    >
                      ✨ Optimal
                    </button>
                  </div>

                  <div className="flex gap-1 flex-wrap">
                    {AVAILABLE_LANGUAGES.map((lang) => {
                      const approach = mode === "brute-force" ? problem.bruteForce : problem.optimal;
                      if (!approach.code[lang]) return null;
                      return (
                        <button
                          key={lang}
                          onClick={() => setLanguage(lang)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                            language === lang
                              ? "bg-accent/15 text-accent-2 border border-accent/30"
                              : "text-muted hover:text-foreground border border-transparent"
                          }`}
                        >
                          {LANGUAGE_LABELS[lang]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Full-height code editor */}
                <div className="glass-card overflow-hidden">
                  <div className="h-[500px]">
                    <MonacoEditor
                      height="100%"
                      language={MONACO_LANGUAGE_MAP[language]}
                      value={currentCode}
                      theme="vs-dark"
                      options={{
                        readOnly: true,
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: "on",
                        scrollBeyondLastLine: false,
                        padding: { top: 16, bottom: 16 },
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    />
                  </div>
                </div>

                {/* Complexity & Edge Cases */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass-card p-6">
                    <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
                      <AlertTriangle className="w-5 h-5 text-amber-400" />
                      Common Mistakes
                    </h3>
                    <ul className="space-y-2">
                      {problem.commonMistakes.map((m, i) => (
                        <li key={i} className="text-sm text-muted flex items-start gap-2">
                          <span className="text-amber-400 shrink-0">⚠️</span>
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="glass-card p-6">
                    <h3 className="text-base font-semibold mb-4">Edge Cases</h3>
                    <div className="space-y-3">
                      {problem.edgeCases.map((ec, i) => (
                        <div key={i} className="p-3 rounded-lg bg-surface border border-border">
                          <div className="font-mono text-xs text-blue-300 mb-1">{ec.input} → {ec.output}</div>
                          <div className="text-xs text-muted">{ec.explanation}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Follow-up Questions */}
                <div className="glass-card p-6">
                  <h3 className="text-base font-semibold mb-4">Follow-Up Interview Questions</h3>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {problem.followUpQuestions.map((q, i) => (
                      <div key={i} className="p-3 rounded-lg bg-surface border border-border text-sm text-muted flex items-start gap-2">
                        <span className="text-accent-2 shrink-0">Q{i + 1}.</span>
                        {q}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── HINTS TAB ── */}
            {activeTab === "hints" && (
              <div className="max-w-2xl space-y-4">
                <p className="text-sm text-muted mb-6">
                  Try solving the problem yourself first! Reveal hints progressively if you get stuck.
                </p>
                {problem.hints.map((hint, i) => (
                  <div key={i}>
                    {i < revealedHints ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="glass-card p-5"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <Lightbulb className="w-4 h-4 text-amber-400" />
                          <span className="text-xs font-semibold text-amber-400">Hint {i + 1}</span>
                        </div>
                        <p className="text-sm text-muted">{hint}</p>
                      </motion.div>
                    ) : i === revealedHints ? (
                      <button
                        onClick={() => setRevealedHints(revealedHints + 1)}
                        className="w-full p-5 rounded-xl border-2 border-dashed border-border text-sm text-muted hover:border-accent/30 hover:text-accent-2 transition-all flex items-center justify-center gap-2"
                      >
                        <Lightbulb className="w-4 h-4" />
                        Reveal Hint {i + 1}
                        {i === problem.hints.length - 1 && " (Final Hint)"}
                      </button>
                    ) : (
                      <div className="w-full p-5 rounded-xl border-2 border-dashed border-border/50 text-sm text-muted/30 text-center">
                        Hint {i + 1} — reveal previous hints first
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* ── ELI5 TAB ── */}
            {activeTab === "eli5" && (
              <div className="max-w-2xl space-y-6">
                <div className="glass-card p-6 border-purple-400/20">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Baby className="w-5 h-5 text-purple-400" />
                    🧠 Explain Like I&apos;m Five
                  </h3>
                  <div className="p-5 rounded-lg bg-purple-400/5 border border-purple-400/20 text-sm leading-relaxed whitespace-pre-line">
                    {problem.eli5.analogy}
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-base font-semibold mb-3">Simple Explanation</h3>
                  <p className="text-sm text-muted leading-relaxed">{problem.eli5.simpleExplanation}</p>
                </div>

                <div className="glass-card p-6">
                  <h3 className="text-base font-semibold mb-4">Step by Step</h3>
                  <div className="space-y-3">
                    {problem.eli5.steps.map((step, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="shrink-0 w-7 h-7 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-xs font-bold text-accent-2">
                          {i + 1}
                        </div>
                        <p className="text-sm text-muted pt-1">{step}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── Interactive Questions Component ──
function InteractiveQuestions({ questions }: { questions: Problem["interactiveQuestions"] }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  if (questions.length === 0) return null;

  const q = questions[currentQ];

  return (
    <div className="space-y-4">
      <p className="text-sm font-medium">{q.question}</p>
      <div className="space-y-2">
        {q.options.map((opt, i) => {
          const isSelected = selected === i;
          const isCorrect = i === q.correctIndex;
          const showResult = selected !== null;

          return (
            <button
              key={i}
              onClick={() => {
                if (selected !== null) return;
                setSelected(i);
                setShowExplanation(true);
              }}
              className={`w-full text-left p-3 rounded-lg border text-sm transition-all ${
                showResult && isCorrect
                  ? "border-emerald-400 bg-emerald-400/10 text-emerald-300"
                  : showResult && isSelected && !isCorrect
                    ? "border-rose-400 bg-rose-400/10 text-rose-300"
                    : "border-border bg-surface text-muted hover:border-border-2 hover:text-foreground"
              }`}
              disabled={selected !== null}
            >
              <span className="font-medium mr-2 text-muted">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
              {showResult && isCorrect && " ✓"}
              {showResult && isSelected && !isCorrect && " ✗"}
            </button>
          );
        })}
      </div>

      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-3 rounded-lg bg-accent/5 border border-accent/20 text-sm text-muted"
        >
          {q.explanation}
        </motion.div>
      )}

      {showExplanation && currentQ < questions.length - 1 && (
        <button
          onClick={() => {
            setCurrentQ(currentQ + 1);
            setSelected(null);
            setShowExplanation(false);
          }}
          className="text-sm text-accent-2 hover:underline flex items-center gap-1"
        >
          Next question <ChevronRight className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}
