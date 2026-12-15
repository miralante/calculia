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
    whatNext: '¿Qué sigue?',
    explicacionIncorrectaA: '❌ Eso no sigue el patrón. Lo que sigue es: ',

    /* ---- Pistas socráticas, una por tipo de serie ----
       `pista` se queda como respaldo de showHint(). Cada nivel
       construye la serie de otra manera, así que su pista dice qué
       mirar en esa fila de dibujos: los que se turnan, el grupo que
       se repite, la cuenta de los números o la letra que va con cada
       símbolo. Ninguna dice qué va después. */
    pistaParejas: '🤔 Ese no sigue el turno. Mira qué dos dibujos se van turnando, uno y otro.',
    pistaGrupos: '🤔 Ese no sigue lo que se repite. Mira qué se repite: el dibujo o el tamaño del círculo.',
    pistaNumeros: '🤔 Ese no sigue la cuenta. Mira cuánto suma o baja el número cada vez.',
    pistaCodigo: '🤔 Esa no es la letra que acompaña al símbolo. Mira qué letra va siempre con cada símbolo.',
    transfer: 'Sirve para ver patrones en el día a día: en los días de la semana o en los azulejos.'
  }, 'es');
})();
