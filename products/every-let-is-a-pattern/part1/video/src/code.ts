// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1).
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/range/src/main.rs:2-2
export const LET_X5 = "let x = 5;";
// check/cases/for_enumerate/src/main.rs:4-4
export const FOR_LINE = "for (index, value) in v.iter().enumerate() {";
// check/cases/fn_foo/src/main.rs:1-1
export const FN_FOO = "fn foo(x: i32) {";
// check/cases/match_option/src/main.rs:4-4
export const ARM_SOME = "Some(i) => Some(i + 1),";
// check/cases/match_option/src/main.rs:1-6
export const PLUS_ONE = "fn plus_one(x: Option<i32>) -> Option<i32> {\n    match x {\n        None => None,\n        Some(i) => Some(i + 1),\n    }\n}";
// check/cases/match_option/src/main.rs:2-5
export const MATCH_OPT = "match x {\n    None => None,\n    Some(i) => Some(i + 1),\n}";
// check/expected/match_option.txt (stdout)
export const PLUS_ONE_OUT = "Some(6)\nNone";
// check/cases/match_missing_none/src/main.rs:1-5
export const PLUS_ONE_NO_NONE = "fn plus_one(x: Option<i32>) -> Option<i32> {\n    match x {\n        Some(i) => Some(i + 1),\n    }\n}";
// check/expected/match_missing_none.txt (stderr 1-5)
export const E0004_NONE = "error[E0004]: non-exhaustive patterns: `None` not covered\n --> src/main.rs:2:11\n  |\n2 |     match x {\n  |           ^ pattern `None` not covered";
// check/cases/let_tuple/src/main.rs:2-2
export const LET_TUPLE = "let (x, y, z) = (1, 2, 3);";
// check/cases/let_tuple/src/main.rs:2-3
export const LET_TUPLE_PRINT = "let (x, y, z) = (1, 2, 3);\nprintln!(\"x = {x}, y = {y}, z = {z}\");";
// check/expected/let_tuple.txt (stdout)
export const LET_TUPLE_OUT = "x = 1, y = 2, z = 3";
// check/cases/let_tuple_wrong/src/main.rs:2-2
export const LET_TUPLE_WRONG = "let (x, y) = (1, 2, 3);";
// check/expected/let_tuple_wrong.txt (stderr 1-10)
export const E0308_TUPLE = "error[E0308]: mismatched types\n --> src/main.rs:2:9\n  |\n2 |     let (x, y) = (1, 2, 3);\n  |         ^^^^^^   --------- this expression has type `({integer}, {integer}, {integer})`\n  |         |\n  |         expected a tuple with 3 elements, found one with 2 elements\n  |\n  = note: expected tuple `({integer}, {integer}, {integer})`\n             found tuple `(_, _)`";
// check/cases/if_let_chain/src/main.rs:2-18
export const IF_LET = "let favorite_color: Option<&str> = None;\nlet is_tuesday = false;\nlet age: Result<u8, _> = \"34\".parse();\n\nif let Some(color) = favorite_color {\n    println!(\"Using your favorite, {color}, as the background\");\n} else if is_tuesday {\n    println!(\"Tuesday is green day!\");\n} else if let Ok(age) = age {\n    if age > 30 {\n        println!(\"Using purple as the background color\");\n    } else {\n        println!(\"Using orange as the background color\");\n    }\n} else {\n    println!(\"Using blue as the background color\");\n}";
// check/expected/if_let_chain.txt (stdout)
export const IF_LET_OUT = "Using purple as the background color";
// check/cases/let_chain_2024/src/main.rs:4-4
export const LET_CHAIN = "if let Ok(age) = age && age > 30 {";
// check/expected/let_chain_2021.txt (stderr 1-5)
export const LET_CHAIN_2021 = "error: let chains are only allowed in Rust 2024 or later\n --> src/main.rs:4:8\n  |\n4 |     if let Ok(age) = age && age > 30 {\n  |        ^^^^^^^^^^^^^^^^^";
// check/cases/while_let/src/main.rs:2-11
export const WHILE_LET = "let (tx, rx) = std::sync::mpsc::channel();\nstd::thread::spawn(move || {\n    for val in [1, 2, 3] {\n        tx.send(val).unwrap();\n    }\n});\n\nwhile let Ok(value) = rx.recv() {\n    println!(\"{value}\");\n}";
// check/expected/while_let.txt (stdout)
export const WHILE_LET_OUT = "1\n2\n3";
// check/expected/while_let_err.txt (stdout)
export const RECV_ERR = "Err(RecvError)";
// check/cases/for_enumerate/src/main.rs:2-6
export const FOR_ENUM = "let v = vec!['a', 'b', 'c'];\n\nfor (index, value) in v.iter().enumerate() {\n    println!(\"{value} is at index {index}\");\n}";
// check/expected/for_enumerate.txt (stdout)
export const FOR_ENUM_OUT = "a is at index 0\nb is at index 1\nc is at index 2";
// check/cases/fn_param/src/main.rs:1-3
export const PRINT_COORD = "fn print_coordinates(&(x, y): &(i32, i32)) {\n    println!(\"Current location: ({x}, {y})\");\n}";
// check/cases/fn_param/src/main.rs:6-7
export const PRINT_COORD_CALL = "let point = (3, 5);\nprint_coordinates(&point);";
// check/expected/fn_param.txt (stdout)
export const PRINT_COORD_OUT = "Current location: (3, 5)";
// check/cases/closure_param/src/main.rs:2-4
export const CLOSURE = "let points = vec![(3, 5), (1, 2)];\nlet sums: Vec<i32> = points.iter().map(|&(x, y)| x + y).collect();\nprintln!(\"{sums:?}\");";
// check/expected/closure_param.txt (stdout)
export const CLOSURE_OUT = "[8, 3]";
// check/cases/if_let_chain/src/main.rs:6-6
export const SIX_IF_LET = "if let Some(color) = favorite_color {";
// check/cases/while_let/src/main.rs:9-9
export const SIX_WHILE_LET = "while let Ok(value) = rx.recv() {";
// check/cases/fn_param/src/main.rs:1-1
export const SIX_FN = "fn print_coordinates(&(x, y): &(i32, i32)) {";
// check/expected/for_refutable.txt (stderr 1-1)
export const E0005_FOR = "error[E0005]: refutable pattern in `for` loop binding";
// check/expected/if_let_irrefutable.txt (stderr 1-1)
export const W_IF_LET = "warning: irrefutable `if let` pattern";
// check/expected/if_let_irrefutable.txt (stderr 7-7)
export const W_IF_LET_NOTE = "  = note: this pattern will always match, so the `if let` is useless";
// check/cases/refutable_let/src/main.rs:3-3
export const REFUTABLE_LET = "let Some(x) = some_option_value;";
// check/expected/refutable_let.txt (stderr 1-13)
export const E0005_LET = "error[E0005]: refutable pattern in local binding\n --> src/main.rs:3:9\n  |\n3 |     let Some(x) = some_option_value;\n  |         ^^^^^^^ pattern `None` not covered\n  |\n  = note: `let` bindings require an \"irrefutable pattern\", like a `struct` or an `enum` with only one variant\n  = note: for more information, visit https://doc.rust-lang.org/book/ch19-02-refutability.html\n  = note: the matched value is of type `Option<i32>`\nhelp: you might want to use `let...else` to handle the variant that isn't matched\n  |\n3 |     let Some(x) = some_option_value else { todo!() };\n  |                                     ++++++++++++++++";
// check/cases/let_else/src/main.rs:3-6
export const LET_ELSE = "let Some(x) = some_option_value else {\n    return;\n};\nprintln!(\"x = {x}\");";
// check/cases/let_else_none/src/main.rs:3-7
export const LET_ELSE_NONE = "let Some(x) = some_option_value else {\n    println!(\"nothing there\");\n    return;\n};\nprintln!(\"x = {x}\");";
// check/expected/let_else.txt (stdout)
export const LET_ELSE_OUT = "x = 7";
// check/expected/let_else_none.txt (stdout)
export const LET_ELSE_NONE_OUT = "nothing there";
// check/cases/let_else_noexit/src/main.rs:3-6
export const LET_ELSE_NOEXIT = "let Some(x) = some_option_value else {\n    println!(\"nothing there\");\n};\nprintln!(\"x = {x}\");";
// check/expected/let_else_noexit.txt (stderr 1-1)
export const E0308_DIVERGE = "error[E0308]: `else` clause of `let...else` does not diverge";
// check/cases/let_else_irrefutable/src/main.rs:2-4
export const LET_ELSE_IRR = "let x = 5 else {\n    return;\n};";
// check/expected/let_else_irrefutable.txt (stderr 1-9)
export const W_LET_ELSE = "warning: unreachable `else` clause\n --> src/main.rs:2:15\n  |\n2 |     let x = 5 else {\n  |     --------- ^^^^\n  |     |\n  |     assigning to binding pattern will always succeed\n  |\n  = note: this pattern always matches, so the else clause is unreachable";
// check/cases/match_one_arm/src/main.rs:2-4
export const MATCH_ONE_ARM = "match (1, 2) {\n    (a, b) => println!(\"{a} {b}\"),\n}";
// check/cases/literal/src/main.rs:4-9
export const LITERAL = "match x {\n    1 => println!(\"one\"),\n    2 => println!(\"two\"),\n    3 => println!(\"three\"),\n    _ => println!(\"anything\"),\n}";
// check/expected/literal.txt (stdout)
export const LITERAL_OUT = "one";
// check/cases/literal_no_catchall/src/main.rs:4-8
export const LITERAL_NO_CATCHALL = "match x {\n    1 => println!(\"one\"),\n    2 => println!(\"two\"),\n    3 => println!(\"three\"),\n}";
// check/expected/literal_no_catchall.txt (stderr 1-5)
export const E0004_I32 = "error[E0004]: non-exhaustive patterns: `i32::MIN..=0_i32` and `4_i32..=i32::MAX` not covered\n --> src/main.rs:4:11\n  |\n4 |     match x {\n  |           ^ patterns `i32::MIN..=0_i32` and `4_i32..=i32::MAX` not covered";
// check/cases/shadow/src/main.rs:2-11
export const SHADOW = "let x = Some(5);\nlet y = 10;\n\nmatch x {\n    Some(50) => println!(\"Got 50\"),\n    Some(y) => println!(\"Matched, y = {y}\"),\n    _ => println!(\"Default case, x = {x:?}\"),\n}\n\nprintln!(\"at the end: x = {x:?}, y = {y}\");";
// check/cases/shadow/src/main.rs:7-7
export const SHADOW_ARM = "Some(y) => println!(\"Matched, y = {y}\"),";
// check/cases/shadow/src/main.rs:3-3
export const SHADOW_LET_Y = "let y = 10;";
// check/expected/shadow.txt (stdout)
export const SHADOW_OUT = "Matched, y = 5\nat the end: x = Some(5), y = 10";
// check/cases/shadow_none/src/main.rs:2-11
export const SHADOW_NONE = "let x: Option<i32> = None;\nlet y = 10;\n\nmatch x {\n    Some(50) => println!(\"Got 50\"),\n    Some(y) => println!(\"Matched, y = {y}\"),\n    _ => println!(\"Default case, x = {x:?}\"),\n}\n\nprintln!(\"at the end: x = {x:?}, y = {y}\");";
// check/expected/shadow_none.txt (stdout)
export const SHADOW_NONE_OUT = "Default case, x = None\nat the end: x = None, y = 10";
// check/cases/or/src/main.rs:4-8
export const OR = "match x {\n    1 | 2 => println!(\"one or two\"),\n    3 => println!(\"three\"),\n    _ => println!(\"anything\"),\n}";
// check/expected/or.txt (stdout)
export const OR_OUT = "one or two";
// check/cases/range/src/main.rs:5-5
export const RANGE_ARM = "1..=5 => println!(\"one through five\"),";
// check/expected/range.txt (stdout)
export const RANGE_OUT = "one through five";
// check/cases/range_char/src/main.rs:4-8
export const RANGE_CHAR = "match x {\n    'a'..='j' => println!(\"early ASCII letter\"),\n    'k'..='z' => println!(\"late ASCII letter\"),\n    _ => println!(\"something else\"),\n}";
// check/expected/range_char.txt (stdout)
export const RANGE_CHAR_OUT = "early ASCII letter";
// check/expected/range_empty.txt (stderr 1-5)
export const E0030 = "error[E0030]: lower bound for range pattern must be less than or equal to upper bound\n --> src/main.rs:5:9\n  |\n5 |         5..=1 => println!(\"backwards\"),\n  |         ^^^^^ lower bound larger than upper bound";
// check/expected/range_string.txt (stderr 1-8)
export const E0029 = "error[E0029]: only `char` and numeric types are allowed in range patterns\n --> src/main.rs:5:9\n  |\n5 |         \"a\"..=\"m\" => println!(\"first half\"),\n  |         ---^^^---\n  |         |     |\n  |         |     this is of type `&'static str` but it should be `char` or numeric\n  |         this is of type `&'static str` but it should be `char` or numeric";
// check/cases/range_exclusive/src/main.rs:4-4
export const RANGE_EXCL_ARM = "1..5 => println!(\"{x}: one up to five, not five\"),";
// check/expected/range_exclusive.txt (stdout)
export const RANGE_EXCL_OUT = "1: one up to five, not five\n4: one up to five, not five\n5: something else";
// check/cases/range_u8_gap/src/main.rs:2-7
export const U8_GAP = "let x: u8 = 200;\n\nmatch x {\n    0..=99 => println!(\"small\"),\n    101..=255 => println!(\"large\"),\n}";
// check/expected/range_u8_gap.txt (stderr 1-5)
export const E0004_U8 = "error[E0004]: non-exhaustive patterns: `100_u8` not covered\n --> src/main.rs:4:11\n  |\n4 |     match x {\n  |           ^ pattern `100_u8` not covered";
// check/cases/range_u8_full/src/main.rs:6-6
export const U8_FULL_ARM = "100..=255 => println!(\"large\"),";
// check/expected/range_u8_full.txt (stdout)
export const U8_FULL_OUT = "large";

