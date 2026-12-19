/* ============================================================
   Calculia — Pares e impares: the shared drawings and rules.

   The three pages of the activity use these: tools/parity-learn (the
   explanation and the test), tools/parity-group-basic and
   tools/parity-group-big (the sets game, parity-group.js). They all
   draw a number as balls in pairs, explain a right answer and give
   the last-digit help. The texts come from each page's
   strings.<locale>.js under the same keys.

   Exposes window.App.parity.
   ============================================================ */
(function () {
  'use strict';

  var fill = App.utils.fill;
  function t(key, params) { return App.i18n.t(key, params); }

  /* Colours of the balls. Each pair takes the next colour of pairColors; the leftover ball
     (odd numbers) paints in leftoverColor, which is not in the list. */
  var pairColors = ['#1565C0', '#2E7D32', '#6A1B9A', '#00838F', '#AD1457', '#5D4037'];
  var leftoverColor = '#E65100';

  function isEven(n) { return n % 2 === 0; }
  function wordFor(n) { return t(isEven(n) ? 'wordEven' : 'wordOdd'); }
  function format(n) { return n.toLocaleString(App.i18n.locale() === 'en' ? 'en-US' : 'es-ES'); }

  /* ---- Balls ----
     n balls numbered 1..n, as HTML. Each pair is a column: the ball with the lower number sits on
     top, the one above it below, so "1 con 2" reads as one pair. Both balls of a pair share its
     colour, and each pair has a colour of its own. The leftover ball (odd n) stands alone in the
     leftover colour. The pairing shape IS the answer. */
  function ballHtml(number, color, leftover) {
    return '<span class="' + (leftover ? 'parity-ball parity-leftover' : 'parity-ball parity-pair') +
      '" style="background-color:' + color + '">' + number + '</span>';
  }

  function dotsHtml(n) {
    var pairs = Math.floor(n / 2);
    var html = '';
    for (var i = 0; i < pairs; i += 1) {
      var color = pairColors[i % pairColors.length];
      html += '<div class="parity-ball-pair">' + ballHtml(2 * i + 1, color, false) + ballHtml(2 * i + 2, color, false) + '</div>';
    }
    if (n % 2) html += '<div class="parity-ball-pair">' + ballHtml(n, leftoverColor, true) + '</div>';
    var label = pairs + ' ' + t('pairCount', { count: pairs }) + (n % 2 ? ', ' + t('oneLeftWord') : '');
    return '<div class="parity-dots" role="img" aria-label="' + label + '">' + html + '</div>';
  }

  /* The help of a question follows the rule (the last digit): the number with its last
     digit highlighted, and only the balls of that digit. 24 shows the 4 and four balls.
     A one-digit number is its own last digit, so it gets no help: the help would repeat it. */
  function lastDigitHelp(n) {
    if (n < 10) return '';
    var text = format(n);
    var d = n % 10;
    var num = text.slice(0, -1) + '<span class="parity-help-digit">' + text.slice(-1) + '</span>';
    var balls = d === 0 ? '<span class="parity-zero-text">' + t('zeroLabel') + '</span>' : dotsHtml(d);
    return '<p class="parity-help-number">' + num + '</p>' + balls;
  }

  /* The explanation of a right answer. As text (marked false) or as marked HTML (true): the number
     and its parity word take the colour of the parity, and the key words are bold. Both come from
     the same strings, so they say the same thing.

     The explanation says what the person can see:
       - the dots block shows the balls, so it counts the pairs;
       - a written number with one digit is paired up whole (it is its own last digit, so it is
         never talked about as "the last digit");
       - a written number with two digits or more is explained by its last digit. */
  function explanationOf(item, marked) {
    var n = item.a;
    var even = isEven(n);
    var mark = function (s) {
      return marked ? '<strong class="parity-mark ' + (even ? 'parity-mark-even' : 'parity-mark-odd') + '">' + s + '</strong>' : s;
    };
    var bold = function (s) { return marked ? '<strong>' + s + '</strong>' : s; };
    var pairs = Math.floor(n / 2);
    var args = {
      a: mark(format(n)),
      d: bold(String(n % 10)),
      p: mark(wordFor(n)),
      k: bold(t('oneWord')),
      kp: bold(String(pairs)),
      kw: bold(t('pairCount', { count: pairs }))
    };
    if (item.block.kind === 'dots') {
      /* Zero or one ball: there is no pair to count, so the explanation is the plain one. */
      if (n < 2) return fill(t(even ? 'explainSingleEven' : 'explainSingleOdd'), args);
      return fill(t(even ? 'explainDotsEven' : 'explainDotsOdd'), args);
    }
    if (n < 10) return fill(t(even ? 'explainSingleEven' : 'explainSingleOdd'), args);
    return fill(t('explainLast'), args);
  }

  /* ---- The tile of the cards ----
     The pictogram of the two activities that group numbers is the very tile
     the person drags in the game: a rounded square in the accent colour with
     the number in its ink. It is drawn as SVG and not as an emoji so it keeps
     the theme: the colours come from the tokens, as the tile in the game.

     The numbers are the frontier of the two ranges: 9 is the last number of
     the first one and 10 the first of the second, so the two cards show the
     line the lesson crosses. */
  function tile(n) {
    return '<svg class="parity-tile" viewBox="0 0 56 56" width="56" height="56" aria-hidden="true" focusable="false">' +
      '<rect x="0" y="0" width="56" height="56" rx="13" style="fill: var(--accent)"></rect>' +
      '<text x="28" y="29" text-anchor="middle" dominant-baseline="central" ' +
      'style="fill: var(--color-on-accent); font-family: var(--font-text); font-size: 34px; font-weight: 700">' +
      n + '</text></svg>';
  }

  window.App.parity = {
    pairColors: pairColors,
    leftoverColor: leftoverColor,
    isEven: isEven,
    wordFor: wordFor,
    format: format,
    ballHtml: ballHtml,
    dotsHtml: dotsHtml,
    lastDigitHelp: lastDigitHelp,
    explanationOf: explanationOf,
    tile: tile
  };
})();
