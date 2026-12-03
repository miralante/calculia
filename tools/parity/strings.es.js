/* ============================================================
   Calculia — Pares e impares: textos (ES)
   Archivo específico del idioma. Se carga condicionalmente
   desde index.html según App.i18n.locale().

   Flujo en 3 pasos, como en Formas:
     1. introScreen  — qué es par y qué es impar, con los números
                       del 0 al 9 y sus bolas en parejas.
     2. realScreen   — ejemplos de la vida real (zapatos, huevos,
                       triciclo, trébol), con el número dibujado.
     3. parityScreen — un único test, «Empezar a practicar», en tres
                       partes: puntos, números del 0 al 99 y números
                       grandes por su última cifra. Cada acierto
                       publica su explicación; cada fallo, una pista.

   Las claves de cada parte viven bajo blocks.<id>.*. Mismas claves
   que strings.en.js.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🎲 Pares e impares',
    instruction: 'Mira los puntos: ¿sobra uno o van todos en parejas?',
    btnMenu: 'Volver al inicio',
    /* Recordatorio antes del test, y ayuda «abre aquí» en las preguntas
       de números sin bolas. */
    ruleOpen: 'Abre aquí para ver la regla',
    ruleLastDigit: 'Si termina en 0, 2, 4, 6 u 8: par. Si termina en 1, 3, 5, 7 o 9: impar.',
    reminderTitle: 'Recuerda la regla',
    reminderLastDigit: 'Mira la última cifra:',
    reminderExample: 'Ejemplo: 18 termina en 8, así que es par. 27 termina en 7, así que es impar.',
    reminderNext: 'Empezar a practicar →',

    /* Tecla del menú raíz: la palabra "Pares e impares" que sale
       en la tarjeta de la portada y de dev/. */

    /* ---------- Pantalla 1: qué es par y qué es impar ---------- */
    introTitle: '¿Qué es par y qué es impar?',
    /* La regla de la tarjeta de arriba: PAR y IMPAR, cada uno con su condición. */
    introRuleEven: 'no sobra ninguno',
    introRuleOdd: 'sobra uno',
    /* El 0 no tiene bolas: su etiqueta ocupa su sitio. */
    zeroLabel: '0 = par',
    /* Diapositiva de repaso, al final de los números del 0 al 9: solo las dos listas. */
    reviewEven: 'Pares: {list}',
    reviewOdd: 'Impares: {list}',
    introNext: 'Ver en la vida real →',

    /* ---------- Pantalla 2: la vida real ---------- */
    realTitle: 'En la vida real',
    realText: 'Lo par va en parejas; lo impar deja uno suelto.',
    realNext: 'Ver la regla →',
    real: {
      0: {
        title: 'Zapatos',
        text: 'Un pie y el otro: van en pareja. Es par.'
      },
      1: {
        title: 'Una zapatilla',
        text: 'Hay una sola zapatilla, es impar.'
      },
      2: {
        title: 'Media docena',
        text: 'Seis huevos: parejas exactas y no sobra ninguno. Es par.'
      },
      3: {
        title: 'Triciclo',
        text: 'Dos ruedas en pareja y una delante sola. Es impar.'
      },
      4: {
        title: 'Trébol',
        text: 'Dos hojas en pareja y una arriba sola. Es impar.'
      }
    },

    /* ---------- Pantalla 3: el test, en tres partes ----------
       Cada parte tiene su regla (rule, en el recuadro «Recuerda la regla»)
       y su pista (hint). El test no muestra ningún rótulo de parte. */
    blocks: {
      dots: {
        rule: 'PAR: no sobra ninguno\nIMPAR: sobra uno',
        hint: '«{elegida}» no es la respuesta. Empareja los puntos: ¿sobra uno?'
      },
      numbers: {
        rule: 'Es par si se reparte en parejas sin que sobre nada. Si sobra uno, es impar.',
        hint: '«{elegida}» no es la respuesta. ¿Sobra uno al hacer parejas?'
      },
      big: {
        rule: 'Mira la última cifra: 0, 2, 4, 6 u 8 → par. 1, 3, 5, 7 o 9 → impar.',
        hint: '«{elegida}» no es la respuesta: mira solo la última cifra.'
      }
    },

    /* ---------- Pantalla 3: textos de las preguntas ---------- */
    parityPrompt: '¿{a} es par o impar?',
    evenLabel: 'Par',
    oddLabel: 'Impar',
    wordEven: 'par',
    wordOdd: 'impar',
    pairsWord: 'parejas',
    onePairWord: 'pareja',
    oneWord: 'uno',
    oneLeftWord: 'uno que sobra',

    /* Menú de Pares e impares: sus dos actividades. */
    /* The menu of the tool: its line under the header, its title and its text. */
    ui: {
      menuInstruction: 'Elige qué quieres practicar',
      menuTitle: '¿Qué quieres practicar?',
      menuText: 'Conoce la regla con ejemplos, o juega a agrupar los números.'
    },

    group: {
      conoce: { name: 'Conoce los pares e impares', detail: 'Mira los puntos: ¿sobra uno o van todos en parejas?' },
      agrupaBasic: { name: 'Agrupa los números del 0 al 9', detail: 'Pares e impares con los números básicos.' },
      agrupaBig: { name: 'Agrupa los números mayores que 9', detail: 'Pares e impares con números de dos cifras o más.' }
    },

    /* Agrupa los pares e impares: el juego de los conjuntos (en app.js). */
    agrupa: {
      universe: 'Números',
      evenName: 'Pares',
      oddName: 'Impares',
      prompt: 'Arrastra cada número a su conjunto, o toca un número y luego un conjunto.',
      selected: 'Número {a} elegido: toca Pares o Impares.',
      wrong: '{a} no va en {g}. Mira su última cifra.',
      wrongSingle: '{a} no va en {g}. Haz parejas con sus puntos y mira si sobra uno.',
      done: 'Todos en su conjunto. ¡Muy bien!',
      doneTitle: 'Todos los números están en su conjunto.',
      next: 'Otra ronda →'
    },

    /* Explicaciones: se publican al acertar. Las pistas de cada parte
       están en blocks.<id>.hint.

       Cada explicación habla de lo que la persona ve: las bolas a la vista
       (cuántas parejas), un número de una sola cifra (se empareja entero) o
       un número de dos o más cifras (su última cifra). De una sola cifra no
       se habla de «la última cifra»: el número es su propia última cifra. */
    explainDotsEven: '{a} es {p}: sus puntos van en {kp} {kw} y no sobra ninguno.',
    explainDotsOdd: '{a} es {p}: sus puntos van en {kp} {kw} y sobra {k}.',
    explainSingleEven: '{a} es {p}: al hacer parejas no sobra ninguno.',
    explainSingleOdd: '{a} es {p}: al hacer parejas sobra {k}.',
    explainLast: '{a} es {p}: su última cifra, {d}, es {p}.',

    /* ---------- Cierre ---------- */
    parityFinalSummary: 'Has terminado {count} preguntas. Ya tienes {stars} {starsWord}.',
    parityTransfer: 'Saber si un número es par o impar sirve para repartir en equipos o alternar turnos.'
  }, 'es');
})();
