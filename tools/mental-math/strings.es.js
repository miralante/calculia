/* ============================================================
   Calculia — Mental Math texts (ES)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '🧠 Restar y Cálculo Mental',
    instruction: 'Elige qué quieres practicar',
    activity: {
      anchors: { name: 'Sumar y restar 1, 5 y 10', detail: 'Empieza por lo más fácil.' },
      restar: { name: 'Restar', detail: 'Quitar y contar lo que queda.' },
      cabeza: { name: 'De cabeza', detail: 'Calcula sin papel.' },
      groups: { name: 'Contar en grupos', detail: 'Decenas, centenas, millares y docenas.' }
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
  }, 'es');
})();
