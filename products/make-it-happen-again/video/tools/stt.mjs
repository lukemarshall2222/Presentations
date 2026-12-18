#!/usr/bin/env node
/* Speech-to-text check: transcribes public/audio/<ID>.mp3 with ElevenLabs Scribe (cached in
   public/audio/<ID>.stt.txt, refreshed when the audio changes) and prints, per scene, the words where
   the transcript and the script disagree. Usage: node tools/stt.mjs [ID ...] */
import { readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { SCENES } = await import(join(root, 'src', 'script.mjs'));
const only = process.argv.slice(2);
const norm = s => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
const lcs = (a, b) => {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Int32Array(n + 1));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const ops = []; let i = 0, j = 0, da = [], db = [];
  const flush = () => { if (da.length || db.length) ops.push([da.join(' '), db.join(' ')]); da = []; db = []; };
  while (i < m && j < n) { if (a[i] === b[j]) { flush(); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) da.push(a[i++]); else db.push(b[j++]); }
  while (i < m) da.push(a[i++]); while (j < n) db.push(b[j++]); flush();
  return ops;
};
let total = 0;
const jobs = SCENES.filter(s => !only.length || only.includes(s.id)).map(sc => async () => {
  const mp3 = join(root, 'public', 'audio', `${sc.id}.mp3`), cache = join(root, 'public', 'audio', `${sc.id}.stt.txt`);
  if (!existsSync(mp3)) return `${sc.id}: no audio`;
  let text;
  if (existsSync(cache) && statSync(cache).mtimeMs > statSync(mp3).mtimeMs) text = readFileSync(cache, 'utf8');
  else {
    const { stdout } = await run('elevenlabs', ['speech-to-text', 'convert', '--file', mp3, '--model-id', 'scribe_v2', '--format', 'json'], { maxBuffer: 64 * 1024 * 1024 });
    text = JSON.parse(stdout).text; writeFileSync(cache, text);
  }
  const script = sc.vo.replace(/\{[^}]+\}|<gap [\d.]+>/g, ' ');
  const ops = lcs(norm(script), norm(text));
  total += ops.length;
  return ops.length ? `${sc.id}: ` + ops.map(([a, b]) => `[${a || '∅'} → ${b || '∅'}]`).join('  ') : `${sc.id}: ok`;
});
for (let k = 0; k < jobs.length; k += 6) console.log((await Promise.all(jobs.slice(k, k + 6).map(f => f()))).join('\n'));
console.log(`${total} differences`);
