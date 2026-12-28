'use strict';

/* Lets a browser test wait on the clock of the page and not on the real one.

   A test that answers a round waits for the timers of the page hundreds of times. With the clock
   of the page installed, that wait is a jump: every timer due in those milliseconds runs, in its
   order, and no real time goes by. What the page does is the same.

   The clock belongs to the context, and a jump runs in every page of it: use one page per context. */

/* What the browser may reuse between two loads of the same page in one context. The files of the app
   do not change while a test runs. */
const CACHE_CONTROL = 'max-age=3600';

/* Call it before the first page of the context opens. */
async function installClock(context) {
  /* The real frames are kept: the layout, a resize and the drawing happen on them. */
  await context.addInitScript(() => {
    const real = window.requestAnimationFrame.bind(window);
    Object.defineProperty(window, '__realFrame', { value: real });
  });
  await context.clock.install();
}

/* Runs the timers of the next milliseconds. */
function advance(page, ms) {
  return page.clock.runFor(ms);
}

/* Runs the timers of the next milliseconds and leaves the screen still: the animations that end are
   taken to their end, and two real frames go by, so a resize has reached the page. */
async function settle(page, ms) {
  await advance(page, ms);
  await page.evaluate(async () => {
    const frame = () => new Promise(done => (window.__realFrame || window.requestAnimationFrame)(done));
    await frame();
    document.getAnimations().forEach(animation => {
      const end = animation.effect && animation.effect.getComputedTiming().endTime;
      if (Number.isFinite(end)) animation.finish();
    });
    await frame();
  });
}

module.exports = { CACHE_CONTROL, installClock, advance, settle };
