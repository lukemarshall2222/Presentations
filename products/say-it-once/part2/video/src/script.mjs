// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   and-Then = andThen · With-Log = WithLog · map-M = mapM · Save-if-Even = saveIfEven · apply-Prim = applyPrim
//   apply-Prim-Option = applyPrimOption · apply-Prim-Except = applyPrimExcept
//   greater-than, greater-than, equals = >>= · Except dot ok = Except.ok · em = m · ex = x · eff = f · vee = v · gee = g
//   eye = i (increment's state) · sigma = σ
//   "Id" is written as the word, said "id" as in identity (listen for "I-D" or "eyed"; if so, say "the identity monad").
import { P1 } from './script/p1.mjs';
export const TITLE = "Pure and Bind";
export const SLUG = 'pure-and-bind';
export const CHAPTERS = ['Cold open', 'The Monad class', 'One function, any monad', 'Functions for any monad', 'A monad with no effects', 'The contract', 'An evaluator', 'Close'];
export const SCENES = [...P1];
