// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Narration is written in spoken form (outline Appendix B): scalar_tac "scalar tack"; simp_scalar "simp scalar";
// simp_lists "simp lists"; bvify "B-V-ify"; bv_tac "B-V tack"; natify "nat-ify"; zmodify "Z-mod-ify"; zify "Z-ify";
// split_conjs "split conjunctions"; fcongr "F-congruence"; agrind "A-grind"; step* "step star"; step*? "step star question";
// ⦃ r => P ⦄ "such that the result satisfies P"; @[step] "at step"; U32 "U thirty-two"; ZMod n "Z mod n";
// l[i]! "l at i bang"; #setup_aeneas_simps "hash setup Aeneas simps"; x✝ "marked with a dagger"; &&& "bitwise and".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Peel, Split, Lift';
export const SLUG = 'peel-split-lift';
export const CHAPTERS = [
  'Cold open', 'What a goal looks like', 'Peel: step', 'Solve and rewrite arithmetic', 'Rewrite lists',
  'Lift: the right world', 'Split, and the small tools', "Lean's own tools", 'Switching lemma sets', 'Close',
];
export const SCENES = [...P1, ...P2];
