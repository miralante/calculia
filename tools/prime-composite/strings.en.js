/* ============================================================
   Calculia — Prime or composite: texts (EN)
   Language file, loaded from index.html. Same keys as strings.es.js.
   Composites first, then primes. Short sentences, one idea per
   sentence. The numbers that change in the questions are in braces:
   {a}, {b}, {m}, {n}…
   ============================================================ */
(function () {
  'use strict';

  App.i18n.register({
    hubTitle: 'Divisors and multiples',
    title: '🔎 Prime or composite',
    btnMenu: 'Back to the start',

    ui: {
      product: '{k} × {d} = {m}'
    },

    /* The explanation: one idea per slide. Composites come first. */
    concept: {
      composite: {
        title: 'Composite number',
        text: 'Tap a number of rows. If no dot is left over, the rows are equal. 6 makes 2 rows of 3, so it is composite.'
      },
      compositeMult: {
        title: 'It can be written as a multiplication',
        text: '4, 6, 8 and 9 can be multiplied. For example, 6 = 2 × 3. All are composite.'
      },
      compositeOther: {
        title: 'If it works another way, it is composite',
        text: 'Tap a number of rows. 15 fits in 3 rows of 5. So it is composite.'
      },
      compositeGrid: {
        title: 'Find the composites',
        text: 'Tap the composite numbers from 1 to 20. 1 and the primes are not composite.'
      },
      prime: {
        title: 'Prime number',
        text: 'Tap a number of rows. 7 fits only in 1 row of 7. So it is prime.'
      },
      one: {
        title: '1 is neither prime nor composite',
        text: '1 is a single dot. It is neither prime nor composite.'
      },
      primeGrid: {
        title: 'Find the primes',
        text: 'Tap the prime numbers from 1 to 20. The composites and 1 are not prime.'
      }
    },

    /* The rows the learner picks on the slide. */
    rows: {
      ask: 'How many rows do you make?',
      aria: 'Make {r} rows',
      exact: '{n} = {r} × {c}. It works exactly.',
      left: { one: 'With {r} rows, 1 dot is left over. It does not work exactly.', other: 'With {r} rows, {left} dots are left over. It does not work exactly.' }
    },

    /* The numbers the learner taps on the grid from 1 to 20. */
    grid: {
      startComposite: 'Tap the composite numbers.',
      startPrime: 'Tap the prime numbers.',
      found: 'Found: {i} of {total}.',
      yesComposite: 'Yes. {n} = {a} × {b}. It is composite.',
      yesPrime: 'Yes. {n} is prime: it has only two ways to make rows.',
      noPrime: 'No. {n} is prime: it has only two ways to make rows.',
      noComposite: 'No. {n} = {a} × {b}. It is composite.',
      noOne: 'No. 1 is neither prime nor composite.',
      done: 'Well done! You found them all.'
    },

    /* The test: ten questions, one per screen. Each question gives four numbers to choose from. */
    quiz: {
      askPrime: 'Which of these numbers is prime?',
      askComposite: 'Which of these numbers is composite?',
      hintPrime: 'A prime number is only divided by 1 and by itself.',
      hintComposite: 'A composite number is also divided by another number, besides 1 and itself.',
      primeRight: '{n} is only divided by 1 and by {n}. So it is prime.',
      compositeRight: '{n} = {a} × {b}. It is also divided by {a}. So it is composite.',
      optionAria: 'Choose {n}'
    }
  }, 'en');
})();
