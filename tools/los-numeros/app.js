/* ============================================================
   Calculia — Los Números
   Three-stage activity flow (assets/js/activity-flow.js), test 'gallery':
   the explanation only, one card at a time with ← and →. On the last
   card the button «Empezar a practicar» opens the practice: the two
   games of practice.js (the names and the sets). The practice gives
   one star and the achievement screen.
     • kind: 'expo'    → title + drawing (number line, pizza) + traits
     • kind: 'real'    → title + eyebrow «En la vida real:» + examples,
                         each with its picture
     • kind: 'compare' → title + drawing, no traits and no examples
   The card is painted here (visualHtml); the data is in data.js and the
   texts in strings.<locale>.js.
   ============================================================ */
(function () {
  'use strict';

  var TOOL_ID = 'los-numeros';
  var t = App.i18n.t;

  function esc(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ---- Visuales SVG ----
     Cada función devuelve el HTML (svg) de un dibujo. Las marcas usan las
     variables CSS de cada módulo para que el tema (claro / oscuro /
     contraste) siga funcionando. */

  function lineTicks(min, max, labels, color) {
    /* Dibuja el eje horizontal con punta de flecha en los dos extremos y,
       para cada label, un punto + número en su posición. labels es un array
       de { n, isMain, color, label }. Cada número lleva el color de su tipo
       (e.color), igual que su punto; los negativos son enteros y van en el
       color de los enteros, con el signo «−» escrito, para que el dato no
       dependa solo del color (WCAG 1.4.1). El viewBox escala el dibujo con
       el ancho de la card, así que sigue siendo responsive. */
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
      ticks += '<text x="' + x + '" y="' + (midY + 52) + '" text-anchor="middle" font-size="30" font-weight="700" fill="' + c + '">' + label + '</text>';
      ticks += '<circle cx="' + x + '" cy="' + midY + '" r="9" fill="' + c + '" stroke="var(--color-bg)" stroke-width="3"/>';
    });

    var axis =
      '<line x1="' + (x0 - 12) + '" y1="' + midY + '" x2="' + (x1 + 12) + '" y2="' + midY + '" stroke="var(--color-text)" stroke-width="4" stroke-linecap="round"/>' +
      '<polygon points="' + (x1 + 12) + ',' + (midY - 9) + ' ' + (x1 + 26) + ',' + midY + ' ' + (x1 + 12) + ',' + (midY + 9) + '" fill="var(--color-text)"/>' +
      '<polygon points="' + (x0 - 12) + ',' + (midY - 9) + ' ' + (x0 - 26) + ',' + midY + ' ' + (x0 - 12) + ',' + (midY + 9) + '" fill="var(--color-text)"/>';

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" xmlns="http://www.w3.org/2000/svg">' + axis + ticks + '</svg>';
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

  /* Tipo 3: Decimales. Recta 0..2 con 0, 0,5, 1, 1,5, 2. Los naturales
     (0, 1, 2) en verde y los decimales (0,5 y 1,5) en morado. */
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

  /* Tipo 4: Fracciones. Una pizza partida en 4 cuartos; se marca uno (1/4)
     en morado y el resto queda en color claro. */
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
    var slices = '';
    var fill = ['var(--mod-memoria)', '#FFE5C2', '#FFE5C2', '#FFE5C2']; /* 1/4: cuarto superior derecho */
    for (var i = 0; i < 4; i++) {
      var start = -Math.PI / 2 + i * (Math.PI / 2);
      var end = start + Math.PI / 2;
      slices += '<path d="' + slice(start, end) + '" fill="' + fill[i] + '" stroke="var(--color-text)" stroke-width="2"/>';
    }
    return '<svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg">' +
      slices +
      '<text x="' + cx + '" y="' + (cy + r + 32) + '" text-anchor="middle" font-size="24" font-weight="700" fill="var(--color-text)">' + esc(t('fraccionOneQuarter')) + '</text>' +
      '</svg>';
  }

  /* Comparación 1: Naturales y Enteros. Dos rectas apiladas: arriba los
     naturales (0..5), abajo los enteros (-3..3). El título ya nombra cada
     tipo en su color, así que las rectas no llevan etiqueta. */
  function visualCompNE() {
    var natLabels = [0, 1, 2, 3, 4, 5].map(function (n) {
      return { n: n, isMain: true, color: 'var(--mod-secuencia)' };
    });
    var entLabels = [];
    for (var n = -3; n <= 3; n++) {
      entLabels.push({ n: n, isMain: true, color: 'var(--mod-coordinacion)' });
    }
    return '<div class="comp-stack">' +
      '<div class="comp-row">' + lineTicks(0, 5, natLabels, 'var(--mod-secuencia)') + '</div>' +
      '<div class="comp-row">' + lineTicks(-3, 3, entLabels, 'var(--mod-coordinacion)') + '</div>' +
      '</div>';
  }

  /* Comparación 2: Naturales y Decimales. Una sola recta 0..2 con naturales
     en verde y decimales en morado. */
  function visualCompND() {
    var labels = [
      { n: 0,   isMain: true,  color: 'var(--mod-secuencia)' },
      { n: 0.5, isMain: false, color: 'var(--mod-emocional)' },
      { n: 1,   isMain: true,  color: 'var(--mod-secuencia)' },
      { n: 1.5, isMain: false, color: 'var(--mod-emocional)' },
      { n: 2,   isMain: true,  color: 'var(--mod-secuencia)' }
    ];
    return lineTicks(0, 2, labels, 'var(--mod-emocional)');
  }

  function renderVisual(kind) {
    if (kind === 'typeNatural')  return visualTypeNatural();
    if (kind === 'typeEntero')   return visualTypeEntero();
    if (kind === 'typeDecimal')  return visualTypeDecimal();
    if (kind === 'typeFraccion') return visualTypeFraccion();
    if (kind === 'compNE')       return visualCompNE();
    if (kind === 'compND')       return visualCompND();
    return '';
  }

  /* ---- Textos de la card ---- */

  /* Título del slide. En los de tipo es el nombre del tipo (la card lo
     colorea entera). En las comparaciones cada nombre de tipo («Naturales»,
     «Enteros», «Decimales») va en su color, así el título dice qué color
     es cada cosa. */
  function titleHtml(s) {
    var titleKey = 'slide' + s.id + 'Title';
    var text = App.i18n.has(titleKey) ? t(titleKey) : '';
    if (s.kind !== 'compare') return '<h2 class="slide-title">' + esc(text) + '</h2>';
    var names = s.types.map(function (id) {
      var idKey = 'slide' + id + 'Title';
      return { id: id, text: App.i18n.has(idKey) ? t(idKey) : '' };
    });
    var html = '';
    var rest = text;
    while (rest.length > 0) {
      var hit = null, at = -1;
      names.forEach(function (n) {
        if (!n.text) return;
        var i = rest.indexOf(n.text);
        if (i !== -1 && (at === -1 || i < at)) { hit = n; at = i; }
      });
      if (!hit) {
        html += esc(rest);
        break;
      }
      if (at > 0) html += esc(rest.slice(0, at));
      html += '<span class="tipo-txt" data-tipo="' + hit.id + '">' + esc(hit.text) + '</span>';
      rest = rest.slice(at + hit.text.length);
    }
    return '<h2 class="slide-title">' + html + '</h2>';
  }

  /* Rasgos de un tipo, separados por « · », cada uno en su <li>. */
  function traitsHtml(raw) {
    var parts = String(raw || '').split(/\s*·\s*/).filter(Boolean);
    return '<ul class="slide-traits">' + parts.map(function (p) {
      return '<li>' + esc(p) + '</li>';
    }).join('') + '</ul>';
  }

  /* Ejemplos de vida real, separados por « · ». Cada uno lleva su dibujo
     (pics[i] de data.js). El dibujo es decorativo: el texto ya dice el
     ejemplo. */
  function examplesHtml(raw, pics) {
    var parts = String(raw || '').split(/\s*·\s*/).filter(Boolean);
    return '<ul class="slide-examples">' + parts.map(function (p, i) {
      var key = pics && pics[i];
      var pic = (key && DATA.pictures[key])
        ? '<span class="ex-pic" aria-hidden="true">' + DATA.pictures[key] + '</span>'
        : '';
      return '<li>' + pic + '<span class="ex-text">' + esc(p) + '</span></li>';
    }).join('') + '</ul>';
  }

  /* La card entera de un slide: el título, y debajo el visual, los rasgos
     o los ejemplos según su kind. Los slides de tipo llevan data-tipo, que
     colorea el título, los rasgos y los ejemplos. */
  function slideHtml(s) {
    var body = titleHtml(s);
    if (s.kind === 'real') {
      body += '<p class="slide-eyebrow">' + esc(t('realEyebrow')) + '</p>';
      body += examplesHtml(t('slide' + s.id + 'Real'), s.pics);
    } else {
      body += '<div class="slide-visual">' + renderVisual(s.visual) + '</div>';
      if (s.kind === 'expo') body += traitsHtml(t('slide' + s.id + 'Traits'));
    }
    var typed = s.kind === 'compare' ? '' : ' data-tipo="' + s.id + '"';
    return '<div class="slide-body"' + typed + '>' + body + '</div>';
  }

  /* One activity, so the header names it (the subtitle), and the flow has
     no menu. The gallery shows the slides from the start, and the button of
     the last slide opens the practice: the two games of practice.js (the
     names and the sets). */
  App.activityFlow.setup({
    toolId: TOOL_ID,
    test: 'gallery',
    /* The practice is its own screen (extraScreens) with its own markup
       (extraMarkup): the flow hides it while the gallery is on. */
    extraScreens: ['#screenGame'],
    extraMarkup: App.losNumerosPractice.markup,
    /* The last slide says «Empezar a practicar» and starts the practice
       instead of ending the activity (the star and the achievement screen
       are the practice's own). */
    practice: function (ctx) { App.losNumerosPractice.start(ctx); },
    practiceKey: 'practiceButton',
    intro: DATA.slides.map(function (slide) { return { visual: slide }; }),
    visualHtml: slideHtml,
    /* The card holds the whole slide (title included), so the flow's own title and text stay hidden. */
    introCopy: function () { return null; },
    introHeading: function () { return t('galleryIntro'); },
    activities: [{
      id: TOOL_ID,
      picto: '🔢',
      name: function () { return t('title'); },
      detail: function () { return ''; }
    }]
  });
})();
