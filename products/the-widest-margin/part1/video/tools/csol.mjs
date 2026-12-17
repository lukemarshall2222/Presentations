#!/usr/bin/env node
/* Solves the overlapping set on the C grid (slow, a few seconds) and freezes the multipliers in src/csol.json. */
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = mkdtempSync(join(tmpdir(), 'csol-')), entry = join(dir, 'e.ts'), out = join(dir, 'e.cjs');
writeFileSync(join(root, 'src', 'csol.json'), '[]');
writeFileSync(entry, `globalThis.CSOL_SKIP = 1; const m = require(${JSON.stringify(join(root, 'src', 'svm.ts'))}); console.log(JSON.stringify(m.solveGrid()));`);
execFileSync(join(root, 'node_modules', '.bin', 'esbuild'), [entry, '--bundle', '--platform=node', `--outfile=${out}`, '--log-level=warning']);
const json = execFileSync('node', [out]).toString().trim();
writeFileSync(join(root, 'src', 'csol.json'), json + '\n');
console.log(`wrote src/csol.json (${JSON.parse(json).length} solutions)`);
