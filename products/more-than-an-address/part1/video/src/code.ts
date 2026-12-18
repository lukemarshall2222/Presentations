// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc/cargo 1.98.1).
// check/cases/list_direct/src/main.rs
export const LIST_DIRECT = `enum List {
    Cons(i32, List),
    Nil,
}`;
// check/expected/list_direct.txt
export const E0072_LINE = `error[E0072]: recursive type \`List\` has infinite size`;
// check/expected/list_direct.txt
export const E0072 = `error[E0072]: recursive type \`List\` has infinite size
 --> src/main.rs:1:1
  |
1 | enum List {
  | ^^^^^^^^^
2 |     Cons(i32, List),
  |               ---- recursive without indirection
  |
help: insert some indirection (e.g., a \`Box\`, \`Rc\`, or \`&\`) to break the cycle
  |
2 |     Cons(i32, Box<List>),
  |               ++++    +`;
// check/cases/list_direct/src/main.rs
export const LIST_LET = `    let list = Cons(1, Cons(2, Cons(3, Nil)));`;
// check/cases/list_box/src/main.rs
export const LIST_BOX = `enum List {
    Cons(i32, Box<List>),
    Nil,
}`;
// check/cases/list_box/src/main.rs
export const LIST_PROG = `    let list = Cons(
        1,
        Box::new(Cons(
            2,
            Box::new(Cons(
                3,
                Box::new(Nil)
            ))
        ))
    );`;
// check/cases/ref_star/src/main.rs
export const LET_REF = `    let y = &x;`;
// check/cases/ref_star/src/main.rs
export const REF_STAR = `    let x = 5;
    let y = &x;

    assert_eq!(5, x);
    assert_eq!(5, *y);`;
// check/cases/ref_star/src/main.rs
export const ASSERT_STAR = `    assert_eq!(5, *y);`;
// check/cases/ref_nostar/src/main.rs
export const ASSERT_BARE = `    assert_eq!(5, y);`;
// check/expected/ref_nostar.txt
export const E0277 = `error[E0277]: can't compare \`{integer}\` with \`&{integer}\`
 --> src/main.rs:6:5
  |
6 |     assert_eq!(5, y);
  |     ^^^^^^^^^^^^^^^^ no implementation for \`{integer} == &{integer}\``;
// check/cases/box5/src/main.rs
export const BOX5 = `fn main() {
    let b = Box::new(5);
    println!("b = {b}");
}`;
// check/expected/box5.txt
export const OUT_BOX5 = `b = 5`;
// check/cases/box_trait/src/main.rs
export const BOX_TRAIT = `    let things: Vec<Box<dyn Display>> = vec![
        Box::new(5),
        Box::new("five"),
        Box::new(5.5),
    ];`;
// check/cases/box_trait/src/main.rs
export const BOX_TRAIT_LINE = `    let things: Vec<Box<dyn Display>> = vec![`;
// check/expected/box_trait.txt
export const OUT_TRAIT = `5
five
5.5`;
// check/expected/box_move.txt
export const OUT_MOVE = `array: 100000 bytes to move
box:   8 bytes to move
data stayed put: true`;
// check/cases/message_size/src/main.rs
export const MESSAGE = `enum Message {
    Quit,
    Move { x: i32, y: i32 },
    Write(String),
    ChangeColor(i32, i32, i32),
}`;
// check/expected/message_size.txt
export const OUT_MESSAGE = `Message takes     24`;
// check/cases/list_size/src/main.rs
export const LIST_SHORT = `    let short = Cons(1, Box::new(Nil));`;
// check/cases/list_size/src/main.rs
export const LIST_LONG = `    let long = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));`;
// check/expected/list_size.txt
export const OUT_SIZE = `i32  4
Box  8
List 16
short 16
long  16`;
// check/cases/box_star/src/main.rs
export const BOX_STAR = `    let x = 5;
    let y = Box::new(x);

    assert_eq!(5, x);
    assert_eq!(5, *y);`;
// check/cases/box_copy/src/main.rs
export const BOX_COPY = `    let mut x = 5;
    let y = Box::new(x);

    x += 1;`;
// check/cases/box_copy/src/main.rs
export const BOX_COPY_PRINT = `    println!("x = {x}, *y = {}", *y);`;
// check/expected/box_copy.txt
export const OUT_COPY = `x = 6, *y = 5`;
// check/cases/mybox_bare/src/main.rs
export const MYBOX = `struct MyBox<T>(T);

impl<T> MyBox<T> {
    fn new(x: T) -> MyBox<T> {
        MyBox(x)
    }
}`;
// check/cases/mybox_bare/src/main.rs
export const MYBOX_STAR = `    let y = MyBox::new(x);

    assert_eq!(5, x);
    assert_eq!(5, *y);`;
