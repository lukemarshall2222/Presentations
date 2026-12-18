// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   PartialEq "partial E-Q"; Eq "E-Q"; eq "a method called E-Q"; PartialOrd "partial ord"; Ord "Ord";
//   partial_cmp "partial compare"; cmp "compare" (S0405 only); assert_eq! "assert-equals"; to_vec "to-vec";
//   unwrap_or_default "unwrap-or-default"; Default::default() "Default colon colon default"; BTreeSet "B-tree set";
//   f32 "f-thirty-two"; f64 "f-sixty-four"; {:?} "colon question mark"; '\0' "backslash zero";
//   #[default] "the default attribute"; K 40211 "K, four oh two one one"; 40211 "four oh two one one";
//   40217 "four oh two one seven"; in_log "in-log"; on_bird "on-bird". NaN is always "not-a-number".
//   Listen for: E-Q (not "eek"), partial compare, not-a-number, f-thirty-two, the ring numbers as digits.
import { P1 } from './script/p1.mjs';
export const TITLE = "Field by Field";
export const SLUG = 'field-by-field';
export const CHAPTERS = ['Cold open', 'What derive does', 'Debug', 'Equality', 'Order', 'Copies', 'Hash', 'Default', 'Close'];
export const SCENES = [...P1];
