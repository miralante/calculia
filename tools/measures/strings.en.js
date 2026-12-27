/* ============================================================
   Calculia — Measures texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   The questions for each measure (length, weight, capacity) are NOT
   here: they live in data.js, because each one carries its own correct
   answer and its two hand-written wrong answers.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '📏 Measures and scales',
    instruction: 'Choose what you want to practise',
    /* In the plural, for when the question talks about several. Spelled out
       rather than built in code, so another language can differ */
    activity: {
      medidas: { name: 'Measures', detail: 'Metres, kilos and litres.' },
      escalera: { name: 'The ladder', detail: 'Each step, times 10.' }
    },
  }, 'en');
})();
