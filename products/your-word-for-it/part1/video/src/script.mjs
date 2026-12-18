// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   *const T "star const T"; *mut T "star mut T"; &raw const "ampersand raw const"; &raw mut "ampersand raw mut";
//   *r2 "star r two"; *r1 "star r one"; r1 "r one" (in "r one is six"); *values "star values";
//   split_at_mut "split at mut"; as_mut_ptr "as mut pointer" ("ptr" would be read as letters);
//   from_raw_parts_mut "from raw parts mut"; FFI "F F I"; ABI "A B I"; extern "C" "extern C"; no_mangle "no mangle";
//   COUNTER "counter"; add_to_count "add to count"; SAFETY "safety"; HELLO_WORLD "hello world" (in S0803);
//   i32 "i thirty-two"; u32 "u thirty-two"; 1.0 "one point oh"; abs, add, unsafe, extern, static, Send, Sync read as words;
//   Miri "Miri" (MEER-ee); Rustonomicon "Rustonomicon" (rust-ON-omicon). 0x012345 and the E-codes are shown, never read.
import { P1 } from './script/p1.mjs';
export const TITLE = "Your Word for It";
export const SLUG = 'your-word-for-it';
export const CHAPTERS = ['Cold open', "Why there's a way out", 'Five powers', 'Raw pointers', 'Unsafe functions, wrapped', 'Other languages', 'Globals', 'Unsafe traits and unions', 'Checking your work', 'Close'];
export const SCENES = [...P1];
