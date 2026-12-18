#!/usr/bin/env node
/* Builds src/timing.json: per scene, duration, cue times and word times (seconds).
   Uses public/audio/<ID>.json when its text still matches the script; otherwise estimates
   from the text at CPS characters a second, so scenes can be laid out before any audio exists. */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { SCENES } = await import(join(root, 'src', 'script.mjs'));
const CPS = 13.5;
const GAP = /\s*<gap ([\d.]+)>\s*/;
const out = {};
let real = 0, total = 0;
for (const sc of SCENES) {
  const body = sc.vo.replace(/\s+/g, ' ').trim();
  const spoken = body.replace(/\{[a-z0-9_-]+\}\s*/gi, '').replace(/\s*<gap [\d.]+>\s*/g, ' ').replace(/\s+/g, ' ').trim();
  const p = join(root, 'public', 'audio', `${sc.id}.json`);
  if (existsSync(p)) {
    const m = JSON.parse(readFileSync(p, 'utf8'));
    if (m.script === spoken) {
      // cue times are re-derived from word times, so cues can be added or moved without new audio
      const cues = {}; let wi = 0, gk = 0, pending = [];
      for (const tok of body.split(/(\{[a-z0-9_-]+\}|<gap [\d.]+>|\s+)/i).filter(x => x && x.trim())) {
        const c = /^\{(.+)\}$/.exec(tok);
        if (c) { cues[c[1]] = m.words[Math.min(wi, m.words.length - 1)].s; pending.push(c[1]); }
        // a cue written just before a pause marks the start of the silence, not the next word
        else if (/^<gap/.test(tok)) { const g = (m.gaps || [])[gk++]; if (g) for (const k of pending) cues[k] = g.at; pending = []; }
        else if (!/^<gap/.test(tok) && /[a-z0-9]/i.test(tok)) { wi++; pending = []; } // a lone quote mark is not a word
      }
      if (wi !== m.words.length) console.warn(`${sc.id}: word count mismatch (${wi} vs ${m.words.length})`);
      out[sc.id] = { real: true, model: m.model, duration: m.duration, cues, gaps: m.gaps, words: m.words }; real++; total += m.duration; continue;
    }
    console.warn(`${sc.id}: audio is stale (script changed); using an estimate`);
  }
  // estimate: walk the tokens
  let t = 0; const cues = {}, words = [], gaps = [];
  for (const tok of body.split(/(\{[a-z0-9_-]+\}|<gap [\d.]+>|\s+)/i).filter(x => x && x.trim())) {
    let m;
    if ((m = /^\{(.+)\}$/.exec(tok))) cues[m[1]] = +t.toFixed(3);
    else if ((m = /^<gap ([\d.]+)>$/.exec(tok))) { gaps.push({ at: +t.toFixed(3), d: +m[1] }); t += +m[1]; }
    else { const d = (tok.length + 1) / CPS + (/[.?!:]$/.test(tok) ? 0.25 : /[,;]$/.test(tok) ? 0.1 : 0); words.push({ w: tok, s: +t.toFixed(3), e: +(t + tok.length / CPS).toFixed(3) }); t += d; }
  }
  out[sc.id] = { real: false, duration: +t.toFixed(3), cues, gaps, words };
  total += t;
}
writeFileSync(join(root, 'src', 'timing.json'), JSON.stringify(out));
console.log(`${SCENES.length} scenes, ${real} with real audio, narration ${total.toFixed(1)} s (${Math.floor(total / 60)}:${String(Math.round(total % 60)).padStart(2, '0')})`);
