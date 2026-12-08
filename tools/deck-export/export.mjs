#!/usr/bin/env node
/* Deck to video. Usage:
     node export.mjs <deck folder | project folder> [--out file.mp4] [--frames A-B] [--crf N] [--concurrency N]
   Writes <project>/out/<name>.mp4, plus <name>.chapters.txt (paste into a YouTube description)
   and <name>.srt (upload as subtitles). Needs network access for the deck's fonts and libraries. */
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const pos = args.filter((a, i) => !a.startsWith('--') && !(args[i - 1] || '').startsWith('--'));
if (!pos[0]) { console.error('usage: node export.mjs <deck or project folder> [--out file.mp4] [--frames A-B] [--crf N] [--concurrency N]'); process.exit(2); }
let deck = resolve(pos[0]);
if (!existsSync(join(deck, 'lib', 'player.js')) && existsSync(join(deck, 'deck', 'lib', 'player.js'))) deck = join(deck, 'deck');
if (!existsSync(join(deck, 'lib', 'player.js'))) { console.error(`not a browser deck: ${deck}`); process.exit(2); }
const project = dirname(deck);
// products/never-late -> never-late; products/pause-and-plot/part2 -> pause-and-plot-part2
const name = /^part/.test(basename(project)) ? `${basename(dirname(project))}-${basename(project)}` : basename(project);
const outFile = resolve(opt('--out', join(project, 'out', `${name}.mp4`)));
mkdirSync(dirname(outFile), { recursive: true });
const FPS = 30;

const t0 = Date.now();
process.stdout.write(`${name}: bundling … `);
const serveUrl = await bundle({ entryPoint: join(here, 'src', 'index.tsx'), publicDir: deck });
process.stdout.write('surveying … ');
const composition = await selectComposition({ serveUrl, id: 'Deck', timeoutInMilliseconds: 180000, logLevel: 'error' });
const { scenes } = composition.props;
const total = composition.durationInFrames;
const hms = f => { const s = Math.floor(f / FPS); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return `${h ? h + ':' + String(m).padStart(2, '0') : m}:${String(s % 60).padStart(2, '0')}`; };
console.log(`${scenes.length} scenes, ${scenes.reduce((a, s) => a + s.sfx.length, 0)} sound effects, ${hms(total)}`);

// chapters: one per deck section, named after its first frame
const chapters = [];
for (const s of scenes) if (!chapters.length || chapters[chapters.length - 1].section !== s.section) chapters.push({ section: s.section, from: s.from, title: s.title });
const stem = outFile.replace(/\.mp4$/, '');
writeFileSync(`${stem}.chapters.txt`, chapters.map((c, i) => `${hms(i ? c.from : 0)} ${c.title}`).join('\n') + '\n');

// captions: sentences (or up to 12 words) from the narration's word times
const ts = t => { const ms = Math.round(t * 1000); const p = (n, w = 2) => String(n).padStart(w, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
let n = 0, srt = '';
for (const s of scenes) {
  const off = s.from / FPS; let cur = [];
  const flush = next => { if (!cur.length) return; const end = Math.min(next ?? s.duration, cur[cur.length - 1].s + 2.5); srt += `${++n}\n${ts(off + cur[0].s)} --> ${ts(off + Math.max(end, cur[0].s + 0.4))}\n${cur.map(w => w.w).join(' ')}\n\n`; cur = []; };
  s.words.forEach((w, i) => { cur.push(w); if (/[.?!]$/.test(w.w) || cur.length >= 12 || (cur.length >= 7 && /[,;:]$/.test(w.w))) flush(s.words[i + 1] && s.words[i + 1].s); });
  flush();
}
writeFileSync(`${stem}.srt`, srt);

const fr = opt('--frames');
const frameRange = fr ? fr.split('-').map(Number) : null;
let lastPct = -1;
await renderMedia({
  composition, serveUrl, codec: 'h264', crf: +opt('--crf', 23), outputLocation: outFile, inputProps: composition.props,
  frameRange, concurrency: opt('--concurrency') ? +opt('--concurrency') : null, timeoutInMilliseconds: 180000, logLevel: 'error',
  onProgress: ({ progress }) => { const p = Math.floor(progress * 20) * 5; if (p !== lastPct) { lastPct = p; process.stdout.write(`${p}% `); } },
});
console.log(`\n${outFile}  (${Math.round((Date.now() - t0) / 1000)} s)`);
