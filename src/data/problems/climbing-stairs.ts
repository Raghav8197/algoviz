import { Problem } from "@/types/problem";

export const climbingStairs: Problem = {
  id: "climbing-stairs",
  title: "Climbing Stairs",
  slug: "climbing-stairs",
  difficulty: "easy",
  categories: ["Dynamic Programming", "Math"],
  patterns: ["Dynamic Programming", "Fibonacci"],
  companies: ["Amazon", "Apple", "Google", "Microsoft", "Yahoo"],
  description: `You are climbing a staircase. It takes \`n\` steps to reach the top.

Each time you can either climb \`1\` or \`2\` steps. In how many distinct ways can you climb to the top?`,
  constraints: [
    "1 <= n <= 45"
  ],
  examples: [
    {
      input: "n = 2",
      output: "2",
      explanation: "There are two ways to climb to the top.\\n1. 1 step + 1 step\\n2. 2 steps"
    },
    {
      input: "n = 3",
      output: "3",
      explanation: "There are three ways to climb to the top.\\n1. 1 step + 1 step + 1 step\\n2. 1 step + 2 steps\\n3. 2 steps + 1 step"
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
    // Write your code here
};`,
    instructions: "Return the number of distinct ways to climb n stairs."
  },
  hints: [
    "To reach the n-th step, what was your last move? You either took a 1-step from the (n-1)-th step or a 2-step from the (n-2)-th step.",
    "Therefore, the total number of ways to reach the n-th step is the sum of the ways to reach the (n-1)-th step and the ways to reach the (n-2)-th step.",
    "Does this remind you of the Fibonacci sequence? ways(n) = ways(n-1) + ways(n-2)"
  ],
  interactiveQuestions: [
    {
      question: "Why does the pure recursive approach (without memoization) time out for n=45?",
      options: [
        "Because Python/JavaScript recursion limit is usually 1000.",
        "Because it recalculates the same subproblems exponentially many times.",
        "Because n=45 exceeds the maximum safe integer limit.",
        "It doesn't time out, it's just considered bad style."
      ],
      correctIndex: 1,
      explanation: "Pure recursion branches into two calls at each step, forming a massive recursion tree where the same values (like `climbStairs(5)`) are computed millions of times."
    }
  ],
  coreInsight: {
    title: "Overlapping Subproblems",
    explanation: "The number of ways to reach step N depends entirely on the ways to reach N-1 and N-2. If we compute these from the bottom up (starting at 1 and 2), we can avoid recalculating anything."
  },
  bruteForce: {
    explanation: "A brute force recursive approach calculates the answer by branching out into every possible combination of 1s and 2s.",
    complexity: {
      time: "O(2^N)",
      space: "O(N)",
      timeExplanation: "The size of the recursion tree grows exponentially.",
      spaceExplanation: "The depth of the recursion tree can go up to N."
    },
    code: {
      python: {
        code: `def climbStairs(n):
    if n == 1:
        return 1
    if n == 2:
        return 2
        
    return climbStairs(n-1) + climbStairs(n-2)`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Recursive Tree (n=4)",
        description: "Pure recursion does redundant work.",
        variables: {},
        dataStructures: [
          {
            type: "tree",
            label: "Recursion Tree for climbStairs(4)",
            root: {
              value: "f(4)",
              left: {
                value: "f(3)",
                left: { value: "f(2)", highlight: "red" },
                right: { value: "f(1)" }
              },
              right: { value: "f(2)", highlight: "red" }
            }
          }
        ],
        explanation: "Notice how f(2) is calculated multiple times. For larger N, this redundancy causes an exponential explosion."
      }
    ]
  },
  optimal: {
    explanation: "We can use Dynamic Programming. We can maintain an array `dp` where `dp[i]` is the number of ways to reach step `i`. Or better yet, since we only ever need the previous two values to calculate the current one, we can just use two variables (`one_step_before` and `two_steps_before`) to optimize space from O(N) to O(1).",
    complexity: {
      time: "O(N)",
      space: "O(1)",
      timeExplanation: "We loop from 3 to N exactly once.",
      spaceExplanation: "We only use a few integer variables."
    },
    code: {
      python: {
        code: `def climbStairs(n):
    if n <= 2:
        return n
        
    two_steps_before = 1
    one_step_before = 2
    
    for i in range(3, n + 1):
        current = one_step_before + two_steps_before
        two_steps_before = one_step_before
        one_step_before = current
        
    return one_step_before`
      },
      javascript: {
        code: `function climbStairs(n) {
    if (n <= 2) {
        return n;
    }
    
    let twoStepsBefore = 1;
    let oneStepBefore = 2;
    
    for (let i = 3; i <= n; i++) {
        let current = oneStepBefore + twoStepsBefore;
        twoStepsBefore = oneStepBefore;
        oneStepBefore = current;
    }
    
    return oneStepBefore;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Base Cases",
        description: "Set up the ways to reach step 1 and step 2.",
        variables: { n: 5, twoBefore: 1, oneBefore: 2, i: 3 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array (Conceptual)",
            headers: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
            values: [[1, 2, "", "", ""]],
            highlights: { "0,0": "slate", "0,1": "slate" },
            currentCell: { row: 0, col: 2 }
          }
        ],
        explanation: "ways(1) = 1, ways(2) = 2. We start calculating for step 3."
      },
      {
        id: 2,
        title: "Calculate Step 3",
        description: "current = oneBefore + twoBefore (1 + 2 = 3)",
        variables: { n: 5, twoBefore: 1, oneBefore: 2, current: 3 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
            values: [[1, 2, 3, "", ""]],
            highlights: { "0,0": "slate", "0,1": "slate", "0,2": "green" },
            currentCell: { row: 0, col: 2 },
            arrows: [
              { from: { row: 0, col: 0 }, to: { row: 0, col: 2 } },
              { from: { row: 0, col: 1 }, to: { row: 0, col: 2 } }
            ]
          }
        ],
        explanation: "There are 3 ways to reach step 3."
      },
      {
        id: 3,
        title: "Shift Variables",
        description: "Prepare for the next iteration.",
        variables: { n: 5, twoBefore: 2, oneBefore: 3, i: 4 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
            values: [[1, 2, 3, "", ""]],
            highlights: { "0,1": "slate", "0,2": "slate" },
            currentCell: { row: 0, col: 3 }
          }
        ],
        explanation: "twoBefore becomes 2, oneBefore becomes 3."
      },
      {
        id: 4,
        title: "Calculate Step 4",
        description: "current = 2 + 3 = 5",
        variables: { n: 5, twoBefore: 2, oneBefore: 3, current: 5 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
            values: [[1, 2, 3, 5, ""]],
            highlights: { "0,1": "slate", "0,2": "slate", "0,3": "green" },
            currentCell: { row: 0, col: 3 },
            arrows: [
              { from: { row: 0, col: 1 }, to: { row: 0, col: 3 } },
              { from: { row: 0, col: 2 }, to: { row: 0, col: 3 } }
            ]
          }
        ],
        explanation: "5 ways to reach step 4."
      },
      {
        id: 5,
        title: "Calculate Step 5",
        description: "Shift and calculate: current = 3 + 5 = 8",
        variables: { n: 5, twoBefore: 3, oneBefore: 5, current: 8 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
            values: [[1, 2, 3, 5, 8]],
            highlights: { "0,2": "slate", "0,3": "slate", "0,4": "green" },
            currentCell: { row: 0, col: 4 },
            arrows: [
              { from: { row: 0, col: 2 }, to: { row: 0, col: 4 } },
              { from: { row: 0, col: 3 }, to: { row: 0, col: 4 } }
            ]
          }
        ],
        explanation: "8 ways to reach step 5.",
        emphasis: "Return 8"
      }
    ]
  },
  eli5: {
    analogy: "Imagine a hopscotch game where you can either hop 1 square or jump 2 squares. To know how many ways there are to reach square 5, you just need to know how many ways there were to reach square 4 (and then take 1 hop) PLUS how many ways there were to reach square 3 (and then take 1 big jump).",
    simpleExplanation: "We don't need to count every single path from the beginning every time. We just keep a running tally. The ways to get to the current step is ALWAYS the sum of the ways to get to the two steps right below it.",
    steps: [
      "If you only have 1 or 2 stairs, the answer is just 1 or 2.",
      "Start a tally: Write down '1' for the first stair and '2' for the second stair.",
      "To find the answer for the 3rd stair, add the tally for the 1st and 2nd stair (1+2=3).",
      "To find the 4th, add the tally for the 2nd and 3rd stair (2+3=5).",
      "Keep sliding this addition window up until you reach your target stair."
    ]
  },
  edgeCases: [
    {
      input: "n = 1",
      output: "1",
      explanation: "Only 1 step to climb, so there's only 1 way."
    }
  ],
  commonMistakes: [
    "Using recursion without memoization (caching), causing Time Limit Exceeded.",
    "Using an entire array `dp = new Array(n+1)` when you only ever look at the last two elements, wasting space."
  ],
  interviewTips: [
    "Climbing Stairs is the classic introduction to Dynamic Programming. Mention that this is essentially the Fibonacci sequence.",
    "If you solve it with an array (O(N) space), interviewers will almost always ask 'Can you optimize the space?'"
  ],
  followUpQuestions: [
    "What if you could climb 1, 2, or 3 steps at a time?",
    "What if certain steps are broken and you cannot step on them? (Similar to Min Cost Climbing Stairs)"
  ],
  relatedProblems: ["Fibonacci Number", "Min Cost Climbing Stairs", "House Robber"],
  prerequisites: ["Dynamic Programming", "Math"],
  testCases: [
    { input: "2", expectedOutput: "2" },
    { input: "3", expectedOutput: "3" },
    { input: "5", expectedOutput: "8" }
  ]
};
