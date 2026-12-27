/* ============================================================
   Calculia — Family adapters: what the activities that teach with written slides give to the flow.

   A family is a group of activities with the same shape: their explanation and their real-life
   examples are texts (explain.<id> in the strings: heading, slides [{ title, text }] and
   real { title, items: [{ icon, text }] }), and their test asks one kind of question per level
   (DATA.activities[id].levels, each with its `tipo`) for the whole round.

   App.activityFamily.adapter({ toolId, data, generators, slideVisual, visualHtml })
       for a family with a page per activity. Returns { start(id, levelIndex) }: the page names
       its activity, and the level it practises. Without a level every level is played, and it
       rises with the rounds done. slideVisual(id, i) names the drawing of a slide and visualHtml
       draws it (both optional).
   App.activityFamily.menu({ toolId, data, generate, onRound })
       for one page with a menu of activities: returns the config of App.activityFlow.setup.
       generate(level, index) makes a question; onRound(id) runs before each round (optional).
   App.activityFamily.openFromLink(ids)
       opens the menu entry named by ?sub=<id>, for the links that go straight to an activity.
   levelRound(size), explained(question) and realIcon(icon) are the pieces of both.

   Loaded after activity-flow.js and before the adapter or the app.js that uses it.
   ============================================================ */
(function () {
  'use strict';

  function t(key) { return App.i18n.t(key); }
  function copyOf(id) { return App.i18n.data('explain.' + id); }

  /* A round asks the same level all along: the generator changes the numbers. */
  function levelRound(size) {
    return function (def, level) {
      var round = [];
      for (var i = 0; i < size; i += 1) round.push(level);
      return round;
    };
  }

  /* The explanation of a question names its right answer (the flow adds the words before it). */
  function explained(question) {
    var correct = question.options.filter(function (o) { return o.correct; })[0];
    question.explanation = (correct.aria || App.utils.plainText(correct.html)) + '.';
    return question;
  }

  function realIcon(icon) { return '<span class="real-object" aria-hidden="true">' + icon + '</span>'; }

  /* The entry of an activity in the flow: its name, its levels, its slides and its examples. */
  function entry(id, activity, slideVisual) {
    var copy = copyOf(id);
    return {
      id: id,
      picto: activity.picto,
      name: function () { return t('activity.' + id + '.name'); },
      detail: function () { return t('activity.' + id + '.detail'); },
      levels: activity.levels,
      introHeading: function () { return copy.heading; },
      intro: copy.slides.map(function (slide, i) {
        var visual = slideVisual ? slideVisual(id, i) : null;
        return visual ? { visual: visual } : {};
      }),
      real: copy.real.items.map(function (item) { return { visual: { icon: item.icon } }; })
    };
  }

  /* The config that every page of this shape shares. The texts are read from the entry on screen. */
  function config(options) {
    return {
      toolId: options.toolId,
      test: 'options',
      socratic: true,
      introHeading: function () { return ''; },
      introCopy: function (i, src) {
        var slide = copyOf(src.id).slides[i];
        return { title: slide.title, text: slide.text };
      },
      visualHtml: options.visualHtml,
      realTitle: function (i, src) { return copyOf(src.id).real.title; },
      realText: function (i, src) { return copyOf(src.id).real.items[i].text; },
      realVisualHtml: function (spec) { return realIcon(spec.icon); },
      activities: options.entries,
      buildRound: levelRound(options.data.perRound),
      makeQuestion: function (level, index) { return explained(options.generate(level, index)); }
    };
  }

  function byType(generators) {
    return function (level, index) { return generators[level.tipo](level, index); };
  }

  function adapter(options) {
    return {
      start: function (id, levelIndex) {
        var activity = options.data.activities[id];
        var levels = levelIndex === undefined ? activity.levels : [activity.levels[levelIndex]];
        App.activityFlow.setup(config({
          toolId: options.toolId,
          data: options.data,
          generate: byType(options.generators),
          visualHtml: options.visualHtml,
          entries: [entry(id, Object.assign({}, activity, { levels: levels }), options.slideVisual)]
        }));
      }
    };
  }

  function menu(options) {
    var activities = options.data.activities;
    var built = config({
      toolId: options.toolId,
      data: options.data,
      generate: options.generate,
      entries: Object.keys(activities).map(function (id) { return entry(id, activities[id]); })
    });
    if (options.onRound) {
      var round = built.buildRound;
      built.buildRound = function (def, level) {
        options.onRound(def.id);
        return round(def, level);
      };
    }
    return built;
  }

  /* The flow paints its menu when the page starts: the entry is picked as soon as it exists. */
  function openFromLink(ids) {
    var index = ids.indexOf(new URLSearchParams(window.location.search).get('sub'));
    if (index === -1) return;
    var tries = 0;
    (function pick() {
      var entries = document.querySelectorAll('#activitiesMenu .btn-activity');
      if (entries[index]) entries[index].click();
      else if (tries++ < 100) setTimeout(pick, 20);
    })();
  }

  App.activityFamily = {
    adapter: adapter,
    menu: menu,
    openFromLink: openFromLink,
    byType: byType,
    levelRound: levelRound,
    explained: explained,
    realIcon: realIcon
  };
})();
