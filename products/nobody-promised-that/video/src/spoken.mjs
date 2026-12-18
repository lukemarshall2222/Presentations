// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   evc "E-V-C"; EARS as a word; wf "well-formed"; success: true "success, true" ; --no-cheating "no-cheating";
//   479 "four hundred and seventy-nine"; 44.4% "forty-four point four percent".
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bEARS\b/g, 'ears'],   // enable if the voice spells it out
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bE-V-C\b/g, 'evc'], [/\bsuccess, true\b/g, 'success: true'], [/\bno-cheating\b/g, '--no-cheating'], [/\bfour hundred and seventy-nine\b/g, '479'],
];
