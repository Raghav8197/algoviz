import { Problem } from '@/types/problem';

export const groupAnagrams: Problem = {
  id: 'group-anagrams',
  title: "Group Anagrams",
  slug: 'group-anagrams',
  difficulty: 'medium',
  categories: ["Array","Hash Table","String","Sorting"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
Given an array of strings strs, group the anagrams together. You can return the answer in any order.

&nbsp;
Example 1:

Input: strs = [&quot;eat&quot;,&quot;tea&quot;,&quot;tan&quot;,&quot;ate&quot;,&quot;nat&quot;,&quot;bat&quot;]

Output: [[&quot;bat&quot;],[&quot;nat&quot;,&quot;tan&quot;],[&quot;ate&quot;,&quot;eat&quot;,&quot;tea&quot;]]

Explanation:

	There is no string in strs that can be rearranged to form &quot;bat&quot;.
	The strings &quot;nat&quot; and &quot;tan&quot; are anagrams as they can be rearranged to form each other.
	The strings &quot;ate&quot;, &quot;eat&quot;, and &quot;tea&quot; are anagrams as they can be rearranged to form each other.

Example 2:

Input: strs = [&quot;&quot;]

Output: [[&quot;&quot;]]

Example 3:

Input: strs = [&quot;a&quot;]

Output: [[&quot;a&quot;]]

&nbsp;
Constraints:

	1 &lt;= strs.length &lt;= 104
	0 &lt;= strs[i].length &lt;= 100
	strs[i] consists of lowercase English letters.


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
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function(strs) {
    
};`
      },
      python: {
        code: `class Solution:
    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:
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
