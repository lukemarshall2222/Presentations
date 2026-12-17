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
  [/\buse import Em became use Em\b/g, 'use import M became use M'], [/\bEm\b/g, 'm'],
  [/\bWhy M L\b/g, 'WhyML'], [/\bdot m l c f g\b/g, '.mlcfg'], [/\bM L C F G\b/g, 'MLCFG'], [/\bM L W\b/g, 'mlw'], [/\bH T M L\b/g, 'HTML'],
  [/\bDot c is\b/g, '.c is'], [/\bdot p y\b/g, '.py'], [/\bdot coma\b/g, '.coma'],
  [/\bslash slash at\b/g, '//@'], [/\bslash star at\b/g, '/*@'], [/\b([Hh])ash at\b/g, '#@'], [/\bpercent d\b/g, '%d'],
  [/\bmax array\b/g, 'max_array'], [/\ba of i\b/g, 'a[i]'], [/\ba of j\b/g, 'a[j]'], [/\ba of zero\b/g, 'a[0]'], [/\ba of ind\b/g, 'a[ind]'],
  [/\bL one\b/g, 'L1'], [/\bL two\b/g, 'L2'], [/\bthe array zero, one\b/g, 'the array [0, 1]'],
  [/\bC F G colon stackify\b/g, 'cfg:stackify'], [/\bC F G colon subregion analysis\b/g, 'cfg:subregion_analysis'], [/\bC F G, goto\b/g, 'cfg, goto'],
  [/\bWhy3 P P\b/g, 'why3 pp'], [/\bWhy3 W C\b/g, 'why3 wc'], [/\bWhy3 doc\b/g, 'why3 doc'], [/\bWhy3 show\b/g, 'why3 show'], [/\bdoc, P P, show and W C\b/g, 'doc, pp, show and wc'],
  [/\bS-exp\b(?!r)/g, 'sexp'], [/\bAnd dep\b/g, 'And dep'], [/\bmath par tir\b/g, 'mathpartir'], [/\bW H Y\b/g, 'WHY'], [/\bx one and x prime\b/g, "x1 and x'"],
  [/\bdash t\b/g, '-t'], [/\bDash f\b/g, '-f'], [/\bdash a\b/g, '-a'], [/\bbrace h\b/g, '{h'],
  [/\bx dot contents\b/g, 'x.contents'], [/\bg ampersand x\b/g, 'g &x'], [/\bampersand x\b/g, '&x'], [/\bref dot Ref\b/g, 'ref.Ref'],
  [/\bzero less than x, custom operator, seventeen\b/g, '0 < x :< 17'], [/\bTick L colon\b/g, "'L:"], [/\bat x tick L\b/g, "at x 'L"], [/\bBackslash x dot e\b/g, '\\ x. e'],
  [/\bbracket-at\b/g, '[@…]'], [/\bint dot Int\b/g, 'int.Int'], [/\bW colon diverges colon N\b/g, 'W:diverges:N'], [/\bV C colon divergent\b/g, 'vc:divergent'],
  [/\btype equals abstract\b/g, 'type = abstract'],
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
writeFileSync(join(out, 'why3-guide-part15.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
