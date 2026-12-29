/* ============================================================
   Calculia — The round of the activities with a mechanic of their own (placing pieces, ordering
   panels, setting a clock, writing a number). They do not ask one question with options, so they are not on the test
   of the flow (activity-flow-options.js), but their round is the same in all of them. This file has
   that round; the page has its mechanic.

     var round = App.playRound.create({
       toolId     storage key
       levels     function() -> the list of levels; each finished round goes up one
                  (optional: without it the page names the level in start)
       items      function(level) -> the items of one round, already shuffled
       show       function(item, level): paints one item, with its mechanic
       reinforce  { titleKey, introKey }: the missed items are played again at the end of the
                  round (optional; needs round.miss)
     })

     round.progress       the saved progress of the activity
     round.start(level)   starts a round at that level (an object with an id) or, without one,
                          at the level its progress has reached
     round.solved()       the item on screen is done: one star, and «Siguiente»
     round.offerNext()    shows «Siguiente» with no star: the item can be left undone
     round.miss()         notes the item on screen for the reinforcement
     round.replaying()    true while the missed items are played again

   The page has the shared ids: #screenStart (optional), #screenTest, #feedback, #btnNext,
   #progressFill, #progressText, #stars and, when it explains, #explanationWrap and #explanation.
   Everything is painted clean before show(). The achievement screen closes the round.

   Exposes window.App.playRound. Loaded after activity-core.js; needs feedback.js.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  function create(config) {
    var progress = App.storage.progressWith(config.toolId, { stars: 0, completedRounds: 0 });
    var fill = $('#progressFill');
    var btnNext = $('#btnNext');
    var level = null;
    var items = [];
    var index = 0;
    var current = null;
    var session = config.reinforce ? App.reinforce.session({
      titleKey: config.reinforce.titleKey,
      introKey: config.reinforce.introKey,
      show: function (item) { play(item); }
    }) : null;

    function replaying() { return !!session && session.active(); }
    function paintStars() { App.activityCore.paintStars(progress, $('#stars')); }

    /* The bar and its text say the same, as in the flow: the item on screen out of the items of the
       round (or of the «repaso»), so the last one fills the bar. */
    function paintBar() {
      var n = (replaying() ? session.position() : index) + 1;
      var total = replaying() ? session.total() : items.length;
      fill.style.width = ((n / total) * 100) + '%';
      $('#progressText').textContent = n + ' / ' + total;
    }

    function play(item) {
      current = item;
      $('#feedback').textContent = '';
      $('#feedback').className = 'feedback';
      if ($('#explanationWrap')) {
        $('#explanationWrap').classList.add('hidden');
        $('#explanation').textContent = '';
      }
      btnNext.classList.add('hidden');
      paintBar();
      config.show(item, level);
      paintStars();
    }

    function reachedLevel() {
      var levels = config.levels();
      return levels[Math.min(progress.completedRounds || 0, levels.length - 1)];
    }

    function start(chosen) {
      level = chosen || reachedLevel();
      items = config.items(level);
      index = 0;
      if (session) session.begin();
      if ($('#screenStart')) $('#screenStart').classList.add('hidden');
      $('#screenTest').classList.remove('hidden');
      play(items[0]);
    }

    function solved() {
      progress.stars += 1;
      App.activityCore.save(config.toolId, progress);
      paintStars();
      offerNext();
      btnNext.focus();
    }

    function offerNext() { btnNext.classList.remove('hidden'); }

    function miss() { App.reinforce.add(level.id + ':' + index, current); }

    function next() {
      if (replaying()) {
        if (!session.nextItem()) end();
        return;
      }
      index += 1;
      if (index < items.length) {
        play(items[index]);
        return;
      }
      /* consume() starts the mini-round when there is something to play again. */
      if (session && App.reinforce.consume().length > 0) return;
      end();
    }

    function end() {
      $('#screenTest').classList.add('hidden');
      App.activityCore.countRound(progress);
      App.activityCore.celebrate(progress, config.toolId, null, null);
    }

    btnNext.addEventListener('click', next);
    paintStars();

    return {
      progress: progress, start: start, solved: solved, offerNext: offerNext, miss: miss, replaying: replaying
    };
  }

  App.playRound = { create: create };
})();
