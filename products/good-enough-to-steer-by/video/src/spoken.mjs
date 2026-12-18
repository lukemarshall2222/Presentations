// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   x, A, B, C, N "ex", "ay", "bee", "see", "en"; 3!, 5!, 7! "three factorial" ...; pi, two pi, "a fifth of pi"; pi/2 "a quarter turn";
//   % "modulo"; & "AND"; << >> "shift left", "shift right"; #define "hash-define"; FPU "floating-point unit"; printf "printf";
//   951, 1,463, 932, 813 in S5.6 "nine fifty-one" ...; 1,254 "twelve fifty-four"; {99, 3} "ninety-nine, with a shift of three".
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bprintf\b/g, 'print-eff'],   // enable if the voice spells it out
  // [/\bQ numbers\b/g, 'cue numbers'],
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bnine fifty-one\b/g, '951'], [/\bfourteen sixty-three\b/g, '1,463'], [/\bnine thirty-two\b/g, '932'], [/\beight thirteen\b/g, '813'],
  [/\btwelve fifty-four point one\b/g, '1,254.1'], [/\btwelve fifty-four\b/g, '1,254'], [/\bhash-define\b/g, '#define'],
];
