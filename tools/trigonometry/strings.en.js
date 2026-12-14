/* ============================================================
   Calculia — Trigonometry texts (EN)
   Language-specific file. Same keys as strings.es.js.
   'side.*' are the three sides of the right triangle, named after the
   job they do; app.js looks them up by the side it reads off the
   drawing, not by a stored id. Each name carries its plain-words gloss
   beside it: the word is taught, not hidden.
   The numbers are NOT here: they live once in data.js.
   Short sentences, one idea per sentence (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '⛰️ Trigonometry',
    btnReference: 'See the example',
    btnStartLesson: 'Start practising →',
    btnRealExamples: 'See it in real life →',
    realTitle: 'Trigonometry in real life',
    realContinue: 'Start practising →',
    galleryPrevious: 'Previous',
    galleryNext: 'Next',
    realExampleSteps: {
      ladder: {
        first: 'The wall shows how high the ladder goes.',
        second: 'The floor shows how far it goes along.',
        third: 'The angle with the floor shows its slope.'
      },
      roof: {
        first: 'The coloured line follows the roof.',
        second: 'The arc marks its angle with the horizontal line.',
        third: 'A bigger angle means a steeper roof.'
      },
      cars: {
        first: 'The wheels rest on the ramp.',
        second: 'The arc marks the angle between the ramp and the floor.',
        third: 'A bigger angle means a steeper ramp.'
      }
    },
    realExampleAria: {
      ladder: 'A ladder with rungs leaning against a wall and resting on the floor.',
      roof: 'House with a door and a window. A line marks the horizontal. An arc marks the roof angle.',
      cars: 'Two cars resting on ramps with different slopes. Arcs mark the angles between the ramps and the floor.'
    },
    realExampleLabel: {
      gentle: 'Gentle',
      steep: 'Steep'
    },
    btnMenu: 'See the example',
    endSummary: 'You answered {n} questions of {activity}. Now you have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Practice again',
    reinforceIntro: 'We are going to repeat the {n} questions you got wrong until you get them all right.',
    answer: {
      yes: 'Yes',
      no: 'No'
    },
    side: {
      up: { name: 'The one that goes up', gloss: 'next to the wall' },
      along: { name: 'The one that goes along', gloss: 'next to the floor' },
      hyp: { name: 'The hypotenuse', gloss: 'the longest one: it is the slanted side' }
    },
    activity: {
      trigonometria: {
        name: 'Trigonometry',
        instruction: 'The ladder, wall and floor form a triangle. The ladder is the sloping side: the hypotenuse.',
        lessonRule: 'The wall shows how high the ladder goes. The floor shows how far it reaches. Compare the two measures to see the slope.',
        lessonRampRule: 'Look at how much each ramp climbs for every step it goes along. The one that climbs more for each step climbs faster.'
      }
    },
    level: {
    },
    ladderPart: {
      ladder: { name: 'The ladder', gloss: 'the slanted one' },
      wall: { name: 'The wall', gloss: 'the straight one going up' },
      floor: { name: 'The floor', gloss: 'the one at the bottom' }
    },
    gen: {
      triAria: 'A right triangle. One side rises {up} and the other goes along {along}.',
      whichHypotenuse: 'This triangle has three sides. Which one is the hypotenuse?',
      hypHint: 'The hypotenuse is the slanted side. It is the longest of the three.',
      sideMarked: 'The marked side is {side}.',
      cornerB: 'at the bottom, in the floor corner',
      cornerC: 'at the top, in the wall corner',
      whichOpposite: 'Look at the angle in the corner {where}. Which side is across from that angle?',
      whichAdjacent: 'Look at the angle in the corner {where}. The hypotenuse does not count, because it touches that angle too. Which of the other two sides touches it?',
      oppositeHint: 'The opposite side does not touch the marked angle.',
      adjacentHint: 'Each straight side touches one corner. Look at which one touches the marked angle. The slanted one stays out of it.',
      reason: 'Rises {up} and goes {along}',
      countReason: 'Count how far the ramp rises and how far it goes.',
      reasonHint: 'Count the squares on the side that rises and the one that goes along.',
      sameReason: 'Ramp {x}. Does it have the same slope as the example?',
      sameInclinationExample: 'Example',
      sameReasonHint: 'Compare how far they rise and go. They can be different sizes and have the same slope.',
      threeAria: 'Example: rises {a} and goes {b}. Ramp {x} rises {c} and goes {d}. Ramp {y} rises {e} and goes {f}.',
      whichSameReason: 'This ramp rises {up} and goes {along}. Which one has the same slope?',
      whichSameReasonHint: 'One is the same triangle, but twice as big.',
      reasonOf: 'It rises {up} and goes {along}.',
      ladderSide: 'This ladder is leaning against the wall. Which of the three sides is the hypotenuse?',
      compareLadders: 'Which of these ladders is steeper?',
      ladderCompareExplanation: 'It is more upright and reaches higher.',
      twoLaddersAria: 'Two ladders of the same length. {a} rises {b} and goes {c}. {d} rises {e} and goes {f}.',
      ladderSideHint: 'Look for the slanted side. The other two are straight.',
      ladderAria: 'A ladder leaning against a wall, with the floor below.',
      ladderLetters: 'ABC',
      ladderOption: 'The ladder {x}',
      ladderOptionHint: 'look at the letter it carries',
      ladderTaller: 'The three ladders are the same length. Which one reaches highest up the wall?',
      ladderTallerHint: 'Look how high each one reaches on the wall.',
      ladderAllAria: 'Three equal ladders leaning on a wall. The one labelled {a} is against it. The {b} and {c} ones lean out more.',
      /* The hint that comes out when an answer is wrong. One per kind of
         question, and each one says what to look at or do with what is on
         screen: the single sentence it replaced ("Try again…") was the
         same for every question, so it said nothing. These never give the
         answer away — they give the strategy, which is what separates a
         Socratic hint from a spoiler. */
      socraticHypotenuse: '🤔 «{elegida}» is not the hypotenuse. Find the longest side.',
      socraticSideByAngle: '🤔 «{elegida}» is not the side you need. Is it opposite the angle, or next to it?',
      socraticReason: '🤔 «{elegida}» is not the ratio. Count the squares on one side, then on the other.',
      socraticSameReason: '🤔 «{elegida}» does not have the same ratio. Compare the numbers in each triangle.',
      socraticWhichSameReason: '🤔 «{elegida}» does not rise and run in the same proportion. Find the triangle with the same proportion.',
      socraticLadderSide: '🤔 «{elegida}» is not the sloping side. See which of the three is sloping.',
      socraticLadderCompare: '🤔 «{elegida}» does not compare well. See how high each ladder reaches up the wall.',
      socraticLadderTaller: '🤔 «{elegida}» is not how far it reaches. Look at the height of each ladder on the wall.',
      steeperRamp: 'Which of the two ramps climbs faster?',
      steeperRampHint: 'Look at how much each one climbs for every step it goes along.',
      steeperRampAria: 'Two ramps. {x} climbs {a} and goes {b}. {y} climbs {c} and goes {d}.',
      steeperRampKey: 'climbs {up}, goes {along}',
      steeperRampOption: 'Ramp {x}',
      steeperRampExplanation: 'For every step it goes along, it climbs more.',
      socraticSteeperRamp: '🤔 «{elegida}» is not the steepest ramp. Compare how much each one rises per step.'
    },
    transfer: 'It helps you know how far a ladder reaches. It also tells you if a ramp is very steep.'
  }, 'en');
})();
