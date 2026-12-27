/* ============================================================
   Calculia — roman-numerals: the model (no page in it).
   The questions, the numbers and the drawings as HTML text. Nothing here
   touches the page, so it can be checked on its own. The page and the flow
   are in app.js, which reads these names from App.romanNumeralsModel.
   ============================================================ */
(function () {
  'use strict';

  function t(key, params) { return App.i18n.t(key, params); }

  var CAROUSEL_ORDER = ['i', 'v', 'x', 'vi', 'xi', 'iv', 'ix'];
  function wrapRomanLetters(raw) {
    if (!raw) return '';
    return raw.split('').map(function (ch, i, arr) {
      if (ch === 'I' || ch === 'V' || ch === 'X') {
        var subtract = ch === 'I' && i + 1 < arr.length && (arr[i + 1] === 'V' || arr[i + 1] === 'X');
        var cls = 'letter-' + ch.toLowerCase() + (subtract ? ' letter-subtract' : '');
        return '<span aria-hidden="true" class="' + cls + '">' + ch + '</span>';
      }
      return ch;
    }).join('');
  }

  function wrapTrailingRoman(label) {
    if (!label) return '';
    var suffixStart = label.length;
    while (suffixStart > 0) {
      var ch = label.charAt(suffixStart - 1);
      if (ch === 'I' || ch === 'V' || ch === 'X') {
        suffixStart -= 1;
      } else {
        break;
      }
    }
    if (suffixStart === label.length) return label; /* no I/V/X at all */
    var head = label.slice(0, suffixStart);
    var tail = label.slice(suffixStart);
    var coloredTail = wrapRomanLetters(tail);
    return head + coloredTail;
  }

  /* The values of the {I}, {V}, {X}... marks of a text: each letter, or its
     number, in its colour. */
  function romanMarks(isSubtract) {
    var iClass = 'letter-i' + (isSubtract ? ' letter-subtract' : '');
    function mark(cls, text) { return '<span aria-hidden="true" class="' + cls + '">' + text + '</span>'; }
    return {
      V: mark('letter-v', 'V'), X: mark('letter-x', 'X'), I: mark(iClass, 'I'),
      v: mark('letter-v', '5'), x: mark('letter-x', '10'), i: mark(iClass, '1'),
      i4: mark(iClass, '4'), i6: mark(iClass, '6'), i9: mark(iClass, '9'),
      i11: mark(iClass, '11'), i19: mark(iClass, '19')
    };
  }

  function carouselCaption(key) {
    return t('carousel.' + key + '.caption', romanMarks(key === 'iv' || key === 'ix'));
  }

  function famousPhrase(item) {
    var hasSubtract = DATA.decompose(item.roman).tokens.some(function (tok) { return tok.sign === '-'; });
    return t('famous.' + item.factKey, romanMarks(hasSubtract));
  }

  function famousFor() {
    var locale = App.i18n.locale();
    return DATA.famousRomans.filter(function (f) { return !f.locale || f.locale === locale; });
  }

  function totalColorClass(deco) {
    if (deco.mode === 'subtract') return 'letter-i letter-subtract';
    return 'letter-' + deco.chunks[0].letters[0].toLowerCase();
  }

  function speakForQuiz(entry) {
    var mode = entry.mode;
    var item = entry.item;
    if (mode === 'romanToNumber') {
      /* Stimulus to read: the letters as-is. */
      return item.roman;
    }
    if (mode === 'centuryToNumber') {
      /* "Twentieth century" → "Twentieth " + ordinal(item.n) */
      return t('centuryRomanLabel', { roman: ordinalFor(item.n) });
    }
    if (mode === 'numberToRoman') {
      /* The decimal number is shown: read as cardinal, not as ordinal
         (TTS for "nineteen" sounds natural; for "nineteenth" it
         would sound obscure for a number that appears alone on
         screen). */
      return cardinalFor(item.n);
    }
    /* monarchToNumber: monarch name + ordinal ("Felipe sixth",
       "Henry eighth"). The name already comes in the active locale
       (es/en) from DATA.monarchs. */
    return item.name + ' ' + ordinalFor(item.n);
  }

  function ordinalFor(n) {
    var text = t('ordinales.' + n);
    /* t() returns the key itself when missing; in that case we fall
       back to the cardinal so we don't stay silent. */
    if (text === 'ordinales.' + n) return cardinalFor(n);
    return text;
  }

  function cardinalFor(n) {
    var text = t('cardinales.' + n);
    if (text === 'cardinales.' + n) return String(n);
    return text;
  }

  function letterClass(letter) { return 'letter-' + letter.toLowerCase(); }

  function romanFor(n) {
    var found = DATA.numbers.filter(function (x) { return x.n === n; })[0];
    return found ? found.roman : '';
  }

  function sourcePool(level) {
    if (level.pool === 'monarchs') {
      return DATA.monarchs[App.i18n.locale()] || DATA.monarchs.es;
    }
    return DATA.numbers.filter(function (x) { return x.n >= level.min && x.n <= level.max; });
  }

  /* The practice levels: every level of the activity except the mixed test. */
  function baseLevels() {
    return DATA.levels.filter(function (n) {
      return n.pool !== 'random' && n.mode !== 'random';
    });
  }

  function entryKey(entry) {
    var item = entry.item || {};
    return (item.id || item.n) + '|' + entry.mode;
  }

  function itemsForLevel(level) {
    if (level.pool === 'random' || level.mode === 'random') {
      var modes = baseLevels();
      var out = [];
      for (var i = 0; i < DATA.perRound; i++) {
        /* Redraw if the pick repeats the previous question, for the same
           reason as spreadRepeats above. */
        var entry, tries = 0;
        do {
          var baseLevel = modes[Math.floor(Math.random() * modes.length)];
          var basePool = sourcePool(baseLevel);
          entry = { item: App.utils.shuffle(basePool)[0], mode: baseLevel.mode };
          tries += 1;
        } while (out.length && tries < 10 &&
                 entryKey(entry) === entryKey(out[out.length - 1]));
        out.push(entry);
      }
      return out;
    }
    var pool = sourcePool(level);
    var reps = DATA.repetitions || 1;
    /* A round has DATA.perRound questions (ten, the suite's standard): the practice
       takes perRound / repetitions different items and each one comes `repetitions` times. */
    var picked = App.utils.shuffle(pool).slice(0, DATA.perRound / reps).map(function (item) {
      return { item: item, mode: level.mode };
    });
    var repeated = [];
    for (var r = 0; r < reps; r++) {
      repeated = repeated.concat(picked);
    }
    return App.utils.spreadRepeats(repeated, entryKey);
  }

  function realContext(key) {
    var text = t(key);
    return text !== key ? text : '';
  }

  function pickHint(roman, chosen) {
    if (!roman) return t('pistaGeneral', { elegida: chosen });
    if (roman.indexOf('IX') !== -1) return t('pistaIX', { elegida: chosen });
    if (roman.indexOf('IV') !== -1) return t('pistaIV', { elegida: chosen });
    if (roman.indexOf('XI') !== -1) return t('pistaXI', { elegida: chosen });
    if (roman.indexOf('X') !== -1) return t('pistaX', { elegida: chosen });
    if (roman.indexOf('V') !== -1) return t('pistaV', { elegida: chosen });
    if (roman.indexOf('I') !== -1) return t('pistaI', { elegida: chosen });
    return t('pistaGeneral', { elegida: chosen });
  }

  /* The value of a chunk in a breakdown, coloured by its primary letter (the subtract
     colouring for a pair, as in screens.js and decomposition.js). */
  function coloredChunkValue(chunk) {
    var primaryLetter = chunk.letters[chunk.letters.length - 1];
    var cls = 'letter-' + primaryLetter.toLowerCase() + (chunk.pair ? ' letter-subtract' : '');
    return '<span class="' + cls + '">' + chunk.value + '</span>';
  }

  App.romanNumeralsModel = {
    t: t,
    coloredChunkValue: coloredChunkValue,
    CAROUSEL_ORDER: CAROUSEL_ORDER,
    wrapRomanLetters: wrapRomanLetters,
    wrapTrailingRoman: wrapTrailingRoman,
    carouselCaption: carouselCaption,
    famousPhrase: famousPhrase,
    famousFor: famousFor,
    totalColorClass: totalColorClass,
    speakForQuiz: speakForQuiz,
    ordinalFor: ordinalFor,
    cardinalFor: cardinalFor,
    letterClass: letterClass,
    romanFor: romanFor,
    sourcePool: sourcePool,
    baseLevels: baseLevels,
    entryKey: entryKey,
    itemsForLevel: itemsForLevel,
    realContext: realContext,
    pickHint: pickHint
  };
})();
