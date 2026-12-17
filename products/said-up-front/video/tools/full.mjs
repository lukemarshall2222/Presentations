#!/usr/bin/env node
/* Full-size check frames, one file each: node tools/full.mjs OUTDIR ID@cue±N|ID@fN|ID@end ... (one bundle) */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { cueFrames } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const [outDir, ...specs] = process.argv.slice(2);
mkdirSync(outDir, { recursive: true });
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
for (const s of specs) {
  const [id, m = 'end'] = s.split('@');
  const r = /^([a-z0-9_]+)([+-]\d+)?$/i.exec(m);
  let spec = `${id}@${m}`;
  if (r && !/^f\d+$/.test(m) && m !== 'end') { const cf = cueFrames(timing[id]); if (!(r[1] in cf)) throw new Error(`${id}: no cue ${r[1]}`); spec = `${id}@f${cf[r[1]] + (+(r[2] || 0))}`; }
  const inputProps = { ids: [spec], cols: 1, at: 'end', bare: true };
  const composition = await selectComposition({ serveUrl, id: 'Board', inputProps });
  const file = join(outDir, s.replace(/[@+]/g, '_') + '.jpg');
  await renderStill({ composition, serveUrl, inputProps, output: file, imageFormat: 'jpeg', jpegQuality: 85, scale: 1 });
  console.log('wrote', file);
}
