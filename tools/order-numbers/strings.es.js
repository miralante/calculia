/* ============================================================
   Calculia — Ordenar números (grupo): textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '📶 Ordenar números',
    instruction: 'Elige qué números quieres ordenar.',

    group: {
      comparar: { name: 'Mayor, menor o igual', detail: '¿Qué signo va entre los dos? <, > o =.' },
      positives: { name: 'Ordenar positivos', detail: 'Pon en fila los positivos, del menor al mayor.' },
      negatives: { name: 'Ordenar negativos', detail: 'Pon en fila los negativos, del menor al mayor.' },
      fractions: { name: 'Ordenar fracciones', detail: '¿Qué fracción es la más pequeña? Ordénalas.' },
      decimals: { name: 'Ordenar decimales', detail: '¿Qué decimal es el más pequeño? Ordénalos.' }
    }
  }, 'es');
})();
