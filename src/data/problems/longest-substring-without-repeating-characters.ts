import { Problem } from "@/types/problem";

export const longestSubstring: Problem = {
  id: "longest-substring",
  title: "Longest Substring Without Repeating Characters",
  slug: "longest-substring",
  difficulty: "medium",
  categories: ["Strings", "Sliding Window", "Hash Maps"],
  patterns: ["Sliding Window"],
  companies: ["Amazon", "Bloomberg", "Microsoft", "Apple", "Facebook"],
  description: `Given a string \`s\`, find the length of the **longest substring** without repeating characters.`,
  constraints: [
    "0 <= s.length <= 5 * 10^4",
    "s consists of English letters, digits, symbols and spaces."
  ],
  examples: [
    {
      input: 's = "abcabcbb"',
      output: "3",
      explanation: 'The answer is "abc", with the length of 3.'
    },
    {
      input: 's = "bbbbb"',
      output: "1",
      explanation: 'The answer is "b", with the length of 1.'
    },
    {
      input: 's = "pwwkew"',
      output: "3",
      explanation: 'The answer is "wke", with the length of 3. Notice that the answer must be a substring, "pwke" is a subsequence and not a substring.'
    }
  ],
  playground: {
    type: "string-input",
    defaultInput: `/**
 * @param {string} s
 * @return {number}
 */
function lengthOfLongestSubstring(s) {
    // Write your code here
};`,
    instructions: "Find the length of the longest substring without repeating characters."
  },
  hints: [
    "A brute force approach would be to check all possible substrings and see if they have repeating characters. This is too slow.",
    "Can we optimize this by keeping a 'window' of characters that we know don't have duplicates?",
    "Use two pointers (left and right) to represent the window. Move the right pointer to expand the window. If you see a duplicate, move the left pointer to shrink it until the duplicate is gone."
  ],
  interactiveQuestions: [
    {
      question: "What data structure is best to keep track of the characters currently in our window?",
      options: [
        "A regular Array to store characters in order.",
        "A Set, because it gives O(1) lookups to check if a character already exists in the window.",
        "A Linked List to easily remove characters from the front.",
        "A Stack to push new characters on top."
      ],
      correctIndex: 1,
      explanation: "A Set (or Hash Map) is perfect here. It allows us to instantly check if the character at our right pointer is already inside the current window in O(1) time."
    }
  ],
  coreInsight: {
    title: "The Sliding Window",
    explanation: "Imagine a flexible frame sliding over the string. We pull the right side of the frame to include new characters. The moment we include a duplicate, we pull the left side of the frame until the duplicate is pushed out. The maximum size this frame ever gets is our answer."
  },
  bruteForce: {
    explanation: "Generate every possible substring, check if it has unique characters using a Set, and keep track of the maximum length found.",
    complexity: {
      time: "O(N^3)",
      space: "O(min(N, M))",
      timeExplanation: "Generating all substrings takes O(N^2), and checking if each has unique characters takes O(N). Total is O(N^3).",
      spaceExplanation: "We need a Set to store characters of the substring, bounded by string length N or alphabet size M."
    },
    code: {
      python: {
        code: `def lengthOfLongestSubstring(s):
    max_len = 0
    for i in range(len(s)):
        for j in range(i, len(s)):
            substring = s[i:j+1]
            if len(set(substring)) == len(substring):
                max_len = max(max_len, len(substring))
    return max_len`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Inefficient Checking",
        description: "Checking all substrings does way too much repeated work.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c"],
            highlights: { 0: "red", 1: "red", 2: "red", 3: "red" },
            pointers: []
          }
        ],
        explanation: "This is O(N^3). We can do much better."
      }
    ]
  },
  optimal: {
    explanation: "We use a Sliding Window with a Set. We have a `left` and `right` pointer. We expand the window by moving `right`. If `s[right]` is not in the set, we add it and update our max length. If it IS in the set, we've found a duplicate! We must shrink the window from the left by removing `s[left]` from the set and incrementing `left` until the duplicate is gone.",
    complexity: {
      time: "O(N)",
      space: "O(min(N, M))",
      timeExplanation: "In the worst case, each character is visited twice (once by right pointer, once by left pointer). This is O(2N) which simplifies to O(N).",
      spaceExplanation: "The Set will store at most M characters, where M is the size of the charset (e.g., 26 for letters, 128 for ASCII)."
    },
    code: {
      python: {
        code: `def lengthOfLongestSubstring(s):
    char_set = set()
    left = 0
    max_len = 0
    
    for right in range(len(s)):
        while s[right] in char_set:
            char_set.remove(s[left])
            left += 1
            
        char_set.add(s[right])
        max_len = max(max_len, right - left + 1)
        
    return max_len`
      },
      javascript: {
        code: `function lengthOfLongestSubstring(s) {
    let charSet = new Set();
    let left = 0;
    let maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        
        charSet.add(s[right]);
        maxLen = Math.max(maxLen, right - left + 1);
    }
    
    return maxLen;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Window",
        description: "Start left and right pointers at 0. Create an empty Set.",
        variables: { left: 0, right: 0, maxLen: 0 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c", "b", "b"],
            highlights: {},
            pointers: [{ index: 0, label: "L, R", color: "blue" }]
          },
          {
            type: "set",
            label: "Window Set",
            values: []
          }
        ],
        explanation: "Window is empty."
      },
      {
        id: 2,
        title: "Expand Window (Add 'a')",
        description: "'a' is not in set. Add it and move right.",
        variables: { left: 0, right: 0, maxLen: 1 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c", "b", "b"],
            highlights: { 0: "green" },
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 0, label: "R", color: "red" }
            ]
          },
          {
            type: "set",
            label: "Window Set",
            values: ["a"]
          }
        ],
        explanation: "Window size is 1. maxLen = 1."
      },
      {
        id: 3,
        title: "Expand Window (Add 'b')",
        description: "'b' is not in set. Add it.",
        variables: { left: 0, right: 1, maxLen: 2 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c", "b", "b"],
            highlights: { 0: "green", 1: "green" },
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 1, label: "R", color: "red" }
            ]
          },
          {
            type: "set",
            label: "Window Set",
            values: ["a", "b"]
          }
        ],
        explanation: "Window size is 2. maxLen = 2."
      },
      {
        id: 4,
        title: "Expand Window (Add 'c')",
        description: "'c' is not in set. Add it.",
        variables: { left: 0, right: 2, maxLen: 3 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c", "b", "b"],
            highlights: { 0: "green", 1: "green", 2: "green" },
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 2, label: "R", color: "red" }
            ]
          },
          {
            type: "set",
            label: "Window Set",
            values: ["a", "b", "c"]
          }
        ],
        explanation: "Window size is 3. maxLen = 3."
      },
      {
        id: 5,
        title: "Duplicate Encountered",
        description: "Right pointer moves to 'a'. 'a' is ALREADY in the set!",
        variables: { left: 0, right: 3, maxLen: 3 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c", "b", "b"],
            highlights: { 0: "green", 1: "green", 2: "green", 3: "amber" },
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 3, label: "R", color: "red" }
            ]
          },
          {
            type: "set",
            label: "Window Set",
            values: ["a", "b", "c"],
            lookingUp: "a",
            found: true
          }
        ],
        explanation: "We must shrink the window from the left until 'a' is removed."
      },
      {
        id: 6,
        title: "Shrink Window",
        description: "Remove s[left] ('a') from the set and increment left.",
        variables: { left: 1, right: 3, maxLen: 3 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["a", "b", "c", "a", "b", "c", "b", "b"],
            highlights: { 1: "green", 2: "green", 3: "green" },
            pointers: [
              { index: 1, label: "L", color: "blue" },
              { index: 3, label: "R", color: "red" }
            ]
          },
          {
            type: "set",
            label: "Window Set",
            values: ["b", "c", "a"]
          }
        ],
        explanation: "The window is now [b, c, a]. It is valid again. Max length remains 3."
      }
    ]
  },
  eli5: {
    analogy: "Imagine taking a photo of a line of people holding letters. Your camera frame can expand to the right. But your rule is: no twins! If the next person has the same letter as someone already in your frame, you have to cut the left side of your photo until the original twin is out of the picture.",
    simpleExplanation: "We move a 'right' finger across the word one letter at a time. We put every letter we see into a bag. If we try to put a letter into the bag and it's already there, we move our 'left' finger forward, taking letters out of the bag until the duplicate letter is gone. We keep track of the largest distance between our fingers.",
    steps: [
      "Use a Set to remember what characters are currently in your window.",
      "Move the right end of the window forward one character at a time.",
      "If the new character is NOT in the Set, add it.",
      "If the new character IS in the Set, you have a duplicate. Remove the character at the left end of the window from the Set, and move the left end forward. Keep doing this until the duplicate is gone.",
      "After every step, check if your current window size is the biggest one you've seen so far."
    ]
  },
  edgeCases: [
    {
      input: 's = ""',
      output: "0",
      explanation: "Empty string returns 0."
    },
    {
      input: 's = "aaaaa"',
      output: "1",
      explanation: "All same characters. The window will constantly shrink to size 1."
    }
  ],
  commonMistakes: [
    "Resetting the left pointer all the way back to `right`, instead of just shrinking it just enough to remove the duplicate.",
    "Using an array and `.includes()` instead of a Set, which ruins the time complexity (makes it O(N^2)).",
    "Forgetting to update the max length inside the loop."
  ],
  interviewTips: [
    "Sliding Window is one of the most important patterns to know. Recognize it whenever you see 'longest substring' or 'longest subarray'.",
    "You can further optimize this by using a Hash Map that stores the *index* of each character. Then, instead of moving the left pointer step-by-step, you can instantly jump the left pointer to `map[char] + 1`."
  ],
  followUpQuestions: [
    "Can you optimize the shrinking phase so the left pointer jumps directly instead of taking 1 step at a time? (Hint: Use a Hash Map instead of a Set)",
    "What if you were allowed to replace at most k characters?"
  ],
  relatedProblems: ["Longest Repeating Character Replacement", "Minimum Window Substring", "Find All Anagrams in a String"],
  prerequisites: ["Sliding Window", "Sets/Hash Maps"],
  testCases: [
    { input: '"abcabcbb"', expectedOutput: "3" },
    { input: '"bbbbb"', expectedOutput: "1" },
    { input: '"pwwkew"', expectedOutput: "3" },
    { input: '""', expectedOutput: "0" }
  ]
};
