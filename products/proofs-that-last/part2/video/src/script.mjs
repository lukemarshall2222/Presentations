// The single source for narration. {cue} marks the word an animation starts on.
// <gap N> inserts N seconds of real silence (pause beats). The scenes live in src/script/p1.mjs.
// Spoken forms (outline Appendix B), written directly into the narration:
//   Aeneas "uh-NEE-us" (spelled Aeneas); SymCrypt "sim-crypt" (spelled SymCrypt); ML-KEM "M L KEM"; FIPS 203 "FIPS two-oh-three";
//   3329 "thirty-three twenty-nine"; 3327 "thirty-three twenty-seven"; 169 "one sixty-nine"; 4711 "forty-seven eleven";
//   2^16 "two to the sixteen"; ZMod "Z mod"; scalar_tac "the scalar tactic"; bv_tac "B-V tack"; bvify "B-V-ify"; zify "Z-ify";
//   agrind "A-grind"; field_simp "field simp"; simp_all "simp all"; simp_scalar "simp scalar"; simp_lists "simp lists";
//   a[i]! "a at i, bang"; maxHeartbeats "max heartbeats"; NTT "N-T-T"; reduce_add_mont_reduce "reduce add mont reduce";
//   compress_coeff.spec_aux "compress coeff spec aux"; a1 "a one"; inv "inv".
import { P1 } from './script/p1.mjs';
export const TITLE = 'Modulo 3329';
export const SLUG = 'proofs-that-last-2-modulo-3329';
export const CHAPTERS = [
  'Cold open', 'Why this code is hard', 'The prime', 'Four levels of spec', 'Montgomery reduction', 'Cut out the reduction',
  'One proof, three worlds', 'Constants for every tactic', 'Compression across the levels', 'Arrays and time', 'Close',
];
export const SCENES = [...P1];
