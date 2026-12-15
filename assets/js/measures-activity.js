/* ============================================================
   Calculia — the shared activity engine of this family.
   Used by the pages of the family. Each page names its activity and calls
   App.measuresActivity.start(id). The data is in measures-data.js.

   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var $ = App.utils.$;
  var TOOL_ID = "measures";
  var plainText = App.utils.plainText;


  /* ---- Utilidades ---- */

  /* The round takes elements from the pool without repeating: the
     activity passes a unique key per round (e.g. '<slug>:<level>:<slot>')
     and App.utils.drawRound refills the bag when it runs out. */

  /* ---- The ladder of units ----
     Nothing that can be worked out is stored: how many steps apart two
     units are, and what that multiplies by, both come out of their
     position in the list, and the drawing is built from the same list. */
  function unitName(symbol) { return App.i18n.t('unit.' + symbol); }
  /* Spanish needs the plural where the question talks about several, and
     the form is a language matter, so it comes from strings.<locale>.js
     and is never built here. */
  function unitPlural(symbol) { return App.i18n.t('unitPlural.' + symbol); }
  function stepsBetween(ladder, from, to) {
    return ladder.units.indexOf(to) - ladder.units.indexOf(from);
  }
  function factorFor(steps) { return Math.pow(10, steps); }

  /* ---- Data invariants, loud at start-up ---- */
  MEASURES_DATA.ladders.forEach(function (l) {
    if (l.units.length !== MEASURES_DATA.ladders[0].units.length) {
      throw new Error('measures: ladder "' + l.id + '" has a different number of steps');
    }
    var seen = {};
    l.units.forEach(function (u) {
      if (seen[u]) throw new Error('measures: ladder "' + l.id + '" repeats "' + u + '"');
      seen[u] = true;
    });
  });
  if (MEASURES_DATA.maxSteps < 1 || MEASURES_DATA.maxSteps >= MEASURES_DATA.ladders[0].units.length) {
    throw new Error('measures: maxSteps does not fit the ladder');
  }

  /* The ladder drawn as steps, with the ten between each pair of rungs
     written out: that way "how many steps" and "times what" are both
     counted off the picture instead of recalled. */
  function ladderHtml(ladder, from, to) {
    var html = '<div class="act-ladder">';
    ladder.units.forEach(function (u, i) {
      var mark = (u === from || u === to);
      if (i > 0) {
        html += '<span class="rung-gap" aria-hidden="true">' +
          App.i18n.t('gen.timesTen') + '</span>';
      }
      html += '<span class="rung' + (mark ? ' is-marked' : '') +
        '" style="margin-left:' + (i * 7) + 'px">' +
        (mark ? '<span class="rung-mark" aria-hidden="true">👉</span>' : '') +
        '<span class="rung-symbol">' + u + '</span>' +
        '<span class="rung-name">' + unitName(u) + '</span></span>';
    });
    return html + '</div>';
  }

  /* Two rungs of the same ladder, the second below the first and no more
     than maxSteps away, so the steps between them can be counted. */
  function twoRungs(key, ladder, maxSteps) {
    var pairs = [];
    ladder.units.forEach(function (u, i) {
      for (var d = 1; d <= maxSteps; d++) {
        if (i + d < ladder.units.length) pairs.push([u, ladder.units[i + d]]);
      }
    });
    return App.utils.drawRound(key, pairs);
  }

  /* Three distinct numbers, the answer first. `suffix` writes the unit
     next to each one when the question asks for a quantity. */
  function threeNumbers(correct, candidates, suffix) {
    var seen = {};
    var list = [correct];
    seen[correct] = true;
    candidates.concat([correct + 1, correct * 10, correct + 10]).forEach(function (v) {
      if (v > 0 && !seen[v] && list.length < 3) { seen[v] = true; list.push(v); }
    });
    return App.utils.shuffle(list).map(function (v) {
      var text = v + (suffix ? ' ' + suffix : '');
      return { html: text, aria: text, correct: v === correct };
    });
  }

  var GENERATORS = {

    /* How far apart two units are, counted on the ladder. */
    stepsApart: function (nv) {
      var ladder = App.utils.drawRound(nv.id, MEASURES_DATA.ladders);
      var pair = twoRungs(nv.id + ladder.id, ladder, MEASURES_DATA.maxSteps);
      var steps = stepsBetween(ladder, pair[0], pair[1]);
      return {
        prompt: App.i18n.t('gen.stepsApart')
          .replace(/\{big\}/g, unitName(pair[0]))
          .replace(/\{small\}/g, unitName(pair[1])),
        visual: ladderHtml(ladder, pair[0], pair[1]),
        visualAria: App.i18n.t('gen.ladderAria')
          .replace(/\{big\}/g, unitName(pair[0]))
          .replace(/\{small\}/g, unitName(pair[1])),
        legend: App.i18n.t('gen.stepsHint'),
        hint: App.i18n.t('gen.socraticSteps'),
        /* Counting the rungs instead of the gaps between them gives one
           too many, which is the mistake a ladder actually produces. */
        options: threeNumbers(steps, [steps + 1, steps - 1])
      };
    },

    /* And what those steps multiply by: one ten for each step. */
    stepFactor: function (nv) {
      var ladder = App.utils.drawRound(nv.id, MEASURES_DATA.ladders);
      var pair = twoRungs(nv.id + ladder.id, ladder, MEASURES_DATA.maxSteps);
      var steps = stepsBetween(ladder, pair[0], pair[1]);
      var answer = factorFor(steps);
      return {
        prompt: App.i18n.t('gen.stepFactor')
          .replace(/\{small\}/g, unitPlural(pair[1]))
          .replace(/\{big\}/g, unitName(pair[0])),
        visual: ladderHtml(ladder, pair[0], pair[1]),
        visualAria: App.i18n.t('gen.ladderAria')
          .replace(/\{big\}/g, unitName(pair[0]))
          .replace(/\{small\}/g, unitName(pair[1])),
        legend: App.i18n.t('gen.factorHint'),
        hint: App.i18n.t('gen.socraticFactor'),
        /* Multiplying by ten times the number of steps, instead of by ten
           once per step, is the real confusion here. */
        options: threeNumbers(answer, [10 * steps, factorFor(steps + 1)],
          unitPlural(pair[1]))
      };
    },

    /* The same factor put to work on a quantity. */
    ladderConvert: function (nv) {
      var ladder = App.utils.drawRound(nv.id, MEASURES_DATA.ladders);
      /* Two steps at most here: with three the answer runs into the
         thousands and the ladder stops being what is being read. */
      var pair = twoRungs(nv.id + ladder.id, ladder, 2);
      var steps = stepsBetween(ladder, pair[0], pair[1]);
      var n = App.utils.drawRound(nv.id + 'many', MEASURES_DATA.ladderAmounts);
      var answer = n * factorFor(steps);
      return {
        prompt: App.i18n.t('gen.ladderConvert')
          .replace(/\{n\}/g, n)
          .replace(/\{big\}/g, unitPlural(pair[0]))
          .replace(/\{small\}/g, unitPlural(pair[1])),
        visual: ladderHtml(ladder, pair[0], pair[1]),
        visualAria: App.i18n.t('gen.ladderAria')
          .replace(/\{big\}/g, unitName(pair[0]))
          .replace(/\{small\}/g, unitName(pair[1])),
        legend: App.i18n.t('gen.convertHint'),
        hint: App.i18n.t('gen.socraticConvert'),
        /* One step too many or too few is what actually goes wrong. */
        options: threeNumbers(answer,
          [n * factorFor(steps + 1), n * factorFor(steps - 1)], unitPlural(pair[1]))
      };
    },

    medidas: function (nv) {
      var group = MEASURES_DATA.measures[App.i18n.locale()][nv.lista];
      var item = App.utils.drawRound('med_' + nv.lista, group.items);
      var ej = item.ej ? '<p class="act-hint">' + item.ej + '</p>' : '';
      return {
        prompt: item.question,
        visual: '<div class="measure-picto" aria-hidden="true">' + group.picto + '</div>' +
          '<p class="measure-text">' + item.q + '</p>' + ej,
        hint: App.i18n.t('gen.socraticMeasures'),
        options: App.utils.shuffle([{ html: item.r, correct: true }].concat(
          item.falsas.map(function (f) { return { html: f, correct: false }; })
        ))
      };
    }
  };

  /* ============================================================
     Screens and flow
     ============================================================ */


  function flowConfig(id, activity) {
    var copy = App.i18n.data('explain.' + id);
    return {
      toolId: TOOL_ID,
      test: 'options',
      socratic: true,
      reinforce: true,
      introHeading: function () { return copy.heading; },
      intro: copy.slides.map(function () { return {}; }),
      introCopy: function (i) { return { title: copy.slides[i].title, text: copy.slides[i].text }; },
      real: copy.real.items.map(function (item, i) { return { visual: i }; }),
      realTitle: function () { return copy.real.title; },
      realVisualHtml: function (i) {
        return '<span class="real-object" aria-hidden="true">' + copy.real.items[i].icon + '</span>';
      },
      realText: function (i) { return copy.real.items[i].text; },
      activities: [{
        id: id,
        picto: activity.picto,
        name: function () { return App.i18n.t('activity.' + id + '.name'); },
        detail: function () { return App.i18n.t('activity.' + id + '.detail'); },
        levels: activity.levels
      }],
      buildRound: function (def, level) {
        var round = [];
        for (var i = 0; i < MEASURES_DATA.perRound; i += 1) round.push(level);
        return round;
      },
      makeQuestion: function (level, index) {
        var question = GENERATORS[level.tipo](level, index);
        var correct = question.options.filter(function (o) { return o.correct; })[0];
        question.explanation = (correct.aria || plainText(correct.html)) + '.';
        return question;
      }
    };
  }

  /* The page names its activity. */
  function start(id) {
    var activity = MEASURES_DATA.activities[id];
    activity.id = id;
    App.activityFlow.setup(flowConfig(id, activity));
  }

  App.measuresActivity = { start: start };
})();
