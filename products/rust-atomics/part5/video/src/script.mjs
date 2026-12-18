// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to code by tools/meta.mjs: "vec deck" = VecDeque; "maybe uninit" = MaybeUninit;
//   "unsafe cell" = UnsafeCell; "is ready" = is_ready; "in use" = in_use; "get mut" = get_mut; "phantom data" = PhantomData.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Send It Once';
export const SLUG = 'rust-atomics-part5';
export const CHAPTERS = ['Cold open', 'A queue behind a lock', 'One message, no safety net', 'Panics instead of undefined behaviour',
  'Let the types say "once"', 'Borrow it instead', 'Wait for it', 'Every version traded something'];
export const SCENES = [...P1, ...P2];
