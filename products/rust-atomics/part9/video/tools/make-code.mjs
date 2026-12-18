#!/usr/bin/env node
/* Writes src/code.ts for part 9, copying from ../../check (cases and expected output). Nothing is typed by hand.
   Every listing is consecutive lines of one case; common indentation is removed. The wait/wake module at the top
   of each case is never taken. Measured terminal lines (from OUTLINE.md / check/MEASURED.md) go in ILLUS.
   Run: node tools/make-code.mjs */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chk = join(root, '..', '..', 'check');
const src = n => readFileSync(join(chk, 'cases', n + '.rs'), 'utf8');
const exp = n => readFileSync(join(chk, 'expected', n + '.txt'), 'utf8');
const dedent = L => { const m = Math.min(...L.filter(l => l.trim()).map(l => l.match(/^ */)[0].length)); return L.map(l => l.slice(m)); };
/** n consecutive lines of a case, starting at the first line containing `first` (after the first line containing `after`, if given). */
const find = (name, first, n, after) => {
  const L = src(name).split('\n'); const a = after ? L.findIndex(l => l.includes(after)) : 0;
  if (a < 0) throw new Error(`${name}: no ${after}`);
  const i = L.findIndex((l, k) => k >= a && l.includes(first)); if (i < 0) throw new Error(`${name}: no ${first}`);
  const out = L.slice(i, i + n); if (out.some(l => /wait_wake|os_sync/.test(l))) throw new Error(`${name}: crop shows the platform module`);
  return dedent(out).join('\n');
};
const out = {};
const B = 'c9_mutex_basic', M3 = 'c9_mutex_3state', MS = 'c9_mutex_spin';
out.MX_STRUCT = find(B, 'pub struct Mutex<T> {', 12);
out.MX_DEREF = find(B, 'impl<T> Deref for MutexGuard', 6);
out.MX_DEREFMUT = find(B, 'impl<T> DerefMut for MutexGuard', 5);
out.MX_LOCK = find(B, 'pub fn lock(&self)', 9);
out.MX_DROP = find(B, 'impl<T> Drop for MutexGuard', 8);
out.MX_LOCK_LOOP = find(B, 'while self.state.swap(1, Acquire) == 1 {', 5);
out.MX_DROP_BODY = find(B, '// Set the state back to 0', 4);
out.SPIN_LOOP = find('c4_minimal', 'while self.locked.swap(true, Acquire) {', 3);
out.M3_DOC = find(M3, '/// 0: unlocked', 3);
out.M3_LOCK = find(M3, 'pub fn lock(&self)', 8);
out.M3_SWAP2 = find(M3, 'while self.state.swap(2, Acquire) != 0 {', 1);
out.M3_DROP = find(M3, 'impl<T> Drop for MutexGuard', 7);
out.BENCH1_MAIN = find('c9_bench1_basic', 'fn main()', 10);
out.MS_LOCK = find(MS, 'pub fn lock(&self)', 8);
out.MS_CONTENDED = find(MS, 'fn lock_contended', 16);
out.BENCH4_SCOPE = find('c9_bench4_basic', 'thread::scope(|s| {', 9);
const CV = 'c9_condvar', CV2 = 'c9_condvar2', CT = 'c9_condvar_test';
out.CV_NOTIFY = find(CV, 'pub struct Condvar {', 18);
out.CV_WAIT = find(CV, 'pub fn wait<', 13);
{ const L = src(CT).split('\n'); const i = L.findIndex(l => l === '#[test]'); out.CT_HEAD = dedent(L.slice(i, i + 6)).join('\n'); }
out.CT_SCOPE = find(CT, 'thread::scope(|s| {', 12, 'fn test_condvar');
out.CT_ASSERT = find(CT, '// Check that the main thread', 3);
out.CV2_STRUCT = find(CV2, 'pub struct Condvar {', 4);
out.CV2_NOTIFY = find(CV2, 'pub fn notify_one', 6);
out.CV2_WAIT_ADD = find(CV2, 'self.num_waiters.fetch_add(1, Relaxed); // New!', 1);
out.CV2_WAIT_SUB = find(CV2, 'self.num_waiters.fetch_sub(1, Relaxed); // New!', 1);
const R1 = 'c9_rwlock1', R2 = 'c9_rwlock2', R3 = 'c9_rwlock3';
out.RW1_STRUCT = find(R1, 'pub struct RwLock<T> {', 5);
out.RW1_SYNC = find(R1, 'unsafe impl<T> Sync for RwLock<T>', 1);
out.RW1_RGUARD = find(R1, 'pub struct ReadGuard', 3);
out.RW1_WGUARD = find(R1, 'pub struct WriteGuard', 3);
out.RW1_DEREF_R = find(R1, 'impl<T> Deref for ReadGuard', 1);
out.RW1_DEREF_W = find(R1, 'impl<T> Deref for WriteGuard', 1);
out.RW1_DEREFMUT_W = find(R1, 'impl<T> DerefMut for WriteGuard', 1);
out.RW1_READ = find(R1, 'pub fn read(&self)', 18);
out.RW1_WRITE = find(R1, 'pub fn write(&self)', 9);
out.RW1_RDROP = find(R1, 'impl<T> Drop for ReadGuard', 8);
out.RW1_WDROP = find(R1, 'impl<T> Drop for WriteGuard', 7);
out.RW2_STRUCT = find(R2, 'pub struct RwLock<T> {', 7);
out.RW2_WRITE = find(R2, 'pub fn write(&self)', 13);
out.RW2_RDROP = find(R2, 'impl<T> Drop for ReadGuard', 8);
out.RW2_WDROP = find(R2, 'impl<T> Drop for WriteGuard', 8);
out.RW3_DOC = find(R3, '/// The number of read locks times two', 5);
// RwLock::write is 30 lines: two cards, split at the "// Wait, if it's still locked" comment (both dedented by 4)
const w3 = src(R3).split('\n'); const w3i = w3.findIndex(l => l.includes('pub fn write(&self)'));
out.RW3_WRITE_A = w3.slice(w3i, w3i + 21).map(l => l.slice(4)).join('\n');
out.RW3_WRITE_B = w3.slice(w3i + 21, w3i + 30).map(l => l.slice(4)).join('\n');
if (!out.RW3_WRITE_B.startsWith("        // Wait, if it's still locked")) throw new Error('RW3 split moved');
out.RW3_RDROP = find(R3, 'impl<T> Drop for ReadGuard', 12);
out.RW3_WDROP = find(R3, 'impl<T> Drop for WriteGuard', 8);
// rustc's message for the Cell, from the expected output
const err = exp('c9_rwlock_sync').split('\n');
out.ERR_HEAD = err[0];
out.ERR_NOTE = err.find(l => l.startsWith('note: required for `RwLock<Cell<i32>>`'));

