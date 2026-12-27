// tests/parity-group.spec.js — the sets game of Pares e impares (tools/parity-group-basic and
// tools/parity-group-big): the progress bar counts the ten rounds of a session; a round that is
// done starts the next one by itself; the tenth round ends on the achievement screen.
//
// Run with: npx playwright test tests/parity-group.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

const PAGES = ['tools/parity-group-basic/', 'tools/parity-group-big/'];

/* The next round comes by itself 1.6 s after the last number. The limit is far above that because a
   loaded computer delays the page's timers; a round that never comes still fails. */
const ROUND_TIMEOUT = 20000;

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Places every number of the round on its set: each tile is tapped, then its set. */
async function placeRound(page) {
  for (let guard = 0; guard < 20; guard++) {
    const tiles = page.locator('#agrupaTray .order-tile');
    if ((await tiles.count()) === 0) return;
    const value = Number(await tiles.first().getAttribute('data-value'));
    await tiles.first().click();
    await page.locator(`.parity-venn[data-group="${value % 2 === 0 ? 'even' : 'odd'}"]`).click();
  }
  throw new Error('the round did not finish');
}

test.describe('parity: the sets game runs ten rounds with a progress bar', () => {
  /* The checks read the Spanish copy, the source language: the locale is set as the
     suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  for (const url of PAGES) {
    test(`${url}: a session starts at round 1 of 10, and a done round starts the next one`, async ({ page }) => {
      const errors = watchErrors(page);
      await page.goto(url);
      await expect(page.locator('#progressBar')).toBeVisible();
      await expect(page.locator('#progressText')).toHaveText('1 / 10');
      await expect(page.locator('#agrupaTray .order-tile')).toHaveCount(8);
      await placeRound(page);
      await expect(page.locator('#progressText')).toHaveText('2 / 10', { timeout: ROUND_TIMEOUT });
      await expect(page.locator('#agrupaTray .order-tile')).toHaveCount(8);
      expect(errors).toEqual([]);
    });

    test(`${url}: the tenth round ends on the achievement screen`, async ({ page }) => {
      test.setTimeout(240000);
      const errors = watchErrors(page);
      await page.goto(url);
      for (let round = 1; round <= 9; round++) {
        await expect(page.locator('#progressText')).toHaveText(`${round} / 10`, { timeout: ROUND_TIMEOUT });
        await placeRound(page);
      }
      await expect(page.locator('#progressText')).toHaveText('10 / 10', { timeout: ROUND_TIMEOUT });
      await placeRound(page);
      await expect(page.getByRole('button', { name: 'A por más' })).toBeVisible({ timeout: ROUND_TIMEOUT });
      expect(errors).toEqual([]);
    });
  }
});
