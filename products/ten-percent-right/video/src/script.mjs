// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (Appendix B of the outline): MustBe(L,U) is "must be, L to U"; CantBe(1,M) "can't be, one to M";
// X[1..N] "X, one to N"; X[M] "X of M"; := "becomes"; div "div"; log2 N "log base two of N";
// 2^31 - 1 "two to the thirty-one minus one"; QWERTY, Fortran, Knuth, Gries, Dijkstra, Gypsy as written.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const CHAPTERS = [
  'Cold open', 'The problem', 'Writing the program', 'Understanding the program', 'Implementing and testing',
  'Principles of verification', 'The role of verification', 'Industrial strength', 'Close',
];
export const SCENES = [...P1, ...P2];
