import { Problem } from '@/types/problem';

export const multiplyStrings: Problem = {
  id: 'multiply-strings',
  title: "Multiply Strings",
  slug: 'multiply-strings',
  difficulty: 'medium',
  categories: ["Math","String","Simulation"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given two non-negative integers num1 and num2 represented as strings, return the product of num1 and num2, also represented as a string.

Note:&nbsp;You must not use any built-in BigInteger library or convert the inputs to integer directly.

&nbsp;
Example 1:
Input: num1 = "2", num2 = "3"
Output: "6"
Example 2:
Input: num1 = "123", num2 = "456"
Output: "56088"

&nbsp;
Constraints:

	1 &lt;= num1.length, num2.length &lt;= 200
	num1 and num2 consist of digits only.
	Both num1 and num2&nbsp;do not contain any leading zero, except the number 0 itself.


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
 * @param {string} num1
 * @param {string} num2
 * @return {string}
 */
var multiply = function(num1, num2) {
    
};`
      },
      python: {
        code: `class Solution:
    def multiply(self, num1: str, num2: str) -> str:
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
