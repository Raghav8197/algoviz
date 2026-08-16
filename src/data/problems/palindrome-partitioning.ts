import { Problem } from '@/types/problem';

export const palindromePartitioning: Problem = {
  id: 'palindrome-partitioning',
  title: "Palindrome Partitioning",
  slug: 'palindrome-partitioning',
  difficulty: 'medium',
  categories: ["String","Dynamic Programming","Backtracking"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitioning of s.

&nbsp;
Example 1:
Input: s = "aab"
Output: [["a","a","b"],["aa","b"]]
Example 2:
Input: s = "a"
Output: [["a"]]

&nbsp;
Constraints:

	1 &lt;= s.length &lt;= 16
	s contains only lowercase English letters.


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
 * @param {string} s
 * @return {string[][]}
 */
var partition = function(s) {
    
};`
      },
      python: {
        code: `class Solution:
    def partition(self, s: str) -> List[List[str]]:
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
