/* ============================================================
   Calculia — Textos de Medidas (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Las preguntas de cada medida (longitud, peso, capacidad) NO están
   aquí: viven en data.js, porque cada una lleva su propia respuesta
   correcta y sus dos respuestas falsas escritas a mano.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      escalera: {
        "heading": "Antes de jugar, mira cómo se pasa de una unidad a otra.",
        "slides": [
          {
            "title": "Cada escalón vale 10",
            "text": "Un metro son 10 decímetros. Un decímetro son 10 centímetros."
          },
          {
            "title": "Sube o baja la escalera",
            "text": "Si bajas un escalón, multiplicas por 10. Si subes, divides entre 10."
          }
        ],
        "real": {
          "title": "Escalones en tu vida",
          "items": [
            {
              "icon": "📏",
              "text": "Un metro de tela se corta en diez trozos de 10 centímetros."
            },
            {
              "icon": "🧃",
              "text": "Un litro son diez decilitros."
            },
            {
              "icon": "🏃",
              "text": "Una carrera de un kilómetro son mil metros."
            }
          ]
        }
      }
    },
    hubTitle: 'Medidas y escalas',
    title: '📏 Medidas',
    instructionMenu: 'Elige qué quieres practicar',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    /* Nombre de cada escalón de la escalera. La clave es el símbolo,
       que es notación y vive en data.js */
    unit: {
      'km': 'kilómetro',
      'hm': 'hectómetro',
      'dam': 'decámetro',
      'm': 'metro',
      'dm': 'decímetro',
      'cm': 'centímetro',
      'mm': 'milímetro',
      'kg': 'kilogramo',
      'hg': 'hectogramo',
      'dag': 'decagramo',
      'g': 'gramo',
      'dg': 'decigramo',
      'cg': 'centigramo',
      'mg': 'miligramo',
      'kl': 'kilolitro',
      'hl': 'hectolitro',
      'dal': 'decalitro',
      'l': 'litro',
      'dl': 'decilitro',
      'cl': 'centilitro',
      'ml': 'mililitro'
    },
    /* En plural, para cuando la pregunta habla de varios. El español lo pide
       aunque el inglés lo forme igual: la forma no se calcula en código */
    unitPlural: {
      'km': 'kilómetros',
      'hm': 'hectómetros',
      'dam': 'decámetros',
      'm': 'metros',
      'dm': 'decímetros',
      'cm': 'centímetros',
      'mm': 'milímetros',
      'kg': 'kilogramos',
      'hg': 'hectogramos',
      'dag': 'decagramos',
      'g': 'gramos',
      'dg': 'decigramos',
      'cg': 'centigramos',
      'mg': 'miligramos',
      'kl': 'kilolitros',
      'hl': 'hectolitros',
      'dal': 'decalitros',
      'l': 'litros',
      'dl': 'decilitros',
      'cl': 'centilitros',
      'ml': 'mililitros'
    },
    activity: {
      medidas: { name: 'Medidas', detail: 'Metros, kilos y litros.', instruction: 'Piensa cuánto mide, cuánto pesa o cuánto cabe. Toca la respuesta.' },
      escalera: { name: 'La escalera', detail: 'Cada escalón, por 10.', instruction: 'Las unidades forman una escalera. Cada escalón vale diez veces el de abajo.' }
    },
    level: {
      es3: 'Cambiar de unidad',
      me1: 'Longitud: metros',
      me2: 'Peso: kilos',
      me3: 'Capacidad: litros',
      es1: '¿Cuántos escalones?',
      es2: '¿Por cuánto se multiplica?',
    },
    gen: {
      timesTen: '×10',
      stepsApart: 'Del {big} al {small}, ¿cuántos escalones hay que bajar?',
      stepsHint: 'Cuenta los saltos entre un escalón y el siguiente, no los escalones.',
      ladderAria: 'Una escalera de unidades, con el {big} y el {small} señalados.',
      stepFactor: '¿Cuántos {small} caben en 1 {big}?',
      factorHint: 'Cada escalón que bajas es un ×10 más.',
      ladderConvert: '{n} {big}, ¿cuántos {small} son?',
      convertHint: 'Baja los escalones uno a uno, multiplicando por 10 cada vez.',
      /* La pista que sale al fallar. Una por tipo de pregunta, y cada una
         dice qué mirar en la escalera o en el dibujo de delante: la frase
         única de antes («Prueba otra vez. Piensa con calma») era igual para
         todas. No dan la respuesta, dan la estrategia. */
      socraticSteps: '🤔 «{elegida}» no es el número de huecos. Cuenta los que hay entre los dos escalones.',
      socraticFactor: '🤔 «{elegida}» no es cuántas veces bajas. Mira los dos escalones señalados.',
      socraticConvert: '🤔 «{elegida}» no respeta el tamaño de los escalones. Cada uno vale diez veces el de abajo.',
      socraticMeasures: '🤔 «{elegida}» no es la unidad que piden. Lee la pregunta otra vez.'
    },
    transfer: 'Te servirá para comprar por peso y entender recetas. También para pasar de una unidad a otra.'
  }, 'es');
})();
