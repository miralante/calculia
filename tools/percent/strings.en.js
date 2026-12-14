/* ============================================================
   Calculia — Percentages and proportion texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   'ingredient.<id>.a' and '.b' are the two ingredients of each recipe:
   app.js looks them up by the id data.js uses.
   The numbers are NOT here: they live once, in data.js.
   Short sentences, one idea per sentence (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    title: '💯 Percentages',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    answer: {
    },
    ingredient: {
      flourSugar: { a: 'flour', b: 'sugar' },
      riceWater: { a: 'rice', b: 'water' },
      juiceWater: { a: 'oranges', b: 'water' },
      milkCocoa: { a: 'milk', b: 'cocoa' },
      paintWhite: { a: 'blue paint', b: 'white paint' }
    },
    /* The name of each thing that is bought and each job that is shared
       out: app.js looks them up by the id data.js uses. */
    item: {
      ticket: 'tickets',
      notebook: 'notebooks',
      sandwich: 'sandwiches',
      pencil: 'pencils',
      ball: 'balls',
      juice: 'juices',
      cap: 'caps',
      book: 'books'
    },
    job: {
      boxes: 'stacking the boxes',
      paint: 'painting the wall',
      clean: 'cleaning the place',
      garden: 'tidying the garden',
      load: 'loading the lorry',
      fold: 'folding the clothes'
    },
    activity: {
      porcentaje: { name: 'What percentage is it?', detail: 'Out of a hundred.', instruction: 'A percentage says how many out of every hundred. The grid has 100 small squares. If 30 are coloured, that is 30 per cent.' },
      dinero: { name: 'Sales', detail: 'How much it is and what is left.', instruction: '50 per cent is half. 10 per cent is one coin out of ten. Count the coins in front of you.' },
      proporcion: { name: 'For every so much', detail: 'Recipes that grow.', instruction: 'In a recipe, if you double one thing, double everything. Some things work the other way round. If more people share the same job, it takes less time.' },
      limite: { name: 'What my money reaches', detail: 'How many I can buy.', instruction: 'You have some money, and each thing has a price. Take away one price at a time. Count how many things you can buy before you run out of money.' },
      escala: { name: 'Plans', detail: 'One square is worth metres.', instruction: 'On a map everything is smaller. Each square stands for real metres. If each square is 2 metres, 3 squares make 6 metres.' }
    },
    level: {
    },
    gen: {
      whatPercent: 'What percentage is coloured in?',
      percentHint: 'The grid has 100 little squares. Count the coloured ones.',
      gridAria: 'A grid of a hundred with {n} little squares coloured in.',
      whichGrid: 'In which grid is {n} per cent coloured in?',
      howMuchPart: 'Something costs {price} euros. You get {percent} per cent off. How much is the discount?',
      afterDiscount: 'Something costs {price} euros. You get {percent} per cent off. How much do you pay in the end?',
      afterRise: 'You have {price} euros saved. You are given {percent} per cent more. How much do you have in the end?',
      moneyHint: 'The marked coins are the part the percentage takes.',
      coinsAria: '{total} coins, {part} of them marked.',
      euro: ' €',
      ratioPrompt: 'For every {a} of {first} you put in {b} of {second}. If you put in {many} of {first}, how much {second} do you need?',
      ratioHint: 'Count the second thing across all the servings drawn.',
      servingsAria: '{times} servings of {a} and {b}.',
      inversePrompt: '{from} people take {hours} hours {job}. How many hours will {to} people take?',
      inverseHint: 'The job is the same: the same blocks, shared into {to} rows.',
      workAria: '{people} rows, one per person, of {hours} hours each.',
      howManyFit: 'You have {budget} euros. Each of those {thing} costs {price} euros. How many can you buy?',
      fitHint: 'Take away one price at a time, until you cannot afford another.',
      whatIsLeft: 'You have {budget} euros, and each {thing} costs {price} euros. You buy as many as you can. How much money have you got left?',
      leftHint: 'What is left is never enough for one more.',
      budgetAria: '{budget} euro coins, and below them the price of one: {price} coins.',
      scalePrompt: 'On the plan it takes up {n} squares. How long is it really?',
      scaleKey: 'Each square of the plan is {unit} real metres.',
      scaleHint: 'Count the squares and look at what each one is worth.',
      planAria: 'A plan of {n} squares, each one {unit} metres.',
      metre: ' m',
      /* The line that shows up when an answer is wrong. One per question
         type, and each one says what to look at in the picture or the
         coins in front of you: the single old sentence ("Try again.
         Count calmly what is coloured in.") was the same for all of them.
         They give the strategy, never the answer. */
      socraticReadPercent: '🤔 «{elegida}» is not the grid\'s percentage. Count the coloured rows and columns.',
      socraticPickPercent: '🤔 «{elegida}» is not the grid you need. Compare all three and count the coloured squares in each.',
      socraticMoneyPart: '🤔 «{elegida}» is not the percentage part. Only the marked coins are the part.',
      socraticMoneyLess: '🤔 «{elegida}» is not the discounted price. Take the marked coins off the price.',
      socraticMoneyMore: '🤔 «{elegida}» is not the price after the rise. Add the marked coins to the price.',
      socraticRatio: '🤔 «{elegida}» does not match the portions. Compare the first one with the ones next to it.',
      socraticInverse: '🤔 «{elegida}» is not the time asked for. Count how many rows of work there are and how long each takes.',
      socraticFit: '🤔 «{elegida}» is not how many fit. Check how many times one price fits into the money you have.',
      socraticLeft: '🤔 «{elegida}» is not what is left over. Compare one price with the money you have.',
      socraticScale: '🤔 «{elegida}» is not the real measure. Count the squares and read what each one is worth.'
    },
    transfer: 'It helps you understand shop discounts. It also helps you read a map and check whether your money is enough.'
  }, 'en');
})();
