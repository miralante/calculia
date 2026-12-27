/* ============================================================
   Calculia — the shared activity engine of this family.
   Used by the pages of the family. Each page names its activity and calls
   App.mentalMathActivity.start(id). The data is in mental-math-data.js.

   The three-stage flow (assets/js/engine/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  App.mentalMathActivity = App.activityFamily.adapter({
    toolId: 'mental-math',
    data: MENTAL_MATH_DATA,
    generators: App.mentalMathModel.GENERATORS
  });
})();
