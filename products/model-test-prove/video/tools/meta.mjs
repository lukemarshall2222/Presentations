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
let n = 0, srt = '';
for (const it of TL.items) {
  if (it.type !== 'scene') continue;
  const off = it.from / FPS + LEAD; let cur = [];
  const flush = () => { if (!cur.length) return; srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + cur[cur.length - 1].e + 0.15)}\n${cur.map(w => w.w).join(' ')}\n\n`; cur = []; };
  for (const w of timing[it.id].words) { cur.push(w); if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(); }
  flush();
}
// captions show code as written, not the spoken forms the narration uses (script.mjs comment)
const WRITTEN = [[/core result Result map/g, 'core.result.Result.map'], [/core option Option map/g, 'core.option.Option.map'], [/core result dot lean/g, 'CoreResult.lean'],
  [/L-L-B-C/g, 'LLBC'], [/rust fun/g, 'rust_fun'], [/rust type/g, 'rust_type'], [/rust const/g, 'rust_const'], [/rust trait impl/g, 'rust_trait_impl'], [/rust trait/g, 'rust_trait'],
  [/partial fixpoint/g, 'partial_fixpoint'], [/make extract lean std/g, 'make extract-lean-std'], [/verify test/g, '#[verify::test]'], [/results dot R-S/g, 'results.rs'],
  [/make cargo test/g, 'make cargo-test'], [/make test results/g, 'make test-results.rs'], [/hash guard/g, '#guard'], [/test doubled reduces to unit/g, '(test_doubled).reducesTo ()'],
  [/Map spec Ok/g, 'map.spec_Ok'], [/step star, plus infer post/g, 'step* +inferPost'], [/infer post/g, '+inferPost'], [/step star/g, 'step*'], [/step simps/g, 'step_simps'],
  [/call once/g, 'call_once'], [/with W-fail/g, '--wfail'], [/emit JSON/g, '-emit-json'], [/translation dot JSON/g, 'translation.json'], [/def I-D/g, 'def_id'],
  [/impl trait is builtin/g, 'impl_trait_is_builtin'], [/Funs External/g, 'FunsExternal'], [/U thirty-two max/g, 'U32::MAX'], [/at step\b/g, '@[step]'], [/C-I/g, 'CI']];
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
