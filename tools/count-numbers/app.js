/* ============================================================
   Calculia — Contar números
   Nueve formas de contar, cada una con dos niveles: hacia delante y
   hacia atrás. Cada nivel empieza en un contador (se ve el salto) y
   sigue con una serie de cuatro números a la que le falta el último.
   Los datos y los niveles están en data.js; el motor de la ronda
   (respuesta, pista, siguiente y refuerzo) es el compartido de
   assets/js/classic-quiz.js.
   Contar decimales y centésimas (tipo 'decimal'): el contador empieza en
   un entero aleatorio (x,0 o x,00) y sube o baja de una unidad mínima en
   una unidad mínima. En cada ronda hay siempre una pregunta que cruza de
   ,9 a la unidad y otra que cruza de la unidad a ,1.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'count-numbers';
  var $ = App.utils.$, shuffle = App.utils.shuffle, drawRound = App.utils.drawRound;
  var POS_CLASS = App.placeValue.PLACE_CLASS;
  var numberToWords = App.numbersModel.numberToWords;

  var screenMenu = $('#screenMenu');
  var screenGame = $('#screenGame');
  var screenTest = $('#screenTest');
  var counterInstruction = $('#counterInstruction');
  var counterBefore = $('#counterBefore');
  var counterNumber = $('#counterNumber');
  var counterWords = $('#counterWords');
  var counterJump = $('#counterJump');
  var counterJumpDown = $('#counterJumpDown');
  var countLine = $('#countLine');
  var countTrack = $('#countLineTrack');
  var countTotal = $('#countLineTotal');
  var countFrames = $('#countFrames');
  var countUnits = $('#countUnits');

  /* A jump as it is written on the line: +2, −3 (the sign is a true minus). */
  function signed(d) {
    return (d > 0 ? '+' : '−') + formatInt(Math.abs(d));
  }
  /* How many numbers the number line shows at once, and where its window starts. */
  /* Numbers of the window of the number line. Nine leave room for a jump of five
     between two numbers inside the frame, with a number on each side of it. */
  var LINE_VISIBLE = 9;
  var lineWin = 0;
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
  /* The positions of the two boundary questions in the round being played
     (see planRound). Null in the games that are not decimal. */
  var roundPlan = null;
  /* The decade each direction is at in the round being played (the salto del 9
     al 0): up it moves on one decade at a time, down it moves back. */
  var nineDecade = null;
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
    generate: function (level, index) { return generate(level, index); },
    answer: answer,
    paintStars: function () { paintStars(); },
    showGame: function () { show(screenTest); }
  });
  var startRound = painter.startRound, paintQuestion = painter.paintQuestion, render = painter.render;

  /* ============================================================
     Los números como se pintan y como se escriben
     ============================================================ */

  function decimalSeparator() { return App.i18n.locale() === 'en' ? '.' : ','; }

  function isDecimal() { return activity.tipo === 'decimal'; }

  /* Decimal places of the game: 1 in «contar decimales», 2 in «centésimas».
     0 in the games with whole numbers. */
  function places() { return isDecimal() ? activity.places : 0; }


  /* A string padded with leading zeros up to `len` characters. */
  function padTo(s, len) {
    while (s.length < len) s = '0' + s;
    return s;
  }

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

  /* The value as it is read. In the decimal games the values are the
     smallest unit: with 1 decimal place 1 is «0,1» and 20 is «2,0»; with
     2 places 1 is «0,01». */
  function textOf(v) {
    if (!isDecimal()) return formatInt(v);
    var p = places(), unit = Math.pow(10, p);
    return formatInt(Math.floor(v / unit)) + decimalSeparator() + padTo(String(v % unit), p);
  }

  function stepText() { return textOf(activity.step); }

  /* The digits of a value, coloured by place, with the positions in
     `changed` (0 = the rightmost digit) underlined. In the decimal games the
     decimal digits are positions 0 to places-1 and wear their own colour;
     the whole part goes on from there with the usual groups of three. */
  function paintValue(v, changed) {
    var isDec = isDecimal(), p = places();
    var s = digitsOf(v);
    var html = '<span class="pv-number">';
    for (var i = 0; i < s.length; i++) {
      var pos = s.length - 1 - i;
      var decimalDigit = isDec && pos < p;
      var cls = decimalDigit ? 'pv-digit--dec' : POS_CLASS[(isDec ? pos - p : pos) % 3];
      if (changed && changed.indexOf(pos) !== -1) cls += ' count-changed';
      /* El separador va delante de la cifra que abre un grupo de tres
         (posiciones 2, 5, 8… en un entero). En un decimal, la coma va delante
         de la primera cifra decimal (posición p-1) y los grupos del entero
         empiezan contando desde la posición p. */
      var separator = isDec
        ? (pos === p - 1 || (!decimalDigit && (pos - p) % 3 === 2))
        : (pos % 3 === 2);
      if (i > 0 && separator) {
        html += '<span class="pv-digit--sep">' +
          (isDec && pos === p - 1 ? decimalSeparator() : App.utils.thousandsSeparator()) + '</span>';
      }
      html += '<span class="' + cls + '">' + s.charAt(i) + '</span>';
    }
    return html + '</span>';
  }

  /* The digits of a value as they are painted. A decimal always keeps its
     whole part and every decimal place, so 0,1 is painted as «01» and 0,01
     as «001»: without the leading zeros the comma would have nothing to
     sit on. */
  function digitsOf(v) {
    var s = String(v);
    return isDecimal() ? padTo(s, places() + 1) : s;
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

  /* One whole unit of the game: 1 for «uno», 2 for «dos», 1000 for «mil»;
     10 or 100 in the decimal games (1,0 or 1,00). */
  function wholeUnit() {
    return isDecimal() ? Math.pow(10, places()) : activity.step;
  }

  /* The whole numbers from `from` to `to` units (x,0 or x,00 in the smallest
     unit). */
  function wholeStarts(unit, from, to) {
    var list = [];
    for (var d = from; d <= to; d++) list.push(d * unit);
    return list;
  }

  /* ============================================================
     Contador: ver el salto antes de jugar
     ============================================================ */

  var counter = { start: 0, value: 0, before: null, min: 0, max: 0 };

  function startCounter(level) {
    var step = activity.step;
    counter.min = 0;
    /* The counter goes on for 50 whole units (10 in the decimal games, which
       stay within a single whole unit range). */
    counter.max = activity.tipo === 'salto9' ? activity.max + 4 * step
      : activity.frame ? 10 * activity.frame
      : (isDecimal() ? 10 : 50) * wholeUnit();
    counter.start = drawStart(level);
    counter.value = counter.start;
    counter.before = null;
    show(screenGame);
    paintCounter();
  }

  /* The number line of the counting (activity.line): a window of LINE_VISIBLE
     numbers of the counter, a highlighted arc for the last jump that passes
     over the number in between, and the window moves when the jump comes near
     one of its edges. Only the numbers of the window are drawn, at its width,
     so the line stays whole inside the body (doc/es/diseno.md §3.6). */
  function paintLine() {
    countLine.classList.toggle('hidden', !activity.line);
    if (!activity.line) return;
    var lo = counter.min, n = counter.max - counter.min + 1;
    var i = counter.value - lo;
    if (counter.before === null) {
      /* Start or reset: the counter starts in the middle of the window. */
      lineWin = i - Math.floor(LINE_VISIBLE / 2);
    } else {
      /* Keep the value inside the window, one number from each edge. */
      if (i > lineWin + LINE_VISIBLE - 2) lineWin = i - (LINE_VISIBLE - 2);
      if (i < lineWin + 1) lineWin = i - 1;
    }
    /* The two ends of the last jump stay in the window too, so its arc is never cut. */
    if (counter.before !== null) {
      var fromI = Math.min(counter.before, counter.value) - lo;
      var toI = Math.max(counter.before, counter.value) - lo;
      if (fromI < lineWin + 1) lineWin = fromI - 1;
      if (toI > lineWin + LINE_VISIBLE - 2) lineWin = toI - (LINE_VISIBLE - 2);
    }
    lineWin = Math.max(0, Math.min(n - LINE_VISIBLE, lineWin));
    countTrack.style.width = '100%';
    countTrack.style.transform = '';

    countTrack.innerHTML = '';
    for (var k = lineWin; k < lineWin + LINE_VISIBLE && k < n; k++) {
      var cell = document.createElement('div');
      cell.className = 'count-line-cell';
      cell.style.left = ((k - lineWin) * 100 / LINE_VISIBLE) + '%';
      cell.style.width = (100 / LINE_VISIBLE) + '%';
      if (k === i) cell.classList.add('is-here');
      /* The ends of the last jump: where it starts and where it lands. */
      if (counter.before !== null && (lo + k === counter.before || lo + k === counter.value)) {
        cell.classList.add('is-jump');
      }
      var label = document.createElement('span');
      label.textContent = formatInt(lo + k);
      cell.appendChild(label);
      countTrack.appendChild(cell);
    }
    countTotal.textContent = counter.before === null ? '' :
      App.i18n.t('lineTotal', { total: signed(counter.value - counter.start) });
    if (counter.before !== null) {
      var from = Math.min(counter.before, counter.value) - lo;
      var to = Math.max(counter.before, counter.value) - lo;
      var arc = document.createElement('div');
      arc.className = 'count-line-arc';
      arc.style.left = (((from - lineWin) + 0.5) * 100 / LINE_VISIBLE) + '%';
      arc.style.width = ((to - from) * 100 / LINE_VISIBLE) + '%';
      countTrack.appendChild(arc);
      /* The jump of the arc, written above it. */
      var jump = document.createElement('span');
      jump.className = 'count-line-jump';
      jump.style.left = ((((from + to) / 2 - lineWin) + 0.5) * 100 / LINE_VISIBLE) + '%';
      jump.textContent = signed(counter.value - counter.before);
      countTrack.appendChild(jump);
    }
  }

  /* Two jump buttons, − and +, both visible: the child goes up and down
     in the same game. */
  function paintCounter() {
    var decimal = isDecimal();
    counterInstruction.textContent = App.i18n.t('counterBoth', { step: stepText() });
    counterNumber.innerHTML = paintValue(counter.value, changedPositions(counter.before, counter.value));
    var words = decimal ? '' : numberToWords(counter.value);
    counterWords.textContent = words;
    counterWords.classList.toggle('hidden', !words);
    counterBefore.innerHTML = counter.before === null ? '' :
      '<span class="count-before-label">' + App.i18n.t('counterBefore') + '</span>' +
      paintValue(counter.before, null);
    counterBefore.classList.toggle('hidden', counter.before === null);
    counterJump.textContent = '+' + stepText();
    counterJump.disabled = blocked(1);
    counterJumpDown.textContent = '−' + stepText();
    counterJumpDown.disabled = blocked(-1);
    paintLine();
    paintFrames();
    paintUnits();
  }

  /* The unit of a decimal counter (décimas and centésimas): the parts that
     are reached are filled, so the child sees the unit being completed. */
  function paintUnits() {
    countUnits.classList.toggle('hidden', !isDecimal());
    countUnits.classList.toggle('units--tenths', places() === 1);
    countUnits.classList.toggle('units--hundredths', places() === 2);
    countUnits.innerHTML = isDecimal() ? unitsHtml(counter.value) : '';
  }

  /* The number as a picture, read like the number: the whole part (one solid
     square for each unit), the decimal separator, and the decimal part (the
     block of its parts, filled up to the value). */
  function unitsHtml(value) {
    var per = Math.pow(10, places());
    var wholes = Math.floor(value / per), parts = value % per, html = '';
    for (var u = 0; u < wholes; u++) html += '<span class="u-whole"></span>';
    html += '<span class="units-sep" aria-hidden="true">' + decimalSeparator() + '</span>';
    html += unitBlockHtml(per, parts);
    return '<div class="units-row">' + html + '</div>';
  }

  /* One unit: per cells, the first `on` of them filled. */
  function unitBlockHtml(per, on) {
    var cells = '';
    for (var k = 0; k < per; k++) cells += '<span class="u-cell' + (k < on ? ' is-on' : '') + '"></span>';
    return '<span class="unit-block">' + cells + '</span>';
  }

  /* The same picture for a test question: the units of its last number. */
  function testUnitsHtml(value) {
    var cls = places() === 1 ? 'units--tenths' : 'units--hundredths';
    return '<div class="units ' + cls + '">' + unitsHtml(value) + '</div>';
  }

  /* The frames of the counter (activity.frame): one frame of five dots for
     each jump of five. The newest frame is the one with the outline. */
  function paintFrames() {
    countFrames.classList.toggle('hidden', !activity.frame);
    countFrames.innerHTML = activity.frame ? framesHtml(counter.value) : '';
  }

  /* One frame of five dots: the picture of one jump of five. The dashed one
     is the jump that is asked in a test. */
  function frameHtml(last, ask) {
    var dots = '';
    for (var d = 0; d < activity.frame; d++) dots += '<span class="dot5' + (ask ? ' dot5--ask' : '') + '"></span>';
    return '<span class="frame5' + (last ? ' is-last' : '') + (ask ? ' frame5--ask' : '') + '">' + dots + '</span>';
  }

  /* The frames of a number: value / frame of them, the last one marked. */
  function framesHtml(value) {
    var count = Math.max(0, Math.floor(value / activity.frame)), html = '';
    for (var k = 0; k < count; k++) html += frameHtml(k === count - 1, false);
    return html;
  }

  /* The frames of a test: one for each jump shown, and a dashed one for the
     jump asked. */
  function testFramesHtml(jumpsShown) {
    var html = '';
    for (var k = 0; k < jumpsShown; k++) html += frameHtml(false, false);
    return html + frameHtml(false, true);
  }

  /* True when a jump of `sign` (+1 or −1 steps) would leave the counter. */
  function blocked(sign) {
    var after = counter.value + sign * activity.step;
    return after < counter.min || after > counter.max;
  }

  function jump(sign) {
    if (blocked(sign)) return;
    counter.before = counter.value;
    counter.value += sign * activity.step;
    paintCounter();
  }

  /* A random start for the counter, drawn again each time («Empezar de
     nuevo» gives another one). In the decimal games it is always a whole
     number (x,0 or x,00). */
  function drawStart(level) {
    var key = 'contador:' + activity.id + ':' + level.id;
    if (activity.tipo === 'salto9') {
      /* Empieza justo antes de la cifra que llega a 9: el primer toque de +
         es el salto que se quiere ver, y el de − lo deshace. */
      return drawRound(key, activity.limites) - 1;
    }
    /* Entre 2 y 8 unidades enteras: se puede subir y bajar varias veces
       sin salirse del contador. */
    return drawRound(key, wholeStarts(wholeUnit(), 2, 8));
  }

  function resetCounter() {
    counter.start = drawStart(round.level);
    counter.value = counter.start;
    counter.before = null;
    paintCounter();
  }

  /* ============================================================
     La serie: cuatro números y el que falta
     ============================================================ */

  /* The numbers each series can start from, for the direction of the question. */
  function startsFor(up) {
    var step = activity.step, list = [], v;
    if (activity.tipo === 'salto9') {
      /* Hacia delante la serie acaba en la cifra que llega a 9; hacia atrás
         empieza en la que acaba de saltar y baja hasta la cifra 9. */
      activity.limites.forEach(function (limite) {
        list.push(up ? limite - 4 : limite + 3);
      });
      return list;
    }
    var from = up ? activity.min : activity.min + 4 * step;
    var to = up ? activity.max : activity.max + 4 * step;
    for (v = from; v <= to; v += step) list.push(v);
    return list;
  }

  /* The two boundary questions of a decimal game: the series that goes from
     ,9 to the unit («nine») and the one that goes from the unit to ,1
     («unit»). Going down, the same two boundaries are crossed the other way. */
  function crossingAt(index) {
    if (!roundPlan || !isDecimal()) return null;
    if (index === roundPlan.nine) return 'nine';
    if (index === roundPlan.unit) return 'unit';
    return null;
  }

  /* Every round of a decimal game has, at two random positions, the question
     that crosses from ,9 to the unit and the one that crosses from the unit
     to ,1. The positions are chosen when the round starts. */
  function planRound() {
    roundPlan = null;
    nineDecade = { up: 1 + Math.floor(Math.random() * 50), down: 51 + Math.floor(Math.random() * 40) };
    if (!isDecimal()) return;
    var positions = [];
    for (var i = 0; i < DATA.perRound; i++) positions.push(i);
    var order = shuffle(positions);
    roundPlan = { nine: order[0], unit: order[1] };
  }

  /* The question at one position of the round. */
  /* El salto del 9 al 0: cuatro números seguidos que cruzan una decena (la
     cifra 9 pasa a 0), y se pregunta cuál viene después o antes. Hacia arriba
     la decena sube de una en una (49, 50, 51 → 52, y luego 59, 60, 61); hacia
     abajo baja. El cruce puede verse entre los números o ser el que falta. */
  function generateNineToZero(level, up) {
    var c, start, i, terms = [], dir = up ? 1 : -1;
    if (up) { c = nineDecade.up * 10; nineDecade.up += 1; }
    else { c = nineDecade.down * 10; nineDecade.down -= 1; }
    var j = drawRound('salto9:pos:' + level.id, [0, 1, 2, 3]);
    /* Up: c-1 is at index j, so the crossing c-1 → c is in the series or it is
       the missing number. Down: c is at index j, and c-1 comes after it. */
    start = up ? c - 1 - j : c + j;
    for (i = 0; i < 4; i++) terms.push(start + dir * i);
    var correct = start + dir * 4;
    var wrongs = shuffle([correct - 10, correct + 10, correct - 1, correct + 1]);
    return questionOf(level, up, terms, correct, wrongs, up ? 'hintSalto' : 'hintSaltoDown', {});
  }

  function generate(level, index) {
    var up = directionOf(level);
    var step = activity.step;
    var cruce = crossingAt(index);
    if (cruce) return generateCrossing(level, up, cruce);
    if (activity.tipo === 'salto9') return generateNineToZero(level, up);

    var start = drawRound(activity.id + ':' + level.id + ':' + (up ? 'up' : 'down'), startsFor(up));
    var terms = [];
    for (var i = 0; i < 4; i++) terms.push(start + (up ? i : -i) * step);
    var correct = start + (up ? 4 : -4) * step;
    /* Los dos errores que se cometen de verdad: dar el salto que no es y
       quedarse con la cifra sin llevar (en el salto del 9 al 0). */
    var wrongs = activity.tipo === 'salto9'
      ? shuffle([correct - 10, correct + 10, correct - 1, correct + 1])
      : shuffle([correct + step, correct - step, correct + 2 * step, correct - 2 * step]);
    var hintKey = activity.tipo === 'salto9' ? 'hintSalto' : (up ? 'hintUp' : 'hintDown');
    var hintParams = {};
    /* With two-digit numbers, the hint points at the digit on the right, the
       one that counts the jump, and at the last number shown. */
    if (twoDigitsHint(terms.concat([correct]))) {
      var last = terms[terms.length - 1];
      hintKey = up ? 'hintUpDigit' : 'hintDownDigit';
      hintParams = { last: textOf(last) };
    }
    return questionOf(level, up, terms, correct, wrongs, hintKey, hintParams);
  }

  /* True for a whole-number counter with a step under ten (uno, dos, tres,
     cinco) when the question shows a number of two digits or more. */
  function twoDigitsHint(all) {
    if (isDecimal() || activity.tipo !== 'secuencia' || activity.step >= 10) return false;
    return all.some(function (v) { return Math.abs(v) >= 10; });
  }

  /* True when a question counts up. A level with dir 'both' (the decimal
     games) mixes the two directions inside the round: each question draws
     its own. */
  function directionOf(level) {
    if (level.dir !== 'both') return level.dir === 'up';
    return drawRound('sentido:' + activity.id + ':' + level.id, [true, false]);
  }

  /* A series that crosses the unit. Its five numbers (four shown and the
     answer) hold the two values of the boundary in consecutive places: the
     pair is at position j (0 to 3), so the crossing is seen in the series
     or, when j is 3, it is the missing number. */
  function generateCrossing(level, up, cruce) {
    var step = activity.step;
    var unit = Math.pow(10, places());
    /* whole = the unit (1,0 or 1,00). The boundary is whole-1 → whole (nine)
       or whole → whole+1 (unit). */
    var whole = drawRound('cruce:' + activity.id + ':' + level.id, wholeStarts(unit, 1, 9));
    var lo = cruce === 'nine' ? whole - step : whole;
    var hi = lo + step;
    var j = drawRound('cruce-pos:' + activity.id + ':' + level.id, [0, 1, 2, 3]);
    var base = up ? lo - j * step : hi + j * step;
    var terms = [];
    for (var i = 0; i < 4; i++) terms.push(base + (up ? i : -i) * step);
    var correct = base + (up ? 4 : -4) * step;
    var wrongs = shuffle([correct + step, correct - step, correct + 2 * step, correct - 2 * step]);

    var hintKey, nines = '', first = padTo('1', places());
    for (var k = 0; k < places(); k++) nines += '9';
    if (up) hintKey = cruce === 'nine' ? 'hintCruceUpNueve' : 'hintCruceUpUnidad';
    else hintKey = cruce === 'nine' ? 'hintCruceDownNueve' : 'hintCruceDownUnidad';
    return questionOf(level, up, terms, correct, wrongs, hintKey, { nines: nines, first: first });
  }

  /* The question object the classic painter shows. */
  function questionOf(level, up, terms, correct, wrongs, hintKey, hintParams) {
    var promptKey = activity.tipo === 'salto9'
      ? (up ? 'promptSaltoUp' : 'promptSaltoDown')
      : (up ? 'promptUp' : 'promptDown');
    return {
      prompt: App.i18n.t(promptKey, { step: stepText() }),
      visual: sequenceHtml(terms) + (activity.line ? lineHtml(terms, correct) : '') +
        (activity.frame ? '<div class="frames">' + testFramesHtml(terms.length - 1) + '</div>' : '') +
        (isDecimal() ? testUnitsHtml(terms[terms.length - 1]) : ''),
      visualAria: App.i18n.t('seqAria', { list: terms.map(textOf).join(', ') }),
      legend: activity.tipo === 'salto9' ? App.i18n.t(up ? 'legendSalto' : 'legendSaltoDown') : '',
      hint: App.i18n.t(hintKey, hintParams),
      /* La respuesta escrita, para el mensaje que explica cuál era. */
      answerText: textOf(correct),
      options: buildOptions(correct, wrongs)
    };
  }

  /* The number line of a question (activity.line): the four numbers of the
     series, an arc for each jump, and a dashed arc to the missing number,
     which is shown as «?» so the line does not give the answer away. The
     origin and the end of each jump are highlighted. The number in the middle
     of a jump (when it is a whole number, as in «dos») is written in the grey
     of the line, so it does not stand out. The other numbers stay unlabelled. */
  function lineHtml(terms, answer) {
    var all = terms.concat([answer]);
    var lo = Math.min.apply(null, all) - 1, hi = Math.max.apply(null, all) + 1;
    var n = hi - lo + 1, j, v, k;
    var mids = [];
    for (j = 0; j + 1 < all.length; j++) {
      var mid = (all[j] + all[j + 1]) / 2;
      if (Number.isInteger(mid) && all.indexOf(mid) === -1) mids.push(mid);
    }
    /* The total of the jumps shown (the answer's jump is left out, as it is
       the one the child must find). */
    var total = terms[terms.length - 1] - terms[0];
    var html = '<div class="count-line count-line--test">' +
      '<p class="count-line-total">' + App.i18n.t('lineTotal', { total: signed(total) }) + '</p>' +
      '<div class="count-line-viewport"><div class="count-line-track" style="width:100%">';
    for (k = 0; k < n; k++) {
      v = lo + k;
      var label = terms.indexOf(v) !== -1 ? formatInt(v) : (v === answer ? '?' : (mids.indexOf(v) !== -1 ? formatInt(v) : ''));
      /* Every shown number is the origin or the end of a jump: they are the highlighted ones. */
      var cls = 'count-line-cell' + (all.indexOf(v) !== -1 ? ' is-jump' : '') +
        (v === answer ? ' is-ask' : '') + (mids.indexOf(v) !== -1 ? ' is-between' : '');
      html += '<div class="' + cls + '" style="left:' + (k * 100 / n) + '%;width:' + (100 / n) + '%">' +
        '<span>' + label + '</span></div>';
    }
    for (j = 0; j + 1 < all.length; j++) {
      var from = Math.min(all[j], all[j + 1]) - lo, to = Math.max(all[j], all[j + 1]) - lo;
      var ask = j + 2 === all.length ? ' count-line-arc--ask' : '';
      html += '<div class="count-line-arc' + ask + '" style="left:' + ((from + 0.5) * 100 / n) +
        '%;width:' + ((to - from) * 100 / n) + '%"></div>';
      /* The jump written above its arc; the one to the missing number is «?». */
      html += '<span class="count-line-jump" style="left:' + (((from + to) / 2 + 0.5) * 100 / n) + '%">' +
        (ask ? '?' : signed(all[j + 1] - all[j])) + '</span>';
    }
    return html + '</div></div></div>';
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
    [screenMenu, screenGame, screenTest].forEach(function (p) {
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

  /* «Empezar a jugar»: prepara las posiciones de la ronda y la empieza. */
  function beginRound() {
    planRound();
    startRound(round.level);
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
  counterJump.addEventListener('click', function () { jump(1); });
  counterJumpDown.addEventListener('click', function () { jump(-1); });
  /* The restart button: built from the one shared definition (assets/js/restart-button.js). */
  var resetSlot = $('#counterResetSlot');
  resetSlot.innerHTML = App.restartButton.html('counterReset');
  App.i18n.apply(resetSlot);
  $('#counterReset').classList.remove('hidden');
  $('#counterReset').addEventListener('click', resetCounter);
  $('#counterPlay').addEventListener('click', beginRound);

  activityMenu.paint();
  paintStars();

  /* Abierto desde el grupo con ?sub=<id>: va directo a ese juego. */
  var initialSub = new URLSearchParams(window.location.search).get('sub');
  if (initialSub && DATA.activities[initialSub]) openActivity(initialSub);
})();
