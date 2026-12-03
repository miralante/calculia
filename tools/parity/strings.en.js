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
    btnMenu: 'Back to the start',
    /* Reminder before the test, and the "open here" help on the
       number questions that show no balls. */
    ruleOpen: 'Open here to see the rule',
    ruleLastDigit: 'If it ends in 0, 2, 4, 6 or 8: even. If it ends in 1, 3, 5, 7 or 9: odd.',
    reminderTitle: 'Remember the rule',
    reminderLastDigit: 'Look at the last digit:',
    reminderExample: 'Example: 18 ends in 8, so it is even. 27 ends in 7, so it is odd.',
    reminderNext: 'Start practising →',

    /* Root-menu key: the "Pares e impares" / "Even and odd"
       word used on the landing card and dev/. */

    /* ---------- Screen 1: what is even and what is odd ---------- */
    introTitle: 'What is even and what is odd?',
    /* The rule in the card above the slides: EVEN and ODD, each with its condition. */
    introRuleEven: 'none left over',
    introRuleOdd: 'one left over',
    /* Zero has no balls: its label takes their place. */
    zeroLabel: '0 = even',
    /* Review slide, after the numbers 0 to 9: only the two lists. */
    reviewEven: 'Even: {list}',
    reviewOdd: 'Odd: {list}',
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

    /* ---------- Screen 3: the test, in three parts ----------
       Each part has its rule (rule, in the "Remember the rule" box)
       and its hint (hint). The test shows no part label. */
    blocks: {
      dots: {
        rule: 'EVEN: none left over\nODD: one left over',
        hint: '«{elegida}» is not the answer. Pair the dots: is one left over?'
      },
      numbers: {
        rule: 'It is even if it splits into pairs with none left over. If one is left, it is odd.',
        hint: '«{elegida}» is not the answer. Does one get left over in pairs?'
      },
      big: {
        rule: 'Look at the last digit: 0, 2, 4, 6 or 8 → even. 1, 3, 5, 7 or 9 → odd.',
        hint: '«{elegida}» is not the answer: look only at the last digit.'
      }
    },

    /* ---------- Screen 3: question texts ---------- */
    parityPrompt: 'Is {a} even or odd?',
    evenLabel: 'Even',
    oddLabel: 'Odd',
    wordEven: 'even',
    wordOdd: 'odd',
    pairsWord: 'pairs',
    onePairWord: 'pair',
    oneWord: 'one',
    oneLeftWord: 'one left over',

    /* Explanations: shown on a right answer. Each part's hint is
       in blocks.<id>.hint.

       Each explanation talks about what the person sees: the balls on
       screen (how many pairs), a one-digit number (it is paired up whole)
       or a number with two digits or more (its last digit). A one-digit
       number is its own last digit, so it is never talked about as
       "the last digit". */
    explainDotsEven: '{a} is {p}: its dots go in {kp} {kw} and none is left over.',
    explainDotsOdd: '{a} is {p}: its dots go in {kp} {kw} and {k} is left over.',
    explainSingleEven: '{a} is {p}: when you pair them up, none is left over.',
    explainSingleOdd: '{a} is {p}: when you pair them up, {k} is left over.',
    explainLast: '{a} is {p}: its last digit, {d}, is {p}.',

    /* ---------- Closing ---------- */
    parityFinalSummary: 'You finished {count} questions. You have {stars} {starsWord} now.',
    parityTransfer: 'Knowing if a number is even or odd helps split into teams or take turns.',

    /* Even and odd menu: its two activities. */
    /* The menu of the tool: its line under the header, its title and its text. */
    ui: {
      menuInstruction: 'Choose what to practise',
      menuTitle: 'What do you want to practise?',
      menuText: 'Learn the rule with examples, or play to group the numbers.'
    },

    group: {
      conoce: { name: 'Learn about even and odd numbers', detail: 'Look at the dots: one left alone or all paired up?' },
      agrupaBasic: { name: 'Group the numbers from 0 to 9', detail: 'Even and odd with the basic numbers.' },
      agrupaBig: { name: 'Group the numbers greater than 9', detail: 'Even and odd with numbers of two digits or more.' }
    },

    /* Group even and odd numbers: the sets game (in app.js). */
    agrupa: {
      universe: 'Numbers',
      evenName: 'Even',
      oddName: 'Odd',
      prompt: 'Drag each number into its set, or tap a number and then a set.',
      selected: 'Number {a} picked: tap Even or Odd.',
      wrong: '{a} does not go in {g}. Look at its last digit.',
      wrongSingle: '{a} does not go in {g}. Make pairs with its dots and see if one is left over.',
      done: 'All in their set. Well done!',
      doneTitle: 'Every number is in its set.',
      next: 'Another round →'
    }
  }, 'en');
})();
