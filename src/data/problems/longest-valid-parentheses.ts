import { Problem } from '@/types/problem';

export const longestValidParentheses: Problem = {
  id: 'longest-valid-parentheses',
  title: "Longest Valid Parentheses",
  slug: 'longest-valid-parentheses',
  difficulty: 'hard',
  categories: ["String","Dynamic Programming","Stack","Bracket Sequences"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given a string containing just the characters &#39;(&#39; and &#39;)&#39;, return the length of the longest valid (well-formed) parentheses substring.

&nbsp;
Example 1:

Input: s = &quot;(()&quot;
Output: 2
Explanation: The longest valid parentheses substring is &quot;()&quot;.

Example 2:

Input: s = &quot;)()())&quot;
Output: 4
Explanation: The longest valid parentheses substring is &quot;()()&quot;.

Example 3:

Input: s = &quot;&quot;
Output: 0

&nbsp;
Constraints:

	0 &lt;= s.length &lt;= 3 * 104
	s[i] is &#39;(&#39;, or &#39;)&#39;.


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
 * @return {number}
 */
var longestValidParentheses = function(s) {
    
};`
      },
      python: {
        code: `class Solution:
    def longestValidParentheses(self, s: str) -> int:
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
