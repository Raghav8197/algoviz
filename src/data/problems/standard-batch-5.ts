import type { Problem } from "@/types/problem";
import { reverseInteger } from "./reverse-integer";
import { stringToIntegerAtoi } from "./string-to-integer-atoi";
import { palindromeNumber } from "./palindrome-number";
import { regularExpressionMatching } from "./regular-expression-matching";
import { integerToRoman } from "./integer-to-roman";
import { romanToInteger } from "./roman-to-integer";
import { longestCommonPrefix } from "./longest-common-prefix";
import { _4sum } from "./4sum";

export const standardBatch5: Problem[] = [
  reverseInteger,
  stringToIntegerAtoi,
  palindromeNumber,
  regularExpressionMatching,
  integerToRoman,
  romanToInteger,
  longestCommonPrefix,
  _4sum,
];
