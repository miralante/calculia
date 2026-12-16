/* ============================================================
   Calculia — Riddles (logic).
   The riddles are in data.js (DATA[locale], one list per language). The three-stage flow
   builds the test, in the options mode: the riddle is the prompt and the three answers are
   the options. Errors are never punished: the person is encouraged to try again.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'riddles';
  var PER_ROUND = 10;

  function t(key) { return App.i18n.t(key); }
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    /* No slides here: there is nothing to review, so the test has no review button. */
    review: 'none',
    activities: [{ id: TOOL_ID, picto: '🧩', name: t('title'), detail: t('instruction') }],
    buildRound: function () {
      return App.utils.shuffle(bank()).slice(0, PER_ROUND);
    },
    makeQuestion: function (item) {
      return {
        prompt: item.text,
        hint: t('pistaAdivinanza'),
        options: item.options.map(function (text, i) {
          return { html: text, aria: text, correct: i === item.correct };
        }),
        explanation: App.activityFlow.fill(t('explicacionSolucion'), { r: item.answer })
      };
    }
  });
})();
