// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to code by tools/meta.mjs:
//   "atomic bool" = AtomicBool;  "atomic I thirty-two" = AtomicI32;  "atomic you-size" = AtomicUsize
//   "fetch add / fetch max / fetch update / try update" = fetch_add / fetch_max / fetch_update / try_update
//   "num done" = num_done;  "copy of tee" = t;  "A B A" = ABA;  "once lock" = OnceLock
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'All or Nothing';
export const SLUG = 'rust-atomics-part2';
export const CHAPTERS = ['Cold open', 'What atomic means', 'Load and store', 'Fetch and modify', 'Compare and exchange', 'Which one do you need?'];
export const SCENES = [...P1, ...P2];
