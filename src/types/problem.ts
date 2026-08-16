// ============================================================
// AlgoViz Problem Data Model
// Every coding problem is represented as a structured object
// that drives the UI, animations, and learning experience.
// ============================================================

export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard' | 'expert';

export type Language =
  | 'python'
  | 'javascript'
  | 'typescript'
  | 'java'
  | 'cpp'
  | 'c'
  | 'csharp'
  | 'go'
  | 'rust'
  | 'kotlin'
  | 'swift'
  | 'php'
  | 'ruby';

export const LANGUAGE_LABELS: Record<Language, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  java: 'Java',
  cpp: 'C++',
  c: 'C',
  csharp: 'C#',
  go: 'Go',
  rust: 'Rust',
  kotlin: 'Kotlin',
  swift: 'Swift',
  php: 'PHP',
  ruby: 'Ruby',
};

export const MONACO_LANGUAGE_MAP: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
  typescript: 'typescript',
  java: 'java',
  cpp: 'cpp',
  c: 'c',
  csharp: 'csharp',
  go: 'go',
  rust: 'rust',
  kotlin: 'kotlin',
  swift: 'swift',
  php: 'php',
  ruby: 'ruby',
};

// ---- Animation State Types ----

export type DataStructureType =
  | 'array'
  | 'hashmap'
  | 'set'
  | 'stack'
  | 'queue'
  | 'linked-list'
  | 'tree'
  | 'graph'
  | 'dp-table'
  | 'matrix';

export interface ArrayState {
  type: 'array';
  label: string;
  values: (string | number)[];
  highlights: Record<number, string>; // index -> color class
  pointers: { index: number; label: string; color: string }[];
  annotations?: Record<number, string>; // index -> annotation text
}

export interface HashMapState {
  type: 'hashmap';
  label: string;
  entries: { key: string; value: string; highlight?: string }[];
  lookingUp?: string; // key being looked up
  found?: boolean;
}

export interface SetState {
  type: 'set';
  label: string;
  values: string[];
  lookingUp?: string;
  found?: boolean;
  highlight?: string;
}

export interface StackState {
  type: 'stack';
  label: string;
  values: string[];
  pushing?: string;
  popping?: boolean;
  topHighlight?: string;
}

export interface QueueState {
  type: 'queue';
  label: string;
  values: string[];
  enqueueing?: string;
  dequeueing?: boolean;
}

export interface LinkedListNodeState {
  value: string | number;
  highlight?: string;
  pointer?: string;
}

export interface LinkedListState {
  type: 'linked-list';
  label: string;
  nodes: LinkedListNodeState[];
  pointers: { nodeIndex: number; label: string; color: string }[];
}

export interface TreeNodeState {
  value: string | number;
  highlight?: string;
  left?: TreeNodeState | null;
  right?: TreeNodeState | null;
}

export interface TreeState {
  type: 'tree';
  label: string;
  root: TreeNodeState | null;
  highlightedPath?: number[];
}

export interface GraphState {
  type: 'graph';
  label: string;
  nodes: { id: string; label: string; highlight?: string; x?: number; y?: number }[];
  edges: { from: string; to: string; weight?: number; highlight?: string }[];
  visited?: string[];
  queue?: string[];
  stack?: string[];
}

export interface DPTableState {
  type: 'dp-table';
  label: string;
  headers?: string[];
  rowHeaders?: string[];
  values: (string | number)[][];
  highlights: Record<string, string>; // "row,col" -> color
  currentCell?: { row: number; col: number };
  arrows?: { from: { row: number; col: number }; to: { row: number; col: number } }[];
}

export interface MatrixState {
  type: 'matrix';
  label: string;
  values: (string | number)[][];
  highlights: Record<string, string>; // "row,col" -> color
  pointers: { row: number; col: number; label: string; color: string }[];
}

export type DataStructureState =
  | ArrayState
  | HashMapState
  | SetState
  | StackState
  | QueueState
  | LinkedListState
  | TreeState
  | GraphState
  | DPTableState
  | MatrixState;

export interface AnimationStep {
  id: number;
  title: string;
  description: string;
  codeLineHighlight?: number | number[];
  variables: Record<string, string | number | boolean | null>;
  dataStructures: DataStructureState[];
  explanation: string;
  emphasis?: string; // key insight to emphasize
  transition?: 'smooth' | 'instant';
}

