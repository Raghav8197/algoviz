import { Problem } from '@/types/problem';

export const addBinary: Problem = {
  id: 'add-binary',
  title: "Add Binary",
  slug: 'add-binary',
  difficulty: 'easy',
  categories: ["Math","String","Bit Manipulation","Simulation"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given two binary strings a and b, return their sum as a binary string.

&nbsp;
Example 1:
Input: a = "11", b = "1"
Output: "100"
Example 2:
Input: a = "1010", b = "1011"
Output: "10101"

&nbsp;
Constraints:

	1 &lt;= a.length, b.length &lt;= 104
	a and b consist&nbsp;only of &#39;0&#39; or &#39;1&#39; characters.
	Each string does not contain leading zeros except for the zero itself.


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
 * @param {string} a
 * @param {string} b
 * @return {string}
 */
var addBinary = function(a, b) {
    
};`
      },
      python: {
        code: `class Solution:
    def addBinary(self, a: str, b: str) -> str:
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
