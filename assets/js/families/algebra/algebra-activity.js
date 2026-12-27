/* ============================================================
   Calculia — Álgebra: the shared activity engine.
   Used by the seven activity pages (tools/algebra-balance and the other six). Each page names its
   activity and calls App.algebraActivity.start(id). The data is in assets/js/families/algebra/algebra-data.js, the
   questions in algebra-questions.js and the drawings in algebra-model.js.

   The three-stage flow (assets/js/engine/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  App.algebraActivity = App.activityFamily.adapter({
    toolId: 'algebra',
    data: ALGEBRA_DATA,
    generators: App.AlgebraQuestions.GENERATORS
  });
})();
