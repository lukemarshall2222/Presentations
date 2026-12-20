// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   #check "Hash-check"; rfl "R-F-L"; And.intro "And dot intro"; Or.inl / Or.inr "Or dot in-L" / "Or dot in-R", "in-L";
//   True.intro "True dot intro"; "Str".append "ing" "S-T-R appended with I-N-G" (so "Str" isn't read as a word);
//   xs "exes"; woodlandCritters "woodland critters"; idahoSpiders "Idaho spiders"; northernTrees "northern trees";
//   inBounds "in-bounds"; thirdOption "Third option"; unsafeThird "Unsafe third"; ! "bang".
//   No sentence opens with a bare keyword: "The decide tactic…", "The tactics simp and decide…", "One is simp…",
//   "The word is abbrev." Listen for: R-F-L as three letters; "in-L" as "in-ell"; "decide" as the verb; S0403's quotation
//   "tactic decide proved that the proposition" read flat.
import { P1 } from './script/p1.mjs';
export const TITLE = "Evidence, Please";
export const SLUG = 'evidence-please';
export const CHAPTERS = ['Cold open', 'Propositions and evidence', 'Tactics', 'Connectives', 'Evidence as an argument', 'Messages you may meet', "Arrays, and lists that can't be empty", 'Close'];
export const SCENES = [...P1];
