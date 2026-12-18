#!/usr/bin/env node
/* Writes src/code.ts and src/table.json for part 7, copying from ../../check (cases and expected output).
   Assembly: tabs and runs of spaces become one space; instructions are indented two spaces. Nothing is typed by hand.
   Run: node tools/make-code.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chk = join(root, '..', '..', 'check');
const exp = n => readFileSync(join(chk, 'expected', n + '.txt'), 'utf8');
const src = n => readFileSync(join(chk, 'cases', n), 'utf8');
const tidy = l => { const t = l.replace(/\s+/g, ' ').trim(); return /^[\w.]+:$/.test(t) ? t : '  ' + t; };
/** The block of one function in an asm dump: its label line through the line before the blank line. */
const fn = (file, name) => {
  const L = exp(file).split('\n'); const lab = (file === 'c7_asm_x86' ? '' : '_') + name + ':';
  const i = L.indexOf(lab); if (i < 0) throw new Error(`${file}: no ${lab}`);
  const out = []; for (let k = i; k < L.length && L[k].trim() !== ''; k++) out.push(tidy(L[k]));
  return out.join('\n');
};
/** Consecutive lines a..b (1-based, inclusive) of a file. */
const lines = (text, a, b) => text.split('\n').slice(a - 1, b);
const find = (text, first, n) => { const L = text.split('\n'); const i = L.findIndex(l => l.includes(first)); if (i < 0) throw new Error('no ' + first); return L.slice(i, i + n); };
const out = {};
const X = (k, f) => out['X86_' + k] = fn('c7_asm_x86', f);
const A = (k, f) => out['A8_' + k] = fn('c7_asm_armv8', f);
const M = (k, f) => out['M4_' + k] = fn('c7_asm_m4', f);
for (const f of ['add_ten', 'store_plain', 'store_relaxed', 'load_plain', 'load_relaxed', 'add_relaxed', 'add_relaxed_old', 'swap_relaxed', 'set_bit_old',
  'or_relaxed_old', 'or_by_hand', 'cas_weak', 'cas_strong', 'store_release', 'load_acquire', 'add_acqrel', 'store_seqcst', 'load_seqcst', 'add_seqcst',
  'fence_acquire', 'fence_release', 'fence_acqrel', 'fence_seqcst']) X(f.toUpperCase(), f);
for (const f of ['add_ten', 'store_plain', 'store_relaxed', 'load_plain', 'load_relaxed', 'add_relaxed', 'max_relaxed_old', 'cas_weak', 'cas_strong',
  'or_relaxed_old', 'or_by_hand', 'store_release', 'load_acquire', 'add_acqrel', 'store_seqcst', 'load_seqcst', 'add_seqcst', 'fence_acquire', 'fence_seqcst']) A(f.toUpperCase(), f);
for (const f of ['add_relaxed', 'or_relaxed_old', 'max_relaxed_old', 'cas_weak', 'cas_strong', 'load_acquire', 'load_seqcst', 'or_by_hand']) M(f.toUpperCase(), f);
// the lock loops, as this laptop runs them
out.LOCK_WRONG_ASM = find(exp('c7_lock_relaxed'), 'LBB13_1:', 10).map(tidy).join('\n');
out.LOCK_RIGHT_ASM = find(exp('c7_lock_acqrel'), 'LBB13_1:', 8).map(tidy).join('\n');
// Rust listings, exactly as in the cases
const ops = src('c7_ops.in');
out.OPS_ADD_TEN = find(ops, 'pub fn add_ten', 1).join('\n');
out.OPS_OR_BY_HAND = find(ops, 'pub fn or_by_hand', 10).join('\n');
const body = (n, from, k) => find(src(n), from, k).join('\n');
out.TIME_NOBB = body('c7_time_noblackbox.rs', 'fn main()', 7);
out.TIME_ALONE = body('c7_time_alone.rs', 'fn main()', 8);
out.TIME_BG_STORE = body('c7_time_bg_store.rs', 'thread::spawn', 5);
out.TIME_BG_CAS = body('c7_time_bg_cas.rs', 'black_box(A.compare_exchange', 1);
out.TIME_BG_SWAP = body('c7_time_bg_swap.rs', 'black_box(A.swap', 1);
out.TIME_NEIGHBOURS = body('c7_time_neighbours.rs', 'static A:', 5);
out.TIME_ALIGN64 = body('c7_time_align64.rs', '#[repr(align(64))]', 2);
out.TIME_ALIGN128 = body('c7_time_align128.rs', '#[repr(align(128))]', 2);
out.LOCK_RELAXED = body('c7_lock_relaxed.rs', 'while locked.swap', 9);
out.LOCK_ACQREL = body('c7_lock_acqrel.rs', 'while locked.swap', 7);
out.LOCK_SPAWN = body('c7_lock_relaxed.rs', 'for _ in 0..4', 2);

