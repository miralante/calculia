/* ============================================================
   Calculia — Descomponer números: the page starts its mode.
   The engine is assets/js/head-math-activity.js; data.js names which mode this is. The engine
   sets up its screens when the page is ready, so the start waits for DOMContentLoaded.
   ============================================================ */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    App.headMathActivity.start(HEAD_MATH_ACTIVITY.mode);
  });
})();
