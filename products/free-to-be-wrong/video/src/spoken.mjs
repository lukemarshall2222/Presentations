// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   jsinfer "J-S-infer"; 1299 "twelve ninety-nine"; 1300 "thirteen hundred"; 645 "six hundred and forty-five";
//   1897 "eighteen ninety-seven", 1900 "nineteen hundred", 1910 "nineteen-ten"; anyOf/oneOf "any-of"/"one-of".
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bDafny\b/g, 'Daffny'],   // enable if the voice says "day-fny"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bJ-S-infer\b/g, 'jsinfer'], [/\bany-of\b/g, 'anyOf'], [/\bone-of\b/gi, 'oneOf'], [/\btwelve ninety-nine\b/gi, '1299'], [/\btwelve ninety-eight\b/gi, '1298'],
  [/\bthirteen hundred\b/gi, '1300'], [/\bsix hundred and forty-five\b/gi, '645'], [/\beighteen ninety-seven\b/gi, '1897'], [/\bnineteen hundred\b/gi, '1900'], [/\bnineteen-ten\b/gi, '1910'],
];
