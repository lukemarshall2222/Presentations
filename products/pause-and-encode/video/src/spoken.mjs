// Spoken forms: the narration in script/p1.mjs is already written the way it is said (outline Appendix B).
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bB TREE\b/g, 'Bee tree'],   // enable if the voice says "btree"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
