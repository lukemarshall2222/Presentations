// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   #[test] "the test attribute"; #[ignore] "the ignore attribute"; #[cfg(test)] "C-F-G test"; cfg "C-F-G";
//   assert! "assert"; assert_eq! "assert E-Q"; -- "two dashes"; cargo test --help "cargo test, dash dash help";
//   cargo test -- --help "cargo test, dash dash, dash dash help"; --test-threads=1 "test threads equals one";
//   --show-output "show output"; --no-fail-fast "no fail fast"; --ignored "dash dash ignored";
//   --include-ignored "dash dash include ignored"; --test "dash dash test"; .rs "dot R-S";
//   one_hundred "one hundred"; tests::one_hundred "tests, one hundred"; internal_adder "internal adder";
//   src "source"; src/lib.rs "source, lib dot R-S"; main.rs "main dot R-S";
//   tests/common.rs "tests, common dot R-S"; tests/common/mod.rs "tests, common, mod dot R-S";
//   mod common; "mod common"; common::setup() "common setup"; I got the value 8 "I got the value eight".
// `tests` is both a module and a directory: always "the tests module" or "the tests directory" (or "a module
// called tests", "a directory called tests").
import { P1 } from './script/p1.mjs';
export const TITLE = 'Which Tests, and Where';
export const SLUG = 'which-tests-and-where';
export const CHAPTERS = ['Cold open', 'Two programs, one command', 'All at once', 'What gets printed', 'Picking tests', 'Unit tests', 'Integration tests', 'Sharing a helper', 'Programs, not libraries', 'Close'];
export const SCENES = [...P1];
