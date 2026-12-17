// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "One Command Away";
export const SLUG = "one-command-away";
export const CHAPTERS = ["Cold open","Installing with rustup","A first program with rustc","Cargo","Profiles and recap"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "An empty folder, then a running program",
  "vo": "On the left, an empty folder. {s1} On the right, a few minutes later: a Rust program, built and running, printing hello, world. {s2} Between the two sit three tools. Rust-up, which installs Rust. Rust-C, the compiler. And Cargo, which builds and runs whole projects. Let's take them in order."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title: One Command Away",
  "vo": "One command away. {s1} First we'll install the toolchain with rust-up. Then we'll compile one file by hand with rust-C, to see what really happens. And then we'll let Cargo do it for us, with a handful of commands you'll use every day."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "rustup installs the toolchain",
  "vo": "Rust is installed with rust-up, a small command-line tool that manages Rust versions and the tools that come with them. On Linux or macOS it's one line in a terminal, which downloads an install script and runs it. When it's done, it says: Rust is installed now. Great! {s1} What you get is a toolchain. Rust-C, the compiler. Cargo, the build tool. Rust-format, a code formatter. And the standard library, with a local copy of its reference pages. {s2} On Windows, use the installer from the Rust website instead. Along the way it asks you to install Visual Studio, which supplies the linker and the native libraries Rust needs."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "The linker",
  "vo": "Rust also needs a linker. The compiler's output comes in pieces, and the linker joins them into a single file you can run. You very likely have one already. {s1} If you see linker errors, install a C compiler, which brings a linker with it. On macOS, that's x-code select, dash dash install. On Linux, GCC or Clang from your distribution: on Ubuntu, the build essential package. On Windows, Visual Studio already covered it. {s2} A C compiler is worth having anyway, because some common Rust packages depend on C code and need one to build."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "Did it work?",
  "vo": "To check, run rust-C dash dash version. A word on how commands appear: the dollar sign is the prompt. You don't type it, and lines without one are what the command printed. {s1} You should see a version number, the commit the compiler was built from, and that commit's date. Yours will differ from this one, and any recent stable version is fine. {s2} If the command isn't found, the usual cause is that Rust's folder isn't on your PATH. Echo dollar PATH shows what is."
 },
 {
  "id": "F06",
  "ch": 1,
  "ti": "Keeping it current",
  "vo": "Three more rust-up commands are worth knowing. Rust-up update brings you to the newest stable release. Rust-up doc opens the reference pages installed with Rust, the standard library's included, in your browser, and it works offline. And rust-up self uninstall removes Rust and rust-up completely. {s1} Updating is safe by design. Rust promises that code which compiles on one stable version keeps compiling on newer ones. What can change is the wording of error messages and warnings, and those usually get better."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "A file called main.rs",
  "vo": "Now a first program, built by hand. Make a folder for your projects, and inside it a folder called hello world, with an underscore. Rust doesn't care where your code lives; this just keeps things tidy. {s1} In it, create a file called main dot R-S. Rust source files always end in dot R-S. {s2} When a file name has more than one word, the convention is to join the words with an underscore: hello underscore world dot R-S, rather than the words run together."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Compile, then run",
  "vo": "Type these three lines into main dot R-S. We'll take them apart in a moment. {s1} To compile, run rust-C main dot R-S. When it succeeds, it prints nothing. But list the folder and there's a new file beside the source: main, with no extension. That's the executable. {s2} Run it with dot slash main, and it prints hello, world. You've written and run a Rust program. {s3} On Windows the executable is called main dot exe, a main dot P-D-B file holds debugging information, and you run it with dot backslash main."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "The shape of a program",
  "vo": "Let's read it. Fn main declares a function named main. Main is special: it's always the first code that runs in a Rust program. {s1} The empty parentheses mean it takes no parameters, and since nothing follows them, it returns nothing. {s2} The body sits in curly brackets, which Rust requires around every function body. {s3} By convention, the opening bracket goes on the same line as the declaration, with one space before it. You needn't memorise rules like that: rust-format, installed along with the compiler, lays code out in the standard style for you."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "The line that does the work",
  "vo": "The body is a single line, and it does all the work. {s1} Print-line, with an exclamation mark, is a macro rather than an ordinary function. Macros are code that writes code, and the exclamation mark is how you can tell you're calling one. {s2} Inside the parentheses is the string, hello, world, passed as the argument to print. {s3} The line ends with a semicolon, which says this expression is over and the next one can begin. Most lines of Rust end that way. {s4} Leave off the exclamation mark, and the compiler stops you: it expected a function, but found a macro. And it suggests the fix: add the exclamation mark."
 },
 {
  "id": "F11",
  "ch": 2,
  "ti": "Pause: drop the semicolon",
  "vo": "Here's one to try. Take the semicolon off that line. Does the program still compile? <gap 4> {s1} It does, and it still prints hello, world. The semicolon separates one expression from the next, and here nothing comes next. {s2} Add a second print line after it, though, and the compiler complains: it expected a semicolon, and found print-line instead."
 },
 {
  "id": "F12",
  "ch": 2,
  "ti": "Compiled ahead of time",
  "vo": "Notice that compiling and running were two separate steps. Rust is compiled ahead of time, and the executable stands on its own: you can hand it to someone who has never installed Rust, and it runs. {s1} Hand someone a Ruby, Python or JavaScript file instead, and they need that language installed to run it. In return, you can run those straight from the source with one command. {s2} So it's a trade-off, like most things in language design: two steps for you, nothing extra for the person running it."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "A build system and a package manager",
  "vo": "Rust-C on its own is fine for one file. Real projects grow: more files, and libraries written by other people. For that there's Cargo, Rust's build system and package manager. It builds your code, downloads the libraries your code depends on, called dependencies, and builds those too. Almost every Rust project uses it. {s1} Rust-up installed it along with the compiler. Cargo dash dash version confirms it's there."
 },
 {
  "id": "F14",
  "ch": 3,
  "ti": "cargo new",
  "vo": "Now the same program, the Cargo way. Cargo new hello cargo creates a project in a new folder of that name. {s1} Inside are two files and a folder: Cargo dot toml, and a source folder holding main dot R-S. Cargo also starts a Git repository, with a git ignore file that keeps the build output, the target folder, out of version control. {s2} Run cargo new inside an existing repository, and it doesn't start a second one. And the dash dash V-C-S flag lets you pick another version control system, or none at all."
 },
 {
  "id": "F15",
  "ch": 3,
  "ti": "Cargo.toml",
  "vo": "Here's Cargo dot toml, exactly as generated. It's written in TOML, short for Tom's Obvious, Minimal Language, Cargo's configuration format. {s1} The first line, package in square brackets, is a section heading: the lines that follow configure this package. {s2} Then the three settings Cargo needs to compile it: the name, the version, and the edition of Rust to use, here twenty twenty-four. {s3} The last line opens the dependencies section, where you list other packages your code uses. In Rust, packages of code are called crates. This project needs none."
 },
 {
  "id": "F16",
  "ch": 3,
  "ti": "Everything in its place",
  "vo": "And source main dot R-S? It's the hello world program again, already written for you. {s1} What's different is where things live. Cargo expects source code inside the source folder. The top level is for everything else: a read-me file, license information, configuration files. There's a place for everything. {s2} If you started a project without Cargo, like our first one, you can convert it: move the code into a source folder, and run cargo init to create a matching Cargo dot toml."
 },
 {
  "id": "F17",
  "ch": 3,
  "ti": "cargo build",
  "vo": "To build, run cargo build. Cargo compiles the project, and reports that it used the dev profile: unoptimized, with debugging information. {s1} The executable doesn't land next to your code this time. It goes in target slash debug, named after the project. Run it from there, and out comes hello, world. {s2} The first build also creates a new file at the top level: Cargo dot lock. It records the exact version of every dependency. With none, it's short. You never edit it by hand; Cargo keeps it up to date."
 },
 {
  "id": "F18",
  "ch": 3,
  "ti": "Pause: will it compile again?",
  "vo": "Here's a question. You've just built the project. Without changing anything, you now run cargo run. Will Cargo compile it again? <gap 4> {s1} No. Cargo sees that no source file has changed since the last build, so the executable is already up to date, and it goes straight to running it."
 },
 {
  "id": "F19",
  "ch": 3,
  "ti": "cargo run",
  "vo": "That's cargo run: it builds if it needs to, then runs, in one step. It saves typing the path to the executable, so it's what most people use day to day. Here there's no compiling line, just finished, running, and the output. {s1} Edit a source file and run it again, and this time the compiling line comes back first."
 },
 {
  "id": "F20",
  "ch": 3,
  "ti": "cargo check",
  "vo": "A third everyday command is cargo check. It makes sure your code compiles, but doesn't produce an executable. {s1} Skipping that last step makes it faster, often much faster on a real project. {s2} So a common rhythm is: write a little, run cargo check, write a little more, and only build or run when you actually want the program."
 },
 {
  "id": "F21",
  "ch": 4,
  "ti": "Two profiles",
  "vo": "When the program is ready to ship, build it with dash dash release. Cargo compiles with optimizations, using the release profile, and puts the result in target slash release instead of target slash debug. {s1} That's why there are two profiles. The dev profile is for development: it compiles quickly, because you rebuild often. The release profile is for the finished program: compiling takes longer, but the result runs as fast as it can."
 },
 {
  "id": "F22",
  "ch": 4,
  "ti": "Pause: which build do you time?",
  "vo": "Last question. You want to measure how fast your program runs. Which executable should you time? <gap 4> {s1} The release one, built with cargo build dash dash release, in target slash release. The debug build skips optimizations, so timing it tells you little about the program's real speed."
 },
 {
  "id": "F23",
  "ch": 4,
  "ti": "Same commands, any machine",
  "vo": "One more advantage: these Cargo commands are exactly the same on Linux, macOS and Windows. {s1} It's also how you start on almost any existing Rust project. Clone it with Git, change into its folder, and run cargo build. Cargo takes care of the rest."
 },
 {
  "id": "F24",
  "ch": 4,
  "ti": "One command away",
  "vo": "So, the whole toolkit. Rust-up installs Rust and keeps it current. Rust-C compiles a single file. And Cargo runs the project: cargo new to start, cargo check while you write, cargo run to try it, and cargo build dash dash release when it's done. {s1} From an empty folder, a running program is only ever one command away."
 }
];
