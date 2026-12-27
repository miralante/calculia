/* ============================================================
   Calculia — Roman numerals (reasoning: read Roman numerals and apply
   them to recognise centuries and real kings and queens).

   Uses the shared activity flow (assets/js/engine/activity-flow.js, mode
   'options'), in four stages:
     1. explanation: the symbols I, V, X and the pairs IV, IX, VI, XI,
        one slide each, with ← →;
     2. real life: the famous Roman numerals, one at a time, with ← →;
     3. reminder: the value of each letter and the rules of adding and
        subtracting, read once more before the test;
     4. test: one question per slide, with its closing screen.

   This file decides what is asked. The stages are in stages.js, the
   texts in strings.<locale>.js, the data in data.js and the breakdown
   of a numeral in decomposition.js.

   Decisions not to undo without thinking:
   - The levels are the rounds: each finished round goes up one level
     (roundsByActivity), in the order of DATA.levels. The last level is
     the mixed test. This replaces the old groups that chained sub-levels
     and never advanced the level.
   - The wrong options are the pieces of the numeral itself: the decimal
     values of its letters, or its letters when the answer is the Roman
     numeral. The question shows what the numeral is made of.
   - The breakdown of the numeral is shown in the question without its
     total; the total appears when the question is resolved.

   Progress: the old per-level marks (progress.completed) are converted
   once into roundsByActivity, see convertProgress.

   Exposes nothing: the activity is set up with App.activityFlow.setup.
   ============================================================ */
