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
  [/\bint thirty-twos\b/g, 'int32s'], [/\bint sixty-four t star\b/g, 'int64_t *'], [/\b(u?)int thirty-two t\b/g, '$1int32_t'], [/\b(u?)int sixty-four t\b/g, '$1int64_t'],
  [/\bint thirty-two\b/g, 'int32'], [/\bint sixty-four\b/g, 'int64'], [/\bLocate max\b/g, 'locate_max'], [/\blocate max\b/g, 'locate_max'],
  [/\bget offs a j\b/g, 'get_ofs a j'], [/\bSet offs a j v\b/g, 'set_ofs a j v'], [/\ba of j\b/g, 'a[j]'], [/\ba of i\b/g, 'a[i]'], [/\bstar a\b/g, '*a'], [/\bstar p\b/g, '*p'],
  [/\bwhy3 extract, dash capital D, c,/g, 'why3 extract -D c,'], [/\bmach int library\b/g, 'mach.int library'], [/\bbuiltin expect\b/g, '__builtin_expect'],
  [/\bExtraction likely\b/g, 'extraction:likely'], [/\bextraction inline\b/g, 'extraction:inline'], [/\bextraction preserve single field\b/g, 'extraction:preserve_single_field'],
  [/\bdash dash modular\b/g, '--modular'], [/\bdash dash recursive\b/g, '--recursive'], [/\bdash o\b/g, '-o'],
  [/\bjava exception colon Runtime Exception\b/g, 'java:exception:RuntimeException'], [/\bRuntime Exception\b/g, 'RuntimeException'], [/\bjava colon constructor\b/g, 'java:constructor'], [/\bjava colon/g, 'java:'],
  [/\bjava visibility private\b/g, 'java:visibility:private'], [/\bJava class kind\b/g, 'java:class_kind'], [/\bJava implements\b/g, 'java:implements'], [/\bJava package\b/g, 'java:package'],
  [/\bCreate employee\b/g, 'create_employee'], [/\bservice id\b/g, 'service_id'], [/\bService Id\b/g, 'ServiceId'], [/\badd employee\b/g, 'add_employee'],
  [/\bhash code\b/g, 'hashCode'], [/\bhash map\b/g, 'HashMap'], [/\bcontains key\b/g, 'containsKey'],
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
writeFileSync(join(out, 'why3-guide-part14.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
