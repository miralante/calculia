/* ============================================================
   Calculia — Measures texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   The questions for each measure (length, weight, capacity) are NOT
   here: they live in data.js, because each one carries its own correct
   answer and its two hand-written wrong answers.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      escalera: {
        "heading": "Before we play, look at how to move from one unit to another.",
        "slides": [
          {
            "title": "Each step is 10",
            "text": "One metre is 10 decimetres. One decimetre is 10 centimetres."
          },
          {
            "title": "Go up or down the ladder",
            "text": "If you go down one step, multiply by 10. If you go up, divide by 10."
          }
        ],
        "real": {
          "title": "Steps in your life",
          "items": [
            {
              "icon": "📏",
              "text": "A metre of cloth can be cut into ten pieces of 10 centimetres."
            },
            {
              "icon": "🧃",
              "text": "One litre is ten decilitres."
            },
            {
              "icon": "🏃",
              "text": "A one-kilometre run is a thousand metres."
            }
          ]
        }
      }
    },
    hubTitle: 'Measures and scales',
    title: '📏 Measures',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    /* The name of each rung of the ladder. The key is the symbol,
       which is notation and lives in data.js */
    unit: {
      'km': 'kilometer',
      'hm': 'hectometer',
      'dam': 'decameter',
      'm': 'meter',
      'dm': 'decimeter',
      'cm': 'centimeter',
      'mm': 'millimeter',
      'kg': 'kilogram',
      'hg': 'hectogram',
      'dag': 'decagram',
      'g': 'gram',
      'dg': 'decigram',
      'cg': 'centigram',
      'mg': 'milligram',
      'kl': 'kiloliter',
      'hl': 'hectoliter',
      'dal': 'decaliter',
      'l': 'liter',
      'dl': 'deciliter',
      'cl': 'centiliter',
      'ml': 'milliliter'
    },
    /* In the plural, for when the question talks about several. Spelled out
       rather than built in code, so another language can differ */
    unitPlural: {
      'km': 'kilometers',
      'hm': 'hectometers',
      'dam': 'decameters',
      'm': 'meters',
      'dm': 'decimeters',
      'cm': 'centimeters',
      'mm': 'millimeters',
      'kg': 'kilograms',
      'hg': 'hectograms',
      'dag': 'decagrams',
      'g': 'grams',
      'dg': 'decigrams',
      'cg': 'centigrams',
      'mg': 'milligrams',
      'kl': 'kiloliters',
      'hl': 'hectoliters',
      'dal': 'decaliters',
      'l': 'liters',
      'dl': 'deciliters',
      'cl': 'centiliters',
      'ml': 'milliliters'
    },
    activity: {
      medidas: { name: 'Measures', detail: 'Metres, kilos and litres.', instruction: 'Think how long, how heavy or how much it holds. Tap the answer.' },
      escalera: { name: 'The ladder', detail: 'Each step, times 10.', instruction: 'Units are on a staircase. The top step is the biggest. Each step is worth ten times the one below.' }
    },
    level: {
      es3: 'Change the unit',
      me1: 'Length: metres',
      me2: 'Weight: kilos',
      me3: 'Capacity: litres',
      es1: 'How many rungs?',
      es2: 'Times what?',
    },
    gen: {
      timesTen: '×10',
      stepsApart: 'From the {big} down to the {small}, how many rungs is it?',
      stepsHint: 'Count the jumps between one rung and the next, not the rungs.',
      ladderAria: 'A ladder of units, with the {big} and the {small} marked.',
      stepFactor: 'How many {small} fit in 1 {big}?',
      factorHint: 'Every rung you go down is one more ×10.',
      ladderConvert: '{n} {big}, how many {small} is that?',
      convertHint: 'Go down the rungs one at a time, multiplying by 10 each time.',
      /* The line that shows up when an answer is wrong. One per question
         type, and each one says what to look at on the ladder or in the
         picture in front of you: the single old sentence ("Try again.
         Think calmly.") was the same for all of them. They give the
         strategy, never the answer. */
      socraticSteps: '🤔 «{elegida}» is not the number of gaps. Count the ones between the two steps marked.',
      socraticFactor: '🤔 «{elegida}» is not how many times you go down. Look at the two steps marked.',
      socraticConvert: '🤔 «{elegida}» does not respect the size of the steps. Each one is worth ten times the one below.',
      socraticMeasures: '🤔 «{elegida}» is not the unit they ask for. Read the question again.'
    },
    transfer: 'It helps you shop by weight and understand recipes. It also helps you change from one unit to another.'
  }, 'en');
})();
