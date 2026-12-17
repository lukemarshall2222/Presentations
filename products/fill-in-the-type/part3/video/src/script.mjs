// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   'a "tick a"; 'b "tick b"; 'static "tick static"; `<'a, T>` "tick a and T"; &self "ref self"; &mut self "ref mute self";
//   string1 "string one"; string2 "string two"; first_word "first word"; println! "print line"; r: 5 "r, five";
//   ImportantExcerpt "important excerpt"; abcd "a b c d"; `let r;` "let r"; Rust 1.0 "Rust one point zero".
//   impl is written "impl", as in the series' earlier voiced scripts (they read it correctly), not "imple".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Long Enough to Borrow';
export const SLUG = 'long-enough-to-borrow';
export const CHAPTERS = ['Cold open', 'References that outlive their data', 'A function that returns a borrow', 'Lifetime annotations', 'The shorter of the two', "What's related to what", 'Structs that hold references', "When you don't have to write them", 'Lifetimes in methods', 'The whole program', 'All three at once', 'Close'];
export const SCENES = [...P1];