const ILLUS = {
  T_BASIC: 'measured output, from the outline (one run of c9_bench1_basic)',
  T_3STATE: 'measured output, from the outline (one run of c9_bench1_3state)',
  T_TEST: 'measured output (part9/check/MEASURED.md, c9_condvar_test)',
  SIG_WAIT: 'signature as used, quoted in the outline (S1.1)', SIG_WAKE_ONE: 'signature as used, quoted in the outline (S1.1)', SIG_WAKE_ALL: 'signature as used, quoted in the outline (S1.1)',
};
let ts = '// Generated by tools/make-code.mjs from ../../check (rustc 1.98.1, edition 2024). Do not edit by hand.\n';
for (const [k, v] of Object.entries(out)) ts += `export const ${k} = ${JSON.stringify(v)};\n`;
// measured lines, quoted in OUTLINE.md and MEASURED.md (inside sentences, so listed in ILLUS, not checked)
const outline = readFileSync(join(root, '..', 'OUTLINE.md'), 'utf8'), meas = readFileSync(join(root, '..', 'check', 'MEASURED.md'), 'utf8');
const q = (text, re) => { const m = re.exec(text); if (!m) throw new Error('no ' + re); return m[1]; };
ts += `export const T_BASIC = ${JSON.stringify(q(outline, /`(locked 5000000 times in 605\.\d+ms)`/))};\n`;
ts += `export const T_3STATE = ${JSON.stringify(q(outline, /`(locked 5000000 times in 8\.\d+ms)`/))};\n`;
ts += `export const T_TEST = ${JSON.stringify(q(meas, /`(test test_condvar \.\.\. ok)`/))};\n`;
ts += `export const SIG_WAIT = ${JSON.stringify(q(outline, /`(wait\(&AtomicU32, u32\))`/))};\n`;
ts += `export const SIG_WAKE_ONE = ${JSON.stringify(q(outline, /`(wake_one\(&AtomicU32\))`/))};\n`;
ts += `export const SIG_WAKE_ALL = ${JSON.stringify(q(outline, /`(wake_all\(&AtomicU32\))`/))};\n`;
ts += `export const ILLUS: Record<string, string> = ${JSON.stringify(ILLUS, null, 1)};\n`;
writeFileSync(join(root, 'src', 'code.ts'), ts);
console.log(Object.keys(out).length, 'listings +', Object.keys(ILLUS).length, 'measured lines');
