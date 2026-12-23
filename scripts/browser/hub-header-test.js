'use strict';

/* Calculia's own browser test for the subactivities of the group hubs (the suite-wide rule is
   scripts/browser/header-test.js, copied from the suite). It checks the header of every activity
   page, in es and en: the title and its logo, the subtitle and its logo. Each one comes from a card, and scripts/checks/header-model.js says which:
   the landing card for an activity or a hub; the hub's landing card for the title of a subactivity,
   and the subactivity's own card in the hub for its subtitle.

   The test opens each route the cards use (with its ?query or #hash, so a page that has several
   cards is checked for each one) and compares what the header draws with those texts.
   Letters and digits only, in lower case, for the names: an emoji, a symbol or the case do not count.
   Logos are compared as drawn.

   Run with: npm run test:header
   It serves the static files itself, with no preview server (like parity-split-test.js). */

const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { ROOT, cases, letters } = require('../checks/header-model');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const LOCALES = ['es', 'en'];
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2',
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

/* What the header draws: the title and its logo, the subtitle and its logo when it is shown. */
async function renderedHeader(page, base, route) {
  /* Leave the page first: from clock/ to clock/#elapsed only the hash changes, and the browser would not load
     the page again, so the tab would keep the previous header. */
  await page.goto('about:blank');
  await page.goto(base + '/' + route);
  try {
    await page.waitForSelector('[data-suite-activity] h1', { state: 'attached', timeout: 10000 });
  } catch (error) {
    return { missing: true };
  }
  await page.waitForTimeout(150);
  return page.evaluate(() => {
    const activity = document.querySelector('[data-suite-activity]');
    const h1 = activity && activity.querySelector('h1');
    /* The title's logo is the slot the header draws before the h1, or the emoji the h1 text starts with. */
    const slot = activity && activity.querySelector('.suite-chrome-title-icon');
    const leading = h1 ? (h1.textContent.match(/^\s*(\p{Extended_Pictographic}[️⃣‍\p{Extended_Pictographic}]*|[0-9#*]️?⃣)/u) || [])[1] : '';
    const sub = document.querySelector('[data-suite-subtitle]');
    const subShown = sub && !sub.hidden;
    const subText = subShown ? sub.querySelector('.suite-chrome-subtitle-text') : null;
    const subIcon = subShown ? sub.querySelector('.suite-chrome-icon') : null;
    return {
      title: h1 ? h1.textContent : '',
      icon: slot ? slot.textContent.trim() : (leading || '').trim(),
      subtitle: subText ? subText.textContent : '',
      subIcon: subIcon ? subIcon.textContent.trim() : '',
    };
  });
}

/* The problems of one route in one locale. */
function problemsOf(expected, shown) {
  const out = [];
  if (!expected.title) {
    out.push('no expected title (no card names this page)');
    return out;
  }
  if (letters(shown.title) !== letters(expected.title)) {
    out.push(`title "${shown.title.trim()}" should be "${expected.title}"`);
  }
  if (expected.icon && shown.icon !== expected.icon) {
    out.push(`logo "${shown.icon}" should be "${expected.icon}"`);
  }
  if (letters(shown.subtitle) !== letters(expected.subtitle)) {
    out.push(`subtitle "${shown.subtitle.trim()}" should be ${expected.subtitle ? `"${expected.subtitle}"` : 'none'}`);
  }
  if (expected.subIcon && shown.subIcon !== expected.subIcon) {
    out.push(`subtitle logo "${shown.subIcon}" should be "${expected.subIcon}"`);
  }
  return out;
}

(async () => {
  const all = cases();
  const server = await startServer();
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await chromium.launch();
  const failures = [];
  let checked = 0;
  try {
    for (const locale of LOCALES) {
      const context = await browser.newContext({ locale: locale === 'es' ? 'es-ES' : 'en-US' });
      await context.addInitScript((loc) => {
        try { localStorage.setItem('calculia:locale', loc); } catch (e) { /* private window */ }
      }, locale);
      /* Several pages at a time (HEADER_WORKERS, 4 by default), each worker in its own tab. */
      const pending = all.filter(c => c.locale === locale);
      await Promise.all(Array.from({ length: Number(process.env.HEADER_WORKERS || 4) }, async () => {
      const page = await context.newPage();
      for (let item = pending.shift(); item; item = pending.shift()) {
        checked += 1;
        const shown = await renderedHeader(page, base, item.route);
        const problems = shown.missing ? ['no activity header is drawn'] : problemsOf(item, shown);
        if (problems.length) failures.push(`${locale} ${item.route} (${item.role}): ${problems.join('; ')}`);
      }
      }));
      await context.close();
    }
    if (failures.length) {
      failures.forEach(line => console.error('FAIL ' + line));
      console.error(`\n${checked - failures.length} of ${checked} headers are right; ${failures.length} are not`);
      process.exitCode = 1;
    } else {
      console.log(`ok   ${checked} headers (title, logo, subtitle and subtitle logo, in es and en)`);
      console.log(`\n${checked} of ${checked} passed`);
    }
  } catch (error) {
    console.error('FAIL ' + error.message);
    process.exitCode = 1;
  } finally {
    await browser.close();
    server.close();
  }
})();
