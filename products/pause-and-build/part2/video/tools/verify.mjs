#!/usr/bin/env node
/* Compiles and runs the Part 2 check programs and asserts that every on-screen output string in src/data.ts
   appears in a fresh run, and that each compiler probe gives the expected number of errors (and no warnings). */
import { readFileSync, mkdtempSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const check = join(root, '..', '..', 'check');
const src = readFileSync(join(root, 'src', 'data.ts'), 'utf8');
const OUT = Object.fromEntries([...src.matchAll(/^\s+(\w+): '((?:[^'\\]|\\.)*)',$/gm)].map(m => [m[1], m[2].replace(/\\'/g, "'")]));
const PROBES = [...src.matchAll(/\['([\w-]+\.c)', (\d+)\]/g)].map(m => [m[1], +m[2]]);
const tmp = mkdtempSync(join(tmpdir(), 'pab2-'));
let all = '';
for (const f of ['bst1.c', 'bst2.c', 'bst3.c', 'part2-check.c', 'part2-afunction.c']) {
  const exe = join(tmp, f.replace(/\.c$/, ''));
  execFileSync('clang', ['-std=c11', '-Wall', '-Wextra', '-Werror', '-fsanitize=address,undefined', '-o', exe, join(check, f)]);
  all += execFileSync(exe, { env: { ...process.env, ASAN_OPTIONS: 'detect_leaks=0' } }).toString() + '\n';
}
let ok = 0, bad = 0;
for (const [k, v] of Object.entries(OUT)) { if (all.includes(v)) ok++; else { bad++; console.log(`MISSING ${k}: ${v}`); } }
for (const [f, n] of PROBES) {
  const r = spawnSync('clang', ['-std=c11', '-Wall', '-Wextra', '-fsyntax-only', join(check, f)]);
  const err = r.stderr.toString();
  const errs = (err.match(/ error: /g) || []).length, warns = (err.match(/ warning: /g) || []).length;
  if (errs === n && warns === 0) ok++; else { bad++; console.log(`PROBE ${f}: ${errs} errors, ${warns} warnings (want ${n}, 0)`); }
  if (n > 0 && !/incompatible function pointer types/.test(err)) { bad++; console.log(`PROBE ${f}: message not 'incompatible function pointer types'`); }
}
console.log(`verify: ${ok} passed, ${bad} failed (${Object.keys(OUT).length} strings, ${PROBES.length} probes)`);
process.exit(bad ? 1 : 0);
