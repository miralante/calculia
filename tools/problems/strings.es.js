/* ============================================================
   Calculia — Textos de Problemas (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Cada problema tiene dos claves, buscadas por el id de data.js:
   - 'problem.<id>': el enunciado, con {a} y {b} en los huecos.
   - 'ask.<id>': la pregunta final, con la palabra de lo que se cuenta.
   Los números NO están aquí: viven una sola vez en data.js.
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of each activity of the three-stage flow (explain.<activity>). */
    explain: {
      "operacion": {
        "heading": "Antes de jugar, mira si hay que sumar o restar.",
        "slides": [
          {
            "title": "Juntar suma",
            "text": "Si las cosas se juntan o llegan, suma."
          },
          {
            "title": "Quitar resta",
            "text": "Si las cosas se van, se quitan o se gastan, resta."
          }
        ],
        "real": {
          "title": "Sumar o restar en tu vida",
          "items": [
            {
              "icon": "🍎",
              "text": "Tienes 3 manzanas y compras 2 más: 3 más 2 son 5."
            },
            {
              "icon": "🎈",
              "text": "Hay 8 globos y se explotan 3: 8 menos 3 quedan 5."
            },
            {
              "icon": "🚌",
              "text": "En el autobús hay 12 personas y se bajan 4: 12 menos 4 quedan 8."
            }
          ]
        }
      },
      "dosPasos": {
        "heading": "Antes de jugar, mira dos cosas que pasan una detrás de otra.",
        "slides": [
          {
            "title": "Primero una, después otra",
            "text": "Haz la primera cuenta. Usa su resultado para la segunda."
          },
          {
            "title": "No mires solo el final",
            "text": "Si saltas el primer paso, el resultado sale mal."
          }
        ],
        "real": {
          "title": "Dos pasos en tu vida",
          "items": [
            {
              "icon": "💶",
              "text": "Tienes 10 euros, gastas 3 y luego ganas 5: 10 menos 3 son 7, y más 5 son 12."
            },
            {
              "icon": "🍪",
              "text": "Tienes 6 galletas, te comes 2 y luego compras 5: quedan 9."
            },
            {
              "icon": "🚌",
              "text": "Suben 7 personas, bajan 3 y suben 2: al final hay 6."
            }
          ]
        }
      },
      "resultado": {
        "heading": "Antes de jugar, mira cuántos quedan al final.",
        "slides": [
          {
            "title": "Lo tachado ya se ha ido",
            "text": "Lo que está tachado ya no cuenta. Cuenta lo que queda."
          },
          {
            "title": "Resuelve la cuenta",
            "text": "Haz la suma o la resta del problema. Su resultado es la respuesta."
          }
        ],
        "real": {
          "title": "Cuánto queda en tu vida",
          "items": [
            {
              "icon": "🍬",
              "text": "Tienes 9 caramelos y te comes 4: quedan 5."
            },
            {
              "icon": "📚",
              "text": "Hay 14 libros en la estantería y prestas 6: quedan 8."
            },
            {
              "icon": "⚽",
              "text": "Tienes 3 pelotas y compras 4: ahora tienes 7."
            }
          ]
        }
      }
    },
    title: '🤔 Problemas',
    instructionMenu: 'Elige qué quieres practicar',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    op: {
      add: 'sumar',
      sub: 'restar'
    },
    activity: {
      operacion: { name: '¿Qué hay que hacer?', detail: 'Sumar o restar.', instruction: 'Lee el problema y decide qué hay que hacer. Si se juntan, suma. Si se van o se quitan, resta.' },
      dosPasos: { name: 'Dos pasos', detail: 'Pasan dos cosas seguidas.', instruction: 'Aquí pasan dos cosas, una detrás de otra. Haz primero la primera y después la segunda.' },
      resultado: { name: '¿Cuánto es?', detail: 'Resuelve el problema.', instruction: 'Lee el problema y di cuántos quedan. Lo tachado es lo que ya se ha ido.' }
    },
    level: {
    },
    gen: {
      whatToDo: '¿Qué hay que hacer?',
      twoStepHint: 'Son dos pasos. Lo tachado es lo que se ha ido.',
      ariaTwoStep: 'Un grupo con {total} cosas y {gone} tachadas.',
      countHint: 'Puedes contar los dibujos. Lo tachado ya no está.',
      ariaAdd: 'Un grupo de {a} y otro grupo de {b}.',
      ariaSub: 'Un grupo con {a} cosas y {b} tachadas.',
      /* Pista socrática: una por tipo de pregunta. La frase genérica
         («Prueba otra vez…») era la misma para todas, así que no decía
         nada. Estas dicen qué mirar en el dibujo de esta pregunta y
         nunca dan la respuesta. */
      socraticChooseOp: '🤔 «{elegida}» no es la operación que toca. ¿Se juntan los grupos o se va alguna ficha?',
      socraticSolveAdd: '🤔 «{elegida}» no es el total. Junta los dos grupos de fichas y cuéntalos.',
      socraticSolveSub: '🤔 «{elegida}» cuenta fichas que ya no están. Cuenta solo las que no están tachadas.',
      socraticTwoStep: '🤔 «{elegida}» no es lo que queda al final. Cuenta después de los dos cambios del enunciado.'
    },
    problem: {
      garden: 'En el jardín hay {a} flores. Plantas {b} flores más. Luego plantas {c} flores más.',
      stickers2: 'Tienes {a} pegatinas. Ganas {b} pegatinas. Luego ganas {c} pegatinas más.',
      socks: 'En el cajón hay {a} calcetines. Sacas {b} calcetines. Luego sacas {c} más.',
      basket: 'En la cesta hay {a} manzanas. Coges {b} manzanas. Luego coges {c} más.',
      bus: 'En el autobús van {a} personas. Suben {b} personas. Luego bajan {c} personas.',
      plate: 'En el plato hay {a} galletas. Pones {b} galletas más. Luego te comes {c}.',
      shelf: 'En la estantería hay {a} libros. Pones {b} libros más. Luego prestas {c}.',
      pond: 'En el estanque hay {a} peces. Echas {b} peces más. Luego se llevan {c}.',
      purse: 'En el monedero tienes {a} monedas. Guardas {b} monedas más. Luego pagas con {c}.',
      case: 'En el estuche hay {a} lápices. Sacas {b} lápices. Luego guardas {c} lápices.',
      apples: 'Tienes {a} manzanas. Te dan {b} manzanas más.',
      stickers: 'Tienes {a} pegatinas. Ganas {b} pegatinas más.',
      chairs: 'Hay {a} sillas en la mesa. Traes {b} sillas más.',
      coins: 'Tienes {a} monedas. Encuentras {b} monedas más.',
      books: 'En la estantería hay {a} libros. Pones {b} libros más.',
      birds: 'Hay {a} pájaros en el árbol. Se van {b} pájaros.',
      cookies: 'Hay {a} galletas en el plato. Te comes {b} galletas.',
      balloons: 'Tienes {a} globos. Se te escapan {b} globos.',
      pencils: 'Tienes {a} lápices. Prestas {b} lápices.',
      oranges: 'Hay {a} naranjas en la bolsa. Sacas {b} naranjas.',
      busStop: 'En la parada esperan {a} personas. En la otra parada esperan {b} personas.',
      twoPlates: 'En un plato hay {a} huevos. En el otro plato hay {b} huevos.',
      bothBoxes: 'En una caja hay {a} calcetines. En la otra caja hay {b} calcetines.',
      howManyLeft: 'Compras {a} caramelos. Repartes {b} caramelos.',
      howManyMore: 'Ana tiene {a} peces. Luis tiene {b} peces.',
      missing: 'El puzzle tiene {a} piezas. Ya has puesto {b} piezas.'
    },
    ask: {
      garden: '¿Cuántas flores hay ahora?',
      stickers2: '¿Cuántas pegatinas tienes ahora?',
      socks: '¿Cuántos calcetines quedan en el cajón?',
      basket: '¿Cuántas manzanas quedan en la cesta?',
      bus: '¿Cuántas personas van ahora en el autobús?',
      plate: '¿Cuántas galletas quedan en el plato?',
      shelf: '¿Cuántos libros quedan en la estantería?',
      pond: '¿Cuántos peces hay ahora en el estanque?',
      purse: '¿Cuántas monedas te quedan en el monedero?',
      case: '¿Cuántos lápices hay ahora en el estuche?',
      apples: '¿Cuántas manzanas tienes ahora?',
      stickers: '¿Cuántas pegatinas tienes ahora?',
      chairs: '¿Cuántas sillas hay ahora?',
      coins: '¿Cuántas monedas tienes ahora?',
      books: '¿Cuántos libros hay ahora?',
      birds: '¿Cuántos pájaros quedan en el árbol?',
      cookies: '¿Cuántas galletas quedan en el plato?',
      balloons: '¿Cuántos globos te quedan?',
      pencils: '¿Cuántos lápices te quedan?',
      oranges: '¿Cuántas naranjas quedan en la bolsa?',
      busStop: '¿Cuántas personas esperan entre las dos paradas?',
      twoPlates: '¿Cuántos huevos hay entre los dos platos?',
      bothBoxes: '¿Cuántos calcetines hay entre las dos cajas?',
      howManyLeft: '¿Cuántos caramelos te quedan?',
      howManyMore: '¿Cuántos peces tiene Ana más que Luis?',
      missing: '¿Cuántas piezas te faltan por poner?'
    },
    transfer: 'Te servirá para entender un problema antes de hacer la cuenta.'
  }, 'es');
})();
