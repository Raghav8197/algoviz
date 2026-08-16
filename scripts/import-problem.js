const fs = require('fs');
const path = require('path');
const https = require('https');

const args = process.argv.slice(2);
if (args.length === 0) {
  console.log("Usage: node scripts/import-problem.js <leetcode-slug>");
  console.log("Example: node scripts/import-problem.js two-sum");
  process.exit(1);
}

const slug = args[0];

const query = `
query questionData($titleSlug: String!) {
  question(titleSlug: $titleSlug) {
    questionId
    questionFrontendId
    title
    titleSlug
    content
    isPaidOnly
    difficulty
    likes
    dislikes
    topicTags {
      name
      slug
    }
    codeSnippets {
      lang
      langSlug
      code
    }
    stats
    hints
  }
}
`;

const postData = JSON.stringify({
  query: query,
  variables: { titleSlug: slug }
});

const options = {
  hostname: 'leetcode.com',
  port: 443,
  path: '/graphql',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': Buffer.byteLength(postData),
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
  }
};

console.log(`Fetching ${slug} from LeetCode...`);

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const response = JSON.parse(data);
      if (!response.data || !response.data.question) {
        console.error("Problem not found or is paid-only.");
        process.exit(1);
      }
      generateProblemFile(response.data.question);
    } catch (e) {
      console.error("Error parsing response:", e);
    }
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.write(postData);
req.end();

function generateProblemFile(q) {
  // Convert difficulty to our format
  const diffMap = { "Easy": "easy", "Medium": "medium", "Hard": "hard" };
  const difficulty = diffMap[q.difficulty] || "medium";
  
  // Extract categories
  const categories = q.topicTags.map(t => t.name);

  // Extract hints
  const hints = q.hints.map(h => h.replace(/<[^>]*>?/gm, '')); // basic html strip

  // JS code snippet
  const jsSnippetObj = q.codeSnippets?.find(c => c.langSlug === 'javascript');
  const jsSnippet = jsSnippetObj ? jsSnippetObj.code : `function solve() {\n\n}`;
  
  // Python code snippet
  const pySnippetObj = q.codeSnippets?.find(c => c.langSlug === 'python' || c.langSlug === 'python3');
  const pySnippet = pySnippetObj ? pySnippetObj.code : `def solve():\n    pass`;

  // CamelCase title for variable
  const camelTitle = slug.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); }).replace(/-/g, '');

  const fileContent = `import { Problem } from '@/types/problem';

export const ${camelTitle}: Problem = {
  id: '${slug}',
  title: "${q.title.replace(/"/g, '\\"')}",
  slug: '${slug}',
  difficulty: '${difficulty}',
  categories: ${JSON.stringify(categories)},
  patterns: [], // TODO: Fill patterns
  companies: [], 

  description: \`
${q.content ? q.content.replace(/<[^>]*>?/gm, '').replace(/\n{3,}/g, '\n\n') : 'Description not available.'}
\`,

  constraints: [
    // TODO: Extract constraints from description
  ],

  examples: [
    // TODO: Add examples
    { input: '...', output: '...' }
  ],

  playground: { type: 'string-input', defaultInput: '', instructions: 'Write your solution below.' },

  hints: ${JSON.stringify(hints, null, 4)},

  interactiveQuestions: [],

  coreInsight: {
    title: 'Insight',
    explanation: 'TODO: Add core insight here',
  },

  bruteForce: {
    explanation: 'TODO: Explain brute force approach',
    complexity: { time: 'O(n^2)', space: 'O(1)', timeExplanation: '...', spaceExplanation: '...' },
    code: {}
  },

  optimal: {
    explanation: 'TODO: Explain optimal approach',
    complexity: { time: 'O(n)', space: 'O(1)', timeExplanation: '...', spaceExplanation: '...' },
    code: {
      javascript: {
        code: \`${jsSnippet}\`
      },
      python: {
        code: \`${pySnippet}\`
      }
    }
  },

  eli5: {
    analogy: 'TODO: Add ELI5 analogy',
    simpleExplanation: 'TODO',
    steps: ['Step 1', 'Step 2']
  },

  edgeCases: [],
  commonMistakes: [],
  interviewTips: [],
  followUpQuestions: [],
  relatedProblems: [],
  prerequisites: [],

  testCases: [
    { input: 'input1', expectedOutput: 'output1' }
  ],
};
`;

  const filepath = path.join(__dirname, '..', 'src', 'data', 'problems', `${slug}.ts`);
  fs.writeFileSync(filepath, fileContent);
  console.log(`\nSuccess! Generated file at: ${filepath}`);
  console.log(`\nNext Steps:`);
  console.log(`1. Review the generated file and fill in the TODOs (examples, constraints, test cases)`);
  console.log(`2. Import it in src/data/problems/index.ts and add it to the PROBLEMS array.`);
}
