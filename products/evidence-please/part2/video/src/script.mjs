// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   OfNat "Of-Nat"; HAdd "H-Add"; hAdd "H-add"; HMul "H-Mul"; ToString "To-String"; IO.println "I-O dot print-line";
//   #eval "hash-eval"; LT4 "L-T-four"; posToString "pos-to-string"; Pos.toNat "Pos to-Nat"; natPlusOne "nat-plus-one";
//   Nat.add "Nat dot add"; Plus.plus "Plus dot plus"; Pos.one "Pos dot one"; List.sum "List dot sum"; Add.add "Add dot add";
//   u_1 "the little you underscore one"; @ "an at sign"; x "ex", y "why", n "en" (S0404 only); α "alpha"; C# "C sharp".
//   Listen for: "Pos" (not P-O-S or "posse"; write "poz" if so), "L-T-four", "H-Add", "Of-Nat".
import { P1 } from './script/p1.mjs';
export const TITLE = "Count from One";
export const SLUG = 'count-from-one';
export const CHAPTERS = ['Cold open', 'Positive numbers', 'Classes and instances', 'Strings and multiplication', 'Numbers you can type', 'Type classes and polymorphism', 'Close'];
export const SCENES = [...P1];
