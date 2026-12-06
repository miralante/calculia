/* ============================================================
   Calculia — Unidades de tiempo: textos (ES)
   Archivo específico del idioma. Mismas claves que strings.en.js.
   Se carga desde index.html según App.i18n.locale().
   Frases cortas, una idea por frase (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '⌛ Unidades de tiempo',
    instructionIntro: 'Lee la explicación.',
    btnMenu: 'Volver al inicio',

    ui: {
      realLabel: 'Ejemplos de la vida real',
      hintPrefix: '',
      wrongPrefix: '❌ Mira: ',
      rightPrefix: '✅ ¡Correcto! ',
      reviewRule: 'Repasar la regla',
      backToPractice: 'Volver a la práctica →',
      roundDone: 'Has terminado la ronda: {n} de {total} a la primera. Tienes {stars} ⭐.'
    },

    unit: {
      century: { name: 'Siglo', text: 'Un siglo son 100 años.' },
      decade: { name: 'Década', text: 'Una década son 10 años.' },
      lustro: { name: 'Lustro', text: 'Un lustro son 5 años.' },
      year: { name: 'Año', text: 'Un año son 12 meses. Un año tiene 365 días. Los años bisiestos tienen 366 días.' },
      yearMonths: { name: 'Los meses del año', text: 'Enero es el primero y diciembre es el último.' },
      semester: { name: 'Semestre', text: 'Un semestre son 6 meses. Un año tiene dos semestres.' },
      semesterParts: { name: 'Los dos semestres del año', text: 'El año tiene dos semestres.', part: '{n}.º semestre' },
      quadrimester: { name: 'Cuatrimestre', text: 'Un cuatrimestre son 4 meses. Un año tiene tres cuatrimestres.' },
      quadrimesterParts: { name: 'Los tres cuatrimestres del año', text: 'El año tiene tres cuatrimestres.', part: '{n}.º cuatrimestre' },
      trimester: { name: 'Trimestre', text: 'Un trimestre son 3 meses. Un año tiene cuatro trimestres.' },
      trimesterParts: { name: 'Los cuatro trimestres del año', text: 'El año tiene cuatro trimestres.', part: '{n}.º trimestre' },
      bimester: { name: 'Bimestre', text: 'Un bimestre son 2 meses.' },
      bimesterParts: { name: 'Los seis bimestres del año', text: 'El año tiene seis bimestres.', part: '{n}.º bimestre' },
      month: { name: 'Mes', text: 'Un mes tiene entre 28 y 31 días.' },
      monthDays: { name: 'Los días de cada mes', text: 'Febrero tiene 28 días. En año bisiesto tiene 29.' },
      days31: { name: 'Meses de 31 días', text: 'Enero, marzo, mayo, julio, agosto, octubre y diciembre tienen 31 días.' },
      februaryCase: { name: 'Febrero: el caso especial', text: 'Febrero tiene 28 días. Cada 4 años, en año bisiesto, tiene 29.' },
      fortnight: { name: 'Quincena', text: 'Una quincena son 15 días. Es la mitad de un mes.' },
      week: { name: 'Semana', text: 'Una semana son 7 días. Son lunes, martes, miércoles, jueves, viernes, sábado y domingo. Dos semanas y un día son una quincena.' },
      day: { name: 'Día', text: 'Un día son 24 horas.' },
      hour: { name: 'Hora', text: 'Si la flecha da una vuelta completa, pasa una hora. Una hora son 60 minutos.' },
      halfHour: { name: 'Media hora', text: 'Si la flecha da media vuelta, pasa media hora. Media hora son 30 minutos. Dos medias horas hacen una hora: 30 + 30 = 60.' },
      quarterHour: { name: 'Cuarto de hora', text: 'Si la flecha da un cuarto de vuelta, pasa un cuarto de hora. Un cuarto de hora son 15 minutos. Dos cuartos de hora hacen media hora: 15 + 15 = 30. Cuatro cuartos de hora hacen una hora: 15 + 15 + 15 + 15 = 60.' },
      minute: { name: 'Minuto', text: 'Un minuto son 60 segundos.' },
      second: { name: 'Segundo', text: 'El segundo es la unidad más pequeña de esta lista.' }
    },

    example: {
      century: 'El siglo XX va de 1901 a 2000. En 1969 una persona pisó la Luna. El siglo XXI empezó en 2001. Es el siglo en que vives.',
      decade: 'Entre 1960 y 1970 pasa una década. En 1964 se celebraron los Juegos Olímpicos de Tokio.',
      year: 'Tu cumpleaños llega una vez al año.',
      yearMonths: 'Diciembre, enero y febrero son los meses de invierno.',
      semester: 'En muchas universidades hay exámenes al final de cada semestre, en enero y en junio.',
      quadrimester: 'En la universidad, muchas asignaturas duran un cuatrimestre: de septiembre a enero, o de febrero a junio.',
      trimester: 'En el colegio el curso se divide en tres trimestres. El primero va de septiembre a diciembre.',
      bimester: 'Algunos recibos se pagan cada bimestre.',
      monthDays: 'Abril, junio, septiembre y noviembre tienen 30 días.',
      days31: 'Enero, marzo, mayo, julio, agosto, octubre y diciembre tienen 31 días.',
      februaryCase: 'Febrero es el caso especial. Tiene 28 días. Cada 4 años, en año bisiesto, tiene 29.',
      fortnight: 'Algunas personas cobran su sueldo cada quincena.',
      week: 'De lunes a domingo pasa una semana.',
      day: 'Un día tiene mañana, tarde y noche.',
      hour: 'Una película suele durar unas 2 horas.',
      halfHour: 'Un programa de dibujos animados suele durar media hora.',
      quarterHour: 'Esperar el autobús puede tardar un cuarto de hora.',
      minute: 'Lavarse los dientes tarda unos 2 minutos.'
    },

    q: {
      century: '¿Cuántos años tiene un siglo?',
      decade: '¿Cuántos años tiene una década?',
      lustro: '¿Cuántos años tiene un lustro?',
      year: '¿Cuántos meses tiene un año?',
      semester: '¿Cuántos meses tiene un semestre?',
      quadrimester: '¿Cuántos meses tiene un cuatrimestre?',
      trimester: '¿Cuántos meses tiene un trimestre?',
      bimester: '¿Cuántos meses tiene un bimestre?',
      fortnight: '¿Cuántos días tiene una quincena?',
      week: '¿Cuántos días tiene una semana?',
      day: '¿Cuántas horas tiene un día?',
      hour: '¿Cuántos minutos tiene una hora?',
      halfHour: '¿Cuántos minutos tiene media hora?',
      quarterHour: '¿Cuántos minutos tiene un cuarto de hora?',
      minute: '¿Cuántos segundos tiene un minuto?'
    },

    days: '{n} días',
    leapDays: '29 en bisiesto',
    month: {
      m01: 'enero', m02: 'febrero', m03: 'marzo', m04: 'abril', m05: 'mayo', m06: 'junio',
      m07: 'julio', m08: 'agosto', m09: 'septiembre', m10: 'octubre', m11: 'noviembre', m12: 'diciembre'
    },

    /* Socratic hint of each question: a step to try, never the answer. */
    hint: {
      century: 'Una década son 10 años. ¿Cuántas décadas caben en un siglo? Cuenta de diez en diez.',
      decade: 'Un lustro son 5 años. ¿Cuántos lustros caben en una década?',
      lustro: 'Una década tiene dos lustros iguales. ¿Cuántos años tiene cada uno?',
      year: 'Un año se divide en cuatro trimestres. Cuenta los meses de cada trimestre y suma.',
      semester: 'Un año tiene dos semestres iguales. ¿Cuántos meses tiene cada uno?',
      quadrimester: 'Un año tiene tres cuatrimestres iguales. ¿Cuántos meses tiene cada uno?',
      trimester: 'Un año tiene cuatro trimestres iguales. ¿Cuántos meses tiene cada uno?',
      bimester: 'Un año tiene seis bimestres iguales. ¿Cuántos meses tiene cada uno?',
      fortnight: 'Una quincena es la mitad de un mes de unos 30 días. ¿Cuánto es la mitad?',
      week: 'Cuenta los días de lunes a domingo, uno a uno.',
      day: 'Un reloj de pared da dos vueltas de 12 horas en un día. ¿Cuántas horas suman?',
      hour: 'La aguja de los minutos da una vuelta en una hora. Cuenta sus marcas de cinco en cinco.',
      halfHour: 'Una hora son 60 minutos. Media hora es la mitad de esa hora.',
      quarterHour: 'Una hora son 60 minutos. Un cuarto de hora es la cuarta parte. Reparte los 60 en cuatro partes iguales.',
      minute: 'Una vuelta completa de la aguja de segundos es un minuto. Cuenta las marcas de una vuelta.'
    },

    /* The explanation after the right answer or the second miss: the rule or the operation that gives it. */
    why: {
      century: 'Un siglo son 10 décadas, y cada década son 10 años: 10 × 10 = 100 años.',
      decade: 'Una década son 2 lustros, y cada lustro son 5 años: 5 + 5 = 10 años.',
      lustro: 'Una década tiene 10 años y se reparte en 2 lustros: 10 ÷ 2 = 5 años.',
      year: 'Un año tiene 4 trimestres de 3 meses: 3 + 3 + 3 + 3 = 12 meses.',
      semester: 'Un año tiene 12 meses y 2 semestres: 12 ÷ 2 = 6 meses.',
      quadrimester: '12 meses repartidos en 3 cuatrimestres: 12 ÷ 3 = 4 meses.',
      trimester: '12 meses repartidos en 4 trimestres: 12 ÷ 4 = 3 meses.',
      bimester: '12 meses repartidos en 6 bimestres: 12 ÷ 6 = 2 meses.',
      fortnight: 'Un mes de 30 días se parte en dos mitades: 30 ÷ 2 = 15 días.',
      week: 'De lunes a domingo hay 7 días: lunes, martes, miércoles, jueves, viernes, sábado y domingo.',
      day: 'El reloj da dos vueltas de 12 horas: 12 + 12 = 24 horas.',
      hour: 'La aguja de minutos da una vuelta en una hora: 12 grupos de 5 marcas, 12 × 5 = 60 minutos.',
      halfHour: 'Una hora son 60 minutos. Media hora es la mitad: 60 ÷ 2 = 30 minutos.',
      quarterHour: 'Una hora son 60 minutos. Un cuarto es la cuarta parte: 60 ÷ 4 = 15 minutos.',
      minute: 'Una vuelta de la aguja de segundos son 60 segundos. Un minuto son 60 segundos.'
    },

    /* The sentence of transfer at the closing of the round: where the time units are used. */
    transfer: {
      round: 'Esto te servirá para leer horarios, calendarios, recibos y recetas.'
    }
  }, 'es');
})();
