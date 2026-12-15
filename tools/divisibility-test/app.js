/* ============================================================
   Calculia — Divisibilidad
   Two stages, one after the other, never side by side: 1. the explanation
   (slides: the text on the left, and on the right a frame the child looks at:
   balls put in groups, a calculator's result with or without decimals, the
   digits added), 2. the test (mode 'options', one question per screen, ten in
   all). Each question asks which of four two-digit numbers divides exactly by
   the divisor d of the question (2, 3, 5 or 10). The hint is the rule of d;
   the explanation shows the rule and the division of the right number.
   The stages and the screens are built by assets/js/activity-flow.js (mode
   'options', skipReal, pairedTest); this file has the drawings and the
   questions. Texts are in strings.<locale>.js, the slides and the divisors in
   data.js.
   ============================================================ */
(function () {
  'use strict';

  var fill = App.utils.fill;
  var shuffled = App.utils.shuffle;
  function t(key) { return App.i18n.t(key); }

  /* Every test has ten questions (diseno.md §14). */
  var ROUND = 10;

  function digitSum(n) {
    return String(n).split('').reduce(function (sum, digit) { return sum + Number(digit); }, 0);
  }

  /* ---- Frames: the drawing beside each explanation slide. Text and dots only, no pictures. ---- */

  /* One division n ÷ d as a line: the expression, and a tag that says whether it comes out exact. */
  function divisionLineHtml(n, d) {
    var q = Math.floor(n / d);
    var r = n % d;
    var expr = r
      ? fill(t('ui.lineRest'), { n: n, d: d, q: q, r: r })
      : fill(t('ui.lineExact'), { n: n, d: d, q: q });
    var tag = r
      ? '<span class="div-tag div-rest-tag">' + fill(t('ui.restTag'), { r: r }) + '</span>'
      : '<span class="div-tag div-exact-tag">' + t('ui.exactTag') + '</span>';
    return '<div class="div-row"><span class="div-label">' + expr + '</span>' + tag + '</div>';
  }

  /* The digits frame: the digits of n written with their sum, then the sum divided by 3. */
  function sumFrameHtml(f) {
    var digits = String(f.n).split('');
    var s = digitSum(f.n);
    return '<div class="ops-div">' +
      '<p class="ops-story">' + fill(t('ui.digitsInstruction'), { n: f.n }) + '</p>' +
      '<div class="div-ladder">' +
        '<div class="div-row"><span class="div-label">' + fill(t('ui.digitsResult'), { parts: digits.join(' + '), s: s }) + '</span></div>' +
        divisionLineHtml(s, 3) +
      '</div>' +
      '</div>';
  }

  /* `count` balls in a row. Each ball is a dot; the text beside the group says what it is. */
  function ballRowHtml(count, extraClass) {
    var html = '<span class="ball-row' + (extraClass ? ' ' + extraClass : '') + '">';
    for (var i = 0; i < count; i += 1) html += '<span class="ball-dot" aria-hidden="true"></span>';
    return html + '</span>';
  }

  /* n balls put in groups of d, drawn. Each full group is a box with its tick; the balls left
     over sit outside, in a dashed box with the number left. The two cases read apart by their
     shape and their words, not by colour alone. */
  function ballsFrameHtml(f) {
    var n = f.n;
    var d = f.d;
    var q = Math.floor(n / d);
    var r = n % d;
    var groups = '';
    for (var g = 0; g < q; g += 1) {
      groups += '<span class="ball-group is-full">' + ballRowHtml(d, '') +
        '<span class="ball-group-tag">' + t('ui.groupFull') + '</span></span>';
    }
    var rest = r
      ? '<span class="ball-group is-rest">' + ballRowHtml(r, 'is-rest') +
        '<span class="ball-group-tag">' + fill(t('ui.ballsLeft'), { r: r }) + '</span></span>'
      : '';
    return '<div class="ops-div ball-frame">' +
      '<p class="ops-story">' + fill(t('ui.ballsInstruction'), { n: n, d: d }) + '</p>' +
      '<div class="ball-groups">' + groups + rest + '</div>' +
      '<div class="div-ladder">' + divisionLineHtml(n, d) + '</div>' +
      '</div>';
  }

  /* One division as a calculator shows it: the expression, the screen with the result, and a tag.
     A whole result has no decimals and the division is exact; otherwise the screen shows decimals. */
  function calcLineHtml(n, d) {
    var exact = n % d === 0;
    var shown = exact ? String(n / d) : (n / d).toFixed(6).replace(/\.?0+$/, '');
    shown = shown.replace('.', t('ui.decimalSep'));
    var tag = exact
      ? '<span class="div-tag div-exact-tag">' + t('ui.calcNoDecimals') + '</span>'
      : '<span class="div-tag div-rest-tag">' + t('ui.calcHasDecimals') + '</span>';
    return '<div class="calc-line">' +
      '<span class="calc-expr">' + fill(t('ui.calcSum'), { n: n, d: d }) + '</span>' +
      '<span class="calc-screen">' + shown + '</span>' + tag + '</div>';
  }
  function calcFrameHtml(f) {
    return '<div class="ops-div calc-frame">' +
      f.pairs.map(function (p) { return calcLineHtml(p[0], p[1]); }).join('') + '</div>';
  }

  /* ---- The test: ten questions, the rule of each divisor in turn ---------
     The divisors of DATA.divisors take turns, so each rule comes up in the round. The
     right answer is a two-digit multiple of d; the three wrong ones are two-digit numbers
     that d does not divide. The numbers have two digits so the rule for 3 can add them. */
  var round = null;

  /* The two-digit numbers that d divides (right) and the ones it does not (wrong). */
  function drawQuestion(d) {
    var divisible = [];
    var others = [];
    for (var n = 10; n <= 99; n += 1) {
      if (n % d === 0) divisible.push(n);
      else others.push(n);
    }
    return { d: d, right: shuffled(divisible)[0], wrong: shuffled(others).slice(0, 3) };
  }

  /* The round: ten questions, drawn when the test starts. */
  function buildRound() {
    round = [];
    for (var i = 0; i < ROUND; i += 1) round.push(drawQuestion(DATA.divisors[i % DATA.divisors.length]));
    return round.map(function () { return 'divisible'; });
  }

  /* The rule of d for the number n, and the division that shows it: the explanation of a question.
     The rule is the one of the hint; the division says whether nothing is left over. */
  function ruleHtml(n, d) {
    var q = Math.floor(n / d);
    var r = n % d;
    var rule;
    if (d === 3) {
      var s = digitSum(n);
      var sumValues = { n: n, a: Math.floor(n / 10), b: n % 10, s: s, q3: Math.floor(s / 3), r: s % 3 };
      rule = fill(t('q.rule.sumExplain'), sumValues) + ' ' + fill(t(s % 3 ? 'q.rule.div3No' : 'q.rule.div3Yes'), sumValues);
    } else {
      var c = n % 10;
      var ok = d === 2 ? c % 2 === 0 : (d === 5 ? c === 0 || c === 5 : c === 0);
      rule = fill(t('q.rule.check.' + d + (ok ? '.yes' : '.no')), { c: c });
    }
    return '<p class="ops-story">' + rule + '</p>' +
      '<p class="ops-expr ops-div-result">' + fill(t(r ? 'q.yesno.no' : 'q.yesno.yes'), { n: n, d: d, q: q, r: r }) + '</p>';
  }

  /* One question: the divisor in the prompt, the four numbers as answers. The hint is the rule
     of d; the explanation is the rule applied to the right number. */
  function makeQuestion(type, index) {
    var q = round[index];
    return {
      prompt: fill(t('quiz.ask'), { d: q.d }),
      hint: t('ui.ruleCard' + q.d),
      explanationHtml: ruleHtml(q.right, q.d),
      options: [q.right].concat(q.wrong).map(function (n) {
        return {
          html: String(n),
          aria: fill(t('quiz.optionAria'), { n: n }),
          correct: n === q.right
        };
      })
    };
  }

  /* The frame beside an explanation slide (activity-flow puts it under the explanation, full width). */
  function gameHtml(slide) {
    var f = slide && slide.frame;
    if (!f) return '';
    if (f.kind === 'balls') return ballsFrameHtml(f);
    if (f.kind === 'calc') return calcFrameHtml(f);
    if (f.kind === 'sum') return sumFrameHtml(f);
    return '';
  }

  App.activityFlow.setup({
    toolId: 'divisibility-test',
    test: 'options',
    socratic: true,
    pairedTest: true,
    intro: DATA.intro,
    real: [],
    skipReal: true,
    gameHtml: gameHtml,
    buildRound: buildRound,
    makeQuestion: makeQuestion
  });
})();
