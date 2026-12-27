'use strict';

/* Browser test of the questions of every activity on the standard test (activity-flow-options.js), family pages
   included. The page builds its own rounds, as the engine does, for each menu entry and each level:
     - a round has ten questions;
     - a question with options has at least two, exactly one of them correct, and no two alike;
     - every option has a name for a screen reader: its aria, or a text in its html;
     - no text of the question says «undefined», «null» or «NaN»;
     - every text it asks for exists: a missing one shows its key («q.join.prompt»);
     - every option of the config is documented in the header of activity-flow.js or of its mode: a key
       that is not there does nothing (a typing mistake, or an option that was removed).
   Then the first question is painted, and no label on the page may say so either.
   Run with: node scripts/browser/question-data-test.js   (SLUGS=a,b runs only those pages) */

const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');
const { startServer } = require('../dev/serve.js');

const ROOT = path.resolve(__dirname, '..', '..');
const PAGES_AT_ONCE = 4;
const ROUNDS = 4;
/* Runs before the page: keeps the config the page gives to the flow, so the test can ask it for rounds. */
function keepConfig() {
  document.addEventListener('load', (event) => {
    if (!/\/activity-flow\.js$/.test(event.target.src || '')) return;
    const setup = App.activityFlow.setup;
    App.activityFlow.setup = (config) => { window.flowConfig = config; return setup(config); };
  }, true);
}

/* The options the engine documents: the first word of the lines of the headers with a name and its meaning. */
function documentedKeys() {
  const keys = new Set();
  for (const name of ['activity-flow.js', 'activity-flow-options.js', 'activity-flow-gallery.js']) {
    const text = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'engine', name), 'utf8');
    for (const m of text.slice(0, text.indexOf('*/')).matchAll(/^ {5}(\w+) {1,}\S/gm)) keys.add(m[1]);
  }
  return [...keys];
}
const DOCUMENTED = documentedKeys();

function slugs() {
  const only = process.env.SLUGS ? process.env.SLUGS.split(',') : null;
  return fs.readdirSync(path.join(ROOT, 'tools')).sort().filter((slug) => {
    const file = path.join(ROOT, 'tools', slug, 'index.html');
    return fs.existsSync(file) && (!only || only.includes(slug)) &&
      /activity-flow-options\.js/.test(fs.readFileSync(file, 'utf8'));
  });
}

/* Runs in the page. */
function inspect({ rounds, documented }) {
  const config = window.flowConfig;
  const problems = new Set();
  let questions = 0;
  if (!config) return { questions, problems: [] };
  Object.keys(config).filter((key) => !documented.includes(key)).forEach((key) => problems.add('unknown option of setup: ' + key));
  if (config.test === 'gallery') return { questions, problems: [...problems] };
  const bad = /\b(undefined|null|NaN)\b/;
  /* The name a screen reader gives: the text that is not hidden from it. */
  const nameOf = (option) => {
    if (option.aria) return String(option.aria);
    const box = document.createElement('div');
    box.innerHTML = option.html;
    box.querySelectorAll('[aria-hidden="true"]').forEach((node) => node.remove());
    return [box.textContent, ...[...box.querySelectorAll('[aria-label], img[alt]')]
      .map((node) => node.getAttribute('aria-label') || node.alt)].join(' ').trim();
  };
  const inspectView = (where, view) => {
    ['prompt', 'legend', 'explanation', 'visualAria'].forEach((key) => {
      if (typeof view[key] === 'string' && bad.test(view[key])) problems.add(where + ': ' + key + ' says «' + view[key] + '»');
    });
    if (view.input) {
      if (typeof view.input.answer !== 'number' || isNaN(view.input.answer)) problems.add(where + ': typed question without a number');
      return;
    }
    const options = view.options || [];
    const right = options.filter((option) => option.correct).length;
    if (options.length < 2) problems.add(where + ': ' + options.length + ' option(s)');
    if (right !== 1) problems.add(where + ': ' + right + ' correct options in «' + view.prompt + '»');
    if (new Set(options.map((option) => option.html)).size !== options.length) problems.add(where + ': two equal options in «' + view.prompt + '»');
    options.forEach((option) => {
      const name = nameOf(option);
      if (!name) problems.add(where + ': an option has no name: ' + option.html.slice(0, 80));
      else if (bad.test(name)) problems.add(where + ': an option is named «' + name + '»');
    });
  };
  /* True when the page's own practice leaves this level to the rounds of questions. */
  const declines = (entry, level) => {
    try {
      return config.ownTest({ current: Object.assign({}, entry, { levels: [level] }), progress: { roundsByActivity: {} } }) === false;
    } catch (error) { return false; }
  };
  const entries = [];
  (config.activities && config.activities.length ? config.activities : [null]).forEach((entry) => {
    if (entry && entry.open) return;
    entries.push(entry);
  });
  entries.forEach((entry) => {
    /* An entry with its own practice has no round (unless its practice can decline the level). */
    if ((entry && entry.ownTest) || (config.ownTest && !config.ownTestMayDecline)) return;
    const levels = entry && entry.levels ? entry.levels : [null];
    levels.forEach((level, l) => {
      if (config.ownTestMayDecline && !declines(entry, level)) return;
      const where = (entry && entry.id ? entry.id : config.toolId) + ' level ' + (l + 1);
      for (let r = 0; r < rounds; r += 1) {
        try {
          App.utils.drawRoundReset();
          const types = config.buildRound(entry || config, level);
          if (types.length !== 10) problems.add(where + ': round of ' + types.length);
          types.forEach((type, i) => {
            const question = config.makeQuestion(type, i, entry || config);
            questions += 1;
            inspectView(where, question);
          });
        } catch (error) { problems.add(where + ': ' + error.message); return; }
      }
    });
  });
  return { questions, problems: [...problems] };
}

