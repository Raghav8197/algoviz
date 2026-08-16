import { Problem } from '@/types/problem';

export const validAnagram: Problem = {
  id: 'valid-anagram',
  title: 'Valid Anagram',
  slug: 'valid-anagram',
  difficulty: 'easy',
  categories: ['Strings', 'Hash Maps'],
  patterns: ['Frequency Counter', 'Hash Map'],
  companies: ['Amazon', 'Google', 'Meta', 'Microsoft', 'Uber'],

  description: `Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an anagram of \`s\`, and \`false\` otherwise.

An **anagram** is a word formed by rearranging the letters of another word, using all the original letters exactly once.`,

  constraints: ['1 ≤ s.length, t.length ≤ 5 × 10⁴', 's and t consist of lowercase English letters.'],

  examples: [
    { input: 's = "anagram", t = "nagaram"', output: 'true' },
    { input: 's = "rat", t = "car"', output: 'false' },
  ],

  playground: { type: 'string-input', defaultInput: 'anagram', instructions: 'Enter two strings to check if they are anagrams.' },

  hints: [
    'Two strings are anagrams if they have the exact same characters with the same frequencies.',
    'What if you counted the frequency of each character in both strings?',
    'Could you use a single frequency map? Increment for one string, decrement for the other.',
    'At the end, all counts should be zero if the strings are anagrams.',
  ],

  interactiveQuestions: [
    {
      question: 'What defines an anagram?',
      options: ['Same length', 'Same characters in any order with same frequency', 'Contains the same first letter', 'Has the same vowels'],
      correctIndex: 1,
      explanation: 'An anagram uses ALL the same characters, each the same number of times, just in a different order.',
    },
  ],

  coreInsight: {
    title: 'Character Frequency Matching',
    explanation: 'Two strings are anagrams if and only if their character frequency distributions are identical.',
  },

  bruteForce: {
    explanation: 'Sort both strings and compare. If they\'re equal after sorting, they\'re anagrams.',
    complexity: { time: 'O(n log n)', space: 'O(n)', timeExplanation: 'Sorting dominates.', spaceExplanation: 'Creating sorted copies.' },
    animationSteps: [
      {
        id: 0, title: 'Original Strings', description: 'Compare the two strings.',
        variables: { s: 'anagram', t: 'nagaram' },
        dataStructures: [
          { type: 'array', label: 's', values: ['a', 'n', 'a', 'g', 'r', 'a', 'm'], highlights: {}, pointers: [] },
          { type: 'array', label: 't', values: ['n', 'a', 'g', 'a', 'r', 'a', 'm'], highlights: {}, pointers: [] },
        ],
        explanation: 'Sort both strings and compare them character by character.',
      },
      {
        id: 1, title: 'After Sorting', description: 'Both sorted strings are identical.',
        variables: { sortedS: 'aaagmnr', sortedT: 'aaagmnr', match: true },
        dataStructures: [
          { type: 'array', label: 'sorted(s)', values: ['a', 'a', 'a', 'g', 'm', 'n', 'r'], highlights: { 0: 'green', 1: 'green', 2: 'green', 3: 'green', 4: 'green', 5: 'green', 6: 'green' }, pointers: [] },
          { type: 'array', label: 'sorted(t)', values: ['a', 'a', 'a', 'g', 'm', 'n', 'r'], highlights: { 0: 'green', 1: 'green', 2: 'green', 3: 'green', 4: 'green', 5: 'green', 6: 'green' }, pointers: [] },
        ],
        explanation: 'After sorting: "aaagmnr" == "aaagmnr" → They match! It\'s an anagram.',
        emphasis: 'Sorted strings match ✓',
      },
    ],
    code: {
      python: { code: `def isAnagram(s, t):
    return sorted(s) == sorted(t)` },
      javascript: { code: `function isAnagram(s, t) {
    return s.split('').sort().join('') === t.split('').sort().join('');
}` },
      typescript: { code: `function isAnagram(s: string, t: string): boolean {
    return s.split('').sort().join('') === t.split('').sort().join('');
}` },
      java: { code: `class Solution {
    public boolean isAnagram(String s, String t) {
        char[] sArr = s.toCharArray();
        char[] tArr = t.toCharArray();
        Arrays.sort(sArr);
        Arrays.sort(tArr);
        return Arrays.equals(sArr, tArr);
    }
}` },
      cpp: { code: `class Solution {
public:
    bool isAnagram(string s, string t) {
        sort(s.begin(), s.end());
        sort(t.begin(), t.end());
        return s == t;
    }
};` },
    },
  },

  optimal: {
    explanation: 'Count character frequencies. Use a hash map (or array of size 26). Increment for characters in s, decrement for characters in t. If all counts are zero, they\'re anagrams.',
    complexity: { time: 'O(n)', space: 'O(1)', timeExplanation: 'Single pass through both strings.', spaceExplanation: 'Fixed 26-character alphabet → constant space.' },
    animationSteps: [
      {
        id: 0, title: 'Initial State', description: 'Count frequencies of each character.',
        variables: {},
        dataStructures: [
          { type: 'array', label: 's', values: ['a', 'n', 'a', 'g', 'r', 'a', 'm'], highlights: {}, pointers: [] },
          { type: 'array', label: 't', values: ['n', 'a', 'g', 'a', 'r', 'a', 'm'], highlights: {}, pointers: [] },
          { type: 'hashmap', label: 'Character Count', entries: [] },
        ],
        explanation: 'We\'ll count each character: +1 for chars in s, -1 for chars in t.',
      },
      {
        id: 1, title: 'Count string s', description: 'Build frequency map from s.',
        variables: { processing: 's' },
        dataStructures: [
          { type: 'array', label: 's', values: ['a', 'n', 'a', 'g', 'r', 'a', 'm'], highlights: { 0: 'blue', 1: 'blue', 2: 'blue', 3: 'blue', 4: 'blue', 5: 'blue', 6: 'blue' }, pointers: [] },
          { type: 'array', label: 't', values: ['n', 'a', 'g', 'a', 'r', 'a', 'm'], highlights: {}, pointers: [] },
          { type: 'hashmap', label: 'Character Count', entries: [{ key: 'a', value: '3' }, { key: 'n', value: '1' }, { key: 'g', value: '1' }, { key: 'r', value: '1' }, { key: 'm', value: '1' }] },
        ],
        explanation: 'After counting s: a=3, n=1, g=1, r=1, m=1',
      },
      {
        id: 2, title: 'Subtract string t', description: 'Decrement counts for each char in t.',
        variables: { processing: 't' },
        dataStructures: [
          { type: 'array', label: 's', values: ['a', 'n', 'a', 'g', 'r', 'a', 'm'], highlights: {}, pointers: [] },
          { type: 'array', label: 't', values: ['n', 'a', 'g', 'a', 'r', 'a', 'm'], highlights: { 0: 'amber', 1: 'amber', 2: 'amber', 3: 'amber', 4: 'amber', 5: 'amber', 6: 'amber' }, pointers: [] },
          { type: 'hashmap', label: 'Character Count', entries: [{ key: 'a', value: '0', highlight: 'green' }, { key: 'n', value: '0', highlight: 'green' }, { key: 'g', value: '0', highlight: 'green' }, { key: 'r', value: '0', highlight: 'green' }, { key: 'm', value: '0', highlight: 'green' }] },
        ],
        explanation: 'After subtracting t: all counts = 0! The strings are anagrams. ✓',
        emphasis: 'All counts = 0 → Valid Anagram ✓',
      },
    ],
    code: {
      python: { code: `def isAnagram(s, t):
    if len(s) != len(t):
        return False
    count = {}
    for c in s:
        count[c] = count.get(c, 0) + 1
    for c in t:
        count[c] = count.get(c, 0) - 1
        if count[c] < 0:
            return False
    return True` },
      javascript: { code: `function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    const count = {};
    for (const c of s) count[c] = (count[c] || 0) + 1;
    for (const c of t) {
        if (!count[c]) return false;
        count[c]--;
    }
    return true;
}` },
      typescript: { code: `function isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const count: Record<string, number> = {};
    for (const c of s) count[c] = (count[c] || 0) + 1;
    for (const c of t) {
        if (!count[c]) return false;
        count[c]--;
    }
    return true;
}` },
      java: { code: `class Solution {
    public boolean isAnagram(String s, String t) {
        if (s.length() != t.length()) return false;
        int[] count = new int[26];
        for (char c : s.toCharArray()) count[c - 'a']++;
        for (char c : t.toCharArray()) {
            count[c - 'a']--;
            if (count[c - 'a'] < 0) return false;
        }
        return true;
    }
}` },
      cpp: { code: `class Solution {
public:
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        int count[26] = {};
        for (char c : s) count[c - 'a']++;
        for (char c : t) {
            count[c - 'a']--;
            if (count[c - 'a'] < 0) return false;
        }
        return true;
    }
};` },
    },
  },

  eli5: {
    analogy: 'Imagine you have a bag of Scrabble tiles for each word. Pour both bags onto the table. If they have the EXACT same tiles — same letters, same quantities — they\'re anagrams!',
    simpleExplanation: 'Check if two words have the same letters in the same amounts, just rearranged.',
    steps: [
      'First check: are the strings the same length? If not, can\'t be anagrams.',
      'Count how many times each letter appears in the first string.',
      'For each letter in the second string, subtract from the count.',
      'If any count goes below zero, it\'s not an anagram.',
      'If all counts are zero at the end, it IS an anagram.',
    ],
  },

  edgeCases: [
    { input: 's = "a", t = "b"', output: 'false', explanation: 'Different single characters.' },
    { input: 's = "ab", t = "a"', output: 'false', explanation: 'Different lengths → can\'t be anagrams.' },
  ],

  commonMistakes: [
    'Forgetting the length check — strings of different lengths can\'t be anagrams.',
    'Case sensitivity — "Anagram" vs "nagaram" depends on requirements.',
  ],

  interviewTips: [
    'Ask about case sensitivity and Unicode characters.',
    'Mention both sorting O(n log n) and counting O(n) approaches.',
    'For lowercase-only: int[26] is more efficient than a hash map.',
  ],

  followUpQuestions: [
    'What if the inputs contain Unicode characters?',
    'What if you need to find all anagram groups in a list of words?',
  ],

  relatedProblems: ['group-anagrams', 'find-all-anagrams-in-a-string'],
  prerequisites: [],

  testCases: [
    { input: 'anagram\nnagaram', expectedOutput: 'true' },
    { input: 'rat\ncar', expectedOutput: 'false' },
  ],
};
