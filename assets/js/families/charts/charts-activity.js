/* ============================================================
   Calculia — Datos y gráficos: the shared activity engine.
   Used by the nine activity pages (tools/charts-*). Each page names its activity and calls
   App.chartsActivity.start(id). The data is in assets/js/families/charts/charts-data.js; the questions are in
   charts-questions.js.

   The three-stage flow (assets/js/engine/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  App.chartsActivity = App.activityFamily.adapter({
    toolId: 'charts',
    data: CHARTS_DATA,
    generators: App.ChartsQuestions.GENERATORS
  });
})();
