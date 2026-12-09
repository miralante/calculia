/* ============================================================
   Calculia — Probabilidad
   Two stages: the explanation, then the game (config.pairedPractice), one
   after the other, never side by side. The explanation slides draw bags of
   balls, fractions, a die and a scale from 0 to 1 (data.js). The game draws a
   bag and asks for the probability of one colour: the user picks the fraction
   from four. A wrong pick shows a hint and stays off, nothing is punished; the
   bag solved gives one star. Between the two come the real-life examples (a
   die, a coin, a wheel). The texts are in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  var t = App.i18n.t;
  var fill = App.utils.fill;
  var shuffled = App.utils.shuffle;
  var $ = App.utils.$;

  /* ---- Numbers ----
     Fractions are compared by cross-multiplying, so 2/4 and 1/2 count as the
     same answer and only one of them can be offered. */
  function sameValue(p, q) { return p[0] * q[1] === q[0] * p[1]; }
  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }

  /* ---- The bag of the game ----
     `total` balls; `wanted` of the colour asked (at least one, never all). The
     rest are split between the other colours, and no colour is left empty. */
  function makeBag() {
    var colors = shuffled(DATA.colors.slice());
    var total = DATA.totals[Math.floor(Math.random() * DATA.totals.length)];
    var wanted = 1 + Math.floor(Math.random() * (total - 1));
    var rest = total - wanted;
    var counts = {};
    counts[colors[0]] = wanted;
    if (rest === 1) {
      counts[colors[1]] = 1;
    } else {
      var second = 1 + Math.floor(Math.random() * (rest - 1));
      counts[colors[1]] = second;
      counts[colors[2]] = rest - second;
    }
    return { color: colors[0], total: total, wanted: wanted, counts: counts, options: optionsFor(wanted, total) };
  }

  /* Four fractions: the right one, and three that do not have its value. The
     wrong ones come from the usual mistakes: the other part, the whole
     upside down, a number one too big. */
  function optionsFor(f, n) {
    var correct = [f, n];
    var candidates = [
      [n - f, n], [f + 1, n], [n, f], [f, n + 1], [f, n - 1], [n - f, f], [f + 2, n]
    ];
    var picked = [correct];
    shuffled(candidates).forEach(function (c) {
      if (picked.length < 4 && c[1] > 0 && picked.every(function (p) { return !sameValue(p, c); })) picked.push(c);
    });
    return shuffled(picked).map(function (p) {
      return { num: p[0], den: p[1], correct: p[0] === f && p[1] === n };
    });
  }

  /* Checked at start-up, so a bag that cannot give four answers fails loudly. */
  for (var check = 0; check < 200; check += 1) {
    var sample = makeBag();
    if (sample.options.length !== 4 || sample.options.filter(function (o) { return o.correct; }).length !== 1) {
      throw new Error('probability: the options of a bag are not four with one right answer');
    }
  }

  /* ---- Drawings ---- */
  var BALL_CLASS = { red: 'pr-ball--red', blue: 'pr-ball--blue', green: 'pr-ball--green' };

  /* The balls of a bag, grouped by colour. Every ball is round; the colour is also named in words
     (the question and the legend), so colour is never the only signal. */
  function ballsHtml(counts, mark) {
    var html = '';
    DATA.colors.forEach(function (color) {
      var n = counts[color] || 0;
      for (var i = 0; i < n; i += 1) {
        html += '<span class="pr-ball ' + BALL_CLASS[color] + (mark === color ? ' is-mark' : '') + '" aria-hidden="true"></span>';
      }
    });
    return html;
  }

  function bagHtml(counts, mark) {
    return '<div class="pr-bag" role="img" aria-label="' + t('bag.aria') + '">' + ballsHtml(counts, mark) + '</div>';
  }

  function fractionHtml(num, den, extra) {
    return '<span class="pr-frac ' + (extra || '') + '"><span class="pr-num">' + num + '</span><span class="pr-den">' + den + '</span></span>';
  }

  function caption(text) {
    return '<p class="pr-caption">' + text + '</p>';
  }

  function bagSlide(spec) {
    var total = 0;
    DATA.colors.forEach(function (color) { total += spec.counts[color] || 0; });
    var text = '';
    if (spec.caption === 'possible') text = fill(t('visual.possible'), { n: total });
    if (spec.caption === 'favorable') text = fill(t('visual.favorable'), { n: spec.counts[spec.mark] });
    return '<div class="pr-figure">' + bagHtml(spec.counts, spec.mark || null) + (text ? caption(text) : '') + '</div>';
  }

  /* The dots of each face, in a 3 by 3 grid (cells 0 to 8, left to right, top to bottom). */
  var PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

  function pipsHtml(value) {
    var html = '<span class="pr-pips">';
    for (var k = 0; k < 9; k += 1) {
      html += '<i' + (PIPS[value].indexOf(k) >= 0 ? ' class="on"' : '') + '></i>';
    }
    return html + '</span>';
  }

  /* The six faces of a die, dots as on a real die; the face that counts is outlined. */
  function diceSlide(face) {
    var html = '<div class="pr-dice" role="img" aria-label="' + fill(t('visual.dieAria'), { face: face }) + '">';
    for (var i = 1; i <= 6; i += 1) {
      html += '<span class="pr-die' + (i === face ? ' is-mark' : '') + '" aria-hidden="true">' + pipsHtml(i) + '</span>';
    }
    html += '</div>';
    return '<div class="pr-figure">' + html + caption(fill(t('visual.die'), { face: face, n: 6 })) + '</div>';
  }

  /* One coin with its two sides, in the currency of the language (euro in Spanish, dollar in English).
     The heads side shows the symbol; the tails side shows the value and the unit. The side that counts is outlined. */
  function coinSlide(face) {
    var html = '<div class="pr-coins" role="img" aria-label="' + t('visual.coinAria') + '">';
    html += '<span class="pr-coin-item"><span class="pr-coin' + (face === 'heads' ? ' is-mark' : '') + '" aria-hidden="true">' +
      '<span class="pr-coin-sym">' + t('visual.coinSymbol') + '</span></span><span class="pr-coin-name" aria-hidden="true">' + t('visual.coinHeads') + '</span></span>';
    html += '<span class="pr-coin-item"><span class="pr-coin' + (face === 'tails' ? ' is-mark' : '') + '" aria-hidden="true">' +
      '<span class="pr-coin-sym">1</span><span class="pr-coin-unit">' + t('visual.coinUnit') + '</span></span><span class="pr-coin-name" aria-hidden="true">' + t('visual.coinTails') + '</span></span>';
    html += '</div>';
    return '<div class="pr-figure">' + html + caption(t('visual.coin')) + '</div>';
  }

  /* The prize wheel: one equal part per prize, a pointer at the top and a spin button. */
  var PRIZE_ICON = { book: '📚', ball: '⚽', paints: '🎨', cookie: '🍪' };
  var PRIZE_COLOR = ['#2E7D32', '#1565C0', '#8E24AA', '#C62828'];

  function spinnerSlide(prizes) {
    var n = prizes.length;
    var seg = 360 / n;
    var stops = [];
    var labels = '';
    var legend = '';
    prizes.forEach(function (id, i) {
      var from = i * seg;
      var to = (i + 1) * seg;
      stops.push(PRIZE_COLOR[i] + ' ' + from + 'deg ' + (to - 1) + 'deg', '#FFFFFF ' + (to - 1) + 'deg ' + to + 'deg');
      labels += '<span class="pr-spin-seg" style="transform: rotate(' + (from + seg / 2) + 'deg)"><span class="pr-spin-label">' +
        PRIZE_ICON[id] + ' ' + t('prize.' + id) + '</span></span>';
      legend += '<li>' + PRIZE_ICON[id] + ' ' + t('prize.' + id) + '</li>';
    });
    var html = '<div class="pr-spin-wrap"><div class="pr-spin-pointer" aria-hidden="true"></div>' +
      '<div class="pr-spinner" role="img" aria-label="' + fill(t('visual.spinnerAria'), { total: n }) +
      '" data-prizes="' + prizes.join(',') + '" data-rot="0" style="background: conic-gradient(' + stops.join(', ') + ')">' +
      labels + '</div></div>';
    html += '<button type="button" class="btn btn-secondary pr-spin-btn" aria-label="' + t('visual.spinAria') + '">' + t('visual.spin') + '</button>';
    html += '<p class="pr-spin-result" aria-live="polite"></p>';
    html += '<ul class="pr-legend-list" aria-label="' + t('visual.prizes') + '">' + legend + '</ul>';
    return '<div class="pr-figure">' + html + caption(fill(t('visual.spinner'), { total: n })) + '</div>';
  }

  /* The spin: the wheel turns five times and stops with a random prize under the pointer. The result comes after the turn. */
  function spin(button) {
    var figure = button.closest('.pr-figure');
    var wheel = figure.querySelector('.pr-spinner');
    var result = figure.querySelector('.pr-spin-result');
    var prizes = wheel.getAttribute('data-prizes').split(',');
    var seg = 360 / prizes.length;
    var win = Math.floor(Math.random() * prizes.length);
    var rot = parseFloat(wheel.getAttribute('data-rot')) || 0;
    /* The pointer is at the top: the middle of the winning part must end there. */
    var stop = (360 - (win * seg + seg / 2)) % 360;
    rot += 360 * 5;
    rot += ((stop - rot) % 360 + 360) % 360;
    wheel.style.transform = 'rotate(' + rot + 'deg)';
    wheel.setAttribute('data-rot', String(rot));
    button.disabled = true;
    result.textContent = '';
    setTimeout(function () {
      result.textContent = fill(t('visual.spinResult'), { prize: PRIZE_ICON[prizes[win]] + ' ' + t('prize.' + prizes[win]) });
      button.disabled = false;
    }, 3100);
  }

  document.addEventListener('click', function (event) {
    var button = event.target && event.target.closest ? event.target.closest('.pr-spin-btn') : null;
    if (button) spin(button);
  });

  /* The line from 0 to 1 in tenths, with five marks: impossible, unlikely, equally likely, very likely, certain. */
  function scaleSlide() {
    var marks = [['0/10', 'zero'], ['2/10', 'low'], ['5/10', 'half'], ['8/10', 'high'], ['10/10', 'one']];
    var html = '';
    marks.forEach(function (m) {
      html += '<span><b>' + m[0] + '</b><span class="pr-scale-name">' + t('scale.' + m[1]) + '</span></span>';
    });
    return '<div class="pr-figure"><div class="pr-scale">' +
      '<div class="pr-scale-bar" aria-hidden="true"></div>' +
      '<div class="pr-scale-marks">' + html + '</div></div></div>';
  }

  /* Two sides, each with the same bag and the colour asked outlined. */
  function compareSlide(spec) {
    var html = '<div class="pr-compare">';
    spec.list.forEach(function (item) {
      html += '<div class="pr-compare-side">' + bagHtml(spec.counts, item.color) +
        caption(fill(t('visual.draw'), { color: t('bag.one.' + item.color) })) +
        fractionHtml(item.num, item.den, 'pr-frac--big') + '</div>';
    });
    return html + '</div>';
  }

  /* The drawing of an explanation slide. */
  function visualHtml(spec) {
    if (spec.kind === 'bag') return bagSlide(spec);
    if (spec.kind === 'fraction') {
      return '<div class="pr-figure">' + (spec.counts ? bagHtml(spec.counts, spec.mark || null) : '') +
        fractionHtml(spec.num, spec.den, 'pr-frac--big') + caption(t('visual.fraction')) + '</div>';
    }
    if (spec.kind === 'dice') return diceSlide(spec.face);
    if (spec.kind === 'coin') return coinSlide(spec.face);
    if (spec.kind === 'spinner') return spinnerSlide(spec.prizes);
    if (spec.kind === 'scale') return scaleSlide();
    if (spec.kind === 'compare') return compareSlide(spec);
    return '';
  }

  /* ---- Practice: "Saca una bola" ----
     The bag is on the screen, with its colours named under it but not counted.
     The user counts and picks the fraction of the colour asked. */
  var PRACTICE_HTML = [
    '<section id="screenGame" class="hidden stack">',
    '  <p class="instruction" data-i18n="practice.pick">Mira la bolsa. Elige la probabilidad.</p>',
    '  <div class="card centered stack pr-game">',
    '    <p class="pr-ask" id="prAsk" aria-live="polite"></p>',
    '    <div class="pr-bag" id="prBag" role="img" data-i18n-aria="bag.aria" aria-label="Bolsa con bolas de colores"></div>',
    '    <ul class="pr-legend-list" id="prLegend" aria-label="Colores en la bolsa"></ul>',
    '    <div class="pr-picker" id="prPicker"></div>',
    '    <p class="feedback" id="prFeedback" aria-live="polite"></p>',
    '  </div>',
    '  <button type="button" class="btn btn-secondary" id="practiceOther" data-i18n="practice.other">Otra bolsa</button>',
    '</section>'
  ].join('\n');

  /* The context of the activity and the bag on the screen. Set on the first start. */
  var game = null;

  function legendHtml(counts) {
    var html = '';
    DATA.colors.forEach(function (color) {
      if (counts[color]) {
        html += '<li><span class="pr-ball ' + BALL_CLASS[color] + '" aria-hidden="true"></span>' + t('bag.many.' + color) + '</li>';
      }
    });
    return html;
  }

  function paintBag() {
    var bag = game.bag;
    $('#prAsk').textContent = fill(t('practice.ask'), { color: t('bag.one.' + bag.color) });
    $('#prBag').innerHTML = ballsHtml(bag.counts, null);
    $('#prLegend').innerHTML = legendHtml(bag.counts);
    var picker = $('#prPicker');
    picker.innerHTML = '';
    bag.options.forEach(function (option, i) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary pr-pick';
      btn.setAttribute('data-i', String(i));
      btn.setAttribute('aria-label', fill(t('practice.optionAria'), { n: option.num, d: option.den }));
      btn.innerHTML = fractionHtml(option.num, option.den);
      picker.appendChild(btn);
    });
    var feedback = $('#prFeedback');
    feedback.textContent = '';
    feedback.className = 'feedback';
  }

  /* The explanation of the right answer, at most two sentences: the count and the fraction;
     when the fraction can be simplified, its simplest form too. */
  function rightText(bag) {
    var f = bag.wanted;
    var n = bag.total;
    if (f === 1) return fill(t('practice.rightOne'), { color: t('bag.one.' + bag.color), total: n });
    var g = gcd(f, n);
    if (g > 1) return fill(t('practice.rightSame'), { n: f, color: t('bag.many.' + bag.color), total: n, sn: f / g, st: n / g });
    return fill(t('practice.rightMany'), { n: f, color: t('bag.many.' + bag.color), total: n });
  }

  /* A pick: the right fraction wins the star (once per bag) and locks the bag; a wrong one shows a hint and stays off.
     The words and the icon come from App.feedback, the same as in the tests: the praise with 👍, the encouragement with 👀. */
  function pickOption(button) {
    if (!game || game.solved || button.disabled) return;
    var option = game.bag.options[parseInt(button.getAttribute('data-i'), 10)];
    var feedback = $('#prFeedback');
    if (option.correct) {
      game.solved = true;
      button.classList.add('is-ok');
      App.feedback.success(feedback, rightText(game.bag));
      App.feedback.markCorrect(button, document.querySelectorAll('#prPicker .pr-pick'));
      game.ctx.progress.stars += 1;
      game.ctx.save();
      game.ctx.paintStars();
    } else {
      button.classList.add('is-no');
      button.disabled = true;
      App.feedback.encourage(feedback, t('practice.hint'));
    }
  }

  function newBag() {
    game.bag = makeBag();
    game.solved = false;
    paintBag();
  }

  /* The practice starts with a new bag. The fixed controls are wired once, the first time. */
  function startPractice(ctx) {
    if (!game) {
      game = { ctx: ctx, bag: null, solved: false };
      $('#practiceOther').addEventListener('click', newBag);
      $('#prPicker').addEventListener('click', function (event) {
        var button = event.target && event.target.closest ? event.target.closest('.pr-pick') : null;
        if (button) pickOption(button);
      });
    }
    newBag();
    ctx.show('#screenGame');
  }

  App.activityFlow.setup({
    toolId: 'probability',
    pairedPractice: true,
    intro: DATA.concepts.map(function (concept) { return { visual: concept }; }),
    introCopy: function (i) {
      var id = DATA.concepts[i].id;
      return { title: t('concept.' + id + '.title'), text: t('concept.' + id + '.text') };
    },
    real: DATA.real.map(function (example) { return { visual: example }; }),
    realTitle: function (i) { return t('real.' + DATA.real[i].id + '.title'); },
    realText: function (i) { return t('real.' + DATA.real[i].id + '.text'); },
    visualHtml: visualHtml,
    extraMarkup: PRACTICE_HTML,
    extraScreens: ['#screenGame'],
    ownTest: startPractice
  });
})();
