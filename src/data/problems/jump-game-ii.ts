import { Problem } from '@/types/problem';

export const jumpGameIi: Problem = {
  id: 'jump-game-ii',
  title: "Jump Game II",
  slug: 'jump-game-ii',
  difficulty: 'medium',
  categories: ["Array","Dynamic Programming","Greedy"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
You are given a 0-indexed array of integers nums of length n. You are initially positioned at&nbsp;index 0.

Each element nums[i] represents the maximum length of a forward jump from index i. In other words, if you are at index i, you can jump to any index (i + j)&nbsp;where:

	0 &lt;= j &lt;= nums[i] and
	i + j &lt; n

Return the minimum number of jumps to reach index n - 1. The test cases are generated such that you can reach index&nbsp;n - 1.

&nbsp;
Example 1:

Input: nums = [2,3,1,1,4]
Output: 2
Explanation: The minimum number of jumps to reach the last index is 2. Jump 1 step from index 0 to 1, then 3 steps to the last index.

Example 2:

Input: nums = [2,3,0,1,4]
Output: 2

&nbsp;
Constraints:

	1 &lt;= nums.length &lt;= 104
	0 &lt;= nums[i] &lt;= 1000
	It&#39;s guaranteed that you can reach nums[n - 1].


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
 * @param {number[]} nums
 * @return {number}
 */
var jump = function(nums) {
    
};`
      },
      python: {
        code: `class Solution:
    def jump(self, nums: List[int]) -> int:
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
