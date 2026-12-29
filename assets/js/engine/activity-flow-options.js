/* ============================================================
   Calculia — Three-stage activity flow: the 'options' test mode.

   One question at a time: this file builds the screen of the test, paints each question and
   moves between the test, the slides and the menu. The rest of the test is in two files:
     activity-flow-judge.js  what a right and a wrong answer do (config.socratic)
     activity-flow-round.js  the ten questions of a round, the reinforcement and the end

   Options of the activity, besides the core ones (see activity-flow.js):
     keepOrder       true keeps the order of the round and of the options. By default the
                     engine shuffles both (tecnico.md §2.2.1). A question can keep its own
                     options with keepOrder too, only as a documented exception
     socratic        true for the socratic feedback (activity-flow-judge.js)
     review          'back' (default) puts «← Repasar la explicación» in the
                     test; 'rule' puts «Repasar la regla» under the question and
                     reopens the slides from it; 'none' puts no review button.
                     A page with no slides and no introCard never has the «back»
                     button: it needs no 'none'
     reinforce       true (the default of an options test; false opts out): the questions
                     missed in the round are replayed, in a mini-round, until they are all
                     right (needs feedback.js)
     menuPlacement   'afterReal': the menu of activities comes after the
                     examples, and the slides are shared by all of them. Without
                     it (default) the menu comes first and each activity has its
                     own slides (activities[i].intro and .real)
     typedAnswers    true: a question may ask for a typed number instead of
                     options (needs socratic): question.input = { answer }
     audio           true: a question may be read aloud (question.speak), with a
                     «Escuchar otra vez» button to hear it again
     ownTest         function(ctx): the activity's own practice, shown in place of
                     the rounds of questions (buildRound and makeQuestion are not
                     used). It gets the context: ctx.show, ctx.paintIntro, ctx.progress
                     (optional). A page with its own practice has no test screen:
                     screenTest is not built, since no question is ever shown.
     ownTestMayDecline true: ownTest can return false to leave a level to the rounds of
                     questions, so the test screen is built too (optional)
     practiceFromStart true: ownTest starts with the page, not after the slides (optional)
     skipReal        true: no real-life stage; a menu entry can have its own skipReal (optional)
     levelName       function(level) -> the level badge of the test (optional)
     celebrateKey    i18n key of the text of the achievement screen (optional)
   A question is { prompt, hint, options, explanation } and may carry visual
   (the HTML of a picture, shown when socratic or testVisuals; no picture hides
   its box), visualAria, legend (a line under the picture). options is
   [{ html, aria, correct }]; aria is only needed when the html does not read well. Instead of options: input { answer } (typedAnswers),
   and speak (the text read aloud, audio). explanationVisual is the picture of
   the explanation (socratic); it also comes with the hint, so it must not give the answer away.
   solvedVisual is the picture that takes the place of visual once the answer is right.
   Above the slides, the line that names the activity (its icon and its name).
   It is left out when the activity carries the name the header already shows
   —the tool's own name— so the screen never repeats the title and its icon.
   buildRound(def, level) receives the menu entry and its level (if any).
   The mode can also be 'gallery' (activity-flow-gallery.js): slides only, no test.

   Texts: btnMenu, core.roundComplete, ui.review
   (review 'back'), ui.reviewRule and ui.backToPractice (review 'rule'),
   ui.hintPrefix, ui.wrongPrefix and ui.rightPrefix (socratic), ui.reinforceTitle
   and ui.reinforceIntro (reinforce), ui.newRound and the menu back key.
   The praise of a right answer is not a text of the activity: it comes from
   App.feedback.success (feedback.js), like in the socratic branch.

   Exposes window.App.activityFlow.modes.options.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  function t(key, params) { return App.i18n.t(key, params); }

  function hasMenu(config) { return App.activityFlow.hasMenu(config); }
  /* The test of the rounds is built unless the activity is all its own practice (ownTest); an activity
     whose ownTest declines some levels (ownTestMayDecline) keeps its rounds too. */
  function testMarkup(config) { return !config.ownTest || !!config.ownTestMayDecline; }

  /* The menu comes first (each activity has its own slides), or after the examples. */
  function menuFirst(config) { return hasMenu(config) && config.menuPlacement !== 'afterReal'; }
  function isRule(config) { return config.review === 'rule'; }

  /* The test stage of this mode, built from the config: the activities differ in
     their review button, in the picture of the question and in the closing screen. */
  function testOptionsHtml(config, hasReview) {
    var rule = isRule(config);
    var visual = config.socratic || config.testVisuals;
    var html = [
      '<section id="screenTest" data-body="screenTest" data-suite-bar class="hidden stack screen-body">'
    ];
    html.push(
      '  <p class="act-difficulty hidden" id="difficulty"></p>',
      /* The page has ONE bar (the suite's #progressBar, in the learning screen): the
         test paints that same bar, and the chrome moves the row under the header to
         the screen that is on. */
      '  <article class="card centered stack act-card--task">',
      /* Situation block: the problem, its picture and the answers. The response and help
         blocks sit inside it too, so the pause that moves the help keeps the same parent. */
      '    <div class="situation-block">',
      '    <h2 class="act-prompt" id="testPrompt"></h2>'
    );
    if (visual) html.push('    <div class="' + (config.testVisualClass || 'fac-visual') + '" id="testVisual"></div>');
    html.push('    <p class="act-legend hidden" id="testLegend"></p>');
    if (config.audio) html.push('    <button type="button" class="btn btn-secondary hidden" id="testReplay" data-i18n="ui.replay"></button>');
    html.push('    <div class="options options-row" id="testOptions"></div>');
    if (config.typedAnswers) {
      html.push(
        '    <div class="input-row hidden" id="testInputRow">',
        '      <label class="visually-hidden" for="testInput" data-i18n="ui.typeLabel"></label>',
        '      <input type="number" id="testInput" min="0" inputmode="numeric" autocomplete="off">',
        '      <button type="button" class="btn" id="testCheck" data-i18n="ui.check"></button>',
        '    </div>'
      );
    }
    /* Response block: the message of the try (praise or encouragement). */
    html.push('    <div class="response-block">',
      '      <p class="feedback" id="feedback" aria-live="polite"></p>',
      '    </div>');
    /* Help block: the hint and the explanation of a socratic test, with its «Entendido». */
    if (config.socratic) {
      html.push('    <div class="explanation hidden help-block" id="explanationWrap">',
        '      <p id="explanation" aria-live="polite"></p>',
      '      <div class="explanation-visual" id="explanationVisual"></div>',
        '    </div>');
    }
    html.push('    </div>', '  </article>');
    /* The next button of the question, then the actions of the test, all below the card. With the
       menu first: «Otra ronda», «← Volver al menú». Otherwise the way back to the explanation. The
       rule's review comes last, as the ordering game puts it. */
    var actions = [];
    if (menuFirst(config)) {
      actions.push({ id: 'newRound', key: 'ui.newRound', text: 'Otra ronda →' });
      actions.push({ id: 'testBack', key: config.menuBackKey || 'ui.menuBack', text: '← Volver al menú' });
    } else if (!rule && hasReview && config.review !== 'none') {
      actions.push({ id: 'testBack', key: 'ui.review', text: '← Repasar la explicación' });
    }
    if (rule) actions.push({ id: 'reviewRule', key: 'ui.reviewRule', text: 'Repasar la regla' });
    html.push(
      '  <button type="button" class="btn hidden" id="btnNext" data-i18n="ui.next">Siguiente →</button>',
      '  ' + App.activityFlow.actionRowHtml(actions),
      '</section>'
    );
    return html.join('\n');
  }

  /* No real-life stage: the activity's config says so (skipReal), or the menu entry picked
     says so (its own skipReal). Then the slides lead straight to the test. */
  function skipsReal(ctx) {
    if (ctx.config.skipReal || (ctx.current && ctx.current.skipReal)) return true;
    /* An activity with no real-life examples has no such stage: the slides lead to the test. */
    return !ctx.hasReal();
  }

  /* The line above the slides that names the activity you are in is painted
     by the shared flow (activity-flow.js): it knows the activity, and it
     paints the same line in the stage of the examples. */

  /* The button under the slides: «Ver ejemplos reales», or «Empezar a practicar» when there are
     none. With the rule review it goes back to the test when the slides were opened from it;
     only then is it the primary one. */
  function paintIntroContinue(ctx) {
    var button = $('#introContinue');
    if (skipsReal(ctx)) {
      (button.querySelector('span') || button).textContent = t('ui.startTest');
      button.className = 'btn';
      return;
    }
    if (!isRule(ctx.config)) return;
    var reviewing = ctx.mode_state.reviewing;
    (button.querySelector('span') || button).textContent = t(reviewing ? 'ui.backToPractice' : 'ui.seeReal');
    button.className = reviewing ? 'btn' : 'btn btn-secondary';
  }

  function optionButtons() { return document.querySelectorAll('#testOptions .option-btn'); }

  function startRound(ctx) {
    /* An activity with its own practice shows that instead of the rounds: the menu entry picked
       (its ownTest), or else the activity's (config.ownTest). */
    var own = (ctx.current && ctx.current.ownTest) || ctx.config.ownTest;
    /* An ownTest can decline a level (returns false): that level plays its rounds. */
    if (own && own(ctx) !== false) return;
    playRound(ctx);
  }

  function playRound(ctx) {
    var config = ctx.config;
    /* The subtitle of the header names the activity you are in, as in the slides. */
    App.activityFlow.paintActivityTitle(ctx);
    /* The level badge (levelName) of an activity with levels. */
    if (config.levelName) {
      var level = ctx.current ? App.activityFlow.levelOf(ctx, ctx.current) : null;
      var badge = $('#difficulty');
      badge.textContent = level ? config.levelName(level) : '';
      badge.classList.toggle('hidden', !level);
    }
    ctx.mode_state.reviewing = false;
    App.activityFlow.round.start(ctx, paintQuestion);
  }

  function reviewIntro(ctx) {
    ctx.state.intro = 0;
    ctx.paintIntro();
    ctx.showStage('explain');
  }

  /* The rule reopened from the test: the same slides, and the test is kept as it is. */
  function openRule(ctx) {
    ctx.mode_state.reviewing = true;
    ctx.state.intro = 0;
    ctx.paintIntro();
    paintIntroContinue(ctx);
    ctx.showStage('explain');
  }

  /* Paints the question on screen (ctx.mode_state.question): the bar, its picture, its text and its answers. */
  function paintQuestion(ctx) {
    var config = ctx.config;
    var question = ctx.mode_state.question;
    var position = App.activityFlow.round.position(ctx);
    /* The bar says the same as the text next to it: the question on screen out
       of the questions of the round (or of the «repaso»). The rule is the one of
       App.reinforce.paintBar. With the count of the questions already answered
       the bar was one step behind its own text, and it never reached the end:
       a round of six closed at 5/6 and a «repaso» of two closed at half. */
    /* The bar is the page's one (#progressBar, in the learning screen): an activity
       without it (slideProgress false) has nothing to paint. */
    var fill = $('#progressFill');
    var text = $('#progressText');
    if (fill) fill.style.width = (((position.index + 1) / position.total) * 100) + '%';
    if (text) text.textContent = (position.index + 1) + ' / ' + position.total;
    if (config.audio) {
      /* A spoken question is heard as it comes up, and can be heard again. */
      $('#testReplay').classList.toggle('hidden', !question.speak);
      speak(question.speak);
    }
    if (config.socratic || config.testVisuals) {
      var visualEl = $('#testVisual');
      visualEl.innerHTML = question.visual || '';
      visualEl.classList.toggle('hidden', !question.visual);
      if (question.visualAria) {
        visualEl.setAttribute('role', 'img');
        visualEl.setAttribute('aria-label', question.visualAria);
      } else {
        visualEl.removeAttribute('role');
        visualEl.removeAttribute('aria-label');
      }
    }
    paintAnswers(ctx);
  }

  /* Reads a text aloud, when the device can (App.tts). */
  function speak(text) {
    if (text && App.tts) App.tts.speak(text);
  }

  /* True only in the browser test's own context (localStorage calculia:test-driver = 1). */
  function isTestDriver() {
    try { return window.localStorage.getItem('calculia:test-driver') === '1'; } catch (e) { return false; }
  }

  /* The typed answer box: shown for a question that asks for a number, cleared for the next one. */
  function paintTyped(on) {
    var input = $('#testInput');
    $('#testInputRow').classList.toggle('hidden', !on);
    input.value = '';
    input.disabled = false;
    $('#testCheck').disabled = false;
    if (on) input.focus();
  }

  /* The prompt of the question and the ways to answer it: its options, or the box for a number. */
  function paintAnswers(ctx) {
    var config = ctx.config;
    var question = ctx.mode_state.question;
    var typed = !!config.typedAnswers && !!question.input;
    $('#testPrompt').textContent = question.prompt;
    var legend = $('#testLegend');
    legend.textContent = question.legend || '';
    legend.classList.toggle('hidden', !legend.textContent);
    App.activityFlow.clearHelp();
    var box = $('#testOptions');
    box.innerHTML = '';
    box.classList.toggle('hidden', typed);
    if (config.typedAnswers) paintTyped(typed);
    /* The browser test (scripts/browser/test-standard-test.js) sets calculia:test-driver to read the
       answer of a typed question. Nothing changes for the person: the attribute is not shown. */
    if (typed && isTestDriver()) $('#testInput').setAttribute('data-answer', String(question.input.answer));
    /* The options are shuffled at each paint by the shuffle engine (tecnico.md §2.2.1), unless the
       activity or the question keeps their order. A typed answer has no options. */
    var options = typed ? [] : App.shuffle.options(question.options, config.keepOrder || question.keepOrder);
    options.forEach(function (option) {
      var button = App.buttons.create('btn option-btn');
      button.innerHTML = option.html;
      /* Without a label of its own the option is named by its content. */
      if (option.aria) button.setAttribute('aria-label', option.aria);
      button.addEventListener('click', function () {
        App.activityFlow.judge(ctx, {
          correct: option.correct, chosen: optionName(option), button: button, controls: optionButtons()
        });
      });
      box.appendChild(button);
    });
    $('#btnNext').classList.add('hidden');
  }

  /* The option in words: its label, or the text it shows. */
  function optionName(option) { return option.aria || App.utils.plainText(option.html); }

  /* The typed number: judged like a choice. An empty box asks for a number first. */
  function checkTyped(ctx) {
    var s = ctx.mode_state;
    if (s.answered) return;
    var input = $('#testInput');
    var raw = input.value.trim();
    var value = parseInt(raw, 10);
    if (raw === '' || isNaN(value) || value < 0) {
      $('#feedback').textContent = t('ui.typeFirst');
      $('#feedback').className = 'feedback';
      return;
    }
    App.activityFlow.judge(ctx, {
      correct: value === s.question.input.answer, chosen: String(value), button: null, controls: [input, $('#testCheck')],
      onAck: function () {
        input.value = '';
        input.focus();
      }
    });
  }

  App.activityFlow.modes.options = {
    screens: function (config) {
      var menu = hasMenu(config);
      var test = testMarkup(config) ? ['#screenTest'] : [];
      return ['#screenLearn'].concat(test, menu ? ['#screenMenu'] : []);
    },

    markup: function (ctx) {
      var menu = hasMenu(ctx.config);
      var test = testMarkup(ctx.config) ? testOptionsHtml(ctx.config, ctx.hasReview) : '';
      return (menu ? App.activityFlow.menuHtml + '\n' : '') + test;
    },

    /* Wires the test stage. The stages before it are wired by the core. */
    /* The test starts here: the menu of activities, or the first round. */
    startTest: function (ctx) {
      if (hasMenu(ctx.config) && !menuFirst(ctx.config)) ctx.openMenu(); else startRound(ctx);
    },

    bind: function (ctx) {
      var config = ctx.config;
      /* A page with its own practice (ownTest) has no test screen: its buttons do not exist. */
      if (!testMarkup(config)) return;
      if (menuFirst(config)) {
        $('#testBack').addEventListener('click', function () { ctx.openMenu(); });
        $('#newRound').addEventListener('click', function () { startRound(ctx); });
        /* The slides, when there are any, have the same way back to the menu. */
        var back = document.querySelector('#introBack');
        if (back) {
          back.textContent = t(config.menuBackKey || 'ui.menuBack');
          back.classList.remove('hidden');
          back.addEventListener('click', function () { ctx.openMenu(); });
        }
      } else if (isRule(config)) {
        $('#reviewRule').addEventListener('click', function () { openRule(ctx); });
      } else if ($('#testBack')) {
        $('#testBack').addEventListener('click', function () { reviewIntro(ctx); });
      }
      if (config.typedAnswers) {
        $('#testCheck').addEventListener('click', function () { checkTyped(ctx); });
        $('#testInput').addEventListener('keydown', function (e) {
          if (e.key === 'Enter') { e.preventDefault(); checkTyped(ctx); }
        });
      }
      if (config.audio) {
        $('#testReplay').addEventListener('click', function () { speak(ctx.mode_state.question.speak); });
      }
      $('#btnNext').addEventListener('click', function () { App.activityFlow.round.next(ctx); });
    },

    init: function (ctx) {
      if (ctx.explains) paintIntroContinue(ctx);
    },

    /* With the menu first the activity starts there; otherwise at its slides. */
    start: function (ctx) {
      if (menuFirst(ctx.config)) {
        ctx.openMenu();
      } else if (ctx.explains && (ctx.hasSlides() || ctx.config.introCard)) {
        ctx.paintIntro();
        ctx.showStage('explain');
        /* practiceFromStart: the activity's own game is already beside the explanation, not after the button. */
        if (ctx.config.practiceFromStart && ctx.config.ownTest) ctx.config.ownTest(ctx);
      } else if (ctx.explains && ctx.hasReal()) {
        /* No slides: the examples are the explanation. */
        ctx.goReal();
      } else {
        /* No explanation at all (a game): its test is the activity. */
        if (ctx.config.practiceFromStart && ctx.config.ownTest) ctx.config.ownTest(ctx);
        else startRound(ctx);
      }
    },

    /* A pick of the menu. With the menu first it shows the slides of that activity;
       after the examples it starts the test at once. */
    pick: function (ctx, def) {
      /* An entry with its own flow (open) takes over the menu: the activity starts its own screens. */
      if (def.open) { def.open(ctx); return; }
      ctx.current = def;
      /* No slides of its own (no intro): the round starts at once, as after the examples. */
      if (!menuFirst(ctx.config) || !def.intro) {
        startRound(ctx);
        return;
      }
      ctx.state.intro = 0;
      ctx.state.real = 0;
      paintIntroContinue(ctx);
      ctx.paintIntro();
      ctx.showStage('explain');
    },

    /* Returns true when the click was taken here: the rule reopened from the test
       goes back to the same question, and not to the next stage. */
    introContinue: function (ctx) {
      var s = ctx.mode_state;
      if (skipsReal(ctx)) { startRound(ctx); return true; }
      if (!(isRule(ctx.config) && s.reviewing)) return false;
      s.reviewing = false;
      paintIntroContinue(ctx);
      ctx.show('#screenTest');
      return true;
    }
  };
})();
