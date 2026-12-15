/* ============================================================
   Calculia — Pares e impares: Agrupa los pares e impares (the sets game).

   A practice of its own, built like the ordering game (number-sort-game.js): a
   card with the playing area and the tiles of a tray (buttons of .order-tile). The numbers of the round (from st.min to st.max) go into
   a Venn-like diagram: a rectangle with two circles that do not overlap, «Pares»
   and «Impares». A tile is dragged into its circle, or tapped and then the circle.
   A wrong answer is the shared pause (App.feedback.lockUntilAck): the try message,
   the hint balls and «Entendido». A second wrong answer on the same number publishes
   its explanation, and the number goes to its set after «Entendido». A right answer
   is App.feedback.success with the rule. A round with every number in its set is a star.
   A session is ten rounds (ROUNDS), counted by the progress bar of the page. When a
   round is done the next one starts by itself; after the tenth, the achievement screen.

   It is used by tools/parity-group-basic and tools/parity-group-big, which start it
   with App.parityGroup.start(ctx, range). The balls and the explanations come from
   assets/js/parity-shared.js. Exposes window.App.parityGroup = { MARKUP, start }.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var fill = App.utils.fill;
  var P = App.parity;
  function t(key) { return App.i18n.t(key); }

  /* How many numbers a round puts in their sets (the range comes from the entry picked). */
  var COUNT = 8;
  /* The rounds of one session: the progress bar counts them, and the last one ends the session. */
  var ROUNDS = 10;
  /* The pause after a round before the next one starts (its words stay on screen). */
  var NEXT_ROUND_MS = 1600;
  /* Pixels a pointer must move before a press counts as a drag, not a tap. */
  var DRAG_PX = 6;

  var MARKUP = [
    '<section id="screenGame" data-body="screenGame" data-suite-bar class="hidden stack screen-body">',
    '  <div class="progress-bar" id="progressBar" data-suite-progress role="progressbar" aria-valuemin="0"><div class="progress-fill" id="progressFill"></div><span class="progress-text" id="progressText"></span></div>',
    '  <div class="row center-row"><p data-suite-instruction class="instruction" id="agrupaPrompt"></p></div>',
      '  <article class="card centered stack act-card--order">',
    '    <div class="parity-universe">',
    '      <span class="parity-universe-label" id="agrupaUniverseLabel"></span>',
    '      <div class="parity-venns">',
    '        <button type="button" class="parity-venn parity-venn-even" data-group="even">',
    '          <span class="parity-venn-label" id="agrupaEvenLabel"></span>',
    '          <span class="parity-venn-set" id="agrupaSetEven"></span>',
    '        </button>',
    '        <button type="button" class="parity-venn parity-venn-odd" data-group="odd">',
    '          <span class="parity-venn-label" id="agrupaOddLabel"></span>',
    '          <span class="parity-venn-set" id="agrupaSetOdd"></span>',
    '        </button>',
    '      </div>',
    '    </div>',
    '    <div class="explanation hidden help-block" id="agrupaWrap"><div id="agrupaHelp"></div></div>',
    '    <div class="order-tray" id="agrupaTray"></div>',
    '  </article>',
    '  <div class="response-block"><p class="feedback" id="agrupaFeedback" aria-live="polite"></p></div>',
    '</section>'
  ].join('\n');

  /* The practice of the activity: set on the first start. */
  var st = null;

  function isEven(n) { return n % 2 === 0; }
  function groupOf(n) { return isEven(n) ? 'even' : 'odd'; }
  function groupName(g) { return t(g === 'even' ? 'agrupa.evenName' : 'agrupa.oddName'); }

  /* COUNT different numbers from st.min to st.max, with at least three of each parity so
     neither set is empty or nearly so. */
  function drawNumbers() {
    var all = [];
    for (var i = st.min; i <= st.max; i += 1) all.push(i);
    var pick = [];
    for (var tries = 0; tries < 200; tries += 1) {
      pick = App.utils.shuffle(all.slice()).slice(0, COUNT);
      var evens = pick.filter(isEven).length;
      if (evens >= 3 && evens <= COUNT - 3) break;
    }
    return pick;
  }

  function say(message) {
    var feedback = $('#agrupaFeedback');
    feedback.className = 'feedback';
    feedback.textContent = message;
  }

  /* ---- Help of a wrong answer: the balls of the test's reinforcement ---- */

  /* A number of one digit is its pairs of balls (0 has none, so the word stands in); a longer one is
     shown with its last digit highlighted, and the balls of that digit (lastDigitHelp, as in the test). */
  function helpFor(v) {
    if (v >= 10) return P.lastDigitHelp(v);
    if (v === 0) return '<div class="parity-dots"><span class="parity-zero-text">' + t('zeroLabel') + '</span></div>';
    return P.dotsHtml(v);
  }

  function showHelp(v) {
    $('#agrupaHelp').innerHTML = helpFor(v);
  }

  /* The explanation of the number (the same text as the test's, marked), with its balls. */
  function showExplanation(v) {
    var text = P.explanationOf({ a: v, block: { kind: 'text' } }, true);
    $('#agrupaHelp').innerHTML = '<p>' + text + '</p>' + helpFor(v);
  }

  function resetHelp() {
    st.waiting = false;
    $('#agrupaHelp').innerHTML = '';
    $('#agrupaWrap').classList.add('hidden');
  }

  /* The tiles of the tray: the answers the pause hides and locks. */
  function trayTiles() {
    return Array.prototype.slice.call(document.querySelectorAll('#agrupaTray .order-tile'));
  }

  /* ---- Round ----------------------------------------------------------- */

  function newRound() {
    st.items = drawNumbers();
    st.placed = {};
    st.misses = {};
    st.sel = null;
    st.done = false;
    st.drag = null;
    say('');
    resetHelp();
    paint();
  }

  /* A set is picked by a point of the screen (drag) or by a click (tap). */
  function groupAt(x, y) {
    var el = document.elementFromPoint(x, y);
    var venn = el && el.closest ? el.closest('.parity-venn') : null;
    return venn ? venn.getAttribute('data-group') : null;
  }

  function flash(group, cls) {
    var venn = document.querySelector('.parity-venn[data-group="' + group + '"]');
    if (!venn) return;
    venn.classList.add(cls);
    setTimeout(function () { venn.classList.remove(cls); }, 600);
  }

  /* Puts the number in its set when it is right. When it is wrong: the try message, the hint (or the
     explanation on the second try), and the answers wait until «Entendido» (the shared pause). */
  function place(v, group) {
    if (st.done || st.waiting || st.placed[v] !== undefined) return;
    st.sel = null;
    if (groupOf(v) === group) {
      st.placed[v] = group;
      App.feedback.success($('#agrupaFeedback'), P.explanationOf({ a: v, block: { kind: 'text' } }, false));
      paint();
      if (Object.keys(st.placed).length === st.items.length) finish();
      return;
    }
    /* A one-digit number is its own last digit: the hint about the last digit only fits the
       numbers of two digits or more. */
    var wrongKey = v < 10 ? 'agrupa.wrongSingle' : 'agrupa.wrong';
    App.feedback.encourage($('#agrupaFeedback'), fill(t(wrongKey), { a: String(v), g: groupName(group) }));
    /* Socratic, as in the test: the first wrong answer gives the hint; the second one publishes the
       explanation, and the number goes to its set once the pause is over. */
    st.misses[v] = (st.misses[v] || 0) + 1;
    var explained = st.misses[v] >= 2;
    if (explained) showExplanation(v); else showHelp(v);
    st.waiting = true;
    flash(group, 'parity-venn-no');
    App.feedback.lockUntilAck(trayTiles(), $('#agrupaWrap'), function () {
      st.waiting = false;
      st.sel = null;
      if (explained) st.placed[v] = groupOf(v);
      if (Object.keys(st.placed).length === st.items.length) { finish(); return; }
      paint();
    }, $('#agrupaFeedback'));
  }

  /* A tile is picked (tap): the next tap on a set places it. */
  function select(v) {
    if (st.done || st.waiting || st.placed[v] !== undefined) return;
    st.sel = st.sel === v ? null : v;
    say(st.sel === null ? '' : fill(t('agrupa.selected'), { a: String(v) }));
    paint();
  }

  /* A round with every number in its set: a star, and «Otra ronda». */
  function finish() {
    var ctx = st.ctx;
    var progress = ctx.progress;
    st.done = true;
    progress.stars += 1;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    progress.roundsByActivity[ctx.current.id] = (progress.roundsByActivity[ctx.current.id] || 0) + 1;
    ctx.save();
    ctx.paintStars();
    var text = t('agrupa.done');
    say(text);
    paint();
    if (st.round < ROUNDS) {
      /* The next round starts by itself: the words of this one stay a moment on screen. */
      st.timer = setTimeout(function () { st.round += 1; newRound(); }, NEXT_ROUND_MS);
      return;
    }
    /* The tenth round ends the session: the achievement screen, and «A por más» starts a new one. */
    if (App.feedback && App.feedback.celebrate) {
      var goal = App.feedback.starsGoal ? App.feedback.starsGoal(progress.stars) : '';
      App.feedback.celebrate(text, function () { st.round = 1; newRound(); }, goal);
    }
  }

  /* ---- Painting -------------------------------------------------------- */

  /* A tile of the tray: a button of the ordering game. */
  function tileEl(v, picked) {
    var b = App.buttons.create('btn btn-secondary order-tile' + (picked ? ' is-selected' : ''));
    b.textContent = String(v);
    b.setAttribute('data-value', String(v));
    return b;
  }

  function paint() {
    var tray = $('#agrupaTray');
    tray.innerHTML = '';
    st.items.forEach(function (v) {
      if (st.placed[v] !== undefined) return;
      tray.appendChild(tileEl(v, st.sel === v));
    });
    ['even', 'odd'].forEach(function (g) {
      var set = $(g === 'even' ? '#agrupaSetEven' : '#agrupaSetOdd');
      set.innerHTML = '';
      st.items.forEach(function (v) {
        if (st.placed[v] !== g) return;
        var chip = document.createElement('span');
        chip.className = 'order-tile';
        chip.textContent = String(v);
        set.appendChild(chip);
      });
    });
    $('#agrupaPrompt').textContent = st.done ? t('agrupa.doneTitle') : t('agrupa.prompt');
    tray.classList.toggle('hidden', st.done);
    paintBar();
  }

  /* The progress bar counts the rounds of the session: the round on screen out of ROUNDS. */
  function paintBar() {
    var bar = $('#progressBar');
    bar.setAttribute('aria-label', fill(t('ui.count'), { i: st.round, n: ROUNDS }));
    bar.setAttribute('aria-valuemax', String(ROUNDS));
    bar.setAttribute('aria-valuenow', String(st.round));
    $('#progressFill').style.width = (st.round / ROUNDS * 100) + '%';
    $('#progressText').textContent = st.round + ' / ' + ROUNDS;
  }

  function paintTexts() {
    $('#agrupaUniverseLabel').textContent = t('agrupa.universe');
    $('#agrupaEvenLabel').textContent = groupName('even');
    $('#agrupaOddLabel').textContent = groupName('odd');
  }

  /* ---- Input: drag or tap ---------------------------------------------- */

  /* The ghost of the drag: the ordering game's own (.order-ghost). */
  function ghostFor(v) {
    var g = document.createElement('span');
    g.className = 'order-ghost';
    g.textContent = String(v);
    g.setAttribute('aria-hidden', 'true');
    document.body.appendChild(g);
    return g;
  }

  function clearOver() {
    document.querySelectorAll('.parity-venn-over').forEach(function (el) { el.classList.remove('parity-venn-over'); });
  }

  /* A drop places the tile; a tap is left to the click, which selects it. */
  function endDrag(e) {
    var d = st.drag;
    if (!d) return;
    st.drag = null;
    if (d.ghost) d.ghost.remove();
    clearOver();
    if (!d.moved) return;
    /* The click that follows a drag is not a tap: it must not select the tile. */
    st.suppressClick = true;
    setTimeout(function () { st.suppressClick = false; }, 0);
    var g = groupAt(e.clientX, e.clientY);
    if (g) place(d.v, g);
  }

  function bind() {
    var tray = $('#agrupaTray');
    tray.addEventListener('pointerdown', function (e) {
      var tile = e.target.closest ? e.target.closest('.order-tile') : null;
      if (!tile || tile.disabled || st.done || st.waiting) return;
      st.drag = { v: Number(tile.getAttribute('data-value')), x: e.clientX, y: e.clientY, moved: false, ghost: null };
    });
    tray.addEventListener('click', function (e) {
      if (st.suppressClick) return;
      var tile = e.target.closest ? e.target.closest('.order-tile') : null;
      if (tile && !tile.disabled) select(Number(tile.getAttribute('data-value')));
    });
    document.addEventListener('pointermove', function (e) {
      var d = st.drag;
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) > DRAG_PX) {
        d.moved = true;
        d.ghost = ghostFor(d.v);
      }
      if (!d.moved) return;
      d.ghost.style.left = e.clientX + 'px';
      d.ghost.style.top = e.clientY + 'px';
      clearOver();
      var g = groupAt(e.clientX, e.clientY);
      if (g) document.querySelector('.parity-venn[data-group="' + g + '"]').classList.add('parity-venn-over');
    });
    document.addEventListener('pointerup', endDrag);
    document.addEventListener('pointercancel', function () {
      if (!st.drag) return;
      if (st.drag.ghost) st.drag.ghost.remove();
      st.drag = null;
      clearOver();
    });

    /* A set (a button) takes the selected tile. */
    document.querySelectorAll('#screenGame .parity-venn').forEach(function (venn) {
      var group = venn.getAttribute('data-group');
      venn.addEventListener('click', function () {
        if (st.sel !== null) place(st.sel, group);
      });
    });

  }

  /* The engine calls this as the practice of the page (ownTest). range = { min, max }: the numbers
     the round draws from (the basic ones, or the ones above 9). */
  function start(ctx, range) {
    if (!st) {
      st = { ctx: ctx };
      paintTexts();
      bind();
    }
    st.ctx = ctx;
    st.min = range.min;
    st.max = range.max;
    /* The subtitle is this activity's card: its name and its picto, as the hub shows them. The
       title and its logo are the hub's card (written into the page by scripts/build/header-icons.js). */
    if (App.suiteChrome) App.suiteChrome.setSubtitle(ctx.current.name(), ctx.current.picto);
    /* A new session: round 1 of ROUNDS, and no timer of the last round left. */
    if (st.timer) clearTimeout(st.timer);
    st.round = 1;
    newRound();
    ctx.show('#screenGame');
  }

  window.App.parityGroup = {
    MARKUP: MARKUP,
    start: start
  };
})();
