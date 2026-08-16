import { Problem } from "@/types/problem";

export const mergeTwoSortedLists: Problem = {
  id: "merge-two-sorted-lists",
  title: "Merge Two Sorted Lists",
  slug: "merge-two-sorted-lists",
  difficulty: "easy",
  categories: ["Linked Lists", "Two Pointers"],
  patterns: ["Two Pointers"],
  companies: ["Amazon", "Microsoft", "Apple", "Airbnb", "Facebook"],
  description: `You are given the heads of two sorted linked lists \`list1\` and \`list2\`.

Merge the two lists into one **sorted** list. The list should be made by splicing together the nodes of the first two lists.

Return *the head of the merged linked list*.`,
  constraints: [
    "The number of nodes in both lists is in the range [0, 50].",
    "-100 <= Node.val <= 100",
    "Both list1 and list2 are sorted in non-decreasing order."
  ],
  examples: [
    {
      input: "list1 = [1,2,4], list2 = [1,3,4]",
      output: "[1,1,2,3,4,4]"
    },
    {
      input: "list1 = [], list2 = []",
      output: "[]"
    },
    {
      input: "list1 = [], list2 = [0]",
      output: "[0]"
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
 * @param {ListNode} list1
 * @param {ListNode} list2
 * @return {ListNode}
 */
function mergeTwoLists(list1, list2) {
    // Write your code here
};`,
    instructions: "Implement mergeTwoLists to combine list1 and list2 into a single sorted list."
  },
  hints: [
    "Since both lists are already sorted, you can compare the current nodes of both lists and pick the smaller one to append to your merged list.",
    "Use a 'dummy' node to keep track of the head of the new merged list easily.",
    "Use a pointer (e.g., `current`) to build the new list. Compare `list1.val` and `list2.val`, append the smaller one to `current.next`, and advance the pointer for that list and for `current`.",
    "Don't forget that one list might run out of nodes before the other. Simply append the remaining nodes of the non-empty list to the end of the merged list."
  ],
  interactiveQuestions: [
    {
      question: "Why is a 'dummy' node useful in this problem?",
      options: [
        "It reduces the time complexity to O(1).",
        "It helps avoid edge cases where the initial head of the merged list is null.",
        "It prevents JavaScript garbage collection from deleting the nodes.",
        "It is required to satisfy the return type of the function."
      ],
      correctIndex: 1,
      explanation: "A dummy node (e.g., `new ListNode(-1)`) gives us a valid `current` pointer to start attaching nodes to, without needing special `if` statements to handle the very first node of the merged list."
    }
  ],
  coreInsight: {
    title: "Zipper Merge",
    explanation: "Think of this like zipping up a jacket. You have two sorted sides. You just look at the top item of each side, pick the smaller one, and add it to the final zipped list, advancing down that side."
  },
  bruteForce: {
    explanation: "A brute force approach would be to extract all values from both linked lists into a single array, sort the array, and then create a completely new linked list from the sorted array.",
    complexity: {
      time: "O((N+M) log(N+M))",
      space: "O(N+M)",
      timeExplanation: "Extracting takes O(N+M). Sorting the combined array takes O((N+M) log(N+M)).",
      spaceExplanation: "We need an array of size N+M to hold all the values, plus creating a new linked list uses O(N+M) space."
    },
    code: {
      python: {
        code: `def mergeTwoLists(list1, list2):
    vals = []
    
    # Extract values
    while list1:
        vals.append(list1.val)
        list1 = list1.next
    while list2:
        vals.append(list2.val)
        list2 = list2.next
        
    # Sort
    vals.sort()
    
    # Rebuild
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
        title: "Inefficient Array Method",
        description: "Extracting to an array and sorting ignores the fact that the inputs are ALREADY sorted.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "Combined Array (Needs Sorting)",
            values: [1, 2, 4, 1, 3, 4],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "This works but is slow. We should exploit the fact that the two input lists are already sorted."
      }
    ]
  },
  optimal: {
    explanation: "We can maintain a pointer for each list (`l1` and `l2`). We create a `dummy` node to anchor our merged list and a `curr` pointer to build it. At each step, we compare `l1.val` and `l2.val`. We attach the smaller node to `curr.next`, advance that list's pointer, and advance `curr`. Once one list is exhausted, we simply attach the remainder of the other list.",
    complexity: {
      time: "O(N + M)",
      space: "O(1)",
      timeExplanation: "We traverse both lists at most once. N and M are the lengths of the lists.",
      spaceExplanation: "We only rearrange existing pointers. No new nodes are created (except the dummy node), so extra space is constant."
    },
    code: {
      python: {
        code: `def mergeTwoLists(list1, list2):
    dummy = ListNode()
    curr = dummy
    
    while list1 and list2:
        if list1.val <= list2.val:
            curr.next = list1
            list1 = list1.next
        else:
            curr.next = list2
            list2 = list2.next
        curr = curr.next
        
    # Append any remaining nodes
    curr.next = list1 if list1 else list2
    
    return dummy.next`
      },
      javascript: {
        code: `function mergeTwoLists(list1, list2) {
    let dummy = new ListNode(-1);
    let curr = dummy;
    
    while (list1 !== null && list2 !== null) {
        if (list1.val <= list2.val) {
            curr.next = list1;
            list1 = list1.next;
        } else {
            curr.next = list2;
            list2 = list2.next;
        }
        curr = curr.next;
    }
    
    // Append any remaining nodes
    curr.next = list1 !== null ? list1 : list2;
    
    return dummy.next;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Setup Pointers",
        description: "Create a dummy node and a curr pointer. Point l1 and l2 to the heads.",
        variables: { "list1.val": 1, "list2.val": 1 },
        dataStructures: [
          {
            type: "linked-list",
            label: "List 1",
            nodes: [{ value: 1 }, { value: 2 }, { value: 4 }],
            pointers: [{ nodeIndex: 0, label: "L1", color: "blue" }]
          },
          {
            type: "linked-list",
            label: "List 2",
            nodes: [{ value: 1 }, { value: 3 }, { value: 4 }],
            pointers: [{ nodeIndex: 0, label: "L2", color: "red" }]
          },
          {
            type: "linked-list",
            label: "Merged List",
            nodes: [{ value: "D" }],
            pointers: [{ nodeIndex: 0, label: "curr", color: "green" }]
          }
        ],
        explanation: "Ready to compare L1 and L2."
      },
      {
        id: 2,
        title: "Compare and Link",
        description: "1 <= 1, so attach L1 to curr.next and advance L1.",
        variables: { "list1.val": 2, "list2.val": 1 },
        dataStructures: [
          {
            type: "linked-list",
            label: "List 1",
            nodes: [{ value: 1, highlight: "blue" }, { value: 2 }, { value: 4 }],
            pointers: [{ nodeIndex: 1, label: "L1", color: "blue" }]
          },
          {
            type: "linked-list",
            label: "List 2",
            nodes: [{ value: 1 }, { value: 3 }, { value: 4 }],
            pointers: [{ nodeIndex: 0, label: "L2", color: "red" }]
          },
          {
            type: "linked-list",
            label: "Merged List",
            nodes: [{ value: "D" }, { value: 1, highlight: "green" }],
            pointers: [{ nodeIndex: 1, label: "curr", color: "green" }]
          }
        ],
        explanation: "Advanced L1 and curr."
      },
      {
        id: 3,
        title: "Compare and Link",
        description: "2 > 1, so attach L2 to curr.next and advance L2.",
        variables: { "list1.val": 2, "list2.val": 3 },
        dataStructures: [
          {
            type: "linked-list",
            label: "List 1",
            nodes: [{ value: 1, highlight: "slate" }, { value: 2 }, { value: 4 }],
            pointers: [{ nodeIndex: 1, label: "L1", color: "blue" }]
          },
          {
            type: "linked-list",
            label: "List 2",
            nodes: [{ value: 1, highlight: "red" }, { value: 3 }, { value: 4 }],
            pointers: [{ nodeIndex: 1, label: "L2", color: "red" }]
          },
          {
            type: "linked-list",
            label: "Merged List",
            nodes: [{ value: "D" }, { value: 1 }, { value: 1, highlight: "green" }],
            pointers: [{ nodeIndex: 2, label: "curr", color: "green" }]
          }
        ],
        explanation: "Advanced L2 and curr."
      },
      {
        id: 4,
        title: "Compare and Link",
        description: "2 <= 3, attach L1.",
        variables: { "list1.val": 4, "list2.val": 3 },
        dataStructures: [
          {
            type: "linked-list",
            label: "List 1",
            nodes: [{ value: 1, highlight: "slate" }, { value: 2, highlight: "blue" }, { value: 4 }],
            pointers: [{ nodeIndex: 2, label: "L1", color: "blue" }]
          },
          {
            type: "linked-list",
            label: "List 2",
            nodes: [{ value: 1, highlight: "slate" }, { value: 3 }, { value: 4 }],
            pointers: [{ nodeIndex: 1, label: "L2", color: "red" }]
          },
          {
            type: "linked-list",
            label: "Merged List",
            nodes: [{ value: "D" }, { value: 1 }, { value: 1 }, { value: 2, highlight: "green" }],
            pointers: [{ nodeIndex: 3, label: "curr", color: "green" }]
          }
        ],
        explanation: "Advanced L1 and curr."
      },
      {
        id: 5,
        title: "Attach Remainder",
        description: "Skip to end: Once a list is empty, attach the rest.",
        variables: { L1: "null", L2: "null" },
        dataStructures: [
          {
            type: "linked-list",
            label: "Merged List",
            nodes: [
              { value: "D" }, 
              { value: 1 }, { value: 1 }, { value: 2 }, 
              { value: 3 }, { value: 4 }, { value: 4 }
            ],
            pointers: []
          }
        ],
        explanation: "The lists are merged! Return dummy.next.",
        emphasis: "Return dummy.next"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you have two sorted decks of cards face up. You want to combine them into one sorted deck. You just look at the top card of both decks, pick the smaller one, and put it face down in a new pile. You keep doing this until one deck is empty, then you just take the rest of the other deck and put it on top of your new pile.",
    simpleExplanation: "We use two fingers, one pointing to each list. We compare the two numbers. Whichever number is smaller, we add it to our new list and move that finger forward. If one list runs out of numbers, we know all the remaining numbers in the other list are bigger and already sorted, so we can just attach the whole chunk to the end of our new list.",
    steps: [
      "Create a 'dummy' starting point for your new list.",
      "Look at the first item of List 1 and List 2.",
      "Pick the smaller item, attach it to your new list, and move to the next item in that list.",
      "Repeat until one of the lists is completely empty.",
      "Attach whatever is left of the non-empty list to the end of your new list.",
      "Return your new list, starting AFTER the dummy point."
    ]
  },
  edgeCases: [
    {
      input: "list1 = [], list2 = []",
      output: "[]",
      explanation: "Both lists empty, returns empty list."
    },
    {
      input: "list1 = [], list2 = [0]",
      output: "[0]",
      explanation: "One list is empty, returns the other list entirely."
    }
  ],
  commonMistakes: [
    "Creating new `ListNode` objects instead of just rewiring the existing `next` pointers. This wastes memory.",
    "Forgetting to advance the `curr` pointer of the merged list.",
    "Not handling the leftover nodes when the `while` loop finishes."
  ],
  interviewTips: [
    "The 'dummy node' pattern is extremely common and useful for linked list problems to avoid edge cases involving the head node.",
    "Make sure you understand why we don't need a loop to attach the remaining nodes at the end (because they are already linked together!)."
  ],
  followUpQuestions: [
    "How would you merge K sorted lists?"
  ],
  relatedProblems: ["Merge k Sorted Lists", "Sort List", "Merge Sorted Array"],
  prerequisites: ["Linked Lists"],
  testCases: [
    { input: "[[1,2,4], [1,3,4]]", expectedOutput: "[1,1,2,3,4,4]" }
  ]
};
