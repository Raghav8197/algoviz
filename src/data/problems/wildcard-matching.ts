import { Problem } from '@/types/problem';

export const wildcardMatching: Problem = {
  id: 'wildcard-matching',
  title: "Wildcard Matching",
  slug: 'wildcard-matching',
  difficulty: 'hard',
  categories: ["String","Dynamic Programming","Greedy","Recursion"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an input string (s) and a pattern (p), implement wildcard pattern matching with support for &#39;?&#39; and &#39;*&#39; where:

	&#39;?&#39; Matches any single character.
	&#39;*&#39; Matches any sequence of characters (including the empty sequence).

The matching should cover the entire input string (not partial).

&nbsp;
Example 1:

Input: s = &quot;aa&quot;, p = &quot;a&quot;
Output: false
Explanation: &quot;a&quot; does not match the entire string &quot;aa&quot;.

Example 2:

Input: s = &quot;aa&quot;, p = &quot;*&quot;
Output: true
Explanation:&nbsp;&#39;*&#39; matches any sequence.

Example 3:

Input: s = &quot;cb&quot;, p = &quot;?a&quot;
Output: false
Explanation:&nbsp;&#39;?&#39; matches &#39;c&#39;, but the second letter is &#39;a&#39;, which does not match &#39;b&#39;.

&nbsp;
Constraints:

	0 &lt;= s.length, p.length &lt;= 2000
	s contains only lowercase English letters.
	p contains only lowercase English letters, &#39;?&#39; or &#39;*&#39;.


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
 * @param {string} p
 * @return {boolean}
 */
var isMatch = function(s, p) {
    
};`
      },
      python: {
        code: `class Solution:
    def isMatch(self, s: str, p: str) -> bool:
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
