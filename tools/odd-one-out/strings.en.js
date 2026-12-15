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
    question: 'Which one does not belong?',
    dibujoAria: 'Picture',
    explicacionIncorrectaA: '❌ That one does go with the others. The odd one out is: ',
    /* ---- The Socratic hint ----
       `pista` stays as showHint()'s fallback: it was the same sentence
       for every question and said nothing. This one says what to do
       with the three drawings in front of you and never names the
       intruder. */
    pistaIntruso: '🤔 That picture is not the odd one out. See which two go together.',
    transfer: 'It helps you spot likenesses and differences in real life.'
  }, 'en');
})();
