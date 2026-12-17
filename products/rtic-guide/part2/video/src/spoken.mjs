// Spoken forms: the narration in script/p*.mjs is already written the way it is said (outline Appendix B).
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bde-format\b/g, 'dee-format'],   // enable if the voice says "def-mt"
  // [/\bUART\b/g, 'you-art'],           // enable if the voice spells U-A-R-T
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
