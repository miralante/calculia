/* ============================================================
   Calculia — Álgebra: the shared activity engine.
   Used by the seven activity pages (tools/algebra-balance and the other six). Each page names its
   activity and calls App.algebraActivity.start(id). The data is in assets/js/algebra-data.js, the
   questions in algebra-questions.js and the drawings in algebra-model.js.

   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'algebra';
  var GENERATORS = App.AlgebraQuestions.GENERATORS;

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
        for (var i = 0; i < ALGEBRA_DATA.perRound; i += 1) round.push(level);
        return round;
      },
      makeQuestion: function (level, index) {
        var question = GENERATORS[level.tipo](level, index);
        var correct = question.options.filter(function (o) { return o.correct; })[0];
        question.explanation = (correct.aria || App.utils.plainText(correct.html)) + '.';
        return question;
      }
    };
  }

  /* The page names its activity, and the level it practises (its index in the activity's levels).
     Without a level every level of the activity is played. */
  function start(id, levelIndex) {
    var activity = ALGEBRA_DATA.activities[id];
    activity.id = id;
    var levels = levelIndex === undefined ? activity.levels : [activity.levels[levelIndex]];
    App.activityFlow.setup(flowConfig(id, Object.assign({}, activity, { levels: levels })));
  }

  App.algebraActivity = { start: start };
})();
