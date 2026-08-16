import { Problem } from "@/types/problem";

export const binarySearch: Problem = {
  id: "binary-search",
  title: "Binary Search",
  slug: "binary-search",
  difficulty: "easy",
  categories: ["Binary Search", "Arrays"],
  patterns: ["Binary Search"],
  companies: ["Google", "Microsoft", "Apple", "Uber", "Facebook"],
  description: `Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.`,
  constraints: [
    "1 <= nums.length <= 10^4",
    "-10^4 < nums[i], target < 10^4",
    "All the integers in nums are unique.",
    "nums is sorted in ascending order."
  ],
  examples: [
    {
      input: "nums = [-1,0,3,5,9,12], target = 9",
      output: "4",
      explanation: "9 exists in nums and its index is 4"
    },
    {
      input: "nums = [-1,0,3,5,9,12], target = 2",
      output: "-1",
      explanation: "2 does not exist in nums so return -1"
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
function search(nums, target) {
    // Write your code here
};`,
    instructions: "Implement binary search to find the target. Return its index or -1."
  },
  hints: [
    "Since the array is sorted, we can use binary search instead of checking every element.",
    "Maintain two pointers, `left` and `right`, representing the bounds of the current search space.",
    "Find the middle element. If it's the target, return its index. If it's smaller, the target must be to the right. If it's larger, the target must be to the left."
  ],
  interactiveQuestions: [
    {
      question: "Why do we calculate the middle index as `left + Math.floor((right - left) / 2)` instead of `Math.floor((left + right) / 2)`?",
      options: [
        "It is computationally faster in modern CPUs.",
        "To prevent integer overflow if left and right are very large numbers.",
        "It handles negative numbers better.",
        "There is no difference, both are perfectly fine."
      ],
      correctIndex: 1,
      explanation: "In strongly typed languages like Java or C++, `left + right` can exceed the maximum value of a 32-bit integer, causing an overflow. Using `left + (right - left) / 2` safely avoids this."
    }
  ],
  coreInsight: {
    title: "Halving the Search Space",
    explanation: "Because the array is sorted, checking the middle element tells us definitively which half of the array the target MUST be in, allowing us to discard the other half entirely."
  },
  bruteForce: {
    explanation: "The brute force approach is to iterate through the array element by element (linear search) until we find the target.",
    complexity: {
      time: "O(n)",
      space: "O(1)",
      timeExplanation: "In the worst case, we might have to look at every element in the array once.",
      spaceExplanation: "We only use a constant amount of extra space."
    },
    code: {
      python: {
        code: `def search(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i
    return -1`
      },
      javascript: {
        code: `function search(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === target) {
            return i;
        }
    }
    return -1;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Linear Search",
        description: "Checking each element one by one.",
        variables: { i: 0, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 0: "blue" },
            pointers: [{ index: 0, label: "i", color: "blue" }]
          }
        ],
        explanation: "-1 is not 9. Move to the next element."
      },
      {
        id: 2,
        title: "Linear Search",
        description: "Checking index 1.",
        variables: { i: 1, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 1: "blue", 0: "slate" },
            pointers: [{ index: 1, label: "i", color: "blue" }]
          }
        ],
        explanation: "0 is not 9. Move to the next element."
      },
      {
        id: 3,
        title: "Linear Search",
        description: "Checking index 2.",
        variables: { i: 2, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 2: "blue", 1: "slate" },
            pointers: [{ index: 2, label: "i", color: "blue" }]
          }
        ],
        explanation: "3 is not 9. Move to the next element."
      },
      {
        id: 4,
        title: "Linear Search",
        description: "Checking index 3.",
        variables: { i: 3, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 3: "blue", 2: "slate" },
            pointers: [{ index: 3, label: "i", color: "blue" }]
          }
        ],
        explanation: "5 is not 9. Move to the next element."
      },
      {
        id: 5,
        title: "Found Target",
        description: "Checking index 4.",
        variables: { i: 4, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 4: "green", 3: "slate" },
            pointers: [{ index: 4, label: "i", color: "green" }]
          }
        ],
        explanation: "9 is equal to the target! Return index 4.",
        emphasis: "Return 4"
      }
    ]
  },
  optimal: {
    explanation: "We can use Binary Search since the array is sorted. We maintain two pointers, `left` and `right`. At each step, we calculate the `mid` index. If `nums[mid]` is the target, we are done. If it's smaller than the target, the target must be in the right half, so we update `left = mid + 1`. If it's larger, the target must be in the left half, so we update `right = mid - 1`.",
    complexity: {
      time: "O(log n)",
      space: "O(1)",
      timeExplanation: "We halve the search space at each step.",
      spaceExplanation: "We only use a few variables (pointers) regardless of the array size."
    },
    code: {
      python: {
        code: `def search(nums, target):
    left, right = 0, len(nums) - 1
    
    while left <= right:
        mid = left + (right - left) // 2
        
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
            
    return -1`
      },
      javascript: {
        code: `function search(nums, target) {
    let left = 0;
    let right = nums.length - 1;
    
    while (left <= right) {
        let mid = left + Math.floor((right - left) / 2);
        
        if (nums[mid] === target) {
            return mid;
        } else if (nums[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    return -1;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Pointers",
        description: "Set left pointer to the start and right pointer to the end of the array.",
        variables: { left: 0, right: 5, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: {},
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 5, label: "R", color: "red" }
            ]
          }
        ],
        explanation: "Search space is the entire array."
      },
      {
        id: 2,
        title: "Find Middle Element",
        description: "Calculate mid = left + floor((right - left) / 2)",
        variables: { left: 0, right: 5, mid: 2, "nums[mid]": 3, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 2: "amber" },
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 5, label: "R", color: "red" },
              { index: 2, label: "M", color: "amber" }
            ]
          }
        ],
        explanation: "mid is 2. The value is 3. Since 3 < 9, the target must be to the right of mid."
      },
      {
        id: 3,
        title: "Halve Search Space",
        description: "Update left = mid + 1",
        variables: { left: 3, right: 5, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 0: "slate", 1: "slate", 2: "slate" },
            pointers: [
              { index: 3, label: "L", color: "blue" },
              { index: 5, label: "R", color: "red" }
            ]
          }
        ],
        explanation: "We eliminate the left half of the array because the target is greater than 3."
      },
      {
        id: 4,
        title: "Find Middle Element",
        description: "Calculate new mid.",
        variables: { left: 3, right: 5, mid: 4, "nums[mid]": 9, target: 9 },
        dataStructures: [
          {
            type: "array",
            label: "nums",
            values: [-1, 0, 3, 5, 9, 12],
            highlights: { 0: "slate", 1: "slate", 2: "slate", 4: "green" },
            pointers: [
              { index: 3, label: "L", color: "blue" },
              { index: 5, label: "R", color: "red" },
              { index: 4, label: "M", color: "green" }
            ]
          }
        ],
        explanation: "mid is 4. The value is 9. 9 == 9!",
        emphasis: "Target found at index 4"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you're trying to find a word in a dictionary. You don't read page by page from the very beginning. Instead, you open the book to the middle. If the word you're looking for comes alphabetically after the page you're on, you know you can ignore the entire first half of the book. You then split the remaining half in the middle, and repeat until you find the word.",
    simpleExplanation: "Since the numbers are sorted, we can check the middle number. If our target is bigger than the middle number, we know it must be in the right half. We can completely ignore the left half. We keep chopping the remaining numbers in half until we find the target.",
    steps: [
      "Point to the start and end of the list.",
      "Look at the number exactly in the middle.",
      "If it's our target, we're done!",
      "If it's too small, our target must be to the right. Move the start pointer past the middle.",
      "If it's too big, our target must be to the left. Move the end pointer before the middle.",
      "Repeat until we find it, or until the start and end pointers cross (meaning it's not there)."
    ]
  },
  edgeCases: [
    {
      input: "nums = [5], target = 5",
      output: "0",
      explanation: "Array with a single element matching the target."
    },
    {
      input: "nums = [5], target = 2",
      output: "-1",
      explanation: "Array with a single element not matching the target."
    }
  ],
  commonMistakes: [
    "Using `left < right` instead of `left <= right` in the while loop condition. This will fail if the target is at the very end or if the array has only one element.",
    "Updating `left = mid` or `right = mid` instead of `mid + 1` / `mid - 1`. This leads to an infinite loop.",
    "Not handling potential integer overflow when calculating `mid` in languages like Java/C++."
  ],
  interviewTips: [
    "Always clarify if the array is sorted before assuming you can use binary search.",
    "If the array is nearly sorted or rotated, variations of binary search exist.",
    "Binary search isn't just for arrays! It can be used to search for an 'answer' in a range of valid values."
  ],
  followUpQuestions: [
    "What if there are duplicates in the array and we want to find the first occurrence of the target?",
    "How would you search in an array that is sorted but has an unknown length (like a stream)?"
  ],
  relatedProblems: ["First Bad Version", "Search Insert Position", "Search in Rotated Sorted Array"],
  prerequisites: ["Arrays"],
  testCases: [
    { input: "[-1,0,3,5,9,12]\\n9", expectedOutput: "4" },
    { input: "[-1,0,3,5,9,12]\\n2", expectedOutput: "-1" },
    { input: "[5]\\n5", expectedOutput: "0" }
  ]
};
