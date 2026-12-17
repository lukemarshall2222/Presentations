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
const WRITTEN = [[/front of house, hosting, add to waitlist/g, 'front_of_house::hosting::add_to_waitlist'], [/absolute call is crate,/g, 'absolute call is crate::'],
  [/crate, garden, vegetables, Asparagus/g, 'crate::garden::vegetables::Asparagus'], [/source main dot R-S/g, 'src/main.rs'], [/source lib dot R-S/g, 'src/lib.rs'], [/main dot R-S/g, 'main.rs'], [/lib dot R-S/g, 'lib.rs'],
  [/garden slash mod dot R-S/g, 'garden/mod.rs'], [/garden dot R-S/g, 'garden.rs'], [/mod dot R-S/g, 'mod.rs'], [/cargo dot toml/gi, 'Cargo.toml'], [/rust-C/g, 'rustc'],
  [/dash dash lib/g, '--lib'], [/dash dash bin/g, '--bin'], [/bin slash second/g, 'bin/second.rs'], [/source bin/g, 'src/bin'],
  [/E zero six oh three/g, 'E0603'], [/E zero six one six/g, 'E0616'], [/E zero four five one/g, 'E0451'], [/A-P-I/g, 'API'],
  [/crate, front of house, hosting, add to waitlist/g, 'crate::front_of_house::hosting::add_to_waitlist'], [/crate, garden, vegetables, Asparagus/g, 'crate::garden::vegetables::Asparagus'],
  [/super, deliver order/g, 'super::deliver_order'], [/front of house/g, 'front_of_house'], [/back of house/g, 'back_of_house'], [/add to waitlist/g, 'add_to_waitlist'],
  [/seat at table/g, 'seat_at_table'], [/take order/g, 'take_order'], [/serve order/g, 'serve_order'], [/take payment/g, 'take_payment'],
  [/eat at restaurant/g, 'eat_at_restaurant'], [/fix incorrect order/g, 'fix_incorrect_order'], [/cook order/g, 'cook_order'], [/deliver order/g, 'deliver_order'],
  [/seasonal fruit/g, 'seasonal_fruit'], [/customer experience/g, 'customer_experience'], [/order one/g, 'order1'], [/order two/g, 'order2'],
  [/Cargo new, my project/g, 'cargo new my-project'], [/cargo new restaurant/g, 'cargo new restaurant'], [/mod garden/g, 'mod garden'], [/pub mod hosting/gi, 'pub mod hosting'],
  [/has a front_of_house,/g, 'has a front of house,'], [/and a back_of_house,/g, 'and a back of house,']];
for (const [re, w] of WRITTEN) srt = srt.replace(re, w);
writeFileSync(join(out, SLUG + '.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
