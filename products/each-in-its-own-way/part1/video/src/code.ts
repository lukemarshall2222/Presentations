// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1).
// Text that isn't in those files is listed in ILLUS with the reason, and tagged on screen.
// check/cases/avg/src/lib.rs
export const AVG_STRUCT = `pub struct AveragedCollection {
    list: Vec<i32>,
    average: f64,
}`;
// check/cases/avg/src/lib.rs
export const AVG_ADD = `pub fn add(&mut self, value: i32) {
    self.list.push(value);
    self.update_average();
}`;
// check/cases/avg/src/lib.rs
export const SIG_ADD = `pub fn add(&mut self, value: i32) {`;
// check/cases/avg/src/lib.rs
export const SIG_REMOVE = `pub fn remove(&mut self) -> Option<i32> {`;
// check/cases/avg/src/lib.rs
export const SIG_AVERAGE = `pub fn average(&self) -> f64 {`;
// check/cases/avg/src/lib.rs
export const SIG_UPDATE = `fn update_average(&mut self) {`;
// check/cases/avg/src/lib.rs
export const AVG_UPDATE = `fn update_average(&mut self) {
    let total: i32 = self.list.iter().sum();
    self.average = total as f64 / self.list.len() as f64;
}`;
// check/cases/avg/src/lib.rs
export const AVG_REMOVE = `pub fn remove(&mut self) -> Option<i32> {
    let result = self.list.pop();
    match result {
        Some(value) => {
            self.update_average();
            Some(value)
        }
        None => None,
    }
}`;
// check/cases/avg/src/lib.rs
export const AVG_AVERAGE = `pub fn average(&self) -> f64 {
    self.average
}`;
// check/cases/avg/src/main.rs
export const AVG_MAIN = `fn main() {
    let mut scores = AveragedCollection::new();
    scores.add(10);
    scores.add(20);
    scores.add(60);
    println!("{}", scores.average());

    scores.remove();
    println!("{}", scores.average());
}
`;
// check/expected/avg.txt
export const AVG_OUT1 = `30`;
// check/expected/avg.txt
export const AVG_OUT2 = `15`;
// check/cases/avg_public_stale/src/lib.rs
export const PUB_LIST = `pub list: Vec<i32>,`;
// check/cases/avg_public_stale/src/main.rs
export const STALE_MAIN = `let mut scores = AveragedCollection::new();
scores.add(10);
scores.list.push(90);
println!("{}", scores.average());`;
// check/expected/avg_public_stale.txt
export const STALE_OUT = `10`;
// check/expected/avg_private.txt
export const E0616 = `error[E0616]: field \`list\` of struct \`AveragedCollection\` is private
 --> src/main.rs:6:12
  |
6 |     scores.list.push(90);
  |            ^^^^ private field`;
// check/cases/avg_total/src/lib.rs
export const TOT_STRUCT = `pub struct AveragedCollection {
    list: Vec<i32>,
    total: i32,
}`;
// check/cases/avg_total/src/lib.rs
export const TOT_ADD = `pub fn add(&mut self, value: i32) {
    self.list.push(value);
    self.total += value;
}`;
// check/cases/avg_total/src/lib.rs
export const TOT_REMOVE = `pub fn remove(&mut self) -> Option<i32> {
    let value = self.list.pop()?;
    self.total -= value;
    Some(value)
}`;
// check/cases/avg_total/src/lib.rs
export const TOT_AVERAGE = `pub fn average(&self) -> f64 {
    self.total as f64 / self.list.len() as f64
}`;
// check/expected/avg_total.txt
export const TOT_OUT = `30
15`;
// check/cases/default_method/src/main.rs
export const SUMMARY = `trait Summary {
    fn summarize(&self) -> String {
        String::from("(Read more...)")
    }
}`;
// check/cases/default_method/src/main.rs
export const SUM_ART = `impl Summary for Article {}`;
// check/cases/default_method/src/main.rs
export const SUM_POST = `impl Summary for Post {
    fn summarize(&self) -> String {
        format!("a post by {}", self.username)
    }
}`;
// check/expected/default_method.txt
export const SUM_OUT1 = `(Read more...)`;
// check/expected/default_method.txt
export const SUM_OUT2 = `a post by ferris`;
// check/cases/gui/gui/src/lib.rs
export const DRAW = `pub trait Draw {
    fn draw(&self);
}`;
// check/cases/gui/gui/src/lib.rs
export const SCREEN = `pub struct Screen {
    pub components: Vec<Box<dyn Draw>>,
}`;
// check/cases/gui/gui/src/lib.rs
export const RUN = `impl Screen {
    pub fn run(&self) {
        for component in self.components.iter() {
            component.draw();
        }
    }
}`;
// check/cases/gui/gui/src/lib.rs
export const LOOP_CALL = `component.draw();`;
// check/cases/gui/gui/src/lib.rs
export const LOOP = `for component in self.components.iter() {
    component.draw();
}`;
// check/cases/gui/gui/src/lib.rs
export const BUTTON = `pub struct Button {
    pub width: u32,
    pub height: u32,
    pub label: String,
}`;
// check/cases/gui/gui/src/lib.rs
export const IMPL_BUTTON = `impl Draw for Button {
    fn draw(&self) {
        println!("[ {} ]", self.label);
    }
}`;
// check/cases/gui/app/src/main.rs
export const SELECT = `struct SelectBox {
    width: u32,
    height: u32,
    options: Vec<String>,
}`;
// check/cases/gui/app/src/main.rs
export const IMPL_SELECT = `impl Draw for SelectBox {
    fn draw(&self) {
        println!("( {} )", self.options.join(" | "));
    }
}`;
// check/cases/gui/app/src/main.rs
export const GUI_MAIN = `fn main() {
    let screen = Screen {
        components: vec![
            Box::new(SelectBox {
                width: 75,
                height: 10,
                options: vec![
                    String::from("Yes"),
                    String::from("Maybe"),
                    String::from("No"),
                ],
            }),
            Box::new(Button {
                width: 50,
                height: 10,
                label: String::from("OK"),
            }),
        ],
    };

    screen.run();
}
`;
// check/expected/gui.txt
export const GUI_OUT1 = `( Yes | Maybe | No )`;
// check/expected/gui.txt
export const GUI_OUT2 = `[ OK ]`;
// check/cases/gui_generic_same/gui/src/lib.rs
export const SCREEN_T = `pub struct Screen<T: Draw> {
    pub components: Vec<T>,
}`;
// check/cases/gui_generic_same/app/src/main.rs
export const TWO_BTN = `components: vec![button("OK"), button("Cancel")],`;
// check/expected/gui_generic_same.txt
export const SAME_OUT = `[ OK ]
[ Cancel ]`;
// check/cases/gui_generic_mixed/app/src/main.rs
export const MIXED = `components: vec![ask, ok],`;
// check/expected/gui_generic_mixed.txt
export const E0308 = `error[E0308]: mismatched types
  --> app/src/main.rs:28:31
   |
28 |         components: vec![ask, ok],
   |                               ^^ expected \`SelectBox\`, found \`Button\``;
