'use strict';

/* Browser test for tools/parity-learn ("Conoce los pares e impares"). Drives the real page with
   Chromium through Playwright: walks the explanation (0 to 9, each with its
   parity word), the five real-life examples and the reminder, answers a full
   test round of ten questions, and checks the layout at phone and desktop widths.
   Run with: npm run test:parity-ui
   This is the only browser check of the activity: it runs against the same
   static files the page serves, with no preview server. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const PAGE = '/tools/parity-learn/index.html';
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};
const WIDTHS = [320, 375, 768, 1280];
/* DATA.blocks in tools/parity-learn/data.js: 4 dots + 3 numbers + 3 big = 10 questions. */
const QUESTIONS = 10;
/* Explanation slides 0 to 9 (SEQ_MAX), then one closing slide with no copy. */
const SEQ_MAX = 9;
const REAL_TITLES = {
  es: ['Zapatos', 'Una zapatilla', 'Media docena', 'Triciclo', 'Trébol'],
  en: ['Shoes', 'One slipper', 'Half a dozen', 'Tricycle', 'Clover'],
};
const WORDS = {
  es: { even: 'Par', odd: 'Impar', evenWord: /\bpar\b/, oddWord: /\bimpar\b/ },
  en: { even: 'Even', odd: 'Odd', evenWord: /\beven\b/i, oddWord: /\bodd\b/i },
};
const LOCALE_CLOCK = { es: 'es-ES', en: 'en-US' };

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

/* A fresh browser context in one language, stored the way the suite stores it. */
async function openActivity(browser, base, locale) {
  const context = await browser.newContext({ locale: LOCALE_CLOCK[locale] });
  await context.addInitScript(lang => {
    try { localStorage.setItem('calculia:locale', lang); } catch (e) { /* private window */ }
  }, locale);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base + PAGE);
  /* One activity, no menu: the page opens on its explanation. */
  await page.waitForSelector('#introNext', { state: 'visible' });
  return { context, page, errors };
}

/* Explanation: each slide 0 to 9 shows its number and its parity word; the last
   slide has no copy. */
async function checkExplanation(browser, base, locale) {
  const w = WORDS[locale];
  const { context, page, errors } = await openActivity(browser, base, locale);
  try {
    for (let n = 0; n <= SEQ_MAX; n++) {
      assert.equal(await page.textContent('#introTitle'), String(n), `${locale}: slide ${n} shows its number`);
      const word = n % 2 === 0 ? w.even : w.odd;
      assert.equal(await page.textContent('#introText'), word, `${locale}: slide ${n} says ${word}`);
      await page.locator('#introNext').click();
    }
    assert.deepEqual(errors, [], `${locale}: no page errors walking the explanation`);
  } finally {
    await context.close();
  }
}

async function testExplanationInSpanish(browser, base) {
  await checkExplanation(browser, base, 'es');
}

async function testExplanationInEnglish(browser, base) {
  await checkExplanation(browser, base, 'en');
}

/* The last real-life card shows «Empezar a practicar» (#realContinue), not «→». */
async function goThroughRealLife(page, count) {
  for (let i = 0; i < count - 1; i++) await page.locator('#realNext').click();
  await page.locator('#realContinue').click();
}

/* Real-life examples: five cards, each named and drawn. */
async function testRealLifeExamples(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    for (let i = 0; i < SEQ_MAX + 1; i++) await page.locator('#introNext').click();
    await page.locator('#introContinue').click();
    await page.waitForSelector('#realNext', { state: 'visible' });
    for (let i = 0; i < REAL_TITLES.es.length; i++) {
      const screen = await page.textContent('#learnReal');
      assert.ok(screen.includes(REAL_TITLES.es[i]), `real-life card ${i + 1} names "${REAL_TITLES.es[i]}"`);
      const drawing = await page.locator('#realVisual').innerHTML();
      assert.ok(drawing.trim().length > 0, `real-life card ${i + 1} has a drawing`);
      if (i < REAL_TITLES.es.length - 1) await page.locator('#realNext').click();
    }
    assert.deepEqual(errors, [], 'no page errors on the real-life examples');
  } finally {
    await context.close();
  }
}

