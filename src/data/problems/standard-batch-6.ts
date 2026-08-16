import type { Problem } from "@/types/problem";
import { swapNodesInPairs } from "./swap-nodes-in-pairs";
import { reverseNodesInKGroup } from "./reverse-nodes-in-k-group";
import { removeDuplicatesFromSortedArray } from "./remove-duplicates-from-sorted-array";
import { removeElement } from "./remove-element";
import { findTheIndexOfTheFirstOccurrenceInAString } from "./find-the-index-of-the-first-occurrence-in-a-string";
import { divideTwoIntegers } from "./divide-two-integers";
import { substringWithConcatenationOfAllWords } from "./substring-with-concatenation-of-all-words";
import { longestValidParentheses } from "./longest-valid-parentheses";
import { searchInsertPosition } from "./search-insert-position";
import { sudokuSolver } from "./sudoku-solver";
import { countAndSay } from "./count-and-say";
import { combinationSumIi } from "./combination-sum-ii";
import { firstMissingPositive } from "./first-missing-positive";
import { multiplyStrings } from "./multiply-strings";
import { wildcardMatching } from "./wildcard-matching";
import { permutationsIi } from "./permutations-ii";
import { nQueens } from "./n-queens";
import { nQueensIi } from "./n-queens-ii";
import { maximumSubarray } from "./maximum-subarray";
import { lengthOfLastWord } from "./length-of-last-word";
import { spiralMatrixIi } from "./spiral-matrix-ii";
import { permutationSequence } from "./permutation-sequence";
import { rotateList } from "./rotate-list";
import { uniquePathsIi } from "./unique-paths-ii";
import { minimumPathSum } from "./minimum-path-sum";
import { addBinary } from "./add-binary";
import { textJustification } from "./text-justification";
import { sqrtx } from "./sqrtx";
import { simplifyPath } from "./simplify-path";
import { sortColors } from "./sort-colors";
import { removeDuplicatesFromSortedArrayIi } from "./remove-duplicates-from-sorted-array-ii";
import { searchInRotatedSortedArrayIi } from "./search-in-rotated-sorted-array-ii";
import { removeDuplicatesFromSortedListIi } from "./remove-duplicates-from-sorted-list-ii";
import { removeDuplicatesFromSortedList } from "./remove-duplicates-from-sorted-list";
import { maximalRectangle } from "./maximal-rectangle";
import { partitionList } from "./partition-list";
import { scrambleString } from "./scramble-string";
import { mergeSortedArray } from "./merge-sorted-array";
import { grayCode } from "./gray-code";
import { reverseLinkedListIi } from "./reverse-linked-list-ii";
import { restoreIpAddresses } from "./restore-ip-addresses";
import { binaryTreeInorderTraversal } from "./binary-tree-inorder-traversal";
import { uniqueBinarySearchTreesIi } from "./unique-binary-search-trees-ii";
import { uniqueBinarySearchTrees } from "./unique-binary-search-trees";
import { recoverBinarySearchTree } from "./recover-binary-search-tree";
import { symmetricTree } from "./symmetric-tree";
import { binaryTreeLevelOrderTraversalIi } from "./binary-tree-level-order-traversal-ii";
import { binaryTreeZigzagLevelOrderTraversal } from "./binary-tree-zigzag-level-order-traversal";
import { constructBinaryTreeFromInorderAndPostorderTraversal } from "./construct-binary-tree-from-inorder-and-postorder-traversal";
import { convertSortedArrayToBinarySearchTree } from "./convert-sorted-array-to-binary-search-tree";
import { convertSortedListToBinarySearchTree } from "./convert-sorted-list-to-binary-search-tree";
import { balancedBinaryTree } from "./balanced-binary-tree";
import { minimumDepthOfBinaryTree } from "./minimum-depth-of-binary-tree";
import { pathSum } from "./path-sum";
import { pathSumIi } from "./path-sum-ii";
import { flattenBinaryTreeToLinkedList } from "./flatten-binary-tree-to-linked-list";
import { populatingNextRightPointersInEachNode } from "./populating-next-right-pointers-in-each-node";
import { populatingNextRightPointersInEachNodeIi } from "./populating-next-right-pointers-in-each-node-ii";
import { pascalsTriangle } from "./pascals-triangle";
import { pascalsTriangleIi } from "./pascals-triangle-ii";
import { triangle } from "./triangle";
import { bestTimeToBuyAndSellStockIi } from "./best-time-to-buy-and-sell-stock-ii";
import { bestTimeToBuyAndSellStockIii } from "./best-time-to-buy-and-sell-stock-iii";
import { binaryTreeMaximumPathSum } from "./binary-tree-maximum-path-sum";
import { wordLadderIi } from "./word-ladder-ii";
import { sumRootToLeafNumbers } from "./sum-root-to-leaf-numbers";
import { palindromePartitioning } from "./palindrome-partitioning";

export const standardBatch6: Problem[] = [
  swapNodesInPairs,
  reverseNodesInKGroup,
  removeDuplicatesFromSortedArray,
  removeElement,
  findTheIndexOfTheFirstOccurrenceInAString,
  divideTwoIntegers,
  substringWithConcatenationOfAllWords,
  longestValidParentheses,
  searchInsertPosition,
  sudokuSolver,
  countAndSay,
  combinationSumIi,
  firstMissingPositive,
  multiplyStrings,
  wildcardMatching,
  permutationsIi,
  nQueens,
  nQueensIi,
  maximumSubarray,
  lengthOfLastWord,
  spiralMatrixIi,
  permutationSequence,
  rotateList,
  uniquePathsIi,
  minimumPathSum,
  addBinary,
  textJustification,
  sqrtx,
  simplifyPath,
  sortColors,
  removeDuplicatesFromSortedArrayIi,
  searchInRotatedSortedArrayIi,
  removeDuplicatesFromSortedListIi,
  removeDuplicatesFromSortedList,
  maximalRectangle,
  partitionList,
  scrambleString,
  mergeSortedArray,
  grayCode,
  reverseLinkedListIi,
  restoreIpAddresses,
  binaryTreeInorderTraversal,
  uniqueBinarySearchTreesIi,
  uniqueBinarySearchTrees,
  recoverBinarySearchTree,
  symmetricTree,
  binaryTreeLevelOrderTraversalIi,
  binaryTreeZigzagLevelOrderTraversal,
  constructBinaryTreeFromInorderAndPostorderTraversal,
  convertSortedArrayToBinarySearchTree,
  convertSortedListToBinarySearchTree,
  balancedBinaryTree,
  minimumDepthOfBinaryTree,
  pathSum,
  pathSumIi,
  flattenBinaryTreeToLinkedList,
  populatingNextRightPointersInEachNode,
  populatingNextRightPointersInEachNodeIi,
  pascalsTriangle,
  pascalsTriangleIi,
  triangle,
  bestTimeToBuyAndSellStockIi,
  bestTimeToBuyAndSellStockIii,
  binaryTreeMaximumPathSum,
  wordLadderIi,
  sumRootToLeafNumbers,
  palindromePartitioning,
];
