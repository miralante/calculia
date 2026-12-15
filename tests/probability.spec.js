// tests/probability.spec.js — the browser check of Probabilidad (tools/probability).
//
// It checks what a reader does: the landing card has no «Demo» badge; the six
// explanation slides lead to the three real-life examples (a die with its dots, a
// coin with its two sides, a prize wheel that spins to one of four gifts); the
// test has ten questions, one bag each, and the progress bar counts them; the test
// draws balls only, with no colour legend; a wrong pick shows the hint and never
// the word «No»; a right pick explains the count and the fraction without
// simplifying it, and the other answers hide.
//
// Run with: npx playwright test tests/probability.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

/* The Spanish right answer, as the message writes it: «¡Muy bien! 👍Hay 4 bolas verdes de 9.
   La probabilidad es 4/9.» (the praise and the explanation are two spans, so the text
   runs together). Groups: the count, the total, the numerator and the denominator. */
const RIGHT = /^¡Muy bien! 👍Hay (\d+) bolas? \S+ de (\d+)\. La probabilidad es (\d+)\/(\d+)\.$/;

/* The bags with none or all of the colour, which have their own sentence. */
const RIGHT_NONE = /^¡Muy bien! 👍No hay ninguna bola \S+\. La probabilidad es 0\/\d+: es imposible\.$/;
const RIGHT_ALL = /^¡Muy bien! 👍Todas las bolas son \S+\. La probabilidad es (\d+)\/\1: es seguro\.$/;

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Opens the explanation's real-life examples: the first slide's «Ver ejemplos reales». */
async function openExamples(page) {
  await page.goto('tools/probability/');
  await page.locator('#introContinue').click();
  await expect(page.getByRole('progressbar')).toHaveAttribute('aria-label', '1 de 3');
}

/* Opens the test: the last real-life example's «Empezar a practicar». */
async function openTest(page) {
  await openExamples(page);
  await page.locator('#realNext').click();
  await page.locator('#realNext').click();
  await page.locator('#realContinue').click();
  await expect(page.locator('#testOptions .option-btn').first()).toBeVisible();
}

/* Answers the question on screen: tries the options in order until the right one. Returns the
   text of each wrong try and the text of the right one. */
async function solveQuestion(page) {
  const wrong = [];
  const feedback = page.locator('#feedback');
  for (let i = 0; i < 4; i++) {
    await page.locator('#testOptions .option-btn:not([disabled])').first().click();
    await expect(feedback).toHaveClass(/encourage|success/);
    const text = (await feedback.textContent()) || '';
    if ((await feedback.getAttribute('class')).includes('success')) return { wrong, right: text };
    wrong.push(text);
  }
  throw new Error('no right option in four tries');
}

/* Goes on to the next question, once the right one is answered. */
async function nextQuestion(page) {
  await page.locator('#btnNext').click();
}

test.describe('probability: the explanation, the real-life examples and the test', () => {
  /* The checks read the Spanish copy, the source language: the locale is set as the
     suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  test('the landing card has no «Demo» badge', async ({ page }) => {
    await page.goto('./');
    const card = page.locator('a.card[href="tools/probability/"]');
    await expect(card).toHaveCount(1);
    await expect(card.locator('.demo-badge')).toHaveCount(0);
  });

  test('the explanation has six slides and then the real-life examples', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/probability/');
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-label', '1 de 6');
    await openExamples(page);
    expect(errors).toEqual([]);
  });

  test('the die shows its dots: the face of the example has four', async ({ page }) => {
    await openExamples(page);
    const face = page.locator('.pr-die.is-mark');
    await expect(face).toHaveCount(1);
    await expect(face.locator('.pr-pips i.on')).toHaveCount(4);
  });

  test('the coin has two sides: the example marks one of them', async ({ page }) => {
    await openExamples(page);
    await page.locator('#realNext').click();
    await expect(page.getByRole('progressbar')).toHaveAttribute('aria-label', '2 de 3');
    await expect(page.locator('.pr-coin')).toHaveCount(2);
    await expect(page.locator('.pr-coin.is-mark')).toHaveCount(1);
  });

  test('the wheel has four gifts and spins to one of them, with no legend under it', async ({ page }) => {
    const errors = watchErrors(page);
    await openExamples(page);
    await page.locator('#realNext').click();
    await page.locator('#realNext').click();
    await expect(page.locator('.pr-spin-label')).toHaveCount(4);
    await expect(page.locator('.pr-legend-list')).toHaveCount(0);
    await page.locator('.pr-spin-btn').click();
    await expect(page.locator('.pr-spin-result')).toHaveText(/^Te ha tocado: .+\.$/, { timeout: 8000 });
    expect(errors).toEqual([]);
  });

  test('the test has ten questions, and the progress bar counts them', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    await expect(page.locator('#progressText')).toHaveText('1 / 10');
    await solveQuestion(page);
    await nextQuestion(page);
    await expect(page.locator('#progressText')).toHaveText('2 / 10');
    expect(errors).toEqual([]);
  });

  test('the test draws the bag only, with no colour legend', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    await expect(page.locator('#testVisual .pr-ball').first()).toBeVisible();
    await expect(page.locator('.pr-legend-list')).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('a wrong pick shows the hint, and no «No» anywhere', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    let wrong = [];
    for (let q = 0; q < 10 && wrong.length === 0; q++) {
      ({ wrong } = await solveQuestion(page));
      if (wrong.length === 0) await nextQuestion(page);
    }
    expect(wrong.length, 'a wrong try in the first questions').toBeGreaterThan(0);
    for (const text of wrong) {
      expect(text).toMatch(/Cuenta otra vez/);
      expect(text).not.toMatch(/\bNo\b/);
    }
    expect(errors).toEqual([]);
  });

  test('a right pick counts the balls and the fraction, unsimplified, and the others hide', async ({ page }) => {
    const errors = watchErrors(page);
    await openTest(page);
    for (let q = 0; q < 3; q++) {
      const { right } = await solveQuestion(page);
      const match = right.match(RIGHT);
      if (match) {
        const [, count, total, numerator, denominator] = match;
        expect(numerator).toBe(count);
        expect(denominator).toBe(total);
      } else {
        expect(right.match(RIGHT_NONE) || right.match(RIGHT_ALL), `a right answer in the expected form: ${right}`).toBeTruthy();
      }
      expect(right).not.toMatch(/\bSí\b|lo mismo/);
      await expect(page.locator('#testOptions .option-btn:visible')).toHaveCount(1);
      await nextQuestion(page);
    }
    expect(errors).toEqual([]);
  });

  test('English: the hint keeps the same rules, with no «No»', async ({ context, page }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'en'); } catch (e) { /* private window */ }
    });
    const errors = watchErrors(page);
    await page.goto('tools/probability/');
    await page.locator('#introContinue').click();
    await page.locator('#realNext').click();
    await page.locator('#realNext').click();
    await page.locator('#realContinue').click();
    let wrong = [];
    for (let q = 0; q < 10 && wrong.length === 0; q++) {
      ({ wrong } = await solveQuestion(page));
      if (wrong.length === 0) await nextQuestion(page);
    }
    expect(wrong.length, 'a wrong try in the first questions').toBeGreaterThan(0);
    for (const text of wrong) {
      expect(text).toMatch(/Count again/);
      expect(text).not.toMatch(/\bNo\b/);
    }
    expect(errors).toEqual([]);
  });
});
