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
  [/the test attribute/g, '#[test]'], [/the ignore attribute/g, '#[ignore]'], [/marked C-F-G test/g, 'marked #[cfg(test)]'], [/no C-F-G test/g, 'no #[cfg(test)]'],
  [/C-F-G is for/g, 'cfg is for'], [/through assert, or assert E-Q/g, 'through assert! or assert_eq!'],
  [/cargo test, dash dash, dash dash help/g, 'cargo test -- --help'], [/cargo test, dash dash help/g, 'cargo test --help'],
  [/test threads equals one/g, '--test-threads=1'], [/then show output/g, 'then --show-output'], [/no fail fast/g, '--no-fail-fast'],
  [/Dash dash include ignored/g, '--include-ignored'], [/Dash dash ignored/g, '--ignored'], [/dash dash test/g, '--test'],
  [/Cargo test one hundred/g, 'cargo test one_hundred'], [/cargo test one hundred/g, 'cargo test one_hundred'], [/Cargo test add/g, 'cargo test add'],
  [/tests, one hundred/g, 'tests::one_hundred'], [/I got the value eight/g, '"I got the value 8"'], [/I got the value four/g, '"I got the value 4"'],
  [/one with four, one with eight/g, 'one with 4, one with 8'], [/test with eight/g, 'test with 8'], [/test with four/g, 'test with 4'],
  [/tests, common, mod dot R-S/g, 'tests/common/mod.rs'], [/tests, common dot R-S/g, 'tests/common.rs'], [/That mod dot R-S/g, 'That mod.rs'],
  [/say mod common/g, 'say mod common;'], [/common setup/g, 'common::setup()'], [/source, lib dot R-S/g, 'src/lib.rs'], [/main dot R-S/g, 'main.rs'], [/the dot R-S/g, 'the .rs'],
  [/next to source/g, 'next to src'], [/Internal adder/g, 'internal_adder'], [/internal adder/g, 'internal_adder'],
  [/Running zero tests/g, '"running 0 tests"'], [/Running tests\/common\.rs/g, '"Running tests/common.rs"']];
const written = t => WRITTEN.reduce((a, [re, w]) => a.replace(re, w), t);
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
