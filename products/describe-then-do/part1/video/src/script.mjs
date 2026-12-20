// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   IO "I-O"; IO Unit "I-O Unit"; IO α "I-O alpha"; BaseIO "Base-I-O"; EIO "E-I-O"; EST "E-S-T";
//   IO.RealWorld "I-O-dot-Real-World"; RTS "the R-T-S"; lean --run Hello.lean "lean, dash-dash-run, Hello dot lean";
//   Hello.lean "Hello dot lean" (hyphens were read as "dash" here); () "empty parentheses"; IO.println "I-O-dot-print-line";
//   IO.getStdin "I-O-dot-get-standard-in"; stdin "standard in"; stdout "standard out"; IO.FS.Stream "I-O-F-S-Stream";
//   putStrLn "put-string-line"; getLine "get-line"; dropEndWhile "drop-End-While"; Char.isWhitespace "Char-dot-is-Whitespace";
//   s! "s-bang"; ← "left arrow"; := "colon-equals"; Nat.succ "Nat-dot-succ".
//   Listen for: "I-O" as two letters; "E-S-T", "E-I-O", "R-T-S"; "s-bang"; "Ada Lovelace" (on screen only);
//   "the letter O" (S0504). Answers open "It doesn't", never "No.".
import { P1 } from './script/p1.mjs';
export const TITLE = "Describe, Then Do";
export const SLUG = 'describe-then-do';
export const CHAPTERS = ['Cold open', 'What Lean does with an expression', 'Running a program', 'A pure language in a changing world', 'One thing after another', 'Step by step', 'Close'];
export const SCENES = [...P1];
