#!/usr/bin/env node
// Asserts src/model.mjs against the output of ../../check/hw6.py (which itself checks 33 facts).
import { execFileSync } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const M = await import(join(root, 'src', 'model.mjs'));
const out = execFileSync('python3', [join(root, '..', '..', 'check', 'hw6.py')], { encoding: 'utf8' });
let n = 0; const ok = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } n++; };
ok(/hw6: 33 checks passed/.test(out), 'hw6.py passes');
for (const [mode, [a1, a2]] of Object.entries(M.FRAG_RESULTS)) ok(new RegExp(`${mode}\\s+i=2 a\\[1\\]=${a1} a\\[2\\]=${a2}`).test(out), `fragment ${mode}`);
for (const a of M.ADDR) ok(new RegExp(`${a.v} in ${a.in}: declared in ${a.decl}, hops = ${a.hops}, display d\\[${M.DEPTH[a.decl]}\\], offset ${a.slot}`).test(out), `address ${a.asg}`);
ok(/call P2 from R1: control -> R1, access -> M1 \(3 hops\)/.test(out) && M.callHops('R', 'P') === 3, 'R→P 3 hops');
ok(/call Q1 from P1: control -> P1, access -> P1 \(0 hops\)/.test(out) && M.callHops('P', 'Q') === 0, 'P→Q 0 hops');
ok(/call R1 from Q1: control -> Q1, access -> Q1 \(0 hops\)/.test(out) && M.callHops('Q', 'R') === 0, 'Q→R 0 hops');
ok(/call P2 from R1: .*save d\[2\]=P1, d\[2\]:=P2/.test(out), 'display save d[2]=P1');
ok(/return P2 -> R1: .*restore d\[2\]:=P1/.test(out), 'display restore');
ok(/R1: z := P2  -> z in P1 \(2 hops; d\[2\]=P1\)/.test(out), 'z lands in P1');
ok(/Q2: y := R2  -> y in P2/.test(out) && /P2: x := Q2  -> x in M1/.test(out) && /P2: w := Q3  -> w in P2/.test(out), 're-entry stores');
ok(/call Q2 from P2: .*save d\[3\]=Q1/.test(out) && /call R2 from Q2: .*save d\[4\]=R1/.test(out), 'stale d[3], d[4] saved and replaced');
console.log(`model: ${n} checks passed`);
