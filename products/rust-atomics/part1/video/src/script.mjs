// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs and p2.mjs.
// Spoken forms (outline Appendix C), mapped back to code by tools/meta.mjs:
//   "R C" = Rc;  "arc" = Arc;  "vec" = Vec;  "reader-writer lock" = RwLock;  "condition variable" = Condvar
//   "thread spawn" = thread::spawn;  "thread scope" = thread::scope;  "box leak" = Box::leak;  "print line" = println!
//   "phantom data" = PhantomData;  "ref cell" = RefCell;  "unsafe cell" = UnsafeCell;  "into inner" = into_inner
//   "Rust one point zero" = Rust 1.0;  "Rust one sixty-three" = Rust 1.63;  "C plus plus" = C++
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Share Without Racing';
export const SLUG = 'rust-atomics-part1';
export const CHAPTERS = ['Cold open', 'Starting threads', 'Borrowing with a deadline', 'When nobody can be the owner', 'Why the rule exists',
  "Changing what's shared", 'Send and Sync', 'Locks', 'Waiting for something to happen', 'Recap'];
export const SCENES = [...P1, ...P2];
