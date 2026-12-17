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
  [/\bWhy3 prove dash a\b/g, 'why3 prove -a'], [/\bWhy3 show transformations\b/g, 'why3 show transformations'],
  [/\brewrite E Q with zero\b/g, 'rewrite eq with 0'], [/\brewrite E Q\b/g, 'rewrite eq'], [/\brewrite list\b/g, 'rewrite_list'],
  [/\brewrite e with zero, zero\b/g, 'rewrite e with 0, 0'], [/\b([Ss])ubst all\b/g, '$1ubst_all'],
  [/\b([Ii])nline (goal|all|trivial)\b(?! attribute)/g, '$1nline_$2'], [/\binline trivial attribute\b/g, 'inline:trivial attribute'],
  [/\b([Ss])wap two\b/g, '$1wap2'], [/\b([Aa])t three passes\b/g, '$1t3 passes'], [/\band at three\b/g, 'and at3'],
  [/\bno def\b/g, 'nodef'], [/\bmeta rewrite def\b/g, 'meta rewrite_def'], [/\blike square here\b/g, 'like sqr here'],
  [/\bcompute max steps\b/g, 'compute_max_steps'], [/\bintroduce premises\b/g, 'introduce_premises'],
  [/\bH rec\b/g, 'Hrec'], [/\b([pnlx]) one\b/g, '$11'],
  [/\b([Ii])nduction arg T Y lex\b/g, '$1nduction_arg_ty_lex'], [/\b([Ii])nduction T Y lex\b/g, '$1nduction_ty_lex'],
  [/\binduction P R\b/g, 'induction_pr'], [/\binversion P R\b/g, 'inversion_pr'],
  [/\bClear but\b/g, 'clear_but'], [/\bh twenty-(three|five)\b/g, (_, d) => (d === 'three' ? 'h23' : 'h25')],
  [/\bremove unused colon dependency\b/g, 'remove_unused:dependency'], [/\bremove unused colon remove constant\b/g, 'remove_unused:remove_constant'],
  [/\bRemove unused\b/g, 'remove_unused'],
  [/\bSimplify (formula|array)\b/g, 'simplify_$1'], [/\bSimplify trivial quantification\b/g, 'simplify_trivial_quantification'],
  [/\bSimplify recursive definition\b/g, 'simplify_recursive_definition'],
  [/\b[Ee]liminate (algebraic|definition|recursion|if|let|inductive|builtin)\b/g, 'eliminate_$1'],
  [/\bencoding S M T\b/g, 'encoding_smt'], [/\bencoding T P T P\b/g, 'encoding_tptp'],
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
writeFileSync(join(out, 'why3-guide-part10.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
