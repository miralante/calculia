/* ============================================================
   Calculia — Textos de Medidas (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Las preguntas de cada medida (longitud, peso, capacidad) NO están
   aquí: viven en data.js, porque cada una lleva su propia respuesta
   correcta y sus dos respuestas falsas escritas a mano.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '📏 Medidas y escalas',
    instruction: 'Elige qué quieres practicar',
    /* En plural, para cuando la pregunta habla de varios. El español lo pide
       aunque el inglés lo forme igual: la forma no se calcula en código */
    activity: {
      medidas: { name: 'Medidas', detail: 'Metros, kilos y litros.' },
      escalera: { name: 'La escalera', detail: 'Cada escalón, por 10.' }
    },
  }, 'es');
})();
