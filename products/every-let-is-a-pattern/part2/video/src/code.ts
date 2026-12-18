// Every listing, message and output on screen, copied by script (gencode.py) from ../../check: the cases and their
// recorded outputs (rustc/cargo 1.98.1). Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/struct_destructure/src/main.rs
export const P_LET = `let p = Point { x: 0, y: 7 };`;
// check/cases/enum_nested/src/main.rs
export const MSG_LET = `let msg = Message::ChangeColor(Color::Hsv(0, 160, 255));`;
// check/cases/struct_shorthand/src/main.rs
export const SHORT_LET = `let Point { x, y } = p;`;
// check/cases/struct_destructure/src/main.rs
export const POINT_DEF = `struct Point {
    x: i32,
    y: i32,
}`;
// check/cases/struct_destructure/src/main.rs
export const DESTRUCT = `let p = Point { x: 0, y: 7 };

let Point { x: a, y: b } = p;
assert_eq!(0, a);
assert_eq!(7, b);`;
// check/expected/struct_destructure.txt (stdout)
export const DESTRUCT_OUT = [`a = 0, b = 7`];
// check/cases/struct_longhand/src/main.rs
export const LONGHAND = `let Point { x: x, y: y } = p;`;
// check/expected/struct_longhand.txt
export const W_REDUNDANT = `warning: the \`x:\` in this pattern is redundant
 --> src/main.rs:9:17
  |
9 |     let Point { x: x, y: y } = p;
  |                 ^^^^ help: use shorthand field pattern: \`x\``;
// check/expected/struct_shorthand.txt (stdout)
export const SHORT_OUT = [`x = 0, y = 7`];
// check/cases/struct_literal/src/main.rs
export const AXIS_MATCH = `match p {
    Point { x, y: 0 } => println!("On the x axis at {x}"),
    Point { x: 0, y } => println!("On the y axis at {y}"),
    Point { x, y } => {
        println!("On neither axis: ({x}, {y})");
    }
}`;
// check/expected/struct_literal.txt (stdout)
export const AXIS_OUT = [`On the y axis at 7`];
// check/expected/struct_territory.txt (stdout)
export const TERRITORY = [`as written:`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  XXXXXXXXX`, `  ....Y....`, `arms swapped:`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  ....Y....`, `  XXXXYXXXX`, `  ....Y....`];
// check/cases/struct_origin/src/main.rs
export const ORIGIN_LET = `let p = Point { x: 0, y: 0 };`;
// check/expected/struct_origin.txt (stdout)
export const ORIGIN_OUT = [`On the x axis at 0`];
// check/cases/enum_destructure/src/main.rs
export const MSG_DEF = `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}`;
// check/expected/enum_destructure.txt (stdout)
export const CC_OUT = [`Change color to red 0, green 160, and blue 255`];
// check/cases/enum_destructure/src/main.rs
export const MSG_LET_CC = `let msg = Message::ChangeColor(0, 160, 255);`;
// check/cases/enum_wrong_count/src/main.rs
export const WRONG_ARM = `Message::ChangeColor(r, g) => println!("{r} {g}"),`;
// check/expected/enum_wrong_count.txt
export const E0023 = `error[E0023]: this pattern has 2 fields, but the corresponding tuple variant has 3 fields
  --> src/main.rs:11:30
   |
 3 |     ChangeColor(i32, i32, i32),
   |                 ---  ---  --- tuple variant has 3 fields
...
11 |         Message::ChangeColor(r, g) => println!("{r} {g}"),
   |                              ^  ^ expected 3 fields, found 2
   |
help: use \`_\` to explicitly ignore each field
   |
11 |         Message::ChangeColor(r, g, _) => println!("{r} {g}"),
   |                                  +++`;
// check/cases/enum_nested/src/main.rs
export const COLOR_DEF = `enum Color {
    Rgb(i32, i32, i32),
    Hsv(i32, i32, i32),
}`;
// check/expected/enum_nested.txt (stdout)
export const HSV_OUT = [`Change color to hue 0, saturation 160, value 255`];
// check/cases/nested_tuple/src/main.rs
export const NESTED_LET = `let ((feet, inches), Point { x, y }) = ((3, 10), Point { x: 3, y: -10 });`;
// check/expected/nested_tuple.txt (stdout)
export const NESTED_OUT = [`3 ft 10 in; x = 3, y = -10`];
// check/cases/underscore_param/src/main.rs
export const FOO = `fn foo(_: i32, y: i32) {
    println!("This code only uses the y parameter: {y}");
}`;
// check/cases/underscore_param/src/main.rs
export const FOO_CALL = `foo(3, 4);`;
// check/expected/underscore_param.txt (stdout)
export const FOO_OUT = [`This code only uses the y parameter: 4`];
// check/cases/unused_param/src/main.rs
export const FOO_X = `fn foo(x: i32, y: i32) {`;
// check/expected/unused_param.txt
export const W_UNUSED_X = `warning: unused variable: \`x\`
 --> src/main.rs:1:8
  |
1 | fn foo(x: i32, y: i32) {
  |        ^ help: if this is intentional, prefix it with an underscore: \`_x\``;
