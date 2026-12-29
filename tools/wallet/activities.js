/* ============================================================
   Calculia — Wallet: the five quizzes, as activities of the flow (assets/js/engine/activity-flow.js).
   Each one has its levels and makes one question of the test from a level.
   ▶ TO ADD A NEW MONEY ACTIVITY: one object here (picto, menuKey, levels, question) and its
     texts in strings.<locale>.js. Its explanation comes from the case itself (rule 11) and its
     hint does not give the answer away (rule 12).
   ============================================================ */
(function () {
  'use strict';

  var M = App.WalletModel;
  var localeData = M.localeData, pick = M.pick, format = M.format, breakdownText = M.breakdownText,
      generatePair = M.generatePair, allProducts = M.allProducts, spoken = M.spoken, tableHtml = M.tableHtml,
      tokenHtml = M.tokenHtml, breakdown = M.breakdown, amountDistractors = M.amountDistractors;

  function hintFrom(key) {
    return function (chosen) { return App.i18n.t(key, { elegida: chosen }); };
  }

  /* One option per amount, written as a price. */
  function amountOptions(amounts, right) {
    return amounts.map(function (cent) { return { html: format(cent), correct: cent === right }; });
  }

  /* ============================================================
     Activity configuration (▶ add new ones here)
     ============================================================ */
  var QUIZZES = {

    /* --- How much is there? — count the money on the table --- */
    count: {
      picto: '💰',
      menuKey: 'menuCount',
      levels: function () { return localeData().count.levels; },
      question: function (level) {
        var n = 2 + Math.floor(Math.random() * 3);
        var pieces = [];
        var total = 0;
        for (var k = 0; k < n; k++) {
          var v = pick(level.cents);
          pieces.push(v);
          total += v;
        }
        pieces.sort(function (a, b) { return b - a; });
        var distractors = [];
        App.utils.shuffle(level.cents).forEach(function (d) {
          [total + d, total - d].forEach(function (x) {
            if (x > 0 && x !== total && distractors.indexOf(x) === -1 && distractors.length < 2) {
              distractors.push(x);
            }
          });
        });
        while (distractors.length < 2) {
          distractors.push(total + (distractors.length + 1) * level.cents[0]);
        }
        return {
          prompt: App.i18n.t('countPrompt'),
          visual: tableHtml(pieces),
          options: amountOptions([total].concat(distractors), total),
          hint: hintFrom('countHint'),
          explanation: App.i18n.t('countExplanation', { d: breakdownText(pieces), total: format(total) })
        };
      }
    },

    /* --- What do I pay with? — choose the money that's enough --- */
    payWith: {
      picto: '💵',
      menuKey: 'menuPayWith',
      levels: function () { return localeData().amount.levels; },
      question: function (level) {
        var pair = generatePair(level.step);
        var product = pick(allProducts());
        var lowers = [500, 200, 100, 50].filter(function (c) { return c < pair.lower; });
        return {
          prompt: product.picto + ' ' + App.i18n.t('payWithPrompt', { name: product.name, precio: format(pair.price) }),
          options: [
            { html: tokenHtml(pair.paid), correct: true },
            { html: tokenHtml(pair.lower), correct: false },
            { html: tokenHtml(pick(lowers)), correct: false }
          ],
          hint: hintFrom('payWithHint'),
          explanation: App.i18n.t('payWithExplanation', {
            pagado: spoken(pair.paid), cambio: format(pair.paid - pair.price)
          }),
          /* Once it is solved, the change appears as tokens on the table: connects paying
             with the physical change. */
          solvedVisual: tableHtml(breakdown(pair.paid - pair.price))
        };
      }
    },

    /* --- Is the change correct? — verify what's given back --- */
    change: {
      picto: '🔍',
      menuKey: 'menuCheckChange',
      levels: function () { return localeData().amount.levels; },
      question: function (level) {
        var pair = generatePair(level.step);
        var right = pair.paid - pair.price;
        var isRight = Math.random() < 0.5;
        var shown = right;
        if (!isRight) {
          var deltas = App.utils.shuffle([level.step, -level.step, 100, -100]);
          for (var k = 0; k < deltas.length; k++) {
            var m = right + deltas[k];
            if (m > 0 && m !== right) { shown = m; break; }
          }
        }
        var key = shown === right ? 'changeCorrectExplanation' :
          (shown < right ? 'changeShortExplanation' : 'changeOverExplanation');
        return {
          prompt: App.i18n.t('changePrompt', { precio: format(pair.price), pagado: spoken(pair.paid) }),
          visual: tableHtml(breakdown(shown)),
          /* Yes/No in its natural order (tecnico.md §2.2.1). */
          keepOrder: true,
          options: [
            { html: App.i18n.t('answerYes'), correct: shown === right },
            { html: App.i18n.t('answerNo'), correct: shown !== right }
          ],
          hint: hintFrom('changeHint'),
          explanation: App.i18n.t(key, { bueno: format(right), mostrado: format(shown) })
        };
      }
    },

    /* --- The Piggy Bank — how much is left to buy it? --- */
    piggyBank: {
      picto: '🐷',
      menuKey: 'menuPiggyBank',
      levels: function () { return localeData().amount.levels; },
      question: function (level) {
        /* Targets: the PRODUCTS bank for the level's bucket. */
        var bank = localeData().pay.levels.filter(function (n) { return n.id === level.id; })[0];
        var candidates = bank.products.filter(function (p) { return p.priceCent >= 2 * level.step; });
        var product = pick(candidates);
        var steps = product.priceCent / level.step;
        var have = level.step * (1 + Math.floor(Math.random() * (steps - 1)));
        var missing = product.priceCent - have;
        var name = product.name.charAt(0).toLowerCase() + product.name.slice(1);
        return {
          prompt: product.picto + ' ' + App.i18n.t('piggyBankPrompt', { name: name, precio: format(product.priceCent) }),
          visual: tableHtml(breakdown(have)),
          options: amountOptions([missing].concat(amountDistractors(missing, level.step)), missing),
          hint: hintFrom('piggyBankHint'),
          explanation: App.i18n.t('piggyBankExplanation', {
            precio: format(product.priceCent), tienes: format(have), falta: format(missing)
          })
        };
      }
    },

    /* --- More or less — mental rounding ("costs about 3 €") --- */
    rounding: {
      picto: '🎯',
      menuKey: 'menuRounding',
      levels: function () { return localeData().rounding.levels; },
      question: function (level) {
        var target = 2 + Math.floor(Math.random() * 8);   /* 2-9 € */
        var delta = pick(level.deltas);
        /* The ,50 always below the target: x,50 rounds UP to x+1. */
        var sign = delta === 50 ? -1 : pick([-1, 1]);
        var shown = target * 100 + sign * delta;
        /* Flavoured product with a nearby reference price. */
        var close = allProducts().filter(function (p) {
          return Math.abs(p.priceCent - shown) <= 150;
        });
        var product = pick(close.length ? close : allProducts());
        return {
          prompt: product.picto + ' ' + App.i18n.t('roundingPrompt', { name: product.name, precio: format(shown) }),
          /* Three consecutive euros, in order: this is a number line (tecnico.md §2.2.1). */
          keepOrder: true,
          options: [target - 1, target, target + 1].map(function (n) {
            return { html: App.i18n.t('aboutEuros', { n: n }), correct: n === target };
          }),
          hint: hintFrom('roundingHint'),
          explanation: App.i18n.t(delta === 50 ? 'roundingHalfExplanation' : 'roundingExplanation', {
            precio: format(shown), n: target
          })
        };
      }
    }
  };

  App.WalletActivities = {
    QUIZZES: QUIZZES
  };
})();
