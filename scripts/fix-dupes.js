const fs = require('fs');

const dupes = ["add-two-numbers","longest-palindromic-substring","container-with-most-water","3sum","3sum-closest","letter-combinations-of-a-phone-number","remove-nth-node-from-end-of-list","merge-k-sorted-lists","next-permutation","valid-sudoku","trapping-rain-water","jump-game-ii","permutations","rotate-image","group-anagrams","powx-n","spiral-matrix","jump-game","insert-interval","unique-paths","edit-distance","set-matrix-zeroes","search-a-2d-matrix","minimum-window-substring","combinations","subsets","word-search","subsets-ii","decode-ways","interleaving-string","validate-binary-search-tree","same-tree","construct-binary-tree-from-preorder-and-inorder-traversal","distinct-subsequences","word-ladder","longest-consecutive-sequence","surrounded-regions"];

function toCamelCase(str) {
  let result = str.replace(/-([a-z])/g, (g) => g[1].toUpperCase()).replace(/-/g, '');
  if (/^\d/.test(result)) result = '_' + result;
  return result;
}

function cleanBatch(filepath) {
  let content = fs.readFileSync(filepath, 'utf8');
  
  dupes.forEach(slug => {
    const camel = toCamelCase(slug);
    // Remove import line
    const importRegex = new RegExp(`import\\s*\\{\\s*${camel}\\s*\\}\\s*from\\s*"\\.\/${slug}";?\\n?`, 'g');
    content = content.replace(importRegex, '');
    // Remove from array
    const arrayRegex = new RegExp(`\\s*${camel},?\\n`, 'g');
    content = content.replace(arrayRegex, '\n');
  });
  
  fs.writeFileSync(filepath, content);
  console.log(`Cleaned ${filepath}`);
}

cleanBatch('src/data/problems/standard-batch-5.ts');
cleanBatch('src/data/problems/standard-batch-6.ts');
