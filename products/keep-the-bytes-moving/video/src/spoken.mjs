// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   UART "you-art"; SPI "spy"; I²C "I squared C"; 8N1 "eight N one"; RS-232 "R S two thirty-two";
//   TCP, IP, USB, DMA "T C P", "I P", "U S B", "D M A"; FIFO "fie-foe" (pretest);
//   0xFF, 0x48 "hex F F", "hex forty-eight"; ACK "acknowledge"; TX, RX "transmit", "receive";
//   MISO, MOSI, SCK, CS, ADC, DAC: on screen only.
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bAND\b/g, 'and'],   // enable if the voice spells A-N-D
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into the usual names.
export const WRITTEN = [
  [/\byou-art\b/g, 'UART'], [/\bS P I, usually said spy\b/g, 'SPI, usually said “spy”'], [/\bSpy\b/g, 'SPI'], [/(?<!“)\bspy\b/g, 'SPI'], [/\bI squared C\b/g, 'I²C'],
  [/\beight N one\b/g, '8N1'], [/\bR S two thirty-two\b/g, 'RS-232'], [/\bT C P\b/g, 'TCP'], [/\bI P\b/g, 'IP'],
  [/\bU S B\b/g, 'USB'], [/\bD M A\b/g, 'DMA'], [/\bfie-foe\b/g, 'FIFO'], [/\bhex F F\b/g, '0xFF'], [/\bhex forty-eight\b/g, '0x48'],
];
