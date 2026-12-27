/* ============================================================
   Calculia — Data and charts texts (EN)
   Locale-specific file. Same keys as strings.es.js.
   Loaded conditionally from index.html according to App.i18n.locale().
   Set and category names live in 'set.*' and 'cat.*': app.js looks
   them up by the id data.js uses, so adding a set means adding its id
   here and in both languages.
   The numbers are NOT here: they live once, in data.js.
   Short sentences, one idea per sentence (UNE 153101).
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    /* The explanation and the real-life examples of the three-stage flow (explain.<activity>). */
    explain: {
      "dosCosas": {
        "heading": "Before we play, look at what happens with two things at once.",
        "slides": [
          {
            "title": "They go up together",
            "text": "If the points go up to the right, both things grow together."
          },
          {
            "title": "They go opposite ways",
            "text": "If one goes up and the other goes down, they move in opposite ways."
          }
        ],
        "real": {
          "title": "Two things in your life",
          "items": [
            {
              "icon": "🌡️",
              "text": "When it is hotter, more ice cream is sold."
            },
            {
              "icon": "📚",
              "text": "More hours of study often give better marks."
            },
            {
              "icon": "🚗",
              "text": "The faster you drive, the less time the trip takes."
            }
          ]
        }
      },
      "despues": {
        "heading": "Before we play, look at what is left in the bag.",
        "slides": [
          {
            "title": "What is left",
            "text": "If you take a ball out and do not put it back, there is one less."
          },
          {
            "title": "Count what is left",
            "text": "Look at the bag before and after. Count the balls that are left."
          }
        ],
        "real": {
          "title": "Taking away in your life",
          "items": [
            {
              "icon": "🍪",
              "text": "You eat a biscuit from the box: there are fewer."
            },
            {
              "icon": "💶",
              "text": "You spend one euro: you have one euro less."
            },
            {
              "icon": "🎈",
              "text": "A balloon bursts: there are fewer balloons."
            }
          ]
        }
      },
      "combinaciones": {
        "heading": "Before we play, look at how many ways there are to get dressed.",
        "slides": [
          {
            "title": "Many ways",
            "text": "A shirt and trousers can go together in several ways."
          },
          {
            "title": "Count them all",
            "text": "Count the combinations one by one, without repeating any."
          }
        ],
        "real": {
          "title": "Combining in your life",
          "items": [
            {
              "icon": "🍦",
              "text": "An ice cream with two flavours has several mixes."
            },
            {
              "icon": "🍕",
              "text": "A pizza with two toppings has several combinations."
            },
            {
              "icon": "🧦",
              "text": "With several socks you can make many pairs."
            }
          ]
        }
      },
      "reparto": {
        "heading": "Before we play, look at how spread out the data is.",
        "slides": [
          {
            "title": "Same total, different spread",
            "text": "Two groups can have the same total and be very spread out."
          },
          {
            "title": "Look at the ends",
            "text": "Look where the marks start and where they end. That shows how spread out they are."
          }
        ],
        "real": {
          "title": "Sharing in your life",
          "items": [
            {
              "icon": "🍰",
              "text": "When you share a cake, each slice should be alike."
            },
            {
              "icon": "🏀",
              "text": "A team’s points can come from a few people or from many."
            },
            {
              "icon": "🏠",
              "text": "Two houses with the same light bill can spend very different amounts."
            }
          ]
        }
      },
      "pictograma": {
        "heading": "Before we play, look at how a pictogram is read.",
        "slides": [
          {
            "title": "One picture, one thing",
            "text": "Each picture is one thing. Count the pictures in each row."
          },
          {
            "title": "The longest row",
            "text": "The row with more pictures has more things."
          }
        ],
        "real": {
          "title": "Pictograms in your life",
          "items": [
            {
              "icon": "🚉",
              "text": "Station signs count the trains with pictures."
            },
            {
              "icon": "🌤️",
              "text": "The weather shows the sun or the rain for each day."
            },
            {
              "icon": "🍎",
              "text": "One apple picture can stand for one fruit."
            }
          ]
        }
      },
      "barras": {
        "heading": "Before we play, look at how a bar chart is read.",
        "slides": [
          {
            "title": "The height gives the value",
            "text": "Look at how high each bar goes."
          },
          {
            "title": "Read the scale",
            "text": "The scale says what each line is worth. Read the value where the bar ends."
          }
        ],
        "real": {
          "title": "Bars in your life",
          "items": [
            {
              "icon": "🗳️",
              "text": "Class votes are drawn with bars."
            },
            {
              "icon": "🌧️",
              "text": "Rain charts by month use bars."
            },
            {
              "icon": "🛒",
              "text": "The prices of several shops are compared with bars."
            }
          ]
        }
      },
      "tabla": {
        "heading": "Before we play, look at how a table is read.",
        "slides": [
          {
            "title": "Rows and columns",
            "text": "Find the row and the column. The number is where they meet."
          },
          {
            "title": "Only numbers",
            "text": "A table says the same as the chart, but only with numbers."
          }
        ],
        "real": {
          "title": "Tables in your life",
          "items": [
            {
              "icon": "🧾",
              "text": "The supermarket receipt is a table."
            },
            {
              "icon": "🚌",
              "text": "The bus timetable is a table of times."
            },
            {
              "icon": "🏆",
              "text": "The league table gives the points of each team."
            }
          ]
        }
      },
      "media": {
        "heading": "Before we play, look at what sharing equally means.",
        "slides": [
          {
            "title": "The same for everyone",
            "text": "Sharing equally means giving everyone the same amount."
          },
          {
            "title": "This is called the mean",
            "text": "If you put everything together and share it among everyone, each one gets the mean."
          }
        ],
        "real": {
          "title": "Sharing in your life",
          "items": [
            {
              "icon": "🍬",
              "text": "If you have 12 sweets and there are 4 of you, each gets 3."
            },
            {
              "icon": "💶",
              "text": "Paying for a gift together: each one pays the same."
            },
            {
              "icon": "🍕",
              "text": "Sharing a whole pizza equally."
            }
          ]
        }
      },
      "probabilidad": {
        "heading": "Before we play, look at what can happen.",
        "slides": [
          {
            "title": "Certain",
            "text": "If everything in the bag is that colour, taking one out is certain."
          },
          {
            "title": "Impossible",
            "text": "If there is no object of that colour, taking one out is impossible."
          }
        ],
        "real": {
          "title": "Chance in your life",
          "items": [
            {
              "icon": "🌧️",
              "text": "Tomorrow it may rain or it may not."
            },
            {
              "icon": "🎲",
              "text": "When you roll a die, a 6 can come up."
            },
            {
              "icon": "🕐",
              "text": "It is certain that a day has 24 hours."
            }
          ]
        }
      }
    },
    hubTitle: 'Data and charts',
    title: '📊 Data and charts',
    instructionMenu: 'Choose what you want to practise',
    btnMenu: 'Back to start',
    endSummary: 'You solved {n} questions of {activity}. You now have {stars} {starsWord}.',
    correctExplanation: '✅ Correct! The answer is: ',
    incorrectExplanationA: '❌ Look: the correct answer is ',
    hint: '🤔 «{elegida}» is not the answer. Think calmly and look at the question again.',
    reinforceTitle: 'Reinforcement',
    reinforceIntro: "Let's repeat the {n} questions you missed until you get them all right.",
    chance: {
      certain: 'Certain',
      possible: 'It might',
      impossible: 'Impossible'
    },
    set: {
      fruit: 'The fruit in the basket.',
      pets: 'The animals in the class.',
      weather: 'The weather these days.',
      transport: 'How people get here.',
      drinks: 'What has been drunk today.',
      books: 'Books read each day.',
      goals: 'Goals for each team.',
      visitors: 'People who came.',
      plants: 'Plants in each place.',
      sweets: 'The sweets each one has.',
      marbles: 'The marbles each one has.',
      cards: 'The cards each one has.',
      stickers: 'The stickers each one has.'
    },
    cat: {
      apple: 'apples',
      banana: 'bananas',
      orange: 'oranges',
      dog: 'dogs',
      cat: 'cats',
      fish: 'fish',
      sun: 'sunny days',
      rain: 'rainy days',
      cloud: 'cloudy days',
      bus: 'by bus',
      bike: 'by bike',
      walk: 'walking',
      water: 'water',
      milk: 'milk',
      juice: 'juice',
      monday: 'Monday',
      tuesday: 'Tuesday',
      wednesday: 'Wednesday',
      teamRed: 'the red team',
      teamBlue: 'the blue team',
      teamGreen: 'the green team',
      morning: 'in the morning',
      noon: 'at midday',
      evening: 'in the evening',
      garden: 'in the garden',
      balcony: 'on the balcony',
      window: 'on the window sill',
      ana: 'Ana',
      luis: 'Luis',
      sara: 'Sara',
      red: 'a red ball',
      blue: 'a blue ball',
      green: 'a green ball',
      yellow: 'a yellow ball'
    },
    activity: {
      dosCosas: { name: 'Two things at once', detail: 'Do they go together.', instruction: 'If the dots go up together, both things grow together. If one goes up and the other goes down, they go opposite ways.' },
      despues: { name: 'And then', detail: 'What is left in the bag.', instruction: 'If you do not put a ball back, one less is left. The bag is drawn before and after. Count what is left.' },
      combinaciones: { name: 'Combinations', detail: 'How many come out.', instruction: 'There are many ways to dress. All of them are drawn here: count them.' },
      reparto: { name: 'Together or spread out', detail: 'How far apart they are.', instruction: 'Two groups can have the same total but be spread out differently. Look at where the marks start and end.' },
      pictograma: { name: 'Pictograms', detail: 'One picture, one thing.', instruction: 'Each picture is one thing. Count the pictures in each row. The longest row has the most.' },
      barras: { name: 'Bar chart', detail: 'Read the length.', instruction: 'In a bar chart, look how far each bar goes and read its number. The longest bar has the most.' },
      tabla: { name: 'Tables', detail: 'Numbers only.', instruction: 'A table says the same as the chart, but only with numbers. You find the row and read its number.' },
      media: { name: 'Share equally', detail: 'Everyone the same.', instruction: 'Sharing equally means giving everyone the same amount. That is called the average.' },
      probabilidad: { name: 'Can it happen?', detail: 'Certain, it might, impossible.', instruction: 'If everything in the bag is that colour, taking one out is certain. If none is, it is impossible.' }
    },
    level: {
    },
    together: {
      up: 'When one goes up, so does the other',
      down: 'When one goes up, the other goes down'
    },
    cloud: {
      heightAge: { a: 'age', b: 'height' },
      studyMarks: { a: 'hours of study', b: 'the mark' },
      priceSales: { a: 'the price', b: 'how much is sold' },
      coldIceCream: { a: 'the cold', b: 'ice creams sold' }
    },
    gen: {
      scatterPrompt: '{a} and {b} have been measured. What happens?',
      scatterHint: 'Look at the dots from left to right: do they climb or fall?',
      scatterAria: 'A cloud of {n} dots.',
      afterDraw: 'You take out {thing} and do not put it back. How many of that colour are left?',
      afterHint: 'Count the ones of that colour in the bag afterwards.',
      afterAria: 'The bag before and after, with {n} of that colour at the end.',
      before: 'Before',
      after: 'After',
      howManyOutfits: 'You have {tops} tops and {bottoms} bottoms. In how many different ways can you dress?',
      outfitsHint: 'They are all drawn. Count them.',
      outfitsAria: '{n} combinations drawn.',
      whichSpread: 'Which of the two groups is more spread out?',
      whichTight: 'Which of the two groups is closer together?',
      spreadHint: 'Look at how far the marks on each row reach.',
      spreadAria: 'Two rows of marks on the same line from 1 to 10.',
      groupA: 'The top one',
      groupB: 'The bottom one',
      twoDraws: 'The bag has {n} colours. You take a ball, put it back and take another. How many results can come out?',
      twoDrawsHint: 'Every possible pair is drawn. Count them.',
      coinsResultAria: 'The {n} pairs that can come out.',
      howMany: 'How many {thing} are there?',
      whichMost: 'Which is there most of?',
      whichLeast: 'Which is there least of?',
      mostRepeated: 'Which one comes up most?',
      shareEqually: 'If everyone gets the same, how much does each person get?',
      shareHint: 'Gather everything and share it out one at a time.',
      chanceOf: 'You take a ball out of the bag without looking. Can you take out {thing}?',
      moreLikely: 'You take a ball out of the bag without looking. Which is more likely to come out?',
      moreLikelyHint: 'Whichever there is more of comes out more often.',
      bagAria: 'A bag with {n} balls.',
      whenMore: 'When was there more {a} than {b}?',
      whenSame: 'When was there the same of both things?',
      pairHint: 'Each row has two bars. Compare the top one with the one below it.',
      pairAria: 'A chart with two series: {a} and {b}.',
      rangePrompt: 'From the lowest mark to the highest one, how many steps are there?',
      rangeHint: 'Count from the first mark to the last one.',
      rangeAria: 'Marks on a line, from {low} to {high}.',
      chanceNumber: 'You take a ball out without looking. What is the chance it is {thing}?',
      chanceNumberHint: 'Count how many there are of that kind, and how many there are altogether.',
      outOf: '{k} out of {n}',
      countRow: 'Count the pictures in that row.',
      readScale: 'Look at how far the bar reaches and read the number below.',
      readTable: 'Find the row and read its number.',
      colThing: 'What',
      colHowMany: 'How many',
      /* The hint that comes out when an answer is wrong. One per kind of
         question, and each one says what to look at or do with what is on
         screen: the single sentence it replaced ("Try again…") was the
         same for every question, so it said nothing. These never give the
         answer away — they give the strategy, which is what separates a
         Socratic hint from a spoiler. */
      socraticScatter: '🤔 «{elegida}» does not describe the cloud well. Compare the first dot with the last one.',
      socraticAfterDraw: '🤔 «{elegida}» does not count what is left. Look at the second bag: one piece is already missing.',
      socraticOutfits: '🤔 «{elegida}» does not match the grid. Count the pairs row by row.',
      socraticSpread: '🤔 «{elegida}» is not the most spread-out line. See which one has its marks farther apart.',
      socraticTwoDraws: '🤔 «{elegida}» does not count all the pairs. Count them one by one on the grid.',
      socraticReadRow: '🤔 «{elegida}» is not the count for that row. Count its pictures one by one.',
      socraticExtremeRow: '🤔 «{elegida}» is not the row you are looking for. Compare all the rows, without skipping any.',
      socraticReadBar: '🤔 «{elegida}» does not match the bar. Compare it with the scale beside it.',
      socraticExtremeBar: '🤔 «{elegida}» is not the bar you are looking for. Compare all the bars by their height.',
      socraticReadTable: '🤔 «{elegida}» is not the number for that row. Find the row and read the number on its right.',
      socraticMode: '🤔 «{elegida}» is not the one that repeats most. See which row appears most often.',
      socraticShare: '🤔 «{elegida}» does not share the total well. Gather what each row has and share it among all.',
      socraticChance: '🤔 «{elegida}» does not describe the bag well. Check whether that piece is inside.',
      socraticTwoSeries: '🤔 «{elegida}» does not compare the bars well. Compare the two in the same group.',
      socraticRange: '🤔 «{elegida}» is not the difference. Find the highest mark and the lowest mark.',
      socraticChanceNumber: '🤔 «{elegida}» is not the number in the bag. Count first the ones of that colour.',
      socraticMoreLikely: '🤔 «{elegida}» is not the group with more. Compare the two groups in the bag.'
    },
    transfer: 'It will help you understand the charts in the news.'
  }, 'en');
})();
