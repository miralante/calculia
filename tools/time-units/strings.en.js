/* ============================================================
   Calculia — Units of time: texts (EN)
   Same keys as strings.es.js. Loaded from index.html according to
   App.i18n.locale().
   Short sentences, one idea per sentence (easy read).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Time and clock',
    title: '⌛ Units of time',
    instructionIntro: 'Read the explanation.',
    btnMenu: 'Back to start',

    ui: {
      realLabel: 'Real-life examples',
      hintPrefix: '',
      wrongPrefix: '❌ Look: ',
      rightPrefix: '✅ Correct! ',
      reviewRule: 'Review the rule',
      backToPractice: 'Back to practice →',
      roundDone: 'Round finished: {n} of {total} right the first time. You have {stars} ⭐.'
    },

    unit: {
      century: { name: 'Century', text: 'A century is 100 years.' },
      decade: { name: 'Decade', text: 'A decade is 10 years.' },
      lustro: { name: 'Lustrum', text: 'A lustrum is 5 years.' },
      year: { name: 'Year', text: 'A year is 12 months. A year has 365 days. Leap years have 366 days.' },
      yearMonths: { name: 'The months of the year', text: 'January is the first month. December is the last one.' },
      semester: { name: 'Semester', text: 'A semester is 6 months. A year has two semesters.' },
      semesterParts: { name: 'The two semesters of the year', text: 'A year has two semesters.', part: 'Semester {n}' },
      quadrimester: { name: 'Quadrimester', text: 'A quadrimester is 4 months. A year has three quadrimesters.' },
      quadrimesterParts: { name: 'The three quadrimesters of the year', text: 'A year has three quadrimesters.', part: 'Quadrimester {n}' },
      trimester: { name: 'Trimester', text: 'A trimester is 3 months. A year has four trimesters.' },
      trimesterParts: { name: 'The four trimesters of the year', text: 'A year has four trimesters.', part: 'Trimester {n}' },
      bimester: { name: 'Bimester', text: 'A bimester is 2 months.' },
      bimesterParts: { name: 'The six bimesters of the year', text: 'A year has six bimesters.', part: 'Bimester {n}' },
      month: { name: 'Month', text: 'A month has between 28 and 31 days.' },
      monthDays: { name: 'The days of each month', text: 'February has 28 days. In a leap year it has 29.' },
      days31: { name: 'Months with 31 days', text: 'January, March, May, July, August, October and December have 31 days.' },
      februaryCase: { name: 'February: the special case', text: 'February has 28 days. Every 4 years, in a leap year, it has 29.' },
      fortnight: { name: 'Fortnight', text: 'A fortnight is 15 days. It is half a month.' },
      week: { name: 'Week', text: 'A week is 7 days. They are Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday. Two weeks and one day make a fortnight.' },
      day: { name: 'Day', text: 'A day is 24 hours.' },
      hour: { name: 'Hour', text: 'If the arrow goes one full turn, one hour passes. An hour is 60 minutes.' },
      halfHour: { name: 'Half an hour', text: 'If the arrow goes half a turn, half an hour passes. Half an hour is 30 minutes. Two halves make one hour: 30 + 30 = 60.' },
      quarterHour: { name: 'Quarter of an hour', text: 'If the arrow goes a quarter turn, a quarter of an hour passes: that is 15 minutes. Two quarters make half an hour: 15 + 15 = 30. Four quarters make an hour: 15 + 15 + 15 + 15 = 60.' },
      minute: { name: 'Minute', text: 'A minute is 60 seconds.' },
      second: { name: 'Second', text: 'The second is the smallest unit in this list.' }
    },

    example: {
      century: 'The 20th century ran from 1901 to 2000. In 1969 a person walked on the Moon. The 21st century started in 2001, and it is the one you live in.',
      decade: 'From 1960 to 1970 is one decade. In 1964 the Summer Olympics were held in Tokyo.',
      year: 'Your birthday comes once a year.',
      yearMonths: 'December, January and February are the winter months.',
      semester: 'Many universities have exams at the end of each semester, in January and in June.',
      quadrimester: 'At university, many subjects last one quadrimester: from September to January, or from February to June.',
      trimester: 'At school the year is split into three trimesters. The first one runs from September to December.',
      bimester: 'Some bills are paid every bimester.',
      monthDays: 'April, June, September and November have 30 days.',
      days31: 'January, March, May, July, August, October and December have 31 days.',
      februaryCase: 'February is the special case. It has 28 days. Every 4 years, in a leap year, it has 29.',
      fortnight: 'Some people are paid every fortnight.',
      week: 'From Monday to Sunday is one week.',
      day: 'A day has morning, afternoon and night.',
      hour: 'A film usually lasts about 2 hours.',
      halfHour: 'A cartoon show usually lasts half an hour.',
      quarterHour: 'Waiting for the bus can take a quarter of an hour.',
      minute: 'Brushing your teeth takes about 2 minutes.'
    },

    q: {
      century: 'How many years are there in a century?',
      decade: 'How many years are there in a decade?',
      lustro: 'How many years are there in a lustrum?',
      year: 'How many months are there in a year?',
      semester: 'How many months are there in a semester?',
      quadrimester: 'How many months are there in a quadrimester?',
      trimester: 'How many months are there in a trimester?',
      bimester: 'How many months are there in a bimester?',
      fortnight: 'How many days are there in a fortnight?',
      week: 'How many days are there in a week?',
      day: 'How many hours are there in a day?',
      hour: 'How many minutes are there in an hour?',
      halfHour: 'How many minutes are there in half an hour?',
      quarterHour: 'How many minutes are there in a quarter of an hour?',
      minute: 'How many seconds are there in a minute?'
    },

    days: '{n} days',
    leapDays: '29 in a leap year',
    month: {
      m01: 'January', m02: 'February', m03: 'March', m04: 'April', m05: 'May', m06: 'June',
      m07: 'July', m08: 'August', m09: 'September', m10: 'October', m11: 'November', m12: 'December'
    },

    /* Socratic hint of each question: a step to try, never the answer. */
    hint: {
      century: 'A decade is 10 years: how many decades fit in a century? Count in tens.',
      decade: 'A lustrum is 5 years. How many lustrums fit in a decade?',
      lustro: 'A decade has two equal lustrums. How many years is each one?',
      year: 'A year is split into four trimesters. Count the months in each trimester and add them.',
      semester: 'A year has two equal semesters. How many months is each one?',
      quadrimester: 'A year has three equal quadrimesters. How many months is each one?',
      trimester: 'A year has four equal trimesters. How many months is each one?',
      bimester: 'A year has six equal bimesters. How many months is each one?',
      fortnight: 'A fortnight is half a month of about 30 days. How much is half?',
      week: 'Count the days from Monday to Sunday, one by one.',
      day: 'A wall clock goes round twice, 12 hours each time, in one day. How many hours do they add up to?',
      hour: 'The minute hand goes round once in an hour. Count its marks in fives.',
      halfHour: 'An hour is 60 minutes. Half an hour is half of that hour.',
      quarterHour: 'An hour is 60 minutes. Share those 60 into four equal parts: each part is a quarter of an hour.',
      minute: 'One full turn of the second hand is a minute. Count the marks of one turn.'
    },

    /* The explanation after the right answer or the second miss: the rule or the operation that gives it. */
    why: {
      century: 'A century is 10 decades, and each decade is 10 years: 10 × 10 = 100 years.',
      decade: 'A decade is 2 lustrums, and each lustrum is 5 years: 5 + 5 = 10 years.',
      lustro: 'A decade has 10 years, shared into 2 lustrums: 10 ÷ 2 = 5 years.',
      year: 'A year has 4 trimesters of 3 months: 3 + 3 + 3 + 3 = 12 months.',
      semester: 'A year has 12 months and 2 semesters: 12 ÷ 2 = 6 months.',
      quadrimester: '12 months shared into 3 quadrimesters: 12 ÷ 3 = 4 months.',
      trimester: '12 months shared into 4 trimesters: 12 ÷ 4 = 3 months.',
      bimester: '12 months shared into 6 bimesters: 12 ÷ 6 = 2 months.',
      fortnight: 'A month of 30 days splits into two halves: 30 ÷ 2 = 15 days.',
      week: 'From Monday to Sunday there are 7 days: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday and Sunday.',
      day: 'The clock goes round twice, 12 hours each time: 12 + 12 = 24 hours.',
      hour: 'The minute hand goes round once in an hour: 12 groups of 5 marks, 12 × 5 = 60 minutes.',
      halfHour: 'An hour is 60 minutes. Half of it is 60 ÷ 2 = 30 minutes.',
      quarterHour: 'An hour is 60 minutes. A quarter is a quarter of it: 60 ÷ 4 = 15 minutes.',
      minute: 'One turn of the second hand is 60 seconds. A minute is 60 seconds.'
    },

    /* The sentence of transfer at the closing of the round: where the time units are used. */
    transfer: {
      round: 'This will help you read timetables, calendars, bills and recipes.'
    }
  }, 'en');
})();
