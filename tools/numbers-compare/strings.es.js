/* ============================================================
   Calculia — Numbers texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '📶 Ordenar números',
    expoInstruction: 'Antes de jugar, lee la explicación.',
    grupoEtq: { 0: '', 1: 'miles', 2: 'millones', 3: 'mil millones', 4: 'billones' },
    leyendaUnidadesTxt: 'unidades',
    leyendaDecenasTxt: 'decenas',
    leyendaCentenasTxt: 'centenas',
    /* Place names read by the 'bloques' question (aria label of the blocks). */
    unidadCount: { one: 'unidad', other: 'unidades' },
    decenaCount: { one: 'decena', other: 'decenas' },
    centenaCount: { one: 'centena', other: 'centenas' },
    activity: {
      unidades: { name: 'Unidades, decenas, centenas', detail: '¿Qué número es?', instruction: 'Cada color ayuda a leer el número. Azul: unidades. Verde: decenas, morado: centenas.' },
      comparar: { name: 'Mayor, menor o igual', detail: 'Los signos <, > y =.', instruction: 'Mira los dos números. El signo se abre hacia el número más grande. Si los dos son iguales, el signo es =.' }
    },
    /* Exposition + real-life screens for the sub-activities that don't
       have their own custom lesson. Each activity gets a brief theoretical
       slide (expo.*) followed by everyday examples (real.*), with a
       "Siguiente" button linking them and from there to the practice. */
    expo: {
      comparar: {
        title: 'Mayor, menor o igual',
        intro: 'Mira las cifras de izquierda a derecha.',
        bullets: [
          'Si una cifra es mayor, ese número gana.',
          'Si empatan, mira la siguiente.',
          'Si todas son iguales, los números son iguales.',
          'El signo se abre hacia el número más grande.'
        ]
      },
      unidades: {
        slides: [
          {
            title: 'Las unidades',
            intro: 'Las unidades son la cifra de más a la derecha.',
            bullets: [
              'Unidades: 1, 2, 3… hasta 9.',
              'En el 7 hay 7 unidades.',
              'Azul: unidades.'
            ]
          },
          {
            title: 'Las decenas',
            intro: 'Una decena son 10 unidades juntas.',
            bullets: [
              '1 decena = 10 unidades.',
              'En el 40 hay 4 decenas y 0 unidades.',
              'Verde: decenas.'
            ]
          },
          {
            title: 'Las centenas',
            intro: 'Una centena son 10 decenas juntas: 100.',
            bullets: [
              '1 centena = 10 decenas = 100.',
              'En el 300 hay 3 centenas.',
              'Morado: centenas.'
            ]
          },
          {
            title: 'Las unidades de millar',
            intro: 'Una unidad de millar son 10 centenas: 1.000.',
            bullets: [
              '1 unidad de millar = 10 centenas = 1.000.',
              'En el 4.000 hay 4 unidades de millar.',
              'Los números grandes llevan un punto cada tres cifras.'
            ]
          },
          {
            title: 'Las decenas de millar',
            intro: 'Una decena de millar son 10 unidades de millar: 10.000.',
            bullets: [
              '1 decena de millar = 10 unidades de millar = 10.000.',
              'En el 50.000 hay 5 decenas de millar.'
            ]
          },
          {
            title: 'Las centenas de millar',
            intro: 'Una centena de millar son 10 decenas de millar: 100.000.',
            bullets: [
              '1 centena de millar = 10 decenas de millar = 100.000.',
              'En el 300.000 hay 3 centenas de millar.'
            ]
          },
          {
            title: 'Todas las posiciones',
            intro: 'Cada cifra vale según su lugar: así se lee el 345.678.',
            bullets: [
              '3 centenas de millar = 300.000',
              '4 decenas de millar = 40.000',
              '5 unidades de millar = 5.000',
              '6 centenas = 600',
              '7 decenas = 70',
              '8 unidades = 8',
              'Cada lugar vale 10 veces menos que el de su izquierda.'
            ]
          }
        ]
      },
    },
    real: {
      comparar: {
        title: 'Comparar está en todas partes',
        items: [
          { icon: '🎒', text: '¿Quién tiene más cromos en la mochila?' },
          { icon: '🍎', text: '¿Qué bolsa pesa más en la compra?' },
          { icon: '📅', text: '¿Quién nació antes y quién después?' },
          { icon: '💰', text: '¿Quién tiene más dinero en la hucha?' }
        ]
      },
      unidades: {
        title: 'Las posiciones en tu día',
        items: [
          { icon: '🥚', text: 'Una caja de huevos tiene 12 unidades (= 1 docena).' },
          { icon: '👟', text: 'Las tallas de zapatos son números de unidades.' },
          { icon: '💶', text: '100 céntimos = 1 €. 10 céntimos = 1 décima de euro.' },
          { icon: '⏱️', text: '60 minutos = 1 hora. 60 segundos = 1 minuto.' },
          { icon: '🏘️', text: 'Un pueblo de 4.000 habitantes tiene 4 unidades de millar.' },
          { icon: '🚗', text: 'Un coche cuesta 12.000 €. El 1 vale 10.000 y el 2, 2.000.' },
          { icon: '🏟️', text: 'Un estadio con 50.000 asientos tiene 5 decenas de millar.' },
          { icon: '🏠', text: 'Una casa cuesta 150.000 €. El 1 vale 100.000 y el 5, 50.000.' }
        ]
      },
    },
    realNext: 'Empezar a practicar →',
    gen: {
      compararEnunciado: '¿Qué signo falta?',
      compararPista: 'El signo se abre hacia el número más grande.',
      compararAria: 'Compara {a} y {b}.',
      signLess: 'es más pequeño que',
      signGreater: 'es más grande que',
      signEqual: 'es igual a',
      bloquesEnunciado: '¿Qué número forman los bloques?',
      bloquesVisualAria: 'Bloques: {text}',
      /* La pista que sale al fallar. Una por tipo de pregunta, y cada una
         dice qué mirar en el dibujo o en el número de delante: la frase
         única de antes («Prueba otra vez. Piensa con calma») era la misma
         para todas. No dan la respuesta, dan la estrategia. */
      socraticCompare: '🤔 {elegida} no es el signo. Compara primero las cifras de más valor. Ellas dicen hacia dónde abre el signo.',
      socraticBlocks: '🤔 {elegida} no cuadra con los bloques. Cuenta los bloques de cada grupo y después junta los resultados.',
      /* Práctica interactiva de "escribir números" — el número se
         genera y se reproduce en audio. "Generar" lo dice en voz
         alta, "Reproducir" lo repite, "Comprobar" valida, "Ver
         resultado" lo muestra. */
      escribirInputPrompt: 'Escucha el número y escríbelo.',
      escribirInputGenerate: '🎲 Generar número',
      /* Práctica interactiva de "leer números" — el número se genera
         al pulsar un botón, se muestra en palabras; el usuario escribe
         la forma numérica. "Comprobar" valida, "Ver resultado" revela. */
      lecturaInputPrompt: 'Lee el número y escríbelo.',
      lecturaInputGenerate: '🎲 Generar número',
    },

    /* Solución que se muestra al fallar en "leer" y "escribir números".
       Un número no se resuelve con una pista: se enseña cómo se escribe
       y la persona lo escribe otra vez tras pulsar «Entendido». */
}, 'es');
})();
