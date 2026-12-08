/* Probe: does the Roman numeral of the introduction carousel keep its size?
   Run:
     PLAYWRIGHT_MODULE_PATH=<npm root -g> node scripts/browser/probe-roman-simbolo.js

   Why this probe exists. The carousel card (.carousel-display) is shared by
   every activity and it sizes the BOX, not what is inside it: the size of
   the visual belongs to the activity, either to the shared .carousel-figure
   class or to a class of its own. When the Roman numerals painted their
   symbol straight into the card, the symbol inherited the body size and
   came out at 20px in a 160px box — the letters were unreadable, and every
   check still passed (check.js asserts structure, not layout, and the
   smoke crawl counts interactions, not sizes).

   So this probe measures the computed font-size of the symbol, and fails
   when it drops below the size of a letter of body text. It walks the
   whole carousel: a symbol painted well in one slide and lost in another
   is the same bug in a different place.

   The probe must fail when the bug is there: it was written against the
   broken version first (it reported 20px), and it fails again if the
   symbol is painted straight into the card without a size class. */
'use strict';

const path = require('node:path');
const { startServer } = require('../dev/serve');
const { chromium } = require(process.env.PLAYWRIGHT_MODULE_PATH || 'playwright');

const ROOT = path.resolve(__dirname, '..', '..');
const PAGE = '/tools/roman-numerals/';

/* The symbol must be clearly bigger than the text of the page. The body
   text of the app is 20px; the symbol of the carousel is 56px. */
const MIN_PX = 32;

(async () => {
  const server = await startServer(0, ROOT);
  const port = server.address().port;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await page.goto('http://127.0.0.1:' + port + PAGE, { waitUntil: 'networkidle' });
  await page.waitForSelector('#carouselDisplay span');

  /* The symbol is measured by the first span inside the card, whether it
     comes wrapped in the shared .carousel-figure class or not: what
     matters is the size the person sees, not how the markup is built.
     Every letter is measured too: a two-letter number must read as one
     number, so its letters must be side by side. The card is a column
     of flex, and a letter painted straight into it lands UNDER the
     previous one: the letters stack and "IV" reads as a vertical list. */
  const read = () => page.evaluate(() => {
    const display = document.querySelector('#carouselDisplay');
    const symbol = display.querySelector('span');
    const letters = Array.from(display.querySelectorAll('span')).filter((s) => /letter-/.test(s.className));
    return {
      text: symbol ? symbol.textContent : null,
      size: symbol ? parseFloat(getComputedStyle(symbol).fontSize) : 0,
      letters: letters.map((l) => {
        const r = l.getBoundingClientRect();
        return { t: l.textContent, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      })
    };
  });

  /* The body text, for the comparison that says what "big enough" means. */
  const bodyPx = await page.evaluate(() =>
    parseFloat(getComputedStyle(document.querySelector('.instruction') || document.body).fontSize));

  const slides = [];
  for (let i = 0; i < 7; i++) {
    slides.push(await read());
    if (i < 6) {
      await page.click('#carouselNext');
      await page.waitForTimeout(120);
    }
  }

  await browser.close();
  server.close();

  console.log('texto de la pagina: ' + bodyPx + 'px; el símbolo debe medir al menos ' + MIN_PX + 'px');
  let bad = 0;
  slides.forEach((s) => {
    const ok = s.size >= MIN_PX;
    /* Two letters side by side: same line, and the second one to the right. */
    let stacked = false;
    if (s.letters.length > 1) {
      const [a, b] = s.letters;
      stacked = a.y !== b.y || b.x <= a.x;
    }
    if (!ok || stacked) bad++;
    const why = !ok ? 'sin tamaño' : (stacked ? 'apiladas en vertical' : '');
    console.log((ok && !stacked ? '  ok  ' : '  ✗   ') + (s.text || '?') + ': ' + s.size + 'px' + (why ? ' — ' + why : ''));
  });

  if (bad) {
    console.error('✗ ' + bad + ' símbolo(s) del carrusel sin tamaño: se están pintando sin la clase que lo hace grande.');
    process.exit(1);
  }
  console.log('✓ los ' + slides.length + ' símbolos del carrusel se leen a tamaño (' + slides[0].size + 'px)');
})().catch((e) => { console.error(e); process.exit(1); });
