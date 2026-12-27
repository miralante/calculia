/* ============================================================
   Calculia — Mayor, menor o igual: the page's activity, on the three-stage flow.
   Three stages (assets/js/engine/activity-flow.js): the explanation (one card with its rules), the
   real-life examples (one at a time) and the test ('options': one question per slide, with the
   achievement screen). The questions come from the comparison generator in numbers-model.js;
   the levels in numbers-data.js; the texts in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'numbers';
  var ID = NUMBERS_ACTIVITY.id;
  var activity = NUMBERS_DATA.activities[ID];
  activity.id = ID;

  var GENERATORS = App.numbersModel.GENERATORS;
  var expo = App.i18n.data('expo.' + ID);
  var real = App.i18n.data('real.' + ID);

  function t(key) { return App.i18n.t(key); }

  /* A round is ten comparisons of the level picked (the flow picks it from the rounds done). */
  function buildRound(def, level) {
    var round = [];
    for (var i = 0; i < NUMBERS_DATA.perRound; i += 1) round.push(level);
    return round;
  }

  /* The generator makes the pair and its three signs. Its answer sentence ("4 < 9") is the
     explanation of a wrong answer, as in the old test. */
  function makeQuestion(level, index) {
    var question = GENERATORS[level.tipo](level, index);
    question.explanation = question.answerText + '.';
    return question;
  }

  /* The explanation is one card: its rules as a list, and the note under them. */
  function explanationCard() {
    var items = (expo.bullets || []).map(function (line) { return '<li>' + line + '</li>'; }).join('');
    return {
      title: expo.title,
      text: expo.intro,
      html: '<ul>' + items + '</ul>' + (expo.note ? '<p class="expo-note">' + expo.note + '</p>' : '')
    };
  }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    reinforce: true,
    introHeading: function () { return t('expoInstruction'); },
    introCard: explanationCard,
    /* The one slide has no picture or own sentence: the card above says everything. */
    intro: [{}],
    introCopy: function () { return null; },
    real: real.items.map(function (item, i) { return { visual: i }; }),
    realTitle: function () { return real.title; },
    realVisualHtml: function (i) {
      return '<span class="real-object" aria-hidden="true">' + real.items[i].icon + '</span>';
    },
    realText: function (i) { return real.items[i].text; },
    activities: [{
      id: ID,
      picto: activity.picto,
      name: function () { return t('activity.' + ID + '.name'); },
      detail: function () { return t('activity.' + ID + '.detail'); },
      levels: activity.levels
    }],
    buildRound: buildRound,
    makeQuestion: makeQuestion
  });
})();
