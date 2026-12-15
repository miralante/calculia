/* ============================================================
   Calculia — Diagramas de Ben
   Two stages: the explanation, then the test (the options test of the shared
   flow, activity-flow-options.js), one after the other, never side by side.
   The explanation draws two circles, fruits and red things (DATA.sets), with
   eight everyday objects in fixed spots. The slides ask the user to tap the
   objects of the union, of the intersection and of the outside of both circles.
   Each circle is labelled with its rule, never with a letter.
   The test draws a pair of rules at random (data.js) and ten objects of its
   four regions; for each object the user picks the region it goes in.
   The data is in data.js and the texts in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  var t = App.i18n.t;
  var fill = App.utils.fill;
  var shuffled = App.utils.shuffle;

  var REGIONS = ['a', 'ab', 'b', 'out'];

  /* ---- Rules ----
     An object follows a rule or it does not. Each rule is a flag on the
     object (data.js), so the answer is read from the object and cannot
     disagree with it. */
  var RULES = ['fruit', 'animal', 'red', 'yellow', 'flies'];

  var OBJ = {};
  DATA.objects.forEach(function (obj) { OBJ[obj.id] = obj; });

  var SETS = DATA.sets;

  function inRule(rule, obj) { return obj[rule] === true; }

  /* The region of an object in the diagram of two rules: 'a' (only in the
     first rule), 'ab' (in both), 'b' (only in the second) or 'out' (in neither). */
  function regionOf(pair, obj) {
    var inA = inRule(pair.a, obj);
    var inB = inRule(pair.b, obj);
    if (inA && inB) return 'ab';
    if (inA) return 'a';
    if (inB) return 'b';
    return 'out';
  }

  /* The sentence that says why: "La manzana tiene color rojo y es una fruta." */
  function sentenceOf(pair, obj) {
    return fill(t('sentence'), {
      name: t('obj.' + obj.id),
      ra: t((inRule(pair.a, obj) ? 'pos.' : 'neg.') + pair.a),
      rb: t((inRule(pair.b, obj) ? 'pos.' : 'neg.') + pair.b)
    });
  }

  /* The objects of one region in a pair of rules. */
  function objectsIn(pair, region) {
    return DATA.objects.filter(function (obj) { return regionOf(pair, obj) === region; });
  }

  /* Checked at start-up, so bad data fails loudly instead of teaching a lie. */
  DATA.pairs.forEach(function (pair) {
    if (RULES.indexOf(pair.a) < 0 || RULES.indexOf(pair.b) < 0) throw new Error('venn: unknown rule in a pair');
    REGIONS.forEach(function (region) {
      if (objectsIn(pair, region).length < DATA.quota[region]) throw new Error('venn: a region of a pair has too few objects');
    });
  });
  REGIONS.forEach(function (region) {
    DATA.example[region].forEach(function (id) {
      if (!OBJ[id]) throw new Error('venn: unknown object in the example');
      if (regionOf(SETS, OBJ[id]) !== region) throw new Error('venn: example object in the wrong region');
    });
  });

  /* ---- The explanation's diagram ----
     A 400 × 280 box. Circle A is centred at (150, 120) and circle B at
     (250, 120), both with radius 100. Each object has a fixed spot: its
     button (52 px, about 25 units of radius) stays at least 8 units inside
     or outside every circle border, and at least 13 units from the next
     button. The spots of a region are listed in SLOTS, two per region. */
  var BOX = { w: 400, h: 280 };
  var SLOTS = {
    ab: [[200, 85], [200, 155]],
    a: [[85, 110], [110, 170]],
    b: [[315, 110], [290, 170]],
    out: [[40, 240], [360, 40]]
  };

  function circlesSvg() {
    return '<svg class="vn-circles" viewBox="0 0 ' + BOX.w + ' ' + BOX.h + '" aria-hidden="true" focusable="false">' +
      '<circle cx="150" cy="120" r="100" class="vn-circle vn-circle-a"/>' +
      '<circle cx="250" cy="120" r="100" class="vn-circle vn-circle-b"/>' +
      '</svg>';
  }

  /* The tags above the drawing: the name of each rule ("Fruta", "Rojo"). */
  function tagsHtml(pair) {
    return '<div class="vn-tags"><span class="vn-tag vn-tag-a">' + t('tag.' + pair.a) +
      '</span><span class="vn-tag vn-tag-b">' + t('tag.' + pair.b) + '</span></div>';
  }

  /* The diagram with the objects. `tap` true: each object is a button (the
     taps of the slides); false: each object is a plain picture (the sketch). */
  /* The inline position of a spot [x, y] in the box, in percent. */
  function spotStyle(p) {
    return 'left:' + (p[0] / BOX.w * 100).toFixed(2) + '%;top:' + (p[1] / BOX.h * 100).toFixed(2) + '%';
  }

  function diagramHtml(tap) {
    var html = '<div class="vn-diagram">' + circlesSvg();
    REGIONS.forEach(function (region) {
      DATA.example[region].forEach(function (id, i) {
        var obj = OBJ[id];
        var style = spotStyle(SLOTS[region][i]);
        if (tap) {
          html += '<button type="button" class="vn-cell" data-id="' + id + '" style="' + style +
            '" aria-label="' + t('obj.' + id) + '">' + obj.pic + '</button>';
        } else {
          html += '<span class="vn-num" style="' + style + '" aria-hidden="true">' + obj.pic + '</span>';
        }
      });
    });
    return html + '</div>';
  }

  /* The objects of a tap slide: 'union' (in A, in B or in both), 'inter' (in both),
     'outside' (in neither). */
  function inTarget(mode, obj) {
    var region = regionOf(SETS, obj);
    if (mode === 'union') return region !== 'out';
    if (mode === 'inter') return region === 'ab';
    return region === 'out';
  }

  /* "Los círculos son: frutas y cosas rojas." */
  function legendText(pair) {
    return fill(t('legend'), { a: t('rule.' + pair.a), b: t('rule.' + pair.b) });
  }

  /* The name of a region in the game: "Solo frutas", "En los dos", ... */
  function regionName(pair, region) {
    return fill(t('region.' + region), { a: t('rule.' + pair.a), b: t('rule.' + pair.b) });
  }

  /* The tap slide: the diagram with the objects to tap, the count and the message. */
  function pickWidget(mode) {
    var total = 0;
    REGIONS.forEach(function (region) {
      DATA.example[region].forEach(function (id) { if (inTarget(mode, OBJ[id])) total += 1; });
    });
    return '<div class="vn-pick" data-mode="' + mode + '" data-total="' + total + '">' +
      '<p class="vn-legend">' + legendText(SETS) + '</p>' +
      tagsHtml(SETS) +
      '<p class="vn-count" aria-live="polite">' + fill(t('grid.found'), { i: 0, total: total }) + '</p>' +
      diagramHtml(true) +
      '<p class="vn-msg feedback" aria-live="polite">' + t('mode.' + mode + '.start') + '</p>' +
      '</div>';
  }

  /* The drawing of an explanation slide. */
  function visualHtml(spec) {
    if (spec.kind === 'sets') {
      return '<div class="vn-pick vn-sketch">' +
        '<p class="vn-legend">' + legendText(SETS) + '</p>' +
        tagsHtml(SETS) +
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
    var obj = OBJ[cell.getAttribute('data-id')];
    var sentence = sentenceOf(SETS, obj);
    var zone = box.querySelector('.vn-msg');
    var right = inTarget(mode, obj);
    if (right) {
      cell.classList.add('is-ok');
      cell.setAttribute('aria-pressed', 'true');
    } else {
      cell.classList.add('is-no');
    }
    var found = box.querySelectorAll('.vn-cell.is-ok').length;
    box.querySelector('.vn-count').textContent = fill(t('grid.found'), { i: found, total: total });
    /* The praise and the hint come from App.feedback (as in the other activities):
       a right tap is praised with its reason, a wrong one is encouraged with its hint. */
    if (!right) App.feedback.encourage(zone, fill(t('mode.' + mode + '.no'), { s: sentence }));
    else if (found === total) App.feedback.success(zone, t('grid.done'));
    else App.feedback.success(zone, fill(t('mode.' + mode + '.yes'), { s: sentence }));
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (!target || !target.closest) return;
    var cell = target.closest('.vn-pick .vn-cell');
    if (cell) tapCell(cell);
  });

  /* ---- The test: "¿Dónde va esta cosa?" ----
     The test is the options test of the shared flow (activity-flow-options.js): ten objects, one
     question each. A pair of rules is drawn for the round. The question shows the object, and the
     four regions of the diagram are the answers. A wrong region gives the reason, and the object
     stays; the right one is praised with its reason. The progress bar of the page counts the
     questions. The test is socratic, as the game was: the first try gives the reason, the second
     one the explanation. */
  var ROUND = 10;
  var round = null;

  /* The objects of the round: the quota of each region (data.js). Each object prefers a theme the
     round has not used yet, so a round mixes fruit, animals and so on. */
  function pickRound(pair) {
    var chosen = [];
    var used = {};
    REGIONS.forEach(function (region) {
      var list = shuffled(objectsIn(pair, region));
      var fresh = list.filter(function (obj) { return !used[obj.theme]; });
      var repeated = list.filter(function (obj) { return used[obj.theme]; });
      fresh.concat(repeated).slice(0, DATA.quota[region]).forEach(function (obj) {
        used[obj.theme] = true;
        chosen.push(obj);
      });
    });
    return shuffled(chosen);
  }

  /* The round: a pair of rules and its objects. One question per object. */
  function buildRound() {
    var pair = App.utils.drawRound('venn-game-pairs', DATA.pairs);
    round = { pair: pair, objects: pickRound(pair) };
    var types = [];
    for (var i = 0; i < ROUND; i += 1) types.push('object');
    return types;
  }

  /* One question: the object in hand (its picture and its name), the rules of the round as the
     legend, and the four regions as the answers. The hint is the reason the object goes where it
     goes; the explanation gives the region. */
  function makeQuestion(type, index) {
    var obj = round.objects[index];
    var right = regionOf(round.pair, obj);
    var sentence = sentenceOf(round.pair, obj);
    return {
      prompt: t('game.ask'),
      visual: '<span class="vn-emoji" aria-hidden="true">' + obj.pic + '</span>' +
        '<span class="vn-name">' + t('obj.' + obj.id) + '</span>',
      legend: legendText(round.pair),
      hint: sentence,
      explanation: fill(t('game.right'), { s: sentence, where: regionName(round.pair, right) }),
      options: REGIONS.map(function (region) {
        var name = regionName(round.pair, region);
        return { html: name, aria: name, correct: region === right };
      })
    };
  }

  App.activityFlow.setup({
    toolId: 'venn',
    /* The test: the options mode, socratic, one object at a time, with the page's progress bar. */
    test: 'options',
    socratic: true,
    pairedTest: true,
    testVisualClass: 'vn-question',
    /* The explanation leads straight to the test: the real-life stage is skipped. */
    skipReal: true,
    real: [],
    buildRound: buildRound,
    makeQuestion: makeQuestion,
    intro: DATA.concepts.map(function (concept) { return { visual: concept }; }),
    introCopy: function (i) {
      var id = DATA.concepts[i].id;
      return { title: t('concept.' + id + '.title'), text: t('concept.' + id + '.text') };
    },
    visualHtml: visualHtml
  });
})();
