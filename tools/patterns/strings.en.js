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
    startButton: 'Start practising →',
    whatNext: 'What comes next?',
    queSigueAudio: 'What comes next?',
    btnMenu: 'Back to start',
    endSummary: 'You won {n} {nWord}. You now have {stars} {starsWord}.',
    explicacionCorrecta: '✅ Correct! Next in the series comes: ',
    explicacionIncorrectaA: "❌ That doesn't follow the pattern. What comes next is: ",
    pista: '🤔 «{elegida}» is not the answer. Look at the sequence calmly.',

    /* ---- One Socratic hint per kind of series ----
       `pista` stays as showHint()'s fallback. Each level builds its
       series in a different way, so its hint says what to look at in
       that row of pictures: the two that take turns, the group that
       repeats, the numbers counting up, the letter that goes with
       each symbol. None of them says what comes next. */
    pistaParejas: '🤔 «{elegida}» does not follow the turns. See which two pictures take turns, one after the other.',
    pistaGrupos: '🤔 «{elegida}» does not follow what repeats. See what repeats: the picture or the size of the circle.',
    pistaNumeros: '🤔 «{elegida}» does not follow the count. See how much the number goes up or down each time.',
    pistaCodigo: '🤔 «{elegida}» is not the letter that goes with the symbol. See which letter always goes with each symbol.',
    refuerzoTitulo: 'Reinforcement',
    refuerzoIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    transfer: 'It helps you spot patterns in daily life. For example, in the days of the week or the tiles in the bathroom.'
  }, 'en');
})();
