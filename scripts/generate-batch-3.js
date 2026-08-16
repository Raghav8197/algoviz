const fs = require('fs');
const path = require('path');

const problems = [
  // Two Pointers & Arrays
  { id: "trapping-rain-water", title: "Trapping Rain Water", diff: "hard", pat: "Two Pointers" },
  { id: "3sum-closest", title: "3Sum Closest", diff: "medium", pat: "Two Pointers" },
  { id: "next-permutation", title: "Next Permutation", diff: "medium", pat: "Arrays" },
  { id: "jump-game", title: "Jump Game", diff: "medium", pat: "Greedy" },
  { id: "jump-game-ii", title: "Jump Game II", diff: "medium", pat: "Greedy" },
  { id: "insert-interval", title: "Insert Interval", diff: "medium", pat: "Intervals" },
  { id: "non-overlapping-intervals", title: "Non-overlapping Intervals", diff: "medium", pat: "Intervals" },
  { id: "meeting-rooms", title: "Meeting Rooms", diff: "easy", pat: "Intervals" },
  { id: "meeting-rooms-ii", title: "Meeting Rooms II", diff: "medium", pat: "Intervals" },
  { id: "spiral-matrix", title: "Spiral Matrix", diff: "medium", pat: "Matrix" },

  // Linked Lists
  { id: "merge-k-sorted-lists", title: "Merge k Sorted Lists", diff: "hard", pat: "Linked List" },
  { id: "linked-list-cycle", title: "Linked List Cycle", diff: "easy", pat: "Linked List" },
  { id: "linked-list-cycle-ii", title: "Linked List Cycle II", diff: "medium", pat: "Linked List" },
  { id: "copy-list-with-random-pointer", title: "Copy List with Random Pointer", diff: "medium", pat: "Linked List" },
  { id: "add-two-numbers", title: "Add Two Numbers", diff: "medium", pat: "Linked List" },
  { id: "lru-cache", title: "LRU Cache", diff: "medium", pat: "Design" },

  // Trees
  { id: "invert-binary-tree", title: "Invert Binary Tree", diff: "easy", pat: "Trees" },
  { id: "same-tree", title: "Same Tree", diff: "easy", pat: "Trees" },
  { id: "subtree-of-another-tree", title: "Subtree of Another Tree", diff: "easy", pat: "Trees" },
  { id: "lowest-common-ancestor-of-a-binary-search-tree", title: "Lowest Common Ancestor of a BST", diff: "medium", pat: "Trees" },
  { id: "lowest-common-ancestor-of-a-binary-tree", title: "Lowest Common Ancestor of a Binary Tree", diff: "medium", pat: "Trees" },
  { id: "binary-tree-right-side-view", title: "Binary Tree Right Side View", diff: "medium", pat: "BFS" },
  { id: "construct-binary-tree-from-preorder-and-inorder-traversal", title: "Construct Binary Tree from Preorder and Inorder Traversal", diff: "medium", pat: "Trees" },
  { id: "validate-binary-search-tree", title: "Validate Binary Search Tree", diff: "medium", pat: "Trees" },
  { id: "kth-smallest-element-in-a-bst", title: "Kth Smallest Element in a BST", diff: "medium", pat: "Trees" },
  { id: "serialize-and-deserialize-binary-tree", title: "Serialize and Deserialize Binary Tree", diff: "hard", pat: "Trees" },

  // Backtracking
  { id: "subsets", title: "Subsets", diff: "medium", pat: "Backtracking" },
  { id: "subsets-ii", title: "Subsets II", diff: "medium", pat: "Backtracking" },
  { id: "permutations", title: "Permutations", diff: "medium", pat: "Backtracking" },
  { id: "combinations", title: "Combinations", diff: "medium", pat: "Backtracking" },
  { id: "word-search", title: "Word Search", diff: "medium", pat: "Backtracking" },
  { id: "letter-combinations-of-a-phone-number", title: "Letter Combinations of a Phone Number", diff: "medium", pat: "Backtracking" },

  // Tries
  { id: "implement-trie-prefix-tree", title: "Implement Trie (Prefix Tree)", diff: "medium", pat: "Tries" },
  { id: "design-add-and-search-words-data-structure", title: "Design Add and Search Words Data Structure", diff: "medium", pat: "Tries" },
  { id: "word-search-ii", title: "Word Search II", diff: "hard", pat: "Tries" },

  // Graphs
  { id: "max-area-of-island", title: "Max Area of Island", diff: "medium", pat: "Graphs" },
  { id: "pacific-atlantic-water-flow", title: "Pacific Atlantic Water Flow", diff: "medium", pat: "Graphs" },
  { id: "surrounded-regions", title: "Surrounded Regions", diff: "medium", pat: "Graphs" },
  { id: "course-schedule", title: "Course Schedule", diff: "medium", pat: "Graphs" },
  { id: "course-schedule-ii", title: "Course Schedule II", diff: "medium", pat: "Graphs" },
  { id: "redundant-connection", title: "Redundant Connection", diff: "medium", pat: "Graphs" },
  { id: "word-ladder", title: "Word Ladder", diff: "hard", pat: "Graphs" },

  // Advanced Graphs
  { id: "network-delay-time", title: "Network Delay Time", diff: "medium", pat: "Graphs" },
  { id: "cheapest-flights-within-k-stops", title: "Cheapest Flights Within K Stops", diff: "medium", pat: "Graphs" },

  // 1D DP
  { id: "min-cost-climbing-stairs", title: "Min Cost Climbing Stairs", diff: "easy", pat: "Dynamic Programming" },
  { id: "house-robber-ii", title: "House Robber II", diff: "medium", pat: "Dynamic Programming" },
  { id: "longest-palindromic-substring", title: "Longest Palindromic Substring", diff: "medium", pat: "Dynamic Programming" },
  { id: "palindromic-substrings", title: "Palindromic Substrings", diff: "medium", pat: "Dynamic Programming" },
  { id: "decode-ways", title: "Decode Ways", diff: "medium", pat: "Dynamic Programming" },
  { id: "word-break", title: "Word Break", diff: "medium", pat: "Dynamic Programming" },
  { id: "maximum-product-subarray", title: "Maximum Product Subarray", diff: "medium", pat: "Dynamic Programming" },

  // 2D DP
  { id: "unique-paths", title: "Unique Paths", diff: "medium", pat: "Dynamic Programming" },
  { id: "longest-common-subsequence", title: "Longest Common Subsequence", diff: "medium", pat: "Dynamic Programming" },
  { id: "best-time-to-buy-and-sell-stock-with-cooldown", title: "Best Time to Buy and Sell Stock with Cooldown", diff: "medium", pat: "Dynamic Programming" },
  { id: "coin-change-ii", title: "Coin Change II", diff: "medium", pat: "Dynamic Programming" },
  { id: "target-sum", title: "Target Sum", diff: "medium", pat: "Dynamic Programming" },
  { id: "interleaving-string", title: "Interleaving String", diff: "medium", pat: "Dynamic Programming" },
  { id: "longest-increasing-path-in-a-matrix", title: "Longest Increasing Path in a Matrix", diff: "hard", pat: "Dynamic Programming" },
  { id: "distinct-subsequences", title: "Distinct Subsequences", diff: "hard", pat: "Dynamic Programming" },
  { id: "edit-distance", title: "Edit Distance", diff: "hard", pat: "Dynamic Programming" },

  // Bit Manipulation
  { id: "single-number", title: "Single Number", diff: "easy", pat: "Bit Manipulation" },
  { id: "number-of-1-bits", title: "Number of 1 Bits", diff: "easy", pat: "Bit Manipulation" },
  { id: "counting-bits", title: "Counting Bits", diff: "easy", pat: "Bit Manipulation" },
  { id: "reverse-bits", title: "Reverse Bits", diff: "easy", pat: "Bit Manipulation" },
  { id: "missing-number", title: "Missing Number", diff: "easy", pat: "Bit Manipulation" },

  // Math & Geometry
  { id: "rotate-image", title: "Rotate Image", diff: "medium", pat: "Math" },
  { id: "spiral-matrix", title: "Spiral Matrix", diff: "medium", pat: "Math" },
  { id: "set-matrix-zeroes", title: "Set Matrix Zeroes", diff: "medium", pat: "Math" },
  { id: "happy-number", title: "Happy Number", diff: "easy", pat: "Math" },
  { id: "plus-one", title: "Plus One", diff: "easy", pat: "Math" },
  { id: "powx-n", title: "Pow(x, n)", diff: "medium", pat: "Math" },
];

let fileContent = `import { createStandardProblem } from "../utils";
import type { Problem } from "@/types/problem";

export const standardBatch3: Problem[] = [
`;

for (const p of problems) {
  const funcName = p.title.replace(/[^a-zA-Z]/g, '').toLowerCase();
  fileContent += `  createStandardProblem({
    id: "${p.id}",
    title: "${p.title}",
    slug: "${p.id}",
    difficulty: "${p.diff}",
    patterns: ["${p.pat}"],
    description: "${p.title} - Automatically generated standard problem template.",
    defaultInputJS: \`function ${funcName}() {\\n  // Implementation\\n}\`,
    solutionJS: \`function ${funcName}() {\\n  return null;\\n}\`,
    solutionPy: \`def ${funcName}(*args):\\n    pass\`,
    testCases: [
      { input: '[]', expected: '[]' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)"
  }),\n`;
}

fileContent += "];\\n";

fs.writeFileSync(path.join(__dirname, '../src/data/problems/standard-batch-3.ts'), fileContent);
console.log('Batch 3 generated successfully with ' + problems.length + ' problems.');
