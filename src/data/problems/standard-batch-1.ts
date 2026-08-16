import { createStandardProblem } from "./utils";
import type { Problem } from "@/types/problem";

export const standardBatch1: Problem[] = [
  createStandardProblem({
    id: "group-anagrams",
    title: "Group Anagrams",
    slug: "group-anagrams",
    difficulty: "medium",
    patterns: ["Hash Map", "String"],
    description: "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    defaultInputJS: `function groupAnagrams(strs) {\n  \n}`,
    solutionJS: `function groupAnagrams(strs) {
  const map = new Map();
  for (let str of strs) {
    const key = str.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }
  return Array.from(map.values());
}`,
    solutionPy: `def groupAnagrams(strs):
    from collections import defaultdict
    res = defaultdict(list)
    for s in strs:
        count = [0] * 26
        for c in s:
            count[ord(c) - ord('a')] += 1
        res[tuple(count)].append(s)
    return list(res.values())`,
    testCases: [
      { input: '["eat","tea","tan","ate","nat","bat"]', expected: '[["eat","tea","ate"],["tan","nat"],["bat"]]' }
    ],
    timeComplexity: "O(m * n log n)",
    spaceComplexity: "O(m * n)"
  }),
  createStandardProblem({
    id: "top-k-frequent-elements",
    title: "Top K Frequent Elements",
    slug: "top-k-frequent-elements",
    difficulty: "medium",
    patterns: ["Hash Map", "Heap"],
    description: "Given an integer array nums and an integer k, return the k most frequent elements.",
    defaultInputJS: `function topKFrequent(nums, k) {\n  \n}`,
    solutionJS: `function topKFrequent(nums, k) {
  const map = new Map();
  for (let n of nums) map.set(n, (map.get(n) || 0) + 1);
  const buckets = Array.from({length: nums.length + 1}, () => []);
  for (let [n, freq] of map) buckets[freq].push(n);
  const res = [];
  for (let i = buckets.length - 1; i >= 0 && res.length < k; i--) {
    if (buckets[i].length) res.push(...buckets[i]);
  }
  return res;
}`,
    solutionPy: `def topKFrequent(nums, k):
    count = {}
    freq = [[] for i in range(len(nums) + 1)]
    for n in nums:
        count[n] = 1 + count.get(n, 0)
    for n, c in count.items():
        freq[c].append(n)
    res = []
    for i in range(len(freq) - 1, 0, -1):
        for n in freq[i]:
            res.append(n)
            if len(res) == k:
                return res`,
    testCases: [
      { input: '[1,1,1,2,2,3]\\n2', expected: '[1,2]' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)"
  }),
  createStandardProblem({
    id: "product-of-array-except-self",
    title: "Product of Array Except Self",
    slug: "product-of-array-except-self",
    difficulty: "medium",
    patterns: ["Arrays", "Prefix Sum"],
    description: "Given an integer array nums, return an array answer such that answer[i] is equal to the product of all the elements of nums except nums[i]. You must write an algorithm that runs in O(n) time and without using the division operation.",
    defaultInputJS: `function productExceptSelf(nums) {\n  \n}`,
    solutionJS: `function productExceptSelf(nums) {
  const res = new Array(nums.length).fill(1);
  let left = 1;
  for (let i = 0; i < nums.length; i++) {
    res[i] *= left;
    left *= nums[i];
  }
  let right = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    res[i] *= right;
    right *= nums[i];
  }
  return res;
}`,
    solutionPy: `def productExceptSelf(nums):
    res = [1] * (len(nums))
    prefix = 1
    for i in range(len(nums)):
        res[i] = prefix
        prefix *= nums[i]
    postfix = 1
    for i in range(len(nums) - 1, -1, -1):
        res[i] *= postfix
        postfix *= nums[i]
    return res`,
    testCases: [
      { input: '[1,2,3,4]', expected: '[24,12,8,6]' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  }),
  createStandardProblem({
    id: "longest-consecutive-sequence",
    title: "Longest Consecutive Sequence",
    slug: "longest-consecutive-sequence",
    difficulty: "medium",
    patterns: ["Hash Set", "Arrays"],
    description: "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time.",
    defaultInputJS: `function longestConsecutive(nums) {\n  \n}`,
    solutionJS: `function longestConsecutive(nums) {
  const set = new Set(nums);
  let longest = 0;
  for (let n of set) {
    if (!set.has(n - 1)) {
      let length = 0;
      while (set.has(n + length)) {
        length++;
      }
      longest = Math.max(longest, length);
    }
  }
  return longest;
}`,
    solutionPy: `def longestConsecutive(nums):
    numSet = set(nums)
    longest = 0
    for n in nums:
        if (n - 1) not in numSet:
            length = 0
            while (n + length) in numSet:
                length += 1
            longest = max(length, longest)
    return longest`,
    testCases: [
      { input: '[100,4,200,1,3,2]', expected: '4' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)"
  }),
  createStandardProblem({
    id: "3sum",
    title: "3Sum",
    slug: "3sum",
    difficulty: "medium",
    patterns: ["Two Pointers", "Sorting"],
    description: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.",
    defaultInputJS: `function threeSum(nums) {\n  \n}`,
    solutionJS: `function threeSum(nums) {
  nums.sort((a,b) => a - b);
  const res = [];
  for(let i = 0; i < nums.length; i++) {
    if(i > 0 && nums[i] === nums[i-1]) continue;
    let l = i + 1, r = nums.length - 1;
    while(l < r) {
      let sum = nums[i] + nums[l] + nums[r];
      if(sum > 0) r--;
      else if(sum < 0) l++;
      else {
        res.push([nums[i], nums[l], nums[r]]);
        l++;
        while(nums[l] === nums[l-1] && l < r) l++;
      }
    }
  }
  return res;
}`,
    solutionPy: `def threeSum(nums):
    res = []
    nums.sort()
    for i, a in enumerate(nums):
        if i > 0 and a == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            threeSum = a + nums[l] + nums[r]
            if threeSum > 0:
                r -= 1
            elif threeSum < 0:
                l += 1
            else:
                res.append([a, nums[l], nums[r]])
                l += 1
                while nums[l] == nums[l - 1] and l < r:
                    l += 1
    return res`,
    testCases: [
      { input: '[-1,0,1,2,-1,-4]', expected: '[[-1,-1,2],[-1,0,1]]' }
    ],
    timeComplexity: "O(n^2)",
    spaceComplexity: "O(1)"
  }),
  createStandardProblem({
    id: "container-with-most-water",
    title: "Container With Most Water",
    slug: "container-with-most-water",
    difficulty: "medium",
    patterns: ["Two Pointers", "Greedy"],
    description: "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water.",
    defaultInputJS: `function maxArea(height) {\n  \n}`,
    solutionJS: `function maxArea(height) {
  let l = 0, r = height.length - 1;
  let max = 0;
  while(l < r) {
    let area = (r - l) * Math.min(height[l], height[r]);
    max = Math.max(max, area);
    if(height[l] < height[r]) l++;
    else r--;
  }
  return max;
}`,
    solutionPy: `def maxArea(height):
    res = 0
    l, r = 0, len(height) - 1
    while l < r:
        area = (r - l) * min(height[l], height[r])
        res = max(res, area)
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return res`,
    testCases: [
      { input: '[1,8,6,2,5,4,8,3,7]', expected: '49' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)"
  }),
  createStandardProblem({
    id: "minimum-window-substring",
    title: "Minimum Window Substring",
    slug: "minimum-window-substring",
    difficulty: "hard",
    patterns: ["Sliding Window", "Hash Map"],
    description: "Given two strings s and t of lengths m and n respectively, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string.",
    defaultInputJS: `function minWindow(s, t) {\n  \n}`,
    solutionJS: `function minWindow(s, t) {
  if(!t) return "";
  let map = new Map();
  for(let c of t) map.set(c, (map.get(c)||0)+1);
  let have = 0, need = map.size;
  let res = [-1, -1], resLen = Infinity;
  let l = 0;
  let window = new Map();
  for(let r = 0; r < s.length; r++) {
    let c = s[r];
    window.set(c, (window.get(c)||0)+1);
    if(map.has(c) && window.get(c) === map.get(c)) have++;
    while(have === need) {
      if((r - l + 1) < resLen) {
        res = [l, r];
        resLen = (r - l + 1);
      }
      let leftChar = s[l];
      window.set(leftChar, window.get(leftChar)-1);
      if(map.has(leftChar) && window.get(leftChar) < map.get(leftChar)) have--;
      l++;
    }
  }
  return resLen === Infinity ? "" : s.slice(res[0], res[1]+1);
}`,
    solutionPy: `def minWindow(s, t):
    if t == "": return ""
    countT, window = {}, {}
    for c in t:
        countT[c] = 1 + countT.get(c, 0)
    have, need = 0, len(countT)
    res, resLen = [-1, -1], float("infinity")
    l = 0
    for r in range(len(s)):
        c = s[r]
        window[c] = 1 + window.get(c, 0)
        if c in countT and window[c] == countT[c]:
            have += 1
        while have == need:
            if (r - l + 1) < resLen:
                res = [l, r]
                resLen = (r - l + 1)
            window[s[l]] -= 1
            if s[l] in countT and window[s[l]] < countT[s[l]]:
                have -= 1
            l += 1
    l, r = res
    return s[l:r+1] if resLen != float("infinity") else ""`,
    testCases: [
      { input: '"ADOBECODEBANC"\\n"ABC"', expected: '"BANC"' }
    ],
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)" // Char set is 128
  }),
  createStandardProblem({
    id: "valid-sudoku",
    title: "Valid Sudoku",
    slug: "valid-sudoku",
    difficulty: "medium",
    patterns: ["Matrix", "Hash Set"],
    description: "Determine if a 9 x 9 Sudoku board is valid.",
    defaultInputJS: `function isValidSudoku(board) {\n  \n}`,
    solutionJS: `function isValidSudoku(board) {
  let seen = new Set();
  for(let i=0; i<9; i++) {
    for(let j=0; j<9; j++) {
      let val = board[i][j];
      if(val !== '.') {
        if(seen.has(val + ' row ' + i) || seen.has(val + ' col ' + j) || seen.has(val + ' box ' + Math.floor(i/3) + '-' + Math.floor(j/3))) return false;
        seen.add(val + ' row ' + i);
        seen.add(val + ' col ' + j);
        seen.add(val + ' box ' + Math.floor(i/3) + '-' + Math.floor(j/3));
      }
    }
  }
  return true;
}`,
    solutionPy: `def isValidSudoku(board):
    cols = collections.defaultdict(set)
    rows = collections.defaultdict(set)
    squares = collections.defaultdict(set)

    for r in range(9):
        for c in range(9):
            if board[r][c] == ".":
                continue
            if (board[r][c] in rows[r] or
                board[r][c] in cols[c] or
                board[r][c] in squares[(r // 3, c // 3)]):
                return False
            cols[c].add(board[r][c])
            rows[r].add(board[r][c])
            squares[(r // 3, c // 3)].add(board[r][c])
    return True`,
    testCases: [
      { input: '[["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]', expected: 'true' }
    ],
    timeComplexity: "O(1)",
    spaceComplexity: "O(1)"
  })
];
