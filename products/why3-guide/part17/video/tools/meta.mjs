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
  [/\bT true, T false\b/g, 't_true, t_false'], [/\band T or joins\b/g, 'and t_or joins'],
  [/\bCreate P symbol\b/g, 'create_psymbol'], [/\bL symbol\b/g, 'lsymbol'], [/\bP S app\b/g, 'ps_app'],
  [/\bcreate P R symbol\b/g, 'create_prsymbol'], [/\bAdd prop decl\b/g, 'add_prop_decl'], [/\badd param decl\b/g, 'add_param_decl'],
  [/\bInit config\b/g, 'init_config'], [/\bget main\b/g, 'get_main'], [/\bFilter provers\b/g, 'filter_provers'], [/\bmax binding\b/g, 'max_binding'],
  [/\bprove task starts\b/g, 'prove_task starts'], [/\bWait on call\b/g, 'wait_on_call'],
  [/\bint dot Int\b/g, 'int.Int'], [/\bref dot Ref\b/g, 'ref.Ref'], [/\binfix plus\b/g, 'infix +'],
  [/\bT app infer\b/g, 't_app_infer'], [/\bF S app\b/g, 'fs_app'], [/\bCreate V symbol\b/g, 'create_vsymbol'], [/\bT var turns\b/g, 't_var turns'], [/\bT forall close\b/g, 't_forall_close'],
  [/\b(then add )goals three and four\b/gi, '$1goals 3 and 4'], [/\bgoal four\b/g, 'goal4'],
  [/\b[Ss]plit theory\b(?= (computes|hands))/g, 'split_theory'], [/\bwith use export\b/g, 'with use_export'],
  [/\bpush negations down to this goal\b/g, 'push_negations_down to this goal'], [/\bTrans dot goal\b/g, 'Trans.goal'],
  [/\bPtree helpers\b/g, 'Ptree_helpers'], [/\bT const, T app\b/g, 'tconst, tapp'], [/\bD prop\b/g, 'Dprop'], [/\bE fun\b/g, 'Efun'], [/\bD let\b/g, 'Dlet'],
  [/\bM L W printer\b/g, 'Mlw_printer'], [/\bTyping dot type M L W file\b/g, 'Typing.type_mlw_file'], [/\bnext pos\b/g, 'next_pos'], [/\bwith marker\b/g, 'with_marker'],
  [/\bwith read module\b/g, 'with read_module'], [/\bf two\b/g, 'f2'], [/\bbang x\b/g, '!x'], [/\bC fun\b/g, 'c_fun'], [/\blet sym\b/g, 'let_sym'],
  [/\bV C set to true\b/g, 'vc set to true'], [/\bV C colon annotation\b/g, 'vc:annotation'], [/\bV C generation\b/g, 'VC generation'],
  [/\bmodel trace attribute\b/g, 'model_trace attribute'], [/\bwith interpret error\b/g, 'with --interpret-error'],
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
writeFileSync(join(out, 'why3-guide-part17.srt'), srt);
// the local player page (../deck) reads these
const deck = join(root, '..', 'deck'); mkdirSync(deck, { recursive: true });
writeFileSync(join(deck, 'chapters.js'), `const CHAPTERS = ${JSON.stringify(TL.chapters.map((c, i) => ({ name: c.name, t: i === 0 ? 0 : +(c.from / FPS).toFixed(2) })))};\n`);
writeFileSync(join(deck, 'video.json'), JSON.stringify({ seconds: +(TL.total / FPS).toFixed(2) }) + '\n'); // the viewer reads the runtime from this
writeFileSync(join(deck, 'captions.vtt'), 'WEBVTT\n\n' + srt.replace(/(\d\d:\d\d:\d\d),(\d\d\d)/g, '$1.$2'));
console.log(`chapters.txt (${TL.chapters.length}), srt (${n} cues), total ${mmss(TL.total)}`);
