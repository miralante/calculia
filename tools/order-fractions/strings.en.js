/* ============================================================
   Calculia — Ordering fractions: texts (EN).
   Language file, loaded from index.html. Same keys as strings.es.js.
   Fractions are written as 1/2, 3/4… The engine compares their value,
   never how they are written.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Order numbers',
    title: '🍰 Order fractions',
    instructionIntro: 'Put the fractions from smallest to largest.',
    transfer: 'You use it to tell which part of a pizza, a cake or an hour is bigger.',

    ui: {
      realLabel: 'Fractions are in real life.',
    },

    /* Questions. {a}, {b}, {rel} are filled in by the engine. The
       comparison is the only question type of this activity. */
    q: {
      promptCompare: 'Which sign goes between the two fractions?',
      relLess: 'less than',
      relGreater: 'greater than',
      relEqual: 'equal to',
      compareAria: 'Two fractions: {a} and {b}. Which sign goes between them?',
      explainCompare: '{a} is {rel} {b}.',
      hintCompare: '🤔 Look at which fraction has a bigger part of the whole. With the same denominator, the one with more parts wins.',
      /* The Socratic hint of the practice: one per way of telling two fractions apart (number-sort.js, methodOf). */
      socratic: {
        sameDen: 'Both have the same bottom number, so the parts are the same size. Which one has fewer parts? For example, 1/4 is smaller than 3/4, because it has fewer parts.',
        sameNum: 'Both have the same top number. Which one has bigger parts? For example, 2/3 is bigger than 2/5, because a third is bigger than a fifth.',
        parts: 'Both are different in every way. Look at the picture of each one. Which one takes up more? For example, 3/4 is bigger than 1/2, because three quarters take up more than a half.'
      },
    },

    level: {
      halves: { name: 'Halves and quarters', detail: '1/2 · 1/4 · 3/4…' },
      thirds: { name: 'Thirds and sixths', detail: '1/3 · 2/6 · 5/6…' },
      eighths: { name: 'Eighths and fifths', detail: '1/8 · 2/5 · 7/10…' },
      all: { name: 'All fractions', detail: 'Any fraction smaller than one whole.' }
    },

    concept: {
      5: { title: 'From smallest to largest', text: 'To order is to put the smallest fraction first.\nThe largest goes last.\nIn the row, the figure with the least shaded part is the smallest.' },
      6: { title: 'From largest to smallest', text: 'From largest to smallest is to put the largest fraction first.\nThe smallest goes last.\nIn the row, the figure with the most shaded part is the largest.' },
      7: { title: 'The < sign', text: 'The < sign is like a beak.\nThe beak always points to the smaller fraction.\nIn 1/4 < 1/2, the beak points to 1/4.' },
      1: { title: 'The denominator', text: 'In 1/4, the 4 says how many equal parts the whole is cut into.\nThe more parts, the smaller each one.\n1/2 is bigger than 1/4, and 1/4 is bigger than 1/8.' },
      2: { title: 'Same numerator', text: 'If both have the same numerator, the one with bigger parts wins.\n2/3 is bigger than 2/5, because a third is bigger than a fifth.' },
      3: { title: 'Same denominator', text: 'If both have the same denominator, compare the numerators.\n1/4 is smaller than 3/4, because it has fewer parts.' },
      4: { title: 'Equal fractions', text: '1/2 and 2/4 are the same amount.\nTwo quarters make one half.\nSo 1/2 = 2/4.' }
    },

    real: {
      pizza: 'Pizza: 1/3 of a pizza is less than 1/2 of a pizza.',
      cake: 'Cake: 3/4 of a cake is more than 1/2 of a cake.',
      hour: 'Time: 1/4 of an hour is 15 minutes; 1/2 an hour is 30 minutes.',
      chocolate: 'Chocolate: 1/4 of a bar is less than 1/2 of a bar.'
    }
  }, 'en');
})();
