/* ============================================================
   Calculia — Múltiplos
   Two stages: the explanation, then the test (mode 'options', one question
   per screen, ten in all). Each question gives four numbers: one of them is a
   multiple of the number d of the question, the other three are not. The
   first right answer is a star. The stages and the screens are built by
   assets/js/activity-flow.js; this file has the drawing of the explanation
   and the questions. The texts are in strings.<locale>.js and the slides and
   the numbers in data.js.
   ============================================================ */
(function () {
  'use strict';

  var fill = App.utils.fill;
  var shuffled = App.utils.shuffle;
  function t(key) { return App.i18n.t(key); }

  /* Every test has ten questions (diseno.md §14). */
  var ROUND = 10;

  /* ---- Drawing: no pictures. The concept is written, and the multiple is marked.
     Each line is a multiplication «5 × 2 = 10»; the product, which is the multiple,
     is highlighted and tagged «múltiplo de 5». */
  function rowHtml(each, k) {
    return '<div class="mul-row"><span class="mul-label">' + each + ' × ' + k + ' = </span>' +
      '<span class="mul-hit">' + (each * k) + '</span>' +
      '<span class="mul-tag">' + fill(t('ui.multipleTag'), { d: each }) + '</span></div>';
  }
  function timesHtml(each, count) {
    var html = '<div class="mul-ladder">';
    for (var k = 1; k <= count; k += 1) html += rowHtml(each, k);
    return html + '</div>';
  }
  /* The definition slide: one multiplication, the multiple marked. */
  function visualHtml(spec) {
    if (spec.kind === 'example') return '<div class="mul-ladder">' + rowHtml(spec.each, spec.k) + '</div>';
    return timesHtml(spec.each, spec.count);
  }

  /* ---- The test: ten questions, one multiple of d in each -------------------
     d is a number from DATA.numbers, other than 1 (every number is a multiple of 1).
     The right answer is d × k, with k from 2 to 9. The three wrong answers are
     numbers from 2 to 90 that are not multiples of d. */
  var round = null;

  /* One question of the round: its number d, the multiple, and three numbers that are not multiples. */
  function drawQuestion() {
    var d = shuffled(DATA.numbers.filter(function (x) { return x > 1; }))[0];
    var k = 2 + Math.floor(Math.random() * 8);
    var others = [];
    for (var x = 2; x <= 90; x += 1) if (x % d !== 0) others.push(x);
    return { d: d, k: k, m: d * k, wrong: shuffled(others).slice(0, 3) };
  }

  /* The round: ten questions, drawn when the test starts. */
  function buildRound() {
    round = [];
    for (var i = 0; i < ROUND; i += 1) round.push(drawQuestion());
    return round.map(function () { return 'multiple'; });
  }

  /* One question: the number d, the four numbers as answers. The hint says how to check;
     the explanation gives the multiplication that makes the right answer a multiple. */
  function makeQuestion(type, index) {
    var q = round[index];
    return {
      prompt: fill(t('quiz.ask'), { d: q.d }),
      hint: fill(t('quiz.hint'), { d: q.d }),
      explanation: fill(t('quiz.right'), { m: q.m, d: q.d, k: q.k }),
      options: [q.m].concat(q.wrong).map(function (n) {
        return {
          html: String(n),
          aria: fill(t('quiz.optionAria'), { b: n }),
          correct: n === q.m
        };
      })
    };
  }

  App.activityFlow.setup({
    toolId: 'multiples',
    test: 'options',
    socratic: true,
    pairedTest: true,
    intro: DATA.intro,
    real: [],
    skipReal: true,
    visualHtml: visualHtml,
    buildRound: buildRound,
    makeQuestion: makeQuestion
  });
})();
