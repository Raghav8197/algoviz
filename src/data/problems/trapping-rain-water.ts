import { Problem } from '@/types/problem';

export const trappingRainWater: Problem = {
  id: 'trapping-rain-water',
  title: "Trapping Rain Water",
  slug: 'trapping-rain-water',
  difficulty: 'hard',
  categories: ["Array","Two Pointers","Dynamic Programming","Stack","Monotonic Stack"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.

&nbsp;
Example 1:

Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
Explanation: The above elevation map (black section) is represented by array [0,1,0,2,1,0,1,3,2,1,2,1]. In this case, 6 units of rain water (blue section) are being trapped.

Example 2:

Input: height = [4,2,0,3,2,5]
Output: 9

&nbsp;
Constraints:

	n == height.length
	1 &lt;= n &lt;= 2 * 104
	0 &lt;= height[i] &lt;= 105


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
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    
};`
      },
      python: {
        code: `class Solution:
    def trap(self, height: List[int]) -> int:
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
