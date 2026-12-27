/* ============================================================
   Calculia — Even and odd: texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().

   Mirrors strings.es.js key for key (scripts/checks/check.js enforces
   the parity). Same three steps: intro, real life, and the test
   in three parts (dots, numbers, big numbers by their last digit).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🎲 Even and odd',
    instruction: 'Look at the dots: one left alone or all paired up?',
    /* Reminder before the test, and the "open here" help on the
       number questions that show no balls. */
    reminderTitle: 'Remember the rule',
    reminderNext: 'Start practising →',

    /* Root-menu key: the "Pares e impares" / "Even and odd"
       word used on the landing card and dev/. */

    /* ---------- Screen 1: what is even and what is odd ---------- */
    introTitle: 'What is even and what is odd?',
    /* Zero has no balls: its label takes their place. */
    zeroLabel: '0 = even',
    /* Review slide, after the numbers 0 to 9: only the two lists. */
    introNext: 'See it in real life →',

    /* ---------- Screen 2: real life ---------- */
    realTitle: 'In real life',
    realText: 'Even things go in pairs; odd things leave one alone.',
    realNext: 'See the rule →',
    real: {
      0: {
        title: 'Shoes',
        text: 'One foot and the other: a pair. Even.'
      },
      1: {
        title: 'One slipper',
        text: 'There is only one slipper. Odd.'
      },
      2: {
        title: 'Half a dozen',
        text: 'Six eggs: exact pairs, none left over. Even.'
      },
      3: {
        title: 'Tricycle',
        text: 'Two back wheels as a pair and one front wheel alone. Odd.'
      },
      4: {
        title: 'Clover',
        text: 'Two leaves below as a pair and one on top alone. Odd.'
      }
    },

    /* ---------- Screen 3: question texts ---------- */
    wordEven: 'even',
    wordOdd: 'odd',
    pairCount: { one: 'pair', other: 'pairs' },
    oneWord: 'one',
    oneLeftWord: 'one left over',

    /* Explanations: shown on a right answer. Each part's hint is
       in blocks.<id>.hint.

       Each explanation talks about what the person sees: the balls on
       screen (how many pairs), a one-digit number (it is paired up whole)
       or a number with two digits or more (its last digit). A one-digit
       number is its own last digit, so it is never talked about as
       "the last digit". */
    explainDotsEven: '{a} is {p}. Its dots go into {kp} {kw}, with none left over.',
    explainDotsOdd: '{a} is {p}: its dots go in {kp} {kw} and {k} is left over.',
    explainSingleEven: '{a} is {p}: when you pair them up, none is left over.',
    explainSingleOdd: '{a} is {p}: when you pair them up, {k} is left over.',
    explainLast: '{a} is {p}: its last digit, {d}, is {p}.',

    /* Even and odd menu: its two activities. */

    group: {
      /* The activity's own name: the title of its page (the subactivity goes to the subtitle). */
      title: 'Even and odd',
      conoce: { name: 'Learn about even and odd numbers', detail: 'Look at the dots: one left alone or all paired up?' },
      agrupaBasic: { name: 'Group the numbers from 0 to 9', detail: 'Even or odd? Group the small numbers.' },
      agrupaBig: { name: 'Group the numbers greater than 9', detail: 'Even or odd? Group numbers with two digits or more.' }
    },

    /* Group even and odd numbers: the sets game (in app.js). */
    agrupa: {
      universe: 'Numbers',
      evenName: 'Even',
      oddName: 'Odd',
      prompt: 'Drag each number to its set. Or tap a number, then a set.',
      selected: 'Number {a} picked: tap Even or Odd.',
      wrong: '{a} does not go in {g}. Look at its last digit.',
      wrongSingle: '{a} does not go in {g}. Make pairs with its dots and see if one is left over.',
      done: 'All in their set. Well done!',
      doneTitle: 'Every number is in its set.'
    }
  }, 'en');
})();
