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
        text: 'Top: favourable cases. Bottom: possible cases. Here there are 3 red balls out of 4. So, 3/4.'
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
      bag: {
        title: 'Taking a blue ball',
        text: 'There are 2 red and 3 blue balls. We take one. The probability of blue is 3/5.'
      },
      coin: {
        title: 'Heads or tails',
        text: 'A coin has 2 faces. We want heads: 1 out of 2. So, 1/2.'
      },
      week: {
        title: 'A day of the week',
        text: 'A week has 7 days. We pick one. 2 are weekend days. So, 2/7.'
      }
    },

    /* The texts of the drawings. */
    visual: {
      possible: '{n} possible cases',
      favorable: '{n} favourable cases',
      fraction: 'Top: favourable. Bottom: possible.',
      die: 'Rolling a {face}: 1 out of {n} faces.',
      dieAria: 'Die with six faces. Face {face} is the one that counts.',
      draw: 'Taking a {color} ball'
    },

    /* The line from 0 to 1. */
    scale: {
      zero: 'Impossible',
      zeroEx: 'Rolling a 7 with a die.',
      low: 'Unlikely',
      lowEx: '2 red balls out of 10.',
      half: 'Equally likely',
      halfEx: 'Heads when you flip a coin.',
      high: 'Very likely',
      highEx: '8 green parts out of 10 on a spinner.',
      one: 'Certain',
      oneEx: 'A number from 1 to 6 with a die.'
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
      hint: 'No. Count the balls of the colour asked. Then count all the balls.',
      rightOne: 'Yes. There is 1 {color} ball out of {total}. The probability is 1/{total}.',
      rightMany: 'Yes. There are {n} {color} balls out of {total}. The probability is {n}/{total}.',
      same: '{n}/{total} is the same as {sn}/{st}.',
      other: 'Another bag'
    }
  }, 'en');
})();
