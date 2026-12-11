# One Command Away
### From an empty folder to a running program: installing Rust with rustup, checking the toolchain, a first program compiled by hand with rustc, and the everyday Cargo commands (new, build, run, check, build --release)
*An explainer for "Getting Started" in *The Rust Programming Language*, 3rd ed. (Rust 1.85, edition 2024; `material/The-Rust-PL.pdf`, PDF pp. 23–31): installing rustup, troubleshooting, updating and uninstalling, Hello, World! and the anatomy of a Rust program, compiling and running, Hello, Cargo!, building and running, building for release, and Cargo as convention. Commands and outputs are the old deck's, from real runs with rustc and cargo 1.98.1 (rustup 1.29.3) on macOS (Appendix A).*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "part 1 of …", no "as we saw". The screen never says "the book", "chapter", "appendix", "listing" or a section name; page tags like *[pp. 28–30]* are production notes only. The recorded voice refers only to things inside this video (F02's road map, F16's "like our first one", meaning the program built by hand in S2); nothing in it breaks the rule (Appendix D).
- **No people.** The recorded voice names none. "Someone", "the person running it", "other people" and "most people" are roles; "Tom's" is part of TOML's expansion (F15) and is written only as that text. Anything drawn is a folder, a file, a terminal, a tent, a stove, a pole or a diagram, never a figure: the old deck's two person icons (F12) are gone.
- **Forward references are dropped** on screen. The source's closing pointers (the next project, the Cargo documentation link, the editor and offline notes) are not shown, and the voice says none of them.
- **Commands, code, terminal output and compiler messages are exact.** Every Rust snippet, command, terminal line and compiler message on screen is the one the old deck showed, from the real 1.98.1 runs, or the source's own (the install one-liner, `xcode-select --install`, `echo $PATH`, the Windows names, `git clone example.org/someproject`). No output is invented (Appendix A). Long lines are cut only where the old deck cut them, shown with "…" (`/…/hello_cargo`, the `note:` line, the install script's progress). Version numbers are labelled *yours will differ* (S1.3, and S3.1 too; Appendix D). Anything drawn that is not real output is labelled: the camp pictures (*illustration*), the step boxes and bars that stand for what Cargo does (*sketch*), the placeholder address in S4.3 (*for example*).
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (20.32 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "prints" (22.56 s)*). Nothing is scheduled past a scene's recorded end.
- **Three pause beats** (S2.5, S3.6 and S4.2, frames F11, F18 and F22), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a command creates on disk, what the compiler checks and where its caret points, which step Cargo skips, where the executable lands, what a section heading governs. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-4 starts from S2-3's program; S3-4 recalls S3-2's tent and S2-1's folder; S3-5 builds on S3-4's folder view; S4-1 recalls S3-5's `debug/`; S4-4 recalls S1-1's kit list and S0-1's guy line).
  - The metaphor world of this video is **setting up camp**: what you install is a kit list, ticked off; the linker is the shock cord that pulls pole sections into one pole; a compiled program is a freestanding tent that needs nothing on the other side; `cargo new` is a pop-up tent that pitches itself; Cargo's layout is an inner tent for the code and a porch for everything else; the first run is a camp stove that lights on the first try. Plain code motion (a caret under an error, a `$` stepping out of a command, a path growing folder by folder) needs no metaphor. Nothing is borrowed from the other worlds of this series (a market stall, a piano tuner's workshop, a classroom, a canal, moving house, a bicycle share, a cutting room, a drawing office, a driving school) or of earlier videos (control tower, search parties, workshop, recording studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border/notary, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or *VERIFIED* stamp; no split-flap board, label printer, manifest or shipping container; no trail markers or signposts.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `paper` (S1-1): the toolchain as a camp kit list on paper, so what rustup installs reads as a list of kit, not as terminal output;
    - `halftoneLinearGradient` (S1-2): separate dots grading into solid colour along the joined tent pole, the compiler's pieces becoming one executable;
    - `tvSignalOff` (S1-4): the installed kit collapsing to a line and a dot, the way an old television switches off, as `rustup self uninstall` removes everything;
    - `shatter` (S2-5): the build that worked breaking apart when a second line follows the missing semicolon;
    - `zoomBlur` (S4-1): the release build's speed, a streak outward from *faster to run*;
    - `blur` (S4-2): the debug build's stopwatch out of focus, because timing it tells you little.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½. Inside commands and output, characters stay exactly as printed (`--`, `` ` ``, `…`, `\`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:47.0 of recorded speech (706.99 s over 24 frames, including three 4 s pauses), about **12:03** with ~0.65 s per scene for tails and gaps. 5 sections, 24 slides. |
| **Assumed audience** | Someone who has programmed in another language and used a terminal, but never Rust. |
| **Thesis** | Three tools get you from nothing to a running program. rustup installs and updates the toolchain. rustc compiles one file into an executable that runs on its own. Cargo wraps the compiler in a project layout and a handful of commands (new, build, run, check, and a release build) that work the same on every machine. |
| **One-line answer** | Install with rustup, check with `rustc --version`, start with `cargo new`, and loop on `cargo check` and `cargo run`. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **rustup:** the command-line tool that installs and manages Rust versions and their tools. **Toolchain:** what it installs: `rustc`, `cargo`, `rustfmt`, the standard library and its docs.
- **rustc:** the compiler. **Linker:** joins the compiler's output into one file you can run. **Executable:** that file.
- **Prompt** `$`: not typed; lines without it are output. **PATH:** where the shell looks for commands.
- **`main`:** the first code that runs. **Macro:** code that writes code; called with `!`. **Expression**, ended by `;`. **rustfmt:** the formatter.
- **Compiled ahead of time.**
- **Cargo:** build system and package manager. **Dependencies:** libraries your code needs. **Crates:** packages of Rust code. **TOML:** Tom's Obvious, Minimal Language. **Edition:** `"2024"`.
- **Profiles:** `dev` (unoptimized, with debug info) and `release` (optimized). **`Cargo.lock`:** the exact version of every dependency.

### Notation on screen
- **Code and commands in JetBrains Mono with ligatures off,** so `--`, `::`, `=>` and `!` look as typed. At most 7 lines in a card (`Cargo.lock`, S3.5).
- **Terminal lines** start with a dim `$ ` for what you type; output lines have none, exactly as the voice explains in S1.3. Cargo's status words (`Creating`, `Compiling`, `Checking`, `Finished`, `Running`) are right-aligned as Cargo prints them, in green bold.
- **Compiler messages** are shown as rustc prints them, cut only where the old deck cut them.
- **Captions are plain English,** at most ~3 lines beside a card. Lists build one item at a time.
- **Spoken forms:** rust-up, rust-C, rust-format, print-line, main dot R-S, dash dash release, Cargo dot toml, Cargo dot lock, target slash debug, dot slash main. The screen always writes the code form (Appendix B).

### Visual language
One palette for all ten Rust videos, built on the Remotion kit's colours (`products/verified-rust/kit/remotion/src/kit.tsx`, `C`):
- **Ground and type:** ground #16181d, panels #1f232b, warm white text #f3efe6, dim text #a3a9b6; Figtree for words, JetBrains Mono for code.
- **Rust code, token by token:**
  - keywords violet #b39dff (`fn`, `let`, `mut`);
  - types teal #5ec4b6;
  - values and literals gold #ffbf5e, strings included, as the old deck had them (its highlighter drew strings and numbers alike in gold);
  - functions and macros blue #6aa9ff (`main`, `println!`);
  - comments dim #a3a9b6.
- **Compiler and terminal:**
  - errors red #ff6b6b (`error[E0423]`, the caret row);
  - warnings gold #ffbf5e (none in this video);
  - `help:` teal #5ec4b6, the `-->` and line-number gutter blue #6aa9ff;
  - success green #5fd99a (Cargo's status words, `Hello, world!`, ✓);
  - commands blue #6aa9ff (`rustup`, `rustc`, `cargo` as tools);
  - terminal panels a darker ground #111318 with a slate #9aa3b5 title strip.
- **Files and folders:** source files orange #e08a5b (the kit's orange, in place of the old deck's rust #f0845a); folders slate #9aa3b5 with a trailing `/`; the executable gold #ffbf5e; `Cargo.toml` and `Cargo.lock` teal #5ec4b6, as the old deck had them.
- **The countdown ring** is amber, the kit's #ffbf5e, and appears only in S2.5, S3.6 and S4.2.
- **The camp is drawn flat:** thin line work in slate #9aa3b5 and dim ink on the dark ground, one accent colour at a time; tents as simple outlines (a dome, a pop-up, a plan view with inner and porch), poles as segmented lines, a stove as a burner ring on three legs. No people, no brand names or logos.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Rust code card.** A dark panel #1f232b with a thin orange edge, a filename tab above it (`main.rs`, `src/main.rs`), Rust coloured token by token as above. Its TOML variant (teal edge; `[headings]` teal, keys warm white, `=` dim, values gold, comments dim) holds `Cargo.toml` (S3.3) and `Cargo.lock` (S3.5). Every slide that shows Rust uses it.
2. **The terminal card.** A darker panel #111318 with a title strip and three dim dots; commands after a dim `$ `, output without one, Cargo's status words green. Commands type in; output prints line by line, never faster than the voice reads it. Used on most slides.
3. **The compiler message card.** A darker panel with a red left rule, showing a rustc message as rustc prints it: the red `error[…]:` headline, the blue `-->` location and gutter, the source line, the red caret row with its label, and the teal `help:` line. Used for E0423 (S2.4) and the missing semicolon (S2.5).
4. **The countdown ring.** Amber, top-right, empties over exactly 4 s with a soft *tick* on 4, 3, 2, 1 and a short chime as it empties; it runs only through the `<gap 4>` of S2.5, S3.6 and S4.2. Nothing else is in the top-right while it is up.
5. **The folder view.** A small file tree in a slate frame: folders slate with `/`, files orange, the executable gold, items appearing where the commands put them. First drawn in S0.1; appears in S2.1, S2.2, S3.2, S3.4, S3.5 and S4.1.

### Running examples (all from the old deck, from the real runs)
- **The hello program** (S2.2–S2.5, S3.4):
  ```rust
  fn main() {
      println!("Hello, world!");
  }
  ```
- **The project `hello_cargo`**, from `cargo new` (S3.2) through `Cargo.toml` (S3.3), `cargo build` and `Cargo.lock` (S3.5), `cargo run` (S3.7), `cargo check` (S3.8) and `cargo build --release` (S4.1).
- **The two executables** `target/debug/hello_cargo` and `target/release/hello_cargo` (S3.5, S4.1, S4.2).

### Pause beats (4 s countdown ring)
1. **S2.5, drop the semicolon.** The hello program with the `;` taken off the `println!` line. *Does the program still compile?* *(It does, and it still prints hello, world. The semicolon separates one expression from the next, and here nothing comes next. Add a second print line after it, though, and the compiler complains: it expected a semicolon, and found print-line instead.)*
2. **S3.6, will it compile again?** *You've just built the project. Without changing anything, you now run cargo run. Will Cargo compile it again?* *(No. Cargo sees that no source file has changed since the last build, so the executable is already up to date, and it goes straight to running it.)*
3. **S4.2, which build do you time?** *You want to measure how fast your program runs. Which executable should you time?* `target/debug/hello_cargo` or `target/release/hello_cargo`. *(The release one, built with cargo build dash dash release, in target slash release. The debug build skips optimizations, so timing it tells you little about the program's real speed.)*

---

## S0. Cold open (~0.6 min) *[p. 23]*

**S0.1: An empty folder, then a running program**
- Left: an empty folder, `~/projects/`. Right, a few minutes later: a Rust program, built and running, printing `Hello, world!`.
  ```console
  $ cargo run
     Compiling hello_cargo v0.1.0 (/…/hello_cargo)
      Finished `dev` profile …
       Running `target/debug/hello_cargo`
  Hello, world!
  ```
- Between the two, three tools: rustup installs Rust; rustc is the compiler; Cargo builds and runs whole projects.

*Voiceover (recorded, F01, 21.68 s; cues s1 2.56 · s2 9.80):*
> On the left, an empty folder. {s1} On the right, a few minutes later: a Rust program, built and running, printing hello, world. {s2} Between the two sit three tools. Rust-up, which installs Rust. Rust-C, the compiler. And Cargo, which builds and runs whole projects. Let's take them in order.

*Animation, slide S0-1 · An empty folder, then a running program*
- On "left," (0.24 s) the folder view (recurring 5) opens on the left third as a dashed outline labelled `~/projects/`; on "empty" (1.12 s) a dim *(empty)* sets inside it.
- s1 (2.56 s): on "right," (2.80 s) the terminal card (recurring 2) opens on the right and `$ cargo run` types in; on "built" (6.16 s) the `Compiling` and `Finished` lines print, on "running," (7.00 s) the `Running` line; on "hello," (8.16 s) green `Hello, world!` prints.
- **The device: a guy line pegged down at three points.** s2 (9.80 s): on "Between" (9.80 s) a taut line (*illustration*: a tent's guy line) draws from the folder's corner to the terminal's; on "three" (10.80 s) three faint peg marks appear along it. Each peg is driven in as its tool is named, its label set under it: on "Rust-up," (12.16 s) blue `rustup`, *installs Rust*; on "Rust-C," (14.64 s) `rustc`, *the compiler*; on "Cargo," (17.04 s) `cargo`, *builds and runs projects*.
- On "order." (21.04 s) the first peg glows once; nothing else moves.

**S0.2: Title: One Command Away**
- The title, *One Command Away*, and the subtitle *Rust, from install to cargo run*.
- Three stops: 1 `rustup`, install; 2 `rustc`, compile one file by hand; 3 `cargo`, build projects with a handful of everyday commands.

*Voiceover (recorded, F02, 15.12 s; cues s1 1.92):*
> One command away. {s1} First we'll install the toolchain with rust-up. Then we'll compile one file by hand with rust-C, to see what really happens. And then we'll let Cargo do it for us, with a handful of commands you'll use every day.

*Animation, slide S0-2 · Title: One Command Away*
- On "One" (0.00 s) the title *One Command Away* sets large in the upper third; on "away." (0.88 s) the subtitle *Rust, from install to cargo run* sets under it.
- **The device: three stuff sacks cinched shut as they are named.** s1 (1.92 s): three soft stuff sacks (*illustration*) stand open in a row below, numbered 1, 2, 3. On "install" (2.60 s) the first takes its tag, `rustup` · *install*, and on "rust-up." (3.84 s) its drawstring pulls tight.
- On "compile" (5.28 s) the second takes `rustc` · *compile one file*, cinching on "rust-C," (7.20 s); on "Cargo" (11.04 s) the third takes `cargo` · *build projects*, cinching on "commands" (13.12 s).
- On "day." (14.56 s) the first sack lifts a little, ready to go; nothing else moves.

---

## S1. Installing with rustup (~2.4 min) *[pp. 23–25]*

**S1.1: rustup installs the toolchain**
- rustup is a small command-line tool that manages Rust versions and the tools that come with them. On Linux or macOS, one line downloads an install script and runs it:
  ```console
  $ curl --proto '=https' --tlsv1.2 https://sh.rustup.rs -sSf | sh
  …
  Rust is installed now. Great!
  ```
- What you get is a toolchain: `rustc` (the compiler), `cargo` (build tool, package manager), `rustfmt` (code formatter), and the standard library with its docs.
- Windows: the installer from rust-lang.org; it asks for Visual Studio, which brings the linker and native libraries.

*Voiceover (recorded, F03, 40.08 s; cues s1 17.44 · s2 29.84):*
> Rust is installed with rust-up, a small command-line tool that manages Rust versions and the tools that come with them. On Linux or macOS it's one line in a terminal, which downloads an install script and runs it. When it's done, it says: Rust is installed now. Great! {s1} What you get is a toolchain. Rust-C, the compiler. Cargo, the build tool. Rust-format, a code formatter. And the standard library, with a local copy of its reference pages. {s2} On Windows, use the installer from the Rust website instead. Along the way it asks you to install Visual Studio, which supplies the linker and the native libraries Rust needs.

*Animation, slide S1-1 · rustup installs the toolchain*
- On "rust-up," (1.28 s) a blue `rustup` heading sets top-left; on "manages" (3.84 s) its caption, *manages Rust versions and their tools*. On "terminal," (9.68 s) the terminal card (recurring 2), titled *Linux or macOS*, opens and the `curl` line types in; on "downloads" (10.72 s) a dim `…` prints under it; on "Rust" (14.64 s) green `Rust is installed now. Great!` prints.
- **The device: a kit list on paper (`paper`).** s1 (17.44 s): on "toolchain." (18.48 s) a packing list unrolls under the terminal (*illustration*), headed *what you get*, with four empty tick boxes down its left edge; the `paper` texture lies on it from 18.48 s to 24.88 s, so it reads as a camp kit list, not as output.
- Each line writes in and its box ticks as it is named: on "Rust-C," (19.60 s) orange-edged `rustc` *the compiler*; on "Cargo," (21.60 s) `cargo` *build tool, package manager*; on "Rust-format," (23.44 s) `rustfmt` *code formatter*; on "formatter." (24.88 s) the texture eases off, and on "standard" (26.08 s) the last line, *the standard library + its docs*, ticks on the plain list.
- s2 (29.84 s): on "Windows," (30.00 s) a slate card sets beside the list, headed *Windows*; on "installer" (31.04 s) *the installer from rust-lang.org*; on "Visual" (35.60 s) *it asks for Visual Studio:*; on "linker" (37.44 s) *the linker and native libraries*.

**S1.2: The linker**
- Rust also needs a linker: the compiler's output comes in pieces, and the linker joins them into a single file you can run. You very likely have one already.
- Linker errors? Install a C compiler, which brings a linker with it:
  - macOS: `$ xcode-select --install`;
  - Linux: GCC or Clang from your distribution (Ubuntu: `build-essential`);
  - Windows: Visual Studio already covered it.
- A C compiler helps anyway: some common Rust packages depend on C code and need one to build.

*Voiceover (recorded, F04, 37.04 s; cues s1 10.32 · s2 30.08):*
> Rust also needs a linker. The compiler's output comes in pieces, and the linker joins them into a single file you can run. You very likely have one already. {s1} If you see linker errors, install a C compiler, which brings a linker with it. On macOS, that's x-code select, dash dash install. On Linux, GCC or Clang from your distribution: on Ubuntu, the build essential package. On Windows, Visual Studio already covered it. {s2} A C compiler is worth having anyway, because some common Rust packages depend on C code and need one to build.

*Animation, slide S1-2 · The linker*
- On "linker." (1.32 s) a violet box labelled `linker` sits at the centre; on "pieces," (3.92 s) three short tent-pole sections (*illustration*) lie apart at its left, each tagged dim *compiled piece*.
- **The device: shock-corded pole sections pulled into one pole (`halftoneLinearGradient`).** On "joins" (5.44 s) the cord inside them tightens and the three sections slide through the linker box, seating end to end into one long pole tagged gold *one executable*. From 5.44 s to 7.44 s the `halftoneLinearGradient` runs along the pole, loose dots at its left end grading to solid colour at its right, so the separate pieces read as becoming one; on "run." (7.44 s) it eases off, leaving a plain solid pole. On "already." (9.60 s) a small green ✓ *you likely have one*.
- s1 (10.32 s): on "errors," (11.36 s) the pole dims; on "C" (12.72 s) a caption, *a C compiler brings a linker*. Three rows set in as each system is named: on "macOS," (15.60 s) `macOS` and a terminal line `$ xcode-select --install`; on "Linux," (20.16 s) `Linux` *GCC or Clang*, and on "Ubuntu," (24.52 s) *(Ubuntu: build-essential)*; on "Windows," (27.04 s) `Windows` *comes with Visual Studio*.
- s2 (30.08 s): on "anyway," (31.80 s) a dim caption, *a C compiler helps anyway:*; on "depend" (34.24 s) it continues, *some Rust packages build C code*.

**S1.3: Did it work?**
- Check the install:
  ```console
  $ rustc --version
  rustc 1.98.1 (48a229cea 2026-09-01)
  ```
  The `$` is the prompt: don't type it. Lines without one are what the command printed.
- Three parts: the version number, the commit hash the compiler was built from, and that commit's date. Yours will differ; any recent stable version is fine.
- Command not found? Rust's folder isn't on your PATH. `$ echo $PATH` shows what is.

*Voiceover (recorded, F05, 32.64 s; cues s1 13.84 · s2 24.24):*
> To check, run rust-C dash dash version. A word on how commands appear: the dollar sign is the prompt. You don't type it, and lines without one are what the command printed. {s1} You should see a version number, the commit the compiler was built from, and that commit's date. Yours will differ from this one, and any recent stable version is fine. {s2} If the command isn't found, the usual cause is that Rust's folder isn't on your PATH. Echo dollar PATH shows what is.

*Animation, slide S1-3 · Did it work?*
- On "run" (0.96 s) the terminal card opens and `$ rustc --version` types in; on "version." (3.92 s) the reply prints, `rustc 1.98.1 (48a229cea 2026-09-01)`.
- **The device: the prompt stepping out into the margin.** On "dollar" (7.60 s) the `$` takes an amber ring; on "prompt." (8.64 s) it lifts out of the line and steps left into the card's margin, where it stays as a dim gutter mark, captioned *the prompt*; on "type" (9.76 s) the caption extends, *don't type it*. On "printed." (12.80 s) the reply line, which has no `$`, takes a dim label *output*.
- s1 (13.84 s): three brackets draw under the reply as its parts are named: on "version" (14.48 s) orange under `1.98.1`, *version*; on "commit" (15.76 s) violet under `48a229cea`, *commit hash*; on "date." (18.96 s) teal under `2026-09-01`, *commit date*. On "differ" (20.16 s) a dim note, *yours will differ*.
- s2 (24.24 s): on "found," (25.28 s) a slate card sets below, *command not found?*; on "PATH." (28.88 s) *Rust's folder isn't on your PATH*; on "Echo" (29.84 s) `$ echo $PATH` types into the card.

**S1.4: Keeping it current**
- Three more rustup commands:
  ```console
  $ rustup update
  $ rustup doc
  $ rustup self uninstall
  ```
  The newest stable release; the reference pages installed with Rust, standard library included, offline in your browser; removing Rust and rustup completely.
- Updating is safe by design: code that compiles on one stable version keeps compiling on newer ones. Error messages and warnings may change, usually for the better.

*Voiceover (recorded, F06, 34.80 s; cues s1 20.96):*
> Three more rust-up commands are worth knowing. Rust-up update brings you to the newest stable release. Rust-up doc opens the reference pages installed with Rust, the standard library's included, in your browser, and it works offline. And rust-up self uninstall removes Rust and rust-up completely. {s1} Updating is safe by design. Rust promises that code which compiles on one stable version keeps compiling on newer ones. What can change is the wording of error messages and warnings, and those usually get better.

*Animation, slide S1-4 · Keeping it current*
- On "Three" (0.00 s) three blue command cards set in a row, empty. On "update" (3.44 s) the first types `$ rustup update`, captioned on "newest" (4.80 s) *the newest stable release*; on "doc" (7.28 s) the second types `$ rustup doc`, captioned on "offline." (14.68 s) *reference pages, offline, in a browser*.
- **The device: the installed kit switched off (`tvSignalOff`).** On "uninstall" (16.88 s) the third card types `$ rustup self uninstall`, and a small thumbnail of S1-1's kit list (callback) sits inside it. On "removes" (17.76 s) the thumbnail collapses to a bright horizontal line and then a dot, the way an old television switches off, through `tvSignalOff`, 17.76–19.60 s; on "completely." (19.60 s) the card is left showing only its caption, *removes Rust and rustup*.
- s1 (20.96 s): on "safe" (21.92 s) a green card opens across the lower half. On "promises" (23.92 s) a small code card holding three grey bars (*illustration*: any code that compiles) sits at its left, and a row of three release tiles, *stable*, *newer*, *newer* (*illustration*, no numbers), slides under it; on "keeps" (27.28 s) each tile lights green as the card passes over it, and on "newer" (28.32 s) the line sets: *code that compiles keeps compiling on newer stable Rust*.
- On "wording" (30.72 s) a dim strip under the card rewords itself once, letters shuffling into *error messages and warnings may change*; on "better." (34.16 s) *usually for the better*.

---

## S2. A first program with rustc (~3.4 min) *[pp. 25–28]*

**S2.1: A file called main.rs**
- A folder for projects, and a `hello_world` folder inside it. Rust doesn't care where code lives; this keeps things tidy.
  ```console
  $ mkdir ~/projects
  $ cd ~/projects
  $ mkdir hello_world
  $ cd hello_world
  ```
- In it, a file called `main.rs`: Rust source files always end in `.rs`.
- More than one word in a file name: join them with an underscore, `hello_world.rs`, not `helloworld.rs`.

*Voiceover (recorded, F07, 32.00 s; cues s1 14.56 · s2 21.92):*
> Now a first program, built by hand. Make a folder for your projects, and inside it a folder called hello world, with an underscore. Rust doesn't care where your code lives; this just keeps things tidy. {s1} In it, create a file called main dot R-S. Rust source files always end in dot R-S. {s2} When a file name has more than one word, the convention is to join the words with an underscore: hello underscore world dot R-S, rather than the words run together.

*Animation, slide S2-1 · A file called main.rs*
- On "hand." (2.48 s) the terminal card opens on the left and the folder view (recurring 5) on the right, empty.
- **The device: the view stepping into each folder as `cd` runs.** On "folder" (4.16 s) `$ mkdir ~/projects` types and a slate `projects/` appears in the folder view; on "projects," (4.88 s) `$ cd ~/projects` types and the view pushes in until `projects/` fills it. On "inside" (6.00 s) `$ mkdir hello_world` types and `hello_world/` appears inside; on "called" (7.04 s) `$ cd hello_world` types and the view pushes in again. On "underscore." (8.80 s) the `_` of `hello_world` glows gold; on "tidy." (13.64 s) a breadcrumb `projects/ › hello_world/` sets over the view.
- s1 (14.56 s): on "create" (15.28 s) an empty orange file `main.rs` drops into `hello_world/`; on "R-S." (17.28 s) its `.rs` underlines; on "always" (19.72 s) a caption, *.rs: every Rust source file*.
- s2 (21.92 s): on "join" (25.12 s) a dim tile `helloworld.rs` sets below the view; on "underscore:" (26.08 s) a gold `_` slides in between `hello` and `world`, pushing them apart, and the tile turns green, `hello_world.rs` ✓. On "together." (31.36 s) a red-crossed copy of `helloworld.rs` ✗ sets dim under it.

**S2.2: Compile, then run**
- The program, in `main.rs`:
  ```rust
  fn main() {
      println!("Hello, world!");
  }
  ```
- Compile, list, run:
  ```console
  $ rustc main.rs
  $ ls
  main  main.rs
  $ ./main
  Hello, world!
  ```
  `rustc` prints nothing when it succeeds; a new file, `main`, with no extension, appears beside the source: the executable.
- Windows: `main.exe`, plus `main.pdb` (debugging information); run it with `.\main`.

*Voiceover (recorded, F08, 37.44 s; cues s1 5.36 · s2 20.32 · s3 27.12):*
> Type these three lines into main dot R-S. We'll take them apart in a moment. {s1} To compile, run rust-C main dot R-S. When it succeeds, it prints nothing. But list the folder and there's a new file beside the source: main, with no extension. That's the executable. {s2} Run it with dot slash main, and it prints hello, world. You've written and run a Rust program. {s3} On Windows the executable is called main dot exe, a main dot P-D-B file holds debugging information, and you run it with dot backslash main.

*Animation, slide S2-2 · Compile, then run*
- On "Type" (0.00 s) the Rust code card (recurring 1) opens with the tab `main.rs`, and the three lines type in, the last finishing on "R-S." (2.40 s). On "apart" (3.92 s) the card settles to the left half.
- s1 (5.36 s): on "run" (6.40 s) the terminal card opens on the right and `$ rustc main.rs` types; on "nothing." (11.84 s) the line under it stays empty but for the cursor. On "list" (12.96 s) `$ ls` types. The folder view (recurring 5) under the terminal holds `main.rs` alone; on "new" (14.40 s) a second file slides out from behind it to sit beside it; on "main," (16.40 s) it is labelled gold `main` and the `ls` output prints `main  main.rs`; on "extension." (17.44 s) a dashed empty box after `main`, where an extension would go, fades away; on "executable." (19.12 s) the caption *the executable*.
- **The device: a camp stove that lights on the first try.** s2 (20.32 s): on "dot" (20.88 s) `$ ./main` types; on "main," (21.60 s) a small camp stove (*illustration*: a burner ring on three legs) sits under the terminal, its burner dark. On "prints" (22.56 s) the burner catches in one go, a ring of blue flame, and in the same frame `Hello, world!` prints green in the terminal. On "program." (26.00 s) a green ✓, *written and run*.
- s3 (27.12 s): on "Windows" (27.28 s) a slate card sets along the bottom; on "exe," (30.00 s) `main.exe`; on "P-D-B" (32.00 s) `main.pdb` *debugging information*; on "backslash" (36.16 s) `.\main`.

**S2.3: The shape of a program**
- `fn main` declares a function named `main`. `main` is special: it is always the first code that runs in a Rust program.
- The empty parentheses `()`: no parameters; nothing follows them, so it returns nothing.
- The body sits in curly brackets, required round every function body. By convention the opening bracket goes on the same line as the declaration, one space before it; `rustfmt`, installed along with the compiler, lays code out in the standard style.

*Voiceover (recorded, F09, 35.52 s; cues s1 9.92 · s2 16.40 · s3 21.68):*
> Let's read it. Fn main declares a function named main. Main is special: it's always the first code that runs in a Rust program. {s1} The empty parentheses mean it takes no parameters, and since nothing follows them, it returns nothing. {s2} The body sits in curly brackets, which Rust requires around every function body. {s3} By convention, the opening bracket goes on the same line as the declaration, with one space before it. You needn't memorise rules like that: rust-format, installed along with the compiler, lays code out in the standard style for you.

*Animation, slide S2-3 · The shape of a program*
- On "read" (0.32 s) the code card fills the left two-thirds with the program at large size. On "Fn" (1.36 s) `fn` lights violet; on "main" (1.80 s) `main` lights blue.
- **The device: the run entering at `main`.** On "first" (7.20 s) a small green start marker ▶ (*illustration*) drops into the gutter beside line 1; on "runs" (7.92 s) a thin green line runs from it down through the body to the closing `}`, the path a run takes; caption *main: the first code to run*.
- s1 (9.92 s): on "parentheses" (10.40 s) `()` takes a teal box; on "no" (11.84 s) the box's empty inside flashes, captioned *no parameters*; on "follows" (13.92 s) the space between `)` and `{` takes a dim bracket, captioned on "returns" (15.12 s) *nothing follows: returns nothing*.
- s2 (16.40 s): on "curly" (17.52 s) the two braces light gold; on "brackets," (17.92 s) a gold outline joins them round the body line; on "requires" (19.40 s) the caption *the body: curly brackets required*.
- s3 (21.68 s): on "opening" (22.80 s) the `{` pulses; on "space" (26.32 s) a small gauge marks the single space between `)` and `{`, *1 space*. On "rust-format," (30.08 s) a blue card sets below, `rustfmt` *formats code in the standard style*; on "installed" (31.20 s) *it came with the compiler*.

**S2.4: The line that does the work**
- The body is one line: `println!("Hello, world!");`.
- `println!` with `!` is a macro, not an ordinary function: macros are code that writes code, and the `!` says you're calling one. The string `"Hello, world!"` is the argument. The `;` says the expression is over and the next can begin; most lines of Rust end that way.
- Leave off the `!` and the compiler stops you, and suggests the fix:
  ```text
  error[E0423]: expected function, found macro `println`
   --> main.rs:2:5
  2 |     println("Hello, world!");
    |     ^^^^^^^ not a function
  help: use `!` to invoke the macro
  ```

*Voiceover (recorded, F10, 39.36 s; cues s1 4.00 · s2 15.64 · s3 21.20 · s4 29.36):*
> The body is a single line, and it does all the work. {s1} Print-line, with an exclamation mark, is a macro rather than an ordinary function. Macros are code that writes code, and the exclamation mark is how you can tell you're calling one. {s2} Inside the parentheses is the string, hello, world, passed as the argument to print. {s3} The line ends with a semicolon, which says this expression is over and the next one can begin. Most lines of Rust end that way. {s4} Leave off the exclamation mark, and the compiler stops you: it expected a function, but found a macro. And it suggests the fix: add the exclamation mark.

*Animation, slide S2-4 · The line that does the work*
- On "body" (0.24 s) S2-3's program sits in the code card (callback); on "single" (0.96 s) its first and last lines fold away and the body line grows to fill the card: `println!("Hello, world!");`.
- s1 (4.00 s): on "exclamation" (5.12 s) the `!` lights blue; on "macro" (6.92 s) the caption *a macro, not a function*. On "writes" (10.88 s) a short stack of grey bars (*illustration*: the code a macro writes, no text) unfolds downward from `println!`, and on "code," (11.28 s) folds back into it; on "tell" (13.76 s) the `!` pulses once.
- s2 (15.64 s): on "string," (17.04 s) the string takes a gold underline; on "argument" (19.44 s) the caption *the argument*. s3 (21.20 s): on "semicolon," (22.24 s) the `;` lights teal; on "over" (24.48 s) the caption *the expression ends here*; on "Most" (26.96 s) a dim *most lines end this way*.
- **The device: the `!` lifted out, and the compiler's help putting it back.** s4 (29.36 s): on "Leave" (29.36 s) the `!` lifts out of the line and hangs above the gap it left. On "stops" (31.84 s) the compiler message card (recurring 3) sets below with its five lines; on "expected" (33.20 s) the red headline lights, and the caret row `^^^^^^^ not a function` draws left to right under `println`.
- On "fix:" (36.80 s) the `help:` line lights teal; on "add" (37.80 s) the hanging `!` drops back into its gap after `println`, and on "mark." (38.80 s) the line takes a green ✓.

**S2.5: Pause: drop the semicolon** *(pause beat)*
- Question: take the semicolon off the `println!` line. Does the program still compile?
  ```rust
  fn main() {
      println!("Hello, world!")
  }
  ```
- Answer: yes, and it still prints `Hello, world!`. The semicolon separates one expression from the next, and here nothing comes next.
- With a second line after it, it does not:
  ```rust
  fn main() {
      println!("Hello, world!")
      println!("Bye");
  }
  ```
  `error: expected `;`, found `println``

*Voiceover (recorded, F11, 27.31 s; cues s1 9.87 · s2 19.21; pause 5.88–9.87):*
> Here's one to try. Take the semicolon off that line. Does the program still compile? `<gap 4>` {s1} It does, and it still prints hello, world. The semicolon separates one expression from the next, and here nothing comes next. {s2} Add a second print line after it, though, and the compiler complains: it expected a semicolon, and found print-line instead.

*Animation, slide S2-5 · Pause: drop the semicolon*
- On "try." (0.64 s) a gold question card sets in on the left with the hello program; on "semicolon" (1.92 s) the `;` at the end of line 2 lifts out and falls away; on "compile?" (5.12 s) *Does it still compile?* sets under the code.
- Pause, 5.88–9.87 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- s1 (9.87 s): on "does," (10.27 s) a green ✓ *yes* beside the card; on "prints" (11.47 s) a terminal line under it prints green `Hello, world!`. On "nothing" (17.55 s) a dashed empty slot opens after line 2, captioned *nothing comes after it*.
- **The device: the working build shattering (`shatter`).** s2 (19.21 s): on "second" (19.67 s) a second code card sets below with `println!("Bye");` as its third line. On "complains:" (22.35 s) the green `Hello, world!` and its ✓ shatter into shards that fall away, 22.35–23.40 s; on "expected" (23.83 s) the compiler message card (recurring 3) sets in its place, `error: expected `;`, found `println``; on "found" (25.39 s) a red caret marks the meeting point of line 2's `)` and line 3's `println`.

**S2.6: Compiled ahead of time**
- Compiling and running were two separate steps. Rust is compiled ahead of time: `main.rs` → `rustc` → `main`, and the executable stands on its own. Hand it to someone who has never installed Rust, and it runs.
- A Ruby, Python or JavaScript file (`.rb`, `.py`, `.js`) needs that language installed to run; in return, one command runs it straight from the source.
- A trade-off: two steps for you, nothing extra for the person running it.

*Voiceover (recorded, F12, 30.56 s; cues s1 12.72 · s2 23.52):*
> Notice that compiling and running were two separate steps. Rust is compiled ahead of time, and the executable stands on its own: you can hand it to someone who has never installed Rust, and it runs. {s1} Hand someone a Ruby, Python or JavaScript file instead, and they need that language installed to run it. In return, you can run those straight from the source with one command. {s2} So it's a trade-off, like most things in language design: two steps for you, nothing extra for the person running it.

*Animation, slide S2-6 · Compiled ahead of time*
- On "two" (2.40 s) two blue chips sit apart, `rustc main.rs` and `./main`; on "steps." (3.20 s) a dim *1* and *2* tag them.
- **The device: a freestanding tent.** On "ahead" (5.44 s) a row draws above them: orange `main.rs` → blue `rustc` → gold `main`. On "stands" (7.28 s) `main` lifts off and is set down on a second machine (*illustration*: a laptop outline labelled *no Rust installed*) as a small freestanding dome tent: no pegs, no lines, nothing holding it up but itself. On "runs." (11.68 s) a green ✓, *it runs*.
- s1 (12.72 s): three file chips set in a row below, as named: on "Ruby," (13.56 s) `.rb`, on "Python" (14.16 s) `.py`, on "JavaScript" (14.72 s) `.js`. On "need" (16.88 s) they become one flat tarp (*illustration*) lying slack on the other machine; on "installed" (17.60 s) two posts labelled *the language, installed* rise under it and only then does it stand. On "return," (19.60 s) a dim caption: *but one command runs it from source*.
- s2 (23.52 s): on "trade-off," (24.28 s) a gold card sets between the two rows; on "two" (27.20 s) *two steps for you*; on "nothing" (28.56 s) *nothing extra for them*.

---

## S3. Cargo (~3.8 min) *[pp. 28–30]*

**S3.1: A build system and a package manager**
- `rustc` on its own is fine for one file. Real projects grow: more files, and libraries written by other people.
- Cargo is Rust's build system and package manager: it builds your code, downloads the libraries your code depends on (dependencies), and builds those too. Almost every Rust project uses it.
- rustup installed it with the compiler:
  ```console
  $ cargo --version
  cargo 1.98.1 (797e8a9bc 2026-08-05)
  ```

*Voiceover (recorded, F13, 28.48 s; cues s1 22.76):*
> Rust-C on its own is fine for one file. Real projects grow: more files, and libraries written by other people. For that there's Cargo, Rust's build system and package manager. It builds your code, downloads the libraries your code depends on, called dependencies, and builds those too. Almost every Rust project uses it. {s1} Rust-up installed it along with the compiler. Cargo dash dash version confirms it's there.

*Animation, slide S3-1 · A build system and a package manager*
- On "Rust-C" (0.00 s) a blue `rustc` chip sits beside one orange file, `main.rs`; on "grow:" (4.24 s) more file outlines gather round it, on "files," (5.52 s) a few more, and on "libraries" (6.24 s) dim library blocks from elsewhere, more than the one chip can take.
- **The device: a camp multi-tool folding out three blades.** On "Cargo," (9.44 s) a folded multi-tool labelled green `cargo` (*illustration*) sets in the centre and the pile slides aside; on "build" (10.88 s) the caption *build system*, on "package" (11.84 s) *and package manager*.
- Each blade swings out and takes its label as said: on "builds" (13.48 s) *builds your code*; on "downloads" (14.56 s) *downloads your dependencies*, and on "dependencies," (17.36 s) a dim gloss under it, *dependencies: libraries your code needs*; on "builds" (18.76 s) *builds those too*. On "Almost" (20.08 s) the open tool settles.
- s1 (22.76 s): on "installed" (23.28 s) the terminal card opens below; on "Cargo" (25.52 s) `$ cargo --version` types; on "confirms" (27.20 s) the reply prints, `cargo 1.98.1 (797e8a9bc 2026-08-05)`, with a dim *yours will differ*.

**S3.2: cargo new**
- `cargo new hello_cargo` makes a project in a new folder of that name:
  ```console
  $ cargo new hello_cargo
      Creating binary (application) `hello_cargo` package
  note: see more `Cargo.toml` keys and their definitions at …
  ```
- Inside: `Cargo.toml`, `src/main.rs`, a Git repository (`.git/`), and a `.gitignore` containing `/target`, which keeps the build output out of version control.
- Inside an existing Git repository, no second repository is started; `--vcs` picks another version control system, or none.

*Voiceover (recorded, F14, 34.72 s; cues s1 8.40 · s2 24.24):*
> Now the same program, the Cargo way. Cargo new hello cargo creates a project in a new folder of that name. {s1} Inside are two files and a folder: Cargo dot toml, and a source folder holding main dot R-S. Cargo also starts a Git repository, with a git ignore file that keeps the build output, the target folder, out of version control. {s2} Run cargo new inside an existing repository, and it doesn't start a second one. And the dash dash V-C-S flag lets you pick another version control system, or none at all.

*Animation, slide S3-2 · cargo new*
- On "Cargo" (3.20 s) the terminal card types `$ cargo new hello_cargo`; on "creates" (5.20 s) the `Creating` line prints, its status word green, and under it the dim `note:` line.
- **The device: a pop-up tent pitching itself.** On "folder" (6.80 s) a folded disc (*illustration*: a pop-up tent in its bag) drops into the folder view (recurring 5); on "name." (7.52 s) it springs open in one motion into a tent outline labelled `hello_cargo/`.
- s1 (8.40 s): its contents set in as named: on "Cargo" (11.32 s) teal `Cargo.toml`; on "source" (12.88 s) slate `src/`; on "main" (14.08 s) orange `main.rs` inside `src/`. On "Git" (17.20 s) a dim `.git/`; on "git" (18.56 s) `.gitignore`; on "target" (21.36 s) its tag writes in, `/target`, and on "out" (22.40 s) a dashed outline labelled `target/` (*illustration*: where the build output will go) sits outside the tent's door, barred: *kept out of version control*.
- s2 (24.24 s): on "existing" (26.08 s) a slate card, *already inside a Git repository?*; on "second" (28.24 s) *no second repository*; on "V-C-S" (30.24 s) `--vcs`; on "another" (31.96 s) *another system*, and on "none" (33.84 s) *or none*.

**S3.3: Cargo.toml**
- `Cargo.toml`, exactly as generated, in TOML (Tom's Obvious, Minimal Language), Cargo's configuration format:
  ```toml
  [package]
  name = "hello_cargo"
  version = "0.1.0"
  edition = "2024"

  [dependencies]
  ```
- `[package]` is a section heading: the lines that follow configure this package. `name`, `version` and `edition` are what Cargo needs to compile it.
- `[dependencies]` lists the packages your code uses; in Rust, packages of code are called crates. This project needs none.

*Voiceover (recorded, F15, 36.72 s; cues s1 10.88 · s2 18.00 · s3 26.40):*
> Here's Cargo dot toml, exactly as generated. It's written in TOML, short for Tom's Obvious, Minimal Language, Cargo's configuration format. {s1} The first line, package in square brackets, is a section heading: the lines that follow configure this package. {s2} Then the three settings Cargo needs to compile it: the name, the version, and the edition of Rust to use, here twenty twenty-four. {s3} The last line opens the dependencies section, where you list other packages your code uses. In Rust, packages of code are called crates. This project needs none.

*Animation, slide S3-3 · Cargo.toml*
- On "Cargo" (0.40 s) the TOML card (recurring 1, teal edge) opens with the six lines; on "generated." (2.80 s) a dim tag, *as generated*.
- On "TOML," (4.64 s) a large `TOML` sets above the card, and each letter unfolds into its word as said: on "Tom's" (6.08 s) *Tom's*, on "Obvious," (6.56 s) *Obvious,*, on "Minimal" (7.20 s) *Minimal*, on "Language," (7.60 s) *Language*; on "configuration" (9.04 s) the words fold back into `TOML`, captioned *Cargo's configuration format*.
- **The device: each heading's reach, drawn down the margin.** s1 (10.88 s): on "package" (12.00 s) `[package]` lights teal; on "heading:" (14.40 s) a teal bracket drops from it into the left margin, and on "follow" (15.76 s) extends down over the three lines below it, stopping at the blank line.
- s2 (18.00 s): on "compile" (19.92 s) the caption *what Cargo needs to compile it*; the three settings light gold as named: on "name," (21.04 s), on "version," (21.76 s), on "edition" (22.92 s); on "twenty" (24.92 s) `"2024"` pulses.
- s3 (26.40 s): on "dependencies" (27.60 s) `[dependencies]` lights green and its bracket drops, and finds no lines under it: a dashed empty slot. On "crates." (34.24 s) the caption *packages of code: crates*; on "none." (36.24 s) the slot is labelled *none yet*.

**S3.4: Everything in its place**
- `src/main.rs` is the hello program again, already written:
  ```rust
  fn main() {
      println!("Hello, world!");
  }
  ```
- Cargo expects source code in `src/`. The top level is for everything else: a read-me, license information, configuration files.
- A project started without Cargo: move the code into `src/`, then `$ cargo init` writes a matching `Cargo.toml`.

*Voiceover (recorded, F16, 31.12 s; cues s1 6.16 · s2 20.48):*
> And source main dot R-S? It's the hello world program again, already written for you. {s1} What's different is where things live. Cargo expects source code inside the source folder. The top level is for everything else: a read-me file, license information, configuration files. There's a place for everything. {s2} If you started a project without Cargo, like our first one, you can convert it: move the code into a source folder, and run cargo init to create a matching Cargo dot toml.

*Animation, slide S3-4 · Everything in its place*
- On "source" (0.32 s) the code card opens with the tab `src/main.rs`; on "again," (4.04 s) the three lines set in at once, unchanged from S2-2; on "written" (4.96 s) a dim tag, *written by cargo new*.
- **The device: an inner tent for the code, a porch for the rest.** s1 (6.16 s): S3-2's tent `hello_cargo/` (callback) sets on the right, seen from above; on "live." (7.92 s) its plan divides into an inner room and a porch (*illustration*). On "source" (9.76 s) the inner room is labelled `src/`, and on "folder." (11.44 s) `main.rs` moves in, captioned *the code*.
- On "top" (12.52 s) the porch is labelled `hello_cargo/` *top level*, and its items set in as named: on "read-me" (14.60 s) *read-me*, on "license" (15.60 s) *license*, on "configuration" (17.16 s) teal `Cargo.toml` *configuration*. On "everything." (19.36 s) the inner room and the porch outline once each.
- s2 (20.48 s): on "without" (21.76 s) a slate card, *a project without Cargo?*; on "first" (23.16 s) S2-1's `hello_world/` with its loose `main.rs` (callback) sits in it. On "move" (25.32 s) `main.rs` slides into a new `src/`; on "init" (28.24 s) `$ cargo init` types; on "toml." (30.48 s) a teal `Cargo.toml` appears beside `src/`.

**S3.5: cargo build**
- Build:
  ```console
  $ cargo build
     Compiling hello_cargo v0.1.0 (/…/hello_cargo)
      Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s
  ```
  The `dev` profile: unoptimized, with debugging information.
- The executable goes in `target/debug`, named after the project:
  ```console
  $ ./target/debug/hello_cargo
  Hello, world!
  ```
- The first build also creates `Cargo.lock` at the top level: the exact version of every dependency. With none, it is short. Cargo keeps it up to date; never edit it by hand.
  ```toml
  # This file is automatically @generated by Cargo.
  # It is not intended for manual editing.
  version = 4

  [[package]]
  name = "hello_cargo"
  version = "0.1.0"
  ```

*Voiceover (recorded, F17, 34.48 s; cues s1 10.00 · s2 20.72):*
> To build, run cargo build. Cargo compiles the project, and reports that it used the dev profile: unoptimized, with debugging information. {s1} The executable doesn't land next to your code this time. It goes in target slash debug, named after the project. Run it from there, and out comes hello, world. {s2} The first build also creates a new file at the top level: Cargo dot lock. It records the exact version of every dependency. With none, it's short. You never edit it by hand; Cargo keeps it up to date.

*Animation, slide S3-5 · cargo build*
- On "build." (1.76 s) the terminal card types `$ cargo build`; on "compiles" (3.20 s) the `Compiling` line prints; on "reports" (4.92 s) the `Finished` line; on "dev" (5.92 s) `` `dev` `` takes a blue box; on "unoptimized," (7.20 s) `[unoptimized + debuginfo]` underlines.
- **The device: the path grown folder by folder.** s1 (10.00 s): the folder view (recurring 5) shows S3-4's project (callback); on "next" (11.52 s) a dashed spot beside `main.rs` in `src/` stays empty and is crossed through, *not here*. On "target" (14.08 s) a new slate folder `target/` grows at the top level; on "debug," (14.80 s) `debug/` grows inside it; on "named" (15.64 s) gold `hello_cargo` drops in.
- On "Run" (17.20 s) a second terminal line types `$ ./target/debug/hello_cargo`, each path segment lighting its folder in the view as it types; on "hello," (19.12 s) `Hello, world!` prints green.
- s2 (20.72 s): on "creates" (21.92 s) a teal `Cargo.lock` appears at the top level of the view; on "lock." (25.04 s) its TOML card opens beside it with the seven lines; on "exact" (26.64 s) the `[[package]]` entry lights. On "short." (30.28 s) the card's bottom edge draws in just under the last line: the whole file, and no longer. On "never" (31.20 s) a dim caption, *never edited by hand*; on "Cargo" (33.08 s) *Cargo keeps it up to date*.

**S3.6: Pause: will it compile again?** *(pause beat)*
- Question: you've just run `cargo build`. Without changing anything, you run `cargo run`. Does Cargo compile it again?
- Answer: No. No source file has changed since the last build, so the executable is up to date, and Cargo goes straight to running it.

*Voiceover (recorded, F18, 22.27 s; cues s1 12.75; pause 8.75–12.75):*
> Here's a question. You've just built the project. Without changing anything, you now run cargo run. Will Cargo compile it again? `<gap 4>` {s1} No. Cargo sees that no source file has changed since the last build, so the executable is already up to date, and it goes straight to running it.

*Animation, slide S3-6 · Pause: will it compile again?*
- On "question." (0.40 s) a gold question card sets in, centre-left; its lines set as said: on "built" (1.92 s) *You just ran* `cargo build`*.*; on "Without" (3.28 s) *Nothing changes.*; on "cargo" (5.68 s) *You run* `cargo run`*.*; on "compile" (7.60 s) the gold question, *Does Cargo compile again?*
- Pause, 8.75–12.75 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: a step jumped over.** s1 (12.75 s): on "No." (12.75 s) a green card, *No*, sets under the question, and two step boxes set in a row beneath it, `Compiling` → `Running` (*sketch*: the two steps cargo run can take, named by Cargo's own status words), a path arrow running through both.
- On "sees" (14.03 s) a thin scan line passes over a small `src/main.rs` chip; on "changed" (15.79 s) its tag reads *unchanged since the last build*. On "up" (19.71 s) the `Compiling` box takes a green ✓, *up to date*, and dims; on "straight" (21.15 s) the arrow lifts, arcs over `Compiling` and lands on `Running`.

**S3.7: cargo run**
- `cargo run` builds if it needs to, then runs, in one step; no path to type, so it is the everyday command. With nothing changed:
  ```console
  $ cargo run
      Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.00s
       Running `target/debug/hello_cargo`
  Hello, world!
  ```
- After an edit, the `Compiling` line comes back first:
  ```console
  $ cargo run
     Compiling hello_cargo v0.1.0 (/…/hello_cargo)
      Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.11s
       Running `target/debug/hello_cargo`
  Hello, world!
  ```

*Voiceover (recorded, F19, 20.64 s; cues s1 15.52):*
> That's cargo run: it builds if it needs to, then runs, in one step. It saves typing the path to the executable, so it's what most people use day to day. Here there's no compiling line, just finished, running, and the output. {s1} Edit a source file and run it again, and this time the compiling line comes back first.

*Animation, slide S3-7 · cargo run*
- On "run:" (0.88 s) the terminal card, titled *nothing changed*, types `$ cargo run`. On "path" (6.48 s) a dim ghost `./target/debug/hello_cargo` sets beside it, and on "executable," (7.04 s) folds into the `cargo run` command, captioned *no path to type*.
- **The device: the missing line's empty slot.** On "no" (11.20 s) a dashed empty slot opens under the command, where a `Compiling` line would sit; on "finished," (12.88 s) `Finished … 0.00s` prints under it, on "running," (13.72 s) `Running`, on "output." (14.48 s) green `Hello, world!`.
- s1 (15.52 s): on "Edit" (15.52 s) a second terminal card, titled *after an edit*, sets below, and a small `src/main.rs` chip beside it takes a pencil mark; on "run" (16.80 s) `$ cargo run` types. On "compiling" (18.80 s) a green `Compiling` line rises out of the first card's empty slot and lands as the second card's first line of output; on "back" (19.84 s) `Finished … 0.11s`, `Running` and `Hello, world!` print under it.

**S3.8: cargo check**
- `cargo check` makes sure the code compiles but produces no executable:
  ```console
  $ cargo check
      Checking hello_cargo v0.1.0 (/…/hello_cargo)
      Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.04s
  ```
- Skipping that last step makes it faster, often much faster on a real project.
- A common rhythm: write a little, `cargo check`, write a little more; build or run only when you want the program.

*Voiceover (recorded, F20, 21.92 s; cues s1 7.76 · s2 13.12):*
> A third everyday command is cargo check. It makes sure your code compiles, but doesn't produce an executable. {s1} Skipping that last step makes it faster, often much faster on a real project. {s2} So a common rhythm is: write a little, run cargo check, write a little more, and only build or run when you actually want the program.

*Animation, slide S3-8 · cargo check*
- On "check." (2.40 s) the terminal card types `$ cargo check` and prints the `Checking` and `Finished … 0.04s` lines.
- **The device: the build's last stage snipped off.** On "compiles," (4.56 s) a green bar for `cargo build` sets below in two segments (*sketch*), *check the code* and *write the executable*; on "doesn't" (5.72 s) a blue copy for `cargo check` sets above it; on "executable." (6.48 s) the copy's last segment is snipped off and falls away.
- s1 (7.76 s): on "faster," (9.44 s) the check bar's end settles at its shorter length beside the build bar's; on "much" (10.72 s) a dim note, *often much faster on a real project*.
- s2 (13.12 s): on "rhythm" (13.72 s) a small loop draws below; on "write" (14.72 s) *write* lights on it; on "check," (16.40 s) `cargo check`; on "write" (17.24 s) *write* again, the loop's arrow completing its turn. On "build" (19.04 s) a side arrow leads off the loop to `cargo run`, captioned on "want" (20.84 s) *when you want the program*.

---

## S4. Profiles and recap (~1.6 min) *[p. 31]*

**S4.1: Two profiles**
- A release build:
  ```console
  $ cargo build --release
     Compiling hello_cargo v0.1.0 (/…/hello_cargo)
      Finished `release` profile [optimized] target(s) in 0.22s
  ```
  Optimized, with the `release` profile; the result goes in `target/release` instead of `target/debug`.
- Two profiles: `dev` for development, quick to compile because you rebuild often; `release` for the finished program, slower to compile, but it runs as fast as it can.

*Voiceover (recorded, F21, 28.32 s; cues s1 14.20):*
> When the program is ready to ship, build it with dash dash release. Cargo compiles with optimizations, using the release profile, and puts the result in target slash release instead of target slash debug. {s1} That's why there are two profiles. The dev profile is for development: it compiles quickly, because you rebuild often. The release profile is for the finished program: compiling takes longer, but the result runs as fast as it can.

*Animation, slide S4-1 · Two profiles*
- On "ship," (1.36 s) the terminal card types `$ cargo build --release`; on "release." (3.68 s) `--release` lights green; on "compiles" (5.36 s) the `Compiling` line prints, and on "release" (7.84 s) the `Finished` line, its `` `release` `` boxed green.
- **The device: `target/` forking in two.** On "puts" (9.20 s) the folder view (recurring 5) shows `target/` with S3-5's `debug/` and its `hello_cargo` (callback); on "release" (11.04 s) a second branch grows, `release/`, and a gold `hello_cargo` drops into it; on "debug." (13.04 s) the `debug/` branch dims.
- s1 (14.20 s): two columns set in under the fork. On "dev" (16.60 s) blue `dev` → `target/debug`; on "quickly," (19.28 s) *quick to compile*; on "often." (20.80 s) *you rebuild often*. On "release" (21.96 s) green `release` → `target/release`; on "longer," (25.36 s) *slower to compile*.
- **`zoomBlur`:** on "runs" (26.84 s) the release column's last line, *faster to run*, sets in with a `zoomBlur` streaking outward from it, 26.84–28.20 s, a program let loose at full speed; the streak clears by the scene's end.

**S4.2: Pause: which build do you time?** *(pause beat)*
- Question: you want to measure how fast your program runs. Which executable do you time: `target/debug/hello_cargo` or `target/release/hello_cargo`?
- Answer: the release one, built with `cargo build --release`, in `target/release`. The debug build skips optimizations, so timing it tells you little about the program's real speed.

*Voiceover (recorded, F22, 23.57 s; cues s1 10.61; pause 6.61–10.61):*
> Last question. You want to measure how fast your program runs. Which executable should you time? `<gap 4>` {s1} The release one, built with cargo build dash dash release, in target slash release. The debug build skips optimizations, so timing it tells you little about the program's real speed.

*Animation, slide S4-2 · Pause: which build do you time?*
- On "question." (0.40 s) a gold question card sets in, centre-left; on "measure" (1.84 s) *You want to measure how fast your program runs.*; on "Which" (4.56 s) two slate chips set side by side under it, `target/debug/hello_cargo` and `target/release/hello_cargo`; on "time?" (6.12 s) the gold question, *Which executable do you time?*
- Pause, 6.61–10.61 s: the countdown ring (recurring 4) empties in the top-right corner. Nothing else moves.
- **The device: two stopwatches, one out of focus (`blur`).** s1 (10.61 s): on "release" (10.77 s) the release chip turns green with a ✓, and a stopwatch (*illustration*, no figures on its face) sets over it, sharp; on "release," (13.97 s) `cargo build --release` sets under the chip; on "release." (16.45 s) its `target/release` lights.
- On "debug" (17.37 s) a second stopwatch sets over the debug chip; on "skips" (18.05 s) the chip dims, *unoptimized*. On "tells" (20.61 s) the debug stopwatch goes out of focus under `blur`, 20.61–23.20 s, and on "little" (21.09 s) the caption sets: *its speed tells you little*.

**S4.3: Same commands, any machine**
- These Cargo commands are exactly the same on Linux, macOS and Windows: `cargo new`, `cargo build`, `cargo run`, `cargo check`.
- It is also how you start on almost any existing Rust project:
  ```console
  $ git clone example.org/someproject
  $ cd someproject
  $ cargo build
  ```

*Voiceover (recorded, F23, 16.96 s; cues s1 6.92):*
> One more advantage: these Cargo commands are exactly the same on Linux, macOS and Windows. {s1} It's also how you start on almost any existing Rust project. Clone it with Git, change into its folder, and run cargo build. Cargo takes care of the rest.

*Animation, slide S4-3 · Same commands, any machine*
- **The device: three cards that coincide.** On "advantage:" (0.52 s) three slate cards sit stacked exactly on top of one another, so they read as one; on "commands" (2.32 s) the four commands write onto the top card, `cargo new`, `cargo build`, `cargo run`, `cargo check`; on "same" (3.84 s) faint registration marks light at all four corners, every card aligned with the others.
- The cards fan out into three columns as each system is named, each carrying the identical list: on "Linux," (4.24 s) the first, headed `Linux`; on "macOS" (4.88 s) the second, `macOS`; on "Windows." (5.84 s) the third, `Windows`.
- s1 (6.92 s): on "start" (7.92 s) the terminal card opens below; the three lines type as said: on "Clone" (10.76 s) `$ git clone example.org/someproject`, its address tagged dim *for example*; on "change" (11.92 s) `$ cd someproject`; on "cargo" (13.76 s) `$ cargo build`. On "rest." (16.52 s) the caption *almost any Rust project*.

**S4.4: One command away**
- The whole toolkit: rustup installs Rust and keeps it current; rustc compiles a single file; Cargo runs the project: `cargo new` to start, `cargo check` while you write, `cargo run` to try it, `cargo build --release` when it's done.
- From an empty folder, a running program is only ever one command away.

*Voiceover (recorded, F24, 24.24 s; cues s1 19.60):*
> So, the whole toolkit. Rust-up installs Rust and keeps it current. Rust-C compiles a single file. And Cargo runs the project: cargo new to start, cargo check while you write, cargo run to try it, and cargo build dash dash release when it's done. {s1} From an empty folder, a running program is only ever one command away.

*Animation, slide S4-4 · One command away*
- **The device: the kit list, packed again** (callback S1-1's kit list, plain this time, no texture). On "toolkit." (1.28 s) the list sets in with empty tick boxes; each line writes and ticks as named: on "Rust-up" (2.40 s) `rustup` *installs, keeps current*; on "Rust-C" (5.68 s) `rustc main.rs` *one file*; on "Cargo" (8.88 s) a green `cargo` heading.
- Under it, four indented lines tick in turn: on "new" (11.44 s) `cargo new` *start*; on "check" (13.12 s) `cargo check` *while you write*; on "run" (14.88 s) `cargo run` *try it*; on "build" (16.80 s) `cargo build --release` *when it's done*.
- s1 (19.60 s): the list slides aside. On "empty" (20.08 s) S0-1's dashed `~/projects/` outline (callback) sets at the left; on "running" (21.04 s) a green `Hello, world!` sets at the right, with S0-1's guy line drawn between them; on "one" (22.88 s) the three pegs slide together into a single peg; on "away." (23.72 s) the title *One Command Away* sets large over the line. Nothing moves after.

---

## Appendix A: Facts and corrections

**Version.** Every command and program was run with rustc and cargo 1.98.1 (rustup 1.29.3) on macOS, in the scratchpad, for the old deck; the terminal cards show what those versions print, trimmed only where marked "…". Not run, as in the old deck: the rustup install script itself, the Windows commands and `rustup doc`; those cards show the commands and the source's documented success line only (`Rust is installed now. Great!`).

**The old outline's corrections that bear on screen:**
1. **Build output format** (S0.1, S3.5, S3.7, S3.8, S4.1). The source shows `Finished dev [unoptimized + debuginfo] target(s) in 2.85 secs`; Cargo 1.98.1 prints ``Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s``, and ``Finished `release` profile [optimized]`` for release builds. The `Compiling` and `Checking` lines show the project's absolute path (shortened to `/…/hello_cargo`), not a `file:///` URL. The video shows the current format.
2. **`cargo new` prints something** (S3.2): ``Creating binary (application) `hello_cargo` package``, then a note linking to the manifest reference (cut with "…"). The source shows no output.
3. **What's generated** (S3.2, S3.5): `.gitignore` contains exactly `/target`; after the first build, `Cargo.lock` holds `version = 4` and one `[[package]]` entry for `hello_cargo`.
4. **Dropping the last semicolon still compiles** (S2.5, pause 1), checked with rustc 1.98.1; with a second `println!` after it, the build fails with "expected `;`, found `println`".
5. **Forgetting the `!`** (S2.4): the real error is E0423, "expected function, found macro `println`", with the help line "use `!` to invoke the macro".
6. **`cargo init` with the code left at the top level** still works (Cargo writes a `[[bin]]` entry with `path = "main.rs"`). The video gives the conventional route only (move the code into `src/`, then `cargo init`), as the recorded voice does (S3.4).

**Real outputs on screen (rustc/cargo 1.98.1):**

| Slide | Input | Output |
|---|---|---|
| S0.1 | `cargo run` | `Compiling hello_cargo v0.1.0 (/…/hello_cargo)`, ``Finished `dev` profile …``, ``Running `target/debug/hello_cargo` ``, `Hello, world!` |
| S1.3 | `rustc --version` | `rustc 1.98.1 (48a229cea 2026-09-01)` |
| S2.2 | `rustc main.rs`, `ls`, `./main` | (nothing), `main  main.rs`, `Hello, world!` |
| S2.4 | `println("Hello, world!");` without `!` | ``error[E0423]: expected function, found macro `println` `` · ` --> main.rs:2:5` · `^^^^^^^ not a function` · ``help: use `!` to invoke the macro`` |
| S2.5 | `println!("Hello, world!")` alone | compiles; `Hello, world!` |
| S2.5 | the same, then `println!("Bye");` | ``error: expected `;`, found `println` `` |
| S3.1 | `cargo --version` | `cargo 1.98.1 (797e8a9bc 2026-08-05)` |
| S3.2 | `cargo new hello_cargo` | ``    Creating binary (application) `hello_cargo` package``, ``note: see more `Cargo.toml` keys and their definitions at …`` |
| S3.3 | generated `Cargo.toml` | six lines, `edition = "2024"` |
| S3.5 | `cargo build` | `Compiling …`, ``Finished `dev` profile [unoptimized + debuginfo] target(s) in 0.22s`` |
| S3.5 | `./target/debug/hello_cargo` | `Hello, world!` |
| S3.5 | `Cargo.lock` after the build | seven lines, `version = 4`, one `[[package]]` |
| S3.7 | `cargo run`, nothing changed | `Finished … in 0.00s`, `Running …`, `Hello, world!` |
| S3.7 | `cargo run`, after an edit | `Compiling …`, `Finished … in 0.11s`, `Running …`, `Hello, world!` |
| S3.8 | `cargo check` | `Checking hello_cargo v0.1.0 (/…/hello_cargo)`, `Finished … in 0.04s` |
| S4.1 | `cargo build --release` | `Compiling …`, ``Finished `release` profile [optimized] target(s) in 0.22s`` |

**From the source, not run:** the install one-liner and its success line (S1.1), `xcode-select --install` and `build-essential` (S1.2), `echo $PATH` (S1.3), `rustup update`, `rustup doc`, `rustup self uninstall` (S1.4), the `mkdir`/`cd` lines (S2.1), `main.exe`, `main.pdb` and `.\main` (S2.2), `cargo init` (S3.4), and `git clone example.org/someproject` (S4.3; the source's placeholder address).

**Pause answers.** Pause 1's answer is the old outline's check (correction 4). Pause 2 is what S3.7's first terminal shows: no `Compiling` line when nothing changed. Pause 3 follows the source: benchmark the release build.

**Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the guy line and pegs (S0-1, S4-4); the stuff sacks (S0-2); the kit list (S1-1, S1-4 thumbnail, S4-4); the pole sections (S1-2); the grey code bars and release tiles (S1-4); the start marker and the run's path (S2-3); the space gauge (S2-3); the grey bars of a macro's output (S2-4); the camp stove (S2-2); the laptop, dome tent, tarp and posts (S2-6); the multi-tool and the library blocks (S3-1); the pop-up tent and the barred `target/` outline (S3-2); the tent's plan with inner and porch (S3-4); the step boxes `Compiling` → `Running` (S3-6, a *sketch* using Cargo's status words); the check/build bars (S3-8, *sketch*); the stopwatches (S4-2); the registration marks (S4-3).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied rust-up, rust-format, rust-C, print-line, " dot R-S" and dash dash release; the rest were written that way in the script (`narration/main/F*.txt`). A v4 + scribe_v2 pretest transcribed the first six correctly. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `rustup` | "rust-up", "Rust-up" | F01–F03, F06, F13, F24 |
| `rustc` | "rust-C", "Rust-C" | F01–F03, F05, F08, F13, F24 |
| `rustfmt` | "rust-format", "Rust-format" | F03, F09 |
| `println!` | "print-line", "Print-line" | F10, F11 |
| `main.rs` | "main dot R-S" | F07, F08 |
| `.rs` | "dot R-S" | F07 |
| `hello_world.rs` | "hello underscore world dot R-S" | F07 |
| `src/main.rs` | "source main dot R-S" | F16 |
| `src/` | "the source folder", "a source folder" | F14, F16 |
| `--release` | "dash dash release" | F21, F22, F24 |
| `--version` | "dash dash version" | F05, F13 |
| `xcode-select --install` | "x-code select, dash dash install" | F04 |
| `build-essential` | "the build essential package" | F04 |
| `echo $PATH` | "Echo dollar PATH" | F05 |
| `$` | "the dollar sign" | F05 |
| `./main` | "dot slash main" | F08 |
| `.\main` | "dot backslash main" | F08 |
| `main.exe`, `main.pdb` | "main dot exe", "main dot P-D-B" | F08 |
| `fn main` | "Fn main" | F09 |
| `hello_cargo` | "hello cargo" | F14 |
| `Cargo.toml`, `Cargo.lock` | "Cargo dot toml", "Cargo dot lock" | F14–F17 |
| `.gitignore` | "a git ignore file" | F14 |
| `--vcs` | "the dash dash V-C-S flag" | F14 |
| `[package]` | "package in square brackets" | F15 |
| `"2024"` | "twenty twenty-four" | F15 |
| `target/debug`, `target/release` | "target slash debug", "target slash release" | F17, F21, F22 |
| `.rb`, `.py`, `.js` | "a Ruby, Python or JavaScript file" | F12 |

## Appendix C: Build plan

A Remotion project in `products/one-command-away/part1/video/`, from the Remotion kit, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `T`, `Arrow`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Keep the palette as in §0's visual language.
2. **A shared Rust kit, `rust.tsx`,** one file for all ten Rust videos (replacing `verus.tsx`): a Rust tokeniser (keywords violet, types teal, literals and strings gold, functions and macros blue, comments dim), with a TOML mode (`[headings]` teal, keys warm white, `=` dim, values gold, comments dim); `RustCard` (filename tab, highlighted rows, a gutter for markers); `Term` (title strip, dim `$ `, typed commands, printed output, Cargo's status words right-aligned in green bold, per-line timing); `CompilerMsg` (red `error[…]:` headline, blue `-->` and gutter, the source line, a red caret row drawn left to right, teal `help:`). Write `motifs.tsx` for this video's recurring folder view (`FolderView`: slate folders, orange files, gold executable, items keyed in and out, a camera push into a folder) and the countdown ring (the kit's `Ring`, amber, top-right).
3. **Audio.** Copy `deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F24`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'22.56s'`, the word's start as written in this outline); a helper `at('prints', 22.56)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
5. **Pauses.** Three 4.0 s gaps: F11 5.878–9.875 s, F18 8.751–12.748 s, F22 6.609–10.606 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap's length, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `paper` (S1-1, F03): on the kit list only, 18.48–24.88 s, easing in and out over ~0.3 s;
   - `halftoneLinearGradient` (S1-2, F04): on the joined pole only, 5.44–7.44 s, the gradient running left (dots) to right (solid);
   - `tvSignalOff` (S1-4, F06): on the kit-list thumbnail inside the third card only, 17.76–19.60 s;
   - `shatter` (S2-5, F11): on the green `Hello, world!` and its ✓ only, 22.35–23.40 s (after the pause, which ends at 9.875 s);
   - `zoomBlur` (S4-1, F21): centred on *faster to run*, 26.84–28.20 s, clearing before the scene's end at 28.32 s;
   - `blur` (S4-2, F22): on the debug stopwatch only, 20.61–23.20 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. `shatter` must leave the code cards above untouched, so render the result line on its own layer.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, commands, code and outputs exactly as in Appendix A); then render to `out/one-command-away.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:03.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**Build notes (Remotion storyboard, 2026-12-11).** What the build did differently from the plan above:
- **Shared kit used as is.** Code, terminal and compiler cards are the series' `rustkit.tsx` (`RustCard`, `TerminalCard`, `CompilerMessage`), so the terminal's `$` is the kit's green, not dim, and rustc's `help:` is the kit's green, not teal. `motifs.tsx` adds `Shell` (the same terminal card, for slides that type several commands), `TomlCard` (the code card's TOML mode), `FolderView`, `KitList` (the paper kit list) and `Peg` (the guy line).
- **`tvSignalOff` (S1-4).** In this version of `@remotion/effects` it blends the picture into TV colour bars (a test card); it does not collapse anything. The thumbnail goes to colour bars through `tvSignalOff` (17.76 s to about 18.26 s), then CSS scaling collapses it to a bright line and a dot, and it fades by 19.60 s. The meaning (the kit switched off) is kept.
- **`blur` (S4-2)** starts on "tells" (20.61 s) and stays on until the scene ends, about 1 s after 23.20 s, so the debug stopwatch does not snap back into focus while "tells you little" is still on screen.
- **`halftoneLinearGradient` (S1-2)** covers the whole strip the pole sections travel along, so the loose sections are dots and the seated pole grades to solid. From 5.44 s to 7.44 s the dots grow until the pole is solid everywhere; the effect is off after that.
- **`paper` (S1-1)** lies on a cream paper kit list. The same list comes back plain (no texture) in S4-4, and small inside the third card of S1-4.
- **Layout moves.** S2-2: the folder view with `main.rs` and `main` sits under the code card, and the stove sits under the terminal. S2-1: by "underscore." (8.80 s) the view has already stepped inside `hello_world/`, so the gold `_` glows in the view's path and the breadcrumb. S2-6: the trade-off card runs along the bottom, under both rows. S4-4: the title sets above the guy line. Most slides also get a scene headline (`H`) top-left.

## Appendix D: Decisions

- **Title.** *One Command Away*, the old deck's title, kept (the old outline's open decision): the recorded voice says it in F02 and ends on it in F24. *Empty Folder to Hello* and *Three Tools, Five Commands* are not used.
- **Recorded lines that break a rule:** none. F02's road map ("First we'll …") and F16's "like our first one" point inside this video (the hand-built program of S2). No book, chapter, section or other video is named. "Someone" (F12), "the person running it" (F12), "other people" (F13) and "most people" (F19) are roles, not people; "Tom's Obvious, Minimal Language" (F15) is TOML's expansion and is shown only as text.
- **The old outline's other open decisions, as the recording settled them:**
  - **Windows coverage:** one aside per frame where the voice gives one (S1.1's installer, S1.2's Visual Studio line, S2.2's `main.exe`/`main.pdb`/`.\main`), each a slate card, plus Windows as one of the three cards in S4.3. No separate Windows frame.
  - **Stability promise:** kept, folded into the update frame (S1.4, cue s1), as recorded.
- **No new commands or output.** Everything on screen is the old deck's or the source's (Appendix A). Things drawn that the old deck did not have are pictures, labelled: the camp illustrations, the grey code bars and release tiles (S1-4), the macro's grey bars (S2-4), the `Compiling` → `Running` step boxes (S3-6, a *sketch* in Cargo's own words), and the check/build bars (S3-8, *sketch*, two segments named in plain English, as the old deck's two bars were).
- **On screen versus the old reveal.js deck:**
  - The old three tool pills (F01) become pegs on a guy line; the old three numbered stops (F02) become stuff sacks.
  - The old *what you get* box (F03) becomes a kit list on paper; the old tiles → linker → executable row (F04) becomes pole sections pulled into one pole.
  - The old "$ is the prompt" side note (F05) becomes the `$` stepping out into the margin; the old green promise card (F06) gains the release tiles and the uninstall switch-off.
  - The old file tree (F07) becomes a view that steps into each folder; F08 gains the new file sliding out beside the source and the stove.
  - The old labels on `fn main` (F09) become the run's path from a start marker; F10 keeps the old labels and the old error, with the `!` lifted out and dropped back in.
  - The old two person icons (F12) are gone: the executable goes to a laptop as a freestanding tent, the script as a tarp on posts.
  - The old Cargo box with three arms (F13) becomes a multi-tool; the old tree (F14) pitches itself as a pop-up tent; the old marks on `Cargo.toml` (F15) become brackets reaching down from each heading, and the acronym unpacks.
  - The old layout box (F16) becomes an inner tent and a porch; the old Cargo.lock card (F17) is shown at its real length, after the path grows folder by folder.
  - The old answer card (F18) gains the arrow jumping the `Compiling` step; F19's two terminals gain the empty slot the `Compiling` line returns to; F20's two bars become one bar with its last stage snipped.
  - The old two columns (F21) sit under `target/` forking in two; the old options (F22) gain stopwatches; the old three OS cards (F23) start stacked as one; the old recap cards (F24) become the kit list packed again.
- **Colours.**
  - Macros are blue, the role the series gives functions and macros; the old deck drew them rose, which here means errors.
  - Cargo's `Checking` is green like its other status words, as Cargo prints it; the old deck drew it blue.
  - Files move from the old rust #f0845a to the kit's orange #e08a5b; types use the kit's teal #5ec4b6 instead of the old #5fd3e0.
- **`yours will differ` on `cargo --version`** (S3.1) is added; the old deck labelled only `rustc --version`. Both are version lines from the same run.
- **The recap list (S4.4) follows the voice:** `rustup` *installs, keeps current*, `rustc main.rs`, and the four Cargo commands the voice names. The old card's plain `cargo build` *a debug build* and `rustup` *update · doc* are not on it, because the voice doesn't say them there.
- **Heavy effects.** All six were allotted to this video; none is used twice, and each sits where its meaning is the slide's idea: `paper` the kit list, `halftoneLinearGradient` pieces becoming one file, `tvSignalOff` the uninstall, `shatter` the build that breaks, `zoomBlur` the release build's speed, `blur` the timing that tells you little.
- **Device collisions avoided.** Earlier videos used a conveyor, a staircase, lidded boxes, claim tickets, a *VERIFIED* stamp, a split-flap board, a label printer, shipping containers, manifests, trail markers and signposts; none is used here. The camp pictures are new to the series, and no other Rust-book part's world appears.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1 (F1 hook) | 23 |
| F02 | S0.2 | 1 (F2 title, road map) | — |
| F03 | S1.1 | 2 (F3) | 23–24 |
| F04 | S1.2 | 2 (F4) | 24 |
| F05 | S1.3 | 2 (F5) | 23–25 |
| F06 | S1.4 | 2 (F6) | 23, 25 |
| F07 | S2.1 | 3 (F7) | 25–26 |
| F08 | S2.2 | 3 (F8) | 27–28 |
| F09 | S2.3 | 3 (F9) | 26–27 |
| F10 | S2.4 | 3 (F10) | 27 |
| F11 | S2.5 | 3 (F11, pause 1) | 27 (extended; Appendix A) |
| F12 | S2.6 | 3 (F12) | 28 |
| F13 | S3.1 | 4 (F13) | 28 |
| F14 | S3.2 | 4 (F14) | 28–29 |
| F15 | S3.3 | 4 (F15) | 29 |
| F16 | S3.4 | 4 (F16) | 29 |
| F17 | S3.5 | 4 (F17) | 29–30 |
| F18 | S3.6 | 4 (F19 in the old outline, pause 2) | 30 |
| F19 | S3.7 | 4 (F18 in the old outline) | 30 |
| F20 | S3.8 | 4 (F20) | 30 |
| F21 | S4.1 | 5 (F21) | 31 |
| F22 | S4.2 | 5 (F22, pause 3) | 31 |
| F23 | S4.3 | 6 (F23) | 31 |
| F24 | S4.4 | 6 (F24) | 31 |

The recording puts pause 2 before `cargo run` (F18) and the `cargo run` frame after it (F19), the reverse of the old outline's frame list; the video follows the recording. Not used, as in the old deck: PowerShell's `>` prompt and the Windows `cmd` variants, the text-editor and rust-analyzer note, `cargo new --help`, the Cargo documentation link, and the closing pointer to the next project.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Rust code card, the terminal card, the compiler message card, the countdown ring, the folder view) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a guy line from the empty folder to the running program, pegged down at three tools | — |
| S0-2 | three stuff sacks tagged and cinched shut as each stop is named | — |
| S1-1 | the toolchain as a camp kit list, ticked off line by line | `paper` |
| S1-2 | shock-corded pole sections pulled through the linker into one pole | `halftoneLinearGradient` |
| S1-3 | the `$` lifting out of the command into the margin; the reply's three parts bracketed | — |
| S1-4 | the installed kit switched off by `self uninstall`; code riding over newer release tiles | `tvSignalOff` |
| S2-1 | the view stepping into each folder as `cd` runs; an underscore prying two words apart | — |
| S2-2 | the executable sliding out beside its source; a camp stove lighting on the first try | — |
| S2-3 | a start marker at `main` and the run's path down to the closing brace; a one-space gauge | — |
| S2-4 | the `!` lifted out, the caret under `println`, and the help putting the `!` back (callback S2-3) | — |
| S2-5 | the working build shattering when a second line follows (pause ring) | `shatter` |
| S2-6 | the executable as a freestanding tent on a machine without Rust; scripts as a tarp needing posts | — |
| S3-1 | a camp multi-tool folding out three blades | — |
| S3-2 | a pop-up tent pitching itself into the project; `target/` barred at the door | — |
| S3-3 | TOML unpacking letter by letter; each heading's bracket reaching down to its lines | — |
| S3-4 | an inner tent for `src/`, a porch for the rest (callbacks S3-2, S2-1) | — |
| S3-5 | `target/debug/hello_cargo` grown folder by folder; the lock card exactly as long as the file | — |
| S3-6 | an arrow arcing over the up-to-date `Compiling` step to `Running` (pause ring) | — |
| S3-7 | the empty slot where `Compiling` would be, and the line rising back into it after an edit | — |
| S3-8 | the build bar's last stage snipped off for `cargo check`; a write–check loop | — |
| S4-1 | `target/` forking into `debug/` and `release/` (callback S3-5); a streak at full speed | `zoomBlur` |
| S4-2 | two stopwatches over the two executables, the debug one out of focus (pause ring) | `blur` |
| S4-3 | three stacked cards that coincide, fanning out to Linux, macOS and Windows | — |
| S4-4 | the kit list packed again; the guy line's three pegs sliding into one (callbacks S1-1, S0-1) | — |
