/* ============================================================
   Calculia — Mental Math texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🧠 Subtraction and Mental Math',
    instruction: 'Choose what you want to practise',
    activity: {
      anchors: { name: 'Add and take away 1, 5 and 10', detail: 'Start with the easiest.' },
      restar: { name: 'Subtract', detail: 'Take away and count what is left.' },
      cabeza: { name: 'Mental math', detail: 'Calculate without paper.' },
      groups: { name: 'Count in groups', detail: 'Tens, hundreds, thousands and dozens.' }
    },

    /* ============================================================
       The "groups" practice — the learning walkthrough
       Used to live in Quantities. Follows the roman-numerals method:
       carousel, real-life examples, colour reminder, chained steps.
       ============================================================ */

    /* ---------- The groups ----------
       FLAT keys inside 'group': app.js builds them as
       'group.' + id + 'Name', so one more level of nesting would
       break resolution at runtime without check.js noticing. Per group:
       Name = singular ("a dozen"), Label = carries its {n}
       ("2 dozens"), Plural = bare plural ("dozens"), and
       Caption = one easy sentence about that group.
       Colour never travels alone: the name is always written. */
    group: {
      unitName: 'unit',
      unitLabel: '{n} units',
      unitPlural: 'units',
      unitCaption: 'One single thing. It is the smallest group.',

      tenName: 'ten',
      tenLabel: '{n} tens',
      tenPlural: 'tens',
      tenCaption: 'Ten things together. A ten is ten.',

      hundredName: 'hundred',
      hundredLabel: '{n} hundreds',
      hundredPlural: 'hundreds',
      hundredCaption: 'A hundred things. A hundred is one hundred.',

      thousandName: 'thousand',
      thousandLabel: '{n} thousands',
      thousandPlural: 'thousands',
      thousandCaption: 'A thousand things. A thousand is one thousand.',

      halfDozenName: 'half dozen',
      halfDozenLabel: '{n} half dozens',
      halfDozenPlural: 'half dozens',
      halfDozenCaption: 'Six things. It is half of a dozen.',

      dozenName: 'dozen',
      dozenLabel: '{n} dozens',
      dozenPlural: 'dozens',
      dozenCaption: 'Twelve things. Careful: a dozen is not ten.'
    },
  }, 'en');
})();
