// Checks every time key ('12.4s') in the scenes against the recorded word starts of its scene.
import {readFileSync, readdirSync} from 'node:fs';
const T = JSON.parse(readFileSync(new URL('../src/timing.json', import.meta.url)));
let bad = 0, n = 0;
for (const f of readdirSync(new URL('../src/scenes/', import.meta.url)).filter(f => /^s\d\.tsx$/.test(f))) {
  const src = readFileSync(new URL('../src/scenes/' + f, import.meta.url), 'utf8');
  const parts = src.split(/export const (F\d\d)/);
  for (let i = 1; i < parts.length; i += 2) {
    const id = parts[i], body = parts[i + 1];
    for (const m of body.matchAll(/'(\d+(?:\.\d+)?)s'|"(\d+(?:\.\d+)?)s"/g)) {
      const t = +(m[1] ?? m[2]); n++;
      const w = T[id].words.reduce((b, w) => Math.abs(w.s - t) < Math.abs(b.s - t) ? w : b);
      const g = (T[id].gaps || [])[0];
      if (Math.abs(w.s - t) > 0.05 && t !== 0) { bad++; console.log(id, t, 'nearest', w.w, w.s); }
      if (g && t > g.at - 0.01 && t < g.at + g.d) { bad++; console.log(id, t, 'inside the pause gap'); }
    }
  }
}
console.log(n, 'keys,', bad, 'problems');
