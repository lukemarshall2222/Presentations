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
// two stills at a time (the machine is shared), one browser, reopened if it dies; browser timeouts retried with backoff
const jobs = [];
for (const sc of SCENES) {
  if (only.length && !only.includes(sc.id)) continue;
  const n = Object.keys(timing[sc.id].cues).length;
  const marks = [...Array.from({ length: n }, (_, i) => `cue${i}`), 'end'];
  for (const [k, m] of marks.entries()) jobs.push({ id: sc.id, k, m });
}
let browser = await openBrowser('chrome');
const sleep = ms => new Promise(r => setTimeout(r, ms));
let next = 0, done = 0;
async function worker() {
  while (next < jobs.length) {
    const { id, k, m } = jobs[next++];
    const inputProps = { ids: [`${id}@${m}`], cols: 1, at: 'end', bare: true };
    for (let tries = 1; ; tries++) {
      try {
        const composition = await selectComposition({ serveUrl, id: 'Board', inputProps, puppeteerInstance: browser });
        await renderStill({ composition, serveUrl, inputProps, output: join(out, 'stills', `${id}-${k}.jpg`), imageFormat: 'jpeg', jpegQuality: 78, scale: 0.5, puppeteerInstance: browser, timeoutInMilliseconds: 90000 });
        break;
      } catch (e) {
        // HtmlInCanvas now and then reports "no cached paint record"; a busy machine times out connecting to the browser
        if (tries >= 5) throw e;
        process.stdout.write(`(retry ${id}-${k}: ${String(e.message).slice(0, 60)}) `);
        if (/Timed out|Target closed|browser/i.test(String(e.message))) {
          await sleep(3000 * tries);
          try { await browser.close({ silent: true }); } catch {}
          browser = await openBrowser('chrome');
        }
      }
    }
    done++;
    if (done % 10 === 0) process.stdout.write(`${done}/${jobs.length} `);
  }
}
await Promise.all([worker(), worker()]);
await browser.close({ silent: true });
const TL = buildTimeline(timing);
const fmt = f => { const s = Math.round(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const real = SCENES.every(s => timing[s.id].real);
// the same timeline with speech re-timed at 13.5 characters a second (the narration budget), pauses and gaps unchanged
let speech = 0, at135 = 0;
for (const s of SCENES) {
  const t = timing[s.id], g = (t.gaps || []).reduce((a, x) => a + x.d, 0);
  const chars = s.vo.replace(/\{[a-z0-9_-]+\}\s*/gi, '').replace(/<gap [\d.]+>/g, ' ').replace(/\s+/g, ' ').trim().length;
  speech += t.duration; at135 += chars / 13.5 + g;
}
const t135 = TL.total / FPS - speech + at135;
let html = `<!doctype html><meta charset="utf-8"><title>${TITLE}: storyboard</title>
<style>body{background:#0a0f1f;color:#f1f4ff;font:16px/1.5 system-ui,sans-serif;margin:0;padding:32px 40px;max-width:1500px}
h1{font-size:34px;margin:0 0 4px}h2{margin:44px 0 6px;font-size:24px;color:#5b9dff;border-top:1px solid #33406b;padding-top:22px}
.meta{color:#9eabd0}.sc{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:22px;margin:20px 0 34px;align-items:start}
.stills{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.stills img{width:100%;border-radius:6px;display:block}
.stills img:last-child{grid-column:1/-1}.vo{background:#151c36;border:1px solid #33406b;border-radius:10px;padding:14px 18px}
.id{font:700 15px ui-monospace,monospace;color:#ffcf5c}.cue{color:#3fd6c6;font:600 13px ui-monospace,monospace}.gap{color:#ff9d4d;font-weight:700}
@media(max-width:900px){.sc{grid-template-columns:1fr}}</style>
<h1>${TITLE}</h1>
<div class="meta">Storyboard · ${SCENES.length} scenes in ${CHAPTERS.length} chapters · ${fmt(TL.total)} ${real ? 'as voiced' : `estimated from the script (${fmt(t135 * FPS)} at 13.5 characters a second)`} · stills are frames of the video itself, one per narration cue; the large one is the scene's end state</div>`;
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
