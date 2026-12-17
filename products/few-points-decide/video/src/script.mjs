// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration; tools/meta.mjs maps them back:
//   Joachims "Yo-ah-kims"; Keerthi "Keer-thee"; Schölkopf "Shurl-kopf"; DeCoste "de Coste"; Adatron "Ada-tron";
//   SVMTorch / SVMLight "S-V-M Torch" / "S-V-M Light"; Pentium III "Pentium three";
//   ν "nu", ε "epsilon", σ "sigma" (written as words); "support vector machine" in full, never "S-V-M";
//   9,711,475,137 said only as "about 9.7 billion".
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Few Points Decide';
export const SLUG = 'few-points-decide';
export const CHAPTERS = [
  'Cold open', 'A line between two groups', 'The widest gap', 'The same answer from the other side', 'Why a wide gap does well',
  'When the groups overlap', 'Curves from straight lines', 'The whole recipe', 'Training at scale', 'Same ideas, new jobs',
  'Where it worked, by 2000', 'Hype or hallelujah?',
];
export const SCENES = [...P1, ...P2];
