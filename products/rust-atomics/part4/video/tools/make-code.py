#!/usr/bin/env python3
"""Writes src/code.ts by copying every listing, message and output from ../../check (cases, expected) and the outline.
Each entry: (name, file, first line (exact, stripped compare), number of lines). Run: python3 -I tools/make-code.py"""
import json
from pathlib import Path
H = Path(__file__).resolve().parent.parent
CK = H.parent.parent / 'check'
OUT = H.parent / 'OUTLINE.md'
def src(f): return (CK / 'cases' / f).read_text().split('\n') if f.endswith('.rs') else (CK / 'expected' / f).read_text().split('\n') if f.endswith('.txt') else OUT.read_text().split('\n')
def take(f, first, n, dedent=True):
    L = src(f)
    i = next(k for k, l in enumerate(L) if l.strip() == first.strip())
    out = L[i:i + n]
    if dedent:
        ind = min(len(l) - len(l.lstrip()) for l in out if l.strip())
        out = [l[ind:] for l in out]
    return '\n'.join(out)
E = [
  ('MIN_STRUCT', 'c4_minimal.rs', 'pub struct SpinLock {', 9),
  ('MIN_LOCK', 'c4_minimal.rs', 'pub fn lock(&self) {', 9),
  ('USER_SIDE', 'c4_minimal.rs', 'lock.lock();', 3),
  ('LTS_LOCK', 'c4_load_then_store.rs', 'pub fn lock(&self) {', 6),
  ('CAS_LINES', 'c4_cas_variant.rs', 'while self.locked.compare_exchange_weak(', 2),
  ('ASM_ARM_SWAP', 'c4_asm_arm.txt', 'swpab\tw8, w9, [x0]', 1),
  ('ASM_ARM_CAS', 'c4_asm_arm.txt', 'casab\tw9, w8, [x0]', 1),
  ('ASM_X86_SWAP', 'c4_asm_x86.txt', 'xchg\tbyte ptr [rdi], al', 1),
  ('ASM_X86_CAS', 'c4_asm_x86.txt', 'lock\t\tcmpxchg\tbyte ptr [rdi], cl', 1),
  ('ASM_ARM_LOOP', 'c4_asm_arm.txt', 'LBB1_1:', 4),
  ('ASM_X86_LOOP', 'c4_asm_x86.txt', '.LBB1_1:', 6),
  ('UNSAFE_STRUCT', 'c4_unsafe_lock.rs', 'pub struct SpinLock<T> {', 4),
  ('E_NOSYNC', 'c4_no_sync.txt', 'error[E0277]: `UnsafeCell<Vec<i32>>` cannot be shared between threads safely', 1),
  ('E_NOSYNC_HELP', 'c4_no_sync.txt', '= help: within `SpinLock<Vec<i32>>`, the trait `Sync` is not implemented for `UnsafeCell<Vec<i32>>`', 1),
  ('SYNC_IMPL', 'c4_unsafe_lock.rs', 'unsafe impl<T> Sync for SpinLock<T> where T: Send {}', 1),
  ('E_NOTSEND', 'c4_not_send.txt', 'error[E0277]: `Rc<i32>` cannot be sent between threads safely', 1),
  ('E_NOTSEND_BOUND', 'c4_not_send.txt', '12 | unsafe impl<T> Sync for SpinLock<T> where T: Send {}', 2),
  ('SYNC_OUT', 'c4_sync_not_needed.txt', 'Cell is Send, not Sync; shared under the lock: 40000', 1),
  ('UNSAFE_LOCK_FN', 'c4_unsafe_lock.rs', 'pub fn lock(&self) -> &mut T {', 6),
  ('EXPLICIT_SIG', 'c4_explicit_lifetime.rs', "pub fn lock<'a>(&'a self) -> &'a mut T {", 1),
  ('JOKE', 'OUTLINE.md', "pub fn lock<'a>(&self) -> &'a mut T", 4),
  ('UNLOCK_UNSAFE', 'c4_unsafe_lock.rs', '/// Safety: The &mut T from lock() must be gone!', 5),
  ('MISUSE', 'c4_unlock_misuse.rs', 'let a = x.lock();', 5),
  ('GUARD_NOLIFE', 'c4_guard_no_lifetime.rs', 'pub struct Guard<T> {', 3),
  ('E0106', 'c4_guard_no_lifetime.txt', 'error[E0106]: missing lifetime specifier', 11),
  ('GUARD_STRUCT', 'c4_guard.rs', "pub struct Guard<'a, T> {", 3),
  ('OUTLIVES', 'c4_guard_outlives.rs', 'let g;', 7),
  ('E0597', 'c4_guard_outlives.txt', 'error[E0597]: `x` does not live long enough', 10),
  ('GUARD_LOCK', 'c4_guard.rs', "pub fn lock(&self) -> Guard<'_, T> {", 6),
  ('W_PRINTED', 'c4_guard_as_printed.txt', "warning: hiding a lifetime that's elided elsewhere is confusing", 1),
  ('W_HELP', 'c4_guard_as_printed.txt', "help: use `'_` for type paths", 4),
  ('PRIVATE_LINE', 'c4_guard_private.rs', 'let g = spin::Guard { lock: &x };', 1),
  ('E0451', 'c4_guard_private.txt', 'error[E0451]: field `lock` of struct `Guard` is private', 5),
  ('DEREF', 'c4_guard.rs', "impl<T> Deref for Guard<'_, T> {", 8),
  ('DEREF_MUT', 'c4_guard.rs', "impl<T> DerefMut for Guard<'_, T> {", 7),
  ('DROP_IMPL', 'c4_guard.rs', "impl<T> Drop for Guard<'_, T> {", 5),
  ('UNLOCK_SIG', 'c4_unsafe_lock.rs', 'pub unsafe fn unlock(&self) {', 1),
  ('EXAMPLE', 'c4_guard.rs', 'let x = SpinLock::new(Vec::new());', 10),
  ('EX_OUT', 'c4_guard.txt', 'the assert held in 2000 runs', 1),
  ('DROP_EARLY', 'c4_drop_early.rs', 'let mut g = x.lock();', 4),
  ('E0382', 'c4_drop_early.txt', 'error[E0382]: borrow of moved value: `g`', 10),
  ('HOLD', 'OUTLINE.md', 'spin lock:  wall 1.010 s, processor 0.999 s', 2),
]
out = ['// Every listing, message and output on screen, copied by tools/make-code.py from ../../check (cases, expected)',
       '// and the outline (rustc 1.98.1, edition 2024). Nothing here is typed by hand, except what ILLUS lists.']
for name, f, first, n in E:
    out.append(f'export const {name} = {json.dumps(take(f, first, n, dedent=not f.endswith(".txt") or name.startswith("ASM")))};')
# stderr lines (vary per run): copied from the outline's prose / part4/check/MEASURED.md, so listed as illustrations
out.append('export const LTS_OUT = "count = 547994 of 1000000";')
out.append('export const EX_COUNTS = "[1, 2, 2]: 1924   [2, 2, 1]: 76";')
out.append('export const ILLUS: Record<string, string> = {LTS_OUT: "stderr of c4_load_then_store, first of three runs (check/MEASURED.md)", EX_COUNTS: "stderr of c4_guard, first of four runs (check/MEASURED.md)"};')
(H / 'src' / 'code.ts').write_text('\n'.join(out) + '\n')
print('wrote', len(E) + 2, 'entries')
