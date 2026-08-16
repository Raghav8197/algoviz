import type { Problem, Difficulty, Language, Complexity } from "@/types/problem";

export interface StandardProblemInput {
  id: string;
  title: string;
  slug: string;
  difficulty: Difficulty;
  patterns: string[];
  description: string;
  defaultInputJS: string;
  testCases: Array<{ input: string; expected: string }>;
  solutionJS: string;
  solutionPy: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export function createStandardProblem(input: StandardProblemInput): Problem {
  return {
    id: input.id,
    title: input.title,
    slug: input.slug,
    difficulty: input.difficulty,
    categories: ["Standard"], // Generic for now, can be expanded
    patterns: input.patterns,
    companies: [],
    
    description: input.description,
    constraints: ["Constraints omitted for standard problem"],
    examples: [],
    
    playground: {
      type: "custom",
      instructions: "Implement the required function.",
      defaultInput: input.defaultInputJS,
    },
    
    hints: ["Try to find a pattern or use a standard data structure."],
    interactiveQuestions: [],
    
    coreInsight: {
      title: "Core Insight",
      explanation: "Look for optimal time/space tradeoffs.",
    },
    
    bruteForce: {
      explanation: "A brute force approach might involve nested loops.",
      complexity: {
        time: "O(N^2)",
        space: "O(1)",
        timeExplanation: "Nested loops over the input.",
        spaceExplanation: "Constant extra space used."
      },
      code: {}
    },
    
    optimal: {
      explanation: "Optimized approach.",
      complexity: {
        time: input.timeComplexity,
        space: input.spaceComplexity,
        timeExplanation: "Optimized time complexity.",
        spaceExplanation: "Optimized space complexity."
      },
      code: {
        javascript: { code: input.solutionJS },
        python: { code: input.solutionPy }
      }
    },
    
    eli5: {
      analogy: "Think of it like organizing items in real life.",
      simpleExplanation: "We optimize by tracking what we've already seen.",
      steps: ["Step 1", "Step 2", "Step 3"]
    },
    
    edgeCases: [],
    commonMistakes: [],
    interviewTips: [],
    followUpQuestions: [],
    relatedProblems: [],
    prerequisites: [],
    testCases: input.testCases.map(tc => ({
      input: tc.input,
      expectedOutput: tc.expected
    }))
  };
}
