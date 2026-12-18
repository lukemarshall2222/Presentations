// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms, mapped back to code by tools/meta.mjs: "u-size" = usize, "get mut" = get_mut, "box leak" = Box::leak,
// "box from raw" = Box::from_raw, "non-null" = NonNull, "deref mut" = DerefMut, "manually drop" = ManuallyDrop.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Counted Out';
export const SLUG = 'rust-atomics-part6';
export const CHAPTERS = ['Cold open', 'One value, many owners', 'Counting up and down', 'Changing the value', 'Weak pointers',
  'Paying only for what you use', 'Close'];
export const SCENES = [...P1, ...P2];
