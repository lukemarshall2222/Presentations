// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said;
// FORMS pairs each spoken form with its written form, so tools/meta.mjs can turn captions back into code names.
// SPOKEN holds respellings to apply only if a draft voice misreads a word (none needed yet).
export const FORMS = [
  ['R-T-I-C', 'RTIC'],
  ['an i thirty-two', 'an i32'],
  ['a u thirty-two', 'a u32'],
  ['foo, one, one', 'foo 1, 1'],
  ['hello from async two', 'hello from async2'],
  ['task one', 'task1'],
  ['task two', 'task2'],
  ['Not Send', 'NotSend'],
  ['local task equals true', 'local_task = true'],
];
export const SPOKEN = [
  // [/\bR-T-I-C\b/g, 'R. T. I. C.'],   // enable if the voice runs the letters together
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
