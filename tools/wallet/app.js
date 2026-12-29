/* ============================================================
   Calculia — The Wallet (reasoning: functional money handling).
   Data in data.js. Shared modules in assets/js/.
   Six activities from the menu of the flow (assets/js/engine/activity-flow.js):
   - How much is there? · What do I pay with? · Is the change correct? · The Piggy Bank ·
     More or less: the flow's test of ten questions, with cases GENERATED at runtime
     (activities.js).
   - Pay exactly: its own practice (ownTest), touching money up to the exact price, with
     Check in two steps and a 💡 greedy-strategy hint button.
   Amounts are stored in cents (integers) to avoid floating-point errors. Mistakes are never
   punished (rule 5).
   ============================================================ */
(function () {
  'use strict';

  var M = App.WalletModel;
  var localeData = M.localeData, format = M.format, spoken = M.spoken, ariaMoney = M.ariaMoney,
      createToken = M.createToken;
  var QUIZZES = App.WalletActivities.QUIZZES;

  var TOOL_ID = 'wallet';
  var $ = App.utils.$;

  /* The activities in the order of the menu. */
  var IDS = ['count', 'pay', 'payWith', 'change', 'piggyBank', 'rounding'];

  var ctx = null;   // the flow's context, while «Pay exactly» is on screen

  /* ============================================================
     Activity — Pay exactly (interactive)
     ============================================================ */
  var productEl = $('#product');
  var priceTextEl = $('#priceText');
  var totalPlacedEl = $('#totalPlaced');
  var moneyEl = $('#money');
  var payFeedbackEl = $('#payFeedback');
  var payHintWrap = $('#payHintWrap');
  var payHintTextEl = $('#payHintText');
  var btnCheck = $('#btnCheck');
  var btnRemoveLast = $('#btnRemoveLast');
  var btnNextPay = $('#btnNextPay');

  var levelP = null;
  var roundProducts = [];
  var idxP = 0;
  var placedPieces = [];      /* cents of each piece placed, in order */
  var failuresP = 0;          /* failed checks of this product */
  var solvedP = false;
  var hintStepP = 0;
  var moneyButtons = {};      /* cent -> button, to mark the hint */

  function startPay(flow) {
    ctx = flow;
    var id = App.activityFlow.levelOf(ctx, ctx.current).id;
    /* The level in the language on screen: its products carry their names. */
    levelP = localeData().pay.levels.filter(function (n) { return n.id === id; })[0];
    roundProducts = App.utils.shuffle(levelP.products).slice(0, localeData().perRound);
    idxP = 0;
    paintPayMoney();
    App.activityFlow.paintActivityTitle(ctx);
    ctx.show('#screenPayGame');
    renderPay();
  }

  /* Level's money buttons, from largest to smallest (teaches paying
     by starting with the largest). */
  function paintPayMoney() {
    moneyEl.innerHTML = '';
    moneyButtons = {};
    levelP.cents.slice().sort(function (a, b) { return b - a; }).forEach(function (cent) {
      var btn = createToken(cent, true);
      btn.setAttribute('aria-label', App.i18n.t('addMoney', { d: ariaMoney(cent) }));
      btn.addEventListener('click', function () { addMoney(cent); });
      moneyEl.appendChild(btn);
      moneyButtons[cent] = btn;
    });
  }

  function placedTotal() {
    return placedPieces.reduce(function (sum, c) { return sum + c; }, 0);
  }

  function paintTotal() {
    totalPlacedEl.textContent = App.i18n.t('placed', { total: format(placedTotal()) });
  }

  /* The bar and its text, as in the test: the product on screen out of those of the round. */
  function paintPayProgress() {
    var total = roundProducts.length;
    $('#progressFill').style.width = ((idxP + 1) / total * 100) + '%';
    $('#progressText').textContent = (idxP + 1) + ' / ' + total;
  }

  function renderPay() {
    var item = roundProducts[idxP];
    solvedP = false;
    failuresP = 0;
    placedPieces = [];
    payFeedbackEl.textContent = '';
    payFeedbackEl.className = 'feedback';
    btnNextPay.classList.add('hidden');
    btnCheck.disabled = false;
    productEl.textContent = item.picto;
    priceTextEl.textContent = App.i18n.t('costs', { name: item.name, precio: format(item.priceCent) });
    clearPayHint();
    paintTotal();
    paintPayProgress();
    ctx.paintStars();
  }

  function addMoney(cent) {
    if (solvedP) return;
    placedPieces.push(cent);
    clearPayHint();
    paintTotal();
  }

  function removeLastPiece() {
    if (solvedP) return;
    placedPieces.pop();
    clearPayHint();
    paintTotal();
  }

  function clearAll() {
    if (solvedP) return;
    placedPieces = [];
    clearPayHint();
    paintTotal();
  }

  /* Check with scaffolding (rule 12 adapted): the first failure
     only gives the direction; from the second, the exact amount
     that is missing or extra — nobody gets stuck. */
  function check() {
    if (solvedP) return;
    var target = roundProducts[idxP].priceCent;
    var placed = placedTotal();

    if (placed === target) {
      solvedP = true;
      if (failuresP === 0) {
        ctx.progress.stars += 1;
        ctx.save();
        ctx.paintStars();
      }
      App.feedback.success(payFeedbackEl);
      btnCheck.disabled = true;
      btnNextPay.classList.remove('hidden');
      btnNextPay.focus();
      return;
    }

    failuresP += 1;
    var missing = placed < target;
    var text;
    if (failuresP === 1) {
      text = App.i18n.t(missing ? 'missingMoney1' : 'tooMuchMoney1');
    } else {
      var diff = Math.abs(target - placed);
      text = App.i18n.t(missing ? 'missingMoney2' : 'tooMuchMoney2', { dif: spoken(diff) });
    }
    payFeedbackEl.textContent = text;
    payFeedbackEl.className = 'feedback encourage';
  }

  /* ---- 💡 On-demand hint (two-step Socratic method) ----
     Teaches the largest-to-smallest paying strategy: 1st tap
     asks for the largest amount that fits; the 2nd marks it. */
  function clearPayHint() {
    hintStepP = 0;
    payHintWrap.classList.add('hidden');
    payHintTextEl.textContent = '';
    Object.keys(moneyButtons).forEach(function (c) {
      moneyButtons[c].classList.remove('sugerida');
    });
    btnRemoveLast.classList.remove('sugerida');
    btnCheck.classList.remove('sugerida');
  }

  function requestPayHint() {
    if (solvedP) return;
    var target = roundProducts[idxP].priceCent;
    var remaining = target - placedTotal();
    hintStepP = hintStepP >= 2 ? 2 : hintStepP + 1;
    var text;

    if (remaining === 0) {
      text = App.i18n.t('checkHint');
      btnCheck.classList.add('sugerida');
    } else if (remaining < 0) {
      text = App.i18n.t('removeHint' + hintStepP);
      if (hintStepP === 2) btnRemoveLast.classList.add('sugerida');
    } else {
      text = App.i18n.t('payHint' + hintStepP);
      if (hintStepP === 2) {
        /* The largest money in the level that fits in what's left. */
        var best = levelP.cents.filter(function (c) { return c <= remaining; })
          .sort(function (a, b) { return b - a; })[0];
        if (best) moneyButtons[best].classList.add('sugerida');
      }
    }
    payHintTextEl.textContent = text;
    payHintWrap.classList.remove('hidden');
  }

  function nextPay() {
    idxP += 1;
    if (idxP >= roundProducts.length) ctx.closeRound();
    else renderPay();
  }

  /* ---- Events ---- */
  btnCheck.addEventListener('click', check);
  btnRemoveLast.addEventListener('click', removeLastPiece);
  $('#btnClear').addEventListener('click', clearAll);
  btnNextPay.addEventListener('click', nextPay);
  $('#btnPayHint').addEventListener('click', requestPayHint);

  /* ---- The menu and the test: the flow ---- */

  /* Progress saved before the flow: the level came from completedRounds, shared by the six
     activities. Each one starts at that level, so nobody drops back. */
  function carryLevels(progress) {
    if (Object.keys(progress.roundsByActivity).length || !progress.completedRounds) return;
    IDS.forEach(function (id) { progress.roundsByActivity[id] = progress.completedRounds; });
  }

  function entry(id) {
    var quiz = QUIZZES[id];
    var menuKey = quiz ? quiz.menuKey : 'menuPay';
    return {
      id: id,
      picto: quiz ? quiz.picto : '🛒',
      name: function () { return App.i18n.t(menuKey); },
      detail: function () { return App.i18n.t(menuKey + 'Detail'); },
      levels: quiz ? quiz.levels() : localeData().pay.levels,
      ownTest: quiz ? null : startPay
    };
  }

  var entries = IDS.map(entry);

  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'options',
    socratic: true,
    testVisualClass: 'wallet-visual',
    prepareProgress: carryLevels,
    extraScreens: ['#screenPayGame'],
    activities: entries,
    buildRound: function (def, level) {
      var round = [];
      for (var i = 0; i < localeData().perRound; i += 1) round.push({ id: def.id, level: level });
      return round;
    },
    makeQuestion: function (type) { return QUIZZES[type.id].question(type.level); }
  });

})();
