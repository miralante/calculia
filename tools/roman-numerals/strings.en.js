/* ============================================================
   Calculia — Roman Numerals texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded from index.html according to App.i18n.locale().
   ============================================================
   Flow (assets/js/activity-flow.js, 'options' mode): the explanation
   (introCard and the symbols), the real-life examples (the famous
   Roman numerals), the reminder (the I/V/X table and the rules) and the
   test (one question per slide). The keys ui.hintPrefix, ui.wrongPrefix
   and ui.rightPrefix replace the engine's default texts for hints and
   explanations.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    "title": "🏛️ Roman Numerals",
    "instruction": "Learn Roman numerals and use them to recognize centuries.",

    /* ---------- Explanation ---------- */
    "introTitle": "What Roman numerals are",
    "introText": "An ancient system that is still used on clocks and monuments.",

    /* ---------- Real life: famous Roman numerals ---------- */
    "introFamousTitle": "A famous Roman numeral",
    "famousNext": "Learn the rule →",

    /* ---------- Reminder (the value of each letter) ---------- */
    "referenceTitle": "Remember the value of each letter",
    "referenceText": "Before a bigger one, subtract. After, add.",
    "referenceNext": "Start practising →",
    "symbol{I}": "I is worth 1",
    "symbol{V}": "V is worth 5",
    "symbol{X}": "X is worth 10",
    "ruleSubtract": "If a smaller letter comes BEFORE a larger one, it subtracts:",
    "ruleAdd": "If it comes AFTER, it adds:",

    /* ---------- Questions ---------- */
    "whichNumber": "What number is this?",
    "whichCenturyNumber": "Which century is this?",
    "whichRoman": "What is the Roman numeral for this?",
    "whichMonarchNumber": "What number is in their name?",
    "centuryRomanLabel": "Century {roman}",

    /* The flow's texts for each answer: the hint after the first miss,
       the explanation after the second, and the confirmation of a right one. */
    "ui": {
      "hintPrefix": "🤔 Hint: ",
      "wrongPrefix": "❌ That's not it. Look at the colors: ",
      "rightPrefix": "✅ Correct! "
    },

    /* Socratic hints by letter: they guide the mechanics instead of repeating the number. */
    "pistaI":  "«{elegida}» is not the amount: how many I letters do you see? How much is each I worth?",
    "pistaV":  "«{elegida}» does not match: is there a V? How much is it worth?",
    "pistaX":  "«{elegida}» does not match: is there an X? How much is it worth?",
    "pistaIV": "«{elegida}» is not the reading: an I sits BEFORE a V. Does it add or subtract?",
    "pistaIX": "«{elegida}» is not the reading: an I sits BEFORE an X. Does it add or subtract?",
    "pistaXI": "«{elegida}» does not add up: an X with an I after it. How much is 10 + 1?",
    "pistaGeneral": "«{elegida}» is not the reading: count letter by letter. Which add and which subtract?",

    /* Symbols of the explanation: each letter with its role and an example.
       Letter mentions use the {I}, {V}, {X} markers; app.js replaces them with
       coloured spans (blue, green, orange), and the I that subtracts in IV and
       IX is red. */
    "carousel": {
      "i": { "label": "I", "caption": "{I} is worth {i}." },
      "v": { "label": "V", "caption": "{V} is worth {v}." },
      "x": { "label": "X", "caption": "{X} is worth {x}." },
      "iv": { "label": "IV", "caption": "If {I} comes before, it subtracts: {v} − {i} = {i4}." },
      "ix": { "label": "IX", "caption": "If {I} comes before, it subtracts: {x} − {i} = {i9}." },
      "vi": { "label": "VI", "caption": "If {I} comes after, it adds: {v} + {i} = {i6}." },
      "xi": { "label": "XI", "caption": "If {I} comes after, it adds: {x} + {i} = {i11}." }
    },

    /* Famous Roman numerals. Each phrase ends in ":"; the coloured formula
       ("10+10=20, 20+1=21") is generated in stages.js from the Roman numeral. */
    "famous": {
      "century19": "In the 19th century the telephone was invented:",
      "century20": "The 20th century, when people landed on the Moon:",
      "century21": "The century we live in:",
      "clock11": "On many clocks, 11 o'clock is marked:",
      "clock12": "On many clocks, 12 o'clock is marked:",
      "carlos3": "King of the United Kingdom. The three {I}'s add up:",
      "isabel2": "Queen of the United Kingdom. The two {I}'s add up:",
      "felipe6": "King of Spain since 2014. The {I} adds:",
      "henry8": "King of England. The {I}'s add up:"
    },

    /* Ordinals for centuries and monarchs (the question's audio uses these
       instead of reading the letters, which would say "vee-eye"). */
    "ordinales": {
      "1": "first",    "2": "second",   "3": "third",    "4": "fourth",
      "5": "fifth",    "6": "sixth",    "7": "seventh",  "8": "eighth",
      "9": "ninth",    "10": "tenth",   "11": "eleventh","12": "twelfth",
      "13": "thirteenth",  "14": "fourteenth", "15": "fifteenth",
      "16": "sixteenth",   "17": "seventeenth","18": "eighteenth",
      "19": "nineteenth",  "20": "twentieth",  "21": "twenty-first"
    },
    /* Cardinals 1-21 for the numberToRoman mode: the question shows a decimal
       number and the audio says it as a cardinal ("nineteen"). */
    "cardinales": {
      "1": "one",     "2": "two",      "3": "three",    "4": "four",
      "5": "five",    "6": "six",      "7": "seven",    "8": "eight",
      "9": "nine",    "10": "ten",     "11": "eleven",  "12": "twelve",
      "13": "thirteen", "14": "fourteen", "15": "fifteen","16": "sixteen",
      "17": "seventeen", "18": "eighteen", "19": "nineteen",
      "20": "twenty",   "21": "twenty-one"
    },

    /* Context by century and by monarch (text shown with the question). */
    "centuryContext": {
      "5":  "In the 5th century, the Western Roman Empire fell.",
      "15": "In the 15th century, Christopher Columbus reached America.",
      "18": "In the 18th century, the Industrial Revolution began.",
      "19": "In the 19th century, Queen Victoria ruled the United Kingdom.",
      "20": "In the 20th century, people first walked on the Moon.",
      "21": "The 21st century is the century we live in now. It began in the year 2001."
    },
    "monarchContext": {
      "m1": "Elizabeth I was Queen of England in the 16th century.",
      "m2": "Elizabeth II was Queen of the United Kingdom for over 70 years.",
      "m3": "Richard III was King of England in the 15th century.",
      "m4": "Henry IV was King of England in the 15th century.",
      "m5": "Henry V was King of England. He won the Battle of Agincourt.",
      "m6": "George VI was King of the United Kingdom during the Second World War.",
      "m7": "Edward VII was King of the United Kingdom in the early 20th century.",
      "m8": "Henry VIII was King of England in the 16th century."
    }
  }, 'en');
})();
