'use strict';

/* Writes the header logos into the activity pages, from the cards that name them (see
   scripts/checks/header-model.js for the rule):
   - the activity block's data-suite-icon: the logo of the page's title. For a subactivity it is
     its HUB's logo (the hub's card on the landing); for an activity or a hub, its own card's picto.
   - the h1's data-hub-subtitle-icon: the logo of the subactivity's own card in its hub, shown
     beside the subtitle by assets/js/hub-subtitle.js.

   Run with: node scripts/build/header-icons.js
   It changes only those attributes, and only where they differ. Edit the cards, not this output. */

const fs = require('node:fs');
const path = require('node:path');
const { TOOLS, cases } = require('../checks/header-model');
const { stringsDir } = require('../checks/page-strings');

const ALL = cases();

/* One case per page: the plain route (no ?query, no #hash) when there is one, else the first. */
function pickCases() {
  const byPage = new Map();
  for (const c of ALL.filter(item => item.locale === 'es')) {
    const plain = !c.route.includes('?') && !c.route.includes('#');
    const current = byPage.get(c.slug);
    if (!current || (plain && (current.route.includes('?') || current.route.includes('#')))) {
      byPage.set(c.slug, c);
    }
  }
  return byPage;
}

/* Sets (or removes, when the value is '') one attribute on the first tag that matches the marker. */
function setAttribute(html, marker, attr, raw) {
  /* A picto such as "< > =" must not end the tag early: escape it, the browser reads it back unchanged. */
  const value = raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const tagPattern = new RegExp('<[^>]*\\b' + marker + '\\b[^>]*>');
  const tag = html.match(tagPattern);
  if (!tag) return html;
  const attrPattern = new RegExp('\\s' + attr + '="[^"]*"');
  let next;
  if (value === '') {
    next = tag[0].replace(attrPattern, '');
  } else if (attrPattern.test(tag[0])) {
    next = tag[0].replace(attrPattern, ' ' + attr + '="' + value + '"');
  } else {
    next = tag[0].replace(/>$/, ' ' + attr + '="' + value + '">');
  }
  return html.replace(tag[0], () => next);
}

let changed = 0;
for (const [slug, c] of pickCases()) {
  const file = path.join(TOOLS, slug, 'index.html');
  if (!fs.existsSync(file)) continue;
  const before = fs.readFileSync(file, 'utf8');
  let html = before;
  if (c.icon) html = setAttribute(html, 'data-suite-activity', 'data-suite-icon', c.icon);
  if (c.role === 'subactivity' && /<h1[^>]*data-hub-subtitle="/.test(html)) {
    html = setAttribute(html, 'h1[^>]*data-hub-subtitle', 'data-hub-subtitle-icon', c.subIcon || '');
    /* A card that opens one mode of this page (its href has #hash) gets its own name and logo. */
    for (const modeCase of ALL.filter(item => item.locale === 'es' && item.slug === slug && item.route.includes('#'))) {
      const hash = modeCase.route.split('#')[1];
      const key = 'hubSubtitle' + hash.charAt(0).toUpperCase() + hash.slice(1);
      const strings = fs.readFileSync(path.join(stringsDir(path.join(TOOLS, slug)), 'strings.es.js'), 'utf8');
      if (!strings.includes(key + ':')) console.warn(`header-icons: ${slug} needs the string ${key} (es and en) for #${hash}`);
      html = setAttribute(html, 'h1[^>]*data-hub-subtitle', 'data-hub-subtitle-alt', hash);
      html = setAttribute(html, 'h1[^>]*data-hub-subtitle', 'data-hub-subtitle-alt-key', key);
      html = setAttribute(html, 'h1[^>]*data-hub-subtitle', 'data-hub-subtitle-alt-icon', modeCase.subIcon || '');
    }
  }
  if (html !== before) {
    fs.writeFileSync(file, html);
    changed += 1;
  }
}
console.log(`header-icons: ${changed} page(s) updated`);
