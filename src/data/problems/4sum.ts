import { Problem } from '@/types/problem';

export const _4sum: Problem = {
  id: '4sum',
  title: "4Sum",
  slug: '4sum',
  difficulty: 'medium',
  categories: ["Array","Two Pointers","Sorting"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an array nums of n integers, return an array of all the unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that:

	0 &lt;= a, b, c, d&nbsp;&lt; n
	a, b, c, and d are distinct.
	nums[a] + nums[b] + nums[c] + nums[d] == target

You may return the answer in any order.

&nbsp;
Example 1:

Input: nums = [1,0,-1,0,-2,2], target = 0
Output: [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]

Example 2:

Input: nums = [2,2,2,2,2], target = 8
Output: [[2,2,2,2]]

&nbsp;
Constraints:

	1 &lt;= nums.length &lt;= 200
	-109 &lt;= nums[i] &lt;= 109
	-109 &lt;= target &lt;= 109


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
 * @param {number} target
 * @return {number[][]}
 */
var fourSum = function(nums, target) {
    
};`
      },
      python: {
        code: `class Solution:
    def fourSum(self, nums: List[int], target: int) -> List[List[int]]:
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
