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
  // files, paths and the program's own name (longest first)
  [/target, debug, mini-grep/g, 'target/debug/minigrep'], [/[Mm]ini-grep/g, 'minigrep'], [/rip-grep/g, 'ripgrep'], [/crates dot I-O/g, 'crates.io'],
  [/source, lib dot R-S/g, 'src/lib.rs'], [/(main|lib) dot R-S/g, '$1.rs'], [/(poem|sample) dot T-X-T/g, '$1.txt'],
  // the standard library
  [/Env, then args, is clear/g, 'env::args is clear'], [/[Ee]nv args O-S/g, 'env::args_os'], [/[Ee]nv args/g, 'env::args'], [/O-S string/g, 'OsString'], [/hex F-F/g, '0xFF'], [/std env/g, 'std::env'], [/std error/g, 'std::error'],
  [/a vec of strings/g, 'a Vec<String>'], [/a slice of strings/g, 'a [String] slice'], [/F-S module/g, 'fs module'], [/read to string/g, 'read_to_string'],
  [/I-O result of String/g, 'io::Result<String>'], [/process exit/g, 'process::exit'], [/unwrap or else/g, 'unwrap_or_else'],
  [/box dyn error/g, 'Box<dyn Error>'], [/unused result/g, 'unused Result'], [/This result may be an err/g, 'This Result may be an Err'], [/return errors as results/g, 'return errors as Result'],
  // our own names
  [/([Cc])onfig dot query/g, '$1onfig.query'], [/([Cc])onfig dot file path/g, '$1onfig.file_path'], [/Config new/g, 'Config::new'], [/String new/g, 'String::new'], [/Config build/g, 'Config::build'],
  [/Parse config/g, 'parse_config'], [/parse config/g, 'parse_config'], [/Query and file path say/g, 'query and file_path say'], [/and file path is/g, 'and file_path is'], [/args one/g, 'args[1]'],
  // small words that are code
  [/\bokay, unit\b/g, 'Ok(())'], [/\bokay\b/g, 'Ok'], [/\b([Aa]n|returns) err\b/g, '$1 Err'], [/and static says/g, "and 'static says"], [/Tick A\b/g, "'a"], [/becomes a question mark/g, 'becomes ?'], [/A-P-I/g, 'API']];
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
