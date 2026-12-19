/* ============================================================
   Calculia — Money texts (EN)
   Locale-specific file. Loaded conditionally from index.html
   according to App.i18n.locale().
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      cambio: {
        "heading": "Before we play, look at how change is given.",
        "slides": [
          {
            "title": "You pay more, you get change",
            "text": "If you pay with more money than the price, you get the difference back."
          },
          {
            "title": "Count up from the price",
            "text": "Start at the price and count up to what you paid."
          }
        ],
        "real": {
          "title": "Change in your life",
          "items": [
            {
              "icon": "🥖",
              "text": "A 2-euro loaf paid with a 5-euro coin: you get 3 back."
            },
            {
              "icon": "🎟️",
              "text": "A 10-euro ticket paid with a 20-euro note: you get 10 back."
            },
            {
              "icon": "🥤",
              "text": "A 60-cent drink paid with 1 euro: you get 40 cents back."
            }
          ]
        }
      }
    },
    hubTitle: 'Money',
    title: '💰 Money',
    instructionMenu: 'Choose what you want to practise',
    notaMonederoLink: 'The Wallet',
    notaMonedero: '💶 To pay with real coins, go to {link}.',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    explicacionCorrecta: '✅ Correct! The answer is: ',
    explicacionIncorrectaA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    refuerzoTitulo: 'Reinforcement',
    refuerzoIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    leyendaEurosTxt: 'euros',
    leyendaComaTxt: 'the comma and the cents',
    euroAmount: { one: '1 euro', other: '{e} euros' },
    precioConCentimos: '{euros} and {c} cents',
    activity: {
      llega: { name: 'Is it enough?', detail: 'Do you have enough money?', instruction: 'See how much money you have. See how much it costs. Decide if it is enough or not.' },
      cambio: { name: 'The Change', detail: 'How much change?', instruction: 'You pay with a banknote. You get back what is left. Calculate the change.' },
      decimales: { name: 'Prices', detail: 'Euros and the comma.', instruction: 'The comma separates euros and cents. Euros come first, cents after.' }
    },
    level: {       },
      ll1: 'One item', ll2: 'Two items', ca1: 'Easy change', ca2: 'Change with cents', d1: 'Read prices', d2: 'Which costs more?',
    producto: { pan: 'bread', leche: 'milk', zumo: 'juice', manzanas: 'apples', queso: 'cheese', galletas: 'biscuits', lapiz: 'pencil', cuaderno: 'notebook' },
    product: {         },
    gen: {
      pricesPrompt: 'How do you say this price?',
      comparePrompt: 'Which costs more?',
      oneEnoughPrompt: 'Do you have enough money to buy this?',
      twoEnoughPrompt: 'Do you have enough money to buy both?',
      youHave: 'You have:',
      optionYes: 'Yes, it is enough',
      optionNo: 'No, not enough money',
      changePrompt: 'How much change do you get?',
      youPayWith: 'You pay with:',
      itCosts: 'It costs:',
      preciosEnunciado: 'How do you say this price?',
      comparaPreciosEnunciado: 'Which costs more?',
      llegaUnoEnunciado: 'Do you have enough money to buy this?',
      llegaDosEnunciado: 'Do you have enough money to buy both?',
      etqTienes: 'You have:',
      opcionSi: 'Yes, it is enough',
      opcionNo: 'No, not enough money',
      cambioEnunciado: 'How much change do you get?',
      etqPagas: 'You pay with:',
      etqCuesta: 'It costs:',
      /* The line that shows up when an answer is wrong. One per question
         type, and each one says what to look at in the money on screen:
         the single old sentence ("Try again. Think calmly.") was the same
         for all of them. They give the strategy, never the answer. */
      socraticPrice: '🤔 «{elegida}» is not the price written. Read it in euros and cents.',
      socraticComparePrices: '🤔 «{elegida}» does not compare the two prices. Look at both prices and compare them.',
      socraticOneEnough: '🤔 «{elegida}» does not compare the money well. See how much you have and how much it costs.',
      socraticTwoEnough: '🤔 «{elegida}» does not add the two prices well. Add them and compare them with your money.',
      socraticChange: '🤔 «{elegida}» is not the change. Look at how much you pay and how much it costs.'
    },
    transfer: 'It helps you know whether you have enough money. It also helps you count change.'
  }, 'en');
})();
