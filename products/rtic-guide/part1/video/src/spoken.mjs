// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said;
// WRITTEN maps each spoken form back to how it is written, for captions (tools/meta.mjs).
// SPOKEN holds respellings to apply at TTS time only if a draft voice misreads a word.
export const WRITTEN = [
  [/R-T-I-C/g, 'RTIC'], [/N-V-I-C/g, 'NVIC'], [/C-L-I-C/g, 'CLIC'], [/R-T-F-M/g, 'RTFM'],
  [/RISC five/g, 'RISC-V'], [/Cortex M zero/g, 'Cortex-M0'], [/Cortex M/g, 'Cortex-M'],
  [/Loo-leh-oh/g, 'Luleå'], [/\bR one\b/g, 'R1'], [/\bR two\b/g, 'R2'],
];
export const SPOKEN = [
  // [/\basync\b/g, 'ay-sink'],   // enable if a draft voice says "a-sink"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
