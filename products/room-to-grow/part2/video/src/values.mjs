// Every value Part 2 shows, computed here from the strings themselves (UTF-8 bytes, chars, char starts,
// grapheme clusters), or pasted from real rustc/cargo 1.98.1 output in ../../check/expected/.
// tools/checkvals.mjs re-derives each one and diffs it against those files.
const enc = new TextEncoder();
export const bytesOf = s => [...enc.encode(s)];
export const charsOf = s => [...s];
export const charStarts = s => { const o = []; let b = 0; for (const c of s) { o.push(b); b += enc.encode(c).length; } return o; };
export const graphemesOf = s => [...new Intl.Segmenter('en', {granularity: 'grapheme'}).segment(s)].map(x => x.segment);
export const cp = c => 'U+' + c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0');

export const HOLA = 'Hola';
export const ZD = 'Здравствуйте';
export const HI = 'hi';
export const NAMASTE = 'नमस्ते';
export const SLICE = 'Зд';

export const V = {
  hola: {bytes: bytesOf(HOLA), len: bytesOf(HOLA).length},
  zd: {bytes: bytesOf(ZD), len: bytesOf(ZD).length, chars: charsOf(ZD), starts: charStarts(ZD)},
  hi0: bytesOf(HI)[0],
  nam: {bytes: bytesOf(NAMASTE), chars: charsOf(NAMASTE), starts: charStarts(NAMASTE), letters: graphemesOf(NAMASTE)},
  slice04: bytesOf(ZD).slice(0, 4),
  sliceStr: new TextDecoder().decode(new Uint8Array(bytesOf(ZD).slice(0, 4))),
  zdBytes: bytesOf(SLICE),
  sixthLetterByte: charStarts(ZD)[5],
};
// Older (pre-Unicode 15.1) clusters for नमस्ते, as the source prints them: न म स् ते.
export const NAM_OLD = ['न', 'म', 'स्', 'ते'];

// Real outputs (check/expected/*.txt).
export const E0277 = `error[E0277]: the type \`str\` cannot be indexed by \`{integer}\`
 --> src/main.rs:3:16
  |
3 |     let h = s1[0];
  |                ^ string indices are ranges of \`usize\``;
export const PANIC = [
  `thread 'main' (45049946) panicked at src/main.rs:3:19:`,
  `end byte index 1 is not a char boundary; it is inside 'З' (bytes 0..2 of string)`,
  'note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace',
];
export const E0382 = `error[E0382]: borrow of moved value: \`field_name\`
  --> src/main.rs:11:16
   |
 4 |     let field_name = String::from("Favorite color");
   |         ---------- move occurs because \`field_name\` has type \`String\`, which does not implement the \`Copy\` trait
...
 8 |     map.insert(field_name, field_value);
   |                ---------- value moved here
...
11 |     println!("{field_name}");
   |                ^^^^^^^^^^ value borrowed here after move
   |
help: consider cloning the value if the performance cost is acceptable
   |
 8 |     map.insert(field_name.clone(), field_value);
   |                          ++++++++`;
export const OUT = {
  len: '4', zdLen: '24 12',
  chars: ['З', 'д'], bytes: ['208', '151', '208', '180'],
  get: ['10', '0'],
  iterA: ['Blue: 10', 'Yellow: 50'], iterB: ['Yellow: 50', 'Blue: 10'],
  overwrite: '{"Blue": 25}',
  entry: '{"Blue": 10, "Yellow": 50}',
  count: '{"wonderful": 1, "hello": 1, "world": 2}',
  slice: 'Зд',
};
// Word count computed from the text (order of the printout varies by run).
export const TEXT = 'hello world wonderful world';
export const COUNTS = (() => { const m = new Map(); for (const w of TEXT.split(/\s+/)) m.set(w, (m.get(w) || 0) + 1); return [...m]; })();
// DefaultHasher::new() (SipHash-1-3, keys 0, 0) on "Blue", from a compiled run (scratch p2hash):
// 5457332715838096505 = 0x4bbc5730dca5c479, and that mod 8 = 1. A HashMap picks random keys instead.
export const HASH = {hex: '0x4bbc5730dca5c479', bucket: 1, of: 8};

// Code shown on screen: contiguous blocks of the checked programs (../../check/cases/<case>/src/main.rs),
// dedented by one level. tools/checkvals.mjs confirms each block.
export const CODE = {
  index: ['s21_index', `let s1 = String::from("hi");
let h = s1[0];`],
  hola: ['s22_len', `let hello = String::from("Hola");
println!("{}", hello.len());`],
  zd: ['s22_len', `let hello = String::from("Здравствуйте");`],
  slice: ['s24_slice', `let hello = "Здравствуйте";

let s = &hello[0..4];`],
  panic: ['s25_slice_panic', `let hello = "Здравствуйте";
let s = &hello[0..1];`],
  chars: ['s26_chars', `for c in "Зд".chars() {
    println!("{c}");
}`],
  bytes: ['s27_bytes', `for b in "Зд".bytes() {
    println!("{b}");
}`],
  newmap: ['h20_new', `let mut scores = HashMap::new();

scores.insert(String::from("Blue"), 10);
scores.insert(String::from("Yellow"), 50);`],
  get: ['h21_get', `let team_name = String::from("Blue");
let score = scores.get(&team_name).copied().unwrap_or(0);`],
  iter: ['h21b_iter', `for (key, value) in &scores {
    println!("{key}: {value}");
}`],
  own: ['h22_own', `let field_name = String::from("Favorite color");
let field_value = String::from("Blue");

let mut map = HashMap::new();
map.insert(field_name, field_value);`],
  overwrite: ['h23_overwrite', `scores.insert(String::from("Blue"), 10);
scores.insert(String::from("Blue"), 25);

println!("{scores:?}");`],
  entry: ['h24_entry', `scores.insert(String::from("Blue"), 10);

scores.entry(String::from("Yellow")).or_insert(50);
scores.entry(String::from("Blue")).or_insert(50);`],
  count: ['h25_count', `let text = "hello world wonderful world";

let mut map = HashMap::new();

for word in text.split_whitespace() {
    let count = map.entry(word).or_insert(0);
    *count += 1;
}`],
};
export const USE = 'use std::collections::HashMap;';