// The summary table (S0901): for every operation and ordering, the distinctive instructions each target emits.
const ORD = ['Relaxed', 'Acquire', 'Release', 'AcqRel', 'SeqCst'];
const ROWS = [
  ['load', {Relaxed: 'load_relaxed', Acquire: 'load_acquire', SeqCst: 'load_seqcst'}],
  ['store', {Relaxed: 'store_relaxed', Release: 'store_release', SeqCst: 'store_seqcst'}],
  ['swap', {Relaxed: 'swap_relaxed', Acquire: 'swap_acquire', Release: 'swap_release', AcqRel: 'swap_acqrel', SeqCst: 'swap_seqcst'}],
  ['fetch-and-modify', {Relaxed: 'add_relaxed', Acquire: 'add_acquire', Release: 'add_release', AcqRel: 'add_acqrel', SeqCst: 'add_seqcst'}],
  ['compare-and-exchange', {Relaxed: 'cas_strong', Acquire: 'cas_acquire', Release: 'cas_release', AcqRel: 'cas_acqrel', SeqCst: 'cas_seqcst'}],
  ['fence', {Acquire: 'fence_acquire', Release: 'fence_release', AcqRel: 'fence_acqrel', SeqCst: 'fence_seqcst'}],
];
const SKIP = new Set(['mov', 'ret', 'cbnz', 'cmp', 'b.ne', 'clrex', 'add', 'xor', 'or', 'jne']);
const key = (file, f) => {
  const all = fn(file, f).split('\n').slice(1).map(l => l.trim()).filter(l => !l.endsWith(':'))
    .map(l => (l.startsWith('lock ') || l.startsWith('dmb ')) ? l.split(' ').slice(0, 2).join(' ') : l.split(' ')[0]).filter(m => m !== 'ret');
  const u = [...new Set(all.filter(m => !SKIP.has(m)))];
  return u.length ? u.join(' + ') : all.length ? all[0] : '(nothing)';
};
const table = ROWS.map(([op, m]) => ({op, cells: ORD.map(o => m[o] ? {x86: key('c7_asm_x86', m[o]), a8: key('c7_asm_armv8', m[o]), m4: key('c7_asm_m4', m[o])} : null)}));

const ILLUS = {
  OPS_ADD_TEN: 'shown without its #[unsafe(no_mangle)] attribute',
  OPS_OR_BY_HAND: 'shown without its #[unsafe(no_mangle)] attribute',
  NOBB_ASM: 'trimmed: mangled names shortened with …',
  T_42: 'measured output (part7/check/MEASURED.md)', T_273: 'measured output (part7/check/MEASURED.md)',
  LOCK_RUNS: 'measured output (part7/check/MEASURED.md)', SPLIT_NOTE: 'illustration',
};
let ts = '// Generated by tools/make-code.mjs from ../../check (rustc 1.98.1, edition 2024). Do not edit by hand.\n';
for (const [k, v] of Object.entries(out)) ts += `export const ${k} = ${JSON.stringify(v)};\n`;
// trimmed and measured text, listed in ILLUS (not checked); each carries a badge on screen
const nb = exp('c7_time_noblackbox').split('\n'); const ni = nb.findIndex(l => l.includes('Instant3now'));
ts += `export const NOBB_ASM = ${JSON.stringify(nb.slice(ni, ni + 5).map(tidy).map(l => l.replace(/__RNv\S*Instant(\d)(now|elapsed)/, 'Instant::$2 (…)')).join('\n'))};\n`;
ts += `export const T_42 = "42ns";\nexport const T_273 = "273.229625ms";\n`;
ts += `export const LOCK_RUNS = ${JSON.stringify([3999767, 3999933, 3999917, 3999869, 3999831, 3999939, 3999865, 3999897, 3999865, 3999872, 4000000, 3999842, 3999976, 3999869, 3999903, 3999897, 3999951, 3999976, 3999851, 3999931])};\n`;
ts += `export const SPLIT_NOTE = "";\n`;
ts += `export const ILLUS: Record<string, string> = ${JSON.stringify(ILLUS, null, 1)};\n`;
writeFileSync(join(root, 'src', 'code.ts'), ts);
writeFileSync(join(root, 'src', 'table.json'), JSON.stringify(table, null, 1));
console.log(Object.keys(out).length, 'listings;', table.length, 'table rows');
