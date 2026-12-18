// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   P = V x I "voltage multiplied by current", "volts times amps"; W = P x T "power multiplied by time";
//   V = I x R "voltage equals current times resistance"; mA, uA "milliamps", "microamps"; mW, uW; mV, uV; mAh "milliamp hours";
//   Ohm, kOhm "ohms", "a hundred thousand ohms"; AA "double-A"; 0.205 mA "point two oh five"; 0.342 mA "point three four milliamps";
//   8,760 h "eight thousand, seven hundred and sixty hours"; 32,768 and 2^15 "thirty-two thousand, seven hundred and sixty-eight",
//   "two to the fifteen"; MHz "megahertz"; SPI "S P I"; ADC "analog to digital converter"; 0x01, 0x02 "hex one", "hex two".
//   ppm and EnableInterruptsAndSleep() are never spoken. No audio tags.
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bdouble-A\b/g, 'double A'],   // enable if the voice reads the hyphen
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bS P I\b/g, 'SPI'], [/\bhex one\b/g, '0x01'], [/\bhex two\b/g, '0x02'], [/\bdouble-A\b/g, 'AA'],
  [/\bthirty-two thousand, seven hundred and sixty-eight\b/g, '32,768'], [/\bthirty-two thousand, seven hundred and sixty\b/g, '32,760'],
  [/\beight thousand, seven hundred and sixty\b/g, '8,760'], [/\btwo to the fifteen\b/g, '2¹⁵'],
];
