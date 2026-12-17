#!/usr/bin/env node
/* Renders single frames for checking: node tools/frame.mjs OUT.jpg ID@cueName+offset|ID@12.4s+offset|ID@fN|ID@end|ID ... (tiled 2 across) */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { cueFrames, LEAD, ANTICIPATE } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const [out, ...specs] = process.argv.slice(2);
const ids = specs.map(s => {
  const [id, m] = s.split('@');
  if (!m) return `${id}@end`;
  const sec = /^(\d+(?:\.\d+)?)s([+-]\d+)?$/.exec(m || '');
  if (sec) return `${id}@f${Math.max(0, Math.round((+sec[1] + LEAD) * 30) - ANTICIPATE) + (+(sec[2] || 0))}`;
  const r = /^([a-z0-9_]+)([+-]\d+)?$/i.exec(m);
  if (r && !/^f\d+$/.test(m) && m !== 'end') { const cf = cueFrames(timing[id]); if (!(r[1] in cf)) throw new Error(`${id}: no cue ${r[1]}`); return `${id}@f${cf[r[1]] + (+(r[2] || 0))}`; }
  return s;
});
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
const cols = ids.length > 1 ? 2 : 1;
const inputProps = { ids, cols, at: 'end' };
const composition = await selectComposition({ serveUrl, id: 'Board', inputProps });
await renderStill({ composition, serveUrl, inputProps, output: out, imageFormat: 'jpeg', jpegQuality: 80, scale: cols === 1 ? 0.5 : 1 });
console.log('wrote', out, ids.join(' '));
