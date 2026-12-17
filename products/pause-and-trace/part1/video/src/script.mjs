// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (series lexicon): a[i] is "a of i"; *p is "star p"; &x is "the address of x"; x := e is "x gets e";
// fn x => … is "a function of x that…" (never "fn"); add5 is "add five"; ~1 is "minus one"; :: is "cons";
// [H|T] is "head H, tail T"; _ is "underscore"; IBRSList is "I B R S list"; sumtree_cps is "sumtree C P S".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Pause and Trace: Names, Cells and Frames';
export const SLUG = 'pause-and-trace-1';
/** Chapter names (YouTube chapters, bumpers, the pill). KICKERS is the small label above each bumper title. */
export const CHAPTERS = [
  'Intro', 'One fragment, three answers', 'Static or dynamic scope', 'When a frame must outlive its call',
  'What pointers break', 'Two names for one cell', 'Five problems, five lessons',
];
export const KICKERS = ['', 'Problem 1 of 5', 'Problem 2 of 5', 'Problem 3 of 5', 'Problem 4 of 5', 'Problem 5 of 5', 'Recap'];
export const SCENES = [...P1];
