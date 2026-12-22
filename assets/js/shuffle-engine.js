/* ============================================================
   Shuffle engine: the one shuffle of the suite.
   Canonical source: apptonomia/scripts/suite/shuffle-engine.js. Copies are
   written by sync-whole-files.js (calculia assets/js, the template assets/js/). Do not
   edit a copy.

   Every app that runs a test or a round of questions uses this file, so the
   rule is the same everywhere: the questions of a round come in random order,
   and the options of each question come in random order too. The only
   exception is a declared one: keepOrder true, on the activity or on one
   question, when the order is part of the content (a number line, a Yes/No
   pair). Nothing else turns the shuffle off.

   API (window.App.shuffle):
     list(items)                  a uniformly shuffled copy (Fisher–Yates)
     round(questions, keepOrder)  the questions of a round, shuffled unless keepOrder
     options(options, keepOrder)  the options of one question, shuffled unless keepOrder
     draw(battery, n)             n different items of a battery, in random order:
                                  a round built from a battery of question types

   Math.random is the only source of randomness. Do not use
   sort(() => Math.random() - 0.5): it is biased.
   ============================================================ */
(function () {
  'use strict';

  window.App = window.App || {};

  /* Fisher–Yates over a copy: every order is equally likely. */
  function list(items) {
    var copy = items.slice();
    for (var i = copy.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function round(questions, keepOrder) {
    return keepOrder ? questions.slice() : list(questions);
  }

  function options(choices, keepOrder) {
    return keepOrder ? choices.slice() : list(choices);
  }

  function draw(battery, n) {
    return list(battery).slice(0, Math.min(n, battery.length));
  }

  window.App.shuffle = { list: list, round: round, options: options, draw: draw };
})();
