// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   I²C "I squared C"; TCP, UDP "T C P", "U D P"; 2.4 GHz "two point four gigahertz"; AT commands "the A T commands";
//   JSON "Jason"; CRC "C R C"; 2^56 "fifty-six-bit keys"; 10^12 "a trillion keys a second"; 1.08 × 10^19 years "ten billion billion years";
//   v1.5 "one point five"; 1,440 "one thousand four hundred and forty"; 111.1 h "a hundred and eleven hours"; 13.9 h "under fourteen".
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bJason\b/g, 'J-son'],   // enable if the voice reads "Jason" as a name with a pause
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bI squared C\b/g, 'I²C'], [/\bT C P\b/g, 'TCP'], [/\bU D P\b/g, 'UDP'], [/\bA T commands\b/g, 'AT commands'], [/\bC R C\b/g, 'CRC'],
  [/\bJason\b/g, 'JSON'], [/\btwo point four gigahertz\b/gi, '2.4 GHz'], [/\bfifty-six-bit\b/gi, '56-bit'],
  [/\bone thousand four hundred and forty\b/gi, '1,440'], [/\bninety-six\b/gi, '96'],
  [/\bone point five\b/gi, '1.5'], [/\bone point seven\b/gi, '1.7'], [/\bone point four\b/gi, '1.4'], [/\bone point zero\b/gi, '1.0'],
];
