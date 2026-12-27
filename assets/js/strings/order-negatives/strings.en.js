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
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). Here "far from zero" is the rule. */
      socratic: {
        digits: 'Count the digits in each number. Which is further from zero? For example: −100 is less than −20.',
        first: 'Both have the same digits. Which is further from zero? For example: −30 is less than −20.',
        next: 'Both start the same. Look at the digit that changes: which is further from zero? For example: −25 is less than −21.'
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
      4: { title: 'The < sign', text: 'The beak of < always points to the smaller number.' },
      5: { title: 'Zero in the middle', text: 'Any negative is less than zero.\nZero is less than any positive number.' },
      6: { title: 'From smallest to largest', text: 'The smallest goes first. The largest goes last.\nAmong negatives, the smallest is furthest from zero.' },
      7: { title: 'From largest to smallest', text: 'The largest goes first. The smallest goes last.\nAmong negatives, the largest is closest to zero.' }
    },

    real: {
      thermometer: 'Thermometer: −10 °C shows a lower temperature than −2 °C.',
      parking: 'Car park: basement −3 is at a lower level than −1.'
    }
  }, 'en');
})();
