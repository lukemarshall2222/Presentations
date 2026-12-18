// Every listing, message and output on screen, copied by script from ../../check and ../check (cases and recorded outputs, rustc/cargo 1.98.1).
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/y_str_var/src/main.rs
export const STR_S1 = "let s1: str = \"Hello there!\";";
// check/cases/y_sizes/src/main.rs
export const STR_REF = "let s1: &str = \"Hello there!\";";
// check/expected/y_str_var.txt
export const E0277_STR_HEAD = "error[E0277]: the size for values of type `str` cannot be known at compilation time";
// check/cases/y_units_mixup/src/main.rs
export const UNITS = "struct Millimeters(u32);\nstruct Meters(u32);\n\nfn cut_to(length: Millimeters) {\n    println!(\"cutting at {} mm\", length.0);\n}";
// check/cases/y_units_mixup/src/main.rs
export const CUT_MM = "cut_to(Millimeters(1500));";
// check/cases/y_units_mixup/src/main.rs
export const CUT_M = "cut_to(Meters(2));";
// check/cases/y_units_plain/src/main.rs
export const CUT_2 = "cut_to(2);";
// check/expected/y_units_mixup.txt
export const UNITS_MSG = "error[E0308]: mismatched types\n  --> src/main.rs:10:12\n   |\n10 |     cut_to(Meters(2));\n   |     ------ ^^^^^^^^^ expected `Millimeters`, found `Meters`";
// check/expected/y_units_plain.txt
export const PLAIN_HELP = "help: try wrapping the expression in `Millimeters`\n  |\n8 |     cut_to(Millimeters(2));\n  |            ++++++++++++ +";
// check/cases/y_people/src/main.rs
export const PEOPLE_STRUCT = "pub struct People {\n    names: HashMap<i32, String>,\n    next_id: i32,\n}";
// check/cases/y_people/src/main.rs
export const PEOPLE_ADD = "pub fn add(&mut self, name: &str) {";
// check/cases/y_people/src/main.rs
export const PEOPLE_COUNT = "pub fn count(&self) -> usize {";
// check/expected/y_people.txt
export const PEOPLE_OUT = "2 people";
// check/cases/y_alias_km/src/main.rs
export const KM = "type Kilometers = i32;\n\nlet x: i32 = 5;\nlet y: Kilometers = 5;\n\nprintln!(\"x + y = {}\", x + y);";
// check/expected/y_alias_km.txt
export const KM_OUT = "x + y = 10";
// check/cases/y_alias_mixup/src/main.rs
export const MILES = "type Kilometers = i32;\ntype Miles = i32;\n\nfn drive(distance: Kilometers) {\n    println!(\"driving {distance} km\");\n}\n\nfn main() {\n    let home: Miles = 26;\n    drive(home);\n}";
// check/expected/y_alias_mixup.txt
export const MILES_OUT = "driving 26 km";
// part3/check/cases/y_thunk_long/src/main.rs
export const LONG_LET = "let f: Box<dyn Fn() + Send + 'static> = Box::new(|| println!(\"hi\"));";
// part3/check/cases/y_thunk_long/src/main.rs
export const LONG_TAKES = "fn takes_long_type(f: Box<dyn Fn() + Send + 'static>) {";
// part3/check/cases/y_thunk_long/src/main.rs
export const LONG_RET = "fn returns_long_type() -> Box<dyn Fn() + Send + 'static> {";
// check/cases/y_thunk/src/main.rs
export const THUNK_ALIAS = "type Thunk = Box<dyn Fn() + Send + 'static>;";
// check/cases/y_thunk/src/main.rs
export const THUNK_LET = "let f: Thunk = Box::new(|| println!(\"hi\"));";
// check/cases/y_thunk/src/main.rs
export const THUNK_TAKES = "fn takes_long_type(f: Thunk) {";
// check/cases/y_thunk/src/main.rs
export const THUNK_RET = "fn returns_long_type() -> Thunk {";
// check/expected/y_thunk.txt
export const THUNK_OUT = "hi\nhello from a thunk";
// part3/check/cases/y_write_trait/src/main.rs
export const WRITE_LONG = "fn write(&mut self, buf: &[u8]) -> Result<usize, Error>;\nfn flush(&mut self) -> Result<(), Error>;\n\nfn write_all(&mut self, buf: &[u8]) -> Result<(), Error>;\nfn write_fmt(&mut self, fmt: fmt::Arguments) -> Result<(), Error>;";
// part3/check/cases/y_write_trait/src/main.rs
export const WRITE_SHORT = "fn write(&mut self, buf: &[u8]) -> Result<usize>;\nfn flush(&mut self) -> Result<()>;\n\nfn write_all(&mut self, buf: &[u8]) -> Result<()>;\nfn write_fmt(&mut self, fmt: fmt::Arguments) -> Result<()>;";
// part3/check/cases/y_write_trait/src/main.rs
export const IO_ALIAS = "type Result<T> = std::result::Result<T, std::io::Error>;";
// check/cases/y_io_result/src/main.rs
export const IO_USE = "let r: io::Result<()> = greet(&mut io::stdout());\nlet same: Result<(), io::Error> = r;";
// check/expected/y_io_result.txt
export const IO_OUT = "hello\nOk(())";
// check/cases/y_bar_empty/src/main.rs
export const BAR = "fn bar() -> ! {\n}";
// check/expected/y_bar_empty.txt
export const BAR_MSG = "error[E0308]: mismatched types\n --> src/main.rs:1:13\n  |\n1 | fn bar() -> ! {\n  |    ---      ^ expected `!`, found `()`\n  |    |\n  |    implicitly returns `()` as its body has no tail or `return` expression";
// check/expected/y_never_unwrap.txt
export const PANIC_LINE = "thread 'main' (2290471) panicked at src/main.rs:9:23:";
// check/cases/y_match_mismatch/src/main.rs
export const MATCH_BAD = "let guess = match guess.trim().parse::<u32>() {\n    Ok(_) => 5,\n    Err(_) => \"hello\",\n};";
// check/expected/y_match_mismatch.txt
export const MATCH_BAD_HEAD = "error[E0308]: `match` arms have incompatible types";
// check/cases/y_never_continue/src/main.rs
export const MATCH_CONT = "let guess: u32 = match guess.trim().parse() {\n    Ok(num) => num,\n    Err(_) => continue,\n};";
// check/cases/y_never_continue/src/main.rs
export const LOOP = "fn main() {\n    let typed = [\"ten\", \"  7 \", \"-3\", \"42\"];\n    for guess in typed {\n        let guess: u32 = match guess.trim().parse() {\n            Ok(num) => num,\n            Err(_) => continue,\n        };\n        println!(\"guess: {guess}\");\n    }\n}";
// check/expected/y_never_continue.txt
export const LOOP_OUT = "guess: 7\nguess: 42";
// check/cases/y_never_unwrap/src/main.rs
export const UNWRAP = "let n: u32 = match some {\n    Some(val) => val,\n    None => panic!(\"called `Option::unwrap()` on a `None` value\"),\n};";
// check/cases/y_never_unwrap/src/main.rs
export const UNWRAP_CALL = "let m: u32 = none.unwrap();";
// check/expected/y_never_unwrap.txt
export const UNWRAP_OUT4 = "4";
// check/expected/y_never_unwrap.txt
export const PANIC_MSG = "called `Option::unwrap()` on a `None` value";
// part3/check/cases/y_forever/src/main.rs
export const FOREVER = "print!(\"forever \");\n\nloop {\n    print!(\"and ever \");\n}";
// part3/check/expected/y_forever.txt
export const FOREVER_OUT = "forever and ever and ever and ever and ever and ever and ever an";
// part3/check/cases/y_loop_break/src/main.rs
export const BREAK = "let n: u32 = loop {\n    count += 1;\n    if count == 3 {\n        break count * 10;\n    }\n};";
// part3/check/expected/y_loop_break.txt
export const BREAK_OUT = "30";
// check/cases/y_str_var/src/main.rs
export const STR_VARS = "let s1: str = \"Hello there!\";\nlet s2: str = \"How's it going?\";";
// check/expected/y_str_var.txt
export const STR_MSG = "error[E0277]: the size for values of type `str` cannot be known at compilation time\n --> src/main.rs:2:9\n  |\n2 |     let s1: str = \"Hello there!\";\n  |         ^^ doesn't have a size known at compile-time";
// check/expected/y_sizes.txt
export const SIZES_LEN = "s1 points at 12 bytes, s2 at 15 bytes";
// check/expected/y_sizes.txt
export const SIZES = "&str:      16 bytes\nusize:     8 bytes\n&i32:      8 bytes\nBox<str>:  16 bytes\nRc<str>:   16 bytes";
// check/cases/y_dyn_trait/src/main.rs
export const SHOW_DYN = "fn show(item: &dyn Display) {\n    println!(\"{item}\");\n}";
// check/cases/y_dyn_trait/src/main.rs
export const SHOW_DYN_SIG = "fn show(item: &dyn Display) {";
// check/expected/y_dyn_trait.txt
export const DYN_OUT = "5\nfive\n&dyn Display: 16 bytes";
// check/cases/y_bare_trait/src/main.rs
export const SHOW_BARE_SIG = "fn show(item: &Display) {";
// check/expected/y_bare_trait.txt
export const BARE_HEAD = "error[E0782]: expected a type, found a trait";
// check/cases/y_generic_sized/src/main.rs
export const GEN_SIZED = "fn generic<T>(t: &T) {";
// check/cases/y_generic_sized/src/main.rs
export const GEN_CALL = "generic(\"hello\");";
// check/expected/y_generic_sized.txt
export const GEN_MSG = "error[E0277]: the size for values of type `str` cannot be known at compilation time\n --> src/main.rs:7:13\n  |\n7 |     generic(\"hello\");\n  |     ------- ^^^^^^^ doesn't have a size known at compile-time\n  |     |\n  |     required by a bound introduced by this call\n  |\n  = help: the trait `Sized` is not implemented for `str`\nnote: required by an implicit `Sized` bound in `generic`\n --> src/main.rs:1:12\n  |\n1 | fn generic<T>(t: &T) {\n  |            ^ required by the implicit `Sized` requirement on this type parameter in `generic`\nhelp: consider relaxing the implicit `Sized` restriction\n  |\n1 | fn generic<T: ?Sized>(t: &T) {\n  |             ++++++++";
// check/cases/y_generic_unsized/src/main.rs
export const GEN_UNSIZED = "fn generic<T: ?Sized>(t: &T) {";
// check/expected/y_generic_unsized.txt
export const GEN_OUT = "got one, 4 bytes\ngot one, 5 bytes\ngot one, 15 bytes";
// check/expected/y_maybe_other.txt
export const CLONE_HEAD = "error: bound modifier `?` can only be applied to `Sized`";
// check/cases/y_fn_pointer/src/main.rs
export const FN_PTR = "fn add_one(x: i32) -> i32 {\n    x + 1\n}\n\nfn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {\n    f(arg) + f(arg)\n}\n\nfn main() {\n    let answer = do_twice(add_one, 5);\n\n    println!(\"The answer is: {answer}\");\n}";
// check/cases/y_fn_pointer/src/main.rs
export const ADD_ONE = "fn add_one(x: i32) -> i32 {\n    x + 1\n}";
// check/cases/y_fn_pointer/src/main.rs
export const DO_TWICE = "fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {\n    f(arg) + f(arg)\n}";
// check/cases/y_fn_pointer/src/main.rs
export const FN_MAIN = "fn main() {\n    let answer = do_twice(add_one, 5);\n\n    println!(\"The answer is: {answer}\");\n}";
// check/expected/y_fn_pointer.txt
export const FN_OUT = "The answer is: 12";
// check/cases/y_fn_pointer_capture/src/main.rs
export const CAP_STEP = "let step = 10;";
// check/cases/y_fn_pointer_capture/src/main.rs
export const CAP_CALL = "println!(\"{}\", do_twice(|x| x + step, 5));";
// check/cases/y_fn_pointer_capture/src/main.rs
export const DO_TWICE_SIG = "fn do_twice(f: fn(i32) -> i32, arg: i32) -> i32 {";
// check/expected/y_fn_pointer_capture.txt
export const CAP_MSG = "error[E0308]: mismatched types\n --> src/main.rs:8:29\n  |\n8 |     println!(\"{}\", do_twice(|x| x + step, 5));\n  |                    -------- ^^^^^^^^^^^^ expected fn pointer, found closure\n  |                    |\n  |                    arguments to this function are incorrect\n  |\n  = note: expected fn pointer `fn(i32) -> i32`\n                found closure `{closure@src/main.rs:8:29: 8:32}`\nnote: closures can only be coerced to `fn` types if they do not capture any variables\n --> src/main.rs:8:37\n  |\n8 |     println!(\"{}\", do_twice(|x| x + step, 5));\n  |                                     ^^^^ `step` captured here";
// check/cases/y_fn_generic/src/main.rs
export const GEN_TWICE_SIG = "fn do_twice<F: Fn(i32) -> i32>(f: F, arg: i32) -> i32 {";
// check/expected/y_fn_generic.txt
export const GEN_TWICE_OUT = "12\n30";
// check/cases/y_map/src/main.rs
export const MAP_CLOSURE = "list_of_numbers.iter().map(|i| i.to_string()).collect();";
// check/cases/y_map/src/main.rs
export const MAP_PATH = "list_of_numbers.iter().map(ToString::to_string).collect();";
// check/expected/y_map.txt
export const MAP_OUT = "[\"1\", \"2\", \"3\"]";
// check/cases/y_map/src/main.rs
export const STATUS_ENUM = "#[derive(Debug)]\nenum Status {\n    Value(u32),\n    Stop,\n}";
// check/cases/y_map/src/main.rs
export const STATUS_MAP = "let list_of_statuses: Vec<Status> = (0u32..20).map(Status::Value).collect();";
// check/expected/y_map.txt
export const STATUS_OUT = "20 statuses, from Value(0) to Value(19)";
// check/cases/y_returns_closure/src/main.rs
export const RET_IMPL = "fn returns_closure() -> impl Fn(i32) -> i32 {\n    |x| x + 1\n}";
// check/expected/y_returns_closure.txt
export const RET_OUT = "6";
// check/cases/y_closure_as_fn_ptr/src/main.rs
export const RET_FNPTR = "fn returns_initialized_closure(init: i32) -> fn(i32) -> i32 {\n    move |x| x + init\n}";
// check/expected/y_closure_as_fn_ptr.txt
export const RET_FNPTR_HEAD = "error[E0308]: mismatched types";
// check/cases/y_handlers_impl/src/main.rs
export const HANDLERS = "let handlers = vec![\n    returns_closure(),\n    returns_initialized_closure(123),\n];";
// check/expected/y_handlers_impl.txt
export const HANDLERS_MSG = "error[E0308]: mismatched types\n  --> src/main.rs:4:9\n   |\n 4 |         returns_initialized_closure(123),\n   |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ expected opaque type, found a different opaque type\n...\n12 | fn returns_closure() -> impl Fn(i32) -> i32 {\n   |                         ------------------- the expected opaque type\n...\n16 | fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {\n   |                                              ------------------- the found opaque type\n   |\n   = note: expected opaque type `impl Fn(i32) -> i32`\n              found opaque type `impl Fn(i32) -> i32`\n   = note: distinct uses of `impl Trait` result in different opaque types";
// check/cases/y_handlers_impl/src/main.rs
export const IMPL_A = "fn returns_closure() -> impl Fn(i32) -> i32 {\n    |x| x + 1\n}";
// check/cases/y_handlers_impl/src/main.rs
export const IMPL_B = "fn returns_initialized_closure(init: i32) -> impl Fn(i32) -> i32 {\n    move |x| x + init\n}";
// check/cases/y_handlers_box/src/main.rs
export const BOX_A = "fn returns_closure() -> Box<dyn Fn(i32) -> i32> {\n    Box::new(|x| x + 1)\n}";
// check/cases/y_handlers_box/src/main.rs
export const BOX_B = "fn returns_initialized_closure(init: i32) -> Box<dyn Fn(i32) -> i32> {\n    Box::new(move |x| x + init)\n}";
// check/expected/y_handlers_box.txt
export const BOX_OUT = "6\n128";
// (PANIC_LINE: the recorded output has the thread id normalised to TID; a real id is shown, labelled "yours will differ".)

