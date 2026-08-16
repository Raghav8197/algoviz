import { Problem } from '@/types/problem';

export const jumpGame: Problem = {
  id: 'jump-game',
  title: "Jump Game",
  slug: 'jump-game',
  difficulty: 'medium',
  categories: ["Array","Dynamic Programming","Greedy"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
You are given an integer array nums. You are initially positioned at the array&#39;s first index, and each element in the array represents your maximum jump length at that position.

Return true if you can reach the last index, or false otherwise.

&nbsp;
Example 1:

Input: nums = [2,3,1,1,4]
Output: true
Explanation: Jump 1 step from index 0 to 1, then 3 steps to the last index.

Example 2:

Input: nums = [3,2,1,0,4]
Output: false
Explanation: You will always arrive at index 3 no matter what. Its maximum jump length is 0, which makes it impossible to reach the last index.

&nbsp;
Constraints:

	1 &lt;= nums.length &lt;= 104
	0 &lt;= nums[i] &lt;= 105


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
 * @return {boolean}
 */
var canJump = function(nums) {
    
};`
      },
      python: {
        code: `class Solution:
    def canJump(self, nums: List[int]) -> bool:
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
