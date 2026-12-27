/* ============================================================
   Calculia — factorization.
   The ten problems are in data.js and their texts in strings.<locale>.js. The
   three-stage flow (assets/js/engine/activity-flow.js) builds the test; word-problems.js
   gives it the questions.
   ============================================================ */
(function () {
  'use strict';

  App.activityFlow.setup(App.wordProblems.flowConfig({
    toolId: 'factorization',
    icon: '🌳',
    typed: false
  }));
})();