/* From the load to the first question, or to the first screen without a way on. */
async function openFirstQuestion(page) {
  await page.evaluate(async () => {
    /* The buttons of a screen move under it a moment after it shows (suite-chrome.js). */
    const settle = () => new Promise((done) => requestAnimationFrame(() => setTimeout(done, 0)));
    const visible = (el) => el && el.offsetParent !== null && !el.disabled;
    for (let step = 0; step < 40; step += 1) {
      if (visible(document.querySelector('#testOptions button'))) return;
      const next = ['#screenMenu .btn-activity', '#introContinue', '#realContinue', '#reminderNext']
        .map((selector) => document.querySelector(selector)).find(visible);
      if (!next) return;
      next.click();
      await settle();
    }
  });
}

async function checkPage(browser, base, slug, locale) {
  const context = await browser.newContext({ serviceWorkers: 'block' });
  try {
    await context.addInitScript((value) => localStorage.setItem('calculia:locale', value), locale);
    await context.addInitScript(keepConfig);
    const page = await context.newPage();
    const missing = new Set();
    page.on('console', (message) => {
      const found = /\[i18n\] missing key: (\S+)/.exec(message.text());
      if (found) missing.add(found[1]);
    });
    await page.goto(base + '/tools/' + slug + '/', { waitUntil: 'domcontentloaded' });
    const result = await page.evaluate(inspect, { rounds: ROUNDS, documented: DOCUMENTED });
    await openFirstQuestion(page);
    const labels = await page.evaluate(() => [...document.querySelectorAll('[aria-label]')]
      .map((el) => el.getAttribute('aria-label')).filter((label) => /\b(undefined|null|NaN)\b/.test(label)));
    if (labels.length) result.problems.push('the page shows ' + labels.length + ' label(s) «' + labels[0] + '»');
    if (missing.size) result.problems.push('missing texts: ' + [...missing].join(', '));
    return result;
  } finally {
    await context.close();
  }
}

async function main() {
  const server = await startServer(0);
  const base = 'http://127.0.0.1:' + server.address().port;
  const queue = slugs().flatMap((slug) => [[slug, 'es'], [slug, 'en']]);
  const pages = queue.length;
  let questions = 0;
  let failures = 0;
  await Promise.all(Array.from({ length: PAGES_AT_ONCE }, async () => {
    const browser = await chromium.launch({ args: ['--mute-audio'] });
    for (let job = queue.shift(); job; job = queue.shift()) {
      const [slug, locale] = job;
      const result = await checkPage(browser, base, slug, locale);
      questions += result.questions;
      if (!result.problems.length) continue;
      failures += 1;
      console.log('fail ' + slug + ' (' + locale + ')\n  ' + result.problems.slice(0, 6).join('\n  '));
    }
    await browser.close();
  }));
  server.close();
  console.log(questions + ' questions of ' + pages + ' pages read, ' + failures + ' pages with a problem');
  if (failures) process.exitCode = 1;
}

main().catch((error) => { console.error(error); process.exit(1); });