// check/expected/mybox_bare.txt
export const E0614 = `error[E0614]: type \`MyBox<{integer}>\` cannot be dereferenced
  --> src/main.rs:14:19
   |
14 |     assert_eq!(5, *y);
   |                   ^^ can't be dereferenced`;
// check/cases/mybox_deref/src/main.rs
export const DEREF_IMPL = `impl<T> Deref for MyBox<T> {
    type Target = T;

    fn deref(&self) -> &Self::Target {
        &self.0
    }
}`;
// check/cases/mybox_deref/src/main.rs
export const MAIN_DEREF = `    assert_eq!(5, x);
    assert_eq!(5, *y);`;
// check/cases/mybox_explicit/src/main.rs
export const EXPLICIT = `    assert_eq!(5, *(y.deref()));`;
// check/cases/mybox_trace/src/main.rs
export const TRACE_FN = `    fn deref(&self) -> &Self::Target {
        println!("deref called");
        &self.0
    }`;
// check/expected/mybox_trace.txt
export const OUT_TRACE = `deref called
got 5`;
// check/cases/mybox_byvalue/src/main.rs
export const GIVE = `    fn give(&self) -> T {
        self.0
    }`;
// check/expected/mybox_byvalue.txt
export const E0507 = `error[E0507]: cannot move out of \`self\` which is behind a shared reference
  --> src/main.rs:11:9
   |
11 |         self.0
   |         ^^^^^^ move occurs because \`self.0\` has type \`T\`, which does not implement the \`Copy\` trait`;
// check/cases/hello/src/main.rs
export const HELLO_FN = `fn hello(name: &str) {
    println!("Hello, {name}!");
}`;
// check/cases/hello/src/main.rs
export const HELLO_MAIN = `    let m = MyBox::new(String::from("Rust"));
    hello(&m);`;
// check/cases/hello/src/main.rs
export const HELLO_CALL = `    hello(&m);`;
// check/expected/hello.txt
export const OUT_HELLO = `Hello, Rust!`;
// check/cases/hello_long/src/main.rs
export const HELLO_LONG = `    hello(&(*m)[..]);`;
// check/cases/hello_three/src/main.rs
export const THREE_CALLS = `    hello("Rust");
    hello(&boxed);
    hello(&mine);`;
// check/expected/hello_three.txt
export const OUT_THREE = `Hello, Rust!
Hello, Rust!
Hello, Rust!`;
// check/cases/hello_len/src/main.rs
export const LEN = `    println!("{}", m.len());`;
// check/expected/hello_len.txt
export const OUT_LEN = `4`;
// check/expected/hello_noderef.txt
export const E0308_DEREF = `error[E0308]: mismatched types
  --> src/main.rs:15:11
   |
15 |     hello(&m);
   |     ----- ^^ expected \`&str\`, found \`&MyBox<String>\`
   |     |
   |     arguments to this function are incorrect`;
// check/cases/derefmut/src/main.rs
export const SHOUT = `fn shout(text: &mut String) {
    text.push('!');
}`;
// check/cases/derefmut/src/main.rs
export const LENGTH = `fn length(text: &String) -> usize {
    text.len()
}`;
// check/cases/derefmut/src/main.rs
export const SHOUT_CALLS = `    shout(&mut m);
    let n = length(&mut m);`;
// check/cases/derefmut_fromshared/src/main.rs
export const CALL_SHOUT_SHARED = `    shout(&m);`;
// check/expected/derefmut.txt
export const OUT_MUT = `Rust! is 5 long`;
// check/expected/derefmut_missing.txt
export const E0596 = `error[E0596]: cannot borrow data in dereference of \`MyBox<String>\` as mutable
  --> src/main.rs:29:11
   |
29 |     shout(&mut m);
   |           ^^^^^^ cannot borrow as mutable
   |
   = help: trait \`DerefMut\` is required to modify through a dereference, but it is not implemented for \`MyBox<String>\``;
// check/expected/derefmut_fromshared.txt
export const E0308_MUT = `error[E0308]: mismatched types
  --> src/main.rs:35:11
   |
35 |     shout(&m);
   |     ----- ^^ types differ in mutability
   |     |
   |     arguments to this function are incorrect`;
// check/expected/mybox_byvalue.txt (its first line)
export const E0507_LINE = "error[E0507]: cannot move out of `self` which is behind a shared reference";
// check/expected/derefmut_missing.txt (its help line)
export const E0596_HELP = "   = help: trait `DerefMut` is required to modify through a dereference, but it is not implemented for `MyBox<String>`";
// Text cut from a longer line, or put together for the picture: tagged on screen.
export const THREE_CALLS_MUT = `length(&m)
length(&mut m)
shout(&m)`;
export const ILLUS: Record<string, string> = {
  THREE_CALLS_MUT: 'the three calls side by side; each was compiled in check/cases (derefmut, derefmut_fromshared)',
};
