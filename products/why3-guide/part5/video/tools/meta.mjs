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
// spoken forms -> written forms in captions
// spoken forms -> written forms in captions: add a [regex, replacement] pair per spoken form used in the narration
const WRITTEN = [
  [/\bWhy M L\b/g, 'WhyML'], [/\bO Caml\b/g, 'OCaml'], [/\bM L\b/g, 'ML'],
  [/\blist alpha\b/g, "list 'a"], [/\bset alpha\b/g, "set 'a"], [/\balpha\b/g, "'a"],
  [/\b[Ss]tar-star\b/g, '**'], [/\b[Pp]lus-dot\b/g, '+.'], [/\b[Aa]ngle-plus-angle\b/g, '<+>'], [/\b[Aa]t-at\b/g, '@@'],
  [/\bdot-star-dot\b/g, '.*.'], [/\bdash-greater-dash\b/g, '->-'],
  [/\btwo-five-five\b/g, '255'], [/\bzero-x-F-F\b/g, '0xFF'], [/\bzero-o-three-seven-seven\b/g, '0o377'], [/\bzero-b and eight ones\b/g, '0b11111111'],
  [/\bint-thirty-two prime max\b/g, "int32'max"], [/\bMap dot S dot bracket-pair\b/g, 'Map.S.([])'], [/\bMap dot S dot get\b/g, 'Map.S.get'],
  [/\bMap dot S, bracket, get m i\b/g, 'Map.S.(get m i)'], [/\bplus-prime-spec\b/g, "(+)'spec"],
  [/\binv bang x\b/g, 'inv !x'], [/\bminus p dot x\b/g, '-p.x'], [/\bbang p dot x\b/g, '!p.x'],
  [/\b[Bb]racket minus underscore bracket\b/g, '(-_)'], [/\b[Bb]racket minus bracket\b/g, '(-)'],
  [/\b[Dd]ouble-ampersand\b/g, '&&'], [/\b[Dd]ouble-bar\b/g, '||'], [/\bold a of result\b/g, 'old a[result]'], [/\bold of x\b/g, 'old x'],
  [/\ba bracket i, arrow-left, v\b/g, 'a[i <- v]'], [/\ba bracket i, then arrow-left v\b/g, 'a[i] <- v'], [/\bs bracket i, prime\b/g, "s[i]'"], [/\ba bracket i\b/g, 'a[i]'],
  [/\bint arrow int arrow bool\b/g, 'int -> int -> bool'], [/\bint arrow, then int arrow bool\b/g, 'int -> (int -> bool)'],
  [/\bold i greater-than j\b/g, 'old i > j'], [/\bA, if and only if B, if and only if C\b/g, 'A <-> B <-> C'],
  [/\bfunction add, 'a, set 'a, colon, set 'a/g, "function add 'a (set 'a): set 'a"],
];
const written = t => WRITTEN.reduce((s, [re, to]) => s.replace(re, to), t);
const mmss = f => { const s = Math.floor(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
writeFileSync(join(out, 'chapters.txt'), TL.chapters.map((c, i) => `${mmss(i === 0 ? 0 : c.from)} ${c.name}`).join('\n') + '\n');
const ts = t => { const ms = Math.round(t * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${written(cur.map(w => w.w).join(' '))}\n\n`; cur = []; };
  // never cut a caption inside a spoken form ("C V C five"), or it can't be turned into its written form
  const ws = timing[it.id].words, ends = []; { let at = 0; for (const w of ws) { at += w.w.length; ends.push(at); at += 1; } }
  const raw = ws.map(w => w.w).join(' '), hold = new Set();
  for (const [re] of WRITTEN) for (const m of raw.matchAll(re)) ends.forEach((e, i) => { if (e > m.index && e < m.index + m[0].length) hold.add(i); });
  let wi = -1;
  for (const w of ws) { wi++; cur.push(w); if (hold.has(wi)) continue; if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(); }
  flush();
}
writeFileSync(join(out, 'why3-guide-part5.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
