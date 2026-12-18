// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   Cortex-M "Cortex M"; 0xE0000000 "hex E followed by seven zeros"; 0xEEDDCCBB "hex E E, D D, C C, B B";
//   0x08000 "hex eight zero zero zero"; 0x010000 "hex one zero zero zero zero"; 0x7F00 "hex seven F zero zero";
//   0x100 "hex one zero zero"; 0x17F00 "hex one seven F zero zero"; 0xDEADBEEF "dead beef"; BSS "B S S"; NOLOAD "no load".
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  [/\bCortex M\b/g, 'Cortex Em'],
  // [/\bHeisenbug\b/g, 'Heisen-bug'],   // enable if the voice splits it wrongly
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into written ones.
export const WRITTEN = [
  [/\bCortex (M|Em)\b/g, 'Cortex-M'], [/\bhex E followed by seven zeros\b/g, '0xE0000000'],
  [/\bHex E E, D D, C C, B B\b/g, '0xEEDDCCBB'], [/\bB B to E E\b/g, 'BB to EE'], [/\bB B, C C, D D, E E\b/g, '0xBBCCDDEE'],
  [/\bhex eight zero zero zero\b/gi, '0x08000'], [/\bhex one zero zero zero zero\b/gi, '0x010000'],
  [/\bhex seven F zero zero\b/gi, '0x7F00'], [/\bhex one seven F zero zero\b/gi, '0x17F00'], [/\bhex one zero zero\b/gi, '0x100'],
  [/\bdead beef\b/g, '0xDEADBEEF'], [/\bB S S\b/g, 'BSS'], [/\bno load\b/g, 'NOLOAD'], [/\bdump RAM\b/g, 'DumpRAM'],
];
