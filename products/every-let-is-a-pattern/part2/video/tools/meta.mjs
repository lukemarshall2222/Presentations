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
  [/\bEye dee, at, three to seven\b/g, 'id @ 3..=7'],
  [/\bfirst, underscore, third, underscore, fifth\b/g, '(first, _, third, _, fifth)'],
  [/\bfour bar five bar six, if why\b/g, '4 | 5 | 6 if y'],
  [/\bex equals Some of five\b/g, 'x = Some(5)'],
  [/\bif en equals why\b/g, 'if n == y'],
  [/\ben equals ten\b/g, 'n = 10'],
  [/\bSome of underscore ess\b/g, 'Some(_s)'],
  [/\bSome of underscore\b/g, 'Some(_)'],
  [/\bSome of Hello\b/g, 'Some("Hello!")'],
  [/\bSome of four\b/g, 'Some(4)'],
  [/\bSome of five\b/g, 'Some(5)'],
  [/\bSome of ten\b/g, 'Some(10)'],
  [/\bSome of ex\b/g, 'Some(x)'],
  [/\bSome of why\b/g, 'Some(y)'],
  [/\bSome of en\b/g, 'Some(n)'],
  [/\bex colon ay\b/g, 'x: a'],
  [/\bwhy colon bee\b/g, 'y: b'],
  [/\bex colon ex\b/g, 'x: x'],
  [/\bwhy colon why\b/g, 'y: y'],
  [/\bex colon zero\b/g, 'x: 0'],
  [/\bwhy colon zero\b/g, 'y: 0'],
  [/\bex colon\b/g, 'x:'],
  [/\btwenty twenty-four\b/g, '2024'],
  [/\btwo fifty-five\b/g, '255'],
  [/\bone sixty\b/g, '160'],
  [/\bunderscore ex\b/g, '_x'],
  [/\bunderscore ess\b/g, '_s'],
  [/\bChange Color\b/g, 'ChangeColor'],
  [/\bH S V\b/g, 'Hsv'],
  [/\bR G B\b/g, 'Rgb'],
  [/\bthe at sign\b/g, 'the @ sign'],
  [/\b[Ee]ye dee\b/g, 'id'],
  [/\b[Dd]ot dot\b/g, '..'],
  [/\band-and\b/g, '&&'],
  [/\b[Ee]x\b/g, 'x'],
  [/\bwhy\b/g, 'y'],
  [/\bzed\b/g, 'z'],
  [/\bay\b/g, 'a'],
  [/\bbee\b/g, 'b'],
  [/\ben\b/g, 'n'],
  [/\baitch\b/g, 'h'],
  [/\bess\b/g, 's'],
  [/\bvee\b/g, 'v'],
  [/\bar\b/g, 'r'],
  [/\bgee\b/g, 'g'],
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
