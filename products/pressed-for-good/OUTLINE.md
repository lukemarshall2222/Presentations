# Pressed for Good *(working title)*
### Sharing Rust code, in two parts: getting a library ready for the world, where a release can't be taken back, and keeping many packages under one roof

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), "More About Cargo and Crates.io": `material/The-Rust-PL.pdf`, PDF pp. 248–261. Tags like *[p. 250]* are PDF pages, for the builder only. Everything that can be run safely was run with cargo/rustc 1.98.1: `check/check.py` rebuilds 29 cases in a scratch copy and diffs them against `check/expected/` (29/29). **Nothing was published, logged in to, or yanked.** The output of `cargo login`, `cargo publish` and `cargo yank` is quoted from the source and marked so in Appendix A.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Pressed for Good*** (Part 1 here, ~11 min): build profiles and `opt-level`; documentation comments, the page they make, and examples that run as tests; a public shape with `pub use`; the account, the name and the licence; `cargo publish`; version numbers; yanking.
  - ***Under One Roof*** (Part 2 here, ~9 min): workspaces, with one output folder and one lock file; packages that depend on each other; a shared outside dependency; testing one or all; `cargo install`; adding your own `cargo` command.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them or mentions the other.
- **It never points at its source.** Not "the book", "chapter", "listing", or a page. No forward references. What the source borrows from elsewhere (modules, `pub`, tests) is recapped in a sentence. The word "section" is avoided in speech; a part of a documentation page is "a heading", and `[package]` in `Cargo.toml` is "a table".
- **Commands and output are exact,** as cargo 1.98.1 prints them, with the project folder shown as `/projects/…`. Output quoted from the source carries a small *example output* tag, because it was not run. Versions, sizes, times and hashes carry *yours will differ* the first time. Anything drawn that isn't real output is tagged *illustration* or *for example*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; see Appendix F). The exceptions are the named recurring elements and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `rings`, the grooves of the disc that plays the two builds' real running times (S1-2);
    - `paper`, the printed back of the sleeve, the moment a comment becomes a page (S2-2);
    - `grayscale`, a token that has been revoked (S4-1);
    - `emboss`, a name struck into metal, taken once (S4-2);
    - `shrinkwrap`, the package sealed before it leaves (S5-1);
    - `noise`, years passing over a release that still plays (S5-2).
  - **Part 2:**
    - `thermalVision`, two ovens both hot for the same loaf (S1-2);
    - `tile`, what one output folder per package would mean (S2-4);
    - `speckle`, the chosen version dusted on in flour (S4-1);
    - `burlap`, the cloth over a dependency you never asked for (S4-2);
    - `hue`, two versions that only look alike (S4-4);
    - `dropShadow`, the program that stands on its own (S6-1).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `///`, `//!`, `::`, `--`, `├──`, backticks and rustc's gutter in JetBrains Mono. Ligatures stay off: `///` must read as three slashes and `--` as two hyphens.

---

## 0. Production frame

| | Part 1 · *Pressed for Good* | Part 2 · *Under One Roof* |
|---|---|---|
| **Target runtime** | ≈ 10.7 min: 8 sections, 27 beats, 8,600 characters at the real eleven_v4 rate (about 14 a second), plus gaps and pauses | ≈ 8.7 min: 9 sections, 25 beats, 6,900 characters |
| **Assumed audience** | Has written a small Rust library or program and used `cargo build` and `cargo test`. Knows what a module and `pub` are. Has never published anything. | Has made a package with `cargo new` and added a dependency. Has never used a workspace. |
| **Thesis** | Publishing a version is permanent, so the work comes first. Write comments that become documentation, with examples that are run as tests. Give people a simple way in, whatever your modules look like inside. Say what the code does and under which licence. Then publish. You can't delete a version, but you can publish a better one, and you can yank a bad one so that nobody new starts using it. | When one package becomes several, put them in a workspace. They share one output folder, so nothing is compiled twice, and one lock file, so everyone uses the same versions. They still say out loud who depends on whom. `cargo install` puts other people's programs on your machine, and any program named `cargo-something` becomes a `cargo` command. |
| **One-line answer** | You can't take a release back, so get it right, and mark it if it's wrong. | One output folder, one lock file, many small packages. |

