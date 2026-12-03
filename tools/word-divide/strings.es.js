/* ============================================================
   Calculia — Problemas de dividir: textos (ES)
   Archivo específico del idioma. Se carga desde index.html.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '➗ Problemas de dividir',
    instruction: 'Lee el problema y escribe la respuesta con los botones.',
    explain: '{a} ÷ {b} = {r}: a cada uno le tocan {r}.',
    hint: '🤔 ¿Se reparte en partes iguales o se cuentan grupos? Entonces se divide.',
    typeAnswer: 'Escribe primero la respuesta con los botones.',
    checkAnswer: 'Comprobar la respuesta',
    eraseDigit: 'Borrar la última cifra',
    next: 'Siguiente →',
    endTitle: 'Has terminado',
    endSummary: 'Has acertado {n} de {total} a la primera. Ahora tienes {stars} {starsWord}.',
    btnMenu: 'Volver al inicio',

    problems: {
      1: 'Tienes {a} galletas y las repartes entre {b} amigos, todos igual. ¿Cuántas le tocan a cada uno?',
      2: 'Tienes {a} euros y los repartes entre {b} personas por igual. ¿Cuánto recibe cada una?',
      3: 'Tienes {a} libros y pones {b} en cada estante. ¿Cuántos estantes necesitas?',
      4: 'Tienes {a} caramelos y los repartes entre {b} amigos a partes iguales. ¿Cuántos caramelos recibe cada amigo?',
      5: 'Hay {a} zumos y los metes en cajas de {b}. ¿Cuántas cajas llenas sacas?',
      6: 'Tienes {a} trozos de pizza y los repartes entre {b} amigos. ¿Cuántos trozos le tocan a cada uno?',
      7: 'Tienes {a} zumos y los repartes entre {b} amigos por igual. ¿Cuántos le tocan a cada uno?',
      8: 'Tienes {a} libros y los pones en estantes de {b}. ¿Cuántos estantes llenos tienes?',
      9: 'Tienes {a} peces y los repartes en {b} peceras por igual. ¿Cuántos peces hay en cada pecera?',
      10: 'Tienes {a} estrellas y las repartes entre {b} amigos. ¿Cuántas le tocan a cada uno?'
    }
  }, 'es');
})();
