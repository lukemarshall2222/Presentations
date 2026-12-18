// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   DC "D C"; PWM "P W M"; PID "P-I-D"; H-bridge "aitch bridge"; FET "FET" (one word: check it in the first take);
//   2.003 A "two point zero zero three amps"; 0.125 mm "an eighth of a millimetre"; 1 cm/s² "one centimetre per second,
//   every second"; 24.25 s "twenty-four and a quarter seconds"; 40.5 cm "forty and a half centimetres"; 6.36 cm/s
//   "six point four"; 25.46 s "about twenty-five and a half seconds". Kp, Ki, Kd, previousError and 65,516 are never spoken.
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bFET\b/g, 'fet'],          // enable if the voice spells it out
  // [/\bS-curve\b/g, 'ess-curve'],  // enable if it is read as "south curve"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bD C\b/g, 'DC'], [/\bP W M\b/g, 'PWM'], [/\bP-I-D\b/g, 'PID'], [/\baitch bridge\b/gi, 'H-bridge'],
  [/\btwo point zero zero three amps\b/gi, '2.003 A'], [/\bsix point four\b/gi, '6.4'],
];
