// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): Aeneas "uh-NEE-us"; ⦃ r => P ⦄ is "the result satisfies P";
// step* "step star", step*? "step star question"; agrind "A-grind"; scalar_tac "scalar tack"; simp_all "simp all";
// simp_lists "simp lists"; zmodify "Z-mod-ify"; bvify "B-V-ify"; natify "nat-ify"; bv_tac "B-V tack";
// U32 "U thirty-two"; Usize "U-size"; ZMod "Z mod"; Nat "nat"; l[i]! "l at i, bang"; FIPS 203 "fips two-oh-three";
// SymCrypt "sim-crypt"; maxHeartbeats "max heartbeats"; massert "M-assert". The narration is written in these spoken forms.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Step Until Stuck';
export const SLUG = 'step-until-stuck';
export const CHAPTERS = [
  'Cold open', 'What you are proving about', 'One step at a time', 'Let the machine write it', 'The recursion trap',
  'Loops', 'Too big to prove in one go', 'Before you write a spec', 'Three small traps', 'When you are stuck', 'Close',
];
export const SCENES = [...P1, ...P2];
