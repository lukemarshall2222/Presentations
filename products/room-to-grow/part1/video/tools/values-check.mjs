#!/usr/bin/env node
/* Checks src/values.ts against the compiled cases in ../../check: every code fragment is the stated line
   ranges of the case's main.rs, every output line appears in the case's recorded output in order, and every
   compiler message is a contiguous block of it. Usage: node tools/values-check.mjs */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chk = join(root, '..', '..', 'check');
// Node strips the type annotations itself
const V = await import(pathToFileURL(join(root, 'src', 'values.ts')).href);
let bad = 0, ok = 0;
const fail = m => { bad++; console.log('FAIL', m); };
for (const [k, [cs, ...ranges]] of Object.entries(V.FRAG)) {
  const lines = readFileSync(join(chk, 'cases', cs, 'src', 'main.rs'), 'utf8').split('\n');
  const want = ranges.flatMap(([a, b, d]) => lines.slice(a - 1, b).map(l => l.startsWith(' '.repeat(d)) ? l.slice(d) : l.trimStart())).join('\n');
  if (want !== V.CODE[k]) fail(`CODE.${k} != ${cs} lines\n--- want\n${want}\n--- have\n${V.CODE[k]}`); else ok++;
}
const exp = n => readFileSync(join(chk, 'expected', n + '.txt'), 'utf8').split('\n');
const OUTCASE = { v01: 'v01_new', v02: 'v02_macro', v03: 'v03_push', v04: 'v04_read', v05a: 'v05a_index100', v05b: 'v05b_get100', cap: 'v06b_capacity', v07: 'v07_iter', v08: 'v08_itermut', v09: 'v09_enum', sizes: 'v09b_sizes', v11: 'v11_pop', s11: 's11_new', s12: 's12_to_string', s13: 's13_from', s14: 's14_hello', s15: 's15_push_str', s16: 's16_s2_still', s17: 's17_push', s18: 's18_plus', s19: 's19_tictactoe_plus', s20: 's20_tictactoe_format' };
for (const [k, ls] of Object.entries(V.OUT)) {
  const e = exp(OUTCASE[k]); let i = 0;
  for (const l of ls) { const j = e.indexOf(l, i); if (j < 0) { fail(`OUT.${k}: "${l}" not in ${OUTCASE[k]}`); break; } i = j + 1; }
  if (i) ok++;
}
const ERRCASE = { v06: 'v06_borrow', v08b: 'v08b_push_in_loop', s18b: 's18b_s1_moved', s18c: 's18c_two_strings' };
for (const [k, t] of Object.entries(V.ERR)) {
  const e = exp(ERRCASE[k]).join('\n');
  if (!e.includes(t)) fail(`ERR.${k} is not a block of ${ERRCASE[k]}`); else ok++;
}
console.log(`PUNCT ${V.PUNCT}  SIZES ${JSON.stringify(V.SIZES)}  CAP ${JSON.stringify(V.CAP)}  GREETINGS ${V.GREETINGS.length}`);
console.log(`${ok} ok, ${bad} failed`);
process.exit(bad ? 1 : 0);
