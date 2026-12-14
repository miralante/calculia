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
      porcentaje: { name: '¿Qué porcentaje es?', detail: 'De cada cien.', instruction: 'Un porcentaje dice cuántos son de cada cien. La cuadrícula tiene 100 cuadraditos. Si cuentas 30 pintados, es el 30 por ciento.' },
      dinero: { name: 'Rebajas', detail: 'Cuánto es y cuánto queda.', instruction: 'El 50 por ciento es la mitad. Un 10 por ciento es una moneda de cada diez. Cuenta las monedas delante.' },
      proporcion: { name: 'Por cada tanto', detail: 'Recetas que crecen.', instruction: 'En una receta, si doblas una cosa, dobla todo. Hay cosas que van al revés. Si sois más para el mismo trabajo, se tarda menos.' },
      limite: { name: 'Lo que me llega', detail: 'Cuántas puedo comprar.', instruction: 'Tienes un dinero y cada cosa tiene un precio. Quita un precio cada vez. Cuenta cuántas cosas puedes comprar antes de quedarte sin dinero.' },
      escala: { name: 'Planos', detail: 'Un cuadrado vale metros.', instruction: 'En un plano todo está más pequeño. Cada cuadrado vale unos metros de verdad. Si cada cuadrado vale 2 metros, 3 cuadrados son 6 metros.' }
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
