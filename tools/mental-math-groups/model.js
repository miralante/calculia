/* ============================================================
   Calculia — Contar en grupos: the questions and the drawings as HTML text. Nothing here touches
   the page, so it can be checked on its own. The flow is in app.js.
   Exposes window.App.countInGroups.
   ============================================================ */
(function () {
  'use strict';

  var rint = App.utils.rint;
  var pick = App.utils.pick;
  function t(key, params) { return App.i18n.t(key, params); }

  function groupById(id) {
    return DATA.groups.filter(function (g) { return g.id === id; })[0];
  }

  /* A number with its thousands separator. */
  function format(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, App.utils.thousandsSeparator()); }

  /* "una decena", "3 decenas". */
  function phrase(count, groupId) {
    return t('group.' + groupId + (count === 1 ? 'Name' : 'Label'), { n: count });
  }

  /* ---- Drawings ---- */

  var DIGIT_CLASSES = ['grp-unit', 'grp-ten', 'grp-hundred', 'grp-thousand'];

  /* The digits in the colour of their group, so the eye pairs the digit with its position. */
  function coloredDigits(n) {
    var digits = String(n);
    var html = '';
    for (var i = 0; i < digits.length; i += 1) {
      var position = digits.length - 1 - i;
      if (i > 0 && position % 3 === 2) html += '<span class="pv-digit--sep">' + App.utils.thousandsSeparator() + '</span>';
      html += '<span class="' + DIGIT_CLASSES[position] + '">' + digits[i] + '</span>';
    }
    return '<span class="pv-number">' + html + '</span>';
  }

  function groupLabel(id) { return t('group.' + id + 'Name') + ': ' + format(groupById(id).size); }

  /* One group of the explanation: its name in its colour and how many it holds. */
  function slideHtml(id) {
    var g = groupById(id);
    return '<div class="group-slide"><span class="carousel-name ' + g.cls + '">' + t('group.' + id + 'Name') + '</span>' +
      '<span class="carousel-value">' + format(g.size) + '</span></div>';
  }

  function realHtml(item) {
    var g = groupById(item.group);
    return '<div class="famoso-ejemplo"><span class="famoso-group ' + g.cls + '">' + t('group.' + item.group + 'Name') + '</span>' +
      '<span class="famoso-value"><span class="famoso-equals">=</span>' +
      '<span class="famoso-number">' + format(g.size) + '</span></span></div>';
  }

  /* A worked example, "3 decenas = 3 × 10 = 30". What belongs to the group keeps its colour. */
  function formulaHtml(count, groupId) {
    var g = groupById(groupId);
    return '<div class="rule-example"><span class="ex-phrase ' + g.cls + '">' + phrase(count, groupId) + '</span>' +
      '<span class="ex-op"> = </span><span class="ex-count ' + g.cls + '">' + count + '</span>' +
      '<span class="ex-op"> × </span><span class="ex-size ' + g.cls + '">' + format(g.size) + '</span>' +
      '<span class="ex-op"> = </span><span class="ex-total">' + format(count * g.size) + '</span></div>';
  }

  function rulesHtml(examples) {
    return examples.map(function (ex) { return formulaHtml(ex.count, ex.group); }).join('');
  }

  /* The reminder: what each group is worth, and the two rules with their examples. */
  function reminderHtml() {
    return '<p class="ref-text">' + t('groupsReminderText') + '</p>' +
      '<div class="groups-row">' + DATA.slides.map(function (id) {
        var g = groupById(id);
        return '<div class="group-chip"><span class="group-chip-name ' + g.cls + '">' + t('group.' + id + 'Name') + '</span>' +
          '<span class="group-chip-size">' + format(g.size) + '</span></div>';
      }).join('') + '</div>' +
      '<p class="rule-title">' + t('ruleMultiplyTitle') + '</p>' + rulesHtml(DATA.rules.multiply) +
      '<p class="rule-title">' + t('ruleDozenTitle') + '</p>' + rulesHtml(DATA.rules.dozen);
  }

  /* ---- The questions of a round ---- */

  /* A number with a non-zero digit in one of the positions of the level: the question never lands
     on a 0, which says nothing about its group. */
  function digitEntry(level) {
    var target = groupById(pick(level.positions));
    var digit = rint(1, 9);
    var n = digit * target.size;
    level.positions.forEach(function (id) {
      if (id !== target.id && Math.random() < 0.6) n += rint(0, 9) * groupById(id).size;
    });
    return { mode: level.mode, groupId: target.id, n: n, digit: digit, value: digit * target.size };
  }

  function entryFor(level) {
    if (level.mode === 'digitValue') return digitEntry(level);
    var g = groupById(pick(level.pools));
    var count = rint(1, level.maxCount);
    return { mode: level.mode, groupId: g.id, count: count, size: g.size, n: count * g.size };
  }

  /* Ten questions of the level. The step with no levels of its own mixes those of the others. */
  function roundFor(level) {
    var levels = level ? [level] : DATA.steps.reduce(function (all, step) { return all.concat(step.levels || []); }, []);
    var round = [];
    while (round.length < DATA.perRound) round.push(entryFor(pick(levels)));
    return round;
  }

  function asksGroup(entry) { return entry.mode === 'numberToGroup' || entry.mode === 'numberToDozen'; }

  /* The two wrong answers. They are never invented: each one is another group of the activity, or
     the same group with one more or one less, so the person has met them all. */
  function wrongAnswers(entry, answerOf, correct) {
    var pool = DATA.groups.filter(function (g) { return g.id !== entry.groupId; })
      .map(function (g) { return answerOf(entry.count, g.id); });
    pool.push(answerOf(entry.count + 1, entry.groupId));
    if (entry.count > 1) pool.push(answerOf(entry.count - 1, entry.groupId));
    return firstTwo(pool, correct);
  }

  /* The trap of the digit is the digit itself: the 4 of 400 read as a 4. */
  function wrongValues(entry) {
    return firstTwo([entry.digit, entry.digit * 10, entry.digit * 100], entry.value);
  }

  function firstTwo(pool, correct) {
    return pool.filter(function (v, i) { return v !== correct && pool.indexOf(v) === i; }).slice(0, 2);
  }

  /* The real situation of a question. Only for ONE group: "ten fingers on both hands" is about one
     ten, so next to "6 decenas" it would say something false. */
  function sceneOf(entry) {
    if (entry.count !== 1) return '';
    return t('scene.' + DATA.scenes.filter(function (s) { return s.group === entry.groupId; })[0].id);
  }

  function hintKey(entry) {
    if (entry.mode === 'digitValue') return 'hintDigitValue';
    if (asksGroup(entry)) return 'hintWhichGroup';
    return entry.mode === 'dozenToNumber' ? 'hintDozen' : 'hintHowMany';
  }

  function makeQuestion(entry) {
    var isDigit = entry.mode === 'digitValue';
    var prompt, shown, aria, correct, wrong;
    if (isDigit) {
      prompt = t('qDigitValue', { digit: entry.digit, plural: t('group.' + entry.groupId + 'Plural') });
      shown = coloredDigits(entry.n);
      aria = format(entry.n);
      correct = entry.value;
      wrong = wrongValues(entry);
    } else if (asksGroup(entry)) {
      prompt = t('qWhichGroup');
      aria = shown = format(entry.n);
      correct = phrase(entry.count, entry.groupId);
      wrong = wrongAnswers(entry, phrase, correct);
    } else {
      prompt = t('qHowMany');
      aria = shown = phrase(entry.count, entry.groupId);
      correct = entry.n;
      wrong = wrongAnswers(entry, function (count, id) { return count * groupById(id).size; }, correct);
    }
    var scene = sceneOf(entry);
    function text(value) { return typeof value === 'number' ? format(value) : value; }
    return {
      prompt: prompt,
      visual: '<div class="quiz-card"><div class="quiz-shown' + (isDigit ? '' : ' quiz-shown--phrase') + '">' + shown + '</div>' +
        (scene ? '<p class="context-text">' + scene + '</p>' : '') + '</div>',
      visualAria: aria + (scene ? '. ' + scene : ''),
      hint: function (chosen) { return t(hintKey(entry), { elegida: chosen }); },
      explanation: text(correct) + '.',
      options: [correct].concat(wrong).map(function (value) {
        return { html: text(value), correct: value === correct };
      })
    };
  }

  App.countInGroups = {
    groupLabel: groupLabel,
    slideHtml: slideHtml,
    realHtml: realHtml,
    reminderHtml: reminderHtml,
    roundFor: roundFor,
    makeQuestion: makeQuestion
  };
})();
