/* ============================================================
   Calculia — Divisors: texts (EN)
   Language file, loaded from index.html.
   Short sentences, one idea per sentence. The numbers that change in
   the questions are in braces: {a}, {b}, {m}, {k}, {q}, {r}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Divisors and multiples',
    title: '➗ Divisors',
    btnMenu: 'Back to the start',

    ui: {
      visualAria: 'Drawing or divisions that show the divisors.',
      divide: '{n} ÷ {k} = {q}',
      divideRest: '{n} ÷ {k} = {q}, {r} left over',
      exactTag: 'whole division',
      restTag: 'not whole: {r} left over',
    },

    /* The explanation: one idea per slide. The divisions are in data.js. */
    intro: {
      1: { title: 'A divisor divides exactly', text: '12 ÷ 3 = 4, nothing is left over. So 3 is a divisor of 12. But 12 ÷ 5 leaves 2 over.' },
      2: { title: 'Divide 12 by 1, 2, 3…', text: 'If the division comes out exact, it is a divisor. If something is left over, it is not.' },
      3: { title: 'Example: divide 6 by 1, 2, 3…', text: 'If the division comes out exact, it is a divisor. If something is left over, it is not.' },
      4: { title: 'Example: divide 8 by 1, 2, 3…', text: 'If the division comes out exact, it is a divisor. If something is left over, it is not.' }
    },

    /* The test: ten questions, one per screen. Each question gives a number and four answers. */
    quiz: {
      ask: 'Pick the number that divides {a} exactly.',
      hint: 'Divide {a} by each number. The one that comes out exact is a divisor.',
      right: '{a} ÷ {b} = {q}. Nothing is left over: {b} is a divisor of {a}.',
      optionAria: 'Divide {a} by {b}'
    }
  }, 'en');
})();
