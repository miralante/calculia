'use strict';

/* Browser test for the two typing practices of tools/quantities: "Leer números"
   (the number is shown in digits, the person writes it in words) and "Escribir
   números" (the number is only spoken, the person writes it in words). Drives the
   real page with Chromium through Playwright. The points game is covered by
   quantities-points-test.js.
   Run with: npm run test:quantities-words */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const PAGE = '/tools/quantities/index.html';
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
const WIDTHS = [320, 375, 768, 1280];
/* DATA.wordDigits in tools/quantities/data.js: 4 to 9 digits, one item each. */
const ITEMS = 6;
const LOCALE_CLOCK = { es: 'es-ES', en: 'en-US' };
const NAMES = {
  es: { read: 'Leer números', write: 'Escribir números' },
  en: { read: 'Read numbers', write: 'Write numbers' },
};

function startServer() {
  const server = http.createServer((request, response) => {
    const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = path.join(ROOT, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, { 'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function openQuantities(browser, base, locale) {
  const context = await browser.newContext({ locale: LOCALE_CLOCK[locale] });
  await context.addInitScript(lang => {
    try { localStorage.setItem('calculia:locale', lang); } catch (e) { /* private window */ }
  }, locale);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + PAGE);
  await page.waitForSelector('#practiceGrid button');
  return { context, page, errors };
}

/* The words of a number, as the page itself spells them. */
function wordsOf(page, n, locale) {
  return page.evaluate(([value, lang]) =>
    App.QuantitiesWords.readNumber(value, lang), [n, locale]);
}

/* One item of a typing practice: a wrong try shows the words of the number, the
   person presses «Entendido», then writes those words and checks. Returns the
   words shown and the number shown in digits ('' when only spoken). */
async function answerItem(page, locale) {
  await page.waitForSelector('#answerInput:not(.hidden)');
  const shown = await page.locator('#numberShown').isVisible()
    ? (await page.textContent('#numberShown')).replace(/\D/g, '') : '';
  await page.locator('#answerInput').fill('zzz');
  await page.locator('#checkAnswer').click();
  await page.waitForSelector('#feedback .solution-words');
  const words = (await page.textContent('#feedback .solution-words')).trim();
  await page.locator('#feedback .btn-got-it').click();
  await page.locator('#answerInput').fill(words);
  await page.locator('#checkAnswer').click();
  await page.waitForSelector('#nextTask:not(.hidden)');
  return { words, shown, locale };
}

async function playRound(page, locale, practice) {
  await page.locator('#practiceGrid button', { hasText: NAMES[locale][practice] }).click();
  const items = [];
  for (let i = 0; i < ITEMS; i++) {
    items.push(await answerItem(page, locale));
    await page.locator('#nextTask').click();
  }
  return items;
}

/* The read practice: the digits on screen spell the words that are shown. */
async function testReadShowsNumbersAndWordsAgree(browser, base) {
  for (const locale of ['es', 'en']) {
    const { context, page, errors } = await openQuantities(browser, base, locale);
    try {
      const items = await playRound(page, locale, 'read');
      assert.equal(items.length, ITEMS, `${locale}: a read round has ${ITEMS} numbers`);
      for (const [i, item] of items.entries()) {
        const n = Number(item.shown);
        assert.ok(item.shown.length >= 4, `${locale} read ${i + 1}: shows at least 4 digits`);
        const expected = await wordsOf(page, n, locale);
        assert.equal(item.words, expected, `${locale} read ${i + 1}: ${item.shown} is written "${expected}"`);
      }
      assert.deepEqual(errors, [], `${locale}: no page errors in the read practice`);
    } finally {
      await context.close();
    }
  }
}

/* The write practice: nothing is shown, the number is only spoken, and the
   words that the page gives for it are accepted when typed. */
async function testWriteTypesTheSpokenNumber(browser, base) {
  for (const locale of ['es', 'en']) {
    const { context, page, errors } = await openQuantities(browser, base, locale);
    try {
      await page.locator('#practiceGrid button', { hasText: NAMES[locale].write }).click();
      await page.waitForSelector('#answerInput:not(.hidden)');
      assert.equal(await page.locator('#numberShown').isVisible(), false,
        `${locale}: the write practice shows no digits`);
      assert.equal(await page.locator('#listenBtn').isVisible(), true, `${locale}: the number can be heard`);
      await page.locator('#answerInput').fill('zzz');
      await page.locator('#checkAnswer').click();
      await page.waitForSelector('#feedback .solution-words');
      const words = (await page.textContent('#feedback .solution-words')).trim();
      assert.ok(words.length > 0, `${locale}: a wrong try shows the words of the number`);
      assert.ok(/\s/.test(words) || locale === 'es', `${locale}: the words are a phrase, got "${words}"`);
      await page.locator('#feedback .btn-got-it').click();
      await page.locator('#answerInput').fill(words);
      await page.locator('#checkAnswer').click();
      await page.waitForSelector('#nextTask:not(.hidden)');
      assert.deepEqual(errors, [], `${locale}: no page errors in the write practice`);
    } finally {
      await context.close();
    }
  }
}

/* A full write round, then the celebration; the stars are kept after a reload. */
async function testFullWriteRoundGivesStars(browser, base) {
  const { context, page, errors } = await openQuantities(browser, base, 'es');
  try {
    /* Every first try is wrong on purpose, so the misses come back as a
       reinforcement mini-round after the six numbers: keep answering until the
       celebration shows. Each right answer gives one star, first try or not. */
    await page.locator('#practiceGrid button', { hasText: NAMES.es.write }).click();
    let answered = 0;
    for (let i = 0; i < 30; i++) {
      if (await page.locator('#app-celebration:not(.hidden)').count()) break;
      await answerItem(page, 'es');
      answered += 1;
      await page.locator('#nextTask').click();
    }
    await page.waitForSelector('#app-celebration:not(.hidden)');
    assert.ok(answered >= ITEMS, `a write round has at least ${ITEMS} numbers, got ${answered}`);
    assert.equal(await page.textContent('#stars'), `${answered} ⭐`, 'one star per right answer');
    await page.reload();
    await page.waitForSelector('#practiceGrid button');
    assert.equal(await page.textContent('#stars'), `${answered} ⭐`, 'the stars are still there after a reload');
    assert.deepEqual(errors, [], 'no page errors in a full write round');
  } finally {
    await context.close();
  }
}

/* The menu offers the three practices, the two typing ones among them. */
async function testMenuOffersBothTypingPractices(browser, base) {
  for (const locale of ['es', 'en']) {
    const { context, page } = await openQuantities(browser, base, locale);
    try {
      const names = await page.$$eval('#practiceGrid .btn-activity span:nth-child(2)', els => els.map(e => e.textContent.trim()));
      assert.ok(names.includes(NAMES[locale].read), `${locale}: the menu offers "${NAMES[locale].read}"`);
      assert.ok(names.includes(NAMES[locale].write), `${locale}: the menu offers "${NAMES[locale].write}"`);
    } finally {
      await context.close();
    }
  }
}

async function testNoHorizontalScrollOnAnyWidth(browser, base) {
  const { context, page, errors } = await openQuantities(browser, base, 'es');
  try {
    await page.locator('#practiceGrid button', { hasText: NAMES.es.read }).click();
    await page.waitForSelector('#answerInput:not(.hidden)');
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() =>
        document.documentElement.scrollWidth - document.documentElement.clientWidth);
      assert.ok(overflow <= 0, `at ${width}px the page scrolls sideways by ${overflow}px`);
    }
    assert.deepEqual(errors, [], 'no page errors while resizing');
  } finally {
    await context.close();
  }
}

const TESTS = [
  ['the menu offers the read and write practices, in both languages', testMenuOffersBothTypingPractices],
  ['read: the digits shown are written in words exactly as the page spells them', testReadShowsNumbersAndWordsAgree],
  ['write: nothing is shown, the spoken number is typed and accepted', testWriteTypesTheSpokenNumber],
  ['a full write round gives one star per number, kept after a reload', testFullWriteRoundGivesStars],
  ['no sideways scroll at 320, 375, 768 or 1280 px', testNoHorizontalScrollOnAnyWidth],
];

async function main() {
  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await chromium.launch();
  let failed = 0;
  try {
    for (const [name, run] of TESTS) {
      try {
        await run(browser, base);
        console.log(`ok   ${name}`);
      } catch (error) {
        failed += 1;
        console.log(`FAIL ${name}\n     ${error.message.split('\n').join('\n     ')}`);
      }
    }
  } finally {
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
  console.log(`\n${TESTS.length - failed} of ${TESTS.length} passed`);
  if (failed > 0) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
