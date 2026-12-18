// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs, rustc 1.98.1)
// and ../check (the extra snippets of this part). Text with no file behind it is in ILLUS, and tagged on screen.
// check/cases/shirts_fn/main.rs 5-13
export const SHOP = `fn main() {
    let store = Inventory { shirts: vec![String::from("blue")] };

    fn first_shirt() -> String {
        store.shirts[0].clone()
    }

    println!("{}", first_shirt());
}`;
// check/expected/shirts_fn.txt
export const E0434 = `error[E0434]: can't capture dynamic environment in a fn item
 --> src/main.rs:9:9
  |
9 |         store.shirts[0].clone()
  |         ^^^^^
  |
  = help: use the \`|| { ... }\` closure form instead`;
// check/cases/shirts/main.rs 14-14
export const PREF = `user_preference: Option<ShirtColor>,`;
// check/cases/shirts/main.rs 19-19
export const MS_SIG = `fn most_stocked(&self) -> ShirtColor {`;
// check/cases/shirts/main.rs 16-16
export const GIVE = `user_preference.unwrap_or_else(|| self.most_stocked())`;
// check/expected/shirts.txt
export const GIVE_OUT = `The user with preference Some(Red) gets Red
The user with preference None gets Blue`;
// check/cases/shirts_called/main.rs 1-9
export const CALLED = `fn main() {
    let most_stocked = || {
        println!("counting shirts...");
        "blue"
    };

    println!("Some: {}", Some("red").unwrap_or_else(most_stocked));
    println!("None: {}", None.unwrap_or_else(most_stocked));
}`;
// check/expected/shirts_called.txt
export const CALLED_OUT = `Some: red
counting shirts...
None: blue`;
// check/cases/shirts/main.rs 12-17
export const GIVE_FN = `fn giveaway(
    &self,
    user_preference: Option<ShirtColor>,
) -> ShirtColor {
    user_preference.unwrap_or_else(|| self.most_stocked())
}`;
// check/cases/add_one/main.rs 1-1
export const V1 = `fn  add_one_v1   (x: u32) -> u32 { x + 1 }`;
// check/cases/add_one/main.rs 4-4
export const V2 = `let add_one_v2 = |x: u32| -> u32 { x + 1 };`;
// check/cases/add_one/main.rs 5-5
export const V3 = `let add_one_v3 = |x|             { x + 1 };`;
// check/cases/add_one/main.rs 6-6
export const V4 = `let add_one_v4 = |x|               x + 1  ;`;
// ../check/cases/inferred/main.rs 5-11
export const INFERRED = `let expensive_closure = |num| {
    println!("calculating slowly...");
    thread::sleep(Duration::from_secs(2));
    num
};

let n = expensive_closure(5u32);`;
// ../check/cases/written/main.rs 5-11
export const WRITTEN_T = `let expensive_closure = |num: u32| -> u32 {
    println!("calculating slowly...");
    thread::sleep(Duration::from_secs(2));
    num
};

let n = expensive_closure(5u32);`;
// check/cases/two_types/main.rs 1-6
export const TWO = `fn main() {
    let example_closure = |x| x;

    let s = example_closure(String::from("hello"));
    let n = example_closure(5);
}`;
// check/expected/two_types.txt
export const E0308 = `error[E0308]: mismatched types
 --> src/main.rs:5:29
  |
5 |     let n = example_closure(5);
  |             --------------- ^ expected \`String\`, found integer
  |             |
  |             arguments to this function are incorrect
  |`;
// check/expected/two_types.txt
export const E0308_NOTE = `note: expected because the closure was earlier called with an argument of type \`String\``;
// check/cases/never_called/main.rs 2-2
export const NEVER = `let add_one_v4 = |x| x + 1;`;
// check/expected/never_called.txt
export const E0284 = `error[E0284]: type annotations needed
 --> src/main.rs:2:23
  |
2 |     let add_one_v4 = |x| x + 1;
  |                       ^    - type must be known at this point`;
// check/expected/never_called.txt
export const NEVER_HELP = `help: consider giving this closure parameter an explicit type
  |
2 |     let add_one_v4 = |x: /* Type */| x + 1;
  |                        ++++++++++++`;
// ../check/cases/empty_vec/main.rs 2-2
export const EMPTY_V = `let v = Vec::new();`;
// ../check/expected.txt
export const E0282 = `error[E0282]: type annotations needed for \`Vec<_>\`
 --> src/main.rs:2:9
  |
2 |     let v = Vec::new();
  |         ^   ---------- type must be known at this point`;
// ../check/expected.txt
export const EMPTY_HELP = `help: consider giving \`v\` an explicit type, where the type for type parameter \`T\` is specified
  |
2 |     let v: Vec<T> = Vec::new();
  |          ++++++++`;
