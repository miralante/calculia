/* ============================================================
   Calculia — Tipos de Número: la práctica (dos juegos)

   La galería (assets/js/activity-flow.js, modo 'gallery') enseña los
   cuatro tipos de número en sus diez diapositivas. Al terminar, el
   botón «Empezar a practicar» de la última diapositiva abre esta
   práctica: dos juegos, uno detrás de otro.

     1. Los nombres (como el juego de Potencias de Operaciones): una
        fila de números, un hueco bajo cada uno y las fichas con los
        nombres de los tipos. Se toca una ficha y después el hueco
        del número que es de ese tipo. Un hueco equivocado se sacude
        y la ficha sigue libre.
     2. Los conjuntos (como la rejilla de Primos): una rejilla con
        números mezclados y una ronda por tipo. Se pide un tipo y hay
        que marcar todos los números que son de ese tipo, con la
        cuenta de los que faltan.

   Los números de cada ronda salen de los charcos de data.js con el
   reparto de App.utils.drawRound (sin repeticiones dentro de una
   ronda) y el orden de las fichas y de la rejilla lo pone el motor
   de barajar de la suite (App.shuffle).

   Exposes window.App.losNumerosPractice = { markup, start }.
   ============================================================ */
(function () {
  'use strict';

  var t = function (key) { return App.i18n.t(key); };
  var fill = App.utils.fill;
  var $ = App.utils.$;
  /* El motor de barajar de la suite (App.shuffle); el de utils es el
     mismo Fisher–Yates y queda como reserva. */
  var shuffle = (window.App && App.shuffle && App.shuffle.list) ? App.shuffle.list : App.utils.shuffle;

  /* Los cuatro tipos, en el orden de la galería. */
  var TYPES = ['Naturales', 'Enteros', 'Fracciones', 'Decimales'];

  /* Las rondas de cada juego. */
  var NAMES_ROUNDS = 2;    /* juego 1: dos rondas de nombres */
  var SETS_PER_TYPE = 4;   /* juego 2: cuatro números del tipo pedido */
  var SETS_PER_OTHER = 2;  /* juego 2: dos de cada uno de los otros tipos */

  var MARKUP = [
    '<section id="screenGame" data-body="screenGame" data-suite-bar class="hidden stack screen-body">',
    '  <div class="progress-bar" id="tipoProgressBar" data-suite-progress role="progressbar" aria-valuemin="0"><div class="progress-fill" id="tipoProgressFill"></div><span class="progress-text" id="tipoProgressText"></span></div>',
    '  <div class="row center-row"><p data-suite-instruction class="instruction" id="tipoPrompt"></p></div>',
    '  <article class="card centered stack tipo-card">',
    '    <div id="tipoGame"></div>',
    '    <div class="response-block"><p class="feedback" id="tipoFeedback" aria-live="polite"></p></div>',
    '    <p class="tipo-done" id="tipoDone" aria-live="polite" hidden></p>',
    '  </article>',
    '  <div class="tipo-actions stack">',
    '    <button type="button" class="btn btn-secondary hidden" id="tipoNext" data-i18n="core.next">Siguiente →</button>',
    '    <button type="button" class="btn btn-secondary" id="tipoReview" data-i18n="ui.review">← Repasar la explicación</button>',
    '  </div>',
    '</section>'
  ].join('\n');

  /* La práctica en marcha. */
  var st = null;

  function esc(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---- Los números ---- */

  /* El texto de un número, en el idioma de la página: los decimales con la
     coma o el punto, y el signo «−» de los negativos (como en las rectas
     de la galería). */
  function numberText(type, value) {
    if (type === 'Fracciones') return value[0] + '/' + value[1];
    var text = String(value);
    if (text.indexOf('.') !== -1) text = text.replace('.', App.i18n.locale() === 'en' ? '.' : ',');
    return text.replace('-', '−');
  }

  /* Un número del charco de un tipo. El charco es el del reparto
     (App.utils.drawRound), así que dentro de una ronda no se repite. */
  function drawValue(type, key) {
    return App.utils.drawRound(key, DATA.practice.pool[type]);
  }

  /* Las rondas de los dos juegos, sacadas al empezar la práctica. */
  function buildRounds() {
    var names = [];
    for (var r = 0; r < NAMES_ROUNDS; r++) {
      var items = TYPES.map(function (type) {
        return { type: type, value: drawValue(type, 'nombres:' + r + ':' + type) };
      });
      names.push(shuffle(items));
    }
    var sets = shuffle(TYPES.slice()).map(function (type, index) {
      var cells = [];
      TYPES.forEach(function (other) {
        var howMany = other === type ? SETS_PER_TYPE : SETS_PER_OTHER;
        var key = 'conjuntos:' + index + ':' + other;
        for (var i = 0; i < howMany; i++) {
          cells.push({ type: other, value: drawValue(other, key) });
        }
      });
      return { type: type, cells: shuffle(cells) };
    });
    return { names: names, sets: sets };
  }

  /* ---- Las rondas ---- */

  function startNamesRound(index) {
    st.step = 'nombres';
    st.round = index;
    st.sel = null;
    st.placed = {};
    /* Las fichas se barajan una vez por ronda: si se barajaran al pintar,
       la ficha que la persona tiene en la mano se movería de sitio. */
    st.chips = shuffle(TYPES.slice());
    st.done = false;
    clearMessages();
    paint();
  }

  function startSetsRound(index) {
    st.step = 'conjuntos';
    st.round = index;
    st.found = 0;
    st.marked = {};
    st.done = false;
    clearMessages();
    paint();
  }

  function clearMessages() {
    var zone = $('#tipoFeedback');
    if (zone) { zone.textContent = ''; zone.className = 'feedback'; }
    var done = $('#tipoDone');
    if (done) { done.textContent = ''; done.hidden = true; }
  }

  /* El texto de la zona de mensajes, sinPraise ni pista: solo cuando la
     persona todavía no ha tocado nada. */
  function say(text) {
    var zone = $('#tipoFeedback');
    if (!zone) return;
    zone.textContent = text;
    zone.className = 'feedback';
  }

  /* ---- Pintar ---- */

  function paint() {
    if (st.step === 'nombres') paintNames();
    else paintSets();
    paintBar();
    var next = $('#tipoNext');
    if (next) next.classList.toggle('hidden', !st.done);
  }

  /* El nombre de un tipo: el mismo de la galería («Naturales», «Enteros»…). */
  function typeName(type) { return t('slide' + type + 'Title'); }

  /* El juego 1: los números en una fila, un hueco bajo cada uno y las
     fichas con los nombres de los tipos debajo. */
  function paintNames() {
    var round = st.rounds.names[st.round];
    var html = '<p class="tipo-hint">' + esc(t('practice.namesMsg')) + '</p>';
    html += '<div class="tipo-names-row">';
    round.forEach(function (item) {
      var text = numberText(item.type, item.value);
      var placed = !!st.placed[item.type];
      html += '<div class="tipo-names-item" data-tipo="' + item.type + '">' +
        '<span class="tipo-num">' + esc(text) + '</span>' +
        '<button type="button" class="tipo-slot' + (placed ? ' is-ok' : '') + '" data-type="' + item.type +
        '" data-num="' + esc(text) + '" aria-label="' + fill(t('practice.slotAria'), { n: text }) + '">' +
        (placed ? '<span class="tipo-slot-name">' + esc(typeName(item.type)) + '</span><span class="tipo-mark">✓</span>' : '') +
        '</button></div>';
    });
    html += '</div><div class="tipo-chips">';
    st.chips.forEach(function (type) {
      var used = !!st.placed[type];
      var on = st.sel === type;
      html += '<button type="button" class="btn btn-secondary tipo-chip' + (used ? ' is-used' : '') +
        (on ? ' is-selected' : '') + '" data-name="' + type + '" aria-pressed="' + (on ? 'true' : 'false') +
        '"' + (used ? ' disabled' : '') + '>' + esc(typeName(type)) + '</button>';
    });
    html += '</div>';
    $('#tipoGame').innerHTML = html;
    $('#tipoPrompt').textContent = t('practice.namesPrompt');
  }

  /* El juego 2: la rejilla de números mezclados de una ronda. */
  function paintSets() {
    var round = st.rounds.sets[st.round];
    var html = '<p class="tipo-count">' + fill(t('practice.found'), { i: st.found, total: SETS_PER_TYPE }) + '</p>';
    html += '<div class="tipo-grid" data-round-type="' + round.type + '">';
    round.cells.forEach(function (cell, index) {
      var text = numberText(cell.type, cell.value);
      var mark = st.marked[index];
      var cls = 'tipo-cell';
      if (mark === 'ok') cls += ' is-ok';
      else if (mark === 'no') cls += ' is-no';
      html += '<button type="button" class="' + cls + '" data-cell="' + index + '" data-type="' + cell.type +
        '" data-num="' + esc(text) + '" aria-label="' + esc(text) + '">' + esc(text) + '</button>';
    });
    html += '</div>';
    $('#tipoGame').innerHTML = html;
    $('#tipoPrompt').textContent = t('practice.ask.' + round.type);
  }

  /* La barra: la ronda de la práctica sobre todas las rondas. */
  function paintBar() {
    var total = NAMES_ROUNDS + st.rounds.sets.length;
    var index = (st.step === 'nombres' ? st.round : NAMES_ROUNDS + st.round) + 1;
    var bar = $('#tipoProgressBar');
    if (!bar) return;
    bar.setAttribute('aria-label', fill(t('ui.count'), { i: index, n: total }));
    bar.setAttribute('aria-valuemax', String(total));
    bar.setAttribute('aria-valuenow', String(index));
    $('#tipoProgressFill').style.width = (index / total * 100) + '%';
    $('#tipoProgressText').textContent = index + ' / ' + total;
  }

  /* ---- Los toques ---- */

  function practiceOnScreen() {
    var screen = $('#screenGame');
    return !!screen && !screen.classList.contains('hidden');
  }

  /* Una ficha del juego 1: se coge y se suelta con el siguiente toque. */
  function pickChip(chip) {
    if (st.step !== 'nombres' || st.done) return;
    var type = chip.getAttribute('data-name');
    if (chip.classList.contains('is-used')) return;
    st.sel = (st.sel === type) ? null : type;
    var chips = $('#tipoGame').querySelectorAll('.tipo-chip');
    for (var i = 0; i < chips.length; i++) {
      var on = chips[i].getAttribute('data-name') === st.sel;
      chips[i].classList.toggle('is-selected', on);
      chips[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  /* El hueco de un número del juego 1: la ficha va en su sitio o se sacude. */
  function fillSlot(slot) {
    if (st.step !== 'nombres' || st.done) return;
    var type = slot.getAttribute('data-type');
    if (st.placed[type]) return;
    if (!st.sel) {
      say(t('practice.pickFirst'));
      return;
    }
    var text = slot.getAttribute('data-num');
    if (st.sel === type) {
      st.placed[type] = true;
      st.sel = null;
      App.feedback.success($('#tipoFeedback'), fill(t('practice.is.' + type), { n: text }));
      paint();
      if (Object.keys(st.placed).length === TYPES.length) {
        st.done = true;
        $('#tipoDone').textContent = t('practice.namesDone');
        $('#tipoDone').hidden = false;
        $('#tipoNext').classList.remove('hidden');
      }
      return;
    }
    /* El sitio equivocado: la ficha se queda en la mano y el hueco se sacude. */
    App.feedback.encourage($('#tipoFeedback'), fill(t('practice.is.' + type), { n: text }));
    slot.classList.remove('is-wrong');
    /* La clase se quita y se vuelve a poner para que la animación se repita. */
    void slot.offsetWidth;
    slot.classList.add('is-wrong');
    slot.addEventListener('animationend', function () { slot.classList.remove('is-wrong'); }, { once: true });
  }

  /* Una celda del juego 2: se marca si es del tipo pedido y se explica si no. */
  function tapCell(cell) {
    if (st.step !== 'conjuntos' || st.done) return;
    var index = Number(cell.getAttribute('data-cell'));
    if (st.marked[index] === 'ok') return;
    var type = cell.getAttribute('data-type');
    var text = cell.getAttribute('data-num');
    if (type === st.rounds.sets[st.round].type) {
      st.marked[index] = 'ok';
      st.found += 1;
      App.feedback.success($('#tipoFeedback'), fill(t('practice.is.' + type), { n: text }));
      paint();
      if (st.found === SETS_PER_TYPE) {
        st.done = true;
        $('#tipoDone').textContent = t('practice.setsDone');
        $('#tipoDone').hidden = false;
        $('#tipoNext').classList.remove('hidden');
      }
      return;
    }
    st.marked[index] = 'no';
    App.feedback.encourage($('#tipoFeedback'), fill(t('practice.is.' + type), { n: text }));
    paint();
  }

  /* ---- Las rondas, una detrás de otra ---- */

  function nextRound() {
    if (!st.done) return;
    if (st.step === 'nombres') {
      if (st.round < NAMES_ROUNDS - 1) {
        startNamesRound(st.round + 1);
        return;
      }
      startSetsRound(0);
      return;
    }
    if (st.round < st.rounds.sets.length - 1) {
      startSetsRound(st.round + 1);
      return;
    }
    finish();
  }

  /* La práctica entera está hecha: una estrella y la pantalla de logro. */
  function finish() {
    var ctx = st.ctx;
    var progress = ctx.progress;
    if (!st.awarded) {
      progress.stars += 1;
      progress.completedRounds = (progress.completedRounds || 0) + 1;
      st.awarded = true;
      ctx.save();
    }
    ctx.paintStars();
    if (App.feedback && App.feedback.celebrate) {
      /* La pantalla de logro tapa la práctica: «A por más» la vuelve a abrir. */
      App.feedback.celebrate(t('core.roundComplete'), function () { start(ctx); },
        App.feedback.starsGoal(progress.stars));
    }
  }

  /* Volver a la explicación (las diapositivas de la galería). */
  function review() {
    var ctx = st.ctx;
    ctx.state.intro = 0;
    ctx.paintIntro();
    ctx.showStage('explain');
  }

  /* ---- El arranque ---- */

  function bind() {
    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || !target.closest) return;
      if (!st || !practiceOnScreen()) return;
      var chip = target.closest('.tipo-chip');
      if (chip) { pickChip(chip); return; }
      var slot = target.closest('.tipo-slot');
      if (slot) { fillSlot(slot); return; }
      var cell = target.closest('.tipo-cell');
      if (cell) tapCell(cell);
    });
    $('#tipoNext').addEventListener('click', nextRound);
    $('#tipoReview').addEventListener('click', review);
  }

  /* La práctica empieza: las rondas se sacan y se pintan. */
  function start(ctx) {
    if (!st) {
      st = { ctx: null, rounds: null, step: 'nombres', round: 0, sel: null, placed: {}, chips: [], found: 0, marked: {}, done: false, awarded: false };
      bind();
    }
    st.ctx = ctx;
    st.awarded = false;
    st.rounds = buildRounds();
    ctx.show('#screenGame');
    startNamesRound(0);
  }

  window.App = window.App || {};
  window.App.losNumerosPractice = { markup: MARKUP, start: start };
})();
