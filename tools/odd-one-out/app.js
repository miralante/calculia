/* ============================================================
   Calculia — What doesn't fit? (reasoning: thematic coherence).
   The groups are in data.js (DATA[locale].levels). The three-stage flow builds the test,
   in the options mode: three pictures, and the odd one out is the right answer. The level
   rises with the rounds done (roundsByActivity, as in the flow).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'odd-one-out';

  function t(key) { return App.i18n.t(key); }
  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    /* No slides here: there is nothing to review, so the test has no review button. */
    review: 'none',
    activities: [{ id: TOOL_ID, picto: '🔎', name: t('title'), detail: t('instruction'), levels: bank().levels }],
    /* The old progress counted the rounds in completedRounds only: those rounds are this
       activity's, so the level it had reached carries over. */
    prepareProgress: function (progress) {
      if (typeof progress.roundsByActivity[TOOL_ID] !== 'number') {
        progress.roundsByActivity[TOOL_ID] = progress.completedRounds || 0;
      }
    },
    buildRound: function (def, level) {
      return App.utils.shuffle(level.groups).slice(0, bank().perRound);
    },
    makeQuestion: function (group) {
      return {
        prompt: t('question'),
        hint: t('pistaIntruso'),
        options: group.common.concat([group.oddOne]).map(function (picto) {
          return { html: picto, aria: bank().names[picto] || t('dibujoAria'), correct: picto === group.oddOne };
        }),
        explanation: t('explicacionIncorrectaA') + group.oddOne
      };
    }
  });
})();
