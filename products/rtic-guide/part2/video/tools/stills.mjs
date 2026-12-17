#!/usr/bin/env node
/* Storyboard builder. Bundles the project once, then renders one still per cue (plus the end state)
   for every scene, and writes ../storyboard/index.html: stills, narration and timing side by side.
   Works before any audio exists: timing comes from tools/timing.mjs estimates.
   Usage: node tools/stills.mjs [ID ...] */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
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
// two renders at a time (the machine is shared); browser timeouts and paint-record misses are retried with backoff
const jobs = [];
for (const sc of SCENES) {
  if (only.length && !only.includes(sc.id)) continue;
  const n = Object.keys(timing[sc.id].cues).length;
  const marks = [...Array.from({ length: n }, (_, i) => `cue${i}`), 'end'];
  for (const [k, m] of marks.entries()) jobs.push({ id: sc.id, k, m });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function render(j) {
  const inputProps = { ids: [`${j.id}@${j.m}`], cols: 1, at: 'end', bare: true };
  for (let tries = 1; ; tries++) {
    try {
      const composition = await selectComposition({ serveUrl, id: 'Board', inputProps });
      await renderStill({ composition, serveUrl, inputProps, output: join(out, 'stills', `${j.id}-${j.k}.jpg`), imageFormat: 'jpeg', jpegQuality: 78, scale: 0.5, timeoutInMilliseconds: 120000 });
      return;
    } catch (e) { if (tries >= 6) throw e; process.stdout.write(`(retry ${j.id}-${j.k}: ${String(e.message).slice(0, 60)}) `); await sleep(2000 * 2 ** tries); }
  }
}
let next = 0, done = 0;
await Promise.all([0, 1].map(async () => {
  while (next < jobs.length) { const j = jobs[next++]; await render(j); done++; if (done % 20 === 0) process.stdout.write(`${done}/${jobs.length} `); }
}));
if (!only.length || only.includes('thumb')) {
  const composition = await selectComposition({ serveUrl, id: 'Thumb', inputProps: {} });
  await renderStill({ composition, serveUrl, inputProps: {}, output: join(out, 'thumb.jpg'), imageFormat: 'jpeg', jpegQuality: 85 });
}
console.log(`\n${jobs.length} stills`);
const TL = buildTimeline(timing);
const fmt = f => { const s = Math.round(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const real = SCENES.every(s => timing[s.id].real);
const chars = SCENES.reduce((a, s) => a + s.vo.replace(/\{[a-z0-9_-]+\}\s*/gi, '').replace(/<gap [\d.]+>/g, '').replace(/\s+/g, ' ').trim().length, 0);
const narr = SCENES.reduce((a, s) => a + timing[s.id].duration, 0);
const at135 = TL.total / FPS - narr + chars / 13.5 + SCENES.reduce((a, s) => a + timing[s.id].gaps.reduce((b, g) => b + g.d, 0), 0);
let html = `<!doctype html><meta charset="utf-8"><title>${TITLE}: storyboard</title>
<style>body{background:#0a0f1f;color:#f1f4ff;font:16px/1.5 system-ui,sans-serif;margin:0;padding:32px 40px;max-width:1500px}
h1{font-size:34px;margin:0 0 4px}h2{margin:44px 0 6px;font-size:24px;color:#5b9dff;border-top:1px solid #33406b;padding-top:22px}
.meta{color:#9eabd0}.sc{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:22px;margin:20px 0 34px;align-items:start}
.stills{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}.stills img{width:100%;border-radius:6px;display:block}
.stills img:last-child{grid-column:1/-1}.vo{background:#151c36;border:1px solid #33406b;border-radius:10px;padding:14px 18px}
.id{font:700 15px ui-monospace,monospace;color:#ffcf5c}.cue{color:#3fd6c6;font:600 13px ui-monospace,monospace}.gap{color:#ff9d4d;font-weight:700}
@media(max-width:900px){.sc{grid-template-columns:1fr}}</style>
<h1>${TITLE}</h1>
<div class="meta">Storyboard · ${SCENES.length} scenes in ${CHAPTERS.length} chapters · ${fmt(TL.total)} ${real ? 'as voiced' : `estimated from the script (14.3 characters a second with pauses; ${fmt(at135 * FPS)} at 13.5)`} · ${chars.toLocaleString('en-US')} characters of narration · stills are frames of the video itself, one per narration cue; the large one is the scene's end state</div>`;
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
