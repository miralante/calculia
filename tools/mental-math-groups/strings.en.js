/* ============================================================
   Calculia — Mental Math texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Subtraction and Mental Math',
    activity: {
      anchors: { name: 'Add and take away 1, 5 and 10', detail: 'Start with the easy part: 1, 5 and 10 help a lot.', instruction: 'Look at the picture. A bar is 10. A loose dot is 1.' },
      restar: { name: 'Subtract', detail: 'Take away and count what is left.', instruction: 'Subtracting is taking away. Count the dots that do not have a cross.' },
      cabeza: { name: 'Mental math', detail: 'What is it? Work it out without paper.', instruction: 'Think of the result in your head. Look at the digit that changes.' },
      groups: { name: 'Count in groups', detail: 'How many groups? Tens, hundreds and more.', instruction: 'Look at the group and say how many there are.' }
    },

    /* ============================================================
       The "groups" practice — the learning walkthrough
       Used to live in Quantities. Follows the roman-numerals method:
       carousel, real-life examples, colour reminder, chained steps.
       ============================================================ */

    /* Screen 1: what counting in groups is. */
    groupsIntroTitle: 'We count in groups',
    groupsIntroText: 'Counting one by one is very slow. So people count in groups.',

    /* Screen 2: groups in real life. */
    groupsFamousTitle: 'A group from real life',
    groupsContinue: 'Next →',

    /* Screen 3: the reminder. */
    groupsReminderTitle: 'Remember what each group is worth',
    groupsReminderText: 'Each group is always worth the same.',
    ruleMultiplyTitle: 'To know how many there are: count the groups and multiply.',
    ruleDozenTitle: 'Careful: a dozen is twelve, not ten.',
    groupsStart: 'Start practising →',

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

    /* ---------- Real-life examples ----------
       Every sentence ends with ':' because app.js appends the
       coloured count after it ("dozen = 12"). If the sentence
       brought its own full stop, the two halves would fight over
       the punctuation. */
    famous: {
      huevos: 'At the market, eggs are sold by the dozen. A small box holds one:',
      medioHuevos: 'Half a box is six eggs. That is a half dozen:',
      dedos: 'Both hands together have ten fingers. That is a ten:',
      siglo: 'A century lasts one hundred years. A hundred is a hundred:',
      concierto: 'A big concert brings together a thousand people. A thousand is a thousand:'
    },

    /* ---------- Situations ----------
       Shown under the question as support, so the round is not
       abstract: "2 dozens" is a box of eggs, not a loose
       exercise. */
    scene: {
      huevos: 'It is a box of eggs from the market.',
      cajaMedia: 'It is half a box of eggs.',
      manos: 'They are the fingers of both hands.',
      siglo: 'It is the number of years a century lasts.',
      gradas: 'It is the number of people at a big concert.'
    },

    /* ---------- The steps ----------
       Flat too: app.js asks for 'level.' + id + 'Name' / 'Detail'. */
    level: {
      learnName: 'Learn the groups',
      learnDetail: 'Look at a group and say how many there are.',
      applyName: 'Use the groups',
      applyDetail: 'Read a big number and count in dozens.',
      testName: 'Everything',
      testDetail: 'A bit of everything, in no fixed order.'
    },
    levelDone: 'Done',
    starsCount: 'Difficulty {n}',
    stepLabel: 'Step {n} of {total} · {name}',

    /* ---------- The game ---------- */
    qHowMany: 'How many things are there?',
    qWhichGroup: 'Which group is it counted in?',
    qDigitValue: 'What is the {digit} in the {plural} worth?',

    hintDigitValue: '{elegida} is not the value of that digit. Look at its colour: each colour is a group.',
    hintWhichGroup: '{elegida} is not the group you are looking for. Think how many groups fit in the number.',
    hintDozen: '{elegida} is not a dozen: remember, a dozen is twelve.',
    hintHowMany: '{elegida} is not the total. Count the groups and multiply by what each one is worth.',
  }, 'en');
})();
