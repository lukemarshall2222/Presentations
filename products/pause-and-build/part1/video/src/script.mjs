// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (series lexicon): A[k] is "A of k"; A₀ is "A-nought"; i+1 is "i plus one"; k <= n is "k is at most n".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Pause and Build: Smaller to the Left';
export const SLUG = 'pause-and-build-1';
/** Chapter names (YouTube chapters, bumpers, the pill). KICKERS is the small label above each bumper title. */
export const CHAPTERS = [
  'Intro', 'What we need', 'Pre- and postcondition', 'The loop', 'Kept by every pass', 'The exit', 'It stops', 'Tests', 'The whole loop',
];
export const KICKERS = ['', 'Toolkit', 'Problem 1 of 6', 'Problem 2 of 6', 'Problem 3 of 6', 'Problem 4 of 6', 'Problem 5 of 6', 'Problem 6 of 6', 'Recap'];
export const SCENES = [...P1];
