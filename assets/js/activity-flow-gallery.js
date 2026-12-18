/* ============================================================
   Calculia — Three-stage activity flow: the 'gallery' mode.

   A set of slides only, with no test: one card at a time, with ← and →. On the
   last slide the button of the activity (config.finishKey) ends it. Ending gives
   one star the first time in the page (as a round gives one), and then the
   achievement screen (App.feedback.celebrate) with «A por más», which goes back
   to the start of the activity. There is no closing screen.

   Options of the activity, besides the core ones (see activity-flow.js):
     finishKey       i18n key of the button of the last slide (optional; default ui.finish)
     practice        function(ctx): the activity's own practice, started by the button of
                     the last slide instead of ending the activity. The activity shows its
                     practice in its own screens (extraScreens, extraMarkup) and closes it
                     itself (the star and the achievement screen are its own).
     practiceKey     i18n key of the button that starts the practice (optional; default
                     ui.startTest)

   Texts: ui.finish, ui.startTest, core.roundComplete.

   Exposes window.App.activityFlow.modes.gallery.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var fill = App.utils.fill;

  function t(key) { return App.i18n.t(key); }

  /* The activity is over: one star for the page (not for every return to the closing screen). */
  function finish(ctx) {
    var s = ctx.mode_state;
    var progress = ctx.progress;
    if (!s.awarded) {
      progress.stars += 1;
      progress.completedRounds = (progress.completedRounds || 0) + 1;
      s.awarded = true;
      ctx.save();
    }
    ctx.paintStars();
    /* No end screen: the achievement screen (celebrate.js) closes the activity on its last slide. */
    App.feedback.celebrate(t('core.roundComplete'), null, App.feedback.starsGoal(progress.stars));
  }

  App.activityFlow.modes.gallery = {
    screens: function () {
      return ['#screenLearn'];
    },

    markup: function () {
      return '';
    },

    /* The last slide carries the button that ends the activity (the arrows and «Empezar otra vez» are
       handled by activity-flow.js). An activity with its own practice (config.practice) shows
       «Empezar a practicar» there instead: the button starts the practice. */
    paintIntro: function (ctx) {
      var last = ctx.state.intro === ctx.config.intro.length - 1;
      var button = $('#introContinue');
      var key = ctx.config.practice
        ? (ctx.config.practiceKey || 'ui.startTest')
        : (ctx.config.finishKey || 'ui.finish');
      var label = button.querySelector('span');
      if (label) {
        /* The key goes with the text: a change of language must not put back the label
           of the button of the examples («Ver ejemplos reales»). */
        label.setAttribute('data-i18n', key);
        label.textContent = t(key);
      } else {
        button.textContent = t(key);
      }
      button.className = 'btn';
      button.classList.toggle('hidden', !last);
    },

    bind: function () {
    },

    /* The slides are the whole activity: their button finishes it. With a practice of its
       own (config.practice), the button starts that practice instead. */
    introContinue: function (ctx) {
      if (ctx.config.practice) {
        ctx.config.practice(ctx);
        return true;
      }
      finish(ctx);
      return true;
    }
  };
})();
