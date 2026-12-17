// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p*.mjs.
// Spoken forms (outline Appendix B): Aeneas "uh-NEE-us"; step* "step star"; step* n "step star n";
// agrind "A-grind"; scalar_tac "the scalar tactic"; simp_scalar "simp scalar"; simp_all "simp all";
// simp [*] "simp with star"; bvify "B-V-ify"; native_decide "native decide"; WP.spec_ok "W-P spec ok";
// maxHeartbeats "max heartbeats"; maxRecDepth "max rec depth"; s[i]! "s at i, bang"; ↑s "s, as a list";
// >>> "shift right"; Nat.shiftRight_eq_div_pow "nat shift right eq div pow"; hlen "h len".
// The narration is written in these spoken forms; tools/meta.mjs maps them back to code for captions.
import { P1 } from './script/p1.mjs';
import { P2 } from './script/p2.mjs';
export const TITLE = 'Before You Unfold';
export const SLUG = 'proofs-that-last-1-before-you-unfold';
export const CHAPTERS = [
  'Cold open', 'What you are proving about', 'Before the proof', 'During the proof', 'Proofs that survive regeneration',
  'Specs that type-check', 'Slices and lists', 'Constants', 'Watch the clock', 'Close',
];
export const SCENES = [...P1, ...P2];
