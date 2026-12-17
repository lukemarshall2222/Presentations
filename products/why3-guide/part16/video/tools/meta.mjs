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
  [/\bZ three\b/g, 'Z3'], [/\bC V C five\b/g, 'cvc5'], [/\bCoq I-D-E\b/g, 'CoqIDE'], [/\bQ E D\b/g, 'Qed'], [/\bP V S\b/g, 'PVS'], [/\bX M L\b/g, 'XML'], [/\bPoly M L\b/g, 'PolyML'],
  [/\bisabelle why3 underscore J Edit\b/g, 'isabelle why3_jedit'], [/\bJ Edit\b/g, 'jEdit'], [/\bisabelle use underscore server\b/g, 'isabelle use_server'], [/\bControl W\b/g, 'Ctrl-W'],
  [/\bdash capital ([DTL])\b/g, '-$1'], [/\bdash o\b/g, '-o'], [/\bint dot Int\b/g, 'int.Int'], [/\brealized underscore theory\b/g, 'realized_theory'],
  [/\bdash dash extra dash config\b/g, '--extra-config'], [/\bwhy3 dash coq\b/g, 'why3-coq'], [/\buse f pos\b/g, 'use f_pos'], [/\bdot thy\b/g, '.thy'],
  [/\bWhy3 underscore f\b/g, 'Why3_f'], [/\bWhy3 underscore Setup\b/g, 'Why3_Setup'], [/\bwhy3 underscore (open|end)\b/g, 'why3_$1'], [/\bwhy3 underscore v c\b/g, 'why3_vc'],
  [/\b([Pp])ercent,? Why3\b/g, '% Why3'], [/\bf of x\b/g, 'f(x)'], [/\bwhy3 dot el\b/g, 'why3.el'], [/\bdash dash print dash datadir\b/g, '--print-datadir'], [/\buser dash setup\b/g, 'user-setup'],
  [/\bmake install dash bash\b/g, 'make install-bash'], [/\bdash dash enable dash infer\b/g, '--enable-infer'], [/\binfer colon loop\b/g, 'infer:loop'], [/\bdash dash list dash debug dash flags\b/g, '--list-debug-flags'],
  [/\bv c colon s p\b/g, 'vc:sp'], [/\bv c colon w p\b/g, 'vc:wp'], [/\bv c colon annotation\b/g, 'vc:annotation'], [/\bv c colon white underscore box\b/g, 'vc:white_box'],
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
writeFileSync(join(out, 'why3-guide-part16.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
