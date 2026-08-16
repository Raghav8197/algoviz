import { Problem } from "@/types/problem";

export const validPalindrome: Problem = {
  id: "valid-palindrome",
  title: "Valid Palindrome",
  slug: "valid-palindrome",
  difficulty: "easy",
  categories: ["Strings", "Two Pointers"],
  patterns: ["Two Pointers"],
  companies: ["Facebook", "Microsoft", "Amazon", "Apple", "Spotify"],
  description: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`true\` *if it is a **palindrome**, or* \`false\` *otherwise*.`,
  constraints: [
    "1 <= s.length <= 2 * 10^5",
    "s consists only of printable ASCII characters."
  ],
  examples: [
    {
      input: 's = "A man, a plan, a canal: Panama"',
      output: "true",
      explanation: '"amanaplanacanalpanama" is a palindrome.'
    },
    {
      input: 's = "race a car"',
      output: "false",
      explanation: '"raceacar" is not a palindrome.'
    },
    {
      input: 's = " "',
      output: "true",
      explanation: 's is an empty string "" after removing non-alphanumeric characters. Since an empty string reads the same forward and backward, it is a palindrome.'
    }
  ],
  playground: {
    type: "string-input",
    defaultInput: `/**
 * @param {string} s
 * @return {boolean}
 */
function isPalindrome(s) {
    // Write your code here
};`,
    instructions: "Check if the string is a valid palindrome."
  },
  hints: [
    "First, consider how to clean the string (remove spaces and punctuation, convert to lowercase).",
    "Once you have a clean string, how do you check if it's the same backwards?",
    "Can you do it without creating a new string to save space? Think about using two pointers, one at the beginning and one at the end."
  ],
  interactiveQuestions: [
    {
      question: "Why might the two-pointer approach be preferred over creating a cleaned string and reversing it?",
      options: [
        "It uses less CPU time overall.",
        "It uses O(1) space instead of O(N) space because we don't create new string copies.",
        "It handles special characters automatically without needing regular expressions.",
        "It is generally shorter to write."
      ],
      correctIndex: 1,
      explanation: "Creating a cleaned string and reversing it requires allocating O(N) memory. The two-pointer approach checks characters in-place, using only O(1) extra space."
    }
  ],
  coreInsight: {
    title: "Meeting in the Middle",
    explanation: "If you start at both ends of a word and move inwards, the letters should always match until your fingers meet in the middle."
  },
  bruteForce: {
    explanation: "First, create a new string containing only alphanumeric characters in lowercase. Then, create a reversed copy of this new string. Finally, compare the two strings.",
    complexity: {
      time: "O(N)",
      space: "O(N)",
      timeExplanation: "We pass through the string to clean it, reverse it, and compare it. All take O(N) time.",
      spaceExplanation: "We create new strings of size up to N."
    },
    code: {
      python: {
        code: `def isPalindrome(s):
    # Create clean string
    clean_s = [c.lower() for c in s if c.isalnum()]
    
    # Compare with reversed
    return clean_s == clean_s[::-1]`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Clean String",
        description: "Remove non-alphanumeric chars and lowercase.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "Cleaned String Array",
            values: ["r", "a", "c", "e", "c", "a", "r"],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "Now we just need to check if this array is the same backwards."
      }
    ]
  },
  optimal: {
    explanation: "We use two pointers: `left` starting at 0 and `right` starting at the end. We move them towards each other. If either pointer points to a non-alphanumeric character, we skip it. Once both point to valid characters, we compare them (ignoring case). If they don't match, it's not a palindrome. If they meet in the middle without mismatches, it is a palindrome.",
    complexity: {
      time: "O(N)",
      space: "O(1)",
      timeExplanation: "We traverse the string at most once.",
      spaceExplanation: "We only use two integer pointers."
    },
    code: {
      python: {
        code: `def isPalindrome(s):
    left, right = 0, len(s) - 1
    
    while left < right:
        # Skip non-alphanumeric
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
            
        if s[left].lower() != s[right].lower():
            return False
            
        left += 1
        right -= 1
        
    return True`
      },
      javascript: {
        code: `function isPalindrome(s) {
    let left = 0;
    let right = s.length - 1;
    
    const isAlnum = (char) => {
        const code = char.charCodeAt(0);
        return (code >= 48 && code <= 57) || // numeric
               (code >= 65 && code <= 90) || // upper
               (code >= 97 && code <= 122);  // lower
    };
    
    while (left < right) {
        while (left < right && !isAlnum(s[left])) {
            left++;
        }
        while (left < right && !isAlnum(s[right])) {
            right--;
        }
        
        if (s[left].toLowerCase() !== s[right].toLowerCase()) {
            return false;
        }
        
        left++;
        right--;
    }
    
    return true;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Pointers",
        description: "Start pointers at opposite ends.",
        variables: { left: 0, right: 6 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["R", "a", "c", " ", "e", " ", "r"],
            highlights: {},
            pointers: [
              { index: 0, label: "L", color: "blue" },
              { index: 6, label: "R", color: "red" }
            ]
          }
        ],
        explanation: "Ready to compare characters."
      },
      {
        id: 2,
        title: "Compare Matches",
        description: "'R' (lower: 'r') == 'r'",
        variables: { left: 1, right: 5 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["R", "a", "c", " ", "e", " ", "r"],
            highlights: { 0: "green", 6: "green" },
            pointers: [
              { index: 1, label: "L", color: "blue" },
              { index: 5, label: "R", color: "red" }
            ]
          }
        ],
        explanation: "They match! Move pointers inward."
      },
      {
        id: 3,
        title: "Skip Non-Alphanumeric",
        description: "Right pointer is on a space. Skip it.",
        variables: { left: 1, right: 4 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["R", "a", "c", " ", "e", " ", "r"],
            highlights: { 0: "slate", 6: "slate", 5: "slate" },
            pointers: [
              { index: 1, label: "L", color: "blue" },
              { index: 4, label: "R", color: "red" }
            ]
          }
        ],
        explanation: "Spaces are ignored."
      },
      {
        id: 4,
        title: "Compare Matches",
        description: "'a' != 'e'",
        variables: { left: 1, right: 4 },
        dataStructures: [
          {
            type: "array",
            label: "String",
            values: ["R", "a", "c", " ", "e", " ", "r"],
            highlights: { 0: "slate", 6: "slate", 5: "slate", 1: "red", 4: "red" },
            pointers: [
              { index: 1, label: "L", color: "blue" },
              { index: 4, label: "R", color: "red" }
            ]
          }
        ],
        explanation: "'a' does not equal 'e'. The string is NOT a palindrome.",
        emphasis: "Return false"
      }
    ]
  },
  eli5: {
    analogy: "Imagine a word written on a piece of paper. You put your left index finger on the first letter, and your right index finger on the last letter. If the letters are the same, you move both fingers in one step. If you hit a space or a comma, you just jump over it. If your fingers ever point to different letters, it's not a palindrome. If your fingers touch in the middle without any problems, it is a palindrome!",
    simpleExplanation: "We check the word from the outside in. We ignore anything that isn't a letter or number. If the outside letters match, we move inwards and check the next pair. If they don't match, we immediately know it's false.",
    steps: [
      "Point to the start and end of the string.",
      "Move the start pointer forward until it hits a letter or number.",
      "Move the end pointer backward until it hits a letter or number.",
      "Compare them. If they are different, return false.",
      "If they are the same, move both pointers inward and repeat.",
      "If the pointers cross, return true."
    ]
  },
  edgeCases: [
    {
      input: 's = ".,"',
      output: "true",
      explanation: "Only contains non-alphanumeric characters. Cleaned string is empty, which is a palindrome."
    },
    {
      input: 's = "0P"',
      output: "false",
      explanation: "Numbers are alphanumeric, so '0' and 'p' are compared and don't match."
    }
  ],
  commonMistakes: [
    "Forgetting to check the `left < right` bounds *inside* the inner while loops when skipping non-alphanumeric characters, leading to out-of-bounds errors.",
    "Using regex or string replacement to clean the string first, which takes O(N) extra space.",
    "Comparing uppercase and lowercase letters directly without converting them to the same case first."
  ],
  interviewTips: [
    "Writing a helper function like `isAlphanumeric()` makes your code much cleaner to read.",
    "Mentioning that regex `.replace()` creates string copies and uses extra space shows you understand memory allocation."
  ],
  followUpQuestions: [
    "What if the string is too large to fit in memory and is read from a stream?",
    "Can you solve 'Valid Palindrome II' where you are allowed to delete at most one character?"
  ],
  relatedProblems: ["Valid Palindrome II", "Palindrome Linked List", "Longest Palindromic Substring"],
  prerequisites: ["Two Pointers", "Strings"],
  testCases: [
    { input: '"A man, a plan, a canal: Panama"', expectedOutput: "true" },
    { input: '"race a car"', expectedOutput: "false" },
    { input: '" "', expectedOutput: "true" }
  ]
};
