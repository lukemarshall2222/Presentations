#!/usr/bin/env node
/* Checking aid: renders single frames at full scale (effects need it): node tools/fxcheck.mjs OUTDIR ID@cue+off ... */
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { cueFrames } = await import(join(root, 'src', 'timeline.mjs'));
const timing = JSON.parse(readFileSync(join(root, 'src', 'timing.json'), 'utf8'));
const [outDir, ...specs] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: join(root, 'src', 'index.ts') });
for (const s of specs) {
  const [id, m] = s.split('@');
  const r = /^([a-z0-9_]+)([+-]\d+)?$/i.exec(m);
  const cf = cueFrames(timing[id]);
  const spec = `${id}@f${cf[r[1]] + (+(r[2] || 0))}`;
  const inputProps = { ids: [spec], cols: 1, at: 'end', bare: true };
  const composition = await selectComposition({ serveUrl, id: 'Board', inputProps });
  const file = join(outDir, `${s.replace(/[@+]/g, '_')}.jpg`);
  await renderStill({ composition, serveUrl, inputProps, output: file, imageFormat: 'jpeg', jpegQuality: 78, scale: 1 });
  execFileSync('sips', ['-Z', '960', file], { stdio: 'ignore' });
  console.log('wrote', file);
}
