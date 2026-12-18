// Every listing, message and output on screen, copied by script from ../../check (cases and recorded outputs,
// rustc/cargo 1.98.1) and ../check (asm.s: rustc -O of cases/asm on this ARM64 machine; two small files of our own).
// Line ranges are cut, never reworded. Trimmed text is listed in ILLUS with the reason, and tagged on screen.
// check/cases/map_lazy/main.rs
export const LINE = `v1.iter().map(|x| x + 1);`;
// check/expected/map_lazy.txt
export const W_LAZY = `warning: unused \`Map\` that must be used
 --> src/main.rs:4:5
  |
4 |     v1.iter().map(|x| x + 1);
  |     ^^^^^^^^^^^^^^^^^^^^^^^^
  |
  = note: iterators are lazy and do nothing unless consumed`;
// check/cases/index_loop/main.rs
export const LOOP = `let mut i = 0;
while i < v1.len() {
    println!("Got: {}", v1[i]);
    i += 1;
}`;
// check/expected/index_loop.txt
export const GOT = `Got: 1
Got: 2
Got: 3`;
// check/cases/iter_for/main.rs
export const ITER_LET = `let v1_iter = v1.iter();`;
// check/cases/iter_for/main.rs
export const ITER_FOR = `let v1_iter = v1.iter();

for val in v1_iter {
    println!("Got: {val}");
}`;
// check/cases/many_sources/main.rs
export const SRC_CHARS = `for c in "hey".chars() { print!("{c} "); }`;
// check/cases/many_sources/main.rs
export const SRC_RANGE = `for n in 1..4 { print!("{n} "); }`;
// check/cases/many_sources/main.rs
export const SRC_MAP = `for (k, v) in &map { print!("{k}={v} "); }`;
// check/cases/many_sources/main.rs
export const SRC_LINES = `for line in "one\\ntwo".lines() { print!("{line} "); }`;
// part2/check/trait_iterator.rs
export const TRAIT = `pub trait Iterator {
    type Item;

    fn next(&mut self) -> Option<Self::Item>;

    // methods with default implementations elided`;
// check/cases/next_test/test.rs
export const NEXT_TEST = `#[test]
fn iterator_demonstration() {
    let v1 = vec![1, 2, 3];

    let mut v1_iter = v1.iter();

    assert_eq!(v1_iter.next(), Some(&1));
    assert_eq!(v1_iter.next(), Some(&2));
    assert_eq!(v1_iter.next(), Some(&3));
    assert_eq!(v1_iter.next(), None);
}`;
// check/expected/next_test.txt
export const NEXT_OK = `test iterator_demonstration ... ok`;
// check/cases/next_test/test.rs
export const LET_MUT = `let mut v1_iter = v1.iter();`;
// check/cases/next_not_mut/main.rs
export const NEXT_PRINT = `println!("{:?}", v1_iter.next());`;
// check/expected/next_not_mut.txt
export const E0596 = `error[E0596]: cannot borrow \`v1_iter\` as mutable, as it is not declared as mutable`;
// check/cases/iter_for/main.rs
export const FOR_VAL = `for val in v1_iter {
    println!("Got: {val}");
}`;
// check/cases/own_iterator/main.rs
export const COUNTDOWN = `struct Countdown {
    left: u32,
}

impl Iterator for Countdown {
    type Item = u32;

    fn next(&mut self) -> Option<u32> {
        if self.left == 0 {
            return None;
        }
        self.left -= 1;
        Some(self.left + 1)
    }
}`;
// check/cases/own_iterator/main.rs
export const COUNT_USE = `for n in (Countdown { left: 3 }) {
    println!("{n}");
}

let total: u32 = Countdown { left: 3 }.sum();
println!("total {total}");`;
// check/expected/own_iterator.txt
export const COUNT_OUT = `3
2
1
total 6`;
// check/cases/three_iters/main.rs
export const WORDS_ITER = `for w in words.iter() { println!("look at {w}"); }`;
// check/cases/three_iters/main.rs
export const WORDS_MUT = `for w in words.iter_mut() { w.push('!'); }`;
// check/cases/three_iters/main.rs
export const WORDS_INTO = `for w in words.into_iter() { println!("own {w}"); }`;
// check/expected/three_iters.txt
export const WORDS_OUT = `look at sol
look at fa
own sol!
own fa!`;
// check/cases/sum_after/main.rs
export const SUM_LET = `let total: i32 = v1_iter.sum();`;
// check/cases/sum_test/test.rs
export const SUM_ASSERT = `assert_eq!(total, 6);`;
// check/cases/sum_after/main.rs
export const SUM_NEXT = `println!("{total} {:?}", v1_iter.next());`;
// check/expected/sum_after.txt
export const E0382 = `error[E0382]: borrow of moved value: \`v1_iter\``;
// check/expected/sum_after.txt
export const E0382_USE = `7 |     println!("{total} {:?}", v1_iter.next());
  |                              ^^^^^^^ value borrowed here after move`;
