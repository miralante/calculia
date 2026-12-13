// tests/temperature.spec.js — the browser check of Sube y baja (tools/temperature).
//
// It checks what a reader does: the card of the Números group has no «Demo» badge;
// the menu offers the elevator and the thermometer; the buttons take the marker to
// each order's target and the praise shows; the arrow keys move the marker one step;
// a round of six orders ends on the achievement screen, in both games; and no page
// error appears on the way.
//
// Run with: npx playwright test tests/temperature.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* A number as the game writes it: "+3", "−2" (typographic minus), "0", or "−4 °C".
   The first number of the text is the one read. */
function numberOf(text) {
  const m = /(−|\+|-)?(\d+)/.exec(text || '');
  if (!m) throw new Error(`no number in «${text}»`);
  return (m[1] === '−' || m[1] === '-' ? -1 : 1) * Number(m[2]);
}

/* Plays the order on screen: moves the marker with the buttons, always by the largest
   step that does not pass the target (a step past it would never reach it), until the
   target is reached and the praise shows. */
async function reachTarget(page) {
  const result = page.locator('[data-role="result"]');
  const buttons = page.locator('[data-role="steps"] .step-btn');
  for (let i = 0; i < 200 && !(await result.isVisible()); i++) {
    const now = numberOf(await page.locator('[data-role="value"]').textContent());
    const goal = numberOf(await page.locator('.scale-arrow').getAttribute('aria-label'));
    const gap = goal - now;
    const deltas = [];
    const count = await buttons.count();
    for (let b = 0; b < count; b++) deltas.push(numberOf(await buttons.nth(b).textContent()));
    const fits = deltas.filter(d => Math.sign(d) === Math.sign(gap) && Math.abs(d) <= Math.abs(gap));
    const delta = fits.reduce((best, d) => (Math.abs(d) > Math.abs(best) ? d : best));
    await buttons.nth(deltas.indexOf(delta)).click();
  }
  await expect(result).toBeVisible();
}

test.describe('temperature: Sube y baja, the card, the menu and the two games', () => {
  /* The checks read the Spanish copy, the source language: the locale is set as the
     suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  test('the card in the Números group has no «Demo» badge', async ({ page }) => {
    await page.goto('tools/numbers-group/');
    const card = page.locator('a.btn-activity[href="../temperature/"]');
    await expect(card).toHaveCount(1);
    await expect(card.locator('.demo-badge')).toHaveCount(0);
  });

  test('the menu offers the elevator and the thermometer', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/temperature/');
    await expect(page.locator('[data-stage="elevator"]')).toContainText('Ascensor');
    await expect(page.locator('[data-stage="water"]')).toContainText('Termómetro del agua');
    expect(errors).toEqual([]);
  });

  test('the buttons take the marker to the target, then the praise shows and the next order follows', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/temperature/');
    await page.locator('[data-stage="elevator"]').click();
    await expect(page.locator('[data-role="order-text"]')).toHaveText(/^(Sube|Baja) \d+ /);

    await reachTarget(page);
    await expect(page.locator('[data-role="result-title"]')).toHaveClass(/success/);
    await expect(page.locator('[data-role="next"]')).toHaveText('Sigue así →');

    await page.locator('[data-role="next"]').click();
    await expect(page.locator('[data-role="result"]')).toBeHidden();
    await expect(page.locator('[data-role="order-text"]')).toHaveText(/^(Sube|Baja) \d+ /);
    expect(errors).toEqual([]);
  });

  test('the arrow keys move the marker one step', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/temperature/');
    await page.locator('[data-stage="elevator"]').click();
    const before = numberOf(await page.locator('[data-role="value"]').textContent());
    await page.keyboard.press('ArrowUp');
    const after = numberOf(await page.locator('[data-role="value"]').textContent());
    expect(after).toBe(before + 1);
    expect(errors).toEqual([]);
  });

  test('a round of six orders ends on the achievement screen, in the elevator and in the thermometer', async ({ page }) => {
    const errors = watchErrors(page);
    for (const game of ['elevator', 'water']) {
      await page.goto('tools/temperature/');
      await page.locator(`[data-stage="${game}"]`).click();
      for (let order = 1; order <= 6; order++) {
        await reachTarget(page);
        const label = order < 6 ? 'Sigue así →' : '🏁 Terminar la ronda';
        await expect(page.locator('[data-role="next"]')).toHaveText(label);
        await page.locator('[data-role="next"]').click();
      }
      await expect(page.locator('#app-celebration')).toBeVisible();
      await expect(page.locator('#app-celebration .message')).not.toBeEmpty();
    }
    expect(errors).toEqual([]);
  });
});
