// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// TITLE names the storyboard page; SLUG names the output files (tools/stills.mjs, tools/meta.mjs read both).
// Spoken forms (OUTLINE Appendix B): ML is "M L"; Mini ML is "Mini M L"; 'a is "alpha", 'a1 "alpha one";
// ↦ is "maps to"; tc is "T C"; prType is "print type"; tyvar is "type variable"; withtype is "with type";
// eqtype is "eq type"; DECLexpr is "declaration expression"; TE is "T E"; the signature TYPE is "Type, in capitals"
// on first mention; INTERPRETER, UNIFY likewise; ∀'a1. 'a1 list is "for all alpha one, alpha one list";
// tc := false is "T C set to false"; [] is "the empty list"; "[1,2]" is "the list one, two";
// :: is "cons"; Tofte is "Tofte"; Rothwell as written.
import { P4 } from './script/p4.mjs';
export const TITLE = 'A Small ML in ML';
export const SLUG = 'ml-in-the-large-4-a-small-ml-in-ml';
export const CHAPTERS = [
  'Cold open', 'The pieces', 'Version 1: the bare type checker', 'Version 2: lists and unification',
  'Version 3: same signatures, different types', 'Version 4: variables and let', 'Where it goes next',
];
export const SCENES = [...P4];
