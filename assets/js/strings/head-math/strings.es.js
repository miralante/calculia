(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Cálculo de cabeza',
    instruction: 'Cuenta de cabeza. Usa el 10 como ayuda.',
    stepsName: 'Contar de cabeza',
    stepsDetail: 'Suma o resta sin dedos: 1, 2, 3, 5 o 10.',
    decomposeName: 'Descomponer números',
    divideName: 'Dividir entre 10',
    stepLevel: 'Sumar y restar {n}',
    hintStepsAdd: '{elegida} no es el resultado. Empieza en {a} y cuenta {b} más, de uno en uno.',
    hintStepsSubtract: '{elegida} no es el resultado. Empieza en {a} y cuenta {b} hacia atrás.',
    hintStepsAddRow: '{elegida} no cuadra con las filas. Cuenta de {b} en {b}.',
    hintStepsSubtractRow: '{elegida} no es lo que queda. Quita una fila de {b} y cuenta.',
    hintDecompose: '{elegida} no llega a 10: de {a} a 10 faltan {toTen}. Llega primero a 10.',
    hintDivide: '{elegida} no es el número de filas: cada fila tiene 10 puntos. Cuenta las filas.',
    explainStepsAdd: '{a} y {b} más son {result}.',
    explainStepsSubtract: '{a} menos {b} son {result}. Los puntos tachados ya no se cuentan.',
    explainStepsAddRow: '{a} y una fila más de {b} son {result}.',
    explainStepsSubtractRow: '{a} menos una fila de {b} son {result}.',
    explainDecompose: '{a} + {b} es lo mismo que {a} + {toTen} + {rest}. Primero 10, y {rest} más: {result}.',
    explainDivide: '{a} puntos hacen {result} filas de 10. {a} ÷ 10 = {result}.',
    visualStepsAdd: '{a} puntos de un color y {b} puntos de otro color',
    visualStepsSubtract: '{a} puntos, con {b} tachados',
    visualStepsAddRow: '{a} puntos en filas de {b} y una fila más de {b}',
    visualStepsSubtractRow: '{a} puntos en filas de {b}, con la última fila tachada',
    visualDecompose: '{a} de un color y {toTen} de otro. Llegan a 10. Y {rest} más.',
    visualDivide: '{a} puntos repartidos en filas de 10',
  }, 'es');
})();
