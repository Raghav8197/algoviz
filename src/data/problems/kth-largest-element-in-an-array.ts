import { Problem } from "@/types/problem";

export const kthLargestElement: Problem = {
  id: "kth-largest",
  title: "Kth Largest Element in an Array",
  slug: "kth-largest",
  difficulty: "medium",
  categories: ["Heaps", "Sorting", "Quickselect"],
  patterns: ["Top K Elements"],
  companies: ["Facebook", "Amazon", "Microsoft", "Apple", "Spotify"],
  description: `Given an integer array \`nums\` and an integer \`k\`, return *the* \`kth\` *largest element in the array*.

Note that it is the \`kth\` largest element in the sorted order, not the \`kth\` distinct element.

Can you solve it without sorting?`,
  constraints: [
    "1 <= k <= nums.length <= 10^5",
    "-10^4 <= nums[i] <= 10^4"
  ],
  examples: [
    {
      input: "nums = [3,2,1,5,6,4], k = 2",
      output: "5",
      explanation: "The sorted array is [1, 2, 3, 4, 5, 6]. The 2nd largest element is 5."
    },
    {
      input: "nums = [3,2,3,1,2,4,5,5,6], k = 4",
      output: "4",
      explanation: "The sorted array is [1, 2, 2, 3, 3, 4, 5, 5, 6]. The 4th largest element is 4."
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
function findKthLargest(nums, k) {
    // Write your code here
};`,
    instructions: "Return the Kth largest element in the array."
  },
  hints: [
    "The trivial solution is to sort the array and return `nums[nums.length - k]`. This takes O(N log N) time.",
    "Can you do it in O(N log K) time? Use a Min-Heap of size K.",
    "Iterate through the array. Push every element into the Min-Heap. If the heap size exceeds K, pop the smallest element (which is at the root).",
    "At the end, the Min-Heap will contain exactly the K largest elements. The root of the Min-Heap will be the Kth largest element."
  ],
  interactiveQuestions: [
    {
      question: "Why do we use a Min-Heap of size K, instead of a Max-Heap?",
      options: [
        "A Min-Heap is faster to build.",
        "We want to throw away the smallest elements as we go. A Min-Heap keeps the smallest element at the very top, making it O(1) to find and O(log K) to remove.",
        "A Max-Heap would require O(N) extra space.",
        "JavaScript and Python only have Min-Heaps built in."
      ],
      correctIndex: 1,
      explanation: "To find the K LARGEST elements, we must discard the N-K SMALLEST elements. A Min-Heap of size K keeps the 'smallest of the large guys' at the top, allowing us to easily check if a new number is big enough to replace it."
    }
  ],
  coreInsight: {
    title: "The K-Sized Bouncer",
    explanation: "Imagine a VIP club that only allows the top K richest people. When a new person arrives, they compare their wealth to the *poorest* person currently in the club. If they are richer, they kick that person out and take their spot. A Min-Heap is perfect for this, because it always keeps the 'poorest person in the club' right at the front door."
  },
  bruteForce: {
    explanation: "Sort the array in descending order and pick the element at index K-1.",
    complexity: {
      time: "O(N log N)",
      space: "O(1) or O(N)",
      timeExplanation: "Sorting takes N log N time.",
      spaceExplanation: "Depends on the sorting algorithm used."
    },
    code: {
      python: {
        code: `def findKthLargest(nums, k):
    nums.sort(reverse=True)
    return nums[k - 1]`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Sorting",
        description: "Sort the entire array just to find one element.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "Sorted Array",
            values: [6, 5, 4, 3, 2, 1],
            highlights: { 1: "green" },
            pointers: [{ index: 1, label: "k=2", color: "blue" }]
          }
        ],
        explanation: "Sorting the whole array does more work than necessary, especially if N is huge and K is small (e.g., finding the top 3 in a million)."
      }
    ]
  },
  optimal: {
    explanation: "Use a Min-Heap (Priority Queue). We iterate through `nums` and push each element into the Min-Heap. If the size of the heap exceeds `k`, we pop the top element (which is the smallest in the heap). After iterating through all elements, the heap will contain exactly the `k` largest elements. Because it's a Min-Heap, the smallest of those `k` elements—which is the `k`th largest overall—will be at the root of the heap.",
    complexity: {
      time: "O(N log K)",
      space: "O(K)",
      timeExplanation: "We process N elements. Each push/pop operation on a heap of size K takes O(log K) time.",
      spaceExplanation: "The heap stores at most K elements."
    },
    code: {
      python: {
        code: `import heapq

def findKthLargest(nums, k):
    min_heap = []
    
    for num in nums:
        heapq.heappush(min_heap, num)
        if len(min_heap) > k:
            heapq.heappop(min_heap)
            
    return min_heap[0]`
      },
      javascript: {
        code: `// Note: JavaScript does not have a built-in Heap/Priority Queue.
// In interviews, you usually have to implement a basic MinHeap class,
// or use an external library like @datastructures-js/priority-queue.
// For the sake of brevity, assuming a MinPriorityQueue exists:

function findKthLargest(nums, k) {
    const minHeap = new MinPriorityQueue();
    
    for (const num of nums) {
        minHeap.enqueue(num);
        if (minHeap.size() > k) {
            minHeap.dequeue();
        }
    }
    
    return minHeap.front().element;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Initialize Min-Heap",
        description: "We want the 2nd largest (k=2). Setup a Min-Heap of size 2.",
        variables: { k: 2, current_num: 3 },
        dataStructures: [
          {
            type: "array",
            label: "Array",
            values: [3, 2, 1, 5, 6, 4],
            highlights: { 0: "blue" },
            pointers: [{ index: 0, label: "scan", color: "blue" }]
          },
          {
            type: "tree",
            label: "Min-Heap",
            root: { value: 3, highlight: "green" }
          }
        ],
        explanation: "Push 3 into the heap."
      },
      {
        id: 2,
        title: "Push 2",
        description: "Push 2 into the heap. The heap automatically puts the smallest at the top.",
        variables: { k: 2, current_num: 2 },
        dataStructures: [
          {
            type: "array",
            label: "Array",
            values: [3, 2, 1, 5, 6, 4],
            highlights: { 1: "blue", 0: "slate" },
            pointers: [{ index: 1, label: "scan", color: "blue" }]
          },
          {
            type: "tree",
            label: "Min-Heap",
            root: {
              value: 2, highlight: "green",
              left: { value: 3 }
            }
          }
        ],
        explanation: "Heap size is 2 (<= k). We are good."
      },
      {
        id: 3,
        title: "Push 1 & Pop",
        description: "Push 1. Heap size is 3 (> k). Pop the smallest (1).",
        variables: { k: 2, current_num: 1 },
        dataStructures: [
          {
            type: "array",
            label: "Array",
            values: [3, 2, 1, 5, 6, 4],
            highlights: { 2: "blue", 1: "slate" },
            pointers: [{ index: 2, label: "scan", color: "blue" }]
          },
          {
            type: "tree",
            label: "Min-Heap",
            root: {
              value: 2, highlight: "green",
              left: { value: 3 }
            }
          }
        ],
        explanation: "1 was pushed, but immediately popped because 1 is the smallest. Heap remains [2, 3]."
      },
      {
        id: 4,
        title: "Push 5 & Pop",
        description: "Push 5. Heap size is 3 (> k). Pop the smallest (2).",
        variables: { k: 2, current_num: 5 },
        dataStructures: [
          {
            type: "array",
            label: "Array",
            values: [3, 2, 1, 5, 6, 4],
            highlights: { 3: "blue", 2: "slate" },
            pointers: [{ index: 3, label: "scan", color: "blue" }]
          },
          {
            type: "tree",
            label: "Min-Heap",
            root: {
              value: 3, highlight: "green",
              left: { value: 5 }
            }
          }
        ],
        explanation: "The heap now holds the 2 largest elements seen so far: [3, 5]."
      },
      {
        id: 5,
        title: "Push 6 & Pop",
        description: "Push 6. Heap size is 3 (> k). Pop the smallest (3).",
        variables: { k: 2, current_num: 6 },
        dataStructures: [
          {
            type: "array",
            label: "Array",
            values: [3, 2, 1, 5, 6, 4],
            highlights: { 4: "blue", 3: "slate" },
            pointers: [{ index: 4, label: "scan", color: "blue" }]
          },
          {
            type: "tree",
            label: "Min-Heap",
            root: {
              value: 5, highlight: "green",
              left: { value: 6 }
            }
          }
        ],
        explanation: "The heap now holds [5, 6]."
      },
      {
        id: 6,
        title: "Push 4 & Pop",
        description: "Push 4. Heap size is 3 (> k). Pop the smallest (4).",
        variables: { k: 2, current_num: 4 },
        dataStructures: [
          {
            type: "array",
            label: "Array",
            values: [3, 2, 1, 5, 6, 4],
            highlights: { 5: "blue", 4: "slate" },
            pointers: [{ index: 5, label: "scan", color: "blue" }]
          },
          {
            type: "tree",
            label: "Min-Heap",
            root: {
              value: 5, highlight: "green",
              left: { value: 6 }
            }
          }
        ],
        explanation: "Finished traversing. The heap holds the top 2 elements [5, 6]. The root is 5.",
        emphasis: "Return Heap Root: 5"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you are judging a talent show and you can only keep the top 3 best singers. You have 3 chairs on stage. The first 3 singers sit down. The 4th singer comes out. If they are worse than the WORST singer currently sitting on a chair, you send them home. But if they are better than the worst singer on a chair, you kick that worst singer out, and give their chair to the new singer. At the end of the show, the 3 chairs hold the 3 best singers. The worst of those 3 (the one you'd kick out next) is the 3rd best singer overall!",
    simpleExplanation: "We use a special data structure called a Min-Heap that always keeps the smallest number at the very top. We put numbers into the heap one by one. But we never let the heap get bigger than K. If we add a number and the heap size becomes K+1, we immediately throw away the number at the top (which is the smallest). By doing this, we throw away all the small numbers. At the end, only the K largest numbers are left in the heap. The top of the heap is the smallest of those large numbers, which is exactly the Kth largest!",
    steps: [
      "Create an empty Min-Heap.",
      "Look at every number in the array, one by one.",
      "Put the number into the Min-Heap.",
      "If the Min-Heap now has more than K numbers in it, remove the number at the very top (the smallest one).",
      "Repeat until you've looked at all the numbers.",
      "The answer is the number sitting at the top of the Min-Heap."
    ]
  },
  edgeCases: [
    {
      input: "nums = [1], k = 1",
      output: "1",
      explanation: "Only one element."
    },
    {
      input: "nums = [3,3,3,3], k = 2",
      output: "3",
      explanation: "Duplicates are counted. The heap will contain [3, 3]."
    }
  ],
  commonMistakes: [
    "Using a Max-Heap of size N. Popping it K times takes O(N + K log N). A Min-Heap of size K takes O(N log K), which is better when K is small.",
    "In JavaScript, not knowing how to implement a Heap. You should know how to implement the `siftUp` and `siftDown` methods of a basic Binary Heap for interviews."
  ],
  interviewTips: [
    "Always clarify if you are allowed to modify the input array. If yes, Quickselect is an O(N) average time solution you should mention.",
    "Quickselect is an alternative optimal approach that works like Quicksort. It partitions the array around a pivot and only recurses into the half that contains the Kth element. It has O(N) average time, but O(N^2) worst-case time."
  ],
  followUpQuestions: [
    "Can you solve this in O(N) average time? (Yes, using Quickselect).",
    "What if the array is continuously updated with new elements and you need to query the Kth largest frequently? (A Min-Heap of size K is perfect for this)."
  ],
  relatedProblems: ["Top K Frequent Elements", "K Closest Points to Origin", "Find Median from Data Stream"],
  prerequisites: ["Heaps", "Sorting"],
  testCases: [
    { input: "[3,2,1,5,6,4]\\n2", expectedOutput: "5" },
    { input: "[3,2,3,1,2,4,5,5,6]\\n4", expectedOutput: "4" }
  ]
};
