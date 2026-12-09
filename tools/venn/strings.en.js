/* ============================================================
   Calculia — Ben diagrams: texts (EN)
   Language-specific file. Same keys as strings.es.js.
   Loaded from index.html. The explanation comes first, then the game.
   Short sentences, one idea per sentence (easy read). The numbers that
   change in the game go between braces: {a}, {b}, {n}, {s}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '⭕ Ben diagrams',
    btnMenu: 'Back to home',
    instructionIntro: 'Tap the numbers and see where they go.',

    /* The explanation: one idea per slide. */
    concept: {
      sets: {
        title: 'Ben diagram',
        text: 'Each circle is a group. Circle A is the even numbers. Circle B is the multiples of 3. The 6 is in both circles. The 2 is only in A: it is even, but it is not a multiple of 3. This drawing is also called a Venn diagram.'
      },
      union: {
        title: 'Union: A ∪ B',
        text: 'The union is the numbers that are in A, in B or in both. Tap the numbers of the union.'
      },
      inter: {
        title: 'Intersection: A ∩ B',
        text: 'The intersection is the numbers that are in A and in B at the same time. It is the part where the circles cross. Tap the numbers of the intersection.'
      },
      outside: {
        title: 'Outside the circles',
        text: 'Some numbers are not in any circle. Tap the ones that are outside A and B.'
      }
    },

    /* The legend of the two circles. */
    legend: 'A: {a}. B: {b}.',

    /* The labels of the two circles, above the drawing. */
    tag: {
      a: 'Set A',
      b: 'Set B'
    },

    /* The rules of the circles (plural, for the legend). */
    rule: {
      prime: 'prime numbers',
      odd: 'odd numbers',
      even: 'even numbers',
      mult3: 'multiples of 3'
    },

    /* The sentence that says why a number is or is not in each circle. */
    sentence: '{n} {ra} and {rb}.',
    pos: {
      prime: 'is prime',
      odd: 'is odd',
      even: 'is even',
      mult3: 'is a multiple of 3'
    },
    neg: {
      prime: 'is not prime',
      odd: 'is not odd',
      even: 'is not even',
      mult3: 'is not a multiple of 3'
    },

    /* The taps of the explanation: the numbers of one region. */
    grid: {
      found: 'Found: {i} of {total}.',
      done: 'Well done! You have found them all.'
    },
    mode: {
      union: {
        start: 'Tap the numbers that are in A, in B or in both.',
        yes: 'Yes. {s} So it is in the union.',
        no: 'No. {s} So it is not in the union.'
      },
      inter: {
        start: 'Tap the numbers that are in A and in B at the same time.',
        yes: 'Yes. {s} So it is in the intersection.',
        no: 'No. {s} So it is not in the intersection.'
      },
      outside: {
        start: 'Tap the numbers that are in no circle.',
        yes: 'Yes. {s} So it is outside both circles.',
        no: 'No. {s} So it is not outside both circles.'
      }
    },

    /* The game: the four regions of the diagram. */
    region: {
      a: 'Only in A',
      ab: 'In A and B',
      b: 'Only in B',
      out: 'Outside both'
    },
    game: {
      instruction: 'Tap the place where each number goes.',
      ask: 'Where does this number go?',
      right: 'Yes. {s} It goes in “{where}”.',
      wrong: 'No. {s} It goes in “{where}”. Try again.',
      done: 'Well done! All {total} numbers are in their place.',
      next: 'Another round →'
    }
  }, 'en');
})();
