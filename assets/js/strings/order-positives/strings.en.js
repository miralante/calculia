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
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). */
      socratic: {
        digits: 'Count the digits in each number. Which has more digits? For example: 9 is less than 10.',
        first: 'Both have the same digits. Look at the first one: which is smaller? For example: 213 is less than 301.',
        next: 'Both start the same. Look at the digit that changes: which is smaller? For example: 245 is less than 263.'
      }
    },

    level: {
      simple: { name: 'Simple digits', detail: 'From 1 to 9.' },
      round: { name: 'Round numbers', detail: '10, 30, 200, 500, 1000…' },
      lessRound: { name: 'Less round', detail: '110, 120, 220, 1100, 1200…' },
      all: { name: 'All numbers', detail: 'Any number, with any number of digits.' }
    },

    concept: {
      1: { title: 'More digits, bigger', text: 'A number with more digits is bigger.' },
      2: { title: 'Look at the first digit', text: 'If they have the same digits, look at the first one.\n2 is less than 3.' },
      3: { title: 'If they tie, go on', text: 'If the first digit ties, look at the next one.\n4 is less than 6.' },
      4: { title: 'The < sign', text: 'The beak of < always points to the smaller number.' },
      5: { title: 'From smallest to largest', text: 'The smallest goes first. The largest goes last.\nOn a line, the one on the left is smaller.' },
      6: { title: 'From largest to smallest', text: 'The largest goes first. The smallest goes last.' }
    },

    real: {
      price: 'Prices: the cheapest one is the smallest number.',
      score: 'Championship: the one with more points is higher up.',
      pages: 'Book pages: page 99 comes first, then page 150.'
    }
  }, 'en');
})();
