import { Problem } from '@/types/problem';

export const sortColors: Problem = {
  id: 'sort-colors',
  title: "Sort Colors",
  slug: 'sort-colors',
  difficulty: 'medium',
  categories: ["Array","Two Pointers","Sorting","Quicksort","Bubble Sort"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an array nums with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue.

We will use the integers 0, 1, and 2 to represent the color red, white, and blue, respectively.

You must solve this problem without using the library&#39;s sort function.

&nbsp;
Example 1:

Input: nums = [2,0,2,1,1,0]
Output: [0,0,1,1,2,2]

Example 2:

Input: nums = [2,0,1]
Output: [0,1,2]

&nbsp;
Constraints:

	n == nums.length
	1 &lt;= n &lt;= 300
	nums[i] is either 0, 1, or 2.

&nbsp;
Follow up:&nbsp;Could you come up with a one-pass algorithm using only&nbsp;constant extra space?

`,

  constraints: [
    // TODO: Extract constraints from description
  ],

  examples: [
    // TODO: Add examples
    { input: '...', output: '...' }
  ],

  playground: { type: 'string-input', defaultInput: '', instructions: 'Write your solution below.' },

  hints: [
    "A rather straight forward solution is a two-pass algorithm using counting sort.",
    "Iterate the array counting number of 0's, 1's, and 2's.",
    "Overwrite array with the total number of 0's, then 1's and followed by 2's."
],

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
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    
};`
      },
      python: {
        code: `class Solution:
    def sortColors(self, nums: List[int]) -> None:
        """
        Do not return anything, modify nums in-place instead.
        """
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
