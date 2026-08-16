import { Problem } from '@/types/problem';

export const combinationSumIi: Problem = {
  id: 'combination-sum-ii',
  title: "Combination Sum II",
  slug: 'combination-sum-ii',
  difficulty: 'medium',
  categories: ["Array","Backtracking"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given a collection of candidate numbers (candidates) and a target number (target), find all unique combinations in candidates&nbsp;where the candidate numbers sum to target.

Each number in candidates&nbsp;may only be used once in the combination.

Note:&nbsp;The solution set must not contain duplicate combinations.

&nbsp;
Example 1:

Input: candidates = [10,1,2,7,6,1,5], target = 8
Output: 
[
[1,1,6],
[1,2,5],
[1,7],
[2,6]
]

Example 2:

Input: candidates = [2,5,2,1,2], target = 5
Output: 
[
[1,2,2],
[5]
]

&nbsp;
Constraints:

	1 &lt;=&nbsp;candidates.length &lt;= 100
	1 &lt;=&nbsp;candidates[i] &lt;= 50
	1 &lt;= target &lt;= 30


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
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum2 = function(candidates, target) {
    
};`
      },
      python: {
        code: `class Solution:
    def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:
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
