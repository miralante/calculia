/* ============================================================
   Calculia — Textos de Cuentas grandes (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Los números NO están aquí: viven una sola vez en data.js, y los
   resultados se calculan en app.js.
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '➗ Cuentas rápidas',
    instructionMenu: 'Elige qué quieres practicar',
    expoInstruction: 'Antes de jugar, lee la explicación.',
    realInstruction: 'Esto se usa en la vida real.',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    activity: {
      consigno: { name: 'Con signo', detail: 'Cuando hay negativos.', instruction: 'Con números negativos no hace falta aprender reglas. En la recta, sube a la derecha o baja a la izquierda. Donde llegas está la respuesta.' },
      voltear: { name: 'Dar la vuelta', detail: 'El orden no cambia nada.', instruction: 'En una multiplicación, el orden no cambia el total. 3 por 4 y 4 por 3 son lo mismo: 12 puntos. Si te sabes una, ya te sabes la otra.' },
      partir: { name: 'Partir la cuenta', detail: 'Dos trozos fáciles.', instruction: 'Una multiplicación difícil se parte en dos fáciles. 6 por 7 son 6 por 5 y 6 por 2. Haces los dos trozos y los juntas.' },
      repartir: { name: 'Repartir', detail: 'Cuánto toca y cuántos grupos.', instruction: 'Dividir se dice de dos maneras. Una: repartir entre varios y ver cuánto le toca a cada uno. Otra: hacer grupos de un tamaño y ver cuántos grupos salen.' },
      orden: { name: 'Qué va primero', detail: 'Multiplicar y los paréntesis.', instruction: 'Cuando hay dos operaciones, la multiplicación se hace antes que la suma. Pero si hay paréntesis, lo de dentro del paréntesis va primero. Los paréntesis mandan.' },
      placevalue: { name: 'Cuentas rápidas', detail: '10 pequeños se cambian por 1 grande.', instruction: 'Cuando juntas 10 iguales, forman 1 del grupo siguiente. La cifra se mueve una posición a la izquierda.' }
    },
    /* Explicación y vida real de «placevalue» (hasExpoReal): la pantalla
       es la misma que usan las demás sub-actividades con explicación. */
    expo: {
      placevalue: {
        title: 'Cuentas rápidas',
        intro: '10 unidades forman 1 decena. 10 decenas forman 1 centena. 10 centenas forman 1 millar, y así sigue.',
        bullets: [
          '10 × 1 = 1 decena (10)',
          '10 × 10 = 1 centena (100)',
          '10 × 100 = 1 millar (1.000)'
        ],
        note: 'Multiplicar por 10 mueve cada cifra a la izquierda. Añade un cero.'
      }
    },
    real: {
      placevalue: {
        title: 'Los cambios de 10 en tu día',
        items: [
          { icon: '🥚', text: '10 huevos sueltos forman 1 docena.' },
          { icon: '✏️', text: '10 lápices sueltos forman 1 paquete.' },
          { icon: '💶', text: '10 monedas de 10 céntimos = 1 euro.' },
          { icon: '⏱️', text: '10 años = 1 década. 10 décadas = 1 siglo (100 años).' }
        ]
      }
    },
    expoNext: 'Ver ejemplos de la vida real →',
    expoSlideNext: 'Siguiente →',
    expoBack: '← Anterior',
    expoProgress: '{n} / {total}',
    realBack: '← Volver a la explicación',
    realNext: 'Empezar a practicar →',
    /* Leyenda de colores de las cifras (unidades, decenas, centenas) y
       nombres de los grupos de miles, para «Cuentas rápidas». */
    leyendaUnidadesTxt: 'unidades',
    leyendaDecenasTxt: 'decenas',
    leyendaCentenasTxt: 'centenas',
    grupoEtq: { 0: '', 1: 'miles', 2: 'millones', 3: 'mil millones', 4: 'billones' },
    level: {
    },
    gen: {
      walkUp: 'Estás en el {from}. Subes {step}. ¿A dónde llegas?',
      walkDown: 'Estás en el {from}. Bajas {step}. ¿A dónde llegas?',
      walkHint: 'Empieza donde está la chincheta y cuenta los pasos por la recta.',
      lineAria: 'Recta de números. Marcado: {from}, salto de {step}.',
      commute: 'Si {first} = {total}, ¿cuánto es {second}?',
      commuteHint: 'Son los mismos puntos, girados.',
      commuteAria: 'Dos grupos de puntos. Uno de {a} filas de {b}; otro, al revés.',
      howMuch: '¿Cuánto es {op}?',
      splitHint: 'Un trozo son {left} y el otro son {right}. Júntalos.',
      splitAria: 'Partes una multiplicación: {a} por {b} es {a} por {cut} más {a} por {rest}.',
      splitTensAria: 'El número {a} partido en {tens} y {units}.',
      share: 'Repartes {total} entre {groups}. ¿Cuántos le tocan a cada uno?',
      shareHint: 'Cuenta los puntos de un solo montón.',
      shareAria: '{groups} montones con {each} puntos cada uno.',
      groups: 'Tienes {total}. Haces grupos de {size}. ¿Cuántos grupos salen?',
      groupsHint: 'Cuenta los montones, no los puntos.',
      groupsAria: '{count} montones de {size} puntos.',
      whatFirst: '¿Qué se hace primero?',
      timesFirstHint: 'Sin paréntesis, la multiplicación va antes que la suma.',
      parensHint: 'Lo que está dentro del paréntesis va primero.',
      /* Pista socrática: una por tipo de pregunta. La frase genérica
         («Prueba otra vez. Mira el dibujo y cuenta con calma») era la
         misma para todas, así que no decía nada. Estas dan la estrategia
         —qué mirar en el dibujo de esta pregunta— y nunca la respuesta. */
      socraticWalk: '🤔 «{elegida}» no sale bien. Empieza en la chincheta, no en el cero, y cuenta los pasos.',
      socraticCommute: '🤔 «{elegida}» no es el mismo total. Cuenta los puntos del rectángulo en blanco: son los mismos.',
      socraticSplit: '🤔 «{elegida}» no junta bien los dos trozos. Mira sus números y júntalos.',
      socraticSplitTens: '🤔 «{elegida}» no respeta cómo se ha partido el número. Mira las decenas y las unidades.',
      socraticShare: '🤔 «{elegida}» no es lo que hay en cada montón. Cuenta los puntos de un solo montón.',
      socraticGroups: '🤔 «{elegida}» cuenta puntos y no montones. Cuenta los montones.',
      socraticWhatFirst: '🤔 «{elegida}» no empieza por donde toca. Mira primero si hay paréntesis: mandan ellos.',
      socraticOrderResult: '🤔 «{elegida}» hace las cuentas en otro orden. Haz primero lo del paréntesis o la multiplicación.',
      /* «Cuentas rápidas» de los números: textos de canje y de la escalera del ×10. */
      canjeDirecto0: 'Con {n} unidades, ¿cuántas decenas formas?',
      canjeDirecto1: 'Con {n} decenas, ¿cuántas centenas formas?',
      canjeDirecto2: 'Con {n} centenas, ¿cuántos miles formas?',
      canjePista0: '10 unidades forman 1 decena.',
      canjePista1: '10 decenas forman 1 centena.',
      canjePista2: '10 centenas forman 1 millar: 1.000.',
      canjeAriaDirecto: '{k} grupos de 10 bloques',
      canjeInverso0: '{k} decenas. ¿Cuántas unidades son?',
      canjeInverso1: '{k} centenas. ¿Cuántas decenas son?',
      canjeInverso2: '{k} miles. ¿Cuántas centenas son?',
      canjeAriaInverso: '{k} bloques grandes',
      escaleraEnunciado: '¿Cuánto es 10 × este número?',
      escaleraPista: 'Por 10: cada cifra se mueve un sitio a la izquierda. Se añade un cero.',
      socraticTradeUp: '🤔 «{elegida}» no es el número de grupos. Mira los bloques y agrúpalos de diez en diez: cuenta los grupos.',
      socraticTradeDown: '🤔 «{elegida}» no es cuántos bloques pequeños entran. Mira cada bloque grande y cuenta cuántos pequeños caben dentro.',
      socraticLadder: '🤔 «{elegida}» no tiene los ceros que toca. Mira el número: es un uno seguido de ceros, cuenta cuántos hay.'
    },
    transfer: 'Te servirá para hacer cuentas grandes de cabeza. También para repartir cosas entre varias personas.'
  }, 'es');
})();
