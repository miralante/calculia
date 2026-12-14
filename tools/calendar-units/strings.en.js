/* ============================================================
   Calculia — Calendar texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   Day, month and season names live in 'day.*', 'month.*' and
   'season.*': app.js looks them up by the id data.js uses, so adding
   one means adding its id here and in both languages.
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'The Calendar',
    title: '📅 The Calendar',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    day: {
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      thursday: 'Thursday',
      friday: 'Friday',
      saturday: 'Saturday',
      sunday: 'Sunday'
    },
    month: {
      january: 'January',
      february: 'February',
      march: 'March',
      april: 'April',
      may: 'May',
      june: 'June',
      july: 'July',
      august: 'August',
      september: 'September',
      october: 'October',
      november: 'November',
      december: 'December'
    },
    season: {
      spring: 'spring',
      summer: 'summer',
      autumn: 'autumn',
      winter: 'winter'
    },
    activity: {
      unidades: { name: 'How long it lasts', detail: 'Days, weeks, months and years.', instruction: 'A week is 7 days. A year is 12 months and also 4 seasons. Count them on the strip: there is nothing to learn by heart.' },
      semana: { name: 'The days of the week', detail: 'Monday to Sunday.', instruction: 'The week has 7 days, in this order: Monday to Sunday. Saturday and Sunday are the weekend. Look at the days strip: the answer is there.' },
      meses: { name: 'The months of the year', detail: 'January to December.', instruction: 'The year has 12 months, from January to December. After December comes January again. Look at the months chart: the answer is there.' },
      estaciones: { name: 'The seasons', detail: 'Spring, summer, autumn and winter.', instruction: 'The year has 4 seasons. In winter it is cold and in summer it is hot. In spring flowers come out and in autumn leaves fall.' }
    },
    level: {
    },
    unit: {
      day: 'a day',
      week: 'a week',
      month: 'a month',
      year: 'a year'
    },
    gen: {
      howManyIn: {
        daysInWeek: 'How many days are there in a week?',
        monthsInYear: 'How many months are there in a year?',
        seasonsInYear: 'How many seasons are there in a year?'
      },
      unitName: {
        daysInWeek: 'days in a week',
        monthsInYear: 'months in a year',
        seasonsInYear: 'seasons in a year'
      },
      countThem: 'Count the boxes on the strip.',
      unitAria: 'A strip with {n} {what}.',
      whichLonger: 'Which lasts longer, {a} or {b}?',
      whichShorter: 'Which lasts less, {a} or {b}?',
      containsHint: 'The first one is marked: it is one of the pieces of the other.',
      pairAria: '{big} with {small} marked inside it.',
      dayAfter: 'Which day comes after {day}?',
      dayBefore: 'Which day comes before {day}?',
      dayGap: 'Which day is missing from the week?',
      weekAria: 'The week with {day} marked.',
      weekGapAria: 'The week with one day left blank.',
      monthAfter: 'Which month comes after {month}?',
      monthBefore: 'Which month comes before {month}?',
      monthGap: 'Which month is missing from the year?',
      yearAria: 'The months of the year with {month} marked.',
      yearGapAria: 'The months of the year with one month left blank.',
      seasonOf: 'Which season is {month} in?',
      monthOfSeason: 'Which of these months is in {season}?',
      /* The hint that comes out when an answer is wrong. One per kind of
         question, and each one says what to look at or do with what is on
         screen: the single sentence it replaced ("Try again…") was the
         same for every question, so it said nothing. These never give the
         answer away — they give the strategy, which is what separates a
         Socratic hint from a spoiler. */
      socraticDaySeq: '🤔 «{elegida}» is not the right day. Count from the day marked.',
      socraticDayGap: '🤔 «{elegida}» is not the missing day. Find the gap between the days on the strip.',
      socraticMonthSeq: '🤔 «{elegida}» is not the month that comes next. Count from the month marked on the strip.',
      socraticMonthGap: '🤔 «{elegida}» is not the missing month. Find the gap between the months on the strip.',
      socraticSeason: '🤔 «{elegida}» is not the season on that card. Look at the month on the card.',
      socraticHowManyIn: '🤔 «{elegida}» is not the count on the strip. Count the pictures one by one.',
      socraticLongerUnit: '🤔 «{elegida}» is not the right measure. See which one fits inside the other.',
      socraticSeasonMonth: '🤔 «{elegida}» does not fall in that season. Look at which months make up the season in the picture.'
    },
    transfer: 'It helps you know today\'s date. You can write an appointment in the calendar. You can also count how long until something you wait for.'
  }, 'en');
})();
