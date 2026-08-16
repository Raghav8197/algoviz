import { Problem } from '@/types/problem';

export const twoSum: Problem = {
  id: 'two-sum',
  title: 'Two Sum',
  slug: 'two-sum',
  difficulty: 'easy',
  categories: ['Arrays', 'Hash Maps'],
  patterns: ['Hash Map'],
  companies: ['Google', 'Amazon', 'Meta', 'Apple', 'Microsoft', 'Adobe', 'Bloomberg'],

  description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to the target.

You may assume that each input has **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,

  constraints: [
    '2 ≤ nums.length ≤ 10⁴',
    '-10⁹ ≤ nums[i] ≤ 10⁹',
    '-10⁹ ≤ target ≤ 10⁹',
    'Only one valid answer exists.',
  ],

  examples: [
    {
      input: 'nums = [2, 7, 11, 15], target = 9',
      output: '[0, 1]',
      explanation: 'Because nums[0] + nums[1] == 2 + 7 == 9, we return [0, 1].',
    },
    {
      input: 'nums = [3, 2, 4], target = 6',
      output: '[1, 2]',
      explanation: 'Because nums[1] + nums[2] == 2 + 4 == 6, we return [1, 2].',
    },
    {
      input: 'nums = [3, 3], target = 6',
      output: '[0, 1]',
      explanation: 'Because nums[0] + nums[1] == 3 + 3 == 6, we return [0, 1].',
    },
  ],

  playground: {
    type: 'array-input',
    defaultInput: '[2, 7, 11, 15]',
    instructions: 'Try to find two numbers that add up to the target. Click on elements to select pairs.',
  },

  hints: [
    'Think about what happens when you look at each number. What would you need the other number to be?',
    'For each number, you need: target - current_number. How can you quickly check if that number exists?',
    'What data structure lets you look up values in O(1) time?',
    'A hash map can store values you\'ve already seen. For each new number, check if its complement is in the map.',
    'Use a hash map: key = number, value = index. For each element, check if (target - nums[i]) exists in the map.',
  ],

  interactiveQuestions: [
    {
      question: 'What is the simplest approach to find two numbers that add up to a target?',
      options: [
        'Check every possible pair of numbers',
        'Sort the array first',
        'Use binary search',
        'Use a hash map',
      ],
      correctIndex: 0,
      explanation: 'The simplest (brute force) approach is to check every possible pair. This works but is slow — O(n²).',
    },
    {
      question: 'If the current number is 7 and the target is 9, what number do we need to find?',
      options: ['7', '2', '9', '16'],
      correctIndex: 1,
      explanation: 'We need 9 - 7 = 2. This is the key insight: for each number, we can calculate exactly what we need.',
    },
    {
      question: 'What data structure allows us to look up a value in O(1) time?',
      options: [
        'Array',
        'Linked List',
        'Hash Map / Dictionary',
        'Binary Tree',
      ],
      correctIndex: 2,
      explanation: 'A Hash Map (or Dictionary) provides O(1) average-time lookups, making it perfect for quickly checking if a value exists.',
    },
  ],

  coreInsight: {
    title: 'Complement Lookup',
    explanation: 'Instead of asking "What pairs with this number?", ask "What number do I NEED?" — then instantly check if you\'ve seen it.',
    formula: 'needed = target - nums[i]',
  },

  // ---- BRUTE FORCE ----
  bruteForce: {
    explanation: `The simplest approach is to check every possible pair of numbers. For each element, loop through every other element and check if they add up to the target.

This requires two nested loops — for every element i, we check all elements j where j > i.`,

    complexity: {
      time: 'O(n²)',
      space: 'O(1)',
      timeExplanation: 'Two nested loops: for each of n elements, we check up to n-1 others.',
      spaceExplanation: 'We only use a few variables — no extra data structures.',
    },

    animationSteps: [
      {
        id: 0,
        title: 'Initial State',
        description: 'We start with our array and target. We need to find two numbers that add up to 9.',
        variables: { target: 9, i: '-', j: '-', 'nums[i]': '-', 'nums[j]': '-', sum: '-' },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: {},
            pointers: [],
          },
        ],
        explanation: 'Our array is [2, 7, 11, 15] and our target is 9. Let\'s check every pair.',
      },
      {
        id: 1,
        title: 'Check pair (0, 1)',
        description: 'Compare nums[0] + nums[1]',
        codeLineHighlight: 3,
        variables: { target: 9, i: 0, j: 1, 'nums[i]': 2, 'nums[j]': 7, sum: 9 },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: { 0: 'blue', 1: 'green' },
            pointers: [
              { index: 0, label: 'i', color: 'blue' },
              { index: 1, label: 'j', color: 'green' },
            ],
          },
        ],
        explanation: '2 + 7 = 9 ✓ That equals our target! We found the answer: [0, 1]',
        emphasis: '2 + 7 = 9 ✓ Found it!',
      },
    ],

    code: {
      python: {
        code: `def twoSum(nums, target):
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return [i, j]
    return []`,
      },
      javascript: {
        code: `function twoSum(nums, target) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}`,
      },
      typescript: {
        code: `function twoSum(nums: number[], target: number): number[] {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] + nums[j] === target) {
                return [i, j];
            }
        }
    }
    return [];
}`,
      },
      java: {
        code: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] + nums[j] == target) {
                    return new int[]{i, j};
                }
            }
        }
        return new int[]{};
    }
}`,
      },
      cpp: {
        code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        for (int i = 0; i < nums.size(); i++) {
            for (int j = i + 1; j < nums.size(); j++) {
                if (nums[i] + nums[j] == target) {
                    return {i, j};
                }
            }
        }
        return {};
    }
};`,
      },
      go: {
        code: `func twoSum(nums []int, target int) []int {
    for i := 0; i < len(nums); i++ {
        for j := i + 1; j < len(nums); j++ {
            if nums[i]+nums[j] == target {
                return []int{i, j}
            }
        }
    }
    return []int{}
}`,
      },
      rust: {
        code: `impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        for i in 0..nums.len() {
            for j in (i + 1)..nums.len() {
                if nums[i] + nums[j] == target {
                    return vec![i as i32, j as i32];
                }
            }
        }
        vec![]
    }
}`,
      },
    },
  },

  // ---- OPTIMAL SOLUTION ----
  optimal: {
    explanation: `Instead of checking every pair, we use a Hash Map to remember numbers we've already seen.

For each number, we calculate what number we NEED (target - current). Then we instantly check if that needed number is already in our hash map.

If yes → we found our pair!
If no → add the current number to the hash map and move on.

This way, we only pass through the array once.`,

    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      timeExplanation: 'We traverse the array once. Each hash map lookup/insert is O(1).',
      spaceExplanation: 'In the worst case, we store all n elements in the hash map.',
    },

    animationSteps: [
      {
        id: 0,
        title: 'Initial State',
        description: 'We start with an empty hash map and begin scanning the array.',
        variables: { target: 9, i: '-', 'nums[i]': '-', needed: '-' },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: {},
            pointers: [],
          },
          {
            type: 'hashmap',
            label: 'Hash Map (value → index)',
            entries: [],
          },
        ],
        explanation: 'We start with an empty hash map. The idea: store each number and its index as we go.',
      },
      {
        id: 1,
        title: 'Process nums[0] = 2',
        description: 'Check if the complement exists in our hash map.',
        codeLineHighlight: 3,
        variables: { target: 9, i: 0, 'nums[i]': 2, needed: 7 },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: { 0: 'blue' },
            pointers: [{ index: 0, label: 'i', color: 'blue' }],
          },
          {
            type: 'hashmap',
            label: 'Hash Map (value → index)',
            entries: [],
            lookingUp: '7',
            found: false,
          },
        ],
        explanation: 'Current value = 2. We need 9 - 2 = 7. Is 7 in our hash map? NO — the map is empty.',
        emphasis: 'needed = 9 - 2 = 7 → Not found',
      },
      {
        id: 2,
        title: 'Store 2 in Hash Map',
        description: 'Add the current number and its index to our map.',
        codeLineHighlight: 5,
        variables: { target: 9, i: 0, 'nums[i]': 2, needed: 7 },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: { 0: 'slate' },
            pointers: [{ index: 0, label: 'i', color: 'blue' }],
          },
          {
            type: 'hashmap',
            label: 'Hash Map (value → index)',
            entries: [{ key: '2', value: '0', highlight: 'green' }],
          },
        ],
        explanation: '7 wasn\'t found, so we store 2 → index 0 in our hash map. Now we\'ll remember that we\'ve seen 2.',
      },
      {
        id: 3,
        title: 'Process nums[1] = 7',
        description: 'Check if the complement exists in our hash map.',
        codeLineHighlight: 3,
        variables: { target: 9, i: 1, 'nums[i]': 7, needed: 2 },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: { 1: 'blue' },
            pointers: [{ index: 1, label: 'i', color: 'blue' }],
          },
          {
            type: 'hashmap',
            label: 'Hash Map (value → index)',
            entries: [{ key: '2', value: '0', highlight: 'green' }],
            lookingUp: '2',
            found: true,
          },
        ],
        explanation: 'Current value = 7. We need 9 - 7 = 2. Is 2 in our hash map? YES! ✓',
        emphasis: 'needed = 9 - 7 = 2 → FOUND at index 0!',
      },
      {
        id: 4,
        title: 'Solution Found! 🎉',
        description: 'We found two numbers that add up to the target.',
        codeLineHighlight: 4,
        variables: { target: 9, i: 1, 'nums[i]': 7, needed: 2, result: '[0, 1]' },
        dataStructures: [
          {
            type: 'array',
            label: 'nums',
            values: [2, 7, 11, 15],
            highlights: { 0: 'green', 1: 'green' },
            pointers: [
              { index: 0, label: 'answer', color: 'green' },
              { index: 1, label: 'answer', color: 'green' },
            ],
          },
          {
            type: 'hashmap',
            label: 'Hash Map (value → index)',
            entries: [{ key: '2', value: '0', highlight: 'green' }],
          },
        ],
        explanation: '2 + 7 = 9 ✓ — The complement 2 was at index 0, current 7 is at index 1. Return [0, 1]!',
        emphasis: '2 + 7 = 9 ✓ → Return [0, 1]',
      },
    ],

    code: {
      python: {
        code: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        needed = target - num
        if needed in seen:
            return [seen[needed], i]
        seen[num] = i
    return []`,
      },
      javascript: {
        code: `function twoSum(nums, target) {
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];
        if (seen.has(needed)) {
            return [seen.get(needed), i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`,
      },
      typescript: {
        code: `function twoSum(nums: number[], target: number): number[] {
    const seen = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        const needed = target - nums[i];
        if (seen.has(needed)) {
            return [seen.get(needed)!, i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`,
      },
      java: {
        code: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> seen = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int needed = target - nums[i];
            if (seen.containsKey(needed)) {
                return new int[]{seen.get(needed), i};
            }
            seen.put(nums[i], i);
        }
        return new int[]{};
    }
}`,
      },
      cpp: {
        code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int needed = target - nums[i];
            if (seen.count(needed)) {
                return {seen[needed], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
      },
      go: {
        code: `func twoSum(nums []int, target int) []int {
    seen := make(map[int]int)
    for i, num := range nums {
        needed := target - num
        if j, ok := seen[needed]; ok {
            return []int{j, i}
        }
        seen[num] = i
    }
    return []int{}
}`,
      },
      rust: {
        code: `use std::collections::HashMap;

impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut seen = HashMap::new();
        for (i, &num) in nums.iter().enumerate() {
            let needed = target - num;
            if let Some(&j) = seen.get(&needed) {
                return vec![j as i32, i as i32];
            }
            seen.insert(num, i);
        }
        vec![]
    }
}`,
      },
    },
  },

  // ---- ELI5 MODE ----
  eli5: {
    analogy: `Imagine you're at a party and you need to find someone whose age, combined with yours, equals a magic number.

**Brute Force**: You walk up to EVERY person at the party and ask their age. For each person, you check every OTHER person. This takes forever at a big party!

**Smart Way**: You carry a notebook 📓. When you meet someone, you write down their name and age. Before talking to anyone new, you check your notebook: "Do I already know someone whose age would complete the magic number?" If yes — you found your pair instantly!`,
    simpleExplanation: 'We want to find two numbers that add up to a target. Instead of checking every pair (slow), we use a "memory" (hash map) to remember numbers we\'ve seen. For each new number, we check: "Have I already seen the number I need?"',
    steps: [
      'Look at the first number in the array.',
      'Calculate: what number do I NEED? (target minus current number)',
      'Check our "memory" — have we seen that needed number before?',
      'If yes → we found our answer!',
      'If no → save the current number in our "memory" and move on.',
      'Repeat until we find the pair.',
    ],
  },

  edgeCases: [
    {
      input: 'nums = [3, 3], target = 6',
      output: '[0, 1]',
      explanation: 'Duplicate values — both numbers are the same. The hash map approach handles this because we check BEFORE adding.',
    },
    {
      input: 'nums = [0, 0], target = 0',
      output: '[0, 1]',
      explanation: 'Zero values — 0 + 0 = 0 is valid.',
    },
    {
      input: 'nums = [-1, -2, -3, -4, -5], target = -8',
      output: '[2, 4]',
      explanation: 'Negative numbers — the algorithm works the same way: -3 + (-5) = -8.',
    },
  ],

  commonMistakes: [
    'Using the same element twice — checking if nums[i] + nums[i] == target. The problem says you can\'t use the same element twice.',
    'Forgetting to handle duplicate values — [3, 3] with target 6 requires careful ordering of lookup vs. insertion.',
    'Returning values instead of indices — the problem asks for INDICES, not the actual numbers.',
    'Not considering negative numbers — the algorithm should work with negative values too.',
  ],

  interviewTips: [
    'Start by clarifying: "Can I assume exactly one solution exists?" — This simplifies your code.',
    'Mention the brute force O(n²) approach first, then optimize.',
    'Explain WHY the hash map works — show you understand the time-space tradeoff.',
    'Discuss edge cases proactively: duplicates, negatives, zeros.',
    'Walk through an example step by step before writing code.',
  ],

  followUpQuestions: [
    'What if the array is sorted? Could you use a different approach?',
    'What if you need to return ALL pairs that sum to the target?',
    'What if there are duplicate values and multiple valid answers?',
    'What if the target can change but the array stays the same?',
    'What about Three Sum? How would you extend this?',
  ],

  relatedProblems: ['three-sum', 'two-sum-ii', 'four-sum', 'pair-with-target-sum'],
  prerequisites: [],

  testCases: [
    { input: '[2, 7, 11, 15]\n9', expectedOutput: '[0, 1]' },
    { input: '[3, 2, 4]\n6', expectedOutput: '[1, 2]' },
    { input: '[3, 3]\n6', expectedOutput: '[0, 1]' },
    { input: '[-1, -2, -3, -4, -5]\n-8', expectedOutput: '[2, 4]' },
    { input: '[0, 4, 3, 0]\n0', expectedOutput: '[0, 3]' },
  ],
};
