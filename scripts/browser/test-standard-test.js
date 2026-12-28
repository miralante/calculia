'use strict';

/* Browser test of the standard test (doc/es/diseno.md §14, technical §2.2.1): every page on the
   standard (activity-flow-options.js, no test of its own) plays two rounds, and each round must:
     - have ten questions («1 / 10» ... «10 / 10»), the size of a test (perRound);
     - not repeat the same question sequence in the second round: the numbers and the questions
       come out at random, so two rounds of ten differ.
   Options are shuffled by the engine at each paint (App.shuffle.options), so they are not
   measured here; keepOrder is not used by any page (checked statically in scripts/checks/test-standard.js).
   Pages that are only a practice (ownTest, the game in #screenGame) have no test and are skipped.
   Run with: node scripts/browser/test-standard-test.js
   It serves the static files itself, like parity-split-test.js. */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
const { CACHE_CONTROL, installClock, advance } = require('./page-clock.js');

const ROOT = path.resolve(__dirname, '..', '..');
const PER_ROUND = 10;
const PAGES_AT_ONCE = 4;
/* Of the ten questions of a round, at least this many must change their numbers in the next one. */
const MIN_CHANGED = 5;
const ENGINE = /activity-flow-options\.js/;
const OWN_TEST = /algebra-activity\.js|calendar-activity\.js|charts-activity\.js|fractions-activity\.js|geometry-activity\.js|measures-activity\.js|mental-math-activity\.js|money-activity\.js|numbers-activity\.js/;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
};

/* The pages on the standard test: they load the engine and nothing of their own. */
function standardSlugs() {
  const toolsDir = path.join(ROOT, 'tools');
  return fs.readdirSync(toolsDir).sort().filter(slug => {
    const file = path.join(toolsDir, slug, 'index.html');
    if (!fs.existsSync(file)) return false;
    const src = fs.readFileSync(file, 'utf8');
    return ENGINE.test(src) && !OWN_TEST.test(src) && !/id="screenTest"/.test(src);
  });
}

