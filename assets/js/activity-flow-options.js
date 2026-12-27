/* ============================================================
   Calculia — Three-stage activity flow: the 'options' test mode.

   One question at a time. A right answer is a star (at the first try, for the
   round count). A wrong one is answered in one of two ways, by config.socratic:
     false: the hint shows and the option stays off; nothing is punished.
     true:  the first miss shows the hint, the second the explanation, and the
            other options stay locked until «Entendido» (needs feedback.js).
   A socratic question without an explanation of its own repeats the hint on
   the second try, and the help block stays empty on a right answer: a block
   with nothing in it reads as a mistake.
   The round ends on the achievement screen (App.feedback.celebrate), whose one
   button is «A por más»; there is no closing screen (CLAUDE.md, achievement screen).

   Options of the activity, besides the core ones (see activity-flow.js):
     keepOrder       true keeps the order of the round and of the options. By default the
                     engine shuffles both (tecnico.md §2.2.1). A question can keep its own
                     options with keepOrder too, only as a documented exception
     socratic        true for the socratic feedback above
     review          'back' (default) puts «← Repasar la explicación» in the
                     test; 'rule' puts «Repasar la regla» under the question and
                     reopens the slides from it; 'none' puts no review button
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
     introContinueKey i18n key of the button after the slides when skipReal
                     (optional; default ui.startTest)
     ownTest         function(ctx): the activity's own practice, shown in place of
                     the rounds of questions (buildRound and makeQuestion are not
                     used). It gets the context: ctx.show, ctx.paintIntro, ctx.progress
                     (optional). A page with its own practice has no test screen:
                     screenTest is not built, since no question is ever shown.
   A question is { prompt, hint, options, explanation } and may carry visual
   (the HTML of a picture, shown when socratic or testVisuals; no picture hides
   its box), visualAria, legend (a line under the picture). options is
   [{ html, aria, correct }]; aria is only needed when the html does not read well. Instead of options: input { answer } (typedAnswers),
   and speak (the text read aloud, audio). explanationVisual is the picture of
   the explanation after a right answer (socratic).
   Above the slides, the line that names the activity (its icon and its name).
   It is left out when the activity carries the name the header already shows
   —the tool's own name— so the screen never repeats the title and its icon.
   buildRound(def, level) receives the menu entry and its level (if any).
   The mode can also be 'gallery' (activity-flow-gallery.js): slides only, no test.

   Texts: ui.roundDone, btnMenu, core.roundComplete, ui.review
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
  /* The questions of one test: the standard of the suite (diseno.md §14). */
  var ROUND_SIZE = 10;

  function t(key, params) { return App.i18n.t(key, params); }

  function hasMenu(config) { return App.activityFlow.hasMenu(config); }
  /* The menu comes first (each activity has its own slides), or after the examples. */
  /* The test of the rounds is built unless the activity is all its own practice (ownTest); an activity
     whose ownTest declines some levels (ownTestMayDecline) keeps its rounds too. */
  function testMarkup(config) { return !config.ownTest || !!config.ownTestMayDecline; }

  function menuFirst(config) { return hasMenu(config) && config.menuPlacement !== 'afterReal'; }
  function isRule(config) { return config.review === 'rule'; }

  /* The test stage of this mode, built from the config: the activities differ in
     their review button, in the picture of the question and in the closing screen. */
  function testOptionsHtml(config) {
    var rule = isRule(config);
    var visual = config.socratic || config.testVisuals;
    var html = [
      '<section id="screenTest" data-body="screenTest" data-suite-bar class="hidden stack screen-body">'
    ];
    html.push(
      '  <p class="round-header hidden" id="chainBanner" aria-live="polite"></p>',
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
    html.push('    <p class="step-label hidden" id="stepLabel" aria-live="polite"></p>');
    html.push('    <div class="options-row" id="testOptions"></div>');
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
    } else if (!rule && config.review !== 'none') {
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
      (button.querySelector('span') || button).textContent = t(ctx.config.introContinueKey || 'ui.startTest');
      button.className = 'btn';
      return;
    }
    if (!isRule(ctx.config)) return;
    var reviewing = ctx.mode_state.reviewing;
    (button.querySelector('span') || button).textContent = t(reviewing ? 'ui.backToPractice' : 'ui.seeReal');
    button.className = reviewing ? 'btn' : 'btn btn-secondary';
  }

  function optionButtons() { return document.querySelectorAll('#testOptions .option-btn'); }

  /* The round is built for the activity picked from the menu (or for the activity
     itself), at the level its progress has reached. */
  /* A menu entry can be a chain of steps (the sub-levels of one group): the round goes from one step to
     the next without the menu, and the banner says where the person is. */
  function paintChainBanner(ctx) {
    var c = ctx.mode_state.chain;
    var banner = $('#chainBanner');
    if (!c) {
      banner.classList.add('hidden');
      banner.textContent = '';
      return;
    }
    banner.textContent = t('ui.chainStep', { n: c.index + 1, total: c.steps.length, name: ctx.current.name() });
    banner.classList.remove('hidden');
  }

  function hasNextStep(ctx) {
    var c = ctx.mode_state.chain;
    return !!c && c.index < c.steps.length - 1;
  }

  function nextStep(ctx) {
    var c = ctx.mode_state.chain;
    c.index += 1;
    ctx.current = c.steps[c.index];
    startRound(ctx);
  }

  function startRound(ctx) {
    /* An activity with its own practice shows that instead of the rounds: the menu entry picked
       (its ownTest), or else the activity's (config.ownTest). */
    var own = (ctx.current && ctx.current.ownTest) || ctx.config.ownTest;
    /* An ownTest can decline a level (returns false): that level plays its rounds. */
    if (own && own(ctx) !== false) return;
    playRound(ctx);
  }

  function playRound(ctx) {
    var s = ctx.mode_state;
    var config = ctx.config;
    var def = ctx.current || config;
    var level = ctx.current ? App.activityFlow.levelOf(ctx, ctx.current) : null;
    paintChainBanner(ctx);
    /* The subtitle of the header names the activity you are in, as in the slides. */
    App.activityFlow.paintActivityTitle(ctx);
    /* The level badge (levelName) of an activity with levels. */
    if (config.levelName) {
      var badge = $('#difficulty');
      badge.textContent = level ? config.levelName(level) : '';
      badge.classList.toggle('hidden', !level);
    }
    App.utils.drawRoundReset();
    /* The round is shuffled by the one shuffle engine (assets/js/shuffle-engine.js, tecnico.md §2.2.1),
       unless the activity keeps its order. */
    var types = config.buildRound(def, level);
    /* Every test has ten questions (diseno.md §14). The engine checks it here, so an activity
       cannot ship a round of another size: the browser check and the player both see it. */
    if (types.length !== ROUND_SIZE) {
      throw new Error('calculia: el test de «' + (config.toolId || '?') + '» tiene ' + types.length +
        ' preguntas; debe tener ' + ROUND_SIZE + ' (diseno.md §14)');
    }
    var questions = types.map(function (type, i) { return config.makeQuestion(type, i, def); });
    s.round = App.shuffle.round(questions, config.keepOrder);
    s.qIndex = 0;
    s.roundRight = 0;
    s.solved = 0;
    s.reviewing = false;
    s.inReinforce = false;
    s.replay = [];
    s.replayIndex = 0;
    if (config.reinforce) {
      App.reinforce.banner.hide();
      App.reinforce.start(function (misses) { startReinforce(ctx, misses); });
    }
    ctx.show('#screenTest');
    renderQuestion(ctx, null);
  }

  /* The questions missed in the round, replayed until they are all right. */
  function startReinforce(ctx, misses) {
    var s = ctx.mode_state;
    s.replay = misses.map(function (f) { return f.payload; });
    s.replayIndex = 0;
    s.inReinforce = true;
    App.reinforce.banner.set(t('ui.reinforceTitle') + ' — ' + t('ui.reinforceIntro', { n: s.replay.length }));
    renderQuestion(ctx, s.replay[0]);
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

  /* The step on screen: a question of several steps (steps) has one at a time; any other has itself. */
  function viewOf(s) { return s.question.steps ? s.question.steps[s.stepIndex] : s.question; }
  function isLastStep(s) { return !s.question.steps || s.stepIndex === s.question.steps.length - 1; }

  /* Paints a question: the one given (a replayed one) or the next of the round. */
  function renderQuestion(ctx, fixed) {
    var s = ctx.mode_state;
    var config = ctx.config;
    var socratic = config.socratic === true;
    s.question = fixed || s.round[s.qIndex];
    s.stepIndex = 0;
    s.firstTry = true;
    var position = s.inReinforce ? s.replayIndex : s.qIndex;
    var total = s.inReinforce ? s.replay.length : s.round.length;
    /* The bar says the same as the text next to it: the question on screen out
       of the questions of the round (or of the «repaso»). The rule is the one of
       App.reinforce.paintBar. With the count of the questions already answered
       the bar was one step behind its own text, and it never reached the end:
       a round of six closed at 5/6 and a «repaso» of two closed at half. */
    /* The bar is the page's one (#progressBar, in the learning screen): an activity
       without it (slideProgress false) has nothing to paint. */
    var fill = $('#progressFill');
    var text = $('#progressText');
    if (fill) fill.style.width = (((position + 1) / total) * 100) + '%';
    if (text) text.textContent = (position + 1) + ' / ' + total;
    if (config.audio) {
      /* A spoken question is heard as it comes up, and can be heard again. */
      $('#testReplay').classList.toggle('hidden', !s.question.speak);
      speak(s.question.speak);
    }
    if (socratic || config.testVisuals) {
      var visualEl = $('#testVisual');
      visualEl.innerHTML = s.question.visual || '';
      visualEl.classList.toggle('hidden', !s.question.visual);
      if (s.question.visualAria) {
        visualEl.setAttribute('role', 'img');
        visualEl.setAttribute('aria-label', s.question.visualAria);
      } else {
        visualEl.removeAttribute('role');
        visualEl.removeAttribute('aria-label');
      }
    }
    renderStep(ctx);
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

  /* The step on screen: its prompt, its options and the step label (a question of one step has none). */
  function renderStep(ctx) {
    var s = ctx.mode_state;
    var socratic = ctx.config.socratic === true;
    var view = viewOf(s);
    var steps = s.question.steps;
    var typed = !!ctx.config.typedAnswers && !!view.input;
    s.answered = false;
    s.attempts = 0;
    $('#testPrompt').textContent = view.prompt;
    var legend = $('#testLegend');
    legend.textContent = view.legend || s.question.legend || '';
    legend.classList.toggle('hidden', !legend.textContent);
    var label = $('#stepLabel');
    label.textContent = steps ? t('ui.stepOf', { i: s.stepIndex + 1, n: steps.length }) : '';
    label.classList.toggle('hidden', !steps || steps.length < 2);
    if (socratic) {
      $('#explanation').textContent = '';
      $('#explanationVisual').innerHTML = '';
      $('#explanationWrap').classList.add('hidden');
    }
    $('#feedback').textContent = '';
    $('#feedback').className = 'feedback';
    var box = $('#testOptions');
    box.innerHTML = '';
    box.classList.toggle('hidden', typed);
    if (ctx.config.typedAnswers) paintTyped(typed);
    /* The browser test (scripts/browser/test-standard-test.js) sets calculia:test-driver to read the
       answer of a typed question. Nothing changes for the person: the attribute is not shown. */
    if (typed && isTestDriver()) $('#testInput').setAttribute('data-answer', String(view.input.answer));
    /* The options are shuffled at each paint by the shuffle engine (tecnico.md §2.2.1), unless the
       activity or the question keeps their order. A typed answer has no options. */
    var options = typed ? [] : App.shuffle.options(view.options, ctx.config.keepOrder || view.keepOrder);
    options.forEach(function (option) {
      var button = App.buttons.create('btn option-btn');
      button.innerHTML = option.html;
      /* Without a label of its own the option is named by its content. */
      if (option.aria) button.setAttribute('aria-label', option.aria);
      button.addEventListener('click', function () {
        if (socratic) answerSocratic(ctx, option, button); else answer(ctx, option, button);
      });
      box.appendChild(button);
    });
    $('#btnNext').classList.add('hidden');
  }

  /* The option in words: its label, or the text it shows. */
  function optionName(option) { return option.aria || App.utils.plainText(option.html); }

  function answer(ctx, option, button) {
    var s = ctx.mode_state;
    if (s.answered) return;
    var feedback = $('#feedback');
    if (option.correct) {
      s.answered = true;
      button.classList.add('correct');
      var rightExplanation = viewOf(s).explanation;
      /* The praise comes from App.feedback.success (feedback.js), like in the
         socratic branch: the phrase and the 👍 are the ones of the suite. The
         explanation is written after it, on its own line, never in place of it. */
      App.feedback.success(feedback, rightExplanation);
      /* A question scores once, at its last step, and only if no step was missed. */
      if (isLastStep(s)) {
        s.solved += 1;
        if (s.firstTry) {
          s.roundRight += 1;
          ctx.progress.stars += 1;
          ctx.save();
          ctx.paintStars();
        }
      }
      App.feedback.markCorrect(button, $('#testOptions').querySelectorAll('button'));
      if (s.question.steps) $('#btnNext').textContent = isLastStep(s) ? t('ui.next') : t('ui.nextStep');
      $('#btnNext').classList.remove('hidden');
      return;
    }
    /* A wrong answer: the hint, and the option stays off. Nothing is punished. */
    s.firstTry = false;
    if (ctx.config.reinforce && !s.inReinforce) App.reinforce.add('q' + s.qIndex, s.question);
    button.classList.add('incorrect');
    button.disabled = true;
    /* The same as the socratic branch: the phrase of encouragement with the 👀,
       and the hint of the question after it. Nothing is punished. */
    App.feedback.encourage(feedback, viewOf(s).hint);
  }

  /* Socratic order: the first miss shows a hint that does not give the answer;
     the second shows the explanation; a right answer shows the explanation at
     once. Every right answer is a star; only the first try counts for the round. */
  function answerSocratic(ctx, option, button) {
    judgeSocratic(ctx, option.correct, optionName(option), button, optionButtons(), null);
  }

  /* The typed number: checked like a choice. An empty box asks for a number first. */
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
    judgeSocratic(ctx, value === viewOf(s).input.answer, String(value), null, [input, $('#testCheck')], function () {
      input.value = '';
      input.focus();
    });
  }

  /* The explanation is text. A question may bring its own markup (explanationHtml), which is then
     shown as HTML so the activity can mark words inside it. */
  function setExplanation(el, prefix, question) {
    if (question.explanationHtml) el.innerHTML = prefix + question.explanationHtml;
    else el.textContent = prefix + (question.explanation || '');
  }

  /* A question with an explanation of its own: the second try shows it. A
     question without one repeats the hint, because an empty "the answer is:"
     says nothing to the person answering. */
  function hasExplanation(question) {
    return !!(question && (question.explanation || question.explanationHtml));
  }

    /* The judgement of one try, for a choice and for a typed number alike. A right try is a star and
     shows the explanation at once. A wrong one shows the hint, then the explanation, and locks the
     controls until «Entendido» (which runs onAck). marker is the button picked, or null when typed. */
  function judgeSocratic(ctx, correct, chosen, marker, lockables, onAck) {
    var s = ctx.mode_state;
    if (s.answered) return;
    var feedback = $('#feedback');
    var explanation = $('#explanation');
    var wrap = $('#explanationWrap');
    if (correct) {
      s.answered = true;
      if (marker) marker.classList.add('correct');
      if (marker && Array.prototype.indexOf.call(lockables, marker) !== -1) App.feedback.markCorrect(marker, lockables);
      else lockables.forEach(function (el) { el.disabled = true; });
      App.feedback.success(feedback);
      ctx.progress.stars += 1;
      s.solved += 1;
      if (s.attempts === 0) s.roundRight += 1;
      ctx.save();
      ctx.paintStars();
      /* The help block only shows when there is something to say: a question
         without an explanation would leave it empty, and an empty block reads
         as a mistake. */
      if (hasExplanation(s.question)) {
        setExplanation(explanation, t('ui.rightPrefix'), s.question);
        $('#explanationVisual').innerHTML = s.question.explanationVisual || '';
        wrap.classList.remove('hidden');
      } else {
        explanation.textContent = '';
        $('#explanationVisual').innerHTML = '';
        wrap.classList.add('hidden');
      }
      $('#btnNext').classList.remove('hidden');
      $('#btnNext').focus();
      return;
    }
    s.attempts += 1;
    if (ctx.config.reinforce && !s.inReinforce) App.reinforce.add('q' + s.qIndex, s.question);
    if (marker) {
      marker.classList.add('encourage');
      marker.disabled = true;
    }
    App.feedback.encourage(feedback);
    /* The first try shows the hint; the second one the explanation. A question
       without an explanation repeats the hint instead of an empty
       "the answer is: ". */
    if (s.attempts === 1 || !hasExplanation(s.question)) {
      explanation.textContent = t('ui.hintPrefix') + App.feedback.hintText(s.question.hint, chosen);
    } else {
      setExplanation(explanation, t('ui.wrongPrefix'), s.question);
    }
    $('#explanationVisual').innerHTML = s.question.explanationVisual || '';
    wrap.classList.remove('hidden');
    /* Locks the controls until «Entendido», so the hint is read before the next try. */
    App.feedback.lockUntilAck(lockables, wrap, function () {
      if (onAck) onAck();
    }, $('#feedback'));
  }

  function nextQuestion(ctx) {
    var s = ctx.mode_state;
    if (!isLastStep(s)) {
      s.stepIndex += 1;
      renderStep(ctx);
      return;
    }
    if (s.inReinforce) {
      s.replayIndex += 1;
      if (s.replayIndex < s.replay.length) {
        renderQuestion(ctx, s.replay[s.replayIndex]);
        return;
      }
      s.inReinforce = false;
      App.reinforce.clear();
      App.reinforce.banner.hide();
      endRound(ctx);
      return;
    }
    s.qIndex += 1;
    if (s.qIndex < s.round.length) {
      renderQuestion(ctx, null);
      return;
    }
    /* With reinforcement, consume() replays the misses first: it starts the mini-round
       and returns the list, or returns [] when there is nothing to replay. */
    if (ctx.config.reinforce && App.reinforce.consume().length > 0) return;
    endRound(ctx);
  }

  function endRound(ctx) {
    var progress = ctx.progress;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    if (ctx.current) {
      progress.roundsByActivity[ctx.current.id] = (progress.roundsByActivity[ctx.current.id] || 0) + 1;
    }
    /* No end screen: the achievement screen (celebrate.js) closes the round. "A por más"
       goes to the next step of the chain when there is one, else back to the entry point
       of the activity (its first explanation slide). The save and the screen are the core's. */
    var more = hasNextStep(ctx);
    App.activityCore.celebrate(progress, ctx.config.toolId, ctx.config.celebrateKey,
      more ? function () { nextStep(ctx); } : null);
  }

  App.activityFlow.modes.options = {
    screens: function (config) {
      var menu = hasMenu(config);
      var test = testMarkup(config) ? ['#screenTest'] : [];
      return ['#screenLearn'].concat(test, menu ? ['#screenMenu'] : []);
    },

    markup: function (ctx) {
      var menu = hasMenu(ctx.config);
      var test = testMarkup(ctx.config) ? testOptionsHtml(ctx.config) : '';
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
        /* The slides have the same way back to the menu. */
        var back = $('#introBack');
        back.textContent = t(config.menuBackKey || 'ui.menuBack');
        back.classList.remove('hidden');
        back.addEventListener('click', function () { ctx.openMenu(); });
      } else if (isRule(config)) {
        $('#reviewRule').addEventListener('click', function () { openRule(ctx); });
      } else if (config.review !== 'none') {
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
      $('#btnNext').addEventListener('click', function () { nextQuestion(ctx); });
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
      ctx.mode_state.chain = def.steps ? { steps: def.steps, index: 0 } : null;
      ctx.current = def.steps ? def.steps[0] : def;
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
      /* An activity can send the slides somewhere else (a screen of its own) once they are read. */
      if (s.afterIntro) {
        var go = s.afterIntro;
        s.afterIntro = null;
        go();
        return true;
      }
      if (skipsReal(ctx)) { startRound(ctx); return true; }
      if (!(isRule(ctx.config) && s.reviewing)) return false;
      s.reviewing = false;
      paintIntroContinue(ctx);
      ctx.show('#screenTest');
      return true;
    }
  };
})();
