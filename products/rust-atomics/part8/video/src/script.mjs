// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to the written ones by tools/meta.mjs:
//   "Mac O S" = macOS, "P-thread(s)" = pthread(s), "File open" = File::open, "O S unfair lock" = os_unfair_lock,
//   "Wait On Address" = WaitOnAddress, "Wake By Address Single/All" = WakeByAddressSingle/All, "zero one zero one" = 0b0101
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Sleep on It';
export const SLUG = 'rust-atomics-part8';
export const CHAPTERS = ['Cold open', 'Asking the kernel', 'The pthread locks, from Rust', 'The futex', 'The other futex operations', 'macOS', 'Windows', 'Close'];
export const SCENES = [...P1, ...P2];
