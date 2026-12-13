/* ============================================================
   Calculia — Order negatives: texts (EN)
   Language-specific file. Loaded from index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Order numbers',
    title: '➖ Order negatives',
    instructionIntro: 'Put the negative numbers from smallest to largest.',
    transfer: 'You use this to read a thermometer or the floors of a car park.',

    ui: {
      realLabel: 'Negative numbers are in real life.',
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
      hintSmallest: 'Count the digits of each number. The one with fewer digits is usually the smallest.',
      hintSmallestNeg: 'They are all negative. The one furthest from zero is the smallest.',
      hintLargest: 'Count the digits of each number. The one with more digits is usually the largest.',
      hintLargestNeg: 'They are all negative. The one closest to zero is the largest.',
      hintOrder: 'Find the smallest number in the list first. Which row puts it at the start?',
      hintOrderNeg: 'They are all negative. The one furthest from zero goes first.',
      hintBetween: 'Look for the number that is bigger than {a} and smaller than {b}.',
      hintMissing: 'Look at the number on the left and the one on the right of the gap. Which one fits between them?',
      explainSmallest: '{v} is the smallest.',
      explainSmallestNeg: '{v} is the smallest: it is furthest from zero.',
      explainLargest: '{v} is the largest.',
      explainLargestNeg: '{v} is the largest: it is closest to zero.',
      explainOrder: 'From smallest to largest: {list}.',
      explainBetween: '{v} is between {a} and {b}.',
      explainMissing: 'It goes {v}. The row, from smallest to largest: {list}.',
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). Here "far from zero" is the rule. */
      socratic: {
        digits: 'Look at how many digits each number has. Which one is further from zero? For example, −100 has more digits than −20, and it is further from zero, so it is smaller.',
        first: 'Both have the same number of digits. Look at the first digit. Which one is further from zero? For example, in −30 and −20, 3 is bigger than 2, so −30 is smaller.',
        next: 'Both start the same. Look at the next digit, from left to right, where they first differ. Which one is further from zero? For example, in −25 and −21, 5 is bigger than 1, so −25 is smaller.'
      }
    },

    level: {
      simple: { name: 'Simple negatives', detail: 'From −1 to −9.' },
      round: { name: 'Round negatives', detail: '−10, −30, −200, −500…' },
      lessRound: { name: 'Less round negatives', detail: '−110, −120, −220, −1100…' },
      all: { name: 'All negatives', detail: 'Any negative number.' }
    },

    concept: {
      1: { title: 'Below zero', text: 'Negative numbers are on the left of zero.\nThey are less than zero.' },
      2: { title: 'Further away, smaller', text: 'Among negatives, the one furthest from zero is the smallest.\n−9 is less than −2.' },
      3: { title: 'More digits, further away', text: 'If a negative has more digits, it is further from zero.\nSo −100 is less than −20.' },
      4: { title: 'The < sign', text: 'The < sign is like a beak.\nThe beak always points to the smaller number.\nIn −30 < −5, the beak points to −30.' },
      5: { title: 'Zero in the middle', text: 'Any negative is less than zero.\nZero is less than any positive number.' },
      6: { title: 'From smallest to largest', text: 'To order is to put the smallest first.\nAmong negatives, the smallest is the one furthest from zero.\nThe one closest to zero goes last.' },
      7: { title: 'From largest to smallest', text: 'From largest to smallest is to put the largest first.\nAmong negatives, the largest is the one closest to zero.\nThe one furthest from zero goes last.' }
    },

    real: {
      thermometer: 'Thermometer: −10 °C shows a lower temperature than −2 °C.',
      parking: 'Car park: basement −3 is at a lower level than −1.'
    }
  }, 'en');
})();
