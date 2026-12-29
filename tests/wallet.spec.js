// tests/wallet.spec.js — the browser check of El Monedero: a menu of six activities on the
// three-stage flow. Five are the flow's test of ten questions; «Paga justo» is the page's own
// practice.
//
// It checks what a person does: every quiz plays a whole round with its counter, «Paga justo» pays
// every product of its level and ends, each round is counted for its own activity, the change shows as money after
// «¿Con qué pago?», and progress saved before keeps its level.
//
// Run with: npx playwright test tests/wallet.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

const URL = '/tools/wallet/';
/* The activities by their place in the menu. */
const MENU = ['count', 'pay', 'payWith', 'change', 'piggyBank', 'rounding'];
const QUIZZES = MENU.filter((id) => id !== 'pay');

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

async function open(page, saved) {
  await page.addInitScript((progress) => {
    localStorage.setItem('calculia:locale', 'es');
    if (progress && !localStorage.getItem('calculia:wallet')) {
      localStorage.setItem('calculia:wallet', JSON.stringify(progress));
    }
  }, saved || null);
  await page.goto(URL);
  await expect(page.locator('#screenMenu .btn-activity')).toHaveCount(MENU.length);
}

const pick = (page, id) => page.locator('#screenMenu .btn-activity').nth(MENU.indexOf(id)).click();
const progress = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('calculia:wallet') || '{}'));

/* Plays the test from the question on screen to the achievement screen, trying the options in
   turn. Returns the counter of each question as it came up. Runs in the page, so a round of ten
   does not cost a hundred round trips. */
function playTest(page) {
  return page.evaluate(async () => {
    const $ = (selector) => document.querySelector(selector);
    const all = (selector) => [...document.querySelectorAll(selector)];
    const visible = (el) => !!el && el.offsetParent !== null;
    const pause = () => new Promise((done) => setTimeout(done, 0));
    const counters = [];
    for (let q = 0; q < 40 && visible($('#screenTest')); q += 1) {
      counters.push($('#progressText').textContent);
      for (let guard = 0; guard < 8 && !visible($('#btnNext')); guard += 1) {
        const option = all('#testOptions .option-btn').find((button) => !button.disabled);
        if (!option) break;
        option.click();
        await pause();
        const gotIt = all('.btn-got-it').find(visible);
        if (gotIt) gotIt.click();
        await pause();
      }
      if (!visible($('#btnNext'))) return counters.concat('stuck');
      $('#btnNext').click();
      await pause();
    }
    return counters;
  });
}

const FIRST_ROUND = Array.from({ length: 10 }, (_, i) => (i + 1) + ' / 10');

for (const id of QUIZZES) {
  test('wallet, ' + id + ': a round of ten questions, counted for this activity', async ({ page }) => {
    const errors = watchErrors(page);
    await open(page);
    await pick(page, id);
    await expect(page.locator('#testPrompt')).toBeVisible();

    const counters = await playTest(page);
    // The round, and then the «repaso» of the questions missed in it.
    expect(counters.slice(0, 10)).toEqual(FIRST_ROUND);
    expect(counters).not.toContain('stuck');
    await expect(page.getByRole('button', { name: /A por más/ }).first()).toBeVisible();

    const saved = await progress(page);
    expect(saved.completedRounds).toBe(1);
    expect(saved.roundsByActivity).toEqual({ [id]: 1 });
    expect(saved.stars).toBeGreaterThanOrEqual(10);
    expect(errors).toEqual([]);
  });
}

test('wallet, pay: every product of the level paid with its exact price, and the round ends', async ({ page }) => {
  const errors = watchErrors(page);
  await open(page);
  await pick(page, 'pay');
  await expect(page.locator('#screenPayGame')).toBeVisible();

  // The first level has nine products: the round is all of them.
  for (let n = 1; n <= 9; n += 1) {
    await expect(page.locator('#progressText')).toHaveText(n + ' / 9');
    await page.evaluate(() => {
      const cents = (text) => Math.round(Number(text.replace(/[^\d,.]/g, '').replace(',', '.')) * 100);
      // The first level pays with coins and notes of whole euros: the largest one that fits, again.
      let left = cents(document.querySelector('#priceText').textContent.split(':').pop());
      const money = [...document.querySelectorAll('#money .money')];
      const value = (button) => Number(button.textContent.replace(' €', '')) * 100;
      while (left > 0) {
        const coin = money.find((button) => value(button) <= left);
        coin.click();
        left -= value(coin);
      }
      document.querySelector('#btnCheck').click();
    });
    await expect(page.locator('#btnNextPay')).toBeVisible();
    await page.locator('#btnNextPay').click();
  }

  await expect(page.getByRole('button', { name: /A por más/ }).first()).toBeVisible();
  const saved = await progress(page);
  expect(saved).toMatchObject({ stars: 9, completedRounds: 1, roundsByActivity: { pay: 1 } });
  expect(errors).toEqual([]);
});

test('wallet, what do I pay with: once solved, the change shows as money', async ({ page }) => {
  await open(page);
  await pick(page, 'payWith');
  await expect(page.locator('#testVisual')).toBeHidden();
  // Each option is money, and is named by it.
  await expect(page.locator('#testOptions .option-btn .money[role="img"][aria-label]')).toHaveCount(3);

  const options = page.locator('#testOptions .option-btn');
  for (let i = 0; i < 3; i += 1) {
    await options.nth(i).click();
    const gotIt = page.getByRole('button', { name: 'Entendido' });
    if (await gotIt.count()) await gotIt.first().click();
    if (await page.locator('#btnNext').isVisible()) break;
  }
  await expect(page.locator('#testVisual .money-table .money').first()).toBeVisible();
  await expect(page.locator('#explanation')).toContainText('Te devuelven');
});

test('wallet: progress saved before keeps its level in every activity', async ({ page }) => {
  await open(page, { stars: 4, completedRounds: 2 });
  await pick(page, 'rounding');
  // Answering saves the progress: the old rounds are now those of each activity.
  await playTest(page);
  const saved = await progress(page);
  expect(saved.completedRounds).toBe(3);
  expect(saved.roundsByActivity).toEqual({ count: 2, pay: 2, payWith: 2, change: 2, piggyBank: 2, rounding: 3 });
});
