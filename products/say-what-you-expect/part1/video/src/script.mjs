// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   add_two "add two"; a + 10 "a plus ten"; a - 50 "a minus fifty"; cargo new adder --lib "cargo new adder, dash dash lib";
//   #[test] "the test attribute"; tests::it_works "tests, it works"; ok / Ok "okay"; Err "err"; assert! "assert";
//   assert_eq! "assert E-Q"; assert_ne! "assert N-E"; can_hold "can hold"; use super::* "use super star"; == "equals equals";
//   PartialEq "partial E-Q"; result.contains("Carol") "result dot contains Carol"; println! "print line";
//   Guess::new(200) "Guess new, two hundred"; #[should_panic] "should panic"; ? "question mark"; ParseIntError "parse int error".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Say What You Expect';
export const SLUG = 'say-what-you-expect';
export const CHAPTERS = ['Cold open', 'What tests are for', 'The first test', 'A test that fails', 'assert!', 'Comparing values', 'Say what went wrong', 'Code that should panic', 'Tests that return Result', 'Close'];
export const SCENES = [...P1];
