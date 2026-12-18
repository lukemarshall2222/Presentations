// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   AveragedCollection "averaged collection"; update_average "update average"; SelectBox "select box";
//   Box<dyn Draw> "Box dyn Draw"; dyn "dyn" (listen: it should rhyme with "dine"); component.label "component dot label";
//   (Read more...) "read more"; add / remove / average / push / pub / impl / draw / run are read as words.
import { P1 } from './script/p1.mjs';
export const TITLE = "Each in Its Own Way";
export const SLUG = 'each-in-its-own-way';
export const CHAPTERS = ['Cold open', 'Is Rust object-oriented?', 'Hiding the insides', 'No inheritance', 'Trait objects', 'Filling the list', 'What the call does', 'What you give up', 'Close'];
export const SCENES = [...P1];
