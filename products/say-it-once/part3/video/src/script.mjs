// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   greater-than, greater-than, equals  >>=  (said once; "bind" elsewhere)
//   evaluate-M  evaluateM · apply-Prim-Reader  applyPrimReader · Can-Fail  CanFail
//   from-List  fromList · take-All  takeAll · no-match  nomatch · Many dot bind  Many.bind
//   rho  ρ · alpha  α · beta  β · ex  x · vee  v · eff  f
//   "Id" is written as "Id" and must be heard as "id" (identity), never "I-D".
import { P1 } from './script/p1.mjs';
export const TITLE = "Bring Your Own Effects";
export const SLUG = 'bring-your-own-effects';
export const CHAPTERS = ['Cold open', 'Why encode effects', 'Opening up the operators', 'A search', 'A shared environment', 'Close'];
export const SCENES = [...P1];
