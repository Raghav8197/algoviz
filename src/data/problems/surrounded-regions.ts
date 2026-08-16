import { Problem } from '@/types/problem';

export const surroundedRegions: Problem = {
  id: 'surrounded-regions',
  title: "Surrounded Regions",
  slug: 'surrounded-regions',
  difficulty: 'medium',
  categories: ["Array","Depth-First Search","Breadth-First Search","Union-Find","Matrix"],
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: `
You are given an m x n matrix board containing letters &#39;X&#39; and &#39;O&#39;, capture regions that are surrounded:

	Connect: A cell is connected to adjacent cells horizontally or vertically.
	Region: To form a region connect every &#39;O&#39; cell.
	Surround: A region is surrounded if none of the &#39;O&#39; cells in that region are on the edge of the board. Such regions are completely enclosed by &#39;X&#39; cells.

To capture a surrounded region, replace all &#39;O&#39;s with &#39;X&#39;s in-place within the original board. You do not need to return anything.

&nbsp;
Example 1:

Input: board = [[&quot;X&quot;,&quot;X&quot;,&quot;X&quot;,&quot;X&quot;],[&quot;X&quot;,&quot;O&quot;,&quot;O&quot;,&quot;X&quot;],[&quot;X&quot;,&quot;X&quot;,&quot;O&quot;,&quot;X&quot;],[&quot;X&quot;,&quot;O&quot;,&quot;X&quot;,&quot;X&quot;]]

Output: [[&quot;X&quot;,&quot;X&quot;,&quot;X&quot;,&quot;X&quot;],[&quot;X&quot;,&quot;X&quot;,&quot;X&quot;,&quot;X&quot;],[&quot;X&quot;,&quot;X&quot;,&quot;X&quot;,&quot;X&quot;],[&quot;X&quot;,&quot;O&quot;,&quot;X&quot;,&quot;X&quot;]]

Explanation:

In the above diagram, the bottom region is not captured because it is on the edge of the board and cannot be surrounded.

Example 2:

Input: board = [[&quot;X&quot;]]

Output: [[&quot;X&quot;]]

&nbsp;
Constraints:

	m == board.length
	n == board[i].length
	1 &lt;= m, n &lt;= 200
	board[i][j] is &#39;X&#39; or &#39;O&#39;.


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
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solve = function(board) {
    
};`
      },
      python: {
        code: `class Solution:
    def solve(self, board: List[List[str]]) -> None:
        """
        Do not return anything, modify board in-place instead.
        """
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
