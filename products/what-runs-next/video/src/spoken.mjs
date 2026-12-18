// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   LED "L E D" (said once, S0405; elsewhere the script says "light"); 506 ms "five hundred and six milliseconds";
//   KickTheDog() "Kick The Dog"; PetTheDog() "Pet The Dog"; NS / EW "north-south" / "east-west".
//   init, 105 ms, ISR, RTOS: never spoken ("handler" and "real-time operating system" are said instead).
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bmutex\b/g, 'mew-tex'],           // pretest: enable if the voice says "mutt-ex"
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into what is on screen.
export const WRITTEN = [
  [/\bL E D\b/g, 'LED'], [/\bKick The Dog\b/g, 'KickTheDog()'], [/\bPet The Dog\b/g, 'PetTheDog()'],
  [/\bfive hundred and six milliseconds\b/g, '506 milliseconds'],
];
