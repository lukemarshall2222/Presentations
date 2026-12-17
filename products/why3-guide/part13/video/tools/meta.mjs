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
  [/\bOCaml sixty-four\b/g, 'ocaml64'], [/\bOCaml build\b(?=, with)/g, 'ocamlbuild'], [/\bdash P K G Zarith\b/g, '-pkg zarith'], [/\bZarith\b/g, 'ZArith'],
  [/\bMax sum\b/g, 'Max_sum'], [/\bmax sum dot M L\b/g, 'max_sum.ml'], [/\bmax sum\b/g, 'max_sum'], [/\bmain dot M L\b/g, 'main.ml'], [/\bA queue dot M L\b/g, 'aqueue.ml'],
  [/\bZ dot T\b/g, 'Z.t'], [/\bZ dot of int\b/g, 'Z.of_int'], [/\bZ dot add\b/g, 'Z.add'],
  [/\bmach dot int dot Int sixty-three\b/g, 'mach.int.Int63'], [/\bmach dot array dot Array sixty-three\b/g, 'mach.array.Array63'],
  [/\bF dot M dot S\b/g, 'f.M.s'], [/\bF dot M\b/g, 'f.M'], [/\bof file F\b/g, 'of file f'], [/\bof a file F\b/g, 'of a file f.mlw'],
  [/\bthe file F, two underscores, M dot M L\b/g, 'the file f__M.ml'],
  [/\bdash capital ([DL])\b/g, '-$1'], [/\bdash o\b/g, '-o'], [/\bdash dash extra config equals my dot conf\b/g, '--extra-config=my.conf'], [/\bdash dash extra config\b/g, '--extra-config'],
  [/\bdash dash (recursive|modular|config)\b/g, '--$1'],
  [/\btype T\b/g, 'type t'], [/\bfunction F\b/g, 'function f'], [/\bwhich is F X X\b/g, 'which is f x x'], [/\bprint F as percent one plus percent two\b/g, 'print f as %1 + %2'],
  [/\bmy driver dot D R V\b/g, 'mydriver.drv'], [/\bmy dot D R V\b/g, 'my.drv'], [/\bdot D R V\b/g, '.drv'], [/\bfile dot M\b/g, 'file.M'], [/\bmy dot conf\b/g, 'my.conf'],
  [/\blet double, X of type int, returning int, equals X plus X\b/g, 'let double (x: int) : int = x + x'],
  [/\bS M T lib\b/g, 'SMT-LIB'], [/\bS M T\b/g, 'SMT'], [/\bT P T P dot gen\b/g, 'tptp.gen'], [/\bT P T P\b/g, 'TPTP'], [/\bC V C five\b/g, 'cvc5'], [/\bC V C four\b/g, 'CVC4'],
  [/\bP V S\b/g, 'PVS'], [/\bdot gen\b/g, '.gen'], [/\bdot aux\b/g, '.aux'],
  [/\bprovers detection data dot conf\b/g, 'provers-detection-data.conf'], [/\bunder user local share Why3\b/g, 'under /usr/local/share/why3'],
  [/\bWhy3 CONFIG\b/g, 'WHY3CONFIG'], [/\bdot Why3 dot conf\b/g, '.why3.conf'], [/\bWhy3 dot conf\b/g, 'why3.conf'], [/\bWhy3 (extract|config)\b/g, 'why3 $1'],
  [/\bB V misc dot M L W\b/g, 'bvmisc.mlw'], [/\bL S B\b/g, 'lsb'], [/\bM S B\b/g, 'msb'], [/\bprover modifiers\b/g, 'prover_modifiers'], [/\blike prover Alt-Ergo\b/g, 'like prover alt-ergo'],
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
writeFileSync(join(out, 'why3-guide-part13.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
