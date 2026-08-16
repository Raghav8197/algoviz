import { Problem } from '@/types/problem';

export const longestPalindromicSubstring: Problem = {
  id: 'longest-palindromic-substring',
  title: "Longest Palindromic Substring",
  slug: 'longest-palindromic-substring',
  difficulty: 'medium',
  categories: ["Two Pointers","String","Dynamic Programming","Manacher"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given a string s, return the longest palindromic substring in s.

&nbsp;
Example 1:

Input: s = &quot;babad&quot;
Output: &quot;bab&quot;
Explanation: &quot;aba&quot; is also a valid answer.

Example 2:

Input: s = &quot;cbbd&quot;
Output: &quot;bb&quot;

&nbsp;
Constraints:

	1 &lt;= s.length &lt;= 1000
	s consist of only digits and English letters.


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
    "How can we reuse a previously computed palindrome to compute a larger palindrome?",
    "If “aba” is a palindrome, is “xabax” a palindrome? Similarly is “xabay” a palindrome?",
    "Complexity based hint:\r\nIf we use brute-force and check whether for every start and end position a substring is a palindrome we have O(n^2) start - end pairs and O(n) palindromic checks. Can we reduce the time for palindromic checks to O(1) by reusing some previous computation."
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
 * @param {string} s
 * @return {string}
 */
var longestPalindrome = function(s) {
    
};`
      },
      python: {
        code: `class Solution:
    def longestPalindrome(self, s: str) -> str:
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
