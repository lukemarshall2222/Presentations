// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// TITLE names the storyboard page; SLUG names the output files (tools/stills.mjs, tools/meta.mjs read both).
// Spoken forms (OUTLINE Appendix B): ML is "M L"; leq is "L E Q" when reading code, "less-or-equal" in prose;
// initHeap/isHeap/intmax are "init heap", "is heap", "int max"; t1/out1 are "t one", "out one";
// the signatures HEAP and ITEM are "Heap in capitals" / "Item, in capitals" on first mention, then by context;
// strings "abe" and "man" are "the string A B E" and "the string man"; :> is "colon greater-than".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Heaps of Anything';
export const SLUG = 'ml-in-the-large-1-heaps-of-anything';
export const CHAPTERS = [
  'Cold open', 'The core language, by heap', 'Structures and signatures', 'Functors', 'Close',
];
export const SCENES = [...P1];
