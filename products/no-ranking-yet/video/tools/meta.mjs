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
const WRITTEN = [[/G-nat prove/g, 'GNATprove'], [/A-C-S-L/g, 'ACSL'], [/E-A-C-S-L/g, 'E-ACSL'], [/Why three/g, 'Why3'], [/\bKok\b/g, 'Coq'],
  [/C-V-C four/g, 'CVC4'], [/C-V-C five/g, 'CVC5'], [/Z three/g, 'Z3'], [/S-E-L four/g, 'seL4'], [/F star/g, 'F*'], [/Creu-zoh/g, 'Creusot'], [/C-B-M-C/g, 'CBMC'],
  [/SPARK N-A-C-L/g, 'SPARKNaCl'], [/Tweet N-A-C-L/g, 'TweetNaCl'], [/E-D two-five-five-one-nine/g, 'Ed25519'], [/Em-bench/g, 'EMBENCH'], [/min-ver/g, 'minver'], [/A-P-Is/g, 'APIs'], [/pop heap/g, 'pop_heap'],
  [/Show-liss/g, 'SHOLIS'], [/D-O one-seventy-eight C/g, 'DO-178C'], [/Propa F-P/g, 'PropaFP'], [/D-Real/g, 'dReal'], [/L-P Paver/g, 'LPPaver'], [/T-L-A plus/g, 'TLA+'],
  [/pragma assume/g, 'pragma Assume'], [/SPARK mode off/g, 'SPARK_Mode => Off'], [/S-M-T/g, 'SMT'], [/V-Cs/g, 'VCs'], [/V-C\b/g, 'VC'], [/G-P-T four-oh/g, 'GPT-4o'],
  [/M-L-K-E-M/g, 'ML-KEM'], [/k-L-O-C/g, 'kLOC'], [/A-I\b/g, 'AI'], [/A-E-S/g, 'AES']];
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
