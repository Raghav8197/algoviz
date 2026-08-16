import { Problem } from "@/types/problem";

export const combinationSum: Problem = {
  id: "combination-sum",
  title: "Combination Sum",
  slug: "combination-sum",
  difficulty: "medium",
  categories: ["Backtracking", "Arrays"],
  patterns: ["Backtracking", "Subsets"],
  companies: ["Amazon", "Microsoft", "Airbnb", "Facebook", "Apple"],
  description: `Given an array of **distinct** integers \`candidates\` and a target integer \`target\`, return *a list of all **unique combinations** of* \`candidates\` *where the chosen numbers sum to* \`target\`. You may return the combinations in **any order**.

The **same** number may be chosen from \`candidates\` an **unlimited number of times**. Two combinations are unique if the frequency of at least one of the chosen numbers is different.`,
  constraints: [
    "1 <= candidates.length <= 30",
    "2 <= candidates[i] <= 40",
    "All elements of candidates are distinct.",
    "1 <= target <= 40"
  ],
  examples: [
    {
      input: "candidates = [2,3,6,7], target = 7",
      output: "[[2,2,3],[7]]",
      explanation: "2 and 3 are candidates, and 2 + 2 + 3 = 7. Note that 2 can be used multiple times.\\n7 is a candidate, and 7 = 7.\\nThese are the only two combinations."
    },
    {
      input: "candidates = [2,3,5], target = 8",
      output: "[[2,2,2,2],[2,3,3],[3,5]]"
    },
    {
      input: "candidates = [2], target = 1",
      output: "[]"
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
function combinationSum(candidates, target) {
    // Write your code here
};`,
    instructions: "Return all unique combinations that sum up to target."
  },
  hints: [
    "This problem asks for ALL possible combinations, which is a huge hint to use Backtracking (DFS).",
    "At every step in your recursion, you have a choice: you can either pick a candidate, or move on to the next candidate.",
    "Since you can pick the same candidate multiple times, if you choose to pick `candidates[i]`, your next recursive step should still consider `candidates[i]`.",
    "If your current sum exceeds the target, you've gone too far (return). If it equals the target, you've found a valid combination (add a copy of it to your results and return)."
  ],
  interactiveQuestions: [
    {
      question: "How do we avoid producing duplicate combinations like [2,3,2] and [2,2,3]?",
      options: [
        "Sort the final results array and use a Set to filter them.",
        "Pass the current index `i` into the recursive function, and only allow picking elements from index `i` onwards.",
        "It's impossible to avoid them during recursion, filtering at the end is the only way.",
        "Check if the combination already exists in the `res` array before pushing."
      ],
      correctIndex: 1,
      explanation: "By maintaining a 'start index' that we pass down, we prevent the algorithm from looking backward. If we are currently considering the candidate at index 1, we can never pick the candidate at index 0 again. This naturally forces an order (like [2,2,3]) and prevents permutations."
    }
  ],
  coreInsight: {
    title: "To Pick or Not To Pick",
    explanation: "At any point, we have two choices: 1) Pick the current number, subtract it from the target, and stay at the current number (since we can use it again). 2) Don't pick the current number, and move on to the next number."
  },
  bruteForce: {
    explanation: "There isn't really a 'brute force vs optimal' for generating all combinations. Backtracking IS the standard solution. An unoptimized backtracking approach might generate all permutations and then filter them, which is very slow.",
    complexity: {
      time: "O(2^Target)",
      space: "O(Target)",
      timeExplanation: "The recursion tree explores many invalid paths.",
      spaceExplanation: "Call stack goes deep."
    },
    code: {
      python: {
        code: `# Unoptimized approach that generates permutations
def combinationSum(candidates, target):
    res = []
    
    def dfs(path, current_sum):
        if current_sum == target:
            # Sort to prevent duplicates like [2,3,2] vs [2,2,3]
            sorted_path = sorted(path)
            if sorted_path not in res:
                res.append(sorted_path)
            return
        if current_sum > target:
            return
            
        for c in candidates:
            path.append(c)
            dfs(path, current_sum + c)
            path.pop()
            
    dfs([], 0)
    return res`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Permutation Generation",
        description: "Checking all permutations creates duplicates that must be filtered.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "Generated",
            values: ["[2,2,3]", "[2,3,2]", "[3,2,2]"],
            highlights: { 1: "red", 2: "red" },
            pointers: []
          }
        ],
        explanation: "Sorting and filtering at the end is inefficient."
      }
    ]
  },
  optimal: {
    explanation: "We use Backtracking with an index constraint. Our recursive function `dfs(i, current_path, total)` takes the current index `i`. At each step, we have two decisions branches: 1) Include `candidates[i]` in our path and call `dfs(i, current_path, total + candidates[i])`. 2) Skip `candidates[i]` entirely and call `dfs(i + 1, current_path, total)`. We stop when `total == target` (success) or `total > target` or `i >= len(candidates)` (failure).",
    complexity: {
      time: "O(2^T)",
      space: "O(T)",
      timeExplanation: "Where T is the target value. The number of nodes in the recursion tree can be loosely bounded by 2^T.",
      spaceExplanation: "The maximum depth of the recursion tree is T / min(candidates). The path array also takes space."
    },
    code: {
      python: {
        code: `def combinationSum(candidates, target):
    res = []
    
    def dfs(i, cur, total):
        if total == target:
            res.append(cur.copy())
            return
        if i >= len(candidates) or total > target:
            return
            
        # Decision 1: Include candidates[i]
        cur.append(candidates[i])
        dfs(i, cur, total + candidates[i])
        
        # Decision 2: NOT include candidates[i]
        cur.pop()
        dfs(i + 1, cur, total)
        
    dfs(0, [], 0)
    return res`
      },
      javascript: {
        code: `function combinationSum(candidates, target) {
    const res = [];
    
    const dfs = (i, cur, total) => {
        if (total === target) {
            res.push([...cur]);
            return;
        }
        if (i >= candidates.length || total > target) {
            return;
        }
        
        // Include candidates[i]
        cur.push(candidates[i]);
        dfs(i, cur, total + candidates[i]);
        
        // Skip candidates[i]
        cur.pop();
        dfs(i + 1, cur, total);
    };
    
    dfs(0, [], 0);
    return res;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Start Backtracking",
        description: "Target = 7. Candidates = [2, 3, 6, 7]. Start with empty path.",
        variables: { total: 0, path: "[]" },
        dataStructures: [
          {
            type: "tree",
            label: "Decision Tree",
            root: {
              value: "[] = 0", highlight: "blue"
            }
          }
        ],
        explanation: "At each step we decide: Keep using the current number, or move to the next."
      },
      {
        id: 2,
        title: "Include 2",
        description: "We pick 2. Path is [2]. Total is 2.",
        variables: { total: 2, path: "[2]" },
        dataStructures: [
          {
            type: "tree",
            label: "Decision Tree",
            root: {
              value: "[] = 0",
              left: { value: "[2] = 2", highlight: "blue" }
            }
          }
        ],
        explanation: "Since we can reuse numbers, our next choice will also consider 2."
      },
      {
        id: 3,
        title: "Include 2 again",
        description: "We pick 2 again. Path is [2, 2]. Total is 4.",
        variables: { total: 4, path: "[2, 2]" },
        dataStructures: [
          {
            type: "tree",
            label: "Decision Tree",
            root: {
              value: "[] = 0",
              left: {
                value: "[2] = 2",
                left: { value: "[2,2] = 4", highlight: "blue" }
              }
            }
          }
        ],
        explanation: "We can still add more."
      },
      {
        id: 4,
        title: "Include 2 (Exceed)",
        description: "Pick 2 again. Total is 6. Pick 2 again. Total is 8 (Exceeds 7!). Backtrack.",
        variables: { total: 6, path: "[2, 2, 2]" },
        dataStructures: [
          {
            type: "tree",
            label: "Decision Tree",
            root: {
              value: "...",
              left: {
                value: "[2,2] = 4",
                left: {
                  value: "[2,2,2] = 6",
                  left: { value: "[2,2,2,2]=8", highlight: "red" }
                }
              }
            }
          }
        ],
        explanation: "8 > 7. We return from this branch, pop the last 2, and try the next number."
      },
      {
        id: 5,
        title: "Include 3 (Found Match!)",
        description: "From [2, 2], we skip 2 and try 3. Total is 7!",
        variables: { total: 7, path: "[2, 2, 3]" },
        dataStructures: [
          {
            type: "tree",
            label: "Decision Tree",
            root: {
              value: "...",
              left: {
                value: "[2,2] = 4",
                left: { value: "..." },
                right: { value: "[2,2,3] = 7", highlight: "green" }
              }
            }
          }
        ],
        explanation: "We hit our target! We add [2, 2, 3] to our results, and continue backtracking to find others.",
        emphasis: "Add [2, 2, 3] to results"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you are at an unlimited buffet with plates of food worth 2, 3, 6, and 7 points. You want exactly 7 points on your tray. You start by picking up a 2-point plate. You can pick another 2. And another 2. Oh wait, that's 6. Another 2 makes 8 (too much!). So you put the last 2 back, and try the next plate, a 3. Now you have 2+2+3 = 7 points! You write down that combination, put the 3 back, and keep exploring other options.",
    simpleExplanation: "We explore different combinations by adding numbers one by one. If our sum gets too big, we 'backtrack' (take the last number off) and try a different number. If our sum hits the target exactly, we save that combination. To prevent finding the same combination twice in a different order, we enforce a rule: once we move on to the next number in the list, we are not allowed to go back to the previous ones.",
    steps: [
      "Keep track of the numbers you've picked so far (a path) and their total sum.",
      "If your sum equals the target, save the path!",
      "If your sum is greater than the target, stop this path.",
      "Otherwise, pick the current number, add it to your path, and repeat the process.",
      "When you are done trying the current number, take it OFF your path, and repeat the process using the NEXT number in the list."
    ]
  },
  edgeCases: [
    {
      input: "candidates = [2], target = 1",
      output: "[]",
      explanation: "Smallest candidate is larger than target. No combinations possible."
    }
  ],
  commonMistakes: [
    "Pushing `cur` directly to `res`. In JavaScript/Python, `cur` is a reference. As you pop elements off it later, the saved array in `res` will also empty out! You MUST push a copy (`[...cur]` or `cur.copy()`).",
    "Passing a loop through candidates inside the recursive function without restricting the start index, which leads to permutations."
  ],
  interviewTips: [
    "Whenever a question asks to return 'all combinations' or 'all permutations', it is almost guaranteed to be a Backtracking problem.",
    "Draw out the decision tree for the interviewer. It makes explaining your code much easier."
  ],
  followUpQuestions: [
    "What if the candidates array contains duplicates, and each number can only be used once? (Combination Sum II)",
    "What if you only need the *number* of combinations, not the actual combinations themselves? (Dynamic Programming - Coin Change II)"
  ],
  relatedProblems: ["Combination Sum II", "Combination Sum III", "Subsets", "Permutations"],
  prerequisites: ["Backtracking", "Recursion", "Trees"],
  testCases: [
    { input: "[2,3,6,7]\\n7", expectedOutput: "[[2,2,3],[7]]" },
    { input: "[2,3,5]\\n8", expectedOutput: "[[2,2,2,2],[2,3,3],[3,5]]" },
    { input: "[2]\\n1", expectedOutput: "[]" }
  ]
};
