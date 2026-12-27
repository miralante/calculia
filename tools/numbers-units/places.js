/* ============================================================
   Calculia — Unidades, decenas, centenas: las posiciones de un número
   y el juego de colocar las etiquetas en su sitio.

   Two things live here:
   - The drawing of the slide that presents the places: the number with the
     name of every place under its digit (purple hundreds, green tens, blue
     ones: the colours of the legend of the activity).
   - The game of the next slide: the same drawing with the names taken away
     and an empty place under every digit. The child picks a label (tap it,
     or drag it) and puts it in its place. A wrong place shakes and the label
     stays free; when the three labels are in their place the game says it
     is done and offers another number.

   The page (tools/numbers-units/app.js) asks for this content through
   App.numbersPlaces.slideExtra(id, block): a slide of the explanation says in
   its `kind` which drawing it wants. The texts live in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  /* The three places of the activity, counted from the right: 0 = units,
     1 = tens, 2 = hundreds. `nameKey` is the key with the name of the place
     (the same words as the legend of the activity). */
  var PLACES = [
    { pos: 0, nameKey: 'leyendaUnidadesTxt', cls: 'places-cell--u' },
    { pos: 1, nameKey: 'leyendaDecenasTxt', cls: 'places-cell--d' },
    { pos: 2, nameKey: 'leyendaCentenasTxt', cls: 'places-cell--c' }
  ];

  /* The number of the slide that presents the places: the same in every
     language, and the one the texts of the slide talk about. */
  var LESSON_NUMBER = 345;

  function t(key, params) { return App.i18n.t(key, params); }

  function placeOf(pos) {
    for (var i = 0; i < PLACES.length; i++) {
      if (PLACES[i].pos === pos) return PLACES[i];
    }
    return null;
  }

  function nameOf(place) { return t(place.nameKey); }

  /* The number of the game: three digits, the first one never zero. */
  function randomNumber() {
    return 100 + Math.floor(Math.random() * 900);
  }

  /* The slide that presents the places: the number with the name of every
     place under its digit, coloured as the legend of the activity. */
  function lessonHtml(n) {
    var s = String(n);
    var cells = '';
    for (var i = 0; i < s.length; i++) {
      var place = placeOf(s.length - 1 - i);   /* 0 = the ones */
      if (!place) continue;
      cells += '<div class="places-cell ' + place.cls + '">' +
        '<span class="places-digit">' + s.charAt(i) + '</span>' +
        '<span class="places-label">' + nameOf(place) + '</span>' +
        '</div>';
    }
    return '<div class="places-drawing">' + cells + '</div>';
  }

  /* The game: the same number with the names taken away. Under every digit
     there is an empty place, and below the number the three names to put
     there, in a different order every time. */
  function gameHtml(n) {
    var s = String(n);
    var cells = '';
    for (var i = 0; i < s.length; i++) {
      var place = placeOf(s.length - 1 - i);
      if (!place) continue;
      cells += '<div class="places-cell ' + place.cls + '">' +
        '<span class="places-digit">' + s.charAt(i) + '</span>' +
        '<button type="button" class="places-slot" data-slot="' + place.pos + '" aria-label="' +
          t('places.slotAria', { label: nameOf(place) }) + '"></button>' +
        '</div>';
    }
    var chips = '';
    App.utils.shuffle(PLACES).forEach(function (place) {
      chips += '<button type="button" class="btn btn-secondary places-chip" data-name="' + place.pos +
        '" aria-pressed="false">' + nameOf(place) + '</button>';
    });
    return '<div class="places-game">' +
      '<p class="feedback places-msg" aria-live="polite">' + t('places.pick') + '</p>' +
      '<div class="places-row">' + cells + '</div>' +
      '<div class="places-chips">' + chips + '</div>' +
      '<button type="button" class="btn places-again">' + t('places.again') + '</button>' +
      '</div>';
  }

  /* ---- The game: pick a label, then its place ---- */

  /* A plain line of text, for the messages that are not a try. */
  function say(box, text) {
    var msg = box.querySelector('.places-msg');
    if (!msg) return;
    msg.classList.remove('success', 'encourage');
    msg.textContent = text;
  }

  /* Puts the label in its place. A wrong place shakes and the label stays
     free; when every place is filled the game says it is done. */
  function placeLabel(box, chip, slot) {
    var msg = box.querySelector('.places-msg');
    if (chip.getAttribute('data-name') !== slot.getAttribute('data-slot')) {
      slot.classList.add('is-wrong');
      setTimeout(function () { slot.classList.remove('is-wrong'); }, 400);
      if (msg && App.feedback) App.feedback.encourage(msg, t('places.hint'));
      return;
    }
    slot.textContent = chip.textContent;
    slot.classList.add('is-ok');
    slot.removeAttribute('aria-label');
    chip.classList.remove('is-selected');
    chip.classList.add('is-placed');
    chip.setAttribute('aria-pressed', 'false');
    var slots = box.querySelectorAll('.places-slot');
    var filled = 0;
    slots.forEach(function (s) { if (s.classList.contains('is-ok')) filled += 1; });
    if (filled === slots.length) {
      if (msg && App.feedback) App.feedback.success(msg, t('places.done'));
    } else {
      say(box, t('places.place'));
    }
  }

  document.addEventListener('click', function (e) {
    /* The click that ends a drag is swallowed (see endLabel). */
    if (dragJustEnded) return;
    var el = e.target && e.target.closest ? e.target : null;
    if (!el) return;
    var box = el.closest('.places-game');
    if (!box) return;

    /* Another number: the whole game is drawn again with a new one. */
    var again = el.closest('.places-again');
    if (again) {
      box.outerHTML = gameHtml(randomNumber());
      return;
    }

    /* A label is picked (tapping it again drops it). */
    var chip = el.closest('.places-chip');
    if (chip && !chip.classList.contains('is-placed')) {
      var wasOn = chip.classList.contains('is-selected');
      box.querySelectorAll('.places-chip').forEach(function (c) {
        c.classList.remove('is-selected');
        c.setAttribute('aria-pressed', 'false');
      });
      if (!wasOn) {
        chip.classList.add('is-selected');
        chip.setAttribute('aria-pressed', 'true');
        say(box, t('places.place'));
      }
      return;
    }

    /* The place of the picked label is tapped. */
    var slot = el.closest('.places-slot');
    if (!slot || slot.classList.contains('is-ok')) return;
    var selected = box.querySelector('.places-chip.is-selected');
    if (!selected) { say(box, t('places.pick')); return; }
    placeLabel(box, selected, slot);
  });

  /* ---- Dragging a label to its place ---- */
  /* A label can be dragged: the page does not scroll under the finger, and
     the place under it lights up. The drag starts after a few pixels of
     movement, so a plain tap still picks the label. */
  var DRAG_PX = 6;
  var drag = null;             /* { chip, box, ghost, moved, startX, startY } */
  var dragJustEnded = false;   /* swallows the click that follows a drop */

  function onPointerDown(e) {
    if (e.button !== 0) return;
    var chip = e.target && e.target.closest ? e.target.closest('.places-chip') : null;
    if (!chip || chip.classList.contains('is-placed')) return;
    drag = {
      chip: chip, box: chip.closest('.places-game'), ghost: null, moved: false,
      startX: e.clientX, startY: e.clientY
    };
    document.addEventListener('pointermove', moveLabel);
    document.addEventListener('pointerup', endLabel);
    document.addEventListener('pointercancel', cancelLabel);
  }

  /* The free place under the pointer, or null. */
  function slotAt(x, y) {
    var el = document.elementFromPoint(x, y);
    var slot = el && el.closest ? el.closest('.places-slot') : null;
    return slot && !slot.classList.contains('is-ok') ? slot : null;
  }

  function moveLabel(e) {
    var d = drag;
    if (!d) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.startX) + Math.abs(e.clientY - d.startY) < DRAG_PX) return;
      d.moved = true;
      d.chip.classList.add('is-dragging');
      d.ghost = document.createElement('span');
      d.ghost.className = 'places-ghost';
      d.ghost.setAttribute('aria-hidden', 'true');
      d.ghost.textContent = d.chip.textContent;
      document.body.appendChild(d.ghost);
    }
    d.ghost.style.left = e.clientX + 'px';
    d.ghost.style.top = e.clientY + 'px';
    var over = slotAt(e.clientX, e.clientY);
    d.box.querySelectorAll('.places-slot').forEach(function (s) {
      s.classList.toggle('is-target', s === over);
    });
  }

  /* Ends the drag and clears what it showed; returns the drag that was
     running, or null. */
  function stopDrag() {
    var d = drag;
    document.removeEventListener('pointermove', moveLabel);
    document.removeEventListener('pointerup', endLabel);
    document.removeEventListener('pointercancel', cancelLabel);
    drag = null;
    if (d) {
      d.chip.classList.remove('is-dragging');
      d.box.querySelectorAll('.places-slot.is-target').forEach(function (s) {
        s.classList.remove('is-target');
      });
      if (d.ghost) d.ghost.remove();
    }
    return d;
  }

  function endLabel(e) {
    var over = drag && drag.moved ? slotAt(e.clientX, e.clientY) : null;
    var d = stopDrag();
    if (!d || !d.moved) return;   /* a tap: the click does the work */
    dragJustEnded = true;
    setTimeout(function () { dragJustEnded = false; }, 300);
    if (over) placeLabel(d.box, d.chip, over);
  }

  function cancelLabel() { stopDrag(); }

  document.addEventListener('pointerdown', onPointerDown);

  /* ---- The content of the slides of the exposition ---- */
  /* The slide says in its `kind` which drawing it wants; the other slides of
     the activity have no drawing at all. */
  function slideExtra(id, block) {
    if (id !== 'unidades' || !block) return null;
    if (block.kind === 'placesLesson') return { visual: lessonHtml(LESSON_NUMBER) };
    if (block.kind === 'placesGame') return { game: gameHtml(randomNumber()) };
    return null;
  }

  App.numbersPlaces = {
    slideExtra: slideExtra,
    lessonHtml: lessonHtml,
    gameHtml: gameHtml
  };
})();
