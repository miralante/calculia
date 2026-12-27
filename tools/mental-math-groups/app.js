/* ============================================================
   Calculia — Contar en grupos: the activity on the shared flow (assets/js/engine/activity-flow.js, mode
   'options'): the groups one by one, the groups in real life, the reminder and the menu of the
   three steps, each with its test. The questions and the drawings are in model.js.
   ============================================================ */
(function () {
  'use strict';

  var G = App.countInGroups;
  var TOOL_ID = 'mental-math-groups';
  function t(key, params) { return App.i18n.t(key, params); }

  /* The levels of a step that are done: one per finished round, and one in all for the mixed step. */
  function levelsOf(step) { return step.levels ? step.levels.length : 1; }

  /* The old progress kept the rounds of each level in groupsCompleted ({ learn1: 2, … }). The
     levels done in a row from the first become the rounds of the step. Runs once. */
  function convertProgress(progress) {
    var old = progress.groupsCompleted;
    if (!old || typeof old !== 'object') return;
    DATA.steps.forEach(function (step) {
      var ids = step.levels ? step.levels.map(function (level) { return level.id; }) : [step.id];
      var done = 0;
      while (done < ids.length && old[ids[done]] > 0) done += 1;
      if (done > 0 && progress.roundsByActivity[step.id] === undefined) progress.roundsByActivity[step.id] = done;
    });
    var rounds = Object.keys(old).reduce(function (sum, id) { return sum + (Number(old[id]) || 0); }, 0);
    if (progress.completedRounds < rounds) progress.completedRounds = rounds;
    delete progress.groupsCompleted;
    App.storage.set(TOOL_ID, progress);
  }

  /* The card of a step: what it is, how hard it is and whether it is done. */
  function detailHtml(step) {
    var rounds = (App.storage.get(TOOL_ID).roundsByActivity || {})[step.id] || 0;
    return t('level.' + step.id + 'Detail') +
      '<span class="practice-stars" role="img" aria-label="' + t('starsCount', { n: step.stars }) + '">' + '⭐'.repeat(step.stars) + '</span>' +
      (rounds >= levelsOf(step) ? '<span class="practice-done">' + t('levelDone') + '</span>' : '');
  }

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    menuPlacement: 'afterReal',
    prepareProgress: convertProgress,
    activities: DATA.steps.map(function (step) {
      return {
        id: step.id,
        picto: step.icon,
        name: function () { return t('level.' + step.id + 'Name'); },
        detail: function () { return detailHtml(step); },
        levels: step.levels
      };
    }),
    levelName: function (level) {
      var step = DATA.steps.filter(function (s) { return s.levels && s.levels.indexOf(level) !== -1; })[0];
      return t('stepLabel', { n: step.levels.indexOf(level) + 1, total: step.levels.length, name: t('level.' + step.id + 'Name') });
    },
    introCard: function () { return { title: t('groupsIntroTitle'), text: t('groupsIntroText') }; },
    intro: DATA.slides.map(function (id) { return { visual: id }; }),
    introCopy: function (i) { return { title: null, text: t('group.' + DATA.slides[i] + 'Caption') }; },
    introVisualAria: function (i) { return G.groupLabel(DATA.slides[i]); },
    visualHtml: G.slideHtml,
    real: DATA.real.map(function (item) { return { visual: item }; }),
    realTitle: function () { return t('groupsFamousTitle'); },
    realText: function (i) { return t('famous.' + DATA.real[i].factKey); },
    realContinueKey: 'groupsContinue',
    realVisualHtml: G.realHtml,
    reminder: {
      title: function () { return t('groupsReminderTitle'); },
      html: G.reminderHtml,
      next: function () { return t('groupsStart'); }
    },
    buildRound: function (step, level) { return G.roundFor(level); },
    makeQuestion: G.makeQuestion
  });
})();
