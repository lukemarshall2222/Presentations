#!/usr/bin/env node
/* Storyboard builder. Bundles the project once, then renders one still per cue (plus the end state)
   for every scene, and writes ../storyboard/index.html: stills, narration and timing side by side.
   Works before any audio exists: timing comes from tools/timing.mjs estimates.
   Usage: node tools/stills.mjs [ID ...] */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition, openBrowser } from '@remotion/renderer';
import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { SCENES, CHAPTERS, TITLE } = await import(join(root, 'src', 'script.mjs'));
const { buildTimeline, FPS } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const only = process.argv.slice(2);
const out = join(root, '..', 'storyboard');
mkdirSync(join(out, 'stills'), { recursive: true });
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
// one browser for the whole run (the machine is shared: stills render one at a time)
const sleep = ms => new Promise(r => setTimeout(r, ms));
let browser = null;
const getBrowser = async () => {
  for (let tries = 1; ; tries++) {
    try { if (!browser) browser = await openBrowser('chrome'); return browser; }
    catch (e) { if (tries >= 6) throw e; process.stdout.write(`(browser retry ${tries}) `); await sleep(4000 * tries); }
  }
};
for (const sc of SCENES) {
  if (only.length && !only.includes(sc.id)) continue;
  const n = Object.keys(timing[sc.id].cues).length;
  const marks = [...Array.from({ length: n }, (_, i) => `cue${i}`), 'end'];
  for (const [k, m] of marks.entries()) {
    const inputProps = { ids: [`${sc.id}@${m}`], cols: 1, at: 'end', bare: true };
    // HtmlInCanvas now and then reports "no cached paint record" on a still that renders fine on a retry;
    // "Timed out … connect to the browser" means the shared machine is busy: back off and reopen the browser
    for (let tries = 1; ; tries++) {
      try {
        const puppeteerInstance = await getBrowser();
        const composition = await selectComposition({ serveUrl, id: 'Board', inputProps, puppeteerInstance });
        await renderStill({ composition, serveUrl, inputProps, puppeteerInstance, output: join(out, 'stills', `${sc.id}-${k}.jpg`), imageFormat: 'jpeg', jpegQuality: 78, scale: 0.5 });
        break;
      } catch (e) {
        if (tries >= 6) throw e;
        const timeout = /Timed out|connect to the browser|Target closed|Protocol error/i.test(String(e && e.message));
        process.stdout.write(`(retry ${sc.id}-${k}${timeout ? ', browser' : ''}) `);
        if (timeout) { try { await browser?.close({ silent: true }); } catch {} browser = null; await sleep(5000 * tries); }
      }
    }
  }
  process.stdout.write(`${sc.id}:${marks.length} `);
}
// the thumbnail (1280×720), next to the storyboard page
if (!only.length) {
  const puppeteerInstance = await getBrowser();
  const composition = await selectComposition({ serveUrl, id: 'Thumb', inputProps: {}, puppeteerInstance });
  await renderStill({ composition, serveUrl, inputProps: {}, puppeteerInstance, output: join(out, 'thumb.jpg'), imageFormat: 'jpeg', jpegQuality: 88 });
  process.stdout.write('thumb ');
}
if (browser) await browser.close({ silent: true });
const TL = buildTimeline(timing);
const fmt = f => { const s = Math.round(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const real = SCENES.every(s => timing[s.id].real);
let html = `<!doctype html><meta charset="utf-8"><title>${TITLE}: storyboard</title>
<style>body{background:#0a0f1f;color:#f1f4ff;font:16px/1.5 system-ui,sans-serif;margin:0;padding:32px 40px;max-width:1500px}
h1{font-size:34px;margin:0 0 4px}h2{margin:44px 0 6px;font-size:24px;color:#5b9dff;border-top:1px solid #33406b;padding-top:22px}
.meta{color:#9eabd0}.sc{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:22px;margin:20px 0 34px;align-items:start}
.stills{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.stills img{width:100%;border-radius:6px;display:block}
.stills img:last-child{grid-column:1/-1}.vo{background:#151c36;border:1px solid #33406b;border-radius:10px;padding:14px 18px}
.id{font:700 15px ui-monospace,monospace;color:#ffcf5c}.cue{color:#3fd6c6;font:600 13px ui-monospace,monospace}.gap{color:#ff9d4d;font-weight:700}
@media(max-width:900px){.sc{grid-template-columns:1fr}}</style>
<h1>${TITLE}</h1>
<div class="meta">Storyboard · ${SCENES.length} scenes in ${CHAPTERS.length} chapters · ${fmt(TL.total)} ${real ? 'as voiced' : 'estimated from the script'} · stills are frames of the video itself, one per narration cue; the large one is the scene's end state</div>`;
let ch = -1;
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const sc = SCENES.find(s => s.id === it.id);
  if (sc.ch !== ch) { ch = sc.ch; html += `<h2>${String(ch).padStart(2, '0')} · ${esc(CHAPTERS[ch])} <span class="meta" style="font-size:16px">from ${fmt(TL.chapters[ch].from)}</span></h2>`; }
  const n = Object.keys(timing[sc.id].cues).length;
  const vo = esc(sc.vo).replace(/\{([a-z0-9_-]+)\}/gi, '<span class="cue">▸$1</span>').replace(/&lt;gap ([\d.]+)>/g, '<span class="gap">[pause $1 s, countdown ring]</span>');
  html += `<div class="sc"><div class="stills">${Array.from({ length: n + 1 }, (_, k) => `<img loading="lazy" src="stills/${sc.id}-${k}.jpg">`).join('')}</div>
<div class="vo"><div><span class="id">${sc.id}</span> <span class="meta">at ${fmt(it.from)} · ${(it.dur / FPS).toFixed(1)} s</span></div><p>${vo}</p></div></div>`;
}
writeFileSync(join(out, 'index.html'), html);
console.log(`\nstoryboard written: ${fmt(TL.total)}`);