// check/cases/map_lazy_print/main.rs
export const LOUDER = `let louder = v1.iter().map(|x| {
    println!("adding one to {x}");
    x + 1
});
println!("map has been called");

let v2: Vec<_> = louder.collect();
println!("{v2:?}");`;
// check/expected/map_lazy_print.txt
export const LOUDER_OUT = `map has been called
adding one to 1
adding one to 2
adding one to 3
[2, 3, 4]`;
// check/cases/map_collect/main.rs
export const COLLECT = `let v2: Vec<_> = v1.iter().map(|x| x + 1).collect();`;
// check/cases/collect_no_type/main.rs
export const NO_TYPE = `let v2 = v1.iter().map(|x| x + 1).collect();`;
// check/expected/collect_no_type.txt
export const E0283 = `error[E0283]: type annotations needed`;
// check/expected/collect_no_type.txt
export const E0283_HELP = `help: consider giving \`v2\` an explicit type
  |
4 |     let v2: Vec<_> = v1.iter().map(|x| x + 1).collect();
  |           ++++++++`;
// check/cases/order/main.rs
export const ORDER = `let found: Vec<_> = v1
    .iter()
    .map(|x| {
        println!("map {x}");
        x * 10
    })
    .filter(|x| {
        println!("filter {x}");
        *x > 10
    })
    .collect();`;
// check/expected/order.txt
export const ORDER_OUT = `map 1
filter 10
map 2
filter 20
map 3
filter 30
[20, 30]`;
// check/cases/order_first/main.rs
export const FIRST = `let first = v1
    .iter()
    .map(|x| {
        println!("map {x}");
        x * 10
    })
    .filter(|x| {
        println!("filter {x}");
        *x > 10
    })
    .next();`;
// check/expected/order_first.txt
export const FIRST_OUT = `map 1
filter 10
map 2
filter 20
Some(20)`;
// check/cases/shoes/test.rs
export const SHOES = `fn shoes_in_size(shoes: Vec<Shoe>, shoe_size: u32) -> Vec<Shoe> {
    shoes.into_iter().filter(|s| s.size == shoe_size).collect()
}`;
// check/expected/grep_old.txt
export const RUN_OUT = `I'm nobody! Who are you?
Are you nobody, too?`;
// check/cases/grep_old/src/main.rs
export const OLD_HEAD = `fn build(args: &[String]) -> Result<Config, &'static str> {`;
// check/cases/grep_old/src/main.rs
export const OLD_BODY = `fn build(args: &[String]) -> Result<Config, &'static str> {
    if args.len() < 3 {
        return Err("not enough arguments");
    }

    let query = args[1].clone();
    let file_path = args[2].clone();`;
// check/cases/grep_old/src/main.rs
export const CLONES = `let query = args[1].clone();
let file_path = args[2].clone();`;
// check/expected/grep_no_clone.txt
export const E0508 = `error[E0508]: cannot move out of type \`[String]\`, a non-copy slice`;
// check/cases/grep_old/src/main.rs
export const OLD_ARGS = `let args: Vec<String> = env::args().collect();`;
// check/cases/grep_old/src/main.rs
export const OLD_CALL = `let config = Config::build(&args).unwrap_or_else(|err| {`;
// check/cases/grep_new/src/main.rs
export const NEW_CALL = `let config = Config::build(env::args()).unwrap_or_else(|err| {`;
// check/cases/grep_new/src/main.rs
export const NEW_HEAD = `fn build(
    mut args: impl Iterator<Item = String>,
) -> Result<Config, &'static str> {`;
// check/cases/grep_new/src/main.rs
export const NEW_BODY = `args.next();

let query = match args.next() {
    Some(arg) => arg,
    None => return Err("Didn't get a query string"),
};

let file_path = match args.next() {
    Some(arg) => arg,
    None => return Err("Didn't get a file path"),
};`;
// check/cases/grep_new/src/main.rs
export const NEW_BUILD = `fn build(
    mut args: impl Iterator<Item = String>,
) -> Result<Config, &'static str> {
    args.next();

    let query = match args.next() {
        Some(arg) => arg,
        None => return Err("Didn't get a query string"),
    };

    let file_path = match args.next() {
        Some(arg) => arg,
        None => return Err("Didn't get a file path"),
    };`;
// check/expected/grep_old.txt
export const OLD_MSG = `Problem parsing arguments: not enough arguments`;
// check/expected/grep_new.txt
export const NEW_MSG = `Problem parsing arguments: Didn't get a file path`;
// check/expected/grep_new.txt
export const NEW_MSG0 = `Problem parsing arguments: Didn't get a query string`;
// check/cases/grep_old/src/lib.rs
export const SEARCH_OLD = `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    let mut results = Vec::new();

    for line in contents.lines() {
        if line.contains(query) {
            results.push(line);
        }
    }

    results
}`;
// check/cases/grep_new/src/lib.rs
export const SEARCH_NEW = `pub fn search<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    contents
        .lines()
        .filter(|line| line.contains(query))
        .collect()
}`;
// check/cases/grep_old/src/lib.rs
export const OLD_LOOP = `let mut results = Vec::new();

for line in contents.lines() {
    if line.contains(query) {
        results.push(line);
    }
}

results`;
// check/cases/grep_new/src/lib.rs
export const NEW_CHAIN = `contents
    .lines()
    .filter(|line| line.contains(query))
    .collect()`;
