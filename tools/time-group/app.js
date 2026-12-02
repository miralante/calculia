/* ============================================================
   Calculia — Tiempo y reloj (group page).
   Lists the time activities as links. Nothing is practised here:
   each activity has its own explanation, examples or round.
   ============================================================ */
(function () {
  'use strict';

  var menu = App.utils.$('#activitiesMenu');
  var grid = document.createElement('div');
  grid.className = 'menu-grid';
  DATA.activities.forEach(function (act) {
    var link = document.createElement('a');
    link.className = 'btn-activity';
    /* `hash` opens one mechanic of the activity directly (clock/#situations). */
    link.href = '../' + act.slug + '/' + (act.hash ? '#' + act.hash : '');
    link.innerHTML = '<span class="picto" aria-hidden="true">' + act.picto + '</span>' +
      '<span>' + App.i18n.t(act.name) + '</span>' +
      '<span class="detail-card">' + App.i18n.t(act.detail) + '</span>' +
      (act.demo ? '<span class="demo-badge">' + App.i18n.t('demo.badge') + '</span>' : '');
    grid.appendChild(link);
  });
  menu.appendChild(grid);
})();
