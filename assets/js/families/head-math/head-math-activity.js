/* ============================================================
   Calculia — Cálculo de cabeza: the questions of its three activity pages (head-math-steps,
   head-math-decompose and head-math-divide). Each page names its mode and calls
   App.headMathActivity.start(mode). The data is in assets/js/families/head-math/head-math-data.js.

   The test is the standard one of the flow (assets/js/engine/activity-flow-options.js, socratic): this
   file makes the operations of a round, their dots and their options. None of the pages has slides:
   'steps' starts at the menu, where the person picks the size of the step, and the other two start
   at the first question.
   ============================================================ */
(function () {
  'use strict';

  var rint = App.utils.rint;
  function t(key, params) { return App.i18n.t(key, params); }

  /* An item is { a, b, sym }, with sym '+' or '−' (steps), '+' (decompose) or '÷' (divide). */
  function itemResult(item) {
    if (item.sym === '÷') return item.a / item.b;
    if (item.sym === '−') return item.a - item.b;
    return item.a + item.b;
  }

  /* Steps of 5 and 10 are drawn and counted in rows instead of one by one. */
  function stepsInRows(mode, item) { return mode === 'steps' && item.b >= 5; }

  /* i18n key suffix for the hint, the explanation and the picture of an item. */
  function keySuffix(mode, item) {
    if (mode === 'decompose') return 'Decompose';
    if (mode === 'divide') return 'Divide';
    return (item.sym === '+' ? 'StepsAdd' : 'StepsSubtract') + (stepsInRows(mode, item) ? 'Row' : '');
  }

  function itemValues(item) {
    var toTen = 10 - item.a;
    return { a: item.a, b: item.b, result: itemResult(item), toTen: toTen, rest: item.b - toTen };
  }

  /* ---- Dots visuals ---- */

  function dotRow(count, color, removed) {
    var row = document.createElement('div');
    row.className = 'dot-row';
    for (var i = 0; i < count; i += 1) {
      var dot = document.createElement('span');
      dot.className = removed ? 'dot dot-removed' : 'dot';
      dot.style.backgroundColor = color;
      row.appendChild(dot);
    }
    return row;
  }

  function sign(character) {
    var span = document.createElement('span');
    span.className = 'visual-sign';
    span.textContent = character;
    return span;
  }

  /* Subtraction: the removed dots stay visible but crossed out, so the
     remaining ones can be counted. */
  function renderSubtractVisual(container, item) {
    var line = document.createElement('div');
    line.className = 'visual-line';
    var row = document.createElement('div');
    row.className = 'dot-row';
    row.appendChild(dotRow(item.a - item.b, HEAD_MATH_DATA.dotColors[0]));
    row.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[1], true));
    line.appendChild(row);
    container.appendChild(line);
  }

  /* Addition: first addend in color 0, second in color 1. */
  function renderAddVisual(container, item, showTotal) {
    var operands = document.createElement('div');
    operands.className = 'visual-line';
    operands.appendChild(dotRow(item.a, HEAD_MATH_DATA.dotColors[0]));
    operands.appendChild(sign('+'));
    operands.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[1]));
    container.appendChild(operands);
    if (!showTotal) return;
    var total = document.createElement('div');
    total.className = 'visual-line';
    total.appendChild(sign('='));
    var combined = document.createElement('div');
    combined.className = 'dot-row';
    combined.appendChild(dotRow(item.a, HEAD_MATH_DATA.dotColors[0]));
    combined.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[1]));
    total.appendChild(combined);
    container.appendChild(total);
  }

  /* Division by 10: the dots are laid out in rows of 10, one color per row,
     so the quotient is simply the number of rows. */
  function renderDivideVisual(container, item) {
    var groups = document.createElement('div');
    groups.className = 'group-stack';
    var rows = item.a / item.b;
    for (var i = 0; i < rows; i += 1) {
      groups.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[i % HEAD_MATH_DATA.dotColors.length]));
    }
    container.appendChild(groups);
  }

  function fullRows(count, chunk, color) {
    var stack = document.createElement('div');
    stack.className = 'group-stack';
    for (var i = 0; i < count / chunk; i += 1) {
      stack.appendChild(dotRow(chunk, color));
    }
    return stack;
  }

  /* Steps of 5/10 (bases are multiples of the step): the base is drawn as
     full rows of the step size, and the added or removed amount is exactly
     one more row in the second color, so counting goes in fives or tens. */
  function renderStepsRowVisual(container, item, showTotal) {
    var line = document.createElement('div');
    line.className = 'visual-line';
    if (item.sym === '−') {
      var stack = fullRows(item.a - item.b, item.b, HEAD_MATH_DATA.dotColors[0]);
      stack.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[1], true));
      line.appendChild(stack);
      container.appendChild(line);
      return;
    }
    line.appendChild(fullRows(item.a, item.b, HEAD_MATH_DATA.dotColors[0]));
    line.appendChild(sign('+'));
    line.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[1]));
    container.appendChild(line);
    if (!showTotal) return;
    var total = document.createElement('div');
    total.className = 'visual-line';
    total.appendChild(sign('='));
    var combined = fullRows(item.a, item.b, HEAD_MATH_DATA.dotColors[0]);
    combined.appendChild(dotRow(item.b, HEAD_MATH_DATA.dotColors[1]));
    total.appendChild(combined);
    container.appendChild(total);
  }

  /* Decompose (make ten first): the second addend is split from the start —
     the part that completes ten in color 1, the rest in color 2. When the
     total is revealed, the ten regroups into a framed row of 10. */
  function renderDecomposeVisual(container, item, showTotal) {
    var values = itemValues(item);
    var line = document.createElement('div');
    line.className = 'visual-line';
    if (showTotal) {
      var ten = document.createElement('div');
      ten.className = 'dot-row ten-frame';
      ten.appendChild(dotRow(item.a, HEAD_MATH_DATA.dotColors[0]));
      ten.appendChild(dotRow(values.toTen, HEAD_MATH_DATA.dotColors[1]));
      line.appendChild(ten);
      line.appendChild(sign('+'));
      line.appendChild(dotRow(values.rest, HEAD_MATH_DATA.dotColors[2]));
    } else {
      line.appendChild(dotRow(item.a, HEAD_MATH_DATA.dotColors[0]));
      line.appendChild(sign('+'));
      line.appendChild(dotRow(values.toTen, HEAD_MATH_DATA.dotColors[1]));
      line.appendChild(dotRow(values.rest, HEAD_MATH_DATA.dotColors[2]));
    }
    container.appendChild(line);
  }

  /* The picture of an item as HTML. With showTotal it also shows the result. */
  function visualHtml(mode, item, showTotal) {
    var container = document.createElement('div');
    if (mode === 'divide') renderDivideVisual(container, item);
    else if (mode === 'decompose') renderDecomposeVisual(container, item, showTotal);
    else if (stepsInRows(mode, item)) renderStepsRowVisual(container, item, showTotal);
    else if (item.sym === '−') renderSubtractVisual(container, item);
    else renderAddVisual(container, item, showTotal);
    return container.innerHTML;
  }

  /* ---- Round generation ---- */

  function stepsRound(step) {
    var items = [];
    var inRows = step >= 5;
    for (var i = 0; i < HEAD_MATH_DATA.perRound; i += 1) {
      var subtract = i % 2 === 1;
      var base;
      if (inRows) base = step * rint(1, HEAD_MATH_DATA.stepMultipleMax);
      else base = subtract ? rint(step, HEAD_MATH_DATA.stepBaseMax) : rint(1, HEAD_MATH_DATA.stepBaseMax);
      items.push({ a: base, b: step, sym: subtract ? '−' : '+' });
    }
    return items;
  }

  function divideRound() {
    var items = [];
    for (var n = 1; n <= HEAD_MATH_DATA.divide.maxQuotient; n += 1) {
      items.push({ a: n * HEAD_MATH_DATA.divide.divisor, b: HEAD_MATH_DATA.divide.divisor, sym: '÷' });
    }
    return App.utils.shuffle(items).slice(0, HEAD_MATH_DATA.perRound);
  }

  function decomposeRound() {
    var pairs = [];
    for (var a = HEAD_MATH_DATA.decompose.aMin; a <= HEAD_MATH_DATA.decompose.aMax; a += 1) {
      for (var b = HEAD_MATH_DATA.decompose.minSum - a; b <= HEAD_MATH_DATA.decompose.bMax; b += 1) {
        pairs.push({ a: a, b: b, sym: '+' });
      }
    }
    return App.utils.shuffle(pairs).slice(0, HEAD_MATH_DATA.perRound);
  }

  /* ---- The questions ---- */

  /* The right answer and two near ones: one step away first, then one or two units away. */
  function answerOptions(mode, item) {
    var correct = itemResult(item);
    var stepSize = 1;
    if (mode === 'divide') stepSize = HEAD_MATH_DATA.divide.divisor;
    else if (stepsInRows(mode, item)) stepSize = item.b;
    var values = [correct];
    [correct - stepSize, correct + stepSize, correct - 1, correct + 1, correct - 2, correct + 2].forEach(function (value) {
      if (values.length < 3 && value >= 0 && values.indexOf(value) === -1) values.push(value);
    });
    return values.map(function (value) { return { html: String(value), correct: value === correct }; });
  }

  function makeQuestion(mode, item) {
    var suffix = keySuffix(mode, item);
    var values = itemValues(item);
    return {
      prompt: item.a + ' ' + item.sym + ' ' + item.b + ' = ?',
      visual: visualHtml(mode, item, false),
      visualAria: t('visual' + suffix, values),
      hint: function (chosen) { return t('hint' + suffix, Object.assign({ elegida: chosen }, values)); },
      explanation: t('explain' + suffix, values),
      solvedVisual: visualHtml(mode, item, true),
      options: answerOptions(mode, item)
    };
  }

  /* The menu of 'steps': one entry per step size. */
  function stepEntries() {
    return HEAD_MATH_DATA.stepLevels.map(function (step) {
      return {
        id: 'step' + step,
        step: step,
        picto: '🔢',
        name: function () { return t('stepLevel', { n: step }); },
        detail: function () { return ''; }
      };
    });
  }

  function start(mode) {
    App.activityFlow.setup({
      toolId: 'head-math',
      test: 'options',
      socratic: true,
      review: 'none',
      testVisualClass: 'visual-card',
      activities: mode === 'steps' ? stepEntries() : undefined,
      buildRound: function (def) {
        if (mode === 'steps') return stepsRound(def.step);
        return mode === 'decompose' ? decomposeRound() : divideRound();
      },
      makeQuestion: function (item) { return makeQuestion(mode, item); }
    });
  }

  App.headMathActivity = { start: start };
})();
