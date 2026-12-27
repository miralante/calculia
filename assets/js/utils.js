/* ==========================================================================
   Calculia — Shared utilities
   Exposes window.App.utils
   Load with: <script src="../../assets/js/utils.js"></script>
   ========================================================================== */
(function () {
  'use strict';

  window.App = window.App || {};

  /**
   * Shuffles a copy of the array (Fisher-Yates).
   * Never use sort(() => Math.random() - 0.5).
   */
  function shuffle(array) {
    var copy = array.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /* State for drawRound: pools of un-handed-out elements, keyed by the
     string the activity passes. Each activity should pick a key that
     uniquely identifies the round (e.g. '<activity>:<level>:<slot>'),
     so two concurrent rounds of the same activity don't share state. */
  var drawPools = {};

  /**
   * Returns one element from `list` per call, with no repeats within
   * the same round. When the pool is empty, it is reshuffled; the first
   * element of the new pool is swapped with the second if it would be
   * identical to the last element handed out (two identical questions
   * in a row read as a "Siguiente" button that does nothing).
   *
   * The first argument is a string the activity uses to identify the
   * pool; pass a different one for each round so the bag is refilled.
   */
  function drawRound(key, list) {
    var pool = drawPools[key];
    if (!pool || pool.i >= pool.orden.length) {
      var fresh = shuffle(list);
      if (pool && fresh.length > 1 && fresh[0] === pool.last) {
        var swap = fresh[1];
        fresh[1] = fresh[0];
        fresh[0] = swap;
      }
      pool = drawPools[key] = {
        orden: fresh,
        i: 0,
        last: pool ? pool.last : null
      };
    }
    pool.last = pool.orden[pool.i];
    return pool.orden[pool.i++];
  }

  /**
   * Clears every pool tracked by drawRound. Activities call this at the
   * start of each round (or round + reinforce) so the bag is filled
   * fresh from the pool list, instead of carrying state from a previous
   * round.
   */
  function drawRoundReset() {
    drawPools = {};
  }

  /** True if `list` has two adjacent entries with the same keyFn. */
  function hasAdjacentRepeat(list, keyFn) {
    for (var i = 1; i < list.length; i++) {
      if (keyFn(list[i]) === keyFn(list[i - 1])) return true;
    }
    return false;
  }

  /**
   * Shuffles `list` while making sure two entries with the same key
   * never end up side by side. The repetition itself is allowed (the
   * activity may want the same number asked twice); the constraint is
   * only that no two copies of the same entry are adjacent. Two
   * adjacent identical questions make the "Siguiente" button read as
   * dead: the click works but the screen does not change.
   *
   * Reshuffle up to 20 times; if luck is against us, fall back to
   * filling even positions with the most-repeated keys first, then
   * odd ones, so two copies of the same entry cannot sit next to each
   * other. `keyFn(entry)` is the identity of a single question (the
   * same number in the same mode is the same question).
   */
  function spreadRepeats(list, keyFn) {
    for (var attempt = 0; attempt < 20; attempt++) {
      var shuffled = shuffle(list);
      if (!hasAdjacentRepeat(shuffled, keyFn)) return shuffled;
    }
    var byKey = {};
    list.forEach(function (e) {
      var k = keyFn(e);
      (byKey[k] = byKey[k] || []).push(e);
    });
    var flat = [];
    Object.keys(byKey)
      .sort(function (a, b) { return byKey[b].length - byKey[a].length; })
      .forEach(function (k) { flat = flat.concat(byKey[k]); });
    var out = new Array(flat.length);
    var slot = 0;
    for (var i = 0; i < flat.length; i++) {
      out[slot] = flat[i];
      slot += 2;
      if (slot >= flat.length) slot = 1;
    }
    return out;
  }

  /**
   * Picks up to `count` entries from `candidates`, shuffled, with no two
   * sharing the same keyFn(entry). Use it when a round must not ask the
   * same question twice (even in different slides). If there are fewer
   * distinct keys than `count`, the result is shorter; the caller decides
   * what to do then.
   */
  function drawUnique(candidates, keyFn, count) {
    var pool = shuffle(candidates);
    var out = [];
    var used = {};
    for (var i = 0; i < pool.length && out.length < count; i++) {
      var k = keyFn(pool[i]);
      if (used[k]) continue;
      used[k] = true;
      out.push(pool[i]);
    }
    return out;
  }

  /** Shortcut for querySelector. */
  function $(selector) {
    return document.querySelector(selector);
  }

  /** Shortcut for querySelectorAll (returns an Array). */
  function $$(selector) {
    return Array.prototype.slice.call(document.querySelectorAll(selector));
  }

  /** Today's date as 'YYYY-MM-DD' (for daily routines). */
  function today() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  /** true if the user prefers less animation. */
  function reducedMotion() {
    return window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /* Keep the screen awake during the activity (Screen Wake Lock).
     Progressive enhancement: if the browser doesn't support it, nothing
     happens. Requires a user gesture, so it's requested on the first
     tap/click; it's requested again on regaining visibility (the lock
     is released automatically when the tab is hidden). */
  if ('wakeLock' in navigator) {
    var wakeLockSentinel = null;
    var requestWakeLock = function () {
      navigator.wakeLock.request('screen').then(function (sentinel) {
        wakeLockSentinel = sentinel;
      }).catch(function () { /* denied or unavailable: keep going without the lock */ });
    };
    document.addEventListener('pointerdown', function onFirstInteraction() {
      requestWakeLock();
      document.removeEventListener('pointerdown', onFirstInteraction);
    });
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && wakeLockSentinel) {
        requestWakeLock();
      }
    });
  }

  /* A whole number from min to max, both included. */
  function rint(min, max) { return min + Math.floor(Math.random() * (max - min + 1)); }
  /* One element of a list, at random. */
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  /* A whole number from min to max, both included, that is not `avoid` when it can be helped. */
  function pickRandomInt(min, max, avoid) {
    if (max <= min) return min;
    var range = max - min + 1;
    for (var i = 0; i < 8; i++) {
      var v = min + Math.floor(Math.random() * range);
      if (v !== avoid) return v;
    }
    return min;
  }
  /* The text of a piece of html (its visible text, not its tags). */
  function plainText(html) {
    var div = document.createElement('div');
    div.innerHTML = html;
    return div.textContent;
  }
  /* The decimal and thousands separators of the active language, read from Intl
     (es-ES: ',' and '.'; en-US: '.' and ','), so a new language needs no edit here. */
  var separatorsByTag = {};
  function separators() {
    var tag = App.i18n.lang();
    if (!separatorsByTag[tag]) {
      var parts = new Intl.NumberFormat(tag).formatToParts(1234567.5);
      var find = function (type, fallback) {
        for (var i = 0; i < parts.length; i++) if (parts[i].type === type) return parts[i].value;
        return fallback;
      };
      separatorsByTag[tag] = { decimal: find('decimal', ','), group: find('group', '.') };
    }
    return separatorsByTag[tag];
  }
  /* The character that separates thousands in the current locale. */
  function thousandsSeparator() { return separators().group; }
  /* The character that separates the decimals in the current locale. */
  function decimalSeparator() { return separators().decimal; }
  /* Three answer options for a numeric question, shuffled: the correct value, then the wrong ones
     given (positive, no repeats), then numbers after the correct one until there are three.
     Each option is { html, correct } and, with options.aria, aria. All the settings are optional:
       html(v)     how a value is shown (its digits by default)
       aria(v)     its name for a screen reader, when the html does not read well
       zero        true when zero is a possible wrong answer
       fillFrom    how far after the correct value the numbers that fill up start (1)
       fillStep    the step between them (1) */
  function numericOptions(correct, wrongs, options) {
    var o = options || {};
    var values = [correct];
    function add(v) { if (values.length < 3 && values.indexOf(v) === -1) values.push(v); }
    wrongs.forEach(function (v) { if (v > 0 || (o.zero && v === 0)) add(v); });
    for (var extra = correct + (o.fillFrom || 1); values.length < 3; extra += o.fillStep || 1) add(extra);
    return shuffle(values).map(function (v) {
      var option = { html: o.html ? o.html(v) : String(v), correct: v === correct };
      if (o.aria) option.aria = o.aria(v);
      return option;
    });
  }

  window.App.utils = {
    shuffle: shuffle,
    drawRound: drawRound,
    drawRoundReset: drawRoundReset,
    spreadRepeats: spreadRepeats,
    drawUnique: drawUnique,
    $: $,
    $$: $$,
    today: today,
    reducedMotion: reducedMotion,
    rint: rint,
    pick: pick,
    pickRandomInt: pickRandomInt,
    plainText: plainText,
    thousandsSeparator: thousandsSeparator,
    decimalSeparator: decimalSeparator,
    numericOptions: numericOptions
  };
})();
