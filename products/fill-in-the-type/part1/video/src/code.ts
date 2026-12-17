// Every listing, message and output on screen, copied by script from ../../check (rustc/cargo 1.98.1)
// and ../check (two extra snippets). Nothing here is typed by hand. Made-up text is in ILLUS at the end.
export const FN_I32 = "fn largest_i32(list: &[i32]) -> &i32 {\n    let mut largest = &list[0];\n\n    for item in list {\n        if item > largest {\n            largest = item;\n        }\n    }\n\n    largest\n}";
export const FN_CHAR = "fn largest_char(list: &[char]) -> &char {\n    let mut largest = &list[0];\n\n    for item in list {\n        if item > largest {\n            largest = item;\n        }\n    }\n\n    largest\n}";
export const BODY = "    let mut largest = &list[0];\n\n    for item in list {\n        if item > largest {\n            largest = item;\n        }\n    }\n\n    largest\n}";
export const ONE = "fn main() {\n    let number_list = vec![34, 50, 25, 100, 65];\n\n    let mut largest = &number_list[0];\n\n    for number in &number_list {\n        if number > largest {\n            largest = number;\n        }\n    }\n\n    println!(\"The largest number is {largest}\");\n}";
export const LOOP = "let mut largest = &number_list[0];\n\nfor number in &number_list {\n    if number > largest {\n        largest = number;\n    }\n}";
export const ONE_OUT = "The largest number is 100";
export const DUP_OUT = ["The largest number is 100", "The largest number is 6000"];
export const LARGEST = "fn largest(list: &[i32]) -> &i32 {\n    let mut largest = &list[0];\n\n    for item in list {\n        if item > largest {\n            largest = item;\n        }\n    }\n\n    largest\n}";
export const E0369 = "error[E0369]: binary operation `>` cannot be applied to type `&T`\n --> src/main.rs:5:17\n  |\n5 |         if item > largest {\n  |            ---- ^ ------- &T\n  |            |\n  |            &T\n  |";
export const E0369_HELP = "help: consider restricting type parameter `T` with trait `PartialOrd`";
export const SIG_BOUND = "fn largest<T: std::cmp::PartialOrd>(list: &[T]) -> &T {";
export const SIG_T = "fn largest<T>(list: &[T]) -> &T {";
export const GEN_OUT = ["The largest number is 100", "The largest char is y"];
export const BARREL = "struct Barrel;";
export const BARREL_CALL = "largest(&[Barrel, Barrel]);";
export const E0277 = "error[E0277]: can't compare `Barrel` with `Barrel`";
export const POINT = "struct Point<T> {\n    x: T,\n    y: T,\n}";
export const POINT_LETS = "let integer = Point { x: 5, y: 10 };\nlet float = Point { x: 1.0, y: 4.0 };";
export const WONT = "let wont_work = Point { x: 5, y: 4.0 };";
export const E0308 = "error[E0308]: mismatched types\n --> src/main.rs:7:38\n  |\n7 |     let wont_work = Point { x: 5, y: 4.0 };\n  |                                      ^^^ expected integer, found floating-point number";
export const POINT2 = "struct Point<T, U> {\n    x: T,\n    y: U,\n}";
export const TWO_A = "let both_integer = Point { x: 5, y: 10 };";
export const TWO_B = "let both_float = Point { x: 1.0, y: 4.0 };";
export const TWO_C = "let integer_and_float = Point { x: 5, y: 4.0 };";
export const IMPL_X = "impl<T> Point<T> {\n    fn x(&self) -> &T {\n        &self.x\n    }\n}";
export const PX_OUT = "p.x = 5";
export const E0425 = "error[E0425]: cannot find type `T` in this scope\n --> src/main.rs:6:12\n  |\n6 | impl Point<T> {\n  |            ^ not found in this scope\n  |\nhelp: you might be missing a type parameter\n  |\n6 | impl<T> Point<T> {\n  |     +++";
export const IMPL_F32 = "impl Point<f32> {\n    fn distance_from_origin(&self) -> f32 {\n        (self.x.powi(2) + self.y.powi(2)).sqrt()\n    }\n}";
export const F32_LET = "let p = Point { x: 3.0, y: 4.0 };";
export const F32_OUT = "5";
export const E0599 = "error[E0599]: no method named `distance_from_origin` found for struct `Point<{integer}>` in the current scope";
export const E0599_NOTE = "   = note: the method was found for `Point<f32>`";
export const MIXUP = "impl<X1, Y1> Point<X1, Y1> {\n    fn mixup<X2, Y2>(self, other: Point<X2, Y2>) -> Point<X1, Y2> {\n        Point {\n            x: self.x,\n            y: other.y,\n        }\n    }\n}";
export const P1P2 = "let p1 = Point { x: 5, y: 10.4 };\nlet p2 = Point { x: \"Hello\", y: 'c' };";
export const P3 = "let p3 = p1.mixup(p2);";
export const P3_OUT = "p3.x = 5, p3.y = c";
export const SOMES = "let integer = Some(5);\nlet float = Some(5.0);";
export const OPT_I32 = "enum Option_i32 {\n    Some(i32),\n    None,\n}";
export const OPT_F64 = "enum Option_f64 {\n    Some(f64),\n    None,\n}";
export const OPTION = "enum Option<T> {\n    Some(T),\n    None,\n}";
export const RESULT = "enum Result<T, E> {\n    Ok(T),\n    Err(E),\n}";
export const FILE_OPEN = "let greeting_file: Result<File, io::Error> = File::open(\"hello.txt\");";
export const CALLS = "println!(\"{}\", largest(&[34, 50, 25, 100, 65]));\nprintln!(\"{}\", largest(&[102, 34, 6000, 89, 54, 2, 43, 8]));\nprintln!(\"{}\", largest(&['y', 'm', 'a', 'q']));";
export const COPIES = "--- compiled copies of largest: 2";

// Text on screen that isn't a compiled listing or real output; each carries an "illustration" tag.
export const ILLUS: Record<string, string> = {
  EIGHT: 'a struct signature with eight type parameters, only to show how crowded it gets (S0303)',
  FAMILY: 'names of three structs that differ only in their type (S0402)',
};
export const EIGHT = 'struct Point<T, U, V, W, K, A, B, C>';
export const FAMILY = ['Crate_i32', 'Crate_f64', 'Crate_char'];
