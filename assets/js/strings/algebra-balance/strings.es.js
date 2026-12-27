/* ============================================================
   Calculia — Textos de La balanza (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   'series.*' son los nombres de lo que mide cada gráfica y 'trend.*'
   las tres cosas que puede hacer una línea: app.js los busca por el id
   que usa data.js.
   Los números NO están aquí: viven una sola vez en data.js.
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      balanza: {
        "heading": "Antes de jugar, mira cómo se pesa una bolsa.",
        "slides": [
          {
            "title": "Los dos platos pesan igual",
            "text": "Si la balanza está quieta, los dos lados pesan lo mismo."
          },
          {
            "title": "Quita lo mismo a los dos lados",
            "text": "Si quitas el mismo peso a los dos lados, la balanza sigue igual. Así averiguas cuánto pesa la bolsa."
          }
        ],
        "real": {
          "title": "Balanzas en tu vida",
          "items": [
            {
              "icon": "🛒",
              "text": "En la tienda, la báscula compara el peso de la fruta."
            },
            {
              "icon": "🧳",
              "text": "Pesar la maleta en el aeropuerto es usar una balanza."
            },
            {
              "icon": "🍪",
              "text": "Una balanza de cocina iguala dos cantidades."
            }
          ]
        }
      }
    },
    hubTitle: 'Álgebra',
    title: '⚖️ La balanza',
    instructionMenu: 'Elige qué quieres practicar',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    answer: {
    },
    trend: {
      up: 'Sube',
      down: 'Baja',
      same: 'Se queda igual'
    },
    series: {
      temperature: 'la temperatura',
      people: 'la gente que entra',
      battery: 'la batería del móvil',
      rain: 'la lluvia'
    },
    activity: {
      dosBalanzas: { name: 'Dos balanzas', detail: 'Dos cosas a la vez.', instruction: 'Con dos cosas que no sabes, usa dos balanzas. Busca los pesos que sirven en las dos.' },
      cuadrado: { name: 'El cuadrado', detail: 'Si x por x es tanto...', instruction: 'Un cuadrado es un número multiplicado por sí mismo. Buscar el lado es deshacerlo.' },
      crecer: { name: 'Cómo crece', detail: 'Siempre igual o cada vez más.', instruction: 'Si todos los saltos son iguales, crece igual. Si no, crece cada vez más deprisa.' },
      balanza: { name: 'La balanza', detail: '¿Cuánto pesa la bolsa?', instruction: 'Los dos platos pesan lo mismo. Cada pesa vale 1 kilo. Averigua cuánto pesa la bolsa.' },
      letras: { name: 'Las letras', detail: 'Un número que no sabes.', instruction: 'Un número que no sabes se escribe con una letra, casi siempre x. 3x quiere decir tres veces x.' },
      piezas: { name: 'Las piezas', detail: 'Escribir y montar.', instruction: 'Hay tres piezas: el cuadrado (x por x), la tira (x por 1) y el cuadradito (1 por 1).' },
      graficas: { name: 'Las gráficas', detail: 'Si sube o si baja.', instruction: 'Una gráfica muestra cómo cambia algo. Si sube, aumenta; si baja, disminuye.' }
    },
    level: {
      b1: 'Una bolsa y pesos',
      b2: 'Varias bolsas',
      b3: 'Pesos a los dos lados'
    },
    grow: {
      same: 'Siempre lo mismo',
      faster: 'Cada vez más'
    },
    gen: {
      system: '¿Cuánto pesa cada una?',
      systemHint: 'Tiene que funcionar en las dos balanzas, no solo en una.',
      systemAria: 'Dos balanzas. Juntas pesan {total}. Una pesa {diff} más.',
      andAlso: 'y además',
      pairLabel: 'la bolsa {bag} y la caja {box}',
      whichHeavier: 'Esta balanza está torcida. ¿Qué lado pesa más?',
      tiltHint: 'El lado que baja es el que pesa más.',
      tiltAria: 'Una balanza con {left} pesas a un lado y {right} al otro.',
      sideLeft: 'El de la izquierda',
      sideRight: 'El de la derecha',
      squareEquation: 'Un número por sí mismo da {n}. ¿Qué número es?',
      squareEqHint: 'Cuenta los cuadraditos de un solo lado del cuadrado.',
      squareEqAria: 'Un cuadrado de {n} cuadraditos, con {side} de lado.',
      howItGrows: '¿Cómo crece?',
      growthHint: 'Mira los saltos escritos encima. Si son todos iguales, crece siempre lo mismo.',
      growthAria: 'Una gráfica de {n} barras con el salto escrito entre cada dos.',
      pickStraight: '¿Cuál de las tres sube siempre lo mismo?',
      howMuchBag: '¿Cuánto pesa la bolsa?',
      howMuchEachBag: 'Las {bags} bolsas pesan lo mismo. ¿Cuánto pesa cada una?',
      simpleHint: 'Quita del lado derecho las pesas que ya hay en el izquierdo.',
      manyHint: 'Reparte las pesas entre las {bags} bolsas.',
      bothHint: 'Quita las mismas pesas de los dos lados. La bolsa se queda sola.',
      balanceAria: 'Una balanza. Hay {left} pesas a un lado y {right} al otro.',
      manyAria: 'Una balanza. A un lado hay {bags} bolsas; al otro, {total} pesas.',
      kilo: ' kg',
      substitute: 'Si la x vale {x}, ¿cuánto es {times}x?',
      substituteHint: '{times}x quiere decir {times} veces la x.',
      substituteAria: 'La expresión {times}x, con la x valiendo {x}.',
      writeIt: '¿Cómo se escribe «{times} veces la x»?',
      writeItHint: 'El número va delante de la letra. No hay signo entre los dos.',
      writeItAria: '{times} bolsas iguales.',
      upOrDown: 'Entre las {a} y las {b}, ¿qué hace {what}?',
      trendHint: 'Compara las dos barras señaladas.',
      graphAria: 'Una gráfica de barras con {what} hora a hora.',
      whenHighest: '¿A qué hora es más alta {what}?',
      highestHint: 'Busca la barra más alta y mira su hora.',
      readTiles: '¿Cómo se escribe este montón de piezas?',
      tilesHint: 'Cuenta cada pieza por separado. La grande es x², la tira es x y la pequeña es 1.',
      squareSide: 'Con estas piezas se ha montado un cuadrado. ¿Cuánto mide su lado?',
      squareSideHint: 'Mira un lado entero. Empieza por la pieza grande, que mide x. Luego cuenta las pequeñas.',
      otherSide: 'Este rectángulo mide x de alto. ¿Cuánto mide de largo?',
      otherSideHint: 'Recorre el largo. La pieza grande mide x. Cada tira suma 1.',
      ariaSq: '{n} cuadrados grandes de lado x',
      ariaStr: '{n} tiras de largo x',
      ariaOne: '{n} cuadraditos de 1',
      ariaSide: 'x más {n}',
      ariaTwoX: 'dos veces x',
      ariaTimesX: '{n} veces x',
      hour: 'a las {h}',
      /* Pista socrática: una por tipo de pregunta. La frase genérica
         («Prueba otra vez. Mira el dibujo con calma») era la misma para
         todas, así que no decía nada. Estas dicen qué mirar en el dibujo
         de esta pregunta y nunca dan la respuesta. */
      socraticReadTiles: '🤔 «{elegida}» no cuadra. Cuenta por separado las grandes, las tiras y las pequeñas.',
      socraticSquareSide: '🤔 «{elegida}» no es el lado completo. Recorre un lado entero y cuenta las piezas.',
      socraticOtherSide: '🤔 «{elegida}» no sale de ese borde. Mira el lado sin x y cuenta sus piezas.',
      socraticSystem: '🤔 «{elegida}» no vale para las dos balanzas. Prueba cada pareja en ambas.',
      socraticTilted: '🤔 «{elegida}» no es el lado que pesa más. Mira hacia dónde baja la balanza.',
      socraticSquareEquation: '🤔 «{elegida}» no es lo que mide la x. Cuenta los lados del cuadrado.',
      socraticHowItGrows: '🤔 «{elegida}» no sigue el patrón. Mira si todos los saltos son iguales.',
      socraticPickStraight: '🤔 «{elegida}» no sube siempre igual. Compara las tres y busca la de salto constante.',
      socraticOnePlusWeights: '🤔 «{elegida}» no queda bien. Quita las pesas iguales de los dos lados.',
      socraticManyBags: '🤔 «{elegida}» no reparte bien el peso. Cuenta las bolsas y reparte el peso entre todas.',
      socraticBothSides: '🤔 «{elegida}» deja cosas de más. Quita el mismo peso de los dos lados.',
      socraticSubstitute: '🤔 «{elegida}» no es el resultado. Mira el valor de x y multiplícalo por el número.',
      socraticWriteIt: '🤔 «{elegida}» no es el número de la x. Cuenta las bolsas del dibujo.',
      socraticUpOrDown: '🤔 «{elegida}» no compara bien las alturas. Mira las dos barras señaladas.',
      socraticHighestPoint: '🤔 «{elegida}» no es la hora de la barra más alta. Busca esa barra y mira su hora.'
    },
    transfer: 'Sirve para leer gráficas del periódico o del móvil. Una letra es un número que aún no conoces.'
  }, 'es');
})();
