/* ============================================================
   Calculia — Mental Math texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Restar y Cálculo Mental',
    activity: {
      anchors: { name: 'Sumar y restar 1, 5 y 10', detail: 'Empieza por lo fácil: 1, 5 y 10 te ayudan mucho.', instruction: 'Mira el dibujo. Una barra es 10. Un punto suelto es 1.' },
      restar: { name: 'Restar', detail: 'Quita y cuenta lo que queda.', instruction: 'Restar es quitar. Cuenta los puntos que no tienen una cruz.' },
      cabeza: { name: 'De cabeza', detail: '¿Cuánto da? Calcula sin papel.', instruction: 'Piensa el resultado de cabeza. Fíjate en la cifra que cambia.' },
      groups: { name: 'Contar en grupos', detail: '¿Cuántos grupos hay? Decenas, centenas y más.', instruction: 'Mira el grupo y di cuántos hay.' }
    },

    /* ============================================================
       Práctica "grupos" — recorrido de aprendizaje
       Antes vivía en Cantidades. Sigue el mismo método de números
       romanos: carrusel, ejemplos de la vida real, recordatorio
       cromático, pasos encadenados.
       ============================================================ */

    /* Pantalla 1: qué es contar en grupos. */
    groupsIntroTitle: 'Contamos en grupos',
    groupsIntroText: 'Contar de uno en uno es muy lento. Por eso la gente cuenta en grupos.',

    /* Pantalla 2: los grupos en la vida real. */
    groupsFamousTitle: 'Un grupo de la vida real',
    groupsContinue: 'Siguiente →',

    /* Pantalla 3: recordatorio. */
    groupsReminderTitle: 'Recuerda cuánto vale cada grupo',
    groupsReminderText: 'Cada grupo vale siempre lo mismo.',
    ruleMultiplyTitle: 'Para saber cuánto hay: cuenta los grupos y multiplica.',
    ruleDozenTitle: 'Cuidado: una docena son doce, no diez.',
    groupsStart: 'Empezar a practicar →',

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

    /* ---------- Ejemplos de la vida real ----------
       Cada frase termina en ':' porque app.js añade detrás la
       cuenta con color ("docena = 12"). Si la frase ya trajera su
       punto final, las dos mitades pelearían por la puntuación. */
    famous: {
      huevos: 'En el mercado, los huevos se venden por docenas. Una caja pequeña trae una:',
      medioHuevos: 'Media caja son seis huevos. Eso es una media docena:',
      dedos: 'Las dos manos juntas tienen diez dedos. Eso es una decena:',
      siglo: 'Un siglo dura cien años. Cien son una centena:',
      concierto: 'Un concierto grande reúne a mil personas. Mil son un millar:'
    },

    /* ---------- Situaciones ----------
       Se muestran como apoyo bajo el enunciado del juego, para que
       la pregunta no sea abstracta: "2 docenas" es una caja de
       huevos, no un ejercicio suelto. */
    scene: {
      huevos: 'Es una caja de huevos del mercado.',
      cajaMedia: 'Es media caja de huevos.',
      manos: 'Son los dedos de las dos manos.',
      siglo: 'Es el número de años que dura un siglo.',
      gradas: 'Es el número de personas en un concierto grande.'
    },

    /* ---------- Los pasos ----------
       También planas: app.js pide 'level.' + id + 'Name' / 'Detail'. */
    level: {
      learnName: 'Aprender los grupos',
      learnDetail: 'Mira un grupo y di cuántos hay.',
      applyName: 'Usar los grupos',
      applyDetail: 'Lee un número grande y cuenta en docenas.',
      testName: 'Todos',
      testDetail: 'Un poco de todo, sin orden fijo.'
    },
    levelDone: 'Hecho',
    starsCount: 'Dificultad {n}',
    stepLabel: 'Paso {n} de {total} · {name}',

    /* ---------- El juego ---------- */
    qHowMany: '¿Cuántas cosas hay?',
    qWhichGroup: '¿En qué grupo se cuenta?',
    qDigitValue: '¿Cuánto vale el {digit} de las {plural}?',

    hintDigitValue: '{elegida} no es el valor de esa cifra. Mira su color: cada color es un grupo.',
    hintWhichGroup: '{elegida} no es el grupo que buscas. Piensa cuántos grupos caben en el número.',
    hintDozen: '{elegida} no es una docena: recuerda, una docena son doce.',
    hintHowMany: '{elegida} no es el total. Cuenta los grupos y multiplica por lo que vale cada uno.',
  }, 'es');
})();