// ---------------------------------------------------------------- not compiled as shown (each tagged on screen)
export const EX_PATTERNS = ['x', '(a, 3)', 'Some(Color::Red)'];
export const MATCH_FORM = `match VALUE {
    PATTERN => EXPRESSION,
    PATTERN => EXPRESSION,
    PATTERN => EXPRESSION,
}`;
export const LET_FORM = 'let PATTERN = EXPRESSION;';
export const CATCH_ALL = ['n => …', '_ => …'];
export const IF_LET_A_VALUE = 'if let Some(x) = a_value';
export const LET_FOLDED = 'let (a, b) = (1, 2);';
export const RANGE_ALT = '1 | 2 | 3 | 4 | 5 => println!("one through five"),';
export const RANGE_BACK = '5..=1';
export const IF_LET_FORM = `if let Some(color) = favorite_color {
    // runs only when the pattern matches
} else {
    // otherwise
}`;
export const ILLUS: Record<string, string> = {
  IF_LET_FORM: 'the shape of an if let with an else, bodies replaced by comments (tagged "illustration")',
  EX_PATTERNS: 'the three example patterns, shown as patterns, not a program (tagged "for example")',
  MATCH_FORM: 'the general form of a match (tagged "illustration")',
  LET_FORM: 'the general form of a let (tagged "illustration")',
  CATCH_ALL: 'a catch-all arm in two spellings, bodies elided (tagged "for example")',
  IF_LET_A_VALUE: 'a refutable pattern in an if let, as a fragment (tagged "for example")',
  LET_FOLDED: 'the one-arm match folded into a let (tagged "for example"); built from the pieces of the match card in S0305',
  RANGE_ALT: 'the range written out with bars (tagged "for example"); after "a thousand" more bars (| 6 | 7 ...) are typed into it until it runs off',
  RANGE_BACK: 'the backwards range, drawn (tagged "illustration"); its real message is E0030 from check/cases/range_empty',
};