// check/cases/setting/src/main.rs
export const SETTING = `let mut setting_value = Some(5);
let new_setting_value = Some(10);

match (setting_value, new_setting_value) {
    (Some(_), Some(_)) => {
        println!("Can't overwrite an existing customized value");
    }
    _ => {
        setting_value = new_setting_value;
    }
}

println!("setting is {setting_value:?}");`;
// check/expected/setting.txt (stdout)
export const SETTING_OUT = [`Can't overwrite an existing customized value`, `setting is Some(5)`];
// check/expected/setting_none.txt (stdout)
export const SETTING_NONE_OUT = [`setting is Some(10)`];
// check/cases/setting_none/src/main.rs
export const SETTING_NONE = `let mut setting_value = None;`;
// check/cases/tuple_ignore/src/main.rs
export const NUMBERS5 = `let numbers = (2, 4, 8, 16, 32);`;
// check/cases/tuple_ignore/src/main.rs
export const TUPLE_IGNORE = `match numbers {
    (first, _, third, _, fifth) => {
        println!("Some numbers: {first}, {third}, {fifth}");
    }
}`;
// check/expected/tuple_ignore.txt (stdout)
export const TUPLE_OUT = [`Some numbers: 2, 8, 32`];
// check/cases/underscore_var/src/main.rs
export const UNDER_VAR = `fn main() {
    let _x = 5;
    let y = 10;
}`;
// check/expected/underscore_var.txt
export const W_UNUSED_Y = `warning: unused variable: \`y\`
 --> src/main.rs:3:9
  |
3 |     let y = 10;
  |         ^ help: if this is intentional, prefix it with an underscore: \`_y\``;
// check/cases/underscore_move/src/main.rs
export const UMOVE = `let s = Some(String::from("Hello!"));

if let Some(_s) = s {
    println!("found a string");
}

println!("{s:?}");`;
// check/expected/underscore_move.txt
export const E0382 = `error[E0382]: borrow of partially moved value: \`s\`
 --> src/main.rs:8:16
  |
4 |     if let Some(_s) = s {
  |                 -- value partially moved here
...
8 |     println!("{s:?}");
  |                ^ value borrowed here after partial move`;
// check/cases/underscore_nomove/src/main.rs
export const UNOMOVE_LINE = `if let Some(_) = s {`;
// check/expected/underscore_nomove.txt (stdout)
export const UNOMOVE_OUT = [`found a string`, `Some("Hello!")`];
// check/cases/rest_struct/src/main.rs
export const REST_STRUCT = `struct Point {
    x: i32,
    y: i32,
    z: i32,
}

fn main() {
    let origin = Point { x: 0, y: 0, z: 0 };

    match origin {
        Point { x, .. } => println!("x is {x}"),
    }`;
// check/expected/rest_struct.txt (stdout)
export const REST_OUT = [`x is 0`];
// check/expected/rest_struct_missing.txt
export const E0027 = `error[E0027]: pattern does not mention fields \`y\`, \`z\`
  --> src/main.rs:11:9
   |
11 |         Point { x } => println!("x is {x}"),
   |         ^^^^^^^^^^^ missing fields \`y\`, \`z\``;
// check/cases/rest_tuple/src/main.rs
export const REST_TUPLE = `match numbers {
    (first, .., last) => {
        println!("Some numbers: {first}, {last}");
    }
}`;
// check/expected/rest_tuple.txt (stdout)
export const REST_TUPLE_OUT = [`Some numbers: 2, 32`];
// check/cases/rest_tuple_long/src/main.rs
export const NUMBERS12 = `let numbers = (2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096);`;
// check/expected/rest_tuple_long.txt (stdout)
export const REST_LONG_OUT = [`Some numbers: 2, 4096`];
// check/cases/rest_ambiguous/src/main.rs
export const REST_AMB = `match numbers {
    (.., second, ..) => {
        println!("Some numbers: {second}")
    },
}`;
// check/expected/rest_ambiguous.txt
export const E_AMB = `error: \`..\` can only be used once per tuple pattern
 --> src/main.rs:5:22
  |
5 |         (.., second, ..) => {
  |          --          ^^ can only be used once per tuple pattern
  |          |
  |          previously used here`;
// check/cases/guard/src/main.rs
export const GUARD = `match num {
    Some(x) if x % 2 == 0 => println!("The number {x} is even"),
    Some(x) => println!("The number {x} is odd"),
    None => (),
}`;
// check/expected/guard.txt (stdout)
export const GUARD_OUT = [`The number 4 is even`];
// check/expected/guard_odd.txt (stdout)
export const GUARD_ODD_OUT = [`The number 5 is odd`];
// check/cases/guard_if_let_chain/src/main.rs
export const GUARD_IFLET = `if let Some(x) = num && x % 2 == 0 {`;
// check/cases/guard_nonexhaustive/src/main.rs
export const GUARD_NONEX = `match num {
    Some(x) if x % 2 == 0 => println!("The number {x} is even"),
    Some(x) if x % 2 != 0 => println!("The number {x} is odd"),
    None => (),
}`;
// check/expected/guard_nonexhaustive.txt
export const E0004 = `error[E0004]: non-exhaustive patterns: \`Some(_)\` not covered
 --> src/main.rs:4:11
  |
4 |     match num {
  |           ^^^ pattern \`Some(_)\` not covered`;
