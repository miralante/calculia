/* ============================================================
   Calculia — Word problems: the questions of «Resuelve problemas» (adding, subtracting,
   multiplying, dividing) and of «Factorización». The page does not run its own test: the
   three-stage flow (assets/js/activity-flow.js) builds it, in the options mode of the
   standard test. This file gives the flow what these pages share: the statement (from
   strings.<locale>.js, problems.<id>, filled with the numbers of data.js), the hint, the
   explanation and the answer, typed or chosen.

   App.wordProblems.flowConfig({ toolId, icon, typed }) returns the setup config of a page:
     typed    true: the child types the answer in the box of the flow (typedAnswers).
              false: the child picks it from three answers (the right one and the two
              wrong ones of data.js).
   Both ways are socratic: the first miss shows the hint, the second the explanation.
   Loaded after activity-flow-options.js, which it uses through App.activityFlow.
   ============================================================ */
(function () {
  'use strict';

  function t(key) { return App.i18n.t(key); }

  /* The question of one problem, as the flow asks it. */
  function question(p, typed) {
    var values = { a: p.a, b: p.b, r: p.answer };
    var q = {
      prompt: App.activityFlow.fill(t('problems.' + p.id), values),
      hint: t('hint'),
      explanation: App.activityFlow.fill(t('explain'), values),
      visual: '<span aria-hidden="true">' + p.icon + '</span>'
    };
    if (typed) {
      q.input = { answer: p.answer };
    } else {
      q.options = [p.answer].concat(p.wrong).map(function (value) {
        return { html: String(value), aria: String(value), correct: value === p.answer };
      });
    }
    return q;
  }

  App.wordProblems = {
    flowConfig: function (opts) {
      var typed = !!opts.typed;
      return {
        toolId: opts.toolId,
        test: 'options',
        socratic: true,
        typedAnswers: typed,
        /* No slides here: the explanation comes after each answer, so the test has no review button. */
        review: 'none',
        /* One activity, no menu: its name is the page's title. */
        activities: [{ id: 'problems', picto: opts.icon, name: t('title'), detail: t('instruction') }],
        buildRound: function () { return App.utils.shuffle(DATA.problems.slice()); },
        makeQuestion: function (p) { return question(p, typed); }
      };
    }
  };
})();
