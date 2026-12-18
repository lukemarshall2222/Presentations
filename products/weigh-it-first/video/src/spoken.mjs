// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   .map file "map file"; 0x8000 "hex eight thousand"; 0x7ccd "hex seven C C D"; .text/.data/.bss "dot text", "dot data",
//   "dot B S S"; memcpy "mem-copy"; printf "print-F"; malloc "mal-lock"; NULL "null"; 0xDEADC0DE "hex dead code";
//   -Os and ramfunc not spoken; i++ "adding one to a variable"; -1 < 1u "minus one", "an unsigned one";
//   4,294,967,295 "four billion"; 153,600 "a hundred and fifty-three thousand, six hundred"; 76,800 "seventy-six thousand";
//   0xB4 "hex B four"; 0x2D "hex two D"; 1011 0100 spoken digit by digit; 1.7 Hz "one point seven times a second";
//   10.4 ms "ten point four"; I/O and LCD not spoken.
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bmal-lock\b/g, 'mal-lok'],   // enable if the voice says "malic"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bhex eight thousand\b/gi, '0x8000'], [/\bhex seven C C D\b/g, '0x7ccd'], [/\bdot text\b/gi, '.text'], [/\bdot data\b/gi, '.data'],
  [/\bdot B S S\b/gi, '.bss'], [/\bmem-copy\b/gi, 'memcpy'], [/\bprint-F\b/gi, 'printf'], [/\bmal-lock\b/gi, 'malloc'],
  [/\bhex dead code\b/gi, '0xDEADC0DE'], [/\bhex B four\b/gi, '0xB4'], [/\bhex two D\b/gi, '0x2D'],
  [/\ba hundred and fifty-three thousand, six hundred\b/gi, '153,600'], [/\bten thousand, four hundred and thirty-five\b/gi, '10,435'],
  [/\bone point seven times a second\b/gi, '1.7 times a second'], [/\bten point four\b/gi, '10.4'],
];
