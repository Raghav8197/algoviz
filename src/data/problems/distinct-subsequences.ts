import { Problem } from '@/types/problem';

export const distinctSubsequences: Problem = {
  id: 'distinct-subsequences',
  title: "Distinct Subsequences",
  slug: 'distinct-subsequences',
  difficulty: 'hard',
  categories: ["String","Dynamic Programming"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given two strings s and t, return the number of distinct subsequences of s which equals t.

The test cases are generated so that the answer fits on a 32-bit signed integer.

&nbsp;
Example 1:

Input: s = &quot;rabbbit&quot;, t = &quot;rabbit&quot;
Output: 3
Explanation:
As shown below, there are 3 ways you can generate &quot;rabbit&quot; from s.
rabbbit
rabbbit
rabbbit

Example 2:

Input: s = &quot;babgbag&quot;, t = &quot;bag&quot;
Output: 5
Explanation:
As shown below, there are 5 ways you can generate &quot;bag&quot; from s.
babgbag
babgbag
babgbag
babgbag
babgbag

&nbsp;
Constraints:

	1 &lt;= s.length, t.length &lt;= 1000
	s and t consist of English letters.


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
 * @param {string} t
 * @return {number}
 */
var numDistinct = function(s, t) {
    
};`
      },
      python: {
        code: `class Solution:
    def numDistinct(self, s: str, t: str) -> int:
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
