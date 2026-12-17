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
  [/\bI-D-E\b/g, 'IDE'], [/Split V C/g, 'Split VC'], [/split V C/g, 'split_vc'], [/\bdash a\b/g, '-a'], [/int dot Int/g, 'int.Int'], [/H inst\b/g, 'Hinst'],
  [/split goal full/g, 'split_goal_full'], [/split premise full/g, 'split_premise_full'], [/split all full/g, 'split_all_full'], [/split goal/g, 'split_goal'],
  [/split premise/g, 'split_premise'], [/split all\b/g, 'split_all'], [/split intro\b/g, 'split_intro'], [/stop split/g, 'stop_split'], [/Stop split/g, 'stop_split'], [/[Cc]ase split\b/g, 'case_split'],
  [/intros n two/g, 'intros_n 2'], [/introduce premises/g, 'introduce_premises'], [/inst rem/g, 'inst_rem'], [/use th\b/g, 'use_th'],
  [/destruct rec/g, 'destruct_rec'], [/destruct term subst/g, 'destruct_term_subst'], [/destruct term/g, 'destruct_term'], [/hide and clear/g, 'hide_and_clear'],
  [/zero is even/g, 'zero_is_even'], [/is zero, zero/g, 'is_zero 0'], [/is even zero/g, 'is_even 0'], [/is zero x/g, 'is_zero x'], [/is even x/g, 'is_even x'],
  [/\bf one\b/g, 'f1'], [/\bf two\b/g, 'f2'], [/\bh one\b/g, 'h1'], [/\bp one equals/g, 'p1 equals'], [/\bp two x\b/g, 'p2 x'], [/\bas x zero\b/g, 'as x0'],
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
writeFileSync(join(out, 'why3-guide-part9.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
