/* ============================================================
   Calculia — The balance texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   'series.*' names what each graph measures and 'trend.*' the three
   things a line can do: app.js looks them up by the id data.js uses.
   The numbers are NOT here: they live once, in data.js.
   Short sentences, one idea per sentence (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      balanza: {
        "heading": "Before we play, look at how a bag is weighed.",
        "slides": [
          {
            "title": "Both pans weigh the same",
            "text": "If the scale is still, both sides weigh the same."
          },
          {
            "title": "Take the same from both sides",
            "text": "If you take the same weight from both sides, the scale stays the same. That tells you how much the bag weighs."
          }
        ],
        "real": {
          "title": "Scales in your life",
          "items": [
            {
              "icon": "🛒",
              "text": "At the shop, the scale weighs the fruit."
            },
            {
              "icon": "🧳",
              "text": "Weighing a suitcase at the airport uses a scale."
            },
            {
              "icon": "🍪",
              "text": "A kitchen scale makes two amounts equal."
            }
          ]
        }
      }
    },
    hubTitle: 'Algebra',
    title: '⚖️ The balance',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    answer: {
    },
    trend: {
      up: 'It goes up',
      down: 'It goes down',
      same: 'It stays the same'
    },
    series: {
      temperature: 'the temperature',
      people: 'the people coming in',
      battery: 'the phone battery',
      rain: 'the rain'
    },
    activity: {
      dosBalanzas: { name: 'Two balances', detail: 'Two things at once.', instruction: 'With two things you do not know, use two balances. Find the weights that work on both.' },
      cuadrado: { name: 'The square', detail: 'If x times x is this much...', instruction: 'A square is a number multiplied by itself. Finding the side undoes it.' },
      crecer: { name: 'How it grows', detail: 'The same or more each time.', instruction: 'If all jumps are equal, it grows the same way. If not, it grows faster and faster.' },
      balanza: { name: 'The balance', detail: 'How much does the bag weigh?', instruction: 'Both pans weigh the same. Each weight is 1 kilo. Find out how much the bag weighs.' },
      letras: { name: 'Letters', detail: 'A number you do not know.', instruction: 'If you do not know a number, call it x. When you know x, work out the rest. 3x means three times x.' },
      piezas: { name: 'The pieces', detail: 'Writing and building.', instruction: 'There are three pieces: the square (x by x), the strip (x by 1) and the small square (1 by 1).' },
      graficas: { name: 'Graphs', detail: 'Whether it goes up or down.', instruction: 'A graph shows how something changes. Up means it goes up; down means it goes down.' }
    },
    level: {
      b1: 'One bag and weights',
      b2: 'Several bags',
      b3: 'Weights on both sides'
    },
    grow: {
      same: 'The same each time',
      faster: 'More each time'
    },
    gen: {
      system: 'How much does each one weigh?',
      systemHint: 'It has to work on both balances, not just one.',
      systemAria: 'Two balances. Together they weigh {total}. One weighs {diff} more.',
      andAlso: 'and also',
      pairLabel: 'the bag {bag} and the box {box}',
      whichHeavier: 'This balance is tilted. Which side is heavier?',
      tiltHint: 'The side that goes down is the heavier one.',
      tiltAria: 'A balance with {left} weights on one side and {right} on the other.',
      sideLeft: 'The left one',
      sideRight: 'The right one',
      squareEquation: 'A number times itself makes {n}. Which number is it?',
      squareEqHint: 'Count the little squares along one side of the square only.',
      squareEqAria: 'A square of {n} little squares, {side} on each side.',
      howItGrows: 'How does it grow?',
      growthHint: 'Look at the jumps written above. If they are all the same, it grows by the same each time.',
      growthAria: 'A graph of {n} bars with the jump written between each two.',
      pickStraight: 'Which of the three climbs by the same each time?',
      howMuchBag: 'How much does the bag weigh?',
      howMuchEachBag: 'The {bags} bags all weigh the same. How much does each one weigh?',
      simpleHint: 'Take off the right side the weights that are already on the left.',
      manyHint: 'Share the weights between the {bags} bags.',
      bothHint: 'Take the same weights off both sides. The bag is left on its own.',
      balanceAria: 'A balance. There are {left} weights on one side and {right} on the other.',
      manyAria: 'A balance. On one side there are {bags} bags; on the other, {total} weights.',
      kilo: ' kg',
      substitute: 'If x is worth {x}, how much is {times}x?',
      substituteHint: '{times}x means {times} times x.',
      substituteAria: 'The expression {times}x, with x worth {x}.',
      writeIt: 'How do you write "{times} times x"?',
      writeItHint: 'The number goes before the letter. There is no sign between them.',
      writeItAria: '{times} equal bags.',
      upOrDown: 'Between {a} and {b}, what does {what} do?',
      trendHint: 'Compare the two bars that are marked.',
      graphAria: 'A bar graph of {what} hour by hour.',
      whenHighest: 'At what time is {what} highest?',
      highestHint: 'Find the tallest bar and look at its hour.',
      readTiles: 'How is this pile of pieces written down?',
      tilesHint: 'Count each kind of piece separately. The big one is x², the strip x, the small one 1.',
      squareSide: 'A square has been built out of these pieces. How long is its side?',
      squareSideHint: 'Look at a whole side. Start with the big piece, which is x. Then count the small ones.',
      otherSide: 'This rectangle is x tall. How long is it?',
      otherSideHint: 'Go along the length. The big piece is x. Each strip adds 1.',
      ariaSq: '{n} big squares with side x',
      ariaStr: '{n} strips x long',
      ariaOne: '{n} little squares of 1',
      ariaSide: 'x plus {n}',
      ariaTwoX: 'two times x',
      ariaTimesX: '{n} times x',
      hour: 'at {h}',
      /* Socratic hint: one per question type. The generic line
         ("Try again. Look at the picture calmly") was the same for all of
         them, so it said nothing. These say what to look at in this
         question's picture and never give the answer away. */
      socraticReadTiles: '🤔 «{elegida}» does not add up. Count the big pieces, the strips and the small ones separately.',
      socraticSquareSide: '🤔 «{elegida}» is not the whole side. Go along one whole side and count the pieces.',
      socraticOtherSide: '🤔 «{elegida}» does not come from that edge. Look at the side without x and count its pieces.',
      socraticSystem: '🤔 «{elegida}» does not work on both balances. Try each pair on both.',
      socraticTilted: '🤔 «{elegida}» is not the heavier side. Look at which way the balance goes down.',
      socraticSquareEquation: '🤔 «{elegida}» is not what x measures. Count the sides of the square.',
      socraticHowItGrows: '🤔 «{elegida}» does not follow the pattern. Check whether all the jumps are equal.',
      socraticPickStraight: '🤔 «{elegida}» does not go up by the same amount. Compare the three and find the constant jump.',
      socraticOnePlusWeights: '🤔 «{elegida}» does not balance. Take the same weights off both sides.',
      socraticManyBags: '🤔 «{elegida}» does not share the weight well. Count the bags and share the weight among all of them.',
      socraticBothSides: '🤔 «{elegida}» leaves extra things. Take the same weight off both sides.',
      socraticSubstitute: '🤔 «{elegida}» is not the result. Look at the value of x and multiply it by the number.',
      socraticWriteIt: '🤔 «{elegida}» is not the number for x. Count the bags in the picture.',
      socraticUpOrDown: '🤔 «{elegida}» does not compare the heights well. Look at the two marked bars.',
      socraticHighestPoint: '🤔 «{elegida}» is not the time of the tallest bar. Find that bar and look at its time.'
    },
    transfer: 'It helps you read graphs in the newspaper or on your phone. A letter is a number you do not know yet.'
  }, 'en');
})();
