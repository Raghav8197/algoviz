import { Problem } from '@/types/problem';

export const permutationSequence: Problem = {
  id: 'permutation-sequence',
  title: "Permutation Sequence",
  slug: 'permutation-sequence',
  difficulty: 'hard',
  categories: ["Math","Recursion"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
The set [1, 2, 3, ...,&nbsp;n] contains a total of n! unique permutations.

By listing and labeling all of the permutations in order, we get the following sequence for n = 3:

	&quot;123&quot;
	&quot;132&quot;
	&quot;213&quot;
	&quot;231&quot;
	&quot;312&quot;
	&quot;321&quot;

Given n and k, return the kth permutation sequence.

&nbsp;
Example 1:
Input: n = 3, k = 3
Output: "213"
Example 2:
Input: n = 4, k = 9
Output: "2314"
Example 3:
Input: n = 3, k = 1
Output: "123"

&nbsp;
Constraints:

	1 &lt;= n &lt;= 9
	1 &lt;= k &lt;= n!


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
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getPermutation = function(n, k) {
    
};`
      },
      python: {
        code: `class Solution:
    def getPermutation(self, n: int, k: int) -> str:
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
