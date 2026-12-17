// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'When Automation Runs Out';
export const SLUG = 'why3-guide-part16';
export const CHAPTERS = [
  'When the sail goes slack', 'Handing a goal over', 'Realizations', 'Inside a generated Coq script',
  'Isabelle', 'PVS', 'The rest of the toolbox', 'Close',
];
export const SCENES = [...P1, ...P2];
