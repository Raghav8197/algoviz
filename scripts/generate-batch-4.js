const fs = require('fs');
const path = require('path');

const problems = [
  { id: "climbing-stairs-variation", title: "Climbing Stairs (Min Cost)", diff: "easy", pat: "Dynamic Programming" },
  { id: "find-minimum-in-rotated-sorted-array", title: "Find Minimum in Rotated Sorted Array", diff: "medium", pat: "Binary Search" },
  { id: "search-in-rotated-sorted-array", title: "Search in Rotated Sorted Array", diff: "medium", pat: "Binary Search" },
  { id: "time-based-key-value-store", title: "Time Based Key-Value Store", diff: "medium", pat: "Binary Search" },
  { id: "median-of-two-sorted-arrays", title: "Median of Two Sorted Arrays", diff: "hard", pat: "Binary Search" },
  { id: "daily-temperatures", title: "Daily Temperatures", diff: "medium", pat: "Stack" },
  { id: "car-fleet", title: "Car Fleet", diff: "medium", pat: "Stack" },
  { id: "largest-rectangle-in-histogram", title: "Largest Rectangle in Histogram", diff: "hard", pat: "Stack" },
  { id: "generate-parentheses", title: "Generate Parentheses", diff: "medium", pat: "Stack" },
  { id: "sliding-window-maximum", title: "Sliding Window Maximum", diff: "hard", pat: "Sliding Window" },
  { id: "longest-repeating-character-replacement", title: "Longest Repeating Character Replacement", diff: "medium", pat: "Sliding Window" },
  { id: "permutation-in-string", title: "Permutation in String", diff: "medium", pat: "Sliding Window" }
];

let fileContent = `import { createStandardProblem } from "../utils";
import type { Problem } from "@/types/problem";

export const standardBatch4: Problem[] = [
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

fs.writeFileSync(path.join(__dirname, '../src/data/problems/standard-batch-4.ts'), fileContent);
console.log('Batch 4 generated successfully with ' + problems.length + ' problems.');
