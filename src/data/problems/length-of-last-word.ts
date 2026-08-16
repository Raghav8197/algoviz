import { Problem } from '@/types/problem';

export const lengthOfLastWord: Problem = {
  id: 'length-of-last-word',
  title: "Length of Last Word",
  slug: 'length-of-last-word',
  difficulty: 'easy',
  categories: ["String"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given a string s consisting of words and spaces, return the length of the last word in the string.

A word is a maximal substring consisting of non-space characters only.

&nbsp;
Example 1:

Input: s = &quot;Hello World&quot;
Output: 5
Explanation: The last word is &quot;World&quot; with length 5.

Example 2:

Input: s = &quot;   fly me   to   the moon  &quot;
Output: 4
Explanation: The last word is &quot;moon&quot; with length 4.

Example 3:

Input: s = &quot;luffy is still joyboy&quot;
Output: 6
Explanation: The last word is &quot;joyboy&quot; with length 6.

&nbsp;
Constraints:

	1 &lt;= s.length &lt;= 104
	s consists of only English letters and spaces &#39; &#39;.
	There will be at least one word in s.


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
var lengthOfLastWord = function(s) {
    
};`
      },
      python: {
        code: `class Solution:
    def lengthOfLastWord(self, s: str) -> int:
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
