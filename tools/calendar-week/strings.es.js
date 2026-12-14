/* ============================================================
   Calculia — Textos de El Calendario (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga condicionalmente desde index.html según App.i18n.locale().
   Los nombres de días, meses y estaciones van en 'day.*', 'month.*' y
   'season.*': app.js los busca por el id que usa data.js, así que
   añadir uno es añadir su id aquí y en los dos idiomas.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'El Calendario',
    title: '📅 El Calendario',
    instructionMenu: 'Elige qué quieres practicar',
    btnMenu: 'Volver al inicio',
    endSummary: 'Has resuelto {n} preguntas de {activity}. Ahora tienes {stars} {starsWord}.',
    correctExplanation: '✅ ¡Correcto! La respuesta es: ',
    incorrectExplanationA: '❌ Mira: la respuesta correcta es ',
    hint: '🤔 «{elegida}» no es la respuesta. Piensa con calma y mira otra vez la pregunta.',
    reinforceTitle: 'Refuerzo',
    reinforceIntro: 'Vamos a repetir las {n} preguntas que has fallado hasta acertarlas todas.',
    day: {
      monday: 'lunes',
      tuesday: 'martes',
      wednesday: 'miércoles',
      thursday: 'jueves',
      friday: 'viernes',
      saturday: 'sábado',
      sunday: 'domingo'
    },
    month: {
      january: 'enero',
      february: 'febrero',
      march: 'marzo',
      april: 'abril',
      may: 'mayo',
      june: 'junio',
      july: 'julio',
      august: 'agosto',
      september: 'septiembre',
      october: 'octubre',
      november: 'noviembre',
      december: 'diciembre'
    },
    season: {
      spring: 'primavera',
      summer: 'verano',
      autumn: 'otoño',
      winter: 'invierno'
    },
    activity: {
      unidades: { name: 'Cuánto dura', detail: 'Días, semanas, meses y años.', instruction: 'Una semana son 7 días. Un año son 12 meses. Cuéntalos en la tira.' },
      semana: { name: 'Los días de la semana', detail: 'De lunes a domingo.', instruction: 'La semana va de lunes a domingo. Sábado y domingo son el fin de semana.' },
      meses: { name: 'Los meses del año', detail: 'De enero a diciembre.', instruction: 'El año tiene 12 meses, de enero a diciembre. Después de diciembre vuelve enero.' },
      estaciones: { name: 'Las estaciones', detail: 'Primavera, verano, otoño e invierno.', instruction: 'El año tiene 4 estaciones: invierno, primavera, verano y otoño.' }
    },
    level: {
    },
    unit: {
      day: 'un día',
      week: 'una semana',
      month: 'un mes',
      year: 'un año'
    },
    gen: {
      howManyIn: {
        daysInWeek: '¿Cuántos días tiene una semana?',
        monthsInYear: '¿Cuántos meses tiene un año?',
        seasonsInYear: '¿Cuántas estaciones tiene un año?'
      },
      unitName: {
        daysInWeek: 'días en una semana',
        monthsInYear: 'meses en un año',
        seasonsInYear: 'estaciones en un año'
      },
      countThem: 'Cuenta las casillas de la tira.',
      unitAria: 'Una tira con {n} {what}.',
      whichLonger: '¿Qué dura más, {a} o {b}?',
      whichShorter: '¿Qué dura menos, {a} o {b}?',
      containsHint: 'El primero está marcado: es uno de los trozos del otro.',
      pairAria: '{big} con {small} señalado dentro.',
      dayAfter: '¿Qué día viene después del {day}?',
      dayBefore: '¿Qué día viene antes del {day}?',
      dayGap: '¿Qué día falta en la semana?',
      weekAria: 'La semana con el {day} señalado.',
      weekGapAria: 'La semana con un día en blanco.',
      monthAfter: '¿Qué mes viene después de {month}?',
      monthBefore: '¿Qué mes viene antes de {month}?',
      monthGap: '¿Qué mes falta en el año?',
      yearAria: 'Los meses del año con {month} señalado.',
      yearGapAria: 'Los meses del año con un mes en blanco.',
      seasonOf: '¿En qué estación está {month}?',
      monthOfSeason: '¿Cuál de estos meses es de {season}?',
      /* La pista que sale al fallar. Una por tipo de pregunta, y todas
         dicen qué mirar o qué hacer con lo que hay en pantalla: la frase
         única que había antes («Prueba otra vez…») era la misma para
         todas las preguntas, así que no decía nada. Estas no dan la
         respuesta —dan la estrategia—, que es lo que distingue una
         pista socrática de un spoiler. */
      socraticDaySeq: '🤔 «{elegida}» no es el día que toca. Cuenta desde el día señalado.',
      socraticDayGap: '🤔 «{elegida}» no es el día que falta. Busca el hueco entre los días de la tira.',
      socraticMonthSeq: '🤔 «{elegida}» no es el mes que toca. Cuenta desde el mes señalado en la tira.',
      socraticMonthGap: '🤔 «{elegida}» no es el mes que falta. Busca el hueco entre los meses de la tira.',
      socraticSeason: '🤔 «{elegida}» no es la estación de esa tarjeta. Mira el mes de la tarjeta.',
      socraticHowManyIn: '🤔 «{elegida}» no es la cuenta de la tira. Cuenta los dibujos uno a uno.',
      socraticLongerUnit: '🤔 «{elegida}» no es la medida correcta. Mira cuál cabe dentro de la otra.',
      socraticSeasonMonth: '🤔 «{elegida}» no cae en esa estación. Mira qué meses forman la estación del dibujo.'
    },
    transfer: 'Sirve para saber qué día es hoy y cuánto falta para una cita.'
  }, 'es');
})();
