# One Command Away
### From an empty folder to `cargo run`: installing Rust, a first program with `rustc`, and the everyday Cargo commands

*An outline for presenting Chapter 1, "Getting Started", of The Rust Programming Language, 3rd edition (`material/The-Rust-PL.pdf`, PDF pages 23–31). The chapter is short, so it becomes one video, `part1/`. The folder keeps the series layout in case a second part is ever wanted.*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover (Clyde, eleven_v4), in the simplified Polylog style. Code panels use the Rust highlighter from Plus One, Proved, with the Creusot colours removed.

- **Standalone.** The video never says "the book", "chapter", "appendix" or "listing", and never names a section. It simply teaches the first hour of Rust.
- **Real output.** Every command was run with rustc and cargo 1.98.1 (rustup 1.29.3) on macOS, in the scratchpad. Terminal panels show what those versions print, trimmed only where marked "…". Version numbers are labelled "yours will differ".
- **Not run:** the rustup install script itself (it needs a download), the Windows commands and `rustup doc`. Those panels show the commands and the documented success line only.
- **Mono rules:** ⇒ for steps, never ⟹; write 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 12–13 min, 24 frames, in 6 sections. |
| **Assumed audience** | Someone who has programmed in another language and used a terminal, but never Rust. |
| **Thesis** | Three tools get you from nothing to a running program. rustup installs and updates the toolchain. rustc compiles one file into an executable. Cargo wraps the compiler in a project layout and four commands (new, build, run, check), plus a release build, that work the same everywhere. |
| **One-line answer** | Install with rustup, check with `rustc --version`, start with `cargo new`, and loop on `cargo check` and `cargo run`. |

---

## 1. Cold open *(1 frame + title)*

- **F1 · Hook:** an empty folder on the left, and a terminal on the right ending in `Hello, world!`. "Between these two: three tools, and about five commands."
- **F2 · Title:** "One Command Away", with the subtitle "Rust, from install to cargo run". A road map with three stops: rustup → rustc → cargo.

## 2. Installing with rustup *(4 frames)*

**What the source covers:**
- rustup is a command-line tool for managing Rust versions and tools.
- The curl one-liner for Linux/macOS prints "Rust is installed now. Great!" on success.
- Windows uses the website installer, which prompts for Visual Studio (linker and native libraries).
- A linker joins compiled outputs into one file. On macOS run `xcode-select --install`; on Linux install GCC or Clang (Ubuntu: build-essential). A C compiler also helps with crates that wrap C code.
- Check with `rustc --version` (format `rustc x.y.z (hash date)`). If it fails, check PATH.
- `rustup update`, `rustup self uninstall`, and `rustup doc` for offline docs.
- Stability promise: code that compiles keeps compiling on newer stable releases, though messages may change.
- The `$` prompt notation.

**Frames:**
- **F3 · rustup installs the toolchain:** the one-liner, and a box listing what lands: rustc, cargo, rustfmt, the standard library and its docs. A Windows note. The success line.
- **F4 · The linker:** compiled pieces → linker → one executable, plus where to get one on each OS.
- **F5 · Did it work?** `rustc --version` printing `rustc 1.98.1 (48a229cea 2026-09-01)`, with "yours will differ", and the three parts labelled (version, commit hash, date). If it's missing, check PATH. Also explains the `$` prompt.
- **F6 · Keeping it current:** `rustup update`, `rustup doc`, `rustup self uninstall`, plus a stability-promise card.

## 3. A first program with rustc *(6 frames)*

**What the source covers:**
- Make a projects folder and a hello_world folder, then write main.rs: `.rs` files, with underscores between words in file names.
- `rustc main.rs` then `./main`, which prints Hello, world!; `ls` shows `main  main.rs` (Windows also has `main.pdb`).
- Anatomy:
  - `main` always runs first, has no parameters and returns nothing;
  - braces are required, with the opening brace on the same line;
  - rustfmt formats code;
  - `println!` is a macro (the `!`);
  - the string argument;
  - a semicolon ends the expression.
- Ahead-of-time compiled: you can give the binary to someone without Rust, unlike .rb/.py/.js files, which need an interpreter. The trade-off is two steps instead of one.

**Frames:**
- **F7 · A file called main.rs:** the folder commands and a file tree. Naming rule: `hello_world.rs`, not `helloworld.rs`.
- **F8 · Compile, then run:** `rustc main.rs` → `ls` shows `main  main.rs` → `./main` prints Hello, world! A Windows aside: main.exe, main.pdb, `.\main`.
- **F9 · The shape of a program:** `fn main() { }` labelled "runs first", "no parameters", "returns nothing", "body in braces". Plus "rustfmt keeps the style for you".
- **F10 · The line that does the work:** `println!("Hello, world!");` with three labels: `!` = macro, the string = argument, `;` = end of expression. Then the real error when the `!` is left off (E0423, "expected function, found macro `println`", with the help "use `!` to invoke the macro").
- **F11 · Pause 1: drop the semicolon** (see §6).
- **F12 · Compiled ahead of time:** main.rs → rustc → main, handed to a friend with no Rust installed. Compare a .py file, which needs Python on the other machine. Trade-off card: "two steps, but the result runs anywhere".

## 4. Cargo *(9 frames)*

