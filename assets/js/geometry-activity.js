/* ============================================================
   Calculia — the shared activity engine of this family.
   Used by the pages of the family. Each page names its activity and calls
   App.geometryActivity.start(id). The data is in geometry-data.js.

   The three-stage flow (assets/js/activity-flow.js) builds the explanation, the real-life
   examples and the test ('options': one question per slide, with the achievement screen).
   The explanation texts are in each page's strings (explain.<id>).
   ============================================================ */
(function () {
  'use strict';

  var $ = App.utils.$;
  var $ = App.utils.$;
  var TOOL_ID = "geometry";
  var plainText = App.utils.plainText;


  /* ---- Nothing that can be worked out is stored ----
     The kind of an angle comes from its degrees, and whether a figure is
     symmetrical from folding it. So the drawing and the right answer cannot
     drift apart: they are computed from the same number. */
  function angleKind(deg) {
    return deg === 90 ? 'right' : (deg < 90 ? 'acute' : 'obtuse');
  }

  /* ---- Data invariants, loud at start-up rather than wrong on screen ---- */
  ['right', 'acute', 'obtuse'].forEach(function (kind) {
    if (!GEOMETRY_DATA.angles.some(function (a) { return angleKind(a.deg) === kind; })) {
      throw new Error('geometry: no angle of kind "' + kind + '"');
    }
  });
  /* Two angles of the same degrees draw exactly the same picture, so one
     after the other reads as a "Siguiente" button that does nothing. */
  GEOMETRY_DATA.angles.forEach(function (a, i) {
    GEOMETRY_DATA.angles.slice(i + 1).forEach(function (b) {
      if (a.deg === b.deg) {
        throw new Error('geometry: "' + a.id + '" and "' + b.id + '" draw the same angle');
      }
    });
  });
  /* ---- Utilities ---- */

  /* The round takes elements from the pool without repeating: the
     activity passes a unique key per round (e.g. '<slug>:<level>:<slot>')
     and App.utils.drawRound refills the bag when it runs out. */

  /* The real name is what the angle is called everywhere else, so it is
     what gets taught — with its plain-words gloss next to it, never
     instead of it. */
  function kindName(kind) { return App.i18n.t('angle.' + kind + '.name'); }
  function kindGloss(kind) { return App.i18n.t('angle.' + kind + '.gloss'); }

  /* ---- The angle ----
     Every angle is drawn with the same faint square-corner guide, the way
     you would hold the corner of a sheet of paper against it. The guide
     is what makes the question answerable by looking; it is identical in
     every question, so it gives nothing away about this one. */
  var VX = 100, VY = 130, RAY = 95;

  function angleSvg(deg) {
    var rad = (deg * Math.PI) / 180;
    var x = VX + RAY * Math.cos(rad);
    var y = VY - RAY * Math.sin(rad);
    return '<svg viewBox="0 0 200 150" width="220" height="165" aria-hidden="true">' +
      /* The corner guide: straight up from the vertex, plus its little
         square, exactly where a right angle would fall. */
      '<line x1="' + VX + '" y1="' + VY + '" x2="' + VX + '" y2="' + (VY - RAY) +
      '" class="angle-guide"/>' +
      '<polyline points="' + VX + ',' + (VY - 26) + ' ' + (VX + 26) + ',' + (VY - 26) +
      ' ' + (VX + 26) + ',' + VY + '" class="angle-guide"/>' +
      '<line x1="' + VX + '" y1="' + VY + '" x2="' + (VX + RAY) + '" y2="' + VY +
      '" class="angle-ray"/>' +
      '<line x1="' + VX + '" y1="' + VY + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) +
      '" class="angle-ray"/>' +
      '<circle cx="' + VX + '" cy="' + VY + '" r="5" class="angle-vertex"/>' +
      '</svg>';
  }

  /* ---- Figures given by their corners ----
     The side lengths are measured off the points, so the tick marks, the
     name and the right answer all come from the same place and cannot
     disagree. */
  function sideLengths(points) {
    return points.map(function (p, i) {
      var q = points[(i + 1) % points.length];
      return Math.sqrt(Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2));
    });
  }

  /* Sides within a whisker of each other count as equal: the drawing is in
     pixels, so exact equality would depend on rounding. */
  function equalGroups(points) {
    var lengths = sideLengths(points);
    var groups = [];
    lengths.forEach(function (len, i) {
      var g = groups.filter(function (x) { return Math.abs(x.len - len) < 1.5; })[0];
      if (g) g.sides.push(i);
      else groups.push({ len: len, sides: [i] });
    });
    return groups;
  }

  function equalSideCount(points) {
    var biggest = 0;
    equalGroups(points).forEach(function (g) {
      if (g.sides.length > 1 && g.sides.length > biggest) biggest = g.sides.length;
    });
    return biggest;
  }

  /* Standard notation: sides with the same marks are the same length, and a
     side on its own gets none. That is what makes the count possible by
     looking instead of measuring. */
  function tickMarks(points) {
    var html = '';
    var groups = equalGroups(points).filter(function (g) { return g.sides.length > 1; });
    groups.forEach(function (g, gi) {
      g.sides.forEach(function (i) {
        var p = points[i];
        var q = points[(i + 1) % points.length];
        var mx = (p[0] + q[0]) / 2;
        var my = (p[1] + q[1]) / 2;
        var len = Math.sqrt(Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2)) || 1;
        /* Along the side, and across it. */
        var ax = (q[0] - p[0]) / len;
        var ay = (q[1] - p[1]) / len;
        for (var t = 0; t <= gi; t++) {
          var off = (t - gi / 2) * 7;
          var cx = mx + ax * off;
          var cy = my + ay * off;
          html += '<line x1="' + (cx - ay * 7).toFixed(1) + '" y1="' + (cy + ax * 7).toFixed(1) +
            '" x2="' + (cx + ay * 7).toFixed(1) + '" y2="' + (cy - ax * 7).toFixed(1) +
            '" class="side-tick"/>';
        }
      });
    });
    return html;
  }

  function figureSvgByPoints(points, marks) {
    return '<svg viewBox="0 0 120 120" width="180" height="180" aria-hidden="true">' +
      '<polygon points="' + points.map(function (p) {
        return p[0] + ',' + p[1];
      }).join(' ') + '" class="figure-shape"/>' +
      (marks ? tickMarks(points) : '') + '</svg>';
  }

  function figureName(id) { return App.i18n.t('figure.' + id + '.name'); }
  function figureGloss(id) { return App.i18n.t('figure.' + id + '.gloss'); }

  /* ---- Degrees ----
     A protractor with a tick every ten degrees and a number every thirty:
     the angle is read off the scale by counting ticks, never estimated.
     Only angles that land on a numbered mark are asked about, so the
     reading is exact. */
  var DEG_STEP = 10;
  var DEG_LABEL = 30;

  function protractorSvg(deg) {
    var arc = 78;
    var body = '';
    for (var t = 0; t <= 180; t += DEG_STEP) {
      var rad = (t * Math.PI) / 180;
      var inner = (t % DEG_LABEL === 0) ? arc - 12 : arc - 6;
      body += '<line x1="' + (VX + inner * Math.cos(rad)).toFixed(1) +
        '" y1="' + (VY - inner * Math.sin(rad)).toFixed(1) +
        '" x2="' + (VX + arc * Math.cos(rad)).toFixed(1) +
        '" y2="' + (VY - arc * Math.sin(rad)).toFixed(1) +
        '" class="deg-tick' + (t % DEG_LABEL === 0 ? ' is-named' : '') + '"/>';
      if (t % DEG_LABEL === 0) {
        body += '<text x="' + (VX + (arc + 11) * Math.cos(rad)).toFixed(1) +
          '" y="' + (VY - (arc + 8) * Math.sin(rad)).toFixed(1) +
          '" class="deg-label">' + t + '</text>';
      }
    }
    var rad2 = (deg * Math.PI) / 180;
    return '<svg viewBox="-6 10 212 132" width="220" height="150" aria-hidden="true">' +
      body +
      '<line x1="' + VX + '" y1="' + VY + '" x2="' + (VX + RAY) + '" y2="' + VY +
      '" class="angle-ray"/>' +
      '<line x1="' + VX + '" y1="' + VY + '" x2="' + (VX + RAY * Math.cos(rad2)).toFixed(1) +
      '" y2="' + (VY - RAY * Math.sin(rad2)).toFixed(1) + '" class="angle-ray"/>' +
      '<circle cx="' + VX + '" cy="' + VY + '" r="5" class="angle-vertex"/>' +
      '</svg>';
  }

  /* What one gap between two hour marks is worth. Not stored: the whole
     turn and the number of marks are, and this comes out of them. */
  function degreesPerMark() { return GEOMETRY_DATA.fullTurn / GEOMETRY_DATA.clockMarks; }

  /* The short way round between two hour marks, in marks. */
  function marksApart(from, to) {
    var d = Math.abs(from - to) % GEOMETRY_DATA.clockMarks;
    return Math.min(d, GEOMETRY_DATA.clockMarks - d);
  }

  function clockSvg(from, to) {
    var cx = 75, cy = 75, r = 58;
    var at = function (mark, len) {
      /* Twelve at the top, going round clockwise, like a real clock. */
      var a = ((mark % GEOMETRY_DATA.clockMarks) / GEOMETRY_DATA.clockMarks) * 2 * Math.PI - Math.PI / 2;
      return [cx + len * Math.cos(a), cy + len * Math.sin(a)];
    };
    var body = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" class="clock-face"/>';
    for (var m = 1; m <= GEOMETRY_DATA.clockMarks; m++) {
      var p = at(m, r - 14);
      body += '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 4).toFixed(1) +
        '" class="clock-num">' + m + '</text>';
      var a = at(m, r - 4), b = at(m, r);
      body += '<line x1="' + a[0].toFixed(1) + '" y1="' + a[1].toFixed(1) +
        '" x2="' + b[0].toFixed(1) + '" y2="' + b[1].toFixed(1) + '" class="clock-tick"/>';
    }
    [from, to].forEach(function (mark) {
      var p = at(mark, r - 22);
      body += '<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) +
        '" y2="' + p[1].toFixed(1) + '" class="clock-hand"/>';
    });
    body += '<circle cx="' + cx + '" cy="' + cy + '" r="4" class="angle-vertex"/>';
    return '<svg viewBox="0 0 150 150" width="180" height="180" aria-hidden="true">' +
      body + '</svg>';
  }

  /* Three distinct numbers, the answer first, then the given confusions.
     `step` is how far apart the padding may be: a question read off a
     scale needs its wrong answers on the scale too. */
  function threeNumbers(correct, candidates, suffix, step) {
    var d = step || 1;
    var seen = {};
    var list = [correct];
    seen[correct] = true;
    candidates.concat([correct + d, correct + 2 * d, correct + 3 * d]).forEach(function (v) {
      if (v > 0 && !seen[v] && list.length < 3) { seen[v] = true; list.push(v); }
    });
    return App.utils.shuffle(list).map(function (v) {
      var text = suffix ? suffix.replace(/\{n\}/g, v) : String(v);
      return { html: text, aria: text, correct: v === correct };
    });
  }

  var GENERATORS = {

    /* The angle in degrees, read off a protractor. The ticks are every ten
       and the numbers every thirty, so it is counted off the scale. */
    measureAngle: function (nv) {
      /* Only angles that land on a numbered mark: one that fell between
         two marks could not be read exactly, only guessed. */
      var angle = App.utils.drawRound(nv.id, GEOMETRY_DATA.angles.filter(function (a) {
        return a.deg % DEG_LABEL === 0;
      }));
      return {
        prompt: App.i18n.t('gen.measureAngle'),
        hint: App.i18n.t('gen.socraticProtractor'),
        visual: '<div class="angle-stage">' + protractorSvg(angle.deg) + '</div>',
        visualAria: App.i18n.t('gen.protractorAria').replace(/\{n\}/g, angle.deg),
        legend: App.i18n.t('gen.protractorHint').replace(/\{step\}/g, DEG_STEP),
        /* Reading the scale from the wrong end is what really goes wrong
           with a protractor, so 180 minus the angle is on offer. Every
           wrong answer lands on a numbered mark too: one that did not
           could be ruled out without reading the scale at all. */
        options: threeNumbers(angle.deg,
          [180 - angle.deg, angle.deg + DEG_LABEL, angle.deg - DEG_LABEL],
          App.i18n.t('gen.degrees'), DEG_LABEL)
      };
    },

    /* The same degrees on a clock face: a whole turn is 360 and the twelve
       marks cut it into equal pieces, so one hour is a piece of it. That is
       the base-sixty system standing where it can be seen. */
    clockAngle: function (nv) {
      var pair = App.utils.drawRound(nv.id, GEOMETRY_DATA.clockPairs);
      var marks = marksApart(pair.from, pair.to);
      var answer = marks * degreesPerMark();
      return {
        prompt: App.i18n.t('gen.clockAngle')
          .replace(/\{a\}/g, pair.from).replace(/\{b\}/g, pair.to),
        hint: App.i18n.t('gen.socraticClock'),
        visual: '<div class="angle-stage">' + clockSvg(pair.from, pair.to) + '</div>',
        visualAria: App.i18n.t('gen.clockAria')
          .replace(/\{a\}/g, pair.from).replace(/\{b\}/g, pair.to),
        legend: App.i18n.t('gen.clockHint')
          .replace(/\{turn\}/g, GEOMETRY_DATA.fullTurn)
          .replace(/\{marks\}/g, GEOMETRY_DATA.clockMarks)
          .replace(/\{each\}/g, degreesPerMark()),
        /* Answering with the hours instead of the degrees, and counting the
           long way round, are the two real confusions. */
        options: threeNumbers(answer,
          [marks, GEOMETRY_DATA.fullTurn - answer, answer + degreesPerMark()],
          App.i18n.t('gen.degrees'))
      };
    },

    /* What kind of angle is it. The guide corner stands in for the sheet
       of paper you would hold against it. */
    angleKind: function (nv) {
      var kinds = nv.against === 'all'
        ? ['right', 'acute', 'obtuse']
        : ['right', nv.against];
      var pool = GEOMETRY_DATA.angles.filter(function (a) {
        return kinds.indexOf(angleKind(a.deg)) !== -1;
      });
      var angle = App.utils.drawRound(nv.id, pool);
      var kind = angleKind(angle.deg);
      return {
        prompt: App.i18n.t('gen.whichAngle'),
        hint: App.i18n.t('gen.socraticAngleKind'),
        visual: '<div class="angle-stage">' + angleSvg(angle.deg) + '</div>',
        visualAria: kindName(kind),
        legend: App.i18n.t('gen.angleHint'),
        options: App.utils.shuffle(kinds.map(function (k) {
          return {
            html: '<span class="act-kind-name">' + kindName(k) + '</span>' +
              '<span class="act-kind-gloss">' + kindGloss(k) + '</span>',
            aria: kindName(k) + ', ' + kindGloss(k),
            correct: k === kind
          };
        })),
        inline: true
      };
    },

    /* How many sides are the same. The marks are on the drawing, so this
       is counting, not remembering. */
    equalSides: function (nv) {
      var all = GEOMETRY_DATA.figuresByName.triangles.concat(GEOMETRY_DATA.figuresByName.quads);
      var fig = App.utils.drawRound(nv.id, all);
      var n = equalSideCount(fig.points);
      /* The three answers a figure can give: all of them, some of them, or
         none. They are always the same three, because that is the whole
         classification. */
      var choices = [fig.points.length, 2, 0];
      if (choices.indexOf(n) === -1) choices[0] = n;
      var seenChoice = {};
      var unique = choices.filter(function (v) {
        if (seenChoice[v]) return false;
        seenChoice[v] = true;
        return true;
      });
      return {
        prompt: App.i18n.t('gen.howManyEqual'),
        hint: App.i18n.t('gen.socraticEqualSides'),
        visual: '<div class="grid-stage">' + figureSvgByPoints(fig.points, true) + '</div>',
        visualAria: App.i18n.t('gen.equalAria').replace(/\{n\}/g, n),
        legend: App.i18n.t('gen.equalHint'),
        options: App.utils.shuffle(unique.map(function (v) {
          return { html: String(v), correct: v === n };
        }))
      };
    },

    /* And now its name, with the plain-words explanation beside it: the
       word is taught, not hidden. */
    nameFigure: function (nv) {
      var pool = GEOMETRY_DATA.figuresByName[nv.group];
      var fig = App.utils.drawRound(nv.id, pool);
      return {
        prompt: App.i18n.t('gen.whichFigure'),
        hint: App.i18n.t('gen.socraticFigureName'),
        visual: '<div class="grid-stage">' + figureSvgByPoints(fig.points, true) + '</div>',
        visualAria: figureName(fig.id),
        legend: App.i18n.t('gen.equalHint'),
        options: App.utils.shuffle(pool.map(function (f) {
          return {
            html: '<span class="act-kind-name">' + figureName(f.id) + '</span>' +
              '<span class="act-kind-gloss">' + figureGloss(f.id) + '</span>',
            aria: figureName(f.id) + ', ' + figureGloss(f.id),
            correct: f.id === fig.id
          };
        })),
        inline: true
      };
    }
  };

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
        for (var i = 0; i < GEOMETRY_DATA.perRound; i += 1) round.push(level);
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

  /* The page names its activity, and the level it practises (its index in the activity's levels).
     Without a level every level of the activity is played. */
  function start(id, levelIndex) {
    var activity = GEOMETRY_DATA.activities[id];
    activity.id = id;
    var levels = levelIndex === undefined ? activity.levels : [activity.levels[levelIndex]];
    App.activityFlow.setup(flowConfig(id, Object.assign({}, activity, { levels: levels })));
  }

  App.geometryActivity = { start: start };
})();
