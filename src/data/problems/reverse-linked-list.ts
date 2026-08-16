import { Problem } from "@/types/problem";

export const reverseLinkedList: Problem = {
  id: "reverse-linked-list",
  title: "Reverse Linked List",
  slug: "reverse-linked-list",
  difficulty: "easy",
  categories: ["Linked Lists"],
  patterns: ["In-place Reversal"],
  companies: ["Amazon", "Microsoft", "Apple", "Facebook", "Google"],
  description: `Given the \`head\` of a singly linked list, reverse the list, and return *the reversed list*.`,
  constraints: [
    "The number of nodes in the list is the range [0, 5000].",
    "-5000 <= Node.val <= 5000"
  ],
  examples: [
    {
      input: "head = [1,2,3,4,5]",
      output: "[5,4,3,2,1]"
    },
    {
      input: "head = [1,2]",
      output: "[2,1]"
    },
    {
      input: "head = []",
      output: "[]"
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
function reverseList(head) {
    // Write your code here
};`,
    instructions: "Write a function to reverse a linked list in-place."
  },
  hints: [
    "You can do this iteratively using three pointers.",
    "The three pointers you need are `prev`, `curr`, and `nextTemp`.",
    "Initialize `prev` to null and `curr` to the head.",
    "In each step, save `curr.next` in `nextTemp`, point `curr.next` to `prev`, then move `prev` and `curr` one step forward."
  ],
  interactiveQuestions: [
    {
      question: "Why do we need a `nextTemp` pointer during the reversal process?",
      options: [
        "Because JavaScript requires a third variable for swapping.",
        "Because when we change `curr.next` to point backwards to `prev`, we lose the reference to the rest of the original list.",
        "To keep track of the new head of the reversed list.",
        "It's just an optimization for speed."
      ],
      correctIndex: 1,
      explanation: "If you do `curr.next = prev` before saving the original `curr.next`, the link to the remaining unreversed nodes is permanently severed and you can't continue the traversal."
    }
  ],
  coreInsight: {
    title: "Changing the Direction",
    explanation: "Reversing a linked list means changing the `next` pointer of every node to point to its previous node instead of its next node."
  },
  bruteForce: {
    explanation: "A brute force approach would be to copy all the values from the linked list into an array, reverse the array, and then create a completely new linked list with those reversed values.",
    complexity: {
      time: "O(n)",
      space: "O(n)",
      timeExplanation: "We traverse the list of length n, then create a new list of length n.",
      spaceExplanation: "We need an array to store n values and we create a new linked list with n nodes, using O(n) extra space."
    },
    code: {
      python: {
        code: `def reverseList(head):
    vals = []
    curr = head
    while curr:
        vals.append(curr.val)
        curr = curr.next
        
    vals.reverse()
    
    dummy = ListNode()
    curr = dummy
    for val in vals:
        curr.next = ListNode(val)
        curr = curr.next
        
    return dummy.next`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Inefficient Reversal",
        description: "Instead of doing this in-place, the brute force approach uses extra space.",
        variables: {},
        dataStructures: [
          {
            type: "linked-list",
            label: "Original List",
            nodes: [
              { value: 1 }, { value: 2 }, { value: 3 }
            ],
            pointers: []
          }
        ],
        explanation: "This works but uses O(N) extra space. Let's look at the optimal O(1) space approach."
      }
    ]
  },
  optimal: {
    explanation: "We can reverse the list in-place in a single pass. We use two pointers: `prev` (initially null) and `curr` (initially the head). As we iterate, we temporarily store `curr.next`, redirect `curr.next` to `prev`, and then advance both `prev` and `curr`. When `curr` becomes null, `prev` will be pointing to the new head of our reversed list.",
    complexity: {
      time: "O(n)",
      space: "O(1)",
      timeExplanation: "We traverse the list exactly once.",
      spaceExplanation: "We only use a few pointers (prev, curr, nextTemp), taking O(1) extra space regardless of list size."
    },
    code: {
      python: {
        code: `def reverseList(head):
    prev = None
    curr = head
    
    while curr:
        next_temp = curr.next
        curr.next = prev
        prev = curr
        curr = next_temp
        
    return prev`
      },
      javascript: {
        code: `function reverseList(head) {
    let prev = null;
    let curr = head;
    
    while (curr !== null) {
        let nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    
    return prev;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Pointers",
        description: "Set prev to null, and curr to head.",
        variables: { prev: "null", curr: "1" },
        dataStructures: [
          {
            type: "linked-list",
            label: "List",
            nodes: [
              { value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }
            ],
            pointers: [
              { nodeIndex: 0, label: "curr", color: "blue" }
            ]
          }
        ],
        explanation: "We're ready to start the traversal."
      },
      {
        id: 2,
        title: "Iteration 1",
        description: "Reverse the first link.",
        variables: { prev: "1", curr: "2" },
        dataStructures: [
          {
            type: "linked-list",
            label: "List",
            nodes: [
              { value: 1, highlight: "green" }, { value: 2 }, { value: 3 }, { value: 4 }
            ],
            pointers: [
              { nodeIndex: 0, label: "prev", color: "red" },
              { nodeIndex: 1, label: "curr", color: "blue" }
            ]
          }
        ],
        explanation: "1's next points to null. We advance both pointers."
      },
      {
        id: 3,
        title: "Iteration 2",
        description: "Reverse the second link.",
        variables: { prev: "2", curr: "3" },
        dataStructures: [
          {
            type: "linked-list",
            label: "List",
            nodes: [
              { value: 1, highlight: "green" }, { value: 2, highlight: "green" }, { value: 3 }, { value: 4 }
            ],
            pointers: [
              { nodeIndex: 1, label: "prev", color: "red" },
              { nodeIndex: 2, label: "curr", color: "blue" }
            ]
          }
        ],
        explanation: "2's next points to 1."
      },
      {
        id: 4,
        title: "Iteration 3",
        description: "Reverse the third link.",
        variables: { prev: "3", curr: "4" },
        dataStructures: [
          {
            type: "linked-list",
            label: "List",
            nodes: [
              { value: 1, highlight: "green" }, { value: 2, highlight: "green" }, { value: 3, highlight: "green" }, { value: 4 }
            ],
            pointers: [
              { nodeIndex: 2, label: "prev", color: "red" },
              { nodeIndex: 3, label: "curr", color: "blue" }
            ]
          }
        ],
        explanation: "3's next points to 2."
      },
      {
        id: 5,
        title: "Iteration 4",
        description: "Reverse the final link.",
        variables: { prev: "4", curr: "null" },
        dataStructures: [
          {
            type: "linked-list",
            label: "List (Reversed!)",
            nodes: [
              { value: 4, highlight: "blue" }, { value: 3, highlight: "green" }, { value: 2, highlight: "green" }, { value: 1, highlight: "green" }
            ],
            pointers: [
              { nodeIndex: 0, label: "prev", color: "red" }
            ]
          }
        ],
        explanation: "curr is null, loop ends. prev is now the new head of the reversed list.",
        emphasis: "Return prev"
      }
    ]
  },
  eli5: {
    analogy: "Imagine a line of people holding hands, all facing forward. Reversing the list is like telling each person, one by one, to let go of the person in front of them, turn around, and hold the hand of the person who was behind them.",
    simpleExplanation: "We move through the list one item at a time. For each item, instead of pointing to the next item, we make it point backwards to the previous item. Because making it point backwards breaks the link to the rest of the list, we have to temporarily write down who the next item was before we make the change.",
    steps: [
      "Keep track of two things: the node you just looked at (`prev`), and the node you're looking at right now (`curr`).",
      "For the current node, write down on a sticky note what node comes next.",
      "Tell the current node to point to the `prev` node instead.",
      "Move `prev` to be the current node.",
      "Move `curr` to be the node you wrote down on the sticky note.",
      "Repeat until you run out of nodes."
    ]
  },
  edgeCases: [
    {
      input: "head = []",
      output: "[]",
      explanation: "An empty list returns an empty list."
    },
    {
      input: "head = [1]",
      output: "[1]",
      explanation: "A list with one node remains unchanged."
    }
  ],
  commonMistakes: [
    "Forgetting to save `curr.next` before changing it. This breaks the traversal.",
    "Returning `curr` at the end instead of `prev`. Since the loop terminates when `curr` is null, returning `curr` will always return an empty list."
  ],
  interviewTips: [
    "Reversing a linked list is a fundamental building block for many harder linked list problems (like Palindrome Linked List or Reverse Nodes in k-Group).",
    "Be able to do this recursively as well as iteratively. Interviewers sometimes ask for the recursive version."
  ],
  followUpQuestions: [
    "Can you reverse the list recursively?",
    "How would you reverse a doubly linked list?"
  ],
  relatedProblems: ["Reverse Linked List II", "Palindrome Linked List", "Reverse Nodes in k-Group"],
  prerequisites: ["Linked Lists"],
  testCases: [
    { input: "[1,2,3,4,5]", expectedOutput: "[5,4,3,2,1]" }
  ]
};
