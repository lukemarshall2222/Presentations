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
  [/cargo new adder, dash dash lib/g, 'cargo new adder --lib'], [/the test attribute/g, 'the #[test] attribute'], [/under the #\[test\] attribute/g, 'under #[test]'],
  [/tests, it works/g, 'tests::it_works'], [/It says okay/g, 'It says ok'], [/\bokay, with nothing/g, 'Ok, with nothing'],
  [/\berr, with a reason/g, 'Err, with a reason'], [/if an err is/g, 'if an Err is'],
  [/Add two should add two/g, 'add_two should add two'], [/Add two, called with two/g, 'add_two, called with 2'], [/Break add two/g, 'Break add_two'],
  [/a plus ten/g, 'a + 10'], [/a minus fifty/g, 'a - 50'], [/Calling panic yourself/g, 'Calling panic! yourself'],
  [/[Aa]ssert E-Q/g, 'assert_eq!'], [/[Aa]ssert N-E/g, 'assert_ne!'], [/Assert takes/g, 'assert! takes'], [/Assert, for a condition/g, 'assert!, for a condition'],
  [/write assert, with two equals signs/g, 'write assert!, with two equals signs'], [/plain assert,/g, 'plain assert!,'], [/assert not can hold/g, 'assert !can_hold'],
  [/result equals equals four/g, 'result == 4'], [/method can hold/g, 'method can_hold'], [/In can hold/g, 'In can_hold'], [/Use super star/g, 'use super::*'],
  [/partial E-Q/g, 'PartialEq'], [/result dot contains Carol/g, 'result.contains("Carol")'], [/Greeting takes a name/g, 'greeting takes a name'], [/print line/g, 'println!'],
  [/Guess new, two hundred/g, 'Guess::new(200)'], [/Guess new\b/g, 'Guess::new'], [/Put should panic/g, 'Put should_panic'], [/also be should panic/g, 'also be should_panic'], [/plain should panic/g, 'plain should_panic'], [/Should panic, for/g, 'should_panic, for'],
  [/Expected takes/g, 'expected takes'], [/less than or equal to a hundred/g, 'less than or equal to 100'], [/parse int error, invalid digit/g, 'ParseIntError { kind: InvalidDigit }'],
  [/use the question mark/g, 'use ?'], [/The question mark returned/g, 'The ? returned']];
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
