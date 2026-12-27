(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Mental Math',
    instruction: 'Count in your head. Use 10 to help you.',
    stepsName: 'Count in your head',
    stepsDetail: 'Add or subtract 1, 2, 3, 5 or 10 without fingers.',
    decomposeName: 'Break numbers apart',
    divideName: 'Divide by 10',
    stepLevel: 'Add and subtract {n}',
    hintStepsAdd: '{elegida} is not the result. Start at {a} and count {b} more, one at a time.',
    hintStepsSubtract: '{elegida} is not the result. Start at {a} and count {b} back.',
    hintStepsAddRow: '{elegida} does not match the rows. Count in {b}s.',
    hintStepsSubtractRow: '{elegida} is not what is left. Take away one row of {b} and count.',
    hintDecompose: '{elegida} does not reach 10 yet: from {a} to 10 you need {toTen}. Make 10 first.',
    hintDivide: '{elegida} is not the number of rows: each row has 10 dots. Count the rows.',
    explainStepsAdd: '{a} and {b} more make {result}.',
    explainStepsSubtract: '{a} minus {b} is {result}. The crossed-out dots no longer count.',
    explainStepsAddRow: '{a} and one more row of {b} make {result}.',
    explainStepsSubtractRow: '{a} minus one row of {b} makes {result}.',
    explainDecompose: '{a} + {b} is the same as {a} + {toTen} + {rest}. First 10, then {rest} more: {result}.',
    explainDivide: '{a} dots make {result} rows of 10. {a} ÷ 10 = {result}.',
    visualStepsAdd: '{a} dots of one color and {b} dots of another color',
    visualStepsSubtract: '{a} dots, {b} of them crossed out',
    visualStepsAddRow: '{a} dots in rows of {b} and one more row of {b}',
    visualStepsSubtractRow: '{a} dots in rows of {b}, with the last row crossed out',
    visualDecompose: '{a} of one colour and {toTen} of another. They make 10. Then {rest} more.',
    visualDivide: '{a} dots split into rows of 10',
  }, 'en');
})();
