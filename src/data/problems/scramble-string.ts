import { Problem } from '@/types/problem';

export const scrambleString: Problem = {
  id: 'scramble-string',
  title: "Scramble String",
  slug: 'scramble-string',
  difficulty: 'hard',
  categories: ["String","Dynamic Programming"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
We can scramble a string s to get a string t using the following algorithm:

	If the length of the string is 1, stop.
	If the length of the string is &gt; 1, do the following:
	
		Split the string into two non-empty substrings at a random index, i.e., if the string is s, divide it to x and y where s = x + y.
		Randomly&nbsp;decide to swap the two substrings or to keep them in the same order. i.e., after this step, s may become s = x + y or s = y + x.
		Apply step 1 recursively on each of the two substrings x and y.
	
	

Given two strings s1 and s2 of the same length, return true if s2 is a scrambled string of s1, otherwise, return false.

&nbsp;
Example 1:

Input: s1 = &quot;great&quot;, s2 = &quot;rgeat&quot;
Output: true
Explanation: One possible scenario applied on s1 is:
&quot;great&quot; --&gt; &quot;gr/eat&quot; // divide at random index.
&quot;gr/eat&quot; --&gt; &quot;gr/eat&quot; // random decision is not to swap the two substrings and keep them in order.
&quot;gr/eat&quot; --&gt; &quot;g/r / e/at&quot; // apply the same algorithm recursively on both substrings. divide at random index each of them.
&quot;g/r / e/at&quot; --&gt; &quot;r/g / e/at&quot; // random decision was to swap the first substring and to keep the second substring in the same order.
&quot;r/g / e/at&quot; --&gt; &quot;r/g / e/ a/t&quot; // again apply the algorithm recursively, divide &quot;at&quot; to &quot;a/t&quot;.
&quot;r/g / e/ a/t&quot; --&gt; &quot;r/g / e/ a/t&quot; // random decision is to keep both substrings in the same order.
The algorithm stops now, and the result string is &quot;rgeat&quot; which is s2.
As one possible scenario led s1 to be scrambled to s2, we return true.

Example 2:

Input: s1 = &quot;abcde&quot;, s2 = &quot;caebd&quot;
Output: false

Example 3:

Input: s1 = &quot;a&quot;, s2 = &quot;a&quot;
Output: true

&nbsp;
Constraints:

	s1.length == s2.length
	1 &lt;= s1.length &lt;= 30
	s1 and s2 consist of lowercase English letters.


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
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var isScramble = function(s1, s2) {
    
};`
      },
      python: {
        code: `class Solution:
    def isScramble(self, s1: str, s2: str) -> bool:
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
