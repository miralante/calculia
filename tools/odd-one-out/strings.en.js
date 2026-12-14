/* ============================================================
   Calculia — Odd-one-out texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔎 What doesn\'t belong?',
    instruction: 'Look at the three pictures. Tap the one that does not go with the others.',
    startButton: 'Start practising →',
    question: 'Which one does not belong?',
    dibujoAria: 'Picture',
    btnMenu: 'Back to start',
    endSummary: 'You won {n} {nWord}. You now have {stars} {starsWord}.',
    rondaCompletadaTitulo: 'Round complete!',
    explicacionCorrecta: '✅ Correct! That is the one that does not go with the others.',
    explicacionIncorrectaA: '❌ That one does go with the others. The odd one out is: ',
    pista: '🤔 «{elegida}» is not the answer. Look at the three pictures calmly.',
    /* ---- The Socratic hint ----
       `pista` stays as showHint()'s fallback: it was the same sentence
       for every question and said nothing. This one says what to do
       with the three drawings in front of you and never names the
       intruder. */
    pistaIntruso: '🤔 «{elegida}» is not the odd one out. See which two go together.',
    refuerzoTitulo: 'Reinforcement',
    refuerzoIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    transfer: 'It helps you spot likenesses and differences in real life.'
  }, 'en');
})();