**What the source covers:**
- Cargo is the build system and package manager: building, downloading dependencies, building them. `cargo --version`.
- `cargo new hello_cargo` makes Cargo.toml, src/main.rs, a Git repo and .gitignore. There's no Git repo if you're already inside one; `--vcs` changes this.
- Cargo.toml in TOML: `[package]` (name, version, edition = "2024") and `[dependencies]`. Packages of code are called crates.
- Source lives in src/, and the top level is for READMEs, licenses and config. `cargo init` converts an existing project.
- `cargo build` writes target/debug/hello_cargo and creates Cargo.lock (exact dependency versions; never edited by hand).
- `cargo run` builds and runs in one step, and doesn't recompile when nothing changed.
- `cargo check` is faster and writes no executable.
- `cargo build --release` writes target/release: optimized, slower to compile; benchmark with this one.
- The commands are the same on every OS. To build any project: `git clone`, then `cd`, then `cargo build`.

**Frames:**
- **F13 · A build system and a package manager:** a Cargo crate box with arms: build your code, fetch dependencies, build them. `cargo --version` → `cargo 1.98.1 (797e8a9bc 2026-08-05)`.
- **F14 · cargo new:** the real output (`Creating binary (application) \`hello_cargo\` package`) and the tree hello_cargo/ · .git/ · .gitignore (`/target`) · Cargo.toml · src/main.rs.
- **F15 · Cargo.toml:** the real file, line by line. `[package]` heading; name, version, edition; `[dependencies]`, empty for now. "Packages of code are called crates."
- **F16 · Everything in its place:** src/main.rs is the same Hello program. Code goes in src/; READMEs, licenses and config go at the top. `cargo init` turns an existing folder into a Cargo project.
- **F17 · cargo build:** real output; the binary lands at target/debug/hello_cargo; Cargo.lock appears (real contents: `version = 4`, one package).
- **F18 · cargo run:** real output on a no-change run (Finished, then Running, then Hello) and after an edit (Compiling first).
- **F19 · Pause 2: will it compile again?** (see §6).
- **F20 · cargo check:** real output (`Checking hello_cargo …`), with no binary; a timing bar comparing check with build; "run it while you write".
- **F21 · Two profiles:** `cargo build --release` → target/release, `release` profile [optimized]. Dev: fast to compile. Release: fast to run, and the one to benchmark.

## 5. Same everywhere, and recap *(3 frames)*

- **F22 · Pause 3: which binary do you time?** (see §6).
- **F23 · Same commands, any machine:** git clone → cd → cargo build. The commands don't change between Linux, macOS and Windows.
- **F24 · Recap and outro:** a card of the five commands (new, build, run, check, build --release) plus rustup and rustc. "Hello, world! is one command away."

## 6. Pause beats

| # | Frame | Question | Answer |
|---|---|---|---|
| 1 | F11 | Take the semicolon off the only `println!` line. Does it still compile? | **Yes** (checked with rustc 1.98.1). Nothing follows it, so nothing needs separating. With a second `println!` after it, the build fails: "expected `;`, found `println`". |
| 2 | F19 | You ran cargo build. Without touching anything, you run cargo run. Does Cargo compile again? | **No.** Nothing changed, so it goes straight to Finished and Running. |
| 3 | F22 | You want to time how fast your program runs. Which build do you time? | **The release build** (`cargo build --release`, in target/release). The debug build is unoptimized. |

## 7. Corrections and additions

Each item was checked against rustc/cargo 1.98.1.

1. **Build output format.** The source shows `Finished dev [unoptimized + debuginfo] target(s) in 2.85 secs`. Cargo now prints ``Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s``, and ``Finished `release` profile [optimized]`` for release builds. The Compiling and Checking lines show the project's absolute path, not a `file:///` URL. The video shows the current format.
2. **`cargo new` prints something.** It reports ``Creating binary (application) `hello_cargo` package``, followed by a note linking to the manifest reference. The source shows no output.
3. **What's generated.** The `.gitignore` contains exactly `/target`. After the first build, `Cargo.lock` holds `version = 4` and a single `[[package]]` entry for hello_cargo. The source says the lock file is "a bit sparse" without showing it.
4. **Dropping the last semicolon still compiles** (pause 1). This addition shows the semicolon separates expressions, which leads into the real "expected `;`" error.
5. **Forgetting the `!`.** The source says a function call would have no `!`. The video adds the real error, E0423 "expected function, found macro `println`", which suggests the fix itself.
6. **`cargo init` with the code left at the top level.** It still works: Cargo writes a `[[bin]]` entry with `path = "main.rs"` instead of requiring src/. The video gives the conventional route (move the code into src/, then `cargo init`).

## 8. Spoken forms

The narration spells these out, so `gen-narr` needs only a small safety net:
- rustup → "rust-up"
- rustc → "rust-C"
- rustfmt → "rust-format"
- println! → "print-line"
- main.rs → "main dot R-S"
- `--release` → "dash dash release"

A v4 + scribe_v2 pretest transcribed all of these correctly.

## 9. Open decisions

- **Title:** alternatives are *Empty Folder to Hello* and *Three Tools, Five Commands*.
- **Windows coverage:** whether Windows gets one aside per frame (current plan) or a single summary frame.
- **Stability promise:** whether to keep the frame, or fold it into the update frame.
