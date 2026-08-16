import { Problem } from '@/types/problem';

export const regularExpressionMatching: Problem = {
  id: 'regular-expression-matching',
  title: "Regular Expression Matching",
  slug: 'regular-expression-matching',
  difficulty: 'hard',
  categories: ["String","Dynamic Programming","Recursion"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an input string s&nbsp;and a pattern p, implement regular expression matching with support for &#39;.&#39; and &#39;*&#39; where:

	&#39;.&#39; Matches any single character.​​​​
	&#39;*&#39; Matches zero or more of the preceding element.

Return a boolean indicating whether the matching covers the entire input string (not partial).

&nbsp;
Example 1:

Input: s = &quot;aa&quot;, p = &quot;a&quot;
Output: false
Explanation: &quot;a&quot; does not match the entire string &quot;aa&quot;.

Example 2:

Input: s = &quot;aa&quot;, p = &quot;a*&quot;
Output: true
Explanation: &#39;*&#39; means zero or more of the preceding element, &#39;a&#39;. Therefore, by repeating &#39;a&#39; once, it becomes &quot;aa&quot;.

Example 3:

Input: s = &quot;ab&quot;, p = &quot;.*&quot;
Output: true
Explanation: &quot;.*&quot; means &quot;zero or more (*) of any character (.)&quot;.

&nbsp;
Constraints:

	1 &lt;= s.length&nbsp;&lt;= 20
	1 &lt;= p.length&nbsp;&lt;= 20
	s contains only lowercase English letters.
	p contains only lowercase English letters, &#39;.&#39;, and&nbsp;&#39;*&#39;.
	It is guaranteed for each appearance of the character &#39;*&#39;, there will be a previous valid character to match.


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
