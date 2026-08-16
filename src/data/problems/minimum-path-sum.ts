import { Problem } from '@/types/problem';

export const minimumPathSum: Problem = {
  id: 'minimum-path-sum',
  title: "Minimum Path Sum",
  slug: 'minimum-path-sum',
  difficulty: 'medium',
  categories: ["Array","Dynamic Programming","Matrix"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given a m x n grid filled with non-negative numbers, find a path from top left to bottom right, which minimizes the sum of all numbers along its path.

Note: You can only move either down or right at any point in time.

&nbsp;
Example 1:

Input: grid = [[1,3,1],[1,5,1],[4,2,1]]
Output: 7
Explanation: Because the path 1 &rarr; 3 &rarr; 1 &rarr; 1 &rarr; 1 minimizes the sum.

Example 2:

Input: grid = [[1,2,3],[4,5,6]]
Output: 12

&nbsp;
Constraints:

	m == grid.length
	n == grid[i].length
	1 &lt;= m, n &lt;= 200
	0 &lt;= grid[i][j] &lt;= 200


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
 * @param {number[][]} grid
 * @return {number}
 */
var minPathSum = function(grid) {
    
};`
      },
      python: {
        code: `class Solution:
    def minPathSum(self, grid: List[List[int]]) -> int:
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
