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

  /* One game in four is an edge bag: half of them have none of the colour asked
     (probability 0, impossible), the other half are all of that colour (probability 1, certain). */
  var EDGE_CHANCE = 0.25;

  /* ---- The bag of the game ----
     `total` balls; `wanted` of the colour asked. Most bags have at least one and
     never all of them: the rest are split between the other colours, and no
     colour is left empty. The edge bags (see EDGE_CHANCE) have 0 or all of them. */
  function makeBag() {
    var colors = shuffled(DATA.colors.slice());
    var total = DATA.totals[Math.floor(Math.random() * DATA.totals.length)];
    var roll = Math.random();
    var wanted = 1 + Math.floor(Math.random() * (total - 1));
    if (roll < EDGE_CHANCE / 2) wanted = 0;
    else if (roll < EDGE_CHANCE) wanted = total;
    var rest = total - wanted;
    var counts = {};
    counts[colors[0]] = wanted;
    if (rest === 0) {
      counts[colors[1]] = 0;
      counts[colors[2]] = 0;
    } else if (rest === 1) {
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
     upside down, a number one too big, one too few of the whole. */
  function optionsFor(f, n) {
    var correct = [f, n];
    var candidates = [
      [n - f, n], [f + 1, n], [n, f], [f, n + 1], [f, n - 1], [n - f, f], [f + 2, n], [n - 1, n], [n - 2, n]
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

  /* The prize wheel: one equal part per prize, a pointer at the top, a spin button, and two buttons to take a gift
     away or add one (from 2 to 8 gifts), so the chance 1/n changes on the screen. */
  var PRIZE_ICON = { book: '📚', ball: '⚽', paints: '🎨', cookie: '🍪', puzzle: '🧩', balloon: '🎈', sticker: '⭐', medal: '🏅' };
  var PRIZE_COLOR = ['#2E7D32', '#1565C0', '#8E24AA', '#C62828', '#B45309', '#00838F', '#5D4037', '#AD1457'];
  var PRIZE_ORDER = ['book', 'ball', 'paints', 'cookie', 'puzzle', 'balloon', 'sticker', 'medal'];
  var PRIZE_MIN = 2;
  var PRIZE_MAX = 8;

  /* The inside of the wheel's figure: the wheel for these prizes (turned `rot` degrees so far), the spin button,
     the gift buttons, the chance 1/n and its caption. */
  function spinnerInner(prizes, rot) {
    var n = prizes.length;
    var seg = 360 / n;
    var stops = [];
    var labels = '';
    prizes.forEach(function (id, i) {
      var from = i * seg;
      var to = (i + 1) * seg;
      stops.push(PRIZE_COLOR[i] + ' ' + from + 'deg ' + (to - 1) + 'deg', '#FFFFFF ' + (to - 1) + 'deg ' + to + 'deg');
      labels += '<span class="pr-spin-seg" style="transform: rotate(' + (from + seg / 2) + 'deg)"><span class="pr-spin-label">' +
        PRIZE_ICON[id] + '<span class="pr-spin-name"> ' + t('prize.' + id) + '</span></span></span>';
    });
    var html = '<div class="pr-spin-wrap"><div class="pr-spin-pointer" aria-hidden="true"></div>' +
      '<div class="pr-spinner' + (n >= 6 ? ' is-dense' : '') + '" role="img" aria-label="' + fill(t('visual.spinnerAria'), { total: n }) +
      '" data-prizes="' + prizes.join(',') + '" data-rot="' + rot + '" style="background: conic-gradient(' + stops.join(', ') +
      '); transform: rotate(' + rot + 'deg)">' + labels + '</div></div>';
    html += '<button type="button" class="btn btn-secondary pr-spin-btn" aria-label="' + t('visual.spinAria') + '">' + t('visual.spin') + '</button>';
    html += '<p class="pr-spin-result" aria-live="polite"></p>';
    html += '<div class="pr-count" role="group" aria-label="' + t('visual.countAria') + '">' +
      '<button type="button" class="btn btn-secondary pr-count-btn" data-dir="-1" aria-label="' + t('visual.countLess') + '"' +
      (n <= PRIZE_MIN ? ' disabled' : '') + '>&minus;</button>' +
      '<span class="pr-count-num">' + fill(t('visual.count'), { n: n }) + '</span>' +
      '<button type="button" class="btn btn-secondary pr-count-btn" data-dir="1" aria-label="' + t('visual.countMore') + '"' +
      (n >= PRIZE_MAX ? ' disabled' : '') + '>+</button></div>';
    html += fractionHtml(1, n, 'pr-frac--big');
    return html + caption(fill(t('visual.spinner'), { total: n }));
  }

  function spinnerSlide(prizes) {
    return '<div class="pr-figure">' + spinnerInner(prizes, 0) + '</div>';
  }

  /* One gift more or less: the figure is drawn again with the new wheel, keeping the turn it has. The buttons stop at 2 and 8. */
  function changeCount(button) {
    var figure = button.closest('.pr-figure');
    var wheel = figure.querySelector('.pr-spinner');
    if (figure.querySelector('.pr-spin-btn').disabled) return;
    var dir = parseInt(button.getAttribute('data-dir'), 10);
    var prizes = wheel.getAttribute('data-prizes').split(',');
    var next = Math.min(PRIZE_MAX, Math.max(PRIZE_MIN, prizes.length + dir));
    if (next === prizes.length) return;
    figure.innerHTML = spinnerInner(PRIZE_ORDER.slice(0, next), parseFloat(wheel.getAttribute('data-rot')) || 0);
    /* The example's text above the wheel names the same number of gifts. */
    var article = figure.closest('article');
    var copy = article ? article.querySelector('.real-text') : null;
    if (copy) copy.textContent = fill(t('real.spinner.text'), { total: next });
    var again = figure.querySelector('.pr-count-btn[data-dir="' + dir + '"]:not([disabled])') || figure.querySelector('.pr-count-btn:not([disabled])');
    if (again) again.focus();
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
      /* Read again: the figure may have been drawn again meanwhile. */
      figure.querySelector('.pr-spin-result').textContent = fill(t('visual.spinResult'), { prize: PRIZE_ICON[prizes[win]] + ' ' + t('prize.' + prizes[win]) });
      figure.querySelector('.pr-spin-btn').disabled = false;
    }, 3100);
  }

  document.addEventListener('click', function (event) {
    var target = event.target && event.target.closest ? event.target : null;
    var button = target ? target.closest('.pr-spin-btn') : null;
    if (button) spin(button);
    var count = target ? target.closest('.pr-count-btn') : null;
    if (count && !count.disabled) changeCount(count);
  });

  /* The line from 0 to 1 in tenths, with five marks: impossible, unlikely, equally likely, very likely, certain.
     Each mark sits at its place on the line (left %), with a tick on the bar. */
  function scaleSlide() {
    var marks = [['0/10', 'zero', 0], ['2/10', 'low', 20], ['5/10', 'half', 50], ['8/10', 'high', 80], ['10/10', 'one', 100]];
    var ticks = '';
    var html = '';
    marks.forEach(function (m) {
      ticks += '<i class="pr-scale-tick" style="left:' + m[2] + '%" aria-hidden="true"></i>';
      html += '<span class="pr-scale-mark" style="left:' + m[2] + '%"><b>' + m[0] + '</b>' +
        '<span class="pr-scale-name">' + t('scale.' + m[1]) + '</span></span>';
    });
    return '<div class="pr-figure"><div class="pr-scale"><div class="pr-scale-line">' +
      '<div class="pr-scale-bar" aria-hidden="true"></div>' + ticks + '</div>' +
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
        fractionHtml(spec.num, spec.den, 'pr-frac--big') + '</div>';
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
    '<section id="screenGame" data-body="screenGame" class="hidden stack">',
    '  <p class="instruction" data-i18n="practice.pick">Mira la bolsa. Elige la probabilidad.</p>',
    '  <div class="card centered stack pr-game">',
    '    <p class="pr-ask" id="prAsk" aria-live="polite"></p>',
    '    <div class="pr-bag" id="prBag" role="img" data-i18n-aria="bag.aria" aria-label="Bolsa con bolas de colores"></div>',
    '    <div class="pr-picker" id="prPicker"></div>',
    '    <p class="feedback" id="prFeedback" aria-live="polite"></p>',
    '  </div>',
    '  <button type="button" class="btn btn-secondary" id="practiceOther" data-i18n="practice.other">Otra bolsa</button>',
    '</section>'
  ].join('\n');

  /* The context of the activity and the bag on the screen. Set on the first start. */
  var game = null;

  function paintBag() {
    var bag = game.bag;
    $('#prAsk').textContent = fill(t('practice.ask'), { color: t('bag.one.' + bag.color) });
    $('#prBag').innerHTML = ballsHtml(bag.counts, null);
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

  /* The explanation of the right answer, one sentence for the count and the fraction. */
  function rightText(bag) {
    var f = bag.wanted;
    var n = bag.total;
    if (f === 0) return fill(t('practice.rightNone'), { color: t('bag.one.' + bag.color), total: n });
    if (f === n) return fill(t('practice.rightAll'), { color: t('bag.many.' + bag.color), total: n });
    if (f === 1) return fill(t('practice.rightOne'), { color: t('bag.one.' + bag.color), total: n });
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
    /* The text of the wheel names its number of gifts: the same as the wheel shows. */
    realText: function (i) {
      var example = DATA.real[i];
      return fill(t('real.' + example.id + '.text'), example.prizes ? { total: example.prizes.length } : {});
    },
    visualHtml: visualHtml,
    extraMarkup: PRACTICE_HTML,
    extraScreens: ['#screenGame'],
    ownTest: startPractice
  });
})();