/* The reminder states the rule with its last digits, then the test starts. */
async function testReminderThenTest(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    for (let i = 0; i < SEQ_MAX + 1; i++) await page.locator('#introNext').click();
    await page.locator('#introContinue').click();
    await goThroughRealLife(page, REAL_TITLES.es.length);
    await page.waitForSelector('#reminderNext', { state: 'visible' });
    assert.equal(await page.textContent('#reminderTitle'), 'Recuerda la regla', 'the reminder is titled "Recuerda la regla"');
    const sets = await page.locator('#reminderBody .parity-set').allTextContents();
    assert.deepEqual(sets.map(text => text.replace(/\D/g, '')), ['02468', '13579'],
      'the reminder shows the even digits and the odd digits');
    await page.locator('#reminderNext').click();
    await page.waitForSelector('#testOptions button', { state: 'visible' });
    assert.deepEqual(errors, [], 'no page errors on the reminder and the test start');
  } finally {
    await context.close();
  }
}

/* Answers one question: clicks options until the right one; an Entendido after
   each wrong one brings them back. Returns the number of wrong tries. */
async function solveQuestion(page) {
  let wrong = 0;
  for (let attempt = 0; attempt < 3; attempt++) {
    await page.locator('#testOptions button:not([disabled])').first().click();
    if (await page.locator('#testOptions button.correct').count()) return wrong;
    wrong += 1;
    await page.locator('#explanationWrap button').first().click();
  }
  throw new Error('the question was not solved in three tries');
}

/* After the round, the questions with a wrong try come back once (App.reinforce). Answers them
   until the celebration shows. */
async function finishReplay(page) {
  for (let i = 0; i <= QUESTIONS; i++) {
    await page.locator('#app-celebration:visible, #testOptions button:visible').first().waitFor();
    if (await page.locator('#app-celebration:visible').count()) return;
    await solveQuestion(page);
    await page.locator('#btnNext').click();
  }
  throw new Error('the replay of the missed questions does not end');
}

/* A full round: ten questions, one star per right answer, the explanation names
   the parity of the number asked, and the round ends with the celebration. */
async function testFullRoundGivesAStarPerAnswer(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    for (let i = 0; i < SEQ_MAX + 1; i++) await page.locator('#introNext').click();
    await page.locator('#introContinue').click();
    await goThroughRealLife(page, REAL_TITLES.es.length);
    await page.locator('#reminderNext').click();
    for (let q = 0; q < QUESTIONS; q++) {
      await page.waitForSelector('#testOptions button', { state: 'visible' });
      const prompt = await page.textContent('#testPrompt');
      const n = Number(prompt.match(/\d[\d.]*/)[0].replace(/\./g, ''));
      await solveQuestion(page);
      const explanation = await page.textContent('#explanation');
      const w = WORDS.es;
      if (n % 2 === 0) assert.ok(w.evenWord.test(explanation) && !w.oddWord.test(explanation),
        `question ${q + 1}: ${n} is explained as par, got "${explanation}"`);
      else assert.ok(w.oddWord.test(explanation), `question ${q + 1}: ${n} is explained as impar, got "${explanation}"`);
      await page.locator('#btnNext').click();
    }
    assert.equal(await page.textContent('#stars'), `${QUESTIONS} ⭐`, 'one star per right answer');
    await finishReplay(page);
    const stars = await page.textContent('#stars');
    await page.reload();
    await page.waitForSelector('#introNext', { state: 'visible' });
    assert.equal(await page.textContent('#stars'), stars, 'the stars are still there after a reload');
    assert.deepEqual(errors, [], 'no page errors during a full round');
  } finally {
    await context.close();
  }
}

