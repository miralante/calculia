/* ============================================================
   Calculia — Los Números textos (ES)
   Galería de 10 slides (5 tipos + 2 comparaciones). Texto
   mínimo: solo el título y, en los slides de tipo, una sola
   línea de "vida real". El visual es la lección.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    slideNaturalesTitle: 'Naturales',
    slideNaturalesReal: '3 manzanas · 5 dedos · 10 años',
    slideEnterosTitle: 'Enteros',
    slideEnterosReal: '−5 °C · sótano −1 · 3 plantas',
    slideFraccionesTitle: 'Fracciones',
    slideFraccionesReal: '1/4 pizza · 1/2 de hora',
    slideDecimalesTitle: 'Decimales',
    slideDecimalesReal: '1,99 € · 1,5 m · 0,5 kg',

    /* Características de cada tipo: se muestran en la card de
       exposición, debajo del dibujo. Cada rasgo va separado por « · ». */
    slideNaturalesTraits: 'Nunca son negativos · No tienen decimales',
    slideEnterosTraits: 'Pueden ser negativos. El 0 separa los negativos de los positivos. No tienen decimales.',
    slideFraccionesTraits: 'Las partes que tienes sobre cuántas partes iguales se divide',
    slideDecimalesTraits: 'Tienen una coma. Lo que va después de la coma vale menos de 1.',
    slideVsEnterosTitle: 'Naturales y Enteros',
    slideVsDecimalesTitle: 'Naturales y Decimales',
    title: 'Tipos de Números',
    hubTitle: '🔢 Los números',

    galleryIntro: 'Mira y pasa las tarjetas.',

    /* ---- Slides de tipo: título + vida real ----
       Cada tipo de número se enseña en dos cards consecutivas:
       una de exposición (visual) y otra de vida real (los ejemplos
       cotidianos). La frase de vida real puede tener varios
       ejemplos separados por « · »; el JS los rompe en una lista. */
    /* Etiquetas dentro del SVG de la pizza de fracciones. */
    fraccionOneQuarter: '1/4',

    /* Eyebrow que aparece sobre la lista de ejemplos de vida real. */
    realEyebrow: 'En la vida real:',

    /* ---- Slides de comparación: solo título ---- */

    /* ---- La práctica (los dos juegos) ----
       El botón de la última diapositiva abre la práctica. */
    practiceButton: 'Empezar a practicar',

    practice: {
      /* Juego 1: los nombres. */
      namesPrompt: 'Toca un nombre y después el número que es de ese tipo.',
      namesMsg: 'Pon cada nombre en el hueco de su número.',
      namesDone: '¡Muy bien! Los cuatro números tienen su nombre.',
      pickFirst: 'Primero toca un nombre.',
      slotAria: 'Hueco del número {n}',
      /* Juego 2: los conjuntos (la rejilla). */
      found: 'Encontrados: {i} de {total}.',
      setsDone: '¡Muy bien! Los has encontrado todos.',
      /* Lo que es cada número, para el acierto y para la pista del fallo. */
      is: {
        Naturales: 'El {n} es natural.',
        Enteros: 'El {n} es un entero.',
        Decimales: 'El {n} es un decimal.',
        Fracciones: 'El {n} es una fracción.'
      },
      /* Lo que se pide en cada ronda de la rejilla. */
      ask: {
        Naturales: 'Toca los naturales.',
        Enteros: 'Toca los enteros.',
        Decimales: 'Toca los decimales.',
        Fracciones: 'Toca las fracciones.'
      }
    },

    /* El cierre lo da la pantalla de logro (App.feedback.celebrate): no hay textos de cierre aquí. */
  }, 'es');
})();
