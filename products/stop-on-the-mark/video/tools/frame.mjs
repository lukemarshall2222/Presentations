#!/usr/bin/env node
/* Renders single frames for checking: node tools/frame.mjs OUT.jpg ID@cueName+offset|ID@fN ... (tiled 2 across) */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
// 3D scenes need the GPU: angle is about three times faster than the default
const GL = { gl: 'angle' };
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { cueFrames } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const [out, ...specs] = process.argv.slice(2);
const ids = specs.map(s => {
  const [id, m] = s.split('@');
  const r = /^([a-z0-9_]+)([+-]\d+)?$/i.exec(m);
  if (r && !/^f\d+$/.test(m) && m !== 'end') { const cf = cueFrames(timing[id]); if (!(r[1] in cf)) throw new Error(`${id}: no cue ${r[1]}`); return `${id}@f${cf[r[1]] + (+(r[2] || 0))}`; }
  return s;
});
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
const cols = ids.length > 1 ? 2 : 1;
const inputProps = { ids, cols, at: 'end' };
const composition = await selectComposition({ serveUrl, id: 'Board', inputProps, chromiumOptions: GL, timeoutInMilliseconds: 120000 });
await renderStill({ composition, serveUrl, inputProps, chromiumOptions: GL, timeoutInMilliseconds: 120000, output: out, imageFormat: 'jpeg', jpegQuality: 80, scale: cols === 1 ? 0.5 : 1 });
console.log('wrote', out, ids.join(' '));