// check/cases/gui_no_pointer/gui/src/lib.rs
export const VEC_DYN = `pub components: Vec<dyn Draw>,`;
// check/expected/gui_no_pointer.txt
export const E0277_SIZE = `error[E0277]: the size for values of type \`(dyn Draw + 'static)\` cannot be known at compilation time
 --> gui/src/lib.rs:6:21
  |
6 |     pub components: Vec<dyn Draw>,
  |                     ^^^^^^^^^^^^^ doesn't have a size known at compile-time`;
// check/expected/gui_sizes.txt
export const SZ_BUTTON = `Button: 32 bytes`;
// check/expected/gui_sizes.txt
export const SZ_DOT = `Dot: 4 bytes`;
// check/expected/gui_sizes.txt
export const SZ_BOXB = `Box<Button>: 8 bytes`;
// check/expected/gui_sizes.txt
export const SZ_DYN = `Box<dyn Draw>: 16 bytes`;
// check/cases/gui_string/app/src/main.rs
export const HI = `components: vec![Box::new(String::from("Hi"))],`;
// check/expected/gui_string.txt
export const E0277_STR = `error[E0277]: the trait bound \`String: Draw\` is not satisfied
  --> app/src/main.rs:5:26
   |
 5 |         components: vec![Box::new(String::from("Hi"))],
   |                          ^^^^^^^^^^^^^^^^^^^^^^^^^^^^ the trait \`Draw\` is not implemented for \`String\``;
// check/cases/gui_only_draw/app/src/main.rs
export const ONLY_MAIN = `let component: Box<dyn Draw> = Box::new(Button {
    width: 50,
    height: 10,
    label: String::from("OK"),
});

component.draw();
println!("{}", component.label);`;
// check/cases/gui_only_draw/app/src/main.rs
export const LABEL = `println!("{}", component.label);`;
// check/expected/gui_only_draw.txt
export const E0609 = `error[E0609]: no field \`label\` on type \`Box<dyn Draw>\`
  --> app/src/main.rs:11:30
   |
11 |     println!("{}", component.label);
   |                              ^^^^^ unknown field`;
export const CLICK = `impl Button {
    fn click(&self) { … }
}`;
export const CLICK1 = `fn click(&self)`;
export const BTN_SHORT = `struct Button {
    width: u32,
    height: u32,
    label: String,
}`;
export const CONTROL = `enum Control {
    Button(Button),
    TextField(TextField),
}`;
export const GUI_SHORT = `let screen = Screen {
    components: vec![
        Box::new(SelectBox { … }),
        Box::new(Button { … }),
    ],
};

screen.run();`;
export const CLICK2 = `fn click(&self)`;
export const SHOW_BTN = `show::<Button>`;
export const SHOW_SEL = `show::<SelectBox>`;
export const CALL_ITEM = `item.draw();`;
export const INLINED = `println!("[ {} ]", item.label);`;
export const VALUE = `Button { label: "OK", … }`;
export const COLOUR = `colour: u32`;
export const SHOW = `fn show<T: Draw>(item: &T)`;
export const ILLUS = {
  CLICK: "click isn't in the checked code; tagged illustration",
  CLICK1: "the same method's heading; tagged illustration",
  BTN_SHORT: "the checked struct without its pub words, which S0102 hasn't introduced; tagged illustration",
  CONTROL: "enum for a fixed set, not compiled; tagged illustration",
  GUI_SHORT: "main with the two structs' fields cut out; tagged output trimmed",
  CLICK2: "the button's own method, not in the checked code; tagged illustration",
  SHOW_BTN: "one copy of the generic, as a name; tagged illustration",
  SHOW_SEL: "the other copy, as a name; tagged illustration",
  CALL_ITEM: "the generic's body, made up; tagged illustration",
  INLINED: "what inlining amounts to, written as source; tagged illustration",
  VALUE: "the value inside the folder, fields cut; tagged simplified",
  COLOUR: "a field nobody can add; tagged illustration",
  SHOW: "signature only, not compiled; tagged illustration",
};
