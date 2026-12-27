/* ============================================================
   Calculia — Pares e impares: Agrupa los números mayores que 9.
   The page is the sets game alone (assets/js/families/parity/parity-group.js): the round starts
   at once, with no explanation before it. The engine (activity-flow.js) builds
   the page's own stages; this file names the activity and its range.
   ============================================================ */
(function () {
  'use strict';

  var t = App.i18n.t;

  App.activityFlow.setup({
    toolId: 'parity',
    /* One entry: the progress keeps the key of the activity (parity) and its round count
       (agrupaBig), as before the split. */
    activities: [
      {
        id: 'agrupaBig',
        picto: '🔟',
        tile: 10,
        name: function () { return t('group.agrupaBig.name'); },
        detail: function () { return t('group.agrupaBig.detail'); },
        intro: [{}],
        real: []
      }
    ],
    extraMarkup: App.parityGroup.MARKUP,
    extraScreens: ['#screenGame'],
    test: 'options',
    practiceFromStart: true,
    ownTest: function (ctx) { App.parityGroup.start(ctx, DATA.range); },
    buildRound: function () { return []; },
    makeQuestion: function (item) { return item; },
    /* One slide with no picture, under the game: the game starts at once, so the slide is never shown. */
    intro: [{}],
    introCopy: function () { return { title: '', text: '' }; },
    real: [],
    visualHtml: function () { return ''; },
    review: 'none'
  });
})();
