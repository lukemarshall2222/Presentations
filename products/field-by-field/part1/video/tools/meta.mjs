#!/usr/bin/env node
/* Writes the upload sidecars next to the video: YouTube chapter list and an .srt caption file,
   both from the same timeline the video is rendered from. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { buildTimeline, FPS, LEAD } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const { SLUG } = await import(join(root, 'src', 'script.mjs'));
const TL = buildTimeline(timing);
const out = join(root, '..', 'out'); mkdirSync(out, { recursive: true });
const mmss = f => { const s = Math.floor(f / FPS); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
writeFileSync(join(out, 'chapters.txt'), TL.chapters.map((c, i) => `${mmss(i === 0 ? 0 : c.from)} ${c.name}`).join('\n') + '\n');
const ts = t => { const ms = Math.round(t * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
// captions show code as written, not the spoken forms the narration uses (script.mjs comment)
const WRITTEN = [
  // [/spoken form/g, 'code as written'], longest first
  [/Default colon colon default/g, 'Default::default()'],
  [/K, four oh two one one/g, 'K 40211'],
  [/four oh two one seven/g, '40217'],
  [/the default attribute/g, '#[default]'],
  [/a method called E-Q/g, 'a method called eq'],
  [/Colon question mark/g, '{:?}'],
  [/colon question mark/g, '{:?}'],
  [/four oh two one one/g, '40211'],
  [/Unwrap-or-default/g, 'unwrap_or_default'],
  [/unwrap-or-default/g, 'unwrap_or_default'],
  [/method, compare,/g, 'method, cmp,'],
  [/partial compare/g, 'partial_cmp'],
  [/backslash zero/g, '\\0'],
  [/Assert-equals/g, 'assert_eq!'],
  [/assert-equals/g, 'assert_eq!'],
  [/f-thirty-two/g, 'f32'],
  [/f-sixty-four/g, 'f64'],
  [/Not-a-number/g, 'NaN'],
  [/not-a-number/g, 'NaN'],
  [/Partial E-Q/g, 'PartialEq'],
  [/partial E-Q/g, 'PartialEq'],
  [/Partial ord/g, 'PartialOrd'],
  [/partial ord/g, 'PartialOrd'],
  [/B-tree set/g, 'BTreeSet'],
  [/on-bird/g, 'on_bird'],
  [/To-vec/g, 'to_vec'],
  [/to-vec/g, 'to_vec'],
  [/in-log/g, 'in_log'],
  [/E-Q/g, 'Eq'],
];
const written = t => WRITTEN.reduce((s, [re, to]) => s.replace(re, to), t);
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${written(cur.map(w => w.w).join(' '))}\n\n`; cur = []; };
  // never cut a caption inside a spoken form, or it can't be turned into its written form
  const ws = timing[it.id].words, ends = []; { let at = 0; for (const w of ws) { at += w.w.length; ends.push(at); at += 1; } }
  const raw = ws.map(w => w.w).join(' '), hold = new Set();
  for (const [re] of WRITTEN) for (const m of raw.matchAll(re)) ends.forEach((e, i) => { if (e > m.index && e < m.index + m[0].length) hold.add(i); });
  let wi = -1;
  for (const w of ws) { wi++; cur.push(w); if (hold.has(wi)) continue; if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(); }
  flush();
}
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
