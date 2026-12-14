/* ============================================================
   Calculia — Los Números
   Actividad sin test. Una sola galería de 10 slides (5 tipos,
   cada uno en dos cards — exposición + vida real — más 2
   comparaciones), en el mismo flujo que Formas: una card
   visible, ← / → para cambiar.
     • kind: 'expo'    → title + visual (number line, pizza…)
     • kind: 'real'    → title + eyebrow «En la vida real:» +
                         lista de ejemplos cotidianos (sin visual)
     • kind: 'compare' → title + visual, sin parte de vida real
   La frase de vida real viene como una sola línea con ejemplos
   separados por « · » y se renderiza como <ul> para que cada
   ejemplo viva en su propio <li>.
   Persistencia: App.storage con clave 'los-numeros'. La primera
   vez que se llega al final suma 1 estrella; "Ver otra vez"
   no duplica el contador (awardedThisRun).
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'los-numeros';
  var $ = App.utils.$;

  /* ---- Pantallas ---- */
  var screenLearn = $('#screenLearn');

  /* ---- Elementos de la galería ---- */
  var slideCard = document.querySelector('.slide-card');
  var slideTitle = $('#slideTitle');
  var slideVisual = $('#slideVisual');
  var slideReal = $('#slideReal');
  var slideEyebrow = $('#slideEyebrow');
  var slideTraits = $('#slideTraits');
  var slidePrev = $('#slidePrev');
  var slideNext = $('#slideNext');
  var slideBar = $('#progressBar');
  var slideBarFill = $('#progressFill');
  var slideFinish = $('#slideFinish');
  var slideControls = $('#slideControls');
  /* The restart button: built from the one shared definition (assets/js/restart-button.js). */
  var restartSlot = $('#slideRestartSlot');
  restartSlot.innerHTML = App.restartButton.html('slideRestart');
  App.i18n.apply(restartSlot);
  var slideRestart = $('#slideRestart');

  /* ---- Persistencia ---- */
  var progress = App.storage.progressWith(TOOL_ID, { stars: 0, completedRounds: 0 });
  var awardedThisRun = false;

  var glue = App.activityGlue({
    toolId: TOOL_ID,
    progress: function () { return progress; },
    starsEl: function () { return starsEl; },
    show: function (el) { show(el); }
  });
  var save = glue.save, paintStars = glue.paintStars;

  var starsEl = $('#stars');

  /* ---- Estado ---- */
  var slideIndex = 0;
  var TOTAL = DATA.slides.length;

  /* ---- Visuales SVG ----
     Cada función pinta el visual de un slide. Devuelven el HTML
     (svg + leyenda opcional) que se inyecta con innerHTML. Las
     marcas usan las variables CSS de cada módulo para que el
     tema (claro / oscuro / contraste) siga funcionando. */

  function lineTicks(min, max, labels, color) {
    /* Dibuja el eje horizontal con punta de flecha en los dos
       extremos y, para cada label, un punto + número en su posición. labels es un array de { n, isMain, color, label }
       donde isMain agranda el tick. Cada número lleva el color de
       su tipo (e.color), igual que su punto; los negativos son
       enteros y van en el color de los enteros, con el signo «−»
       escrito, para que el dato no dependa solo del color (WCAG
       1.4.1). El viewBox escala el dibujo con el ancho de la card,
       así que sigue siendo responsive. */
    var x0 = 50, x1 = 510;
    var W = 560, H = 160, midY = 72;
    var step = (x1 - x0) / (max - min);
    function pos(n) { return x0 + (n - min) * step; }

    var ticks = '';
    var sep = App.i18n.locale() === 'en' ? '.' : ',';
    labels.forEach(function (e) {
      var x = pos(e.n);
      var c = e.color || color;
      var label = String(e.n);
      if (e.label !== undefined) {
        label = e.label;
      } else {
        if (e.n !== Math.floor(e.n)) label = label.replace('.', sep);
        label = label.replace('-', '−');
      }
      var textFill = c;
      ticks += '<text x="' + x + '" y="' + (midY + 52) + '" text-anchor="middle" font-size="30" font-weight="700" fill="' + textFill + '">' + label + '</text>';
      ticks += '<circle cx="' + x + '" cy="' + midY + '" r="9" fill="' + c + '" stroke="var(--color-bg)" stroke-width="3"/>';
    });

    var axis =
      '<line x1="' + (x0 - 12) + '" y1="' + midY + '" x2="' + (x1 + 12) + '" y2="' + midY + '" stroke="var(--color-text)" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="' + (x1 + 12) + ',' + (midY - 9) + ' ' + (x1 + 26) + ',' + midY + ' ' + (x1 + 12) + ',' + (midY + 9) + '" fill="var(--color-text)"/>' +
      '<polygon points="' + (x0 - 12) + ',' + (midY - 9) + ' ' + (x0 - 26) + ',' + midY + ' ' + (x0 - 12) + ',' + (midY + 9) + '" fill="var(--color-text)"/>';

    return '' +
      '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">' +
        axis +
        ticks +
      '</svg>';
  }

  /* Tipo 1: Naturales. Recta 0..5, todos en verde. */
  function visualTypeNatural() {
    var labels = [0, 1, 2, 3, 4, 5].map(function (n) {
      return { n: n, isMain: true, color: 'var(--mod-secuencia)' };
    });
    return lineTicks(0, 5, labels, 'var(--mod-secuencia)');
  }

  /* Tipo 2: Enteros. Recta -3..3, todos en azul. */
  function visualTypeEntero() {
    var labels = [];
    for (var n = -3; n <= 3; n++) {
      labels.push({ n: n, isMain: true, color: 'var(--mod-coordinacion)' });
    }
    return lineTicks(-3, 3, labels, 'var(--mod-coordinacion)');
  }

  /* Tipo 3: Decimales. Recta 0..2 con 0, 0,5, 1, 1,5, 2. Los
     naturales (0, 1, 2) en verde y los decimales (0,5 y 1,5)
     en morado. El contraste de color dice que las dos cosas
     conviven en la misma recta. */
  function visualTypeDecimal() {
    var labels = [
      { n: 0,   isMain: true,  color: 'var(--mod-secuencia)' },
      { n: 0.5, isMain: false, color: 'var(--mod-emocional)' },
      { n: 1,   isMain: true,  color: 'var(--mod-secuencia)' },
      { n: 1.5, isMain: false, color: 'var(--mod-emocional)' },
      { n: 2,   isMain: true,  color: 'var(--mod-secuencia)' }
    ];
    return lineTicks(0, 2, labels, 'var(--mod-emocional)');
  }


  /* Tipo 4: Fracciones. Una pizza partida en 4 cuartos; se marca
     uno (1/4) en morado y el resto queda en color claro. */
  function visualTypeFraccion() {
    var cx = 300, cy = 110, r = 90;
    function slice(start, end) {
      var sx = cx + r * Math.cos(start);
      var sy = cy + r * Math.sin(start);
      var ex = cx + r * Math.cos(end);
      var ey = cy + r * Math.sin(end);
      return 'M ' + cx + ' ' + cy + ' L ' + sx + ' ' + sy +
             ' A ' + r + ' ' + r + ' 0 0 1 ' + ex + ' ' + ey + ' Z';
    }
    /* 4 cuartos, uno marcado como fracción (1/4). */
    var slices = '';
    var fill = ['#FFE5C2', '#FFE5C2', '#FFE5C2', '#FFE5C2'];
    fill[0] = 'var(--mod-memoria)'; /* 1/4 (cuarto superior derecho) */
    for (var i = 0; i < 4; i++) {
      var start = -Math.PI / 2 + i * (Math.PI / 2);
      var end = start + Math.PI / 2;
      slices += '<path d="' + slice(start, end) + '" fill="' + fill[i] + '" stroke="var(--color-text)" stroke-width="2"/>';
    }
    return '' +
      '<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg">' +
        slices +
        '<text x="' + cx + '" y="' + (cy + r + 32) + '" text-anchor="middle" font-size="24" font-weight="700" fill="var(--color-text)" data-i18n="fraccionOneQuarter">1/4</text>' +
      '</svg>';
  }

  /* Nombre de un tipo, con su color (data-tipo). El color sale de
     la misma variable --tipo que usan las cards de tipo. */
  function typeName(typeId) {
    return '<span class="tipo-txt" data-tipo="' + typeId + '">' +
      App.i18n.t('slide' + typeId + 'Title') + '</span>';
  }

  /* Comparación 1: Naturales y Enteros. Dos rectas paralelas:
     arriba los naturales (0..5), abajo los enteros (-3..3), cada
     una con su nombre en su color encima. El ojo ve que la de los
     enteros es "más grande". */
  function visualCompNE() {
    var natLabels = [0, 1, 2, 3, 4, 5].map(function (n) {
      return { n: n, isMain: true, color: 'var(--mod-secuencia)' };
    });
    var entLabels = [];
    for (var n = -3; n <= 3; n++) {
      entLabels.push({ n: n, isMain: true, color: 'var(--mod-coordinacion)' });
    }
    return '' +
      '<div class="comp-stack">' +
        '<div class="comp-row"><p class="comp-label">' + typeName('Naturales') + '</p>' +
          lineTicks(0, 5, natLabels, 'var(--mod-secuencia)') + '</div>' +
        '<div class="comp-row"><p class="comp-label">' + typeName('Enteros') + '</p>' +
          lineTicks(-3, 3, entLabels, 'var(--mod-coordinacion)') + '</div>' +
      '</div>';
  }

  /* Comparación 2: Naturales y Decimales. Una sola recta 0..2
     con naturales en verde y decimales en morado. Los decimales
     "rellenan" los huecos entre naturales. La leyenda debajo dice
     qué color es cada tipo. */
  function visualCompND() {
    var labels = [
      { n: 0,   isMain: true,  color: 'var(--mod-secuencia)' },
      { n: 0.5, isMain: false, color: 'var(--mod-emocional)' },
      { n: 1,   isMain: true,  color: 'var(--mod-secuencia)' },
      { n: 1.5, isMain: false, color: 'var(--mod-emocional)' },
      { n: 2,   isMain: true,  color: 'var(--mod-secuencia)' }
    ];
    return '' +
      lineTicks(0, 2, labels, 'var(--mod-emocional)') +
      '<p class="comp-legend">' + typeName('Naturales') + ' · ' + typeName('Decimales') + '</p>';
  }


  function renderVisual(kind) {
    if (kind === 'typeNatural')  return visualTypeNatural();
    if (kind === 'typeEntero')   return visualTypeEntero();
    if (kind === 'typeDecimal')  return visualTypeDecimal();
    if (kind === 'typeFraccion') return visualTypeFraccion();
    if (kind === 'compNE')       return visualCompNE();
    if (kind === 'compND')       return visualCompND();
    if (kind === 'compNF')       return visualCompNF();
    return '';
  }

  /* Rellena una <ul> con una cadena de ejemplos o rasgos separados
     por « · ». Cada trozo va en su propio <li>. */
  function fillList(ul, raw) {
    ul.innerHTML = '';
    var parts = String(raw || '').split(/\s*·\s*/).filter(function (p) { return p.length > 0; });
    parts.forEach(function (p) {
      var li = document.createElement('li');
      /* textContent evita cualquier escape problemático del
         primer emoji de la cadena. */
      li.textContent = p;
      ul.appendChild(li);
    });
  }

  /* Rellena la lista de ejemplos de vida real: cada trozo va en un
     <li> con su dibujo (pics[i] de data.js) y su texto. El dibujo es
     decorativo: el texto ya dice el ejemplo. */
  function fillExamples(ul, raw, pics) {
    ul.innerHTML = '';
    var parts = String(raw || '').split(/\s*·\s*/).filter(function (p) { return p.length > 0; });
    parts.forEach(function (p, i) {
      var li = document.createElement('li');
      var key = pics && pics[i];
      if (key && DATA.pictures[key]) {
        var pic = document.createElement('span');
        pic.className = 'ex-pic';
        pic.setAttribute('aria-hidden', 'true');
        pic.innerHTML = DATA.pictures[key];
        li.appendChild(pic);
      }
      var txt = document.createElement('span');
      txt.className = 'ex-text';
      txt.textContent = p;
      li.appendChild(txt);
      ul.appendChild(li);
    });
  }

  /* Título del slide. En los de tipo es el nombre del tipo (la card
     lo colorea entera). En las comparaciones se parte el texto y cada
     nombre de tipo («Naturales», «Enteros», «Decimales») va en su
     color, así el título dice qué color es cada cosa. */
  function paintTitle(s) {
    var text = App.i18n.t('slide' + s.id + 'Title') || '';
    slideTitle.textContent = '';
    if (s.kind !== 'compare') {
      slideTitle.textContent = text;
      return;
    }
    var names = s.types.map(function (id) {
      return { id: id, text: App.i18n.t('slide' + id + 'Title') || '' };
    });
    var rest = text;
    while (rest.length > 0) {
      var hit = null, at = -1;
      names.forEach(function (n) {
        if (!n.text) return;
        var i = rest.indexOf(n.text);
        if (i !== -1 && (at === -1 || i < at)) { hit = n; at = i; }
      });
      if (!hit) {
        slideTitle.appendChild(document.createTextNode(rest));
        break;
      }
      if (at > 0) slideTitle.appendChild(document.createTextNode(rest.slice(0, at)));
      var span = document.createElement('span');
      span.className = 'tipo-txt';
      span.setAttribute('data-tipo', hit.id);
      span.textContent = hit.text;
      slideTitle.appendChild(span);
      rest = rest.slice(at + hit.text.length);
    }
  }

  /* ---- Pintado del slide actual ---- */
  /* La misma card (slideTitle, slideEyebrow, slideVisual, slideReal)
     se rellena según el kind del slide:
       • expo:    muestra solo título y visual. Eyebrow y lista
                  de vida real quedan ocultos.
       • real:    muestra título, eyebrow «En la vida real:» y la
                  lista de ejemplos. Visual oculto (la exposición
                  ya se vio en el slide anterior del mismo tipo).
       • compare: muestra título y visual (la comparación no tiene
                  parte de vida real separada).
     El título del slide es siempre el mismo para los dos slides
     del mismo tipo («Naturales», «Enteros», …), así la persona
     sabe que los dos pertenecen a la misma lección. */
  function renderSlide() {
    var s = DATA.slides[slideIndex];
    paintTitle(s);

    /* El color de la card es el del tipo (data-tipo). Las
       comparaciones no tienen tipo propio: su card queda neutra y
       cada nombre se colorea dentro del título y de la leyenda. */
    if (s.kind === 'compare') {
      slideCard.removeAttribute('data-tipo');
    } else {
      slideCard.setAttribute('data-tipo', s.id);
    }

    /* Eyebrow «En la vida real:» solo en kind: 'real'. */
    if (s.kind === 'real') {
      slideEyebrow.classList.remove('hidden');
    } else {
      slideEyebrow.classList.add('hidden');
    }

    /* Visual en expo y compare; oculto en real. */
    if (s.kind === 'real') {
      slideVisual.innerHTML = '';
      slideVisual.classList.add('hidden');
    } else {
      slideVisual.innerHTML = renderVisual(s.visual);
      slideVisual.classList.remove('hidden');
      /* Los <text data-i18n> dentro de los SVG se traducen con
         App.i18n.apply cuando se inyectan por innerHTML. */
      if (App.i18n && typeof App.i18n.apply === 'function') {
        App.i18n.apply(slideVisual);
      }
    }

    /* Características solo en el expo de un tipo (visual 'type…'),
       debajo del dibujo. Las comparaciones y las cards de vida real
       no las muestran. */
    var traitsOn = s.kind === 'expo' && s.visual.indexOf('type') === 0;
    slideTraits.classList.toggle('hidden', !traitsOn);
    slideTraits.innerHTML = '';
    if (traitsOn) {
      fillList(slideTraits, App.i18n.t('slide' + s.id + 'Traits'));
    }

    /* Lista de vida real solo en kind: 'real'. */
    slideReal.innerHTML = '';
    if (s.kind === 'real') {
      fillExamples(slideReal, App.i18n.t('slide' + s.id + 'Real'), s.pics);
      slideReal.classList.remove('hidden');
    } else {
      slideReal.classList.add('hidden');
    }

    slideBar.setAttribute('aria-label', App.i18n.t('slideCount').replace('{i}', slideIndex + 1).replace('{n}', TOTAL));
    slideBar.setAttribute('aria-valuemax', String(TOTAL));
    slideBar.setAttribute('aria-valuenow', String(slideIndex + 1));
    slideBarFill.style.width = ((slideIndex + 1) / TOTAL * 100) + '%';
    /* On the last slide the arrows leave: the activity ends there, or starts again from the first slide. */
    var last = slideIndex === TOTAL - 1;
    slideControls.classList.toggle('hidden', last);
    slideRestart.classList.toggle('hidden', !last);
    slideFinish.classList.toggle('hidden', !last);
  }

  /* No loop: ← stops at the first slide, and → at the last one (which has no arrows). */
  function goSlide(delta) {
    slideIndex = Math.max(0, Math.min(TOTAL - 1, slideIndex + delta));
    renderSlide();
  }

  /* ---- Cierre ---- */
  function finishActivity() {
    if (!awardedThisRun) {
      progress.stars += 1;
      progress.completedRounds = (progress.completedRounds || 0) + 1;
      awardedThisRun = true;
      save();
    }
    /* The gallery stays on its last slide. «A por más» only closes the achievement
       screen: the person stays here («Empezar otra vez» or «← Volver»). Restarting
       the activity from there made every close show the first slide again and loop. */
    App.feedback.celebrate(App.i18n.t('endTitle'), null, App.feedback.starsGoal(progress.stars));
    paintStars();
  }

  function restart() {
    slideIndex = 0;
    renderSlide();
    screenLearn.classList.remove('hidden');
  }

  /* ---- Eventos ---- */
  App.utils.bindCarousel({ prev: slidePrev, next: slideNext, card: document.querySelector('.slide-card') }, goSlide);
  slideFinish.addEventListener('click', finishActivity);
  slideRestart.addEventListener('click', function () { slideIndex = 0; renderSlide(); });
  /* btnRepeat was removed during the 25-activity end-stage cleanup
     (memory entry 2026-10-13). If a future batch re-adds the button,
     wire it back to restart(). */
  var elBtnRepeat = $('#btnRepeat');
  if (elBtnRepeat) elBtnRepeat.addEventListener('click', restart);


  /* Estado inicial: arranca en el primer slide. */
  renderSlide();
  paintStars();
  /* The title is the hub («Los números»); this activity's own name goes to the subtitle. */
  if (App.suiteChrome) App.suiteChrome.setSubtitle(App.i18n.t('title'), '🔢');
  /* End screen: the only button is "Volver al inicio", which goes back
     to the Calculia landing. The end screen is a closing card, not a
     second menu: picking another activity is a tap away on the home
     page, so it does not need its own button here. */

})();
