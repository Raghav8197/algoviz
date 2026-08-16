import { Problem } from '@/types/problem';

export const powxN: Problem = {
  id: 'powx-n',
  title: "Pow(x, n)",
  slug: 'powx-n',
  difficulty: 'medium',
  categories: ["Math","Recursion"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Implement pow(x, n), which calculates x raised to the power n (i.e., xn).

&nbsp;
Example 1:

Input: x = 2.00000, n = 10
Output: 1024.00000

Example 2:

Input: x = 2.10000, n = 3
Output: 9.26100

Example 3:

Input: x = 2.00000, n = -2
Output: 0.25000
Explanation: 2-2 = 1/22 = 1/4 = 0.25

&nbsp;
Constraints:

	-100.0 &lt; x &lt; 100.0
	-231 &lt;= n &lt;= 231-1
	n is an integer.
	Either x is not zero or n &gt; 0.
	-104 &lt;= xn &lt;= 104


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
 * @param {number} x
 * @param {number} n
 * @return {number}
 */
var myPow = function(x, n) {
    
};`
      },
      python: {
        code: `class Solution:
    def myPow(self, x: float, n: int) -> float:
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
