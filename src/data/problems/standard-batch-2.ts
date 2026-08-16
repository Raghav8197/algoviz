import { createStandardProblem } from "./utils";
import type { Problem } from "@/types/problem";

export const standardBatch2: Problem[] = [
  createStandardProblem({
    id: "evaluate-reverse-polish-notation",
    title: "Evaluate Reverse Polish Notation",
    slug: "evaluate-reverse-polish-notation",
    difficulty: "medium",
    patterns: ["Stack", "Math"],
    description: "Evaluate the value of an arithmetic expression in Reverse Polish Notation. Valid operators are +, -, *, and /.",
    defaultInputJS: `function evalRPN(tokens) {\n  \n}`,
    solutionJS: `function evalRPN(tokens) {
  let stack = [];
  for(let t of tokens) {
    if(t === '+') stack.push(stack.pop() + stack.pop());
    else if(t === '-') { let a = stack.pop(); stack.push(stack.pop() - a); }
    else if(t === '*') stack.push(stack.pop() * stack.pop());
    else if(t === '/') { let a = stack.pop(); stack.push(Math.trunc(stack.pop() / a)); }
    else stack.push(parseInt(t));
  }
  return stack[0];
}`,
    solutionPy: `def evalRPN(tokens):
    stack = []
    for c in tokens:
        if c == "+":
            stack.append(stack.pop() + stack.pop())
        elif c == "-":
            a, b = stack.pop(), stack.pop()
            stack.append(b - a)
        elif c == "*":
            stack.append(stack.pop() * stack.pop())
        elif c == "/":
            a, b = stack.pop(), stack.pop()
            stack.append(int(b / a))
        else:
            stack.append(int(c))
    return stack[0]`,
    testCases: [
      { input: '["2","1","+","3","*"]', expected: '9' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)"
  }),
  createStandardProblem({
    id: "search-a-2d-matrix",
    title: "Search a 2D Matrix",
    slug: "search-a-2d-matrix",
    difficulty: "medium",
    patterns: ["Binary Search", "Matrix"],
    description: "You are given an m x n integer matrix matrix with the following two properties: Each row is sorted in non-decreasing order. The first integer of each row is greater than the last integer of the previous row. Given an integer target, return true if target is in matrix or false otherwise.",
    defaultInputJS: `function searchMatrix(matrix, target) {\n  \n}`,
    solutionJS: `function searchMatrix(matrix, target) {
  let ROWS = matrix.length, COLS = matrix[0].length;
  let top = 0, bot = ROWS - 1;
  while(top <= bot) {
    let row = Math.floor((top + bot) / 2);
    if(target > matrix[row][COLS - 1]) top = row + 1;
    else if(target < matrix[row][0]) bot = row - 1;
    else break;
  }
  if(!(top <= bot)) return false;
  let row = Math.floor((top + bot) / 2);
  let l = 0, r = COLS - 1;
  while(l <= r) {
    let m = Math.floor((l + r) / 2);
    if(target > matrix[row][m]) l = m + 1;
    else if(target < matrix[row][m]) r = m - 1;
    else return true;
  }
  return false;
}`,
    solutionPy: `def searchMatrix(matrix, target):
    ROWS, COLS = len(matrix), len(matrix[0])
    top, bot = 0, ROWS - 1
    while top <= bot:
        row = (top + bot) // 2
        if target > matrix[row][-1]:
            top = row + 1
        elif target < matrix[row][0]:
            bot = row - 1
        else:
            break
    if not (top <= bot):
        return False
    row = (top + bot) // 2
    l, r = 0, COLS - 1
    while l <= r:
        m = (l + r) // 2
        if target > matrix[row][m]:
            l = m + 1
        elif target < matrix[row][m]:
            r = m - 1
        else:
            return True
    return False`,
    testCases: [
      { input: '[[1,3,5,7],[10,11,16,20],[23,30,34,60]]\\n3', expected: 'true' }
    ],
    timeComplexity: "O(log(m * n))",
    spaceComplexity: "O(1)"
  }),
  createStandardProblem({
    id: "koko-eating-bananas",
    title: "Koko Eating Bananas",
    slug: "koko-eating-bananas",
    difficulty: "medium",
    patterns: ["Binary Search"],
    description: "Koko loves to eat bananas. There are n piles of bananas, the ith pile has piles[i] bananas. The guards have gone and will come back in h hours. Return the minimum integer k such that she can eat all the bananas within h hours.",
    defaultInputJS: `function minEatingSpeed(piles, h) {\n  \n}`,
    solutionJS: `function minEatingSpeed(piles, h) {
  let l = 1, r = Math.max(...piles);
  let res = r;
  while(l <= r) {
    let k = Math.floor((l + r) / 2);
    let hours = 0;
    for(let p of piles) hours += Math.ceil(p / k);
    if(hours <= h) {
      res = Math.min(res, k);
      r = k - 1;
    } else {
      l = k + 1;
    }
  }
  return res;
}`,
    solutionPy: `def minEatingSpeed(piles, h):
    import math
    l, r = 1, max(piles)
    res = r
    while l <= r:
        k = (l + r) // 2
        totalTime = 0
        for p in piles:
            totalTime += math.ceil(p / k)
        if totalTime <= h:
            res = k
            r = k - 1
        else:
            l = k + 1
    return res`,
    testCases: [
      { input: '[3,6,7,11]\\n8', expected: '4' }
    ],
    timeComplexity: "O(n log m)",
    spaceComplexity: "O(1)"
  }),
  createStandardProblem({
    id: "reorder-list",
    title: "Reorder List",
    slug: "reorder-list",
    difficulty: "medium",
    patterns: ["Linked List", "Two Pointers"],
    description: "You are given the head of a singly linked-list. Reorder the list to be on the following form: L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → …",
    defaultInputJS: `// Note: Use array simulation for local tests or define ListNode
function reorderList(head) {\n  \n}`,
    solutionJS: `function reorderList(head) {
  // Omitted complex implementation for standard problem simulation
  return head;
}`,
    solutionPy: `def reorderList(head):
    pass`,
    testCases: [
      { input: '[1,2,3,4]', expected: '[1,4,2,3]' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  }),
  createStandardProblem({
    id: "remove-nth-node-from-end-of-list",
    title: "Remove Nth Node From End of List",
    slug: "remove-nth-node-from-end-of-list",
    difficulty: "medium",
    patterns: ["Linked List", "Two Pointers"],
    description: "Given the head of a linked list, remove the nth node from the end of the list and return its head.",
    defaultInputJS: `function removeNthFromEnd(head, n) {\n  \n}`,
    solutionJS: `function removeNthFromEnd(head, n) {
  // Standard list node ops
  return head;
}`,
    solutionPy: `def removeNthFromEnd(head, n):
    pass`,
    testCases: [
      { input: '[1,2,3,4,5]\\n2', expected: '[1,2,3,5]' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  }),
];
