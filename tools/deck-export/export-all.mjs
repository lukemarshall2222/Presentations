#!/usr/bin/env node
/* Converts every browser deck under products/ that has no video yet (or whose deck changed since).
   Usage: node export-all.mjs [--list] [name-filter ...]
   One deck at a time; safe to stop and run again, finished videos are skipped. */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, statSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
const products = join(here, '..', '..', 'products');
const args = process.argv.slice(2), list = args.includes('--list'), filters = args.filter(a => !a.startsWith('--'));
const isDeck = d => existsSync(join(d, 'deck', 'lib', 'player.js'));
const projects = [];
for (const p of readdirSync(products).sort()) {
  const dir = join(products, p);
  if (!statSync(dir).isDirectory()) continue;
  if (isDeck(dir)) projects.push(dir);
  for (const q of readdirSync(dir).filter(n => /^part/.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) if (isDeck(join(dir, q))) projects.push(join(dir, q));
}
const newest = d => Math.max(...readdirSync(d, { recursive: true }).map(f => statSync(join(d, f)).mtimeMs));
let done = 0, todo = 0, failed = [];
for (const dir of projects) {
  const name = /^part/.test(basename(dir)) ? `${basename(dirname(dir))}-${basename(dir)}` : basename(dir);
  if (filters.length && !filters.some(f => name.includes(f))) continue;
  const mp4 = join(dir, 'out', `${name}.mp4`);
  if (existsSync(mp4) && statSync(mp4).mtimeMs > newest(join(dir, 'deck'))) { done++; if (list) console.log(`done  ${name}`); continue; }
  // uploaded and then deleted to save space: the upload record stands in for the video
  const rec = join(dir, 'out', `${name}.youtube.json`);
  if (!existsSync(mp4) && existsSync(rec) && statSync(rec).mtimeMs > newest(join(dir, 'deck'))) { done++; if (list) console.log(`done  ${name} (uploaded, file deleted)`); continue; }
  todo++;
  if (list) { console.log(`todo  ${name}`); continue; }
  try { execFileSync('node', [join(here, 'export.mjs'), dir], { stdio: 'inherit' }); done++; todo--; }
  catch (e) { failed.push(name); console.error(`FAILED ${name}`); }
}
console.log(`\n${done} done, ${todo} to do${failed.length ? `, failed: ${failed.join(', ')}` : ''}`);
