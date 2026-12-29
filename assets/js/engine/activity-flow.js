/* ============================================================
   Calculia — Three-stage activity flow: the shared core.

   The flow of Operaciones, Mínimo común múltiplo, Máximo común divisor,
   Rectas, Primos y compuestos, Formas and the order
   activities. Every such activity has three stages:
     1. explanation: slides with a drawing, one idea each, with ← →;
     2. real life: one everyday example at a time, with ← →;
     3. test, in one of two modes, each in its own file:
        • 'options' (assets/js/engine/activity-flow-options.js): one question at a
          time, with the achievement screen.
        • 'gallery' (assets/js/engine/activity-flow-gallery.js): slides only, no test.

   This file has what both modes share: the stages, the slides, the saved
   progress and the screens. It builds one context object (ctx) with that
   shared state and hands it to the mode of the activity. The modes read and
   write the context; they do not touch each other.

   The activity passes its configuration to setup(config):
     toolId          storage key and tool id
     test            'options' (default) or 'gallery' (slides only, no test)
     intro           explanation slides, each { visual: spec }
     real            real-life examples, each { visual: spec }
     visualHtml      function(spec) -> HTML of one explanation drawing
     realVisualHtml  function(spec) -> HTML of one real-life picture
                     (optional; defaults to visualHtml)
     introVisualAria function(i, src) -> label of the picture of slide i
                     (optional; default ui.visualAria). `src` is the
                     activity's own source, so a sub-activity can label
                     its pictures its own way
     introCopy       function(i, src) -> { title, text } (optional; defaults to
                     the keys intro.<n>.title and intro.<n>.text). A null
                     hides the title and the text; an empty text hides
                     only the text. `src` is the activity's own source.
     realText        function(i, src) -> text of example i (optional; defaults
                     to the key real.<n>; null hides it)
     realTitle       function(i, src) -> title of example i, above its picture
                     (optional; hidden when absent)
     realContinueKey i18n key of the button after the examples (optional;
                     default ui.startTest, the primary «Empezar a practicar»)
     introHeading    function() -> the line above the slides (optional;
                     without it there is no line). An activity of the menu can
                     have its own (introHeading), like its own slides; it gets
                     the number of the slide, so each one can be named.
     realContinue    function(i, src) -> text of the button after the examples
                     (optional). An activity with no test of its own (the
                     theory of a menu) names here its own button, because
                     that button does not start a test. `src` is the
                     activity's own source.
     introCard       function() -> { title, text, html? }: a card above the slides (html: optional markup under the text)
                     (optional)
     slideProgress   false hides the progress bar of the learning screen
                     (optional; default true). The slides and the examples share
                     it: the chrome shows one bar per screen, never two.
     buildRound      function() -> the question types of one round, shuffled
                     (the activity calls App.utils.shuffle here).
     makeQuestion    function(type, index) -> question (see the modes)
     activities      list of activities that share one test, each
                     { id, picto, name(), detail(), … }. With more than one, a
                     menu offers them (both modes). The mode says what a pick
                     does (mode.pick). In 'options' each one also has its own
                     intro and real (the slides and the examples are its own),
                     and the test has «← Otras…» back to the menu and «Otra ronda».
     menuBackKey     i18n key of the «← …» button that goes back to the menu
                     (optional; default ui.menuBack)
     testVisuals     true: the test shows the picture of each question
                     (question.visual) in 'options' (optional)
     testVisualClass class of the test's picture (optional; default fac-visual)
     reminder        the rule, read once more between the examples and the test (optional; see REMINDER)
     gameHtml        function(slide) -> the game under the card of that slide, or '' (optional)
     pairedTest      true: the test goes under the explanation, in the same column (.flow-stack; optional)
     subtitleName    function() -> the name of the activity in the header, for a page whose
                     entry has no name (optional)
     extraMarkup     HTML of the activity's own screens, after the ones of the flow (optional)
     extraScreens    selectors of those screens, so ctx.show can switch to them (optional)
     prepareProgress function(progress): converts a saved progress of an older shape (optional)
   plus the options of each mode, documented in its file. An option missing from these headers does
   nothing: scripts/browser/question-data-test.js fails when a page passes one.

   The texts come from the activity's strings.<locale>.js. The keys every
   activity can rely on (ui.prev, ui.next, ui.count, ui.seeReal, ui.startTest,
   ui.visualAria, ui.check, ui.newRound, …) are in the core dictionary
   (assets/js/i18n.js); an activity overrides any of them in its own `ui`.

   The markup of the three stages is built here, once, so a change of layout
   is made in one place. The look comes from the design tokens and from
   assets/css/activity-flow.css.

   Exposes window.App.activityFlow.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var rint = App.utils.rint;
  var pick = App.utils.pick;

  function t(key, params) { return App.i18n.t(key, params); }

  /* `count` copies of an icon, each in a span with the given class. */
  function items(count, icon, cls) {
    var html = '';
    for (var i = 0; i < count; i += 1) html += '<span class="' + cls + '" aria-hidden="true">' + icon + '</span>';
    return html;
  }

  /* The modes register here: activity-flow-options.js and activity-flow-gallery.js. */
  var modes = {};

  /* The menu of activities, shown only when there is more than one. Both modes use it. */
  var MENU_HTML = [
    '<section id="screenMenu" class="hidden stack screen-body">',
    '  <div class="row center-row"><p data-suite-instruction class="suite-chrome-instruction" data-i18n="ui.menuInstruction">Elige qué quieres practicar</p></div>',
    '  <div id="activitiesMenu"></div>',
    '</section>'
  ].join('\n');

  function hasMenu(config) { return !!config.activities && config.activities.length > 1; }

  /* Every stage is optional. The learning screen (explanation, real-life examples, reminder) exists
     only when some stage of it has content: the config's own, or a menu entry's. An activity with
     no slides and no examples (a game) has no learning screen, and its test is its only body. */
  /* A slide has content when it draws something, or when its text (introCopy) is written. An
     empty placeholder ({} with no text) is not a slide. */
  function slidesOf(config, src) {
    if (!src || !src.intro) return false;
    return src.intro.some(function (slide, i) {
      if (slide && Object.keys(slide).length > 0) return true;
      if (!config.introCopy) return false;
      try {
        var copy = config.introCopy(i, src);
        return !!copy && !!(copy.title || copy.text || (copy.bullets && copy.bullets.length));
      } catch (e) { return false; }
    });
  }

  function realOf(src) { return !!src && !!src.real && src.real.length > 0; }

  /* Whether there are slides or a rule card to come back to from the test, in the config or in a menu
     entry. Without them the test has no «Repasar la explicación»: it would open an empty screen. */
  function hasReview(config) {
    var has = function (src) { return slidesOf(config, src) || !!src.introCard; };
    return has(config) || (!!config.activities && config.activities.some(has));
  }

  function hasExplanation(config) {
    var stages = function (src) { return slidesOf(config, src) || realOf(src) || !!src.introCard; };
    if (config.reminder || stages(config)) return true;
    return !!config.activities && config.activities.some(stages);
  }

  /* One button per activity; a pick calls onPick with its entry. */
  function paintMenu(ctx, onPick) {
    var cont = $('#activitiesMenu');
    cont.innerHTML = '';
    var grid = document.createElement('div');
    grid.className = 'menu-grid';
    ctx.config.activities.forEach(function (def) {
      var btn = App.buttons.create('btn-activity');
      btn.innerHTML = '<span class="picto" aria-hidden="true">' + def.picto + '</span>' +
        '<span>' + def.name() + '</span>' +
        '<span class="detail-card">' + def.detail() + '</span>';
      btn.addEventListener('click', function () { onPick(def); });
      grid.appendChild(btn);
    });
    cont.appendChild(grid);
  }

  function openMenu(ctx) {
    paintMenu(ctx, function (def) { ctx.mode.pick(ctx, def); });
    ctx.show('#screenMenu');
    /* The menu lists the subactivities: none of them is on screen, so the header names none. A page
       of a group hub keeps its own name (its h1 carries data-hub-subtitle). */
    if (App.suiteChrome && !(App.hubSubtitle && App.hubSubtitle.apply())) App.suiteChrome.setSubtitle('');
  }

  /* The slides and the examples: those of the activity picked from the menu when it has its own
     (an activity with a menu may share one set of slides), or the activity's own. */
  function source(ctx) { return (ctx.current && ctx.current.intro) ? ctx.current : ctx.config; }

  /* The name of the activity you are in, with its pictogram: the line above
     the slides, so the screen says WHICH activity of the menu it is (the
     header only says the tool). It is left out when the activity IS the
     tool: the header already shows that name, and the screen must not
     repeat the title and its picture. */
  function activityLabel(ctx) {
    var def = ctx.current;
    var name = '';
    var picto = '';
    if (def && typeof def.name === 'function') {
      name = def.name() || '';
      picto = (def.picto || '').trim();
    }
    /* No name of its own (a page with one unnamed entry, or none): the page names its activity
       in config.subtitleName, or in its h1 through data-hub-subtitle (see assets/js/hub-subtitle.js). */
    if (!name && ctx.config.subtitleName) name = ctx.config.subtitleName();
    if (!name) {
      var hubHeading = document.querySelector('[data-suite-activity] h1[data-hub-subtitle]');
      if (hubHeading) name = App.i18n.t(hubHeading.getAttribute('data-hub-subtitle'));
    }
    if (!name) return null;
    var header = document.querySelector('h1');
    var head = header ? (header.textContent || '').trim() : '';
    /* Some tools write the pictogram inside the name of the activity: the icon is drawn
       apart, so the name goes without it. */
    var text = picto && name.indexOf(picto) === 0 ? name.slice(picto.length).trim() : name;
    if (head && (head === name || head === text || head === picto + ' ' + text)) return null;
    return { name: text, icon: picto };
  }

  /* Paints that name in the SUBTITLE of the header (App.suiteChrome): under the title row,
     not in the body. Empty when the activity is the tool itself, so the header shows no line. */
  function paintActivityTitle(ctx) {
    if (!App.suiteChrome) return;
    /* A page of a group hub with one activity (no menu) shows the name and the logo of its card in
       the hub, not the name of its entry, which can be the name of the group. So does a page whose
       menu comes later, until one of its entries is picked. */
    if ((!hasMenu(ctx.config) || !ctx.current) && App.hubSubtitle && App.hubSubtitle.apply()) return;
    var label = activityLabel(ctx);
    if (label) App.suiteChrome.setSubtitle(label.name, label.icon);
    else App.suiteChrome.setSubtitle('');
  }

  /* The level of an activity rises with the rounds completed in it. A menu entry with no levels
     has none (null). */
  function levelOf(ctx, def) {
    if (!def.levels) return null;
    var done = ctx.progress.roundsByActivity[def.id];
    if (typeof done !== 'number' || done < 0) done = 0;
    return def.levels[Math.min(Math.floor(done), def.levels.length - 1)];
  }

  /* ---- Markup of the stages --------------------------------------------
     The ids and the classes are the contract with the CSS and with the modes. */
  /* The learning section (screenLearn) has three stages: the explanation, the real-life examples and
     the reminder. One of them shows at a time (ctx.showStage), so the page has one section for all of
     them and the sub-stages are its own blocks, with the ids below. */
  var LEARN_OPEN = '<section id="screenLearn" data-body="screenLearn" data-suite-bar class="hidden stack screen-body">';
  var LEARN_CLOSE = '</section>';
  var STAGE_IDS = { explain: '#learnExplain', real: '#learnReal', reminder: '#learnReminder' };

  /* The bar of the learning screen, and the page's only bar: the suite's
     #progressBar. The shared chrome (suite-chrome.js) moves every
     [data-suite-progress] into its own row under the header and shows it with the
     screen it named. The three stages of the flow are blocks of ONE section, so the
     screen can only carry ONE bar: with two bars the chrome shows both at once, one
     on top of the other. The stages paint this same bar, so it shows the position
     inside the stage that is on screen, and the test paints it too. */
  var LEARN_BAR = '<div class="progress-bar" id="progressBar" data-suite-progress role="progressbar" aria-valuemin="0"><div class="progress-fill" id="progressFill"></div><span class="progress-text" id="progressText"></span></div>';

  /* The arrow after the label of the buttons that go on: a stroke icon like the exit sign of the menu. */
  var ARROW_ICON = '<svg class="btn-arrow-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><polyline points="12 5 19 12 12 19"/></svg>';

  var STAGES = [
    /* 1. Explanation: a line of text, an optional card, then slides with a
       drawing, one idea each. */
    '<div id="learnExplain" class="stack">',
    '  <div class="row center-row" id="introHeadingRow"><p data-suite-instruction class="suite-chrome-instruction" id="introHeading"></p></div>',
    '  <div class="card ref-card stack act-intro-card" id="introCard"><h2 class="ref-title" id="introCardTitle"></h2><p class="ref-text" id="introCardText"></p><div id="introCardHtml"></div></div>',
    '  <article class="card stack gallery-card">',
    '    <div class="ops-visual" id="introVisual"></div>',
    '    <h2 class="act-title" id="introTitle"></h2>',
    '    <p class="act-text" id="introText"></p>',
    '    <ul class="act-bullets hidden" id="introBullets"></ul>',
    '    <div class="carousel-controls">',
    '      <button type="button" class="btn btn-secondary" id="introPrev" data-i18n-aria="ui.prev" aria-label="Anterior">←</button>',
    '      <button type="button" class="btn btn-secondary" id="introNext" data-i18n-aria="ui.next" aria-label="Siguiente">→</button>',
    '    </div>',
    '  </article>',
    '  ' + App.actions.html('restart', 'introRestart'),
    '  <button type="button" class="btn btn-secondary" data-suite-flow-button id="introContinue"><span data-i18n="ui.seeReal">Ver ejemplos reales</span>' + ARROW_ICON + '</button>',
    '  <button type="button" class="btn btn-secondary hidden" id="introBack" data-i18n="ui.menuBack">← Volver al menú</button>',
    '</div>',
    /* 2. Real life: one everyday example at a time. */
    '<div id="learnReal" class="hidden stack">',
    '  <div class="row center-row">',
    '    <p data-suite-instruction class="suite-chrome-instruction" data-i18n="ui.realLabel">Ejemplos de la vida real</p>',
    '  </div>',
    '  <article class="card centered stack act-card--real">',
    '    <h2 class="act-title hidden" id="realTitle"></h2>',
    '    <div class="ops-visual" id="realVisual"></div>',
    '    <p class="real-text" id="realText"></p>',
    '    <div class="carousel-controls">',
    '      <button type="button" class="btn btn-secondary" id="realPrev" data-i18n-aria="ui.prev" aria-label="Anterior">←</button>',
    '      <button type="button" class="btn btn-secondary" id="realNext" data-i18n-aria="ui.next" aria-label="Siguiente">→</button>',
    '    </div>',
    '  </article>',
    '  ' + App.actions.html('restart', 'realRestart'),
    '  <button type="button" class="btn" data-suite-flow-button id="realContinue" data-i18n="ui.startTest">Empezar a practicar →</button>',
    '</div>'
  ].join('\n');

  /* The reminder (optional: config.reminder): the rule, read once more between the real-life examples
     and the test. Its title, body and button text come from the activity. */
  var REMINDER = [
    '<div id="learnReminder" class="hidden stack">',
    '  <div class="card ref-card stack">',
    '    <h2 class="ref-title" id="reminderTitle"></h2>',
    '    <div id="reminderBody"></div>',
    '  </div>',
    '  <button type="button" class="btn" data-suite-flow-button id="reminderNext"></button>',
    '</div>'
  ].join('\n');

  function removeNode(selector) {
    var node = document.querySelector(selector);
    if (node) node.parentNode.removeChild(node);
  }

  /* Puts a text in an element, or hides the element when there is none. */
  function paintText(selector, text) {
    var el = $(selector);
    if (text === null || text === undefined || text === '') {
      el.classList.add('hidden');
      el.textContent = '';
    } else {
      el.classList.remove('hidden');
      el.textContent = text;
    }
  }

  /* Replaces the bar's label and fill with the position of the current item. */
  function paintBar(ctx, barId, fillId, index, total) {
    var n = index + 1;
    var bar = $(barId);
    bar.setAttribute('aria-label', t('ui.count', { i: n, n: total }));
    bar.setAttribute('aria-valuemax', String(total));
    bar.setAttribute('aria-valuenow', String(n));
    $(fillId).style.width = (n / total * 100) + '%';
  }

  /* ---- The shared stages, painted from the context ------------------------ */
  /* The source (the activity's own or the one picked from the menu) is passed to the
     activity's callbacks as the second argument, so they can name its keys. */
  function introCopy(ctx, i) {
    var config = ctx.config;
    var src = source(ctx);
    if (config.introCopy) return config.introCopy(i, src);
    return { title: t('intro.' + (i + 1) + '.title'), text: t('intro.' + (i + 1) + '.text') };
  }
  function realCopy(ctx, i) {
    var config = ctx.config;
    return config.realText ? config.realText(i, source(ctx)) : t('real.' + (i + 1));
  }

  function paintIntro(ctx) {
    var config = ctx.config;
    var src = source(ctx);
    var i = ctx.state.intro;
    var copy = introCopy(ctx, i);
    paintText('#introTitle', copy ? copy.title : null);
    paintText('#introText', copy ? copy.text : null);
    /* The bullets of a slide (copy.bullets, optional): one line each, under the text. */
    var list = $('#introBullets');
    var bullets = (copy && copy.bullets) || [];
    list.innerHTML = '';
    bullets.forEach(function (line) {
      var li = document.createElement('li');
      li.textContent = line;
      list.appendChild(li);
    });
    list.classList.toggle('hidden', bullets.length === 0);
    /* The subtitle of the header names the activity you are in. */
    paintActivityTitle(ctx);
    /* The line above the slides: the activity's own, when it has one (a
       sub-activity of the menu can have its own heading, like its own
       slides). Without it, the line of the tool stays. */
    var heading = $('#introHeading');
    if (heading && config.introHeading) {
      heading.textContent = src.introHeading ? src.introHeading(i) : config.introHeading();
    }
    /* A slide without a drawing (its practice is the game under it) leaves the picture empty. */
    var visual = src.intro[i].visual;
    $('#introVisual').innerHTML = config.visualHtml && visual ? config.visualHtml(visual) : '';
    /* A slide can name its own picture (a figure names itself); otherwise the generic label. */
    var label = config.introVisualAria ? config.introVisualAria(i, src) : null;
    $('#introVisual').setAttribute('aria-label', label || t('ui.visualAria'));
    if (ctx.slideBars) paintBar(ctx, '#progressBar', '#progressFill', i, src.intro.length);
    /* Two kinds of slide (design.md §3.5): static, or dynamic. A dynamic slide is either an animation (kind: 'animated'
       in its data: the drawing moves when the slide opens) or a game (gameHtml: an interactive frame, full width,
       under the explanation). The kind is written on the explanation so the CSS can style it. */
    var frame = $('#introGame');
    var frameHtml = config.gameHtml ? config.gameHtml(src.intro[i]) : '';
    if (frame) {
      frame.innerHTML = frameHtml || '';
      frame.classList.toggle('hidden', !frameHtml);
    }
    var kind = frameHtml ? 'game' : (src.intro[i].kind === 'animated' ? 'animated' : 'static');
    $('#learnExplain').setAttribute('data-slide-kind', kind);
    /* On the last slide the arrows leave: «Empezar otra vez» takes their place (back to the first slide). */
    var lastIntro = i === src.intro.length - 1;
    $('#introPrev').parentNode.classList.toggle('hidden', lastIntro);
    $('#introRestart').classList.toggle('hidden', !lastIntro);
    /* A mode can add to the slide (the gallery shows its last button only on the last slide). */
    if (ctx.mode.paintIntro) ctx.mode.paintIntro(ctx);
  }

  function paintReal(ctx) {
    var config = ctx.config;
    var src = source(ctx);
    var i = ctx.state.real;
    var spec = src.real[i].visual;
    $('#realVisual').innerHTML = config.realVisualHtml ? config.realVisualHtml(spec) : config.visualHtml(spec);
    $('#realVisual').setAttribute('aria-label', t('ui.visualAria'));
    /* The title (optional: config.realTitle) goes above the picture; the text under it. */
    paintText('#realTitle', config.realTitle ? config.realTitle(i, src) : null);
    paintText('#realText', realCopy(ctx, i));
    /* The line that names the activity you are in, above the example: the
       examples of «Sumar» must say so, like the slides do. */
    paintActivityTitle(ctx);
    if (ctx.slideBars) paintBar(ctx, '#progressBar', '#progressFill', i, src.real.length);
    /* The button under the examples: the activity can name its own text (the
       theory of a menu has no test to start, so it says what it does). */
    if (config.realContinue) {
      var label = config.realContinue(i, src);
      if (label) {
        var button = $('#realContinue');
        button.textContent = label;
        button.className = 'btn';
      }
    }
    /* On the last example the arrows leave: «Empezar otra vez» takes their place (back to the first example). */
    var lastReal = i === src.real.length - 1;
    $('#realPrev').parentNode.classList.toggle('hidden', lastReal);
    $('#realRestart').classList.toggle('hidden', !lastReal);
  }

  /* The actions of a test: the buttons that follow the question card (the ordering tray, the
     options card). One place for their markup, so every test puts them below the card, in the
     same wrapper and in the order given. Each action is { id, key, text, hidden }: the i18n key
     of its label (data-i18n), its text until the i18n fills it, and whether it starts hidden.
     All are secondary buttons; the primary «Siguiente» stays on its own above them. */
  function actionRowHtml(actions) {
    return '<div class="round-actions stack">' + actions.map(function (a) {
      return '<button type="button" class="btn btn-secondary' + (a.hidden ? ' hidden' : '') + '" id="' + a.id +
        '" data-i18n="' + a.key + '">' + a.text + '</button>';
    }).join('\n') + '</div>';
  }

  /* ---- setup: the context, the markup, the stages and the mode ----------- */
  App.activityFlow = {
    items: items,
    actionRowHtml: actionRowHtml,
    modes: modes,
    menuHtml: MENU_HTML,
    hasMenu: hasMenu,
    levelOf: levelOf,
    paintActivityTitle: paintActivityTitle,

    setup: function (config) {
      var mode = modes[config.test === 'gallery' ? 'gallery' : 'options'];
      /* Every test of the options kind replays its missed questions unless the activity says reinforce: false. */
      if (config.test !== 'gallery' && config.reinforce === undefined) config.reinforce = true;
      var TOOL_ID = config.toolId;

      var progress = App.storage.get(TOOL_ID);
      if (typeof progress.stars !== 'number') progress.stars = 0;
      if (typeof progress.completedRounds !== 'number') progress.completedRounds = 0;
      if (!progress.roundsByActivity || typeof progress.roundsByActivity !== 'object' ||
          Array.isArray(progress.roundsByActivity)) progress.roundsByActivity = {};
      /* An activity whose saved progress has another shape converts it here, once. */
      if (config.prepareProgress) config.prepareProgress(progress);

      var ctx = {
        config: config,
        mode: mode,
        progress: progress,
        /* The position in the slides, and whatever the mode keeps for itself. */
        state: { intro: 0, real: 0 },
        mode_state: {},
        /* The activity picked from the menu (null until one is picked, or when there is no menu).
           An activity with one entry and levels (the order activities) is that entry from the start,
           so its level and its rounds are counted. */
        current: (config.activities && config.activities.length === 1) ? config.activities[0] : null,
        slideBars: config.slideProgress !== false,
        explains: hasExplanation(config),
        hasReview: hasReview(config),
        screens: mode.screens(config).concat(config.extraScreens || []).filter(function (id) {
          return hasExplanation(config) || id !== '#screenLearn';
        }),
        save: function () { App.activityCore.save(TOOL_ID, progress); },
        paintStars: function () { App.activityCore.paintStars(progress, $('#stars')); },
        /* Closes a round, of the test or of a practice of its own (ownTest): counts it, saves it and
           shows the achievement screen. Options, all optional:
             star          the round gives one star (a test gives its stars question by question)
             activityId    the activity the round counts for (default: the menu entry on screen)
             counted       true: already counted, only the achievement screen is shown again
             celebrate     false: count only, the practice goes on to its next round
             celebrateKey  i18n key of the achievement screen's text
             onAgain       what «A por más» does (default: back to the entry point) */
        closeRound: function (options) {
          var o = options || {};
          if (!o.counted) {
            App.activityCore.countRound(progress, {
              activityId: o.activityId || (ctx.current && ctx.current.id), star: o.star
            });
            ctx.save();
          }
          ctx.paintStars();
          if (o.celebrate !== false) App.activityCore.celebrate(progress, TOOL_ID, o.celebrateKey, o.onAgain);
        },
        show: function (screen) {
          /* One screen at a time: a game (the practice, the test) shows alone, and the explanation leaves. */
          App.activityCore.showOnly(ctx.screens.map(function (id) { return $(id); }), $(screen));
          /* The intro frame belongs to the explanation: it leaves with it (paintIntro shows it again). */
          var introGameEl = $('#introGame');
          if (introGameEl && screen !== '#screenLearn') introGameEl.classList.add('hidden');
          /* The page has ONE bar (the suite's #progressBar): it follows the screen that
             is on. The screens that have one say so (data-suite-bar). */
        },
        /* Shows the learning section at one of its stages: 'explain', 'real' or 'reminder'. */
        showStage: function (stage) {
          ctx.show('#screenLearn');
          Object.keys(STAGE_IDS).forEach(function (name) {
            var el = document.querySelector(STAGE_IDS[name]);
            if (el) el.classList.toggle('hidden', name !== stage);
          });
          var introGameEl = $('#introGame');
          if (introGameEl && stage !== 'explain') introGameEl.classList.add('hidden');
        },
        paintIntro: function () { paintIntro(ctx); },
        paintReal: function () { paintReal(ctx); },
        /* The activity the stages come from: the menu entry picked, or the config. */
        source: function () { return source(ctx); },
        hasSlides: function () { return slidesOf(config, source(ctx)); },
        hasReal: function () { return realOf(source(ctx)); },
        openMenu: function () { openMenu(ctx); },
        /* Opens the first real-life example, from the start. */
        goReal: function () {
          ctx.state.real = 0;
          paintReal(ctx);
          ctx.showStage('real');
        },
        /* After the real-life examples: the reminder when the activity has one, else the test. */
        goReminder: function () {
          var r = config.reminder;
          $('#reminderTitle').textContent = r.title();
          $('#reminderBody').innerHTML = r.html();
          $('#reminderNext').textContent = r.next();
          ctx.showStage('reminder');
        },
        afterReal: function () {
          if (config.reminder) ctx.goReminder(); else ctx.mode.startTest(ctx);
        }
      };

      document.addEventListener('DOMContentLoaded', function () { init(ctx); });
    }
  };

  function init(ctx) {
    var config = ctx.config;
    /* The learning screen has a bar only when the activity wants one (slideProgress):
       the screen says so with data-suite-bar, and the bar is hidden without it. The
       test screen has one always: it is the page's only bar. */
    var learnOpen = ctx.slideBars
      ? '<section id="screenLearn" data-body="screenLearn" data-suite-bar class="hidden stack screen-body">'
      : '<section id="screenLearn" data-body="screenLearn" class="hidden stack screen-body">';
    var learnHtml = ctx.explains
      ? learnOpen + '\n' + LEARN_BAR + '\n' + STAGES + '\n' + (config.reminder ? REMINDER + '\n' : '') + LEARN_CLOSE + '\n'
      : '';
    $('#activity').innerHTML = learnHtml + ctx.mode.markup(ctx) + (config.extraMarkup ? '\n' + config.extraMarkup : '');
    /* One column, top to bottom (design.md §3.5): the explanation, its game under the card when the slide has one
       (gameHtml, placed above the explanation's buttons), then the activity's own test (pairedTest). Each game shows alone
       once it starts; the explanation never sits beside it. See .flow-stack in components.css. */
    if ((config.pairedTest || config.gameHtml) && $('#screenLearn')) {
      var stack = document.createElement('div');
      stack.className = 'flow-stack';
      $('#activity').insertBefore(stack, $('#screenLearn'));
      stack.appendChild($('#screenLearn'));
      if (config.gameHtml) {
        var introGame = document.createElement('div');
        introGame.id = 'introGame';
        introGame.className = 'intro-game hidden';
        /* Inside the explanation, between its card and its buttons: the buttons («Empezar otra vez»,
           «Empezar a practicar») close the screen, under the game, as in the rest of the activities. */
        $('#introRestart').parentNode.insertBefore(introGame, $('#introRestart'));
      }
      if (config.pairedTest && $('#screenTest')) stack.appendChild($('#screenTest'));
    }
    /* The explanation's wiring exists only when the page has an explanation (see hasExplanation). */
    if (ctx.explains) {
    if (config.introHeading) $('#introHeading').textContent = config.introHeading();
    else removeNode('#introHeadingRow');
    if (config.introCard) {
      var card = config.introCard();
      $('#introCardTitle').textContent = card.title;
      $('#introCardText').textContent = card.text;
      $('#introCardHtml').innerHTML = card.html || '';
      $('#introCard').classList.remove('hidden');
    } else {
      removeNode('#introCard');
    }
    }
    /* Also without an explanation: the buttons of the test carry data-i18n. */
    App.i18n.apply();
    /* The button under the examples can name its own text (realContinueKey). When it names one it
       leads to a sub-stage (the reminder), so it is secondary: CLAUDE.md, carousel rule. */
    if (ctx.explains && config.realContinueKey) {
      var realContinue = $('#realContinue');
      realContinue.textContent = t(config.realContinueKey);
      realContinue.className = 'btn btn-secondary';
    }
    ctx.paintStars();

    if (ctx.explains) {
    /* Slides stop at the limits: ← stops at the first slide and → at the last one (no loop). */
    $('#introPrev').addEventListener('click', function () {
      ctx.state.intro = Math.max(0, ctx.state.intro - 1);
      paintIntro(ctx);
    });
    $('#introNext').addEventListener('click', function () {
      ctx.state.intro = Math.min(source(ctx).intro.length - 1, ctx.state.intro + 1);
      paintIntro(ctx);
    });
    $('#introRestart').addEventListener('click', function () {
      ctx.state.intro = 0;
      paintIntro(ctx);
    });
    $('#realRestart').addEventListener('click', function () {
      ctx.state.real = 0;
      paintReal(ctx);
    });
    $('#realContinue').addEventListener('click', function () { ctx.afterReal(); });
    if (ctx.config.reminder) {
      $('#reminderNext').addEventListener('click', function () { ctx.mode.startTest(ctx); });
    }
    $('#introContinue').addEventListener('click', function () {
      /* A mode can take the button for itself (the rule reopened from the test). */
      if (ctx.mode.introContinue && ctx.mode.introContinue(ctx)) return;
      ctx.goReal();
    });
    $('#realPrev').addEventListener('click', function () {
      ctx.state.real = Math.max(0, ctx.state.real - 1);
      paintReal(ctx);
    });
    $('#realNext').addEventListener('click', function () {
      ctx.state.real = Math.min(source(ctx).real.length - 1, ctx.state.real + 1);
      paintReal(ctx);
    });

    }
    ctx.mode.bind(ctx);
    if (ctx.mode.init) ctx.mode.init(ctx);

    /* Language change without a reload (repaint standard): the static text, the title, and the
       slides or menu in view, from the same state, so the activity keeps its place. A game or
       test in view keeps its question and answers, and takes the new language on its next screen.
       Registered after DOMContentLoaded: the picker is deferred. */
    document.addEventListener('DOMContentLoaded', function () {
      if (!window.LocalePicker || typeof window.LocalePicker.repaint !== 'function') return;
      window.LocalePicker.repaint(function () {
        paintActivityTitle(ctx);
        var learn = $('#screenLearn'), menu = $('#screenMenu');
        if (learn && !learn.classList.contains('hidden')) paintIntro(ctx);
        if (menu && !menu.classList.contains('hidden')) {
          paintMenu(ctx, function (def) { ctx.mode.pick(ctx, def); });
        }
      });
    });

    /* The mode says where the activity starts: the slides, or the menu of activities. */
    if (ctx.mode.start) {
      ctx.mode.start(ctx);
    } else if (ctx.explains) {
      paintIntro(ctx);
      ctx.showStage('explain');
    }

    /* The header's «← Volver» goes to the activity's menu from any screen inside it (the
       sub-activity is picked there). When this flow does not take the step (no menu, or
       the menu itself is showing), it falls back to the step that was there before (the
       default in activity-core.js, which is the one a page without this flow gets); if
       that one takes no step either, the link goes to the hub (suite-chrome.js). */
    var defaultBackStep = App.backStep;
    App.backStep = function () {
      if (App.activityFlow.hasMenu(ctx.config)) {
        var open = ctx.screens.filter(function (id) { return !$(id).classList.contains('hidden'); })[0];
        if (open && open !== '#screenMenu') {
          ctx.openMenu();
          return true;
        }
      }
      return defaultBackStep ? defaultBackStep() : false;
    };
  }
})();
