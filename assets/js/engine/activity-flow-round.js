/* ============================================================
   Calculia — Three-stage activity flow: the round of the 'options' test.

   A round is ten questions, shuffled. With config.reinforce, the questions missed in it are
   asked again at the end, in a mini-round, until they are all right (App.reinforce, feedback.js).
   Then the achievement screen closes it.

     round.start(ctx, paint)  builds the round of the activity picked, at the level its progress
                              has reached, and paints its first question. paint(ctx) draws
                              ctx.mode_state.question.
     round.position(ctx)      { index, total } of the question on screen, for the bar
     round.miss(ctx)          notes the question on screen for the reinforcement
     round.next(ctx)          the next question, the reinforcement or the end of the round

   Exposes window.App.activityFlow.round. Loaded after activity-flow.js.
   ============================================================ */
(function () {
  'use strict';

  /* The questions of one test: the standard of the suite (diseno.md §14). */
  var ROUND_SIZE = 10;

  function t(key, params) { return App.i18n.t(key, params); }

  function ask(ctx, question) {
    var s = ctx.mode_state;
    s.question = question;
    s.answered = false;
    s.attempts = 0;
    s.paint(ctx);
  }

  function start(ctx, paint) {
    var s = ctx.mode_state;
    var config = ctx.config;
    var def = ctx.current || config;
    var level = ctx.current ? App.activityFlow.levelOf(ctx, ctx.current) : null;
    App.utils.drawRoundReset();
    var types = config.buildRound(def, level);
    /* Every test has ten questions (diseno.md §14). The engine checks it here, so an activity
       cannot ship a round of another size: the browser check and the player both see it. */
    if (types.length !== ROUND_SIZE) {
      throw new Error('calculia: el test de «' + (config.toolId || '?') + '» tiene ' + types.length +
        ' preguntas; debe tener ' + ROUND_SIZE + ' (diseno.md §14)');
    }
    var questions = types.map(function (type, i) { return config.makeQuestion(type, i, def); });
    /* Shuffled by the one shuffle engine (assets/js/shuffle-engine.js, tecnico.md §2.2.1),
       unless the activity keeps its order. */
    s.round = App.shuffle.round(questions, config.keepOrder);
    s.qIndex = 0;
    s.inReinforce = false;
    s.replay = [];
    s.replayIndex = 0;
    s.paint = paint;
    if (config.reinforce) {
      App.reinforce.banner.hide();
      App.reinforce.start(function (misses) { startReinforce(ctx, misses); });
    }
    ctx.show('#screenTest');
    ask(ctx, s.round[0]);
  }

  /* The questions missed in the round, replayed until they are all right. */
  function startReinforce(ctx, misses) {
    var s = ctx.mode_state;
    s.replay = misses.map(function (f) { return f.payload; });
    s.replayIndex = 0;
    s.inReinforce = true;
    App.reinforce.banner.set(t('ui.reinforceTitle') + ' — ' + t('ui.reinforceIntro', { n: s.replay.length }));
    ask(ctx, s.replay[0]);
  }

  function position(ctx) {
    var s = ctx.mode_state;
    return s.inReinforce
      ? { index: s.replayIndex, total: s.replay.length }
      : { index: s.qIndex, total: s.round.length };
  }

  function miss(ctx) {
    var s = ctx.mode_state;
    if (ctx.config.reinforce && !s.inReinforce) App.reinforce.add('q' + s.qIndex, s.question);
  }

  function next(ctx) {
    var s = ctx.mode_state;
    if (s.inReinforce) {
      s.replayIndex += 1;
      if (s.replayIndex < s.replay.length) {
        ask(ctx, s.replay[s.replayIndex]);
        return;
      }
      s.inReinforce = false;
      App.reinforce.clear();
      App.reinforce.banner.hide();
      end(ctx);
      return;
    }
    s.qIndex += 1;
    if (s.qIndex < s.round.length) {
      ask(ctx, s.round[s.qIndex]);
      return;
    }
    /* With reinforcement, consume() replays the misses first: it starts the mini-round
       and returns the list, or returns [] when there is nothing to replay. */
    if (ctx.config.reinforce && App.reinforce.consume().length > 0) return;
    end(ctx);
  }

  /* No end screen: the achievement screen (celebrate.js) closes the round, and «A por más» goes back
     to the entry point of the activity. The save and the screen are the core's. */
  function end(ctx) {
    var progress = ctx.progress;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    if (ctx.current) {
      progress.roundsByActivity[ctx.current.id] = (progress.roundsByActivity[ctx.current.id] || 0) + 1;
    }
    App.activityCore.celebrate(progress, ctx.config.toolId, ctx.config.celebrateKey, null);
  }

  App.activityFlow.round = { start: start, position: position, miss: miss, next: next };
})();
