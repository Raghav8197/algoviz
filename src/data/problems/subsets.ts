import { Problem } from '@/types/problem';

export const subsets: Problem = {
  id: 'subsets',
  title: "Subsets",
  slug: 'subsets',
  difficulty: 'medium',
  categories: ["Array","Backtracking","Bit Manipulation"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an integer array nums of unique elements, return all possible subsets (the power set).

The solution set must not contain duplicate subsets. Return the solution in any order.

&nbsp;
Example 1:

Input: nums = [1,2,3]
Output: [[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]

Example 2:

Input: nums = [0]
Output: [[],[0]]

&nbsp;
Constraints:

	1 &lt;= nums.length &lt;= 10
	-10 &lt;= nums[i] &lt;= 10
	All the numbers of&nbsp;nums are unique.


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
 * @return {number[][]}
 */
var subsets = function(nums) {
    
};`
      },
      python: {
        code: `class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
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