// check/expected/guard_nonexhaustive.txt
export const E0004_NOTE = `  = note: match arms with guards don't count towards exhaustivity`;
// check/cases/shadow/src/main.rs
export const SHADOW_ARM = `Some(y) => println!("Matched, y = {y}"),`;
// check/cases/guard_shadow/src/main.rs
export const GUARD_SHADOW = `let x = Some(5);
let y = 10;

match x {
    Some(50) => println!("Got 50"),
    Some(n) if n == y => println!("Matched, n = {n}"),
    _ => println!("Default case, x = {x:?}"),
}`;
// check/expected/guard_shadow.txt (stdout)
export const GUARD_SHADOW_OUT = [`Default case, x = Some(5)`, `at the end: x = Some(5), y = 10`];
// check/expected/guard_shadow_ten.txt (stdout)
export const GUARD_TEN_OUT = [`Matched, n = 10`, `at the end: x = Some(10), y = 10`];
// check/cases/guard_or/src/main.rs
export const GUARD_OR = `let x = 4;
let y = false;

match x {
    4 | 5 | 6 if y => println!("yes"),
    _ => println!("no"),
}`;
// check/expected/guard_or.txt (stdout)
export const GUARD_OR_OUT = [`no`];
// check/cases/at_binding/src/main.rs
export const AT_LET = `let msg = Message::Hello { id: 5 };`;
// check/cases/at_binding/src/main.rs
export const AT_MATCH = `match msg {
    Message::Hello { id: id @ 3..=7 } => println!("Found an id in range: {id}"),
    Message::Hello { id: 10..=12 } => println!("Found an id in another range"),
    Message::Hello { id } => println!("Some other id: {id}"),
}`;
// check/expected/at_binding.txt (stdout)
export const AT_OUT = [`Found an id in range: 5`];
// check/expected/at_three.txt (stdout)
export const AT_THREE_OUT = [`Found an id in range: 5`, `Found an id in another range`, `Some other id: 15`];
// check/cases/at_range_no_name/src/main.rs
export const AT_NONAME_ARM = `Message::Hello { id: 10..=12 } => println!("Found an id in another range: {id}"),`;
// check/expected/at_range_no_name.txt
export const E0425 = `error[E0425]: cannot find value \`id\` in this scope
 --> src/main.rs:9:84
  |
9 |         Message::Hello { id: 10..=12 } => println!("Found an id in another range: {id}"),
  |                                                                                    ^^ not found in this scope`;
// check/cases/enum_destructure/src/main.rs
export const ENUM_MOVE_ARM = `Message::Move { x, y } => {`;
// check/cases/close_all/src/main.rs
export const CLOSE_ARM = `Message::ChangeColor(Color::Hsv(h @ 0..=59, s, _)) if s > 100 => {
    println!("a strong warm colour: hue {h}, saturation {s}");
}`;
// check/expected/close_all.txt (stdout)
export const CLOSE_OUT = [`a strong warm colour: hue 0, saturation 160`, `something else`, `something else`, `something else`];

// Not compiled as shown: each is tagged on screen.
// S0104: the axis match with its first two arms swapped (for example). The swap's effect on the origin is from
// check/expected/struct_territory.txt ("arms swapped"), which runs the same two patterns.
export const AXIS_SWAPPED = `match p {
    Point { x: 0, y } => println!("On the y axis at {y}"),
    Point { x, y: 0 } => println!("On the x axis at {x}"),
    Point { x, y } => {
        println!("On neither axis: ({x}, {y})");
    }
}`;
// S0201: the match on Message with its arm bodies elided, as in the outline.
export const MSG_MATCH = `match msg {
    Message::Quit => { … }
    Message::Move { x, y } => { … }
    Message::Write(text) => { … }
    Message::ChangeColor(r, g, b) => { … }
}`;
// S0203: the nested match with its arm bodies elided, as in the outline.
export const NESTED_MATCH = `match msg {
    Message::ChangeColor(Color::Rgb(r, g, b)) => { … }
    Message::ChangeColor(Color::Hsv(h, s, v)) => { … }
    _ => (),
}`;
// S0404: the two readings of the guard, drawn side by side (the second isn't Rust: it's the wrong reading).
export const OR_RIGHT = `(4 | 5 | 6) if y => …`;
export const OR_WRONG = `4 | 5 | (6 if y) => …`;
// S0002: the title row of the scorebook.
export const ILLUS: Record<string, string> = {
  AXIS_SWAPPED: 'the axis match with arms 1 and 2 swapped (for example); its result comes from struct_territory',
  MSG_MATCH: 'enum_destructure\'s match with the arm bodies elided (tagged "bodies trimmed")',
  NESTED_MATCH: 'enum_nested\'s match with the arm bodies elided (tagged "bodies trimmed")',
  OR_RIGHT: 'a drawing of how the guard groups (illustration)',
  OR_WRONG: 'a drawing of the wrong reading, not Rust (illustration)',
};

