import { Problem } from "@/types/problem";

export const maxDepthBinaryTree: Problem = {
  id: "max-depth-binary-tree",
  title: "Maximum Depth of Binary Tree",
  slug: "max-depth-tree",
  difficulty: "easy",
  categories: ["Trees", "DFS", "BFS"],
  patterns: ["DFS", "Recursion"],
  companies: ["Google", "Amazon", "Apple", "LinkedIn", "Microsoft"],
  description: `Given the \`root\` of a binary tree, return *its maximum depth*.

A binary tree's **maximum depth** is the number of nodes along the longest path from the root node down to the farthest leaf node.`,
  constraints: [
    "The number of nodes in the tree is in the range [0, 10^4].",
    "-100 <= Node.val <= 100"
  ],
  examples: [
    {
      input: "root = [3,9,20,null,null,15,7]",
      output: "3",
      explanation: "The longest path is 3 -> 20 -> 15 or 3 -> 20 -> 7, which has 3 nodes."
    },
    {
      input: "root = [1,null,2]",
      output: "2"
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
 * @return {number}
 */
function maxDepth(root) {
    // Write your code here
};`,
    instructions: "Write a function to compute the max depth of a binary tree."
  },
  hints: [
    "If the root is null, what is the depth?",
    "If you know the maximum depth of the left subtree and the maximum depth of the right subtree, how can you find the maximum depth of the current tree?",
    "Max depth = 1 + max(left_depth, right_depth)"
  ],
  interactiveQuestions: [
    {
      question: "Which traversal method is most naturally suited for this problem?",
      options: [
        "In-order Traversal",
        "Depth-First Search (Post-order)",
        "Breadth-First Search (Level-order)",
        "Both DFS (Post-order) and BFS work equally well."
      ],
      correctIndex: 3,
      explanation: "DFS naturally computes depth by bubbling up the max depth from children. BFS also works naturally by counting the number of levels as you process the tree layer by layer."
    }
  ],
  coreInsight: {
    title: "Recursive Subproblems",
    explanation: "The depth of a tree is simply 1 (for the root) plus the depth of its deepest subtree. We can recursively ask the left and right children for their depths."
  },
  bruteForce: {
    explanation: "Using Breadth-First Search (BFS) / Level Order Traversal. We process the tree level by level using a Queue. The maximum depth is simply the number of levels we process.",
    complexity: {
      time: "O(N)",
      space: "O(W)",
      timeExplanation: "We visit each node exactly once.",
      spaceExplanation: "The queue holds at most the number of nodes in the widest level (W), which can be up to N/2 in a balanced tree."
    },
    code: {
      python: {
        code: `from collections import deque

def maxDepth(root):
    if not root:
        return 0
        
    queue = deque([root])
    depth = 0
    
    while queue:
        depth += 1
        level_size = len(queue)
        
        for _ in range(level_size):
            node = queue.popleft()
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)
                
    return depth`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "BFS / Level Order",
        description: "Process level by level.",
        variables: { depth: 0 },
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
          }
        ],
        explanation: "Queue initially has [3]. Depth = 0."
      }
    ]
  },
  optimal: {
    explanation: "Using Depth-First Search (DFS) with Recursion. If the node is null, the depth is 0. Otherwise, we recursively find the max depth of the left and right subtrees, take the maximum of the two, and add 1 for the current node.",
    complexity: {
      time: "O(N)",
      space: "O(H)",
      timeExplanation: "We visit each node exactly once to calculate its depth.",
      spaceExplanation: "The recursion stack will go as deep as the height of the tree (H). In the worst case (skewed tree), this is O(N). In the best case (balanced tree), it is O(log N)."
    },
    code: {
      python: {
        code: `def maxDepth(root):
    if not root:
        return 0
        
    left_depth = maxDepth(root.left)
    right_depth = maxDepth(root.right)
    
    return 1 + max(left_depth, right_depth)`
      },
      javascript: {
        code: `function maxDepth(root) {
    if (root === null) {
        return 0;
    }
    
    let leftDepth = maxDepth(root.left);
    let rightDepth = maxDepth(root.right);
    
    return 1 + Math.max(leftDepth, rightDepth);
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Visit Root",
        description: "Start at the root (3) and ask left and right subtrees for their depth.",
        variables: { current: 3 },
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
          }
        ],
        explanation: "maxDepth(3) calls maxDepth(9) and maxDepth(20)."
      },
      {
        id: 2,
        title: "Go Left",
        description: "Visit node 9.",
        variables: { current: 9 },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3,
              left: { value: 9, highlight: "blue" },
              right: {
                value: 20,
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          }
        ],
        explanation: "Node 9 has no children. It returns 1 + max(0, 0) = 1."
      },
      {
        id: 3,
        title: "Go Right",
        description: "Visit node 20.",
        variables: { current: 20 },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3,
              left: { value: 9, highlight: "green" },
              right: {
                value: 20, highlight: "blue",
                left: { value: 15 },
                right: { value: 7 }
              }
            }
          }
        ],
        explanation: "maxDepth(20) calls maxDepth(15) and maxDepth(7)."
      },
      {
        id: 4,
        title: "Leaf Nodes",
        description: "Visit leaves 15 and 7.",
        variables: { current: "15, 7" },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3,
              left: { value: 9, highlight: "green" },
              right: {
                value: 20,
                left: { value: 15, highlight: "blue" },
                right: { value: 7, highlight: "blue" }
              }
            }
          }
        ],
        explanation: "Both return 1. So node 20 gets max(1, 1) + 1 = 2."
      },
      {
        id: 5,
        title: "Combine Results",
        description: "Back to the root.",
        variables: { leftDepth: 1, rightDepth: 2 },
        dataStructures: [
          {
            type: "tree",
            label: "Tree",
            root: {
              value: 3, highlight: "blue",
              left: { value: 9, highlight: "green" },
              right: {
                value: 20, highlight: "green",
                left: { value: 15, highlight: "green" },
                right: { value: 7, highlight: "green" }
              }
            }
          }
        ],
        explanation: "Root takes max(1, 2) + 1 = 3.",
        emphasis: "Return 3"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you are standing at the base of a tree, trying to figure out how many branches you have to climb to reach the highest leaf. You ask the two branches right above you: 'Hey, how far to your highest leaf?' They don't know, so they ask their branches, and so on. The leaves say '0 branches above me!'. The branch below hears that, adds 1 for itself, and yells down '1 branch!'. When you hear both numbers, you pick the bigger one and add 1.",
    simpleExplanation: "To find the maximum depth of a tree, look at the left side and the right side. Whichever side is deeper, take that number and add 1 to it. We keep doing this for every branch until we reach the bottom leaves.",
    steps: [
      "If there is no tree (null), the depth is 0.",
      "Ask the left branch: 'What is your maximum depth?'",
      "Ask the right branch: 'What is your maximum depth?'",
      "Compare the two numbers you got back.",
      "Take the larger number and add 1 (for the current node you are standing on).",
      "That's your maximum depth!"
    ]
  },
  edgeCases: [
    {
      input: "root = []",
      output: "0",
      explanation: "An empty tree has a depth of 0."
    },
    {
      input: "root = [1]",
      output: "1",
      explanation: "A tree with only a root node has a depth of 1."
    }
  ],
  commonMistakes: [
    "Forgetting the base case (`if not root: return 0`), which causes a Null Pointer Exception or infinite recursion.",
    "Returning `left_depth + right_depth + 1` instead of `max(left_depth, right_depth) + 1`."
  ],
  interviewTips: [
    "Recursion is extremely elegant for trees. Master the pattern: Base case -> Recursive calls -> Combine results.",
    "Interviewers might ask you to implement it iteratively (using a Stack or Queue) if you provide the recursive solution."
  ],
  followUpQuestions: [
    "Can you implement this iteratively using BFS (Level Order Traversal)?",
    "Can you implement this iteratively using DFS (with a Stack)?"
  ],
  relatedProblems: ["Minimum Depth of Binary Tree", "Balanced Binary Tree", "Diameter of Binary Tree"],
  prerequisites: ["Trees", "Recursion", "DFS"],
  testCases: [
    { input: "[3,9,20,null,null,15,7]", expectedOutput: "3" },
    { input: "[1,null,2]", expectedOutput: "2" }
  ]
};
