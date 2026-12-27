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
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      "semana": {
        "heading": "Before we play, look at the days of the week.",
        "slides": [
          {
            "title": "The week has 7 days",
            "text": "It goes from Monday to Sunday. After Sunday, Monday comes again."
          },
          {
            "title": "Before and after",
            "text": "The day after is the next one. The day before is the one before."
          },
          {
            "title": "The weekend",
            "text": "Saturday and Sunday are the weekend. The other days are school or work days."
          }
        ],
        "real": {
          "title": "Days in your life",
          "items": [
            {
              "icon": "🏫",
              "text": "You go to school or work from Monday to Friday."
            },
            {
              "icon": "🛒",
              "text": "Many shops close on Sunday."
            },
            {
              "icon": "📅",
              "text": "If today is Tuesday, tomorrow is Wednesday."
            }
          ]
        }
      },
      "meses": {
        "heading": "Before we play, look at the months of the year.",
        "slides": [
          {
            "title": "The year has 12 months",
            "text": "It starts in January and ends in December. After December, January comes again."
          },
          {
            "title": "Before and after",
            "text": "The month after is the next one. The month before is the one before."
          },
          {
            "title": "Months and seasons",
            "text": "Each season has about three months. You can see them on the year strip."
          }
        ],
        "real": {
          "title": "Months in your life",
          "items": [
            {
              "icon": "🎂",
              "text": "Your birthday falls in one of the 12 months."
            },
            {
              "icon": "🏖️",
              "text": "Summer holidays are in July and August."
            },
            {
              "icon": "🎄",
              "text": "Christmas is in December."
            }
          ]
        }
      },
      "estaciones": {
        "heading": "Before we play, look at the seasons of the year.",
        "slides": [
          {
            "title": "The year has 4 seasons",
            "text": "They are winter, spring, summer and autumn. Each one lasts about three months."
          },
          {
            "title": "Whole months",
            "text": "April and May are spring. July and August are summer."
          },
          {
            "title": "More whole months",
            "text": "October and November are autumn. January and February are winter. March, June, September and December change season in the middle of the month."
          }
        ],
        "real": {
          "title": "Seasons in your life",
          "items": [
            {
              "icon": "🧥",
              "text": "In winter we wear a coat."
            },
            {
              "icon": "🌷",
              "text": "In spring the flowers come out."
            },
            {
              "icon": "🏖️",
              "text": "In summer it is hotter."
            },
            {
              "icon": "🍂",
              "text": "In autumn the leaves fall from the trees."
            }
          ]
        }
      },
      "unidades": {
        "heading": "Before we play, count how long each thing lasts.",
        "slides": [
          {
            "title": "A week is 7 days",
            "text": "Count the days on the week strip. There are seven boxes."
          },
          {
            "title": "A year is 12 months",
            "text": "Count the months on the year strip. There are twelve boxes."
          },
          {
            "title": "The short fits in the long",
            "text": "A day fits in a week. A month fits in a year. Count the boxes to see it."
          }
        ],
        "real": {
          "title": "How long it lasts in your life",
          "items": [
            {
              "icon": "🏫",
              "text": "A summer holiday lasts several weeks."
            },
            {
              "icon": "🎂",
              "text": "One year of age is 12 months."
            },
            {
              "icon": "📅",
              "text": "A week has 7 days, from Monday to Sunday."
            }
          ]
        }
      }
    },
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
      unidades: { name: 'How long it lasts', detail: 'Days, weeks, months and years.', instruction: 'A week is 7 days. A year is 12 months. Count them on the strip.' },
      semana: { name: 'The days of the week', detail: 'Monday to Sunday.', instruction: 'The week goes from Monday to Sunday. Saturday and Sunday are the weekend.' },
      meses: { name: 'The months of the year', detail: 'January to December.', instruction: 'The year has 12 months, from January to December. After December comes January again.' },
      estaciones: { name: 'The seasons', detail: 'Spring, summer, autumn and winter.', instruction: 'The year has 4 seasons: winter, spring, summer and autumn.' }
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
    transfer: 'It helps you know today\'s date and how long until an appointment.'
  }, 'en');
})();
