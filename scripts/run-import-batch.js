const cp = require('child_process');
const slugs = [
  'add-two-numbers',
  'longest-palindromic-substring',
  'reverse-integer',
  'string-to-integer-atoi',
  'palindrome-number',
  'regular-expression-matching',
  'container-with-most-water',
  'integer-to-roman',
  'roman-to-integer',
  'longest-common-prefix',
  '3sum',
  '3sum-closest',
  'letter-combinations-of-a-phone-number',
  '4sum',
  'remove-nth-node-from-end-of-list'
];

slugs.forEach(s => {
  try {
    console.log(`Running for ${s}...`);
    cp.execSync(`node scripts/import-problem.js ${s}`, {stdio: 'inherit'});
  } catch (e) {
    console.error(`Failed for ${s}`);
  }
});
