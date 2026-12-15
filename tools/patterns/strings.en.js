/* ============================================================
   Calculia — Patterns texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: 'Patterns',
    titleH1: '🔵 Patterns',
    instruction: 'Look at the series. Choose what comes next.',
    whatNext: 'What comes next?',
    explicacionIncorrectaA: "❌ That doesn't follow the pattern. What comes next is: ",

    /* ---- One Socratic hint per kind of series ----
       `pista` stays as showHint()'s fallback. Each level builds its
       series in a different way, so its hint says what to look at in
       that row of pictures: the two that take turns, the group that
       repeats, the numbers counting up, the letter that goes with
       each symbol. None of them says what comes next. */
    pistaParejas: '🤔 That one does not follow the turns. See which two pictures take turns, one after the other.',
    pistaGrupos: '🤔 That one does not follow what repeats. See what repeats: the picture or the size of the circle.',
    pistaNumeros: '🤔 That one does not follow the count. See how much the number goes up or down each time.',
    pistaCodigo: '🤔 That one is not the letter that goes with the symbol. See which letter always goes with each symbol.',
    transfer: 'It helps you spot patterns in daily life. For example, in the days of the week or the tiles in the bathroom.'
  }, 'en');
})();
