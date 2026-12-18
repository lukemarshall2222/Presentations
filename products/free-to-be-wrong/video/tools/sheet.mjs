#!/usr/bin/env node
/* Contact sheet: node tools/sheet.mjs OUT.jpg COLS ID@mark ... (marks as in tools/frame.mjs: cueName±N, fN, end) */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { cueFrames } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const [out, cols, ...specs] = process.argv.slice(2);
const ids = specs.map(s => {
  const [id, m = 'end'] = s.split('@');
  const r = /^([a-z0-9_]+)([+-]\d+)?$/i.exec(m);
  if (r && !/^f\d+$/.test(m) && m !== 'end') { const cf = cueFrames(timing[id]); if (!(r[1] in cf)) throw new Error(`${id}: no cue ${r[1]}`); return `${id}@f${cf[r[1]] + (+(r[2] || 0))}`; }
  return `${id}@${m}`;
});
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
const inputProps = { ids, cols: +cols, at: 'end' };
const GL = { gl: 'angle' }; // 3D scenes need the GPU
const composition = await selectComposition({ serveUrl, id: 'Board', inputProps, chromiumOptions: GL, timeoutInMilliseconds: 120000 });
await renderStill({ composition, serveUrl, inputProps, chromiumOptions: GL, timeoutInMilliseconds: 120000, output: out, imageFormat: 'jpeg', jpegQuality: 80, scale: 1 });
console.log('wrote', out);
