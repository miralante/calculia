/* ============================================================
   Calculia — Activity core: the helpers that the three-stage flow (activity-flow.js) and the
   hand-rolled activities both need. There is ONE definition of each here:
   the flow and the hand-rolled activities call these, they do not repeat them.

   - showOnly(screens, screen): shows one screen of the list and hides the others. It is the
     screen switch of every activity (the flow's screens and the hand-rolled screens alike).
   - screenSwitch(screens)(screen): the same, as a function of the screen list (App.screenSwitch).
   - menuBack(menuId), menuSubtitle(), backStep(): the header's «← Volver» from a sub-activity.
   - save(toolId, progress), paintStars(progress, el): the progress and the stars.
   - countRound(progress, { activityId }): counts a finished round and gives its star, without
     saving. It is the one place that writes stars, completedRounds and roundsByActivity; a page
     on the flow calls ctx.closeRound (activity-flow.js), which calls this.
   - celebrate(progress, toolId, celebrateKey, onAgain): closes a round whose progress is already
     counted: saves it and shows the achievement screen (feedback.js). onAgain is «A por más»
     when it goes to the next step of a chain; without it, the button returns to the entry point.

   Loaded before activity-flow.js and the hand-rolled activities (their pages load it first).
   Exposes window.App.activityCore, and App.screenSwitch, App.menuBack, App.menuSubtitle, App.backStep.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  /* Shows the screen given and hides the others of the list. */
  function showOnly(screens, screen) {
    screens.forEach(function (p) { p.classList.toggle('hidden', p !== screen); });
  }

  /* A screen switch over a fixed list: App.screenSwitch([screens])(screen). */
  App.screenSwitch = function (screens) {
    return function (screen) { showOnly(screens, screen); };
  };

  /* The header's «← Volver» from a sub-activity: when the menu screen is hidden, it shows the menu
     again and hides the screen that is open, and the link does not navigate (returns true). When
     the menu is already showing, or the page has no menu, it returns false and the link goes to
     the hub (suite-chrome.js). */
  App.menuBack = function (menuId) {
    var menu = $(menuId);
    if (!menu || !menu.classList.contains('hidden')) return false;
    showOnly([].slice.call(document.querySelectorAll('main section')), menu);
    menu.classList.remove('hidden');
    App.menuSubtitle();
    return true;
  };

  /* The header's subtitle on a menu screen: the page's own name when its h1 names one (its hub card,
     assets/js/hub-subtitle.js), otherwise none. Every time the menu is shown again, so the name of
     the sub-activity played last does not stay in the header. */
  App.menuSubtitle = function () {
    if (!App.suiteChrome) return;
    if (!(App.hubSubtitle && App.hubSubtitle.apply())) App.suiteChrome.setSubtitle('');
  };

  /* The default step of every activity with a menu screen (#screenMenu). activity-flow.js takes
     the step itself when its activity has a menu, and otherwise falls back to this one. */
  App.backStep = function () { return App.menuBack('#screenMenu'); };

  App.activityCore = {
    showOnly: showOnly,

    save: function (toolId, progress) {
      App.storage.set(toolId, progress);
    },

    paintStars: function (progress, starsEl) {
      App.chrome.paintStars(progress.stars, starsEl);
    },

    /* One more round of the tool (the achievements read completedRounds) and of its activity, when
       it names one (the level rises with roundsByActivity). A finished round gives one star, and
       nothing else does: never an answer on its own. */
    countRound: function (progress, options) {
      var o = options || {};
      progress.stars = (progress.stars || 0) + 1;
      progress.completedRounds = (progress.completedRounds || 0) + 1;
      if (o.activityId) {
        progress.roundsByActivity = progress.roundsByActivity || {};
        progress.roundsByActivity[o.activityId] = (progress.roundsByActivity[o.activityId] || 0) + 1;
      }
    },

    celebrate: function (progress, toolId, celebrateKey, onAgain) {
      App.storage.set(toolId, progress);
      App.feedback.celebrate(
        App.i18n.t(celebrateKey || 'core.roundComplete'),
        onAgain || null,
        App.feedback.starsGoal(progress.stars)
      );
    }
  };
})();