**Terminology** (say each once, where it first appears):
- **Part 1:** profile; `dev` and `release`; optimisation, `opt-level`; documentation comment, `///`, `//!`; Markdown; `cargo doc`; doc test; crate; public API; re-export, `pub use`; crates.io; API token; metadata; licence, SPDX; publish; semantic versioning; yank; `Cargo.lock`.
- **Part 2:** package; crate; workspace; member; output folder, `target`; `Cargo.lock`; resolver; path dependency; binary target; `cargo install`; `PATH`; custom command.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:** Rust keywords violet; types teal; values and version numbers gold; functions and `cargo` commands blue; comments dim, except documentation comments, which are cream, because they are for someone else to read; compiler errors red; warnings gold; success green. Terminals on a darker ground (#101216).
- **Recurring elements:**
  1. **the Rust code card,** also used for `Cargo.toml`;
  2. **the terminal card,** with the command and its real output;
  3. **the compiler message card;**
  4. **the countdown ring;**
  5. Part 1: **the documentation page card,** a plain browser window showing exactly the text `cargo doc` produced;
  6. Part 2: **the folder tree,** in mono, always the real tree of the case being shown.
- **Worlds:**
  - Part 1 takes its few metaphors from **a small record label:** the test disc, the back of the sleeve, the spines on a wall, the press, the shop rack. The parallel is exact where it's used: a pressed record can be withdrawn from the shops, but not from people's homes.
  - Part 2 uses **a village bakery:** one shared oven is the one output folder, one order book is the one lock file.

  Neither is used by an earlier outline (grepped). Both step back whenever code or output is on screen.
- **Never more than about 4 lines of text** besides a code, terminal, compiler or page card.

### Running examples (all in `check/`; cargo 1.98.1)
- **Part 1:**
  - **`sums`,** a loop that counts steps and prints `428343355 steps`. What `cargo build` hands the compiler: no level in `dev` (so 0), `-C opt-level=3` in `release`; with `[profile.dev] opt-level = 1`, `-C opt-level=1` in `dev` and still 3 in `release`. Measured (`check/MEASURED.md`): runs in 1.9 s at level 0 and 0.5 s at level 3; level 1 also takes 0.5 s. Building a larger program, ripgrep, from nothing: 5.8 s in `dev`, 8.8 s in `release`.
  - **`my_crate`** with `add_one`, its comment and its example:
    ```rust
    /// Adds one to the number given.
    ///
    /// # Examples
    ///
    /// ```
    /// let arg = 5;
    /// let answer = my_crate::add_one(arg);
    ///
    /// assert_eq!(6, answer);
    /// ```
    pub fn add_one(x: i32) -> i32 {
        x + 1
    }
    ```
    - the page's text: `Function add_one`, the signature, *Adds one to the number given.*, the heading *Examples*, the three lines of code;
    - `cargo test`: `Doc-tests my_crate`, `test src/lib.rs - add_one (line 5) ... ok`;
    - with `x + 2` (*for example*): `cargo build` succeeds; `cargo test` gives `test src/lib.rs - add_one (line 5) ... FAILED`, ``assertion `left == right` failed``, `left: 6`, `right: 7`;
    - with two slashes (*for example*): the page has the signature and nothing else;
    - with the comment after the function (*for example*): `error: expected item after doc comment`, `this doc comment doesn't document anything`.
  - **`art`,** with modules `kinds` (`PrimaryColor`, `SecondaryColor`) and `utils` (`mix`):
    - front page: *Modules: kinds, utils*;
    - with three `pub use` lines: *Re-exports: `pub use self::kinds::PrimaryColor;` …*, then *Modules*;
    - `use art::PrimaryColor;` before the re-export: ``error[E0432]: unresolved import `art::PrimaryColor` ``, ``no `PrimaryColor` in the root``;
    - after it, both the short and the long paths compile.
  - **`guessing_game`,** packaged locally with `cargo package` (which uploads nothing): `manifest has no description, license, license-file, documentation, homepage or repository`.
  - **The yank, for real but in a made-up registry** (a folder of files whose index is marked by hand; *for example*): versions 1.0.0 and 1.0.1. With 1.0.1 marked: a project with a lock file still prints `1.0.1`; a new one asking for `"1.0"` prints `1.0.0`; one insisting on `"=1.0.1"` stops with ``failed to select a version for the requirement `guessing_game = "=1.0.1"` ``, `version 1.0.1 is yanked`.
- **Part 2:**
  - **`apart`** (*for example*): `add_one`, with `adder` and `counter` that both use it, as three separate packages. Each of the two builds prints its own `Compiling add_one`; there are two `Cargo.lock` files and two `target` folders. **`together`:** the same three as a workspace; `Compiling add_one` appears once; one of each.
  - **`add`,** the workspace, grown step by step: `[workspace]` and `resolver = "3"`; `cargo new adder`; `cargo new add_one --lib`; the path dependency; `Hello, world! 10 plus one is 11!`
  - **The dependency left out** (*for example*): ``error[E0433]: cannot find module or crate `add_one` in this scope``.
  - **`rand = "0.8.5"` in `add_one`:** cargo picks 0.8.8 today (*yours will differ*). `use rand;` in `adder` without declaring it: ``error[E0432]: unresolved import `rand` ``, ``no external crate `rand` ``. Declared in both: one `Cargo.lock`, one `rand`. `adder` asking for `"0.9"` (*for example*): two in the same lock file, 0.8.8 and 0.9.5.
  - **`cargo test`** over the workspace: three reports (`add_one` 1 test, `adder` 0, documentation tests of `add_one` 0). `cargo test -p add_one`: the first and the last.
  - **`cargo install`:** `ripgrep`, recorded once with a scratch root; ``there is nothing to install in `rand v0.8.5`, because it has no binaries`` (*for example*).
  - **`cargo-hello`** (*for example*), a two-line program: before, ``error: no such command: `hello` ``; installed, `cargo hello world` prints `hello from a separate program` and `arguments: ["hello", "world"]`, and `cargo --list` has a line `hello`.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S1.3, Two lines.** `Cargo.toml` says `[profile.dev]`, `opt-level = 1`. What level does `cargo build --release` use now? *(Still 3. Each profile is set on its own; you changed `dev` and nothing else.)*
  2. **S2.6, Off by one.** Someone changes the body from `x + 1` to `x + 2` and leaves the comment alone. Does `cargo build` notice? Does `cargo test`? *(The build doesn't: the types are fine. The test does: the example says 6 and gets 7.)*
  3. **S6.1, Pulled from the shelf.** Version 1.0.1 is yanked; 1.0.0 is still fine. A project built last month has 1.0.1 in its lock file. A new project asks for `"1.0"`. Which version does each get? *(The old one keeps 1.0.1. The new one gets 1.0.0.)*
- **Part 2:**
  1. **S2.3, From inside.** You step into the `adder` folder and run `cargo build` there. Where does the compiled program go: into `add/adder/target`, or `add/target`? *(`add/target`. There's only ever one.)*
  2. **S4.2, It's right there.** `rand` is already downloaded, compiled and in the shared lock file, because `add_one` uses it. You write `use rand;` in `adder`. Does it compile? *(No: no external crate `rand`. `adder` hasn't asked for it.)*
  3. **S6.1, Install a library.** `rand` is a library. What does `cargo install rand` do? *(It refuses: there's nothing to run.)*

---

# PART 1 · *Pressed for Good* (~11 min)

## S0. Cold open (~0.6 min) *[pp. 255–256]*

**S0.1: A release you can't take back**
- You share a small Rust library with the world. It's version 1.0.1, and by the evening you find the bug. So you go to delete it, and you can't. Other people's programs already depend on it, and the site that hosts Rust libraries promises they'll keep building. What you publish stays. So it pays to know what to get ready before you publish, and what you can still do after.
- *On screen:* `guessing_game 1.0.1`; "you can't delete it".

*Animation, slide S0-1*
- A record plays on a deck seen from the side, labelled `guessing_game 1.0.1`. Its sound is drawn as a trace running out behind the needle. On "the bug", the needle hops, and the same half-second of trace repeats, three times, in red.
- On "you can't", the view pulls back through a window: the same record is turning in a dozen other lit rooms across the street, and the same red repeat runs in each.
- End state: the street of lit windows, one line of text under it. The trace stops.

**S0.2: Title**
- Title "Pressed for Good"; subtitle "preparing and publishing a Rust library".
- *On screen:* the title card.

*Animation, slide S0-2*
- A blank disc of warm vinyl sits between the plates of a press. The plates close, hold for a beat, and open with a little steam. The title is now part of the disc, in its centre label.
- The subtitle sets underneath. Nothing else moves.

## S1. Two ways to build (~1.4 min) *[pp. 248–249]*

**S1.1: `dev` and `release`**
- Start with the build itself. You've seen these two lines. `cargo build` finishes with `dev`, *unoptimized*. `cargo build --release` finishes with `release`, *optimized*. Those are profiles: two ready-made sets of compiler settings. `dev` is for you, while you're changing the code and want to see the result quickly. `release` is for the people who'll run it.
- *On screen:* the two commands with their real `Finished` lines.

*Animation, slide S1-1*
- One master tape in the middle, labelled `src`. To the left a small cutting lathe, to the right a full press.
- On "`cargo build`", tape runs to the left and a rough test disc drops out at once, with the `dev` line under it. On "`--release`", it runs to the right, the press takes visibly longer, and a finished record slides out, with the `release` line.
- End state: one tape, two discs. `dev` and `release` are lit in the two output lines.

**S1.2: `opt-level`**
- The setting that matters most is `opt-level`, from 0 to 3. It says how hard the compiler works to make the program fast. That work takes time. Building one larger program took 6 seconds without it, and 9 with. But you build a release once and run it many times. Here's a small loop: 1.9 seconds at level 0, half a second at level 3. So `dev` defaults to 0 and `release` to 3.
- *On screen:* `[profile.dev] opt-level = 0`, `[profile.release] opt-level = 3`; "build 5.8 s / 8.8 s", "run 1.9 s / 0.5 s", with *measured on one laptop*.

*Animation, slide S1-2*
- The two build times are written in as they're spoken, as plain figures.
- On "a small loop", two discs lie side by side, their grooves drawn by `rings` (its only use), marked `0` and `3`. Both needles set off together and cross at the program's true speed: the right one reaches the centre after half a second, the left one after 1.9 seconds. Nobody has to read a chart; you wait for the slow one.
- End state: both needles parked, each with its time. The two default lines appear under the discs.

**S1.3: Change one line** *(pause beat)*
- You can override any setting. Say your program is painfully slow while you test it. In `Cargo.toml`, under `profile.dev`, set `opt-level` to 1. Every other default stays as it was. So here's a question: what level does `cargo build --release` use now?
- 4 s.
- Still 3. The two profiles are set separately, and you've only touched `dev`. And on that small loop, level 1 already gives nearly all the speed.
- *On screen:* the two lines of TOML; then `dev: -C opt-level=1`, `release: -C opt-level=3`.

*Animation, slide S1-3*
- The lathe and the press each have a round dial with four clicks, 0 to 3. The two TOML lines type in, and the lathe's dial turns one click, from 0 to 1.
- Everything holds. Only the question and the ring show, over the two machines.
- On "still 3", the press's dial is lit: it hasn't moved. The flags cargo really passed appear under each machine.

## S2. Documentation that runs (~2.8 min) *[pp. 249–251]*

**S2.1: Two slashes, three slashes**
- Next, the words. You write a comment with two slashes for whoever reads your code. But most people who use your library will never open its code. They need to know how to call it, not how it works inside. For them there's a second kind, the documentation comment: three slashes.
- *On screen:* `// how it works`, `/// how to use it`.

*Animation, slide S2-1*
- A tape box and a record sleeve stand side by side, the box in a studio, the sleeve in a shop. On "two slashes", a pencilled note `// …` is written on the tape box. On "never open its code", the studio door closes with the box behind it, and the note with it.
- On "three slashes", the line `/// …` is printed on the sleeve, and a customer's hands turn it to read.
- End state: the shut door and the sleeve in the hands.

**S2.2: The comment**
- It goes directly above the thing it describes, here a function called `add_one`. The text is written in Markdown: plain text, with a few marks for formatting. A hash makes a heading, and by custom this one is called *Examples*. Three backticks open a block of code, and inside it is a complete little program that calls the function and checks the answer.
- *On screen:* the full comment and function.

*Animation, slide S2-2*
- The code card shows the comment as typed. On "Markdown", the same lines are set a second time beside it, on the blank back of a sleeve that takes `paper`'s grain (its only use) as the text lands.
- Each mark turns into what it means as it's named: the slashes fall away; `# Examples` loses its hash and grows into a heading; the backtick lines vanish and leave a shaded block of code.
- End state: the raw comment on the left, the printed back on the right, matching lines level with each other.

**S2.3: `cargo doc`**
- `cargo doc` turns these comments into web pages, in the folder `target/doc`. Add `--open` and it opens them in your browser, with the pages of every library you depend on. Here's the one for `add_one`: the name, the signature, your sentence, your example. If you've ever looked something up in Rust's own documentation, you know this page. It's made by the same tool.
- *On screen:* `cargo doc --open`; the documentation page card for `add_one`.

*Animation, slide S2-3*
- A flat, die-cut sheet lies on the table with the page's parts printed on it in separate panels: name, signature, sentence, example. On "turns these comments into web pages", it folds along its creases and closes into the page card, the panels landing in reading order.
- On "every library you depend on", more finished pages slide up behind it, edges only.
- End state: the page card, full size and readable.

**S2.4: What people look for**
- Four headings turn up again and again. *Examples*: how to use it. *Panics*: the situations where this function stops the program. *Errors*: if it returns a `Result`, what can go wrong, so callers can deal with each case. *Safety*: if it's marked `unsafe`, what the caller has to guarantee. Most functions don't need all four. Use them as a checklist.
- *On screen:* the four headings, each with a standard library function that uses it: `Vec::remove` (Panics), `File::open` (Errors), `String::from_utf8_unchecked` (Safety).

*Animation, slide S2-4*
- A proof of a sleeve back, with four empty ruled boxes. As each heading is spoken, its title is set into a box, and a real function's name is written beneath it.
- On "don't need all four", a blue editor's pencil goes down the list for `add_one`: a tick at *Examples*, a short dash at the other three, and the three boxes close up, leaving a tidy page.
- End state: `add_one`'s page with one heading, and the four-line checklist small at the side.

**S2.5: Your examples are tests**
- Nothing helps a reader like an example, and nothing is worse than an example that no longer works. So Rust runs them. `cargo test` takes the code out of your documentation, compiles it and runs it. Here it is, after the ordinary tests: *doc-tests*, `add_one`, line 5, `ok`.
- *On screen:* the terminal card, `Doc-tests my_crate`, `test src/lib.rs - add_one (line 5) ... ok`.

*Animation, slide S2-5*
- The printed sleeve back from S2-2, flat on the deck like a record. The tonearm swings over, and the needle comes down on the shaded code block, not on a disc.
- On "compiles it and runs it", the needle tracks along the three lines of code, one after another, and each line lights as it's played.
- On "`ok`", the terminal's doc-test line appears, tied by a thin rule to line 5 of the file, where the example's code block opens. End state: the needle lifted, `ok` in green.

**S2.6: Off by one** *(pause beat)*
- Now someone changes the body, from `x` plus one to `x` plus two, and forgets the comment. Does `cargo build` notice? Does `cargo test`?
- 4 s.
- The build is happy: a number goes in and a number comes out. The test isn't. Your example says 6, and the function says 7. Whichever of the two is wrong, you hear about it before your readers do.
- *On screen:* the changed line; then `FAILED`, `left: 6`, `right: 7`.

*Animation, slide S2-6*
- `1` is rubbed out in the code and `2` written in, with the comment untouched above it. Then everything holds still.
- On "the build is happy", the `Finished` line. On "the test isn't", the example's answer and the function's answer are drawn as two sound traces, one above the other, from the same start. They run together, then part at the last step, `6` against `7`, and the gap between them turns red.
- End state: the parted traces, with the real failure lines under them.

**S2.7: The comment that looks outwards**
- One more kind: two slashes and an exclamation mark. Three slashes describe the thing that comes next. This one describes the thing it's inside. Put it at the top of `lib.rs` and it describes the whole library, and its text goes on the front page. That's where to tell a newcomer what the library is for and how it's arranged.
- *On screen:* the top of `src/lib.rs` with `//! # My Crate …`; the front page card.

*Animation, slide S2-7*
- A boxed set, open, its lid standing up behind it. Inside is a record with a `///` strip, which points down to the record beneath it.
- On "the thing it's inside", a `//!` strip is written on the inside of the lid. The lid closes. The writing comes through to the outside, and it's now the front of the whole box: *My Crate*, and the two lines of description.
- End state: the closed box beside the front page card, with the same words on both and `add_one` listed below.

## S3. The shape people see (~1.5 min) *[pp. 251–253]*

**S3.1: Tidy for you**
- Here's a library called `art`. Inside, it's tidy. The module `kinds` holds two types, `PrimaryColor` and `SecondaryColor`. The module `utils` holds a function, `mix`. Now look at its front page as a stranger: two words, *kinds* and *utils*. The colours and `mix` are all in there, but you'd have to click to find out.
- *On screen:* the outline of `art`'s modules; the front page card, *Modules: kinds, utils*.

*Animation, slide S3-1*
- A record shop's browsing bin, seen from the front. Two tall divider cards stand in it, lettered `kinds` and `utils`. On "holds two types" and "holds a function", the camera rises enough to see the three records filed behind them.
- On "as a stranger", it sinks to the customer's eye level. The records disappear behind the dividers, and only two words are left.
- End state: two dividers, and the real front page beside them.

**S3.2: Awkward for them**
- So everyone who uses it has to learn your filing system first. `use art`, then `kinds`, then `PrimaryColor`. `use art`, then `utils`, then `mix`. If they guess the obvious thing, `art::mix`, the compiler says there's no `mix` in the root. The modules help the people who work on the library. To everyone else they're just in the way.
- *On screen:* the two long `use` lines; then the E0432 card for `art::mix`.

*Animation, slide S3-2*
- The two `use` lines type in. With each `::` the customer's hand moves one step: into the bin, past a divider, onto a record. Two steps for each thing, counted quietly in the margin.
- On "the obvious thing", the hand goes straight to the front of the bin for `mix` and closes on nothing. The compiler card shows ``no `mix` in the root``.
- End state: the empty hand and the message.

**S3.3: `pub use`**
- You don't have to move anything. Write `pub use` and the path, at the top of the file. That's a re-export: it takes something public in one place and makes it public in a second place too, as if it had been defined there. Three lines, and all three names are on the front page.
- *On screen:* the three `pub use self::…` lines; the new front page card, *Re-exports*.

*Animation, slide S3-3*
- A display rail runs along the front edge of the bin, empty. As each `pub use` line types in, the matching record's cover appears face out on the rail, while the record itself stays filed where it was. A fine line joins the two, so it's clearly one record shown twice, not a copy.
- On "front page", the page card updates: *Re-exports*, with its three lines, above *Modules*.
- End state: three covers on the rail, three lines in the page.

**S3.4: Two shapes**
- Now the short paths work: `art::PrimaryColor`, `art::mix`. The long ones still do, so nobody's code breaks. You've separated two things: how the code is arranged for you, and how it looks from outside. Some libraries also use `pub use` to pass on a type from another library, so that it becomes part of their own public face.
- *On screen:* the short `use` lines; "inside: yours to arrange; outside: what people rely on".

*Animation, slide S3-4*
- The short `use` lines type in and the hand takes both covers straight from the rail, one step each. Then it takes the same record by the long way, past the divider: same record.
- On "separated two things", behind the rail the filing is rearranged (*illustration*): the dividers swap places and one splits in two. The covers on the rail don't move; only the fine lines behind them swing round to follow.
- End state: the still front, the changed back.

## S4. Before you can publish (~1.6 min) *[pp. 253–255]*

**S4.1: An account and a key**
- The place to publish is crates.io. A crate is simply Rust's word for a library or a program. You sign in with a GitHub account, and from your account page you take an API token: a long secret string. Run `cargo login` and paste it in, and cargo keeps it in a file in your home folder. Anyone who has that token can publish as you. Don't share it. If it ever gets out, revoke it and make a new one.
- *On screen:* `crates.io/me`; `cargo login`; `~/.cargo/credentials.toml`; the token as a row of dots.

*Animation, slide S4-1*
- A studio pass on a lanyard, its long code shown only as dots. On "paste it in", the pass is dropped into a small drawer labelled `~/.cargo/credentials.toml`, which closes.
- On "anyone who has that token", a second hand holds up an identical pass and a door opens for it, just as readily.
- On "revoke it", `grayscale` (its only use) drains the pass to a dead grey, in both hands at once. The door stays shut. A new coloured pass is issued to one of them. End state: one live pass, one dead.

**S4.2: A name**
- Your library needs a name nobody else has. On your own machine you can call it anything. On crates.io, names go to whoever comes first, and once one's taken, it's taken. So search before you get attached to it, and change the `name` in `Cargo.toml` if you have to.
- *On screen:* `[package]`, `name = "guessing_game"`.

*Animation, slide S4-2*
- A floor-to-ceiling wall of record spines, each with a different name. On "whoever comes first", `guessing_game` is struck into a metal plate, raised by `emboss` (its only use), and the plate is fixed to an empty slot.
- On "it's taken", a second spine with the same name is pushed at the same slot and won't go in. The name on it is rubbed out, a new one written, *for example* `number_hunt`, and it slides home in a slot of its own.
- End state: the wall with both in place; the `name` line in the TOML.

**S4.3: Two things it won't go without**
- Try to publish with just a name, and you're turned away. There's a warning, then an error from the server: missing `description`, missing `license`. People need to know what your crate does, and on what terms they may use it. The description can be a sentence or two. It's what people see next to your crate when they search.
- *On screen:* the error, *example output*: `missing or empty metadata fields: description, license`.

*Animation, slide S4-3*
- A job sheet goes through a hatch at the pressing plant. It comes straight back with two boxes ringed in red, *description* and *license*, both blank, and the real message beside them.
- On "what your crate does", the first box is filled in: *A fun game where you guess what number the computer has chosen.* On "when they search", the same sentence shows under the name in a search result (*illustration*).
- End state: one box filled, one still ringed.

**S4.4: A licence**
- For the licence, you write a short, standard name from a public list called SPDX: `MIT`, say. Many Rust projects use the same pair as Rust itself, `MIT OR Apache-2.0`. The `OR` means whoever uses your code can choose either. If yours isn't on the list, put the text in a file and point to it with `license-file`. Then `Cargo.toml` is ready.
- *On screen:* the finished `Cargo.toml`: name, version, edition, description, license.

*Animation, slide S4-4*
- The last box on the job sheet takes `MIT`, typed in. On "the same pair", it becomes `MIT OR Apache-2.0`, and a stiff two-sided card is handed out with the sheet: `MIT` on one face, `Apache-2.0` on the other, `OR` along its edge.
- On "choose either", two users get the same card. One reads the front; the other turns it over and reads the back. Both nod it through.
- On "point to it", a full typed page is clipped behind the sheet instead, for a moment, marked `license-file`, then goes.
- On "ready", the sheet turns into the finished `Cargo.toml` card, line for line. End state: that card.

## S5. Publishing (~1.3 min) *[pp. 255–256]*

**S5.1: `cargo publish`**
- `cargo publish`. Watch what it does, because it isn't just an upload. It packs your files into one archive. Then it unpacks that archive and builds it, the packed copy, to be sure that what you're sending works on its own. Only then does it upload, and wait until the crate can be found. From now on anyone can add it to their project.
- *On screen:* the publish output, *example output*, with `Packaging`, `Verifying`, `Uploading`, `Published` lit in turn.

*Animation, slide S5-1*
- The record goes into its sleeve with its notes, on "packs". On "builds it, the packed copy", a copy is taken from that very sleeve and put on the deck, and the needle runs for a moment: `Verifying`, `Compiling`, `Finished`.
- On "only then", `shrinkwrap` (its only use) pulls tight over the sleeve, with its small wrinkles and shine, and it's passed out through the hatch.
- On "anyone", it's standing in a shop's rack. End state: the sealed record in the rack, four words lit in the terminal.

**S5.2: For good**
- And that's permanent. Version 0.1.0 can never be overwritten, and the code can't be deleted, except in a few special cases. That isn't carelessness. It's the point: crates.io is meant to be an archive, so that a project that builds today still builds years from now. If versions could vanish, any project could stop working overnight. What there's no limit on is new versions.
- *On screen:* "0.1.0: can't be overwritten, can't be deleted"; "new versions: as many as you like".

*Animation, slide S5-2*
- A close view of the groove, a cut valley in the vinyl. An eraser is rubbed along it and does nothing. Crumbs, and the groove is as it was.
- On "years from now", `noise` (its only use) lays a fine film of age over the room: the light goes from day to evening and back several times and the wallpaper changes. The grain builds, and the record on the deck plays the same trace.
- On "no limit", the grain clears, and beside 0.1.0 in the rack stand 0.1.1, 0.2.0, 0.3.0, the row running off to the right. End state: that row.

**S5.3: The next number**
- To release a new version, change `version` in `Cargo.toml` and publish again. Which number? Rust uses semantic versioning, where the three numbers are a message to your users. A fix that changes nothing else: raise the last. Something added, and old code still works: raise the middle. Something that can break their code: raise the first. They can tell from the number whether it's safe to take.
- *On screen:* `1.2.3`, with *fix* ⇒ `1.2.4`, *addition* ⇒ `1.3.0`, *breaking change* ⇒ `2.0.0`, tagged *for example*.

*Animation, slide S5-3*
- A numbering machine, the kind that prints serial numbers, with three metal wheels showing `1 . 2 . 3`. On each kind of change one wheel turns and the stamp comes down and prints the result.
- The wheels carry like a real counter in reverse: when the middle one turns, the last drops to 0; when the first turns, both others drop. The machine is set back to `1.2.3` before each.
- End state: the three printed numbers in a column, each with its meaning. Small text: *below 1.0, the middle number marks a breaking change*.

## S6. When a release is bad (~1.1 min) *[p. 256]*

**S6.1: Pulled from the shelf** *(pause beat)*
- Back to that broken 1.0.1. You can't delete it, but you can yank it. Yanking marks a version so that nobody new starts using it. Now, a project built last month has 1.0.1 written in its lock file, `Cargo.lock`, where cargo records the exact versions it used. And a brand-new project asks for version 1.0. Which version does each one get?
- 4 s.
- The old project keeps 1.0.1. It built yesterday and it builds today. The new one is given 1.0.0, the best one left.
- *On screen:* two projects, `Cargo.lock: 1.0.1` and `guessing_game = "1.0"`; then `1.0.1`, `1.0.0`.

*Animation, slide S6-1*
- A split frame. On the left is a living-room shelf, where a copy of 1.0.1 already stands. On the right is a shop rack, with 1.0.0 and 1.0.1. On "yank", a hand lifts 1.0.1 out of the shop rack and puts it under the counter. Then everything holds still.
- On "keeps 1.0.1", the record at home starts to turn. On "1.0.0", a customer in the shop takes the remaining one.
- The two programs' real outputs appear underneath. End state: each side with its version.

**S6.2: The command**
- The command is `cargo yank`, with the version. If you change your mind, the same command with `--undo`. And if someone insists on exactly the yanked version, cargo tells them why it can't: *version 1.0.1 is yanked*.
- *On screen:* `cargo yank --version 1.0.1` and `… --undo`, with their output (*example output*); the real error line for `=1.0.1`.

*Animation, slide S6-2*
- Two records on the rack, seen close. On "`cargo yank`", a plain paper band slides around 1.0.1 and it can no longer be drawn from the rack; a hand tries once, and the error line appears. On "`--undo`", the band slides off and the same hand takes it.
- End state: the terminal card with both commands.

**S6.3: What a yank won't do**
- One warning. A yank deletes nothing. The code is still there, and anyone can still read it. So if you publish a password by accident, yanking won't help. The only fix is to change the password, right away.
- *On screen:* "yank: hides a version from new projects"; "it does not delete the code".

*Animation, slide S6-3*
- The banded record from S6-2 is set on a deck and played, and its trace spells out, letter by letter, a door code (*illustration*): `4 7 1 9`.
- On "change the password", the camera goes to the door itself. The lock's barrel is drawn out and a new one pushed in. The old code is tried, and the handle doesn't move.
- End state: the record still playing the old code, and a door it no longer opens.

## S7. Recap (~0.3 min) *[pp. 248–256]*

**S7.1: Get it right, then let it go**
- So, before you publish: write comments your users will read, with examples that get tested. Give them a simple way in with `pub use`. Say what it does, and on what terms. Then publish, and the version is there for good. If it turns out wrong, publish a better one, and yank the bad one.
- *On screen:* four short lines: "document it; shape it; describe it; publish it".

*Animation, slide S7-1*
- Callback: one record, seen whole for the first time, turns slowly in the light. As each line is spoken, the part it belongs to catches the light: the printed back (S2-2), the front cover on the rail (S3-3), the licence card (S4-4), the sealed edge (S5-1).
- On "yank the bad one", it takes its place in the rack beside a banded 1.0.1. The lights go down on the shop. End state: the rack, and the four lines.

---

# PART 2 · *Under One Roof* (~9 min)

## S0. Cold open (~0.5 min) *[pp. 256–257]*

**S0.1: Compiled twice**
- Here are two programs, `adder` and `counter`, that both use a little library, `add_one`. Build the first: cargo compiles `add_one`, then `adder`. Build the second: cargo compiles `add_one`, again, then `counter`. Same library, same code, same machine, and the work was done twice. With a library this small you'd never notice. With a big one, you'd be waiting.
- *On screen:* two terminal cards, each with its own `Compiling add_one v0.1.0`.

*Animation, slide S0-1*
- The two real outputs print side by side, line by line, as spoken. On "again", the second `Compiling add_one` line is drawn across to lie exactly over the first. They match to the letter.
- On "you'd be waiting", a queue forms at a bakery counter below the cards while the same loaf goes in to bake for the second time.
- End state: the two matching lines, and the queue.

**S0.2: Title**
- Title "Under One Roof"; subtitle "workspaces, shared tools, and your own cargo commands".
- *On screen:* the title card.

*Animation, slide S0-2*
- Before dawn, a village street. A lamp comes on inside a bakery, and its light shows the title, sign-written on the window glass, with its shadow falling long across the pavement.
- The subtitle is on the awning. Nothing else moves.

## S1. From one package to several (~1.0 min) *[p. 256]*

**S1.1: It grows**
- A package is what `cargo new` gives you: a folder with a `Cargo.toml`. Usually there's a library in it, or a program, or both. Then the library grows, until you want to split it into several smaller ones. That's healthy. Small pieces are easier to understand. But now you've several packages that belong together and change together.
- *On screen:* one package; then three: `adder`, `add_one`, `add_two`.

*Animation, slide S1-1*
- A mound of dough labelled `adder` swells slowly on a bench until it reaches the edges. On "split it", a steel scraper comes down twice and the three pieces are rounded by hand, each one given its own small `Cargo.toml` tag.
- On "belong together", they sit close, edges just touching. End state: three tagged pieces on one bench.

**S1.2: The cost of keeping them apart**
- If they stay separate packages, each one builds in a folder of its own, called `target`, and each keeps a lock file of its own, `Cargo.lock`, the record of exactly which versions it uses. So shared code is compiled once for each of them, and the recorded versions can drift apart.
- *On screen:* the real tree of `apart`: two `target`, two `Cargo.lock`.

*Animation, slide S1-2*
- The tree on the left. On the right, two small bakehouses back to back, each with its own oven, a wall between them.
- On "compiled once for each", `thermalVision` (its only use) shows the pair as a heat camera would: both ovens white-hot, and in each the same loaf, `add_one`. It clears after about a second.
- On "drift apart", two order books lie open, one per house, and a figure in one is changed while the other stays. End state: the two `target` and two `Cargo.lock` lines lit in the tree.

**S1.3: A workspace**
- A workspace is cargo's answer. It's a set of packages that share two things: one output folder, and one lock file. They're still separate packages, each with its own name and its own `Cargo.toml`. They just live under one roof.
- *On screen:* "workspace: one `target`, one `Cargo.lock`".

*Animation, slide S1-3*
- The wall between the two bakehouses is taken down, brick course by brick course, from the top. One of the ovens is bricked up and one of the order books closed and put away.
- What's left is one long room: one oven at the end, one open book on a stand, and the separate benches, each with its name. End state: the oven labelled `target`, the book labelled `Cargo.lock`. This room is the picture for the rest of the video.

## S2. Making one (~1.6 min) *[pp. 256–257]*

**S2.1: The top file**
- Make a folder, `add`, and put a `Cargo.toml` in it. This one's different: there's no `package` table, because it isn't a package. It says `workspace`, and one setting, `resolver`. The resolver is the part of cargo that decides which versions of your dependencies to use. Three is the current one. Leave the line out here and cargo falls back to the oldest, with a warning.
- *On screen:* `[workspace]`, `resolver = "3"`; the warning line ``virtual workspace defaulting to `resolver = "1"` ``.

*Animation, slide S2-1*
- A key turns in the bakery's front door and the empty room's one notice is pinned up inside it: the `Cargo.toml` card, two lines, typed as spoken. Where a `[package]` table would be there's a pale rectangle on the wall, as if one had hung there.
- On "falls back", the `resolver` line lifts off the notice and the gold warning shows in its place, then the line is put back. End state: the two-line notice.

**S2.2: The first member**
- Now, inside that folder, `cargo new adder`. Cargo sees where it is. It makes the package, and it also writes it into the workspace file, in a list called `members`. You don't have to.
- *On screen:* `cargo new adder`, with ``Adding `adder` as member of workspace``; `members = ["adder"]`.

*Animation, slide S2-2*
- The long room in half-light. On "`cargo new adder`", a bench is carried in and set down. As it touches the floor, a pendant lamp with `adder` on its shade comes down on its cord above it and lights.
- On "writes it into the workspace file", the word appears in `members` in the file, at the same warm brightness as the lamp: a lit lamp means a member.
- End state: one bench, one lit lamp, the updated file.

**S2.3: From inside** *(pause beat)*
- Build it, and a `target` folder appears at the top, next to the one `Cargo.lock`. `adder` has no `target` of its own. Now step inside the `adder` folder and run `cargo build` from there. Where does the compiled program go: into a `target` inside `adder`, or the one at the top?
- 4 s.
- The one at the top. It makes no difference where you stand. A workspace has one output folder.
- *On screen:* the real tree after each build.

*Animation, slide S2-3*
- The folder tree grows by two lines, `Cargo.lock` and `target`, as they're named. Then a marker, *you are here*, moves down the tree to `adder`. Everything holds.
- On "the one at the top", back in the room, a loaf on `adder`'s bench is picked up on a long wooden peel, which reaches the whole length of the room into the one oven.
- End state: the tree, unchanged, with `add/target` lit.

**S2.4: Why only one**
- Why insist on that? Packages in a workspace are meant to use each other. If each had its own output folder, each would have to compile all the others again, just to have a copy in the right place. With one folder, a thing is compiled once, and everyone takes it from there. The same three packages as before, now together: `add_one` is compiled once.
- *On screen:* `cargo build` in `together`: three `Compiling` lines, one of them `add_one`.

*Animation, slide S2-4*
- One shelf holding one loaf. On "each would have to", `tile` (its only use) repeats the little scene across the whole frame: the same shelf, the same loaf, over and over in rows.
- On "with one folder", the repeats drop away and the single shelf is left. The loaf is cut, and a slice goes to the `adder` bench and one to `counter`.
- End state: the sliced loaf, and the three real lines, with `Compiling add_one` lit: one.

## S3. Using each other (~0.8 min) *[pp. 257–258]*

**S3.1: A library next door**
- Add a second package, a library this time: `cargo new add_one --lib`. It joins the list of members, and it holds one function, which adds one.
- *On screen:* the tree with `add_one`; `pub fn add_one(x: i32) -> i32 { x + 1 }`; `members = ["add_one", "adder"]`.

*Animation, slide S3-1*
- In the tree, the new folder's lines push the others down to make room, in true alphabetical place, above `adder`.
- In the room, a cane proving basket is turned over on a new bench, and the loaf it leaves has the function's body pressed into its crust as a pattern: `x + 1`. A second lamp comes down and lights over it.
- End state: two benches, two members, the function's code card.

**S3.2: Neighbours aren't partners**
- You might expect `adder` to see it now. It doesn't. Cargo never assumes that two packages in a workspace use each other. You have to say so. In `adder`'s own `Cargo.toml`, under `dependencies`, write `add_one` and the path to its folder. Or type `cargo add add_one`: it finds the one next door.
- *On screen:* ``cannot find module or crate `add_one` in this scope``; then `add_one = { path = "../add_one" }`.

*Animation, slide S3-2*
- The two benches, an arm's length apart. The baker at `adder` reaches across for `add_one`'s loaf. The compiler card drops between them like a counter flap, with the error.
- On "you have to say so", an order slip is written, `add_one = { path = "../add_one" }`, and pushed onto the spike on `adder`'s bench. The flap lifts. The loaf is handed over.
- End state: the slip on its spike, and the dependency line in the file.

**S3.3: Build and run**
- Now `adder` can call `add_one`. Build from the top folder, and cargo works out the order by itself: the library first, then the program that needs it. To run a particular program, name its package with `-p`. Ten plus one is eleven.
- *On screen:* `add_one::add_one(num)`; `cargo build`; `cargo run -p adder` ⇒ `Hello, world! 10 plus one is 11!`

*Animation, slide S3-3*
- A tall cooling rack with two shelves. On "the library first", `add_one` slides onto the lower shelf; on "then the program", `adder` goes above it, resting on it, each as its `Compiling` line prints.
- On "`-p`", the shelf label `adder` swings out and the loaf with that label is taken. Its wrapper reads the output line.
- End state: the rack, the terminal with the real run.

## S4. Outside code (~1.5 min) *[pp. 258–259]*

**S4.1: One lock file**
- Suppose `add_one` needs `rand`, a library for random numbers. Add it to `add_one`'s dependencies and build. Cargo downloads it and writes the exact version into the lock file, the one at the top. You asked for 0.8.5, and today you get 0.8.8, because that line means *0.8.5 or anything newer that's compatible*. The lock file says which.
- *On screen:* `rand = "0.8.5"`; `Compiling rand v0.8.8` (*yours will differ*); `Cargo.lock`: `name = "rand"`, `version = "0.8.8"`.

*Animation, slide S4-1*
- A delivery comes in at the back door: a sack marked `rand`, put on the common shelf. The order book is opened to a new line.
- On "0.8.8", a stencil is laid on the open page and flour is dusted through it. The number is left behind with the broken, grainy edge of `speckle` (its only use). Then it's inked in firmly, and the grain is gone: now it's recorded.
- End state: the book's line, `rand 0.8.8`, and the slip that asked for `0.8.5` beside it.

**S4.2: It's right there** *(pause beat)*
- So `rand` is downloaded, it's compiled, and it's in the shared lock file. Over in `adder`, you write `use rand;`. Does it compile?
- 4 s.
- No. *No external crate `rand`.* A shared folder isn't a shared list. Each package says for itself what it uses, and `adder` never asked.
- *On screen:* `use rand;` in `adder/src/main.rs`; the E0432 card.

*Animation, slide S4-2*
- The common shelf, with the sack in plain view, seen from `add_one`'s bench. The question is asked and everything holds.
- On "no", the camera swings round to `adder`'s side of the same shelf. From here a coarse cloth hangs over the sack, textured by `burlap` (its only use), with a tag: *for add_one*. The hand stops at it. The compiler card appears.
- End state: the covered sack, the error, and `adder`'s dependency list without `rand` in it.

**S4.3: Declared twice, there once**
- The fix is to add `rand` to `adder`'s file too. Now two packages ask for it, and there's still one entry in the lock file, one download, one copy compiled. Everyone uses the same version, so a value that `add_one` makes with `rand` is something `adder` can use.
- *On screen:* both `Cargo.toml` files with `rand = "0.8.5"`; "1 `Cargo.lock`, 1 `rand`".

*Animation, slide S4-3*
- A second slip is written and spiked on `adder`'s bench. The cloth is drawn off the sack.
- On "still one entry", the order book: the second order runs its finger down the page, finds the line already there, and adds only a tick in the margin.
- On "something `adder` can use", a measure is scooped at one bench, passed across, and levels off exactly in the other bench's cup. End state: two slips, one line, one sack.

**S4.4: When they can't agree**
- What if one package asks for version 0.8 and another for 0.9, and those two aren't compatible? Then cargo brings in both, and both are in the lock file. It still builds. Cargo will always try to get by with as few versions as it can, but it won't pretend that two different ones are the same.
- *On screen:* `rand = "0.8.5"` and `rand = "0.9"`; the lock file: `0.8.8`, `0.9.5` (*for example*, *yours will differ*).

*Animation, slide S4-4*
- Two sacks side by side on the shelf, identical. On "aren't compatible", `hue` (its only use) turns the second one's colour steadily, from cream through to a clear blue-grey, until no one could mix them up: same name, different stuff.
- Two lines are in the book now. A slip from each bench is tied to its own sack. End state: two sacks, two lines, two slips.

## S5. Testing and sharing the pieces (~0.7 min) *[pp. 259–260]*

**S5.1: Test everything**
- Put a test in `add_one`, and run `cargo test` at the top. It tests every member. You get a report for each: `add_one`, one test, passed. `adder`, no tests. Then the examples in `add_one`'s documentation, none of those either.
- *On screen:* the real output, its three reports marked.

*Animation, slide S5-1*
- The loaves are out on the rack. A baker tests bread by turning it over and knocking on the base: a good one sounds hollow. As each report is named, the matching loaf is turned and knocked. `add_one` answers with a round, open ripple and a green `1 passed`. `adder` is turned over and there's nothing marked to knock on: `0`.
- For the last report, a card with the recipe printed on it is turned over, also blank.
- End state: the three reports, each beside its loaf or card.

**S5.2: Test one**
- To test a single package, use `-p` again and its name: `cargo test -p add_one`. `adder` isn't touched. If you publish these packages, it's the same idea: each is published separately, by name.
- *On screen:* `cargo test -p add_one`, with its two reports; "published one at a time".

*Animation, slide S5-2*
- Glass domes come down over every loaf on the counter but one. Under the open light, `add_one` alone is knocked.
- On "published separately", the domes lift, and the loaves go one by one into paper bags, each with its own label and its own version number, never all in one bag.
- End state: separate bags in a row.

**S5.3: When it's worth it**
- A workspace is worth setting up when you have packages that change together. Each stays small enough to understand, and they can't quietly drift onto different versions of the same thing.
- *On screen:* "small pieces; one set of versions; nothing compiled twice".

*Animation, slide S5-3*
- One unbroken walk down the room, at a baker's walking pace: past the benches, each under its lamp, on "small enough to understand"; past the one book on its stand, on "drift onto different versions"; to the one oven at the far end.
- End state: the camera at rest in front of the oven, looking back up the room, with three short labels.

## S6. Installing programs (~1.4 min) *[pp. 260–261]*

**S6.1: Only things that run** *(pause beat)*
- Cargo can also fetch programs that other people have shared, for you to use: `cargo install`, and the name. It's meant for tools Rust programmers pass around, not to replace your system's own installer. Now, `rand` is a library. What does `cargo install rand` do?
- 4 s.
- It refuses. *There is nothing to install in `rand`, because it has no binaries.* A package needs a binary target, something that runs. A library does nothing alone. You use it inside something else.
- *On screen:* `cargo install rand`; then the real error.

*Animation, slide S6-1*
- Two things on the counter: a finished loaf, and a jar of sourdough starter. The jar is labelled `rand`. The question is asked, and everything holds.
- On "refuses", the jar is pushed across the counter and pushed back, with the error. On "something that runs", `dropShadow` (its only use) lifts the loaf clear of the counter, so that it stands on its own in the light. On "inside something else", a spoonful of the starter is folded into a bowl of dough.
- End state: loaf marked *binary: runs*; jar marked *library: goes into something*.

**S6.2: `ripgrep`**
- Here's a real one. `ripgrep` is a tool for searching files, written in Rust. Watch the output. Cargo downloads the source code, not a finished program, and compiles it on your machine, with the release profile, so it's fast. And read the last lines: the package is called `ripgrep`, but the program it installed is called `rg`.
- *On screen:* the install output, trimmed: `Downloaded ripgrep v16.0.0`, `Compiling …`, ``Finished `release` profile``, `Installing ~/.cargo/bin/rg`, ``(executable `rg`)``; *yours will differ*.

*Animation, slide S6-2*
- A parcel labelled `ripgrep` arrives on the step. On "not a finished program", it's opened, and there's no loaf in it, only a recipe and the ingredients measured out.
- On "compiles it on your machine", they go through your own oven as the `Compiling` lines pass. What comes out has a different name burnt into the crust: `rg`.
- End state: the loaf `rg` beside the empty parcel `ripgrep`, with the last line of output lit.

**S6.3: Where it goes**
- It goes into one folder, `.cargo/bin` in your home folder. For your terminal to find it, that folder has to be on your `PATH`, the list of places it searches when you type a command. The usual Rust installer sets that up. If it's missing, cargo warns you. Then type `rg`, and it runs.
- *On screen:* `~/.cargo/bin/rg`; `PATH`; the real warning, ``be sure to add … to your PATH``.

*Animation, slide S6-3*
- `rg` is typed at a prompt. Above it, a row of wall cupboards with folder names on the doors: `/usr/local/bin`, `/usr/bin`, `/bin`. They open one after another, and each is bare of `rg`. The search ends with nothing.
- On "has to be on your `PATH`", one more cupboard, `~/.cargo/bin`, is hung at the end of the row. The doors open again in order, and in the last one there's `rg`.
- End state: that door open, the command running. The three system folders are tagged *for example*.

## S7. Your own cargo command (~0.7 min) *[p. 261]*

**S7.1: Any program called `cargo-something`**
- There's one more thing `PATH` makes possible. Type `cargo hello`, and cargo says there's no such command. But before it gives up, it looks on your `PATH` for a program called `cargo-hello`. If there is one, it runs it. That's the whole mechanism. Nobody had to change cargo.
- *On screen:* ``error: no such command: `hello` ``; `cargo hello` ⇒ `cargo-hello`.

*Animation, slide S7-1*
- A menu board behind the counter, in painted letters: `build`, `run`, `test`. On "`cargo hello`", the order is read down the board and isn't on it: the error.
- On "before it gives up", the order is taken again, and this time the two words on the slip, `cargo` and `hello`, are pulled together with a hyphen between them. The slip now reads `cargo-hello`, the name of a program, and it's carried along the cupboards (a callback to S6-3).
- End state: the hyphenated name, and the open question: is there one?

**S7.2: One install later**
- So write a small program with that name, install it, and `cargo hello world` works as if it had always been there. It even shows up in `cargo --list`, next to `build` and `run`. Its arguments arrive with the command's own name first. Many of the tools Rust programmers rely on are made just this way.
- *On screen:* the program's real output, `arguments: ["hello", "world"]`; the three `cargo --list` lines (*for example*).

*Animation, slide S7-2*
- The cupboard `~/.cargo/bin` opens and `cargo-hello` is put in it. The same order is called again, and it's filled.
- On "`cargo --list`", a fourth word is painted onto the menu board, stroke by stroke, in the same hand as the others: `hello`.
- On "arguments", the two words on the order drop into two numbered cups, `hello` and `world`. End state: the board with four items, and the output.

## S8. Recap (~0.5 min) *[pp. 248–261]*

**S8.1: Under one roof**
- So: when one package becomes several, give them a workspace. One output folder, one lock file, and each package says what it uses. Install other people's programs with `cargo install`, and extend cargo itself with a program of the right name. Rust's own library is kept small on purpose, so most of what you use will come from people who shared it this way. That can include you.
- *On screen:* "one `target`, one `Cargo.lock`"; "say what you depend on"; "`cargo install`"; "`cargo-something`".

*Animation, slide S8-1*
- Callback to the title: the bakery from the street, now in full morning light, the window clear. Through it, the things already seen are in their places, and each catches the light as it's named: the oven and the book, the slips on their spikes, the cupboards, the menu board.
- On "that can include you", the shop door is opened from the inside and its sign is turned round to face the street. End state: the open door, and the four lines.

---

## Appendix A: Corrections and checks (cargo/rustc 1.98.1)
1. **Not run, quoted from the source:** `cargo login`, `cargo publish` (the failure in S4.3 and the success in S5.1), `cargo yank` and its `--undo`. Each carries the *example output* tag. What could be checked without touching crates.io was: see items 2 to 4.
2. **The missing-metadata warning has new words.** Today's, from `cargo package` (it makes the archive locally and uploads nothing): `warning: manifest has no description, license, license-file, documentation, homepage or repository`, with the link in a `= note:`. The print has `See https://… for more info.` Packaging alone succeeds. The refusal is the server's, so S4.3's wording, "an error from the server", is right.
3. **Yanking was checked in a made-up registry.** `check.py` builds a folder with 1.0.0 and 1.0.1 and sets the `yanked` mark in its index file. A project with a lock file still builds with 1.0.1, also after its cache and `target` are deleted; a new one gets 1.0.0; `=1.0.1` fails with `version 1.0.1 is yanked`; with the mark off it works again. All three of the source's claims hold.
4. **`cargo yank --vers` is now documented as `--version`** (`cargo yank --help`). The screen uses `--version`. Whether `--vers` is still accepted wasn't tested.
5. **`cargo new`** prints `Creating binary (application) …` and `Creating library …`, where the print has `Created`, plus a note about `Cargo.toml` keys (trimmed on screen). Inside the workspace, ``Adding `adder` as member of workspace at `/projects/add` ``.
6. **`members` is sorted:** after the second `cargo new`, today's file reads `members = ["add_one","adder"]`. The print has `["adder", "add_one"]`. On screen it's shown with a space after the comma.
7. **`rand = "0.8.5"` resolves to 0.8.8 today,** where the print shows 0.8.5. S4.1 uses the difference to say what the line means. These versions will drift: if `check.py` reports a DIFF in a `ws_rand*` case, look there first.
8. **`ripgrep` is at 16.0.0** (14.1.1 in the print). `expected/ripgrep_install.txt` was recorded once with a scratch `--root`, so it ends with the `PATH` warning that S6.3 shows. On screen the root reads `~/.cargo`, as it would without `--root`, and is labelled *output trimmed*.
9. **Doc tests** end with one more line today, `all doctests ran in …; merged doctests compilation took …`. It's trimmed on screen, and labelled. So is the empty unit-test report above them.
10. **Doc page:** the print's Figures 14-1 to 14-4 match today's pages in content. The words on the page card come from the HTML that `cargo doc` wrote.
11. **"`dev` uses level 0" is true by omission:** cargo passes no `-C opt-level` in `dev`, and rustc's own default is 0.
12. **Level 3 isn't always faster than level 1.** In the measured loop, levels 1, 2 and 3 can't be told apart. S1.2 shows 0 against 3; S1.3 says that level 1 gets nearly all of it *here*. Never generalise.
13. **No mistakes of substance found in the source.** One addition: besides typing the path dependency by hand, as the source does, `cargo add add_one`, run inside `adder`, finds the local member (checked: ``Adding add_one (local) to dependencies``). The compiler's own hint suggests the same command.
14. **The resolver line:** without it, cargo warns that a virtual workspace defaults to `resolver = "1"` even though its members are on edition 2024 (checked, `ws_no_resolver`).
15. **Added and checked for the videos** (*for example*): `sums` and its timings; `add_one` with two slashes, with `x + 2`, and with a misplaced comment; `art::mix` before the re-export; `apart` and `together`; the undeclared dependency; two versions of `rand`; `cargo install rand`; `cargo-hello`.
    - Not run: the standard library functions named in S2.4. Their documentation has those headings; the builder should look once more before recording.
    - From general knowledge, not from the source: the meaning of the three version numbers in S5.3. The source only points to the rules at semver.org.
16. **`check/check.py`:** 29 cases, 29/29. `python3 check/check.py [case]`, or `--update`. The first run downloads `rand`. It never publishes, logs in, yanks, or installs outside its scratch folder. Timings are in `check/MEASURED.md`, made with `check/measure.py`.

## Appendix B: Pronunciation (ElevenLabs)
- `///` "three slashes"; `//!` "two slashes and an exclamation mark"; `::` silent: "art, kinds, primary color".
- `opt-level` "opt level"; `--release` "release", as in "cargo build release"; `-C opt-level=3` is shown, not read.
- `my_crate` "my crate"; `add_one` "add one"; `lib.rs` "lib dot R-S"; `Cargo.toml` "Cargo dot toml", said "TOM-ul", written as it was in *One Command Away* and *A Line and a Crate*; `Cargo.lock` "Cargo dot lock".
- `crates.io` "crates dot I-O"; `crates.io/me` is shown, not read. `SPDX` "S-P-D-X". `MIT OR Apache-2.0` "M-I-T or Apache two".
- `1.0.1` "one dot oh dot one"; `0.8.5` "zero eight five"; `0.1.0` "zero one zero". Keep one style in each video, and spell them in the narration text.
- `--undo` "undo"; `-p` "dash P"; `--lib` "lib"; `--list` "list"; `--open` "open".
- `rand` "rand" (as in *brand*); `ripgrep` "rip grep"; `rg` "R-G"; `PATH` "path".
- `cargo-hello` "cargo dash hello"; `pub use` "pub use" (*yooz*, the verb). Listen to "use" in `use rand`.
- Say "licence" as one word everywhere; on screen the TOML key is `license`.
- "yank" at the start of a sentence: check it isn't clipped.

## Appendix C: Build plan
- **Projects:** two Remotion projects, `part1/video` and `part2/video`, from the Rust series kit. Copy the kit from `fill-in-the-type/part1/video` (orange lifetimes and attributes, current `CompilerMessage`, caption fix in `meta.mjs`).
- **New components:**
  - the documentation page card (Part 1): a plain browser window; text only from `check/expected/docs*.txt` and `art_*.txt`;
  - a `Cargo.toml` mode for the code card: tables teal, keys cream, strings gold;
  - doc comments in cream in `paintRust`, ordinary comments dim;
  - Part 1: the record in three views (side-on deck, face, groove close-up), the sleeve back, the browsing bin with its front rail, the spine wall, the job sheet, the numbering machine;
  - Part 2: the long room (one scene that the camera moves in), the folder tree, the loaf, the peel, the spike with slips, the order book, the cupboards, the menu board.
- **Effect notes:**
  - `rings` generates its own pattern: use it masked to the disc (`maskToSourceAlpha`), in two close greys, thin, or it will look like a target.
  - `speckle` cuts holes in the layer it's given, so it goes on the flour layer only, over an unbroken page.
  - `tile` needs a small source layer on a transparent ground.
  - `thermalVision` colours by brightness: the ovens and loaves must be the brightest things in its layer. Keep the tree outside it.
  - `noise` and `paper` stay weak enough to read through; `shrinkwrap`'s `displacement` at about 5 or less, because there's text on the sleeve.
  - `emboss` draws its own line texture. Test it on the plate first; if it doesn't raise the letters, build the relief from two offset copies and drop the effect.
- **S1-2 runs in real time:** 1.9 s and 0.5 s at 30 fps are 58 and 15 frames. Time the line so that the slow needle has room to finish.
- **Values:** everything on a terminal, compiler or page card is copied from `check/expected/`.

## Appendix D: Decisions and cuts
1. **Split in two.** Preparing and publishing one library is one story; working with several packages and other people's programs is another. Each stands alone.
2. **The cold open of Part 1** starts at the end of the story, with the release that can't be deleted, because it's the reason for everything before it.
3. **`cargo-hello`, `apart`/`together`, two versions of `rand` and the yank experiment** aren't in the source. Each turns a claim into something seen.
4. **The numbers for `opt-level`** replace the source's plain statement that release builds take longer and run faster.
5. **Semantic versioning** gets one beat. The source only names it, but without it "choose the next number" says nothing.
6. **The exercise** (add an `add_two` crate) is left out of the narration; it was built and works (`ws_two`), and `add_two` appears in S1.1.
7. **Dropped:** the full list of other profile settings; the link to more metadata fields; "look at crates you've installed"; the hint that a README says whether a crate has a program; congratulations.
8. **Which licence to choose** isn't discussed, as in the source.
9. **Cuts if long, in order:**
   - Part 1: the last sentence of S3.4; S2.4's examples from the standard library; S6.2 folded into S6.1.
   - Part 2: S5.3; the resolver fallback in S2.1; the last sentence of S3.2.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 248 | opening: what Cargo can do | 1·S0, 2·S0 |
| pp. 248–249 | *Customizing Builds with Release Profiles*: `dev` and `release`; `opt-level`, its defaults and why; overriding | 1·S1 |
| pp. 249–250 | *Making Useful Documentation Comments*: `///`, Markdown, `cargo doc`, `--open` | 1·S2.1–S2.3 |
| p. 250 | *Commonly Used Sections*: Examples, Panics, Errors, Safety | 1·S2.4 |
| pp. 250–251 | *Documentation Comments as Tests* | 1·S2.5, S2.6 |
| p. 251 | *Contained Item Comments*: `//!`, the front page | 1·S2.7 |
| pp. 251–253 | *Exporting a Convenient Public API*: `art`; long paths; `pub use`; both paths work; re-exporting a dependency | 1·S3 |
| pp. 253–254 | *Setting Up a Crates.io Account*: token, `cargo login`, keeping it secret | 1·S4.1 |
| pp. 254–255 | *Adding Metadata to a New Crate*: unique name; the error; description; licence, SPDX, `OR`, `license-file` | 1·S4.2–S4.4 |
| p. 255 | *Publishing to Crates.io*: the output; permanence and why | 1·S5.1, S5.2 |
| p. 256 | *Publishing a New Version of an Existing Crate* | 1·S5.3 |
| p. 256 | *Deprecating Versions from Crates.io*: yank, lock files, `--undo`, secrets | 1·S6 |
| p. 256 | *Cargo Workspaces*: why split | 2·S1 |
| pp. 256–257 | *Creating a Workspace*: the top file, resolver, `members`, one `target` and why | 2·S2 |
| pp. 257–258 | *Creating the Second Package in the Workspace*: path dependency, building, `cargo run -p` | 2·S3 |
| pp. 258–259 | *Depending on an External Package*: one lock file; declaring per package; the error; incompatible versions | 2·S4 |
| pp. 259–260 | *Adding a Test to a Workspace*: all, `-p`; publishing each; when to use one | 2·S5 |
| pp. 260–261 | *Installing Binaries with `cargo install`*: binary targets, the install folder, `PATH`, `ripgrep` | 2·S6 |
| p. 261 | *Extending Cargo with Custom Commands*: `cargo-something`, `--list` | 2·S7 |
| p. 261 | *Summary* | 1·S7, 2·S8 |

## Appendix F: Device ledger
Replaced after grepping the earlier outlines: a rail of pegs (*Common Ground*), a perforated strip (*Logic Plus Control*, *Forward and Back*) and a one-line floor plan (*A Frame for Every Call*, *Chip to Grip*).

**Part 1:**
- S0-1: a needle that keeps hopping, in every window of a street.
- S0-2: the title pressed into warm vinyl.
- S1-1: one tape, a quick lathe and a slow press.
- S1-2: two needles racing at the programs' true speeds; **`rings`** for the grooves.
- S1-3: a dial on each machine, only one turned (pause).
- S2-1: a pencilled tape box behind a closed studio door, and a printed sleeve.
- S2-2: Markdown marks turning into what they mean; **`paper`**.
- S2-3: a die-cut sheet folding into the page.
- S2-4: an editor's blue pencil down a checklist.
- S2-5: the needle set down on printed code.
- S2-6: two sound traces that part at the last step (pause).
- S2-7: writing inside a lid that comes through to the front.
- S3-1: the browsing bin at two eye levels.
- S3-2: a hand counting its steps, then closing on nothing.
- S3-3: covers face out on a front rail.
- S3-4: the filing rearranged behind a rail that doesn't move.
- S4-1: a studio pass drained of colour; **`grayscale`**.
- S4-2: a name plate on a wall of spines; **`emboss`**.
- S4-3: a job sheet sent back with two red rings.
- S4-4: a two-sided card with `OR` on its edge.
- S5-1: the packed copy played, then sealed; **`shrinkwrap`**.
- S5-2: an eraser on a groove; years going by; **`noise`**.
- S5-3: a three-wheel numbering machine.
- S6-1: a home shelf and a shop rack (pause).
- S6-2: a paper band on and off.
- S6-3: a record that still speaks the old code, and a lock with a new barrel.
- S7-1: callback: one record, its parts catching the light.

**Part 2:**
- S0-1: two identical output lines laid over each other.
- S0-2: sign-writing on a lit window, its shadow on the pavement.
- S1-1: dough cut with a scraper.
- S1-2: two ovens for one loaf; **`thermalVision`**.
- S1-3: a dividing wall taken down.
- S2-1: a notice pinned up beside the pale patch where `[package]` would hang.
- S2-2: a named lamp coming down and lighting over each member's bench.
- S2-3: a long peel reaching the one oven (pause).
- S2-4: the same shelf repeated across the frame, then one; **`tile`**.
- S3-1: a proving basket that leaves the code in the crust.
- S3-2: a counter flap, and an order slip on a spike.
- S3-3: a cooling rack filled in build order.
- S4-1: a version stencilled in flour, then inked; **`speckle`**.
- S4-2: the same shelf from the other side, under a cloth; **`burlap`** (pause).
- S4-3: a tick in the margin instead of a second line.
- S4-4: two sacks that turn out different; **`hue`**.
- S5-1: knocking on the base of a loaf.
- S5-2: glass domes over all but one; separate bags.
- S5-3: one unbroken walk down the room.
- S6-1: a loaf and a jar of starter; **`dropShadow`** (pause).
- S6-2: a parcel with a recipe in it.
- S6-3: a row of cupboards searched in order.
- S7-1: a menu board, and two words joined by a hyphen.
- S7-2: a fourth item painted on the board.
- S8-1: callback: the shop in the morning, its sign turned to the street.
