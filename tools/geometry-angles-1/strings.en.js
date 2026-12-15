/* ============================================================
   Calculia — Geometry texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   'angle.*' holds the three kinds of angle; app.js looks them up by the
   kind it works out from the degrees, not by a stored id.
   The numbers are NOT here: they live once, in data.js.
   Short sentences, one idea per sentence (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      angulos: {
        "heading": "Before we play, look at what opens an angle.",
        "slides": [
          {
            "title": "An angle is an opening",
            "text": "Two rays leave the same point. The opening between them is the angle."
          },
          {
            "title": "Measure the opening, not the length",
            "text": "The length of the rays does not change the angle. Only how wide they open matters."
          }
        ],
        "real": {
          "title": "Angles in your life",
          "items": [
            {
              "icon": "🚪",
              "text": "A door opened halfway makes an angle."
            },
            {
              "icon": "🕐",
              "text": "The clock hands make an angle every hour."
            },
            {
              "icon": "📐",
              "text": "The corner of a table makes a right angle."
            }
          ]
        }
      }
    },
    hubTitle: 'Geometry',
    title: '📐 Geometry',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    /* The real name, with its everyday-words gloss beside it: the word is
       taught, not hidden. */
    angle: {
      right: { name: 'right', gloss: 'like a corner' },
      acute: { name: 'acute', gloss: 'more closed' },
      obtuse: { name: 'obtuse', gloss: 'more open' }
    },
    activity: {
      clasificar: { name: 'Equal sides', detail: 'Count them and name it.', instruction: 'Equal sides have the same mark. Count the matching marks.' },
      angulos: { name: 'Angles', detail: 'Right, acute or obtuse.', instruction: 'An angle is how open a corner is. A right angle is like the corner of a sheet of paper. Less is acute; more is obtuse.' },
    },
    level: {
      n1: 'Acute angles',
      n2: 'Obtuse angles',
      n3: 'All angles',
      n4: 'Measure an angle',
      n5: 'Clock angles'
    },
    figure: {
      equilateral: { name: 'equilateral', gloss: 'all three sides equal' },
      isosceles: { name: 'isosceles', gloss: 'two sides equal' },
      scalene: { name: 'scalene', gloss: 'all three sides different' },
      square: { name: 'square', gloss: 'four equal sides and right corners' },
      rectangle: { name: 'rectangle', gloss: 'two long and two short' },
      rhombus: { name: 'rhombus', gloss: 'four equal sides, but leaning' }
    },
    gen: {
      degrees: '{n} degrees',
      measureAngle: 'How many degrees is this angle?',
      protractorHint: 'Follow the arm out to the edge and read the number. Each little tick is {step} degrees.',
      protractorAria: 'An angle of {n} degrees on a protractor.',
      clockAngle: 'The two hands are on the {a} and on the {b}. What angle do they make?',
      clockHint: 'A full turn is {turn} degrees. From one mark to the next is {each}. Count the marks along the short side.',
      clockAria: 'A clock with its hands on the {a} and on the {b}.',
      howManyEqual: 'How many sides are the same length?',
      equalHint: 'Sides with the same mark are the same length.',
      equalAria: 'A figure with {n} equal sides marked.',
      whichFigure: 'What is this figure called?',
      whichAngle: 'What is this angle like?',
      angleHint: 'The grey line marks where a right angle is.',
      /* The hint that comes out when an answer is wrong. One per kind of
         question, and each one says what to look at or do with what is on
         screen: the single sentence it replaced ("Try again...") was the
         same for every question, so it said nothing. These never give the
         answer away - they give the strategy, which is what separates a
         Socratic hint from a spoiler. */
      socraticProtractor: '🤔 «{elegida}» is not the arm\'s measure. See which number the moving arm lands on.',
      socraticClock: '🤔 «{elegida}» is not the short way. Count the marks one by one.',
      socraticAngleKind: '🤔 «{elegida}» is not the type of angle. Compare it with the right-angle corner.',
      socraticEqualSides: '🤔 «{elegida}» does not count the equal sides well. Count the sides with the same mark.',
      socraticFigureName: '🤔 «{elegida}» is not the name of the shape. First count the equal sides.'
    },
    transfer: 'It helps you understand the corners of a door. It also helps you find your way on a map.'
  }, 'en');
})();
