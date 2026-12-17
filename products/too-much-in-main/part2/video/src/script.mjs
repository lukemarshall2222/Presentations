// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   minigrep "mini-grep"; src/lib.rs "lib dot R-S"; 'a "tick A"; output.txt "output dot T-X-T";
//   to_lowercase "to lowercase"; is_ok "is okay"; env::var "env var"; Config::build "config build";
//   println! "print line"; eprintln! "E print line"; > "the greater-than sign"; IGNORE_CASE "ignore case";
//   case_sensitive "case sensitive"; rUsT "rust, in mixed capitals"; stdout / stderr "standard output" / "standard error".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Red First';
export const SLUG = 'red-first';
export const CHAPTERS = ['Cold open', 'Test first', 'Whose lines are they?', 'Make it pass', 'Ignore the case', 'Switched on from outside', 'Two ways out', 'Close'];
export const SCENES = [...P1];
