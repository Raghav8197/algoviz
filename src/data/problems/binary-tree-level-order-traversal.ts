import { Problem } from "@/types/problem";

export const levelOrderTraversal: Problem = {
  id: "level-order",
  title: "Binary Tree Level Order Traversal",
  slug: "level-order",
  difficulty: "medium",
  categories: ["Trees", "BFS"],
  patterns: ["BFS"],
  companies: ["LinkedIn", "Amazon", "Microsoft", "Apple", "Facebook"],
  description: `Given the \`root\` of a binary tree, return *the level order traversal of its nodes' values*. (i.e., from left to right, level by level).`,
  constraints: [
    "The number of nodes in the tree is in the range [0, 2000].",
    "-1000 <= Node.val <= 1000"
  ],
  examples: [
    {
      input: "root = [3,9,20,null,null,15,7]",
      output: "[[3],[9,20],[15,7]]"
    },
    {
      input: "root = [1]",
      output: "[[1]]"
    },
    {
      input: "root = []",
      output: "[]"
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
function levelOrder(root) {
    // Write your code here
};`,
    instructions: "Return a 2D array representing the level-by-level traversal."
  },
  hints: [
    "How can you process nodes strictly level by level? A Queue is perfect for this (First In, First Out).",
    "If you put the root in the queue, then loop while the queue isn't empty, how do you know which nodes belong to the *current* level?",
    "Before processing the children, take the `size` of the queue. That `size` tells you exactly how many nodes are on the current level. Loop `size` times to pull them off the queue, adding their children to the back of the queue for the next level."
  ],
  interactiveQuestions: [
    {
      question: "Why do we measure the `length` of the queue at the start of each level's loop?",
      options: [
        "To prevent infinite loops.",
        "To know exactly how many nodes to pop off for the current level, before the next level's nodes get mixed into the queue.",
        "To allocate the correct amount of memory for the resulting array.",
        "It's just an optimization to make the code run faster."
      ],
      correctIndex: 1,
      explanation: "Since we push children (the next level) into the exact same queue we are popping from, taking the initial length tells us where the current level ends and the next level begins."
    }
  ],
  coreInsight: {
    title: "Queue the Next Level",
    explanation: "By using a Queue, we guarantee that we visit nodes in the exact order they appear, top-to-bottom, left-to-right. Taking a 'snapshot' of the queue size at the start of a level ensures we group the outputs correctly."
  },
  bruteForce: {
    explanation: "You could use DFS and pass the current `level` down as a parameter. When you visit a node, you append its value to `results[level]`. This is actually highly optimal in terms of time, but conceptually, BFS is the standard 'Level Order' approach.",
    complexity: {
      time: "O(N)",
      space: "O(N)",
      timeExplanation: "Visits every node once.",
      spaceExplanation: "Space for the results array and the call stack (up to O(N) if skewed)."
    },
    code: {
      python: {
        code: `def levelOrder(root):
    res = []
    
    def dfs(node, level):
        if not node:
            return
            
        if len(res) == level:
            res.append([])
            
        res[level].append(node.val)
        dfs(node.left, level + 1)
        dfs(node.right, level + 1)
        
    dfs(root, 0)
    return res`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "DFS Approach",
        description: "DFS visits nodes deep first, placing them into the correct bucket using a 'level' parameter.",
        variables: {},
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3,
              left: { value: 9 },
              right: {
                value: 20,
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          }
        ],
        explanation: "While this works, Breadth-First Search (BFS) is the most intuitive and direct way to solve a 'Level Order' problem."
      }
    ]
  },
  optimal: {
    explanation: "We use Breadth-First Search (BFS) with a Queue. We start by pushing the `root` into the queue. In a loop, we check how many nodes are in the queue (`level_size`). We then loop exactly `level_size` times, popping a node, adding its value to a `current_level` list, and pushing its `left` and `right` children into the queue. After the inner loop, we append `current_level` to our final results.",
    complexity: {
      time: "O(N)",
      space: "O(N)",
      timeExplanation: "We visit each node exactly once.",
      spaceExplanation: "The queue will hold at most the number of nodes in the widest level, which is roughly N/2 for a full binary tree. The result array also takes O(N) space."
    },
    code: {
      python: {
        code: `from collections import deque

def levelOrder(root):
    if not root:
        return []
        
    res = []
    queue = deque([root])
    
    while queue:
        level_size = len(queue)
        current_level = []
        
        for _ in range(level_size):
            node = queue.popleft()
            current_level.append(node.val)
            
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
                
        res.append(current_level)
        
    return res`
      },
      javascript: {
        code: `function levelOrder(root) {
    if (!root) return [];
    
    const res = [];
    const queue = [root];
    
    while (queue.length > 0) {
        const levelSize = queue.length;
        const currentLevel = [];
        
        for (let i = 0; i < levelSize; i++) {
            const node = queue.shift();
            currentLevel.push(node.val);
            
            if (node.left) queue.push(node.left);
            if (node.right) queue.push(node.right);
        }
        
        res.push(currentLevel);
    }
    
    return res;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Queue",
        description: "Push the root into the queue.",
        variables: { levelSize: 1, currentLevel: "[]", res: "[]" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "blue",
              left: { value: 9 },
              right: {
                value: 20,
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          },
          {
            type: "array",
            label: "Queue",
            values: [3],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "Queue has 1 node. Level size is 1."
      },
      {
        id: 2,
        title: "Process Level 0",
        description: "Pop 3. Push its children 9 and 20 into the queue.",
        variables: { currentLevel: "[3]", res: "[]" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "slate",
              left: { value: 9, highlight: "blue" },
              right: {
                value: 20, highlight: "blue",
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          },
          {
            type: "array",
            label: "Queue",
            values: [9, 20],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "Inner loop finished. Append [3] to results."
      },
      {
        id: 3,
        title: "Start Level 1",
        description: "Queue has 2 nodes (9, 20). Level size is 2.",
        variables: { levelSize: 2, currentLevel: "[]", res: "[[3]]" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "slate",
              left: { value: 9, highlight: "amber" },
              right: {
                value: 20, highlight: "amber",
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          },
          {
            type: "array",
            label: "Queue",
            values: [9, 20],
            highlights: { 0: "amber", 1: "amber" },
            pointers: []
          }
        ],
        explanation: "We will loop exactly 2 times to process this level."
      },
      {
        id: 4,
        title: "Process Level 1 (Node 9)",
        description: "Pop 9. It has no children to push.",
        variables: { currentLevel: "[9]", res: "[[3]]" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "slate",
              left: { value: 9, highlight: "slate" },
              right: {
                value: 20, highlight: "amber",
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          },
          {
            type: "array",
            label: "Queue",
            values: [20],
            highlights: { 0: "amber" },
            pointers: []
          }
        ],
        explanation: "1 iteration remaining for this level."
      },
      {
        id: 5,
        title: "Process Level 1 (Node 20)",
        description: "Pop 20. Push children 15 and 7.",
        variables: { currentLevel: "[9, 20]", res: "[[3]]" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "slate",
              left: { value: 9, highlight: "slate" },
              right: {
                value: 20, highlight: "slate",
                left: { value: 15, highlight: "blue" },
                right: { value: 7, highlight: "blue" }
              }
            }
          },
          {
            type: "array",
            label: "Queue",
            values: [15, 7],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "Inner loop finished. Append [9, 20] to results."
      },
      {
        id: 6,
        title: "Process Level 2",
        description: "Queue has 2 nodes (15, 7). Pop both. No children.",
        variables: { currentLevel: "[15, 7]", res: "[[3], [9, 20]]" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "slate",
              left: { value: 9, highlight: "slate" },
              right: {
                value: 20, highlight: "slate",
                left: { value: 15, highlight: "slate" },
                right: { value: 7, highlight: "slate" }
              }
            }
          },
          {
            type: "array",
            label: "Queue",
            values: [],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "Append [15, 7] to results. Queue is now empty, algorithm finishes.",
        emphasis: "Return [[3], [9, 20], [15, 7]]"
      }
    ]
  },
  eli5: {
    analogy: "Imagine standing at the top of a pyramid-shaped cheering squad. You want to write down everyone's name, row by row. You take the person at the top, write their name, and tell them to send their two immediate subordinates to the back of a waiting line. Then, you see how many people are in the waiting line (that's row 2). You process exactly that many people, writing their names and telling them to send *their* subordinates to the back of the line. Because you only ever pull from the front of the line, you naturally finish row 2 before you ever touch the people from row 3.",
    simpleExplanation: "We use a 'first come, first served' waiting line (Queue). We put the top node in. Then we see how many are in line (e.g., 1). We let that 1 node out, and it puts its children at the back of the line. Now the line has 2 nodes. We let those 2 out, and they put their children at the back. We just repeat this until the line is empty.",
    steps: [
      "Create an empty waiting line (Queue) and an empty list of results.",
      "Put the very top of the tree in the waiting line.",
      "Count how many people are in the line RIGHT NOW. That number is 'N'.",
      "Let exactly 'N' people out of the line, one by one.",
      "For each person you let out, write down their value, and tell their left and right children to get in the back of the line.",
      "After you've let 'N' people out, take all the values you wrote down and add them as a single group to your results.",
      "Go back to Step 3, until the line is empty."
    ]
  },
  edgeCases: [
    {
      input: "root = []",
      output: "[]",
      explanation: "Empty tree. Return empty array."
    }
  ],
  commonMistakes: [
    "Not caching the queue length (`levelSize = queue.length`) before the inner loop. If you check `queue.length` dynamically in the loop condition, you will pull nodes from the NEXT level prematurely.",
    "Using `.shift()` in JavaScript on a regular array. While this works, `.shift()` is O(N) in JS. In an interview, it's worth mentioning that in production, you'd use a real Queue class for O(1) dequeues."
  ],
  interviewTips: [
    "BFS level-by-level traversal is a template you should memorize. It is the core logic for many other tree problems (like Zigzag Traversal, Right Side View, Minimum Depth, etc).",
    "Always remember the inner `for` loop that runs `size` times. That is the secret to grouping nodes by level."
  ],
  followUpQuestions: [
    "Can you return the traversal in a zigzag order (left-to-right, then right-to-left)?",
    "How would you find the 'Right Side View' of this tree using this same BFS pattern?"
  ],
  relatedProblems: ["Binary Tree Zigzag Level Order Traversal", "Binary Tree Right Side View", "Minimum Depth of Binary Tree"],
  prerequisites: ["Trees", "BFS", "Queues"],
  testCases: [
    { input: "[3,9,20,null,null,15,7]", expectedOutput: "[[3],[9,20],[15,7]]" },
    { input: "[1]", expectedOutput: "[[1]]" },
    { input: "[]", expectedOutput: "[]" }
  ]
};
