# Field by Field *(working title)*
### Two short Rust videos: the traits `derive` can write for you, and the tools and editions that let Rust code stay tidy, correct and buildable for years

*An outline for two videos on *The Rust Programming Language*, 3rd edition (Rust 1.85, edition 2024), back matter: "Derivable Traits" (`material/The-Rust-PL.pdf`, PDF pp. 448–451), "Useful Development Tools" (pp. 452–454), "Editions" (pp. 455–456), and "Raw Identifiers" from the keywords list (pp. 434–437). The operators list (pp. 438–447) is reference only and isn't a topic. Builder tags like *[p. 449]* name the source pages, for the builder only. Every program, command and compiler message on screen was compiled and run, or run through the tool, with rustc/cargo 1.98.1, rustfmt 1.9.0 and Clippy 0.1.98. `check/check.py` rebuilds all 54 cases in a scratch copy and diffs against `check/expected/`: 54/54 match.*

Rendered videos (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Two videos, each standalone.**
  - ***Field by Field*** (Part 1 here, ~10.8 min): what the derive attribute writes; why only nine traits can be derived and `Display` can't; for each of `Debug`, `PartialEq`/`Eq`, `PartialOrd`/`Ord`, `Clone`/`Copy`, `Hash` and `Default`, what you get, what it asks of every field, and what in the standard library asks for it.
  - ***Old Code, New Compiler*** (Part 2 here, ~10.5 min): rustfmt, `cargo fix`, Clippy and rust-analyzer, each run for real (rust-analyzer described); then editions: why they exist, the edition key, keywords and raw identifiers, what happens when a crate moves to an edition that has reserved one of its names, `cargo fix --edition`, and crates of different editions in one program.

  "Part 1" and "Part 2" are labels for the builder. Neither video says them, and neither mentions the other.
- **It never points at its source.** Not "the book", "appendix", "chapter", "section", "listing", or a page. It names no people. No forward references: the source's pointers to custom derive macros, the edition guide and other chapters are dropped, or answered on the spot in a sentence.
- **Code, commands and messages are exact,** as the 1.98.1 toolchain prints them (Appendix A lists every difference from the printed text). A message is cropped to the lines being discussed and labelled *output trimmed*. Code that isn't in the source is tagged *for example*; anything drawn that isn't real output is tagged *illustration*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each video has **three pause beats**, each with the 4-second countdown ring.
- **One animation per slide,** written under its beat. One moving idea at a time, moving only while the narration is on it. During a countdown only the question and the ring show. No signature device repeats within a video, across the two, or from earlier outlines in `products/` (grepped; Appendix F). The exceptions are the named recurring elements, and callbacks named as such.
- **Heavy effects, each used once, for one meaning:**
  - **Part 1:**
    - `shine`, the derive line writing its impl block as the light passes (S1-1);
    - `sphere`, one value with many possible faces, of which `Display` must choose one (S1-3);
    - `noiseDisplacement`, not-a-number, which never lines up with its own reflection (S3-2);
    - `linearGradient`, declaration order read as less-to-greater (S4-4);
    - `shrinkwrap`, a `Copy` value sealed, with nothing to override (S5-2);
    - `snowFall`, default values settling into empty fields (S7-1).
  - **Part 2:**
    - `turbulentDisplace`, layout that won't settle until there's one style (S1-1);
    - `whiteNoise`, the same warning on every build, read as noise (S2-1);
    - `vignette`, Clippy picking out one literal (S3-2);
    - `zoomBlur`, jump to definition (S4-2);
    - `uvTranslate`, the six-week stream of releases (S5-1);
    - `pixelate`, small changes coming into focus as an edition (S5-2).
- **JS animation devices** (from `JS_ANIMATION_CAPABILITIES.md`; each once, for one meaning; ledger rows in Appendix C):
  - **Part 1:** untried: Rough.js sketched 3D object (S2-1, `Debug` shows the whole shape, back edges too); untried: D3 contours of a function (S4-2, derived order as contours over two fields, callback in S4-3); D10 chords (S8-1, which standard-library uses ask for which traits together).
  - **Part 2:** untried: Matter.js reverse gravity (S1-2, `cargo fmt` putting the same tokens back in their places); untried: clean 3D → Rough.js blueprint (S4-1, the Language Server Protocol as a drawing any editor can build to); untried: three.js `RenderTransitionPass` (S8-1, two editions' builds differ only at the first station).
- **Mono rules:** ⇒ never ⟹; 1/2 never ½. Check `#[derive(…)]`, `r#`, `{:?}`, `::`, `'\0'` and rustc's gutter in JetBrains Mono. Ligatures stay off (`!=`, `<=`, `>=` and `==` must show as typed).

---

## 0. Production frame

| | Part 1 · *Field by Field* | Part 2 · *Old Code, New Compiler* |
|---|---|---|
| **Target runtime** | ≈ 10.8 min: S0–S8, 23 beats, about 8,950 characters at the real eleven_v4 rate (about 14 a second), plus three 4 s pauses | ≈ 10.5 min: S0–S8, 23 beats, about 8,650 characters, plus three 4 s pauses |
| **Assumed audience** | Writes simple Rust: structs, enums, `impl` blocks, traits, `Vec`, `String`, `Option`, `HashMap`. Has seen `{:?}` once. | Has built a Cargo project and seen a compiler warning. Nothing else assumed. |
| **Thesis** | `#[derive(…)]` writes the obvious implementation of a trait: field by field, in the order the fields are written. That's why it asks every field to have the trait too, why the order of the fields decides a comparison, and why some traits (`Display`) can't be derived at all: there's no obvious answer. Which traits to derive is mostly decided by what asks for them: printing, `assert_eq!`, hash map keys, sorting, `to_vec`, `unwrap_or_default`. | Rust ships tools for the chores: rustfmt for layout, `cargo fix` for warnings with one clear fix, Clippy for likely mistakes, rust-analyzer for the editor. And it ships changes that would break code, such as a new keyword, only in an edition you opt into. Every compiler still reads every older edition, crates of different editions link together, a raw identifier (`r#name`) reaches a name that has become a keyword, and `cargo fix --edition` does the renaming for you. |
| **One-line answer** | Derive writes it field by field; every field must play along. | Old code keeps building; you move when you choose, and the tools carry you. |

**Terminology** (say each once, where it first appears):
- **Part 1:** trait; impl block; derive attribute; procedural macro; `Display`, `Debug`; pretty-printing; `assert_eq!`; `PartialEq`, `eq`; `Eq`; floating point, not-a-number (NaN); `PartialOrd`, `partial_cmp`, `Ordering`, `Option`; `Ord`, `cmp`; B-tree set; `Clone`, heap; `to_vec`, slice; `Copy`, stack; move; `Hash`, hash function; hash map key; `Default`; struct update syntax; `unwrap_or_default`; the `#[default]` attribute.
- **Part 2:** rustfmt, `cargo fmt`, community style; warning; rustfix, `cargo fix`; commit, version control; lint, Clippy; deny; rust-analyzer; Language Server Protocol; autocompletion, jump to definition, inline errors; release, six-week cycle; edition; `Cargo.toml`, edition key; backward compatibility; keyword, reserved keyword; identifier; raw identifier `r#`; opt in; `cargo fix --edition`; crate, dependency, link.

### Notation on screen: the Rust series' visual language
- **Palette** (the Remotion kit's `C`):
  - ground #16181d, panel #1f232b, text #f3efe6, dim #a3a9b6;
  - blue #6aa9ff, violet #b39dff, teal #5ec4b6, gold #ffbf5e, red #ff6b6b, green #5fd99a, orange #e08a5b, slate #9aa3b5.
- **Colour roles:**
  - Rust keywords (`struct`, `enum`, `fn`, `let`, `match`, `async`, `impl`) violet; attributes (`#[derive(…)]`, `#[default]`) violet at 70%;
  - types, traits and variants (`Ring`, `Catch`, `PartialEq`, `Juvenile`, `Some`) teal;
  - values and literals gold;
  - functions, methods and macros (`eq`, `cmp`, `to_vec`, `assert_eq!`) blue;
  - compiler errors red; warnings orange; successful runs green;
  - terminal panels on a darker ground (#101216).
- **Trait colours, fixed for Part 1's drawings** (code cards keep every trait teal): `Debug` slate; `PartialEq`/`Eq` blue; `PartialOrd`/`Ord` violet; `Clone`/`Copy` green; `Hash` gold; `Default` orange.
- **Edition colours, fixed for Part 2's drawings:** 2015 slate, 2018 blue, 2021 teal, 2024 gold.
- **Recurring elements, both parts:** the Rust code card; the terminal card; the compiler message card, laid out as rustc prints it; the countdown ring.
- **Part 1's own recurring elements:**
  1. **the field strip:** a value drawn as a row of cells, one per field, in declaration order, each cell headed by its field name. A nested struct is a cell holding a smaller strip. A `String` cell has a short cord running down to its text on the heap below. Each trait's beat does something different along the strip; that difference is the point;
  2. **the ring:** a bird ring, a narrow aluminium band, engraved with a series letter and number (`K 40211`), the picture of a `Ring` value.
- **Part 2's own recurring elements:**
  1. **the shelf:** four bound volumes of a dictionary, spines `2015`, `2018`, `2021`, `2024` in the edition colours, and a paper bookmark marking the edition a crate is written in;
  2. **the terminal card,** with the `$` prompt and command typed in, then the tool's output.
- **Worlds** (used lightly; code, terminals and messages stay plain):
  - Part 1: **a bird-ringing station**: mist nets, rings, a ringer's record form, a visitor's board.
  - Part 2: **a dictionary publisher**: editions on a shelf, words that become headwords, quotation marks.

  No earlier outline uses either world (grepped: "ringing", "mist net", "ornitholog", "dictionary publisher", "lexicographer"). A stamp album appeared once in *Why3 guide* Part 9; neither world here uses one.
- **Never more than about 4 lines of text** besides a code, terminal or compiler card.

### Running examples (all from `check/`; outputs copied from `check/expected/`)
- **Part 1** (all *for example*; the source has no code for these traits):
  - **`Ring`** and **`Catch`**:
    ```rust
    struct Ring {
        series: char,
        number: u32,
    }

    struct Catch {
        ring: Ring,
        species: String,
        wing_mm: f32,
    }
    ```
    - with all nine derives on `Ring`: `Ring { series: 'K', number: 40211 } true` and `Ring { series: '\0', number: 0 }` (`d_all`);
    - no `Debug`: ``error[E0277]: `Ring` doesn't implement `Debug` `` with ``help: consider annotating `Ring` with `#[derive(Debug)]` `` (`d_debug_missing`); with it, `Ring { series: 'K', number: 40211 }` and the pretty form of a catch (`d_debug`);
    - `assert_eq!` of rings 40211 and 40217: `assertion `left == right` failed`, `left: Ring { series: 'K', number: 40211 }`, ` right: Ring { series: 'K', number: 40217 }` (`d_assert_eq_fail`); without `Debug`, E0277 at the `assert_eq!` (`d_assert_eq_no_debug`);
    - `#[derive(Display)]`: ``error: cannot find derive macro `Display` in this scope`` (`d_display_derive`); a hand-written `Display`: `a robin with a 72.5 mm wing` (`d_display_impl`);
    - two catches of one robin, wing 72.5 and 73.0: `false`; their rings: `true`; `Age::Adult == Age::Adult`: `true`; `Age::Adult == Age::Juvenile`: `false` (`d_eq`); a hand-written `eq` behaves the same (`d_eq_by_hand`, *illustration* of what derive writes);
    - `0.0_f32 / 0.0`: `is_nan()` `true`, `x == x` `false`; `1.0.partial_cmp(&2.0)` `Some(Less)`, `1.0.partial_cmp(&x)` `None`; `x < 1.0`, `x > 1.0`: `false false` (`d_nan`);
    - `#[derive(PartialEq, Eq)]` with an `f32` field: ``error[E0277]: the trait bound `f32: Eq` is not satisfied`` (`d_eq_f32`);
  - **`Measure { wing_mm: u32, weight_g: u32 }`**, `a` = 70 mm, 18 g; `b` = 68 mm, 25 g: `a < b` `false`, `Some(Greater)`; with the fields swapped: `true`, `Some(Less)` (`d_ord_fields`, `d_ord_fields_swapped`).
  - **`enum Age { Juvenile, Adult }`**, derived order: `Juvenile < Adult` `true`, `[Adult, Juvenile, Adult]` sorts to `[Juvenile, Adult, Adult]`; declared the other way: `false`, `[Adult, Adult, Juvenile]` (`d_ord_enum`, `d_ord_enum_swapped`).
  - A `BTreeSet` of rings L 102, K 40217, K 40211, K 40211 prints K 40211, K 40217, L 102 (`d_btreeset`); without `Ord`: ``the trait bound `Ring: Ord` is not satisfied`` (`d_btreeset_no_ord`); `Ord` without `Eq`: ``the trait bound `Ring: Eq` is not satisfied`` (`d_ord_no_eq`); `Vec<f64>::sort`: ``the trait bound `f64: Ord` is not satisfied`` (`d_sort_f64`).
  - `to_vec` on a slice of two catches: `2 in the report, 2 still in today` (`d_clone_to_vec`); without `Clone`: ``the trait bound `Catch: Clone` is not satisfied`` (`d_clone_to_vec_missing`); `Catch` derives `Clone` but `Ring` doesn't: ``the trait bound `Ring: Clone` is not satisfied`` (`d_clone_field_missing`).
  - `Copy` on `Catch`: ``error[E0204]: the trait `Copy` cannot be implemented for this type``, ``this field does not implement `Copy` `` under `species: String` (`d_copy_string`); `Copy` without `Clone`: ``the trait bound `Ring: Clone` is not satisfied`` (`d_copy_no_clone`); `let in_log = on_bird;` then printing both: fine for `Ring` (`d_copy_move`); for `Catch`: ``error[E0382]: borrow of moved value: `robin` `` (`d_move_catch`); with `.clone()`: fine (`d_clone_catch`).
  - Hashes: equal rings `true`, different `false`; `"robin"` ⇒ `6aeb0bc21c272173`, a 75-character sentence ⇒ `af3d80c46beb12bb` (`d_hash_fixed`). A `HashMap` from rings to species: `Some("robin")`, `None` (`d_hashmap`); without `Hash` or without `Eq`, E0277 at `insert` (`d_hashmap_no_hash`, `d_hashmap_no_eq`).
  - `Catch::default()` with a `recaptured: bool` field: `Catch { ring: Ring { series: '\0', number: 0 }, species: "", wing_mm: 0.0, recaptured: false }`; with struct update syntax: `species: "robin", wing_mm: 72.5`, the rest default; `None::<u32>.unwrap_or_default()`: `0` (`d_default`). `#[derive(Default)]` on an enum with no `#[default]`: E0665 (`d_default_enum_missing`); with `#[default] Juvenile`: `Juvenile` (`d_default_enum`); a field with no `Default`: ``the trait bound `Ring: Default` is not satisfied`` (`d_default_field_missing`).
- **Part 2:**
  - **rustfmt** (*for example*): `fn main(){let words=["async","try"];` / `for w in words{if w.len()>3{println!("{w} is long");}}}`. It prints `async is long`. `cargo fmt` prints nothing; the file becomes the 8-line version; it prints `async is long` again. `cargo fmt --check` on the original prints the diff and exits 1 (`t_fmt`).
  - **cargo fix** (the source's program): `let mut x = 42;` ⇒ ``warning: variable does not need to be mutable``, ``help: remove this `mut` ``, and ``(run `cargo fix --bin "myprogram" -p myprogram` to apply 1 suggestion)``. In a new project with nothing committed, `cargo fix` stops: ``error: the working directory of this package has uncommitted changes``; `cargo fix --allow-dirty` prints `Fixed src/main.rs (1 fix)`; the file reads `let x = 42;`; `cargo build` is clean (`t_fix`).
  - **Clippy** (the source's program): `let x = 3.1415;`. `cargo build` succeeds with no warning; the program prints `the area of the circle is 201.056`; `cargo clippy` prints ``error: approximate value of `f{32, 64}::consts::PI` found`` and fails (`t_clippy_pi`). With `std::f64::consts::PI`: no lints; `the area of the circle is 201.06192982974676` (`t_clippy_ok`).
  - **Editions:** `cargo new` writes `edition = "2024"` (`e_cargo_new`). A crate with no edition key: ``warning: Cargo.toml: `package.edition` is unspecified, defaulting to `2015` while the latest is `2024` `` (`e_async_no_edition`).
  - **Raw identifiers** (the source's program): `fn match(…)`: ``error: expected identifier, found keyword `match` ``, ``help: escape `match` to use it as an identifier`` (`k_match`); `fn r#match(…)` runs (`k_raw_match`, prints `found`, *for example*).
  - **`async` across editions** (*for example*):
    ```rust
    fn async(steps: u32) -> u32 {
        steps * 2
    }

    fn main() {
        let async = async(21);
        println!("{}", async);
    }
    ```
    On edition 2015: `42` (`e_async_2015`). On 2018: three errors, the first ``expected identifier, found keyword `async` `` with ``help: escape `async` to use it as an identifier`` and the line rewritten `fn r#async(steps: u32) -> u32 {` (`e_async_2018`). `cargo fix --edition` on 2015: `Migrating src/main.rs from 2015 edition to 2018`, `Fixed src/main.rs (4 fixes)`; the file uses `r#async` four times; `Cargo.toml` still says 2015; after changing the key to 2018: `42`. Run again on 2018 it migrates to 2021, then to 2024, and on 2024 it prints `42` (`e_fix_edition`).
  - **Two crates** (*for example*): a 2015 `oldlib` with `pub fn try(attempts: u32) -> String`; a 2024 `app` calling `oldlib::try(3)`: ``error: expected identifier, found reserved keyword `try` `` (`e_link_try`); `oldlib::r#try(3)`: `tried 3 times` (`e_link_raw_try`). A 2015 app using a 2024 library: `tried 3 times` (`e_link_new_lib`).
  - **A real library** (*for example*): `rand` 0.8.8 (edition 2018) has `Rng::gen`. From a 2024 crate, `rand::thread_rng().gen()`: ``error: expected identifier, found reserved keyword `gen` `` (`r_gen_2024`); `.r#gen()` compiles (`r_gen_raw`). `rand` 0.9.5 declares the method as `fn r#gen` and deprecates it: ``warning: use of deprecated method `rand::Rng::r#gen`: Renamed to `random` to avoid conflict with the new `gen` keyword in Rust 2024.`` (`r_gen_09`).

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S3.2, Equal to itself.** A catch has an `f32` field. Can it derive `Eq`? *(No: `f32` isn't `Eq`, because not-a-number isn't equal to itself, and a derive asks every field.)*
  2. **S4.3, Wing first.** Wing 70, weight 18, against wing 68, weight 25; the wing is the first field. Is the first less than the second? *(No, greater: the wings decide. Swap the fields and it's less.)*
  3. **S5.3, Still there?** `let in_log = on_bird;` then print `on_bird`. For a `Copy` ring? For a `Clone`-only catch? *(Ring: yes. Catch: no, it moved.)*
- **Part 2:**
  1. **S3.1, Close enough for the compiler?** Does `cargo build` accept `let x = 3.1415;`? *(Yes, without a warning. Only Clippy objects.)*
  2. **S7.1, A 2015 crate today.** A 2015-edition crate names a function `async`. Does it build with today's compiler? *(Yes: editions are opt-in.)*
  3. **S8.2, Calling `try`.** A 2024 crate calls `oldlib::try(3)` on a 2015 library. Does it compile? *(No: the call is read as 2024 code, where `try` is reserved. `r#try` works.)*

---

# PART 1 · *Field by Field* (~10.8 min)

Effects (each once): `shine` S1-1, `sphere` S1-3, `noiseDisplacement` S3-2, `linearGradient` S4-4, `shrinkwrap` S5-2, `snowFall` S7-1. JS devices: untried Rough.js sketched 3D object (S2-1); untried D3 contours of a function (S4-2, callback S4-3); D10 chords (S8-1). World: a bird-ringing station.

## S0. Cold open (~0.6 min) *[p. 448]*

**S0.1: One line above a struct**
- Here's a small struct for a bird ring: the numbered band put on a bird's leg, so it can be recognised if it's caught again. A series letter, and a number. You'll want to print rings, compare them, sort them, use them as hash map keys, copy them. Each of those needs a trait. You could write them all by hand, or write one line above the struct, and let the compiler write them. What does it write? And when does it refuse?
- *On screen:* `struct Ring { series: char, number: u32 }`; then `#[derive(Debug, Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Hash, Default)]` above it (`d_all`, *for example*).

*Animation, slide S0-1*
- A bird in the hand, close up and drawn simply: a robin's leg, and on "the numbered band" a ring closes round it with a soft click; the engraving `K 40211` turns to face us. The ring's outline lifts off the leg and becomes the struct card's border, its two engraved parts settling as the two field lines.
- On "print", "Compare", "sort", "keys", "copy", five small empty sockets appear round the card, one per verb, each a different shape (a speech bubble, a pair of bars, a staircase of three, a keyhole, a doubled outline).
- On "one line above the struct", the derive line types across the top, and the five sockets fill at once with the colour of the trait that serves them. End state: the card, its derive line, five filled sockets.

**S0.2: Title**
- Title "Field by Field"; subtitle "what derive writes for you, and what it asks of every field".
- *On screen:* the title card.

*Animation, slide S0-2*
- A ring band lies unrolled as a flat strip of aluminium, its engraving facing up. The title is pressed into the strip letter by letter, from left to right, like the ringer's punch striking each character.
- The subtitle fades in below. Nothing else moves.

## S1. What derive does (~1.6 min) *[pp. 448–449]*

**S1.1: Writing the impl block for you**
- A trait names a behaviour, such as being printable, or comparable, and normally you give a type that behaviour with an impl block. The derive attribute writes the block for you. Put derive above a struct or an enum, with the traits' names in brackets, and the compiler generates an implementation with a standard behaviour. Derived equality, for example, compares the fields one by one. If you want something else, write that impl block by hand.
- *On screen:* `#[derive(PartialEq)]` above `Ring`; beside it, the hand-written `impl PartialEq for Ring` with `self.series == other.series && self.number == other.number` (*illustration*: what derive writes, roughly; compiled as `d_eq_by_hand`, which prints `true false` like the derived one).

*Animation, slide S1-1*
- The `Ring` card on the left with an empty line above it; on the right, a blank card the height of an impl block.
- On "The derive attribute writes the block", `#[derive(PartialEq)]` types in, and `shine` (its only use) sweeps one band of light across it from left to right and carries on across the blank card. Where the band passes, the impl block's lines appear, field by field: the `series` comparison first, then `&&`, then the `number` comparison.
- On "write that impl block by hand", the derived line dims and the impl card's border turns from dotted to solid. End state: both cards, and a terminal with `true false`.

**S1.2: Nine traits**
- The standard library has nine traits you can derive. Debug. PartialEq and Eq. PartialOrd and Ord. Clone and Copy. Hash. And Default. For each of them, one standard behaviour makes sense for almost any type. Other libraries can add derives for their own traits, with a procedural macro, a piece of code that writes code. From the standard library, it's those nine.
- *On screen:* the nine names in six groups, each pair stacked; "+ derives that libraries define" in dim type.

*Animation, slide S1-2*
- The nine names arrive one by one as they're spoken, as flat tiles in their trait colours, in a row along the bottom.
- On "PartialEq and Eq", "PartialOrd and Ord", "Clone and Copy", the second tile of each pair lifts and settles on top of the first, like a block that can only stand on the one below it. `Ord` rests on `PartialOrd` with a thin second leg reaching across to `Eq`.
- On "Other libraries", a tenth slot opens at the end of the row, outlined in dim dashes. End state: six stacks and one dashed slot.

**S1.3: The one that isn't there**
- One trait you might expect isn't there: Display, the format behind plain curly brackets, for the people who use your program. Which parts of a value should they see, and in what form? The compiler can't know, so it doesn't guess. Derive Display, and it says it can't find that derive macro. You write Display yourself. Here, a visitor is told: a robin with a 72.5 millimetre wing. The ring number is left out on purpose. The derived Debug shows everything.
- *On screen:* `#[derive(Display)]` and ``error: cannot find derive macro `Display` in this scope``, *output trimmed*; then the hand-written `impl fmt::Display for Catch` with `write!(f, "a {} with a {} mm wing", self.species, self.wing_mm)`, and the output: `a robin with a 72.5 mm wing` / `Catch { ring: Ring { series: 'K', number: 40211 }, species: "robin", wing_mm: 72.5 }` (`d_display_impl`, *for example*).

*Animation, slide S1-3*
- `sphere` (its only use): one catch's facts are printed round a slowly turning globe: `K 40211`, `robin`, `72.5 mm`, *caught at the east net*, *juvenile*, *wing moulting* (*illustration*). On "Which parts", the globe turns, and each face that swings to the front shows a different set of three.
- On "doesn't guess", the globe stops at no particular face, and the compiler's one-line error settles across its middle.
- On "a visitor is told", the globe is replaced by the station's visitor board, with one chalked line, the real output; under it, on "everything", the Debug line prints in full on the ringer's form. End state: the board and the form, one line each.

## S2. Debug (~1.1 min) *[p. 449]*

**S2.1: For programmers**
- Debug is the format for programmers: it shows a value as it is, at some point while the program runs. You ask for it with colon question mark inside the curly brackets. Without it, the compiler refuses, and suggests the derive. With it, a ring prints as its type's name, then every field with its value. Add a hash sign after the colon, and it's spread over lines, easier to read for a nested value like a whole catch.
- *On screen:* the E0277 message from `d_debug_missing`, *output trimmed* to its first line and the `help:` line; then `Ring { series: 'K', number: 40211 }`; then the pretty form:
  ```text
  Catch {
      ring: Ring {
          series: 'K',
          number: 40211,
      },
      species: "robin",
      wing_mm: 72.5,
  }
  ```

*Animation, slide S2-1*
- Untried: **Rough.js sketched 3D object.** A catch is drawn as a sketched box in pencil-grey rough lines, with a smaller box, the ring, inside it. All twelve edges of each box are sketched, the back edges as clearly as the front: nothing is hidden. The edges are projected from a slowly turning 3D box (`project`) and drawn once with a fixed seed.
- On "Without it, the compiler refuses", the box is drawn as a closed, filled cube with no edges showing, and the E0277 line comes up under it. On "suggests the derive", the fill washes out and the sketched edges show through.
- On "every field with its value", the box stops turning and its faces swing open flat, each face carrying one field name and value; the inner box opens too. On "spread over lines", the opened faces stack down into the indented lines of the pretty form. End state: the pretty print, with the sketch's outline faint behind it.

**S2.2: What assert-equals needs**
- Some code won't compile without Debug. The assert-equals macro, which tests use, is one: when its two values differ, it prints both, so you can see why. Here the ring on the bird says 40211, and the log says 40217. There they are, left and right. Take Debug off the type, and the assertion doesn't compile at all: it would have no way to show you the values.
- *On screen:* `assert_eq!(on_bird, in_log);`; the panic (`d_assert_eq_fail`):
  ```text
  assertion `left == right` failed
    left: Ring { series: 'K', number: 40211 }
   right: Ring { series: 'K', number: 40217 }
  ```
  then ``error[E0277]: `Ring` doesn't implement `Debug` `` under the same line (`d_assert_eq_no_debug`), *output trimmed*.

*Animation, slide S2-2*
- The two output lines `left:` and `right:` type in, one above the other, aligned character for character.
- On "so you can see why", every character that matches its neighbour above or below dims to grey, column by column from the left, until only the last digits, `1` and `7`, stay lit. A caret drops under them.
- On "Take Debug off", both lines fold up into the `assert_eq!` call they came from, and the compiler's message unrolls under it. End state: the call and E0277.

## S3. Equality (~1.5 min) *[p. 449]*

**S3.1: Every field equal**
- PartialEq gives a type double equals and not-equals. Deriving it writes a method called eq. For a struct, two values are equal only if every field is equal. Say one robin is caught twice in a day, and its wing measures 72.5 millimetres in the morning, 73 in the evening. Same ring, same species, yet the two catches aren't equal. Their rings, on their own, are. And for an enum, each variant is equal to itself, and to no other.
- *On screen:* the two `Catch` values; outputs `false`, `true`; `Age::Adult == Age::Adult` ⇒ `true`, `Age::Adult == Age::Juvenile` ⇒ `false` (`d_eq`, *for example*).

*Animation, slide S3-1*
- The field strip's first appearance: the morning catch as a row of three cells, `ring` (holding a small strip `K` | `40211`), `species`, `wing_mm`, and the evening catch directly beneath it.
- On "equal only if every field is equal", a single thin wire runs from left to right through three switches, one between each pair of cells. On "Same ring, same species", the first two switches close in turn, green. On "yet", the third stays open, red, at 72.5 over 73.0, and the light at the wire's end stays off: `false`.
- On "Their rings", the two ring cells lift out on their own, with their own short wire: two switches close, light on, `true`. End state: the strips, the open switch, and the four outputs.

**S3.2: Equal to itself** *(pause beat)*
- Eq has no methods at all. It's a promise: every value of the type is equal to itself. That sounds obvious, but floating-point numbers break it. Zero divided by zero gives a value called not-a-number, and not-a-number isn't equal to anything, not even itself. So f32 has PartialEq, but not Eq. A catch has an f32 wing measurement. Can it derive Eq?
- 4 s.
- No. The compiler says: the trait Eq is not implemented for f32. A derive asks the same trait of every field. A ring, with a letter and a whole number, can be Eq. And Eq can only go on a type that has PartialEq as well.
- *On screen:* `let x = 0.0_f32 / 0.0;` ⇒ `x.is_nan()` `true`, `x == x` `false` (`d_nan`); the question; then ``error[E0277]: the trait bound `f32: Eq` is not satisfied`` with its caret under `wing_mm: f32`, *output trimmed* (`d_eq_f32`, *for example*).

*Animation, slide S3-2*
- A row of values, each standing in front of a narrow mirror: `'K'`, `40211`, `72.5`. On "equal to itself", each reflection matches its value exactly, and a small `==` lights between them.
- On "not-a-number", a fourth value, `NaN`, steps up to its mirror. Its reflection is drawn through `noiseDisplacement` (its only use): it shimmers and shifts, never quite lining up with the original, and the `==` between them stays dark.
- The question appears; stillness; only the ring. On "No", the morning catch's strip (recurring) comes in, and the `wing_mm` cell shows the same shimmer as the reflection; `Eq`'s blue tile, offered to the strip, won't settle on that cell. The compiler's message comes up. End state: the strip, one restless cell, the message.

## S4. Order (~2.5 min) *[pp. 449–450]*

**S4.1: Less, more, or no answer**
- Next, order. PartialOrd gives less than, greater than, and the two or-equal versions, and it needs PartialEq first. Deriving it writes partial compare, which answers with an option: some ordering, less, equal or greater; or none, when there is no answer. Not-a-number again: one against two gives less, but one against not-a-number gives none, and less than and greater than both say false.
- *On screen:* `1.0_f32.partial_cmp(&2.0)` ⇒ `Some(Less)`; `1.0_f32.partial_cmp(&x)` ⇒ `None`; `x < 1.0`, `x > 1.0` ⇒ `false false` (`d_nan`).

*Animation, slide S4-1*
- A number line across the frame with ticks. On "one against two", `1` and `2` drop onto their ticks, and an arrow from 1 points right to 2, labelled `Some(Less)`.
- On "not-a-number", `NaN` drops toward the line and finds no tick: it stops above the line and hangs there. The arrow from 1 swings toward it, can't settle on a direction, and fades: `None`.
- On "both say false", two short pointers, `<` and `>`, try the hanging value from each side, and both come back grey. End state: the line, the hanging value, the three outputs.

**S4.2: The first field decides**
- How does a derived PartialOrd compare two structs? Field by field, in the order the fields are written. First it compares the first fields. If they differ, that's the answer, and the other fields are never looked at. Only if they're equal does it go on to the second. It's the order of words in an index: the first letter decides, and the second only breaks a tie.
- *On screen:* `#[derive(Debug, PartialEq, PartialOrd)] struct Measure { wing_mm: u32, weight_g: u32 }`; beside it, the map: wing along the bottom, weight up the side.

*Animation, slide S4-2*
- Untried: **D3 contours of a function.** A square map over wing 60–80 mm (across) and weight 10–30 g (up). The function is each point's rank in the derived order, computed exactly: `(wing − 60) × 21 + (weight − 10)`. `d3.contours` draws its level lines every 7 ranks, in violet. They come out as near-vertical lines, each with a small step: the wing decides almost everything.
- On "First it compares the first fields", a point moves right across the map and crosses many lines quickly. On "the second only breaks a tie", the same point moves straight up and stays inside one band until it reaches the step.
- On "an index", the word order of three index entries, *rail*, *raven*, *robin*, is set on the margin, and their first letters light, then the second. End state: the contour map and its moving point at rest.

**S4.3: Wing first** *(pause beat)*
- Two birds. The first has a wing of 70 millimetres and weighs 18 grams. The second, 68 millimetres and 25 grams. The struct lists the wing first, then the weight. Is the first bird less than the second?
- 4 s.
- No: it's greater. The wings differ, 70 against 68, and that settles it. The weights are never compared. Now swap the two fields in the struct, so that weight comes first. Same values, and the answer flips: less. The order you write the fields in is part of what derive writes.
- *On screen:* `let a = Measure { wing_mm: 70, weight_g: 18 };`, `let b = Measure { wing_mm: 68, weight_g: 25 };`, `a < b`; then `false`, `Some(Greater)` (`d_ord_fields`); then the struct with `weight_g` first, `true`, `Some(Less)` (`d_ord_fields_swapped`). *For example.*

*Animation, slide S4-3*
- The contour map from S4-2 (callback), with `a` and `b` marked as two dots. Stillness; the question and the ring.
- On "the wings differ", a vertical contour line between 68 and 70 lights between the two dots: `a` is on the higher side. The weight axis dims.
- On "swap the two fields", the function is recomputed with weight first and the contours re-form, quarter-turned, as near-horizontal lines; the dots don't move, and now `b` is on the higher side. End state: the horizontal map, the dots, `true` / `Some(Less)`.

**S4.4: Declared first, smaller**
- For an enum, the variant declared first is the smallest. Declare Juvenile, then Adult, and a juvenile is less than an adult: sort a list, and the juveniles come first. Declare them the other way round, and the same sort comes out reversed. The names don't matter. Only where each variant stands in the definition.
- *On screen:* `enum Age { Juvenile, Adult }` with `#[derive(Debug, PartialEq, Eq, PartialOrd, Ord)]`; `Age::Juvenile < Age::Adult` ⇒ `true`; `[Adult, Juvenile, Adult]` sorted ⇒ `[Juvenile, Adult, Adult]`; swapped: `false`, `[Adult, Adult, Juvenile]` (`d_ord_enum`, `d_ord_enum_swapped`, *for example*).

*Animation, slide S4-4*
- Down the left edge of the enum's code card, `linearGradient` (its only use) draws a vertical band from dim at the top to bright at the bottom: position in the definition, read as less to greater. `Juvenile` sits in the dim half, `Adult` in the bright.
- On "sort a list", three tokens, `Adult`, `Juvenile`, `Adult`, each take on the shade of their variant's line and drift into a row ordered from dim to bright.
- On "the other way round", the two variant lines swap places in the code; the band itself stays fixed. The tokens retake their new shades and drift once more into the reversed row. End state: the swapped enum, its fixed gradient, the reversed row.

**S4.5: Always an answer**
- Ord goes further: any two values of the type have an order. Its method, compare, returns a plain ordering, not an option, because there's always an answer. It needs PartialOrd and Eq, and when derived, it compares just as partial compare does. Sorting needs Ord, and so does a B-tree set, which keeps its values in order: put in four rings, out of order, one twice, and three come out, by letter, then number. Sort a vector of f64 values, and it won't compile: f64 isn't Ord.
- *On screen:* the `BTreeSet` inserts and the output:
  ```text
  Ring { series: 'K', number: 40211 }
  Ring { series: 'K', number: 40217 }
  Ring { series: 'L', number: 102 }
  ```
  (`d_btreeset`); ``error[E0277]: the trait bound `f64: Ord` is not satisfied`` under `wings.sort();`, *output trimmed* (`d_sort_f64`). *For example.*

*Animation, slide S4-5*
- A ringer's rod, the kind rings are kept on before use, lies horizontally with labelled stops. On "Put in four rings", four rings drop onto it in the order inserted, `L 102`, `K 40217`, `K 40211`, `K 40211`. Each slides along the rod and stops at its place: the `K`s before the `L`, and 40211 before 40217.
- On "one twice", the second `K 40211` slides up against its twin, rings once on contact, and drops off the end of the rod.
- On "won't compile", three wing values, `72.5`, `68.0`, `75.5`, are offered to an empty rod and it doesn't take them; the error line appears beneath. End state: three rings in order, and the message.

## S5. Copies (~2.0 min) *[p. 450]*

**S5.1: Clone, when you ask**
- Clone makes a copy when you ask, by calling clone, and that can take real work: running code, and copying data on the heap, like the text in a string. The derived clone clones each field in turn, so every field has to be Clone too. If Ring isn't, Catch can't derive it. One thing that needs Clone is to-vec, on a slice. A slice only borrows its elements, but the new vector has to own its own, so to-vec clones each one.
- *On screen:* ``error[E0277]: the trait bound `Ring: Clone` is not satisfied``, caret under `ring: Ring`, *output trimmed* (`d_clone_field_missing`); `let report = today[..].to_vec();` ⇒ `2 in the report, 2 still in today` (`d_clone_to_vec`); without `Clone`, ``the trait bound `Catch: Clone` is not satisfied`` (`d_clone_to_vec_missing`). *For example.*

*Animation, slide S5-1*
- The field strip (recurring) of a catch, with its `species` cell's cord running down to `"robin"` on the heap below.
- On "clones each field in turn", a copy of the strip is built underneath, one cell at a time, left to right. When the `species` cell is copied, a second `"robin"` is written on the heap and the new cell's cord goes to it, not to the old one: two cords, two texts.
- On "If Ring isn't", the copy is rebuilt with a plain `Ring`, and the first cell refuses: it stays an empty outline, red, and the build stops there.
- On "to-vec", two strips sit inside a thin dashed frame, the borrowing slice; a solid box below, the new vector, fills with two fresh copies while the originals stay put. End state: the dashed frame, the full box, `2 in the report, 2 still in today`.

**S5.2: Copy, just the bits**
- Copy is different. A copy of a Copy value is only its bits, duplicated, and no code of yours runs. The trait has no methods, on purpose: there's nothing to override, so everyone can count on a copy being plain and fast. You can derive Copy only if every part is Copy, and the type must be Clone as well. A ring, a letter and a number, can be Copy. A catch can't: its species is a string, which owns memory on the heap.
- *On screen:* `#[derive(Debug, Clone, Copy)] struct Ring`; ``error[E0204]: the trait `Copy` cannot be implemented for this type``, with ``this field does not implement `Copy` `` under `species: String` (`d_copy_string`); `Copy` without `Clone`: ``the trait bound `Ring: Clone` is not satisfied`` (`d_copy_no_clone`). *For example; output trimmed.*

*Animation, slide S5-2*
- The ring's strip, two small cells, `'K'` and `40211`. On "only its bits", `shrinkwrap` (its only use) closes round the strip as clear glossy plastic, wrinkles catching the light: a sealed block.
- On "nothing to override", a screwdriver comes in, looking for a screw head to turn, and slides off the smooth wrap.
- On "A catch can't", the catch's strip is offered to the same wrapping: the plastic draws in, but the `species` cell's cord to the heap stays outside it and the seal won't close. The E0204 message appears, its dashes under `species: String`. End state: one sealed ring, one unsealed catch.

**S5.3: Still there?** *(pause beat)*
- So: a ring is Copy, a catch only Clone. You write let in-log equal on-bird, then print on-bird. Does that compile for a ring? For a catch?
- 4 s.
- For a ring, yes: in-log got its own copy of the bits. For a catch, no: borrow of moved value. The catch moved into in-log. If you want two, ask, with clone. That's all Copy buys: fewer clone calls, and sometimes faster code. Anything Copy does, Clone can do too.
- *On screen:* `let in_log = on_bird;` / `println!("{:?}", on_bird);`; then for `Ring` both lines print (`d_copy_move`); for `Catch`, ``error[E0382]: borrow of moved value: `robin` `` with ``value moved here`` and ``value borrowed here after move``, *output trimmed* (`d_move_catch`); with `.clone()`, both print (`d_clone_catch`). *For example.*

*Animation, slide S5-3*
- Two name tags on the ringer's table, `on_bird` and `in_log`, with a ring under the first. Stillness; the question and the ring.
- On "For a ring, yes", a second ring appears under `in_log` as a sharp duplicate in one frame, no motion between them, and both tags stay lit.
- On "For a catch, no", the setup is repeated with a catch's strip: the strip slides from under `on_bird` to under `in_log`, leaving only a dotted outline, and the `println!` arrow that reaches for the outline turns red. On "with clone", `.clone()` is added and a second strip is built beside the first. End state: the three outcomes in a column.

## S6. Hash (~1.1 min) *[p. 450]*

**S6.1: Any size in, fixed size out**
- Hash maps a value of any size to a value of a fixed size, using a hash function. The derived hash method feeds each field to it in turn, so, once more, every field must be Hash. Two equal rings give the same hash; two different rings, different hashes. And a five-letter word, and a long sentence, both come out as sixty-four bits.
- *On screen:* `true`, `false`; `"robin"` ⇒ `6aeb0bc21c272173`; the long string ⇒ `af3d80c46beb12bb` (`d_hash_fixed`, *for example*). Small: *these values are from this toolchain's default hasher*.

*Animation, slide S6-1*
- A ring's strip stands above a narrow funnel. On "feeds each field", the cells drop into the funnel one at a time, `'K'` and then `40211`, each turning the funnel's dial a different amount. Out of the bottom comes a short tag, sixteen hex digits.
- On "Two equal rings", a second identical strip goes through and its tag is laid on the first: the same digits, edge to edge. On "two different", a third tag comes out different.
- On "both come out as sixty-four bits", `"robin"` and the long sentence (it wraps on four lines) go through in turn, and their two tags are laid side by side: different digits, exactly the same width. End state: two tags of equal length under two inputs of very different sizes.

**S6.2: What a hash map asks**
- That's what a hash map needs from its keys: the hash, to find where to look, and equality, to check that what it found is the key you asked for. So a key type needs both Hash and Eq. With both, rings can map to species: look up K 40211, and you get robin. A ring that was never put in gives none. Leave out Hash, or leave out Eq, and insert won't compile. A catch, with its f32 inside, could never be a key.
- *On screen:* the `HashMap` code; `Some("robin")`, `None` (`d_hashmap`); ``the trait bound `Ring: Hash` is not satisfied`` and ``the trait bound `Ring: Eq` is not satisfied``, each *output trimmed* to its first line (`d_hashmap_no_hash`, `d_hashmap_no_eq`). *For example.*

*Animation, slide S6-2*
- A wall of pigeonholes at the ringing station, eight across. On "find where to look", a key ring's hash tag lights one pigeonhole. In it lie two ring cards.
- On "and equality", the key's strip is held against each card in that hole in turn, and the second matches: its `robin` label slides out.
- On "Leave out Hash", the tag goes blank and no pigeonhole lights; on "or leave out Eq", a pigeonhole lights but the comparison can't start. Each failure brings its one error line. End state: the wall, one lit hole, `Some("robin")`.

## S7. Default (~1.2 min) *[pp. 450–451]*

**S7.1: A blank to start from**
- Default gives a type a default value. The derived default function calls default on each field: zero for numbers, an empty string, false, and for a character, the zero character, printed as backslash zero. So each field needs a default of its own. It goes well with struct update syntax: write the fields you care about, then two dots and Default colon colon default, and the rest are filled in.
- *On screen:* `Catch { ring: Ring { series: '\0', number: 0 }, species: "", wing_mm: 0.0, recaptured: false }`; then `Catch { species: String::from("robin"), wing_mm: 72.5, ..Default::default() }` and its output `Catch { ring: Ring { series: '\0', number: 0 }, species: "robin", wing_mm: 72.5, recaptured: false }` (`d_default`, *for example*).

*Animation, slide S7-1*
- A blank ringing form, one box per field, in the field strip's layout (recurring). On "calls default on each field", `snowFall` (its only use) begins over it, and in each box the settling snow forms that field's default: `0`, `""`, `0.0`, `false`, `'\0'`, one box after another, left to right.
- On "write the fields you care about", ink writes `robin` and `72.5` over the snow in their two boxes; on "the rest are filled in", the snow stays where nothing was written. The snowfall stops.
- End state: a form with two inked boxes and the rest white, the code beside it.

**S7.2: Unwrap or default, and enums**
- Default is also what unwrap-or-default uses, on an option. If there's a value, you get it. If there's none, you get the type's default: a weight that was never recorded becomes zero. One more thing, for enums. Derive can't guess which variant should be the default, so you mark one with the default attribute, or it won't compile.
- *On screen:* `weight.unwrap_or_default()` ⇒ `0` (`d_default`); ``error[E0665]: `#[derive(Default)]` on enum with no `#[default]` ``, *output trimmed* (`d_default_enum_missing`); `#[default] Juvenile` ⇒ `Juvenile` (`d_default_enum`); ``the trait bound `Ring: Default` is not satisfied`` (`d_default_field_missing`). *For example.*

*Animation, slide S7-2*
- An `Option<u32>` drawn as a small lidded tin. On "If there's a value", a tin with `18` inside opens and hands out `18`. On "If there's none", an empty tin opens, and `0` rises from the type's name, `u32`, printed on the bottom of the tin.
- On "for enums", `Juvenile` and `Adult` stand side by side with no mark; the compiler's line appears. On "mark one", a small flag, `#[default]`, is pinned to `Juvenile`, and the line clears.
- End state: the tin with `0`, the flagged variant.

## S8. Close (~0.9 min) *[pp. 448–451]*

**S8.1: What asks for what**
- So which traits should you derive? Mostly, the ones something asks for. Colon question mark asks for Debug. Assert-equals asks for Debug and PartialEq. A hash map key asks for Hash and Eq. Sorting, and a B-tree set, ask for Ord, and with it Eq and PartialOrd. To-vec asks for Clone. Unwrap-or-default, for Default.
- *On screen:* the chord ring; a key: `{:?}`, `assert_eq!`, `HashMap` key, `sort` / `BTreeSet`, `to_vec`, `unwrap_or_default`.

*Animation, slide S8-1*
- **D10 chords.** A ring of six arcs in the trait colours: `Debug`, `PartialEq`/`Eq`, `PartialOrd`/`Ord`, `Clone`/`Copy`, `Hash`, `Default`. The matrix behind it is counted from the six uses named, nothing else: two traits share a ribbon for each use that asks for both, and a use that asks for one trait is a small self-ribbon on its arc.
- Each ribbon is drawn as its use is spoken: on "colon question mark", a loop on `Debug`; on "Assert-equals", `Debug` to `PartialEq`; on "hash map key", `Hash` to `Eq`; on "Sorting", `Ord` to `Eq`; then loops on `Clone` and `Default`. The use's name sits on its ribbon.
- End state: six arcs, six ribbons; the `Eq` arc, touched by three, is visibly the busiest.

**S8.2: Field by field**
- Derive writes the obvious implementation: field by field, in the order you wrote them. That's why it asks the same trait of every field, and why moving a field can change how values compare. When that isn't what you mean, or there's no obvious answer, as with Display, you write it yourself. Otherwise, it's one line.
- *On screen:* the ring's struct with its derive line; the closing line "Field by field, in the order you wrote them."

*Animation, slide S8-2*
- The ring from the opening (callback to S0-1) on the robin's leg. The bird is let go: the hand opens and the robin is gone from frame in two wingbeats, leaving the open hand.
- On "field by field", the struct card returns in the hand's place, and a single light runs down its fields, `series` then `number`, once. On "one line", only the derive line stays lit.
- End state: the struct with its derive line, the closing words under it.

---

# PART 2 · *Old Code, New Compiler* (~10.5 min)

Effects (each once): `turbulentDisplace` S1-1, `whiteNoise` S2-1, `vignette` S3-2, `zoomBlur` S4-2, `uvTranslate` S5-1, `pixelate` S5-2. JS devices: untried Matter.js reverse gravity (S1-2); untried clean 3D → Rough.js blueprint (S4-1); untried three.js `RenderTransitionPass` (S8-1). World: a dictionary publisher.

## S0. Cold open (~0.6 min) *[pp. 434–437, 455]*

**S0.1: A word that changed**
- Here's a small Rust program from the 2015 edition. It names a function async, and a variable too, and prints 42. Back then, async was an ordinary word. Since then, Rust has made it a keyword. So does this program still build with today's compiler? It does, and how Rust manages that is half of this story. The other half is the tools that come with Rust and do the small chores: tidy the layout, apply the obvious fixes, and catch common mistakes.
- *On screen:* the program, with `edition = "2015"`; the output `42` (`e_async_2015`, *for example*).

*Animation, slide S0-1*
- The shelf's first appearance: four dictionary volumes, spines `2015`, `2018`, `2021`, `2024`. The first is open on a lectern; on "an ordinary word", the page is the *A* page, and `async` is in plain body type in a sentence, not a headword.
- On "Rust has made it a keyword", the second volume is opened beside it, at the same place: there `async` stands in bold, as a headword of its own.
- On "still build", the program's code card slides in front of the 2015 volume, and `42` prints beneath. End state: two open volumes, the code, `42`.

**S0.2: Title**
- Title "Old Code, New Compiler"; subtitle "the tools that keep Rust code tidy, and the editions that keep it building".
- *On screen:* the title card.

*Animation, slide S0-2*
- The four volumes stand on the shelf, spines toward us. The title is stamped in gilt across all four spines at once, one word lying across the gap between two books, so that it only reads because they stand together.
- The subtitle fades in on the shelf's edge. Nothing else moves.

## S1. rustfmt (~1.4 min) *[p. 452]*

**S1.1: One style for everyone**
- Every team that writes code together ends up arguing about layout. Where the braces go, how far to indent, where to break a long line. Rust settles it with a tool: rust-format, which rewrites your code in the community's style. Many projects simply have everyone run it, and the argument is over. It comes with every Rust installation, as two programs: rust-format, and cargo-format, which understands a Cargo project. The same pair as the compiler and cargo.
- *On screen:* the same `if` written two ways (*illustration*); `rustfmt` ↔ `rustc`, `cargo fmt` ↔ `cargo`.

*Animation, slide S1-1*
- One small code card, an `if` with its block. `turbulentDisplace` (its only use) keeps it moving: its braces drift from line end to next line and back, its indent swells and shrinks, as if two hands were pulling it each way.
- On "Rust settles it", the turbulence's amount runs down to zero over a second, and the card stands still in the one style.
- On "two programs", two pairs of names come up below as a small table: `rustfmt` over `rustc`, `cargo fmt` over `cargo`. End state: the still card and the table.

**S1.2: cargo fmt**
- Here's a program written in a hurry. Two lines, no spaces, everything squashed together. It compiles, and it runs. Now run cargo-format, in the project folder. It prints nothing. But open the file, and it's laid out properly: one statement to a line, four spaces of indent, a space on each side of every operator, and each closing brace on its own line.
- *On screen:* the squashed program; `$ cargo fmt` with no output; the 8-line result (`t_fmt`, *for example*):
  ```rust
  fn main() {
      let words = ["async", "try"];
      for w in words {
          if w.len() > 3 {
              println!("{w} is long");
          }
      }
  }
  ```

*Animation, slide S1-2*
- Untried: **Matter.js reverse gravity.** The squashed program's tokens are separate bodies (real HTML text, one per token). On "everything squashed together", they lie heaped at the bottom of the code card, as dropped there by a baked fall.
- On "run cargo-format", gravity reverses: the tokens lift off the heap and rise, tumbling slightly. In the last half-second each is eased to its computed place in the formatted file (positions from the real output; physics only for the rise), and settles upright.
- On "four spaces of indent", the indents show as faint grey dots, and on "each closing brace", the three `}` lines light in turn. End state: the formatted file; not one token added or lost, only spaces and line breaks.

**S1.3: Style, never meaning**
- It changes only how the code looks, never what it does. The program prints the same line before and after: async is long. And if you'd rather check than change, cargo-format with dash dash check changes nothing, prints what it would change, and fails if there's anything to change. So a project can check its own layout automatically.
- *On screen:* `async is long` from both runs; the `cargo fmt --check` diff on the original, red and green lines, and `exit 1` (`t_fmt`).

*Animation, slide S1-3*
- Two terminal cards, *before* and *after*, each running the program. Both print `async is long`. On "never what it does", the after card slides over the before card until the two output lines lie exactly on each other; nothing shows through.
- On "check than change", the original source returns, and the diff unrolls beside it: red lines out, green lines in. The source itself doesn't change.
- End state: the diff, and a red `exit 1` at its foot.

## S2. cargo fix (~1.2 min) *[pp. 452–453]*

**S2.1: A warning with one clear fix**
- Next, warnings. Some have one clear fix, the one you'd almost certainly make yourself. Here a variable is declared mutable, but nothing ever changes it. Build, and the compiler warns: variable does not need to be mutable. It points at the fix: remove this mut. And the last line names the command that would make the change for you: cargo fix.
- *On screen:* the program; the warning (`t_fix`):
  ```text
  warning: variable does not need to be mutable
   --> src/main.rs:2:9
    |
  2 |     let mut x = 42;
    |         ----^
    |         |
    |         help: remove this `mut`
    |
    = note: `#[warn(unused_mut)]` (part of `#[warn(unused)]`) on by default

  warning: `myprogram` (bin "myprogram") generated 1 warning (run `cargo fix --bin "myprogram" -p myprogram` to apply 1 suggestion)
  ```

*Animation, slide S2-1*
- Three build logs stack up one behind the other, as from three builds on three days, each with the same orange warning. `whiteNoise` (its only use) lies faintly over the older two: the warning you've stopped reading.
- On "remove this mut", the front log's `help:` line comes clear and bright, and the four dashes under `mut` in the gutter light orange.
- On "cargo fix", the last line slides out of the log, and the words `cargo fix` inside it lift into a fresh terminal's prompt. End state: one clear warning, and `$ cargo fix` waiting.

**S2.2: Fixed, after a save**
- Cargo fix applies suggestions like that one, using a tool called rust-fix. On a new project, though, it may refuse first: there are uncommitted changes, and fixing could overwrite them. It wants your work saved in version control, so you can see exactly what it changed, and undo it. Commit first, or pass allow-dirty to go ahead anyway. Then: fixed, one fix. The mut is gone, and so is the warning.
- *On screen:* ``error: the working directory of this package has uncommitted changes, and `cargo fix` can potentially perform destructive changes; if you'd like to suppress this error pass `--allow-dirty`, or commit the changes to these files:`` with the four files, *output trimmed*; `$ cargo fix --allow-dirty` ⇒ `Fixed src/main.rs (1 fix)`; the file, `let x = 42;`; `cargo build` with no warning (`t_fix`).

*Animation, slide S2-2*
- The source file's card, and to its right a small version-control strip: a row of save points, the last one hollow, *uncommitted*. On "it may refuse first", the terminal's fix runs up to the file and stops short of it, and the refusal prints.
- On "so you can see exactly what it changed", a faint copy of the current file is laid down behind it, like a carbon, so that the two can be compared afterwards.
- On "Fixed, one fix", the four characters `mut ` lift out of line 2 and the line closes up; the copy behind shows the old line one row lower, offset. The build log below prints clean. End state: `let x = 42;`, and no warning.

## S3. Clippy (~1.3 min) *[pp. 453–454]*

**S3.1: Close enough for the compiler?** *(pause beat)*
- The compiler checks that code is valid Rust. Clippy goes further. It's a collection of lints: checks for common mistakes, and for code that could be better. It comes with Rust as well. Here's a program that works out the area of a circle of radius 8, using 3.1415 for pi. Does cargo build accept it?
- 4 s.
- Yes. It builds without a single warning, and prints 201.056. To the compiler, 3.1415 is just a number.
- *On screen:* the program; then `cargo build` ⇒ `Finished`; `the area of the circle is 201.056` (`t_clippy_pi`).

*Animation, slide S3-1*
- A circle of radius 8 drawn to scale on a grid, its radius marked. The code card beside it. Stillness; the question and the ring.
- On "Yes", the build line runs and ends green. On "201.056", the circle's area fills in gold from the centre outward as the number prints.
- End state: the filled circle, the number.

**S3.2: What Clippy sees**
- Now run cargo clippy. Error: approximate value of PI found. This lint is set to deny by default, so it stops the build, not just warns. Rust already has a much more precise PI, and your program would be more correct if it used it. Swap in the standard library's PI constant, and Clippy has nothing to say. The area becomes 201.06192982974676.
- *On screen:* the Clippy message (`t_clippy_pi`):
  ```text
  error: approximate value of `f{32, 64}::consts::PI` found
   --> src/main.rs:2:13
    |
  2 |     let x = 3.1415;
    |             ^^^^^^
    |
    = help: consider using the constant directly
    = help: for further information visit https://rust-lang.github.io/rust-clippy/rust-1.98.0/index.html#approx_constant
    = note: `#[deny(clippy::approx_constant)]` on by default
  ```
  then `let x = std::f64::consts::PI;`, `cargo clippy` clean, and `the area of the circle is 201.06192982974676` (`t_clippy_ok`).

*Animation, slide S3-2*
- The code card. On "approximate value", `vignette` (its only use) closes in on the literal `3.1415` from all sides until it is the only lit thing on the card, and the message's caret sits right under it.
- On "much more precise", digits grow off the end of the literal as a faint tail, `3.1415|9265358979…`, showing what was cut off.
- On "Swap in", the vignette opens again, the line becomes `std::f64::consts::PI`, and the area's number updates digit by digit from `201.056` to `201.06192982974676`; the circle's gold edge moves out by a hairline. End state: the corrected line and the longer number.

## S4. rust-analyzer (~1.1 min) *[p. 454]*

**S4.1: A protocol for editors**
- The last tool works inside your editor. Editors and language tools have a shared way to talk: the Language Server Protocol, a specification of the messages that pass between them. Rust-analyzer is a set of compiler-centric tools that speaks it. So any editor with a client for the protocol can use it: Visual Studio Code, for one, through the rust-analyzer plug-in. You install it as its home page describes, then the support for your editor.
- *On screen:* *editor* ⟷ *Language Server Protocol* ⟷ *rust-analyzer* (*illustration*); `https://rust-analyzer.github.io`, small.

*Animation, slide S4-1*
- Untried: **clean 3D → Rough.js blueprint.** A clean 3D scene: an editor window as a thin slab on the left, a rust-analyzer block on the right, and a cable between them along which small message tiles travel each way.
- On "a specification", the scene flattens into a Rough.js blueprint on blue paper: the editor and the block as sketched outlines with dimension lines, and the cable as a labelled port pair, *requests* and *responses*, drawn in white rough strokes.
- On "any editor with a client", two more editor outlines are sketched onto the blueprint, each plugging into the same port; on "Visual Studio Code, for one", one of them is labelled. End state: the blueprint with three editors on one port.

**S4.2: What you get**
- What you get is the compiler's knowledge while you type. Autocompletion: start typing a name, and it offers the rest. Jump to definition: from a call, straight to the function it calls. And inline errors: the same messages cargo build would give you, shown under the line as you write it.
- *On screen:* an editor mock-up (*illustration*): a completion list under `wor`; a call `r#match("foo", "foobar")` and its definition; the unused-`mut` warning drawn under `let mut x = 42;`.

*Animation, slide S4-2*
- An editor window, drawn plainly. On "Autocompletion", `wor` is typed and a list drops beneath it with `words` highlighted; it completes.
- On "Jump to definition", a cursor clicks the call `r#match(…)` and `zoomBlur` (its only use) rushes the view out along the line from the call toward the top of the file, and stops, sharp, on `fn r#match`.
- On "inline errors", a wavy orange underline grows under `mut`, and the warning's one line appears beneath it in the editor's own small type. End state: the editor with its three marks.

## S5. Editions (~1.9 min) *[p. 455]*

**S5.1: Every six weeks**
- Now, editions. Rust has a six-week release cycle: a new version every six weeks. Other languages release bigger changes less often. Rust releases smaller ones more often, so users get a steady stream of new features. After a while, all those small changes add up. But from one release to the next, it's hard to look back and say: Rust has changed a lot.
- *On screen:* "a release every six weeks"; release tags `1.10` … `1.31` (*illustration*).

*Animation, slide S5-1*
- A long horizontal strip of release tags, `1.10`, `1.11`, `1.12` … each the same small card with one short line on it. `uvTranslate` (its only use) scrolls the strip through the frame from right to left, its offset driven by the frame, a tag every half-second.
- On "Other languages", a second, thinner strip below moves slowly with far fewer, larger tags.
- On "hard to look back", the top strip slows; any two neighbouring tags, held side by side, look almost the same. End state: the strip at rest, `1.31` at the centre.

**S5.2: Every three years or so**
- So, every three years or so, there's a new edition. It gathers the features that have landed into a clear package, with the documentation and tools fully up to date, and it ships as part of the usual six-week release. It means different things to different people. For people who use Rust, it bundles many small changes into one thing that's easy to understand. For people who don't, it says major advances have landed, and Rust may be worth another look. And for the people who make Rust, it's a rallying point for the whole project.
- *On screen:* "an edition: every three years or so"; three short lines: *users*: one package; *non-users*: worth another look; *the project*: a rallying point.

*Animation, slide S5-2*
- The tags from S5-1 crowd together into a mosaic, each tag a single coloured tile. Seen through `pixelate` (its only use) at a large block size, the mosaic is a blur of blocks.
- On "a clear package", the block size falls step by step, and the mosaic resolves into one bound volume, its spine reading `2018`: the shelf's second book.
- On "different things to different people", three short lines are written beside the volume, one per group, as each is spoken. End state: the volume and three lines.

**S5.3: The edition key**
- Four editions exist so far: 2015, 2018, 2021 and 2024. A project chooses one with the edition key in Cargo dot toml, and cargo new writes the newest, 2024. If the key is missing, Rust uses 2015, for backward compatibility. Cargo still builds it, but warns: the edition is unspecified, so it's defaulting to 2015, while the latest is 2024.
- *On screen:* the `Cargo.toml` that `cargo new` writes, with `edition = "2024"` (`e_cargo_new`); then ``warning: Cargo.toml: `package.edition` is unspecified, defaulting to `2015` while the latest is `2024` `` (`e_async_no_edition`).

*Animation, slide S5-3*
- The shelf (recurring), all four volumes. The `Cargo.toml` card stands beside it; on "the edition key", its line `edition = "2024"` is drawn as a paper bookmark, and the bookmark slides into the 2024 volume.
- On "If the key is missing", the line is deleted from the card; the bookmark slips out of the 2024 volume, slides along the shelf, and drops into 2015, at the far left.
- On "warns", an orange tag on a string hangs from that bookmark with the warning's words. End state: the bookmark in 2015, the tag.

## S6. Keywords and raw identifiers (~1.1 min) *[pp. 434–437]*

**S6.1: Words you can't use as names**
- Why would an edition break anything? Because of keywords. A keyword is a word the language keeps for itself: fn, let, match, async, about fifty in all. None of them can be an identifier, that is, the name of a function, a variable, a field, a type, a module, and so on. Some are reserved for the future and mean nothing yet, like try and gen. Name a function match, and the compiler stops: expected identifier, found keyword.
- *On screen:* the keyword list in two blocks, *in use* and *reserved*, small; `fn match(needle: &str, haystack: &str) -> bool`; ``error: expected identifier, found keyword `match` `` with its caret, *output trimmed* to the first error (`k_match`).

*Animation, slide S6-1*
- The keywords are set as a page of headwords in a dictionary, two columns, in use and reserved; on "fn, let, match, async", those four are lifted from the page in bold.
- On "the name of a function, a variable", a row of empty name slots appears beside a function signature, a `let`, a field. On "Name a function match", the bold headword `match` is dropped into the function's name slot; the slot's edge turns red and pushes it back up.
- The error card unrolls. End state: the page, the empty slot, the message.

**S6.2: Raw identifiers**
- If you really need that name, there's a way. Put r and a hash sign in front of it: r-hash match. That's a raw identifier. It tells the compiler: this is a name, not the keyword. You write it where the function is defined, and wherever it's called. It also helps when your code has to work with code from a language where those words aren't keywords.
- *On screen:* the program with `fn r#match(…)` and `assert!(r#match("foo", "foobar"));`; it runs (`k_raw_match`; the printed line `found` is *for example*).

*Animation, slide S6-2*
- The bold headword `match` from S6-1. On "Put r and a hash sign", a pair of typographer's quotation marks is set round it, and inside them the word drops from bold headword type to the plain type of a name: the same letters, now used, not defined.
- On "where the function is defined, and wherever it's called", the quotation marks shrink into the two characters `r#` and slide into place in front of both occurrences in the code, the definition first, then the call. Each lights as it lands.
- The run prints. End state: the code with two `r#`s lit, and the output.

## S7. When an edition adds a keyword (~1.4 min) *[pp. 455–456]*

**S7.1: A 2015 crate today** *(pause beat)*
- Back to the program from the start. Its Cargo dot toml says 2015, and it names a function async, and a variable too. In 2015, async wasn't a keyword. You build it with today's compiler. Does it compile?
- 4 s.
- Yes, and it prints 42. Editions are opt-in. As long as a crate says 2015, the compiler reads it as 2015 code, though async has been a keyword since 2018. Upgrading the compiler doesn't break it.
- *On screen:* `edition = "2015"`; the program; then `42` (`e_async_2015`).

*Animation, slide S7-1*
- The program and its `Cargo.toml`, with the bookmark in the 2015 volume on the shelf beside them. Stillness; the question and the ring.
- On "Yes", `42` prints. On "the compiler reads it as 2015 code", a reading lamp swings over the 2015 volume, and its light falls across the code, where `async` stays in plain name colour, not keyword violet.
- End state: the lit volume, the code, `42`.

**S7.2: Opting in**
- Now change the key to 2018. Three errors. Expected identifier, found keyword async. And the compiler suggests the way out: escape it, as r-hash async. An edition can contain changes like this, which break code that used to work. That's exactly why you have to ask for one.
- *On screen:* `edition = "2018"`; the first error from `e_async_2018`, with its `help:` and the suggested line `fn r#async(steps: u32) -> u32 {`, *output trimmed*; "3 previous errors".

*Animation, slide S7-2*
- The bookmark moves one volume along, to 2018, and the reading lamp follows it. Under the new light, every `async` in the code changes colour, from name to keyword violet, one by one, in the order the compiler reports them.
- On "Three errors", three small red markers drop into the gutter at lines 1 and 6. On "escape it", the `help:` block's two `+` marks glow green under `r#`.
- End state: the code with three markers, and the message card.

**S7.3: cargo fix, one edition at a time**
- You don't have to do it by hand. While the crate is still on 2015, run cargo fix with dash dash edition. It makes the code ready for the next edition: four fixes, every async turned into r-hash async. The edition key it leaves alone; you change that yourself. Then it builds on 2018, and prints 42. It moves one edition at a time: run it again, and it prepares the step from 2018 to 2021, and then to 2024.
- *On screen:* `$ cargo fix --edition --allow-no-vcs` (in a project with no version control, as here) ⇒ `Migrating src/main.rs from 2015 edition to 2018`, `Fixed src/main.rs (4 fixes)`; the file with four `r#async`s; `Cargo.toml` still `edition = "2015"`; after the edit to 2018, `42`; the next two runs, `Migrating src/main.rs from 2018 edition to 2021` and `from 2021 edition to 2024`; on 2024, `42` (`e_fix_edition`).

*Animation, slide S7-3*
- The code card back on 2015. On "four fixes", four `r#` prefixes are typed in front of the four `async`s, one per fix, a counter beside the terminal ticking `1`, `2`, `3`, `4`.
- On "you change that yourself", a hand moves the bookmark one volume along, to 2018, and `42` prints.
- On "one edition at a time", the bookmark hops twice more along the shelf, 2021, then 2024, each hop preceded by a short migration line in the terminal; `42` prints at the end. End state: the bookmark in 2024, the code unchanged since the first fix.

## S8. Crates of different editions (~1.8 min) *[pp. 436–437, 455–456]*

**S8.1: One compiler, every edition**
- Each Rust compiler supports every edition that existed before it was released. An edition only changes how the compiler first reads a crate's code; after that, it's the same language inside. That's why one compiler can link crates of different editions into one program. A 2024 program can use a library written for 2015, and a 2015 program can use one written for 2024.
- *On screen:* a 2015 app using a 2024 library ⇒ `tried 3 times` (`e_link_new_lib`, *for example*); "the edition changes how code is first read".

*Animation, slide S8-1*
- Untried: **three.js `RenderTransitionPass`.** Two 3D scenes of the same short build line: a row of four stations on a bench, *read*, *check*, *compile*, *link*, with a crate's code card about to enter. Scene A is a 2015 crate: the *read* station wears a slate lens. Scene B is a 2024 crate: its *read* station wears a gold lens. Everything else in the two scenes is identical.
- On "only changes how the compiler first reads", the pass wipes from A to B through a black-and-white picture of the `edition = …` line, left to right. Past the first station, the wipe can't be seen: nothing there differs.
- On "link crates of different editions", the camera pulls back to show both lines side by side, and at *link* they join into one bench; a terminal under it prints `tried 3 times`. End state: two lines, two lenses, one join.

**S8.2: Calling try** *(pause beat)*
- Here's one to think about. A library written for 2015 has a function named try. In 2015, try wasn't a keyword. Your crate is on 2024, where try is reserved. You call old-lib colon colon try, with 3. Does it compile?
- 4 s.
- No. Your code is read as 2024 code, and there, try is a reserved word. The library is fine; it's your call that can't be read. Write r-hash try, and it prints: tried 3 times.
- *On screen:* `pub fn try(attempts: u32) -> String` in `oldlib` (2015); `println!("{}", oldlib::try(3));` in `app` (2024); then ``error: expected identifier, found reserved keyword `try` `` with the suggestion `oldlib::r#try(3)` (`e_link_try`); then `tried 3 times` (`e_link_raw_try`). *For example.*

*Animation, slide S8-2*
- Two code cards on the shelf, each under its own volume: `oldlib` under 2015, `app` under 2024. A thread runs from `oldlib::try(3)` in the app to `pub fn try` in the library. Stillness; the question and the ring.
- On "Your code is read as 2024 code", the 2024 lamp lights the app card only, and in it the word `try` turns keyword violet; the thread goes slack at the app's end. The library card stays in slate light, untouched.
- On "Write r-hash try", `r#` slides in, the word goes back to name colour, the thread pulls tight, and `tried 3 times` prints. End state: two cards under two lamps, joined.

**S8.3: It really happens**
- This isn't only a made-up case. The rand crate, for random numbers, has a method named gen in its version 0.8, written on the 2018 edition. The 2024 edition reserved gen. So in a 2024 crate, calling gen doesn't compile, and r-hash gen does. In version 0.9, rand still keeps a method spelled r-hash gen, but marks it deprecated, with the reason: renamed to random, to avoid conflict with the new gen keyword in Rust 2024.
- *On screen:* `rand::thread_rng().gen()` ⇒ ``error: expected identifier, found reserved keyword `gen` `` (`r_gen_2024`, rand 0.8.8); `.r#gen()` compiles (`r_gen_raw`); with rand 0.9.5: ``warning: use of deprecated method `rand::Rng::r#gen`: Renamed to `random` to avoid conflict with the new `gen` keyword in Rust 2024.`` (`r_gen_09`), *output trimmed*. *For example.*

*Animation, slide S8-3*
- A real crate's name plate, `rand 0.8`, with its method list as a short column: `gen`, `gen_range`, `gen_bool`. On "The 2024 edition reserved gen", the 2024 lamp sweeps the app's call `.gen()` and the error card types in under it.
- On "r-hash gen does", the prefix is added and the error card folds away.
- On "In version 0.9", the plate changes to `rand 0.9`; in its column, `gen` now reads `r#gen` in grey with a thin strike, and a new line, `random`, is written beneath it, while the deprecation warning's text unrolls along the bottom. End state: the two plates, the warning.

**S8.4: Moving when you choose**
- Most new features arrive in every edition, with every release, whichever edition you're on. Only some, mainly the ones that add keywords, need you to switch, and you switch when you choose. Meanwhile, cargo-format keeps the layout, cargo fix applies the clear fixes, Clippy catches what the compiler lets through, and rust-analyzer brings all of it into your editor. Old code keeps building. New code gets the new words.
- *On screen:* four lines: `cargo fmt`, `cargo fix`, `cargo clippy`, *rust-analyzer*; the closing line "Old code keeps building."; the edition guide's address, small: `https://doc.rust-lang.org/stable/edition-guide/`.

*Animation, slide S8-4*
- The shelf (callback to S0-1) at evening light. Along its front edge, the four tools' names are written as four small brass labels, one per sentence.
- On "Old code keeps building", the 2015 volume is taken down, opened at the *A* page, where `async` still sits in plain type, and put back in its place.
- On "New code gets the new words", the bookmark slides into 2024. End state: the shelf, four labels, the closing line.

---

## Appendix A: Corrections and checks (rustc/cargo 1.98.1, rustfmt 1.9.0, Clippy 0.1.98)
1. **The printed `cargo fix` example doesn't match itself** (p. 453): the program says `let mut x = 42;`, but the warning printed under it shows `let mut x = 0;`. Today's warning, from the program as printed, shows `42` (`t_fix`). 2·S2.1 shows today's.
2. **`cargo fix` refuses on a new project.** A project made by `cargo new` is a git repository with nothing committed, and `cargo fix` stops with ``the working directory of this package has uncommitted changes`` and lists `.gitignore`, `Cargo.lock`, `Cargo.toml`, `src/`. The source runs it without a word about this. 2·S2.2 says so and shows `--allow-dirty`. (In a folder with no version control at all, it asks for `--allow-no-vcs` instead; `e_fix_edition` uses that.) The check never commits anything.
3. **Messages that differ from the print:**
   - the unused-`mut` note is now ``= note: `#[warn(unused_mut)]` (part of `#[warn(unused)]`) on by default``, and a new last line names `cargo fix --bin "myprogram" -p myprogram`;
   - `cargo fix` now says `Fixed src/main.rs (1 fix)`, not `Fixing`, and `Finished `dev` profile [unoptimized + debuginfo] target(s)`, not `Finished dev [unoptimized + debuginfo] target(s)`; paths print as `(/path)`, not `(file:///projects/myprogram)`;
   - Clippy's link is now versioned, `…/rust-clippy/rust-1.98.0/index.html#approx_constant`, not `…/master/…`; the two `= help:` lines now come before the `= note:` line; the printed source line's indentation (`2 |         let x = 3.1415;`) is wrong in the print;
   - the `match` error now points at `src/main.rs:1:4` (the print says `4:4`, from a longer file) and adds ``help: escape `match` to use it as an identifier``. Compiled with the call from the second program in place, a second error follows about the `assert!` line; 2·S6.1 crops to the first.
4. **"The rustfix tool is included with Rust installations"** (p. 452): there's no `rustfix` program to run; rustfix is the library `cargo fix` uses (`~/.cargo/bin` has `cargo`, `cargo-fmt`, `rustfmt`, `cargo-clippy`, no `rustfix`). 2·S2.2 says "using a tool called rust-fix", which is true enough, and never tells the viewer to run it.
5. **`cargo fix --edition` changes the code, not the key,** and goes one edition at a time (2015 ⇒ 2018 ⇒ 2021 ⇒ 2024), each run printing `Migrating Cargo.toml from … to …` though the `edition` line isn't changed (`e_fix_edition`). The source leaves the steps to the edition guide; 2·S7.3 shows them.
6. **A missing edition key now warns:** ``Cargo.toml: `package.edition` is unspecified, defaulting to `2015` while the latest is `2024` ``. The source says only that 2015 is used. 2·S5.3 shows the warning.
7. **"`PartialOrd` is required … for the `gen_range` method from the `rand` crate"** (p. 449): true, but not enough. A type with a derived `PartialOrd` still can't be used with `gen_range`; it also needs rand's `SampleUniform` (checked with rand 0.8.8, outside `check/`). And rand 0.9 deprecates `gen_range` (``Renamed to `random_range` ``). Part 1 uses sorting, `<` and `BTreeSet` as its examples instead (Appendix D).
8. **Not in the source, found while checking, and used:**
   - rand 0.9's own source declares `fn r#gen` and its change log says `Rng::gen` was renamed ``to avoid conflict with the new `gen` keyword in Rust 2024`` (rand 0.9.5, `CHANGELOG.md` and `src/rng.rs`): a real case of the source's `try` example. 2·S8.3 shows the compiler's deprecation message, not the change log.
   - Derived `Debug` and `Clone` are ignored by dead-code analysis, so examples whose fields are only printed get ``warning: fields `series` and `number` are never read`` with a note saying so. Output on screen is shown without these warnings and labelled *output trimmed*.
   - `#[derive(Default)]` on an enum needs a `#[default]` variant (E0665). The source doesn't mention enums for `Default`; 1·S7.2 gives it one sentence.
   - With a not-a-number in the second field, a derived `partial_cmp` still answers `Some(Less)` when the first fields differ (`d_ord_nan_struct`): the first field decides. Not used on screen.
9. **Claims checked rather than taken on trust:** only nine traits derive on stable (`derive(CoercePointee)` is still unstable, E0658, outside `check/`); `Eq` needs `PartialEq`, `Ord` needs `PartialOrd` and `Eq` (`d_ord_no_eq`), `Copy` needs `Clone` (`d_copy_no_clone`); derived `PartialOrd` compares fields in order and enum variants by declaration (`d_ord_fields*`, `d_ord_enum*`); NaN isn't equal to itself and `partial_cmp` with it is `None` (`d_nan`); `BTreeSet` needs `Ord`, `HashMap` keys need `Hash` and `Eq`, `to_vec` needs `Clone`, `unwrap_or_default` gives the default; `cargo fmt` changes no behaviour (`t_fmt`, same output); Clippy denies `approx_constant` while rustc builds the same file without a warning (`t_clippy_pi`); `cargo new` writes edition 2024; crates of 2015 and 2024 link both ways; four editions exist and 2024 is the latest (cargo's own warning says so).
10. **Not run:** rust-analyzer. 2·S4 describes it from the source and shows an editor mock-up tagged *illustration*. Its home page and the VS Code marketplace page weren't visited.
11. **`check/check.py`:** 54 cases, each copied to a scratch folder and run there; 54/54 match. `python3 check/check.py`, or `--update` to re-record. A case's `steps` file lists its commands; `show <file>` prints a file between them. Three cases need the crate `rand` (0.8.8 and 0.9.5, pinned by `Cargo.lock`), which cargo fetches into the usual cargo home, never into the repo. Hash values (`d_hash_fixed`) are from this toolchain's `DefaultHasher`; they may change with another Rust version, which is why the narration says only "sixty-four bits".

## Appendix B: Pronunciation (ElevenLabs)
- The narration already spells most names as spoken. For the rest, and for the builder's caption cues:
  - `#[derive(…)]` "derive" or "the derive attribute"; `#[default]` "the default attribute"; `{:?}` "colon question mark"; `{:#?}` "colon hash question mark".
  - `PartialEq` "partial E-Q"; `Eq` "E-Q"; `PartialOrd` "partial ord"; `Ord` "ord"; `partial_cmp` "partial compare"; `cmp` "compare"; `eq` "E-Q".
  - `assert_eq!` "assert-equals"; `to_vec` "to-vec"; `unwrap_or_default` "unwrap-or-default"; `Default::default()` "Default colon colon default"; `BTreeSet` "B-tree set"; `HashMap` "hash map".
  - `f32` "f-thirty-two"; `f64` "f-sixty-four"; `u32` "u-thirty-two"; NaN "not-a-number" (never "nan"); `'\0'` "backslash zero".
  - `K 40211` "K, four oh two one one"; `40217` "four oh two one seven"; `L 102` "L, one oh two".
  - `in_log` "in-log"; `on_bird` "on-bird"; `wing_mm` "wing"; `weight_g` "weight".
  - `rustfmt` "rust-format"; `cargo fmt` "cargo-format"; `rustc` "rust-C"; rustfix "rust-fix"; `cargo clippy` "cargo clippy"; rust-analyzer "rust analyzer"; `--allow-dirty` "allow-dirty"; `--edition` "dash dash edition"; `--check` "dash dash check".
  - `Cargo.toml` "Cargo dot toml"; `r#match` "r-hash match"; `r#async` "r-hash async"; `r#try` "r-hash try"; `r#gen` "r-hash gen"; `oldlib::try` "old-lib colon colon try".
  - `async` "a-sink"; `gen` "jen"; `fn` "F-N"; `let` "let".
- Compiler codes (E0277 and the rest) are shown, not read. Version numbers: "zero point eight", "zero point nine".

## Appendix C: Build plan
- **Projects:** `part1/video` and `part2/video`, from the Rust series kit. Copy it from `each-in-its-own-way` (its `rustkit.tsx` and `palette.ts`), and give each its own `node_modules` or ask before adding packages to the shared one: both parts need three.js, `@react-three/fiber`, `@remotion/three`, D3, Matter.js and Rough.js (`JS_ANIMATION_CAPABILITIES.md` §2). Render with `--gl=angle`.
- **New components:**
  - Part 1: the field strip (cells headed by field names; nested strips; a `String` cell's cord to the heap), with switch, copy-head and funnel variants; the ring band (closed on a leg, unrolled flat); a robin's leg and a hand, drawn once and checked alone; the mirrors; the ringer's rod; the pigeonhole wall; the lidded tin.
  - Part 2: the shelf with four volumes and a bookmark that slides along it and into a volume; a reading lamp; the dictionary page with headwords; the version-control strip of save points; an editor mock-up.
- **JS device notes:**
  - *Rough.js sketched 3D object* (1·S2-1): compute the 12 edges of each box in 3D, `project` them per frame, and draw with `rough.generator()` at a fixed seed; redraw only when the projection changes by more than a pixel, or the lines will boil. Untried: test the opening of the faces first.
  - *D3 contours of a function* (1·S4-2, S4-3): `d3.contours().size([21, 21]).thresholds(d3.range(0, 441, 7))` over the rank grid; for S4-3 recompute with the fields swapped and cross-fade the two path sets (don't morph paths: their counts differ). The two dots are placed from the real values, 70/18 and 68/25.
  - *D10 chords* (1·S8-1): six groups, symmetric matrix counted from the six uses only: Debug–Debug 1 (`{:?}`), Debug–Eq 1 (`assert_eq!`), Hash–Eq 1, Ord–Eq 1, Clone–Clone 1, Default–Default 1. Draw ribbons one by one on their cues; ribbon widths equal.
  - *Matter.js reverse gravity* (2·S1-2): one body per token of the squashed source (its tokens are exactly those of the formatted file); bake the fall, then set `gravity.y = -1` on the cue and bake the rise into a ceiling the height of the card; in the last 15 frames ease each token from its physics position to its computed place in the formatted layout. Untried: check that no token sticks in the heap.
  - *Clean 3D → Rough.js blueprint* (2·S4-1): render the 3D scene, then cross-fade to a Rough.js drawing of the same outlines, computed by `project`ing the 3D corners so the two line up exactly. Untried.
  - *`RenderTransitionPass`* (2·S8-1): two scenes rendered to targets, wiped through a black-and-white texture of the text `edition = …`. The scenes must be identical beyond the first station (same seed, same camera), or the wipe will show. Untried: test it in the storyboard tool first.
- **Effect notes:**
  - `shine` washes to white above a core intensity of about 0.6: keep the core near 0.4 so the derive line stays readable.
  - `sphere` wraps one wide strip; keep the facts in its middle third and turn slowly.
  - `noiseDisplacement` only on the reflection's layer, centred on it, radius just covering it.
  - `linearGradient` draws its own gradient: use it on a narrow layer beside the code (dim slate to bright violet), not over the code.
  - `shrinkwrap` on the ring strip only; `amount` about 0.8; animate `phase` slightly as it closes.
  - `snowFall` on a layer above the form; the defaults themselves are ordinary text faded in under it.
  - `turbulentDisplace` with `pinning: 'all'`, `amount` from about 30 down to 0.
  - `whiteNoise` at a low `amount` (about 0.25) on the two rear logs only.
  - `vignette` centred on the literal; animate `radius` down to about 0.15.
  - `zoomBlur` centred on the definition's line, `amount` up and back down over about 0.5 s.
  - `uvTranslate` on a strip that tiles seamlessly in x; offset from the frame, not a fixed speed.
  - `pixelate` with `blockSize` stepping down (for example 96, 48, 24, 8, 1).
- **Values:** every output comes from `check/expected/*.txt`; nothing on a terminal or compiler card is typed by hand.
- **Ledger rows, ready to paste:**
  - `JS_ANIMATION_CAPABILITIES.md` §11:
    - `| Field by Field (Rust book: derivable traits; bird-ringing station), outline 2026-12-17 | Rough.js sketched 3D object (untried); D3 contours of a function (untried); D10 chords | sketched 3D: Debug shows a value's whole shape, back edges and nested box included, then opens flat into the pretty print; contours: the derived order over wing and weight as near-vertical level lines (the first field decides), re-formed horizontal when the fields are swapped; chords: which standard-library uses ask for which derivable traits together |`
    - `| Old Code, New Compiler (Rust book: development tools and editions; dictionary publisher), outline 2026-12-17 | Matter.js reverse gravity (untried); clean 3D → Rough.js blueprint (untried); three.js RenderTransitionPass (untried) | reverse gravity: cargo fmt lifting a heap of the same tokens into their formatted places; blueprint: the Language Server Protocol as a specification drawing any editor can plug into; RenderTransitionPass: a 2015 and a 2024 crate's build lines, identical past the first (reading) station, so the wipe shows only there |`
  - `REMOTION_GUIDE.md` §11 heavy-effect ledger:
    - `| Field by Field (Rust book: derivable traits) *(planned)* | `linearGradient`, `noiseDisplacement`, `shine`, `shrinkwrap`, `snowFall`, `sphere` |`
    - `| Old Code, New Compiler (Rust book: tools and editions) *(planned)* | `pixelate`, `turbulentDisplace`, `uvTranslate`, `vignette`, `whiteNoise`, `zoomBlur` |`

## Appendix D: Decisions and cuts
1. **Two videos, as proposed.** Derivable traits stand alone. Tools and editions share a theme, keeping code healthy over time, and the keywords list's "Raw Identifiers" belongs with editions, because a raw identifier is how a crate reaches a name that a later edition reserved. No split change.
2. **The operators and symbols list** (pp. 438–447) is reference, not a topic; not used.
3. **Nothing about how Rust is made** (release channels, nightly, feature flags) is added: these pages don't cover it. The only process fact used is the six-week release cycle and the three-yearly edition, both on p. 455.
4. **Part 1's examples are invented,** because the source gives none for these traits: one pair of types (`Ring`, `Catch`) carries every trait, so the viewer sees the same fields meet each trait's demands.
5. **`gen_range`** (the source's example for `PartialOrd`) is replaced by `<`, `sort` and `BTreeSet`, for the reasons in Appendix A.7. The rand crate comes back in Part 2, where it fits.
6. **The keyword list** is shown on screen in full but not read; 2·S6.1 names four keywords and two reserved words.
7. **Pauses:** three per part, each answerable from what the viewer has just heard.
8. **Kept short:** `Copy`'s "optimizations" (one phrase, "sometimes faster code"); the three audiences of an edition (one sentence each); rust-analyzer's installation (one sentence and the address).
9. **Added, one sentence each, because they are what a viewer meets today:** `cargo fix`'s refusal and `--allow-dirty`; `cargo fmt --check`; the missing-edition warning; the enum `#[default]`; rand's real `gen`.
10. **Cuts if long, in order:**
    - Part 1: S7.2's last sentence; S1.2's procedural-macro sentence; S6.1's last sentence; S4.1 folded into S4.2.
    - Part 2: S1.3's `--check`; S8.3; S5.2's three audiences cut to one line; S4.2.

    Each list saves about a minute.

## Appendix E: Coverage of the source

| Source pages | Heading or topic | Where |
|---|---|---|
| p. 448 | *Derivable Traits*: what derive generates; the reference's five questions; writing impls by hand | 1·S0.1, 1·S1.1 |
| p. 448 | only these traits; no sensible default for others | 1·S1.2 |
| p. 448 | `Display` can't be derived: what the user should see | 1·S1.3 |
| pp. 448–449 | open-ended list; procedural macros | 1·S1.2 |
| p. 449 | *Debug for Programmer Output*: `:?`; inspecting a value; `assert_eq!` | 1·S2.1, 1·S2.2 |
| p. 449 | *PartialEq and Eq*: `==`, `!=`; `eq`; all fields; enum variants | 1·S3.1 |
| p. 449 | `Eq`: no methods; equal to itself; NaN; needs `PartialEq`; `HashMap` keys | 1·S3.2, 1·S6.2 |
| p. 449 | *PartialOrd and Ord*: operators; needs `PartialEq`; `partial_cmp`, `Option<Ordering>`, NaN | 1·S4.1 |
| p. 449 | fields in order; enum variants by declaration | 1·S4.2–S4.4 |
| p. 449 | `gen_range` needs `PartialOrd` | replaced; Appendix A.7, D.5 |
| pp. 449–450 | `Ord`: always an ordering; `cmp`; needs `PartialOrd` and `Eq`; `BTreeSet` | 1·S4.5 |
| p. 450 | *Clone and Copy*: deep copy, arbitrary code, heap; derived clone per field; `to_vec` | 1·S5.1 |
| p. 450 | `Copy`: stack bits; no methods so no overloading; all parts `Copy`; needs `Clone`; rarely required; anything with `Clone` | 1·S5.2, 1·S5.3 |
| p. 450 | *Hash*: any size to fixed size; derived per field; `HashMap` keys | 1·S6.1, 1·S6.2 |
| pp. 450–451 | *Default*: `default` per field; struct update syntax; `unwrap_or_default` | 1·S7.1, 1·S7.2 |
| p. 452 | *Useful Development Tools*: intro | 2·S0.1 |
| p. 452 | *Automatic Formatting with rustfmt*: community style; no arguments; rustfmt and cargo-fmt; `cargo fmt`; style, not semantics | 2·S1 |
| pp. 452–453 | *Fix Your Code with rustfix*: the unused `mut`; `cargo fix`; the result; editions too | 2·S2, 2·S7.3 |
| pp. 453–454 | *More Lints with Clippy*: `cargo clippy`; `approx_constant`; using `PI` | 2·S3 |
| p. 454 | *IDE Integration Using rust-analyzer*: LSP; VS Code plug-in; install; completion, jump to definition, inline errors | 2·S4 |
| p. 455 | *Editions*: `cargo new` metadata; six-week cycle; small changes add up | 2·S5.1, 2·S5.3 |
| p. 455 | every three years; package; ships in a normal release; three purposes | 2·S5.2 |
| p. 455 | four editions; the edition key; 2015 by default | 2·S5.3 |
| pp. 455–456 | incompatible changes such as keywords; opt-in; code keeps compiling | 2·S6.1, 2·S7.1, 2·S7.2 |
| p. 456 | compilers support all earlier editions; crates of any editions link; only the initial parse; both directions | 2·S8.1 |
| p. 456 | most features on all editions; new keywords need a switch; edition guide; `cargo fix` for editions | 2·S7.3, 2·S8.4 |
| pp. 434–436 | *Keywords*: reserved words; identifiers listed; keywords in use; reserved for future use | 2·S6.1 (list on screen) |
| pp. 436–437 | *Raw Identifiers*: `r#`; the `match` error; `r#match` at definition and call; freedom of names; other languages; other editions (`try`) | 2·S6.1, 2·S6.2, 2·S8.2 |

**Left out:** the links to rustfmt's and Clippy's documentation and to the VS Code marketplace (rust-analyzer's home page and the edition guide's address are shown); the remark that the book is written in 2024 idioms (it is about the book); the one-line meanings of each keyword (on screen as a list only).

## Appendix F: Device ledger, and words to listen for

**Part 1:**
- S0-1: a ring closing on a leg; five verb-shaped sockets filled by one line.
- S0-2: the title punched letter by letter into an unrolled ring band.
- S1-1: **`shine`** sweeping the derive line and writing the impl block in its wake.
- S1-2: trait tiles stacking, each second of a pair standing on the first.
- S1-3: **`sphere`**, a catch's facts round a globe, a different face each turn; the visitor board.
- S2-1: **Rough.js sketched 3D box**, every edge drawn; faces opening into the pretty print.
- S2-2: two output lines with every matching column dimmed.
- S3-1: the field strip (recurring) introduced; one wire through a switch per field.
- S3-2: values at mirrors; **`noiseDisplacement`** on NaN's reflection (pause).
- S4-1: a number line with a value that has no tick.
- S4-2: **D3 contours** of the derived rank; a point moving across and up.
- S4-3: the contour map recomputed a quarter-turn (callback; pause).
- S4-4: **`linearGradient`** down an enum; tokens taking their shade.
- S4-5: a ringer's rod; a twin that drops off the end.
- S5-1: a strip copied cell by cell with a new cord to new heap text; a dashed slice and a solid vector.
- S5-2: **`shrinkwrap`** sealing a ring; a screwdriver with nothing to turn.
- S5-3: a duplicate in one frame; a strip that leaves a dotted outline (pause).
- S6-1: fields through a funnel; tags of equal width.
- S6-2: a pigeonhole wall; one hole lit, two cards compared.
- S7-1: **`snowFall`** settling defaults into a form; ink over snow.
- S7-2: a lidded tin with the default printed on its floor; a pinned flag.
- S8-1: **D10 chords**, one ribbon per use.
- S8-2: the robin released; one light down the fields (callback to S0-1).

**Part 2:**
- S0-1: the shelf (recurring); one word in plain type, then as a headword.
- S0-2: a title gilt across four spines.
- S1-1: **`turbulentDisplace`** on a code card until one style.
- S1-2: **Matter.js reverse gravity**, tokens rising from a heap into the formatted file.
- S1-3: two outputs laid exactly on each other; a diff that changes nothing.
- S2-1: **`whiteNoise`** on stacked old logs; the fix's command lifting into a prompt.
- S2-2: save points; a carbon copy behind the file; `mut ` lifted out.
- S3-1: a circle's area filling as its number prints (pause).
- S3-2: **`vignette`** on `3.1415`; the missing digits as a tail; the area's number lengthening.
- S4-1: **clean 3D → Rough.js blueprint**, three editors on one port.
- S4-2: completion, **`zoomBlur`** to a definition, an inline underline.
- S5-1: **`uvTranslate`**, a strip of release tags; a slower strip below.
- S5-2: **`pixelate`**, a mosaic of tags resolving into a volume.
- S5-3: the bookmark: into 2024, then out to 2015 with a warning tag.
- S6-1: headwords dropped into a name slot and pushed back.
- S6-2: quotation marks shrinking into `r#`.
- S7-1: a reading lamp over the 2015 volume (pause).
- S7-2: the lamp moved on; each `async` recoloured as a keyword; gutter markers.
- S7-3: four `r#` typed with a counter; the bookmark hopping three volumes.
- S8-1: **`RenderTransitionPass`** between two build lines that differ only at *read*.
- S8-2: two cards under two lamps; a thread that goes slack and tight (pause).
- S8-3: a crate's name plate, its method struck and renamed.
- S8-4: the 2015 volume taken down and put back (callback to S0-1); the bookmark in 2024.

Grepped `products/*/OUTLINE.md` and `products/*/part*/OUTLINE.md` for: field strip, ringing, mirror (as a device: *Ravenscar* uses the `mirror` effect, not a mirror prop), funnel, pigeonhole, bookmark, reading lamp, quotation marks, carbon copy, reverse gravity, blueprint, chord, contour map. None is a signature device of an earlier Rust video. *Name the Parts* dropped `#[derive(Debug)]` into the line its help marked; S2-1 here doesn't.

**Words to listen for in the first voiced take:** "PartialEq" and "Eq" (must be "E-Q", not "eek"); "partial compare"; "not-a-number" (never "nan"); "f-thirty-two"; "K 40211" (digits, not "forty thousand"); "rust-format", "cargo-format", "rust-fix"; "r-hash match/async/try/gen" (the "r" can vanish); "async" ("a-sink"); "gen" ("jen", not "G-E-N"); "Cargo dot toml"; "allow-dirty"; "201.06192982974676" (read in full, digit groups; or cut to "two hundred and one point oh six one nine, and so on" if it drags); "B-tree set".
