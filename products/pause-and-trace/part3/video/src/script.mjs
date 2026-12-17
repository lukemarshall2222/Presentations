// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (series lexicon): fn x => … is "a function of x that…" (never "fn"); :: is "cons" or "put on the front";
// [H|T] is "head bar tail"; _ is "underscore"; \= is "not-unifiable"; f(X) is "f of X"; ~1 is "minus one";
// appendc is "the CPS append"; sumtree_cps is "sumtree C P S"; sl, sr are "s l", "s r"; isEvenLength is
// "is-even-length"; addsto is "adds-to"; NP-complete is "N P complete"; f(v0, w0) is "f of v zero and w zero".
import { P3A } from './script/p3a.mjs';
import { P3B } from './script/p3b.mjs';
export const TITLE = 'Pause and Trace: Loops, Continuations and Search';
export const SLUG = 'pause-and-trace-3';
/** Chapter names (YouTube chapters, bumpers, the pill). KICKERS is the small label above each bumper title. */
export const CHAPTERS = [
  'Intro', 'A loop from an invariant', 'Tail calls by continuations', 'Summing a tree with a continuation',
  "A conditional that isn't one", 'What a pattern demands', 'Three unification problems', 'Subsets that add up',
  'Cliques by generate and test', 'Colouring a graph', 'Nine problems, nine lessons',
];
export const KICKERS = ['', ...Array.from({ length: 9 }, (_, i) => `Problem ${i + 1} of 9`), 'Recap'];
export const SCENES = [...P3A, ...P3B];