function startServer() {
  const server = http.createServer((request, response) => {
    const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = path.join(ROOT, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath);
    if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
      response.writeHead(404);
      response.end();
      return;
    }
    response.writeHead(200, {
      'Content-Type': MIME_TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': CACHE_CONTROL,
    });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

/* Clicks the first visible, enabled button of the list; false when none is.
   Continue buttons come before «next» ones, so a slide set is left once it is read. */
async function clickFirst(page, selectors) {
  for (const selector of selectors) {
    const el = page.locator(selector).first();
    if (await el.isVisible().catch(() => false) && await el.isEnabled().catch(() => false)) {
      await el.click();
      return true;
    }
  }
  return false;
}

/* From the page load to the first question: the menu pick (if any), the slides, the examples. */
async function reachTest(page, entry = 0) {
  for (let step = 0; step < 60; step++) {
    if (await page.locator('#screenTest').isVisible().catch(() => false)) return 'test';
    if (await page.locator('#screenGame').isVisible().catch(() => false)) return 'practice';
    /* An entry with no questions (a theory card) ends at once on the achievement. */
    if (await page.getByRole('button', { name: /A por m[áa]s/i }).first().isVisible().catch(() => false)) return 'theory';
    if (await page.locator('#screenMenu').isVisible().catch(() => false)) {
      const picks = page.locator('#screenMenu .btn-activity');
      if (!await picks.nth(entry).isVisible().catch(() => false)) return 'stuck';
      await picks.nth(entry).click();
      await advance(page, 150);
      continue;
    }
    const moved = await clickFirst(page, ['#introContinue', '#realContinue', '#reminderNext', '#realNext', '#introNext']);
    if (!moved) return 'stuck';
    await advance(page, 150);
  }
  return 'stuck';
}

/* The number of questions of the round, from the «n / N» text of the bar. */
async function roundSize(page) {
  const text = (await page.locator('#progressText').textContent().catch(() => '')) || '';
  const match = text.match(/(\d+)\s*\/\s*(\d+)/);
  return match ? Number(match[2]) : 0;
}

/* What the person sees of the question: the prompt, its picture and its options (sorted, so the
   shuffle of the options does not count as a new question). Some questions only change their
   picture, so the prompt alone does not tell them apart. */
function questionOf(page) {
  return page.evaluate(() => {
    const text = id => (document.getElementById(id) || {}).textContent || '';
    const picture = (document.getElementById('testVisual') || {}).innerHTML || '';
    const options = [...document.querySelectorAll('#testOptions button')]
      .map(b => (b.getAttribute('aria-label') || '') + ' ' + b.textContent.trim()).sort().join('|');
    return text('testPrompt').trim() + '\n' + picture + '\n' + options;
  });
}

/* Plays one round, answering each question with its options in order until the next question
   (or the achievement) comes. Returns the prompts of the round, or a reason it could not play. */
async function playRound(page) {
  const prompts = [];
  /* A page without slides (slideProgress: false) has no bar by design. There the question itself
     tells that the round moved on, and the round size is the number of different questions seen
     until the achievement (a «repaso» only repeats them). */
  const hasBar = await page.locator('#progressText').count() > 0;
  const size = await roundSize(page);
  if (hasBar && !size) return { error: 'the bar does not show the round size' };
  const position = () => hasBar ? page.locator('#progressText').textContent() : questionOf(page);
  /* The round ends on the achievement. A missed question comes back in a «repaso» mini-round
     (reinforce), so the driver goes on until the achievement; only the first «size» questions
     are the round's own and are compared. */
  for (let q = 0; q < 80; q++) {
    if (await page.getByRole('button', { name: /A por m[áa]s/i }).first().isVisible().catch(() => false)) break;
    const signature = await questionOf(page);
    if (hasBar ? prompts.length < size : !prompts.includes(signature)) prompts.push(signature);
    const before = await position();
    let advanced = false;
    /* Wrong options lock, the right one leads on: the loop tries the enabled options in turn,
       presses «next» when it shows, and stops when the bar moves on (or the round ends).
       «tries» counts only the option clicks, so the «Entendido» presses do not skip an option. */
    let tries = 0;
    let typedDone = false;
    for (let attempt = 0; attempt < 24 && !advanced; attempt++) {
      /* A typed question: the driver reads its answer (data-answer, set for the test driver only)
         and types it. Without it the question cannot be answered here. */
      if (await page.locator('#testInputRow').isVisible().catch(() => false)) {
        const answer = await page.locator('#testInput').getAttribute('data-answer');
        if (answer === null) return { typed: true, error: 'no data-answer on question ' + (q + 1) };
        if (!typedDone) {
          await page.locator('#testInput').fill(answer);
          await page.locator('#testCheck').click();
          typedDone = true;
        }
      } else {
        typedDone = false;
      }
      /* A wrong answer locks the options until the person taps «Entendido» (.btn-got-it). */
      const got = page.locator('.btn-got-it').first();
      if (await got.isVisible().catch(() => false)) {
        await got.click();
        await advance(page, 100);
        continue;
      }
      if (await page.locator('#btnNext').isVisible().catch(() => false)) {
        await page.locator('#btnNext').click();
      } else {
        const options = page.locator('#testOptions button:not([disabled])');
        const count = await options.count();
        if (count > 0) {
          await options.nth(tries % count).click();
          tries += 1;
        }
      }
      /* The bar moves at once or after the feedback: poll for it before deciding. */
      for (let poll = 0; poll < 15 && !advanced; poll++) {
        await advance(page, 100);
        const now = await position();
        /* The last question ends the round on the achievement, and the bar keeps its text. */
        advanced = now !== before || await page.getByRole('button', { name: /A por m[áa]s/i }).first().isVisible().catch(() => false);
        if (!advanced && await page.locator('#btnNext, .btn-got-it').first().isVisible().catch(() => false)) break;
      }
    }
    if (!advanced) return { error: 'the question ' + (q + 1) + ' did not close' };
  }
  return { prompts };
}

/* After the round: the achievement, and «A por más» starts the next round. */
async function nextRound(page) {
  const more = page.getByRole('button', { name: /A por m[áa]s/i }).first();
  /* The achievement comes a moment after the last answer. */
  if (!await more.waitFor({ state: 'visible', timeout: 4000 }).then(() => true, () => false)) return false;
  await more.click();
  await advance(page, 200);
  return true;
}

async function checkPage(browser, base, slug) {
  const context = await browser.newContext({ locale: 'es-ES' });
  await context.addInitScript(() => {
    try {
      localStorage.setItem('calculia:locale', 'es');
      /* Lets the engine show the answer of a typed question to this driver only. */
      localStorage.setItem('calculia:test-driver', '1');
    } catch (e) { /* private window */ }
  });
  await installClock(context);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    /* A page with a menu has several entries: the first one with questions is the test. */
    await page.goto(base + '/tools/' + slug + '/index.html');
    const entries = Math.max(1, await page.locator('#screenMenu .btn-activity').count());
    let entry = -1;
    const outcomes = [];
    for (let i = 0; i < entries && entry < 0; i++) {
      if (i > 0) await page.goto(base + '/tools/' + slug + '/index.html');
      const outcome = await reachTest(page, i);
      outcomes.push(outcome);
      if (outcome === 'test') entry = i;
    }
    if (entry < 0) {
      if (outcomes.includes('practice')) return { slug, status: 'skip', note: 'a practice, no test' };
      return { slug, status: 'fail', note: 'no entry reaches a test (' + outcomes.join(', ') + ')' };
    }

    const first = await playRound(page);
    if (first.typed) return { slug, status: 'skip', note: 'typed answers: not automated yet' };
    if (first.error) return { slug, status: 'fail', note: first.error };
    if (first.prompts.length !== PER_ROUND) {
      return { slug, status: 'fail', note: 'round of ' + first.prompts.length + ' questions, expected ' + PER_ROUND };
    }
    if (!await nextRound(page)) return { slug, status: 'fail', note: 'no «A por más» after the round' };
    /* «A por más» leaves the activity for its hub (the page does not start the next round on its
       own), so the driver opens the activity again: the slides and the examples come back. */
    await page.goto(base + '/tools/' + slug + '/index.html');
    const again = await reachTest(page, entry);
    if (again !== 'test') return { slug, status: 'fail', note: 'after «A por más» the test did not come back (' + again + ')' };
    const second = await playRound(page);
    if (second.typed) return { slug, status: 'skip', note: 'typed answers: not automated yet' };
    if (second.error) return { slug, status: 'fail', note: 'second round: ' + second.error };
    if (second.prompts.length !== PER_ROUND) {
      return { slug, status: 'fail', note: 'second round of ' + second.prompts.length + ' questions' };
    }
    /* The data is random: the numbers of a question change from one round to the next. Compared by
       the numbers of each prompt (or the whole prompt when it has none), at least half must change. */
    const numbersOf = text => (text.match(/\d+/g) || []).join(' ') || text;
    const changed = first.prompts.filter((p, i) => numbersOf(p) !== numbersOf(second.prompts[i])).length;
    if (errors.length) return { slug, status: 'fail', note: 'page error: ' + errors[0] };
    if (changed < MIN_CHANGED) {
      return { slug, status: 'fail', note: 'only ' + changed + ' of ' + PER_ROUND + ' questions change their numbers between rounds (at least ' + MIN_CHANGED + ')' };
    }
    return { slug, status: 'ok', note: changed + ' of ' + PER_ROUND + ' questions change between rounds' };
  } finally {
    await context.close();
  }
}

async function main() {
  const server = await startServer();
  const base = 'http://127.0.0.1:' + server.address().port;
  /* No sound: a missing audio device can bring the test browser down. */
  const launch = () => chromium.launch({ args: ['--mute-audio'] });
  /* A crashed browser may never answer to close(). */
  const close = browser => Promise.race([browser.close().catch(() => {}), new Promise(done => setTimeout(done, 5000))]);
  const failures = [];
  /* SLUGS=a,b runs only those pages (for a fix in progress); the whole standard otherwise. */
  const only = process.env.SLUGS ? process.env.SLUGS.split(',') : null;
  const queue = standardSlugs().filter(s => !only || only.includes(s));

  /* The pages are independent: each worker has its own browser and takes the next page. */
  async function worker() {
    let browser = await launch();
    while (queue.length) {
      const slug = queue.shift();
      let result;
      /* A browser that crashes says nothing about the page: try it again in a new one, twice at
         most. A check that fails is never repeated. */
      for (let attempt = 0; attempt < 3; attempt++) {
        let crashed = false;
        result = await checkPage(browser, base, slug).catch(error => {
          crashed = /crashed|has been closed/i.test(error.message);
          return { slug, status: 'fail', note: error.message };
        });
        if (!crashed) break;
        console.log('retry ' + slug + ': the test browser crashed (' + result.note.split('\n')[0] + ')');
        await close(browser);
        browser = await launch();
      }
      console.log(result.status.padEnd(5) + ' ' + slug + ': ' + result.note);
      if (result.status === 'fail') failures.push(slug);
    }
    await close(browser);
  }
  try {
    await Promise.all(Array.from({ length: PAGES_AT_ONCE }, worker));
  } finally {
    server.close();
  }
  assert.deepEqual(failures, [], 'pages that do not meet the standard test');
  console.log('standard test: all pages on the standard meet it');
}

/* Exits by itself: a crashed browser can leave a handle open. */
main().then(() => process.exit(0), error => {
  console.error(error.message);
  process.exit(1);
});
