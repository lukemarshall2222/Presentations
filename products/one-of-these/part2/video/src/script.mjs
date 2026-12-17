// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration: `::` read as the next word ("Coin Quarter");
// `=>` "goes to"; Option<T> "Option of T"; i32 "i thirty-two"; u8 "u eight"; Some(5) "Some of five"; _ "underscore";
// () "unit"; todo!() "to-do"; let…else "let else"; E0004 "E zero zero zero four"; value_in_cents "value in cents";
// plus_one "plus one"; config_max "config max"; existed_in "existed in"; describe_state_quarter "describe state quarter".
// tools/meta.mjs maps these back to code in the captions.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Every Case Covered';
export const SLUG = 'one-of-these-2';
export const CHAPTERS = [
  'Cold open', 'match', 'Patterns that bind', 'Matching Option', 'Matches are exhaustive',
  'Catch-alls and _', 'if let', 'let…else', 'Close',
];
export const SCENES = [...P1, ...P2];
