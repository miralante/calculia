/* ============================================================
   Calculia — El Calendario: the shared activity engine.
   Used by the four activity pages (the folders tools/calendar-week, calendar-months,
   calendar-seasons and calendar-units). Each page names its activity and calls
   App.calendarActivity.start(id). The data is in assets/js/calendar-data.js.

   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'calendar';

  function dayName(id) { return App.i18n.t('day.' + id); }
  function monthName(id) { return App.i18n.t('month.' + id); }
  function seasonName(id) { return App.i18n.t('season.' + id); }

  /* One step around the circle. The week and the year both come back to
     the start, so the step wraps instead of stopping at the end. */
  function step(list, id, dir) {
    var i = list.indexOf(id);
    var n = list.length;
    return list[(i + (dir === 'prev' ? -1 : 1) + n) % n];
  }

  function seasonOf(monthId) {
    for (var i = 0; i < CALENDAR_DATA.seasons.length; i++) {
      if (CALENDAR_DATA.seasons[i].months.indexOf(monthId) !== -1) return CALENDAR_DATA.seasons[i];
    }
    return null;
  }

  /* ---- The calendar strips ----
     The strip is the calendar itself: the answer can be reached by
     looking at it, which is the real-life skill this activity is for.
     `markId` gets an arrow (never colour alone, WCAG 1.4.1) and `gapId`
     is blanked out with a question mark. */
  function strip(kind, list, nameOf, markId, gapId) {
    var html = '<div class="' + kind + '-strip">';
    list.forEach(function (id) {
      var classes = ['cal-cell'];
      if (id === markId) classes.push('is-ref');
      if (id === gapId) classes.push('is-gap');
      /* The blank cell carries no marks: marking it as weekend would hand
         over part of the answer. */
      if (kind === 'week' && id !== gapId && CALENDAR_DATA.weekend.indexOf(id) !== -1) {
        classes.push('is-weekend');
      }
      html += '<span class="' + classes.join(' ') + '">' +
        (id === markId ? '<span class="cell-mark" aria-hidden="true">👉</span>' : '') +
        '<span class="cell-name">' +
        (id === gapId ? '?' : nameOf(id)) +
        '</span></span>';
    });
    return html + '</div>';
  }

  /* The strip that holds the answer. `markFirst` singles out one cell, so
     "a week is longer than a day" is something you can see: the day is one
     of the seven boxes. */
  function unitStrip(kind, markFirst) {
    if (kind === 'week') {
      return strip('week', CALENDAR_DATA.days, dayName, markFirst ? CALENDAR_DATA.days[0] : null, null);
    }
    if (kind === 'year') {
      return strip('year', CALENDAR_DATA.months, monthName, markFirst ? CALENDAR_DATA.months[0] : null, null);
    }
    var html = '<div class="season-strip">';
    CALENDAR_DATA.seasons.forEach(function (s) {
      html += '<span class="cal-cell"><span class="cell-mark" aria-hidden="true">' + s.icon +
        '</span><span class="cell-name">' + seasonName(s.id) + '</span></span>';
    });
    return html + '</div>';
  }

  /* Three counts around the right one. Being out by one is the mistake
     counting a strip actually produces. */
  function countOptions(value) {
    var values = [value, value - 1, value + 1].filter(function (v) { return v > 0; });
    var extra = value + 2;
    while (values.length < 3) { values.push(extra); extra += 1; }
    return App.utils.shuffle(values.slice(0, 3)).map(function (v) {
      return { html: String(v), correct: v === value };
    });
  }

  /* Three options: the right one and two of its own neighbours. Being out
     by one step is the mistake this activity actually produces. */
  function neighbourOptions(list, answerId, nameOf) {
    var i = list.indexOf(answerId);
    var n = list.length;
    var near = [list[(i - 1 + n) % n], list[(i + 1) % n]].filter(function (d) {
      return d !== answerId;
    });
    var wrong = App.utils.shuffle(near).slice(0, 2);
    while (wrong.length < 2) {
      var extra = list[Math.floor(Math.random() * n)];
      if (extra !== answerId && wrong.indexOf(extra) === -1) wrong.push(extra);
    }
    return App.utils.shuffle(
      [{ html: nameOf(answerId), correct: true }].concat(
        wrong.map(function (d) { return { html: nameOf(d), correct: false }; })
      ));
  }

  var GENERATORS = {

    /* Which day comes after / before this one. The whole week stays on
       screen with the day in question marked. */
    daySeq: function (nv) {
      var id = App.utils.drawRound(nv.id, CALENDAR_DATA.days);
      var answer = step(CALENDAR_DATA.days, id, nv.dir);
      return {
        prompt: App.i18n.t(nv.dir === 'prev' ? 'gen.dayBefore' : 'gen.dayAfter')
          .replace(/\{day\}/g, dayName(id)),
        hint: App.i18n.t('gen.socraticDaySeq'),
        visual: strip('week', CALENDAR_DATA.days, dayName, id, null),
        visualAria: App.i18n.t('gen.weekAria').replace(/\{day\}/g, dayName(id)),
        options: neighbourOptions(CALENDAR_DATA.days, answer, dayName)
      };
    },

    /* The support is removed: the day is missing from the strip. */
    dayGap: function (nv) {
      var id = App.utils.drawRound(nv.id, CALENDAR_DATA.days);
      return {
        prompt: App.i18n.t('gen.dayGap'),
        hint: App.i18n.t('gen.socraticDayGap'),
        visual: strip('week', CALENDAR_DATA.days, dayName, null, id),
        visualAria: App.i18n.t('gen.weekGapAria'),
        options: neighbourOptions(CALENDAR_DATA.days, id, dayName)
      };
    },

    monthSeq: function (nv) {
      var id = App.utils.drawRound(nv.id, CALENDAR_DATA.months);
      var answer = step(CALENDAR_DATA.months, id, nv.dir);
      return {
        prompt: App.i18n.t(nv.dir === 'prev' ? 'gen.monthBefore' : 'gen.monthAfter')
          .replace(/\{month\}/g, monthName(id)),
        hint: App.i18n.t('gen.socraticMonthSeq'),
        visual: strip('year', CALENDAR_DATA.months, monthName, id, null),
        visualAria: App.i18n.t('gen.yearAria').replace(/\{month\}/g, monthName(id)),
        options: neighbourOptions(CALENDAR_DATA.months, answer, monthName)
      };
    },

    monthGap: function (nv) {
      var id = App.utils.drawRound(nv.id, CALENDAR_DATA.months);
      return {
        prompt: App.i18n.t('gen.monthGap'),
        hint: App.i18n.t('gen.socraticMonthGap'),
        visual: strip('year', CALENDAR_DATA.months, monthName, null, id),
        visualAria: App.i18n.t('gen.yearGapAria'),
        options: neighbourOptions(CALENDAR_DATA.months, id, monthName)
      };
    },

    /* Which season a month falls in. Only whole months are asked (see
       CALENDAR_DATA.seasons), so there is never a half-right answer. */
    season: function (nv) {
      var s = App.utils.drawRound(nv.id, CALENDAR_DATA.seasons);
      var month = App.utils.shuffle(s.months)[0];
      var others = App.utils.shuffle(CALENDAR_DATA.seasons.filter(function (o) {
        return o.id !== s.id;
      })).slice(0, 2);
      var label = function (o) {
        return '<span class="season-icon" aria-hidden="true">' + o.icon + '</span>' +
          '<span class="season-name">' + seasonName(o.id) + '</span>';
      };
      return {
        prompt: App.i18n.t('gen.seasonOf').replace(/\{month\}/g, monthName(month)),
        hint: App.i18n.t('gen.socraticSeason'),
        visual: '<div class="month-card"><span class="month-big">' +
          monthName(month) + '</span></div>',
        visualAria: monthName(month),
        options: App.utils.shuffle(
          [{ html: label(s), aria: seasonName(s.id), correct: true }].concat(
            others.map(function (o) {
              return { html: label(o), aria: seasonName(o.id), correct: false };
            })
          )),
        inline: true
      };
    },

    /* How many of one thing fit in the other. The answer is counted on
       the strip, so nothing has to be remembered. */
    howManyIn: function (nv) {
      var unit = App.utils.drawRound(nv.id, CALENDAR_DATA.units);
      return {
        prompt: App.i18n.t('gen.howManyIn.' + unit.id),
        hint: App.i18n.t('gen.socraticHowManyIn'),
        visual: unitStrip(unit.kind),
        visualAria: App.i18n.t('gen.unitAria')
          .replace(/\{n\}/g, unit.n)
          .replace(/\{what\}/g, App.i18n.t('gen.unitName.' + unit.id)),
        legend: App.i18n.t('gen.countThem'),
        options: countOptions(unit.n)
      };
    },

    /* Which of the two lasts longer. Only pairs where one really contains
       the other, with the smaller one marked inside the bigger. */
    longerUnit: function (nv) {
      var pair = App.utils.drawRound(nv.id, CALENDAR_DATA.unitPairs);
      var askLonger = App.utils.drawRound(nv.id + 'dir', [true, false]);
      var answer = askLonger ? pair.big : pair.small;
      return {
        prompt: App.i18n.t(askLonger ? 'gen.whichLonger' : 'gen.whichShorter')
          .replace(/\{a\}/g, App.i18n.t('unit.' + pair.small))
          .replace(/\{b\}/g, App.i18n.t('unit.' + pair.big)),
        hint: App.i18n.t('gen.socraticLongerUnit'),
        visual: unitStrip(pair.kind, true),
        visualAria: App.i18n.t('gen.pairAria')
          .replace(/\{small\}/g, App.i18n.t('unit.' + pair.small))
          .replace(/\{big\}/g, App.i18n.t('unit.' + pair.big)),
        legend: App.i18n.t('gen.containsHint'),
        options: App.utils.shuffle([pair.small, pair.big].map(function (u) {
          return {
            html: '<span class="unit-name">' + App.i18n.t('unit.' + u) + '</span>',
            aria: App.i18n.t('unit.' + u),
            correct: u === answer
          };
        })),
        inline: true
      };
    },

    /* The other way round: a season is named, and one of the months
       belongs to it. */
    seasonMonth: function (nv) {
      var s = App.utils.drawRound(nv.id, CALENDAR_DATA.seasons);
      var answer = App.utils.shuffle(s.months)[0];
      var wrong = App.utils.shuffle(CALENDAR_DATA.seasons.filter(function (o) {
        return o.id !== s.id;
      })).slice(0, 2).map(function (o) { return App.utils.shuffle(o.months)[0]; });
      return {
        prompt: App.i18n.t('gen.monthOfSeason').replace(/\{season\}/g, seasonName(s.id)),
        hint: App.i18n.t('gen.socraticSeasonMonth'),
        visual: '<div class="month-card"><span class="season-big" aria-hidden="true">' +
          s.icon + '</span><span class="season-name">' + seasonName(s.id) + '</span></div>',
        visualAria: seasonName(s.id),
        options: App.utils.shuffle(
          [{ html: monthName(answer), correct: true }].concat(
            wrong.map(function (m) {
              return { html: monthName(m), correct: false };
            })
          ))
      };
    }
  };

  /* ---- The three stages ----
     The explanation slides and the real-life examples are written in the page's strings
     (explain.<id>): a heading, slides with a title and a text, and the examples with an icon.
     A slide may show a strip of the calendar: its `visual` names which one, in code. */
  var VISUAL_OF = {
    semana: [null, 'week', null],
    meses: [null, 'year', null],
    estaciones: [null, null, null],
    unidades: ['week', 'year', null]
  };

  function flowConfig(id, activity) {
    var copy = App.i18n.data('explain.' + id);
    var visuals = VISUAL_OF[id];
    return {
      toolId: TOOL_ID,
      test: 'options',
      socratic: true,
      reinforce: true,
      introHeading: function () { return copy.heading; },
      intro: copy.slides.map(function (slide, i) { return { visual: visuals[i] || null }; }),
      visualHtml: function (kind) { return unitStrip(kind); },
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
        for (var i = 0; i < CALENDAR_DATA.perRound; i += 1) round.push(level);
        return round;
      },
      makeQuestion: function (level, index) {
        var question = GENERATORS[level.tipo](level, index);
        var correct = question.options.filter(function (o) { return o.correct; })[0];
        question.explanation = (correct.aria || App.utils.plainText(correct.html)) + '.';
        return question;
      }
    };
  }

  /* The page names its activity. */
  function start(id) {
    var activity = CALENDAR_DATA.activities[id];
    activity.id = id;
    App.activityFlow.setup(flowConfig(id, activity));
  }

  App.calendarActivity = { start: start };
})();
