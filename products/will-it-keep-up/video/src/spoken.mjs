// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   EEPROM "double-E prom"; 0x79 / 0x4F "hex seventy-nine" / "four F"; ADC, DAC "analog to digital converter",
//   "a second converter"; 240 × 320 "two hundred and forty by three hundred and twenty"; Charlieplexing "Charlie-plexing";
//   N² − N "N squared minus N"; 44.1 kHz "forty-four thousand, one hundred times a second"; Mb "megabits"; 0x55, 0x57 "a U", "a W".
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bglyph\b/g, 'gliff'],   // enable if the voice says "gly-ph"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bdouble-E prom\b/g, 'EEPROM'], [/\bCharlie-plexing\b/g, 'Charlieplexing'], [/\bhex seventy-nine\b/g, '0x79'], [/\bfour F\b/g, '0x4F'],
  [/\bN squared minus N\b/g, 'N² − N'],
];