// ---- Problem Types ----

export interface Example {
  input: string;
  output: string;
  explanation?: string;
}

export interface InteractiveQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Complexity {
  time: string;
  space: string;
  timeExplanation: string;
  spaceExplanation: string;
}

export interface CodeSolution {
  code: string;
  lineComments?: Record<number, string>; // line number -> comment
}

export interface EdgeCase {
  input: string;
  output: string;
  explanation: string;
}

export interface TestCase {
  input: string;
  expectedOutput: string;
  description?: string;
}

export interface PlaygroundConfig {
  type: 'array-input' | 'string-input' | 'custom';
  defaultInput?: string;
  instructions: string;
}

export interface Problem {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  categories: string[];
  patterns: string[];
  companies: string[];

  // Section 1: Understand the Problem
  description: string;
  constraints: string[];
  examples: Example[];

  // Section 2: Try It Yourself
  playground: PlaygroundConfig;

  // Section 3-4: Hints & Guided Learning
  hints: string[];
  interactiveQuestions: InteractiveQuestion[];

  // Section 5: Core Insight
  coreInsight: {
    title: string;
    explanation: string;
    formula?: string;
  };

  bruteForce: {
    explanation: string;
    complexity: Complexity;
    animationSteps?: AnimationStep[];
    code: Partial<Record<Language, CodeSolution>>;
  };

  optimal: {
    explanation: string;
    complexity: Complexity;
    animationSteps?: AnimationStep[];
    code: Partial<Record<Language, CodeSolution>>;
  };

  // ELI5 Mode
  eli5: {
    analogy: string;
    simpleExplanation: string;
    steps: string[];
  };

  // Meta
  edgeCases: EdgeCase[];
  commonMistakes: string[];
  interviewTips: string[];
  followUpQuestions: string[];
  relatedProblems: string[];
  prerequisites: string[];
  testCases: TestCase[];
}

// ---- UI State Types ----

export interface AnimationState {
  currentStep: number;
  totalSteps: number;
  isPlaying: boolean;
  speed: number; // 0.25, 0.5, 1, 1.5, 2
  mode: 'brute-force' | 'optimal';
}

export interface ProblemFilter {
  difficulty?: Difficulty[];
  categories?: string[];
  patterns?: string[];
  companies?: string[];
  search?: string;
}

// ---- Categories & Patterns ----

export const CATEGORIES = [
  'Arrays',
  'Strings',
  'Hash Maps',
  'Sets',
  'Two Pointers',
  'Sliding Window',
  'Stack',
  'Queue',
  'Linked Lists',
  'Binary Search',
  'Trees',
  'Binary Search Trees',
  'Heaps',
  'Graphs',
  'BFS',
  'DFS',
  'Backtracking',
  'Recursion',
  'Dynamic Programming',
  'Greedy',
  'Sorting',
  'Searching',
  'Bit Manipulation',
  'Intervals',
  'Prefix Sum',
  'Tries',
  'Union Find',
  'Topological Sort',
  'Math',
] as const;

export const PATTERNS = [
  'Two Pointers',
  'Sliding Window',
  'Hash Map',
  'Binary Search',
  'BFS',
  'DFS',
  'Backtracking',
  'Dynamic Programming',
  'Greedy',
  'Prefix Sum',
  'Monotonic Stack',
  'Heap / Priority Queue',
  'Union Find',
  'Topological Sort',
  'Divide and Conquer',
  'Recursion',
  'Stack',
  'Frequency Counter',
] as const;

export const DIFFICULTY_CONFIG: Record<Difficulty, { label: string; color: string; bgColor: string; borderColor: string }> = {
  beginner: { label: 'Beginner', color: 'text-sky-400', bgColor: 'bg-sky-400/10', borderColor: 'border-sky-400/30' },
  easy: { label: 'Easy', color: 'text-emerald-400', bgColor: 'bg-emerald-400/10', borderColor: 'border-emerald-400/30' },
  medium: { label: 'Medium', color: 'text-amber-400', bgColor: 'bg-amber-400/10', borderColor: 'border-amber-400/30' },
  hard: { label: 'Hard', color: 'text-rose-400', bgColor: 'bg-rose-400/10', borderColor: 'border-rose-400/30' },
  expert: { label: 'Expert', color: 'text-purple-400', bgColor: 'bg-purple-400/10', borderColor: 'border-purple-400/30' },
};
