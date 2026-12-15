/* ============================================================
   Calculia — Divisores
   Two stages: the explanation, then the test (mode 'options', one question
   per screen, ten in all). Each question gives a starting number from
   DATA.starts and four numbers from 1 to 9: one divides it exactly, the other
   three do not. The first right answer is a star. The stages and the screens
   are built by assets/js/activity-flow.js; this file has the drawing of the
   explanation and the questions. The texts are in strings.<locale>.js and the
   slides and the numbers in data.js.
   ============================================================ */
(function () {
  'use strict';

  var fill = App.utils.fill;
  var shuffled = App.utils.shuffle;
  function t(key) { return App.i18n.t(key); }

  /* Every test has ten questions (diseno.md §14). */
  var ROUND = 10;

  /* ---- Drawing: no pictures. The point is whether the division is whole («entera») or not.
     Each line is a division n ÷ k. If nothing is left over, the line is marked «división
     entera»; if something is left over, it is marked with the remainder. */
  /* n ÷ k, with the quotient and, when it is not exact, what is left over. */
  function divisionText(n, k) {
    var q = Math.floor(n / k);
    var r = n % k;
    if (r === 0) return fill(t('ui.divide'), { n: n, k: k, q: q });
    return fill(t('ui.divideRest'), { n: n, k: k, q: q, r: r });
  }
  /* One division as a line: the expression, and the tag that says whether it is whole. */
  function divisionLineHtml(n, k) {
    var r = n % k;
    var tag = r === 0
      ? '<span class="div-tag div-exact-tag">' + t('ui.exactTag') + '</span>'
      : '<span class="div-tag div-rest-tag">' + fill(t('ui.restTag'), { r: r }) + '</span>';
    return '<div class="div-row"><span class="div-label">' + divisionText(n, k) + '</span>' + tag + '</div>';
  }
  /* The divisions of n by 1 to `count`, one per line, as text. */
  function divideHtml(n, count) {
    var html = '<div class="div-ladder">';
    for (var k = 1; k <= count; k += 1) html += divisionLineHtml(n, k);
    return html + '</div>';
  }
  function visualHtml(spec) {
    return divideHtml(spec.each, spec.count);
  }

  /* ---- The test: ten questions, one divisor of a starting number in each -------
     The starting number a comes from DATA.starts. The right answer is a divisor of a
     from DATA.numbers, other than 1 and than a itself. The three wrong answers are
     numbers from DATA.numbers that do not divide a. Numbers 1 are left out: every
     number divides by 1, so it would be right in every question. */
  var round = null;

  function divides(a, b) { return a % b === 0; }

  /* One question of the round: a starting number, its right divisor, and three that are not. */
  function drawQuestion() {
    var a = DATA.starts[Math.floor(Math.random() * DATA.starts.length)];
    var divisors = DATA.numbers.filter(function (b) { return b > 1 && b < a && divides(a, b); });
    var others = DATA.numbers.filter(function (b) { return b > 1 && !divides(a, b); });
    return { a: a, right: shuffled(divisors)[0], wrong: shuffled(others).slice(0, 3) };
  }

  /* The round: ten questions, drawn when the test starts. */
  function buildRound() {
    round = [];
    for (var i = 0; i < ROUND; i += 1) round.push(drawQuestion());
    return round.map(function () { return 'divisor'; });
  }

  /* One question: the starting number, the four numbers as answers. The hint says how to
     check; the explanation gives the division that is exact. */
  function makeQuestion(type, index) {
    var q = round[index];
    return {
      prompt: fill(t('quiz.ask'), { a: q.a }),
      hint: fill(t('quiz.hint'), { a: q.a }),
      explanation: fill(t('quiz.right'), { a: q.a, b: q.right, q: q.a / q.right }),
      options: [q.right].concat(q.wrong).map(function (b) {
        return {
          html: String(b),
          aria: fill(t('quiz.optionAria'), { a: q.a, b: b }),
          correct: b === q.right
        };
      })
    };
  }

  App.activityFlow.setup({
    toolId: 'divisors',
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
