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
const WRITTEN = [[/\bB TREE\b/g, 'BTREE'], [/\bB tree\b/g, 'BTree'], [/\b[Tt]ick a\b/g, "'a"], [/\btick b\b/g, "'b"],
  [/\b[Pp]rint tree\b/g, 'printtree'], [/\b[Ww]hile stat\b/g, 'whilestat'], [/\brepeat stat\b/g, 'repeatstat'], [/\bif stat\b/g, 'ifstat'],
  [/\bvars in exp\b/g, 'varsInExp'], [/\bis taut\b/g, 'isTaut'], [/\bassign ([xy])\b/g, 'assign$1'], [/\bG C D\b/g, 'gcd'],
  [/\bfib C C\b/g, 'fibcc'], [/\bfact C C\b/g, 'factcc'], [/\bk one\b/g, 'k1'], [/\bk two\b/g, 'k2'], [/\b[Vv]oid pointer\b/g, 'void *'],
  [/\bstring compare\b/g, 'strcmp'], [/\bint less-than\b/g, 'intLt'], [/\bint equals\b/g, 'intEq'], [/\band also\b/g, 'andalso'], [/\bor else\b/g, 'orelse'],
  [/\bI dot L T\b/g, 'I.lt'], [/\bI dot E Q\b/g, 'I.eq'], [/\bI dot item\b/g, 'I.item'], [/\bInt dot toString\b/g, 'Int.toString'],
  [/\bText I O dot print\b/g, 'TextIO.print'], [/\bcolon greater-than\b/g, ':>']];
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
