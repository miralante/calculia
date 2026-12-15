/* ============================================================
   Calculia — Multiples: texts (EN)
   Language file, loaded from index.html.
   Short sentences, one idea per sentence. The numbers that change in
   the questions are in braces: {a}, {b}, {m}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Divisors and multiples',
    title: '🧮 Multiples',
    btnMenu: 'Back to the start',

    ui: {
      division: '{T} ÷ {d} = {q}',
      remainder: '{r} left over',
      yes: 'Yes',
      no: 'No',
      visualAria: 'Drawing or multiplications that show the multiples.',
      multipleTag: 'multiple of {d}',
    },

    /* The explanation: one idea per slide. The lines are in data.js. */
    intro: {
      1: { title: 'What is a multiple?', text: 'A multiple of 3 comes from multiplying 3 by another number. For example, 3 × 2 = 6. So 6 is a multiple of 3.' },
      2: { title: 'Multiply 3 by 1, 2, 3, 4…', text: 'Each line is a multiplication. The marked result is a multiple of 3.' },
      3: { title: 'Multiply 5 by 1, 2, 3…', text: 'Each line is a multiplication. The marked result is a multiple of 5.' },
      4: { title: 'Example: multiply 2 by 1, 2, 3…', text: 'Each line is a multiplication. The marked result is a multiple of 2.' },
      5: { title: 'Example: multiply 3 by 1, 2, 3…', text: 'Each line is a multiplication. The marked result is a multiple of 3.' }
    },

    /* The test: ten questions, one per screen. Each question gives four numbers to choose from. */
    quiz: {
      ask: 'Which of these numbers is a multiple of {d}?',
      hint: 'Multiply {d} by 1, 2, 3… and see which one comes up.',
      right: '{m} = {d} × {k}. So {m} is a multiple of {d}.',
      optionAria: 'Choose {b}'
    }
  }, 'en');
})();
