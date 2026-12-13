/* ============================================================
   Calculia — Contar números: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🔢 Los números',
    /* The subtitle on the menu: this page's card in the numbers hub. */
    hubSubtitle: 'Contar números',
    instructionMenu: 'Elige cómo quieres contar',

    activity: {
      uno: { name: 'De uno en uno', detail: '1, 2, 3, 4…' },
      dos: { name: 'De dos en dos', detail: '2, 4, 6, 8…' },
      tres: { name: 'De tres en tres', detail: '3, 6, 9, 12…' },
      cinco: { name: 'De 5 en 5', detail: '5, 10, 15, 20…' },
      marcos5: { name: 'De 5 en 5 con marcos', detail: 'Un marco de 5 por salto' },
      diez: { name: 'De 10 en 10', detail: '10, 20, 30, 40…' },
      cien: { name: 'De 100 en 100', detail: '100, 200, 300…' },
      mil: { name: 'De 1.000 en 1.000', detail: '1.000, 2.000, 3.000…' },
      millones: { name: 'Contar millones', detail: '1.000.000, 2.000.000…' },
      salto9: { name: 'El salto del 9 al 0', detail: 'Cuando una cifra llega a 9, salta a 0.' },
      decimales: { name: 'Contar decimales', detail: '0,1 · 0,2 · 0,3…' },
      centesimas: { name: 'Contar centésimas', detail: '0,01 · 0,02 · 0,03…' }
    },

    /* Contador: la pantalla donde se ve el salto antes de jugar. */
    counterBoth: 'Sube o baja {step} cada vez.',
    lineTotal: 'En total: {total}',
    counterBefore: 'Antes:',
    counterReset: '🔄 Empezar de nuevo',
    counterPlay: 'A jugar →',

    /* Preguntas de la serie. */
    promptUp: 'Contamos de {step} en {step}. ¿Qué número sigue?',
    promptDown: 'Contamos hacia atrás de {step} en {step}. ¿Qué número sigue?',
    promptSaltoUp: '¿Qué número viene después?',
    promptSaltoDown: '¿Qué número viene antes?',
    seqAria: '{list} y un número que falta',
    legendSalto: 'Cuando una cifra llega a 9, salta a 0 y la cifra de su izquierda suma 1.',
    legendSaltoDown: 'Cuando una cifra baja de 0, pasa a 9 y la cifra de su izquierda resta 1.',

    /* Pistas: nunca dan la respuesta, dicen qué mirar. */
    hintUp: 'Mira cuánto sube de un número al siguiente y da el mismo salto.',
    hintDown: 'Mira cuánto baja de un número al siguiente y da el mismo salto.',
    hintUpDigit: 'Mira la cifra de la derecha y cuenta hacia delante desde {last}. Mira cuánto sube de un número al siguiente y da el mismo salto.',
    hintDownDigit: 'Mira la cifra de la derecha y cuenta hacia atrás desde {last}. Mira cuánto baja de un número al siguiente y da el mismo salto.',
    hintSalto: 'La cifra que llega a 9 salta a 0, y la cifra de su izquierda suma 1.',
    hintSaltoDown: 'La cifra que baja de 0 pasa a 9, y la cifra de su izquierda resta 1.',
    /* Pistas de las preguntas que cruzan la unidad (de ,9 a la unidad y de la unidad a ,1). */
    hintCruceUpNueve: 'Cuando los decimales llegan a {nines}, el siguiente número sube a la unidad.',
    hintCruceUpUnidad: 'Justo después de la unidad, los decimales empiezan en {first}.',
    hintCruceDownNueve: 'Cuando la unidad baja, los decimales pasan a {nines}.',
    hintCruceDownUnidad: 'Cuando los decimales bajan a 0, el número se queda en la unidad.',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',

    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',

    refuerzoTitulo: 'Refuerzo',
    refuerzoIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',

    /* Textos que lee el dibujo compartido de las cifras (assets/js/place-value.js). */
    grupoEtq: { 0: '', 1: 'miles', 2: 'millones', 3: 'mil millones', 4: 'billones' },
    leyendaUnidadesTxt: 'unidades',
    leyendaDecenasTxt: 'decenas',
    leyendaCentenasTxt: 'centenas'
  }, 'es');
})();
