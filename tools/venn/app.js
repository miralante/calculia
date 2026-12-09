/* ============================================================
   Calculia — Diagramas de Ben
   Two stages: the explanation, then the game (config.pairedPractice),
   one after the other, never side by side.
   The explanation draws two circles, A (even numbers) and B (multiples of 3), with
   the numbers 1 … 12 in fixed spots. The slides ask the user to tap the
   numbers of the union (A ∪ B), of the intersection (A ∩ B) and of the
   outside of both circles.
   The game draws a pair of rules at random (data.js) and up to perRound
   numbers; for each number the user taps the region it goes in.
   The data is in data.js and the texts in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  var t = App.i18n.t;
  var fill = App.utils.fill;
  var shuffled = App.utils.shuffle;
  var $ = App.utils.$;

  /* ---- Rules ----
     A number follows a rule or it does not. Nothing is stored: the answer
     is worked out from the number, so the rule and the number cannot disagree. */
  var RULES = {
    prime: function (n) {
      if (n < 2) return false;
      for (var d = 2; d * d <= n; d += 1) {
        if (n % d === 0) return false;
      }
      return true;
    },
    odd: function (n) { return n % 2 === 1; },
    even: function (n) { return n % 2 === 0; },
    mult3: function (n) { return n % 3 === 0; }
  };

  function inRule(rule, n) { return RULES[rule](n); }

  /* The region of a number in the diagram of two rules: 'a' (only in A),
     'ab' (in both), 'b' (only in B) or 'out' (in neither). */
  function regionOf(pair, n) {
    var inA = inRule(pair.a, n);
    var inB = inRule(pair.b, n);
    if (inA && inB) return 'ab';
    if (inA) return 'a';
    if (inB) return 'b';
    return 'out';
  }

  /* The sentence that says why: "2 es par y no es múltiplo de 3." */
  function sentenceOf(pair, n) {
    var inA = inRule(pair.a, n);
    var inB = inRule(pair.b, n);
    return fill(t('sentence'), {
      n: n,
      ra: t((inA ? 'pos.' : 'neg.') + pair.a),
      rb: t((inB ? 'pos.' : 'neg.') + pair.b)
    });
  }

  /* Checked at start-up, so bad data fails loudly instead of teaching a lie. */
  DATA.pairs.forEach(function (pair) {
    if (!RULES[pair.a] || !RULES[pair.b]) throw new Error('venn: unknown rule in a pair');
  });

  /* ---- The explanation's diagram ----
     A 400 × 280 box. Circle A is centred at (150, 120) and circle B at
     (250, 120), both with radius 100. Each number of 1 … 12 has a fixed spot
     with at least 22 units of room to the circle's edge, so its button never
     sits on a line, and the numbers outside both circles are well away from
     them. A = even numbers, B = multiples of 3: only 6 and 12 are in both
     (the middle), 2, 4, 8, 10 are only in A, 3 and 9 only in B, and 1, 5,
     7, 11 are outside both (the corners). */
  var BOX = { w: 400, h: 280 };
  var POSITIONS = {
    1: [30, 40], 2: [85, 120], 3: [315, 120], 4: [100, 70], 5: [370, 40], 6: [200, 85],
    7: [30, 200], 8: [100, 170], 9: [300, 70], 10: [135, 45], 11: [370, 200], 12: [200, 155]
  };

  function circlesSvg() {
    return '<svg class="vn-circles" viewBox="0 0 ' + BOX.w + ' ' + BOX.h + '" aria-hidden="true" focusable="false">' +
      '<circle cx="150" cy="120" r="100" class="vn-circle vn-circle-a"/>' +
      '<circle cx="250" cy="120" r="100" class="vn-circle vn-circle-b"/>' +
      '</svg>';
  }

  /* The tags "Conjunto A" and "Conjunto B", above the drawing. */
  function tagsHtml() {
    return '<div class="vn-tags"><span class="vn-tag vn-tag-a">' + t('tag.a') +
      '</span><span class="vn-tag vn-tag-b">' + t('tag.b') + '</span></div>';
  }

  /* The diagram with the numbers. `tap` true: each number is a button (the
     taps of the slides); false: each number is a plain label (the sketch). */
  function diagramHtml(tap) {
    var html = '<div class="vn-diagram">' + circlesSvg();
    for (var n = 1; n <= DATA.universe; n += 1) {
      var p = POSITIONS[n];
      var style = 'left:' + (p[0] / BOX.w * 100).toFixed(2) + '%;top:' + (p[1] / BOX.h * 100).toFixed(2) + '%';
      if (tap) {
        html += '<button type="button" class="vn-cell" data-n="' + n + '" style="' + style + '" aria-label="' + n + '">' + n + '</button>';
      } else {
        html += '<span class="vn-num" style="' + style + '">' + n + '</span>';
      }
    }
    return html + '</div>';
  }

  /* The explanation's pair: A = even numbers, B = multiples of 3. */
  var SETS = DATA.sets;

  /* The numbers of a tap slide: 'union' (in A, in B or in both), 'inter' (in both),
     'outside' (in neither). */
  function inTarget(mode, n) {
    var region = regionOf(SETS, n);
    if (mode === 'union') return region !== 'out';
    if (mode === 'inter') return region === 'ab';
    return region === 'out';
  }

  /* The tap slide: the diagram with the numbers to tap, the count and the message. */
  function pickWidget(mode) {
    var total = 0;
    for (var n = 1; n <= DATA.universe; n += 1) if (inTarget(mode, n)) total += 1;
    return '<div class="vn-pick" data-mode="' + mode + '" data-total="' + total + '">' +
      '<p class="vn-legend">' + legendText(SETS) + '</p>' +
      tagsHtml() +
      '<p class="vn-count" aria-live="polite">' + fill(t('grid.found'), { i: 0, total: total }) + '</p>' +
      diagramHtml(true) +
      '<p class="vn-msg" aria-live="polite">' + t('mode.' + mode + '.start') + '</p>' +
      '</div>';
  }

  /* "A: números pares. B: múltiplos de 3." */
  function legendText(pair) {
    return fill(t('legend'), { a: t('rule.' + pair.a), b: t('rule.' + pair.b) });
  }

  /* The drawing of an explanation slide. */
  function visualHtml(spec) {
    if (spec.kind === 'sets') {
      return '<div class="vn-pick vn-sketch">' +
        '<p class="vn-legend">' + legendText(SETS) + '</p>' +
        tagsHtml() +
        diagramHtml(false) +
        '</div>';
    }
    return pickWidget(spec.mode);
  }

  /* ---- The taps of the explanation ----
     One listener for the whole page: the diagrams are painted again on every
     slide, so the taps are read from the document. */
  function tapCell(cell) {
    var box = cell.closest('.vn-pick');
    if (!box || cell.classList.contains('is-ok')) return;
    var mode = box.getAttribute('data-mode');
    var total = parseInt(box.getAttribute('data-total'), 10);
    var n = parseInt(cell.getAttribute('data-n'), 10);
    var sentence = sentenceOf(SETS, n);
    var msg;
    if (inTarget(mode, n)) {
      cell.classList.add('is-ok');
      cell.setAttribute('aria-pressed', 'true');
      msg = fill(t('mode.' + mode + '.yes'), { s: sentence });
    } else {
      cell.classList.add('is-no');
      msg = fill(t('mode.' + mode + '.no'), { s: sentence });
    }
    var found = box.querySelectorAll('.vn-cell.is-ok').length;
    box.querySelector('.vn-count').textContent = fill(t('grid.found'), { i: found, total: total });
    if (inTarget(mode, n) && found === total) msg = t('grid.done');
    box.querySelector('.vn-msg').textContent = msg;
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var cell = target.closest('.vn-pick .vn-cell');
    if (cell) tapCell(cell);
  });

  /* ---- Practice: the game ----
     A pair of rules is drawn from DATA.pairs, and perRound numbers from
     1 … max in a random order. For each number the user taps the region it
     goes in: 'Solo en A', 'En A y B', 'Solo en B' or 'Fuera de los dos'. A
     wrong region is explained and the number stays; a right one places it
     and shows the next. The round is a star when every number is placed. */
  var REGIONS = ['a', 'ab', 'b', 'out'];

  var PRACTICE_HTML = [
    '<section id="screenGame" class="hidden stack">',
    '  <p class="instruction" data-i18n="game.instruction">Toca el sitio donde va cada número.</p>',
    '  <div class="card centered stack vn-game">',
    '    <p class="vn-legend" id="vnLegend"></p>',
    '    <div class="vn-tags"><span class="vn-tag vn-tag-a" data-i18n="tag.a">Conjunto A</span><span class="vn-tag vn-tag-b" data-i18n="tag.b">Conjunto B</span></div>',
    '    <div class="vn-diagram vn-diagram--game" aria-hidden="true">' + circlesSvg() + '</div>',
    '    <p class="vn-ask" data-i18n="game.ask">¿Dónde va este número?</p>',
    '    <p class="vn-number" id="vnNumber" aria-live="polite"></p>',
    '    <div class="vn-regions" id="vnRegions"></div>',
    '    <p class="vn-msg" id="vnMsg" aria-live="polite"></p>',
    '  </div>',
    '  <div class="response-block"></div>',
    '  <button type="button" class="btn hidden" id="vnNext" data-i18n="game.next">Otra ronda →</button>',
    '</section>'
  ].join('\n');

  /* The game's state. Set on the first start. */
  var game = null;

  /* Up to perRound numbers of 1 … max, in a random order (every round starts shuffled). */
  function newRound() {
    var pair = App.utils.drawRound('venn-game-pairs', DATA.pairs);
    var all = [];
    for (var n = 1; n <= pair.max; n += 1) all.push(n);
    game.pair = pair;
    game.queue = shuffled(all).slice(0, DATA.perRound);
    game.index = 0;
    game.placed = { a: [], ab: [], b: [], out: [] };
    game.done = false;
    $('#vnMsg').textContent = '';
    $('#vnNext').classList.add('hidden');
    paint();
  }

  /* The region buttons: the name of the region and the numbers already placed in it. */
  function paintRegions() {
    var box = $('#vnRegions');
    box.innerHTML = '';
    REGIONS.forEach(function (region) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary vn-region';
      btn.setAttribute('data-region', region);
      btn.disabled = game.done;
      var name = document.createElement('span');
      name.className = 'vn-region-name';
      name.textContent = t('region.' + region);
      var nums = document.createElement('span');
      nums.className = 'vn-region-nums';
      nums.textContent = game.placed[region].join(' · ');
      btn.appendChild(name);
      btn.appendChild(nums);
      box.appendChild(btn);
    });
  }

  function paint() {
    $('#vnLegend').textContent = legendText(game.pair);
    $('#vnNumber').textContent = game.done ? '' : String(game.queue[game.index]);
    paintRegions();
  }

  /* The number in hand goes to a region. A right one places it; a wrong one is explained. */
  function answer(region) {
    if (game.done) return;
    var n = game.queue[game.index];
    var right = regionOf(game.pair, n);
    var sentence = sentenceOf(game.pair, n);
    if (region === right) {
      game.placed[region].push(n);
      game.index += 1;
      var said = fill(t('game.right'), { s: sentence, where: t('region.' + right) });
      if (game.index === game.queue.length) finish(said);
      else {
        $('#vnMsg').textContent = said;
        paint();
      }
    } else {
      $('#vnMsg').textContent = fill(t('game.wrong'), { s: sentence, where: t('region.' + right) });
    }
  }

  /* A round with every number placed: a star, and the next round. */
  function finish(said) {
    var progress = game.ctx.progress;
    game.done = true;
    progress.stars += 1;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    game.ctx.save();
    game.ctx.paintStars();
    $('#vnMsg').textContent = said + ' ' + fill(t('game.done'), { total: game.queue.length });
    $('#vnNext').classList.remove('hidden');
    paint();
  }

  /* The practice starts with a new round. The events are wired once, the first time. */
  function startPractice(ctx) {
    if (!game) {
      game = { ctx: ctx };
      $('#vnRegions').addEventListener('click', function (event) {
        var btn = event.target.closest ? event.target.closest('[data-region]') : null;
        if (btn) answer(btn.getAttribute('data-region'));
      });
      $('#vnNext').addEventListener('click', newRound);
    }
    game.ctx = ctx;
    newRound();
    ctx.show('#screenGame');
  }

  App.activityFlow.setup({
    toolId: 'venn',
    pairedPractice: true,
    real: [],
    skipReal: true,
    intro: DATA.concepts.map(function (concept) { return { visual: concept }; }),
    introCopy: function (i) {
      var id = DATA.concepts[i].id;
      return { title: t('concept.' + id + '.title'), text: t('concept.' + id + '.text') };
    },
    visualHtml: visualHtml,
    extraMarkup: PRACTICE_HTML,
    extraScreens: ['#screenGame'],
    ownTest: startPractice
  });
})();
