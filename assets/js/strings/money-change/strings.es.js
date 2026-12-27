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
      cambio: {
        "heading": "Antes de jugar, mira cómo se da el cambio.",
        "slides": [
          {
            "title": "Pagas de más, te devuelven",
            "text": "Si pagas con más dinero del precio, te devuelven la diferencia."
          },
          {
            "title": "Cuenta desde el precio",
            "text": "Empieza en el precio y cuenta hasta lo que pagas."
          }
        ],
        "real": {
          "title": "El cambio en tu vida",
          "items": [
            {
              "icon": "🥖",
              "text": "Pagas un pan de 2 euros con una moneda de 5 euros: te devuelven 3."
            },
            {
              "icon": "🎟️",
              "text": "Pagas una entrada de 10 euros con un billete de 20: te dan 10."
            },
            {
              "icon": "🥤",
              "text": "Pagas un refresco de 60 céntimos con 1 euro: te dan 40 céntimos."
            }
          ]
        }
      }
    },
    hubTitle: 'Dinero',
    title: '💰 Dinero',
    instructionMenu: 'Elige qué quieres practicar',
    notaMonedero: '💶 Para pagar con monedas de verdad, entra en {link}.',
    notaMonederoLink: 'El Monedero',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    explicacionCorrecta: '✅ ¡Correcto! La respuesta es: ',
    explicacionIncorrectaA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    refuerzoTitulo: 'Refuerzo',
    refuerzoIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    leyendaEurosTxt: 'euros',
    leyendaComaTxt: 'la coma y los céntimos',
    euroAmount: { one: '1 euro', other: '{e} euros' },
    precioConCentimos: '{euros} y {c} céntimos',
    activity: {
      llega: { name: '¿Te llega?', detail: '¿Tienes bastante dinero?', instruction: 'Mira cuánto dinero tienes. Mira cuánto cuesta. Piensa si te llega o si te falta.' },
      cambio: { name: 'El Cambio', detail: '¿Cuánto te devuelven?', instruction: 'Pagas con un billete. Te devuelven lo que sobra. Calcula cuánto te devuelven.' },
      decimales: { name: 'Precios', detail: 'Los euros y la coma.', instruction: 'La coma separa los euros y los céntimos. Delante van los euros. Detrás van los céntimos.' }
    },
    level: {       },
      ll1: 'Un producto', ll2: 'Dos productos', ca1: 'Cambio fácil', ca2: 'Cambio con céntimos', d1: 'Leer precios', d2: '¿Qué cuesta más?',
    producto: { pan: 'el pan', leche: 'la leche', zumo: 'el zumo', manzanas: 'las manzanas', queso: 'el queso', galletas: 'las galletas', lapiz: 'el lápiz', cuaderno: 'el cuaderno' },
    product: {         },
    gen: {
      pricesPrompt: '¿Cómo se dice este precio?',
      comparePrompt: '¿Qué cuesta más?',
      oneEnoughPrompt: '¿Te llega el dinero para comprar esto?',
      twoEnoughPrompt: '¿Te llega el dinero para comprar los dos?',
      youHave: 'Tienes:',
      optionYes: 'Sí, me llega',
      optionNo: 'No, me falta dinero',
      changePrompt: '¿Cuánto te devuelven?',
      youPayWith: 'Pagas con:',
      itCosts: 'Cuesta:',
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
      socraticPrice: '🤔 «{elegida}» no es el precio escrito. Léelo con euros y céntimos.',
      socraticComparePrices: '🤔 «{elegida}» no compara los dos precios. Mira los dos precios y compáralos.',
      socraticOneEnough: '🤔 «{elegida}» no compara bien el dinero. Mira cuánto tienes y cuánto cuesta.',
      socraticTwoEnough: '🤔 «{elegida}» no suma bien los dos precios. Súmalos y compáralos con tu dinero.',
      socraticChange: '🤔 «{elegida}» no es el cambio. Mira cuánto pagas y cuánto cuesta.'
    },
    transfer: 'Te servirá para saber si te llega el dinero. También para contar el cambio.'
  }, 'es');
})();
