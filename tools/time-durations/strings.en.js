/* ============================================================
   Calculia — How long does it take?: texts (EN)
   Same keys as strings.es.js. Loaded from index.html according to
   App.i18n.locale().
   Short sentences, one idea per sentence (easy read).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Time and clock',
    title: '⏱️ How long does it take?',
    instructionIntro: 'Read the explanation.',
    btnMenu: 'Back to start',

    ui: {
      realLabel: 'Real-life examples'
    },

    /* Explanation in slides with a drawing. */
    intro: {
      1: { title: 'How long does it take?', text: 'Some things last seconds, others minutes, hours or days.' },
      2: { title: 'Think about real life', text: 'Choose the length that makes sense. Brushing your teeth takes minutes, not days.' }
    },

    /* Real-life examples. */
    real: {
      1: 'Counting to ten takes a few seconds.',
      2: 'A film lasts about 2 hours.'
    },

    task: {
      brush: 'How long does it take to brush your teeth?',
      count: 'How long does it take to count to ten?',
      omelette: 'How long does it take to cook an omelette?',
      movie: 'How long does a film last?',
      sleep: 'How long do you sleep on a normal night?',
      orbit: 'How long does the Earth take to go round the Sun?',
      olympics: 'How much time is there between one Summer Olympics and the next?',
      weekend: 'How long is a weekend?',
      shower: 'How long does a normal shower take?',
      walk: 'How long does a short walk last?',
      class: 'How long does a school class last?'
    },

    /* The explanation of each task: why that length is the one that makes
       sense in real life. The right answer goes inside. */
    explain: {
      brush: 'Brushing your teeth takes a few minutes: {answer}.',
      count: 'Counting to ten takes a few seconds: {answer}.',
      omelette: 'Cooking an omelette takes a few minutes: {answer}.',
      movie: 'A film lasts a few hours: {answer}.',
      sleep: 'In one night you sleep a few hours: {answer}.',
      orbit: 'The Earth takes a year to go round the Sun: {answer}.',
      olympics: 'Four years pass between one Summer Olympics and the next: {answer}.',
      weekend: 'A weekend lasts two days: {answer}.',
      shower: 'A normal shower takes a few minutes: {answer}.',
      walk: 'A short walk takes a few minutes: {answer}.',
      class: 'A school class lasts a few minutes: {answer}.'
    },

    units: {
      second: { one: 'second', many: 'seconds' },
      minute: { one: 'minute', many: 'minutes' },
      hour: { one: 'hour', many: 'hours' },
      day: { one: 'day', many: 'days' },
      week: { one: 'week', many: 'weeks' },
      year: { one: 'year', many: 'years' }
    },

    gen: {
      hint: '🤔 Think: does it last seconds, minutes, hours or days? What makes sense in real life?'
    }
  }, 'en');
})();
