/* ============================================================
   Calculia — hub-subtitle.js: the subtitle of a subactivity of a group hub.

   A subactivity page (a page of a hub such as «Álgebra» or «Dinero») titles its header with
   the HUB (the h1 says data-i18n="hubTitle") and names its own activity in the SUBTITLE. The h1
   carries the key of that activity in data-hub-subtitle; this script sets the subtitle from it.
   Pages whose activity flow names the activity itself (assets/js/engine/activity-flow.js) need no
   script: the flow reads the same attribute.

   App.hubSubtitle.apply() sets the subtitle again from the same attribute. It returns false when
   the page has no such h1. A page whose menu comes back (App.menuSubtitle, activity-core.js) calls
   it, so the name of the last sub-activity played does not stay in the header.
   ============================================================ */
(function () {
  'use strict';

  function apply() {
    var heading = document.querySelector('[data-suite-activity] h1[data-hub-subtitle]');
    if (!heading || !App.suiteChrome) return false;
    /* A card that opens this page at one of its modes (its href has a #hash) has its own name and
       logo: data-hub-subtitle-alt is that hash, data-hub-subtitle-alt-key and -icon its name and logo. */
    var alt = heading.getAttribute('data-hub-subtitle-alt');
    if (alt && location.hash === '#' + alt) {
      App.suiteChrome.setSubtitle(App.i18n.t(heading.getAttribute('data-hub-subtitle-alt-key')),
        heading.getAttribute('data-hub-subtitle-alt-icon') || undefined);
      return true;
    }
    /* The logo of the subactivity's card, from data-hub-subtitle-icon (written from the hub's data.js). */
    App.suiteChrome.setSubtitle(App.i18n.t(heading.getAttribute('data-hub-subtitle')),
      heading.getAttribute('data-hub-subtitle-icon') || undefined);
    return true;
  }

  App.hubSubtitle = { apply: apply };
  apply();
})();
