// tests/venn.spec.js — the browser check of Diagramas de Ben (tools/venn).
//
// It checks what a reader does: the landing card has no «Demo» badge; the
// explanation draws the two circles with eight objects; the tap slides take the
// right objects and explain each tap; the game draws a round of eight objects, a
// wrong region is explained and the object stays, and a round with every object
// placed gives a star and the next round.
//
// Run with: npx playwright test tests/venn.spec.js
'use strict';

const { test, expect } = require('./playwright.js');

const REGIONS = ['a', 'ab', 'b', 'out'];

/* Fails the test on any console error or uncaught exception of the page. */
function watchErrors(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  return errors;
}

/* Opens the explanation on the slide of one tap mode: 'union', 'inter' or 'outside'.
   The slides are sets, union, inter, outside, in that order. */
async function openMode(page, mode) {
  await page.goto('tools/venn/');
  const slide = page.locator(`.vn-pick[data-mode="${mode}"]`);
  for (let i = 0; i < 4; i++) {
    if (await slide.isVisible()) return slide;
    await page.locator('#introNext').click();
  }
  await expect(slide).toBeVisible();
  return slide;
}

/* Opens the game: the explanation's start button, after its last slide. */
async function openPractice(page) {
  await page.goto('tools/venn/');
  for (let i = 0; i < 10; i++) {
    if (await page.locator('#screenGame').isVisible()) return;
    const start = page.locator('button:visible').filter({ hasText: /practicar|Empezar|Jugar/ });
    if (await start.count()) await start.first().click();
    else await page.locator('#introNext').click();
  }
  await expect(page.locator('#screenGame')).toBeVisible();
}

/* Places the object in hand: tries the regions in turn until the right one.
   Returns the text of each wrong try. */
async function placeCurrent(page) {
  const msg = page.locator('#vnMsg');
  const wrong = [];
  for (const region of REGIONS) {
    await page.locator(`#vnRegions [data-region="${region}"]`).click();
    const cls = (await msg.getAttribute('class')) || '';
    if (cls.includes('success')) return wrong;
    wrong.push((await msg.textContent()) || '');
  }
  throw new Error('no region was right for the object in hand');
}

test.describe('venn: the explanation, the taps and the game', () => {
  /* The checks read the Spanish copy, the source language: the locale is set as the
     suite stores it, so the browser's own language does not decide it. */
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      try { localStorage.setItem('calculia:locale', 'es'); } catch (e) { /* private window */ }
    });
  });

  test('the landing card has no «Demo» badge', async ({ page }) => {
    await page.goto('./');
    const card = page.locator('a.card[href="tools/venn/"]');
    await expect(card).toHaveCount(1);
    await expect(card.locator('.demo-badge')).toHaveCount(0);
  });

  test('the first slide draws two circles with the eight objects', async ({ page }) => {
    const errors = watchErrors(page);
    await page.goto('tools/venn/');
    await expect(page.locator('.vn-sketch .vn-circle')).toHaveCount(2);
    await expect(page.locator('.vn-sketch .vn-num')).toHaveCount(8);
    await expect(page.locator('.vn-sketch .vn-tag')).toHaveText(['Fruta', 'Rojo']);
    expect(errors).toEqual([]);
  });

  test('the union slide asks for six objects, the intersection for two', async ({ page }) => {
    await openMode(page, 'union');
    await expect(page.locator('.vn-pick[data-mode="union"] .vn-count')).toHaveText('Has encontrado 0 de 6.');
    await openMode(page, 'inter');
    await expect(page.locator('.vn-pick[data-mode="inter"] .vn-count')).toHaveText('Has encontrado 0 de 2.');
  });

  test('a wrong tap is encouraged with its reason, a right one is praised', async ({ page }) => {
    const errors = watchErrors(page);
    const slide = await openMode(page, 'inter');
    const msg = slide.locator('.vn-msg');

    await slide.locator('.vn-cell[data-id="banana"]').click();
    await expect(msg).toHaveClass(/encourage/);
    await expect(msg).toContainText('No está en los dos círculos.');
    await expect(msg).toContainText('El plátano es una fruta y no tiene color rojo.');

    await slide.locator('.vn-cell[data-id="apple"]').click();
    await expect(msg).toHaveClass(/success/);
    await expect(msg).toContainText('Está en los dos círculos.');
    await expect(slide.locator('.vn-count')).toHaveText('Has encontrado 1 de 2.');

    await slide.locator('.vn-cell[data-id="strawberry"]').click();
    await expect(slide.locator('.vn-count')).toHaveText('Has encontrado 2 de 2.');
    await expect(msg).toContainText('Las has encontrado todas.');
    expect(errors).toEqual([]);
  });

  test('a round of the game places eight objects, then gives the next round', async ({ page }) => {
    const errors = watchErrors(page);
    await openPractice(page);

    await expect(page.locator('#vnDiagram .vn-num')).toHaveCount(0);
    for (let placed = 0; placed < 8; placed++) {
      await expect(page.locator('#vnNumber .vn-name')).toHaveText(/^(La|El) /);
      await expect(page.locator('#vnNumber .vn-emoji svg')).toHaveCount(1);
      await placeCurrent(page);
      /* A right answer draws the picture in the diagram, in its spot. */
      await expect(page.locator('#vnDiagram .vn-num')).toHaveCount(placed + 1);
    }

    await expect(page.locator('#vnMsg')).toContainText('Las 8 cosas están en su sitio.');
    await expect(page.locator('#vnNext')).toBeVisible();
    await expect(page.locator('#vnRegions [data-region]').first()).toBeDisabled();
    await page.locator('#vnNext').click();
    await expect(page.locator('#vnNext')).toBeHidden();
    await expect(page.locator('#vnRegions [data-region]').first()).toBeEnabled();
    expect(errors).toEqual([]);
  });

  test('a wrong region is explained, and the object stays in hand', async ({ page }) => {
    const errors = watchErrors(page);
    await openPractice(page);
    const msg = page.locator('#vnMsg');
    let explained = 0;

    for (let object = 0; object < 8 && explained === 0; object++) {
      const name = await page.locator('#vnNumber .vn-name').textContent();
      for (const region of REGIONS) {
        await page.locator(`#vnRegions [data-region="${region}"]`).click();
        const cls = (await msg.getAttribute('class')) || '';
        if (cls.includes('encourage')) {
          await expect(msg).toContainText('No va en «');
          await expect(msg).toContainText(name);
          await expect(page.locator('#vnNumber .vn-name')).toHaveText(name);
          explained += 1;
          break;
        }
        if (cls.includes('success')) break;
      }
    }
    expect(explained, 'a wrong try was explained in the round').toBe(1);
    expect(errors).toEqual([]);
  });
});
