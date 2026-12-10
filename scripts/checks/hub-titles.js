#!/usr/bin/env node
/* ============================================================
   Calculia — scripts/checks/hub-titles.js
   Static check with no browser (plain Node), part of `npm run lint`.

   The header of each page under a group hub, read from its markup and its strings, carries
   what its cards name (the model in scripts/checks/header-model.js):
   - the title (h1) is the hub's name, and the activity block's data-suite-icon is the hub's picto;
   - the subtitle is the subactivity's card name (data-hub-subtitle), with the card's picto as its
     logo (data-hub-subtitle-icon);
   - a card that opens one mode of the page (its href has a #hash) has its own name and logo in
     data-hub-subtitle-alt, -alt-key and -alt-icon.
   scripts/browser/hub-header-test.js checks what the browser actually draws.

   Usage: node scripts/checks/hub-titles.js
   ============================================================ */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { TOOLS, cases, stringsOf, textAt, letters } = require('./header-model');

/* The value of one attribute of a tag, with its entities read back, or null. */
function attrOf(tag, name) {
  const m = tag.match(new RegExp('\\s' + name + '="([^"]*)"'));
  if (!m) return null;
  return m[1].replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
}

/* What a page writes in its h1 and in its activity block. */
function markupOf(html) {
  const h1 = (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/) || [''])[0];
  const block = (html.match(/<[^>]*\bdata-suite-activity\b[^>]*>/) || [''])[0];
  return {
    h1Tag: h1.match(/<h1\b[^>]*>/) ? h1.match(/<h1\b[^>]*>/)[0] : '',
    h1Written: h1.replace(/<[^>]+>/g, '').trim(),
    icon: attrOf(block, 'data-suite-icon'),
  };
}

const failures = [];
let checked = 0;

for (const item of cases().filter(c => c.locale === 'es' && c.role === 'subactivity')) {
  const dir = path.join(TOOLS, item.slug);
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const strings = stringsOf(dir, 'es');
  const markup = markupOf(html);
  const where = `tools/${item.slug}/` + (item.route.includes('#') ? ` (#${item.route.split('#')[1]})` : '') + ` (hub ${item.hub})`;
  const problems = [];
  checked += 1;

  if (item.route.includes('#')) {
    /* A card that opens one mode of the page: the alternative name and logo of that mode. */
    const hash = item.route.split('#')[1];
    const altKey = attrOf(markup.h1Tag, 'data-hub-subtitle-alt-key');
    if (attrOf(markup.h1Tag, 'data-hub-subtitle-alt') !== hash) problems.push(`the h1 has no data-hub-subtitle-alt="${hash}"`);
    else if (letters(textAt(strings, altKey)) !== letters(item.subtitle)) problems.push(`the mode's name "${textAt(strings, altKey)}" should be "${item.subtitle}"`);
    if (item.subIcon && attrOf(markup.h1Tag, 'data-hub-subtitle-alt-icon') !== item.subIcon) problems.push(`the mode's logo should be "${item.subIcon}"`);
  } else {
    /* The title: the hub's name, resolved from the h1's key (or the text written in it). */
    const key = attrOf(markup.h1Tag, 'data-i18n');
    const title = (key && textAt(strings, key)) || markup.h1Written;
    if (!item.title) problems.push('no hub card names this page');
    else if (letters(title) !== letters(item.title)) problems.push(`the title "${title}" should be the hub "${item.title}"`);
    if (item.icon && markup.icon !== item.icon) problems.push(`the title's logo "${markup.icon}" should be the hub's "${item.icon}"`);
    /* The subtitle: the subactivity's card name, when the page names it in its h1 (otherwise the
       browser check reads it). */
    const subKey = attrOf(markup.h1Tag, 'data-hub-subtitle');
    if (subKey) {
      const subtitle = textAt(strings, subKey);
      if (!item.subtitle) problems.push('no card of the hub names this subactivity');
      else if (letters(subtitle) !== letters(item.subtitle)) problems.push(`the subtitle "${subtitle}" should be the card "${item.subtitle}"`);
      if (item.subIcon && attrOf(markup.h1Tag, 'data-hub-subtitle-icon') !== item.subIcon) {
        problems.push(`the subtitle's logo should be the card's "${item.subIcon}"`);
      }
    }
  }
  if (problems.length) failures.push(`${where}: ${problems.join('; ')}`);
}

if (failures.length) {
  failures.forEach(line => console.error('FAIL hub-titles: ' + line));
  console.error(`\nhub-titles: ${failures.length} of ${checked} subactivity headers are wrong`);
  process.exit(1);
}
console.log(`OK (${checked} subactivity headers: title and logo are the hub's, subtitle and logo are the card's)`);
