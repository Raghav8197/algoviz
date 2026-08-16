import { Problem } from '@/types/problem';

export const uniqueBinarySearchTrees: Problem = {
  id: 'unique-binary-search-trees',
  title: "Unique Binary Search Trees",
  slug: 'unique-binary-search-trees',
  difficulty: 'medium',
  categories: ["Math","Dynamic Programming","Tree","Binary Search Tree","Binary Tree"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an integer n, return the number of structurally unique BST&#39;s (binary search trees) which has exactly n nodes of unique values from 1 to n.

&nbsp;
Example 1:

Input: n = 3
Output: 5

Example 2:

Input: n = 1
Output: 1

&nbsp;
Constraints:

	1 &lt;= n &lt;= 19


`,

  constraints: [
    // TODO: Extract constraints from description
  ],

  examples: [
    // TODO: Add examples
    { input: '...', output: '...' }
  ],

  playground: { type: 'string-input', defaultInput: '', instructions: 'Write your solution below.' },

  hints: [],

  interactiveQuestions: [],

  coreInsight: {
    title: 'Insight',
    explanation: 'TODO: Add core insight here',
  },

  bruteForce: {
    explanation: 'TODO: Explain brute force approach',
    complexity: { time: 'O(n^2)', space: 'O(1)', timeExplanation: '...', spaceExplanation: '...' },
    code: {}
  },

  optimal: {
    explanation: 'TODO: Explain optimal approach',
    complexity: { time: 'O(n)', space: 'O(1)', timeExplanation: '...', spaceExplanation: '...' },
    code: {
      javascript: {
        code: `/**
 * @param {number} n
 * @return {number}
 */
var numTrees = function(n) {
    
};`
      },
      python: {
        code: `class Solution:
    def numTrees(self, n: int) -> int:
        `
      }
    }
  },

  eli5: {
    analogy: 'TODO: Add ELI5 analogy',
    simpleExplanation: 'TODO',
    steps: ['Step 1', 'Step 2']
  },

  edgeCases: [],
  commonMistakes: [],
  interviewTips: [],
  followUpQuestions: [],
  relatedProblems: [],
  prerequisites: [],

  testCases: [
    { input: 'input1', expectedOutput: 'output1' }
  ],
};
