'use strict';
/* App-owned checks for the shared UI crawler (scripts/browser/ui-smoke.js, the suite canon in
   apptonomia). This file belongs to calculia: it is not synced, and holds only what calculia does.
   The crawler calls the functions below; see apptonomia/doc for the contract. */
module.exports = function (h) {
  const { APP, NAV_TIMEOUT, assert, path, walk, exerciseActivityApp } = h;
/* Patterns, odd-one-out and stories moved to the activity flow (a flow page has no
   #screenStart, #btnStart or #screenTest), so the generic flow exercise covers them.
   The map stays empty: exerciseSimpleStart() below only runs for a route listed here. */
const SIMPLE_STARTS = {};


/* "Count in groups" has its own screens, so no generic exercise reaches its test: the crawl
   only opened it when its random clicks happened to. This walk always does, and checks that
   the bar and the counter follow the questions. */
async function exerciseGroups(page, baseUrl) {
  await page.goto(baseUrl + '/tools/mental-math-groups/', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
  for (const selector of ['#introNext', '#famousNextBtn', '#referenceNext']) {
    await page.locator(selector).click({ timeout: NAV_TIMEOUT });
  }
  await page.locator('#levelsGrid .btn-activity').first().click({ timeout: NAV_TIMEOUT });
  await page.waitForSelector('#testQuiz:not(.hidden)', { timeout: NAV_TIMEOUT });
  const state = () => page.evaluate(() => ({
    counter: document.querySelector('#groupsProgressText').textContent,
    width: parseFloat(document.querySelector('#progressFill').style.width),
  }));
  const first = await state();
  assert.match(first.counter, /^1 \/ \d+$/, 'groups: the test does not show its first question');
  assert.strictEqual(first.width, 0, 'groups: the bar does not start empty');
  const options = page.locator('#groupsOptions .option-btn');
  for (let i = 0; i < await options.count(); i += 1) {
    if (await page.locator('#groupsNext').isVisible()) break;
    if (await options.nth(i).isEnabled()) await options.nth(i).click({ timeout: NAV_TIMEOUT });
    const ack = page.locator('.btn-got-it:visible');
    if (await ack.count()) await ack.first().click({ timeout: NAV_TIMEOUT });
  }
  await page.locator('#groupsNext').click({ timeout: NAV_TIMEOUT });
  const second = await state();
  assert.match(second.counter, /^2 \/ /, 'groups: the counter does not move to the second question');
  assert.ok(second.width > 0, 'groups: the bar does not move with the questions');
  return 1;
}

async function exerciseSimpleStart(page, baseUrl, route) {
  const path = Object.keys(SIMPLE_STARTS).find(key => route.includes(key));
  if (!path) return 0;
  const { options } = SIMPLE_STARTS[path];
  const name = path.split('/').filter(Boolean).pop();
  let actions = 0;

  await page.goto(baseUrl + path, { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
  await page.waitForSelector('#screenStart:not(.hidden)', { timeout: NAV_TIMEOUT });
  /* A start screen with no button at all looks exactly like a working one
     to anything that only counts clicks. */
  assert.ok(await page.locator('button:visible').count() > 0,
    name + ': the start screen has no button left: there is no way to start');
  assert.equal(await page.locator('#levels').count(), 0,
    name + ': the empty <div id="levels"> that left the activity unreachable is back');
  await page.locator('#btnStart').click();
  await page.waitForSelector('#screenTest:not(.hidden)', { timeout: NAV_TIMEOUT });
  actions += 1;

  let accepted = 0;
  for (let question = 0; question < 3; question += 1) {
    /* The locator does NOT carry :not([disabled]): as soon as an option is wrong
       it is disabled, the list shortens and the indexes shift,
       so a good option may never get clicked. The index has to be stable,
       and whether it is enabled is checked on the element. */
    const items = page.locator(options);
    const total = await items.count();
    if (!total) break;
    for (let i = 0; i < total; i += 1) {
      const item = items.nth(i);
      if (!await item.isVisible().catch(() => false)) continue;
      if (!await item.isEnabled().catch(() => false)) continue;
      await item.click({ force: true });
      await page.waitForTimeout(40);
      actions += 1;
      const classes = (await item.getAttribute('class').catch(() => '')) || '';
      /* Historias places one bullet each time and moves on to the next,
         so getting one right does not end the question. */
      if (classes.includes(SIMPLE_STARTS[path].accepted)) { accepted += 1; continue; }
      const ack = page.locator('#explanationWrap .btn-got-it');
      if (await ack.count() && await ack.first().isVisible().catch(() => false)) {
        await ack.first().click({ force: true });
      }
    }
    const next = page.locator('#btnNext');
    if (!await next.isVisible().catch(() => false)) break;
    await next.click({ force: true });
    actions += 1;
  }
  assert.ok(accepted > 0,
    name + ': enters the test but never completes a question');
  return actions ? 1 : 0;
}


/* Formas opens on a menu of its sheets (the flow setup lists them), so a
   fresh load shows the menu before the introduction. This picks the first
   sheet when the menu is on screen and waits for the introduction. */
async function enterShapesIntro(page) {
  /* The explanation is #learnExplain inside #screenLearn: the stage keeps its own class when the section is
     hidden, so the section is the one to wait for. */
  await page.waitForSelector('#screenLearn:not(.hidden), #activitiesMenu .btn-activity', { timeout: NAV_TIMEOUT });
  const firstSheet = page.locator('#activitiesMenu .btn-activity').first();
  if (await firstSheet.isVisible().catch(() => false)) {
    await firstSheet.click();
  }
  await page.waitForSelector('#screenLearn:not(.hidden) #learnExplain', { timeout: NAV_TIMEOUT });
}

/* Raised when the four test questions show no hint at all (see the check in
   exerciseShapesOnce). It is the only failure that is retried. */
class NoHintSeen extends Error {}


/* A wrong answer shows a hint only when the option clicked first is wrong. The
   options are shuffled, so the first option can be right in all four questions
   (about one run in eighty) and then no hint is ever shown. That is a fact of the
   random round, not a broken hint, so the whole exercise runs again from a fresh
   round. Three tries make a real miss practically impossible. */
async function exerciseShapes(page, baseUrl) {
  for (let attempt = 1; ; attempt += 1) {
    try {
      return await exerciseShapesOnce(page, baseUrl);
    } catch (error) {
      if (!(error instanceof NoHintSeen) || attempt >= 3) throw error;
      process.stdout.write('\n[' + APP + '] Formas: round without hints, retrying (attempt ' + (attempt + 1) + ')');
    }
  }
}


async function exerciseShapesOnce(page, baseUrl) {
  let actions = 0;
  await page.goto(baseUrl + '/');
  await page.evaluate(() => localStorage.removeItem('calculia:shapes'));
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'es'));
  await page.reload();
  const publicCard = page.locator('a[href="tools/shapes/"]');
  assert.ok(await publicCard.isVisible().catch(() => false),
    'Formas does not appear on the public home page');
  assert.ok((await publicCard.innerText()).includes('Formas'),
    'The public card does not show the Spanish name');
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'en'));
  await page.reload();
  assert.ok(await publicCard.isVisible().catch(() => false),
    'Shapes does not appear on the public home page in English');
  assert.ok((await publicCard.innerText()).includes('Shapes'),
    'The public card does not show the English name');
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'es'));
  await page.reload();
  await publicCard.click();
  await page.waitForURL('**/tools/shapes/', { timeout: NAV_TIMEOUT });
  await enterShapesIntro(page);
  actions += 1;

  const introCards = page.locator('#introVisual .shape-compare-item');
  assert.equal(await introCards.count(), 2,
    'The first slide does not visually compare a flat shape and a solid');
  assert.deepEqual(await introCards.locator('h2').allInnerTexts(),
    ['Forma plana', 'Cuerpo'],
    'The first slide does not present the two concepts clearly');
  assert.ok((await introCards.nth(0).innerText()).includes('dibujo') &&
    (await introCards.nth(1).innerText()).includes('pelota'),
  'The opening explanation does not use visual examples and everyday words');
  assert.equal(await introCards.locator('.intro-side-mark, .intro-corner-mark').count(), 0,
    'The first slide shows the side and corner marks too early');
  assert.ok(await page.locator('#introTitle').isHidden(),
    'The first slide shows a duplicated explanation');
  await page.locator('#introNext').click();
  const partCards = page.locator('#introVisual .shape-part-item');
  /* The three concepts, in the order they are built: the side, the
     vertex where two sides meet, and the perimeter, which is the way round
     all of them. "Esquina" is the everyday word and "vértice" the geometry one:
     both are presented, because the child hears one in the street and
     needs the other in the test. */
  assert.deepEqual(await partCards.locator('h2').allInnerTexts(),
    ['Lado', 'Vértice', 'Perímetro'],
  'The second slide does not present side, vertex and perimeter');
  assert.ok((await partCards.nth(0).innerText()).includes('línea recta') &&
    (await partCards.nth(1).innerText()).includes('juntan dos lados') &&
    (await partCards.nth(1).innerText()).includes('esquina'),
  'The second slide does not explain side, vertex and perimeter');
  /* The perimeter is explained as the outline ("contorno") of the shape, or as going
     round it ("dar la vuelta"): the copy was shortened, and the concept is the same. */
  assert.match((await partCards.nth(2).innerText()).toLowerCase(),
    /dar la vuelta|contorno/,
  'The perimeter definition does not explain that it is going round the edge');
  assert.ok(await partCards.nth(0).locator('.intro-side-mark').count() &&
    await partCards.nth(1).locator('.intro-corner-mark').count() &&
    await partCards.nth(2).locator('.intro-perimeter-mark').count(),
  'The explanation of side, vertex and perimeter has no visual marks');
  /* The perimeter rests on the other two, so it does not run in parallel:
     it takes the whole row below. Without this the third card falls into the
     second column and leaves a gap beside it. */
  const perimeterBox = await partCards.nth(2).boundingBox();
  const sideBox = await partCards.nth(0).boundingBox();
  assert.ok(perimeterBox.width > sideBox.width + 10,
    'The perimeter card does not take the whole row of the concepts slide');
  assert.ok(perimeterBox.y > sideBox.y,
    'The perimeter card is not below side and vertex');
  /* The perimeter stroke marks the whole path, not a single side:
     the three sides of the triangle must appear in the drawing. */
  const perimeterDash = await partCards.nth(2).locator('.intro-perimeter-mark')
    .getAttribute('points');
  assert.equal(perimeterDash.trim().split(/\s+/).length, 3,
    'The perimeter mark does not trace the whole triangle');

  /* The remaining concepts go on two more slides, and each has its own
     way of teaching the concept in the drawing. Without this, adding a
     concept to the carousel could go unchecked or be left out of the
     slide it belongs to. */
  await page.locator('#introNext').click();
  const insideCards = page.locator('#introVisual .shape-part-item');
  assert.deepEqual(await insideCards.locator('h2').allInnerTexts(),
    ['Área', 'Volumen'],
  'The third slide does not present area and volume');
  assert.match((await insideCards.nth(0).innerText()).toLowerCase(), /todo lo de dentro/,
    'The area definition does not say it is the inside part');
  assert.match((await insideCards.nth(1).innerText()).toLowerCase(), /llenar/,
    'The volume definition does not say it is the space inside');
  /* Area is taught by hatching the interior clipped by the outline, and the
     volume with the whole box in dashes and the solid inside it. */
  assert.equal(await insideCards.nth(0).locator('clipPath polygon').count(), 1,
    'The area hatching is no longer clipped by the shape');
  assert.equal(await insideCards.nth(0).locator('.area-hatch line').count() > 3, true,
    'Area is no longer taught with hatching inside');
  assert.equal(await insideCards.nth(1).locator('.intro-space-mark').count(), 1,
    'Volume no longer shows the space inside the solid');

  await page.locator('#introNext').click();
  const sameCards = page.locator('#introVisual .shape-part-item');
  assert.deepEqual(await sameCards.locator('h2').allInnerTexts(),
    ['Simetría', 'Semejanza'],
  'The fourth slide does not present symmetry and similarity');
  assert.match((await sameCards.nth(0).innerText()).toLowerCase(), /dos mitades/,
    'The symmetry definition does not say they are two equal halves');
  assert.match((await sameCards.nth(1).innerText()).toLowerCase(), /misma forma a otro tamaño/,
    'The similarity definition does not say it is the same shape at another size');
  assert.equal(await sameCards.nth(0).locator('.intro-axis-mark').count(), 1,
    'Symmetry is not taught with a fold line');
  assert.equal(await sameCards.nth(1).locator('svg polygon').count(), 2,
    'Similarity does not show the same shape at two different sizes');
  await page.locator('#introNext').click();
  /* First, area as little squares counted inside the figure. */
  const countCards = page.locator('#introVisual .shape-part-item');
  assert.deepEqual(await countCards.locator('h2').allInnerTexts(),
    ['Cuadrado', 'Rectángulo', 'Triángulo'],
  'The counting-squares slide does not present square, rectangle and triangle');
  /* The triangle is half the square cut by its diagonal: the copy says the two halves make a whole. */
  assert.match(await countCards.nth(2).innerText(), /mitad del cuadrado|medios/,
    'The triangle does not say it covers half the square');
  await page.locator('#introNext').click();
  /* Areas by formula: each figure carries the words of its formula, and the
     triangle, which is half a rectangle, goes below the other two. */
  const formulaCards = page.locator('#introVisual .shape-part-item');
  assert.deepEqual(await formulaCards.locator('h2').allInnerTexts(),
    ['Cuadrado', 'Rectángulo', 'Triángulo'],
  'The area-by-formula slide does not present square, rectangle and triangle');
  assert.match(await formulaCards.nth(2).innerText(), /÷ 2/,
    'The triangle area does not say it is divided by 2');
  await page.locator('#introNext').click();
  /* Triangles, first by their sides and then by their angles. */
  const sideCards = page.locator('#introVisual .shape-part-item');
  assert.deepEqual(await sideCards.locator('h2').allInnerTexts(),
    ['Equilátero', 'Isósceles', 'Escaleno'],
  'The triangles-by-sides slide is incomplete');
  await page.locator('#introNext').click();
  const angleCards = page.locator('#introVisual .shape-part-item');
  assert.deepEqual(await angleCards.locator('h2').allInnerTexts(),
    ['Rectángulo', 'Acutángulo', 'Obtusángulo'],
  'The triangles-by-angles slide is incomplete');
  await page.locator('#introNext').click();

  const galleryNames = [];
  const galleryCount = await page.evaluate(() => window.DATA.gallery.length);
  for (let i = 0; i < galleryCount; i += 1) {
    galleryNames.push(await page.locator('#introVisual').getAttribute('aria-label'));
    assert.ok((await page.locator('#introTitle').innerText()).trim(),
      'A shape explanation is missing from the gallery');
    assert.equal(await page.locator('#introTitle').evaluate(node =>
      getComputedStyle(node).textTransform), 'capitalize',
    'The shape name does not stand out with an initial capital');
    assert.equal(await page.locator('#introTitle').evaluate(node => node.textContent.trim()),
      galleryNames[galleryNames.length - 1],
      'The gallery adds details about sides, corners or faces instead of presenting the shape');
    const galleryItem = await page.evaluate(index => window.DATA.gallery[index], i);
    const galleryShapeId = galleryItem.id;
    /* The gallery only says the name: sides, vertices and faces are taught in
       the concept slides and asked in the test, so listing them here
       would split attention between the figure and a number not yet due. */
    if (galleryShapeId === 'rectangularPrism') {
      assert.equal(await page.locator('#introVisual .solid-left').getAttribute('points'),
        '10,42 88,42 88,102 10,102',
      'The longest face of the rectangular prism is not facing front');
    }
    if (galleryShapeId === 'pyramid') {
      assert.equal(await page.locator('#introVisual .solid-left').count(), 2,
        'The pyramid does not show its triangular faces');
    }
    if (galleryShapeId === 'cylinder') {
      const cylinder = await page.locator('#introVisual svg').evaluate(svg => ({
        sideHeight: svg.querySelector('rect.solid-side')?.getAttribute('height'),
        baseRx: svg.querySelector('.solid-cylinder-base')?.getAttribute('rx'),
        baseOpacity: getComputedStyle(svg.querySelector('.solid-cylinder-base')).fillOpacity,
        backEdge: svg.querySelector('.solid-cylinder-back')?.getAttribute('d'),
        frontEdge: svg.querySelector('.solid-cylinder-front')?.getAttribute('d')
      }));
      assert.deepEqual(cylinder, {
        sideHeight: '64',
        baseRx: '40',
        baseOpacity: '0.8',
        backEdge: 'M20 92a40 13 0 0 1 80 0',
        frontEdge: 'M20 92a40 13 0 0 0 80 0'
      }, 'The cylinder base does not look like a distinct lid');
    }
    if (i < galleryCount - 1) {
      await page.locator('#introNext').click();
      actions += 1;
    }
  }
  assert.equal(new Set(galleryNames).size, galleryCount,
    'The gallery does not present all shapes and solids without omissions');
  assert.ok(galleryNames.includes('círculo') && galleryNames.includes('hexágono') &&
    galleryNames.includes('octágono') && galleryNames.includes('cubo') &&
    galleryNames.includes('cono'),
  'The gallery does not include flat shapes and geometric solids');
  /* On the last slide the arrows leave: «Empezar otra vez» (#introRestart) takes their place. */
  await page.locator('#introRestart').click();
  assert.equal(await introCards.count(), 2,
    'The gallery does not return to the first slide when finished');

  await page.locator('#introContinue').click();
  assert.ok(await page.locator('#learnReal').isVisible(),
    'The introduction does not move on to the real examples');
  assert.equal(await page.locator('#learnReal [data-i18n="instructionReal"], #realShape').count(), 0,
    'The examples screen repeats the introduction or the shape explanation');
  actions += 1;
  /* The three concepts do not stay on the concepts slide: they are also
     counted on the real object being looked at. The note
     does not define them again (that is done above) but applies them
     to that specific object. */
  assert.equal(await page.locator('#realSide').count(), 0,
    'The examples screen explains again what a side is');
  const realExamples = [];
  const realCount = await page.evaluate(() => window.DATA.gallery.length);
  for (let i = 0; i < realCount; i += 1) {
    const realShapeId = await page.evaluate(index => window.DATA.gallery[index].id, i);
    assert.equal(await page.locator('#realVisual .real-object .intro-side-mark').count(), 0,
      'The everyday example marks a side with nothing to point at');
    realExamples.push((await page.locator('#realText').innerText()).trim());

    /* The real-life examples only show the name of the object:
       counting sides, vertices or faces on the photo distracts from the shape
       we are associating. */
    /* Everyday objects that must be drawn, not left to the object's emoji:
       the shield emoji is not a pentagon, the stop sign emoji loses the
       word inside it, a parcel is not a cereal box, a rounded warning sign
       does not show the three straight sides a triangle is made of, and
       an ice cream emoji hides the cone it is named after. The 🪟 emoji is
       a tall narrow strip that reads as a scratch on the card, so the
       window is drawn too. The polygon count is what keeps each drawing
       honest about its own shape. */
    const DRAWN_REAL = ['triangle', 'square', 'trapezoid', 'pentagon', 'hexagon', 'octagon',
      'rectangularPrism', 'triangularPrism', 'pyramid', 'cone'];
    /* hexagon is 8 and not 6: seven cells of the comb plus one cell drawn
       on its own, so a child can see what a single cell looks like before
       being sent to the comb to count. The bee is ellipses and circles, so
       nothing else in that drawing is a polygon. */
    const EXPECTED_REAL_POLYGONS = {
      triangle: 1, square: 1, trapezoid: 1, pentagon: 2, hexagon: 8, octagon: 1,
      rectangularPrism: 3, triangularPrism: 3, pyramid: 2,
    };
    if (DRAWN_REAL.indexOf(realShapeId) !== -1) {
      assert.ok(await page.locator('#realVisual .real-object svg').count() > 0,
        'The everyday example of ' + realShapeId + ' stays as an emoji with no drawing');
    }
    if (realShapeId in EXPECTED_REAL_POLYGONS) {
      const polygonCount = await page.locator('#realVisual .real-object svg polygon').count();
      assert.equal(polygonCount, EXPECTED_REAL_POLYGONS[realShapeId],
        'The real illustration does not clearly show the expected shape');
    }
    /* The window is the square: a square frame, and the mullions drawn as
       lines so they cannot be mistaken for sides of the frame. */
    if (realShapeId === 'square') {
      const frame = await page.locator('#realVisual .real-object svg polygon').boundingBox();
      assert.ok(Math.abs(frame.width - frame.height) <= 2,
        'The window is not a square: the frame measures' + Math.round(frame.width) +
        ' by ' + Math.round(frame.height));
      assert.equal(await page.locator('#realVisual .real-object svg line').count(), 2,
        'The window has lost its mullion or transom');
    }
    /* The badge carries a sheriff's star so it reads as "badge" without a
       word. The star must also stay off <polygon>: the count above is what
       proves the shield has five sides, and a star drawn as polygons would
       quietly make that check meaningless. One path for the star, one
       circle for the seal in its middle. */
    if (realShapeId === 'pentagon') {
      assert.equal(await page.locator('#realVisual .real-object svg circle').count(), 1,
        'The shield no longer shows the seal in the centre of the star');
      assert.equal(await page.locator('#realVisual .real-object svg path').count(), 1,
        'The shield no longer shows the sheriff star');
      assert.ok(await page.locator('#realVisual .real-object svg path').first()
        .getAttribute('d').then(d => /M60\.0 29\.0L/.test(d) || d.split('L').length === 12),
      'The shield star does not have six points');
    }
    /* The tent is the tent: gable, long side and open door, and nothing else.
       The guy line and the pennant it used to carry were clutter — they
       sat next to the outline of the prism and read as extra edges. */
    if (realShapeId === 'triangularPrism') {
      assert.equal(await page.locator('#realVisual .real-object svg line').count(), 0,
        'The tent has gone back to having a rope or a pole');
      assert.equal(await page.locator('#realVisual .real-object svg path').count(), 0,
        'The tent has gone back to having the pennant');
    }
    /* The courses of stone are what make a pyramid something people built
       rather than something somebody pitched. Three courses that bend at
       the front corner, and no ground line under it: the mass ends on its
       own footprint. */
    if (realShapeId === 'pyramid') {
      assert.equal(await page.locator('#realVisual .real-object svg polyline').count(), 3,
        'The pyramid has lost its stone courses');
      assert.equal(await page.locator('#realVisual .real-object svg line').count(), 4,
        'The pyramid has lost the joints between blocks or gone back to the ground line');
    }
    /* The swirl has to reach down into the cone. A ball resting on top of a
       triangle is the drawing this replaced, and the difference is exactly
       this overlap: the ice cream sits inside the rim, so the cone's front
       edge cuts across it. Boxes are compared whole, no graze tolerance —
       here the two overlap by most of the scoop, or not at all.
       The cone body is picked by its own fill: the waffle lattice lives in
       a <clipPath> whose path is in the DOM but is not rendered, so asking
       for the first <path> would measure a zero-sized box. */
    if (realShapeId === 'cone') {
      async function boxOf(selector) {
        const first = page.locator(selector).first();
        assert.ok(await first.count() > 0, 'The cone has lost its ' + selector);
        return first.boundingBox();
      }
      const swirl = await boxOf('#realVisual .real-object svg path[stroke-linecap="round"]');
      const cone = await boxOf('#realVisual .real-object svg path[fill]:not([fill="none"])');
      const swirlInCone = swirl.y < cone.y + cone.height && swirl.y + swirl.height > cone.y;
      assert.ok(swirlInCone,
        'The ice cream sits on top of the cone instead of inside it: it is a ball on a triangle again');
      /* The ice cream is a swirl and not a pile of scoops. Each turn of it
         is a rope of cream — one arc stroked twice, wide in the outline
         colour and thin in the cream — and every turn is thinner than the
         one below it, which is what makes the stack taper into a tip.
         Stacked ellipses were tried here and read as a beehive, so this
         checks the thickness of the ropes themselves rather than a box:
         the same kind of regression, a set of same-sized scoops, leaves
         every turn the same width and fails the descent below. */
      const turns = await page.evaluate(() => [...document.querySelectorAll(
        '#realVisual .real-object svg path[stroke-linecap="round"]')]
        .filter(p => p.getAttribute('stroke') === '#FCF0D6')
        .map(p => Number(p.getAttribute('stroke-width'))));
      assert.ok(turns.length >= 3,
        'The ice cream is a pair of balls again: the turns of the spiral are missing');
      const tapers = turns.every((w, i) => i === 0 || w < turns[i - 1]);
      assert.ok(tapers,
        'The turns of the ice cream do not taper: the cone is stacked balls again');
      /* The wafer has to be a lattice, not a handful of lines that happen to
         cross: both families of diagonals, enough of them to show the
         diamond, and all of them inside the single clip. */
      assert.equal(await page.locator('#realVisual .real-object svg clipPath').count(), 1,
        'The cone wafer spills out of the cone because it is not clipped');
      const waffle = await page.locator('#realVisual .real-object svg g[clip-path] path').count();
      assert.ok(waffle >= 12,
        'The cone wafer is a handful of lines again: the grid diagonals are missing');
      assert.ok(await page.locator('#realVisual .real-object svg path').count() >= 8,
        'The cone has lost the wafer lattice');
    }
    /* The bee has to stay off the comb. The caption says the cells are
       hexagons, so a bee drawn inside a cell hides the very cell the
       slide asks you to look at, and the seven cells stop being countable.
       Measured with real boxes: two drawings can both "look fine" and
       still overlap. */
    if (realShapeId === 'hexagon') {
      async function boxesOf(selector) {
        const found = [];
        const items = page.locator(selector);
        for (let i = 0; i < await items.count(); i += 1) found.push(await items.nth(i).boundingBox());
        return found;
      }
      const beeBoxes = [
        ...await boxesOf('#realVisual .real-object svg circle'),
        ...await boxesOf('#realVisual .real-object svg ellipse'),
      ];
      const cellBoxes = await boxesOf('#realVisual .real-object svg polygon');
      assert.equal(cellBoxes.length, 8, 'The comb must show seven cells and ' +
        'the loose one; it now shows ' + cellBoxes.length);
      /* Six sides on every cell, the lone one included: the caption says
         hexagon, so the cell drawn on its own has to be the very polygon
         the comb is made of, not a lookalike parked next to it. */
      const vertices = await page.evaluate(() =>
        [...document.querySelectorAll('#realVisual .real-object svg polygon')]
          .map(p => p.getAttribute('points').trim().split(/\s+/).length));
      assert.ok(vertices.every(n => n === 6), 'Some cell no longer has six ' +
        'vertices: ' + vertices.join(', '));
      /* How far apart two boxes are, in px; negative when they overlap.
         The max of the four separations is the conservative one, and it is
         the number that decides "these two are one drawing" here. */
      const gapTo = (a, b) => Math.max(b.x - a.x - a.width, a.x - b.x - b.width,
        b.y - a.y - a.height, a.y - b.y - b.height);
      const near = (cell, other) => gapTo(cell, other) < 10;
      const comb = cellBoxes.filter(cell => cellBoxes.some(o => o !== cell && near(cell, o)));
      const loose = cellBoxes.filter(cell => !comb.includes(cell));
      assert.equal(comb.length, 7, 'The comb must still be seven cells: ' +
        'it is now ' + comb.length);
      assert.equal(loose.length, 1, 'The loose cell must be alone and apart: ' +
        'there are ' + loose.length + ' loose cells');
      /* And separated by enough to read as apart, not just off by a pixel:
         the confusion this drawing fixes comes straight back if the eighth
         cell drifts close enough to be counted as part of the comb. It is
         drawn 18 px to the side and 30 px below the nearest cell, and 24 px
         is asked for here — deliberately more than the 10 px that decides
         which cells belong to the comb, so this one can fail on its own
         instead of hiding behind the count above. */
      const clearance = Math.min(...comb.map(cell => gapTo(loose[0], cell)));
      assert.ok(clearance >= 24, 'The loose cell has stuck to the comb (it is ' +
        Math.round(clearance) + ' px away): it counts as an eighth cell again');
      assert.ok(beeBoxes.length > 0, 'The bee has disappeared from the comb');
      cellBoxes.forEach((cell, index) => {
        beeBoxes.forEach(bee => {
          /* A rotated wing reports a box wider than the wing really is, so
             two boxes that merely graze each other can cross by a fraction
             of a pixel. Only a real overlap counts, not a graze. */
          const graze = 0.5;
          const overlaps = bee.x + graze < cell.x + cell.width &&
            bee.x + bee.width - graze > cell.x &&
            bee.y + graze < cell.y + cell.height &&
            bee.y + bee.height - graze > cell.y;
          assert.ok(!overlaps, 'The bee covers cell ' + (index + 1) +
            ' of the comb, which is exactly the one to count');
        });
      });
    }
    /* A cereal box is about 19 x 27 x 6 cm: the thickness is a third of the
       width. Drawn deeper it stops being a cereal box and becomes a crate,
       which is exactly what the earlier version looked like. The side face
       is the one drawn with solid-right; the front is solid-left. */
    if (realShapeId === 'rectangularPrism') {
      /* Point at the polygon, not at the class: solid-right is also the
         bowl and the berries on the label, and a locator that matches
         five elements resolves to none. */
      const front = await page.locator('#realVisual .real-object svg polygon.solid-left').boundingBox();
      const side = await page.locator('#realVisual .real-object svg polygon.solid-right').boundingBox();
      assert.ok(side.width / front.width <= 0.4,
        'The cereal box is drawn too deep: the thickness is almost half the width');
    }
    if (i < realCount - 1) {
      await page.locator('#realNext').click();
      actions += 1;
    }
  }
  assert.equal(new Set(realExamples).size, realCount,
    'There is no distinct everyday example for each shape');
  /* On the last example the arrows leave: «Empezar otra vez» (#realRestart) takes their place, so the way
     back to the triangle (the second example) is restart plus one step forward. */
  await page.locator('#realRestart').click();
  actions += 1;
  await page.locator('#realNext').click();
  actions += 1;
  /* Back at the triangle slide: still the plain three-sided sign, now with
     nothing drawn on top of it. */
  assert.ok((await page.locator('#realText').innerText()).includes('señal de peligro'),
    'Going back, the triangle example no longer matches its drawing');
  assert.equal(await page.locator('#realVisual .real-object svg polygon').count(), 1,
    'The triangle example stops showing a triangle when going back');
  await page.locator('#realNext').click();
  await page.locator('#realContinue').click();
  /* The first sheet of the menu is the theory (noTest): its last button closes it with
     the celebration and opens no test. The test is the other sheet («Prueba de formas»,
     noIntro), so go back to the menu and open it; it goes straight into the round. */
  if (!await page.locator('#screenTest').isVisible().catch(() => false)) {
    await page.reload();
    await page.locator('#activitiesMenu .btn-activity').filter({ hasText: 'Prueba de formas' }).click();
  }
  await page.waitForSelector('#screenTest:not(.hidden)', { timeout: NAV_TIMEOUT });
  assert.ok(await page.locator('#screenTest').isVisible(),
    'The test sheet does not open after the real examples or from the menu');

  /* One question per slide. A wrong option shows a hint in the feedback that
     names nothing, and the options stay open for another try; the right one is
     marked and "Siguiente" moves on. The check looks at how the slide behaves,
     not at what the question asks. */
  let hintsSeen = 0;
  for (let question = 0; question < 4; question += 1) {
    const optionsLocator = page.locator('#testOptions .option-btn');
    await page.waitForSelector('#testOptions .option-btn', { timeout: NAV_TIMEOUT });
    const count = await optionsLocator.count();
    let answered = false;
    for (let index = 0; index < count && !answered; index += 1) {
      const option = optionsLocator.nth(index);
      if (await option.isDisabled()) continue;
      await option.click();
      await page.waitForTimeout(150);
      if (await option.evaluate(node => node.classList.contains('correct'))) {
        answered = true;
        break;
      }
      const hint = (await page.locator('#feedback').innerText()).trim();
      assert.ok(hint.length > 0, 'A wrong answer does not show a hint');
      assert.equal(await page.locator('#testOptions .option-btn.correct').count(), 0,
        'A wrong answer already marks the correct option: ' + hint);
      hintsSeen += 1;
      /* A wrong answer locks the options until the hint is acknowledged («Entendido»,
         .btn-got-it); only then can the next option be tried. */
      const understood = page.locator('.btn-got-it:visible');
      if (await understood.count()) {
        await understood.first().click();
        await page.waitForTimeout(150);
      }
    }
    assert.ok(answered, 'No option of question ' + (question + 1) + ' is marked as correct');
    await page.waitForSelector('#btnNext:not(.hidden)', { timeout: NAV_TIMEOUT });
    actions += 1;
    await page.locator('#btnNext').click();
    await page.waitForTimeout(150);
  }
  if (hintsSeen === 0) {
    throw new NoHintSeen('No wrong answer showed a hint in four questions');
  }

  /* The gallery note must also be in English: if it is missing, the key name
     shows on screen. One flat shape and one solid are checked, then it switches
     back to Spanish. */
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'en'));
  await page.reload();
  await enterShapesIntro(page);
  /* The eight concept slides are walked, then the gallery is reached again:
     the note must be translated in both, and the
     number of slides comes from the same constant that app.js uses for
     the carousel. */
  const conceptTitles = [];
  for (let slide = 0; slide < 8; slide += 1) {
    conceptTitles.push(...await page.locator('#introVisual h2').allInnerTexts());
    await page.locator('#introNext').click();
  }
  assert.deepEqual(conceptTitles,
    ['Flat shape', 'Solid', 'Side', 'Vertex', 'Perimeter',
      'Area', 'Volume', 'Symmetry', 'Similarity',
      'Square', 'Rectangle', 'Triangle',
      'Square', 'Rectangle', 'Triangle',
      'Equilateral', 'Isosceles', 'Scalene',
      'Right', 'Acute', 'Obtuse'],
  'The concept slides are not translated into English');
  /* From the circle to the cube the gallery is walked by reading it, not by counting by hand:
     inserting a shape in the middle cannot leave the walk on another
     slide without anyone noticing. The gallery only says the name, so
     the caption is the drawing's own accessible label. textContent
     (not innerText) so as not to pick up the text-transform: capitalize from
     the CSS, which would break the comparison with the lowercase aria-label. */
  const captionText = await page.locator('#introTitle').evaluate(node =>
    node.textContent.trim());
  const ariaLabel = await page.locator('#introVisual').getAttribute('aria-label');
  assert.equal(captionText, ariaLabel.trim(),
    'The gallery adds details instead of stopping at the name');
  const cubeIndex = await page.evaluate(() =>
    window.DATA.gallery.findIndex(item => item.id === 'cube'));
  for (let step = 0; step < cubeIndex; step += 1) await page.locator('#introNext').click();
  assert.equal(await page.locator('#introTitle').evaluate(node =>
    node.textContent.trim()),
  (await page.locator('#introVisual').getAttribute('aria-label')).trim(),
  'The solids gallery adds details instead of stopping at the name');
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'es'));
  await page.reload();

  /* The real-life everyday example, in both languages: it shows only
     the name of the object, not a list of sides and vertices. */
  for (const locale of ['en', 'es']) {
    await page.evaluate(code => localStorage.setItem('calculia:locale', code), locale);
    await page.reload();
    await enterShapesIntro(page);
    await page.locator('#introContinue').click();
    await page.locator('#realNext').click();
    const captionText = (await page.locator('#realText').innerText()).trim();
    assert.ok(captionText.length > 0,
      `The everyday example is empty in ${locale}`);
  }
  /* The real examples screen has no back button: it returns to
     the introduction by reloading, as in the language loop. */
  await page.reload();
  await enterShapesIntro(page);

  /* The sheet tests (menu of two tests, the 46-question sheet and its Socratic
     hints) belong to the old layout. Formas now runs one question per slide;
     its answers and hints are checked by the options round above. */
  return actions ? 1 : 0;
}


