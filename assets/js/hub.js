/* ============================================================
   Calculia — Hub pages: the cards of a group of activities.

   App.hub.paint(activities, demoLabel) fills #screenMenu with one card per activity, each a link to its own
   page. An activity is { slug, picto, name, detail } (name and detail are keys of the strings) and may have:
     sub    the entry that the page opens (?sub=<id>)
     hash   the part of the page that opens (#<name>)
     tile   a number: the card draws the tile of the parity game instead of the pictogram
     demo   true shows the badge with demoLabel
   Nothing is practised in a hub.
   ============================================================ */
(function () {
  'use strict';

  function card(activity, demoLabel) {
    var link = document.createElement('a');
    link.className = 'btn-activity';
    link.href = '../' + activity.slug + '/' +
      (activity.sub ? '?sub=' + activity.sub : '') + (activity.hash ? '#' + activity.hash : '');
    link.innerHTML = '<span class="picto" aria-hidden="true"></span>' +
      '<span>' + App.i18n.t(activity.name) + '</span>' +
      '<span class="detail-card">' + App.i18n.t(activity.detail) + '</span>' +
      (activity.demo ? '<span class="demo-badge">' + demoLabel + '</span>' : '');
    /* The pictogram goes in as text, never as markup: some of them are signs (the comparison one
       is «< > =») and the browser would read a raw «<» as the start of a tag. */
    if (activity.tile) link.firstChild.innerHTML = App.parity.tile(activity.tile);
    else link.firstChild.textContent = activity.picto;
    return link;
  }

  App.hub = {
    paint: function (activities, demoLabel) {
      var grid = document.createElement('div');
      grid.className = 'menu-grid';
      activities.forEach(function (activity) { grid.appendChild(card(activity, demoLabel)); });
      App.utils.$('#screenMenu').appendChild(grid);
    }
  };
})();
