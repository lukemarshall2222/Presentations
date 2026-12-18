// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1).
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/t_fly/src/main.rs
export const FLY_CALL1 = "person.fly();";
// OUTLINE.md (the source's listing)
export const ITER_TRAIT = "pub trait Iterator {\n    type Item;\n\n    fn next(&mut self) -> Option<Self::Item>;\n}";
// check/cases/t_counter/src/main.rs
export const COUNTER_IMPL = "impl Iterator for Counter {\n    type Item = u32;\n\n    fn next(&mut self) -> Option<Self::Item> {\n        if self.count < 5 {\n            self.count += 1;\n            Some(self.count)\n        } else {\n            None\n        }\n    }\n}";
// check/expected/t_counter.txt
export const COUNTER_OUT = "Some(1)\nthe rest add up to 14";
// check/expected/t_iter_no_item.txt
export const E0046 = "error[E0046]: not all trait items implemented, missing: \`Item\`\n --> src/main.rs:5:1\n  |\n5 | impl Iterator for Counter {\n  | ^^^^^^^^^^^^^^^^^^^^^^^^^ missing \`Item\` in implementation";
// check/cases/t_iter_generic/src/main.rs
export const GEN_TRAIT = "pub trait Iterator<T> {\n    fn next(&mut self) -> Option<T>;\n}";
// check/cases/t_iter_generic/src/main.rs
export const LET_N = "let n = counter.next();";
// check/expected/t_iter_generic.txt
export const E0283 = "error[E0283]: type annotations needed for \`Option<_>\`\n  --> src/main.rs:25:9\n   |\n25 |     let n = counter.next();\n   |         ^           ---- type must be known at this point\n   |\nnote: multiple \`impl\`s satisfying \`Counter: Iterator<_>\` found";
// check/expected/t_iter_assoc_twice.txt
export const E0119_HEAD = "error[E0119]: conflicting implementations of trait \`Iterator\` for type \`Counter\`";
// check/cases/t_point_add/src/main.rs
export const ADD_POINT = "impl Add for Point {\n    type Output = Point;\n\n    fn add(self, other: Point) -> Point {\n        Point {\n            x: self.x + other.x,\n            y: self.y + other.y,\n        }\n    }\n}";
// check/cases/t_point_add/src/main.rs
export const ASSERT = "assert_eq!(\n    Point { x: 1, y: 0 } + Point { x: 2, y: 3 },\n    Point { x: 3, y: 3 }\n);";
// check/expected/t_point_add.txt
export const POINT_OUT = "Point { x: 3, y: 3 }";
// check/expected/t_point_no_add.txt
export const E0369_POINT_HEAD = "error[E0369]: cannot add \`Point\` to \`Point\`";
// OUTLINE.md (the source's listing)
export const ADD_DEF = "trait Add<Rhs=Self> {\n    type Output;\n\n    fn add(self, rhs: Rhs) -> Self::Output;\n}";
// check/cases/t_point_add/src/main.rs
export const IMPL_ADD_POINT = "impl Add for Point {";
// check/cases/t_millimeters/src/main.rs
export const MM_STRUCTS = "struct Millimeters(u32);\nstruct Meters(u32);";
// check/cases/t_millimeters/src/main.rs
export const MM_IMPL = "impl Add<Meters> for Millimeters {\n    type Output = Millimeters;\n\n    fn add(self, other: Meters) -> Millimeters {\n        Millimeters(self.0 + (other.0 * 1000))\n    }\n}";
// check/cases/t_millimeters/src/main.rs
export const MM_EXPR = "let total = Millimeters(500) + Meters(2);";
// check/expected/t_millimeters.txt
export const MM_OUT = "2500 mm";
// check/cases/t_meters_plus_mm/src/main.rs
export const M_PLUS_MM = "let total = Meters(2) + Millimeters(500);";
// check/expected/t_meters_plus_mm.txt
export const E0369_MM = "error[E0369]: cannot add \`Millimeters\` to \`Meters\`\n  --> src/main.rs:15:27\n   |\n15 |     let total = Meters(2) + Millimeters(500);\n   |                 --------- ^ ---------------- Millimeters\n   |                 |\n   |                 Meters\n   |\nnote: an implementation of \`Add<Millimeters>\` might be missing for \`Meters\`\n  --> src/main.rs:4:1\n   |\n 4 | struct Meters(u32);\n   | ^^^^^^^^^^^^^ must implement \`Add<Millimeters>\`";
// check/cases/t_millimeters/src/main.rs
export const MM_IMPL_LINE = "impl Add<Meters> for Millimeters {";
// check/cases/t_fly/src/main.rs
export const FLY_TRAITS = "trait Pilot {\n    fn fly(&self);\n}\n\ntrait Wizard {\n    fn fly(&self);\n}\n\nstruct Human;";
// check/cases/t_fly/src/main.rs
export const FLY_PILOT = "impl Pilot for Human {\n    fn fly(&self) {\n        println!(\"This is your captain speaking.\");\n    }\n}";
// check/cases/t_fly/src/main.rs
export const FLY_WIZARD = "impl Wizard for Human {\n    fn fly(&self) {\n        println!(\"Up!\");\n    }\n}";
// check/cases/t_fly/src/main.rs
export const FLY_HUMAN = "impl Human {\n    fn fly(&self) {\n        println!(\"*waving arms furiously*\");\n    }\n}";
// check/cases/t_fly_default/src/main.rs
export const FLY_DEFAULT_CALL = "let person = Human;\nperson.fly();";
// check/expected/t_fly_default.txt
export const FLY_DEFAULT_OUT = "*waving arms furiously*";
// check/expected/t_fly_no_inherent.txt
export const E0034_HEAD = "error[E0034]: multiple applicable items in scope";
// check/cases/t_fly/src/main.rs
export const FLY_MAIN = "let person = Human;\nPilot::fly(&person);\nWizard::fly(&person);\nperson.fly();";
// check/expected/t_fly.txt
export const FLY_OUT = "This is your captain speaking.\nUp!\n*waving arms furiously*";
// check/cases/t_fly_fq/src/main.rs
export const HUMAN_FLY = "Human::fly(&person);";
// check/cases/t_baby_name/src/main.rs
export const BABY = "trait Animal {\n    fn baby_name() -> String;\n}\n\nstruct Dog;\n\nimpl Dog {\n    fn baby_name() -> String {\n        String::from(\"Spot\")\n    }\n}\n\nimpl Animal for Dog {\n    fn baby_name() -> String {\n        String::from(\"puppy\")\n    }\n}";
// check/cases/t_baby_name/src/main.rs
export const BABY_MAIN = "println!(\"A baby dog is called a {}\", Dog::baby_name());";
// check/expected/t_baby_name.txt
export const BABY_OUT = "A baby dog is called a Spot";
// check/cases/t_baby_name_trait/src/main.rs
export const BABY_TRAIT_MAIN = "println!(\"A baby dog is called a {}\", Animal::baby_name());";
// check/expected/t_baby_name_trait.txt
export const E0790 = "error[E0790]: cannot call associated function on trait without specifying the corresponding \`impl\` type\n  --> src/main.rs:20:43\n   |\n 2 |     fn baby_name() -> String;\n   |     ------------------------- \`Animal::baby_name\` defined here\n...\n20 |     println!(\"A baby dog is called a {}\", Animal::baby_name());\n   |                                           ^^^^^^^^^^^^^^^^^^^ cannot call associated function of trait\n   |\nhelp: use the fully-qualified path to the only available implementation\n   |\n20 |     println!(\"A baby dog is called a {}\", <Dog as Animal>::baby_name());\n   |                                           +++++++       +";
// check/cases/t_baby_name_fq/src/main.rs
export const BABY_FQ_MAIN = "println!(\"A baby dog is called a {}\", <Dog as Animal>::baby_name());";
// check/expected/t_baby_name_fq.txt
export const BABY_FQ_OUT = "A baby dog is called a puppy";
// check/cases/t_outline_print/src/main.rs
export const OUTLINE_TRAIT = "trait OutlinePrint: fmt::Display {\n    fn outline_print(&self) {\n        let output = self.to_string();\n        let len = output.len();\n        println!(\"{}\", \"*\".repeat(len + 4));\n        println!(\"*{}*\", \" \".repeat(len + 2));\n        println!(\"* {output} *\");\n        println!(\"*{}*\", \" \".repeat(len + 2));\n        println!(\"{}\", \"*\".repeat(len + 4));\n    }\n}";
// check/expected/t_outline_print.txt
export const OUTLINE_OUT1 = "**********\n*        *\n* (1, 3) *\n*        *\n**********";
// check/expected/t_outline_print.txt
export const OUTLINE_OUT2 = "**************\n*            *\n* (-10, 250) *\n*            *\n**************";
// check/expected/t_outline_no_supertrait.txt
export const E0599_SUPER_HEAD = "error[E0599]: the method \`to_string\` exists for reference \`&Self\`, but its trait bounds were not satisfied";
// check/cases/t_outline_print/src/main.rs
export const OUTLINE_IMPL = "impl OutlinePrint for Point {}";
// check/cases/t_outline_print/src/main.rs
export const DISPLAY_POINT = "impl fmt::Display for Point {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"({}, {})\", self.x, self.y)\n    }\n}";
// check/expected/t_outline_no_display.txt
export const E0277 = "error[E0277]: \`Point\` doesn't implement \`std::fmt::Display\`\n  --> src/main.rs:20:23\n   |\n20 | impl OutlinePrint for Point {}\n   |                       ^^^^^ unsatisfied trait bound\n   |\nhelp: the trait \`std::fmt::Display\` is not implemented for \`Point\`\n  --> src/main.rs:15:1\n   |\n15 | struct Point {\n   | ^^^^^^^^^^^^\nnote: required by a bound in \`OutlinePrint\`\n  --> src/main.rs:3:21\n   |\n 3 | trait OutlinePrint: fmt::Display {\n   |                     ^^^^^^^^^^^^ required by this bound in \`OutlinePrint\`";
// check/cases/t_outline_print/src/main.rs
export const Q_LINES = "let q = Point { x: -10, y: 250 };\nq.outline_print();";
// check/cases/t_orphan/src/main.rs
export const ORPHAN_IMPL = "impl fmt::Display for Vec<String> {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"[{}]\", self.join(\", \"))\n    }\n}";
// check/expected/t_orphan.txt
export const E0117 = "error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate\n --> src/main.rs:3:1\n  |\n3 | impl fmt::Display for Vec<String> {\n  | ^^^^^^^^^^^^^^^^^^^^^^-----------\n  |                       |\n  |                       \`Vec\` is not defined in the current crate\n  |\n  = note: impl doesn't have any local type before any uncovered type parameters\n  = note: for more information see https://doc.rust-lang.org/reference/items/implementations.html#orphan-rules\n  = note: define and implement a trait or new type instead";
// check/cases/t_wrapper/src/main.rs
export const WRAPPER = "struct Wrapper(Vec<String>);\n\nimpl fmt::Display for Wrapper {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"[{}]\", self.0.join(\", \"))\n    }\n}";
// check/cases/t_wrapper/src/main.rs
export const WRAPPER_MAIN = "let w = Wrapper(vec![String::from(\"hello\"), String::from(\"world\")]);\nprintln!(\"w = {w}\");";
// check/expected/t_wrapper.txt
export const WRAPPER_OUT = "w = [hello, world]";
// check/expected/t_wrapper_size.txt
export const SIZE_OUT = "Vec<String>: 24 bytes\nWrapper:     24 bytes";
// check/cases/t_wrapper_no_len/src/main.rs
export const WLEN = "println!(\"{}\", w.len());";
// check/expected/t_wrapper_no_len.txt
export const E0599_HEAD = "error[E0599]: no method named \`len\` found for struct \`Wrapper\` in the current scope";
// check/expected/t_wrapper_no_len.txt
export const E0599_HELP = "13 |     println!(\"{}\", w.0.len());\n   |                      ++\n\nFor more information about this error, try \`rustc --explain E0599\`.";
// check/cases/t_wrapper_deref/src/main.rs
export const DEREF_IMPL = "impl Deref for Wrapper {\n    type Target = Vec<String>;\n\n    fn deref(&self) -> &Vec<String> {\n        &self.0\n    }\n}";
// check/expected/t_wrapper_deref.txt
export const DEREF_OUT = "w = [hello, world], with 2 items, first hello";

