// Headless verification — exercises the ported ML-companion features end-to-end.
// Loads index.html, drives each new surface, asserts behavior, screenshots, and
// fails (exit 1) on any console error or failed assertion.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const require = createRequire(import.meta.url);
const puppeteer = require('/opt/homebrew/lib/node_modules/@mermaid-js/mermaid-cli/node_modules/puppeteer');

const __dirname = dirname(fileURLToPath(import.meta.url));
const url = 'file://' + join(__dirname, 'index.html');

const results = [];
const ok = (name, cond, detail = '') => { results.push({ name, pass: !!cond, detail }); };

const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

const errors = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', e => errors.push('PAGEERROR: ' + e.message));

await page.goto(url, { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 900));

// ── Default theme + base surfaces ──
const base = await page.evaluate(() => ({
  bodyBg: getComputedStyle(document.body).backgroundColor,
  cards: document.querySelectorAll('.technique-card').length,
  resultCount: document.getElementById('search-result-count')?.textContent || '',
  navBtns: document.querySelectorAll('.lecture-nav-btn').length,
}));
ok('cards render', base.cards > 0, `${base.cards} cards`);
ok('result count populated', /\d+\s+concepts/.test(base.resultCount), base.resultCount);
ok('flat lecture nav built', base.navBtns === 134, `${base.navBtns} nav buttons`);
await page.screenshot({ path: join(__dirname, '_verify_warm.png') });

// ── "/" focuses search ──
await page.keyboard.press('Slash');
await new Promise(r => setTimeout(r, 150));
ok('"/" focuses search', await page.evaluate(() => document.activeElement === document.getElementById('search-input')));
// type → has-value + clear button + live count
await page.type('#search-input', 'scaler');
await new Promise(r => setTimeout(r, 250));
const searchState = await page.evaluate(() => ({
  hasValue: document.getElementById('search-bar').classList.contains('has-value'),
  count: document.getElementById('search-result-count').textContent,
  clearVisible: getComputedStyle(document.getElementById('search-clear')).display !== 'none',
}));
ok('search has-value toggle', searchState.hasValue);
ok('clear button visible when typing', searchState.clearVisible);
ok('result count reflects filter', /of\s+\d+\s+concepts/.test(searchState.count), searchState.count);
// Escape clears
await page.keyboard.press('Escape');
await new Promise(r => setTimeout(r, 200));
ok('Escape clears search', await page.evaluate(() => document.getElementById('search-input').value === ''));

// ── Sidebar collapse via "[" ──
// Blur the search field first
await page.evaluate(() => document.activeElement.blur());
await page.keyboard.press('BracketLeft');
await new Promise(r => setTimeout(r, 400));
const sb = await page.evaluate(() => ({
  hidden: document.querySelector('.app-container').classList.contains('sidebar-hidden'),
  showVisible: document.getElementById('sidebar-show-btn').classList.contains('visible'),
}));
ok('"[" collapses sidebar', sb.hidden);
ok('floating show button appears', sb.showVisible);
await page.keyboard.press('BracketLeft');
await new Promise(r => setTimeout(r, 300));
ok('"[" restores sidebar', await page.evaluate(() => !document.querySelector('.app-container').classList.contains('sidebar-hidden')));

// persisted sidebar state must not be overwritten by reading-mode initialization
await page.evaluate(() => {
  localStorage.setItem('ml-reading-mode', '0');
  localStorage.setItem('nlp-sidebar-hidden', '1');
});
await page.reload({ waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 500));
ok('sidebar preference survives reload', await page.evaluate(() =>
  document.querySelector('.app-container').classList.contains('sidebar-hidden') &&
  localStorage.getItem('nlp-sidebar-hidden') === '1'));
await page.keyboard.press('BracketLeft');
await new Promise(r => setTimeout(r, 300));

// reading mode is a notes feature, so invoking it from dashboard routes safely
await page.evaluate(() => setReadingMode(true));
await new Promise(r => setTimeout(r, 250));
ok('reading mode routes dashboard to notes', await page.evaluate(() =>
  document.getElementById('lectures-tab').classList.contains('active')));
