/* ============================================================
   Calculia — Unidades, decenas, centenas: the page's activity, on the three-stage flow.
   Explanation (ten slides: the places of a number, the game of putting the labels in their place,
   then each place), real-life examples, and the test. The choice levels (bloques) are the flow's test.
   The typed levels (writing and reading a number) and the free counter are the page's own practice
   (ownTest): they show in their own screen, with the progress the flow keeps.
   The levels rise with the rounds done (progress.roundsByActivity), as in the flow.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'numbers';
  var ID = NUMBERS_ACTIVITY.id;
  var activity = NUMBERS_DATA.activities[ID];
  activity.id = ID;

  /* The stars of the removed 'positivos y negativos' sub-activity used to live under their own
     storage key ('posneg'). Move them once into this tool's progress so the star total of the
     numbers is kept, then drop the old key. storage.js stops counting 'posneg' after this mark. */
  (function migrateSignedProgress() {
    var progress = App.storage.progressWith(TOOL_ID, { stars: 0, completedRounds: 0, roundsByActivity: {} });
    var legacy = App.storage.get('posneg');
    if (progress.signedLegacyMigrated) return;
    if (typeof legacy.stars !== 'number' && typeof legacy.completedRounds !== 'number') return;
    var migrated = Object.assign({}, progress);
    migrated.stars += legacy.stars || 0;
    migrated.signedLegacyMigrated = true;
    if (App.storage.set(TOOL_ID, migrated)) App.storage.remove('posneg');
  })();

  var GENERATORS = App.numbersModel.GENERATORS;
  var expo = App.i18n.data('expo.' + ID);
  var real = App.i18n.data('real.' + ID);
  var SLIDES = expo.slides;

  /* The levels that are the page's own practice, not the flow's test. */
  var OWN_TYPES = { writeInput: true, lecturaInput: true, counter: true };

  function t(key) { return App.i18n.t(key); }

  /* ---- Own practice: the typed levels and the counter (their modules keep their own logic) ---- */

  var practice = null;   // the round being played in the own screen
  var typing = null;
  var counter = null;

  /* The mini-round of the missed questions (assets/js/feedback.js, App.reinforce.session): it replays
     the typed questions missed in the round, on the same screen. */
  var reinforcement = App.reinforce.session({
    titleKey: 'refuerzoTitulo',
    introKey: 'refuerzoIntro',
    show: showReinforce
  });

  function showReinforce(question) {
    practice.fixed = question;
    renderOwn();
    App.reinforce.paintBar(App.utils.$('#ownProgressFill'), reinforcement);
    App.utils.$('#ownProgressText').textContent = '';
  }

  function ensureTools(ctx) {
    if (typing) return;
    var el = {
      prompt: App.utils.$('#ownPrompt'), options: App.utils.$('#ownOptions'), feedback: App.utils.$('#ownFeedback'),
      explanationWrap: App.utils.$('#ownExplanationWrap'), explanation: App.utils.$('#ownExplanation'), btnNext: App.utils.$('#ownBtnNext'),
      progressFill: App.utils.$('#ownProgressFill'), progressText: App.utils.$('#ownProgressText'), progressBar: App.utils.$('#ownProgressBar'),
      quizCard: App.utils.$('#ownQuizCard')
    };
    typing = App.numbersTyping({
      current: function () { return { level: practice.level, index: practice.index, question: practice.question }; },
      roundCorrect: function () { practice.roundCorrect += 1; },
      wrong: function () { practice.attempts += 1; return practice.attempts; },
      miss: function (key, question) { reinforcement.miss(key, question); },
      next: function () { ownNext(); },
      save: function () { practice.ctx.save(); },
      paintStars: function () { practice.ctx.paintStars(); },
      progress: ctx.progress,
      el: el
    });
    counter = App.numbersCounter({
      progress: ctx.progress,
      save: function () { practice.ctx.save(); },
      paintStars: function () { practice.ctx.paintStars(); },
      endRound: function () { finishOwn(); },
      show: function () {},
      level: function () { return practice.level; },
      el: {
        feedbackEl: el.feedback, progressBar: el.progressBar, quizCard: el.quizCard, optionsEl: el.options,
        btnNext: el.btnNext, progressFill: el.progressFill, progressText: el.progressText,
        counterUI: App.utils.$('#counterUI')
      }
    });
  }

  function renderOwn() {
    practice.attempts = 0;
    practice.question = practice.fixed || GENERATORS[practice.level.tipo](practice.level, practice.index);
    practice.fixed = null;
    if (practice.level.tipo === 'counter') counter.renderCounter(practice.question);
    else if (practice.level.tipo === 'lecturaInput') typing.renderLecturaInput(practice.question);
    else typing.renderEscribirInput(practice.question);
  }

  function startOwn(ctx, level) {
    ensureTools(ctx);
    practice = { ctx: ctx, level: level, index: 0, roundCorrect: 0, attempts: 0, question: null, fixed: null };
    reinforcement.begin();
    ctx.show('#screenOwn');
    renderOwn();
  }

  /* The next question of a typed round; after the last one the round ends, or the mini-round of the
     misses starts, and the round ends when that is over (the session runs finishOwn then). */
  function ownNext() {
    if (reinforcement.active()) {
      reinforcement.nextItem();
      return;
    }
    practice.index += 1;
    if (practice.index >= NUMBERS_DATA.perRound) reinforcement.finish(finishOwn);
    else renderOwn();
  }

  /* Closes a round of own practice: it counts (as a round of the flow does) and shows the achievement
     screen; «A por más» starts the next round of the activity. */
  function finishOwn() {
    var ctx = practice.ctx;
    var progress = ctx.progress;
    progress.roundsByActivity[ID] = (progress.roundsByActivity[ID] || 0) + 1;
    /* completedRounds counts every round of the tool: the achievements read it (as the flow's rounds do). */
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    ctx.save();
    ctx.paintStars();
    App.activityCore.celebrate(progress, TOOL_ID, null, function () { ctx.mode.startTest(ctx); });
  }

  /* An ownTest that declines a level (returns false) lets the flow play the rounds of that level. */
  function ownTest(ctx) {
    var level = App.activityFlow.levelOf(ctx, ctx.current);
    if (!level || !OWN_TYPES[level.tipo]) return false;
    startOwn(ctx, level);
  }

  /* ---- The flow: the explanation, the examples and the test ---- */

  /* A slide with a drawing names it (kind): the lesson draws the number, the game is under the slide. */
  function slideSpec(s) {
    return s.kind ? { kind: s.kind } : {};
  }

  var introSpecs = SLIDES.map(function (s) {
    return s.kind === 'placesLesson' ? { visual: { kind: s.kind } } : slideSpec(s);
  });

  var realSpecs = real.items.map(function (item) { return { visual: { icon: item.icon } }; });

  function makeQuestion(level, index) {
    var question = GENERATORS[level.tipo](level, index);
    var correct = question.options.filter(function (o) { return o.correct; })[0];
    var answer = question.answerText || App.utils.plainText(correct.html);
    question.explanation = answer + '.';
    return question;
  }

  var definition = {
    id: ID,
    picto: activity.picto,
    levels: activity.levels,
    name: function () { return t('activity.' + ID + '.name'); },
    detail: function () { return t('activity.' + ID + '.detail'); },
    intro: introSpecs,
    real: realSpecs
  };

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    reinforce: true,
    ownTest: ownTest,
    ownTestMayDecline: true,
    extraScreens: ['#screenOwn'],
    introHeading: function () { return t('expoInstruction'); },
    intro: introSpecs,
    introCopy: function (i) {
      var s = SLIDES[i];
      return { title: s.title, text: s.intro || '', bullets: s.bullets || [] };
    },
    visualHtml: function (spec) {
      var out = App.numbersPlaces.slideExtra(ID, spec);
      return out && out.visual ? out.visual : '';
    },
    gameHtml: function (slide) {
      var out = App.numbersPlaces.slideExtra(ID, slide);
      return out && out.game ? out.game : '';
    },
    real: realSpecs,
    realTitle: function () { return real.title; },
    realText: function (i) { return real.items[i].text; },
    realVisualHtml: function (spec) {
      return '<span class="real-object" aria-hidden="true">' + spec.icon + '</span>';
    },
    activities: [definition],
    buildRound: function (def, level) {
      var round = [];
      for (var i = 0; i < NUMBERS_DATA.perRound; i += 1) round.push(level);
      return round;
    },
    makeQuestion: makeQuestion
  });
})();
