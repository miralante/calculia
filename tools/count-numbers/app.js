/* ============================================================
   Calculia — Contar números
   Nueve formas de contar, cada una con dos niveles: hacia delante y
   hacia atrás. Cada nivel empieza en un contador (se ve el salto) y
   sigue con una serie de cuatro números a la que le falta el último.
   Los datos y los niveles están en data.js; el motor de la ronda
   (respuesta, pista, siguiente y refuerzo) es el compartido de
   assets/js/classic-quiz.js.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'count-numbers';
  var $ = App.utils.$, shuffle = App.utils.shuffle;
  var POS_CLASS = App.placeValue.PLACE_CLASS;
  var numberToWords = App.numbersModel.numberToWords;

  var screenMenu = $('#screenMenu');
  var screenCounter = $('#screenCounter');
  var screenTest = $('#screenTest');
  var counterInstruction = $('#counterInstruction');
  var counterBefore = $('#counterBefore');
  var counterNumber = $('#counterNumber');
  var counterWords = $('#counterWords');
  var counterJump = $('#counterJump');
  var promptEl = $('#prompt');
  var visualEl = $('#visual');
  var legendEl = $('#legend');
  var optionsEl = $('#options');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');
  var btnNext = $('#btnNext');
  var progressFill = $('#progressFill');
  var progressText = $('#progressText');
  var starsEl = $('#stars');

  /* Persistent progress. roundsByActivity counts the rounds of each game,
     which is what picks the level: each game starts at its own first level. */
  var progress = App.storage.progressWith(TOOL_ID, { stars: 0, completedRounds: 0, roundsByActivity: {} });

  var activity = null;
  var round = { level: null, index: 0, roundCorrect: 0, answered: false, attempts: 0, question: null };
  var reinforcement = App.reinforce.session({
    titleKey: 'refuerzoTitulo',
    introKey: 'refuerzoIntro',
    show: function (q) { paintQuestion(q); }
  });

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    activity: function () { return activity; }
  });
  var save = glue.save, paintStars = glue.paintStars;

  /* The round state and the shared answer, hint and next step (assets/js/classic-quiz.js). */
  var quiz = App.classicQuiz({
    round: round, progress: progress, reinforcement: reinforcement,
    save: function () { save(); }, paintStars: function () { paintStars(); },
    feedback: feedbackEl, explanation: explanationEl, explanationWrap: explanationWrap, btnNext: btnNext,
    perRound: DATA.perRound,
    showExplanation: function (isCorrect) { showExplanation(isCorrect); },
    render: function () { render(); },
    endRound: function () { endRound(); }
  });
  var answer = quiz.answer, next = quiz.next;

  /* Painting and starting a round, shared with the other classic activities (assets/js/classic-quiz.js). */
  var painter = App.classicPainter({
    round: round, reinforcement: reinforcement,
    els: { prompt: promptEl, visual: visualEl, legend: legendEl, options: optionsEl, feedback: feedbackEl,
      explanationWrap: explanationWrap, explanation: explanationEl, btnNext: btnNext,
      progressFill: progressFill, progressText: progressText },
    perRound: DATA.perRound,
    generate: function (level) { return generate(level); },
    answer: answer,
    paintStars: function () { paintStars(); },
    showGame: function () { show(screenTest); }
  });
  var startRound = painter.startRound, paintQuestion = painter.paintQuestion, render = painter.render;

  /* ============================================================
     Los números como se pintan y como se escriben
     ============================================================ */

  function decimalSeparator() { return App.i18n.locale() === 'en' ? '.' : ','; }

  /* A whole number with the thousands separator of the locale. */
  function formatInt(n) {
    var sep = App.utils.thousandsSeparator();
    var s = String(n), out = '';
    for (var i = 0; i < s.length; i++) {
      if (i > 0 && (s.length - i) % 3 === 0) out += sep;
      out += s.charAt(i);
    }
    return out;
  }

  /* The value as it is read. In the decimals game the values are tenths:
     1 is «0,1» and 20 is «2,0». */
  function textOf(v) {
    if (activity.tipo !== 'decimal') return formatInt(v);
    return formatInt(Math.floor(v / 10)) + decimalSeparator() + (v % 10);
  }

  function stepText() { return textOf(activity.step); }

  /* The digits of a value, coloured by place, with the positions in
     `changed` (0 = the rightmost digit) underlined. In the decimals game
     the tenths digit is position 0 and wears its own colour. */
  function paintValue(v, changed) {
    var isDec = activity.tipo === 'decimal';
    var s = digitsOf(v);
    var html = '<span class="pv-number">';
    for (var i = 0; i < s.length; i++) {
      var pos = s.length - 1 - i;
      var cls = isDec && pos === 0 ? 'pv-digit--dec' : POS_CLASS[(isDec ? pos - 1 : pos) % 3];
      if (changed && changed.indexOf(pos) !== -1) cls += ' count-changed';
      /* El separador va delante de la cifra que abre un grupo de tres
         (posiciones 2, 5, 8… en un entero; en un decimal, la posición 0 es
         la coma y los grupos del entero empiezan en 3, 6, 9…). */
      var separator = isDec ? (pos === 0 || pos % 3 === 0) : (pos % 3 === 2);
      if (i > 0 && separator) {
        html += '<span class="pv-digit--sep">' +
          (isDec && pos === 0 ? decimalSeparator() : App.utils.thousandsSeparator()) + '</span>';
      }
      html += '<span class="' + cls + '">' + s.charAt(i) + '</span>';
    }
    return html + '</span>';
  }

  /* The digits of a value as they are painted. A decimal always keeps its
     whole part, so 0,1 is painted as «01»: without the leading zero the
     comma would have nothing to sit on. */
  function digitsOf(v) {
    var s = String(v);
    return activity.tipo === 'decimal' && s.length < 2 ? '0' + s : s;
  }

  /* Which digit positions change between two values (0 = the rightmost). */
  function changedPositions(before, value) {
    if (before === null || before === undefined) return [];
    var a = digitsOf(before), b = digitsOf(value), out = [];
    for (var i = 0; i < Math.max(a.length, b.length); i++) {
      var pa = a.length - 1 - i, pb = b.length - 1 - i;
      var da = pa >= 0 ? a.charAt(pa) : '';
      var db = pb >= 0 ? b.charAt(pb) : '';
      if (da !== db) out.push(i);
    }
    return out;
  }

  /* ============================================================
     Contador: ver el salto antes de jugar
     ============================================================ */

  var counter = { start: 0, value: 0, before: null, min: 0, max: 0 };

  function startCounter(level) {
    var step = activity.step;
    counter.min = 0;
    counter.max = activity.max + 4 * step;
    if (activity.tipo === 'salto9') {
      /* Empieza en la cifra que llega a 9 (o en la que acaba de saltar):
         el primer toque del botón es justo el salto que se quiere ver. */
      var limite = App.utils.drawRound('contador:' + activity.id + ':' + level.id, activity.limites);
      counter.start = level.dir === 'up' ? limite - 1 : limite;
    } else {
      counter.start = level.dir === 'up' ? activity.min : counter.max;
    }
    counter.value = counter.start;
    counter.before = null;
    show(screenCounter);
    paintCounter();
  }

  function paintCounter() {
    var up = round.level.dir === 'up';
    var step = activity.step;
    counterInstruction.textContent = App.i18n.t(up ? 'counterUp' : 'counterDown', { step: stepText() });
    counterNumber.innerHTML = paintValue(counter.value, changedPositions(counter.before, counter.value));
    var words = activity.tipo === 'decimal' ? '' : numberToWords(counter.value);
    counterWords.textContent = words;
    counterWords.classList.toggle('hidden', !words);
    counterBefore.innerHTML = counter.before === null ? '' :
      '<span class="count-before-label">' + App.i18n.t('counterBefore') + '</span>' +
      paintValue(counter.before, null);
    counterBefore.classList.toggle('hidden', counter.before === null);
    counterJump.textContent = (up ? '+' : '−') + stepText();
    var after = counter.value + (up ? step : -step);
    counterJump.disabled = after < counter.min || after > counter.max;
  }

  function jump() {
    var step = activity.step;
    var after = counter.value + (round.level.dir === 'up' ? step : -step);
    if (after < counter.min || after > counter.max) return;
    counter.before = counter.value;
    counter.value = after;
    paintCounter();
  }

  function resetCounter() {
    counter.value = counter.start;
    counter.before = null;
    paintCounter();
  }

  /* ============================================================
     La serie: cuatro números y el que falta
     ============================================================ */

  /* The numbers each series can start from, for the direction of the level. */
  function startsFor(level) {
    var step = activity.step, list = [], v;
    if (activity.tipo === 'salto9') {
      /* Hacia delante la serie acaba en la cifra que llega a 9; hacia atrás
         empieza en la que acaba de saltar y baja hasta la cifra 9. */
      activity.limites.forEach(function (limite) {
        list.push(level.dir === 'up' ? limite - 4 : limite + 3);
      });
      return list;
    }
    var from = level.dir === 'up' ? activity.min : activity.min + 4 * step;
    var to = level.dir === 'up' ? activity.max : activity.max + 4 * step;
    for (v = from; v <= to; v += step) list.push(v);
    return list;
  }

  function generate(level) {
    var up = level.dir === 'up';
    var step = activity.step;
    var start = App.utils.drawRound(activity.id + ':' + level.id, startsFor(level));
    var terms = [];
    for (var i = 0; i < 4; i++) terms.push(start + (up ? i : -i) * step);
    var correct = start + (up ? 4 : -4) * step;
    /* Los dos errores que se cometen de verdad: dar el salto que no es y
       quedarse con la cifra sin llevar (en el salto del 9 al 0). */
    var wrongs = activity.tipo === 'salto9'
      ? shuffle([correct - 10, correct + 10, correct - 1, correct + 1])
      : shuffle([correct + step, correct - step, correct + 2 * step, correct - 2 * step]);

    var promptKey = activity.tipo === 'salto9'
      ? (up ? 'promptSaltoUp' : 'promptSaltoDown')
      : (up ? 'promptUp' : 'promptDown');
    var hintKey = activity.tipo === 'salto9' ? 'hintSalto' : (up ? 'hintUp' : 'hintDown');

    return {
      prompt: App.i18n.t(promptKey, { step: stepText() }),
      visual: sequenceHtml(terms),
      visualAria: App.i18n.t('seqAria', { list: terms.map(textOf).join(', ') }),
      legend: activity.tipo === 'salto9' ? App.i18n.t('legendSalto') : '',
      hint: App.i18n.t(hintKey),
      /* La respuesta escrita, para el mensaje que explica cuál era. */
      answerText: textOf(correct),
      options: buildOptions(correct, wrongs)
    };
  }

  function sequenceHtml(terms) {
    var html = '<div class="seq-row">';
    terms.forEach(function (t) { html += '<span class="seq-item">' + paintValue(t, null) + '</span>'; });
    return html + '<span class="seq-item seq-gap">?</span></div>';
  }

  /* Three options: the right one and two wrong ones, shuffled. */
  function buildOptions(correct, wrongs) {
    var values = [correct];
    wrongs.forEach(function (v) {
      if (values.length < 3 && v >= 0 && values.indexOf(v) === -1) values.push(v);
    });
    var extra = correct + 1;
    while (values.length < 3) {
      if (values.indexOf(extra) === -1) values.push(extra);
      extra += 1;
    }
    return shuffle(values).map(function (v) {
      return { html: paintValue(v, null), aria: textOf(v), correct: v === correct };
    });
  }

  /* ============================================================
     Pantallas y flujo
     ============================================================ */

  function show(screen) {
    [screenMenu, screenCounter, screenTest].forEach(function (p) {
      p.classList.toggle('hidden', p !== screen);
    });
  }

  /* Los dos niveles se turnan: hacia delante, hacia atrás y otra vez hacia
     delante, para que las dos direcciones se practiquen siempre. */
  function levelFromProgress() {
    var levels = activity.levels;
    return levels[(progress.roundsByActivity[activity.id] || 0) % levels.length];
  }

  function startLevel(level) {
    round.level = level;
    startCounter(level);
  }

  function openActivity(id) {
    activity = DATA.activities[id];
    if (!activity) return;
    activity.id = id;
    /* El título de la cabecera es el del grupo; el juego en el que estamos
       va en el subtítulo, con su pictograma. */
    if (App.suiteChrome) App.suiteChrome.setSubtitle(App.i18n.t('activity.' + id + '.name'), activity.picto);
    startLevel(levelFromProgress());
  }

  function showExplanation(isCorrect) {
    if (isCorrect && reinforcement.active()) {
      explanationEl.textContent = '';
      explanationWrap.classList.add('hidden');
      return;
    }
    explanationEl.textContent =
      (isCorrect ? App.i18n.t('correctExplanation') : App.i18n.t('incorrectExplanationA')) +
      round.question.answerText + '.';
    explanationWrap.classList.remove('hidden');
  }

  /* Cierra la ronda: la cuenta, la guarda y muestra la pantalla de logros.
     «A por más» vuelve al contador del nivel que toca. */
  function endRound() {
    progress.roundsByActivity[activity.id] = (progress.roundsByActivity[activity.id] || 0) + 1;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    save();
    App.feedback.celebrate(
      App.i18n.t('core.roundComplete'),
      function () { startLevel(levelFromProgress()); },
      App.feedback.starsGoal(progress.stars)
    );
  }

  /* ---- Menú: una tarjeta por cada forma de contar ---- */
  var activityMenu = App.activityMenu({ container: $('#menuList'), activities: DATA.activities, open: openActivity });

  /* ---- Eventos ---- */
  btnNext.addEventListener('click', next);
  counterJump.addEventListener('click', jump);
  $('#counterReset').addEventListener('click', resetCounter);
  $('#counterPlay').addEventListener('click', function () { startRound(round.level); });

  activityMenu.paint();
  paintStars();

  /* Abierto desde el grupo con ?sub=<id>: va directo a ese juego. */
  var initialSub = new URLSearchParams(window.location.search).get('sub');
  if (initialSub && DATA.activities[initialSub]) openActivity(initialSub);
})();
