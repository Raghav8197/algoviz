import { Problem } from "@/types/problem";

export const coinChange: Problem = {
  id: "coin-change",
  title: "Coin Change",
  slug: "coin-change",
  difficulty: "medium",
  categories: ["Dynamic Programming", "BFS"],
  patterns: ["Dynamic Programming", "Knapsack"],
  companies: ["Amazon", "Microsoft", "Google", "Facebook", "Apple"],
  description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return *the fewest number of coins that you need to make up that amount*. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.`,
  constraints: [
    "1 <= coins.length <= 12",
    "1 <= coins[i] <= 2^31 - 1",
    "0 <= amount <= 10^4"
  ],
  examples: [
    {
      input: "coins = [1,2,5], amount = 11",
      output: "3",
      explanation: "11 = 5 + 5 + 1"
    },
    {
      input: "coins = [2], amount = 3",
      output: "-1",
      explanation: "Amount 3 cannot be made up with only coins of 2."
    },
    {
      input: "coins = [1], amount = 0",
      output: "0",
      explanation: "0 coins are needed for amount 0."
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number[]} coins
 * @param {number} amount
 * @return {number}
 */
function coinChange(coins, amount) {
    // Write your code here
};`,
    instructions: "Return the fewest number of coins needed for the amount."
  },
  hints: [
    "A greedy approach (always taking the largest coin first) does NOT work here. What if coins=[1, 3, 4] and amount=6? Greedy gives 4+1+1 (3 coins), but optimal is 3+3 (2 coins).",
    "Think bottom-up. What is the minimum coins needed for amount 0? For amount 1? For amount 2?",
    "For a given amount `a`, if you try using coin `c`, the number of coins needed is `1 + minimum_coins(a - c)`.",
    "Maintain a DP array where `dp[a]` stores the minimum coins needed for amount `a`. Initialize it to infinity."
  ],
  interactiveQuestions: [
    {
      question: "Why doesn't a Greedy approach (always picking the largest coin possible) work for Coin Change?",
      options: [
        "Because it's too slow (O(N^2) time).",
        "Because it uses too much memory.",
        "Because for some coin systems, picking the largest coin first traps you into using more small coins later, resulting in a suboptimal total.",
        "Greedy actually does work for all possible inputs."
      ],
      correctIndex: 2,
      explanation: "With coins [1, 3, 4] and amount 6, greedy picks 4 first, leaving 2, which requires two 1s (total 3 coins). But 3 + 3 = 6 is only 2 coins! Greedy only works for specific coin systems (like US currency)."
    }
  ],
  coreInsight: {
    title: "Look Backwards",
    explanation: "To find the minimum coins for amount 11, just look backwards. If you use a '5' coin, you need the answer for amount 6. If you use a '2' coin, you need the answer for amount 9. Just take the minimum of those backward glances and add 1."
  },
  bruteForce: {
    explanation: "A brute force approach would be to recursively try every single coin at every step, creating a massive decision tree of all possible combinations.",
    complexity: {
      time: "O(S^N)",
      space: "O(N)",
      timeExplanation: "S is the amount, N is the number of coins. The recursion tree branches N ways at each step, up to depth S.",
      spaceExplanation: "The recursion stack can go up to S deep (if we keep using the '1' coin)."
    },
    code: {
      python: {
        code: `def coinChange(coins, amount):
    def dfs(rem):
        if rem == 0: return 0
        if rem < 0: return float('inf')
        
        min_coins = float('inf')
        for coin in coins:
            res = dfs(rem - coin)
            if res != float('inf'):
                min_coins = min(min_coins, res + 1)
                
        return min_coins
        
    ans = dfs(amount)
    return ans if ans != float('inf') else -1`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Exponential Recursion",
        description: "Brute force checks every possible path.",
        variables: {},
        dataStructures: [
          {
            type: "tree",
            label: "Recursion Tree for amount=11",
            root: {
              value: "11",
              left: {
                value: "10 (use 1)",
                left: { value: "..." },
                right: { value: "..." }
              },
              right: {
                value: "6 (use 5)",
                left: { value: "..." },
                right: { value: "..." }
              }
            }
          }
        ],
        explanation: "This re-calculates the same remaining amounts millions of times."
      }
    ]
  },
  optimal: {
    explanation: "We use a bottom-up Dynamic Programming array `dp` of size `amount + 1`, initialized to `infinity`. `dp[i]` will store the fewest coins to make amount `i`. `dp[0] = 0`. We iterate through all amounts from 1 to `amount`. For each amount, we iterate through our `coins`. If `coin <= amount`, we update `dp[a] = min(dp[a], 1 + dp[a - coin])`.",
    complexity: {
      time: "O(S * N)",
      space: "O(S)",
      timeExplanation: "S is the amount, N is the number of coins. We have an outer loop of size S and an inner loop of size N.",
      spaceExplanation: "We need a DP array of size S + 1."
    },
    code: {
      python: {
        code: `def coinChange(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    
    for a in range(1, amount + 1):
        for c in coins:
            if a - c >= 0:
                dp[a] = min(dp[a], 1 + dp[a - c])
                
    return dp[amount] if dp[amount] != float('inf') else -1`
      },
      javascript: {
        code: `function coinChange(coins, amount) {
    let dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let a = 1; a <= amount; a++) {
        for (let c of coins) {
            if (a - c >= 0) {
                dp[a] = Math.min(dp[a], 1 + dp[a - c]);
            }
        }
    }
    
    return dp[amount] === Infinity ? -1 : dp[amount];
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize DP Array",
        description: "Set dp[0] to 0, and all other amounts to Infinity.",
        variables: { amount: 5, coins: "[1, 2, 5]" },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["0", "1", "2", "3", "4", "5"],
            values: [[0, "∞", "∞", "∞", "∞", "∞"]],
            highlights: { "0,0": "green" },
            currentCell: { row: 0, col: 1 }
          }
        ],
        explanation: "0 coins needed for amount 0."
      },
      {
        id: 2,
        title: "Calculate Amount 1",
        description: "Only coin '1' fits. dp[1] = 1 + dp[1 - 1] = 1 + 0 = 1",
        variables: { a: 1 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["0", "1", "2", "3", "4", "5"],
            values: [[0, 1, "∞", "∞", "∞", "∞"]],
            highlights: { "0,0": "slate", "0,1": "blue" },
            currentCell: { row: 0, col: 1 },
            arrows: [{ from: { row: 0, col: 0 }, to: { row: 0, col: 1 } }]
          }
        ],
        explanation: "1 coin needed for amount 1."
      },
      {
        id: 3,
        title: "Calculate Amount 2",
        description: "Coin '1': 1 + dp[1] = 2. Coin '2': 1 + dp[0] = 1. Min is 1.",
        variables: { a: 2 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["0", "1", "2", "3", "4", "5"],
            values: [[0, 1, 1, "∞", "∞", "∞"]],
            highlights: { "0,0": "slate", "0,1": "slate", "0,2": "blue" },
            currentCell: { row: 0, col: 2 },
            arrows: [
              { from: { row: 0, col: 0 }, to: { row: 0, col: 2 } },
              { from: { row: 0, col: 1 }, to: { row: 0, col: 2 } }
            ]
          }
        ],
        explanation: "1 coin needed for amount 2 (using the '2' coin)."
      },
      {
        id: 4,
        title: "Calculate Amounts 3 & 4",
        description: "Fill them based on previous bests.",
        variables: { a: 4 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["0", "1", "2", "3", "4", "5"],
            values: [[0, 1, 1, 2, 2, "∞"]],
            highlights: { "0,3": "slate", "0,4": "blue" },
            currentCell: { row: 0, col: 4 }
          }
        ],
        explanation: "dp[3] = 2 (2+1). dp[4] = 2 (2+2)."
      },
      {
        id: 5,
        title: "Calculate Amount 5",
        description: "Coin 5 fits! dp[5] = min(..., 1 + dp[5-5]) = 1.",
        variables: { a: 5 },
        dataStructures: [
          {
            type: "dp-table",
            label: "DP Array",
            headers: ["0", "1", "2", "3", "4", "5"],
            values: [[0, 1, 1, 2, 2, 1]],
            highlights: { "0,0": "green", "0,5": "blue" },
            currentCell: { row: 0, col: 5 },
            arrows: [{ from: { row: 0, col: 0 }, to: { row: 0, col: 5 } }]
          }
        ],
        explanation: "1 coin needed for amount 5.",
        emphasis: "Return dp[amount]"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you are filling a series of buckets labeled 1 to 11. Bucket 0 requires 0 coins. For Bucket 1, you look back at Bucket 0, add a $1 coin, and record '1 coin'. For Bucket 2, you could look back at Bucket 1 and add a $1 (total 2 coins), OR you look back at Bucket 0 and add a $2 coin (total 1 coin). You always write down the smaller number.",
    simpleExplanation: "We figure out the answer for 1 cent, then 2 cents, then 3 cents, all the way up to our target. For any amount, we try using every coin we have. If we use a $5 coin for a $11 target, we just look up the answer we already found for $6, and add 1 to it. We keep the smallest result.",
    steps: [
      "Create a list of answers from 0 up to the target amount. Set them all to 'Infinity' initially.",
      "The answer for amount 0 is 0 coins.",
      "Start at amount 1. Try every coin.",
      "If the coin is smaller than or equal to the amount, subtract the coin value.",
      "Look at the answer for that remaining amount. Add 1 to it.",
      "If this is the lowest number of coins you've seen for the current amount, save it.",
      "Move to the next amount and repeat until you reach the target."
    ]
  },
  edgeCases: [
    {
      input: "coins = [2], amount = 3",
      output: "-1",
      explanation: "Cannot be made. DP array for 3 remains Infinity."
    },
    {
      input: "coins = [1], amount = 0",
      output: "0",
      explanation: "Amount 0 instantly returns 0 without looping."
    }
  ],
  commonMistakes: [
    "Using a Greedy approach.",
    "Initializing the DP array with 0 instead of Infinity, which messes up the `min()` calculation.",
    "Returning `Infinity` directly if the amount cannot be made, instead of returning `-1` as the problem requests."
  ],
  interviewTips: [
    "Coin Change is a variation of the Unbounded Knapsack problem.",
    "Be prepared to explain why Greedy doesn't work. Giving a counter-example (like coins=[1,3,4], amount=6) shows deep understanding."
  ],
  followUpQuestions: [
    "What if you want to find the number of *combinations* that make up the amount? (Coin Change II)",
    "Can you solve this using BFS? (Yes, shortest path on an unweighted graph where nodes are amounts and edges are coins)."
  ],
  relatedProblems: ["Coin Change II", "Minimum Cost For Tickets", "Perfect Squares"],
  prerequisites: ["Dynamic Programming"],
  testCases: [
    { input: "[1,2,5]\\n11", expectedOutput: "3" },
    { input: "[2]\\n3", expectedOutput: "-1" },
    { input: "[1]\\n0", expectedOutput: "0" }
  ]
};
