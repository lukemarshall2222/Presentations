// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): ML is "M L"; 'a is "alpha", 'b "beta", 'c "gamma"; ''a is "equality alpha";
// :: is "cons"; -> is "to" in types; fn is "fn"; fn x => [x] is "fn x, arrow, the list of x"; @ is "at";
// hd and tl are spoken "h d" and "t l"; e' is "e prime"; σ and τ are "sigma" and "tau"; numbers are written as words.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Standard Issue · Part 2: Functions Are Values';
export const SLUG = 'standard-issue-part2';
export const CHAPTERS = [
  'Refresher', 'Applying functions', 'Defining functions', 'Clauses and the most general type',
  'Higher-order functions', 'Three worked problems', 'Polymorphism and overloading', 'Close',
];
export const SCENES = [...P1, ...P2];
