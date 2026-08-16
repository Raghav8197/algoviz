const fs = require('fs');
const cp = require('child_process');
const path = require('path');

const slugs = [
  "merge-k-sorted-lists",
  "swap-nodes-in-pairs",
  "reverse-nodes-in-k-group",
  "remove-duplicates-from-sorted-array",
  "remove-element",
  "find-the-index-of-the-first-occurrence-in-a-string",
  "divide-two-integers",
  "substring-with-concatenation-of-all-words",
  "next-permutation",
  "longest-valid-parentheses",
  "search-insert-position",
  "valid-sudoku",
  "sudoku-solver",
  "count-and-say",
  "combination-sum-ii",
  "first-missing-positive",
  "trapping-rain-water",
  "multiply-strings",
  "wildcard-matching",
  "jump-game-ii",
  "permutations",
  "permutations-ii",
  "rotate-image",
  "group-anagrams",
  "powx-n",
  "n-queens",
  "n-queens-ii",
  "maximum-subarray",
  "spiral-matrix",
  "jump-game",
  "insert-interval",
  "length-of-last-word",
  "spiral-matrix-ii",
  "permutation-sequence",
  "rotate-list",
  "unique-paths",
  "unique-paths-ii",
  "minimum-path-sum",
  "add-binary",
  "text-justification",
  "sqrtx",
  "simplify-path",
  "edit-distance",
  "set-matrix-zeroes",
  "search-a-2d-matrix",
  "sort-colors",
  "minimum-window-substring",
  "combinations",
  "subsets",
  "word-search",
  "remove-duplicates-from-sorted-array-ii",
  "search-in-rotated-sorted-array-ii",
  "remove-duplicates-from-sorted-list-ii",
  "remove-duplicates-from-sorted-list",
  "maximal-rectangle",
  "partition-list",
  "scramble-string",
  "merge-sorted-array",
  "gray-code",
  "subsets-ii",
  "decode-ways",
  "reverse-linked-list-ii",
  "restore-ip-addresses",
  "binary-tree-inorder-traversal",
  "unique-binary-search-trees-ii",
  "unique-binary-search-trees",
  "interleaving-string",
  "validate-binary-search-tree",
  "recover-binary-search-tree",
  "same-tree",
  "symmetric-tree",
  "binary-tree-level-order-traversal-ii",
  "binary-tree-zigzag-level-order-traversal",
  "construct-binary-tree-from-preorder-and-inorder-traversal",
  "construct-binary-tree-from-inorder-and-postorder-traversal",
  "convert-sorted-array-to-binary-search-tree",
  "convert-sorted-list-to-binary-search-tree",
  "balanced-binary-tree",
  "minimum-depth-of-binary-tree",
  "path-sum",
  "path-sum-ii",
  "flatten-binary-tree-to-linked-list",
  "distinct-subsequences",
  "populating-next-right-pointers-in-each-node",
  "populating-next-right-pointers-in-each-node-ii",
  "pascals-triangle",
  "pascals-triangle-ii",
  "triangle",
  "best-time-to-buy-and-sell-stock-ii",
  "best-time-to-buy-and-sell-stock-iii",
  "binary-tree-maximum-path-sum",
  "word-ladder-ii",
  "word-ladder",
  "longest-consecutive-sequence",
  "sum-root-to-leaf-numbers",
  "surrounded-regions",
  "palindrome-partitioning"
];

const successfulImports = [];

slugs.forEach(s => {
  try {
    console.log(`Running for ${s}...`);
    cp.execSync(`node scripts/import-problem.js ${s}`, {stdio: 'ignore'});
    successfulImports.push(s);
  } catch (e) {
    console.error(`Failed for ${s}`);
  }
});

function toCamelCase(str) {
  return str.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); }).replace(/-/g, '');
}

// Generate standard-batch-6.ts
let batchContent = `import type { Problem } from "@/types/problem";\n`;

successfulImports.forEach(s => {
  batchContent += `import { ${toCamelCase(s)} } from "./${s}";\n`;
});

batchContent += `\nexport const standardBatch6: Problem[] = [\n`;
successfulImports.forEach(s => {
  batchContent += `  ${toCamelCase(s)},\n`;
});
batchContent += `];\n`;

const batchPath = path.join(__dirname, '..', 'src', 'data', 'problems', 'standard-batch-6.ts');
fs.writeFileSync(batchPath, batchContent);
console.log('Batch 6 successfully generated with ' + successfulImports.length + ' problems!');
