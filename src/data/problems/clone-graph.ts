import { Problem } from "@/types/problem";

export const cloneGraph: Problem = {
  id: "clone-graph",
  title: "Clone Graph",
  slug: "clone-graph",
  difficulty: "medium",
  categories: ["Graphs", "DFS", "BFS", "Hash Maps"],
  patterns: ["Graph Traversal", "Deep Copy"],
  companies: ["Facebook", "Amazon", "Google", "Microsoft", "Pinterest"],
  description: `Given a reference of a node in a **connected** undirected graph.

Return a **deep copy** (clone) of the graph.

Each node in the graph contains a value (\`int\`) and a list (\`List[Node]\`) of its neighbors.

\`\`\`
class Node {
    public int val;
    public List<Node> neighbors;
}
\`\`\`

**Test case format:**
For simplicity, each node's value is the same as the node's index (1-indexed). For example, the first node with \`val == 1\`, the second node with \`val == 2\`, and so on. The graph is represented in the test case using an adjacency list.`,
  constraints: [
    "The number of nodes in the graph is in the range [0, 100].",
    "1 <= Node.val <= 100",
    "Node.val is unique for each node.",
    "There are no repeated edges and no self-loops in the graph.",
    "The Graph is connected and all nodes can be visited starting from the given node."
  ],
  examples: [
    {
      input: "adjList = [[2,4],[1,3],[2,4],[1,3]]",
      output: "[[2,4],[1,3],[2,4],[1,3]]",
      explanation: "There are 4 nodes in the graph.\\n1st node (val = 1)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).\\n2nd node (val = 2)'s neighbors are 1st node (val = 1) and 3rd node (val = 3).\\n3rd node (val = 3)'s neighbors are 2nd node (val = 2) and 4th node (val = 4).\\n4th node (val = 4)'s neighbors are 1st node (val = 1) and 3rd node (val = 3)."
    },
    {
      input: "adjList = [[]]",
      output: "[[]]",
      explanation: "Note that the input contains one empty list. The graph consists of only one node with val = 1 and it does not have any neighbors."
    },
    {
      input: "adjList = []",
      output: "[]",
      explanation: "This an empty graph, it does not have any nodes."
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

/**
 * @param {_Node} node
 * @return {_Node}
 */
function cloneGraph(node) {
    // Write your code here
};`,
    instructions: "Return a deep copy of the graph."
  },
  hints: [
    "You need to traverse the graph using DFS or BFS. But how do you avoid an infinite loop in a graph with cycles?",
    "Use a Hash Map to keep track of nodes you have already cloned.",
    "The keys in the Hash Map should be the original nodes, and the values should be the newly cloned nodes.",
    "When you visit a node, first check if it's in the Hash Map. If it is, return the cloned node from the map. If it isn't, create a new clone, put it in the map, and recursively clone its neighbors."
  ],
  interactiveQuestions: [
    {
      question: "Why MUST we use a Hash Map (or array mapping) when cloning a graph?",
      options: [
        "To speed up the traversal process.",
        "To easily sort the nodes by value at the end.",
        "To keep track of original-to-clone mappings, preventing infinite loops and ensuring we don't duplicate nodes that have multiple incoming edges.",
        "To save memory compared to recursion."
      ],
      correctIndex: 2,
      explanation: "Graphs can have cycles (e.g., A connects to B, B connects to A). If we don't remember that we already created a clone for 'A', we'll infinitely try to clone A -> B -> A -> B."
    }
  ],
  coreInsight: {
    title: "The Original-to-Clone Map",
    explanation: "The core challenge is keeping track of what has already been copied. By maintaining a mapping of `OriginalNode -> ClonedNode`, we serve two purposes: 1) We prevent infinite loops (if the node is in the map, we've visited it). 2) We correctly wire up connections to the same shared cloned object."
  },
  bruteForce: {
    explanation: "A naive approach without a visited map would just recursively call `clone(neighbor)`. In a graph with cycles, this results in an infinite loop (Stack Overflow).",
    complexity: {
      time: "Infinite",
      space: "Infinite",
      timeExplanation: "It will never stop traversing the cycle.",
      spaceExplanation: "Stack overflow."
    },
    code: {
      python: {
        code: `# BAD APPROACH - Infinite Recursion
def cloneGraph(node):
    if not node: return None
    
    # Create clone
    clone = Node(node.val)
    
    # Recursively clone neighbors without a visited check
    for n in node.neighbors:
        clone.neighbors.append(cloneGraph(n)) # INFINITE LOOP!
        
    return clone`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Infinite Loop",
        description: "Node 1 connects to Node 2. Node 2 connects to Node 1.",
        variables: {},
        dataStructures: [
          {
            type: "graph",
            label: "Original Graph",
            nodes: [
              { id: "1", label: "1", x: 50, y: 50, highlight: "red" },
              { id: "2", label: "2", x: 150, y: 50 }
            ],
            edges: [
              { from: "1", to: "2" }
            ]
          }
        ],
        explanation: "1 clones 2. 2 clones 1. 1 clones 2... forever."
      }
    ]
  },
  optimal: {
    explanation: "We use Depth-First Search (DFS) with a Hash Map (`old_to_new`). The function `dfs(node)` creates a new cloned node, puts it in the map (`old_to_new[node] = clone`), and then iterates through the original node's neighbors. For each neighbor, it recursively calls `dfs(neighbor)` and appends the result to `clone.neighbors`. If `dfs` is called on a node that is already in the map, it simply returns `old_to_new[node]`.",
    complexity: {
      time: "O(V + E)",
      space: "O(V)",
      timeExplanation: "V is the number of vertices (nodes) and E is the number of edges. We visit every node and every edge exactly once.",
      spaceExplanation: "The Hash Map stores V entries. The recursion stack can also go V deep."
    },
    code: {
      python: {
        code: `class Node:
    def __init__(self, val = 0, neighbors = None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []

def cloneGraph(node):
    if not node:
        return None
        
    old_to_new = {}
    
    def dfs(node):
        if node in old_to_new:
            return old_to_new[node]
            
        # Create clone
        copy = Node(node.val)
        old_to_new[node] = copy
        
        # Clone neighbors
        for nei in node.neighbors:
            copy.neighbors.append(dfs(nei))
            
        return copy
        
    return dfs(node)`
      },
      javascript: {
        code: `/**
 * // Definition for a _Node.
 * function _Node(val, neighbors) {
 *    this.val = val === undefined ? 0 : val;
 *    this.neighbors = neighbors === undefined ? [] : neighbors;
 * };
 */

function cloneGraph(node) {
    if (!node) return null;
    
    const oldToNew = new Map();
    
    const dfs = (node) => {
        if (oldToNew.has(node)) {
            return oldToNew.get(node);
        }
        
        const copy = new _Node(node.val);
        oldToNew.set(node, copy);
        
        for (let nei of node.neighbors) {
            copy.neighbors.push(dfs(nei));
        }
        
        return copy;
    };
    
    return dfs(node);
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Start DFS at Node 1",
        description: "Node 1 is not in map. Create Clone 1 and add to map.",
        variables: { current: "1", map: "{ 1: Clone1 }" },
        dataStructures: [
          {
            type: "graph",
            label: "Original Graph",
            nodes: [
              { id: "1", label: "1", x: 50, y: 50, highlight: "blue" },
              { id: "2", label: "2", x: 150, y: 50 }
            ],
            edges: [
              { from: "1", to: "2" }
            ]
          },
          {
            type: "graph",
            label: "Cloned Graph",
            nodes: [
              { id: "c1", label: "1'", x: 50, y: 50, highlight: "green" }
            ],
            edges: []
          }
        ],
        explanation: "Next, we iterate over Node 1's neighbors (Node 2)."
      },
      {
        id: 2,
        title: "DFS on Node 2",
        description: "Node 2 is not in map. Create Clone 2 and add to map.",
        variables: { current: "2", map: "{ 1: Clone1, 2: Clone2 }" },
        dataStructures: [
          {
            type: "graph",
            label: "Original Graph",
            nodes: [
              { id: "1", label: "1", x: 50, y: 50, highlight: "slate" },
              { id: "2", label: "2", x: 150, y: 50, highlight: "blue" }
            ],
            edges: [
              { from: "1", to: "2" }
            ]
          },
          {
            type: "graph",
            label: "Cloned Graph",
            nodes: [
              { id: "c1", label: "1'", x: 50, y: 50, highlight: "slate" },
              { id: "c2", label: "2'", x: 150, y: 50, highlight: "green" }
            ],
            edges: []
          }
        ],
        explanation: "Next, we iterate over Node 2's neighbors (Node 1)."
      },
      {
        id: 3,
        title: "Cycle Detected (Node 1)",
        description: "Node 2 asks for Node 1. Node 1 IS in the map! Return Clone 1.",
        variables: { current: "1", map: "..." },
        dataStructures: [
          {
            type: "graph",
            label: "Original Graph",
            nodes: [
              { id: "1", label: "1", x: 50, y: 50, highlight: "amber" },
              { id: "2", label: "2", x: 150, y: 50, highlight: "blue" }
            ],
            edges: [
              { from: "1", to: "2" }
            ]
          },
          {
            type: "graph",
            label: "Cloned Graph",
            nodes: [
              { id: "c1", label: "1'", x: 50, y: 50, highlight: "amber" },
              { id: "c2", label: "2'", x: 150, y: 50, highlight: "green" }
            ],
            edges: [
              { from: "c2", to: "c1" }
            ]
          }
        ],
        explanation: "By returning the existing Clone 1, we successfully link Clone 2 -> Clone 1 without infinite recursion."
      },
      {
        id: 4,
        title: "Finish Cloning",
        description: "DFS backtracks to Node 1. Link Clone 1 -> Clone 2.",
        variables: { current: "1" },
        dataStructures: [
          {
            type: "graph",
            label: "Original Graph",
            nodes: [
              { id: "1", label: "1", x: 50, y: 50, highlight: "slate" },
              { id: "2", label: "2", x: 150, y: 50, highlight: "slate" }
            ],
            edges: [
              { from: "1", to: "2" }
            ]
          },
          {
            type: "graph",
            label: "Cloned Graph",
            nodes: [
              { id: "c1", label: "1'", x: 50, y: 50, highlight: "green" },
              { id: "c2", label: "2'", x: 150, y: 50, highlight: "slate" }
            ],
            edges: [
              { from: "c1", to: "c2" }
            ]
          }
        ],
        explanation: "The graph is completely cloned.",
        emphasis: "Return Clone 1"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you are making a copy of a large Lego structure. You have a notebook (the Hash Map). You pick up a piece, make an exact replica of it, and write down in your notebook: 'Original Red Block -> New Red Block'. Then you look at what's attached to the original block. For every attached piece, you check your notebook. If you already made a copy of it, you just snap the existing copies together. If you haven't, you make a new copy, write it in the notebook, and snap them together. This stops you from accidentally making 10 copies of a piece that only appears once but is connected to many things.",
    simpleExplanation: "We need to make a copy of everything, but graphs can loop back on themselves. So, we use a dictionary. The 'key' is the original node, and the 'value' is the new copy we made. Whenever we need to copy a node, we first check the dictionary. If it's already there, we just use the copy we already made! This prevents us from going in circles forever.",
    steps: [
      "If the input node is null, return null.",
      "Create a dictionary to store Original Nodes as keys and Copied Nodes as values.",
      "Start exploring the graph (using DFS).",
      "For the current node, check the dictionary. If it's there, return the copy.",
      "If not, create a new copied node and immediately put it in the dictionary.",
      "Look at all the neighbors of the original node. For each neighbor, recursively call your explore function.",
      "Add the returned copies to the new node's neighbor list."
    ]
  },
  edgeCases: [
    {
      input: "adjList = []",
      output: "[]",
      explanation: "Empty graph (null node). Return null."
    },
    {
      input: "adjList = [[]]",
      output: "[[]]",
      explanation: "A graph with 1 node and 0 edges. We create the clone and return it with an empty neighbor list."
    }
  ],
  commonMistakes: [
    "Not adding the newly created clone to the map BEFORE iterating over its neighbors. If you wait until after the neighbors are processed, you'll hit an infinite loop.",
    "Using the node's `val` as the key in the Hash Map. While it works if values are guaranteed unique (as in this specific problem), it fails in real-world graphs where multiple nodes can have the same value. Use the *reference* to the node as the key."
  ],
  interviewTips: [
    "This is the quintessential graph traversal problem. It tests if you know how to handle cycles using a 'visited' set/map.",
    "You can also solve this using Breadth-First Search (BFS) and a Queue. DFS is usually shorter to write."
  ],
  followUpQuestions: [
    "How would you solve this iteratively using BFS instead of DFS recursion?",
    "What if the graph was directed?"
  ],
  relatedProblems: ["Copy List with Random Pointer", "Clone N-ary Tree"],
  prerequisites: ["Graphs", "DFS/BFS", "Hash Maps"],
  testCases: [
    { input: "[[2,4],[1,3],[2,4],[1,3]]", expectedOutput: "[[2,4],[1,3],[2,4],[1,3]]" },
    { input: "[[]]", expectedOutput: "[[]]" },
    { input: "[]", expectedOutput: "[]" }
  ]
};