// check/cases/borrows/main.rs 1-10
export const BORROWS = `fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    let only_borrows = || println!("From closure: {list:?}");

    println!("Before calling closure: {list:?}");
    only_borrows();
    println!("After calling closure: {list:?}");
}`;
// check/expected/borrows.txt
export const BORROWS_OUT = `Before defining closure: [1, 2, 3]
Before calling closure: [1, 2, 3]
From closure: [1, 2, 3]
After calling closure: [1, 2, 3]`;
// check/cases/borrows_mutably/main.rs 1-9
export const BMUT = `fn main() {
    let mut list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    let mut borrows_mutably = || list.push(7);

    borrows_mutably();
    println!("After calling closure: {list:?}");
}`;
// check/expected/borrows_mutably.txt
export const BMUT_OUT = `Before defining closure: [1, 2, 3]
After calling closure: [1, 2, 3, 7]`;
// check/cases/borrows_mutably_print/main.rs 1-10
export const BPRINT = `fn main() {
    let mut list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    let mut borrows_mutably = || list.push(7);

    println!("Before calling closure: {list:?}");
    borrows_mutably();
    println!("After calling closure: {list:?}");
}`;
// check/expected/borrows_mutably_print.txt
export const E0502 = `error[E0502]: cannot borrow \`list\` as immutable because it is also borrowed as mutable
 --> src/main.rs:7:40
  |
5 |     let mut borrows_mutably = || list.push(7);
  |                               -- ---- first borrow occurs due to use of \`list\` in closure
  |                               |
  |                               mutable borrow occurs here
6 |
7 |     println!("Before calling closure: {list:?}");
  |                                        ^^^^ immutable borrow occurs here
8 |     borrows_mutably();
  |     --------------- mutable borrow later used here`;
// check/cases/thread_no_move/main.rs 3-10
export const TH_NO = `fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    thread::spawn(|| println!("From thread: {list:?}"))
        .join()
        .unwrap();
}`;
// check/expected/thread_no_move.txt
export const E0373 = `error[E0373]: closure may outlive the current function, but it borrows \`list\`, which is owned by the current function
 --> src/main.rs:7:19
  |
7 |     thread::spawn(|| println!("From thread: {list:?}"))
  |                   ^^                         ---- \`list\` is borrowed here
  |                   |
  |                   may outlive borrowed value \`list\`
  |`;
// check/cases/thread_move/main.rs 3-10
export const TH_MOVE = `fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    thread::spawn(move || println!("From thread: {list:?}"))
        .join()
        .unwrap();
}`;
// check/expected/thread_move.txt
export const TH_OUT = `Before defining closure: [1, 2, 3]
From thread: [1, 2, 3]`;
// check/cases/thread_use_after/main.rs 3-12
export const TH_AFTER = `fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    thread::spawn(move || println!("From thread: {list:?}"))
        .join()
        .unwrap();

    println!("After: {list:?}");
}`;
// check/expected/thread_use_after.txt
export const E0382 = `error[E0382]: borrow of moved value: \`list\`
  --> src/main.rs:11:23
   |
 4 |     let list = vec![1, 2, 3];
   |         ---- move occurs because \`list\` has type \`Vec<i32>\`, which does not implement the \`Copy\` trait
...
 7 |     thread::spawn(move || println!("From thread: {list:?}"))
   |                   -------                         ---- variable moved due to use in closure
   |                   |
   |                   value moved into closure here
...
11 |     println!("After: {list:?}");
   |                       ^^^^ value borrowed here after move
   |
help: consider cloning the value before moving it into the closure`;
// check/expected/thread_use_after.txt
export const CLONE_HELP = `help: consider cloning the value before moving it into the closure
   |
 7 ~     let value = list.clone();
 8 ~     thread::spawn(move || println!("From thread: {value:?}"))
   |`;
// ../check/cases/cloned/main.rs 3-13
export const CLONED = `fn main() {
    let list = vec![1, 2, 3];
    println!("Before defining closure: {list:?}");

    let value = list.clone();
    thread::spawn(move || println!("From thread: {value:?}"))
        .join()
        .unwrap();

    println!("After: {list:?}");
}`;
// check/cases/once_twice/main.rs 1-9
export const ONCE = `fn main() {
    let value = String::from("closure called");
    let mut log = vec![];

    let put_away = || log.push(value);

    put_away();
    put_away();
}`;
// check/expected/once_twice.txt
export const E0382B = `error[E0382]: use of moved value: \`put_away\`
 --> src/main.rs:8:5
  |
7 |     put_away();
  |     ---------- \`put_away\` moved due to this call
8 |     put_away();
  |     ^^^^^^^^ value used here after move
  |`;
