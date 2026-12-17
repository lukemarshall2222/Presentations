// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): "::" is "has type"; "Num a =>" is "for any type a in class Num";
// "a -> a" is "a to a"; "[a]" is "list of a"; "==" is "equals"; "''a" is "tick tick a" (once);
// "\/" and "&" are "or" and "and"; numDInt is "num D Int"; eqDList is "eq D list"; square' is "square prime";
// MkSet is "make set"; σ ρ τ are "sigma", "rho", "tau"; "A ⊢ e :: σ \ ē" is "under A, e has type sigma and
// translates to e bar"; PRED and REL said once as "predicate" and "release"; OBJ is "O B J";
// Hindley/Milner is "Hindley Milner" (never the slash); memsq is "mem sq".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'What goes wrong without classes', 'A class of types', 'Translation: pass the dictionary',
  'Equality, defined once', 'Subclasses', 'Open ends', 'Making it precise', 'Close',
];
export const SCENES = [...P1, ...P2];
