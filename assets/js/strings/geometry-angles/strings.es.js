/* ============================================================
   Calculia — Textos de Geometría (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   'angle.*' son los nombres de los tres tipos de ángulo; app.js los
   busca por el tipo que deduce de los grados, no por un id guardado.
   Los números NO están aquí: viven una sola vez en data.js.
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      angulos: {
        "heading": "Antes de jugar, mira qué abre un ángulo.",
        "slides": [
          {
            "title": "Un ángulo es una abertura",
            "text": "Dos rayos salen del mismo punto. La abertura entre ellos es el ángulo."
          },
          {
            "title": "Mide la abertura, no el largo",
            "text": "El largo de los rayos no cambia el ángulo. Solo importa cuánto se abren."
          }
        ],
        "real": {
          "title": "Ángulos en tu vida",
          "items": [
            {
              "icon": "🚪",
              "text": "Una puerta abierta a medio camino forma un ángulo."
            },
            {
              "icon": "🕐",
              "text": "Las agujas del reloj forman un ángulo a cada hora."
            },
            {
              "icon": "📐",
              "text": "La esquina de una mesa forma un ángulo recto."
            }
          ]
        }
      }
    },
    hubTitle: 'Geometría',
    title: '📐 Geometría',
    instructionMenu: 'Elige qué quieres practicar',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    /* El nombre de verdad, con su explicación en palabras de todos los
       días al lado: se enseña la palabra, no se esconde. */
    angle: {
      right: { name: 'recto', gloss: 'como la esquina' },
      acute: { name: 'agudo', gloss: 'más cerrado' },
      obtuse: { name: 'obtuso', gloss: 'más abierto' }
    },
    activity: {
      clasificar: { name: 'Lados iguales', detail: 'Contar y dar nombre.', instruction: 'Los lados iguales llevan la misma marca. Cuenta las marcas iguales.' },
      angulos: { name: 'Los ángulos', detail: 'Recto, agudo u obtuso.', instruction: 'Un ángulo mide lo abierta que está una esquina. El recto es como la esquina de una hoja. Menos es agudo; más, obtuso.' },
    },
    level: {
      n1: 'Ángulos agudos',
      n2: 'Ángulos obtusos',
      n3: 'Todos los ángulos',
      n4: 'Medir un ángulo',
      n5: 'Ángulos del reloj'
    },
    figure: {
      equilateral: { name: 'equilátero', gloss: 'los tres lados iguales' },
      isosceles: { name: 'isósceles', gloss: 'dos lados iguales' },
      scalene: { name: 'escaleno', gloss: 'los tres lados distintos' },
      square: { name: 'cuadrado', gloss: 'cuatro lados iguales y esquinas rectas' },
      rectangle: { name: 'rectángulo', gloss: 'dos largos y dos cortos' },
      rhombus: { name: 'rombo', gloss: 'cuatro lados iguales, pero inclinado' }
    },
    gen: {
      degrees: '{n} grados',
      measureAngle: '¿Cuántos grados mide este ángulo?',
      protractorHint: 'Sigue el brazo hasta el borde y lee el número. Cada rayita pequeña son {step} grados.',
      protractorAria: 'Un ángulo de {n} grados sobre un transportador.',
      clockAngle: 'Las dos agujas están en el {a} y en el {b}. ¿Qué ángulo hacen?',
      clockHint: 'La vuelta entera son {turn} grados. De una marca a la siguiente hay {each}. Cuenta las marcas por el lado corto.',
      clockAria: 'Un reloj con las agujas en el {a} y en el {b}.',
      howManyEqual: '¿Cuántos lados miden lo mismo?',
      equalHint: 'Los lados con la misma marca miden lo mismo.',
      equalAria: 'Una figura con {n} lados iguales marcados.',
      whichFigure: '¿Cómo se llama esta figura?',
      whichAngle: '¿Cómo es este ángulo?',
      angleHint: 'La raya gris marca dónde está el ángulo recto.',
      /* La pista que sale al fallar. Una por tipo de pregunta, y todas
         dicen qué mirar o qué hacer con lo que hay en pantalla: la frase
         única que había antes («Prueba otra vez…») era la misma para
         todas las preguntas, así que no decía nada. Estas no dan la
         respuesta —dan la estrategia—, que es lo que distingue una
         pista socrática de un spoiler. */
      socraticProtractor: '🤔 «{elegida}» no es la medida del brazo. Mira en qué número cae el brazo.',
      socraticClock: '🤔 «{elegida}» no es el camino corto. Cuenta las marcas, de una en una.',
      socraticAngleKind: '🤔 «{elegida}» no es el tipo de ángulo. Compáralo con la esquina recta.',
      socraticEqualSides: '🤔 «{elegida}» no cuenta bien los lados iguales. Cuenta los lados con la misma marca.',
      socraticFigureName: '🤔 «{elegida}» no es el nombre de la figura. Cuenta primero los lados iguales.'
    },
    transfer: 'Te servirá para entender las esquinas de una puerta. También para ubicarte en un mapa.'
  }, 'es');
})();
