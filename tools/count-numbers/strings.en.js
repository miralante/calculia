/* ============================================================
   Calculia — Contar números: texts (EN)
   Language-specific file. Loaded from index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔢 The numbers',
    /* The subtitle on the menu: this page's card in the numbers hub. */
    hubSubtitle: 'Counting numbers',
    instructionMenu: 'Choose how you want to count',

    activity: {
      uno: { name: 'One by one', detail: '1, 2, 3, 4…' },
      dos: { name: 'Two by two', detail: '2, 4, 6, 8…' },
      tres: { name: 'Three by three', detail: '3, 6, 9, 12…' },
      cinco: { name: 'Five by five', detail: '5, 10, 15, 20…' },
      marcos5: { name: 'Five by five with frames', detail: 'One frame of 5 per jump' },
      diez: { name: 'Ten by ten', detail: '10, 20, 30, 40…' },
      cien: { name: 'Hundred by hundred', detail: '100, 200, 300…' },
      mil: { name: 'Thousand by thousand', detail: '1,000, 2,000, 3,000…' },
      millones: { name: 'Counting millions', detail: '1,000,000, 2,000,000…' },
      salto9: { name: 'The jump from 9 to 0', detail: 'When a digit reaches 9, it jumps to 0.' },
      decimales: { name: 'Counting decimals', detail: '0.1 · 0.2 · 0.3…' },
      centesimas: { name: 'Counting hundredths', detail: '0.01 · 0.02 · 0.03…' }
    },

    /* Counter: the screen where the jump is seen before playing. */
    counterBoth: 'Go up or down by {step} each time.',
    lineTotal: 'In total: {total}',
    counterBefore: 'Before:',
    counterReset: '🔄 Start again',
    counterPlay: 'Let’s play →',

    /* Sequence questions. */
    promptUp: 'We count by {step}. What number comes next?',
    promptDown: 'We count back by {step}. What number comes next?',
    promptSaltoUp: 'What number comes next?',
    promptSaltoDown: 'What number comes before?',
    seqAria: '{list} and one number missing',
    legendSalto: 'When a digit reaches 9 and goes up, it turns to 0. The digit on its left adds 1.',
    legendSaltoDown: 'If a digit goes below 0, it turns to 9. The digit on its left takes away 1.',

    /* Hints: they never give the answer, they say what to look at. */
    hintUp: 'Check how much each number goes up. Repeat that same jump.',
    hintDown: 'Check how much each number goes down. Repeat that same jump.',
    hintUpDigit: 'Look at the digit on the right and count forward from {last}. Repeat the same jump.',
    hintDownDigit: 'Look at the digit on the right and count back from {last}. Repeat the same jump.',
    hintSalto: 'If a digit reaches 9 and goes up, it turns to 0. The one on its left adds 1.',
    hintSaltoDown: 'If a digit goes below 0, it turns to 9. The one on its left takes away 1.',
    /* Hints for the questions that cross the unit (from .9 to the unit and from the unit to .1). */
    hintCruceUpNueve: 'If the decimals reach {nines}, the whole number goes up by one.',
    hintCruceUpUnidad: 'Right after the unit, the decimals start at {first}.',
    hintCruceDownNueve: 'When the unit goes down, the decimals go to {nines}.',
    hintCruceDownUnidad: 'If the decimals go down to 0, the whole number stays.',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',

    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',

    refuerzoTitulo: 'Reinforcement',
    refuerzoIntro: 'Let’s repeat the {n} questions you missed until you get them all right.',

    /* Texts read by the shared drawing of the digits (assets/js/place-value.js). */
    grupoEtq: { 0: '', 1: 'thousands', 2: 'millions', 3: 'billions', 4: 'trillions' },
    leyendaUnidadesTxt: 'ones',
    leyendaDecenasTxt: 'tens',
    leyendaCentenasTxt: 'hundreds'
  }, 'en');
})();
