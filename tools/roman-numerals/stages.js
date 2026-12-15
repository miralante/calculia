/* ============================================================
   Calculia — Roman numerals: the three stages of the explanation, as
   HTML for the activity flow (assets/js/activity-flow.js).

     intro     one slide per symbol of the carousel (I, V, X, IV, IX, VI,
               XI), with its caption in the letters' colours
     real      the famous Roman numerals (a century, a clock, a monarch),
               one at a time with ← →; each shows its colored formula
     reminder  the I/V/X table and the subtract and add rules, read once
               more before the test

   Exposes window.App.romanNumeralsStages with intro(), real(),
   symbolHtml(key), famousHtml(item) and reminderHtml().
   ============================================================ */
(function () {
  'use strict';

  var M = App.romanNumeralsModel;
  var D = App.RomanDecomposition;
  var t = M.t;
  var CAROUSEL_ORDER = M.CAROUSEL_ORDER;
  var wrapRomanLetters = M.wrapRomanLetters;
  var wrapTrailingRoman = M.wrapTrailingRoman;
  var coloredCaption = M.coloredCaption;
  var paintFamousPhrase = M.paintFamousPhrase;
  var letterClass = M.letterClass;

  /* One symbol slide: the symbol in its colours, then its caption. The
     figure has a text alternative with the letters spaced out, so a
     screen reader announces "I V" and not "IV" run together. */
  function symbolHtml(key) {
    var label = t('carousel.' + key + '.label');
    return '<span class="carousel-figure roman-symbol" role="img" aria-label="' + label.split('').join(' ') + '">' +
      wrapRomanLetters(label) + '</span>' +
      '<p class="carousel-caption">' + coloredCaption(key, t('carousel.' + key + '.caption')) + '</p>';
  }

  /* The famous numeral: its label, then the sentence that explains it,
     with the stepped formula ("10+10=20, 20+1=21") in colours. The
     sentence is cut at its colon, which the formula follows. */
  function famousHtml(item) {
    var label = item.label || item.roman;
    var phrase = t('famous.' + item.factKey);
    var colon = phrase.lastIndexOf(':');
    var lead = colon >= 0 ? phrase.slice(0, colon + 1) : phrase;
    return '<div class="famoso-ejemplo" role="img" aria-label="' + label + '">' + wrapTrailingRoman(label) + '</div>' +
      '<p class="famous-text">' + paintFamousPhrase(item.roman, lead) + ' ' +
      D.decompositionFormula(DATA.decompose(item.roman)) + '</p>';
  }

  /* The equals part of a rule example. A pair (IV, IX) shows the
     subtraction "5 − 1 = 4"; more than one chunk shows the sum
     "5 + 1 = 6". Each number takes the colour of its letter. */
  function formatEquals(deco) {
    if (deco.mode === 'subtract') {
      var big = deco.chunks[0].letters[1];
      var small = deco.chunks[0].letters[0];
      return ' = <span aria-hidden="true" class="letter-' + big.toLowerCase() + '">' + ROMAN_VALUES[big] + '</span>' +
        ' − <span aria-hidden="true" class="letter-' + small.toLowerCase() + ' letter-subtract">' + ROMAN_VALUES[small] + '</span>' +
        ' = <span aria-hidden="true" class="letter-' + small.toLowerCase() + ' letter-subtract">' + deco.total + '</span>';
    }
    if (deco.chunks.length > 1) {
      var parts = deco.chunks.map(function (chunk) {
        return '<span aria-hidden="true" class="letter-' + chunk.letters[0].toLowerCase() + '">' + chunk.value + '</span>';
      });
      var totalLetter = deco.chunks[0].letters[0];
      return ' = ' + parts.join(' + ') +
        ' = <span aria-hidden="true" class="letter-' + totalLetter.toLowerCase() + '">' + deco.total + '</span>';
    }
    var singleLetter = deco.tokens[0].letter;
    return ' = <span aria-hidden="true" class="letter-' + singleLetter.toLowerCase() + '">' + deco.total + '</span>';
  }

  /* One rule example: the numeral letter by letter, then its equals. */
  function ruleExampleHtml(roman) {
    var deco = DATA.decompose(roman);
    var join = deco.tokens.map(function (tok) {
      return '<span class="ltr ltr-' + tok.letter + (tok.sign === '-' ? ' letter-subtract' : '') + '">' + tok.letter + '</span>';
    }).join('');
    return '<div class="rule-example"><span class="roman-join">' + join + '</span>' +
      '<span class="rule-equals">' + formatEquals(deco) + '</span></div>';
  }

  /* The reminder: the value of each letter, then the two rules with
     two examples each. The examples are read in pairs, the sum on the
     left and the subtraction on the right (VI | IV, then XI | IX). */
  function reminderHtml() {
    var pills = DATA.symbols.map(function (s) {
      return '<div class="symbol-pill">' +
        '<span aria-hidden="true" class="pill-letter ' + letterClass(s.roman) + '">' + s.roman + '</span>' +
        '<span aria-hidden="true" class="pill-value ' + letterClass(s.roman) + '">' + s.value + '</span>' +
        '<span class="pill-caption">' + t('symbol{' + s.roman + '}') + '</span></div>';
    }).join('');
    return '<p class="ref-text">' + t('referenceText') + '</p>' +
      '<div class="card stack act-symbols-card"><div class="symbols-row">' + pills + '</div></div>' +
      '<div class="card stack rule-card"><div class="rule-grid">' +
      '<p class="rule-title rule-title-add">' + t('ruleAdd') + '</p>' +
      '<p class="rule-title rule-title-subtract">' + t('ruleSubtract') + '</p>' +
      ruleExampleHtml('VI') + ruleExampleHtml('IV') +
      ruleExampleHtml('XI') + ruleExampleHtml('IX') +
      '</div></div>';
  }

  App.romanNumeralsStages = {
    /* The slides of the explanation, one per symbol, in the carousel order. */
    intro: function () {
      return CAROUSEL_ORDER.map(function (key) { return { visual: key }; });
    },
    /* The famous numerals of the locale, in order. */
    real: function () {
      return M.famousFor().map(function (item) { return { visual: item }; });
    },
    symbolHtml: symbolHtml,
    famousHtml: famousHtml,
    reminderHtml: reminderHtml
  };
})();