// ---- shown on screen, not compiled or printed as such (each tagged on screen)
export const BOOK_1 = `1 → Ada`;
export const BOOK_2 = `2 → Grace`;
export const BAR_DOTS = "fn bar() -> ! {\n    …\n}";
export const MATCH_LBL_INT = "this is found to be of type `{integer}`";
export const MATCH_LBL_STR = "expected integer, found `&str`";
export const GEN_MSG_TRIM = "error[E0277]: the size for values of type `str` cannot be known at compilation time\n  = help: the trait `Sized` is not implemented for `str`\nnote: required by an implicit `Sized` bound in `generic`\nhelp: consider relaxing the implicit `Sized` restriction\n  |\n1 | fn generic<T: ?Sized>(t: &T) {\n  |             ++++++++";
export const CAP_MSG_TRIM = "error[E0308]: mismatched types\n8 |     println!(\"{}\", do_twice(|x| x + step, 5));\n  |                    -------- ^^^^^^^^^^^^ expected fn pointer, found closure\nnote: closures can only be coerced to `fn` types if they do not capture any variables";
export const HANDLERS_MSG_TRIM = "error[E0308]: mismatched types\n 4 |         returns_initialized_closure(123),\n   |         ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ expected opaque type, found a different opaque type\n   = note: distinct uses of `impl Trait` result in different opaque types";
export const ILLUS: Record<string, string> = {
  BOOK_1: "what People keeps inside, drawn in the customer book; tagged illustration",
  BOOK_2: "the same, the second name; tagged illustration",
  CAP_MSG_TRIM: "the E0308 message cut to its headline, the call, the caret line and the note; tagged output trimmed",
  HANDLERS_MSG_TRIM: "the E0308 message for the vector cut to its headline, the line, the caret line and the last note; tagged output trimmed",
  BAR_DOTS: "bar with its body left out (the source writes { ... }); tagged body left out",
  MATCH_LBL_INT: "one label of y_match_mismatch's message, set on its arm; tagged output trimmed",
  MATCH_LBL_STR: "the other label of that message; tagged output trimmed",
  GEN_MSG_TRIM: "GEN_MSG (y_generic_sized) with lines 2-8 and 11-14 left out; tagged output trimmed",
};
