/* ============================================================
   Calculia — Contar en grupos: the page is the walkthrough. Its screens are in index.html and
   its logic in assets/js/mental-math-groups.js. Leaving it goes back to the hub.
   ============================================================ */
(function () {
  'use strict';

  var progress = App.storage.progressWith('mental-math', { stars: 0, completedRounds: 0 });
  var groups = App.mentalMathGroups({
    progress: progress,
    leave: function () { window.location.href = '../mental-math/'; }
  });
  groups.start();
})();
