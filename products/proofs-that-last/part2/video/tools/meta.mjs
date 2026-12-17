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
const WRITTEN = [[/step star question/gi, 'step*?'], [/step star/gi, 'step*'], [/A-grind/g, 'agrind'], [/\bscalar decreasing tactic\b/g, 'scalar_decr_tac'], [/the scalar tactic/g, 'scalar_tac'],
  [/U thirty-two max/g, 'U32.max'], [/U thirty-two/g, 'U32'], [/B-V-ify/g, 'bvify'], [/B-V tack/g, 'bv_tac'], [/nat-ify/g, 'natify'], [/Z-mod-ify/g, 'zmodify'], [/Z mod n/g, 'ZMod n'],
  [/simp lists/g, 'simp_lists'], [/simp scalar/g, 'simp_scalar'], [/simp ifs/g, 'simp_ifs'], [/M-assert/g, 'massert'], [/at step\b/g, '@[step]'], [/max heartbeats/g, 'maxHeartbeats'],
  [/split conjunctions/g, 'split_conjs'], [/FIPS two-oh-three/g, 'FIPS 203'], [/plus non-lin/g, '+nonLin'],
  // Part 2 (Modulo 3329)
  [/M L KEM/g, 'ML-KEM'], [/N-T-T/g, 'NTT'], [/Z-ify/g, 'zify'], [/Z mod q/g, 'ZMod q'], [/Z mod\b/g, 'ZMod'], [/field simp/g, 'field_simp'], [/simp all/g, 'simp_all'],
  [/reduce add mont reduce/g, 'reduce_add_mont_reduce'], [/compress coeff spec aux/g, 'compress_coeff.spec_aux'], [/compress coeff spec/g, 'compress_coeff.spec'],
  [/thirty-three twenty-nine/g, '3329'], [/thirty-three twenty-eight/g, '3328'], [/thirty-three twenty-seven/g, '3327'], [/one sixty-nine/g, '169'],
  [/forty-seven eleven/g, '4711'], [/twenty-five fifty/g, '2550'], [/fifty thousand two hundred/g, '50,200'], [/eight thirty-three/g, '833'], [/twenty-four ninety-six/g, '2496'],
  [/two to the sixteen/g, '2^16'], [/two to the eight/g, '2^8'], [/two to the d\b/g, '2^d'], [/two hundred and fifty-six/g, '256'], [/a at i, bang/g, 'a[i]!'], [/\ba one\b/g, 'a1'],
  [/a mul\b/g, 'amul'], [/a inv q\b/g, 'ainvq'], [/inv q\b/g, 'invq']];
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
