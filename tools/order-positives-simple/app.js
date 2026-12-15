/* ============================================================
   Calculia — Ordering numbers (positives).
   Levels, slides and examples are in data.js; the three stages and
   the questions are shared in assets/js/number-sort.js.
   ============================================================ */
(function () {
  'use strict';

  App.numberSort.setup({
    toolId: 'order-positives-simple',
    legacyToolId: 'order-numbers',
    levels: DATA.levels.slice(0, 1),
    concepts: DATA.concepts,
    examples: DATA.examples,
    buildRound: function (level) {
      return App.utils.shuffle(App.numberSort.makeRound(level, DATA.perRound));
    }
  });
})();
