/* ============================================================
   Calculia — Patterns texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: 'Patrones',
    titleH1: '🔵 Patrones',
    instruction: 'Mira la serie. Elige lo que sigue.',
    startButton: 'Empezar a practicar →',
    whatNext: '¿Qué sigue?',
    queSigueAudio: '¿Qué sigue?',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has ganado {n} {nWord}. Ahora tienes {stars} {starsWord}.',
    explicacionCorrecta: '✅ ¡Correcto! Después de la serie viene: ',
    explicacionIncorrectaA: '❌ Eso no sigue el patrón. Lo que sigue es: ',
    pista: '🤔 «{elegida}» no es la respuesta. Mira la serie con calma.',

    /* ---- Pistas socráticas, una por tipo de serie ----
       `pista` se queda como respaldo de showHint(). Cada nivel
       construye la serie de otra manera, así que su pista dice qué
       mirar en esa fila de dibujos: los que se turnan, el grupo que
       se repite, la cuenta de los números o la letra que va con cada
       símbolo. Ninguna dice qué va después. */
    pistaParejas: '🤔 «{elegida}» no sigue el turno. Mira qué dos dibujos se van turnando, uno y otro.',
    pistaGrupos: '🤔 «{elegida}» no sigue lo que se repite. Mira qué se repite: el dibujo o el tamaño del círculo.',
    pistaNumeros: '🤔 «{elegida}» no sigue la cuenta. Mira cuánto suma o baja el número cada vez.',
    pistaCodigo: '🤔 «{elegida}» no es la letra que acompaña al símbolo. Mira qué letra va siempre con cada símbolo.',
    refuerzoTitulo: 'Refuerzo',
    refuerzoIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    transfer: 'Te servirá para ver patrones en el día a día. Por ejemplo, en los días de la semana o en los azulejos del baño.'
  }, 'es');
})();
