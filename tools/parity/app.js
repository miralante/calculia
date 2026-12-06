/* ============================================================
   Calculia — Pares e impares (hub page).
   Lists the three activities as links, each one on its own page. Nothing is
   practised here.
   ============================================================ */
(function () {
  'use strict';

  var menu = App.utils.$('#screenMenu');
  var grid = document.createElement('div');
  grid.className = 'menu-grid';
  DATA.activities.forEach(function (act) {
    var link = document.createElement('a');
    link.className = 'btn-activity';
    link.href = '../' + act.slug + '/';
    /* The activities that group numbers draw the tile of the game, not an
       emoji: the card shows the very thing the person will drag. */
    var picto = act.tile ? App.parity.tile(act.tile) : act.picto;
    link.innerHTML = '<span class="picto" aria-hidden="true">' + picto + '</span>' +
      '<span>' + App.i18n.t(act.name) + '</span>' +
      '<span class="detail-card">' + App.i18n.t(act.detail) + '</span>';
    grid.appendChild(link);
  });
  menu.appendChild(grid);
})();