// check/expected/once_twice.txt
export const ONCE_NOTE = `note: this value implements \`FnOnce\`, which causes it to be moved when called
 --> src/main.rs:7:5
  |
7 |     put_away();
  |     ^^^^^^^^`;
// check/cases/kinds/main.rs 20-20
export const K_MUT = `call_mut(|| count += 1);`;
// ../check/cases/pressed/main.rs 3-3
export const PRESS = `let mut press = || count += 1;`;
// ../check/cases/pressed/main.rs 11-11
export const SHOW = `let show = || println!("{name}");`;
// ../check/cases/pressed/main.rs 17-17
export const ADD = `let add_one = |x| x + 1;`;
// check/cases/move_twice/main.rs 1-8
export const TWICE = `fn main() {
    let list = vec![1, 2, 3];

    let print_it = move || println!("{list:?}");

    print_it();
    print_it();
}`;
// check/expected/move_twice.txt
export const TWICE_OUT = `[1, 2, 3]
[1, 2, 3]`;
// ../check/cases/definition/main.rs 8-19
export const UOE_DEF = `impl<T> Option<T> {
    pub fn unwrap_or_else<F>(self, f: F) -> T
    where
        F: FnOnce() -> T,
    {
        match self {
            Some(x) => x,
            None => f(),
        }
    }
}
`;
// check/cases/any_kind/main.rs 6-13
export const ANY = `// Fn: only reads
let a = None.unwrap_or_else(|| blue.len());
// FnMut: changes a captured value
let b = None.unwrap_or_else(|| { asked += 1; asked });
// FnOnce: gives a captured value away
let c = None.unwrap_or_else(|| red);

println!("{a} {b} {c}");`;
// check/expected/any_kind.txt
export const ANY_OUT = `4 1 red`;
// check/cases/vec_new/main.rs 1-4
export const VECNEW = `fn main() {
    let nothing: Option<Vec<i32>> = None;
    println!("{:?}", nothing.unwrap_or_else(Vec::new));
}`;
// check/expected/vec_new.txt
export const VECNEW_OUT = `[]`;
// ../check/cases/vec_new_long/main.rs 3-3
export const VEC_LONG = `println!("{:?}", nothing.unwrap_or_else(|| Vec::new()));`;
// check/cases/vec_new/main.rs 3-3
export const VEC_SHORT = `println!("{:?}", nothing.unwrap_or_else(Vec::new));`;
// ../check/cases/sort_bound/main.rs 4-5
export const SORT_BOUND = `F: FnMut(&T) -> K,
K: Ord,`;
// ../check/expected.txt
export const CLONED_OUT = `From thread: [1, 2, 3]
After: [1, 2, 3]`;
// check/cases/rect_sort/main.rs 14-14
export const SORT = `list.sort_by_key(|r| r.width);`;
// check/cases/rect_sort/main.rs 8-12
export const RLIST = `let mut list = [
    Rectangle { width: 10, height: 1 },
    Rectangle { width: 3, height: 5 },
    Rectangle { width: 7, height: 12 },
];`;
// check/cases/rect_move/main.rs 14-20
export const RMOVE = `let mut sort_operations = vec![];
let value = String::from("closure called");

list.sort_by_key(|r| {
    sort_operations.push(value);
    r.width
});`;
// check/expected/rect_move.txt
export const E0507 = `error[E0507]: cannot move out of \`value\`, a captured variable in an \`FnMut\` closure
  --> src/main.rs:18:30
   |
15 |     let value = String::from("closure called");
   |         -----   ------------------------------ move occurs because \`value\` has type \`String\`, which does not implement the \`Copy\` trait
   |         |
   |         captured outer variable
16 |
17 |     list.sort_by_key(|r| {
   |                      --- captured by this \`FnMut\` closure
18 |         sort_operations.push(value);
   |                              ^^^^^ \`value\` is moved here
   |`;
// check/cases/rect_count/main.rs 14-19
export const RCOUNT = `let mut num_sort_operations = 0;
list.sort_by_key(|r| {
    num_sort_operations += 1;
    r.width
});
println!("{list:#?}, sorted in {num_sort_operations} operations");`;
// check/expected/rect_count.txt
export const RC_OUT = `], sorted in 6 operations`;
// check/expected/sort_counts.txt
export const SC3 = `3 items: sort_by_key 6 calls, sort_by_cached_key 3 calls`;
// check/expected/sort_counts.txt
export const SC100 = `100 items: sort_by_key 1446 calls, sort_by_cached_key 100 calls`;
// check/expected/sort_counts.txt
export const SC1000 = `1000 items: sort_by_key 22354 calls, sort_by_cached_key 1000 calls`;
