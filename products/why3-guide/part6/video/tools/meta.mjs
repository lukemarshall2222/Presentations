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
  [/\bWhy M L\b/g, 'WhyML'],
  [/zero less than x, colon less than, seventeen/g, '0 < x :< 17'],
  [/ampersand x colon ref int/g, '&x: ref int'],
  [/ref x colon int/g, 'ref x: int'],
  [/x colon equals/g, 'x :='],
  [/colon equals/g, ':='],
  [/colon less than/g, ':<'],
  [/double ampersand/g, '&&'],
  [/double bar/g, '||'],
  [/g ampersand x/g, 'g &x'],
  [/let ampersand x equals ref v/g, 'let &x = ref v'],
  [/let ref x equals v/g, 'let ref x = v'],
  [/ampersand x/g, '&x'],
  [/bang x/g, '!x'],
  [/x left arrow x plus one/g, 'x <- x + 1'],
  [/x dot f, y dot g, left arrow, a, b/g, 'x.f, y.g <- a, b'],
  [/A of i, left arrow, v,/g, 'a[i] <- v'],
  [/a of i equals zero/g, 'a[i] = 0'],
  [/assign x left arrow/g, 'assign x <-'],
  [/zero less than x, less than or equal to ten/g, '0 < x <= 10'],
  [/the dot contents/g, 'the .contents'],
  [/S dot next/g, 'S.next'],
  [/S dot Done/g, 'S.Done'],
  [/square bracket bar/g, '[|'],
  [/bar square bracket/g, '|]'],
  [/\be one\b/g, 'e1'],
  [/\be two\b/g, 'e2'],
  [/\bu three\b/g, 'u3'],
  [/\bt two\b/g, 't2'],
  [/\bu two\b/g, 'u2'],
  [/\bt one\b/g, 't1'],
  [/\bu one\b/g, 'u1'],
  [/f of tick, tick/g, 'f (tick ()) (tick ())'],
  [/tick minus tick/g, 'tick () - tick ()'],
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
writeFileSync(join(out, 'why3-guide-part6.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