(function () {
  'use strict';

  var M = App.romanNumeralsModel;
  var D = App.RomanDecomposition;
  var S = App.romanNumeralsStages;
  var t = M.t;
  var wrapTrailingRoman = M.wrapTrailingRoman;
  var pickHint = M.pickHint;
  var TOOL_ID = 'roman-numerals';
  /* The activity's key in roundsByActivity (activity-flow.js) and in the achievements. */
  var ACTIVITY_ID = 'numerals';

  /* The old progress kept the rounds of each level in `completed`
     ({ level1: n, … }). completedRounds was never moved by this activity,
     so the level never advanced past the first group. The marks are
     the real history: their sum becomes the rounds of the activity, and
     the old map is dropped. Runs once, when the progress is read. */
  function convertProgress(progress) {
    var legacy = progress.completed;
    if (!legacy || typeof legacy !== 'object') return;
    var rounds = 0;
    Object.keys(legacy).forEach(function (key) {
      if (typeof legacy[key] === 'number') rounds += legacy[key];
    });
    if (rounds > 0 && progress.roundsByActivity[ACTIVITY_ID] === undefined) {
      progress.roundsByActivity[ACTIVITY_ID] = rounds;
    }
    if (progress.completedRounds < rounds) progress.completedRounds = rounds;
    delete progress.completed;
    App.storage.set(TOOL_ID, progress);
  }

  /* The two wrong options of a question, built from the numeral's pieces
     (see the header). For number answers they are the decimal values of
     the numeral's distinct letters; for a Roman answer, two of its
     letters. When the numeral has too few distinct pieces the rest comes
     from {1, 5, 10}, so there are always three different options. */
  function buildDistractors(roman, isRomanAnswer, correctValue) {
    var uniqueLetters = [];
    String(roman).toUpperCase().split('').forEach(function (ch) {
      if (/[IVX]/.test(ch) && uniqueLetters.indexOf(ch) === -1) uniqueLetters.push(ch);
    });
    if (isRomanAnswer) {
      var pool = uniqueLetters.filter(function (ch) { return ch !== correctValue; });
      if (pool.length < 2) {
        ['V', 'X', 'I'].forEach(function (ch) {
          if (pool.length < 2 && ch !== correctValue && pool.indexOf(ch) === -1) pool.push(ch);
        });
      }
      return [
        { value: pool[0], kind: 'no' },
        { value: pool[1], kind: 'inf' }
      ];
    }
    var poolValues = uniqueLetters.map(function (ch) { return ROMAN_VALUES[ch]; })
      .filter(function (v) { return v !== correctValue; });
    if (poolValues.length < 2) {
      [1, 5, 10].forEach(function (v) {
        if (poolValues.length < 2 && v !== correctValue && poolValues.indexOf(v) === -1) poolValues.push(v);
      });
    }
    return [
      { value: poolValues[0], kind: 'no' },
      { value: poolValues[1], kind: 'inf' }
    ];
  }

  /* The content of one question, from one entry of the round (an item
     and the way it is asked). The mode decides what is shown and what
     is the answer:
     - romanToNumber   shows the Roman numeral, asks its number;
     - centuryToNumber shows "Siglo XX", asks the century's number;
     - numberToRoman   shows the number, asks the Roman numeral;
     - monarchToNumber shows the name of a monarch, asks the number in it. */
  function quizOf(entry) {
    var mode = entry.mode;
    var item = entry.item;
    var shown, question, correctValue, context = '';
    var hintRoman = item.roman || M.romanFor(item.n);
    var decoRoman = hintRoman;
    var isRomanAnswer = false;
    if (mode === 'romanToNumber') {
      shown = item.roman;
      question = t('whichNumber');
      correctValue = item.n;
    } else if (mode === 'centuryToNumber') {
      /* Centuries are written in Roman numerals in real life, so a
         century is never shown with its decimal number. */
      shown = t('centuryRomanLabel', { roman: item.roman });
      question = t('whichCenturyNumber');
      correctValue = item.n;
      context = M.realContext('centuryContext.' + item.n);
    } else if (mode === 'numberToRoman') {
      shown = String(item.n);
      question = t('whichRoman');
      correctValue = item.roman;
      decoRoman = '';
      isRomanAnswer = true;
    } else {
      shown = item.name;
      question = t('whichMonarchNumber');
      correctValue = item.n;
      context = M.realContext('monarchContext.' + item.id);
    }
    var romanForDistractors = isRomanAnswer ? correctValue : (item.roman || M.romanFor(item.n));
    var distractors = buildDistractors(romanForDistractors, isRomanAnswer, correctValue);
    var options = App.utils.shuffle([{ value: correctValue, kind: 'correct' }].concat(distractors));
    return {
      shown: shown, question: question, correctValue: correctValue,
      options: options, context: context,
      hintRoman: hintRoman, decoRoman: decoRoman, mode: mode, item: item
    };
  }

  /* One question of the flow: the prompt, the picture (the numeral in
     large, its context and its breakdown without the total), the
     options, the hint, and the explanation (its formula, and the
     breakdown with the total). The audio reads the prompt, except for
     the Roman answer, where the prompt is a number that would give the
     answer away. */
  function makeQuestion(entry) {
    var quiz = quizOf(entry);
    var explained = quiz.decoRoman || (typeof quiz.correctValue === 'string' ? quiz.correctValue : '');
    var question = {
      prompt: quiz.question,
      visual: '<div class="quiz-card">' +
        '<div class="quiz-shown" role="img" aria-label="' + quiz.shown + '">' + wrapTrailingRoman(quiz.shown) + '</div>' +
        (quiz.context ? '<p class="context-text">' + quiz.context + '</p>' : '') +
        D.decompositionHtml(quiz.decoRoman, false) +
        '</div>',
      hint: function (chosen) { return pickHint(quiz.hintRoman, chosen); },
      options: quiz.options.map(function (opt) {
        return { html: String(opt.value), aria: String(opt.value), correct: opt.kind === 'correct' };
      }),
      explanationHtml: D.decompositionFormula(DATA.decompose(explained)),
      explanationVisual: D.decompositionHtml(explained, true)
    };
    if (quiz.mode !== 'numberToRoman') question.speak = M.speakForQuiz(entry);
    return question;
  }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    testVisuals: true,
    prepareProgress: convertProgress,
    /* One activity with its six levels: the flow picks the level from the
       rounds done (levelOf), so the menu is not shown. */
    activities: [{
      id: ACTIVITY_ID,
      picto: '🏛️',
      name: function () { return t('title'); },
      detail: function () { return t('instruction'); },
      levels: DATA.levels
    }],
    introCard: function () { return { title: t('introTitle'), text: t('introText') }; },
    intro: S.intro(),
    introCopy: function () { return { title: null, text: null }; },
    visualHtml: function (key) { return S.symbolHtml(key); },
    real: S.real(),
    realTitle: function () { return t('introFamousTitle'); },
    realText: function () { return null; },
    realContinueKey: 'famousNext',
    realVisualHtml: function (item) { return S.famousHtml(item); },
    reminder: {
      title: function () { return t('referenceTitle'); },
      html: function () { return S.reminderHtml(); },
      next: function () { return t('referenceNext'); }
    },
    buildRound: function (def, level) { return M.itemsForLevel(level); },
    makeQuestion: makeQuestion
  });
})();
