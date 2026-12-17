// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p3.mjs.
// Spoken forms: a[i] is "a of i"; d[2] is "d two"; x := Q is "x gets Q".
import { P3 } from './script/p3.mjs';
export const TITLE = 'Pause and Build: Follow the Links';
export const SLUG = 'pause-and-build-3';
/** Chapter names (YouTube chapters, bumpers, the pill). KICKERS is the small label above each bumper title. */
export const CHAPTERS = ['Intro', 'One fragment, four results', 'One program, link by link', 'The same program, with a display', 'Three problems, three lessons'];
export const KICKERS = ['', 'Problem 1 of 3', 'Problem 2 of 3', 'Problem 3 of 3', 'Recap'];
export const SCENES = [...P3];
