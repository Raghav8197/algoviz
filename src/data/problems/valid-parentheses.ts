import { Problem } from '@/types/problem';

export const validParentheses: Problem = {
  id: 'valid-parentheses',
  title: 'Valid Parentheses',
  slug: 'valid-parentheses',
  difficulty: 'easy',
  categories: ['Stack', 'Strings'],
  patterns: ['Stack'],
  companies: ['Google', 'Amazon', 'Meta', 'Microsoft', 'Bloomberg'],

  description: `Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,

  constraints: [
    '1 ≤ s.length ≤ 10⁴',
    's consists of parentheses only: \'()[]{}\' ',
  ],

  examples: [
    { input: 's = "()"', output: 'true', explanation: 'Single pair of matching parentheses.' },
    { input: 's = "()[]{}"', output: 'true', explanation: 'Three pairs, each properly closed.' },
    { input: 's = "(]"', output: 'false', explanation: 'Opening "(" does not match closing "]".' },
    { input: 's = "([)]"', output: 'false', explanation: 'Brackets overlap incorrectly — not properly nested.' },
    { input: 's = "{[]}"', output: 'true', explanation: 'Nested brackets are properly matched.' },
  ],

  playground: {
    type: 'string-input',
    defaultInput: '({[]})',
    instructions: 'Enter a string of brackets and check if it is valid. Try to think about what makes brackets valid vs. invalid.',
  },

  hints: [
    'Think about what makes brackets "valid" — they need to be properly NESTED.',
    'When you see an opening bracket, you\'re waiting for its matching closing bracket. But more opening brackets might come first.',
    'What if you keep track of opening brackets in order? When you see a closing bracket, the MOST RECENT opening bracket should match.',
    'A Stack is LIFO (Last In, First Out) — perfect for matching the most recent opening bracket.',
    'Push opening brackets onto a stack. When you see a closing bracket, pop the stack and check if they match.',
  ],

  interactiveQuestions: [
    {
      question: 'What data structure naturally handles "most recent first" order?',
      options: ['Array', 'Queue', 'Stack', 'Hash Map'],
      correctIndex: 2,
      explanation: 'A Stack follows Last-In-First-Out (LIFO) — the last bracket opened should be the first one closed.',
    },
    {
      question: 'Is the string "([)]" valid?',
      options: ['Yes, all brackets are present', 'No, the nesting order is wrong'],
      correctIndex: 1,
      explanation: '"([)]" is invalid because the brackets overlap. The "(" is opened, then "[", but "]" closes before ")" — the nesting is violated.',
    },
  ],

  coreInsight: {
    title: 'LIFO Matching',
    explanation: 'The last opening bracket you see must be the first one you close. A Stack naturally maintains this "most recent first" order.',
  },

  bruteForce: {
    explanation: 'Repeatedly scan the string for adjacent matching pairs like "()", "[]", "{}" and remove them. If the string becomes empty, it\'s valid. This is O(n²) due to repeated scanning.',
    complexity: {
      time: 'O(n²)',
      space: 'O(n)',
      timeExplanation: 'Each scan is O(n), and we may need up to n/2 scans.',
      spaceExplanation: 'We create new strings during the removal process.',
    },
    animationSteps: [
      {
        id: 0,
        title: 'Initial String',
        description: 'We scan for adjacent matching pairs to remove.',
        variables: { s: '{[]}', pass: 1 },
        dataStructures: [
          { type: 'array', label: 'Characters', values: ['{', '[', ']', '}'], highlights: {}, pointers: [] },
        ],
        explanation: 'Brute force: repeatedly find and remove adjacent matching pairs until none remain.',
      },
      {
        id: 1,
        title: 'Find matching pair "[]"',
        description: 'Found adjacent pair at positions 1-2.',
        variables: { s: '{[]}', pass: 1 },
        dataStructures: [
          { type: 'array', label: 'Characters', values: ['{', '[', ']', '}'], highlights: { 1: 'green', 2: 'green' }, pointers: [] },
        ],
        explanation: 'Found matching pair "[]" at positions 1 and 2. Remove them.',
        emphasis: '"[]" matched → remove!',
      },
      {
        id: 2,
        title: 'After removal',
        description: 'String is now "{}".',
        variables: { s: '{}', pass: 2 },
        dataStructures: [
          { type: 'array', label: 'Characters', values: ['{', '}'], highlights: { 0: 'green', 1: 'green' }, pointers: [] },
        ],
        explanation: 'After removing "[]", we have "{}". Found matching pair "{}" — remove them.',
        emphasis: '"{}" matched → remove!',
      },
      {
        id: 3,
        title: 'String is empty → Valid!',
        description: 'All brackets matched and removed.',
        variables: { s: '', pass: 2, result: true },
        dataStructures: [
          { type: 'array', label: 'Characters', values: [], highlights: {}, pointers: [] },
        ],
        explanation: 'The string is now empty — every bracket found its match. The string is valid! ✓',
        emphasis: 'Empty string → Valid ✓',
      },
    ],
    code: {
      python: {
        code: `def isValid(s):
    while "()" in s or "[]" in s or "{}" in s:
        s = s.replace("()", "")
        s = s.replace("[]", "")
        s = s.replace("{}", "")
    return s == ""`,
      },
      javascript: {
        code: `function isValid(s) {
    while (s.includes("()") || s.includes("[]") || s.includes("{}")) {
        s = s.replace("()", "").replace("[]", "").replace("{}", "");
    }
    return s === "";
}`,
      },
      typescript: {
        code: `function isValid(s: string): boolean {
    while (s.includes("()") || s.includes("[]") || s.includes("{}")) {
        s = s.replace("()", "").replace("[]", "").replace("{}", "");
    }
    return s === "";
}`,
      },
      java: {
        code: `class Solution {
    public boolean isValid(String s) {
        while (s.contains("()") || s.contains("[]") || s.contains("{}")) {
            s = s.replace("()", "").replace("[]", "").replace("{}", "");
        }
        return s.isEmpty();
    }
}`,
      },
      cpp: {
        code: `class Solution {
public:
    bool isValid(string s) {
        string prev;
        while (s != prev) {
            prev = s;
            size_t pos;
            while ((pos = s.find("()")) != string::npos) s.erase(pos, 2);
            while ((pos = s.find("[]")) != string::npos) s.erase(pos, 2);
            while ((pos = s.find("{}")) != string::npos) s.erase(pos, 2);
        }
        return s.empty();
    }
};`,
      },
    },
  },

  optimal: {
    explanation: `Use a Stack. Iterate through each character:
- If it's an opening bracket, push it onto the stack.
- If it's a closing bracket, check if the top of the stack is its matching opening bracket.
  - If yes: pop the stack (they cancel out).
  - If no: the string is invalid.
- At the end, the stack should be empty if all brackets matched.`,
    complexity: {
      time: 'O(n)',
      space: 'O(n)',
      timeExplanation: 'We traverse the string once, and each push/pop is O(1).',
      spaceExplanation: 'In the worst case (all opening brackets), the stack holds n/2 elements.',
    },
    animationSteps: [
      {
        id: 0,
        title: 'Initial State',
        description: 'Empty stack, ready to process the string.',
        variables: { i: '-', char: '-' },
        dataStructures: [
          { type: 'array', label: 'Input', values: ['{', '[', ']', '}'], highlights: {}, pointers: [] },
          { type: 'stack', label: 'Stack', values: [] },
        ],
        explanation: 'We start with an empty stack and process each character one by one.',
      },
      {
        id: 1,
        title: 'Process "{"',
        description: 'Opening bracket — push onto stack.',
        codeLineHighlight: 4,
        variables: { i: 0, char: '{', action: 'push' },
        dataStructures: [
          { type: 'array', label: 'Input', values: ['{', '[', ']', '}'], highlights: { 0: 'blue' }, pointers: [{ index: 0, label: 'i', color: 'blue' }] },
          { type: 'stack', label: 'Stack', values: ['{'], pushing: '{' },
        ],
        explanation: '"{" is an opening bracket → Push it onto the stack.',
        emphasis: 'Opening bracket → PUSH',
      },
      {
        id: 2,
        title: 'Process "["',
        description: 'Opening bracket — push onto stack.',
        codeLineHighlight: 4,
        variables: { i: 1, char: '[', action: 'push' },
        dataStructures: [
          { type: 'array', label: 'Input', values: ['{', '[', ']', '}'], highlights: { 1: 'blue' }, pointers: [{ index: 1, label: 'i', color: 'blue' }] },
          { type: 'stack', label: 'Stack', values: ['{', '['], pushing: '[' },
        ],
        explanation: '"[" is an opening bracket → Push it onto the stack.',
        emphasis: 'Opening bracket → PUSH',
      },
      {
        id: 3,
        title: 'Process "]"',
        description: 'Closing bracket — check if top of stack matches.',
        codeLineHighlight: 6,
        variables: { i: 2, char: ']', action: 'pop', stackTop: '[', matches: true },
        dataStructures: [
          { type: 'array', label: 'Input', values: ['{', '[', ']', '}'], highlights: { 2: 'green' }, pointers: [{ index: 2, label: 'i', color: 'blue' }] },
          { type: 'stack', label: 'Stack', values: ['{'], popping: true, topHighlight: 'green' },
        ],
        explanation: '"]" is a closing bracket. Top of stack is "[" — they match! ✓ Pop the stack.',
        emphasis: '"]" matches "[" ✓ → POP',
      },
      {
        id: 4,
        title: 'Process "}"',
        description: 'Closing bracket — check if top of stack matches.',
        codeLineHighlight: 6,
        variables: { i: 3, char: '}', action: 'pop', stackTop: '{', matches: true },
        dataStructures: [
          { type: 'array', label: 'Input', values: ['{', '[', ']', '}'], highlights: { 3: 'green' }, pointers: [{ index: 3, label: 'i', color: 'blue' }] },
          { type: 'stack', label: 'Stack', values: [], popping: true, topHighlight: 'green' },
        ],
        explanation: '"}" is a closing bracket. Top of stack is "{" — they match! ✓ Pop the stack.',
        emphasis: '"}" matches "{" ✓ → POP',
      },
      {
        id: 5,
        title: 'Stack is empty → Valid! 🎉',
        description: 'All brackets matched perfectly.',
        codeLineHighlight: 8,
        variables: { result: true, stackEmpty: true },
        dataStructures: [
          { type: 'array', label: 'Input', values: ['{', '[', ']', '}'], highlights: { 0: 'green', 1: 'green', 2: 'green', 3: 'green' }, pointers: [] },
          { type: 'stack', label: 'Stack', values: [] },
        ],
        explanation: 'We processed all characters and the stack is empty — every opening bracket found its match. Valid! ✓',
        emphasis: 'Stack empty → Valid ✓',
      },
    ],
    code: {
      python: {
        code: `def isValid(s):
    stack = []
    matching = {')': '(', ']': '[', '}': '{'}
    for char in s:
        if char in matching:
            if not stack or stack[-1] != matching[char]:
                return False
            stack.pop()
        else:
            stack.append(char)
    return len(stack) == 0`,
      },
      javascript: {
        code: `function isValid(s) {
    const stack = [];
    const matching = { ')': '(', ']': '[', '}': '{' };
    for (const char of s) {
        if (char in matching) {
            if (!stack.length || stack[stack.length - 1] !== matching[char]) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`,
      },
      typescript: {
        code: `function isValid(s: string): boolean {
    const stack: string[] = [];
    const matching: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
    for (const char of s) {
        if (char in matching) {
            if (!stack.length || stack[stack.length - 1] !== matching[char]) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`,
      },
      java: {
        code: `class Solution {
    public boolean isValid(String s) {
        Stack<Character> stack = new Stack<>();
        Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
        for (char c : s.toCharArray()) {
            if (matching.containsKey(c)) {
                if (stack.isEmpty() || stack.peek() != matching.get(c)) {
                    return false;
                }
                stack.pop();
            } else {
                stack.push(c);
            }
        }
        return stack.isEmpty();
    }
}`,
      },
      cpp: {
        code: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        unordered_map<char, char> matching = {{')', '('}, {']', '['}, {'}', '{'}};
        for (char c : s) {
            if (matching.count(c)) {
                if (st.empty() || st.top() != matching[c]) return false;
                st.pop();
            } else {
                st.push(c);
            }
        }
        return st.empty();
    }
};`,
      },
    },
  },

  eli5: {
    analogy: `Imagine you're reading a book with different colored bookmarks. Every time you open a section (like starting a chapter), you place a bookmark. The rule is: you must close sections in reverse order — the LAST section you opened must be the FIRST one you close.

A Stack is like a pile of plates 🍽️: you always take from the TOP. Opening brackets go ON TOP. When you see a closing bracket, check if the plate on top matches!`,
    simpleExplanation: 'Check if every opening bracket has a matching closing bracket in the right order. Use a stack to remember which brackets are still open — the most recently opened bracket should be closed first.',
    steps: [
      'Go through each character in the string.',
      'If it\'s an opening bracket ( [ {, put it on top of the stack.',
      'If it\'s a closing bracket ) ] }, look at what\'s on top of the stack.',
      'If the top matches the closing bracket, remove it from the stack.',
      'If it doesn\'t match (or the stack is empty), the string is INVALID.',
      'At the end, if the stack is empty, the string is VALID.',
    ],
  },

  edgeCases: [
    { input: 's = ""', output: 'true', explanation: 'Empty string has no unmatched brackets.' },
    { input: 's = "("', output: 'false', explanation: 'Single opening bracket with no match.' },
    { input: 's = ")("', output: 'false', explanation: 'Closing bracket before opening.' },
    { input: 's = "((()))"', output: 'true', explanation: 'Deeply nested brackets.' },
  ],

  commonMistakes: [
    'Not checking if the stack is empty before popping — if you see a closing bracket but the stack is empty, it\'s invalid.',
    'Only checking count of brackets — "([)]" has equal opening/closing but is invalid due to nesting.',
    'Forgetting to check if the stack is empty at the end — "((" would incorrectly return true.',
  ],

  interviewTips: [
    'Mention the Stack pattern immediately — this is a classic stack problem.',
    'Use a hash map for bracket matching instead of if-else chains — cleaner and extensible.',
    'Discuss edge cases: empty string, single bracket, only opening brackets.',
    'Time & space are both O(n) — mention this clearly.',
  ],

  followUpQuestions: [
    'What if the string can also contain non-bracket characters?',
    'What if you need to find the minimum number of brackets to add to make it valid?',
    'What if brackets can be of unlimited types (custom pairs)?',
  ],

  relatedProblems: ['minimum-add-to-make-valid', 'longest-valid-parentheses', 'generate-parentheses'],
  prerequisites: [],

  testCases: [
    { input: '()', expectedOutput: 'true' },
    { input: '()[]{}', expectedOutput: 'true' },
    { input: '(]', expectedOutput: 'false' },
    { input: '([)]', expectedOutput: 'false' },
    { input: '{[]}', expectedOutput: 'true' },
  ],
};
