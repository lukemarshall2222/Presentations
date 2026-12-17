// Every program, output and compiler message on screen in Part 1, as compiled and run with rustc/cargo
// 1.98.1 in ../../check/ (cases/<name>/src/main.rs, expected/<name>.txt). tools/values-check.mjs re-reads
// those files and fails if anything here differs. Fragments shown on screen are exact line ranges of the
// checked programs (FRAG records which lines).

// ------------------------------------------------------------------ programs (fragments of the checked cases)
export const CODE = {
  v01: `let v: Vec<i32> = Vec::new();`,
  v02: `let v = vec![1, 2, 3];`,
  v03: `let mut v = Vec::new();\nv.push(5);\nv.push(6);\nv.push(7);\nv.push(8);`,
  v04: `let v = vec![1, 2, 3, 4, 5];\n\nlet third: &i32 = &v[2];\nprintln!("The third element is {third}");\n\nlet third: Option<&i32> = v.get(2);\nmatch third {\n    Some(third) => println!("The third element is {third}"),\n    None => println!("There is no third element."),\n}`,
  v05: `let does_not_exist = &v[100];\nlet does_not_exist = v.get(100);`,
  v06: `fn main() {\n    let mut v = vec![1, 2, 3, 4, 5];\n\n    let first = &v[0];\n\n    v.push(6);\n\n    println!("The first element is: {first}");\n}`,
  v07: `let v = vec![100, 32, 57];\nfor i in &v {\n    println!("{i}");\n}`,
  v08: `let mut v = vec![100, 32, 57];\nfor i in &mut v {\n    *i += 50;\n}`,
  v08b: `fn main() {\n    let mut v = vec![100, 32, 57];\n    for i in &v {\n        v.push(*i);\n    }\n}`,
  v09: `enum SpreadsheetCell {\n    Int(i32),\n    Float(f64),\n    Text(String),\n}\n\nlet row = vec![\n    SpreadsheetCell::Int(3),\n    SpreadsheetCell::Text(String::from("blue")),\n    SpreadsheetCell::Float(10.12),\n];`,
  v10: `{\n    let v = vec![1, 2, 3, 4];\n\n    // do stuff with v\n} // <- v goes out of scope and is freed here`,
  v11: `let mut v = vec![1, 2, 3];\nlet last = v.pop();`,
  s11: `let mut s = String::new();`,
  s12: `let s = "initial contents".to_string();`,
  s13: `let s = String::from("initial contents");`,
  s15: `let mut s = String::from("foo");\ns.push_str("bar");`,
  s16: `let mut s1 = String::from("foo");\nlet s2 = "bar";\ns1.push_str(s2);\nprintln!("s2 is {s2}");`,
  s17: `let mut s = String::from("lo");\ns.push('l');`,
  s18: `let s1 = String::from("Hello, ");\nlet s2 = String::from("world!");\nlet s3 = s1 + &s2; // note s1 has been moved here and can no longer be used`,
  s19: `let s = s1 + "-" + &s2 + "-" + &s3;`,
  s20: `let s = format!("{s1}-{s2}-{s3}");`,
};
/** Which case, and which line ranges of its main.rs (1-based, inclusive), each fragment is, with how many
    leading spaces each range loses (4 for the body of main). */
type Range = [number, number, number];
export const FRAG: Record<keyof typeof CODE, [string, ...Range[]]> = {
  v01: ['v01_new', [2, 2, 4]], v02: ['v02_macro', [2, 2, 4]], v03: ['v03_push', [2, 6, 4]], v04: ['v04_read', [2, 11, 4]],
  v05: ['v05a_index100', [4, 5, 4]], v06: ['v06_borrow', [1, 9, 0]], v07: ['v07_iter', [2, 5, 4]], v08: ['v08_itermut', [2, 5, 4]],
  v08b: ['v08b_push_in_loop', [1, 6, 0]], v09: ['v09_enum', [2, 7, 0], [9, 13, 4]], v10: ['v10_drop', [2, 6, 4]], v11: ['v11_pop', [2, 3, 4]],
  s11: ['s11_new', [2, 2, 4]], s12: ['s12_to_string', [7, 7, 4]], s13: ['s13_from', [2, 2, 4]], s15: ['s15_push_str', [2, 3, 4]],
  s16: ['s16_s2_still', [2, 5, 4]], s17: ['s17_push', [2, 3, 4]], s18: ['s18_plus', [2, 4, 4]], s19: ['s19_tictactoe_plus', [6, 6, 4]],
  s20: ['s20_tictactoe_format', [6, 6, 4]],
};

