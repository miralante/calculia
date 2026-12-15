/* ============================================================
   Calculia — Textos de Porcentajes y proporción (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   'ingredient.<id>.a' y '.b' son los nombres de los dos ingredientes de
   cada receta: app.js los busca por el id que usa data.js.
   Los números NO están aquí: viven una sola vez en data.js.
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of each activity of the three-stage flow (explain.<activity>). */
    explain: {
      "porcentaje": {
        "heading": "Antes de jugar, mira qué es un porcentaje.",
        "slides": [
          {
            "title": "Por cada cien",
            "text": "Por ciento quiere decir de cada cien. El cien es el todo."
          },
          {
            "title": "Cuenta las casillas",
            "text": "Cuenta las casillas pintadas de las cien. Esa cuenta es el porcentaje."
          }
        ],
        "real": {
          "title": "Porcentajes en tu vida",
          "items": [
            {
              "icon": "🏷️",
              "text": "Un 20 % de descuento: de cada cien euros, se rebajan veinte."
            },
            {
              "icon": "🔋",
              "text": "La batería marca un 50 %: la mitad está cargada."
            },
            {
              "icon": "🗳️",
              "text": "Un 30 % de votos: de cada cien votos, treinta son para uno."
            }
          ]
        }
      },
      "dinero": {
        "heading": "Antes de jugar, mira cuánto es un tanto por ciento del precio.",
        "slides": [
          {
            "title": "Una parte del precio",
            "text": "Para hallar el 10 %, divide el precio entre diez. Así sale la parte."
          },
          {
            "title": "Rebaja o sube",
            "text": "Si hay rebaja, resta la parte. Si sube, súmala."
          }
        ],
        "real": {
          "title": "Descuentos y subidas en tu vida",
          "items": [
            {
              "icon": "🛍️",
              "text": "En una rebaja del 20 %, una camiseta de 50 euros cuesta 40."
            },
            {
              "icon": "🚆",
              "text": "Si un billete de 20 euros sube un 10 %, cuesta 22."
            },
            {
              "icon": "🍕",
              "text": "Un 50 % de descuento en una pizza de 12 euros la deja en 6."
            }
          ]
        }
      },
      "proporcion": {
        "heading": "Antes de jugar, mira cómo crecen juntas dos cantidades.",
        "slides": [
          {
            "title": "Doble receta, doble todo",
            "text": "Si la receta se hace dos veces, todos los ingredientes se duplican."
          },
          {
            "title": "Más personas, menos horas",
            "text": "Si el trabajo se reparte entre más personas, cada una trabaja menos horas."
          }
        ],
        "real": {
          "title": "Proporciones en tu vida",
          "items": [
            {
              "icon": "🍪",
              "text": "Una receta con 2 huevos para 4 galletas necesita 4 huevos para 8."
            },
            {
              "icon": "🧱",
              "text": "Tres obreros tardan 6 horas. Seis obreros tardan 3."
            },
            {
              "icon": "🍝",
              "text": "Doble de pasta, doble de salsa."
            }
          ]
        }
      },
      "limite": {
        "heading": "Antes de jugar, mira cuántas cosas caben con tu dinero.",
        "slides": [
          {
            "title": "Cuántas caben",
            "text": "Divide el dinero entre el precio. Sale cuántas puedes comprar."
          },
          {
            "title": "Lo que sobra",
            "text": "Resta lo que puedes comprar al dinero. Lo que queda es lo que sobra."
          }
        ],
        "real": {
          "title": "Límites en tu vida",
          "items": [
            {
              "icon": "🎬",
              "text": "Con 30 euros y entradas de 6 euros, caben cinco."
            },
            {
              "icon": "🎮",
              "text": "Con 40 euros y juegos de 15 euros, compras dos y te sobran 10."
            },
            {
              "icon": "🧃",
              "text": "Con 10 euros y zumos de 3, caben tres y sobra 1."
            }
          ]
        }
      },
      "escala": {
        "heading": "Antes de jugar, mira qué vale cada cuadradito de un plano.",
        "slides": [
          {
            "title": "Cada cuadrado vale algo",
            "text": "En un plano, cada cuadrado representa una medida real, por ejemplo un metro."
          },
          {
            "title": "Multiplica",
            "text": "Cuenta los cuadrados y multiplica por lo que vale cada uno."
          }
        ],
        "real": {
          "title": "Planos en tu vida",
          "items": [
            {
              "icon": "🏠",
              "text": "En el plano de una casa, cada cuadrado es un metro."
            },
            {
              "icon": "🗺️",
              "text": "Un mapa usa escalas para mostrar distancias reales."
            },
            {
              "icon": "🛏️",
              "text": "Para saber cuánto mide la habitación, cuenta los cuadrados."
            }
          ]
        }
      }
    },
    title: '💯 Porcentajes',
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
    ingredient: {
      flourSugar: { a: 'harina', b: 'azúcar' },
      riceWater: { a: 'arroz', b: 'agua' },
      juiceWater: { a: 'naranjas', b: 'agua' },
      milkCocoa: { a: 'leche', b: 'cacao' },
      paintWhite: { a: 'pintura azul', b: 'pintura blanca' }
    },
    /* Nombre de cada cosa que se compra y de cada trabajo que se
       reparte: app.js los busca por el id que usa data.js. */
    item: {
      ticket: 'entradas',
      notebook: 'cuadernos',
      sandwich: 'bocadillos',
      pencil: 'lápices',
      ball: 'balones',
      juice: 'zumos',
      cap: 'gorras',
      book: 'libros'
    },
    job: {
      boxes: 'colocar las cajas',
      paint: 'pintar la pared',
      clean: 'limpiar el local',
      garden: 'arreglar el jardín',
      load: 'cargar el camión',
      fold: 'doblar la ropa'
    },
    activity: {
      porcentaje: { name: '¿Qué porcentaje es?', detail: 'De cada cien.', instruction: 'Un porcentaje dice cuántos son de cada cien. Si cuentas 30 de 100 cuadraditos, es el 30 por ciento.' },
      dinero: { name: 'Rebajas', detail: 'Cuánto es y cuánto queda.', instruction: 'El 50 por ciento es la mitad. Un 10 por ciento es una moneda de cada diez. Cuenta las monedas delante.' },
      proporcion: { name: 'Por cada tanto', detail: 'Recetas que crecen.', instruction: 'En una receta, si doblas una cosa, doblas todo. Si sois más para el mismo trabajo, se tarda menos.' },
      limite: { name: 'Lo que me llega', detail: 'Cuántas puedo comprar.', instruction: 'Con un dinero y unos precios, compra mientras te alcance. Cuenta cuántas cosas compras.' },
      escala: { name: 'Planos', detail: 'Un cuadrado vale metros.', instruction: 'En un plano todo está más pequeño. Si cada cuadrado vale 2 metros, 3 cuadrados son 6 metros.' }
    },
    level: {
    },
    gen: {
      whatPercent: '¿Qué porcentaje está pintado?',
      percentHint: 'La cuadrícula tiene 100 cuadraditos. Cuenta los pintados.',
      gridAria: 'Una cuadrícula de cien con {n} cuadraditos pintados.',
      whichGrid: '¿En qué cuadrícula está pintado el {n} por ciento?',
      howMuchPart: 'Algo cuesta {price} euros. Te hacen un {percent} por ciento de descuento. ¿De cuánto es el descuento?',
      afterDiscount: 'Algo cuesta {price} euros. Te hacen un {percent} por ciento de descuento. ¿Cuánto pagas al final?',
      afterRise: 'Tienes {price} euros ahorrados. Te dan un {percent} por ciento más. ¿Cuánto tienes al final?',
      moneyHint: 'Las monedas marcadas son la parte del porcentaje.',
      coinsAria: '{total} monedas, {part} de ellas marcadas.',
      euro: ' €',
      ratioPrompt: 'Por cada {a} de {first} pones {b} de {second}. Si pones {many} de {first}, ¿cuánto de {second} necesitas?',
      ratioHint: 'Cuenta lo segundo en todas las raciones dibujadas.',
      servingsAria: '{times} raciones de {a} y {b}.',
      inversePrompt: '{from} personas tardan {hours} horas en {job}. ¿Cuántas horas tardarán {to} personas?',
      inverseHint: 'El trabajo es el mismo: los mismos cuadros, repartidos en {to} filas.',
      workAria: '{people} filas, una por persona, de {hours} horas cada una.',
      howManyFit: 'Tienes {budget} euros. Cada una de esas {thing} cuesta {price} euros. ¿Cuántas puedes comprar?',
      fitHint: 'Quita un precio cada vez, hasta que ya no llegue.',
      whatIsLeft: 'Tienes {budget} euros y cada {thing} cuesta {price} euros. Compras todas las que puedas. ¿Cuánto dinero te sobra?',
      leftHint: 'Lo que sobra nunca llega para otra más.',
      budgetAria: '{budget} monedas de euro, y debajo el precio de una: {price} monedas.',
      scalePrompt: 'En el plano ocupa {n} cuadrados. ¿Cuánto mide de verdad?',
      scaleKey: 'Cada cuadrado del plano son {unit} metros de verdad.',
      scaleHint: 'Cuenta los cuadrados y mira cuánto vale cada uno.',
      planAria: 'Un plano de {n} cuadrados, cada uno de {unit} metros.',
      metre: ' m',
      /* La pista que sale al fallar. Una por tipo de pregunta, y cada una
         dice qué mirar en el dibujo o en las monedas de delante: la frase
         única de antes («Prueba otra vez. Cuenta con calma lo que está
         pintado») era la misma para todas. No dan la respuesta, dan la
         estrategia. */
      socraticReadPercent: '🤔 «{elegida}» no es el porcentaje de la cuadrícula. Cuenta las filas y las columnas pintadas.',
      socraticPickPercent: '🤔 «{elegida}» no es la cuadrícula que buscas. Compara las tres y cuenta los pintados de cada una.',
      socraticMoneyPart: '🤔 «{elegida}» no es la parte del porcentaje. Solo las monedas marcadas son la parte.',
      socraticMoneyLess: '🤔 «{elegida}» no es el precio con descuento. Quita al precio las monedas marcadas.',
      socraticMoneyMore: '🤔 «{elegida}» no es el precio con subida. Añade al precio las monedas marcadas.',
      socraticRatio: '🤔 «{elegida}» no cuadra con las raciones. Compara la primera con las de al lado.',
      socraticInverse: '🤔 «{elegida}» no es el tiempo que pide. Cuenta cuántas filas de trabajo hay y cuánto dura cada una.',
      socraticFit: '🤔 «{elegida}» no es cuántas caben. Mira el precio de una bajo el dinero y cuenta cuántas veces cabe.',
      socraticLeft: '🤔 «{elegida}» no es lo que sobra. Compara el precio de una con el dinero que tienes.',
      socraticScale: '🤔 «{elegida}» no es la medida real. Cuenta los cuadrados y lee lo que vale cada uno.'
    },
    transfer: 'Te servirá para entender las rebajas de una tienda. También para leer un plano y ver si el dinero te llega.'
  }, 'es');
})();
