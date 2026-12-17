// Spoken forms: the narration in src/script/*.mjs is already written the way it is said (outline Appendix B).
// These respellings are applied only if a draft voice misreads a word; tools/tts.mjs and tools/timing.mjs pass the
// text through spoken(), so the two stay in step.
export const SPOKEN = [
  // [/\bR-P twenty forty\b/g, 'R-P twenty-forty'],   // enable if the voice reads it as a date
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