/* A wrong answer is not punished: it gives no star and shows the hint. */
async function testWrongAnswerIsNotPunished(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'en');
  try {
    for (let i = 0; i < SEQ_MAX + 1; i++) await page.locator('#introNext').click();
    await page.locator('#introContinue').click();
    await goThroughRealLife(page, REAL_TITLES.en.length);
    await page.locator('#reminderNext').click();
    await page.waitForSelector('#testOptions button', { state: 'visible' });
    await page.locator('#testOptions button:not([disabled])').first().click();
    const right = await page.locator('#testOptions button.correct').count();
    const stars = await page.textContent('#stars');
    if (right) {
      assert.equal(stars, '1 ⭐', 'a right first answer gives one star');
    } else {
      assert.equal(stars, '0 ⭐', 'a wrong answer gives no star');
      assert.equal(await page.locator('#explanationWrap').isVisible(), true, 'the hint is shown');
    }
    assert.deepEqual(errors, [], 'no page errors on a first answer');
  } finally {
    await context.close();
  }
}

/* The tip of a wrong answer follows the number of digits of the number asked:
   a number with two digits or more gets the shortcut ("look at the last digit");
   a one-digit number does not, because it is its own last digit. */
async function testLastDigitTipOnMultiDigitNumbers(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
    for (let i = 0; i < SEQ_MAX + 1; i++) await page.locator('#introNext').click();
    await page.locator('#introContinue').click();
    await goThroughRealLife(page, REAL_TITLES.es.length);
    await page.locator('#reminderNext').click();
    let multi = 0;
    let single = 0;
    for (let q = 0; q < QUESTIONS; q++) {
      await page.waitForSelector('#testOptions button', { state: 'visible' });
      const prompt = await page.textContent('#testPrompt');
      const n = Number(prompt.match(/\d[\d.]*/)[0].replace(/\./g, ''));
      /* The wrong option on purpose: the tip of the question shows with the first miss. */
      const labels = await page.$$eval('#testOptions button', els => els.map(el => el.textContent.trim()));
      const wrong = n % 2 === 0 ? 'Impar' : 'Par';
      const wrongIndex = labels.indexOf(wrong);
      assert.ok(wrongIndex !== -1, `question ${q + 1}: the option "${wrong}" is on screen`);
      await page.locator('#testOptions button').nth(wrongIndex).click();
      const hint = await page.textContent('#explanation');
      if (n >= 10) {
        assert.ok(hint.includes('Mira la última cifra'),
          `question ${q + 1}: ${n} has more than one digit, so the tip says "Mira la última cifra", got "${hint}"`);
        multi += 1;
      } else {
        assert.ok(!hint.includes('Mira la última cifra'),
          `question ${q + 1}: ${n} has one digit, so the tip does not talk about the last digit, got "${hint}"`);
        single += 1;
      }
      /* «Entendido» brings the options back; then the right answer. */
      await page.locator('#explanationWrap button').first().click();
      const right = n % 2 === 0 ? 'Par' : 'Impar';
      const rightIndex = (await page.$$eval('#testOptions button', els => els.map(el => el.textContent.trim()))).indexOf(right);
      await page.locator('#testOptions button').nth(rightIndex).click();
      await page.locator('#btnNext').click();
    }
    assert.ok(multi > 0, 'the round had at least one number with more than one digit');
    assert.deepEqual(errors, [], 'no page errors while checking the tip of every question');
    console.log(`     (numbers with one digit: ${single}, with more: ${multi})`);
  } finally {
    await context.close();
  }
}

async function testNoHorizontalScrollOnAnyWidth(browser, base) {
  const { context, page, errors } = await openActivity(browser, base, 'es');
  try {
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
  ['explanation names each number 0 to 9 with its parity, in Spanish', testExplanationInSpanish],
  ['explanation names each number 0 to 9 with its parity, in English', testExplanationInEnglish],
  ['real-life examples: five cards, each named and drawn', testRealLifeExamples],
  ['the reminder states the rule, then the test starts', testReminderThenTest],
  ['a full round gives one star per right answer, kept after a reload', testFullRoundGivesAStarPerAnswer],
  ['a wrong answer gives no star and shows the hint', testWrongAnswerIsNotPunished],
  ['a number with more than one digit gets the "look at the last digit" tip', testLastDigitTipOnMultiDigitNumbers],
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
