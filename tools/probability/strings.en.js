/* ============================================================
   Calculia — Probability: texts (EN)
   Language-specific file. Same keys as strings.es.js.
   Loaded from index.html. First the explanation, then the game.
   Short sentences, one idea per sentence (easy read). The numbers that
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
        text: 'It tells how likely something is to happen. It is written as a fraction.'
      },
      possible: {
        title: 'Possible cases',
        text: 'These are all the things that can come out. When you take one ball, any of these can come out.'
      },
      favorable: {
        title: 'Favourable cases',
        text: 'These are the things we want to come out. If we want a red ball, we count only the red ones.'
      },
      fraction: {
        title: 'Probability is a fraction',
        text: 'The top is the favourable cases. The bottom is the possible cases. Here: 3 of 4 balls are red, so the probability is 3/4.'
      },
      dice: {
        title: 'With a die',
        text: 'A die has 6 faces. If we want a 4, there is 1 favourable case. So the probability is 1/6.'
      },
      scale: {
        title: 'Between 0 and 1',
        text: '0 means impossible. 1 means certain. The closer to 1, the more likely it is.'
      },
      compare: {
        title: 'Which is more likely?',
        text: '3/4 is more than 1/4. Taking a red ball is more likely than taking a blue ball.'
      }
    },

    /* The texts of the drawings. */
    visual: {
      possible: '{n} possible cases',
      favorable: '{n} favourable cases',
      fraction: 'Top: favourable cases. Bottom: possible cases.',
      die: 'Rolling a {face}: 1 favourable case out of {n} possible.',
      dieAria: 'Die with six faces. Face {face} is the one that counts.',
      draw: 'Taking a {color} ball'
    },

    /* The line from 0 to 1. */
    scale: {
      zero: 'Impossible',
      half: 'Equally likely',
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
      hint: 'No. Count the balls of the colour asked. Then count all the balls. Try again.',
      rightOne: 'Yes. There is 1 {color} ball out of {total}. The probability is 1/{total}.',
      rightMany: 'Yes. There are {n} {color} balls out of {total}. The probability is {n}/{total}.',
      same: '{n}/{total} is the same as {sn}/{st}.',
      other: 'Another bag'
    }
  }, 'en');
})();
