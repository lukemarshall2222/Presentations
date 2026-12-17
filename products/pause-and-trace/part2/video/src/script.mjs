// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (series lexicon): 'a is "tick a"; a -> b is "a to b"; fn x => … is "a function of x that…" (never "fn");
// :: is "cons"; IBRSList is "I B R S list"; sumints is "sum ints"; 1.0f is "one point oh"; [] is "the empty list";
// f v h is "f v h"; struct is "struct"; typedef is "typedef".
import { P2 } from './script/p2.mjs';
export const TITLE = 'Pause and Trace: What Types Promise';
export const SLUG = 'pause-and-trace-2';
/** Chapter names (YouTube chapters, bumpers, the pill). KICKERS is the small label above each bumper title. */
export const CHAPTERS = [
  'Intro', 'Type safety', 'When are two types the same?', 'Principal types, five declarations',
  'The type of accumulate', 'A list that holds anything', 'Five problems, five lessons',
];
export const KICKERS = ['', 'Problem 1 of 5', 'Problem 2 of 5', 'Problem 3 of 5', 'Problem 4 of 5', 'Problem 5 of 5', 'Recap'];
export const SCENES = [...P2];