// part2/check/asm.s
export const ASM_ALL = `LBB0_7:
	ldp	q4, q5, [x8, #-32]
	ldp	q6, q7, [x8], #64
	mla.4s	v0, v4, v4
	mla.4s	v1, v5, v5
	mla.4s	v2, v6, v6
	mla.4s	v3, v7, v7
	subs	x11, x11, #16
	b.ne	LBB0_7`;
// check/cases/lazy_no_move/lib.rs
export const LAZY_BAD = `pub fn search<'a>(
    query: &str,
    contents: &'a str,
) -> impl Iterator<Item = &'a str> {
    contents
        .lines()
        .filter(|line| line.contains(query))
}`;
// check/cases/lazy_move/main.rs
export const LAZY_OK = `pub fn search<'a>(
    query: &str,
    contents: &'a str,
) -> impl Iterator<Item = &'a str> {
    contents
        .lines()
        .filter(move |line| line.contains(query))
}`;
// check/expected/lazy_no_move.txt
export const E0373 = `error[E0373]: closure may outlive the current function, but it borrows \`query\`, which is owned by the current function`;
// check/cases/lazy_vs_eager/main.rs
export const EAGER = `fn eager<'a>(query: &str, contents: &'a str) -> Vec<&'a str> {
    contents
        .lines()
        .inspect(|line| println!("  looking at {line:?}"))
        .filter(|line| line.contains(query))
        .collect()
}`;
// check/cases/lazy_vs_eager/main.rs
export const LAZY = `fn lazy<'a>(query: &str, contents: &'a str) -> impl Iterator<Item = &'a str> {
    contents
        .lines()
        .inspect(|line| println!("  looking at {line:?}"))
        .filter(move |line| line.contains(query))
}`;
// check/expected/lazy_vs_eager.txt
export const EAGER_OUT = `  looking at "to be"
  looking at "or not"
  looking at "to see"
to be
to see`;
// check/expected/lazy_vs_eager.txt
export const LAZY_OUT = `  looking at "to be"
to be
  looking at "or not"
  looking at "to see"
to see`;
// check/cases/grep_lazy_if/src/main.rs
export const IF_ELSE = `let results = if config.ignore_case {
    search_case_insensitive(&config.query, &contents)
} else {
    search(&config.query, &contents)
};`;
// check/expected/grep_lazy_if.txt
export const E0308 = `error[E0308]: \`if\` and \`else\` have incompatible types`;
// check/expected/grep_lazy_if.txt
export const E0308_NOTE = `= note: distinct uses of \`impl Trait\` result in different opaque types`;
// check/cases/grep_lazy/src/main.rs
export const BRANCHES = `if config.ignore_case {
    for line in search_case_insensitive(&config.query, &contents) {
        println!("{line}");
    }
} else {
    for line in search(&config.query, &contents) {
        println!("{line}");
    }
}`;
// check/cases/asm/lib.rs
export const SUM_LOOP = `pub fn sum_loop(v: &[u32]) -> u32 {
    let mut total = 0;
    for i in 0..v.len() {
        total += v[i] * v[i];
    }
    total
}`;
// check/cases/asm/lib.rs
export const SUM_ITER = `pub fn sum_iter(v: &[u32]) -> u32 {
    v.iter().map(|x| x * x).sum()
}`;
// part2/check/asm.s
export const ASM_ITER = `LBB0_7:
	ldp	q4, q5, [x8, #-32]
	ldp	q6, q7, [x8], #64
	mla.4s	v0, v4, v4
	mla.4s	v1, v5, v5
	mla.4s	v2, v6, v6
	mla.4s	v3, v7, v7
	subs	x11, x11, #16
	b.ne	LBB0_7
	add.4s	v0, v1, v0
	add.4s	v1, v3, v2`;
// part2/check/asm.s
export const ASM_LOOP = `LBB1_7:
	ldp	q4, q5, [x8, #-32]
	ldp	q6, q7, [x8], #64
	mla.4s	v0, v4, v4
	mla.4s	v1, v5, v5
	mla.4s	v2, v6, v6
	mla.4s	v3, v7, v7
	subs	x11, x11, #16
	b.ne	LBB1_7
	add.4s	v0, v1, v0
	add.4s	v1, v3, v2`;
// part2/check/first_line.rs
export const ASK = `v1.iter().map(|x| x + 1).collect::<Vec<_>>();`;
// part2/check/first_line.txt
export const ASK_OUT = `[2, 3, 4]`;
// text shown cut short
export const ILLUS: Record<string, string> = {};
