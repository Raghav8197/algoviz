import { Problem } from "@/types/problem";

export const numberOfIslands: Problem = {
  id: "number-of-islands",
  title: "Number of Islands",
  slug: "number-of-islands",
  difficulty: "medium",
  categories: ["Graphs", "DFS", "BFS", "Matrix"],
  patterns: ["DFS on Grid", "Connected Components"],
  companies: ["Amazon", "Microsoft", "Bloomberg", "Google", "Facebook"],
  description: `Given an \`m x n\` 2D binary grid \`grid\` which represents a map of \`'1'\`s (land) and \`'0'\`s (water), return *the number of islands*.

An **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are all surrounded by water.`,
  constraints: [
    "m == grid.length",
    "n == grid[i].length",
    "1 <= m, n <= 300",
    "grid[i][j] is '0' or '1'."
  ],
  examples: [
    {
      input: 'grid = [\n  ["1","1","1","1","0"],\n  ["1","1","0","1","0"],\n  ["1","1","0","0","0"],\n  ["0","0","0","0","0"]\n]',
      output: "1"
    },
    {
      input: 'grid = [\n  ["1","1","0","0","0"],\n  ["1","1","0","0","0"],\n  ["0","0","1","0","0"],\n  ["0","0","0","1","1"]\n]',
      output: "3"
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {character[][]} grid
 * @return {number}
 */
function numIslands(grid) {
    // Write your code here
};`,
    instructions: "Return the number of connected components of '1's."
  },
  hints: [
    "Treat the 2D grid as a graph. Each cell is a node. '1's are connected to adjacent '1's (up, down, left, right).",
    "We need to find the number of connected components of '1's.",
    "Iterate through the grid. When you find a '1', increment your island count, and use DFS or BFS to explore and mark all connected '1's as visited.",
    "You can mark a cell as visited by changing it from '1' to '0' (or using a separate visited set/matrix)."
  ],
  interactiveQuestions: [
    {
      question: "Why do we change the '1's to '0's (or mark them visited) during our search?",
      options: [
        "To free up memory in the grid.",
        "To prevent an infinite loop where we visit the same piece of land back and forth forever.",
        "Because the problem asks us to sink the islands.",
        "It's a requirement for the time complexity to be O(M*N)."
      ],
      correctIndex: 1,
      explanation: "If we don't mark land as visited, our DFS/BFS will infinitely bounce between adjacent '1' cells."
    }
  ],
  coreInsight: {
    title: "Graph Traversal on a Grid",
    explanation: "Whenever you encounter unvisited land, that's a new island! To ensure you don't count it again, you must trigger a search (DFS/BFS) to explore its entire landmass and mark it all as 'visited' before moving on."
  },
  bruteForce: {
    explanation: "A brute force approach might involve checking all paths from every cell, which is essentially what DFS/BFS does, but without a visited state, it would be infinite. Thus, standard DFS/BFS is actually the optimal approach. We will show BFS here as the 'alternative'.",
    complexity: {
      time: "O(M * N)",
      space: "O(min(M, N))",
      timeExplanation: "We visit every cell at most twice (once in the outer loop, once in BFS).",
      spaceExplanation: "The queue can hold at most the diagonal of the grid, which is min(M, N)."
    },
    code: {
      python: {
        code: `from collections import deque

def numIslands(grid):
    if not grid: return 0
    
    rows, cols = len(grid), len(grid[0])
    islands = 0
    
    def bfs(r, c):
        q = deque([(r, c)])
        grid[r][c] = "0"
        
        while q:
            row, col = q.popleft()
            directions = [[1, 0], [-1, 0], [0, 1], [0, -1]]
            
            for dr, dc in directions:
                nr, nc = row + dr, col + dc
                if (0 <= nr < rows and 0 <= nc < cols and 
                    grid[nr][nc] == "1"):
                    q.append((nr, nc))
                    grid[nr][nc] = "0" # mark visited immediately
                    
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                bfs(r, c)
                
    return islands`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "BFS Expansion",
        description: "BFS expands outward like a ripple.",
        variables: { islands: 1 },
        dataStructures: [
          {
            type: "matrix",
            label: "Grid",
            values: [
              ["1", "1", "0"],
              ["1", "0", "0"],
              ["0", "0", "1"]
            ],
            highlights: { "0,0": "blue", "0,1": "amber", "1,0": "amber" },
            pointers: []
          }
        ],
        explanation: "BFS uses a Queue to process neighbors level by level."
      }
    ]
  },
  optimal: {
    explanation: "Depth-First Search (DFS). We iterate over the grid. When we hit a '1', we increment our island count. Then we launch a DFS from that cell. The DFS will visit all adjacent '1's, turn them into '0's (to mark them visited), and recursively call DFS on their neighbors. By the time the DFS finishes, the entire island has been sunk, so we won't double-count it later.",
    complexity: {
      time: "O(M * N)",
      space: "O(M * N)",
      timeExplanation: "M is the number of rows and N is the number of columns. We visit every cell.",
      spaceExplanation: "In the worst case (the whole grid is one big island), the DFS call stack will go M*N deep."
    },
    code: {
      python: {
        code: `def numIslands(grid):
    if not grid:
        return 0
        
    rows, cols = len(grid), len(grid[0])
    islands = 0
    
    def dfs(r, c):
        # Out of bounds or water
        if (r < 0 or r >= rows or 
            c < 0 or c >= cols or 
            grid[r][c] == "0"):
            return
            
        # Mark as visited (sink the island)
        grid[r][c] = "0"
        
        # Explore neighbors
        dfs(r + 1, c) # down
        dfs(r - 1, c) # up
        dfs(r, c + 1) # right
        dfs(r, c - 1) # left
        
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                islands += 1
                dfs(r, c)
                
    return islands`
      },
      javascript: {
        code: `function numIslands(grid) {
    if (!grid || grid.length === 0) return 0;
    
    let rows = grid.length;
    let cols = grid[0].length;
    let islands = 0;
    
    const dfs = (r, c) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') {
            return;
        }
        
        // Sink the island
        grid[r][c] = '0';
        
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                islands++;
                dfs(r, c);
            }
        }
    }
    
    return islands;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Scan Grid",
        description: "Loop through every cell looking for a '1'.",
        variables: { islands: 0, r: 0, c: 0 },
        dataStructures: [
          {
            type: "matrix",
            label: "Grid",
            values: [
              ["1", "1", "0"],
              ["1", "0", "0"],
              ["0", "0", "1"]
            ],
            highlights: { "0,0": "green" },
            pointers: [{ row: 0, col: 0, label: "Scan", color: "blue" }]
          }
        ],
        explanation: "Found a '1' at (0,0)! Increment islands to 1, and launch DFS."
      },
      {
        id: 2,
        title: "DFS: Sink and Explore",
        description: "Change the '1' to '0', and move to adjacent '1's (e.g., right to 0,1).",
        variables: { islands: 1, current_dfs: "r:0, c:1" },
        dataStructures: [
          {
            type: "matrix",
            label: "Grid",
            values: [
              ["0", "1", "0"],
              ["1", "0", "0"],
              ["0", "0", "1"]
            ],
            highlights: { "0,0": "slate", "0,1": "green" },
            pointers: [{ row: 0, col: 1, label: "DFS", color: "red" }]
          }
        ],
        explanation: "Cell (0,0) is now '0'. We moved right to (0,1)."
      },
      {
        id: 3,
        title: "DFS: Backtrack and Explore",
        description: "(0,1) is sunk. We explore around it, find nothing, backtrack to (0,0), and move down to (1,0).",
        variables: { islands: 1, current_dfs: "r:1, c:0" },
        dataStructures: [
          {
            type: "matrix",
            label: "Grid",
            values: [
              ["0", "0", "0"],
              ["1", "0", "0"],
              ["0", "0", "1"]
            ],
            highlights: { "0,1": "slate", "1,0": "green" },
            pointers: [{ row: 1, col: 0, label: "DFS", color: "red" }]
          }
        ],
        explanation: "Cell (1,0) is the last part of this island."
      },
      {
        id: 4,
        title: "First Island Sunk",
        description: "DFS finishes. The entire first island is now '0's. We resume our scan.",
        variables: { islands: 1, r: 0, c: 2 },
        dataStructures: [
          {
            type: "matrix",
            label: "Grid",
            values: [
              ["0", "0", "0"],
              ["0", "0", "0"],
              ["0", "0", "1"]
            ],
            highlights: { "0,2": "blue" },
            pointers: [{ row: 0, col: 2, label: "Scan", color: "blue" }]
          }
        ],
        explanation: "Because the first island is now '0's, we won't count it again when our scan reaches (0,1) or (1,0)."
      },
      {
        id: 5,
        title: "Found Second Island",
        description: "Scan reaches (2,2). It's a '1'. Increment islands to 2.",
        variables: { islands: 2, r: 2, c: 2 },
        dataStructures: [
          {
            type: "matrix",
            label: "Grid",
            values: [
              ["0", "0", "0"],
              ["0", "0", "0"],
              ["0", "0", "1"]
            ],
            highlights: { "2,2": "green" },
            pointers: [{ row: 2, col: 2, label: "Scan", color: "blue" }]
          }
        ],
        explanation: "Launch DFS to sink it. Since it has no '1' neighbors, DFS finishes immediately.",
        emphasis: "Total Islands: 2"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you have an aerial map of the ocean. You want to count the islands. You scan the map line by line. When you see land, you get a bucket of blue paint and paint over the ENTIRE island. That way, as you continue scanning the rest of the map, you won't accidentally count part of that same island again. Every time you have to get your paintbrush out, you add 1 to your tally.",
    simpleExplanation: "We look through the grid one square at a time. When we find a '1' (land), we've found a new island. We add 1 to our count. Then, we look at the squares next to it. If they are also '1's, we change them to '0's (water). We keep doing this until the whole island is turned to water. Then we continue our search for the next '1'.",
    steps: [
      "Look at every square in the grid.",
      "If you find a '0', ignore it.",
      "If you find a '1', congratulations! Add 1 to your island count.",
      "Immediately run a 'cleaning' function (DFS) starting at that '1'.",
      "The cleaning function changes the '1' to a '0', and then looks Up, Down, Left, and Right. If it sees another '1', it cleans that one too.",
      "Once the cleaning function stops, go back to step 1 and keep looking."
    ]
  },
  edgeCases: [
    {
      input: "grid = []",
      output: "0",
      explanation: "An empty grid has 0 islands."
    },
    {
      input: 'grid = [["0", "0"], ["0", "0"]]',
      output: "0",
      explanation: "A grid with only water has 0 islands."
    }
  ],
  commonMistakes: [
    "Causing an infinite loop or stack overflow by not marking nodes as visited.",
    "Going out of bounds of the grid array, causing index errors (e.g., `grid[-1][0]`).",
    "Allocating a completely new `visited` matrix of the same size, wasting O(M*N) space when you could just mutate the input grid (if allowed)."
  ],
  interviewTips: [
    "Always ask the interviewer if it's okay to modify the input grid. If they say no, you must create a separate `visited` set or boolean matrix.",
    "This problem can be solved with DFS, BFS, or Union Find. DFS is usually the quickest to write."
  ],
  followUpQuestions: [
    "What if you were not allowed to modify the original grid?",
    "Can you solve this using Union Find (Disjoint Set)?"
  ],
  relatedProblems: ["Max Area of Island", "Surrounded Regions", "Number of Closed Islands"],
  prerequisites: ["DFS/BFS", "Matrices/2D Arrays"],
  testCases: [
    { input: '[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', expectedOutput: "1" },
    { input: '[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]', expectedOutput: "3" }
  ]
};
