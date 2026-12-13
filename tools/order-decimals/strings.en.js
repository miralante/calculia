/* ============================================================
   Calculia — Order decimals: texts (EN)
   Language-specific file. Loaded from index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Order numbers',
    title: '🔹 Order decimals',
    instructionIntro: 'Put the decimals from smallest to largest.',
    transfer: 'You use this to compare times, prices and weights with cents and tenths.',

    ui: {
      realLabel: 'Decimals are in real life.',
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
      hintSmallest: 'Look at the whole part first, the digits before the decimal point. If they are equal, compare the tenths, then the hundredths.',
      hintSmallestNeg: 'They are all negative. The one furthest from zero is the smallest.',
      hintLargest: 'Look at the whole part first, the digits before the decimal point. The one with the bigger whole part is the largest. If they tie, compare the tenths.',
      hintLargestNeg: 'They are all negative. The one closest to zero is the largest.',
      hintOrder: 'Find the number with the smallest whole part first. If they tie, look at the tenths.',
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
      /* The Socratic hint of the practice: one per way of telling two decimals apart (number-sort.js, methodOf). */
      socratic: {
        whole: 'Look first at what is before the point. Which one has the smaller whole part? For example, 2.9 is smaller than 3.1, because 2 is less than 3.',
        tenths: 'Both have the same whole part. Look at the first digit after the point, the tenths. Which one has fewer tenths? For example, 3.4 is smaller than 3.7.',
        hundredths: 'Both have the same whole part and the same tenths. Look at the second digit after the point, the hundredths. Which one is smaller there? For example, 2.46 is smaller than 2.49.'
      }
    },

    level: {
      halves: { name: 'Round decimals', detail: '1.0 · 1.5 · 2.0 · 2.5…' },
      tenths: { name: 'Tenths', detail: '1.3 · 0.7 · 2.6…' },
      roundHundredths: { name: 'Round hundredths', detail: '1.25 · 0.75 · 2.05…' },
      all: { name: 'All decimals', detail: 'Any decimal with two digits.' }
    },

    concept: {
      6: { title: 'From smallest to largest', text: 'To order is to put the smallest first.\nThe largest goes last.\nIn the row, the one on the left is smaller.' },
      7: { title: 'From largest to smallest', text: 'From largest to smallest is to put the largest first.\nThe smallest goes last.\nIn the row, the one on the right is bigger.' },
      8: { title: 'The < sign', text: 'The < sign is like a beak.\nThe beak always points to the smaller number.\nIn 2.5 < 3.2, the beak points to 2.5.' },
      1: { title: 'The whole part and the decimal part', text: 'In 3.47, the whole part is 3.\nIt is what comes before the point.\nThe decimal part is 47: 4 tenths and 7 hundredths.\nEach decimal digit is worth less than the one before.' },
      2: { title: 'The point separates', text: 'The decimal point separates the whole part from the decimal part.\n2.5 is in the middle, between 2 and 3.' },
      3: { title: 'Whole part first', text: 'Look first at what is before the point.\n3.9 is less than 4.1, even though it has more tenths.' },
      4: { title: 'If they tie, tenths', text: 'If the whole part is the same, look at the tenths.\n3.4 is less than 3.7.' },
      5: { title: 'If they tie, hundredths', text: 'If the tenths tie too, look at the hundredths.\n2.46 is less than 2.49.' }
    },

    real: {
      race: 'Race: 9.85 seconds takes less time than 9.92 seconds.',
      price: 'Prices: £1.25 is less than £1.5.',
      weight: 'Weights: 2.75 kg weighs less than 2.8 kg.',
      milk: 'Liquids: 0.5 litres is less than 0.75 litres.'
    }
  }, 'en');
})();