await page.evaluate(() => { setReadingMode(false); goToTab('dashboard'); });

// detail drawer behaves as a modal and restores the page after closing
await page.click('.technique-card');
await new Promise(r => setTimeout(r, 200));
ok('drawer exposes modal semantics', await page.evaluate(() => {
  const drawer = document.getElementById('detail-drawer');
  return drawer.getAttribute('role') === 'dialog' && drawer.getAttribute('aria-hidden') === 'false' &&
    document.querySelector('.main-content').inert && document.activeElement === drawer;
}));
ok('drawer YouTube link uses lecture video id', await page.evaluate(() => {
  const expected = LECTURES.find(lecture => lecture.num === ML_DB[0].lectureNum)?.videoId;
  return document.querySelector('#detail-drawer .youtube-btn')?.href === `https://www.youtube.com/watch?v=${expected}`;
}));
await page.keyboard.press('Escape');
ok('drawer releases background on close', await page.evaluate(() =>
  document.getElementById('detail-drawer').getAttribute('aria-hidden') === 'true' &&
  !document.querySelector('.main-content').inert));

// ── Notes tab + lecture search filter/highlight ──
await page.evaluate(() => document.getElementById('nav-lectures').click());
await new Promise(r => setTimeout(r, 400));
await page.evaluate(() => {
  const input = document.getElementById('notes-search-input');
  input.value = 'regression';
  input.dispatchEvent(new Event('input', { bubbles: true }));
});
await new Promise(r => setTimeout(r, 250));
const notesFilter = await page.evaluate(() => {
  const btns = Array.from(document.querySelectorAll('.lecture-nav-btn'));
  const visible = btns.filter(b => !b.classList.contains('filter-hidden'));
  const marked = document.querySelector('.lecture-nav-btn mark');
  const visibleChapters = Array.from(document.querySelectorAll('.lecture-chapter-card'))
    .filter(card => !card.classList.contains('filter-hidden'));
  return { visibleCount: visible.length, hasMark: !!marked, markText: marked?.textContent || '', visibleChapters: visibleChapters.length };
});
ok('notes search filters list', notesFilter.visibleCount > 0, `${notesFilter.visibleCount} visible`);
ok('notes search highlights match', notesFilter.hasMark, notesFilter.markText);
ok('notes search filters visible chapters', notesFilter.visibleChapters > 0, `${notesFilter.visibleChapters} visible`);
await page.evaluate(() => document.getElementById('notes-search-clear').click());
await new Promise(r => setTimeout(r, 200));
ok('notes clear restores list', await page.evaluate(() =>
  Array.from(document.querySelectorAll('.lecture-nav-btn')).every(b => !b.classList.contains('filter-hidden'))));
await page.screenshot({ path: join(__dirname, '_verify_warm_notes.png') });

// ── Rich-notes rendering: inject a fake note (mermaid + math) and rebuild ──
const rich = await page.evaluate(() => {
  const concept = ML_DB.find(c => c.lectureNum === 1);
  const earlyNote = ML_NOTES[concept.id] || '';
  const earlyNoteWords = earlyNote.trim().split(/\s+/).length;
  const earlyNoteQuality = earlyNoteWords >= 600 && earlyNote.includes('## Core Concepts') && earlyNote.includes('## Key Takeaways');
  ML_NOTES[concept.id] = [
    '## Test note',
    '',
    'Inline math $E = mc^2$ and display:',
    '',
    '$$\\int_0^1 x\\,dx = \\tfrac12$$',
    '',
    '```mermaid',
    'graph TD',
    '  A[Scale] --> B[Train]',
    '  B --> C[Evaluate]',
    '```',
    '',
  ].join('\n');
  document.getElementById('lecture-nav-strip').innerHTML = '';
  document.getElementById('lecture-notes-content').innerHTML = '';
  renderLectureNotes(); // rebuilds panels + opens lecture 24 + runs render passes
  return { id: concept.id, earlyNoteQuality };
});
await new Promise(r => setTimeout(r, 1200)); // mermaid.run is async
const renderState = await page.evaluate(() => {
  const svg = document.querySelector('.full-notes-content .mermaid svg');
  const katex = document.querySelector('.full-notes-content .katex');
  return {
    hasNotesBlock: !!document.querySelector('.full-notes-block'),
    svgPresent: !!svg,
    svgHeight: svg ? svg.getBoundingClientRect().height : 0,
    katexPresent: !!katex,
  };
});
ok('full-notes block renders', renderState.hasNotesBlock);
ok('early lectures use full notes', rich.earlyNoteQuality);
ok('mermaid diagram renders to SVG', renderState.svgPresent);
ok('mermaid SVG has non-zero height', renderState.svgHeight > 0, `${Math.round(renderState.svgHeight)}px`);
ok('KaTeX math renders', renderState.katexPresent);
await page.screenshot({ path: join(__dirname, '_verify_warm_richnotes.png') });

