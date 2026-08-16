import { Problem } from '@/types/problem';

export const bestTimeToBuyAndSellStock: Problem = {
  id: 'best-time-to-buy-and-sell-stock',
  title: 'Best Time to Buy and Sell Stock',
  slug: 'best-time-to-buy-and-sell-stock',
  difficulty: 'easy',
  categories: ['Arrays', 'Sliding Window'],
  patterns: ['Sliding Window', 'Greedy'],
  companies: ['Amazon', 'Google', 'Meta', 'Goldman Sachs', 'Microsoft'],

  description: `You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`iᵗʰ\` day.

You want to maximize your profit by choosing a **single day** to buy and a **single day** to sell.

Return the **maximum profit** you can achieve. If no profit is possible, return \`0\`.

Note: You must buy before you sell (you cannot sell on a day before you buy).`,

  constraints: ['1 ≤ prices.length ≤ 10⁵', '0 ≤ prices[i] ≤ 10⁴'],

  examples: [
    { input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5', explanation: 'Buy on day 2 (price=1), sell on day 5 (price=6). Profit = 6 - 1 = 5.' },
    { input: 'prices = [7, 6, 4, 3, 1]', output: '0', explanation: 'Prices only decrease — no profitable transaction possible.' },
  ],

  playground: { type: 'array-input', defaultInput: '[7, 1, 5, 3, 6, 4]', instructions: 'Find the best day to buy and sell for maximum profit.' },

  hints: [
    'You need to buy LOW and sell HIGH — but the buy must come BEFORE the sell.',
    'What if you tracked the minimum price you\'ve seen so far?',
    'At each day, calculate: "If I sell today, what\'s my profit based on the lowest price I\'ve seen?"',
    'Track the minimum price seen so far and the maximum profit seen so far.',
  ],

  interactiveQuestions: [
    {
      question: 'What information do you need to track while scanning left to right?',
      options: ['Maximum price', 'Minimum price seen so far', 'Average price', 'Total of all prices'],
      correctIndex: 1,
      explanation: 'By tracking the minimum price seen so far, you can calculate the potential profit at each step.',
    },
  ],

  coreInsight: {
    title: 'Track the Minimum',
    explanation: 'As you scan left to right, remember the lowest price you\'ve seen. At each point, your potential profit = current price - minimum price so far.',
    formula: 'profit = prices[i] - minPrice',
  },

  bruteForce: {
    explanation: 'Try every possible pair (buy day, sell day) where sell day > buy day. Calculate profit for each and keep the maximum.',
    complexity: { time: 'O(n²)', space: 'O(1)', timeExplanation: 'Check every pair of days.', spaceExplanation: 'Only a few variables.' },
    animationSteps: [
      {
        id: 0, title: 'Initial', description: 'Check all buy-sell pairs.',
        variables: { maxProfit: 0 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: {}, pointers: [] }],
        explanation: 'Try every combination of buy and sell days.',
      },
      {
        id: 1, title: 'Best pair found', description: 'Buy at 1, sell at 6.',
        variables: { buy: 1, sell: 6, maxProfit: 5 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 1: 'green', 4: 'blue' }, pointers: [{ index: 1, label: 'buy', color: 'green' }, { index: 4, label: 'sell', color: 'blue' }] }],
        explanation: 'Buy at price 1 (day 2), sell at price 6 (day 5) → profit = 5.',
        emphasis: '6 - 1 = 5 → Maximum profit!',
      },
    ],
    code: {
      python: { code: `def maxProfit(prices):
    max_profit = 0
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            profit = prices[j] - prices[i]
            max_profit = max(max_profit, profit)
    return max_profit` },
      javascript: { code: `function maxProfit(prices) {
    let maxProfit = 0;
    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            maxProfit = Math.max(maxProfit, prices[j] - prices[i]);
        }
    }
    return maxProfit;
}` },
      typescript: { code: `function maxProfit(prices: number[]): number {
    let maxProfit = 0;
    for (let i = 0; i < prices.length; i++) {
        for (let j = i + 1; j < prices.length; j++) {
            maxProfit = Math.max(maxProfit, prices[j] - prices[i]);
        }
    }
    return maxProfit;
}` },
      java: { code: `class Solution {
    public int maxProfit(int[] prices) {
        int maxProfit = 0;
        for (int i = 0; i < prices.length; i++) {
            for (int j = i + 1; j < prices.length; j++) {
                maxProfit = Math.max(maxProfit, prices[j] - prices[i]);
            }
        }
        return maxProfit;
    }
}` },
      cpp: { code: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int maxProfit = 0;
        for (int i = 0; i < prices.size(); i++) {
            for (int j = i + 1; j < prices.size(); j++) {
                maxProfit = max(maxProfit, prices[j] - prices[i]);
            }
        }
        return maxProfit;
    }
};` },
    },
  },

  optimal: {
    explanation: `Scan left to right. Track the minimum price seen so far. At each day, calculate the potential profit if you sell today. Track the maximum profit.`,
    complexity: { time: 'O(n)', space: 'O(1)', timeExplanation: 'Single pass through the array.', spaceExplanation: 'Only two variables: minPrice and maxProfit.' },
    animationSteps: [
      {
        id: 0, title: 'Initial State', description: 'Start tracking minimum price and max profit.',
        variables: { minPrice: '∞', maxProfit: 0, i: '-' },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: {}, pointers: [] }],
        explanation: 'Initialize minPrice to infinity and maxProfit to 0. Scan left to right.',
      },
      {
        id: 1, title: 'Day 1: Price = 7', description: 'New minimum price!',
        codeLineHighlight: 3,
        variables: { minPrice: 7, maxProfit: 0, i: 0, profit: 0 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 0: 'amber' }, pointers: [{ index: 0, label: 'i', color: 'blue' }, { index: 0, label: 'min', color: 'amber' }] }],
        explanation: 'Price is 7. It\'s the first price so it becomes our minimum. Profit = 7 - 7 = 0.',
      },
      {
        id: 2, title: 'Day 2: Price = 1', description: 'New lower minimum!',
        codeLineHighlight: 3,
        variables: { minPrice: 1, maxProfit: 0, i: 1, profit: 0 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 1: 'amber' }, pointers: [{ index: 1, label: 'i', color: 'blue' }, { index: 1, label: 'min', color: 'amber' }] }],
        explanation: 'Price is 1 < 7. New minimum! But selling here gives 0 profit.',
        emphasis: 'New minimum: 1',
      },
      {
        id: 3, title: 'Day 3: Price = 5', description: 'Potential profit!',
        codeLineHighlight: 4,
        variables: { minPrice: 1, maxProfit: 4, i: 2, profit: 4 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 1: 'amber', 2: 'blue' }, pointers: [{ index: 2, label: 'i', color: 'blue' }, { index: 1, label: 'min', color: 'amber' }] }],
        explanation: 'If we sell at 5, profit = 5 - 1 = 4. New max profit!',
        emphasis: 'Profit: 5 - 1 = 4',
      },
      {
        id: 4, title: 'Day 4: Price = 3', description: 'Lower profit.',
        codeLineHighlight: 4,
        variables: { minPrice: 1, maxProfit: 4, i: 3, profit: 2 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 1: 'amber', 3: 'blue' }, pointers: [{ index: 3, label: 'i', color: 'blue' }, { index: 1, label: 'min', color: 'amber' }] }],
        explanation: 'Profit = 3 - 1 = 2. Less than current max of 4. No change.',
      },
      {
        id: 5, title: 'Day 5: Price = 6 🎉', description: 'Best profit yet!',
        codeLineHighlight: 4,
        variables: { minPrice: 1, maxProfit: 5, i: 4, profit: 5 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 1: 'green', 4: 'green' }, pointers: [{ index: 4, label: 'i', color: 'blue' }, { index: 1, label: 'buy', color: 'green' }, { index: 4, label: 'sell', color: 'green' }] }],
        explanation: 'Profit = 6 - 1 = 5! New maximum profit!',
        emphasis: '6 - 1 = 5 → New max profit!',
      },
      {
        id: 6, title: 'Day 6: Price = 4', description: 'Final check.',
        codeLineHighlight: 4,
        variables: { minPrice: 1, maxProfit: 5, i: 5, profit: 3 },
        dataStructures: [{ type: 'array', label: 'prices', values: [7, 1, 5, 3, 6, 4], highlights: { 1: 'green', 4: 'green', 5: 'blue' }, pointers: [{ index: 5, label: 'i', color: 'blue' }, { index: 1, label: 'buy', color: 'green' }, { index: 4, label: 'sell', color: 'green' }] }],
        explanation: 'Profit = 4 - 1 = 3. Less than 5. Final answer: maxProfit = 5.',
        emphasis: 'Answer: 5',
      },
    ],
    code: {
      python: { code: `def maxProfit(prices):
    min_price = float('inf')
    max_profit = 0
    for price in prices:
        min_price = min(min_price, price)
        profit = price - min_price
        max_profit = max(max_profit, profit)
    return max_profit` },
      javascript: { code: `function maxProfit(prices) {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (const price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}` },
      typescript: { code: `function maxProfit(prices: number[]): number {
    let minPrice = Infinity;
    let maxProfit = 0;
    for (const price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}` },
      java: { code: `class Solution {
    public int maxProfit(int[] prices) {
        int minPrice = Integer.MAX_VALUE;
        int maxProfit = 0;
        for (int price : prices) {
            minPrice = Math.min(minPrice, price);
            maxProfit = Math.max(maxProfit, price - minPrice);
        }
        return maxProfit;
    }
}` },
      cpp: { code: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int minPrice = INT_MAX;
        int maxProfit = 0;
        for (int price : prices) {
            minPrice = min(minPrice, price);
            maxProfit = max(maxProfit, price - minPrice);
        }
        return maxProfit;
    }
};` },
    },
  },

  eli5: {
    analogy: `Imagine you have a time machine and can look at stock prices for a week. You want to buy on the cheapest day and sell on the most expensive day AFTER that.

As you walk through each day, you keep a note of the cheapest price you've seen. At each new day, you think: "If I sell today, how much would I make from my cheapest buy?"`,
    simpleExplanation: 'Find the maximum difference between a later price and an earlier price.',
    steps: [
      'Remember the cheapest price you\'ve seen so far.',
      'At each new day, calculate: today\'s price minus the cheapest price.',
      'If that\'s better than your best profit, update your best profit.',
      'If today\'s price is cheaper than your record, update the minimum.',
      'Return the best profit found.',
    ],
  },

  edgeCases: [
    { input: 'prices = [1]', output: '0', explanation: 'Only one day — can\'t buy and sell.' },
    { input: 'prices = [7, 6, 4, 3, 1]', output: '0', explanation: 'Prices only decrease — best is to not trade.' },
  ],

  commonMistakes: [
    'Returning a negative number — if no profit is possible, return 0.',
    'Selling before buying — the buy must come before the sell.',
  ],

  interviewTips: [
    'Clarify: is it exactly one transaction? (Yes for this problem.)',
    'The O(n) one-pass solution is elegant — track min and max profit simultaneously.',
  ],

  followUpQuestions: [
    'What if you could make multiple transactions?',
    'What if there was a transaction fee?',
    'What if you could short-sell?',
  ],

  relatedProblems: ['best-time-to-buy-and-sell-stock-ii', 'best-time-to-buy-and-sell-stock-iii'],
  prerequisites: [],

  testCases: [
    { input: '[7, 1, 5, 3, 6, 4]', expectedOutput: '5' },
    { input: '[7, 6, 4, 3, 1]', expectedOutput: '0' },
  ],
};
