/* ============================================================
   Calculia — Probability: texts (EN)
   Language-specific file. Same keys as strings.es.js.
   Loaded from index.html. First the explanation, then the game.
   Very short sentences, one idea per sentence (easy read). The numbers that
   change are in braces: {n}, {total}, {color}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🎯 Probability',
    btnMenu: 'Back to start',

    /* The explanation: one idea per slide. */
    concept: {
      chance: {
        title: 'What is probability?',
        text: 'It says if something can happen. It is written as a fraction.'
      },
      possible: {
        title: 'Possible cases',
        text: 'These are all the things that can come out.'
      },
      favorable: {
        title: 'Favourable cases',
        text: 'These are what we want to come out. If we want a red ball, count only the red ones.'
      },
      fraction: {
        title: 'It is a fraction',
        text: 'Top: favourable cases. Bottom: possible cases. Here there are 3 red balls out of 4, so 3/4.'
      },
      scale: {
        title: 'Between 0 and 1',
        text: '0 is impossible. 1 is certain. The closer to 1, the more likely.'
      },
      compare: {
        title: 'Which is more likely?',
        text: '3/4 is more than 1/4. A red ball is more likely than a blue ball.'
      }
    },

    /* Real cases: one everyday example per slide. */
    real: {
      dice: {
        title: 'Rolling a 4',
        text: 'A die has 6 faces. We want a 4: 1 case out of 6. So, 1/6.'
      },
      coin: {
        title: 'Heads or tails',
        text: 'A 1 dollar coin has 2 sides: heads and tails. We want heads: 1 out of 2. So, 1/2.'
      },
      spinner: {
        title: 'Spinning the prize wheel',
        text: 'The wheel has {total} gifts. We want one particular gift: 1 case out of {total}. So, 1/{total}.'
      }
    },

    /* The gifts on the wheel. */
    prize: {
      book: 'Book',
      ball: 'Ball',
      paints: 'Paints',
      cookie: 'Biscuit',
      puzzle: 'Puzzle',
      balloon: 'Balloon',
      sticker: 'Sticker',
      medal: 'Medal'
    },

    /* The texts of the drawings. */
    visual: {
      possible: '{n} possible cases',
      favorable: '{n} favourable cases',
      die: 'Rolling a {face}: 1 out of {n} faces.',
      dieAria: 'Die with six faces. Face {face} is the one that counts.',
      coinHeads: 'Heads',
      coinTails: 'Tails',
      coinSymbol: '$',
      coinUnit: 'DOLLAR',
      coin: 'Heads: 1 out of 2 sides.',
      coinAria: 'One dollar coin with two sides: heads and tails. Heads is the one that counts.',
      spinner: 'Each gift: 1 out of {total} parts.',
      spinnerAria: 'Prize wheel of {total} gifts. Each gift has one equal part.',
      spin: 'Spin',
      spinAria: 'Spin the wheel',
      spinResult: 'You won: {prize}.',
      countAria: 'Number of gifts',
      countLess: 'Remove a gift',
      countMore: 'Add a gift',
      count: '{n} gifts',
      draw: 'Taking a {color} ball'
    },

    /* The line from 0 to 1. */
    scale: {
      zero: 'Impossible',
      low: 'Unlikely',
      half: 'Equally likely',
      high: 'Very likely',
      one: 'Certain'
    },

    /* The balls of the bag: the name of the colour, singular and plural. */
    bag: {
      aria: 'Bag with coloured balls',
      one: { red: 'red', blue: 'blue', green: 'green' },
      many: { red: 'red', blue: 'blue', green: 'green' }
    },

    /* The game «Take a ball». */
    practice: {
      pick: 'Look at the bag. Pick the probability.',
      ask: 'What is the probability of taking a {color} ball?',
      optionAria: 'Probability {n} out of {d}',
      hint: 'Count again. First the balls of the colour asked, then all the balls.',
      rightOne: 'There is 1 {color} ball out of {total}. The probability is 1/{total}.',
      rightMany: 'There are {n} {color} balls out of {total}. The probability is {n}/{total}.',
      rightNone: 'There are no {color} balls. The probability is 0/{total}: it is impossible.',
      rightAll: 'All the balls are {color}. The probability is {total}/{total}: it is certain.',
      other: 'Another bag'
    }
  }, 'en');
})();
