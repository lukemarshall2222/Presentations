// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B), written straight into the narration:
//   GNATprove "G-nat prove"; ACSL "A-C-S-L"; Why3 "Why three"; Coq "Kok"; CVC4 "C-V-C four"; Z3 "Z three";
//   seL4 "S-E-L four"; F* "F star"; Creusot "Creu-zoh"; CBMC "C-B-M-C"; TinyNF "Tiny N-F";
//   SPARKNaCl "SPARK N-A-C-L"; TweetNaCl "Tweet N-A-C-L"; Ed25519 "E-D two-five-five-one-nine"; EMBENCH "Em-bench";
//   minver "min-ver"; SHOLIS "Show-liss"; DO-178C "D-O one-seventy-eight C"; PropaFP "Propa F-P"; dReal "D-Real";
//   LPPaver "L-P Paver"; TLA+ "T-L-A plus"; pragma Assume "pragma assume"; SPARK_Mode => Off "SPARK mode off";
//   \separated "separated"; -O0/-O1/-O2 "O zero / O one / O two". tools/meta.mjs maps these back in the captions.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'No Ranking Yet';
export const SLUG = 'no-ranking-yet';
export const CHAPTERS = [
  'Cold open', 'SPARK in one minute', 'Against Frama-C', 'The provers underneath', 'Speed', 'Proof effort',
  'AI-written proofs', 'Design choices', 'Ownership and foundations', 'Where proof stops', 'The gaps',
];
export const SCENES = [...P1, ...P2];
