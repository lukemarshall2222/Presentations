// Checks that every 'N.NNs' key in the scene files is within 0.06 s of a recorded word start (or a cue/gap) in its scene.
import {readFileSync, readdirSync} from 'node:fs';
const t = JSON.parse(readFileSync(new URL('../src/timing.json', import.meta.url)));
const dir = new URL('../src/scenes/', import.meta.url);
for (const f of readdirSync(dir).filter(f => /^s\d\.tsx$/.test(f))) {
  const src = readFileSync(new URL(f, dir), 'utf8');
  const parts = src.split(/export const (F\d\d)/);
  for (let i = 1; i < parts.length; i += 2) {
    const id = parts[i], body = parts[i + 1];
    const keys = [...new Set([...body.matchAll(/'(\d+(?:\.\d+)?)s'|"(\d+(?:\.\d+)?)s"/g)].map(m => +(m[1] || m[2])))];
    const T = t[id]; const ok = [...T.words.map(w => w.s), ...Object.values(T.cues)];
    const bad = keys.filter(k => !ok.some(s => Math.abs(s - k) < 0.06));
    const late = keys.filter(k => k > T.duration);
    const inGap = keys.filter(k => (T.gaps || []).some(g => k > g.at && k < g.at + g.d - 0.01));
    if (bad.length || late.length || inGap.length) console.log(id, 'unmatched', bad, 'late', late, 'inGap', inGap);
  }
}
console.log('keycheck done');
