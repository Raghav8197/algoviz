import { Problem } from '@/types/problem';

export const minimumWindowSubstring: Problem = {
  id: 'minimum-window-substring',
  title: "Minimum Window Substring",
  slug: 'minimum-window-substring',
  difficulty: 'hard',
  categories: ["Hash Table","String","Sliding Window"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string &quot;&quot;.

The testcases will be generated such that the answer is unique.

&nbsp;
Example 1:

Input: s = &quot;ADOBECODEBANC&quot;, t = &quot;ABC&quot;
Output: &quot;BANC&quot;
Explanation: The minimum window substring &quot;BANC&quot; includes &#39;A&#39;, &#39;B&#39;, and &#39;C&#39; from string t.

Example 2:

Input: s = &quot;a&quot;, t = &quot;a&quot;
Output: &quot;a&quot;
Explanation: The entire string s is the minimum window.

Example 3:

Input: s = &quot;a&quot;, t = &quot;aa&quot;
Output: &quot;&quot;
Explanation: Both &#39;a&#39;s from t must be included in the window.
Since the largest window of s only has one &#39;a&#39;, return empty string.

&nbsp;
Constraints:

	m == s.length
	n == t.length
	1 &lt;= m, n &lt;= 105
	s and t consist of uppercase and lowercase English letters.

&nbsp;
Follow up: Could you find an algorithm that runs in O(m + n) time?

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
    "Use two pointers to create a window of letters in s, which would have all the characters from t.",
    "Expand the right pointer until all the characters of t are covered.",
    "Once all the characters are covered, move the left pointer and ensure that all the characters are still covered to minimize the subarray size.",
    "Continue expanding the right and left pointers until you reach the end of s."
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
 * @param {string} t
 * @return {string}
 */
var minWindow = function(s, t) {
    
};`
      },
      python: {
        code: `class Solution:
    def minWindow(self, s: str, t: str) -> str:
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
