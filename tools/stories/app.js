/* ============================================================
   Calculia — Stories (reasoning: order in time)
   Data in data.js (DATA.levels). The round (level, bar, stars, end) is the shared
   one, assets/js/engine/play-round.js; this file has the mechanic.
   Mechanic: tap the captions in the correct order. A tap out of
   order does not penalize: it just encourages trying again.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  var storyTitleEl = $('#storyTitle');
  var sequenceEl = $('#sequence');
  var availableEl = $('#available');
  var feedbackEl = $('#feedback');
  var explanationWrap = $('#explanationWrap');
  var explanationEl = $('#explanation');

  /* The story on screen */
  var story = null;
  var nextExpected = 0;
  var slots = [];
  var attempts = 0;   /* Socratic counter per story (rule 12) */

  var round = App.playRound.create({
    toolId: 'stories',
    levels: function () { return DATA.levels; },
    items: function (level) { return App.utils.shuffle(level.stories).slice(0, DATA.perRound); },
    show: render
  });

  function render(item) {
    story = item;
    nextExpected = 0;
    slots = [];
    attempts = 0;
    storyTitleEl.textContent = App.i18n.t('historia.' + story.id);

    paintSlots();

    availableEl.innerHTML = '';
    App.utils.shuffle(story.panels.map(function (picto, order) {
      return { picto: picto, order: order };
    })).forEach(function (v) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn vineta';
      btn.textContent = v.picto;
      btn.setAttribute('aria-label', App.i18n.t('vinetaAria'));
      btn.addEventListener('click', function () { tap(v.order, btn); });
      availableEl.appendChild(btn);
    });
  }

  function paintSlots() {
    sequenceEl.innerHTML = '';
    slots.forEach(function (picto) {
      var div = document.createElement('div');
      div.className = 'act-slot' + (picto ? ' lleno' : '');
      div.textContent = picto || '';
      sequenceEl.appendChild(div);
    });
  }

  function tap(order, btn) {
    if (order === nextExpected) {
      slots[order] = story.panels[order];
      paintSlots();
      btn.disabled = true;
      btn.classList.add('colocada');
      App.feedback.success(feedbackEl);
      nextExpected += 1;
      if (nextExpected >= story.panels.length) {
        round.solved();
      }
    } else {
      attempts += 1;
      var responseAfterHint = attempts > 1;
      showHint(btn);
      /* Reveal the explanation only after the hint is acknowledged.
         The tapped panel is not disabled for good: lockUntilAck locks it
         with the rest and frees it on "Entendido". Otherwise a panel that
         was tapped too early could be the only one left for its own slot,
         and the story could never be finished. */
      btn.classList.add('encourage');
      App.feedback.encourage(feedbackEl);
      App.feedback.lockUntilAck(App.utils.$$('.vineta', availableEl), explanationWrap, function () { if (responseAfterHint) showExplanation(); }, feedbackEl);
    }
  }

  /* Socratic method (rule 12). First mistake → hint (no answer);
     second mistake → explanation with the correct beginning.
     One hint covers every story: the levels only add a panel, and it says
     what to do with the panels in front of you, without naming the answer. */
  function showHint(btn) {
    explanationEl.textContent = App.feedback.hintText(
      function (chosen) { return App.i18n.t('pistaOrden', { elegida: chosen }); },
      btn ? (btn.getAttribute('aria-label') || btn.textContent) : '');
    explanationWrap.classList.remove('hidden');
  }

  function showExplanation() {
    explanationEl.textContent = App.i18n.t('explanation');
    explanationWrap.classList.remove('hidden');
  }

  $('#btnStart').addEventListener('click', function () { round.start(); });
})();
