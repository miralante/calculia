/* ============================================================
   Calculia — Puzzle (reasoning: spatial orientation)
   Data in data.js (DATA.levels). The round (level, bar, stars, end) is the shared
   one, assets/js/engine/play-round.js; this file has the mechanic.
   Mechanic: tap a piece and then its correct spot on the board,
   looking at the model. If the spot is wrong, the piece returns
   to the tray: it is never lost or punished.
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;

  var titleImageEl = $('#titleImage');
  var modelEl = $('#model');
  var boardEl = $('#board');
  var piecesEl = $('#pieces');
  var feedbackEl = $('#feedback');
  /* The image on screen */
  var placed = 0;
  var selectedPiece = null;
  var slotsEl = [];

  function bank() { return DATA[App.i18n.locale()] || DATA.es; }

  var round = App.playRound.create({
    toolId: 'puzzle',
    levels: function () { return bank().levels; },
    items: function (level) { return App.utils.shuffle(level.images); },
    show: render
  });

  function render(image, level) {
    selectedPiece = null;
    placed = 0;
    titleImageEl.textContent = image.name;

    var gridStyle = 'repeat(' + level.cols + ', 1fr)';
    modelEl.style.gridTemplateColumns = gridStyle;
    boardEl.style.gridTemplateColumns = gridStyle;

    modelEl.innerHTML = '';
    image.cells.forEach(function (picto) {
      var div = document.createElement('div');
      div.className = 'model-cell';
      div.textContent = picto;
      modelEl.appendChild(div);
    });

    boardEl.innerHTML = '';
    slotsEl = [];
    image.cells.forEach(function (picto, i) {
      var div = document.createElement('div');
      div.className = 'puzzle-slot';
      div.dataset.index = i;
      div.addEventListener('click', function () { placeIn(div, i); });
      boardEl.appendChild(div);
      slotsEl.push(div);
    });

    piecesEl.innerHTML = '';
    App.utils.shuffle(image.cells.map(function (picto, i) {
      return { picto: picto, correctIndex: i };
    })).forEach(function (p) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'act-piece';
      btn.textContent = p.picto;
      btn.setAttribute('aria-label', App.i18n.t('pieceAria'));
      btn.addEventListener('click', function () { select(btn, p.correctIndex); });
      piecesEl.appendChild(btn);
    });
  }

  function select(btn, correctIndex) {
    App.utils.$$('.act-piece').forEach(function (b) { b.classList.remove('selected'); });
    btn.classList.add('selected');
    selectedPiece = { btn: btn, correctIndex: correctIndex };
  }

  function placeIn(slot, index) {
    if (!selectedPiece || slot.classList.contains('filled')) return;

    if (index === selectedPiece.correctIndex) {
      slot.textContent = selectedPiece.btn.textContent;
      slot.classList.add('filled');
      selectedPiece.btn.remove();
      selectedPiece = null;
      placed += 1;
      App.feedback.success(feedbackEl);
      if (placed >= slotsEl.length) {
        round.solved();
      }
    } else {
      App.utils.$$('.act-piece').forEach(function (b) { b.classList.remove('selected'); });
      selectedPiece = null;
      App.feedback.encourage(feedbackEl, App.feedback.hintText(function (chosen) {
        return App.i18n.t('hint', { elegida: chosen });
      }, ''));
      App.feedback.lockUntilAck(App.utils.$$('.act-piece'), feedbackEl, null, feedbackEl);
    }
  }

  $('#btnStart').addEventListener('click', function () { round.start(); });
})();
