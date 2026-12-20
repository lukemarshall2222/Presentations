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
  [/let standard in, left arrow, I-O-dot-get-standard-in/g, 'let stdin ← IO.getStdin'],
  [/let input, left arrow, standard in dot get-line/g, 'let input ← stdin.getLine'],
  [/lean, dash-dash-run, Hello[- ]dot[- ]lean/g, 'lean --run Hello.lean'],
  [/standard out, dot put-string-line/g, 'stdout.putStrLn'],
  [/I-O-dot-Real-World/g, 'IO.RealWorld'],
  [/I-O-dot-print-line/g, 'IO.println'],
  [/Char-dot-is-Whitespace/g, 'Char.isWhitespace'],
  [/let name, colon-equals/g, 'let name :='],
  [/empty parentheses/g, '()'],
  [/I-O-F-S-Stream/g, 'IO.FS.Stream'],
  [/[Pp]ut-string-line/g, 'putStrLn'],
  [/[Dd]rop-End-While/g, 'dropEndWhile'],
  [/Hello[- ]dot[- ]lean/g, 'Hello.lean'],
  [/Nat-dot-succ/g, 'Nat.succ'],
  [/\b[Ss]tandard out\b/g, 'stdout'],
  [/\b[Ss]tandard in\b/g, 'stdin'],
  [/I-O alpha/g, 'IO α'],
  [/[Gg]et-line/g, 'getLine'],
  [/Base-I-O/g, 'BaseIO'],
  [/I-O Unit/g, 'IO Unit'],
  [/s-bang/g, 's!'],
  [/R-T-S/g, 'RTS'],
  [/E-I-O/g, 'EIO'],
  [/E-S-T/g, 'EST'],
  [/I-O/g, 'IO'],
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
