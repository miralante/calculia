/* ============================================================
   Calculia — Numbers texts (EN)
   Gallery of 10 slides (5 types + 2 comparisons). Minimum
   text: just the title and, on the type slides, a single
   line of "real life". The visual is the lesson.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    slideNaturalesTitle: 'Natural',
    slideNaturalesReal: '3 apples · 5 fingers · 10 years',
    slideEnterosTitle: 'Integers',
    slideEnterosReal: '−5 °C · basement −1 · 3 floors',
    slideFraccionesTitle: 'Fractions',
    slideFraccionesReal: '1/4 pizza · 1/2 hour',
    slideDecimalesTitle: 'Decimals',
    slideDecimalesReal: '$1.99 · 1.5 m · 0.5 kg',

    /* Characteristics of each type: shown on the exposition card,
       under the drawing. Each trait is separated by « · ». */
    slideNaturalesTraits: 'Never negative · No decimals',
    slideEnterosTraits: 'They can be negative. Zero separates negatives from positives. They have no decimals.',
    slideFraccionesTraits: 'The parts you have over how many equal parts it is divided into',
    slideDecimalesTraits: 'They have a point. What comes after the point is less than 1.',
    slideVsEnterosTitle: 'Natural and Integers',
    slideVsDecimalesTitle: 'Natural and Decimals',
    title: 'Number Types',
    hubTitle: '🔢 The numbers',

    galleryIntro: 'Look and flip the cards.',

    /* ---- Type slides: title + real life ----
       Each number type is taught in two consecutive cards:
       one for exposition (visual) and one for real life
       (everyday examples). The real-life string can hold several
       examples split by « · »; the JS splits them into a list. */
    /* Labels inside the fractions pizza SVG. */
    fraccionOneQuarter: '1/4',

    /* Eyebrow shown above the list of real-life examples. */
    realEyebrow: 'In real life:',

    /* ---- Comparison slides: title only ---- */

    /* ---- The practice (the two games) ----
       The button of the last slide opens the practice. */
    practiceButton: 'Start practising',

    practice: {
      /* Game 1: the names. */
      namesPrompt: 'Tap a name and then the number of that type.',
      namesMsg: 'Put each name in the slot of its number.',
      namesDone: 'Well done! All four numbers have their name.',
      pickFirst: 'First tap a name.',
      slotAria: 'Slot of the number {n}',
      /* Game 2: the sets (the grid). */
      found: 'Found: {i} of {total}.',
      setsDone: 'Well done! You found them all.',
      /* What each number is, for the right answer and for the hint of a miss. */
      is: {
        Naturales: '{n} is a natural number.',
        Enteros: '{n} is an integer.',
        Decimales: '{n} is a decimal.',
        Fracciones: '{n} is a fraction.'
      },
      /* What each round of the grid asks for. */
      ask: {
        Naturales: 'Tap the natural numbers.',
        Enteros: 'Tap the integers.',
        Decimales: 'Tap the decimals.',
        Fracciones: 'Tap the fractions.'
      }
    },

    /* The end is the achievement screen (App.feedback.celebrate): no end texts here. */
  }, 'en');
})();
