/* ============================================================
   Calculia — The stages of the learning section.

   An activity page explains itself in one section, screenLearn. Its stages
   are blocks inside it, one for each kind of explanation:
     learnExplain   the explanation (the lesson, the slides)
     learnReal      the real-life examples
     learnReminder  the rule once more, before the test
   The page shows the section with its own screen switch, and then picks the
   stage with pick(): only one stage shows at a time. The flow pages
   (activity-flow.js) use the same ids; they show their stages themselves.

   Exposes window.App.learnStages.pick(stage), with stage 'explain', 'real' or
   'reminder'. A stage whose block is not on the page is skipped.
   ============================================================ */
(function () {
  'use strict';

  var STAGE_IDS = { explain: 'learnExplain', real: 'learnReal', reminder: 'learnReminder' };

  App.learnStages = {
    pick: function (stage) {
      Object.keys(STAGE_IDS).forEach(function (name) {
        var el = document.getElementById(STAGE_IDS[name]);
        if (el) el.classList.toggle('hidden', name !== stage);
      });
    }
  };
})();
