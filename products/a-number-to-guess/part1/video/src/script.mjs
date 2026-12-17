// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "A Line and a Crate";
export const SLUG = "a-line-and-a-crate";
export const CHAPTERS = ["Cold open","A new project","Reading a line","When reading fails","A crate for randomness","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "A game in a terminal",
  "vo": "Here's a tiny game. The computer picks a secret number between one and a hundred. You guess, and it tells you too big or too small, until you get it. {s1} The whole program is about thirty lines of Rust. Small, but nearly every line introduces something you'll use in every Rust program you ever write: variables, input, errors, other people's code, comparisons and loops. {s2} It does four jobs: read a guess, pick a secret, compare the two, and repeat. This video builds the first job, reading, and gathers the ingredients for the second."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "A Line and a Crate. {s1} Four stops: a new project, reading a line from the keyboard, what happens when reading fails, and a crate, a package of someone else's code, for random numbers."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "cargo new",
  "vo": "Start with Cargo, Rust's build tool and package manager. cargo new guessing game makes a folder for the project, and we step into it. {s1} Inside are two files. Cargo dot toml describes the project: its name, its version, and the edition of the language it's written in, twenty twenty-four. The dependencies section is empty for now; it gets a line later. And S-R-C slash main dot R-S holds the code, which Cargo has already filled in with a hello world program. {s2} cargo run compiles it and runs it in one step. Hello, world. From here on, every change gets tested the same way."
 },
 {
  "id": "F04",
  "ch": 2,
  "ti": "A program that listens",
  "vo": "Here's the first version. It asks for a guess, reads what you type, and prints it back. {s1} In order: bring in the input and output library. Print a prompt. Make an empty string to hold the answer. Read a line from the keyboard into it. Stop with a message if reading failed. And print what was read. {s2} Run it, type six, and it says you guessed six. Now, one line at a time."
 },
 {
  "id": "F05",
  "ch": 2,
  "ti": "use, and the prelude",
  "vo": "Every Rust program starts with a small set of names already in scope, called the prelude: things like String, Option and Result. Anything else, you bring in by name. Reading input lives in the standard library's I-O module, so the first line says use S-T-D colon colon I-O. {s1} That's a convenience, not a requirement. Without it, you'd write the full path, S-T-D colon colon I-O colon colon standard in, every time. {s2} Then F-N main: empty parentheses because it takes no parameters, and a curly bracket to open the body. Main is where every program begins."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Fixed unless marked",
  "vo": "Next, a variable. let creates one: let apples equal five binds the name apples to the value five. In Rust, variables are immutable by default. Once bound, the value stays put. {s1} Try to give apples a new value, and the compiler refuses: cannot assign twice to an immutable variable. It even suggests the fix. Add mut, short for mutable, and bananas can change freely. {s2} Our line says let mut guess: a variable that has to change, because we're about to fill it with whatever the player types."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "String::new()",
  "vo": "On the right of the equals sign: String colon colon new. {s1} String is the standard library's text type: growable, and encoded as U-T-F eight, so it can hold text in any language. {s2} The double colon says new is an associated function of String: a function that belongs to the type itself, not to any one string. New is the usual name for make an empty one, and you'll meet it on lots of types. So guess starts out as an empty, mutable string."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Reading into a borrowed string",
  "vo": "Now the reading. I-O colon colon standard in returns a handle to the terminal's standard input. On that handle we call read line. It takes whatever the player types and appends it to the string we pass in. Appends, not overwrites. {s1} We pass ampersand guess: a reference. A reference lets read line reach our string without copying it. References are one of Rust's biggest ideas, with a lot more to them than this. {s2} For now, one rule: like variables, references are immutable by default. read line has to change the string, so we write ampersand mut guess."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "Your turn: what does guess hold?",
  "vo": "Quick check. Suppose guess already holds h i and a newline. The player types five and presses Enter. What does guess hold afterwards? <gap 4> {s1} h i, newline, five, newline. read line appends; it never clears the string first. And the Enter key comes along as a newline character. Hold on to that newline. It causes trouble later."
 },
 {
  "id": "F10",
  "ch": 3,
  "ti": "Result: Ok or Err",
  "vo": "read line does one more thing: it returns a value, of a type called Result. {s1} Result is an enum, short for enumeration: a type whose value is exactly one of a fixed set of variants. Result has two. Ok means it worked, and carries the value produced; for read line, that's the number of bytes read. Err means it failed, and carries information about why. For read line, a failure would come from the operating system."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "expect",
  "vo": "Values of type Result have methods, and expect is one of them. If the Result is Ok, expect hands you the value inside. If it's Err, expect crashes the program and prints the message you gave it. Crashing on failure is crude, but for a first program it's honest. {s1} By the way, those three lines are one statement. You could write it all on one line; breaking a chain of method calls at each dot just makes it easier to read."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Leave it off, and Rust warns",
  "vo": "What if you call read line and ignore its Result? The program still compiles, but Rust warns you: an unused Result, which must be used. It may be an Err, which should be handled. It even shows a way to silence it: let underscore equals. {s1} But silencing isn't handling. The real answer is code that deals with the error, and recovering gracefully comes later. For now, expect is the choice: if reading fails, stop."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "Placeholders",
  "vo": "Last line: print-line, with an exclamation mark because it's a macro, not a function. The curly brackets are a placeholder. Put a variable's name inside, and its value is printed there. {s1} For anything more than a name, leave the brackets empty and list the expressions after the string, in order. With x five and y ten, this prints: x equals five, and y plus two equals twelve."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "Your turn: where does the blank line come from?",
  "vo": "Run it. Type six. You guessed: six. And then a blank line. Where did that come from? <gap 4> {s1} From the guess itself. The string holds six and the newline from the Enter key, and print-line adds a newline of its own. Two newlines, one blank line. It's harmless here, but that same newline has to be trimmed off before this text can become a number."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Borrowing code: crates",
  "vo": "The game needs a secret number, and the standard library doesn't generate random numbers. So we borrow code. In Rust, a bundle of source code is called a crate. Ours is a binary crate: it builds into a program you can run. {s1} What we want is a library crate: code meant to be used by other programs, which can't run on its own. The widely used one for randomness is called rand. {s2} Crates are published on crates dot I-O, and Cargo fetches them for you."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "One line in Cargo.toml",
  "vo": "To use rand, add one line to Cargo dot toml, under dependencies: rand equals zero point eight point five. {s1} That number is a range, not an exact version. Cargo follows semantic versioning, and zero point eight point five is shorthand for any version at least zero point eight point five, but below zero point nine. {s2} For versions that start with zero, the middle number is the one that signals breaking changes. Anything inside the range promises to work with code written for zero point eight point five."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Your turn: which version may Cargo pick?",
  "vo": "Your turn. Three versions of rand exist: zero point eight point eight, zero point nine point zero, and zero point ten point four. With this line, which may Cargo pick? <gap 4> {s1} Only zero point eight point eight. Zero point nine and zero point ten are outside the range. They're allowed to change things in ways that break your code."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "cargo build: fetch, lock, compile",
  "vo": "Now build, without changing any code. Cargo updates its copy of the registry, works out which versions to use, downloads them, and compiles everything. {s1} Notice which rand it chose: zero point eight point eight, the newest release inside the range, not the zero point eight point five we typed. It even mentions that zero point ten exists, and stays out of it. {s2} And it compiled more than rand. rand depends on other crates, like get-random and lib-C, and Cargo fetches and builds those too."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Build again",
  "vo": "Build again straight away, and there's almost no output: just Finished. Nothing changed, so there's nothing to do. {s1} Make a small edit to main dot R-S and build, and only our own crate recompiles. The dependencies haven't changed, so Cargo reuses what it already built."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Cargo.lock",
  "vo": "The first build also wrote a new file, Cargo dot lock. It records the exact version of every crate that was chosen. {s1} From now on, every build uses those versions, even if a newer zero point eight release comes out next week. That's a reproducible build, and it's why the lock file usually goes into version control with your code. {s2} When you do want newer versions, cargo update ignores the lock, picks the newest releases that still fit Cargo dot toml, and writes them back. It never leaves the range. To move to zero point ten, you'd edit Cargo dot toml yourself."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Why the range matters",
  "vo": "Why be so careful? Here's a real example. The line we'll use to pick a secret number works with any zero point eight release. Point Cargo dot toml at zero point ten instead, and the same line no longer compiles: cannot find function thread R-N-G in crate rand. {s1} The newer release renamed things. The same idea is now rand colon colon R-N-G, then random range. Neither is wrong; they're different versions. The range in Cargo dot toml, and the lock file, keep you on the one your code was written for."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "The game can listen",
  "vo": "So far: a project made by Cargo, a mutable string, a line read into it through a mutable reference, and a Result that either hands back a value or stops the program. Plus one line in Cargo dot toml, and a lock file that keeps it steady. {s1} The game can listen. It still needs a secret to hide, a way to compare, and a reason to ask again. The ingredients are all in place."
 }
];
