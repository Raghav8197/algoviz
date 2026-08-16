import { Problem } from "@/types/problem";

export const houseRobber: Problem = {
  id: "house-robber",
  title: "House Robber",
  slug: "house-robber",
  difficulty: "medium",
  categories: ["Dynamic Programming"],
  patterns: ["Dynamic Programming"],
  companies: ["Google", "Amazon", "Microsoft", "Apple", "LinkedIn"],
  description: `You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed, the only constraint stopping you from robbing each of them is that adjacent houses have security systems connected and **it will automatically contact the police if two adjacent houses were broken into on the same night**.

Given an integer array \`nums\` representing the amount of money of each house, return *the maximum amount of money you can rob tonight **without alerting the police***.`,
  constraints: [
    "1 <= nums.length <= 100",
    "0 <= nums[i] <= 400"
  ],
  examples: [
    {
      input: "nums = [1,2,3,1]",
      output: "4",
      explanation: "Rob house 1 (money = 1) and then rob house 3 (money = 3).\\nTotal amount you can rob = 1 + 3 = 4."
    },
    {
      input: "nums = [2,7,9,3,1]",
      output: "12",
      explanation: "Rob house 1 (money = 2), rob house 3 (money = 9) and rob house 5 (money = 1).\\nTotal amount you can rob = 2 + 9 + 1 = 12."
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number[]} nums
 * @return {number}
 */
function rob(nums) {
    // Write your code here
};`,
    instructions: "Return the maximum amount of money you can rob without robbing adjacent houses."
  },
  hints: [
    "If you are at house `i`, you have two choices: rob it, or don't rob it.",
    "If you rob house `i`, you get `nums[i]` but you CANNOT rob house `i-1`. Your total will be `nums[i] + max_loot_at(i-2)`.",
    "If you don't rob house `i`, your total is just the maximum loot you could get up to house `i-1`.",
    "Therefore, `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`."
  ],
  interactiveQuestions: [
    {
      question: "Which of the following problems is House Robber conceptually most similar to?",
      options: [
        "Two Sum",
        "Climbing Stairs",
        "Reverse Linked List",
        "Binary Search"
      ],
      correctIndex: 1,
      explanation: "House Robber is very similar to Climbing Stairs! In both, the state at step `i` depends entirely on the states at step `i-1` and `i-2`."
    }
  ],
  coreInsight: {
    title: "The Choice",
    explanation: "At every house, you must decide: Do I rob this house and add its value to what I had two houses ago? Or do I skip this house and keep whatever the maximum was at the previous house?"
  },
  bruteForce: {
    explanation: "A brute force approach recursively checks all valid combinations of robbing and skipping houses.",
    complexity: {
      time: "O(2^N)",
      space: "O(N)",
      timeExplanation: "At each house, we branch into two choices, creating a recursion tree of depth N.",
      spaceExplanation: "The call stack goes N levels deep."
    },
    code: {
      python: {
        code: `def rob(nums):
    def dfs(i):
        if i >= len(nums):
            return 0
            
        # Option 1: Rob current + jump 2
        rob_curr = nums[i] + dfs(i + 2)
        # Option 2: Skip current + jump 1
        skip_curr = dfs(i + 1)
        
        return max(rob_curr, skip_curr)
        
    return dfs(0)`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Inefficient Recursion",
        description: "Recursively trying all paths does a lot of duplicate work.",
        variables: {},
        dataStructures: [
          {
            type: "tree",
            label: "Recursion Tree",
            root: {
              value: "rob(0)",
              left: {
                value: "rob(1)",
                left: { value: "rob(2)", highlight: "red" },
                right: { value: "rob(3)" }
              },
              right: { value: "rob(2)", highlight: "red" }
            }
          }
        ],
        explanation: "Notice how rob(2) is calculated twice. We can use Dynamic Programming to optimize this."
      }
    ]
  },
  optimal: {
    explanation: "We use Dynamic Programming. We can maintain two variables: `rob1` (max loot up to `i-2`) and `rob2` (max loot up to `i-1`). At each house `n`, our new max is `max(rob1 + n, rob2)`. We then update `rob1 = rob2` and `rob2 = new_max`.",
    complexity: {
      time: "O(N)",
      space: "O(1)",
      timeExplanation: "We iterate through the array of houses exactly once.",
      spaceExplanation: "We only need two variables to keep track of the previous maximums, regardless of the number of houses."
    },
    code: {
      python: {
        code: `def rob(nums):
    rob1, rob2 = 0, 0
    
    # [rob1, rob2, n, n+1, ...]
    for n in nums:
        temp = max(n + rob1, rob2)
        rob1 = rob2
        rob2 = temp
        
    return rob2`
      },
      javascript: {
        code: `function rob(nums) {
    let rob1 = 0;
    let rob2 = 0;
    
    for (let i = 0; i < nums.length; i++) {
        let temp = Math.max(nums[i] + rob1, rob2);
        rob1 = rob2;
        rob2 = temp;
    }
    
    return rob2;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Setup Variables",
        description: "Initialize rob1 and rob2 to 0.",
        variables: { rob1: 0, rob2: 0, n: 1 },
        dataStructures: [
          {
            type: "array",
            label: "Houses (nums)",
            values: [1, 2, 3, 1],
            highlights: { 0: "blue" },
            pointers: [{ index: 0, label: "n", color: "blue" }]
          }
        ],
        explanation: "rob1 is max at i-2, rob2 is max at i-1."
      },
      {
        id: 2,
        title: "Process House 1",
        description: "temp = max(n + rob1, rob2) -> max(1 + 0, 0) = 1",
        variables: { rob1: 0, rob2: 1, n: 2 },
        dataStructures: [
          {
            type: "array",
            label: "Houses (nums)",
            values: [1, 2, 3, 1],
            highlights: { 1: "blue", 0: "slate" },
            pointers: [{ index: 1, label: "n", color: "blue" }]
          }
        ],
        explanation: "Update: rob1 becomes 0, rob2 becomes 1. Max loot so far is 1."
      },
      {
        id: 3,
        title: "Process House 2",
        description: "temp = max(n + rob1, rob2) -> max(2 + 0, 1) = 2",
        variables: { rob1: 1, rob2: 2, n: 3 },
        dataStructures: [
          {
            type: "array",
            label: "Houses (nums)",
            values: [1, 2, 3, 1],
            highlights: { 2: "blue", 1: "slate" },
            pointers: [{ index: 2, label: "n", color: "blue" }]
          }
        ],
        explanation: "Update: rob1 becomes 1, rob2 becomes 2. Max loot so far is 2."
      },
      {
        id: 4,
        title: "Process House 3",
        description: "temp = max(n + rob1, rob2) -> max(3 + 1, 2) = 4",
        variables: { rob1: 2, rob2: 4, n: 1 },
        dataStructures: [
          {
            type: "array",
            label: "Houses (nums)",
            values: [1, 2, 3, 1],
            highlights: { 3: "blue", 2: "slate" },
            pointers: [{ index: 3, label: "n", color: "blue" }]
          }
        ],
        explanation: "Update: rob1 becomes 2, rob2 becomes 4. Max loot so far is 4."
      },
      {
        id: 5,
        title: "Process House 4",
        description: "temp = max(n + rob1, rob2) -> max(1 + 2, 4) = 4",
        variables: { rob1: 4, rob2: 4 },
        dataStructures: [
          {
            type: "array",
            label: "Houses (nums)",
            values: [1, 2, 3, 1],
            highlights: { 3: "slate" },
            pointers: []
          }
        ],
        explanation: "Finished loop. Return rob2.",
        emphasis: "Return 4"
      }
    ]
  },
  eli5: {
    analogy: "Imagine walking down a street with money bags in front of houses. You have two pockets: one for the maximum money you collected up to two houses ago, and one for the maximum money up to the previous house. At the current house, you do a quick calculation: 'Should I take this bag and add it to my first pocket? Or should I just keep what's in my second pocket?' You pick whichever is bigger, and then you step forward.",
    simpleExplanation: "We don't need to try every single combination of houses. We just need to keep track of the best possible loot we could have gotten at the previous two houses. At any new house, our best choice is either to rob it (meaning we must add its value to the loot from two houses ago) or skip it (meaning we keep the loot from the previous house).",
    steps: [
      "Keep track of two numbers: `rob1` (loot from two houses ago) and `rob2` (loot from previous house).",
      "Look at the first house. The max loot is just that house's value.",
      "Look at the second house. The max loot is the larger of the first or second house.",
      "For every house after that, ask: is it better to rob THIS house + `rob1`, or just keep `rob2`?",
      "Update your `rob1` and `rob2` numbers and move to the next house.",
      "When you reach the end of the street, `rob2` holds the maximum possible money."
    ]
  },
  edgeCases: [
    {
      input: "nums = [5]",
      output: "5",
      explanation: "Only one house, so rob it."
    },
    {
      input: "nums = [2, 1]",
      output: "2",
      explanation: "Two houses, pick the one with more money."
    }
  ],
  commonMistakes: [
    "Overcomplicating the DP state by using a full array `dp = new Array(n)` when only two variables are needed.",
    "Off-by-one errors when initializing the DP array or the `rob1`/`rob2` variables."
  ],
  interviewTips: [
    "This is a quintessential 1D DP problem. If you can solve this, you can solve many other 1D DP problems.",
    "Mentioning that you can optimize the space complexity from O(N) to O(1) by noticing that you only need the last two values is a huge plus."
  ],
  followUpQuestions: [
    "What if the houses are arranged in a circle? (House Robber II)",
    "What if the houses form a binary tree? (House Robber III)"
  ],
  relatedProblems: ["House Robber II", "House Robber III", "Delete and Earn", "Climbing Stairs"],
  prerequisites: ["Dynamic Programming"],
  testCases: [
    { input: "[1,2,3,1]", expectedOutput: "4" },
    { input: "[2,7,9,3,1]", expectedOutput: "12" },
    { input: "[0]", expectedOutput: "0" }
  ]
};