async function exerciseNumbers(page, baseUrl) {
  let actions = 0;
  await page.goto(baseUrl + '/');
  await page.evaluate(() => {
    localStorage.setItem('calculia:numbers', JSON.stringify({
      stars: 2, completedRounds: 8,
    }));
    localStorage.setItem('calculia:posneg', JSON.stringify({ stars: 4, completedRounds: 2 }));
    localStorage.setItem('calculia:locale', 'es');
  });
  await page.reload();

  /* Números is a card on the public home page: it links to the group, which lists
     Tipos de números and Los números (see PUBLIC_SLUGS in scripts/checks/check.js). */
  assert.equal(await page.locator('a[href="tools/numbers-group/"]').count(), 1,
    'The public home page does not show Números');
  /* Positivos y negativos is no longer a tool of its own: the
     localStorage key 'posneg' only serves to migrate old stars and must never
     appear as a card on the home page. */
  assert.equal(await page.locator('a[href$="posneg"]').count(), 0,
    'The catalogue links Positivos y negativos as a separate tool again');

  const catalogCard = page.locator('a[href="tools/numbers-group/"]');
  assert.ok(await catalogCard.isVisible().catch(() => false),
    'Números does not appear on the home page');
  assert.ok((await catalogCard.innerText()).includes('Los números'),
    'The Los números card in the catalogue does not appear in Spanish');
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'en'));
  await page.reload();
  assert.ok((await catalogCard.innerText()).includes('The numbers'),
    'The "The numbers" card in the catalogue does not appear in English');
  await page.evaluate(() => localStorage.setItem('calculia:locale', 'es'));
  await page.reload();
  await catalogCard.click();
  await page.waitForURL('**/tools/numbers-group/', { timeout: NAV_TIMEOUT });

  /* The group no longer offers Positivos y negativos: five activities remain
     (Los números, Contar números, Temperatura, Números y unidades, Ordinales). */
  await page.waitForSelector('#screenMenu a.btn-activity', { timeout: NAV_TIMEOUT });
  assert.equal(await page.locator('#screenMenu a.btn-activity').count(), 5,
    'The Números group does not show the five expected activities');
  assert.equal(await page.locator('#screenMenu a.btn-activity[href*="positivos"]').count(), 0,
    'The Números group still links Positivos y negativos');
  actions += 1;

  /* An activity that still exists is opened from the group (with its
     explanation in the expo section). The star migration is
     checked afterwards, because it runs when tools/numbers-units/ is opened. */
  await page.locator('#screenMenu a.btn-activity[href="../numbers-units/"]').click();
  await page.waitForURL('**/tools/numbers-units/', { timeout: NAV_TIMEOUT });
  /* The explanation is the learnExplain stage of screenLearn (the page's own stage ids). */
  await page.waitForSelector('#screenLearn:not(.hidden) #learnExplain', { timeout: NAV_TIMEOUT });
  actions += 1;

  const migrated = await page.evaluate(() => ({
    numbers: JSON.parse(localStorage.getItem('calculia:numbers') || '{}'),
    legacy: localStorage.getItem('calculia:posneg'),
  }));
  assert.equal(migrated.numbers.stars, 6,
    'The existing stars and the old progress were not kept when migrating');
  assert.equal(migrated.numbers.completedRounds, 8,
    'The migration altered the progression of the other Números activities');
  assert.equal(migrated.legacy, null,
    'The old progress was left duplicated after migrating');
  actions += 1;

  await page.evaluate(() => localStorage.setItem('calculia:locale', 'en'));
  await page.goto(baseUrl + '/tools/numbers-group/');
  await page.waitForSelector('#screenMenu a.btn-activity', { timeout: NAV_TIMEOUT });
  assert.equal(await page.locator('#screenMenu a.btn-activity').count(), 5,
    'The numbers group does not show the five expected activities');
  actions += 1;

  return actions ? 1 : 0;
}

  return {
    hashRoutes: [],
    fontSizePrefs: {"fontSize":"muygrande"},
    journeyFor: async function (page, route, baseUrl) {
      if (route.includes('/tools/numbers-units/')) return exerciseNumbers(page, baseUrl);
      if (route.includes('/tools/shapes/')) return exerciseShapes(page, baseUrl);
      if (route.includes('/tools/mental-math-groups/')) return exerciseGroups(page, baseUrl);
      if (Object.keys(SIMPLE_STARTS).some(key => route.includes(key))) return exerciseSimpleStart(page, baseUrl, route);
      return exerciseActivityApp(page);
    },
    nativeSettings: async function (page, baseUrl) {
      /* Seed once per browser session: both resets reload the page, and a
         seed on every load would bring the progress back before the check. */
      await page.addInitScript(() => {
        if (!sessionStorage.getItem('__calculia_settings_seeded')) {
          sessionStorage.setItem('__calculia_settings_seeded', 'true');
          localStorage.setItem('calculia:pairs', JSON.stringify({ stars: 2, completed: 1 }));
          localStorage.setItem('calculia:locale', 'es');
        }
      });
      /* Calculia has no settings page: the resets live in the gear drawer (⚙️). */
      await page.goto(baseUrl + '/', { waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT });
      await page.locator('.locale-settings-trigger').click();
      await page.locator('[data-settings-person]').click();
      await Promise.all([
        page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: NAV_TIMEOUT }),
        page.locator('[data-settings-person-yes]').click(),
      ]);
      assert.ok(await page.evaluate(() => localStorage.getItem('calculia:pairs')),
        '"Borrar los datos de la persona" must keep the Calculia progress');
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('calculia:locale')), null,
        '"Borrar los datos de la persona" must erase the saved language');
      await page.locator('.locale-settings-trigger').click();
      await page.locator('[data-settings-reset]').click();
      await page.locator('[data-settings-reset-yes]').click();
      await page.waitForLoadState('domcontentloaded');
      await page.waitForTimeout(400);
      assert.strictEqual(await page.evaluate(() => localStorage.getItem('calculia:pairs')), null,
        '"Restablecer la app" must erase the Calculia progress');
    },
  };
};
