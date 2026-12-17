#!/usr/bin/env node
/* Writes the upload sidecars next to the video: YouTube chapter list and an .srt caption file,
   both from the same timeline the video is rendered from. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { buildTimeline, FPS, LEAD } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const TL = buildTimeline(timing);
const out = join(root, '..', 'out'); mkdirSync(out, { recursive: true });
const mmss = f => { const s = Math.floor(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
writeFileSync(join(out, 'chapters.txt'), TL.chapters.map((c, i) => `${mmss(i === 0 ? 0 : c.from)} ${c.name}`).join('\n') + '\n');
const ts = t => { const ms = Math.round(t * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
// captions show written forms, not the voice's spellings (src/spoken.mjs)
const WRITTEN = [[/Raven spark/g, 'RavenSPARK'], [/\bSpark\b/g, 'SPARK'], [/Ravens-car/gi, 'Ravenscar'],
  [/S clear and push/g, 'SClearAndPush'], [/clear and push/g, 'ClearAndPush'], [/\bS push\b/gi, 'SPush'], [/\bS pop\b/gi, 'SPop'],
  [/not empty/gi, 'NotEmpty'], [/get data when ready/gi, 'GetDataWhenReady'], [/the guard/gi, 'TheGuard'],
  [/the stored data/gi, 'TheStoredData'], [/call count/gi, 'CallCount'], [/inc by/gi, 'IncBy'],
  [/Q dot P O dot wait/gi, 'Q.PO.Wait'], [/P O dot modify/gi, 'PO.Modify'], [/\bP O\b/g, 'PO'], [/\bP T\b/g, 'PT'],
  [/\bstart up\b/g, 'start-up'], [/package level/g, 'package-level'], [/\brun time\b/g, 'run-time']];
const written = t => WRITTEN.reduce((v, [re, w]) => v.replace(re, w), t);
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${written(cur.map(w => w.w).join(' '))}\n\n`; cur = []; };
  // join a spoken multi-word number into one token so a cue break can't split it
  const ws = [];
  for (const w of timing[it.id].words) {
    const p = ws.length >= 3 ? ws.slice(-3).map(x => x.w).join(' ') : '';
    if (/^two thousand and$/i.test(p) && /^five\b/i.test(w.w)) { const head = ws.splice(-3, 3); ws.push({...w, w: head.map(x => x.w).join(' ') + ' ' + w.w, s: head[0].s}); }
    else ws.push(w);
  }
  for (const w of ws) { cur.push(w); if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(); }
  flush();
}
writeFileSync(join(out, 'one-at-a-time.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
