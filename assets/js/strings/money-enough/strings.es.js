/* ============================================================
   Calculia — Money texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      llega: {
        "heading": "Antes de jugar, mira si el dinero llega.",
        "slides": [
          {
            "title": "Suma lo que quieres comprar",
            "text": "Suma los precios de todo lo que quieres comprar."
          },
          {
            "title": "Compara con lo que tienes",
            "text": "Si la suma es menor o igual a tu dinero, sí llega."
          }
        ],
        "real": {
          "title": "Que el dinero llegue",
          "items": [
            {
              "icon": "🛒",
              "text": "Con 20 euros puedes comprar algo de 12 euros y te sobran 8."
            },
            {
              "icon": "🚌",
              "text": "Un bono de 15 euros llega para cinco viajes de 3 euros."
            },
            {
              "icon": "🍦",
              "text": "Con 5 euros no llega para dos helados de 3 euros."
            }
          ]
        }
      }
    },
    hubTitle: 'Dinero',
    title: '💰 Dinero',
    leyendaEurosTxt: 'euros',
    leyendaComaTxt: 'la coma y los céntimos',
    euroAmount: { one: '1 euro', other: '{e} euros' },
    precioConCentimos: '{euros} y {c} céntimos',
    activity: {
      llega: { name: '¿Te llega?', detail: '¿Tienes bastante dinero?', instruction: 'Mira cuánto dinero tienes. Mira cuánto cuesta. Piensa si te llega o si te falta.' },
      cambio: { name: 'El Cambio', detail: '¿Cuánto te devuelven?', instruction: 'Pagas con un billete. Te devuelven lo que sobra. Calcula cuánto te devuelven.' },
      decimales: { name: 'Precios', detail: 'Los euros y la coma.', instruction: 'La coma separa los euros y los céntimos. Delante van los euros. Detrás van los céntimos.' }
    },
      ll1: 'Un producto', ll2: 'Dos productos', ca1: 'Cambio fácil', ca2: 'Cambio con céntimos', d1: 'Leer precios', d2: '¿Qué cuesta más?',
    producto: { pan: 'el pan', leche: 'la leche', zumo: 'el zumo', manzanas: 'las manzanas', queso: 'el queso', galletas: 'las galletas', lapiz: 'el lápiz', cuaderno: 'el cuaderno' },
    gen: {
      preciosEnunciado: '¿Cómo se dice este precio?',
      comparaPreciosEnunciado: '¿Qué cuesta más?',
      llegaUnoEnunciado: '¿Te llega el dinero para comprar esto?',
      llegaDosEnunciado: '¿Te llega el dinero para comprar los dos?',
      etqTienes: 'Tienes:',
      opcionSi: 'Sí, me llega',
      opcionNo: 'No, me falta dinero',
      cambioEnunciado: '¿Cuánto te devuelven?',
      etqPagas: 'Pagas con:',
      etqCuesta: 'Cuesta:',
      /* La pista que sale al fallar. Una por tipo de pregunta, y cada una
         dice qué mirar en el dinero que hay en pantalla: la frase única de
         antes («Prueba otra vez. Piensa con calma») era la misma para
         todas. No dan la respuesta, dan la estrategia. */
      socraticPrice: '🤔 {elegida} no es el precio escrito. Léelo con euros y céntimos.',
      socraticComparePrices: '🤔 {elegida} no compara los dos precios. Mira los dos precios y compáralos.',
      socraticOneEnough: '🤔 {elegida} no compara bien el dinero. Mira cuánto tienes y cuánto cuesta.',
      socraticTwoEnough: '🤔 {elegida} no suma bien los dos precios. Súmalos y compáralos con tu dinero.',
      socraticChange: '🤔 {elegida} no es el cambio. Mira cuánto pagas y cuánto cuesta.'
    },
  }, 'es');
})();
