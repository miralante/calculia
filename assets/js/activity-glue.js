/* ============================================================
   Calculia — Activity glue: the progress and round helpers that the hand-rolled activities
   repeat in their own app.js.

   An activity asks for them with App.activityGlue(host) and keeps its own variables. The host
   gives getters, not values, because an activity may reassign its progress object (numbers does)
   or declare its screens after the glue line. The helpers themselves live in activity-core.js
   (save, paintStars, celebrate, screen switch, menu back): this file only binds them to a host.
   The activity keeps everything else.

   host: {
     toolId:      the storage key (TOOL_ID),
     progress():  the activity's progress object,
     starsEl():   the element that shows the star count,
     activity():  the current activity definition (needs .levels and .id),
                  read by the activity's own code
   }
   The "A por más" button of the achievement screen reloads the page: that is the
   entry point of the activity (see navigation-flow.md).

   endRound(options) takes what differs between activities, all optional:
     celebrateKey: the congratulation (default 'core.roundComplete').
   There is no end-of-round screen: the achievement screen closes the round.
   ============================================================ */
(function () {
  'use strict';

  App.activityGlue = function (host) {
    function save() {
      App.activityCore.save(host.toolId, host.progress());
    }

    function paintStars() {
      App.activityCore.paintStars(host.progress(), host.starsEl());
    }

    // The level of the current activity, from the rounds completed so far.
    function levelFromProgress() {
      var levels = host.activity().levels;
      return levels[Math.min(host.progress().completedRounds || 0, levels.length - 1)];
    }

    // Closes a round: counts it and shows the achievement screen (celebrate.js). That returns the
    // person to the entry point of the activity (App.navigation.entry in celebrate.js).
    function endRound(options) {
      var opts = options || {};
      var progress = host.progress();
      progress.completedRounds = (progress.completedRounds || 0) + 1;
      App.activityCore.celebrate(progress, host.toolId, opts.celebrateKey, null);
    }

    return {
      save: save,
      paintStars: paintStars,
      levelFromProgress: levelFromProgress,
      endRound: endRound
    };
  };
})();
