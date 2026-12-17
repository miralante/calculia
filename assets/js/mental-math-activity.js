/* ============================================================
   Calculia — the shared activity engine of this family.
   Used by the pages of the family. Each page names its activity and calls
   App.mentalMathActivity.start(id). The data is in mental_math-data.js.

   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var M = App.mentalMathModel;
  var POS_CLASS = M.POS_CLASS, thousandsSeparator = M.thousandsSeparator, legendPos = M.legendPos, digits = M.digits;
  var paintNumber = M.paintNumber, paintSign = M.paintSign, buildOptions = M.buildOptions, repeat = M.repeat, dotsGroup = M.dotsGroup, dotsGroupSubtract = M.dotsGroupSubtract;
  var unitDots = M.unitDots, baseTen = M.baseTen, addedPieces = M.addedPieces, anchorStart = M.anchorStart, baseTenBorrow = M.baseTenBorrow, carryStart = M.carryStart;
  var borrowStart = M.borrowStart, GENERATORS = M.GENERATORS, groupsT = M.groupsT, groupsFormat = M.groupsFormat;
  var groupsLevelStars = M.groupsLevelStars, groupsLevelIcon = M.groupsLevelIcon, groupsEntryKey = M.groupsEntryKey, groupsTakeTwo = M.groupsTakeTwo, GROUPS_DIGIT_CLASSES = M.GROUPS_DIGIT_CLASSES;
  var groupsColoredDigits = M.groupsColoredDigits, groupsPlainShown = M.groupsPlainShown, groupsPickHint = M.groupsPickHint;

  var TOOL_ID = 'mental-math';
  var $ = App.utils.$;
  var TOOL_ID = "mental-math";
  var plainText = App.utils.plainText;


  /* ---- Utilities ---- */

  /* ---- Color-coded digits by place value ---- */

  /* Thousands separator ('.' is / ',' in). Not only styling: switching
     the separator between locales is mandatory (see i18n.md §2). */
  /* html for the digits of n, grouped in 3s with a thousands separator.
     highlight: absolute place (0=units, 1=tens, 2=hundreds, 3=thousands…)
     that gets underlined. */
  /* ---- Numeric options (3, unique, shuffled) ---- */

  /* ---- Base-ten pictures ----
     A ten is one bar of ten dots, a unit is a loose dot, so "one bar and
     four dots" can be read as 14 without counting one by one. */
  /* n as bars plus loose dots. `remove` marks that many of the rightmost
     pieces as taken away — a whole bar when the amount is a ten. */
  /* The amount being added, drawn in the second colour so it reads as
     "what arrives" rather than part of what was already there. */
  /* Start value chosen so the step never needs a carry or a borrow: the
     units digit is left with room to grow, or with enough to take away. */
  /* Same picture as baseTen, but for a subtraction that needs a borrow:
     one whole bar is broken into ten loose dots so there are enough
     units to take `remove` away (remove > n % 10). The broken group is
     drawn with the same dashed style as `unit-group` so it visually
     reads as "not a solid ten anymore". */
  /* Two-digit start with enough room in the units for `b` to push past
     ten: tens stays below 9 so the carried result never spills into a
     third digit. */
  /* Two-digit start whose units are too small for `b`, forcing a
     borrow: at least one whole ten stays intact after breaking one. */
  /* ============================================================
     Question generators (one per level type)
     Return: prompt, visual (html), legend,
     options[{html, correcta, aria?}], hint?, enFila?, visualAria?
     ============================================================ */

  /* ============================================================
     Screens and flow
     ============================================================ */


  function flowConfig(id, activity) {
    var copy = App.i18n.data('explain.' + id);
    return {
      toolId: TOOL_ID,
      test: 'options',
      socratic: true,
      reinforce: true,
      introHeading: function () { return copy.heading; },
      intro: copy.slides.map(function () { return {}; }),
      introCopy: function (i) { return { title: copy.slides[i].title, text: copy.slides[i].text }; },
      real: copy.real.items.map(function (item, i) { return { visual: i }; }),
      realTitle: function () { return copy.real.title; },
      realVisualHtml: function (i) {
        return '<span class="real-object" aria-hidden="true">' + copy.real.items[i].icon + '</span>';
      },
      realText: function (i) { return copy.real.items[i].text; },
      activities: [{
        id: id,
        picto: activity.picto,
        name: function () { return App.i18n.t('activity.' + id + '.name'); },
        detail: function () { return App.i18n.t('activity.' + id + '.detail'); },
        levels: activity.levels
      }],
      buildRound: function (def, level) {
        var round = [];
        for (var i = 0; i < MENTAL_MATH_DATA.perRound; i += 1) round.push(level);
        return round;
      },
      makeQuestion: function (level, index) {
        var question = GENERATORS[level.tipo](level, index);
        var correct = question.options.filter(function (o) { return o.correct; })[0];
        question.explanation = (correct.aria || plainText(correct.html)) + '.';
        return question;
      }
    };
  }

  /* The page names its activity. */
  function start(id) {
    var activity = MENTAL_MATH_DATA.activities[id];
    activity.id = id;
    App.activityFlow.setup(flowConfig(id, activity));
  }

  App.mentalMathActivity = { start: start };
})();
