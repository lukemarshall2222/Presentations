// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
import { P3 } from './script/p3.mjs';
import { P4 } from './script/p4.mjs';
export const CHAPTERS = [
  'Hook', 'Software that must not be late', 'Restrict the model', 'Tasks, Jobs, Releases', 'Scheduling and response time',
  'Sharing without waiting', 'Walls in time and space', 'Messages and Protocols', 'Inside the Kernel', "A Job's life",
  'When things go wrong', 'Kernel entries, back to back', 'Declaration to binary', 'Checking the binary', 'Timing evidence',
  'Proofs and the verification job', 'A first Application', 'Task bodies', 'Timing in practice', 'Resources and Signals',
  'Interrupts, Partitions, Endpoints', 'The full demonstration', 'Reference', 'Recap',
];
export const SCENES = [...P1, ...P2, ...P3, ...P4];
