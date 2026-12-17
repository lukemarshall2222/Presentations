// Build manim/timing.json from manim/audio/FNN.js (the recorded voiceover).
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const audio = join(here, '..', 'audio');
const require = createRequire(import.meta.url);
global.window = {};
const out = {};
for (let i = 1; i <= 24; i++) {
  const id = 'F' + String(i).padStart(2, '0');
  require(join(audio, id + '.js'));
  const n = window.NARR[id];
  out[id] = { duration: n.duration, cues: n.cues || {}, gaps: n.gaps || [], words: n.words.map(({ w, s }) => ({ w, s })) };
}
writeFileSync(join(here, '..', 'timing.json'), JSON.stringify(out, null, 1));
const total = Object.values(out).reduce((a, f) => a + f.duration, 0);
console.log('frames', Object.keys(out).length, 'speech', total.toFixed(2), 's');
