/* ============================================================
   Calculia — Order numbers (positives): texts (EN)
   Language-specific file. Loaded from index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Order numbers',
    title: '➕ Order positives',
    instructionIntro: 'Put the numbers from smallest to largest.',
    transfer: 'You use it to find the lowest price. You also use it to find the highest score.',

    ui: {
      realLabel: 'These numbers are in real life.',
    },

    /* Questions. {a}, {b}, {v}, {list}, {row} are filled in by the engine. */
    q: {
      promptSmallest: 'Which is the smallest number?',
      promptLargest: 'Which is the largest number?',
      promptOrder: 'Which row goes from smallest to largest?',
      promptBetween: 'Which of these numbers is between {a} and {b}?',
      promptMissing: 'Which number is missing from the row?',
      promptCompare: 'Which sign goes between the two numbers?',
      relLess: 'less than',
      relGreater: 'greater than',
      relEqual: 'equal to',
      compareAria: 'Two numbers: {a} and {b}. Which sign goes between them?',
      explainCompare: '{a} is {rel} {b}.',
      hintCompare: '🤔 Look at which one is furthest right on the line. With negatives, the one closest to zero is the biggest.',
      rowAria: 'Row of numbers: {row}. The gap needs a number.',
      hintSmallest: 'Count the digits of each number. The one with fewer digits is usually the smallest. If they tie, compare the next digit.',
      hintLargest: 'Count the digits of each number. The one with more digits is usually the largest. If they tie, compare the next digit.',
      hintOrder: 'Find the smallest number in the list first. Which row puts it at the start?',
      hintBetween: 'Find a number bigger than {a} and smaller than {b}.',
      hintMissing: 'Look at the number on the left and the one on the right. Which fits between them?',
      explainSmallest: '{v} is the smallest.',
      explainLargest: '{v} is the largest.',
      explainOrder: 'From smallest to largest: {list}.',
      explainBetween: '{v} is between {a} and {b}.',
      explainMissing: 'It goes {v}. The row, from smallest to largest: {list}.',
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). */
      socratic: {
        digits: 'Count the digits in each number. Which has more digits? For example: 9 is less than 10.',
        first: 'Both have the same digits. Look at the first one: which is smaller? For example: 213 is less than 301.',
        next: 'Both start the same. Look at the first digit that changes: which is smaller? For example: 245 is less than 263.'
      }
    },

    level: {
      simple: { name: 'Simple digits', detail: 'From 1 to 9.' },
      round: { name: 'Round numbers', detail: '10, 30, 200, 500, 1000…' },
      lessRound: { name: 'Less round', detail: '110, 120, 220, 1100, 1200…' },
      all: { name: 'All numbers', detail: 'Any number, with any number of digits.' }
    },

    concept: {
      1: { title: 'More digits, bigger', text: 'A number with more digits is bigger.\n9 is less than 10.\n10 is less than 100.' },
      2: { title: 'Look at the first digit', text: 'If they have the same number of digits, look at the first one.\n213 is less than 301.\nBecause 2 is less than 3.' },
      3: { title: 'If they tie, go on', text: '245 and 263 both start with 2. Compare the next digits. 4 is less than 6, so 245 is less than 263.' },
      4: { title: 'The < sign', text: 'The < sign is like a beak.\nThe beak always points to the smaller number.\nIn 2 < 5, the beak points to 2.' },
      5: { title: 'From smallest to largest', text: 'To order is to put the smallest first.\nThe largest goes last.\nOn a line, the one on the left is smaller.' },
      6: { title: 'From largest to smallest', text: 'From largest to smallest is to put the largest first.\nThe smallest goes last.' }
    },

    real: {
      price: 'Prices: the cheapest one is the smallest number.',
      score: 'Championship: the one with more points is higher up.',
      pages: 'Book pages: page 99 comes first, then page 150.'
    }
  }, 'en');
})();
