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
const WRITTEN = [[/only coma/g, '--only=coma'], [/only prove/g, '--only=prove'], [/I D E always/g, '--ide-always'],
  [/why three session/g, '--why3session'], [/why three find arg/g, '--why3find-arg'], [/dry run why three find/g, '--dry-run-why3find'],
  [/why three find dot json/g, 'why3find.json'], [/main dot r s/g, 'main.rs'], [/build std/g, '-Zbuild-std'],
  [/dash i\b/g, '-i'], [/dash j\b/g, '-j'], [/dash p\b/g, '-p'], [/Creu-zoh std/g, 'creusot-std'], [/cargo Creu-zoh/g, 'cargo creusot'],
  [/why three/g, 'Why3'], [/I D E/g, 'IDE'], [/vec of unit/g, 'Vec<()>'], [/u size max/g, 'usize::MAX'], [/u sizes/g, 'usizes'], [/u size/g, 'usize'],
  [/default members/g, 'default-members'], [/thirty two bit/g, '32-bit'], [/sixty four bit/g, '64-bit'], [/four point two nine/g, '4.29'],
  [/Creu-zoh/g, 'Creusot']];
const written = t => WRITTEN.reduce((v, [re, w]) => v.replace(re, w), t);
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${written(cur.map(w => w.w).join(' '))}\n\n`; cur = []; };
  for (const w of timing[it.id].words) { cur.push(w); if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(); }
  flush();
}
writeFileSync(join(out, 'know-the-edges.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
