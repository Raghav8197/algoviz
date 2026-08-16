import { Problem } from '@/types/problem';
import { twoSum } from './two-sum';
import { validParentheses } from './valid-parentheses';
import { containsDuplicate } from './contains-duplicate';
import { bestTimeToBuyAndSellStock } from './best-time-to-buy-and-sell-stock';
import { validAnagram } from './valid-anagram';
import { binarySearch } from './binary-search';
import { reverseLinkedList } from './reverse-linked-list';
import { mergeTwoSortedLists } from './merge-two-sorted-lists';
import { maxDepthBinaryTree } from './maximum-depth-of-binary-tree';
import { validPalindrome } from './valid-palindrome';
import { climbingStairs } from './climbing-stairs';
import { longestSubstring } from './longest-substring-without-repeating-characters';
import { numberOfIslands } from './number-of-islands';
import { houseRobber } from './house-robber';
import { levelOrderTraversal } from './binary-tree-level-order-traversal';
import { coinChange } from './coin-change';
import { combinationSum } from './combination-sum';
import { mergeIntervals } from './merge-intervals';
import { kthLargestElement } from './kth-largest-element-in-an-array';
import { cloneGraph } from './clone-graph';
import { standardBatch1 } from './standard-batch-1';
import { standardBatch2 } from './standard-batch-2';
import { standardBatch3 } from './standard-batch-3';
import { standardBatch4 } from './standard-batch-4';
import { standardBatch5 } from './standard-batch-5';
import { standardBatch6 } from './standard-batch-6';

// Central problem registry — add new problems here
export const PROBLEMS: Problem[] = [
  twoSum,
  validAnagram,
  containsDuplicate,
  bestTimeToBuyAndSellStock,
  validParentheses,
  binarySearch,
  reverseLinkedList,
  mergeTwoSortedLists,
  maxDepthBinaryTree,
  validPalindrome,
  climbingStairs,
  longestSubstring,
  numberOfIslands,
  houseRobber,
  levelOrderTraversal,
  coinChange,
  combinationSum,
  mergeIntervals,
  kthLargestElement,
  cloneGraph,
  ...standardBatch1,
  ...standardBatch2,
  ...standardBatch3,
  ...standardBatch4,
  ...standardBatch5,
  ...standardBatch6,
];

// Lookup by slug
export const PROBLEMS_BY_SLUG: Record<string, Problem> = Object.fromEntries(
  PROBLEMS.map((p) => [p.slug, p])
);

// Lookup by id
export const PROBLEMS_BY_ID: Record<string, Problem> = Object.fromEntries(
  PROBLEMS.map((p) => [p.id, p])
);

// Get unique categories
export const ALL_CATEGORIES = [...new Set(PROBLEMS.flatMap((p) => p.categories))].sort();

// Get unique patterns
export const ALL_PATTERNS = [...new Set(PROBLEMS.flatMap((p) => p.patterns))].sort();

// Get unique companies
export const ALL_COMPANIES = [...new Set(PROBLEMS.flatMap((p) => p.companies))].sort();

// Filter problems
export function filterProblems(
  problems: Problem[],
  filters: {
    search?: string;
    difficulty?: string[];
    categories?: string[];
    patterns?: string[];
    companies?: string[];
  }
): Problem[] {
  return problems.filter((p) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (
        !p.title.toLowerCase().includes(q) &&
        !p.categories.some((c) => c.toLowerCase().includes(q)) &&
        !p.patterns.some((pat) => pat.toLowerCase().includes(q)) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
    }

    if (filters.difficulty?.length && !filters.difficulty.includes(p.difficulty)) {
      return false;
    }

    if (
      filters.categories?.length &&
      !filters.categories.some((c) => p.categories.includes(c))
    ) {
      return false;
    }

    if (
      filters.patterns?.length &&
      !filters.patterns.some((pat) => p.patterns.includes(pat))
    ) {
      return false;
    }

    if (
      filters.companies?.length &&
      !filters.companies.some((co) => p.companies.includes(co))
    ) {
      return false;
    }

    return true;
  });
}
