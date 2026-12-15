/* ============================================================
   Calculia — Trigonometría
   Three-stage activity flow (assets/js/activity-flow.js), test 'options':
   1. the explanation: the ladders and the ramps, one idea per slide;
   2. real life: a ladder, a roof and two ramps, one at a time;
   3. the test: one question per slide, with a hint and then the explanation.
   Data and levels in data.js; the drawings are in figures.js and the
   questions in questions.js; the texts in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'trigonometry';
  var F = App.trigonometryFigures;
  var Q = App.trigonometryQuestions;
  var laddersSvg = F.laddersSvg;
  var rampPairHtml = Q.rampPairHtml, rampPairAria = Q.rampPairAria, GENERATOR_FOR = Q.GENERATOR_FOR;

  function t(key) { return App.i18n.t(key); }

  /* ---- Explanation drawings ---- */

  /* Two ladders of the same length, the less steep first. */
  function lessonPicture() {
    var letters = t('gen.ladderLetters').split('');
    var pair = [DATA.ladders[0], DATA.ladders[1]].map(function (ladder, i) {
      return { ladder: ladder, letter: letters[i] };
    }).sort(function (a, b) { return a.ladder.run - b.ladder.run; });
    return {
      html: '<div class="tri-stage">' + laddersSvg(pair.map(function (item) { return item.ladder; }), {
        labels: pair.map(function (item) { return item.letter; })
      }) + '</div>',
      aria: t('gen.twoLaddersAria')
        .replace(/\{a\}/g, pair[0].letter).replace(/\{b\}/g, pair[0].ladder.rise)
        .replace(/\{c\}/g, pair[0].ladder.run).replace(/\{d\}/g, pair[1].letter)
        .replace(/\{e\}/g, pair[1].ladder.rise).replace(/\{f\}/g, pair[1].ladder.run)
    };
  }

  /* The two ramps of the steeper example, with their letters. */
  function rampsPicture() {
    var ramps = DATA.steeperExample.map(function (tri, i) {
      return { triangle: tri, letter: i === 0 ? 'A' : 'B' };
    });
    return { html: rampPairHtml(ramps), aria: rampPairAria(ramps) };
  }

  /* Small pictures of everyday places where the rise and run matter. The
     rails and rungs make the ladder recognizable; the house and paired
     ramps keep each example grounded in a familiar object. */
  function realExamplePicture(id) {
    if (id === 'ladder') {
      return {
        html: '<svg viewBox="0 0 190 170" class="real-life-svg real-ladder-svg" aria-hidden="true">' +
          '<line x1="34" y1="12" x2="34" y2="151" class="real-wall"/>' +
          '<line x1="18" y1="151" x2="174" y2="151" class="real-ground"/>' +
          '<line x1="36" y1="24" x2="119" y2="151" class="real-ladder-rail"/>' +
          '<line x1="48" y1="24" x2="131" y2="151" class="real-ladder-rail"/>' +
          '<path d="M48 42h12 M58 58h12 M68 74h12 M78 90h12 M88 106h12 M98 122h12 M108 138h12" class="real-ladder-rung"/>' +
          '</svg>',
        aria: t('realExampleAria.ladder')
      };
    }
    if (id === 'roof') {
      return {
        html: '<svg viewBox="0 0 200 170" class="real-life-svg" aria-hidden="true">' +
          '<path d="M42 71v84h116V71" class="real-house"/>' +
          '<path d="M25 73 100 15l75 58-8 8-67-52-67 52Z" class="real-roof"/>' +
          '<path d="M25 73h75V22" class="real-guide"/>' +
          '<path d="M41 73 A16 16 0 0 0 37.7 63.2" class="real-angle-mark"/>' +
          '<rect x="56" y="94" width="26" height="27" rx="2" class="real-window"/>' +
          '<line x1="69" y1="94" x2="69" y2="121" class="real-detail"/>' +
          '<line x1="56" y1="107" x2="82" y2="107" class="real-detail"/>' +
          '<path d="M118 155v-43a14 14 0 0 1 28 0v43Z" class="real-door"/>' +
          '<circle cx="139" cy="135" r="2" class="real-knob"/></svg>',
        aria: t('realExampleAria.roof')
      };
    }
    var gentle = t('realExampleLabel.gentle');
    var steep = t('realExampleLabel.steep');
    var car = '<path d="M4 23v-6l5-2 6-9h18l9 9 7 2 3 6v4H4Z" class="real-car-body"/>' +
      '<path d="m18 8-5 7h11V8Zm9 0v7h11l-6-7Z" class="real-car-window"/>' +
      '<circle cx="14" cy="27" r="5" class="real-car-wheel"/>' +
      '<circle cx="41" cy="27" r="5" class="real-car-wheel"/>' +
      '<circle cx="14" cy="27" r="2" class="real-wheel-hub"/>' +
      '<circle cx="41" cy="27" r="2" class="real-wheel-hub"/>';
    return {
      html: '<svg viewBox="0 0 360 180" class="real-life-svg" aria-hidden="true">' +
          '<line x1="8" y1="137" x2="352" y2="137" class="real-ground"/>' +
          '<path d="M16 137 166 109v28Z" class="real-ramp"/>' +
          '<path d="M197 137 337 62v75Z" class="real-ramp"/>' +
          '<path d="M16 137 166 109 M197 137 337 62" class="real-slope"/>' +
          '<g transform="translate(65 99) rotate(-10.6)">' + car + '</g>' +
          '<g transform="translate(231 83.5) rotate(-28.2)">' + car + '</g>' +
          '<path d="M35 137 A19 19 0 0 0 34.65 133.5 M216 137 A19 19 0 0 0 213.75 128" class="real-angle-mark"/>' +
          '<text x="91" y="164" class="real-label">' + gentle + '</text>' +
          '<text x="267" y="164" class="real-label">' + steep + '</text></svg>',
      aria: t('realExampleAria.cars')
    };
  }

  /* ---- The test: ten questions a round, drawn from the mixed level ---- */

  /* The level is 'mixed': it has seven question types. A round takes ten of them, each type at
     least once (the first seven in order, the rest repeated), and the flow shuffles them. */
  function buildRound(def, level) {
    var types = level.questions;
    var round = [];
    for (var i = 0; i < DATA.perRound; i++) round.push(types[i % types.length]);
    return round;
  }

  function makeQuestion(type, index) {
    return GENERATOR_FOR[type.tipo](type, index);
  }

  /* ---- The page ---- */

  var activityDef = {
    id: 'trigonometria',
    picto: '⛰️',
    name: function () { return t('activity.trigonometria.name'); },
    detail: function () { return ''; },
    levels: DATA.activities.trigonometria.levels
  };

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    introHeading: function () { return t('activity.trigonometria.instruction'); },
    intro: [{ visual: 'lesson' }, { visual: 'ramps' }],
    introCopy: function (i) {
      return i === 0
        ? { title: t('activity.trigonometria.name'), text: t('activity.trigonometria.lessonRule') }
        : { title: t('lessonRampTitle'), text: t('activity.trigonometria.lessonRampRule') };
    },
    visualHtml: function (spec) {
      return spec === 'lesson' ? lessonPicture().html : rampsPicture().html;
    },
    introVisualAria: function (i) {
      return i === 0 ? lessonPicture().aria : rampsPicture().aria;
    },
    real: [{ visual: 'ladder' }, { visual: 'roof' }, { visual: 'cars' }],
    realVisualHtml: function (id) { return realExamplePicture(id).html; },
    realTitle: function (i) { return t('realExampleTitle.' + ['ladder', 'roof', 'cars'][i]); },
    realText: function (i) {
      var id = ['ladder', 'roof', 'cars'][i];
      return ['first', 'second', 'third'].map(function (part) {
        return t('realExampleSteps.' + id + '.' + part);
      }).join(' ');
    },
    activities: [activityDef],
    buildRound: buildRound,
    makeQuestion: makeQuestion
  });
})();