// ------------------------------------------------------------------ made up or trimmed (tagged on screen)
// S0103: the generic version's two impls with their bodies folded to { … }
export const GEN_IMPLS = `impl Iterator<u32> for Counter { … }
impl Iterator<String> for Counter { … }`;
// S0201: the expression inside the assert_eq!, shown on its own
export const POINT_EXPR = `Point { x: 1, y: 0 } + Point { x: 2, y: 3 }`;
// S0205: impl headers for the stack of cards and a trait that grows a parameter; not compiled
export const STACK = [`impl Add for Point`, `impl Add for Money`, `impl Add for Angle`, `impl Add<Meters> for Millimeters`];
export const GROW_OLD = `trait Hang`;
export const GROW_NEW = `trait Hang<T=Nail>`;
export const GROW_IMPLS = [`impl Hang for Print`, `impl Hang for Mirror`, `impl Hang for Clock`];
// S0306: the general form, as written in the source
export const GENERAL = `<Type as Trait>::function(receiver_if_method, next_arg, ...);`;
// S0504: the E0599 headline and its help, with the lines between left out
export const E0599_TRIM = `error[E0599]: no method named \`len\` found for struct \`Wrapper\` in the current scope
...
help: one of the expressions' fields has a method of the same name
   |
13 |     println!("{}", w.0.len());
   |                      ++`;
export const ILLUS: Record<string, string> = {
  GEN_IMPLS: "the two impl headers from t_iter_generic with their bodies folded; tagged for example",
  POINT_EXPR: "the expression from the assert_eq! in t_point_add, without its trailing comma; tagged for example",
  STACK: "made-up impl headers for the stack of cards; tagged illustration",
  GROW_OLD: "a made-up trait before it gains a parameter; tagged illustration",
  GROW_NEW: "the same trait with a defaulted parameter; tagged illustration",
  GROW_IMPLS: "made-up older impls of it; tagged illustration",
  GENERAL: "the source's general form of fully qualified syntax, not compiled; tagged illustration",
  E0599_TRIM: "E0599 from t_wrapper_no_len, headline and help only, the lines between replaced by ...; tagged output trimmed",
};
