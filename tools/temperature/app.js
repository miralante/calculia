/* ============================================================
   Calculia — Sube y baja (positives and negatives)

   Menu: the two games, the elevator and the water thermometer.
   Play: one line of numbers for both. The marker shows where the player
   is; an arrow shows the target. The target is computed by the game, so
   nothing is added or subtracted: the player only goes up or down until
   the marker meets the arrow. There are no levels.

   A round is six orders. Each order starts where the previous one
   ended. Reaching the target gives one star and the shared praise
   («¡Muy bien!»); the water game also says what happened to the water.
   Going past the target is said plainly, never punished.

   Data in data.js. Texts in strings.<locale>.js. Shared modules in
   assets/js/.
   ============================================================ */
(function () {
  'use strict';

  /* The storage key is the folder name, so the stars already earned are kept. */
  var TOOL_ID = 'temperature';
  var $ = App.utils.$;
  var randInt = App.utils.rint;

  var screenMenu = $('#screenMenu');
  var screenGame = $('#screenGame');
  var starsEl = $('#stars');

  var progress = App.storage.progressWith(TOOL_ID, { stars: 0 });

  var showScreen = App.screenSwitch([screenMenu, screenGame]);

  /* ============================================================
     Helpers
     ============================================================ */

  function t(key, params) {
    return App.i18n.t(key, params);
  }

  /* Replaces every {name} in the text with its value. */
  function fill(text, values) {
    Object.keys(values).forEach(function (name) {
      text = text.split('{' + name + '}').join(String(values[name]));
    });
    return text;
  }

  /* Signed number, the same in both games: "+3", "−2", "0".
     The typographic minus keeps it visible and easy to tell from a dash. */
  function fmtSigned(n) {
    if (n > 0) return '+' + n;
    if (n < 0) return '−' + Math.abs(n);
    return '0';
  }

  function cap(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  function textEl(tag, className, text) {
    var el = document.createElement(tag);
    el.className = className;
    el.textContent = text;
    return el;
  }

  function save() {
    App.storage.set(TOOL_ID, progress);
  }

  function paintStars() {
    App.chrome.paintStars(progress.stars, starsEl);
  }

  /* The line on screen for the current game, and whether it runs left to
     right (the water thermometer) or bottom to top (the elevator). */
  var range = null;
  var horizontal = false;

  /* Position of a value along the line, in %: from the top (the maximum)
     for a vertical line, from the left (the minimum) for a horizontal one. */
  function pct(n) {
    var p = ((n - range.min) / (range.max - range.min)) * 100;
    return horizontal ? p : 100 - p;
  }

  function placeAt(el, n) {
    if (horizontal) el.style.left = pct(n) + '%';
    else el.style.top = pct(n) + '%';
  }

  /* A band between two values, such as a zone. */
  function placeSpan(el, a, b) {
    var p1 = pct(a);
    var p2 = pct(b);
    var start = Math.min(p1, p2);
    var size = Math.abs(p2 - p1);
    if (horizontal) {
      el.style.left = start + '%';
      el.style.width = size + '%';
    } else {
      el.style.top = start + '%';
      el.style.height = size + '%';
    }
  }

  /* ============================================================
     What a value means in each game
     ============================================================ */

  /* Floor name: "planta baja", "sótano 2", "planta 3". */
  function elevatorName(n) {
    if (n === 0) return t('elev.groundLabel');
    return fill(t(n < 0 ? 'elev.basementLabel' : 'elev.floorLabel'), { n: Math.abs(n) });
  }

  /* Water state at 1 atm: ice at or below freezing, steam at or above boiling. */
  function waterStateFor(n) {
    if (n <= DATA.water.freeze) return 'ice';
    if (n >= DATA.water.boil) return 'steam';
    return 'liquid';
  }

  function waterName(n) {
    return t('water.state' + cap(waterStateFor(n)));
  }

  /* Whether the value passes 0 between two positions. */
  function crossesZero(from, to) {
    return (from > 0 && to < 0) || (from < 0 && to > 0);
  }

  /* The note under the result: what happened, in words. */
  function elevatorNote(from, to) {
    var where = t(to === 0 ? 'elev.resultGround' : to < 0 ? 'elev.resultBasement' : 'elev.resultUpper');
    if (!crossesZero(from, to)) return where;
    return t(to < from ? 'elev.resultCrossDown' : 'elev.resultCrossUp') + ' ' + where;
  }

  /* The note under the result: what happened to the water in the trip. The
     state changes at the two marks of the thermometer: at 0 °C the water
     melts or freezes, at 100 °C it boils or condenses. */
  function waterNote(from, to) {
    var before = waterStateFor(from);
    var after = waterStateFor(to);
    var what;
    if (before === after) {
      what = t('water.resultNoCross');
    } else if (after === 'steam') {
      what = t('water.resultCrossBoilUp');
    } else if (after === 'ice') {
      what = t('water.resultCrossFreezeDown');
    } else if (before === 'ice') {
      what = t('water.resultCrossFreezeUp');
    } else {
      what = t('water.resultCrossBoilDown');
    }
    return what + ' ' + t('water.resultState' + cap(after));
  }

  /* The word of the change of state while the marker moves: the ice melts,
     the water boils, the steam condenses and the water freezes. */
  function stateChangeText(from, to) {
    if (to === 'steam') return t('water.liveBoil');
    if (to === 'ice') return t('water.liveFreeze');
    return t(from === 'ice' ? 'water.liveMelt' : 'water.liveCondense');
  }

  /* The two games. The board, the buttons and the rules are the same;
     only these entries differ. */
  var STAGES = {
    elevator: {
      data: DATA.elevator,
      prefix: 'elev',
      valueText: fmtSigned,
      valueName: elevatorName,
      valueIcon: function () { return ''; },
      markerOf: function () { return DATA.elevator.marker; },
      stateOf: null,
      note: elevatorNote,
      /* The elevator's orders are random: up or down, as the shaft allows. */
      plan: null,
      /* The result shows only "conseguido" and the next button. */
      explain: false,
      /* No "how far is left" line: the elevator shows the order and the arrow only. */
      remaining: false
    },
    water: {
      data: DATA.water,
      prefix: 'water',
      valueText: function (n) { return fmtSigned(n) + ' °C'; },
      valueName: waterName,
      /* The state's icon: 🧊 ice, 💧 water, ♨️ steam. */
      valueIcon: function (n) { return DATA.water.states[waterStateFor(n)]; },
      markerOf: function (n) { return DATA.water.states[waterStateFor(n)]; },
      stateOf: waterStateFor,
      note: waterNote,
      /* The water's round is planned in advance: the journey through the
         three states. */
      plan: waterPlan,
      explain: true,
      /* The line «Has subido 4 grados. Te faltan 6.» under the readout: the player does not have
         to count the presses to know how far the target is. */
      remaining: true
    }
  };

  /* ============================================================
     Round state
     ============================================================ */

  var stageKey = null;    /* 'elevator' | 'water' while a game is open */
  var stage = null;       /* STAGES[stageKey] */
  var now = 0;            /* current value */
  var order = null;       /* { from, dir: 'up'|'down', amount, target } */
  var orderIndex = 0;     /* 1-based number of the order on screen */
  var resultShown = false;
  var stepButtons = [];   /* { el, delta } */
  var plan = [];          /* the orders of the round, when it is planned */
  var stateChange = null; /* { from, to }: the water changed of state */

  function q(role) {
    return screenGame.querySelector('[data-role="' + role + '"]');
  }

  /* The shared progress bar is not inside the game screen (suite-chrome.js
     keeps it under the header), so its fill is looked up in the whole page. */
  var els = {
    stage: q('stage'),
    orderCard: q('order-card'),
    progressFill: document.querySelector('[data-role="progress-fill"]'),
    orderText: q('order-text'),
    orderArrow: q('order-arrow'),
    board: q('board'),
    scale: q('scale'),
    value: q('value'),
    valueLabel: q('value-label'),
    live: q('live'),
    remain: q('remain'),
    result: q('result'),
    resultTitle: q('result-title'),
    resultValue: q('result-value'),
    resultNote: q('result-note'),
    next: q('next'),
    controls: q('controls'),
    steps: q('steps'),
    restart: q('restart')
  };

  function unit(prefix, n) {
    return t(prefix + '.unitCount', { count: Math.abs(n) });
  }

  /* Every whole value from min to max, highest first. */
  function wholeValues(min, max) {
    var out = [];
    for (var n = max; n >= min; n -= 1) out.push(n);
    return out;
  }

  /* ============================================================
     The line: one track from min to max, built per game
     ============================================================ */

  function buildScale() {
    els.scale.innerHTML = '';
    els.scale.classList.toggle('is-horizontal', horizontal);

    var labels = textEl('div', 'scale-labels', '');
    var track = textEl('div', 'scale-track', '');
    var data = stage.data;

    data.zones.forEach(function (z) {
      var zone = textEl('div', 'scale-zone ' + z.cls, '');
      placeSpan(zone, z.from, z.to);
      track.appendChild(zone);
    });

    (data.ticks || wholeValues(data.min, data.max)).forEach(function (n) {
      var key = data.keys.indexOf(n) !== -1;
      var line = textEl('div', 'scale-tick' + (key ? ' is-key' : ''), '');
      placeAt(line, n);
      track.appendChild(line);

      var label = textEl('span', 'scale-label' + (key ? ' is-key' : ''), fmtSigned(n));
      placeAt(label, n);
      labels.appendChild(label);
    });

    /* The position: the game's own icon, on the line. The target: an arrow
       that points at it from outside the track (◀ from the right in the
       elevator, ▼ from above in the thermometer). */
    els.markNow = textEl('span', 'scale-mark', '');
    els.markNow.setAttribute('aria-hidden', 'true');
    els.arrow = textEl('span', 'scale-arrow', horizontal ? '▼' : '◀');
    els.arrow.setAttribute('role', 'img');
    track.appendChild(els.markNow);
    track.appendChild(els.arrow);

    /* Vertical: the labels sit beside the track. Horizontal: under it. */
    if (horizontal) {
      els.scale.appendChild(track);
      els.scale.appendChild(labels);
    } else {
      els.scale.appendChild(labels);
      els.scale.appendChild(track);
    }
  }

  /* ============================================================
     The step buttons: built from the game's steps
     ============================================================ */

  function buildSteps(data, prefix) {
    els.steps.innerHTML = '';
    stepButtons = data.steps.map(function (delta) {
      var amount = Math.abs(delta);
      var btn = textEl('button', 'step-btn', fmtSigned(delta));
      btn.type = 'button';
      btn.setAttribute('aria-label', fill(t(delta < 0 ? 'game.stepDown' : 'game.stepUp'), {
        n: amount, unit: unit(prefix, amount)
      }));
      btn.addEventListener('click', function () { step(delta); });
      els.steps.appendChild(btn);
      return { el: btn, delta: delta };
    });
  }

  /* A step button is disabled when it would leave the line. */
  function paintButtons() {
    stepButtons.forEach(function (b) {
      var next = now + b.delta;
      b.el.disabled = next < range.min || next > range.max;
    });
  }

  /* ============================================================
     Orders
     ============================================================ */

  /* The round of the water thermometer, planned in advance: the journey of
     the water from one end of the thermometer to the other, so the three
     states (ice, liquid water and steam) always come in the same round.
     The direction is random (heating or cooling) and the size of every
     order is a round number of degrees; the orders of the round add up to
     the whole journey, so the water never stops short of the other end.

     The first order stops on the mark of the thermometer (0 °C when the
     water heats, 100 °C when it cools): there the water is still in the
     state it started in, and the round goes on from there. So the round
     has a stop in each of the three states: the first mark, the way and
     the other end of the thermometer. */
  function waterPlan() {
    var journey = DATA.water.journey;
    var sizes = journey.sizes;
    var unit = sizes[0];                 /* the smallest size, in degrees */
    var maxUnits = sizes.length;         /* the biggest size, in units */
    var count = DATA.water.perRound;     /* the orders of the round */
    var heating = Math.random() < 0.5;
    var dir = heating ? 'up' : 'down';
    var from = heating ? range.min : range.max;
    var to = heating ? range.max : range.min;
    /* The mark where the water changes of state: 0 °C when it heats, 100 °C
       when it cools. */
    var mark = heating ? DATA.water.freeze : DATA.water.boil;

    var orders = [];
    var value = from;
    var i;

    /* The first order: from the end of the thermometer to its mark. */
    orders.push({ from: value, dir: dir, amount: Math.abs(mark - value), target: mark });
    value = mark;

    /* The rest of the journey, counted in units of the smallest size. */
    var units = Math.round(Math.abs(to - mark) / unit);
    var parts = [];
    for (i = 0; i < count - 1; i++) parts.push(1);
    /* The units that are left are shared out at random, without passing the
       biggest size, so the orders are different from one round to another. */
    var extra = units - (count - 1);
    while (extra > 0) {
      var room = [];
      for (i = 0; i < count - 1; i++) if (parts[i] < maxUnits) room.push(i);
      if (!room.length) break;
      parts[room[randInt(0, room.length - 1)]] += 1;
      extra -= 1;
    }
    parts = App.utils.shuffle(parts);

    /* The orders of the rest of the journey, one after the other: each one
       starts where the previous one ended. */
    parts.forEach(function (p) {
      var amount = p * unit;
      var target = value + (heating ? amount : -amount);
      orders.push({ from: value, dir: dir, amount: amount, target: target });
      value = target;
    });
    return orders;
  }

  /* Builds the next order from the current value. The direction is random
     unless one way has no room left; the size is random within the game's
     sizes and never leaves the line. */
  function makeOrder() {
    var sizes = stage.data.orders;
    var canUp = now + sizes.amin <= range.max;
    var canDown = now - sizes.amin >= range.min;
    var dir;
    if (canUp && canDown) dir = Math.random() < 0.5 ? 'up' : 'down';
    else dir = canUp ? 'up' : 'down';

    var room = dir === 'up' ? range.max - now : now - range.min;
    var amount = randInt(sizes.amin, Math.min(sizes.amax, room));
    var target = dir === 'up' ? now + amount : now - amount;
    return { from: now, dir: dir, amount: amount, target: target };
  }

  function nextOrder() {
    orderIndex += 1;
    /* The planned orders come first; the games with random orders make
       them on the spot. */
    order = plan.length ? plan.shift() : makeOrder();
    resultShown = false;
    stateChange = null;
    els.result.classList.add('hidden');
    /* The order is back on screen: the praise of the last one goes away. */
    els.orderCard.classList.remove('hidden');
    els.resultTitle.textContent = '';
    els.resultTitle.classList.remove('success');
    els.controls.classList.remove('hidden');
    paintAll();
  }

  /* ============================================================
     Painting
     ============================================================ */

  function paintAll() {
    paintOrder();
    paintProgress();
    paintPosition();
    paintLive();
    paintRemain();
    paintButtons();
  }

  /* How far the marker has moved in this order, and how far is left to the target. The player
     presses several buttons and needs both numbers: «Has subido 4 grados. Te faltan 6.». Past the
     target it says how far it went past. Only the water game shows it (stage.remaining). */
  function paintRemain() {
    var on = stage.remaining && !resultShown;
    els.remain.classList.toggle('hidden', !on);
    if (!on) return;
    var need = order.target - now;          /* >0: still to go up, <0: still down */
    var left = Math.abs(need);
    var over = (order.dir === 'up') !== (need > 0);
    var moved = Math.abs(now - order.from);
    var text;
    if (over) {
      text = fill(t('water.remainOver'), { n: left, unit: unit(stage.prefix, left) });
    } else if (moved === 0) {
      text = fill(t('water.remainStart'), { n: left, unit: unit(stage.prefix, left) });
    } else {
      text = fill(t(order.dir === 'up' ? 'water.remainUp' : 'water.remainDown'), {
        n: moved, unit: unit(stage.prefix, moved),
        left: left, leftUnit: unit(stage.prefix, left)
      });
    }
    els.remain.textContent = text;
  }

  /* The shared progress bar: the order on screen out of the orders of the
     round, the same rule as the other activities. So the bar is full in the
     last order and it stays full when the round ends. */
  function paintProgress() {
    els.progressFill.style.width = ((orderIndex / stage.data.perRound) * 100) + '%';
  }

  function paintOrder() {
    els.orderText.textContent = fill(t(order.dir === 'up' ? 'game.orderUp' : 'game.orderDown'), {
      n: order.amount, unit: unit(stage.prefix, order.amount)
    });
    els.orderArrow.textContent = order.dir === 'up' ? '↑' : '↓';
  }

  /* The readout (value and what it means), the target arrow, and the marker. */
  function paintPosition() {
    els.value.textContent = stage.valueText(now);
    var icon = stage.valueIcon(now);
    els.valueLabel.textContent = (icon ? icon + ' ' : '') + stage.valueName(now);

    els.board.classList.remove('state-ice', 'state-liquid', 'state-steam');
    if (stage.stateOf) els.board.classList.add('state-' + stage.stateOf(now));

    els.markNow.textContent = stage.markerOf(now);
    placeAt(els.markNow, now);
    placeAt(els.arrow, order.target);
    els.arrow.setAttribute('aria-label', fill(t('game.targetText'), {
      target: stage.valueText(order.target)
    }));
  }

  /* The live line is silent while the player is on the right way; the order
     already says where to go. It speaks when the player goes past the
     target, and says so plainly; and in the water game it also says when
     the water changes of state on the way. */
  function paintLive() {
    if (resultShown) {
      els.live.textContent = '';
      return;
    }
    var need = order.target - now;          /* >0: still to go up, <0: still down */
    /* Overshoot: past the target, against the direction of the order's
       remaining trip (the order said up, the marker is above the target). */
    var over = (order.dir === 'up') !== (need > 0);
    if (over) {
      els.live.textContent = t(need > 0 ? 'game.liveOverUp' : 'game.liveOverDown');
      return;
    }
    /* The water has just changed of state: it says it now, and only now. */
    if (stateChange) {
      els.live.textContent = stateChangeText(stateChange.from, stateChange.to);
      return;
    }
    els.live.textContent = '';
  }

  /* ============================================================
     Moving and reaching the target
     ============================================================ */

  function step(delta) {
    if (resultShown || !order) return;
    var next = now + delta;
    if (next < range.min || next > range.max) return;
    var before = stage.stateOf ? stage.stateOf(now) : null;
    now = next;
    /* The water changes of state while the marker moves: the live line says
       it in the step where it happens. */
    var after = stage.stateOf ? stage.stateOf(now) : null;
    stateChange = (before && after && before !== after) ? { from: before, to: after } : null;
    if (now === order.target) {
      reached();
      return;
    }
    paintPosition();
    paintLive();
    paintRemain();
    paintButtons();
  }

  /* Target reached: one star, the value and what happened to it. */
  function reached() {
    resultShown = true;
    progress.stars += 1;
    save();
    paintStars();

    /* The order is over: its instruction goes away, and the praise of the
       suite («¡Muy bien! 👍») takes its place, as in the other apps. */
    els.orderCard.classList.add('hidden');
    App.feedback.success(els.resultTitle);
    els.resultValue.textContent = stage.valueText(order.target);
    els.resultNote.textContent = stage.note(order.from, order.target);
    /* The elevator's result is only the praise and the button. */
    els.resultValue.classList.toggle('hidden', !stage.explain);
    els.resultNote.classList.toggle('hidden', !stage.explain);
    els.next.textContent = t(orderIndex >= stage.data.perRound ? 'game.finishRound' : 'game.nextOrder');

    els.controls.classList.add('hidden');
    els.result.classList.remove('hidden');
    paintProgress();
    paintPosition();
    /* If the water changed of state in this last step, the live line says
       it: the note of the result says it too. */
    els.live.textContent = stateChange ? stateChangeText(stateChange.from, stateChange.to) : '';
    paintRemain();
    els.next.focus();
  }

  function advance() {
    if (!resultShown) return;
    if (orderIndex >= stage.data.perRound) finishRound();
    else nextOrder();
  }

  /* A full round: then the achievement screen. */
  function finishRound() {
    App.feedback.celebrate(t('core.roundComplete'), null, App.feedback.starsGoal(progress.stars));
  }

  /* ============================================================
     Screens: menu and play
     ============================================================ */

  function paintMenu() {
    paintStars();
  }

  function showMenu() {
    stageKey = null;
    stage = null;
    paintMenu();
    showScreen(screenMenu);
  }

  /* Starts the round from its first order. The stars already earned stay: only
     the round goes back to the beginning. Used when a game opens and by the
     «Empezar otra vez» button, so a lost player can start again at any time. */
  function startRound() {
    orderIndex = 0;
    /* The round of the water thermometer is planned in advance: the journey
       through the three states. The marker starts where the journey starts,
       at one of the two ends of the thermometer. */
    plan = stage.plan ? stage.plan() : [];
    now = plan.length ? plan[0].from : stage.data.start;
    nextOrder();
  }

  function openStage(key) {
    stageKey = key;
    stage = STAGES[key];

    horizontal = !!stage.data.horizontal;
    range = { min: stage.data.min, max: stage.data.max };

    els.board.classList.toggle('is-horizontal', horizontal);
    buildScale();
    buildSteps(stage.data, stage.prefix);
    els.stage.textContent = t(stage.prefix + '.name');

    showScreen(screenGame);
    startRound();
  }

  /* ============================================================
     Wire-up (runs once)
     ============================================================ */

  Array.prototype.forEach.call(screenMenu.querySelectorAll('[data-stage]'), function (card) {
    card.addEventListener('click', function () { openStage(card.getAttribute('data-stage')); });
  });
  els.next.addEventListener('click', advance);

  /* «Empezar otra vez»: built from the one shared definition (assets/js/actions.js). That
     definition is a flow button (it would move to the row under the board), so the attribute is
     taken off here: this button stays beside the step buttons, in the game. */
  var restartTmp = document.createElement('div');
  restartTmp.innerHTML = App.actions.html('restart', 'playRestart');
  var restartBtn = restartTmp.firstChild;
  restartBtn.removeAttribute('data-suite-flow-button');
  restartBtn.classList.remove('hidden');
  restartBtn.addEventListener('click', function () { if (stage) startRound(); });
  els.restart.appendChild(restartBtn);
  App.i18n.apply(els.restart);

  /* Keyboard: arrows or + / − move the marker one step. */
  document.addEventListener('keydown', function (ev) {
    if (screenGame.classList.contains('hidden') || resultShown) return;
    if (ev.target && /^(INPUT|TEXTAREA|SELECT)$/.test(ev.target.tagName)) return;
    if (ev.key === 'ArrowUp' || ev.key === '+') step(1);
    else if (ev.key === 'ArrowDown' || ev.key === '-' || ev.key === '−') step(-1);
    else return;
    ev.preventDefault();
  });

  paintStars();
  showMenu();
  /* The title is the hub («Los números»); this activity's own name is the subtitle, written by
     the h1 (data-hub-subtitle, assets/js/hub-subtitle.js) and kept by App.menuSubtitle. */

})();
