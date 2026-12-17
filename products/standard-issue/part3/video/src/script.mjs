// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): ML is "M L"; 'a is "alpha"; ''a "equality alpha"; :: is "cons"; -> "to" (in types)
// or "arrow" (in a handler); !x is "the contents of x"; x := 3 is "x gets three"; abstype is "abs type"; fn is "fn";
// τ is "tau"; e' is "e prime"; numbers are written as words. Code names are spoken as words: intpair, oddlist, tp.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Refresher', 'Naming types, declaring new ones', 'Recursive and parametric datatypes', 'Abstract types',
  'Exceptions', 'Backtracking with exceptions', 'References', 'Streams', 'Close',
];
export const SCENES = [...P1, ...P2];