// ------------------------------------------------------------------ outputs (stdout lines; panics from stderr)
export const OUT = {
  v01: ['0 []'],
  v02: ['[1, 2, 3]'],
  v03: ['[5, 6, 7, 8]'],
  v04: ['The third element is 3', 'The third element is 3'],
  v05a: [`thread 'main' (45050639) panicked at src/main.rs:4:28:`, 'index out of bounds: the len is 5 but the index is 100', 'note: run with `RUST_BACKTRACE=1` environment variable to display a backtrace'],
  v05b: ['None'],
  cap: ['len 5 cap 5', 'len 6 cap 10', 'new: len 0 cap 0'],
  v07: ['100', '32', '57'],
  v08: ['[150, 82, 107]'],
  v09: ['[Int(3), Text("blue"), Float(10.12)]', '24'],
  sizes: ['i32 4 f64 8 String 24 SpreadsheetCell 24'],
  v11: ['Some(3) [1, 2]'],
  s11: ['[] 0'],
  s12: ['initial contents'],
  s13: ['initial contents'],
  s14: ['السلام عليكم 23 12', 'Dobrý den 10 9', 'Hello 5 5', 'שלום 8 4', 'नमस्ते 18 6', 'こんにちは 15 5', '안녕하세요 15 5', '你好 6 2', 'Olá 4 3', 'Здравствуйте 24 12', 'Hola 4 4'],
  s15: ['foobar'],
  s16: ['s2 is bar'],
  s17: ['lol'],
  s18: ['Hello, world!', 'world!'],
  s19: ['tic-tac-toe'],
  s20: ['tic-tac-toe tic tac toe'],
};
/** The eleven greetings, in the order the program makes them. */
export const GREETINGS = OUT.s14.map(l => l.replace(/ \d+ \d+$/, ''));

// ------------------------------------------------------------------ compiler messages (exact; the trailing
// "For more information…" and "could not compile" lines are not shown)
export const ERR = {
  v06: `error[E0502]: cannot borrow \`v\` as mutable because it is also borrowed as immutable
 --> src/main.rs:6:5
  |
4 |     let first = &v[0];
  |                  - immutable borrow occurs here
5 |
6 |     v.push(6);
  |     ^^^^^^^^^ mutable borrow occurs here
7 |
8 |     println!("The first element is: {first}");
  |                                      ----- immutable borrow later used here`,
  v08b: `error[E0502]: cannot borrow \`v\` as mutable because it is also borrowed as immutable
 --> src/main.rs:4:9
  |
3 |     for i in &v {
  |              --
  |              |
  |              immutable borrow occurs here
  |              immutable borrow later used here
4 |         v.push(*i);
  |         ^^^^^^^^^^ mutable borrow occurs here`,
  s18b: `error[E0382]: borrow of moved value: \`s1\`
 --> src/main.rs:5:16
  |
2 |     let s1 = String::from("Hello, ");
  |         -- move occurs because \`s1\` has type \`String\`, which does not implement the \`Copy\` trait
3 |     let s2 = String::from("world!");
4 |     let s3 = s1 + &s2;
  |              -- value moved here
5 |     println!("{s1}");
  |                ^^ value borrowed here after move
  |
help: consider cloning the value if the performance cost is acceptable
  |
4 |     let s3 = s1.clone() + &s2;
  |                ++++++++`,
  s18c: `error[E0308]: mismatched types
 --> src/main.rs:4:19
  |
4 |     let s3 = s1 + s2;
  |                   ^^ expected \`&str\`, found \`String\`
  |
help: consider borrowing here
  |
4 |     let s3 = s1 + &s2;
  |                   +`,
};

// ------------------------------------------------------------------ derived values
/** The punctuation in the + version that format! does without: every +, " and &. Counted, not typed. */
export const PUNCT = [...CODE.s19.replace(/^let s = /, '').replace(/;$/, '')].filter(c => c === '+' || c === '"' || c === '&').length;
/** Sizes on this 64-bit machine, parsed from the run. */
export const SIZES = Object.fromEntries(OUT.sizes[0].match(/(\S+) (\d+)/g)!.map(p => { const [k, v] = p.split(' '); return [k, +v]; })) as Record<'i32' | 'f64' | 'String' | 'SpreadsheetCell', number>;
/** Capacity before and after the push past it, parsed from the run. */
export const CAP = OUT.cap.map(l => l.match(/len (\d+) cap (\d+)/)!.slice(1).map(Number));
