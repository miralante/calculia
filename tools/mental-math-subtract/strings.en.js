/* ============================================================
   Calculia — Mental Math texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      restar: {
        "heading": "Before we play, look at how to subtract in your head.",
        "slides": [
          {
            "title": "Take away in parts",
            "text": "First take away the tens. Then take away the units."
          },
          {
            "title": "If it does not fit, borrow",
            "text": "If the units do not fit, take one ten and use it as ten units."
          }
        ],
        "real": {
          "title": "Subtracting in your life",
          "items": [
            {
              "icon": "🛒",
              "text": "You have 50 euros and spend 12: 50 minus 10 is 40, minus 2 is 38."
            },
            {
              "icon": "🚌",
              "text": "There are 30 minutes left and 7 pass: 30 minus 7 is 23."
            },
            {
              "icon": "📚",
              "text": "You have 42 sheets and give 15: 42 minus 10 is 32, minus 5 is 27."
            }
          ]
        }
      }
    },
    hubTitle: 'Subtraction and Mental Math',
    leyendaUnidadesTxt: 'ones',
    leyendaDecenasTxt: 'tens',
    leyendaCentenasTxt: 'hundreds',
    activity: {
      anchors: { name: 'Add and take away 1, 5 and 10', detail: 'Start with the easiest.', instruction: 'Look at the picture. A bar is 10. A loose dot is 1.' },
      restar: { name: 'Subtract', detail: 'Take away and count what is left.', instruction: 'Subtracting is taking away. Count the dots that do not have a cross.' },
      cabeza: { name: 'Mental math', detail: 'Calculate without paper.', instruction: 'Think of the result in your head. Look at the digit that changes.' },
      groups: { name: 'Count in groups', detail: 'Tens, hundreds, thousands and dozens.', instruction: 'Look at the group and say how many there are.' }
    },

    /* ============================================================
       The "groups" practice — the learning walkthrough
       Used to live in Quantities. Follows the roman-numerals method:
       carousel, real-life examples, colour reminder, chained steps.
       ============================================================ */

    /* ---------- The groups ----------
       FLAT keys inside 'group': app.js builds them as
       'group.' + id + 'Name', so one more level of nesting would
       break resolution at runtime without check.js noticing. Per group:
       Name = singular ("a dozen"), Label = carries its {n}
       ("2 dozens"), Plural = bare plural ("dozens"), and
       Caption = one easy sentence about that group.
       Colour never travels alone: the name is always written. */
    group: {
      unitName: 'unit',
      unitLabel: '{n} units',
      unitPlural: 'units',
      unitCaption: 'One single thing. It is the smallest group.',

      tenName: 'ten',
      tenLabel: '{n} tens',
      tenPlural: 'tens',
      tenCaption: 'Ten things together. A ten is ten.',

      hundredName: 'hundred',
      hundredLabel: '{n} hundreds',
      hundredPlural: 'hundreds',
      hundredCaption: 'A hundred things. A hundred is one hundred.',

      thousandName: 'thousand',
      thousandLabel: '{n} thousands',
      thousandPlural: 'thousands',
      thousandCaption: 'A thousand things. A thousand is one thousand.',

      halfDozenName: 'half dozen',
      halfDozenLabel: '{n} half dozens',
      halfDozenPlural: 'half dozens',
      halfDozenCaption: 'Six things. It is half of a dozen.',

      dozenName: 'dozen',
      dozenLabel: '{n} dozens',
      dozenPlural: 'dozens',
      dozenCaption: 'Twelve things. Careful: a dozen is not ten.'
    },

    /* ---------- The game ---------- */
    qHowMany: 'How many things are there?',
    qWhichGroup: 'Which group is it counted in?',
    qDigitValue: 'What is the {digit} in the {plural} worth?',

    gen: {
      anchorAddPrompt: 'How much is {a} + {step}?',
      anchorSubtractPrompt: 'How much is {a} − {step}?',
      anchorHintOne: 'Adding 1 is the next number. Taking away 1 is the one before.',
      anchorHintFive: '5 is half a bar. Count the dots in fives.',
      anchorHintTen: 'A whole bar is 10. Only the tens change.',
      placeValueAddPrompt: 'How much is {a} + {b}?',
      placeValueAddHint: 'Put the bars and the loose dots together. The tens do not change.',
      placeValueSubtractPrompt: 'How much is {a} − {b}?',
      placeValueSubtractHint: 'Take the loose dots away. Only the bars are left.',
      carryAddPrompt: 'How much is {a} + {b}?',
      carryAddHint: 'Count the loose dots. If they reach 10, they form a new bar.',
      borrowSubtractPrompt: 'How much is {a} − {b}?',
      borrowSubtractHint: "There aren't enough loose dots. Break a bar into 10 dots and take away {b}.",
      restarEnunciado: 'How much is {a} − {b}?',
      subtractPrompt: 'How much is {a} − {b}?',
      restarPista: 'Take {b} away. Count the dots that are left.',
      subtractHint: 'Take {b} away. Count the dots that are left.',
      doblesEnunciado: 'How much is {a} + {a}?',
      doublesPrompt: 'How much is {a} + {a}?',
      doblesPista: 'The two numbers are the same. It is a double.',
      doublesHint: 'The two numbers are the same. It is a double.',
      pistaDecenas: 'Only the green digit changes: the tens.',
      tensHint: 'Only the green digit changes: the tens.',
      hintDecenas: 'Only the green digit changes: the tens.',
      pistaCentenas: 'Only the purple digit changes: the hundreds.',
      hundredsHint: 'Only the purple digit changes: the hundreds.',
      hintCentenas: 'Only the purple digit changes: the hundreds.',
      pistaMiles: 'Only the thousands digit changes.',
      thousandsHint: 'Only the thousands digit changes.',
      hintMiles: 'Only the thousands digit changes.',
      sumaGrandeEnunciado: 'How much is {n} + {suma}?',
      bigAddPrompt: 'How much is {n} + {suma}?',
      restaGrandeEnunciado: 'How much is {n} − {resta}?',
      bigSubtractPrompt: 'How much is {n} − {resta}?',
      multiplicaGrandeEnunciado: 'How much is {n} × {factor}?',
      bigMultiplyPrompt: 'How much is {n} × {factor}?',
      multiplicaGrandePista: 'Add {ceros} at the end of {n}.',
      bigMultiplyHint: 'Add {ceros} at the end of {n}.',
      oneZero: 'one zero',
      twoZeros: 'two zeros',
      /* Socratic hint: one per question type. The generic line
         ("Try again…") was the same for all of them, so it said nothing.
         These say what to look at in the picture or the sum for this
         question and never give the answer away. */
      socraticAnchor: '🤔 {elegida} does not count what moves well. Look at the bar of ten and count.',
      socraticPlaceAdd: '🤔 {elegida} does not place the tens well. The loose ones go at the end of the bar.',
      socraticPlaceSub: '🤔 {elegida} is not what is left of the ten. Take away the loose units that go. What is left is the ten.',
      socraticCarry: '🤔 {elegida} does not count the loose ones well. Ten loose ones make a new bar.',
      socraticBorrow: '🤔 {elegida} does not come from the broken bar. Break the bar into ten loose ones and take from them.',
      socraticRestar: '🤔 {elegida} is not what is left. What is not crossed out is the answer.',
      socraticDoubles: '🤔 {elegida} does not add the two groups. They are equal: put them together and count.',
      socraticSumLarge: '🤔 {elegida} changes more digits than it should. Only the purple digit changes.',
      socraticSubtractLarge: '🤔 {elegida} takes down more digits than it should. Only the purple digit goes down.',
      socraticMultiplyLarge: '🤔 {elegida} changes too many digits. When you multiply, only the purple one and the zeros change.'
    },
  }, 'en');
})();
