/* ============================================================
   Calculia — Roman numerals: the breakdown of a number into chunks,
   and its HTML for the quiz and for the examples.

   These helpers return markup; they paint nothing. The activity flow
   places the markup (question.visual, question.explanationVisual and
   the examples of the explanation), so this file has no DOM access.

   Exposes window.App.RomanDecomposition:
     decompositionHtml(roman, revealTotal)  the panel of the numeral
     decompositionFormula(deco)             the stepped formula, in colours
   ============================================================ */
(function () {
  'use strict';

  var M = App.romanNumeralsModel;
  var totalColorClass = M.totalColorClass;
  var coloredChunkValue = M.coloredChunkValue;

  /* From the decomposition into chunks, builds the list of "pieces"
     shown in the letters row of the panel:
     - a run of the same letter alone (e.g. "XX", "III") is expanded
       letter by letter ("X" + "X"), because there is no other
       different letter to group it with — without expanding, a
       single "XX"/20 chip would not show any operation.
     - a subtract-add pair alone (e.g. "IV" alone) stays as a single
       chip with both letters inside (the smaller in red): there
       is nothing else to combine it with.
     - inside a mixed number (e.g. "XIV"): a run is painted as a
       single chip (e.g. "III" in "VIII"), but a subtract-add pair
       IS split into its two letters with its own sign (e.g.
       "X" − "I" + "V"), because fusing it would hide the
       subtraction behind a misleading "+" between chunks.
     Each piece is { letters, value, sign } where sign is '-' only
     for the letter that subtracts from an already split pair. */
  function decompositionPieces(deco) {
    var pieces = [];
    deco.chunks.forEach(function (chunk) {
      if (chunk.pair && deco.chunks.length > 1) {
        pieces.push({ letters: chunk.letters[0], value: ROMAN_VALUES[chunk.letters[0]], sign: '-' });
        pieces.push({ letters: chunk.letters[1], value: ROMAN_VALUES[chunk.letters[1]], sign: '+' });
      } else if (!chunk.pair && deco.chunks.length === 1 && chunk.letters.length > 1) {
        chunk.letters.split('').forEach(function (letter) {
          pieces.push({ letters: letter, value: ROMAN_VALUES[letter], sign: '+' });
        });
      } else {
        pieces.push({ letters: chunk.letters, value: chunk.value, sign: '+', pair: chunk.pair });
      }
    });
    return pieces;
  }

  /* HTML of the stepped formula. Subtract pairs (IV, IX) are atomic
     ("5 − 1" / "10 − 1") because there's nothing else to combine them
     with, and the subtract rule is the lesson. Everything else walks
     the chunks one at a time so each new sum builds on the previous
     partial: "III" → "1+1=2, 2+1=3", "XXI" → "10+10=20, 20+1=21",
     "VI" → "5+1=6". A single letter (X, V, I) gives its coloured
     value, since it has no operation to show. The numerals keep the
     colour code (I→blue, V→green, X→orange, subtract→red) used by the
     explanation and the reminder. */
  function decompositionFormula(deco) {
    var totalCls = totalColorClass(deco);
    if (deco.mode === 'subtract') {
      var big = deco.chunks[0].letters[1];
      var small = deco.chunks[0].letters[0];
      return '<span class="letter-' + big.toLowerCase() + '">' + ROMAN_VALUES[big] + '</span>' +
        '−<span class="letter-' + small.toLowerCase() + ' letter-subtract">' + ROMAN_VALUES[small] + '</span>' +
        '=<span aria-hidden="true" class="' + totalCls + '">' + deco.total + '</span>';
    }
    if (deco.chunks.length === 1) {
      /* Single chunk that's a run of identical letters (XX, III,
         VIII → "5+1+1+1"): expand letter-by-letter and walk the
         running partial so the result reads as an accumulated sum
         like "10+10=20" or "1+1=2, 2+1=3", instead of the odd
         "20=20" / "3=3". */
      var letters = deco.chunks[0].letters.split('');
      var partial = 0;
      var steps = letters.map(function (letter, idx) {
        var cls = 'letter-' + letter.toLowerCase();
        if (idx === 0) {
          partial = ROMAN_VALUES[letter];
          return '<span class="' + cls + '">' + ROMAN_VALUES[letter] + '</span>';
        }
        var left = '<span class="deco-partial">' + partial + '</span>+<span class="' + cls + '">' + ROMAN_VALUES[letter] + '</span>';
        partial += ROMAN_VALUES[letter];
        return left + '=<span aria-hidden="true" class="' + totalCls + '">' + partial + '</span>';
      });
      return steps.join(', ');
    }
    /* Walk the chunks: a subtract pair becomes a standalone
       "<big>−<small>=<value>" step, followed by its sum step onto the
       running partial; the first non-pair chunk is suspended and
       dropped so the chain doesn't read "5, 5+1=6". */
    var chain = [];
    var running = 0;
    for (var idx = 0; idx < deco.chunks.length; idx++) {
      var chunk = deco.chunks[idx];
      if (chunk.pair) {
        var bigL = chunk.letters[1];
        var smallL = chunk.letters[0];
        chain.push(
          '<span class="letter-' + bigL.toLowerCase() + '">' + ROMAN_VALUES[bigL] + '</span>' +
          '−<span class="letter-' + smallL.toLowerCase() + ' letter-subtract">' + ROMAN_VALUES[smallL] + '</span>' +
          '=<span aria-hidden="true" class="letter-' + smallL.toLowerCase() + ' letter-subtract">' + chunk.value + '</span>'
        );
        if (running > 0) {
          chain.push(
            '<span class="deco-partial">' + running + '</span>+' + coloredChunkValue(chunk) +
            '=<span aria-hidden="true" class="' + totalCls + '">' + (running + chunk.value) + '</span>'
          );
        }
        running += chunk.value;
      } else if (idx === 0) {
        chain.push(coloredChunkValue(chunk));
        running = chunk.value;
      } else {
        var left2 = '<span class="deco-partial">' + running + '</span>+' + coloredChunkValue(chunk);
        running += chunk.value;
        chain.push(left2 + '=<span aria-hidden="true" class="' + totalCls + '">' + running + '</span>');
      }
    }
    if (deco.chunks[0] && !deco.chunks[0].pair) {
      chain.shift();
    }
    return chain.join(', ');
  }

  /* HTML of the decomposition panel of a numeral, or '' when there is
     nothing to show.
     - The letters, each with its value, always (unless the numeral is a
       single piece, see below).
     - revealTotal also adds the stepped formula with the total. It stays
       off while the question is open, so the round does not do the sum for
       the user: the total is shown when the round resolves.
     A numeral that is a single piece (a lone subtract pair IV/IX, or a
     single letter I/V/X) has nothing to decompose and its value IS the
     answer, so its panel is hidden until the round resolves. An empty
     roman (numberToRoman: the numeral is the answer) hides the panel. */
  function decompositionHtml(roman, revealTotal) {
    if (!roman) return '';
    var deco = DATA.decompose(roman);
    var pieces = decompositionPieces(deco);
    if (!revealTotal && pieces.length === 1) return '';

    var tokens = pieces.map(function (piece, i) {
      var op = i > 0 ? '<span class="deco-op">' + (piece.sign === '-' ? '−' : '+') + '</span>' : '';
      var subtractChip = !piece.pair && piece.sign === '-';
      var chars = piece.letters.split('');
      var lettersHtml = chars.map(function (letter, li) {
        var subtractLetter = piece.pair ? li === 0 : subtractChip;
        return '<span class="letter-' + letter.toLowerCase() + (subtractLetter ? ' letter-subtract' : '') + '">' + letter + '</span>';
      }).join('');
      var uniform = chars.every(function (ch) { return ch === chars[0]; });
      var cls = 'deco-token' + (subtractChip ? ' letter-subtract' : (piece.pair ? '' : (uniform ? ' letter-' + chars[0].toLowerCase() : '')));
      return op + '<span class="' + cls + '"><span class="deco-letters">' + lettersHtml +
        '</span><span class="deco-token-value">' + piece.value + '</span></span>';
    }).join('');

    var html = '<div class="deco-row">' + tokens + '</div>';
    if (deco.tokens.length > 1 && revealTotal) {
      html += '<div class="deco-row deco-formula"><span class="deco-formula-text">' +
        decompositionFormula(deco) + '</span></div>';
    }
    return '<div class="decomposition">' + html + '</div>';
  }

  App.RomanDecomposition = {
    decompositionHtml: decompositionHtml,
    decompositionFormula: decompositionFormula
  };
})();
