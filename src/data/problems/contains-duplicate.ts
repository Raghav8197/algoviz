import { Problem } from '@/types/problem';

export const containsDuplicate: Problem = {
  id: 'contains-duplicate',
  title: 'Contains Duplicate',
  slug: 'contains-duplicate',
  difficulty: 'easy',
  categories: ['Arrays', 'Hash Maps', 'Sets'],
  patterns: ['Hash Map', 'Frequency Counter'],
  companies: ['Amazon', 'Google', 'Apple', 'Microsoft'],

  description: `Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.`,

  constraints: [
    '1 ≤ nums.length ≤ 10⁵',
    '-10⁹ ≤ nums[i] ≤ 10⁹',
  ],

  examples: [
    { input: 'nums = [1, 2, 3, 1]', output: 'true', explanation: '1 appears twice.' },
    { input: 'nums = [1, 2, 3, 4]', output: 'false', explanation: 'All elements are distinct.' },
    { input: 'nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]', output: 'true', explanation: 'Multiple duplicates exist.' },
  ],

  playground: {
    type: 'array-input',
    defaultInput: '[1, 2, 3, 1]',
    instructions: 'Look for any repeated numbers in the array.',
  },

  hints: [
    'The simplest approach: compare every element with every other element.',
    'Could sorting help? Duplicates would be adjacent after sorting.',
    'What data structure is designed to store only unique values?',
    'A Set only keeps unique values. If adding an element fails (it already exists), you found a duplicate!',
  ],

  interactiveQuestions: [
    {
      question: 'What is the fastest way to check if an element has been seen before?',
      options: ['Search the entire array', 'Use a Set/Hash Set', 'Sort and check adjacent', 'Use binary search'],
      correctIndex: 1,
      explanation: 'A Set provides O(1) lookup time, making it the fastest way to check if we\'ve seen a value.',
    },
  ],

  coreInsight: {
    title: 'Set for Uniqueness',
    explanation: 'A Set only stores unique values. Try to add each element — if it already exists in the Set, it\'s a duplicate.',
  },

  bruteForce: {
    explanation: 'Compare every element with every other element. If any two match, return true.',
    complexity: {
      time: 'O(n²)', space: 'O(1)',
      timeExplanation: 'Nested loops: for each element, compare with all others.',
      spaceExplanation: 'No extra space needed.',
    },
    animationSteps: [
      {
        id: 0, title: 'Initial State', description: 'Check every pair for duplicates.',
        variables: { i: '-', j: '-' },
        dataStructures: [{ type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: {}, pointers: [] }],
        explanation: 'We need to check if any two elements in [1, 2, 3, 1] are the same.',
      },
      {
        id: 1, title: 'Compare 1 with all', description: 'nums[0] vs each other element.',
        codeLineHighlight: 3,
        variables: { i: 0, j: 3, 'nums[i]': 1, 'nums[j]': 1 },
        dataStructures: [{ type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: { 0: 'blue', 3: 'green' }, pointers: [{ index: 0, label: 'i', color: 'blue' }, { index: 3, label: 'j', color: 'green' }] }],
        explanation: 'nums[0] = 1 and nums[3] = 1 — they match! Found a duplicate!',
        emphasis: '1 == 1 → Duplicate found!',
      },
    ],
    code: {
      python: { code: `def containsDuplicate(nums):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] == nums[j]:
                return True
    return False` },
      javascript: { code: `function containsDuplicate(nums) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === nums[j]) return true;
        }
    }
    return false;
}` },
      typescript: { code: `function containsDuplicate(nums: number[]): boolean {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] === nums[j]) return true;
        }
    }
    return false;
}` },
      java: { code: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
}` },
      cpp: { code: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        for (int i = 0; i < nums.size(); i++) {
            for (int j = i + 1; j < nums.size(); j++) {
                if (nums[i] == nums[j]) return true;
            }
        }
        return false;
    }
};` },
    },
  },

  optimal: {
    explanation: `Use a Set (or Hash Set). Iterate through the array — for each element, check if it's already in the Set. If yes, it's a duplicate. If no, add it to the Set.`,
    complexity: {
      time: 'O(n)', space: 'O(n)',
      timeExplanation: 'One pass through the array. Each Set operation is O(1).',
      spaceExplanation: 'The Set can hold up to n elements.',
    },
    animationSteps: [
      {
        id: 0, title: 'Initial State', description: 'Empty set, ready to track seen values.',
        variables: { i: '-', 'nums[i]': '-' },
        dataStructures: [
          { type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: {}, pointers: [] },
          { type: 'set', label: 'Seen Set', values: [] },
        ],
        explanation: 'Start with an empty Set. Add each number — if it already exists, we found a duplicate.',
      },
      {
        id: 1, title: 'Process 1', description: 'Is 1 in the Set?',
        codeLineHighlight: 3,
        variables: { i: 0, 'nums[i]': 1, inSet: false },
        dataStructures: [
          { type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: { 0: 'blue' }, pointers: [{ index: 0, label: 'i', color: 'blue' }] },
          { type: 'set', label: 'Seen Set', values: ['1'], lookingUp: '1', found: false, highlight: 'green' },
        ],
        explanation: '1 is not in the Set → add it. Set = {1}.',
      },
      {
        id: 2, title: 'Process 2', description: 'Is 2 in the Set?',
        codeLineHighlight: 3,
        variables: { i: 1, 'nums[i]': 2, inSet: false },
        dataStructures: [
          { type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: { 1: 'blue' }, pointers: [{ index: 1, label: 'i', color: 'blue' }] },
          { type: 'set', label: 'Seen Set', values: ['1', '2'], lookingUp: '2', found: false, highlight: 'green' },
        ],
        explanation: '2 is not in the Set → add it. Set = {1, 2}.',
      },
      {
        id: 3, title: 'Process 3', description: 'Is 3 in the Set?',
        codeLineHighlight: 3,
        variables: { i: 2, 'nums[i]': 3, inSet: false },
        dataStructures: [
          { type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: { 2: 'blue' }, pointers: [{ index: 2, label: 'i', color: 'blue' }] },
          { type: 'set', label: 'Seen Set', values: ['1', '2', '3'], lookingUp: '3', found: false, highlight: 'green' },
        ],
        explanation: '3 is not in the Set → add it. Set = {1, 2, 3}.',
      },
      {
        id: 4, title: 'Process 1 again — DUPLICATE! 🎉', description: 'Is 1 in the Set?',
        codeLineHighlight: 4,
        variables: { i: 3, 'nums[i]': 1, inSet: true, result: true },
        dataStructures: [
          { type: 'array', label: 'nums', values: [1, 2, 3, 1], highlights: { 0: 'green', 3: 'green' }, pointers: [{ index: 3, label: 'i', color: 'blue' }] },
          { type: 'set', label: 'Seen Set', values: ['1', '2', '3'], lookingUp: '1', found: true, highlight: 'red' },
        ],
        explanation: '1 IS in the Set! We\'ve seen it before at index 0. Duplicate found! Return true.',
        emphasis: '1 already in Set → Duplicate!',
      },
    ],
    code: {
      python: { code: `def containsDuplicate(nums):
    seen = set()
    for num in nums:
        if num in seen:
            return True
        seen.add(num)
    return False` },
      javascript: { code: `function containsDuplicate(nums) {
    const seen = new Set();
    for (const num of nums) {
        if (seen.has(num)) return true;
        seen.add(num);
    }
    return false;
}` },
      typescript: { code: `function containsDuplicate(nums: number[]): boolean {
    const seen = new Set<number>();
    for (const num of nums) {
        if (seen.has(num)) return true;
        seen.add(num);
    }
    return false;
}` },
      java: { code: `class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int num : nums) {
            if (!seen.add(num)) return true;
        }
        return false;
    }
}` },
      cpp: { code: `class Solution {
public:
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;
        for (int num : nums) {
            if (seen.count(num)) return true;
            seen.insert(num);
        }
        return false;
    }
};` },
    },
  },

  eli5: {
    analogy: `Imagine you're checking attendance at school. You have a list of student names. You want to know: "Did any student sign in twice?"

**Slow way**: Compare every name with every other name on the list.
**Fast way**: Keep a guest book. As each student arrives, check if their name is already in the book. If it is — duplicate!`,
    simpleExplanation: 'Check if any number appears more than once. Use a Set to remember numbers you\'ve seen.',
    steps: [
      'Create an empty "seen" Set.',
      'Look at each number in the array.',
      'Check: is this number already in our Set?',
      'If yes → found a duplicate! Return true.',
      'If no → add it to the Set and continue.',
      'If we check everything without finding a duplicate, return false.',
    ],
  },

  edgeCases: [
    { input: 'nums = [1]', output: 'false', explanation: 'Single element — no possible duplicate.' },
    { input: 'nums = [1, 1]', output: 'true', explanation: 'Smallest duplicate case.' },
  ],

  commonMistakes: [
    'Using an array instead of a Set for lookups — array.includes() is O(n), making overall O(n²).',
    'Modifying the input array (sorting) without asking if that\'s allowed.',
  ],

  interviewTips: [
    'Mention the three approaches: brute force O(n²), sorting O(n log n), and Set O(n).',
    'Discuss the time-space tradeoff between sorting (O(1) space) and Set (O(n) space).',
  ],

  followUpQuestions: [
    'What if you need to find which elements are duplicated?',
    'What if you need to find if any duplicate exists within k positions of each other?',
    'What if memory is limited and you can\'t use O(n) space?',
  ],

  relatedProblems: ['contains-duplicate-ii', 'contains-duplicate-iii', 'find-all-duplicates'],
  prerequisites: [],

  testCases: [
    { input: '[1, 2, 3, 1]', expectedOutput: 'true' },
    { input: '[1, 2, 3, 4]', expectedOutput: 'false' },
    { input: '[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]', expectedOutput: 'true' },
  ],
};
