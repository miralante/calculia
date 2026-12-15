/* ============================================================
   Calculia — Odd-one-out texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔎 ¿Qué no encaja?',
    instruction: 'Mira los tres dibujos. Toca el que no va con los demás.',
    question: '¿Cuál no encaja?',
    dibujoAria: 'Dibujo',
    explicacionIncorrectaA: '❌ Ese sí encaja con los demás. El que no encaja es: ',
    /* ---- Pista socrática ----
       `pista` se queda como respaldo de showHint(): era la misma para
       todas las preguntas y no decía nada. Esta dice qué hacer con los
       tres dibujos de esta pregunta y nunca dice cuál es el
       intruso. */
    pistaIntruso: '🤔 Ese dibujo no es el intruso. Mira cuáles dos van juntos.',
    transfer: 'Te servirá para ver parecidos y diferencias en la vida real.'
  }, 'es');
})();
