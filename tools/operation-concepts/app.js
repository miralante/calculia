/* ============================================================
   Calculia — Operaciones
   Four operations (+ − × ÷), one activity per operation in the menu. Each
   one follows the three stages of the shared flow (assets/js/activity-flow.js):
   1. slides with a drawing, 2. real-life examples, 3. the test, one question at
   a time. The menu, the stages and the closing screen are the engine's; this
   file has the drawings, the questions and the operation-specific parts.
   The drawings count things with small icons (dots of sweets, bags,
   boxes). The numbers in the test are small on purpose: this activity
   is about what an operation means, not about calculating fast.
   Texts are in strings.<locale>.js, the structure in data.js.
   ============================================================ */
(function () {
  'use strict';

  function t(key) { return App.i18n.t(key); }
  var fill = App.utils.fill;
  var rint = App.utils.rint;

  var pickQueue = [];      // the «¿qué operación usarías?» stories of this round, not yet asked
  /* One slice of a pizza: a 60° wedge with its tip at the centre, crust along the outer arc, and pepperoni. */
  var SLICE = '<svg class="ops-slice" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
    '<path d="M20 20 L11 4.4 A18 18 0 0 1 29 4.4 Z" fill="#f4c04a" stroke="#c98a2b" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M11 4.4 A18 18 0 0 1 29 4.4" fill="none" stroke="#b8741a" stroke-width="4" stroke-linecap="round"/>' +
    '<circle cx="20" cy="10" r="2" fill="#d9452b"/><circle cx="19.5" cy="15" r="1.5" fill="#d9452b"/>' +
    '</svg>';

  function opEntry(id) {
    for (var i = 0; i < DATA.ops.length; i += 1) if (DATA.ops[i].id === id) return DATA.ops[i];
    return null;
  }

  /* The objects a question is drawn with. Each question picks one (two different ones for a sum), so the
     pictures change too, not only the numbers. Every item of one question is the same object, so it can be counted. */
  var ITEM_ICONS = ['🍎', '🍊', '🍇', '🍓', '🍪', '🍬', '🍭', '🌼', '🥚', '🍕', '🔋', '🎈', '⭐', '📖', '🚲', '🧃'];
  function pickIcon() { return ITEM_ICONS[rint(0, ITEM_ICONS.length - 1)]; }
  function pickTwoIcons() {
    var first = pickIcon(), second = pickIcon();
    while (second === first) second = pickIcon();
    return [first, second];
  }

  /* ---- Drawings -------------------------------------------------------
     Each drawing is HTML made of small icons. `cross` marks the last
     items as taken away; `empty` leaves the last ones as empty spaces. */
  function items(count, icon, opts) {
    var o = opts || {};
    var html = '';
    for (var i = 0; i < count; i += 1) {
      var cls = 'ops-item';
      if (o.cross && i >= count - o.cross) cls += ' ops-cross';
      if (o.alt) cls += ' ops-alt';
      if (o.empty && i >= count - o.empty) cls = 'ops-item ops-empty';
      /* `from` numbers the items on from that value: the first one carries it, the rest count on. */
      var num = o.from === undefined ? '' : '<b class="ops-num">' + (o.from + i) + '</b>';
      html += '<span class="' + cls + '" aria-hidden="true">' + (o.empty && i >= count - o.empty ? '' : icon) + num + '</span>';
    }
    return html;
  }
  function row(count, icon, opts) { return '<div class="ops-row">' + items(count, icon, opts) + '</div>'; }
  function sign(s) { return '<span class="ops-sign" aria-hidden="true">' + s + '</span>'; }

  /* Two groups and their sum (or their total). The second group has its own
     icon (another colour of the same fruit) so the two groups read apart. */
  function joinHtml(a, b, icon, showTotal, iconB, alt) {
    var second = iconB || icon;
    var html = '<div class="ops-line">' + row(a, icon) + sign('+') + row(b, second, { alt: alt });
    if (showTotal) html += sign('=') + '<div class="ops-row">' + items(a, icon) + items(b, second, { alt: alt }) + '</div>';
    return html + '</div>';
  }
  /* The same sum twice: first the groups in one order, then in the other, each with a total.
     Both colours show, so the swapped sum reads as the same total, not a new one. */
  function swapHtml(a, b, icon, iconB) {
    return '<div class="ops-divide">' + joinHtml(a, b, icon, true, iconB) + joinHtml(b, a, iconB, true, icon) + '</div>';
  }
  /* `n` items, the last `take` crossed out, counting from the right. `showResult` adds the items left, after «=». */
  function takeHtml(n, take, icon, showResult) {
    var html = '<div class="ops-line">' + row(n, icon, { cross: take });
    if (showResult) html += sign('=') + row(n - take, icon);
    return html + '</div>';
  }
  /* `need` places, `have` of them filled. */
  function gapHtml(need, have, icon) {
    var html = '';
    for (var i = 0; i < need; i += 1) {
      html += i < have
        ? '<span class="ops-item" aria-hidden="true">' + icon + '</span>'
        : '<span class="ops-item ops-empty" aria-hidden="true"></span>';
    }
    return '<div class="ops-line"><div class="ops-row">' + html + '</div></div>';
  }
  /* The balls of a numbered division drawing: one colour per package, in order. */
  var PACKAGE_BALLS = ['🔴', '🔵', '🟢', '🟡'];
  /* The grouping game's balls: one of these colours per group (data-group 1…4, then the colours repeat). */
  var PACK_COLOURS = 4;
  /* `groups` framed boxes of `each` items: each box is one group that repeats. */
  function groupsHtml(groups, each, icon, sumText, alt, numbered) {
    var html = '<div class="ops-group-stack">';
    for (var g = 0; g < groups; g += 1) {
      html += '<div class="ops-group-box">' + row(each, icon, { alt: alt && g % 2 === 1, from: numbered ? g * each + 1 : undefined }) + '</div>';
    }
    html += '</div>';
    if (sumText) html += '<p class="ops-expr">' + sumText + '</p>';
    return html;
  }
  /* A small drawing of `g` groups of `e`, side by side, for an answer button: the groups read as one picture, and the button stays short. */
  function optionGroupsHtml(g, e, icon) {
    var html = '<span class="ops-mini" aria-hidden="true">';
    for (var k = 0; k < g; k += 1) html += '<span class="ops-mini-group">' + items(e, icon) + '</span>';
    return html + '</span>';
  }
  /* The same groups as groupsHtml, each item numbered, so the count reads 1 … total. */
  function numberedGroupsHtml(groups, each, icon) {
    var html = '<div class="ops-group-stack">';
    for (var g = 0; g < groups; g += 1) html += '<div class="ops-group-box">' + row(each, icon, { from: g * each + 1 }) + '</div>';
    return html + '</div>';
  }
  /* The same total in two arrangements side by side: `a` groups of `b`, then `b` groups of `a`.
     Both are numbered, so the count to the same total can be seen. */
  function swapGroupsHtml(a, b, icon) {
    return '<div class="ops-compare">' +
      '<div class="ops-compare-side">' + numberedGroupsHtml(a, b, icon) + '<p class="ops-expr">' + a + ' × ' + b + '</p></div>' +
      '<div class="ops-compare-side">' + numberedGroupsHtml(b, a, icon) + '<p class="ops-expr">' + b + ' × ' + a + '</p></div>' +
      '</div>';
  }
  /* All items in one row, to be shared out by counting. */
  function flatHtml(total, icon) {
    return '<div class="ops-line">' + row(total, icon) + '</div>';
  }
  /* `total` items in rows of `size`: each full row is a framed group. `caption`, if given, names the groups. */
  function packHtml(total, size, icon, caption) {
    var html = '<div class="ops-group-stack">';
    for (var g = 0; g < Math.floor(total / size); g += 1) html += '<div class="ops-group-box">' + row(size, icon) + '</div>';
    if (total % size) html += '<div class="ops-row ops-left-row">' + items(total % size, icon, {}).replace(/ops-item/g, 'ops-item ops-left') + '</div>';
    html += '</div>';
    if (caption) html += '<p class="ops-expr">' + caption + '</p>';
    return html;
  }
  /* Like packHtml, but the leftover row is drawn apart so it reads as «sobra». */
  function restHtml(total, size, icon) { return packHtml(total, size, icon); }
  /* The name of group `n` in a drawing: «Amigo n», «Paquete n», «Estante n» or «Caja n», in the same auxiliary style. */
  function groupTag(key, n) {
    return '<span class="ops-tag">' + fill(t('ui.' + key), { n: n }) + '</span>';
  }
  /* The deal drawing: a pool of pieces, empty groups, and the buttons. «Repartir» moves the next piece into the
     next group, in turn, so the sharing is seen happening. The result line shows once the pool is empty. */
  /* `ball`: the pieces are numbered balls (the frame beside the division slides), not slices. */
  /* A game's check (design §3.5): one question, its answers in a random order, one of them right. A right answer shows
     ✓ and opens the game's result; a wrong one shows ✗ and closes (no penalty). Hidden until the game has been played. */
  function checkHtml(question, choices) {
    var buttons = App.utils.shuffle(choices).map(function (c) {
      return '<button type="button" class="btn btn-secondary ops-check-option" data-check-option="' + (c.ok ? '1' : '0') + '">' +
        c.label + '</button>';
    });
    return '<div class="ops-check" hidden><p class="ops-story ops-check-q">' + question + '</p>' +
      '<div class="ops-check-options">' + buttons.join('') + '</div>' +
      '<p class="ops-check-msg" aria-live="polite"></p></div>';
  }
  /* Numeric answers: the right number, then up to two others from `candidates` (zero or more, distinct). */
  function numberChoices(correct, candidates) {
    var values = [correct];
    candidates.forEach(function (v) { if (v >= 0 && values.indexOf(v) === -1 && values.length < 3) values.push(v); });
    return values.map(function (v) { return { label: String(v), ok: v === correct }; });
  }
  function dealInner(total, groups, result, ball) {
    var pieces = '';
    for (var i = 0; i < total; i += 1) {
      pieces += ball
        ? '<span class="ops-deal-piece ops-deal-ball" role="button" tabindex="0"><b>' + (i + 1) + '</b></span>'
        : '<span class="ops-deal-piece" role="button" tabindex="0">' + SLICE + '<b class="ops-num">' + (i + 1) + '</b></span>';
    }
    var boxes = '';
    for (var g = 0; g < groups; g += 1) {
      boxes += '<div class="ops-deal-slot">' + groupTag('friend', g + 1) +
        '<div class="ops-group-box ops-empty-box ops-deal-group"></div></div>';
    }
    /* «Repartir» is there from the start. «Empezar de nuevo» appears after the first deal. */
    return '<div class="ops-deal-pool">' + pieces + '</div>' +
      '<div class="ops-row ops-deal-groups">' + boxes + '</div>' +
      '<p class="ops-expr ops-deal-result" hidden>' + result + '</p>' +
      checkHtml(t('ui.checkDealQ'), numberChoices(total / groups, [total / groups + 1, total / groups - 1, total / groups + 2])) +
      '<div class="ops-deal-actions">' +
      '<button type="button" class="btn btn-secondary" data-deal="one">' + t('ui.deal') + '</button>' +
      '<button type="button" class="btn btn-secondary" data-deal="reset" hidden>' + t('ui.dealReset') + '</button>' +
      '</div>';
  }
  function dealHtml(total, groups, ball) {
    var result = fill(t('ui.dealResult'), { T: total, g: groups, e: total / groups });
    return '<div class="ops-deal" data-total="' + total + '" data-groups="' + groups + '" data-ball="' + (ball ? '1' : '0') +
      '" data-result="' + result + '">' + dealInner(total, groups, result, ball) + '</div>';
  }
  /* Up to three digits after the decimal point of r ÷ d: 1 ÷ 2 gives 5, 1 ÷ 3 gives 333… (the dots mean the digits go on). */
  function digitsOf(r, d) {
    var out = '';
    var rest = r;
    for (var i = 0; i < 3 && rest; i += 1) {
      rest *= 10;
      out += Math.floor(rest / d);
      rest %= d;
    }
    return rest ? out + '…' : out;
  }
  /* What a calculator shows for total ÷ size, with the locale's decimal sign: 7 ÷ 3 gives 2,333… */
  function valueText(total, size) {
    var r = total % size;
    return r ? Math.floor(total / size) + t('ui.decimalSep') + digitsOf(r, size) : String(total / size);
  }
  /* The same answer for the drawing, with its whole part marked. */
  function calcValueHtml(total, size) {
    var r = total % size;
    return '<b class="ops-int">' + Math.floor(total / size) + '</b>' + (r ? t('ui.decimalSep') + digitsOf(r, size) : '');
  }
  /* The calculator's line under the grouping drawing, shown once the groups are made: the whole part, and the decimal
     part as a part of one pack. Hidden until then. */
  function calcLineHtml(total, size) {
    var r = total % size;
    return '<p class="ops-expr ops-calc" hidden>' + fill(t('ui.calcValue'), { T: total, e: size, v: calcValueHtml(total, size) }) + '</p>' +
      '<p class="ops-story ops-calc-parts" hidden>' + fill(t('ui.calcWhole'), { q: Math.floor(total / size) }) +
      (r ? ' ' + fill(t('ui.calcDecimal'), { dec: '0' + t('ui.decimalSep') + digitsOf(r, size), r: r, e: size }) : '') + '</p>';
  }
  /* The relation between the two operations, once the groups are made: the same balls as a multiplication. */
  function relationLineHtml(total, size) {
    return '<p class="ops-expr ops-calc" hidden>' +
      fill(t('ui.relationLine'), { g: Math.floor(total / size), e: size, T: total }) + '</p>';
  }
  /* The grouping drawing: `total` numbered balls and one empty box per group of `size`. The instruction names the
     task. Each press of «Agrupar» moves the next `size` balls into the next empty box. `calc`: false, true (the
     calculator's answer) or 'relation' (the multiplication that goes back). */
  function frameGroupsInner(total, size, result, calc) {
    var groups = Math.floor(total / size);
    var pieces = '';
    for (var i = 0; i < total; i += 1) {
      pieces += '<span class="ops-deal-piece ops-deal-ball"><b>' + (i + 1) + '</b></span>';
    }
    var boxes = '';
    for (var g = 0; g < groups; g += 1) {
      boxes += '<div class="ops-deal-slot">' + groupTag('packGroup', g + 1) +
        '<div class="ops-group-box ops-empty-box ops-deal-group"></div></div>';
    }
    return '<p class="ops-story ops-pack-instruction">' + fill(t('ui.packInstruction'), { g: groups, e: size }) + '</p>' +
      '<div class="ops-pack-pool">' + pieces + '</div>' +
      '<div class="ops-row ops-deal-groups">' + boxes + '</div>' +
      '<p class="ops-expr ops-deal-result" hidden>' + result + '</p>' +
      (calc === 'relation' ? relationLineHtml(total, size) : (calc ? calcLineHtml(total, size) : '')) +
      checkHtml(t('ui.checkPackQ'), numberChoices(Math.floor(total / size), [Math.floor(total / size) + 1, Math.floor(total / size) - 1, Math.floor(total / size) + 2])) +
      '<div class="ops-deal-actions">' +
      '<button type="button" class="btn btn-secondary" data-pack="one">' + t('ui.packOne') + '</button>' +
      '<button type="button" class="btn btn-secondary" data-pack="reset" style="visibility:hidden">' + t('ui.dealReset') + '</button>' +
      '</div>';
  }
  /* `calc`: under the result, once the groups are made, the calculator's answer (true) or the multiplication (`relation`). */
  function frameGroupsHtml(total, size, calc) {
    var rest = total % size;
    var result = fill(t(rest ? 'ui.packResultLeft' : 'ui.packResult'),
      { T: total, e: size, g: Math.floor(total / size), r: rest });
    var attr = calc === 'relation' ? 'r' : (calc ? '1' : '0');
    return '<div class="ops-pack" data-total="' + total + '" data-size="' + size + '" data-calc="' + attr +
      '" data-result="' + result + '">' + frameGroupsInner(total, size, result, calc) + '</div>';
  }
  /* The data-calc of a grouping drawing, read back: 'r' the relation, '1' the calculator, '0' none. */
  function calcOf(attr) { return attr === 'r' ? 'relation' : attr === '1'; }

  /* The repeat game (multiplication, the first slide): a pack of `size` items on the left. «Repetir» copies it into the
     next empty box on the right, `times` times. Once every copy is made, the sum and the product show. */
  function repeatFrameInner(size, times, icon) {
    var args = { g: times, e: size, T: size * times, sum: new Array(times).fill(String(size)).join(' + ') };
    var slots = '';
    for (var g = 0; g < times; g += 1) slots += '<div class="ops-repeat-slot ops-empty-box"></div>';
    return '<p class="ops-story ops-pack-instruction">' + fill(t('ui.repeatInstruction'), args) + '</p>' +
      '<div class="ops-repeat-row">' +
        '<div class="ops-repeat-pack"><div class="ops-group-box">' + row(size, icon) + '</div>' +
        '<button type="button" class="btn btn-secondary" data-repeat="one">' + t('ui.repeatOne') + '</button></div>' +
        '<div class="ops-repeat-copies">' + slots + '</div>' +
      '</div>' +
      '<div class="ops-repeat-result" aria-live="polite">' +
        '<p class="ops-expr" hidden>' + fill(t('ui.repeatSum'), args) + '</p>' +
        '<p class="ops-story" hidden>' + fill(t('ui.repeatSay'), args) + '</p>' +
        '<p class="ops-expr" hidden>' + fill(t('ui.repeatProduct'), args) + '</p>' +
      '</div>' +
      '<div class="ops-deal-actions"><button type="button" class="btn btn-secondary" data-repeat="reset" style="visibility:hidden">' + t('ui.dealReset') + '</button></div>';
  }
  function repeatFrameHtml(size, times, icon) {
    return '<div class="ops-repeat" data-size="' + size + '" data-times="' + times + '" data-icon="' + icon + '">' +
      repeatFrameInner(size, times, icon) + '</div>';
  }
  /* «Repetir» fills the next empty box with a copy of the pack. The last copy shows the sum and the product,
     and «Repetir» goes away. «Empezar de nuevo» rebuilds the game. */
  function repeatOne(box) {
    var slot = box.querySelector('.ops-repeat-slot.ops-empty-box');
    if (!slot) return;
    slot.classList.remove('ops-empty-box');
    slot.appendChild(box.querySelector('.ops-repeat-pack .ops-group-box').cloneNode(true));
    if (box.querySelector('.ops-repeat-slot.ops-empty-box')) return;
    box.querySelectorAll('.ops-repeat-result > *').forEach(function (line) { line.hidden = false; });
    box.querySelector('[data-repeat="one"]').style.visibility = 'hidden';
    box.querySelector('[data-repeat="reset"]').style.visibility = 'visible';
  }
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    var button = target ? target.closest('[data-repeat]') : null;
    if (!button) return;
    var box = button.closest('.ops-repeat');
    if (button.getAttribute('data-repeat') === 'reset') {
      box.innerHTML = repeatFrameInner(parseInt(box.getAttribute('data-size'), 10),
        parseInt(box.getAttribute('data-times'), 10), box.getAttribute('data-icon'));
      return;
    }
    repeatOne(box);
  });
  /* The names game, shared by the division's parts and the factorial's parts: a line of numbers, an empty place under
     each one, and the names to put in them. `keys` is the list of places; `label(key)` is the name's text; `done` is
     the line that shows when every name is in its place. The names are offered in the reverse order of `keys`, so they
     are not already in place. Tap a name, then the place it goes (or drag it). A wrong place shakes and the name stays free. */
  function namesGameInner(line, keys, label, done) {
    var chips = '';
    keys.slice().reverse().forEach(function (key) {
      chips += '<button type="button" class="btn btn-secondary ops-name-chip" data-name="' + key + '">' + label(key) + '</button>';
    });
    return '<p class="ops-story ops-names-msg" aria-live="polite">' + t('ui.namesPick') + '</p>' +
      line +
      '<div class="ops-row ops-names-chips">' + chips + '</div>' +
      '<p class="ops-expr ops-names-done" hidden>' + done + '</p>' +
      '<div class="ops-deal-actions"><button type="button" class="btn btn-secondary" data-names="reset" style="visibility:hidden">' +
      t('ui.dealReset') + '</button></div>';
  }
  /* The names game beside the first division slide: the four names to put under the numbers of a division. */
  function namesFrameInner(total, size) {
    var quotient = Math.floor(total / size), rest = total % size;
    var nums = { dividend: total, divisor: size, quotient: quotient, rest: rest };
    var keys = rest ? ['dividend', 'divisor', 'quotient', 'rest'] : ['dividend', 'divisor', 'quotient'];
    var slot = function (key) {
      return '<div class="div-part"><span class="div-num">' + nums[key] + '</span>' +
        '<span class="ops-name-slot" data-slot="' + key + '"></span></div>';
    };
    var line = '<div class="div-names">' + slot('dividend') + sign('÷') + slot('divisor') + sign('=') + slot('quotient');
    if (rest) line += sign(t('ops.div.names.leftOver')) + slot('rest');
    line += '</div>';
    return namesGameInner(line, keys, function (key) { return t('ops.div.names.' + key); }, t('ui.namesDone'));
  }
  function namesFrameHtml(total, size) {
    return '<div class="ops-names" data-total="' + total + '" data-size="' + size + '">' + namesFrameInner(total, size) + '</div>';
  }
  /* The names game of the factorial's last slide: the number, the sign and the result
     of n! = n!, each with its place. The reset rebuilds the same box, so it is told
     apart from the division's by `data-game`. */
  function facNamesInner(n) {
    var line = facAnatomyHtml(n, true);
    return namesGameInner(line, ['number', 'sign', 'result'],
      function (key) { return t('ops.fac.names.' + key); }, t('ui.factNamesDone'));
  }
  function facNamesFrameHtml(n) {
    return '<div class="ops-names" data-game="fac" data-total="' + n + '">' + facNamesInner(n) + '</div>';
  }
  /* The inner markup of a names game box, rebuilt by its reset button. */
  function namesInnerOf(box) {
    if (box.getAttribute('data-game') === 'fac') return facNamesInner(parseInt(box.getAttribute('data-total'), 10));
    return namesFrameInner(parseInt(box.getAttribute('data-total'), 10), parseInt(box.getAttribute('data-size'), 10));
  }
  /* The apples of the addition games: red for the first group, green for the second. */
  var APPLE_RED = '🍎';
  var APPLE_GREEN = '🍏';
  function applesHtml(icon, count) {
    var html = '';
    for (var i = 0; i < count; i += 1) html += '<span class="ops-item ops-apple" aria-hidden="true">' + icon + '</span>';
    return html;
  }
  /* The join game beside the first addition slide: two groups of apples. «Juntar» shows the joined group below the sum;
     the sum stays where it is. */
  function joinFrameInner(a, b) {
    return '<p class="ops-story ops-pack-instruction">' + t('ui.joinInstruction') + '</p>' +
      '<div class="ops-join-groups">' +
      '<div class="ops-group-box ops-join-a ops-deal-group">' + applesHtml(APPLE_RED, a) + '</div>' +
      sign('+') +
      '<div class="ops-group-box ops-join-b ops-deal-group">' + applesHtml(APPLE_GREEN, b) + '</div>' +
      '</div>' +
      '<div class="ops-join-total" hidden>' + sign('=') +
      '<div class="ops-group-box ops-join-all ops-deal-group">' + applesHtml(APPLE_RED, a) + applesHtml(APPLE_GREEN, b) + '</div>' +
      '</div>' +
      '<p class="ops-expr ops-deal-result" hidden>' + fill(t('ui.joinResult'), { a: a, b: b, T: a + b }) + '</p>' +
      checkHtml(fill(t('ui.checkJoinQ'), { a: a, b: b }), numberChoices(a + b, [a + b + 1, a + b - 1, a + b + 2])) +
      '<div class="ops-deal-actions">' +
      '<button type="button" class="btn btn-secondary" data-join="one">' + t('ui.joinOne') + '</button>' +
      '<button type="button" class="btn btn-secondary" data-join="reset" style="visibility:hidden">' + t('ui.dealReset') + '</button>' +
      '</div>';
  }
  function joinFrameHtml(a, b) {
    return '<div class="ops-join" data-a="' + a + '" data-b="' + b + '">' + joinFrameInner(a, b) + '</div>';
  }
  /* `count` numbered balls, from 1. */
  function ballsHtml(count) {
    var html = '';
    for (var i = 0; i < count; i += 1) html += '<span class="ops-deal-piece ops-deal-ball"><b>' + (i + 1) + '</b></span>';
    return html;
  }
  /* `count` coins for the money take game: each one is a piece the cross can mark, like a ball. */
  function coinsHtml(count) {
    var html = '';
    for (var i = 0; i < count; i += 1) {
      html += '<span class="ops-deal-piece ops-take-coin"><span class="ops-coin" aria-hidden="true">' + t('ui.coin') + '</span></span>';
    }
    return html;
  }
  /* The take game beside the first subtraction slide: n balls (or coins, for a money slide), and «Quitar» crosses out
     the taken ones. Below, the ones left, as the sum shows them. */
  function takeFrameInner(n, take, coin) {
    var pieces = coin ? coinsHtml : ballsHtml;
    return '<p class="ops-story ops-pack-instruction">' + fill(t('ui.takeInstruction'), { t: take }) + '</p>' +
      '<div class="ops-pack-pool">' + pieces(n) + '</div>' +
      '<div class="ops-take-rest" hidden>' + sign('=') + '<div class="ops-take-left">' + pieces(n - take) + '</div></div>' +
      '<p class="ops-expr ops-deal-result" hidden>' + fill(t('ui.takeResult'), { n: n, t: take, r: n - take }) + '</p>' +
      checkHtml(fill(t('ui.checkTakeQ'), { n: n, t: take }), numberChoices(n - take, [n - take + 1, n - take - 1, n - take + 2])) +
      '<div class="ops-deal-actions">' +
      '<button type="button" class="btn btn-secondary" data-take="one">' + t('ui.takeOne') + '</button>' +
      '<button type="button" class="btn btn-secondary" data-take="reset" style="visibility:hidden">' + t('ui.dealReset') + '</button>' +
      '</div>';
  }
  function takeFrameHtml(n, take, coin) {
    return '<div class="ops-take" data-n="' + n + '" data-remove="' + take + '" data-coin="' + (coin ? '1' : '0') + '">' +
      takeFrameInner(n, take, coin) + '</div>';
  }
  /* One item of the fill game. `kind` is 'have' (already there) or 'add' (coming in). `place` is 'group' (the small
     items in the groups above) or 'hole' (the big slot of the row below). Addition: apples. Subtraction: coins. */
  function fillItemHtml(mode, kind, place) {
    if (mode === 'sub') {
      return place === 'hole'
        ? '<span class="ops-fill-coin"><span class="ops-coin" aria-hidden="true">' + t('ui.coin') + '</span></span>'
        : '<span class="ops-coin" aria-hidden="true">' + t('ui.coin') + '</span>';
    }
    var icon = kind === 'have' ? APPLE_RED : APPLE_GREEN;
    return place === 'hole'
      ? '<span class="ops-fill-apple" aria-hidden="true">' + icon + '</span>'
      : '<span class="ops-item ops-apple" aria-hidden="true">' + icon + '</span>';
  }
  /* The fill game: `need` places, `have` of them filled. Above: the group already there, a plus, and the items to
     bring in. Below: the places. «Añadir» fills the next empty place with one of the items above; the items above stay. */
  function fillFrameInner(need, have, mode) {
    var sub = mode === 'sub';
    var group = function (count, kind) {
      var html = '';
      for (var i = 0; i < count; i += 1) html += fillItemHtml(mode, kind, 'group');
      return html;
    };
    var holes = '';
    for (var h = 0; h < need; h += 1) {
      holes += h < have ? fillItemHtml(mode, 'have', 'hole') : '<span class="ops-fill-empty" aria-hidden="true"></span>';
    }
    var values = { n: need, h: have, m: need - have };
    return '<p class="ops-story ops-pack-instruction">' + fill(t(sub ? 'ui.fillInstructionSub' : 'ui.fillInstructionAdd'), values) + '</p>' +
      '<div class="ops-join-groups">' +
      '<div class="ops-group-box ops-deal-group">' + group(have, 'have') + '</div>' +
      sign('+') +
      '<div class="ops-group-box ops-deal-group ops-fill-from">' + group(need - have, 'add') + '</div>' +
      '</div>' +
      '<div class="ops-row ops-fill-row">' + holes + '</div>' +
      /* The count of what is missing is the question's answer, so it stays out of sight until the question is answered. */
      '<p class="ops-story ops-fill-left" hidden>' + fill(t(sub ? 'ui.fillLeftSub' : 'ui.fillLeftAdd'), values) + '</p>' +
      '<p class="ops-expr ops-deal-result" hidden>' + fill(t(sub ? 'ui.fillResultSub' : 'ui.fillResultAdd'), values) + '</p>' +
      checkHtml(fill(t(sub ? 'ui.checkFillSubQ' : 'ui.checkFillAddQ'), { n: need }), numberChoices(need - have, [need - have + 1, need - have - 1, need - have + 2])) +
      '<div class="ops-deal-actions">' +
      '<button type="button" class="btn btn-secondary" data-fill="one">' + t(sub ? 'ui.fillOneSub' : 'ui.fillOneAdd') + '</button>' +
      '<button type="button" class="btn btn-secondary" data-fill="reset" style="visibility:hidden">' + t('ui.dealReset') + '</button>' +
      '</div>';
  }
  function fillFrameHtml(need, have, mode) {
    return '<div class="ops-fill" data-need="' + need + '" data-have="' + have + '" data-mode="' + mode + '">' +
      fillFrameInner(need, have, mode) + '</div>';
  }
  /* The swap game: two groups side by side. «Cambiar el orden» shows the same two groups swapped, below, with the
     sum; the first line stays where it is. */
  function swapFrameInner(a, b) {
    var boxA = '<div class="ops-group-box ops-deal-group ops-swap-box">' + applesHtml(APPLE_RED, a) + '</div>';
    var boxB = '<div class="ops-group-box ops-deal-group ops-swap-box">' + applesHtml(APPLE_GREEN, b) + '</div>';
    return '<p class="ops-story ops-pack-instruction">' + t('ui.swapInstruction') + '</p>' +
      '<div class="ops-swap-row">' + boxA + sign('+') + boxB + '</div>' +
      '<div class="ops-swap-total" hidden>' + sign('=') + '<div class="ops-swap-row">' + boxB + sign('+') + boxA + '</div></div>' +
      '<p class="ops-expr ops-deal-result" hidden>' + fill(t('ui.swapResult'), { a: a, b: b, T: a + b }) + '</p>' +
      checkHtml(t('ui.checkSwapQ'), [{ label: t('ui.checkYes'), ok: false }, { label: t('ui.checkNo'), ok: true }]) +
      '<div class="ops-deal-actions">' +
      '<button type="button" class="btn btn-secondary" data-swap="one">' + t('ui.swapOne') + '</button>' +
      '<button type="button" class="btn btn-secondary" data-swap="reset" style="visibility:hidden">' + t('ui.dealReset') + '</button>' +
      '</div>';
  }
  function swapFrameHtml(a, b) {
    return '<div class="ops-swap" data-a="' + a + '" data-b="' + b + '">' + swapFrameInner(a, b) + '</div>';
  }
  /* The game under the explanation: a slide with a `frame` spec shows its game below it, full width. */
  function gameHtml(slide) {
    var f = slide && slide.frame;
    if (!f) return null;
    if (f.kind === 'deal') return dealHtml(f.total, f.groups, f.balls);
    if (f.kind === 'pack') return frameGroupsHtml(f.total, f.size, f.calc || false);
    if (f.kind === 'repeat') return repeatFrameHtml(f.size, f.times, f.icon);
    if (f.kind === 'names') return namesFrameHtml(f.total, f.size);
    if (f.kind === 'powerNames') return powerNamesFrameHtml(f.base, f.exp);
    if (f.kind === 'facNames') return facNamesFrameHtml(f.n);
    if (f.kind === 'join') return joinFrameHtml(f.a, f.b);
    if (f.kind === 'take') return takeFrameHtml(f.n, f.take, f.coin);
    if (f.kind === 'fill') return fillFrameHtml(f.need, f.have, f.mode);
    if (f.kind === 'swap') return swapFrameHtml(f.a, f.b);
    return null;
  }
  /* The names game of the last power slide: the three names to put in their place
     around 4³ = 64. Tap a name, then the place it goes (the same game as the names
     of the division: a wrong place shakes and the name stays free). */
  function powerNamesFrameHtml(base, exp) {
    var chips = '';
    ['base', 'exp', 'pow'].forEach(function (key) {
      chips += '<button type="button" class="btn btn-secondary power-chip" data-name="' + key + '" aria-pressed="false">' +
        powerPart(key) + '</button>';
    });
    return '<div class="power-names">' +
      '<p class="ops-story power-names-msg" aria-live="polite">' + t('power.namesPick') + '</p>' +
      anatomyHtml(base, exp, true) +
      '<div class="ops-row power-names-chips">' + chips + '</div>' +
    '</div>';
  }
  /* The total first, and next to it how it is divided: `groups` equal groups (sharing), or groups of `size`
     (packing). A leftover, if any, sits apart. `caption` writes the division underneath. */
  function divideHtml(total, groups, size, icon, caption, product, alt, numbered, labelKey) {
    var each = groups ? total / groups : size;
    var full = groups || Math.floor(total / size);
    var rem = groups ? 0 : total % size;
    /* Each full group carries its name: «Amigo n» when shared, «Paquete n» when packed unless the spec names another (shelf, box). */
    var tagKey = labelKey || (groups ? 'friend' : 'pack');
    /* A numbered drawing colours each package apart, so the balls in the total read as the packages they go in. */
    var ball = function (g) { return numbered ? PACKAGE_BALLS[g % PACKAGE_BALLS.length] : icon; };
    var top = row(total, icon);
    if (numbered) {
      top = '';
      for (var p = 0; p < full; p += 1) top += items(each, ball(p), { from: p * each + 1 });
      if (rem) top += items(rem, ball(full), { from: full * each + 1 });
      top = '<div class="ops-row">' + top + '</div>';
    }
    var html = '<div class="ops-divide' + (numbered ? ' ops-numbered' : '') + '">' + top + sign('↓') + '<div class="ops-group-stack">';
    for (var g = 0; g < full; g += 1) {
      html += '<div class="ops-group-slot">' + groupTag(tagKey, g + 1) +
        '<div class="ops-group-box">' + row(each, ball(g), { alt: alt && g % 2 === 1, from: numbered ? g * each + 1 : undefined }) + '</div></div>';
    }
    if (rem) html += '<div class="ops-row ops-left-row">' + items(rem, ball(full), { from: numbered ? full * each + 1 : undefined }).replace(/ops-item/g, 'ops-item ops-left') + '</div>';
    html += '</div></div>';
    if (caption) {
      var text = total + ' ÷ ' + (groups || size) + ' = ' + (groups ? each : full);
      if (rem) text += ', ' + fill(t('ui.remainder'), { r: rem });
      /* `product` writes the opposite multiplication on the line below: 3 × 4 = 12. */
      if (product && !rem) text += '<br>' + (groups || full) + ' × ' + each + ' = ' + total;
      html += '<p class="ops-expr">' + text + '</p>';
    }
    return html;
  }

  /* The parts of a division under their numbers, in one line: 7 (dividend) ÷ 3 (divisor) = 2 (quotient),
     sobra 1 (rest). The rest appears only when the division is not exact. */
  function namesHtml(total, size) {
    var name = function (key) { return t('ops.div.names.' + key); };
    var part = function (num, key) {
      return '<div class="div-part"><span class="div-num">' + num + '</span><span class="div-name">' + name(key) + '</span></div>';
    };
    var html = '<div class="div-names">' + part(total, 'dividend') + sign('÷') + part(size, 'divisor') +
      sign('=') + part(Math.floor(total / size), 'quotient');
    if (total % size) html += sign(name('leftOver')) + part(total % size, 'rest');
    return html + '</div>';
  }

  /* ---- Factorials and powers: numbers in small boxes, with × and = between them ---- */
  /* n! = n × (n−1) × … × 1, and the list of its factors from n down to `low`. */
  function factorialOf(n) {
    var value = 1;
    for (var k = 2; k <= n; k += 1) value *= k;
    return value;
  }
  function factorsDown(n, low) {
    var list = [];
    for (var k = n; k >= low; k -= 1) list.push(k);
    return list;
  }
  /* `base` written `exp` times, for the power a^n. */
  function repeatOf(base, exp) {
    var list = [];
    for (var k = 0; k < exp; k += 1) list.push(base);
    return list;
  }
  /* n! = 4 × 3 × 2 × 1 = 24, as a line of plain figures (the drawing IS the slide,
     as in the powers). */
  function chainHtml(n) {
    return '<p class="ops-expr fac-chain">' + factorsDown(n, 1).join(' × ') + ' = ' + factorialOf(n) + '</p>';
  }
  /* The factorial written out: n! = n × (n−1) × … × 1 = n!. The «!» rides on the first
     number, so the notation and the count read in one line. */
  function facNotationHtml(n) {
    var html = '<div class="fac-notation">' +
      '<span class="fac-term">' + n + '<span class="fac-bang">!</span></span>' +
      sign('=');
    html += factorsDown(n, 1).map(function (k, i) {
      return (i ? sign('×') : '') + '<span class="fac-term">' + k + '</span>';
    }).join('');
    html += sign('=') + '<span class="fac-term fac-term-res">' + factorialOf(n) + '</span>';
    return html + '</div>';
  }
  /* The count step by step: 4 × 3 = 12, 12 × 2 = 24, 24 × 1 = 24. Each step is the
     number before it times one less number: the chain grows towards the result. */
  function facStepsHtml(n) {
    var html = '<div class="fac-steps">';
    var prev = n;
    for (var k = n - 1; k >= 1; k -= 1) {
      var next = prev * k;
      html += '<div class="fac-step">' +
        '<span class="fac-term">' + prev + '</span>' + sign('×') +
        '<span class="fac-term">' + k + '</span>' + sign('=') +
        '<span class="fac-term fac-term-res">' + next + '</span>' +
        '</div>';
      prev = next;
    }
    return html + '</div>';
  }
  /* The parts of the notation: 4 ! = 24. With `empty` the names are not written: each
     one is a place to fill, and the game of the last slide is that anatomy with the
     names gone. */
  function facAnatomyHtml(n, empty) {
    var place = function (key, cls) {
      return empty
        ? '<button type="button" class="ops-name-slot fac-place" data-slot="' + key + '" aria-label="' +
          t('ops.fac.namesAria.' + key) + '"></button>'
        : '<span class="fac-tag ' + cls + '">' + t('ops.fac.names.' + key) + '</span>';
    };
    return '<div class="fac-anatomy">' +
      '<span class="fac-anat-num">' + n + '</span>' +
      '<span class="fac-anat-bang">!</span>' +
      '<span class="fac-anat-eq">=</span>' +
      '<span class="fac-anat-res">' + factorialOf(n) + '</span>' +
      place('number', 'fac-anat-name-number') +
      place('sign', 'fac-anat-name-sign') +
      place('result', 'fac-anat-name-result') +
      '</div>';
  }
  /* The class lets the styles put the title and the text of this slide above its drawing. `mode` 'repeat' writes
     2 × 2 × 2 = 2³ = 8 (the multiplication, then the power); 'exponent' writes 3² = 3 × 3 = 9 (the power first,
     with its exponent boxed, then the multiplication). */
  function powerHtml(base, exp, mode) {
    var repeated = '';
    repeatOf(base, exp).forEach(function (b, i) {
      repeated += (i ? sign('×') : '') + '<span class="power-term">' + b + '</span>';
    });
    var power = '<span class="power-term"><span>' + base + '</span><sup class="power-exp-box">' + exp + '</sup></span>';
    var result = '<span class="power-term power-result-num">' + Math.pow(base, exp) + '</span>';
    var line = mode === 'exponent' ? power + sign('=') + repeated : repeated + sign('=') + power;
    return '<div class="power-visual"><div class="fac-line">' + line + sign('=') + result + '</div></div>';
  }
  /* The name of each part of a power: the base, the exponent and the power. */
  function powerPart(key) { return t('power.parts.' + key); }
  /* The place of one name: the written name on the slide of the parts, or the empty
     box of the game, where the name has to be put. `place` says where it goes. */
  function powerTagHtml(key, empty, place) {
    if (!empty) return '<span class="power-tag ' + place + '">' + powerPart(key) + '</span>';
    return '<button type="button" class="power-slot ' + place + '" data-slot="' + key + '" aria-label="' +
      t('power.partsAria.' + key) + '"></button>';
  }
  /* 4³ = 64 with the name of every part: the exponent above the little number, the
     base below and the power at the right of the result. With `empty` the names are
     not written: each one is a place to fill (the game of the last slide). */
  function anatomyHtml(base, exp, empty) {
    return '<div class="power-anatomy' + (empty ? ' power-anatomy-game' : '') + '">' +
      powerTagHtml('exp', empty, 'power-above') +
      '<span class="power-anat-power"><span class="power-num">' + base + '</span><sup class="power-sup">' + exp + '</sup></span>' +
      '<span class="power-anat-equal">=</span>' +
      '<span class="power-num power-anat-res">' + Math.pow(base, exp) + '</span>' +
      powerTagHtml('pow', empty, 'power-side') +
      powerTagHtml('base', empty, 'power-below') +
    '</div>';
  }
  /* The first few factorials, one card each: the value grows fast. */
  function growthHtml(max) {
    var html = '<div class="fac-growth">';
    for (var n = 1; n <= max; n += 1) {
      html += '<div class="fac-card"><span class="fac-name">' + n + '!</span><span class="fac-value">' + factorialOf(n) + '</span></div>';
    }
    return html + '</div>';
  }
  /* n places in a row, one box each, and in each box how many choices that place has
     (n, n−1 … 1). The product of the row goes under them. */
  function slotsHtml(n, counts, result) {
    var html = '<div class="fac-slots">';
    for (var i = 0; i < n; i += 1) {
      html += '<div class="fac-slot"><span class="fac-box">' +
        (counts ? '<span class="fac-slot-count">' + (n - i) + '</span>' : '') + '</span></div>';
    }
    html += '</div>';
    if (result) html += '<p class="fac-expr">' + factorsDown(n, 1).join(' × ') + ' = ' + factorialOf(n) + '</p>';
    return html;
  }

  /* A drawing from its visual spec: intro slides and real-life examples. */
  function drawingHtml(spec) {
    /* A slide with no picture on the left (the game on the right carries it). */
    if (!spec) return '';
    if (spec.kind === 'chain') return chainHtml(spec.n);
    if (spec.kind === 'facNotation') return facNotationHtml(spec.n);
    if (spec.kind === 'facSteps') return facStepsHtml(spec.n);
    if (spec.kind === 'facAnatomy') return facAnatomyHtml(spec.n, false);
    if (spec.kind === 'power') return powerHtml(spec.base, spec.exp, spec.mode);
    if (spec.kind === 'anatomy') return anatomyHtml(spec.base, spec.exp, false);
    if (spec.kind === 'growth') return growthHtml(spec.max);
    if (spec.kind === 'slots') return slotsHtml(spec.n, spec.counts, spec.result);
    /* A money drawing (`coin`) is drawn with the currency sign of the locale, not an emoji. */
    var icon = spec.coin ? '<span class="ops-coin" aria-hidden="true">' + t('ui.coin') + '</span>' : (spec.slice ? SLICE : spec.icon);
    if (spec.kind === 'join') return joinHtml(spec.a, spec.b, icon, true, spec.iconB, spec.alt);
    if (spec.kind === 'swap') return swapHtml(spec.a, spec.b, icon, spec.iconB);
    if (spec.kind === 'swapgroups') return swapGroupsHtml(spec.a, spec.b, icon);
    if (spec.kind === 'deal') return dealHtml(spec.total, spec.groups);
    if (spec.kind === 'take') return takeHtml(spec.n, spec.take, icon, spec.result);
    if (spec.kind === 'gap') return gapHtml(spec.need, spec.have, icon);
    if (spec.kind === 'groups') {
      var text = null;
      if (spec.sum) {
        var parts = [];
        for (var g = 0; g < spec.groups; g += 1) parts.push(String(spec.each));
        text = parts.join(' + ') + ' = ' + (spec.groups * spec.each);
        /* `product` puts the multiplication on the line below the sum. */
        if (spec.product) text += '<br>' + spec.groups + ' × ' + spec.each + ' = ' + (spec.groups * spec.each);
      } else if (spec.caption) {
        text = fill(t('ui.groupsOf'), { g: spec.groups, e: spec.each });
      }
      /* A sum slide numbers its items: the sum counts them one by one. */
      return groupsHtml(spec.groups, spec.each, spec.icon, text, spec.alt, spec.sum);
    }
    if (spec.kind === 'divide') return divideHtml(spec.total, spec.groups, spec.size, icon, spec.caption, spec.product, spec.alt, spec.numbered, spec.label);
    if (spec.kind === 'pack') {
      var caption = spec.caption ? fill(t('ui.groupsOf'), { g: spec.total / spec.size, e: spec.size }) : null;
      return packHtml(spec.total, spec.size, spec.icon, caption);
    }
    if (spec.kind === 'rest') return restHtml(spec.total, spec.size, spec.icon);
    if (spec.kind === 'names') return namesHtml(spec.total, spec.size);
    return '';
  }


  /* ---- Activities: one per operation, each with its own slides, examples and questions ---- */

  /* The question types of one round of an operation (def is its entry of ACTIVITIES). Each question draws its
     type at random, so a round does not repeat the same mix of problems. */
  function buildRound(def) {
    var types = DATA.questions[def.id];
    var list = [];
    for (var i = 0; i < DATA.perRound; i += 1) list.push(types[rint(0, types.length - 1)]);
    pickQueue = [];
    return App.utils.shuffle(list);
  }

  /* ---- Powers: the practice that replaces the test. Three slides, one at a time, with the arrows:
     1. the base is given; you type the exponent, and the multiplications and the value appear;
     2. the exponent is given; you type the base, and the multiplications and the value appear;
     3. you type both the base and the exponent, and the multiplications and the value appear.
     Numbers from 2 to 5. Little text: the pictures carry it. There is no test and no stars here. ---- */
  var POWER_HTML = [
    '<section id="screenPower" class="hidden stack">',
    '  <div class="row center-row">',
    '    <p class="instruction" id="powPracticeTitle"></p>',
    '  </div>',
    '  <div class="progress-bar" id="powProgress" data-suite-progress role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0"><div class="progress-fill" id="powProgressFill"></div></div>',
    '  <article class="card centered stack power-card" data-power-slide="0">',
    '    <h3 class="ref-title" id="powExpTitle"></h3>',
    '    <div class="power-try">',
    '      <span class="power-try-group">',
    '        <span class="power-try-num" id="powExpBase" aria-live="polite"></span>',
    '        <input type="number" class="power-try-exp-input" id="powExpInput" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '      </span>',
    '      <button type="button" class="btn" id="powExpCalc"></button>',
    '    </div>',
    '    <div class="response-block"><p class="feedback" id="powExpFeedback" aria-live="polite"></p></div>',
    '    <div class="power-result" id="powExpResult" aria-live="polite"></div>',
    '  </article>',
    '  <article class="card centered stack power-card" data-power-slide="1">',
    '    <h3 class="ref-title" id="powBaseTitle"></h3>',
    '    <div class="power-try">',
    '      <span class="power-try-group">',
    '        <input type="number" class="power-try-base" id="powBaseInput" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '        <span class="power-try-exp" id="powBaseExp" aria-live="polite"></span>',
    '      </span>',
    '      <button type="button" class="btn" id="powBaseCalc"></button>',
    '    </div>',
    '    <div class="response-block"><p class="feedback" id="powBaseFeedback" aria-live="polite"></p></div>',
    '    <div class="power-result" id="powBaseResult" aria-live="polite"></div>',
    '  </article>',
    '  <article class="card centered stack power-card" data-power-slide="2">',
    '    <h3 class="ref-title" id="powBothTitle"></h3>',
    '    <div class="power-try">',
    '      <span class="power-try-group">',
    '        <input type="number" class="power-try-base" id="powBothBase" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '        <input type="number" class="power-try-exp-input" id="powBothExp" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '      </span>',
    '      <button type="button" class="btn" id="powBothCalc"></button>',
    '    </div>',
    '    <div class="response-block"><p class="feedback" id="powBothFeedback" aria-live="polite"></p></div>',
    '    <div class="power-result" id="powBothResult" aria-live="polite"></div>',
    '  </article>',
    '  <div class="carousel-controls">',
    '    <button type="button" class="btn btn-secondary" id="powPrev">←</button>',
    '    <button type="button" class="btn btn-secondary" id="powNext">→</button>',
    '  </div>',
    '  <button type="button" class="btn btn-secondary" id="powAgain"></button>',
    '</section>',
    '<!-- La pantalla del final de la ronda: las tres potencias ya resueltas. La pantalla de',
    '     logros toma <main> mientras está, así que esta queda tapada; sale cuando el cierre',
    '     de la celebración («A por más») la destapa. -->',
    '<section id="screenPowerEnd" class="hidden stack">',
    '  <div class="row center-row">',
    '    <p class="instruction" id="powEndTitle"></p>',
    '  </div>',
    '  <article class="card centered stack">',
    '    <div class="stack" id="powEndList"></div>',
    '  </article>',
    '  <button type="button" class="btn" id="powEndAgain"></button>',
    '</section>'
  ].join('\n');

  var powerCtx = null, powerWired = false;
  var power = { base: 0, exp: 0 };

  function byId(id) { return document.getElementById(id); }

  /* A whole number typed in the box, or an error text when it is not one from 2 to 5. */
  function typedNumber(id) {
    var raw = byId(id).value.trim();
    if (raw === '') return { error: t('power.empty') };
    var n = Number(raw);
    if (!Number.isInteger(n) || n < 2 || n > 5) return { error: t('power.range') };
    return { value: n };
  }

  /* A new round of the practice: the given number of each way changes and the boxes are empty again. */
  function newPower() {
    power.base = rint(2, 5);
    power.exp = rint(2, 5);
    byId('powExpBase').textContent = String(power.base);
    byId('powBaseExp').textContent = String(power.exp);
    byId('powExpInput').value = '';
    byId('powBaseInput').value = '';
    byId('powExpFeedback').textContent = '';
    byId('powBaseFeedback').textContent = '';
    byId('powExpResult').innerHTML = '';
    byId('powBaseResult').innerHTML = '';
    byId('powBothBase').value = '';
    byId('powBothExp').value = '';
    byId('powBothFeedback').textContent = '';
    byId('powBothResult').innerHTML = '';
    /* The powers of the round, to write them out on the screen of the results. */
    powerResults = {};
    resetPowerAnswers();
  }

  /* The practice is done when each of its three slides has an answer. The bar counts the
     answered slides; when the last one is answered, the round ends with the achievement screen. */
  var POWER_SLIDES = 3;
  var powerAnswered = {}, powerAwarded = false;
  /* The three powers of the round (the base and the exponent of each slide), for the
     screen of the results. */
  var powerResults = {};
  function resetPowerAnswers() {
    powerAnswered = {};
    powerAwarded = false;
    byId('powProgressFill').style.width = '0%';
    byId('powProgress').setAttribute('aria-valuenow', '0');
    byId('powProgress').setAttribute('aria-label', fill(t('ui.count'), { i: 0, n: POWER_SLIDES }));
  }
  function answerPower(key) {
    powerAnswered[key] = true;
    var n = Object.keys(powerAnswered).length;
    byId('powProgressFill').style.width = (n / POWER_SLIDES * 100) + '%';
    byId('powProgress').setAttribute('aria-valuenow', String(n));
    byId('powProgress').setAttribute('aria-label', fill(t('ui.count'), { i: n, n: POWER_SLIDES }));
    if (n === POWER_SLIDES) finishPower();
  }
  /* One star for the round, as the other activities give it; «A por más» starts a new round. */
  function finishPower() {
    if (powerAwarded || !powerCtx) return;
    powerAwarded = true;
    var progress = powerCtx.progress;
    progress.stars += 1;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    if (powerCtx.current) {
      progress.roundsByActivity[powerCtx.current.id] = (progress.roundsByActivity[powerCtx.current.id] || 0) + 1;
    }
    powerCtx.save();
    powerCtx.paintStars();
    /* The achievement screen takes over <main> while it is on screen (the shared CSS hides
       everything that is not the celebration), so the answers of the practice stay under it.
       «A por más» is its `after` hook: it closes the celebration and the screen of the
       results comes out, with the three powers of the round written out. */
    App.feedback.celebrate(t('core.roundComplete'), showPowerEnd, App.feedback.starsGoal(progress.stars));
  }
  /* The screen of the results: the three powers of the round, each one with its
     multiplication. It comes out when the learner closes the achievement screen. */
  function showPowerEnd() {
    var html = '';
    ['exp', 'base', 'both'].forEach(function (key) {
      var r = powerResults[key];
      if (r) html += powerHtml(r.b, r.e, 'exponent');
    });
    byId('powEndList').innerHTML = html;
    powerCtx.show('#screenPowerEnd');
    byId('powEndAgain').focus();
  }
  function nextPowerRound() {
    newPower();
    showPowerSlide(0);
    /* The screen of the results is the one visible when this comes from its button. */
    if (powerCtx) powerCtx.show('#screenPower');
  }

  /* The answer of the practice as a plain line, as the sketch writes it: 5 × 5 = 25. */
  function powerSumHtml(b, e) {
    return '<p class="ops-expr">' + repeatOf(b, e).join(' × ') + ' = ' + Math.pow(b, e) + '</p>';
  }

  /* The first way: the base is given and the exponent is typed. The answer shows the
     base written as many times as the exponent says. */
  function checkExponent() {
    var typed = typedNumber('powExpInput');
    if (typed.error) {
      byId('powExpFeedback').textContent = typed.error;
      byId('powExpResult').innerHTML = '';
      return;
    }
    var b = power.base, e = typed.value;
    byId('powExpFeedback').textContent = '';
    byId('powExpResult').innerHTML = powerSumHtml(b, e);
    powerResults.exp = { b: b, e: e };
    answerPower('exp');
  }

  /* The second way: the exponent is given and the base is typed. */
  function checkBase() {
    var typed = typedNumber('powBaseInput');
    if (typed.error) {
      byId('powBaseFeedback').textContent = typed.error;
      byId('powBaseResult').innerHTML = '';
      return;
    }
    var b = typed.value, e = power.exp;
    byId('powBaseFeedback').textContent = '';
    byId('powBaseResult').innerHTML = powerSumHtml(b, e);
    powerResults.base = { b: b, e: e };
    answerPower('base');
  }

  /* The third slide: both numbers are typed, the base and the exponent, and the answer shows the multiplications. */
  function checkBoth() {
    var b = typedNumber('powBothBase'), e = typedNumber('powBothExp');
    var error = b.error || e.error;
    if (error) {
      byId('powBothFeedback').textContent = error;
      byId('powBothResult').innerHTML = '';
      return;
    }
    byId('powBothFeedback').textContent = '';
    byId('powBothResult').innerHTML = powerSumHtml(b.value, e.value);
    powerResults.both = { b: b.value, e: e.value };
    answerPower('both');
  }

  /* The practice is three slides, one at a time, with the same arrows as the intro. */
  var powerSlide = 0;
  function showPowerSlide(i) {
    powerSlide = Math.max(0, Math.min(POWER_SLIDES - 1, i));
    document.querySelectorAll('[data-power-slide]').forEach(function (el) {
      el.classList.toggle('hidden', Number(el.getAttribute('data-power-slide')) !== powerSlide);
    });
    byId('powPrev').disabled = powerSlide === 0;
    byId('powNext').disabled = powerSlide === POWER_SLIDES - 1;
  }

  /* The power practice of the menu entry (ownTest): the two ways of practising a
     power, each one with its own given number and its own answer. */
  function startPower(ctx) {
    powerCtx = ctx;
    if (!powerWired) {
      powerWired = true;
      byId('powExpCalc').addEventListener('click', checkExponent);
      byId('powBaseCalc').addEventListener('click', checkBase);
      byId('powExpInput').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); checkExponent(); } });
      byId('powBaseInput').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); checkBase(); } });
      byId('powBothCalc').addEventListener('click', checkBoth);
      byId('powBothExp').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); checkBoth(); } });
      byId('powPrev').addEventListener('click', function () { showPowerSlide(powerSlide - 1); });
      byId('powNext').addEventListener('click', function () { showPowerSlide(powerSlide + 1); });
      byId('powAgain').addEventListener('click', nextPowerRound);
      byId('powEndAgain').addEventListener('click', nextPowerRound);
    }
    /* The texts are set on every start, so a language change shows in the practice too. */
    byId('powPracticeTitle').textContent = t('power.practiceTitle');
    byId('powExpTitle').textContent = t('power.practiceExp');
    byId('powBaseTitle').textContent = t('power.practiceBase');
    /* The boxes have no visible name in the sketch: their name is read aloud. */
    byId('powExpInput').setAttribute('aria-label', t('power.parts.exp'));
    byId('powBaseInput').setAttribute('aria-label', t('power.parts.base'));
    byId('powExpCalc').textContent = t('power.calc');
    byId('powBaseCalc').textContent = t('power.calc');
    byId('powBothTitle').textContent = t('power.practiceBoth');
    byId('powBothCalc').textContent = t('power.calc');
    byId('powBothBase').setAttribute('aria-label', t('power.parts.base'));
    byId('powBothExp').setAttribute('aria-label', t('power.parts.exp'));
    byId('powPrev').setAttribute('aria-label', t('power.prev'));
    byId('powNext').setAttribute('aria-label', t('power.next'));
    byId('powAgain').textContent = t('power.again');
    byId('powEndTitle').textContent = t('power.endTitle');
    byId('powEndAgain').textContent = t('power.again');
    newPower();
    showPowerSlide(0);
    ctx.show('#screenPower');
  }

  /* ---- Factorials: the practice that replaces the test, as the powers' one. Three slides, one at a time, with the same arrows:
     1. a number is typed; its factorial is worked out as the chain 4 × 3 × 2 × 1 = 24;
     2. the factorial is given; the number it comes from is typed, and the chain shows when it is right;
     3. a number is typed; the slots show the ways its friends can line up (5, 4, 3, 2, 1 choices) and the result.
     Numbers from 2 to 5. The first and third slides show the working; the second checks the answer. One star per round. ---- */
  var FAC_HTML = [
    '<section id="screenFactorial" class="hidden stack">',
    '  <div class="row center-row">',
    '    <p class="instruction" id="facPracticeTitle"></p>',
    '  </div>',
    '  <div class="progress-bar" id="facProgress" data-suite-progress role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0"><div class="progress-fill" id="facProgressFill"></div></div>',
    '  <article class="card centered stack power-card" data-fac-slide="0">',
    '    <h3 class="ref-title" id="facNTitle"></h3>',
    '    <div class="power-try">',
    '      <input type="number" class="power-try-exp-input" id="facNInput" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '      <button type="button" class="btn" id="facNCalc"></button>',
    '    </div>',
    '    <div class="response-block"><p class="feedback" id="facNFeedback" aria-live="polite"></p></div>',
    '    <div class="power-result" id="facNResult" aria-live="polite"></div>',
    '  </article>',
    '  <article class="card centered stack power-card" data-fac-slide="1">',
    '    <h3 class="ref-title" id="facValueTitle"></h3>',
    '    <div class="power-try">',
    '      <span class="power-try-num" id="facValueGiven" aria-live="polite"></span>',
    '      <input type="number" class="power-try-exp-input" id="facValueInput" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '      <button type="button" class="btn" id="facValueCalc"></button>',
    '    </div>',
    '    <div class="response-block"><p class="feedback" id="facValueFeedback" aria-live="polite"></p></div>',
    '    <div class="power-result" id="facValueResult" aria-live="polite"></div>',
    '  </article>',
    '  <article class="card centered stack power-card" data-fac-slide="2">',
    '    <h3 class="ref-title" id="facSlotsTitle"></h3>',
    '    <div class="power-try">',
    '      <input type="number" class="power-try-exp-input" id="facSlotsInput" min="2" max="5" inputmode="numeric" autocomplete="off">',
    '      <button type="button" class="btn" id="facSlotsCalc"></button>',
    '    </div>',
    '    <div class="response-block"><p class="feedback" id="facSlotsFeedback" aria-live="polite"></p></div>',
    '    <div class="power-result" id="facSlotsResult" aria-live="polite"></div>',
    '  </article>',
    '  <div class="row sheet-actions">',
    '    <button type="button" class="btn btn-secondary" id="facPrev">←</button>',
    '    <button type="button" class="btn btn-secondary" id="facNext">→</button>',
    '  </div>',
    '  <button type="button" class="btn btn-secondary" id="facAgain"></button>',
    '</section>'
  ].join('\n');

  var FAC_SLIDES = 3;
  var facCtx = null, facWired = false, facSlide = 0;
  var facValueN = 0;                 /* the number whose factorial the second slide gives */
  var facAnswered = {}, facAwarded = false;

  /* A whole number from 2 to 5 typed in the box, or an error text. */
  function facTyped(id) {
    var raw = byId(id).value.trim();
    if (raw === '') return { error: t('factorial.empty') };
    var n = Number(raw);
    if (!Number.isInteger(n) || n < 2 || n > 5) return { error: t('factorial.range') };
    return { value: n };
  }

  /* A new round: a new number for the second slide, and the boxes are empty again. */
  function newFactorial() {
    facValueN = rint(2, 5);
    byId('facValueGiven').textContent = String(factorialOf(facValueN));
    ['facNInput', 'facValueInput', 'facSlotsInput'].forEach(function (id) { byId(id).value = ''; });
    ['facNFeedback', 'facValueFeedback', 'facSlotsFeedback'].forEach(function (id) { byId(id).textContent = ''; });
    ['facNResult', 'facValueResult', 'facSlotsResult'].forEach(function (id) { byId(id).innerHTML = ''; });
    resetFacAnswers();
  }

  /* The bar counts the answered slides. The round is done when the three are answered: one star, then the achievement screen. */
  function resetFacAnswers() {
    facAnswered = {};
    facAwarded = false;
    byId('facProgressFill').style.width = '0%';
    byId('facProgress').setAttribute('aria-valuenow', '0');
    byId('facProgress').setAttribute('aria-label', fill(t('ui.count'), { i: 0, n: FAC_SLIDES }));
  }
  function answerFac(key) {
    facAnswered[key] = true;
    var n = Object.keys(facAnswered).length;
    byId('facProgressFill').style.width = (n / FAC_SLIDES * 100) + '%';
    byId('facProgress').setAttribute('aria-valuenow', String(n));
    byId('facProgress').setAttribute('aria-label', fill(t('ui.count'), { i: n, n: FAC_SLIDES }));
    if (n === FAC_SLIDES) finishFactorial();
  }
  function finishFactorial() {
    if (facAwarded || !facCtx) return;
    facAwarded = true;
    var progress = facCtx.progress;
    progress.stars += 1;
    progress.completedRounds = (progress.completedRounds || 0) + 1;
    if (facCtx.current) {
      progress.roundsByActivity[facCtx.current.id] = (progress.roundsByActivity[facCtx.current.id] || 0) + 1;
    }
    facCtx.save();
    facCtx.paintStars();
    App.feedback.celebrate(t('core.roundComplete'), nextFactorialRound, App.feedback.starsGoal(progress.stars));
  }
  function nextFactorialRound() {
    newFactorial();
    showFacSlide(0);
  }

  /* First slide: the typed number is worked out as the chain, with its factorial at the end. */
  function checkFacN() {
    var typed = facTyped('facNInput');
    if (typed.error) {
      byId('facNFeedback').textContent = typed.error;
      byId('facNResult').innerHTML = '';
      return;
    }
    byId('facNFeedback').textContent = '';
    byId('facNResult').innerHTML = chainHtml(typed.value);
    answerFac('n');
  }

  /* Second slide: the typed number must be the one the factorial comes from. A wrong number says what it gives. */
  function checkFacValue() {
    var typed = facTyped('facValueInput');
    if (typed.error) {
      byId('facValueFeedback').textContent = typed.error;
      byId('facValueResult').innerHTML = '';
      return;
    }
    var given = factorialOf(facValueN), gives = factorialOf(typed.value);
    if (gives !== given) {
      byId('facValueFeedback').textContent = fill(t('factorial.wrong'), { r: gives, v: given });
      byId('facValueResult').innerHTML = '';
      return;
    }
    byId('facValueFeedback').textContent = t('factorial.right');
    byId('facValueResult').innerHTML = chainHtml(typed.value);
    answerFac('value');
  }

  /* Third slide: the typed number's ways to line up its friends, slot by slot, and the result. */
  function checkFacSlots() {
    var typed = facTyped('facSlotsInput');
    if (typed.error) {
      byId('facSlotsFeedback').textContent = typed.error;
      byId('facSlotsResult').innerHTML = '';
      return;
    }
    byId('facSlotsFeedback').textContent = '';
    byId('facSlotsResult').innerHTML = slotsHtml(typed.value, true, true);
    answerFac('slots');
  }

  function showFacSlide(i) {
    facSlide = Math.max(0, Math.min(FAC_SLIDES - 1, i));
    document.querySelectorAll('[data-fac-slide]').forEach(function (el) {
      el.classList.toggle('hidden', Number(el.getAttribute('data-fac-slide')) !== facSlide);
    });
    byId('facPrev').disabled = facSlide === 0;
    byId('facNext').disabled = facSlide === FAC_SLIDES - 1;
  }

  /* The factorial practice of the menu entry (ownTest): it replaces the test, as the powers' practice does. */
  function startFactorial(ctx) {
    facCtx = ctx;
    if (!facWired) {
      facWired = true;
      byId('facNCalc').addEventListener('click', checkFacN);
      byId('facValueCalc').addEventListener('click', checkFacValue);
      byId('facSlotsCalc').addEventListener('click', checkFacSlots);
      [['facNInput', checkFacN], ['facValueInput', checkFacValue], ['facSlotsInput', checkFacSlots]].forEach(function (pair) {
        byId(pair[0]).addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); pair[1](); } });
      });
      byId('facPrev').addEventListener('click', function () { showFacSlide(facSlide - 1); });
      byId('facNext').addEventListener('click', function () { showFacSlide(facSlide + 1); });
      byId('facAgain').addEventListener('click', nextFactorialRound);
    }
    /* The texts are set on every start, so a language change shows in the practice too. */
    byId('facPracticeTitle').textContent = t('factorial.practiceTitle');
    byId('facNTitle').textContent = t('factorial.practiceN');
    byId('facValueTitle').textContent = t('factorial.practiceValue');
    byId('facSlotsTitle').textContent = t('factorial.practiceSlots');
    ['facNInput', 'facValueInput', 'facSlotsInput'].forEach(function (id) { byId(id).setAttribute('aria-label', t('factorial.numberAria')); });
    ['facNCalc', 'facValueCalc', 'facSlotsCalc'].forEach(function (id) { byId(id).textContent = t('factorial.calc'); });
    byId('facPrev').setAttribute('aria-label', t('factorial.prev'));
    byId('facNext').setAttribute('aria-label', t('factorial.next'));
    byId('facAgain').textContent = t('factorial.again');
    newFactorial();
    showFacSlide(0);
    ctx.show('#screenFactorial');
  }

  var ACTIVITIES = DATA.ops.map(function (entry) {
    return {
      id: entry.id,
      picto: entry.symbol,
      name: function () { return t('ops.' + entry.id + '.name'); },
      detail: function () { return t('ops.' + entry.id + '.detail'); },
      intro: entry.intro,
      real: entry.real,
      skipReal: entry.skipReal,
      /* Powers and factorials have no test: after their slides (and examples), their own practice. */
      ownTest: entry.id === 'pow' ? startPower : (entry.id === 'fac' ? startFactorial : null)
    };
  });

  function textOptions(correctText, wrongTexts) {
    var texts = [correctText];
    wrongTexts.forEach(function (s) { if (texts.indexOf(s) === -1 && texts.length < 3) texts.push(s); });
    return App.utils.shuffle(texts).map(function (s) {
      return { html: s, aria: s, correct: s === correctText };
    });
  }

  /* A question of the round: def is the operation being practised (its entry of ACTIVITIES). */
  function makeQuestion(type, index, def) {
    var q = t('q.' + type + '.act-prompt');
    var hint = t('q.' + type + '.act-hint');
    var icon = pickIcon(), pair = pickTwoIcons();
    if (type === 'pick') return makePick(def);
    /* integer and decimal: the packs with a leftover; the calculator's answer names the whole part, or the decimal part. */
    if (type === 'integer' || type === 'decimal') {
      var isz = rint(2, 5), ifull = rint(2, 4), ileft = rint(1, isz - 1), iT = ifull * isz + ileft;
      var idv = { T: iT, e: isz, q: ifull, r: ileft, v: valueText(iT, isz), dec: '0' + t('ui.decimalSep') + digitsOf(ileft, isz) };
      var ivisual = restHtml(iT, isz, icon);
      if (type === 'integer') {
        return {
          prompt: fill(q, idv), visual: ivisual, hint: hint,
          input: { answer: ifull },
          explanation: fill(t('q.integer.explain'), idv)
        };
      }
      return {
        prompt: fill(q, idv), visual: ivisual, hint: hint,
        options: textOptions(idv.dec, [String(ileft), String(ifull)]),
        explanation: fill(t('q.decimal.explain'), idv)
      };
    }
    if (type === 'more') {
      var ma = rint(2, 8), mb = rint(1, 6), MT = ma + mb;
      return {
        prompt: fill(q, { a: ma, b: mb }), visual: joinHtml(ma, mb, pair[0], false, pair[1]), hint: hint,
        input: { answer: MT },
        explanation: fill(t('q.more.explain'), { a: ma, b: mb, T: MT })
      };
    }
    if (type === 'join') {
      var a = rint(1, 8), b = rint(1, 6), T = a + b;
      return {
        prompt: q, visual: joinHtml(a, b, pair[0], false, pair[1]), hint: hint,
        input: { answer: T },
        explanation: fill(t('q.join.explain'), { a: a, b: b, T: T })
      };
    }
    if (type === 'take') {
      var n = rint(4, 12), take = rint(1, n - 1), r = n - take;
      return {
        prompt: fill(q, { n: n, t: take }), visual: takeHtml(n, take, icon), hint: hint,
        input: { answer: r },
        explanation: fill(t('q.take.explain'), { n: n, t: take, r: r })
      };
    }
    if (type === 'gap') {
      var need = rint(3, 10), have = rint(1, need - 1), m = need - have;
      return {
        prompt: fill(q, { n: need, h: have }), visual: gapHtml(need, have, icon), hint: hint,
        input: { answer: m },
        explanation: fill(t('q.gap.explain'), { m: m, n: need, h: have })
      };
    }
    if (type === 'times') {
      var gt = rint(2, 5), et = rint(2, 6), Tt = gt * et;
      return {
        prompt: fill(q, { g: gt, e: et }), visual: groupsHtml(gt, et, icon, gt + ' × ' + et + ' = ?'), hint: hint,
        input: { answer: Tt },
        explanation: fill(t('q.times.explain'), { g: gt, e: et, T: Tt })
      };
    }
    if (type === 'repeat') {
      var gr = rint(2, 5), er = rint(2, 6);
      var sumOf = function (count) { return new Array(count).fill(er).join(' + '); };
      var correct = sumOf(gr);
      return {
        prompt: fill(q, { g: gr, e: er }), visual: groupsHtml(gr, er, icon), hint: hint,
        options: textOptions(correct, [sumOf(gr + 1), gr + ' + ' + er, er + ' × ' + (gr - 1)]),
        explanation: fill(t('q.repeat.explain'), { g: gr, e: er })
      };
    }
    if (type === 'share') {
      var people = rint(2, 4), each = rint(2, 6), total = people * each;
      return {
        /* The same deal drawing as the explanation: the slices can be dealt one by one, with the buttons to help. */
        prompt: fill(q, { T: total, g: people }), visual: dealHtml(total, people), hint: hint,
        input: { answer: each },
        explanation: fill(t('q.share.explain'), { each: each, T: total, g: people })
      };
    }
    if (type === 'rest') {
      var size = rint(2, 5), full = rint(2, 4), left = rint(1, size - 1);
      return {
        prompt: fill(q, { T: full * size + left, e: size }), visual: restHtml(full * size + left, size, icon), hint: hint,
        input: { answer: full },
        explanation: fill(t(left === 1 ? 'q.rest.explainOne' : 'q.rest.explain'), { q: full, r: left })
      };
    }
    /* leftover: the same packs, asking for what is left outside the full groups. Small leftovers come up often. */
    if (type === 'leftover') {
      var lsize = rint(3, 5), lfull = rint(2, 4), lleft = rint(1, lsize - 1);
      return {
        prompt: fill(q, { T: lfull * lsize + lleft, e: lsize }), visual: restHtml(lfull * lsize + lleft, lsize, icon), hint: hint,
        input: { answer: lleft },
        explanation: fill(t(lleft === 1 ? 'q.leftover.explainOne' : 'q.leftover.explain'), { q: lfull, r: lleft })
      };
    }
    /* swap: changing the order of the two addends keeps the total (commutative). */
    if (type === 'swap') {
      var sa = rint(2, 8), sb = rint(1, 8);
      while (sb === sa) sb = rint(1, 8);
      return {
        prompt: fill(q, { a: sa, b: sb }), visual: joinHtml(sa, sb, pair[0], false, pair[1]), hint: hint,
        options: textOptions(sb + ' + ' + sa, [sa + ' + ' + (sb + 1), (sa + 1) + ' + ' + (sb + 1), sa + ' + ' + sa]),
        explanation: fill(t('q.swap.explain'), { a: sa, b: sb, T: sa + sb })
      };
    }
    /* swapTimes: turning the groups around keeps the total (commutative). */
    if (type === 'swapTimes') {
      var sg = rint(2, 5), se = rint(2, 6);
      while (se === sg) se = rint(2, 6);
      /* Each answer is drawn as its own groups, so the equivalent arrangement is seen, not only read. */
      var asGroups = function (g, e, correctOne) {
        return {
          html: '<span class="ops-option">' + optionGroupsHtml(g, e, icon) + '<span class="ops-option-name">' + g + ' × ' + e + '</span></span>',
          aria: g + ' × ' + e, correct: correctOne
        };
      };
      return {
        prompt: fill(q, { g: sg, e: se }), visual: groupsHtml(sg, se, icon), hint: hint,
        options: App.utils.shuffle([asGroups(se, sg, true), asGroups(sg, se + 1, false), asGroups(sg + 1, se, false)]),
        explanation: fill(t('q.swapTimes.explain'), { g: sg, e: se, T: sg * se })
      };
    }
    /* relation */
    var gl = rint(2, 5), el = rint(2, 6), Tl = gl * el;
    var division = Tl + ' ÷ ' + el + ' = ' + gl;
    return {
      prompt: fill(q, { T: Tl, e: el }), visual: groupsHtml(gl, el, icon), hint: fill(hint, { e: el }),
      options: textOptions(division, [
        Tl + ' ÷ ' + el + ' = ' + (gl + 1),
        Tl + ' ÷ ' + gl + ' = ' + (el + 1),
        Tl + ' + ' + el + ' = ' + gl
      ]),
      explanation: fill(t('q.relation.explain'), { T: Tl, e: el, g: gl })
    };
  }

  /* «¿Qué operación usarías?»: a short situation, four operations to choose. */
  function makePick(def) {
    /* Only the stories of the operation being practised, each one once per round. */
    if (!pickQueue.length) {
      pickQueue = App.utils.shuffle(DATA.picks.filter(function (p) { return p.op === def.id; }));
    }
    var item = pickQueue.shift();
    var answer = opEntry(item.op);
    var options = App.utils.shuffle(DATA.ops.filter(function (entry) { return entry.pick !== false; }).map(function (entry) {
      return {
        html: '<span class="op-sym">' + entry.symbol + '</span><span>' + t('answerName.' + entry.id) + '</span>',
        aria: t('answerName.' + entry.id),
        correct: entry.id === item.op
      };
    }));
    return {
      prompt: t('picks.prompt'),
      visual: '<p class="ops-story">' + t('picks.' + item.id) + '</p>',
      hint: t('picks.hint'),
      options: options,
      explanation: fill(t('pickExplain'), { op: t('answerName.' + answer.id) })
    };
  }

  /* The deal drawing's buttons: «Repartir» moves one piece into the next group; «Empezar de nuevo» rebuilds it. */
  /* Deals one piece: the next piece of the pool goes into the next group, in turn. */
  function dealOne(box) {
    var piece = box.querySelector('.ops-deal-pool .ops-deal-piece');
    if (!piece) return;
    var boxes = box.querySelectorAll('.ops-deal-group');
    var dealt = box.querySelectorAll('.ops-deal-group .ops-deal-piece').length;
    boxes[dealt % boxes.length].appendChild(piece);
    /* Nothing left to deal: «Repartir» goes away, the result shows and «Empezar de nuevo» appears. It stays hidden until then. */
    if (!box.querySelector('.ops-deal-pool .ops-deal-piece')) {
      box.querySelector('[data-deal="one"]').hidden = true;
      box.querySelector('.ops-check').hidden = false;
      box.querySelector('[data-deal="reset"]').hidden = false;
    }
  }

  /* A tap on a piece in the pool also deals it. «Repartir» is the main way. */
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    var button = target ? target.closest('[data-deal]') : null;
    var piece = target ? target.closest('.ops-deal-pool .ops-deal-piece') : null;
    var box = button ? button.closest('.ops-deal') : (piece ? piece.closest('.ops-deal') : null);
    if (!box) return;
    if (button && button.getAttribute('data-deal') === 'reset') {
      var total = parseInt(box.getAttribute('data-total'), 10);
      var groups = parseInt(box.getAttribute('data-groups'), 10);
      box.innerHTML = dealInner(total, groups, box.getAttribute('data-result'), box.getAttribute('data-ball') === '1');
      return;
    }
    dealOne(box);
  });
  /* The same for the keyboard: Enter or Space on a focused slice deals it. */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var piece = e.target.closest ? e.target.closest('.ops-deal-pool .ops-deal-piece') : null;
    if (!piece) return;
    e.preventDefault();
    dealOne(piece.closest('.ops-deal'));
  });

  /* The grouping drawing's buttons: «Agrupar» makes the next group of balls; «Empezar de nuevo» rebuilds it. */
  function frameGroupsOne(box) {
    var size = parseInt(box.getAttribute('data-size'), 10);
    var pool = box.querySelector('.ops-pack-pool');
    var left = pool.querySelectorAll('.ops-deal-ball').length;
    var empty = null, number = 0;
    box.querySelectorAll('.ops-deal-group').forEach(function (group, index) {
      if (!empty && !group.querySelector('.ops-deal-ball')) { empty = group; number = index + 1; }
    });
    if (!empty || left < size) return;
    /* Each group takes its own colour, so the balls of one group read apart from the next group's. */
    for (var k = 0; k < size; k += 1) {
      var ball = pool.querySelector('.ops-deal-ball');
      ball.setAttribute('data-group', String(((number - 1) % PACK_COLOURS) + 1));
      empty.appendChild(ball);
    }
    /* No full group is left: the balls that remain are the rest. They are outlined, the result shows and «Empezar de nuevo»
       appears. The reset keeps its place from the start (visibility, not hidden), so the buttons do not move. */
    if (left - size < size) {
      box.querySelector('[data-pack="reset"]').style.visibility = 'visible';
      pool.querySelectorAll('.ops-deal-ball').forEach(function (ball) { ball.classList.add('ops-left'); });
      /* A single ball left over blinks and carries its «resto» label, so the leftover is not missed. */
      if (left - size === 1) {
        var lone = pool.querySelector('.ops-deal-ball');
        lone.classList.add('ops-blink');
        lone.insertAdjacentHTML('afterend', '<span class="ops-tag ops-rest-tag">' + fill(t('ui.remainder'), { r: 1 }) + '</span>');
      }
      box.querySelector('[data-pack="one"]').hidden = true;
      /* The result and the calculator's line open only when the question is answered (they give it away). */
      box.querySelector('.ops-check').hidden = false;
    }
  }
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    var button = target ? target.closest('[data-pack]') : null;
    if (!button) return;
    var box = button.closest('.ops-pack');
    if (button.getAttribute('data-pack') === 'reset') {
      box.innerHTML = frameGroupsInner(parseInt(box.getAttribute('data-total'), 10),
        parseInt(box.getAttribute('data-size'), 10), box.getAttribute('data-result'), calcOf(box.getAttribute('data-calc')));
      return;
    }
    frameGroupsOne(box);
  });

  /* The names game's taps: a name is picked (tap it again to drop it), then a place is tapped to put it there. */
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    var box = target ? target.closest('.ops-names') : null;
    if (!box) return;
    var msg = box.querySelector('.ops-names-msg');
    if (target.closest('[data-names="reset"]')) {
      box.innerHTML = namesInnerOf(box);
      return;
    }
    var chip = target.closest('.ops-name-chip');
    if (chip && !chip.classList.contains('is-placed')) {
      var wasOn = chip.classList.contains('is-selected');
      box.querySelectorAll('.ops-name-chip').forEach(function (c) { c.classList.remove('is-selected'); });
      if (!wasOn) chip.classList.add('is-selected');
      msg.textContent = t(wasOn ? 'ui.namesPick' : 'ui.namesPlace');
      return;
    }
    var slot = target.closest('.ops-name-slot');
    if (!slot || slot.classList.contains('is-ok')) return;
    var selected = box.querySelector('.ops-name-chip.is-selected');
    if (!selected) { msg.textContent = t('ui.namesPick'); return; }
    if (selected.getAttribute('data-name') === slot.getAttribute('data-slot')) {
      slot.textContent = selected.textContent;
      /* The place had a name of its own; now it shows the name that was put there. */
      slot.removeAttribute('aria-label');
      slot.classList.add('is-ok');
      selected.classList.remove('is-selected');
      selected.classList.add('is-placed');
      msg.textContent = t('ui.namesRight');
      if (!box.querySelector('.ops-name-slot:not(.is-ok)')) {
        var done = box.querySelector('.ops-names-done');
        done.hidden = false;
        box.querySelector('[data-names="reset"]').style.visibility = 'visible';
        /* The line under the game says what has been achieved; the message above it
           only says that it went well. Saying the same sentence twice was noise. */
        msg.textContent = t('ui.namesRight');
      }
    } else {
      selected.classList.remove('is-selected');
      slot.classList.remove('is-wrong');
      void slot.offsetWidth;
      slot.classList.add('is-wrong');
      msg.textContent = t('ui.namesWrong');
    }
  });

  /* The powers game: a name goes in its place by tapping it and then the place, or by
     dragging it onto the place (see below). A wrong place shakes and the name stays free.
     The places are buttons, so the game can also be done with the keyboard. */
  function placePowerName(box, chip, slot) {
    var msg = box.querySelector('.power-names-msg');
    if (chip.getAttribute('data-name') === slot.getAttribute('data-slot')) {
      slot.textContent = chip.textContent;
      /* The empty place had a name of its own; now it shows the name that was put there. */
      slot.removeAttribute('aria-label');
      slot.classList.add('is-ok');
      chip.classList.remove('is-selected');
      chip.setAttribute('aria-pressed', 'false');
      chip.classList.add('is-placed');
      msg.textContent = t('power.namesRight');
      if (!box.querySelector('.power-slot:not(.is-ok)')) {
        msg.textContent = t('power.namesDone');
      }
    } else {
      chip.classList.remove('is-selected');
      chip.setAttribute('aria-pressed', 'false');
      slot.classList.remove('is-wrong');
      void slot.offsetWidth;
      slot.classList.add('is-wrong');
      msg.textContent = t('power.namesWrong');
    }
  }

  /* The powers game's taps: a name is picked (tap it again to drop it), then the place
     it goes is tapped. A drag is not a tap: the click that ends a drag is swallowed. */
  document.addEventListener('click', function (e) {
    if (powerDragJustEnded) return;
    var target = e.target.closest ? e.target : null;
    var box = target ? target.closest('.power-names') : null;
    if (!box) return;
    var msg = box.querySelector('.power-names-msg');
    var chip = target.closest('.power-chip');
    if (chip && !chip.classList.contains('is-placed')) {
      var wasOn = chip.classList.contains('is-selected');
      box.querySelectorAll('.power-chip').forEach(function (c) {
        c.classList.remove('is-selected');
        c.setAttribute('aria-pressed', 'false');
      });
      if (!wasOn) {
        chip.classList.add('is-selected');
        chip.setAttribute('aria-pressed', 'true');
      }
      msg.textContent = t(wasOn ? 'power.namesPick' : 'power.namesPlace');
      return;
    }
    var slot = target.closest('.power-slot');
    if (!slot || slot.classList.contains('is-ok')) return;
    var selected = box.querySelector('.power-chip.is-selected');
    if (!selected) { msg.textContent = t('power.namesPick'); return; }
    placePowerName(box, selected, slot);
  });

  /* Dragging a name to its place, as the points of the numbers game: the name follows
     the pointer and the place under it lights up. Let go on a free place, the name is
     put there, as a tap does; let go anywhere else, it stays where it was. A drag starts
     after a few pixels of movement, so a plain tap still picks the name. */
  var POWER_DRAG_PX = 6;
  var powerDrag = null;             /* { chip, box, ghost, moved, startX, startY } */
  var powerDragJustEnded = false;   /* swallows the click that follows a drop */

  function onPowerNamePointerDown(e) {
    if (e.button !== 0) return;
    var chip = e.target.closest ? e.target.closest('.power-chip') : null;
    if (!chip || chip.classList.contains('is-placed')) return;
    powerDrag = { chip: chip, box: chip.closest('.power-names'), ghost: null, moved: false, startX: e.clientX, startY: e.clientY };
    document.addEventListener('pointermove', movePowerName);
    document.addEventListener('pointerup', endPowerName);
    document.addEventListener('pointercancel', cancelPowerName);
  }

  /* The free place under the pointer, or null. */
  function powerSlotAt(x, y) {
    var el = document.elementFromPoint(x, y);
    var slot = el && el.closest ? el.closest('.power-slot') : null;
    return slot && !slot.classList.contains('is-ok') ? slot : null;
  }

  function movePowerName(e) {
    var d = powerDrag;
    if (!d) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.startX) + Math.abs(e.clientY - d.startY) < POWER_DRAG_PX) return;
      d.moved = true;
      d.chip.classList.add('is-dragging');
      d.ghost = document.createElement('span');
      d.ghost.className = 'power-ghost';
      d.ghost.setAttribute('aria-hidden', 'true');
      d.ghost.textContent = d.chip.textContent;
      document.body.appendChild(d.ghost);
    }
    d.ghost.style.left = e.clientX + 'px';
    d.ghost.style.top = e.clientY + 'px';
    var over = powerSlotAt(e.clientX, e.clientY);
    d.box.querySelectorAll('.power-slot').forEach(function (s) {
      s.classList.toggle('is-target', s === over);
    });
  }

  /* Ends the drag and clears what it showed; returns the drag that was running, or null. */
  function stopPowerDrag() {
    var d = powerDrag;
    document.removeEventListener('pointermove', movePowerName);
    document.removeEventListener('pointerup', endPowerName);
    document.removeEventListener('pointercancel', cancelPowerName);
    powerDrag = null;
    if (d) {
      d.chip.classList.remove('is-dragging');
      d.box.querySelectorAll('.power-slot.is-target').forEach(function (s) { s.classList.remove('is-target'); });
      if (d.ghost) d.ghost.remove();
    }
    return d;
  }

  function endPowerName(e) {
    var over = powerDrag && powerDrag.moved ? powerSlotAt(e.clientX, e.clientY) : null;
    var d = stopPowerDrag();
    if (!d || !d.moved) return;   /* a tap: the click does the work */
    powerDragJustEnded = true;
    setTimeout(function () { powerDragJustEnded = false; }, 300);
    if (over) placePowerName(d.box, d.chip, over);
  }

  function cancelPowerName() { stopPowerDrag(); }

  document.addEventListener('pointerdown', onPowerNamePointerDown);


  /* The join and take games' buttons. «Juntar» moves the second group into the first; «Quitar» crosses out the last ones. */
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    if (!target) return;
    var join = target.closest('[data-join]');
    if (join) {
      var jbox = join.closest('.ops-join');
      if (join.getAttribute('data-join') === 'reset') {
        jbox.innerHTML = joinFrameInner(parseInt(jbox.getAttribute('data-a'), 10), parseInt(jbox.getAttribute('data-b'), 10));
        return;
      }
      jbox.querySelector('.ops-join-total').hidden = false;
      join.hidden = true;
      jbox.querySelector('[data-join="reset"]').style.visibility = 'visible';
      jbox.querySelector('.ops-check').hidden = false;
      return;
    }
    var take = target.closest('[data-take]');
    if (!take) return;
    var tbox = take.closest('.ops-take');
    if (take.getAttribute('data-take') === 'reset') {
      tbox.innerHTML = takeFrameInner(parseInt(tbox.getAttribute('data-n'), 10), parseInt(tbox.getAttribute('data-remove'), 10),
        tbox.getAttribute('data-coin') === '1');
      return;
    }
    /* Only the balls (or coins) in the top pool are crossed out; the ones left below are not part of the pool. */
    var balls = tbox.querySelectorAll('.ops-pack-pool > .ops-deal-piece');
    var crossed = parseInt(tbox.getAttribute('data-remove'), 10);
    for (var i = balls.length - crossed; i < balls.length; i += 1) balls[i].classList.add('ops-cross');
    take.hidden = true;
    tbox.querySelector('.ops-take-rest').hidden = false;
    tbox.querySelector('[data-take="reset"]').style.visibility = 'visible';
    tbox.querySelector('.ops-check').hidden = false;
  });

  /* The fill and swap games' buttons. */
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    if (!target) return;
    var fillBtn = target.closest('[data-fill]');
    if (fillBtn) {
      var fbox = fillBtn.closest('.ops-fill');
      var need = parseInt(fbox.getAttribute('data-need'), 10);
      var have = parseInt(fbox.getAttribute('data-have'), 10);
      var mode = fbox.getAttribute('data-mode');
      if (fillBtn.getAttribute('data-fill') === 'reset') {
        fbox.innerHTML = fillFrameInner(need, have, mode);
        return;
      }
      var empty = fbox.querySelector('.ops-fill-empty');
      if (!empty) return;
      /* Only the hole fills: the items above stay where they are. */
      empty.outerHTML = fillItemHtml(mode, 'add', 'hole');
      var left = fbox.querySelectorAll('.ops-fill-empty').length;
      if (left > 0) {
        fbox.querySelector('.ops-fill-left').textContent = fill(t(mode === 'sub' ? 'ui.fillLeftSub' : 'ui.fillLeftAdd'), { m: left });
      } else {
        fbox.querySelector('.ops-fill-left').hidden = true;
        fillBtn.hidden = true;
        fbox.querySelector('.ops-check').hidden = false;
        fbox.querySelector('[data-fill="reset"]').style.visibility = 'visible';
      }
      return;
    }
    var swapBtn = target.closest('[data-swap]');
    if (swapBtn) {
      var sbox = swapBtn.closest('.ops-swap');
      var sa = parseInt(sbox.getAttribute('data-a'), 10);
      var sb = parseInt(sbox.getAttribute('data-b'), 10);
      if (swapBtn.getAttribute('data-swap') === 'reset') {
        sbox.innerHTML = swapFrameInner(sa, sb);
        return;
      }
      sbox.querySelector('.ops-swap-total').hidden = false;
      swapBtn.hidden = true;
      sbox.querySelector('[data-swap="reset"]').style.visibility = 'visible';
      sbox.querySelector('.ops-check').hidden = false;
    }
  });

  /* The check's answers: the right one shows ✓, opens the game's result (and the calculator's line, if any) and
     closes the question; a wrong one shows ✗ and is closed, with no penalty. */
  document.addEventListener('click', function (e) {
    var target = e.target.closest ? e.target : null;
    var option = target ? target.closest('[data-check-option]') : null;
    if (!option || option.disabled) return;
    var check = option.closest('.ops-check');
    if (!check || check.classList.contains('is-solved')) return;
    var msg = check.querySelector('.ops-check-msg');
    if (option.getAttribute('data-check-option') === '1') {
      check.classList.add('is-solved');
      option.textContent = option.textContent + ' ✓';
      check.querySelectorAll('[data-check-option]').forEach(function (b) { b.disabled = true; });
      msg.textContent = t('ui.checkRight');
      check.parentNode.querySelectorAll(':scope > .ops-deal-result, :scope > .ops-calc, :scope > .ops-calc-parts').forEach(function (el) {
        el.hidden = false;
      });
    } else {
      option.textContent = option.textContent + ' ✗';
      option.disabled = true;
      msg.textContent = t('ui.checkWrong');
    }
  });

  App.activityFlow.setup({
    toolId: 'operation-concepts',
    pairedTest: true,
    test: 'options',
    /* Typed numbers are checked with a hint, then the explanation. The choice questions stay as options. */
    socratic: true,
    typedAnswers: true,
    activities: ACTIVITIES,
    menuBackKey: 'ui.otherOps',
    testVisuals: true,
    testVisualClass: 'ops-visual',
    extraMarkup: POWER_HTML + '\n' + FAC_HTML,
    extraScreens: ['#screenPower', '#screenPowerEnd', '#screenFactorial'],
    visualHtml: drawingHtml,
    gameHtml: gameHtml,
    introCopy: function (i, def) {
      return {
        title: t('ops.' + def.id + '.intro.' + (i + 1) + '.title'),
        text: t('ops.' + def.id + '.intro.' + (i + 1) + '.text')
      };
    },
    realText: function (i, def) { return t('ops.' + def.id + '.real.' + (i + 1)); },
    buildRound: buildRound,
    makeQuestion: makeQuestion,
    backHref: '../../'
  });
})();
