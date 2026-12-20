// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   hash-eval (#eval), hash-check (#check), H-Add (HAdd), H-Add dot H-add (HAdd.hAdd), Add dot add (Add.add), H-Plus (HPlus),
//   H-Sub, H-Mul, H-Div, H-Mod, H-Pow, add-Nat-Pos (addNatPos), add-Pos-Nat (addPosNat), Of-Nat (OfNat), out-param(s) (outParam),
//   default-instance (default_instance), Get-Elem (GetElem), in-bounds (inBounds), Idaho spiders (idahoSpiders),
//   woodland critters (woodlandCritters), B-Eq (BEq), infer-instance (inferInstance), ex to-Nat / why to-Nat (x.toNat / y.toNat),
//   L-T (LT), L-E (LE), U-Int-eight (UInt8), And-Op (AndOp), Or-Op (OrOp), C plus plus (C++), C sharp (C#), compare-to (compareTo),
//   ex (x), why (y), alpha (α), Nat arrow Nat (Nat → Nat).
//   "Pos" is written as Pos: listen for "P-O-S" or "posse" (Appendix B); respell as "poz" if so.
import { P1 } from './script/p1.mjs';
export const TITLE = "Found by Search";
export const SLUG = 'found-by-search';
export const CHAPTERS = ['Cold open', 'Mixing types', 'Inputs and outputs', 'Defaults', 'Overloading indexing', 'Equality and ordering', 'Close'];
export const SCENES = [...P1];
