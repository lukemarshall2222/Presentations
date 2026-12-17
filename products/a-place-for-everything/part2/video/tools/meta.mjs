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
  // longest phrases first
  [/standard collections, star/g, 'std::collections::*'], [/standard collections HashMap/g, 'std::collections::HashMap'],
  [/standard C-M-P Ordering/g, 'std::cmp::Ordering'], [/standard I-O Write/g, 'std::io::Write'], [/standard I-O Result/g, 'std::io::Result'],
  [/standard fmt Result/g, 'std::fmt::Result'], [/standard I-O/g, 'std::io'], [/I-O result/g, 'IoResult'], [/I-O Result/g, 'io::Result'],
  [/fmt Result/g, 'fmt::Result'], [/C-M-P Ordering/g, 'cmp::Ordering'],
  [/front of house dot R-S/g, 'front_of_house.rs'], [/hosting dot R-S/g, 'hosting.rs'], [/lib dot R-S/g, 'lib.rs'], [/mod dot R-S/g, 'mod.rs'],
  [/Cargo dot toml/g, 'Cargo.toml'], [/crates dot I-O/g, 'crates.io'], [/R-N-G/g, 'Rng'], [/S-T-D/g, 'std'],
  [/front of house/g, 'front_of_house'], [/add to waitlist/g, 'add_to_waitlist'], [/eat at restaurant/g, 'eat_at_restaurant'],
  [/E zero four three three/g, 'E0433'], [/E zero two five two/g, 'E0252'], [/E zero six oh three/g, 'E0603'], [/E zero five eight three/g, 'E0583'], [/E zero seven six one/g, 'E0761'],
  [/zero point eight point five/g, '0.8.5'], [/zero point eight point eight/g, '0.8.8'], [/\bI-O\b/g, 'io'],
];
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${cur.map(w => w.w).join(' ')}\n\n`; cur = []; };
  // never break a cue inside a phrase the caption map rewrites (it could not match across two cues)
  const W = timing[it.id].words, starts = []; let joined = '';
  W.forEach((w, i) => { starts.push(joined.length); joined += (i ? ' ' : '') + w.w; if (i) starts[i] += 1; });
  const noBreak = new Array(W.length).fill(false);
  for (const [re] of WRITTEN) for (const m of joined.matchAll(new RegExp(re.source, 'g'))) {
    const end = m.index + m[0].length;
    W.forEach((w, i) => { if (starts[i] >= m.index && starts[i] + w.w.length < end) noBreak[i] = true; });
  }
  W.forEach((w, i) => { cur.push(w); if (!noBreak[i] && (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w)))) flush(); });
  flush();
}
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
