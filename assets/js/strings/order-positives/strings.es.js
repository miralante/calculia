/* ============================================================
   Calculia — Ordenar números (positivos): textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Ordenar números',
    title: '➕ Ordenar positivos',
    instructionIntro: 'Pon los números de menor a mayor.',
    transfer: 'Lo usas al buscar el precio más bajo. También la puntuación más alta.',

    ui: {
      realLabel: 'Estos números están en la vida real.',
    },

    /* Questions. {a}, {b}, {v}, {list}, {row} are filled in by the engine. */
    q: {
      /* The Socratic hint of the practice: one per way of telling two numbers apart (number-sort.js, methodOf). */
      socratic: {
        digits: 'Mira cuántas cifras tiene cada número. ¿Cuál tiene más cifras? Por ejemplo: 9 es más pequeño que 10.',
        first: 'Los dos tienen las mismas cifras. Mira la primera: ¿cuál es más pequeña? Por ejemplo: 213 es más pequeño que 301.',
        next: 'Los dos empiezan igual. Mira la cifra que cambia: ¿cuál es más pequeña? Por ejemplo: 245 es más pequeño que 263.'
      }
    },

    level: {
      simple: { name: 'Cifras sencillas', detail: 'Del 1 al 9.' },
      round: { name: 'Números redondos', detail: '10, 30, 200, 500, 1000…' },
      lessRound: { name: 'Menos redondos', detail: '110, 120, 220, 1100, 1200…' },
      all: { name: 'Todos los números', detail: 'Cualquier número, con cualquier cantidad de cifras.' }
    },

    concept: {
      1: { title: 'Más cifras, más grande', text: 'Un número con más cifras es más grande.' },
      2: { title: 'Mira la primera cifra', text: 'Si tienen las mismas cifras, mira la primera.\n2 es más pequeño que 3.' },
      3: { title: 'Si empatan, sigue', text: 'Si la primera cifra empata, mira la siguiente.\n4 es más pequeño que 6.' },
      4: { title: 'El signo <', text: 'El pico de < siempre apunta al número más pequeño.' },
      5: { title: 'De menor a mayor', text: 'Primero va el más pequeño. Al final, el más grande.\nEn la recta, lo de la izquierda es más pequeño.' },
      6: { title: 'De mayor a menor', text: 'Primero va el más grande. Al final, el más pequeño.' }
    },

    real: {
      price: 'Precios: el más barato es el número más pequeño.',
      score: 'Campeonato: el que tiene más puntos está más arriba.',
      pages: 'Páginas de un libro: primero va la página 99 y luego la 150.'
    }
  }, 'es');
})();
