// End-to-end check of the story player in headless Chromium.
// Usage: from repo root, `python3 -m http.server 8765 &` then `node tools/qa/player-e2e.mjs`
// Checks: no console/page errors (player + every scene frame), strict order, Forward/Back/Replay,
// auto-advance on qkd-scene-complete, controls disabled at the ends.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8765';
const results = []; const errors = [];
const check = (name, ok, info = '') => { results.push({ name, ok, info }); console.log((ok ? 'PASS ' : 'FAIL ') + name + (info ? ' — ' + info : '')); };

const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
page.on('console', m => { if (m.type() === 'error') errors.push(`[${(m.location()?.url || '').split('/').slice(-2).join('/')}] ${m.text()}`); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
const P = expr => page.evaluate(expr);
const idle = async (ms = 60000) => page.waitForFunction(() => !window.__player.busy, null, { timeout: ms });

await page.goto(BASE + '/player/index.html?fast=1&hold=1');
await page.click('#begin');
await page.waitForTimeout(300); await idle();
const n = await P(() => window.__player.STORY.length);
check('Splash → checkpoint 00', (await P(() => window.__player.index)) === 0);
check('Back disabled at first checkpoint', await page.isDisabled('#back'));

for (let i = 1; i < n; i++) {
  await page.click('#fwd'); await page.waitForTimeout(200); await idle();
  const st = await P(() => ({ idx: window.__player.index, scene: document.querySelector('.scene.live')?.dataset.scene, kind: document.querySelector('.scene.live')?.dataset.kind }));
  check(`Forward → ${String(i).padStart(2, '0')}`, st.idx === i && st.scene === String(i).padStart(2, '0'), `${st.kind}`);
  await page.waitForTimeout(2500);   // let the scene run so its errors surface
}
check('Forward disabled at last checkpoint', await page.isDisabled('#fwd'));
await page.keyboard.press('ArrowRight'); await page.waitForTimeout(300);
check('Cannot skip past the end', (await P(() => window.__player.index)) === n - 1);

await page.click('#back'); await page.waitForTimeout(200); await idle();
check('Back → previous checkpoint', (await P(() => window.__player.index)) === n - 2);
await page.keyboard.press('ArrowLeft'); await page.waitForTimeout(200); await idle();
check('ArrowLeft → back again', (await P(() => window.__player.index)) === n - 3);

const before = await P(() => window.__player.index);
await page.click('#replay'); await page.waitForTimeout(1500);
const rp = await P(() => ({ idx: window.__player.index, last: window.__player.log.at(-1) }));
check('Replay keeps the same checkpoint and reloads it', rp.idx === before && rp.last.endsWith(':replay'), rp.last);

await page.waitForTimeout(1500);
check('Captions render', (await P(() => document.getElementById('caption').textContent.length)) > 0);
await page.screenshot({ path: 'tools/qa/shot-scene.png' });

const visits = (await P(() => window.__player.log)).filter(x => /^\d\d$/.test(x)).map(Number);
check('Strict linear order (no jumps)', visits.every((v, k) => k === 0 ? v === 0 : Math.abs(v - visits[k - 1]) === 1), visits.join(','));
check('No checkpoint picker in the UI', (await page.$$('#dots a, #dots button, #dots [onclick]')).length === 0);

// Auto-advance on a fresh page (placeholder scenes finish in 2 s in fast mode).
const p2 = await browser.newPage({ viewport: { width: 1280, height: 720 } });
p2.on('pageerror', e => errors.push('pageerror(auto): ' + e.message));
await p2.goto(BASE + '/player/index.html?autostart=1');
await p2.waitForTimeout(1600); await p2.screenshot({ path: 'tools/qa/shot-portal.png' });
await p2.waitForFunction(() => window.__player.index === 0 && !window.__player.busy, null, { timeout: 30000 });
const firstKind = await p2.evaluate(() => document.querySelector('.scene.live')?.dataset.kind);
if (firstKind === 'placeholder') {
  const ok = await p2.waitForFunction(() => window.__player.index === 1, null, { timeout: 40000 }).then(() => true, () => false);
  check('Auto-advance after qkd-scene-complete', ok);
} else check('Auto-advance after qkd-scene-complete', true, 'skipped: 00 is a real scene');

const realErr = errors.filter(e => !/favicon/.test(e));
check('No console errors in player or scenes', realErr.length === 0, realErr.slice(0, 8).join(' | '));
await browser.close();
const fails = results.filter(r => !r.ok).length;
console.log(`\n${results.length - fails}/${results.length} passed`);
process.exit(fails ? 1 : 0);
