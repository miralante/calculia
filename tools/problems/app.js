/* ============================================================
   Calculia — Problemas
   Data and levels in data.js. The questions are generated here from the levels.
   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples, the menu and the test; the explanation texts are in each activity's strings
   (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'problems';
  var $ = App.utils.$;

  /* A subtraction that goes below zero would be a different topic (and
     this activity never asks for one), so a bad data row must be loud
     rather than silently produce a negative answer. */
  DATA.problems.forEach(function (p) {
    if (p.op === 'sub' && p.b >= p.a) {
      throw new Error('problems: "' + p.id + '" subtracts ' + p.b + ' from ' + p.a);
    }
  });

  /* Walks the two steps of a problem, returning what is on screen at the
     end: how many things there are in total and how many of them have
     gone. The result is total minus gone, so it can always be counted. */
  function walkSteps(p) {
    var total = p.a;
    var gone = 0;
    [p.b, p.c].forEach(function (value, i) {
      if (p.ops[i] === 'add') total += value;
      else gone += value;
    });
    return { total: total, gone: gone, left: total - gone };
  }

  DATA.twoStep.forEach(function (p) {
    /* A step that goes below zero would be a different topic, and the
       picture could not show it at all. */
    var running = p.a;
    [p.b, p.c].forEach(function (value, i) {
      running += p.ops[i] === 'add' ? value : -value;
      if (running < 0) {
        throw new Error('problems: "' + p.id + '" goes below zero at step ' + (i + 1));
      }
    });
  });

  /* ---- Utilities ---- */

  /* The round takes elements from the pool without repeating: the
     activity passes a unique key per round (e.g. '<slug>:<level>:<slot>')
     and App.utils.drawRound refills the bag when it runs out. */

  function result(p) { return p.op === 'add' ? p.a + p.b : p.a - p.b; }

  function sentence(p) {
    return App.i18n.t('problem.' + p.id)
      .replace(/\{a\}/g, p.a)
      .replace(/\{b\}/g, p.b)
      .replace(/\{c\}/g, p.c);
  }

  /* Options from a list of candidates, keeping them distinct: two buttons
     with the same number would make one of them wrong for no reason the
     person could see. */
  function pickOptions(correct, candidates) {
    var seen = {};
    var list = [correct];
    seen[correct] = true;
    candidates.forEach(function (v) {
      if (v >= 0 && !seen[v] && list.length < 3) { seen[v] = true; list.push(v); }
    });
    var extra = correct + 1;
    while (list.length < 3) {
      if (!seen[extra]) { seen[extra] = true; list.push(extra); }
      extra += 1;
    }
    return App.utils.shuffle(list).map(function (v) {
      return { html: String(v), correct: v === correct };
    });
  }

  function questionLine(p) { return App.i18n.t('ask.' + p.id); }

  /* ---- The picture ----
     Every problem can be counted on screen: adding shows the two groups
     side by side, taking away shows the whole group with the ones that
     leave crossed out. Nothing has to be held in the head. */
  function tokens(n, picto, gone) {
    var html = '';
    for (var i = 0; i < n; i++) {
      html += '<span class="token' + (gone ? ' is-gone' : '') + '">' + picto +
        (gone ? '<span class="act-cross" aria-hidden="true">✖</span>' : '') + '</span>';
    }
    return html;
  }

  function picture(p) {
    if (p.op === 'add') {
      return '<div class="problem-stage">' +
        '<span class="token-group">' + tokens(p.a, p.picto, false) + '</span>' +
        '<span class="op-sign" aria-hidden="true">+</span>' +
        '<span class="token-group">' + tokens(p.b, p.picto, false) + '</span>' +
        '</div>';
    }
    /* Taking away: the ones that go are still there, crossed out, so the
       "how many are left" can be seen and not only worked out. */
    return '<div class="problem-stage">' +
      '<span class="token-group">' +
      tokens(p.a - p.b, p.picto, false) + tokens(p.b, p.picto, true) +
      '</span></div>';
  }

  function pictureAria(p) {
    return App.i18n.t(p.op === 'add' ? 'gen.ariaAdd' : 'gen.ariaSub')
      .replace(/\{a\}/g, p.a)
      .replace(/\{b\}/g, p.b);
  }

  /* Three numbers around the right one: one less, the answer, one more.
     Being out by one is the mistake this activity actually produces. */
  function numberOptions(value) {
    var values = [value, value - 1, value + 1].filter(function (v) { return v >= 0; });
    var extra = value + 2;
    while (values.length < 3) { values.push(extra); extra += 1; }
    return App.utils.shuffle(values.slice(0, 3)).map(function (v) {
      return { html: String(v), correct: v === value };
    });
  }

  var GENERATORS = {

    /* What do we have to do? No number is asked for, on purpose: deciding
       between joining and taking away is its own step. */
    chooseOp: function (nv) {
      var pool = DATA.problems.filter(function (p) { return p.cue === nv.cue; });
      var p = App.utils.drawRound(nv.id, pool);
      var label = function (op) {
        return '<span class="op-icon" aria-hidden="true">' + (op === 'add' ? '➕' : '➖') +
          '</span><span class="op-name">' + App.i18n.t('op.' + op) + '</span>';
      };
      return {
        prompt: sentence(p) + ' ' + App.i18n.t('gen.whatToDo'),
        visual: picture(p),
        visualAria: pictureAria(p),
        hint: App.i18n.t('gen.socraticChooseOp'),
        options: App.utils.shuffle([
          { html: label(p.op), aria: App.i18n.t('op.' + p.op), correct: true },
          { html: label(p.op === 'add' ? 'sub' : 'add'),
            aria: App.i18n.t('op.' + (p.op === 'add' ? 'sub' : 'add')), correct: false }
        ]),
        inline: true
      };
    },

    /* How many are there now? The level's `op` fixes the operation and
       `max` the size of the answer, so only one thing changes per step. */
    solve: function (nv) {
      var pool = DATA.problems.filter(function (p) {
        return (!nv.op || p.op === nv.op) && result(p) <= nv.max;
      });
      var p = App.utils.drawRound(nv.id + (nv.op || 'both'), pool);
      return {
        prompt: sentence(p) + ' ' + questionLine(p),
        visual: picture(p),
        visualAria: pictureAria(p),
        legend: App.i18n.t('gen.countHint'),
        hint: App.i18n.t(p.op === 'add' ? 'gen.socraticSolveAdd' : 'gen.socraticSolveSub'),
        options: numberOptions(result(p))
      };
    },

    /* Two things happen, one after the other. The picture shows how it
       ends up, so the count is still possible — what has to be held in
       mind is only that there were two steps, not one. */
    twoStep: function (nv) {
      var pool = DATA.twoStep.filter(function (p) {
        return (p.ops[0] !== p.ops[1]) === !!nv.mix;
      });
      var p = App.utils.drawRound(nv.id, pool);
      var end = walkSteps(p);
      /* Stopping after the first step is THE mistake this level is about,
         so that number has to be one of the buttons. */
      var afterFirst = p.ops[0] === 'add' ? p.a + p.b : p.a - p.b;
      return {
        prompt: sentence(p) + ' ' + questionLine(p),
        visual: '<div class="problem-stage"><span class="token-group">' +
          tokens(end.left, p.picto, false) + tokens(end.gone, p.picto, true) +
          '</span></div>',
        visualAria: App.i18n.t('gen.ariaTwoStep')
          .replace(/\{total\}/g, end.total).replace(/\{gone\}/g, end.gone),
        legend: App.i18n.t('gen.twoStepHint'),
        hint: App.i18n.t('gen.socraticTwoStep'),
        options: pickOptions(end.left, [afterFirst, end.left + 1, end.left - 1])
      };
    }
  };


  /* ---- The three-stage flow, with the menu of the activities ----
     Each activity carries its own explanation and real-life examples (explain.<id>). */
  function copyOf(id) { return App.i18n.data('explain.' + id); }

  function activityDef(id) {
    var copy = copyOf(id);
    var act = DATA.activities[id];
    return {
      id: id,
      picto: act.picto,
      levels: act.levels,
      name: function () { return App.i18n.t('activity.' + id + '.name'); },
      detail: function () { return App.i18n.t('activity.' + id + '.detail'); },
      introHeading: function () { return copy.heading; },
      intro: copy.slides.map(function () { return {}; }),
      real: copy.real.items.map(function (item) { return { visual: { icon: item.icon } }; })
    };
  }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    reinforce: true,
    introHeading: function () { return ''; },
    intro: [],
    introCopy: function (i, src) {
      var c = copyOf(src.id).slides[i];
      return { title: c.title, text: c.text };
    },
    real: [],
    realTitle: function (i, src) { return copyOf(src.id).real.title; },
    realText: function (i, src) { return copyOf(src.id).real.items[i].text; },
    realVisualHtml: function (spec) {
      return '<span class="real-object" aria-hidden="true">' + spec.icon + '</span>';
    },
    activities: Object.keys(DATA.activities).map(activityDef),
    buildRound: function (def, level) {
      var round = [];
      for (var i = 0; i < DATA.perRound; i += 1) round.push(level);
      return round;
    },
    makeQuestion: function (level, index) {
      var question = GENERATORS[level.tipo](level, index);
      var correct = question.options.filter(function (o) { return o.correct; })[0];
      question.explanation = (correct.aria || App.utils.plainText(correct.html)) + '.';
      return question;
    }
  });
})();
