// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B) used in the narration, mapped back to code by tools/meta.mjs:
//   Ctrl-C "control C"; /sleep "slash sleep"; / "slash"; incoming().take(2) "incoming, dot take two";
//   worker.thread "worker dot thread"; drain(..) "drain, with the full range, dot dot"; as_ref "as ref";
//   crates.io "crates dot io"; recv is always "receive"; Mutex "Mutex" (should sound "mew-tex");
//   while let / if let / match / join / take / Drop / Option / Some / None / Sender / Arc / Ok are read as words.
import { P1 } from './script/p1.mjs';
export const TITLE = "When to Let Go";
export const SLUG = 'when-to-let-go';
export const CHAPTERS = ['Cold open', 'Where we start', 'Why not while let?', 'Cleaning up on drop', "Joining isn't stopping", 'Closing time', 'Close'];
export const SCENES = [...P1];
