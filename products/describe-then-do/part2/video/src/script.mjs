// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   IO "I-O" (I-O action, I-O Unit, I-O of something); IO.println "I-O-dot-print-line", then "print-line";
//   #eval "hash-eval"; () "empty parentheses"; nTimes "en-times"; runActions "run-Actions"; from5 "from-five";
//   englishGreeting "english-Greeting"; rollDie "roll-die"; lean --run "Lean, dash-dash-run";
//   Main.lean / Greeting.lean / Basic.lean / Smile.lean "Main-dot-lean" …; lakefile.toml "Lakefile-dot-TOML";
//   .gitignore "git-ignore"; defaultTargets "default-Targets"; Greeting.Basic "Greeting-dot-Basic";
//   Greeting.Smile "Greeting-dot-Smile"; Expression.happy "Expression-dot-happy"; .lake/build/bin "dot-lake, slash build,
//   slash bin"; Nat.toFloat "Nat-dot-to-Float"; toFloat "to-Float"; Nat.succ "Nat-dot-succ"; npm "N-P-M".
//   Listen for: TOML ("tom-ul"), I-O as two letters, en-times (the letter n), Bonjour (French), "a capital G".
import { P1 } from './script/p1.mjs';
export const TITLE = "Run It Later";
export const SLUG = 'run-it-later';
export const CHAPTERS = ['Cold open', 'What you need', 'Actions are values', 'Actions in a list', 'A project with Lake', 'Modules and namespaces', 'Close'];
export const SCENES = [...P1];
