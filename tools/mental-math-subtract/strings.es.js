/* ============================================================
   Calculia — Mental Math texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      restar: {
        "heading": "Antes de jugar, mira cómo se resta de cabeza.",
        "slides": [
          {
            "title": "Quita por partes",
            "text": "Quita primero las decenas. Después quita las unidades."
          },
          {
            "title": "Si no alcanza, pide prestado",
            "text": "Si las unidades no alcanzan, quita una decena y úsala como diez unidades."
          }
        ],
        "real": {
          "title": "Restar en tu vida",
          "items": [
            {
              "icon": "🛒",
              "text": "Tienes 50 euros y gastas 12: 50 menos 10 es 40, y menos 2 es 38."
            },
            {
              "icon": "🚌",
              "text": "Quedan 30 minutos y pasan 7: 30 menos 7 es 23."
            },
            {
              "icon": "📚",
              "text": "Tienes 42 hojas y das 15: 42 menos 10 es 32, y menos 5 es 27."
            }
          ]
        }
      }
    },
    hubTitle: 'Restar y Cálculo Mental',
    leyendaUnidadesTxt: 'unidades',
    leyendaDecenasTxt: 'decenas',
    leyendaCentenasTxt: 'centenas',
    activity: {
      anchors: { name: 'Sumar y restar 1, 5 y 10', detail: 'Empieza por lo más fácil.', instruction: 'Mira el dibujo. Una barra es 10. Un punto suelto es 1.' },
      restar: { name: 'Restar', detail: 'Quitar y contar lo que queda.', instruction: 'Restar es quitar. Cuenta los puntos que no tienen una cruz.' },
      cabeza: { name: 'De cabeza', detail: 'Calcula sin papel.', instruction: 'Piensa el resultado de cabeza. Fíjate en la cifra que cambia.' },
      groups: { name: 'Contar en grupos', detail: 'Decenas, centenas, millares y docenas.', instruction: 'Mira el grupo y di cuántos hay.' }
    },

    /* ============================================================
       Práctica "grupos" — recorrido de aprendizaje
       Antes vivía en Cantidades. Sigue el mismo método de números
       romanos: carrusel, ejemplos de la vida real, recordatorio
       cromático, pasos encadenados.
       ============================================================ */

    /* ---------- Los grupos ----------
       Claves PLANAS dentro de 'group': app.js las construye como
       'group.' + id + 'Name', así que un nivel más de anidamiento
       rompería la resolución en tiempo de ejecución sin que check.js
       lo note — el validador sólo ve llamadas literales a t(), no
       las que concatenan. Por grupo:
       Name = singular ("una docena"), Label = con su {n}
       ("2 docenas"), Plural = solo el plural ("docenas") y
       Caption = una frase fácil sobre ese grupo.
       El color nunca va solo: el nombre siempre está escrito. */
    group: {
      unitName: 'unidad',
      unitLabel: '{n} unidades',
      unitPlural: 'unidades',
      unitCaption: 'Una sola cosa. Es el grupo más pequeño.',

      tenName: 'decena',
      tenLabel: '{n} decenas',
      tenPlural: 'decenas',
      tenCaption: 'Diez cosas juntas. Una decena son diez.',

      hundredName: 'centena',
      hundredLabel: '{n} centenas',
      hundredPlural: 'centenas',
      hundredCaption: 'Cien cosas. Una centena son cien.',

      thousandName: 'millar',
      thousandLabel: '{n} millares',
      thousandPlural: 'millares',
      thousandCaption: 'Mil cosas. Un millar son mil.',

      halfDozenName: 'media docena',
      halfDozenLabel: '{n} medias docenas',
      halfDozenPlural: 'medias docenas',
      halfDozenCaption: 'Seis cosas. Es la mitad de una docena.',

      dozenName: 'docena',
      dozenLabel: '{n} docenas',
      dozenPlural: 'docenas',
      dozenCaption: 'Doce cosas. Ojo: una docena no son diez.'
    },

    /* ---------- El juego ---------- */
    qHowMany: '¿Cuántas cosas hay?',
    qWhichGroup: '¿En qué grupo se cuenta?',
    qDigitValue: '¿Cuánto vale el {digit} de las {plural}?',

    gen: {
      anchorAddPrompt: '¿Cuánto es {a} + {step}?',
      anchorSubtractPrompt: '¿Cuánto es {a} − {step}?',
      anchorHintOne: 'Sumar 1 es el número siguiente. Restar 1 es el anterior.',
      anchorHintFive: '5 es media barra. Cuenta los puntos de cinco en cinco.',
      anchorHintTen: 'Una barra entera es 10. Solo cambian las decenas.',
      placeValueAddPrompt: '¿Cuánto es {a} + {b}?',
      placeValueAddHint: 'Junta las barras y los puntos sueltos. Las decenas no cambian.',
      placeValueSubtractPrompt: '¿Cuánto es {a} − {b}?',
      placeValueSubtractHint: 'Quita los puntos sueltos. Quedan solo las barras.',
      carryAddPrompt: '¿Cuánto es {a} + {b}?',
      carryAddHint: 'Cuenta los puntos sueltos. Si llegan a 10, forman una barra nueva.',
      borrowSubtractPrompt: '¿Cuánto es {a} − {b}?',
      borrowSubtractHint: 'No hay puntos sueltos suficientes. Rompe una barra en 10 puntos y quita {b}.',
      restarEnunciado: '¿Cuánto es {a} − {b}?',
      subtractPrompt: '¿Cuánto es {a} − {b}?',
      restarPista: 'Quita {b}. Cuenta los puntos que quedan.',
      subtractHint: 'Quita {b}. Cuenta los puntos que quedan.',
      doblesEnunciado: '¿Cuánto es {a} + {a}?',
      doublesPrompt: '¿Cuánto es {a} + {a}?',
      doblesPista: 'Los dos números son iguales. Es un doble.',
      doublesHint: 'Los dos números son iguales. Es un doble.',
      pistaDecenas: 'Solo cambia la cifra verde: las decenas.',
      tensHint: 'Solo cambia la cifra verde: las decenas.',
      hintDecenas: 'Solo cambia la cifra verde, las decenas.',
      pistaCentenas: 'Solo cambia la cifra morada: las centenas.',
      hundredsHint: 'Solo cambia la cifra morada: las centenas.',
      hintCentenas: 'Solo cambia la cifra morada, las centenas.',
      pistaMiles: 'Solo cambia la cifra de los miles.',
      thousandsHint: 'Solo cambia la cifra de los miles.',
      hintMiles: 'Solo cambia la cifra de los miles.',
      sumaGrandeEnunciado: '¿Cuánto es {n} + {suma}?',
      bigAddPrompt: '¿Cuánto es {n} + {suma}?',
      restaGrandeEnunciado: '¿Cuánto es {n} − {resta}?',
      bigSubtractPrompt: '¿Cuánto es {n} − {resta}?',
      multiplicaGrandeEnunciado: '¿Cuánto es {n} × {factor}?',
      bigMultiplyPrompt: '¿Cuánto es {n} × {factor}?',
      multiplicaGrandePista: 'Añade {ceros} al final de {n}.',
      bigMultiplyHint: 'Añade {ceros} al final de {n}.',
      oneZero: 'un cero',
      twoZeros: 'dos ceros',
      /* Pista socrática: una por tipo de pregunta. La frase genérica
         («Prueba otra vez…») era la misma para todas, así que no decía
         nada. Estas dicen qué mirar en el dibujo o en la cuenta de esta
         pregunta y nunca dan la respuesta. */
      socraticAnchor: '🤔 {elegida} no cuenta bien lo que se mueve. Mira la barra de diez y cuenta.',
      socraticPlaceAdd: '🤔 {elegida} no pone bien las decenas. Los sueltos van al final de la barra.',
      socraticPlaceSub: '🤔 {elegida} no es lo que queda de la decena. Quita las unidades que se van. Lo que queda es la decena.',
      socraticCarry: '🤔 {elegida} no cuenta bien los sueltos. Diez sueltos forman una barra nueva.',
      socraticBorrow: '🤔 {elegida} no sale de la barra rota. Rompe la barra en diez sueltos y quita de ahí.',
      socraticRestar: '🤔 {elegida} no es lo que queda. Lo que no está tachado es la respuesta.',
      socraticDoubles: '🤔 {elegida} no suma los dos grupos. Son iguales: júntalos y cuenta.',
      socraticSumLarge: '🤔 {elegida} cambia más cifras de las que toca. Solo cambia la cifra morada.',
      socraticSubtractLarge: '🤔 {elegida} baja más cifras de las que toca. Solo baja la cifra morada.',
      socraticMultiplyLarge: '🤔 {elegida} cambia cifras de más. Al multiplicar solo cambia la morada y los ceros.'
    },
  }, 'es');
})();