// ── Reading mode ──
await page.evaluate(() => setReadingMode(true));
await new Promise(r => setTimeout(r, 300));
const reading = await page.evaluate(() => {
  const el = document.querySelector('.full-notes-content');
  const block = document.querySelector('.full-notes-block');
  const cs = el ? getComputedStyle(el) : null;
  return {
    bodyClass: document.body.classList.contains('reading-mode'),
    font: cs ? cs.fontFamily : '',
    paperTexture: block ? getComputedStyle(block).backgroundImage : 'none',
  };
});
ok('reading mode class applied', reading.bodyClass);
ok('reading mode uses serif (Lora)', /Lora/i.test(reading.font), reading.font);
ok('reading mode paper texture present', reading.paperTexture.includes('url('), reading.paperTexture.slice(0, 40));
await page.screenshot({ path: join(__dirname, '_verify_warm_reading.png') });
await page.evaluate(() => setReadingMode(false));

// ── Deep-link: reload at #lectures/24 restores tab + lecture ──
await page.goto(url + '#lectures/24', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 700));
const deep = await page.evaluate(() => ({
  lecturesActive: document.getElementById('lectures-tab').classList.contains('active'),
  activeNav: document.querySelector('.lecture-nav-btn.active')?.id || '',
}));
ok('deep-link opens lectures tab', deep.lecturesActive);
ok('deep-link restores lecture 24', deep.activeNav === 'lec-nav-24', deep.activeNav);

// ── Espresso dark toggle + mermaid re-sync ──
await page.evaluate(() => {
  const c = ML_DB.find(x => x.lectureNum === 1);
  ML_NOTES[c.id] = '```mermaid\ngraph LR\n X --> Y\n```\n';
  document.getElementById('lecture-nav-strip').innerHTML = '';
  document.getElementById('lecture-notes-content').innerHTML = '';
  renderLectureNotes();
});
await new Promise(r => setTimeout(r, 900));
await page.evaluate(() => document.getElementById('theme-toggle-btn').click()); // → dark
await new Promise(r => setTimeout(r, 1000));
const dark = await page.evaluate(() => {
  const svg = document.querySelector('.full-notes-content .mermaid svg');
  return {
    isDark: document.body.classList.contains('dark-theme'),
    bodyBg: getComputedStyle(document.body).backgroundColor,
    svgStillThere: !!svg,
    svgHeight: svg ? svg.getBoundingClientRect().height : 0,
  };
});
ok('theme toggles to espresso dark', dark.isDark);
ok('mermaid re-renders after theme switch', dark.svgStillThere && dark.svgHeight > 0, `${Math.round(dark.svgHeight)}px`);
await page.screenshot({ path: join(__dirname, '_verify_dark.png') });

// ── Report ──
ok('no console errors', errors.length === 0, errors.join(' | '));
console.log('\n── Verification results ──');
let failed = 0;
for (const r of results) {
  console.log(`${r.pass ? '✓' : '✗'} ${r.name}${r.detail ? `  (${r.detail})` : ''}`);
  if (!r.pass) failed++;
}
console.log(`\n${results.length - failed}/${results.length} passed`);
if (errors.length) console.log('CONSOLE ERRORS:', errors);

await browser.close();
process.exit(failed ? 1 : 0);
