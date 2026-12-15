/* ============================================================
   Calculia — Fracciones: the shared activity engine.
   Used by the three activity pages (the folders fractions-parts, fractions-decimals and
   fractions-decimal-point). Each page names its activity and calls
   App.fractionsActivity.start(id).

   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The comma exercise (activity 'coma') has no explanation: it is the page's own practice,
   shown on its own screen through the flow's ownTest.

   The data is in assets/js/fractions-data.js; the generators, the introductions, the drawings
   and the comma exercise are the other assets/js/fractions-*.js modules.
   ============================================================ */
(function () {
  'use strict';

  var M = App.fractionsMeasuresModel;
  var GENERATORS = M.GENERATORS, INTRO = M.INTRO, plainText = App.utils.plainText;

  var TOOL_ID = 'fractions-measures';

  /* Persistent progress. The flow counts rounds per activity in roundsByActivity; the page
     used to keep them in rounds. A returning person keeps their level: the old counts are
     copied over before the flow reads them. */
  function carryRounds(id) {
    var saved = App.storage.get(TOOL_ID);
    if (saved.rounds && !saved.roundsByActivity) {
      saved.roundsByActivity = {};
      Object.keys(saved.rounds).forEach(function (key) { saved.roundsByActivity[key] = saved.rounds[key]; });
      App.storage.set(TOOL_ID, saved);
    }
  }

  /* ---- Data invariants, loud at start-up ----
     A fraction that did not come out in whole tenths could not be drawn
     next to a decimal and added to it, and two amounts that were equal
     would leave "which is more" with no answer. */
  Object.keys(FRACTIONS_DATA.activities).forEach(function (actId) {
    FRACTIONS_DATA.activities[actId].levels.forEach(function (nv) {
      if (nv.tipo !== 'mixedOp' && nv.tipo !== 'fracOrDecimal') return;
      nv.casos.forEach(function (item) {
        var frac = item[0];
        var tenths = item[1];
        if ((frac[0] * 10) % frac[1] !== 0) {
          throw new Error('fractions: ' + nv.id + ' has ' + frac.join('/') +
            ', which is not a whole number of tenths');
        }
        var fracTenths = (frac[0] * 10) / frac[1];
        if (tenths < 1 || tenths > 10 || fracTenths < 1 || fracTenths > 10) {
          throw new Error('fractions: ' + nv.id + ' goes outside one whole pie');
        }
        if (nv.tipo === 'fracOrDecimal') {
          if (fracTenths === tenths) {
            throw new Error('fractions: ' + nv.id + ' compares two equal amounts');
          }
          return;
        }
        var result = nv.op === 'add' ? fracTenths + tenths : fracTenths - tenths;
        if (result < 1 || result > 10) {
          throw new Error('fractions: ' + nv.id + ' gives ' + result +
            ' tenths, which is outside one pie');
        }
      });
    });
  });

  /* The comparison levels shuffle each pair before showing it, so the
     order stored is not part of the question: two pairs holding the same
     two fractions would be the same question twice, and drawing them one
     after the other reads as a "Next" button that did nothing. Equal
     fractions would leave the question with no greater one at all. */
  Object.keys(FRACTIONS_DATA.activities).forEach(function (actId) {
    FRACTIONS_DATA.activities[actId].levels.forEach(function (nv) {
      if (nv.tipo !== 'comparaFrac') return;
      var seen = {};
      nv.pares.forEach(function (par) {
        if (par[0][0] * par[1][1] === par[1][0] * par[0][1]) {
          throw new Error('fractions: ' + nv.id + ' compares two equal fractions');
        }
        var key = [par[0], par[1]].map(function (f) { return f.join('/'); })
          .sort().join(' ');
        if (seen[key]) {
          throw new Error('fractions: ' + nv.id + ' repeats the pair ' + key);
        }
        seen[key] = true;
      });
    });
  });

  /* ---- Texts of the explanation and the real-life examples ---- */

  /* The texts depend on the activity, so they are read here rather than through data-i18n. */
  function introText(id, key) { return App.i18n.t('intro.' + id + '.' + key); }
  function realText(id, key) { return App.i18n.t('real.' + id + '.' + key); }

  /* ---- The test ----
     A round is ten questions of the level picked (the flow picks it from the rounds done).
     The generator of the level makes each question, and the explanation of a wrong answer
     names the right one, as the old test did. */
  function buildRound(def, level) {
    var round = [];
    for (var i = 0; i < FRACTIONS_DATA.perRound; i += 1) round.push(level);
    return round;
  }

  function makeQuestion(level, index) {
    var question = GENERATORS[level.tipo](level, index);
    var correct = question.options.filter(function (o) { return o.correct; })[0];
    /* Fraction options draw a pie, so their visible text would read "12" for 1/2; their aria
       label says "1 de 2 partes" instead. */
    question.explanation = (correct.aria || plainText(correct.html)) + '.';
    return question;
  }

  /* ---- The three stages of an activity with a test ---- */
  function flowConfig(id, activity) {
    var slides = INTRO[id].slides;
    var real = INTRO[id].real;
    return {
      toolId: TOOL_ID,
      test: 'options',
      socratic: true,
      reinforce: true,
      introHeading: function () { return introText(id, 'instruction'); },
      introCard: function () { return { title: introText(id, 'title'), text: introText(id, 'text') }; },
      intro: slides.map(function (slide, i) { return { visual: i }; }),
      visualHtml: function (i) { return slides[i].visual(); },
      introCopy: function (i) { return { title: '', text: introText(id, slides[i].key) }; },
      real: real.map(function (example, i) { return { visual: i }; }),
      realVisualHtml: function (i) {
        return '<span class="real-object" aria-hidden="true">' + real[i].picto + '</span>';
      },
      realText: function (i) { return realText(id, real[i].key); },
      activities: [{
        id: id,
        picto: '',
        name: function () { return App.i18n.t('activity.' + id + '.name'); },
        detail: function () { return App.i18n.t('activity.' + id + '.detail'); },
        levels: activity.levels
      }],
      buildRound: buildRound,
      makeQuestion: makeQuestion
    };
  }

  /* ---- The comma exercise: its own practice, on its own screen ---- */
  function commaConfig(activity) {
    return {
      toolId: TOOL_ID,
      test: 'options',
      subtitleName: function () { return App.i18n.t('activity.coma.name'); },
      extraScreens: ['#screenGame'],
      /* No explanation: the exercise is the page's first and only screen. */
      practiceFromStart: true,
      ownTest: function (ctx) { startComma(ctx, activity); },
      buildRound: function () { return []; },
      makeQuestion: function () { return null; }
    };
  }

  /* The comma module is given the flow's progress and screens. A round of the exercise is
     celebrated by the activity-glue helper, which the flow does not export. */
  function startComma(ctx, activity) {
    var glue = App.activityGlue({
      toolId: TOOL_ID,
      progress: function () { return ctx.progress; },
      starsEl: function () { return $('#stars'); },
      activity: function () { return activity; },
      roundCorrect: function () { return comma.roundCorrect; },
      show: function (el) { ctx.show(el); }
    });
    var comma = App.fractionsMeasuresComma({
      progress: ctx.progress,
      save: function () { ctx.save(); },
      paintStars: function () { ctx.paintStars(); },
      steps: function () { return activity.steps; },
      countCorrect: function () { comma.roundCorrect += 1; },
      resetCorrect: function () { comma.roundCorrect = 0; },
      endRound: function () {
        ctx.progress.rounds = ctx.progress.rounds || {};
        ctx.progress.rounds[activity.id] = (ctx.progress.rounds[activity.id] || 0) + 1;
        glue.endRound();
      },
      showComma: function () { ctx.show('#screenGame'); },
      showMenu: function () { window.location.href = '../fractions-measures/'; }
    });
    comma.roundCorrect = 0;
    comma.start();
  }

  var $ = App.utils.$;

  /* The page names its activity: the comma exercise has its own screen; the other two have an
     introduction, real-life examples and a test. */
  function start(id) {
    var activity = FRACTIONS_DATA.activities[id];
    activity.id = id;
    carryRounds(id);
    if (activity.game === 'comma') {
      App.activityFlow.setup(commaConfig(activity));
      return;
    }
    App.activityFlow.setup(flowConfig(id, activity));
  }

  App.fractionsActivity = { start: start };
})();
