#!/usr/bin/env node
/* Review sheets: one contact sheet per scene with every cue still and the end state, 2 columns.
   Usage: node tools/review.mjs OUTDIR ID [ID ...] */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const [outDir, ...ids] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
for (const id of ids) {
  const n = Object.keys(timing[id].cues).length;
  const marks = [...Array.from({ length: n }, (_, i) => `${id}@cue${i}`), `${id}@end`];
  const inputProps = { ids: marks, cols: 2, at: 'end' };
  const composition = await selectComposition({ serveUrl, id: 'Board', inputProps });
  const file = join(outDir, `${id}.jpg`);
  await renderStill({ composition, serveUrl, inputProps, output: file, imageFormat: 'jpeg', jpegQuality: 80, scale: 1 });
  execFileSync('sips', ['-Z', '1800', file], { stdio: 'ignore' });
  process.stdout.write(id + ' ');
}
console.log();
