import { Problem } from "@/types/problem";

export const mergeIntervals: Problem = {
  id: "merge-intervals",
  title: "Merge Intervals",
  slug: "merge-intervals",
  difficulty: "medium",
  categories: ["Arrays", "Sorting"],
  patterns: ["Intervals"],
  companies: ["Google", "Facebook", "Amazon", "Microsoft", "Bloomberg"],
  description: `Given an array of \`intervals\` where \`intervals[i] = [start_i, end_i]\`, merge all overlapping intervals, and return *an array of the non-overlapping intervals that cover all the intervals in the input*.`,
  constraints: [
    "1 <= intervals.length <= 10^4",
    "intervals[i].length == 2",
    "0 <= start_i <= end_i <= 10^4"
  ],
  examples: [
    {
      input: "intervals = [[1,3],[2,6],[8,10],[15,18]]",
      output: "[[1,6],[8,10],[15,18]]",
      explanation: "Since intervals [1,3] and [2,6] overlap, merge them into [1,6]."
    },
    {
      input: "intervals = [[1,4],[4,5]]",
      output: "[[1,5]]",
      explanation: "Intervals [1,4] and [4,5] are considered overlapping."
    }
  ],
  playground: {
    type: "custom",
    defaultInput: `/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
function merge(intervals) {
    // Write your code here
};`,
    instructions: "Return an array of non-overlapping intervals."
  },
  hints: [
    "How can you easily check if two intervals overlap? It's much easier if the intervals are sorted.",
    "Sort the intervals based on their start times.",
    "Create an empty `merged` array. Iterate through the sorted intervals.",
    "If the `merged` array is empty, or the current interval does NOT overlap with the previous one, just append it.",
    "If they DO overlap, merge them by updating the `end` of the previous interval to be `max(previous_end, current_end)`."
  ],
  interactiveQuestions: [
    {
      question: "After sorting the intervals by their start time, how do we know if interval A and interval B overlap?",
      options: [
        "If A's start time is less than B's start time.",
        "If A's end time is equal to B's start time.",
        "If A's end time is greater than or equal to B's start time.",
        "If A's end time is greater than B's end time."
      ],
      correctIndex: 2,
      explanation: "Because the intervals are sorted by start time, we already know A starts before (or at the same time as) B. Therefore, they overlap if and only if A's end time stretches past (or touches) B's start time."
    }
  ],
  coreInsight: {
    title: "The Power of Sorting",
    explanation: "If you just look at the raw input, overlapping intervals could be anywhere in the array. But if you sort them by their start times, overlapping intervals are guaranteed to be right next to each other!"
  },
  bruteForce: {
    explanation: "A brute force approach would take each interval and compare it with every other interval to see if they overlap. If they do, merge them, replace the original two, and start the process all over again.",
    complexity: {
      time: "O(N^2)",
      space: "O(1)",
      timeExplanation: "Comparing every interval with every other interval takes quadratic time.",
      spaceExplanation: "Can be done in-place depending on implementation, or O(N) to store results."
    },
    code: {
      python: {
        code: `# Conceptual Brute Force
def merge(intervals):
    while True:
        merged_something = False
        for i in range(len(intervals)):
            for j in range(i + 1, len(intervals)):
                a, b = intervals[i], intervals[j]
                # Check for overlap
                if max(a[0], b[0]) <= min(a[1], b[1]):
                    # Merge them
                    new_interval = [min(a[0], b[0]), max(a[1], b[1])]
                    intervals.pop(j)
                    intervals.pop(i)
                    intervals.append(new_interval)
                    merged_something = True
                    break
            if merged_something:
                break
        if not merged_something:
            break
    return intervals`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Chaotic Checking",
        description: "Checking intervals in random order is messy.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "Intervals",
            values: ["[15, 18]", "[2, 6]", "[8, 10]", "[1, 3]"],
            highlights: { 0: "red", 3: "red" },
            pointers: []
          }
        ],
        explanation: "Does [15,18] overlap with [1,3]? No. We have to check everything."
      }
    ]
  },
  optimal: {
    explanation: "First, sort the intervals by their start time. Then, initialize an empty list `merged`. Iterate through the sorted intervals. If `merged` is empty, or if the current interval does not overlap with the last interval in `merged` (i.e., `current[start] > last_merged[end]`), append it. Otherwise, there is an overlap, so we merge them by updating the end of the last interval in `merged`: `last_merged[end] = max(last_merged[end], current[end])`.",
    complexity: {
      time: "O(N log N)",
      space: "O(N)",
      timeExplanation: "Sorting takes O(N log N) time. The linear scan takes O(N).",
      spaceExplanation: "The sorting algorithm requires O(N) or O(log N) space. The resulting array can hold up to N intervals."
    },
    code: {
      python: {
        code: `def merge(intervals):
    # Sort by start time
    intervals.sort(key=lambda i: i[0])
    
    merged = []
    for interval in intervals:
        # If list is empty or no overlap, add it
        if not merged or merged[-1][1] < interval[0]:
            merged.append(interval)
        else:
            # Overlap: update the end time
            merged[-1][1] = max(merged[-1][1], interval[1])
            
    return merged`
      },
      javascript: {
        code: `function merge(intervals) {
    if (intervals.length === 0) return [];
    
    // Sort by start time
    intervals.sort((a, b) => a[0] - b[0]);
    
    const merged = [intervals[0]];
    
    for (let i = 1; i < intervals.length; i++) {
        const current = intervals[i];
        const lastMerged = merged[merged.length - 1];
        
        // If current start is <= last merged end, they overlap
        if (current[0] <= lastMerged[1]) {
            lastMerged[1] = Math.max(lastMerged[1], current[1]);
        } else {
            // No overlap
            merged.push(current);
        }
    }
    
    return merged;
}`
      }
    },
    animationSteps: [
      {
        id: 1,
        title: "Sort Intervals",
        description: "Sort the array based on the start values.",
        variables: {},
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: {},
            pointers: []
          },
          {
            type: "array",
            label: "Merged",
            values: [],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "Now, overlapping intervals are guaranteed to be adjacent."
      },
      {
        id: 2,
        title: "Process [1, 3]",
        description: "Merged list is empty, so just add it.",
        variables: { current: "[1, 3]" },
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 0: "blue" },
            pointers: [{ index: 0, label: "Current", color: "blue" }]
          },
          {
            type: "array",
            label: "Merged",
            values: ["[1, 3]"],
            highlights: {},
            pointers: []
          }
        ],
        explanation: "The current interval to compare against is [1, 3]."
      },
      {
        id: 3,
        title: "Process [2, 6]",
        description: "Compare [2, 6] with last merged [1, 3].",
        variables: { current: "[2, 6]", lastMerged: "[1, 3]" },
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 1: "blue", 0: "slate" },
            pointers: [{ index: 1, label: "Current", color: "blue" }]
          },
          {
            type: "array",
            label: "Merged",
            values: ["[1, 3]"],
            highlights: { 0: "amber" },
            pointers: []
          }
        ],
        explanation: "Since 2 <= 3, they overlap! We merge them."
      },
      {
        id: 4,
        title: "Merge Them!",
        description: "Update the end time: max(3, 6) = 6.",
        variables: { current: "[2, 6]", lastMerged: "[1, 6]" },
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 1: "blue" },
            pointers: [{ index: 1, label: "Current", color: "blue" }]
          },
          {
            type: "array",
            label: "Merged",
            values: ["[1, 6]"],
            highlights: { 0: "green" },
            pointers: []
          }
        ],
        explanation: "The merged interval is now [1, 6]."
      },
      {
        id: 5,
        title: "Process [8, 10]",
        description: "Compare [8, 10] with last merged [1, 6].",
        variables: { current: "[8, 10]", lastMerged: "[1, 6]" },
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 2: "blue", 1: "slate" },
            pointers: [{ index: 2, label: "Current", color: "blue" }]
          },
          {
            type: "array",
            label: "Merged",
            values: ["[1, 6]"],
            highlights: { 0: "slate" },
            pointers: []
          }
        ],
        explanation: "Since 8 > 6, there is NO overlap. Just append it."
      },
      {
        id: 6,
        title: "Append [8, 10]",
        description: "Add to merged array.",
        variables: { current: "[8, 10]" },
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 2: "blue" },
            pointers: [{ index: 2, label: "Current", color: "blue" }]
          },
          {
            type: "array",
            label: "Merged",
            values: ["[1, 6]", "[8, 10]"],
            highlights: { 1: "green" },
            pointers: []
          }
        ],
        explanation: "The last merged interval is now [8, 10]."
      },
      {
        id: 7,
        title: "Process [15, 18]",
        description: "Compare [15, 18] with [8, 10]. No overlap. Append.",
        variables: { current: "[15, 18]" },
        dataStructures: [
          {
            type: "array",
            label: "Sorted Intervals",
            values: ["[1, 3]", "[2, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 3: "blue", 2: "slate" },
            pointers: [{ index: 3, label: "Current", color: "blue" }]
          },
          {
            type: "array",
            label: "Merged",
            values: ["[1, 6]", "[8, 10]", "[15, 18]"],
            highlights: { 2: "green", 1: "slate" },
            pointers: []
          }
        ],
        explanation: "Finished traversing all intervals.",
        emphasis: "Return [[1,6], [8,10], [15,18]]"
      }
    ]
  },
  eli5: {
    analogy: "Imagine you are scheduling meetings on a calendar. Someone hands you a messy pile of meeting requests: 2pm-6pm, 8am-10am, 1pm-3pm. To figure out your busy blocks, the easiest thing to do is sort the papers by their start times: 8am-10am, 1pm-3pm, 2pm-6pm. Now you can just read them in order. 8-10 is a block. 1-3 is a block. But wait, the next one is 2-6! Since 2 is before 3, they overlap. You just cross out the 3 and extend the block to 6. Your busy blocks are 8-10 and 1-6.",
    simpleExplanation: "First, sort the intervals so they go in order from left to right. Then, start a new 'merged' list. Look at each interval one by one. If it overlaps with the last interval you put in your 'merged' list, combine them by taking the largest ending time. If it doesn't overlap, just add it to the list as a brand new interval.",
    steps: [
      "Sort the list of intervals by their starting numbers.",
      "Create a new, empty list for your answers.",
      "Put the first interval into your answer list.",
      "Look at the next interval.",
      "If its start number is LESS THAN OR EQUAL TO the end number of the last interval in your answer list, they overlap! Change the end number of your answer list interval to be the bigger of the two end numbers.",
      "If its start number is GREATER, they don't overlap. Just drop the whole new interval into your answer list.",
      "Repeat for all intervals."
    ]
  },
  edgeCases: [
    {
      input: "intervals = [[1,4],[2,3]]",
      output: "[[1,4]]",
      explanation: "One interval is completely contained inside the other. `max(4, 3)` ensures the end remains 4."
    },
    {
      input: "intervals = []",
      output: "[]",
      explanation: "Empty array returns empty array."
    }
  ],
  commonMistakes: [
    "Forgetting to sort the intervals first.",
    "Updating the end time to `current[end]` instead of `max(lastMerged[end], current[end])`. This fails when the current interval is completely swallowed by the previous one (e.g., [1,4] and [2,3])."
  ],
  interviewTips: [
    "Whenever a problem involves time slots, meetings, or ranges, the very first thing you should think about is Sorting them by start time.",
    "Be careful when sorting arrays in JavaScript! `intervals.sort()` without a compare function converts elements to strings. You MUST use `intervals.sort((a,b) => a[0] - b[0])`."
  ],
  followUpQuestions: [
    "What if the intervals are a stream of data that arrive one by one? (Data Stream as Disjoint Intervals)",
    "How would you find the minimum number of conference rooms required for these intervals? (Meeting Rooms II)"
  ],
  relatedProblems: ["Insert Interval", "Meeting Rooms", "Meeting Rooms II", "Non-overlapping Intervals"],
  prerequisites: ["Sorting", "Arrays"],
  testCases: [
    { input: "[[1,3],[2,6],[8,10],[15,18]]", expectedOutput: "[[1,6],[8,10],[15,18]]" },
    { input: "[[1,4],[4,5]]", expectedOutput: "[[1,5]]" },
    { input: "[[1,4],[2,3]]", expectedOutput: "[[1,4]]" }
  ]
};
