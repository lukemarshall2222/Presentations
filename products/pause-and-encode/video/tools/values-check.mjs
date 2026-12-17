#!/usr/bin/env node
/* Keeps the values on screen honest. src/values.json must equal check/values.json (written by check/run_all.py from
   the OCaml runs, ocamlc signatures, clang output and the verbatim listings), and every pane, trace and table the
   scenes print must agree with the run values. Usage: node tools/values-check.mjs */
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const V = JSON.parse(readFileSync(join(root, 'src', 'values.json'), 'utf8'));
const W = JSON.parse(readFileSync(join(root, '..', 'check', 'values.json'), 'utf8'));
const L = V.listings;
let n = 0;
const ok = (c, m) => { assert.ok(c, m); n++; };
const eq = (a, b, m) => { assert.deepStrictEqual(a, b, m); n++; };
const pair = p => `(${p[0]},${p[1]})`;
const replies = name => L[name].split('\n').map(l => /val it = (.*?) : /.exec(l)).filter(Boolean).map(m => m[1]);

eq(V, W, 'src/values.json is a copy of check/values.json');

// Problem 1
eq(replies('pane_member'), [String(V.p1.member7), String(V.p1.member6)], 'member pane');
const pp = L.pane_print.split('\n');
eq(pp[1], V.p1.numsPrint, 'printtree ints'); eq(pp[3], V.p1.fruitPrint, 'printtree strings');
eq(replies('pane_print'), [String(V.p1.kiwi), String(V.p1.grape)], 'kiwi / grape');
eq(V.p1.numsPrint, V.p1.inorder.join(' '), 'in-order walk');
eq(V.p1.path7.at(-1), '7=', 'path to 7 ends found'); eq(V.p1.path6.at(-1), 'empty', 'path to 6 ends at Empty');
for (const k of ['insert', 'member', 'printtree']) ok(L.types.includes(`val ${k} : ${V.types[k]}`), `type of ${k} on screen`);

// Problem 2 (C)
const ct = L.c_term.split('\n');
eq([ct[2], ct[3]], [V.c.right, V.c.wrong], 'C run output'); ok(L.c_term.includes('(no warnings)') && V.c.warnings === '', 'no warnings');

// Problem 3
eq(replies('pane_eval'), [String(V.p3.evalFT), String(V.p3.evalTT)], 'eval pane');
eq(V.p3.probeFT.value, V.p3.evalFT, 'probe FT agrees'); eq(V.p3.probeTT.value, V.p3.evalTT, 'probe TT agrees');
ok(L.pane_eval.includes('uncaught exception Unbound') && V.p3.unbound === 'q', 'Unbound q');
eq(replies('pane_vars'), [JSON.stringify(V.p3.vars1).replace(/,/g, ','), JSON.stringify(V.p3.vars2)], 'vars pane');
eq(V.p3.occ2.filter(o => o.added).map(o => o.v), V.p3.vars2, 'ribbon conductors = vars2');
eq(V.p3.taut.map(t => t.taut), [false, true, true, false, true], 'isTaut table');
eq(V.p3.taut.slice(0, 3).map(t => t.trials.length), [1, 2, 4], 'evaluations column');
eq(V.p3.counter.map(c => `("${c.v}",${c.b})`).join(','), '("q",true),("p",true)', 'counterexample as in the outline');

// Problem 4
eq(replies('pane_while'), [], 'pane_while holds only val bindings');
ok(L.pane_while.includes(`val whilestat = fn : ${V.types.whilestat}`) && L.pane_while.includes(`val repeatstat = fn : ${V.types.repeatstat}`), 'while/repeat types');
eq(replies('pane_gcd'), V.p4.gcd.map(g => pair(g.out)), 'gcd pane outputs');
eq(L.pane_gcd.split('\n').map(l => /gcd \((\d+), (\d+)\)/.exec(l).slice(1).map(Number)), V.p4.gcd.map(g => g.in), 'gcd pane inputs');
eq(V.p4.gcdTrace.at(-1), V.p4.gcd[0].out, 'gcd trace ends at the answer');
eq(replies('pane_isqrt'), V.p4.isqrt.map(g => pair(g.out)), 'isqrt pane outputs');
const ys = V.p4.isqrtYs, x17 = V.p4.isqrt[0].in[0];
ok(ys.at(-1) ** 2 > x17 && (ys.at(-1) - 1) ** 2 <= x17 && ys.at(-1) - 1 === V.p4.isqrt[0].out[1], 'isqrt blank: overshoot then step back');
eq(V.p4.repeatOnce, [1, 0], 'repeat runs once'); eq(V.p4.fixTo, [0, 9], 'fixed while counts down'); ok(V.p4.badOverflows, 'tempting while overflows');
ok(L.isqrt.startsWith(`val isqrt : ${V.types.gcd} =`), 'isqrt annotation = gcd type');

// Toolkit D and Problem 5
eq(V.d.steps.at(-1)[1], V.d.fact5, 'routing sheet ends at 120'); eq([V.d.fact5, V.d.facttr5, V.d.factcc5], [120, 120, 120], 'three factorials');
eq(replies('pane_fib_q'), [String(V.p5.fib11), String(V.p5.fibcc11)], 'question pane');
ok(L.pane_fibcc.includes(`val fibcc = fn : ${V.types.fibcc}`), 'fibcc type'); eq(replies('pane_fibcc'), [String(V.p5.fibcc11)], 'fibcc pane');
eq(V.p5.events3.filter(e => e[0] === 'call').length, V.p5.calls3, 'trace: 5 calls');
eq(V.p5.events3.at(-1), ['id', V.p5.fibcc3], 'trace: 2 reaches the identity');
ok(L.fibcc_trace.trim().endsWith(`id ${V.p5.fibcc3}  =  ${V.p5.fibcc3}`), 'trace listing ends at 2');
eq([V.p5.calls11fib, V.p5.calls11cc, V.p5.calls11n.length, V.p5.pending11.length], [287, 287, 287, 287], 'call counts');
eq(V.p5.str10, '55', 'Int.toString continuation');

// Problem 6
eq(V.p6.intPrint, '20 30 40 50 60 70 80', 'IntTree.print'); eq(V.p6.strPrint, 'Fig apple fig pear plum', 'StringTree.print');
eq([V.p6.m50, V.p6.m60, V.p6.m55, V.p6.mEmpty, V.p6.fig, V.p6.FIG], [true, true, false, false, true, false], 'inspection report');
eq(V.p6.emptyPrint, '', 'empty tree prints nothing');

console.log(`${n}/${n} value checks pass`);
