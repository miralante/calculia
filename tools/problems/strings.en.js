/* ============================================================
   Calculia — Problems texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   Each problem has two keys, looked up by the id in data.js:
   - 'problem.<id>': the wording, with {a} and {b} in the gaps.
   - 'ask.<id>': the closing question, naming what is counted.
   The numbers are NOT here: they live once, in data.js.
   Short sentences, one idea per sentence (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of each activity of the three-stage flow (explain.<activity>). */
    explain: {
      "operacion": {
        "heading": "Before we play, look at whether to add or take away.",
        "slides": [
          {
            "title": "Joining means adding",
            "text": "If things join or arrive, add."
          },
          {
            "title": "Taking away means subtracting",
            "text": "If things leave, get taken or spent, subtract."
          }
        ],
        "real": {
          "title": "Adding or subtracting in your life",
          "items": [
            {
              "icon": "🍎",
              "text": "You have 3 apples and buy 2 more: 3 plus 2 is 5."
            },
            {
              "icon": "🎈",
              "text": "There are 8 balloons and 3 pop: 8 minus 3 leaves 5."
            },
            {
              "icon": "🚌",
              "text": "A bus has 12 people and 4 get off: 12 minus 4 leaves 8."
            }
          ]
        }
      },
      "dosPasos": {
        "heading": "Before we play, look at two things that happen one after another.",
        "slides": [
          {
            "title": "First one, then the other",
            "text": "Do the first sum. Use its result for the second."
          },
          {
            "title": "Do not look only at the end",
            "text": "If you skip the first step, the result is wrong."
          }
        ],
        "real": {
          "title": "Two steps in your life",
          "items": [
            {
              "icon": "💶",
              "text": "You have 10 euros, spend 3 and then earn 5: 10 minus 3 is 7, plus 5 is 12."
            },
            {
              "icon": "🍪",
              "text": "You have 6 biscuits, eat 2 and then buy 5: 9 are left."
            },
            {
              "icon": "🚌",
              "text": "A bus has 7 people, 3 get off and 2 get on: 6 are on it."
            }
          ]
        }
      },
      "resultado": {
        "heading": "Before we play, look at how many are left at the end.",
        "slides": [
          {
            "title": "The crossed-out ones are gone",
            "text": "What is crossed out no longer counts. Count what is left."
          },
          {
            "title": "Solve the sum",
            "text": "Do the addition or subtraction in the problem. Its result is the answer."
          }
        ],
        "real": {
          "title": "What is left in your life",
          "items": [
            {
              "icon": "🍬",
              "text": "You have 9 sweets and eat 4: 5 are left."
            },
            {
              "icon": "📚",
              "text": "There are 14 books on the shelf and you lend 6: 8 are left."
            },
            {
              "icon": "⚽",
              "text": "You have 3 balls and buy 4: now you have 7."
            }
          ]
        }
      }
    },
    title: '🤔 Problems',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    op: {
      add: 'add',
      sub: 'take away'
    },
    activity: {
      operacion: { name: 'What needs doing?', detail: 'Add or take away.', instruction: 'Read the problem and decide what to do. If things join, add. If they go or are taken away, subtract.' },
      dosPasos: { name: 'Two steps', detail: 'Two things happen in a row.', instruction: 'Two things happen here, one after another. Do it in parts: first the start. Do not forget the second step.' },
      resultado: { name: 'How many?', detail: 'Solve the problem.', instruction: 'Read the problem and say how many are left. What is crossed out has already gone.' }
    },
    level: {
    },
    gen: {
      whatToDo: 'What needs doing?',
      twoStepHint: 'There are two steps. What is crossed out is gone.',
      ariaTwoStep: 'A group of {total} things with {gone} crossed out.',
      countHint: 'You can count the pictures. What is crossed out is gone.',
      ariaAdd: 'A group of {a} and another group of {b}.',
      ariaSub: 'A group of {a} things with {b} crossed out.',
      /* Socratic hint: one per question type. The generic line
         ("Try again…") was the same for all of them, so it said nothing.
         These say what to look at in this question's picture and never
         give the answer away. */
      socraticChooseOp: '🤔 «{elegida}» is not the right operation. Do the groups join, or does some piece leave?',
      socraticSolveAdd: '🤔 «{elegida}» is not the total. Join the two groups of pieces and count them all.',
      socraticSolveSub: '🤔 «{elegida}» counts pieces that are gone. Count only the ones that are not crossed out.',
      socraticTwoStep: '🤔 «{elegida}» is not what is left at the end. Count after both changes in the problem.'
    },
    problem: {
      garden: 'There are {a} flowers in the garden. You plant {b} more flowers. Then you plant {c} more.',
      stickers2: 'You have {a} stickers. You win {b} stickers. Then you win {c} more.',
      socks: 'There are {a} socks in the drawer. You take out {b} socks. Then you take out {c} more.',
      basket: 'There are {a} apples in the basket. You take {b} apples. Then you take {c} more.',
      bus: 'There are {a} people on the bus. {b} people get on. Then {c} people get off.',
      plate: 'There are {a} biscuits on the plate. You put {b} more biscuits on it. Then you eat {c}.',
      shelf: 'There are {a} books on the shelf. You put {b} more books on it. Then you lend {c}.',
      pond: 'There are {a} fish in the pond. You add {b} more fish. Then {c} are taken away.',
      purse: 'You have {a} coins in your purse. You put in {b} more coins. Then you pay with {c}.',
      case: 'There are {a} pencils in the case. You take out {b} pencils. Then you put {c} pencils in.',
      apples: 'You have {a} apples. You are given {b} more apples.',
      stickers: 'You have {a} stickers. You win {b} more stickers.',
      chairs: 'There are {a} chairs at the table. You bring {b} more chairs.',
      coins: 'You have {a} coins. You find {b} more coins.',
      books: 'There are {a} books on the shelf. You put {b} more books on it.',
      birds: 'There are {a} birds in the tree. {b} birds fly away.',
      cookies: 'There are {a} biscuits on the plate. You eat {b} biscuits.',
      balloons: 'You have {a} balloons. {b} balloons float away.',
      pencils: 'You have {a} pencils. You lend {b} pencils.',
      oranges: 'There are {a} oranges in the bag. You take out {b} oranges.',
      busStop: 'At one stop {a} people are waiting. At the other stop {b} people are waiting.',
      twoPlates: 'On one plate there are {a} eggs. On the other plate there are {b} eggs.',
      bothBoxes: 'In one box there are {a} socks. In the other box there are {b} socks.',
      howManyLeft: 'You buy {a} sweets. You hand out {b} sweets.',
      howManyMore: 'Ana has {a} fish. Luis has {b} fish.',
      missing: 'The puzzle has {a} pieces. You have already put in {b} pieces.'
    },
    ask: {
      garden: 'How many flowers are there now?',
      stickers2: 'How many stickers do you have now?',
      socks: 'How many socks are left in the drawer?',
      basket: 'How many apples are left in the basket?',
      bus: 'How many people are on the bus now?',
      plate: 'How many biscuits are left on the plate?',
      shelf: 'How many books are left on the shelf?',
      pond: 'How many fish are in the pond now?',
      purse: 'How many coins are left in your purse?',
      case: 'How many pencils are in the case now?',
      apples: 'How many apples do you have now?',
      stickers: 'How many stickers do you have now?',
      chairs: 'How many chairs are there now?',
      coins: 'How many coins do you have now?',
      books: 'How many books are there now?',
      birds: 'How many birds are left in the tree?',
      cookies: 'How many biscuits are left on the plate?',
      balloons: 'How many balloons do you have left?',
      pencils: 'How many pencils do you have left?',
      oranges: 'How many oranges are left in the bag?',
      busStop: 'How many people are waiting at the two stops together?',
      twoPlates: 'How many eggs are there on the two plates together?',
      bothBoxes: 'How many socks are there in the two boxes together?',
      howManyLeft: 'How many sweets do you have left?',
      howManyMore: 'How many more fish does Ana have than Luis?',
      missing: 'How many pieces do you still have to put in?'
    },
    transfer: 'It helps you understand a problem before you do the sum.'
  }, 'en');
})();
