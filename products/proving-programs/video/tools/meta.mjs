#!/usr/bin/env node
/* Writes the upload sidecars next to the video: YouTube chapter list and an .srt caption file,
   both from the same timeline the video is rendered from. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { buildTimeline, FPS, LEAD } = await import(join(root, 'src', 'timeline.mjs'));
const { SLUG } = await import(join(root, 'src', 'script.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const TL = buildTimeline(timing);
const out = join(root, '..', 'out'); mkdirSync(out, { recursive: true });
const mmss = f => { const s = Math.floor(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
writeFileSync(join(out, 'chapters.txt'), TL.chapters.map((c, i) => `${mmss(i === 0 ? 0 : c.from)} ${c.name}`).join('\n') + '\n');
const ts = t => { const ms = Math.round(t * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${cur.map(w => w.w).join(' ')}\n\n`; cur = []; };
  for (const w of timing[it.id].words) { cur.push(w); if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(); }
  flush();
}
const WRITTEN = [
  [/\bC-V-C-five\b/g, 'CVC5'], [/\b[Zz]-three\b/g, 'Z3'], [/\bWhy-three\b/g, 'Why3'], [/\b[Uu]-thirty-two\b/g, 'u32'], [/\b[Ss]um-to\b/g, 'sum_to'],
  [/\bStar-s\b/g, '*s'], [/\bplus-equals\b/g, '+='], [/\bat-sign\b/g, '@'], [/\bR-F-L\b/g, 'rfl'], [/\bB-V-decide\b/g, 'bv_decide'],
  [/\b(FOUR|INSIDE|ON|LIVE|EVERY|FAR|ALWAYS|FALSE|TENS|EXHAUSTIVELY|BILLION|ANY|DESCRIBE|NOTHING|ONE|NEVER|CHECKS|YOU|MANY|MUTABLE|WILL|ALSO|THEN)\b/g, m => m.toLowerCase()],
  [/\b((?:[A-Z]-)+[A-Z])(?=(?:'?s)?\b)/g, m => m.replace(/-/g, '')],
];
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, `${SLUG}.srt`), srt);
// the local player page (../deck) reads these
// the reveal.js deck in ../deck is left alone
const deck = join(root, '..', 'remake', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
