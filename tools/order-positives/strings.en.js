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
    transfer: 'You use this every time you look for the lowest price or the highest score on a list.',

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
      hintCompare: '🤔 Look at which of the two is further right on the number line. With negatives, the one closer to zero is the greater.',
      rowAria: 'Row of numbers: {row}. The gap needs a number.',
      hintSmallest: 'Count the digits of each number. The one with fewer digits is usually the smallest. If they tie, compare the next digit.',
      hintLargest: 'Count the digits of each number. The one with more digits is usually the largest. If they tie, compare the next digit.',
      hintOrder: 'Find the smallest number in the list first. Which row puts it at the start?',
      hintBetween: 'Look for the number that is bigger than {a} and smaller than {b}.',
      hintMissing: 'Look at the number on the left and the one on the right of the gap. Which one fits between them?',
      explainSmallest: '{v} is the smallest.',
      explainLargest: '{v} is the largest.',
      explainOrder: 'From smallest to largest: {list}.',
      explainBetween: '{v} is between {a} and {b}.',
      explainMissing: 'It goes {v}. The row, from smallest to largest: {list}.',
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). */
      socratic: {
        digits: 'Look at how many digits each number has. Which one has more digits? For example, 9 has one digit and 10 has two, so 10 is bigger.',
        first: 'Both have the same number of digits. Look at the first digit. Which one has the smaller first digit? For example, in 213 and 301, 2 is smaller than 3.',
        next: 'Both start the same. Look at the next digit, from left to right, where they first differ. Which one has the smaller digit there? For example, in 245 and 263, 4 is smaller than 6.'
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
      3: { title: 'If they tie, go on', text: '245 and 263 start the same, with 2.\nIf the digits on the left are the same, compare the ones on the right.\nThe 4 is less than the 6, so 245 is less than 263.' },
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
