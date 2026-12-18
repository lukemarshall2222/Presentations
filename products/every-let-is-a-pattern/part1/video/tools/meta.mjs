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
  [/ay is at index zero, b is at index one, c is at index two/g, 'a is at index 0, b is at index 1, c is at index 2'],
  [/Let x, y, z, in brackets, equals one, two, three/g, 'let (x, y, z) = (1, 2, 3)'],
  [/at the end, x equals Some of five, y equals ten/g, 'at the end: x = Some(5), y = 10'],
  [/zero and ay, so index is zero and value is ay/g, '(0, \'a\'), so index is 0 and value is \'a\''],
  [/From ay to j is an early letter, from k to z/g, 'From \'a\' to \'j\' is an early letter, from \'k\' to \'z\''],
  [/one bar two bar three bar four bar five/g, '1 | 2 | 3 | 4 | 5'],
  [/let Some of x equals some option value/g, 'let Some(x) = some_option_value'],
  [/default case, x equals None/g, 'Default case, x = None'],
  [/index, value, in brackets,/g, '(index, value)'],
  [/five, dot dot equals, one/g, '5..=1'],
  [/one, dot dot equals, five/g, '1..=5'],
  [/Matched, y equals five/g, 'Matched, y = 5'],
  [/a pair of ay and three/g, '(a, 3)'],
  [/Okay of age equals age/g, 'Ok(age) = age'],
  [/inside the Okay\b/g, 'inside the Ok'],
  [/one, dot dot, five/g, '1..5'],
  [/some option value/gi, 'some_option_value'],
  [/Print coordinates/g, 'print_coordinates'],
  [/let x equals five/gi, 'let x = 5'],
  [/Some of Color Red/g, 'Some(Color::Red)'],
  [/ampersand, x, y/g, '&(x, y)'],
  [/The letter c\b/g, 'The letter \'c\''],
  [/Some of fifty/g, 'Some(50)'],
  [/Some of five/g, 'Some(5)'],
  [/\blet else\b/g, 'let...else'],
  [/x colon i thirty-two/g, 'x: i32'],
  [/Ok of value/g, 'Ok(value)'],
  [/Some of six/g, 'Some(6)'],
  [/One bar two/g, '1 | 2'],
  [/Some of i\b/g, 'Some(i)'],
  [/Some of x\b/g, 'Some(x)'],
  [/Some of y\b/g, 'Some(y)'],
  [/\breceive\b/g, 'recv'],
  [/\bF N foo\b/g, 'fn foo'],
  [/you eight/g, 'u8'],
  [/and-and/g, '&&'],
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
