// Spoken forms (outline Appendix B). The narration in script/p*.mjs is already written the way it is said:
//   RTIC "R-T-I-C"; cx.local / cx.shared "c-x dot local" / "c-x dot shared"; u32 "u thirty-two";
//   a: u32 = 0 "a, a u thirty-two, equals zero"; 'static "a static lifetime"; Mutex "Mutex" (mew-tex);
//   0xdeadbeef "hex dead beef"; #[lock_free] "lock free"; spsc "single-producer, single-consumer";
//   B - shared = 1 "B, shared equals one"; foo = 1 "foo equals one"; received message: 1 "received message one";
//   bar::SharedResources { a, b, c, .. } "the task's shared resources struct, then a, b and c, and two dots";
//   ICPP, SRP: initials on screen only; mutlilock / multilock, UART0, GPIOA: never spoken.
// These respellings are applied only when a draft voice misreads a word; tools/tts.mjs passes the text through spoken().
export const SPOKEN = [
  // [/\bMutex\b/g, 'Mew-tex'],          // enable if the voice says "mutt-ex"
  // [/\bs([123]) one\b/g, 's $1, one'],  // enable if "s1" is read as a word
];
export const spoken = vo => { let v = vo; for (const [re, s] of SPOKEN) v = v.replace(re, s); return v; };
// Written forms for captions (tools/meta.mjs): the spoken forms turned back into code names.
export const WRITTEN = [
  [/R-T-I-C/g, 'RTIC'], [/\bc-x dot local\b/g, 'cx.local'], [/\bc-x dot shared\b/g, 'cx.shared'], [/\bC X dot shared\b/g, 'cx.shared'],
  [/\bu thirty-twos\b/g, 'u32s'], [/\bu thirty-two\b/g, 'u32'], [/\bhex dead beef\b/g, '0xdeadbeef'],
];
