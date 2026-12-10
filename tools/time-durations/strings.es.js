/* ============================================================
   Calculia — ¿Cuánto tarda?: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html según App.i18n.locale().
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Tiempo y reloj',
    title: '⏱️ ¿Cuánto tarda?',
    instructionIntro: 'Lee la explicación.',
    btnMenu: 'Volver al inicio',

    ui: {
      realLabel: 'Ejemplos de la vida real'
    },

    /* Explicación en slides con dibujo. */
    intro: {
      1: { title: '¿Cuánto tarda?', text: 'Hay cosas que duran segundos, otras minutos, otras horas y otras días.' },
      2: { title: 'Piensa en la vida real', text: 'Elige la duración que tiene sentido. Lavarse los dientes tarda minutos, no días.' }
    },

    /* Ejemplos de la vida real. */
    real: {
      1: 'Contar hasta diez tarda unos segundos.',
      2: 'Una película dura unas 2 horas.'
    },

    task: {
      brush: '¿Cuánto tarda en lavarse los dientes?',
      count: '¿Cuánto tarda en contar hasta diez?',
      omelette: '¿Cuánto tarda en hacerse una tortilla?',
      movie: '¿Cuánto dura una película?',
      sleep: '¿Cuánto se duerme en una noche normal?',
      orbit: '¿Cuánto tarda la Tierra en dar una vuelta al Sol?',
      olympics: '¿Cuánto tiempo pasa entre unos Juegos Olímpicos de verano y los siguientes?',
      weekend: '¿Cuánto dura un fin de semana?',
      shower: '¿Cuánto tarda una ducha normal?',
      walk: '¿Cuánto dura un paseo corto?',
      class: '¿Cuánto dura una clase en el colegio?'
    },

    /* La explicación de cada tarea: por qué esa duración es la que tiene
       sentido en la vida real. La respuesta va dentro. */
    explain: {
      brush: 'Lavarse los dientes tarda unos minutos: {answer}.',
      count: 'Contar hasta diez son unos segundos: {answer}.',
      omelette: 'Hacer una tortilla tarda unos minutos: {answer}.',
      movie: 'Una película dura unas horas: {answer}.',
      sleep: 'En una noche se duermen unas horas: {answer}.',
      orbit: 'La Tierra tarda un año en dar una vuelta al Sol: {answer}.',
      olympics: 'Entre unos Juegos Olímpicos de verano y los siguientes pasan cuatro años: {answer}.',
      weekend: 'Un fin de semana dura dos días: {answer}.',
      shower: 'Una ducha normal dura unos minutos: {answer}.',
      walk: 'Un paseo corto dura unos minutos: {answer}.',
      class: 'Una clase en el colegio dura unos minutos: {answer}.'
    },

    units: {
      second: { one: 'segundo', many: 'segundos' },
      minute: { one: 'minuto', many: 'minutos' },
      hour: { one: 'hora', many: 'horas' },
      day: { one: 'día', many: 'días' },
      week: { one: 'semana', many: 'semanas' },
      year: { one: 'año', many: 'años' }
    },

    gen: {
      hint: '🤔 Piensa si dura unos segundos, unos minutos, unas horas o unos días. ¿Qué tiene sentido en la vida real?'
    }
  }, 'es');
})();
