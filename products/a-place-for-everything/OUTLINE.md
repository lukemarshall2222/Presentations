# A Place for Everything *(working title)*
### Packages, crates and modules in Rust: what a crate is, how modules form a tree, how paths walk it, why everything is private until you open it, and how `use`, `pub use` and separate files keep large projects tidy: a two-part series

*An outline for *The Rust Programming Language*, 3rd ed. (Rust 1.85, edition 2024), Ch. 7 "Packages, Crates, and Modules", `material/The-Rust-PL.pdf`, PDF pp. 115–131. Bracketed page tags like *[p. 118]* are for the builder only. Every listing, command and compiler message was rebuilt with **rustc/cargo 1.98.1**: `check/cases/` holds 25 projects and `check/check.py` rebuilds them and diffs the output (25/25 match). Where today's compiler prints something different from the printed page, the screen shows today's output; Appendix A lists every difference.*

Two rendered videos (Remotion, 1920×1080), each with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **Part 1, *Private by Default*** (~11.5 min): packages and crates; the module tree; paths; privacy and `pub`; `super`; public structs and enums.
- **Part 2, *Short Names, Same Tree*** (~10 min): `use` and its scope; idiomatic paths; `as`; re-exporting with `pub use`; external packages and `std`; nested and glob imports; moving modules into files.
- **Standalone.** Neither part refers to the other, to earlier or later material, or to its source. The screen and the voice never say "the book", "chapter", "listing", "appendix" or a section name, and there is no "part 1 of 2" line on screen. Part 2 opens with a 25-second recap of the module tree, so it stands alone. References forward to workspaces, testing, API guidelines and a later command-line program are dropped.
- **Exact code and output.** Code is shown as compiled. Commands and compiler messages are shown exactly as cargo 1.98.1 prints them, with the project path written `file:///projects/<name>` as on the page. Version numbers that vary are labelled *yours will differ*. Anything drawn that isn't real output is tagged *illustration*, *for example* or *sketch*.
- **Short gaps between scenes:** about 0.6 s, with no end holds. Each part has **three pause beats**, each with the 4-second countdown ring. During a countdown only the question, its code and the ring are on screen, and nothing moves.
- **One animation per slide,** written under its beat. **No device twice** in a part or across the two parts, except the recurring elements below and callbacks named as callbacks.
- **Mono rules:** ⇒ never ⟹; write 1/2, never ½; `::` always in mono.

---

## 0. Production frame

| | Part 1 · *Private by Default* | Part 2 · *Short Names, Same Tree* |
|---|---|---|
| **Runtime** | ≈ 11.5 min: 8 sections, 22 beats, about 9,400 characters at the real eleven_v4 rate (about 13.7 characters a second) | ≈ 10 min: 7 sections, 17 beats, about 8,200 characters |
| **Audience** | Someone who has written small one-file Rust programs, has used `cargo new`, `cargo build` and `cargo run`, and has seen a `struct`, an `enum` and a `use` line before. | The same. |
| **Thesis** | A package is what Cargo builds. A crate is what the compiler compiles: a binary with a `main`, or a library. Inside a crate, modules form a tree rooted at `crate`, and a path names an item by walking that tree, from the root or from where you stand. Everything in the tree is **private to its parents by default**: a child can see its ancestors, but a parent can't see into a child until the child, and each item in it, is marked `pub`. Structs open field by field; enums open all at once. | Long paths are tiresome, so `use` makes a shortcut. It works only in the scope where it's written, and by convention it names a function's parent module but a type's full path. `as` renames a clash, and `pub use` re-exports a name so outside code sees the structure you choose. External crates come in through `Cargo.toml` and `use`, and `std` is one of them. Nested paths and globs shorten `use` lists. And a module's body can move into its own file without the tree changing, because `mod` declares a module; it doesn't paste a file in. |
| **One-line answer** | Modules make a tree, paths walk it, and nothing is public until you say `pub`. | `use` is a local shortcut, `pub use` is a public one, and files follow the tree. |

**Terminology** (each said once, where it first appears):
- **Part 1:**
  - **package**, **`Cargo.toml`**;
  - **crate**, **binary crate**, **library crate**, **crate root**;
  - **module**, **`mod`**, **module tree**, **parent**, **child**, **sibling**;
  - **path**, **absolute path**, **relative path**, **`crate`**, **`super`**;
  - **private**, **public**, **`pub`**;
  - **public API**.
- **Part 2:**
  - **`use`**, **scope**;
  - **idiomatic**;
  - **`as`**, **alias**;
  - **re-export**, **`pub use`**;
  - **external package**, **crates.io**, **`std`**;
  - **nested path**, **`self`**, **glob operator `*`**;
  - **`mod.rs`**.

### Visual language: the Rust series' shared look
- **Palette**, the kit's `C` colours:

  | Name | Hex |
  |---|---|
  | ground | #16181d |
  | panel | #1f232b |
  | text | #f3efe6 |
  | dim | #a3a9b6 |
  | blue | #6aa9ff |
  | violet | #b39dff |
  | teal | #5ec4b6 |
  | gold | #ffbf5e |
  | red | #ff6b6b |
  | green | #5fd99a |
  | orange | #e08a5b |
  | slate | #9aa3b5 |

- **Colour roles:**
  - Rust keywords (`mod`, `pub`, `use`, `fn`, `struct`, `enum`, `crate`, `super`, `self`, `as`) in violet;
  - types and module names in teal;
  - values and string literals in gold;
  - functions and macros in blue;
  - compiler errors in red, warnings in gold, success in green;
  - terminal panels on a darker ground, #101216.
- **Recurring elements:**
  1. **The Rust code card:** a panel with a file-name tab (`src/lib.rs`), syntax colours and line numbers. Lines can be highlighted, struck out or added.
  2. **The terminal card:** a dark panel with a `$` prompt; cargo's output is typed out at the speed of speech.
  3. **The compiler message card:** rustc's message laid out exactly as printed: the `error[E…]` line, the `-->` location, the gutter, the carets `^^^`, the labels and the `help:`/`note:` lines. Carets draw left to right as the narration names them.
  4. **The countdown ring.**
  5. **The module tree** (this series' own): a horizontal tree with `crate` at the root, module nodes as teal pills, function leaves in blue, and a privacy state on each node (dim and closed when private, bright and open when `pub`). It is built in Part 1 S3 and recurs through both parts. Part 2 opens on it.

### Running examples
All compiled with cargo 1.98.1.
- **`cargo new my-project`:** today it prints
  ```console
  $ cargo new my-project
      Creating binary (application) `my-project` package
  note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html
  $ ls my-project
  Cargo.toml
  src
  $ ls my-project/src
  main.rs
  ```
- **A package with `src/lib.rs`, `src/main.rs` and `src/bin/second.rs`:** this builds two binaries, `my-project` and `second`, and one library, `libmy_project.rlib`. A plain `cargo run` then stops with `error: `cargo run` could not determine which binary to run. Use the `--bin` option to specify a binary, or the `default-run` manifest key.` followed by `available binaries: my-project, second`.
- **The backyard crate:** `src/main.rs`, `src/garden.rs` and `src/garden/vegetables.rs`. It prints `I'm growing Asparagus!`.
- **The restaurant library** (`cargo new restaurant --lib`), in these versions:
  - `front_of_house { hosting { add_to_waitlist, seat_at_table }, serving { take_order, serve_order, take_payment } }`;
  - the private-path errors E0603, module then function;
  - the compiling version with `pub mod hosting` and `pub fn add_to_waitlist`;
  - `super::deliver_order`;
  - `Breakfast { pub toast, seasonal_fruit }` with its `summer` constructor;
  - `pub enum Appetizer { Soup, Salad }`;
  - `use` in the wrong scope, E0433;
  - the two `Result`s, E0252;
  - `pub use`;
  - the split into files.
- **Real errors added beyond the printed ones:**
  - building `Breakfast` with a struct literal from outside gives E0451, the reason `summer` exists;
  - `use std::fmt::Result; use std::io::Result;` gives E0252;
  - `restaurant::front_of_house::hosting::add_to_waitlist()` from a binary in the same package gives E0603;
  - a `mod` with no file gives E0583;
  - `hosting.rs` and `hosting/mod.rs` together give E0761.
- **`rand = "0.8.5"`:** builds offline today as rand **0.8.8**, the newest compatible version in the local registry. It is labelled *yours will differ*.

### Pause beats (4 s countdown ring each)
- **Part 1:**
  1. **S4.2, Which path breaks?** `eat_at_restaurant` moves on its own into a new module `dining`. Which call breaks, the absolute `crate::front_of_house::hosting::add_to_waitlist()` or the relative `front_of_house::hosting::add_to_waitlist()`? *(The relative one: it started from `eat_at_restaurant`'s own module, which has changed. The absolute path still starts at `crate`.)*
  2. **S5.2, Will it compile now?** `hosting` is now `pub mod hosting`, but `add_to_waitlist` is still `fn add_to_waitlist() {}`. *(No. The module is open, but the function inside is still private: `error[E0603]: function `add_to_waitlist` is private`, twice, once per path.)*
  3. **S6.3, Can the customer plate it?** Outside `back_of_house`, can you write `back_of_house::Breakfast { toast: String::from("Rye"), seasonal_fruit: String::from("peaches") }`? *(No: `error[E0451]: field `seasonal_fruit` of struct `Breakfast` is private`. A struct with a private field can only be built inside its module, so it needs a public constructor such as `summer`.)*
- **Part 2:**
  1. **S1.2, Does the shortcut follow?** `use crate::front_of_house::hosting;` sits in the crate root, and `eat_at_restaurant` moves into `mod customer`. Does `hosting::add_to_waitlist()` still compile? *(No. `use` only makes a shortcut in its own scope: error E0433, plus a warning that the `use` is now unused. The fix is to move the `use` into `customer`, or to write `super::hosting`.)*
  2. **S1.4, Two Results.** `use std::fmt::Result;` and `use std::io::Result;` in one file. What happens? *(`error[E0252]: the name `Result` is defined multiple times`. Keep the parent modules, `fmt::Result` and `io::Result`, or rename one: `use std::io::Result as IoResult;`.)*
  3. **S5.2, Where does it look?** `src/front_of_house.rs` says `pub mod hosting;`. Which file does the compiler open? *(`src/front_of_house/hosting.rs`, in a folder named after the parent, or the older `src/front_of_house/hosting/mod.rs`. A `src/hosting.rs` isn't found: error E0583.)*

---

# PART 1 · *Private by Default* (~11.5 min)

## S0. Cold open (~0.9 min) *[p. 115]*

**S0.1: One file is not enough**
- Every program so far has lived in one file, in one module. As a program grows, that stops working: you need to find code by what it does, change one feature without reading everything, and hide the details other code shouldn't touch.
- Rust's answer is called, collectively, the module system.
- *On screen:* a `src/main.rs` code card, *illustration*, filling with lines.

*Animation, slide S0-1*
- A `src/main.rs` code card fills from the top as the narration starts and keeps lengthening downward past the bottom of the frame. The camera pulls back to keep the whole card in view, until the type is a grey sliver of unreadable text.
- On "find code by what it does", the sliver breaks along three seams into three labelled blocks, *illustration*: input, parsing, output. They spread apart with space between them.
- End state: three tidy blocks where the sliver was, which sets up the question of how Rust names them.

**S0.2: Title, and four words**
- Title "Private by Default"; subtitle "Packages, crates, modules and paths".
- The four parts of the module system:
  - **packages**, a Cargo feature that builds, tests and shares crates;
  - **crates**, a tree of modules that makes a library or a program;
  - **modules** and **`use`**, which control organisation, scope and privacy;
  - **paths**, a way to name an item.
- *On screen:* the title card; then the four words with their one-line definitions.

*Animation, slide S0-2*
- The title settles. Below it, a lazy susan, a round turntable seen at a slight angle, *illustration*, carries four cards facing outward: package, crate, module, path.
- On each word, the turntable turns a quarter, so that card faces the camera and shows its definition; the others stay dim at the sides.
- End state: "path" facing front, all four cards visible around the rim. The turntable returns as a callback at the close (S7-1).

## S1. Packages and crates (~2.2 min) *[pp. 115–117]*

**S1.1: A crate is what the compiler sees**
- A **crate** is the smallest amount of code the Rust compiler considers at a time. Even `rustc main.rs` on a single file treats that file as a crate.
- A crate can contain modules, and modules can live in other files that are compiled together with the crate. The file the compiler starts from is the **crate root**, and it makes up the crate's root module.
- *On screen:* `rustc main.rs` on a terminal card; the file inside a box labelled crate.

*Animation, slide S1-1*
- A terminal card types `$ rustc main.rs`. As the command finishes, a teal box draws itself tightly around the `main.rs` file icon beside it, with the label `crate` at its corner and a small "root" flag on `main.rs`.
- On "modules can live in other files", a second file icon, `garden.rs`, slides up beside it; the box stretches smoothly to enclose both, and the root flag stays on `main.rs`.
- End state: one box, two files, with the root flagged: a crate is the whole box, not just one file.

**S1.2: Binary or library**
- A **binary crate** compiles to a program you can run, such as a command-line tool or a server, and must have a `main` function.
- A **library crate** has no `main` and isn't run. It provides functionality for other projects to share, as the `rand` crate does for random numbers. When Rust programmers say "crate", they usually mean a library.
- *On screen:* the two kinds side by side.

*Animation, slide S1-2*
- The screen splits. On the left, a `fn main` card; on "run", a small service bell above it dings, with a two-ring pulse, and a line of program output, `Hello, world!`, *for example*, appears beneath it: a binary is something you ring up and serve.
- On the right, a closed cookbook labelled `rand` opens to a page of function names (`random`, `thread_rng`, `gen_range`), *illustration*. On "share", two small project cards draw arrows to the page: a library is something others cook from.
- End state: bell on the left, open cookbook on the right, `main` underlined only on the left.

**S1.3: A package is what Cargo builds**
- A **package** is a bundle of one or more crates, with a `Cargo.toml` that says how to build them. `cargo new my-project` makes one.
- `Cargo.toml` never mentions `src/main.rs`. Cargo follows a convention: `src/main.rs` is the root of a binary crate named after the package, and `src/lib.rs`, if it's there, is the root of a library crate with the same name. Cargo hands the crate roots to `rustc`.
- *On screen:* the terminal card with today's real output; `Cargo.toml` beside it.

*Animation, slide S1-3*
- The terminal card types `cargo new my-project`. Cargo's two real lines appear: `Creating binary (application) `my-project` package`, then the `note:` line. The two `ls` commands follow, with their output.
- On "Cargo.toml", the manifest unfolds beside the terminal as a sheet of paper (**`paper`**, this video's one use, for the package's written description), *illustration* in its texture but real in its text: `[package]`, `name = "my-project"`, `version = "0.1.0"`, `edition = "2024"`, `[dependencies]`.
- On "never mentions src/main.rs", a dotted search line runs down the sheet and finds nothing. Then `src/main.rs` in the `ls` output glows teal with a tag, "binary crate root, by convention".
- End state: the paper manifest, the terminal, and the convention tag.

**S1.4: Many binaries, one library**
- A package can hold any number of binary crates, but at most one library crate, and it must hold at least one crate. Each file in `src/bin/` is another binary.
- With `src/lib.rs`, `src/main.rs` and `src/bin/second.rs`, today's cargo builds two programs and one library. A plain `cargo run` then refuses to choose: it asks for `--bin`.
- *On screen:* the file tree; the build products; the real `cargo run` error.

*Animation, slide S1-4*
- A file tree grows: `src/lib.rs`, `src/main.rs`, `src/bin/second.rs`. Beneath it, three output tiles drop into a tray labelled `target/debug`: `my-project`, `second` and `libmy_project.rlib`, in program and library colours.
- On "at most one library", a second `lib.rs` tile tries to drop into the library slot, bounces off and fades. A small rule label appears: binaries any number · library at most one.
- On "refuses to choose", the terminal card prints the real two-line error (`could not determine which binary to run…`, `available binaries: my-project, second`), and `--bin second` types itself onto the command.
- End state: the tree, the tray of three, and the corrected command.

## S2. The rules on one card (~1.4 min) *[pp. 116–117]*

**S2.1: Five rules**
- The rules for modules, in short:
  1. **Start from the crate root** (`src/lib.rs` or `src/main.rs`).
  2. **Declare modules there:** `mod garden;` makes the compiler look inline in braces, then in `src/garden.rs`, then in `src/garden/mod.rs`.
  3. **Declare submodules** in other files: `mod vegetables;` in `src/garden.rs` is looked for in `src/garden/vegetables.rs` or `src/garden/vegetables/mod.rs`.
  4. **Paths:** an item is reached by its path, such as `crate::garden::vegetables::Asparagus`, as far as privacy allows.
  5. **Private vs public, and `use`:** code is private to its parents unless marked `pub`, and `use` makes a shortcut to a path.
- *On screen:* a reference card with the five rules.

*Animation, slide S2-1*
- A reference card slides in with a fine ruled grid behind it (**`gridlines`**, this video's one use, meaning "the rules, laid out to look up"). The grid fades up from the card's centre outward.
- Each rule writes itself into its own grid row as it is named. The file names in rules 2 and 3 appear as three small candidates, braces, `garden.rs` and `garden/mod.rs`, in the order the compiler tries them.
- End state: five filled rows, with the grid faint behind. The card shrinks to the top-left corner and stays as a reference for S2-2.

**S2.2: A small backyard**
- A binary crate, `backyard`:
  - `src/main.rs` says `use crate::garden::vegetables::Asparagus;` and `pub mod garden;`, then prints a plant;
  - `src/garden.rs` says only `pub mod vegetables;`;
  - `src/garden/vegetables.rs` defines `#[derive(Debug)] pub struct Asparagus {}`.
- It runs and prints `I'm growing Asparagus!`.
- *On screen:* the file tree, the three files and the real run.

*Animation, slide S2-2*
- The `backyard` file tree draws from the top. The three code cards stack beside it.
- On "pub mod garden", that line glows in `main.rs`, and the matching `garden.rs` node in the tree lights in the same colour. On "pub mod vegetables", the same happens for `garden/vegetables.rs`. Each declaration lights the file the compiler will open.
- On "prints", the terminal card runs `cargo run`; the real output ends with `I'm growing Asparagus!`.
- End state: tree and cards with matching highlights, and the output line.

## S3. Modules make a tree (~1.5 min) *[pp. 117–119]*

**S3.1: A restaurant, in modules**
- A library crate for a restaurant, `cargo new restaurant --lib`. Function bodies are left empty, because the shape is the point.
- A restaurant has a **front of house** (hosts seat customers, servers take orders and payment) and a **back of house** (the kitchen and the office). In code, `mod front_of_house` contains `mod hosting` (`add_to_waitlist`, `seat_at_table`) and `mod serving` (`take_order`, `serve_order`, `take_payment`).
- Modules group related definitions and name the reason they belong together, so readers find code by its group, and new code has an obvious place.
- *On screen:* the code card of the nested modules.

*Animation, slide S3-1*
- A cutlery tray, seen from above, *illustration*, slides in beside the code card. It has one large compartment, front_of_house, divided into two smaller ones, hosting and serving.
- As each `mod` line types on the code card, its compartment's label lights. As each `fn` line types, a utensil-shaped tag with the function's name drops into the matching compartment: two in hosting, three in serving.
- End state: code card on the left, a sorted tray on the right, each function in its place. Grouping is the point.

**S3.2: The module tree**
- `src/lib.rs` and `src/main.rs` are called crate roots because their contents form a module named `crate` at the root of the **module tree**.
- In the restaurant's tree, `hosting` and `serving` are **siblings**, children of `front_of_house`, which is the **parent**. The whole tree hangs from the implicit `crate`.
- The tree is like a filesystem's directory tree, and the next question is the same: how do you name something in it?
- *On screen:* the module tree, exactly as the source draws it; then the directory-style comparison.

*Animation, slide S3-2*
- The tray from S3-1 lifts and rotates out of view, and its compartments re-form as **the module tree** (the series element, introduced here): `crate` at the left, `front_of_house`, then `hosting` and `serving`, with the five functions as leaves. Every module node draws dim, because all of it is private so far.
- On "siblings", hosting and serving pulse together. On "parent", the edge to front_of_house brightens.
- On "directory tree", a faint copy of the tree slides below it as an indented listing, `/front_of_house/hosting/add_to_waitlist`.
- End state: the module tree and its directory-style shadow. The tree stays for S4.

## S4. Paths (~2 min) *[pp. 119–121]*

**S4.1: Absolute and relative**
- A **path** names an item by walking the tree. An **absolute path** starts at the crate root with the literal `crate`, or with a crate's name for an external crate. A **relative path** starts from the current module, with `self`, `super` or a name in that module. The parts are joined with `::`.
- From a new `pub fn eat_at_restaurant` in the crate root: absolute, `crate::front_of_house::hosting::add_to_waitlist();`, and relative, `front_of_house::hosting::add_to_waitlist();`. These are like `/front_of_house/hosting/add_to_waitlist` and `front_of_house/hosting/add_to_waitlist` in a shell.
- *On screen:* the code card with both calls; the tree beside it.

*Animation, slide S4-1*
- Over the module tree, on "absolute", the camera rushes in from the `crate` node along the edges to `add_to_waitlist`, with a short streak of motion (**`zoomBlur`**, this video's one use: a path is a journey from a fixed start). The segments `crate`, `::front_of_house`, `::hosting`, `::add_to_waitlist` type themselves at each node.
- The camera eases back out. On "relative", a second route draws in a different colour, starting beside `eat_at_restaurant`, at the same level as `front_of_house`, and runs to the same leaf without touching `crate`.
- End state: two coloured routes ending at one leaf, with both lines of code under the tree.

**S4.2: Which to choose: pause**
- Which you choose depends on whether the code and its callers are likely to move together or apart. The general preference is **absolute** paths, because definitions and calls tend to move independently.
- Pause: if `eat_at_restaurant` moves alone into a new module `dining`, which call breaks?
- *Pause, 4 s.* Answer: the relative one, because its starting point moved. If `front_of_house` and `eat_at_restaurant` moved together into `customer_experience`, the absolute one would break instead.
- *On screen:* the two calls; the question.

*Animation, slide S4-2*
- The question card and the two calls appear; the ring counts down, and nothing else moves.
- After the ring, `eat_at_restaurant`'s node is dragged under a new node, `dining`. Both routes re-check segment by segment: the absolute route still connects (green); the relative route's first segment, `front_of_house`, turns red, because there is no `front_of_house` in `dining`.
- Then the move is undone, and front_of_house and eat_at_restaurant slide together into `customer_experience`. This time the absolute route's first segment reddens and the relative one holds.
- End state: the original tree, with the rule "absolute by default" written under it.

**S4.3: The paths are right, and it still won't compile**
- Building this gives two errors, one per path: `error[E0603]: module `hosting` is private`.
- The paths are correct, but `hosting` is private, and Rust won't let `eat_at_restaurant` reach into it.
- *On screen:* the compiler message card with the first error, exactly as printed today.

*Animation, slide S4-3*
- The terminal card runs `cargo build`, and the compiler message card unfolds. The carets `^^^^^^^` draw under `hosting`, and the dashed line labelled "function `add_to_waitlist` is not publicly re-exported" draws under `add_to_waitlist`.
- On "private", slatted blinds roll down over the `hosting` node in the module tree, closing slat by slat (**`venetianBlinds`**, this video's one use: privacy shutting a module from view).
- End state: the error card, and a tree with closed blinds over `hosting`; the paths' routes stop at the blinds.

## S5. Opening up with `pub` (~2.3 min) *[pp. 121–123]*

**S5.1: Children see up, parents can't see down**
- In Rust every item (function, method, struct, enum, module and constant) is **private to its parent modules by default**. To hide something, put it in a module.
- A child module can use anything in its ancestors; a parent can't use the private items inside its children. Children wrap and hide their own details, but they can see the context they're defined in.
- In restaurant terms, what happens in the back office is private to customers, but the office managers can see the whole restaurant they run.
- *On screen:* the rule as two arrows on the tree.

*Animation, slide S5-1*
- On the module tree, three green arrows run upward from `hosting` to `front_of_house` and on to `crate`: on "child module can use", each lands with a check.
- On "a parent can't", a red arrow runs from `crate` down toward `hosting` and stops short at the node's edge, with a small "private" tag where it stops.
- On "back office", two small inset figures appear, *illustration*: a manager's eye inside the office sees out, and a customer outside sees a blank wall.
- End state: green up, red stopped down, and the rule beneath: private to parents, visible to children.

**S5.2: Open the module: pause**
- Make it `pub mod hosting`. Will it compile now?
- *Pause, 4 s.* Answer: no. Today's compiler gives `error[E0603]: function `add_to_waitlist` is private`, once per path. `pub` on a module lets its ancestors refer to the module, not to what's inside it. A module is a container: opening the container doesn't open its contents.
- *On screen:* the code card with `pub mod hosting`; after the ring, the real error card.

*Animation, slide S5-2*
- The code card shows `pub mod hosting` with `pub` freshly highlighted; in the tree, the blinds over hosting lift. The question appears; the ring counts down; nothing else moves.
- After the ring, the error card prints, with the caret under `add_to_waitlist` and its label "private function". In the tree, the open hosting node shows its leaf `add_to_waitlist` still dim, with a small "private" tag beside it.
- End state: an open module with a closed item inside: two separate doors.

**S5.3: Open the function too**
- Add `pub` to `fn add_to_waitlist`, and it compiles. Walk the absolute path:
  - `crate` is the root;
  - `front_of_house` isn't public, but it is a sibling of `eat_at_restaurant`, in the same module, so it can be named;
  - `hosting` is `pub`, and its parent is reachable;
  - `add_to_waitlist` is `pub`, and its parent is reachable.
- The relative path is the same, except that it starts at `front_of_house`.
- *On screen:* the code card with both `pub`s; the real `Finished` line.

*Animation, slide S5-3*
- The second `pub` lands on `fn add_to_waitlist`; the terminal card prints `Compiling restaurant v0.1.0 (file:///projects/restaurant)` and `Finished `dev` profile [unoptimized + debuginfo] target(s)`.
- Then the absolute path is typed under the tree and checked one segment at a time. Each segment turns green as the narration gives its reason, and the reason appears in small type beneath it: root · sibling · `pub` · `pub`.
- On "the relative path is the same", the relative path appears under it and inherits the last three green segments at once.
- End state: two fully green paths with their reasons, and a tree with `hosting` and its leaf bright.

**S5.4: A public API, and a binary that uses it**
- If others will use your library, its public items are its **public API**: a contract with its users about how they can use it.
- A common pattern: a package with both `src/lib.rs` and `src/main.rs` keeps the module tree in the library, and gives the binary just enough code to start the program. The binary then uses the library like any outside crate would, through its name (`my_project::…`) and only its public items. You are the library's author and its first client.
- *On screen:* the library and binary, with the call from `main.rs`.

*Animation, slide S5-4*
- The library crate appears as a round platter seen from above, *illustration*: private items in the middle, dim; `pub` items arranged around the rim, bright.
- On "the binary uses the library", a `main.rs` card slides up from below and draws arrows to the platter. Every arrow lands on the rim; one aimed at a central item stops at the rim's edge and fades.
- On "like any outside crate", the binary's call types: `my_project::hello()`, *for example* (the hyphen in `my-project` becomes an underscore in code). The real run prints `hello from the library`.
- End state: platter with a bright rim and the binary's arrows on it.

## S6. `super`, structs and enums (~2.4 min) *[pp. 122–125]*

**S6.1: Up one level with `super`**
- A relative path can start in the parent module with `super`, like `..` in a filesystem path.
- A chef fixes an incorrect order and brings it out personally: `fix_incorrect_order`, in `mod back_of_house`, calls `cook_order()` from its own module, then `super::deliver_order()` in the parent, the crate root.
- `super` keeps working if `back_of_house` and `deliver_order` move together, which is likely.
- *On screen:* the code card with `super::deliver_order()` highlighted.

*Animation, slide S6-1*
- A cross-section of a two-level restaurant, *illustration*: the crate root's floor above, `back_of_house`'s kitchen below, joined by a dumbwaiter shaft.
- On "cook_order", a plate moves along the kitchen floor within its own level. On "super", the plate rides the dumbwaiter up one level and arrives beside `deliver_order` on the upper floor. The code card's `super::` glows as it rises.
- On "move together", the whole two-level block slides sideways as one, and the shaft goes with it, still connecting the same two floors.
- End state: the plate delivered upstairs, `super::deliver_order()` highlighted.

**S6.2: Public struct, private fields**
- `pub struct` makes the struct public but leaves each field private, to be opened one by one.
- `back_of_house::Breakfast` has `pub toast: String` and a private `seasonal_fruit: String`. The customer chooses the toast; the chef chooses the fruit, from what's in season.
- In `eat_at_restaurant`, `Breakfast::summer("Rye")` makes one. Then `meal.toast = String::from("Wheat")` works, and so does printing `I'd like {} toast please`. But uncommenting `meal.seasonal_fruit = String::from("blueberries");` gives `error[E0616]: field `seasonal_fruit` of struct `Breakfast` is private`.
- *On screen:* the struct code card; the error card for the fruit line.

*Animation, slide S6-2*
- A breakfast plate, *illustration*, sits on the module boundary drawn as a counter edge: a slice of toast labelled `toast` and, beside it, a domed cloche labelled `seasonal_fruit`.
- On "pub toast", the toast lights and throws a long shadow out across the boundary into the caller's side (**`longShadows`**, this video's one use: a public field is visible beyond its module). The cloche casts nothing, and stays shut.
- On "Wheat", the toast's label changes from "Rye" to "Wheat". On "blueberries", a hand icon reaches for the cloche and stops, as the E0616 card prints with its caret under `seasonal_fruit`.
- End state: toast changed and visible, cloche still closed, error card beside.

**S6.3: Can the customer plate it? Pause**
- Can code outside `back_of_house` build a `Breakfast` with a struct literal?
- *Pause, 4 s.* Answer: no: `error[E0451]: field `seasonal_fruit` of struct `Breakfast` is private`. Because one field is private, only code inside the module can build the struct, which is why it needs a public associated function such as `summer`.
- *On screen:* the literal; after the ring, the real E0451 card; then `summer`.

*Animation, slide S6-3*
- The struct-literal code appears with the question; the ring counts down; nothing else moves.
- After the ring, the E0451 card prints, with the caret under `seasonal_fruit` and the label "in this type" under `back_of_house::Breakfast`.
- On "summer", the literal fades and `Breakfast::summer("Rye")` replaces it. The constructor's own body, inside the module, fills `seasonal_fruit: String::from("peaches")` behind the cloche.
- End state: the constructor call, and the plate from S6-2 now with its fruit under the dome.

**S6.4: Public enum, public variants**
- An enum is the opposite: `pub enum Appetizer { Soup, Salad }` makes every variant public. Enums aren't much use unless their variants are, so variants are public by default; structs are often useful with private fields, so fields follow the general rule.
- Building `order1` and `order2` compiles, with only today's warnings for the unused variables.
- *On screen:* the enum code card; a struct beside it for contrast.

*Animation, slide S6-4*
- Two panels side by side. On the left, `Breakfast`'s two fields are set as tiles in a checkered board (**`checkerboard`**, this video's one use, meaning "chosen square by square"); one square is lit (`toast`) and one is dark (`seasonal_fruit`).
- On "every variant public", the right panel shows `pub enum Appetizer`, and a single `pub` lights both `Soup` and `Salad` at once, with no board and no per-square choice.
- On "today's warnings", the real warning lines for `order1` and `order2` appear in gold at the bottom.
- End state: a struct opened tile by tile, an enum opened in one stroke.

## S7. Close (~0.4 min) *[p. 131]*

**S7.1: Private by default**
- A package holds crates. A crate is a tree of modules. A path walks the tree, from `crate` or from where you stand. Nothing in it is public until you say `pub`: a module, then each item, and for structs each field.
- End line: "Modules make a tree, paths walk it, and nothing is public until you say pub."
- *On screen:* the module tree, fully opened; the end line.

*Animation, slide S7-1*
- A callback to S0-2's lazy susan: the turntable returns and turns once, with each card now showing one icon from the video:
  - the paper manifest (package);
  - the crate box (crate);
  - the module tree (module);
  - the green route (path).
- On "nothing is public until you say pub", the module tree's nodes switch on one by one wherever there is a `pub`, and the rest stay dim.
- End state: the end line under a partly lit tree.

---

# PART 2 · *Short Names, Same Tree* (~10 min)

## S0. Cold open and recap (~1 min) *[pp. 124, 118]*

**S0.1: The same path, again and again**
- Calling `crate::front_of_house::hosting::add_to_waitlist()` every time means writing the whole path every time.
- Recap: a crate's modules form a tree rooted at `crate`. A path walks it, absolute from `crate` or relative from where you are. Every item is private to its parents unless it's marked `pub`.
- *On screen:* the call written four times; then the module tree.

*Animation, slide S0-1*
- A code card shows `crate::front_of_house::hosting::add_to_waitlist();` typed four times on four lines. The shared prefix `crate::front_of_house::hosting::` glows amber on each line, so the repetition is visible as a column of identical colour.
- On "recap", the four lines clear, and **the module tree** (the series element) draws: `crate`, `front_of_house`, `hosting` and `add_to_waitlist`, with `hosting` and the function bright (public) and `front_of_house` dim.
- End state: the tree, ready for shortcuts.

**S0.2: Title**
- Title "Short Names, Same Tree"; subtitle "`use`, re-exports and files".
- *On screen:* the title over the tree.

*Animation, slide S0-2*
- The title fades in above the tree. Beneath it, three small labels appear in sequence: `use`, `pub use`, files. Each points with a hairline to where it will act on the tree: a shortcut beside `crate`, a sign at the root, and the node boxes.
- End state: the title and three pointers. Nothing else moves.

## S1. `use` makes a shortcut (~3 min) *[pp. 124–126]*

**S1.1: A shortcut, like a symbolic link**
- `use crate::front_of_house::hosting;` in the crate root makes `hosting` a valid name there, as though `hosting` were defined in the root. `eat_at_restaurant` can now call `hosting::add_to_waitlist();`.
- It's like a symbolic link in a filesystem. And paths brought in with `use` are still privacy-checked, like any other path.
- *On screen:* the code card with the `use`; a filesystem link beside it.

*Animation, slide S1-1*
- The code card types the `use` line. Beside it, a terminal-style listing appears, *illustration*: `ls -l` of the crate root shows a new entry, `hosting -> front_of_house/hosting`, its arrow drawing from the short name to the long target.
- On "call hosting::add_to_waitlist", the call in `eat_at_restaurant` types in its short form, and a thin line runs from its `hosting::` back to the link entry.
- On "privacy-checked", a small check runs along the link's target path, segment by segment, and passes.
- End state: the link listing and the short call, connected.

**S1.2: Only in its own scope: pause**
- `use` makes the shortcut only in the scope where it is written. Move `eat_at_restaurant` into a child module, `mod customer`, and leave the `use` in the root.
- Pause: does `hosting::add_to_waitlist()` still compile?
- *Pause, 4 s.* Answer: no. Today's message is `error[E0433]: cannot find module or crate `hosting` in this scope`, with `use of unresolved module or unlinked crate `hosting`` under it. There is also a warning: `unused import: `crate::front_of_house::hosting``.
- The fix: move the `use` into `customer`, or call `super::hosting::add_to_waitlist()`. Both compile.
- *On screen:* the code; after the ring, the real error and warning cards; then the two fixes.

*Animation, slide S1-2*
- The crate root is drawn as a large rounded region with the `use` line pinned inside it. A smaller region, `mod customer`, sits inside that, holding `eat_at_restaurant`. The `use`'s reach is shaded softly across the root region only, stopping at customer's border.
- The question appears and the ring counts down; nothing moves.
- After the ring, a probe line from `hosting::` inside `customer` looks around its own region, finds nothing, and the E0433 card prints with its caret under `hosting`. Then the gold warning card prints under the `use` line, which sits unused.
- On the fixes, first the `use` line slides into the customer region, and the shading follows it. Then it slides back, and the call becomes `super::hosting::add_to_waitlist()`, with its probe going up one level and connecting.
- End state: both fixes shown, the second one active.

**S1.3: The idiomatic shortcut**
- `use crate::front_of_house::hosting::add_to_waitlist;` followed by a bare `add_to_waitlist();` also works, but isn't idiomatic. Bringing in the **parent module** and calling `hosting::add_to_waitlist()` shows that the function isn't defined locally, and still saves typing.
- For structs, enums and other items, the idiom is the **full path**: `use std::collections::HashMap;` then `HashMap::new()`. There's no deep reason; it's the convention people have settled on.
- *On screen:* the two styles side by side; the `HashMap` example.

*Animation, slide S1-3*
- Two calls sit side by side. Over `hosting::add_to_waitlist()`, a small provenance tag reads "from hosting". Over the bare `add_to_waitlist()`, the same tag position shows only a faint question mark: where is it defined?
- On "for structs", the `HashMap` card appears with `use std::collections::HashMap;`, `let mut map = HashMap::new();` and `map.insert(1, 2);`. `HashMap` gets a teal type colour and no tag is needed: a type name is read as a type.
- On "convention", a small "idiom, not a rule" label settles under both.
- End state: parent-module style for functions, full path for types.

**S1.4: Two `Result`s: pause**
- Rust won't let two items with the same name into one scope.
- Pause: `use std::fmt::Result;` and `use std::io::Result;` in the same file?
- *Pause, 4 s.* Answer: `error[E0252]: the name `Result` is defined multiple times`. Today's compiler even suggests the fix: `use std::io::Result as OtherResult;`.
- Two idiomatic solutions:
  - keep the parent modules, `use std::fmt;` and `use std::io;`, then write `fmt::Result` and `io::Result<()>`;
  - or rename one with **`as`**: `use std::io::Result as IoResult;`.
- *On screen:* the two `use` lines; after the ring, the real E0252 card; then both solutions, compiling.

*Animation, slide S1-4*
- Two type cards, both labelled `Result`, one stamped `std::fmt` and one stamped `std::io` in small type, sit beside the two `use` lines. The question appears; the ring counts down; nothing moves.
- After the ring, both cards slide toward a single slot labelled `Result` in the scope. The second jams against the first and stops, and the E0252 card prints, with its "previous import" label on line 1 and "reimported here" on line 2.
- On "keep the parent modules", the cards back out and re-enter with their parents' names on their labels: `fmt::Result` and `io::Result`. On "as", the second card's label is re-typed letter by letter as `IoResult`, and both fit.
- End state: two solutions side by side, each with a green check.

## S2. Re-exporting with `pub use` (~1.4 min) *[pp. 126–127]*

**S2.1: A public shortcut**
- A name brought in with `use` is private to the scope it's brought into. `pub use` makes it public there as well: a **re-export**.
- With `pub use crate::front_of_house::hosting;` in the crate root, outside code can call `restaurant::hosting::add_to_waitlist()`. Without it, outside code would need `restaurant::front_of_house::hosting::add_to_waitlist()`, and `front_of_house` would have to be `pub` too. Today's compiler, building a binary in the same package, says `error[E0603]: module `front_of_house` is private`.
- *On screen:* the code card; the outside call, compiling; the long call and its error.

*Animation, slide S2-1*
- The restaurant is drawn as a building front with a large shop window, *illustration*. Behind the glass, the internal module tree is visible, but slightly out of reach.
- On "pub use", the window's contents slide sideways and reposition (**`uvTranslate`**, this video's one use: the same items shown in a new place). `hosting` comes to rest right at the front of the window, under a sign, `restaurant::hosting`.
- On "outside code", a `main.rs` card types `restaurant::hosting::add_to_waitlist();`, and the real `cargo run` output ends `seated`. On "without it", the long path tries the side door and the E0603 card for `front_of_house` prints.
- End state: the shop window, `hosting` at the front, the short path working.

**S2.2: Two ways to see one restaurant**
- Re-exporting helps when your code's internal structure differs from how callers think about the domain. Restaurant staff think in front of house and back of house; customers don't. With `pub use`, you can write one structure and expose another, so the library suits both its authors and its callers.
- *On screen:* two views of the same items.

*Animation, slide S2-2*
- Two panels show the same five item tiles. On the left, "staff's view", they sit grouped under front_of_house and back_of_house. On the right, "customer's view", the same tiles sit flat under the crate's name, *illustration*.
- On "write one structure and expose another", each tile flies from the left panel to its place on the right, leaving a faint ghost behind, because the item didn't move; only its public name did.
- End state: the two views side by side, with ghosts on the left.

## S3. External packages, and `std` (~1.3 min) *[pp. 127–128]*

**S3.1: From crates.io**
- To use an external package, list it in `Cargo.toml`, for example `rand = "0.8.5"`, and Cargo downloads it and its dependencies from crates.io. Then `use rand::Rng;` and `rand::thread_rng().gen_range(1..=100)` work, starting from the crate's name.
- Today, that line builds against rand **0.8.8**, the newest compatible version, so *yours will differ*.
- *On screen:* the `Cargo.toml` line; the code; the real build lines.

*Animation, slide S3-1*
- A dependency line types into a `Cargo.toml` card: `rand = "0.8.5"`. A sack of coarse cloth, labelled `rand` and stencilled "crates.io", drops onto the package's doorstep (**`burlap`**, this video's one use: a package delivered from outside).
- On "and its dependencies", two smaller sacks, `rand_chacha` and its friends, slump beside it. The terminal card prints the real lines `Compiling rand_chacha v0.3.1`, `Compiling rand v0.8.8`, with a *yours will differ* tag on the versions.
- On "use rand::Rng", the sack opens and `Rng` steps out into the code card's `use` line.
- End state: an opened sack, the `use` line, and the build output.

**S3.2: `std` is a crate too**
- The standard library, `std`, is also a crate outside your package. It ships with Rust, so it needs no `Cargo.toml` line, but you still bring its items in with `use`: `use std::collections::HashMap;` is an absolute path starting with the crate name `std`.
- *On screen:* the `use` line, with `std` marked as a crate name.

*Animation, slide S3-2*
- Beside the doorstep from S3-1, a shelf is already built into the package, labelled `std`, with `collections`, `io` and `fmt` visible on it: no sack, no delivery.
- On "absolute path", the `use std::collections::HashMap;` line types. Its first segment, `std`, is underlined in the crate-name colour, the same way `rand` was underlined in S3-1.
- End state: one delivered crate and one built-in crate, both named by the first segment of their paths.

## S4. Shorter `use` lists (~1.3 min) *[pp. 128–129]*

**S4.1: Nested paths**
- Several items with a common prefix can share one `use`: `use std::cmp::Ordering;` and `use std::io;` become `use std::{cmp::Ordering, io};`.
- *On screen:* two lines merging into one.

*Animation, slide S4-1*
- The two `use` lines sit stacked. Fine guide lines (**`lines`**, this video's one use: a shared prefix) run horizontally through the common `std::` on both rows and draw them together.
- On "share one use", the two `std::` prefixes slide into each other, and the differing tails, `cmp::Ordering` and `io`, fold into a pair of braces after a single `std::`.
- End state: one line, `use std::{cmp::Ordering, io};`, with the guide lines fading.

**S4.2: `self` in a nested path**
- When one path is the prefix of another, `use std::io;` and `use std::io::Write;`, merge them with `self`: `use std::io::{self, Write};` brings in both `std::io` and `std::io::Write`.
- *On screen:* the two lines and the merged one.

*Animation, slide S4-2*
- The two lines merge as in S4-1, but now the shorter path has nothing left after the prefix. On "self", a small token, `self`, appears where its empty tail would be, and slots into the braces first: `{self, Write}`.
- Two thin lines then run from `self` to `io` and from `Write` to `io::Write`, showing the two names this line brings in.
- End state: `use std::io::{self, Write};` with its two names annotated.

**S4.3: The glob: everything, carefully**
- `use std::collections::*;` brings **every public item** in `std::collections` into scope.
- Be careful. It becomes hard to tell which names are in scope and where a name came from, and if the dependency adds a name that clashes with one of yours, an upgrade can break your build.
- The glob is common in tests, to bring everything under test into a `tests` module, and in the prelude pattern.
- *On screen:* the glob line; a compiling example using `HashMap` and `HashSet` (output `1 2`, *for example*).

*Animation, slide S4-3*
- On `*`, the scope panel bulges outward as `HashMap`, `HashSet`, `BTreeMap`, `VecDeque`, `BinaryHeap`, … pour in (**`barrelDistortion`**, this video's one use: a scope swollen past easy reading). The names crowd the edges, distorted.
- On "where a name came from", one name in the crowd, `HashSet`, is circled, and its origin label is missing.
- On "in tests", the bulge eases back to a flat panel labelled `mod tests`, where the glob is at home.
- End state: a flat tests panel, and a warning icon on the bulged panel behind it.

## S5. Modules in their own files (~1.8 min) *[pp. 129–131]*

**S5.1: Move the body out**
- When a module grows, move its body into its own file. In `src/lib.rs`, leave only `mod front_of_house;`, and put what was inside the braces into `src/front_of_house.rs`. The compiler looks there because it met the declaration.
- Declare each file **once** in the module tree; everything else refers to it by path. `mod` is not an "include": it declares where a module sits in the tree.
- Until `src/front_of_house.rs` exists, today's compiler says `error[E0583]: file not found for module `front_of_house``, and suggests both possible file names.
- *On screen:* `src/lib.rs` before and after; the new file; the E0583 card.

*Animation, slide S5-1*
- **The module tree** stays fixed at the top. Beneath it, the `src/lib.rs` code card holds `mod front_of_house { … }`. On "move its body out", the braced body lifts off the card and drops into a new file card, `src/front_of_house.rs`, leaving `mod front_of_house;` behind.
- The module tree doesn't move at all; only the file cards under it rearrange.
- On "not an include", a ghost line, `#include "front_of_house.rs"`, *for example* (what other languages do), appears and is struck through.
- Then the new file card is briefly removed, and the E0583 card prints with its two suggestions. The card returns.
- End state: two file cards and the unchanged tree.

**S5.2: A child module's file: pause**
- `hosting` is a child of `front_of_house`, so `src/front_of_house.rs` keeps only `pub mod hosting;`.
- Pause: which file does the compiler open for `hosting`?
- *Pause, 4 s.* Answer: `src/front_of_house/hosting.rs`, in a folder named after its parent, or the older `src/front_of_house/hosting/mod.rs`. Put it at `src/hosting.rs` and today's compiler says `error[E0583]: file not found for module `hosting``, suggesting exactly those two paths.
- The calls in `eat_at_restaurant`, and the `pub use` line, don't change: the tree is the same.
- *On screen:* the file tree; after the ring, the correct folder and the error for the wrong place.

*Animation, slide S5-2*
- The file tree shows `src/lib.rs`, `src/front_of_house.rs` and an empty `src/front_of_house/` folder, with `pub mod hosting;` highlighted. The question appears; the ring counts down; nothing moves.
- After the ring, `hosting.rs` drops into `src/front_of_house/` and clicks into place. A thin line connects it to the `hosting` node in the module tree above.
- Then a second `hosting.rs` drops into `src/` directly. It has no line to the tree, and the E0583 card prints beside it; it lifts away again.
- End state: the folder matching the tree, and `eat_at_restaurant` unchanged.

**S5.3: The older `mod.rs` style**
- Rust also accepts an older layout: `src/front_of_house/mod.rs` and `src/front_of_house/hosting/mod.rs`. Mixing styles across different modules is allowed but confusing. Using both styles for the *same* module is an error: today, `error[E0761]: file for module `hosting` found at both "src/front_of_house/hosting.rs" and "src/front_of_house/hosting/mod.rs"`.
- Its downside: a project fills with files all named `mod.rs`, and several open at once in an editor are hard to tell apart.
- *On screen:* the two layouts; the E0761 card; a row of editor tabs.

*Animation, slide S5-3*
- Two layouts appear side by side, the newer named files and the older `mod.rs` files. On "same module", both `hosting.rs` and `hosting/mod.rs` appear at once, and the E0761 card prints with its `help: delete or rename one of them`.
- On "hard to tell apart", a row of editor tabs, *illustration*, fills with `mod.rs`, `mod.rs`, `mod.rs`, `mod.rs`, and they coarsen into blocks from left to right (**`linearProgressivePixelate`**, this video's one use: identical names blurring into each other).
- End state: the named layout with a check; the pixelated row of tabs.

## S6. Close (~0.4 min) *[p. 131]*

**S6.1: Short names, same tree**
- `use` makes a shortcut in one scope, and `pub use` makes a public one. External crates come in through `Cargo.toml` and `use`, and `std` is already there. Nested paths and globs shorten the list. Files follow the tree, and the tree is the same however the files are arranged.
- End line: "use is a local shortcut, pub use is a public one, and files follow the tree."
- *On screen:* the module tree, with each mechanism shown on it; the end line.

*Animation, slide S6-1*
- **The module tree** (callback to S0-1) holds still while small markers settle onto it, one per phrase:
  - a link arrow beside the root (`use`);
  - the shop-window sign at the root (`pub use`), as a callback to S2-1;
  - a cloth tag beside `rand` (external crates);
  - a file icon under each module (files).
- End state: the annotated tree, unchanged in shape, and the end line beneath it.

---

## Storyboard notes, Part 1 · *Private by Default* (2026-12-11)

**The storyboard** is `part1/storyboard/index.html`:
- 22 scenes in 8 chapters, with 156 stills: one per narration cue plus each scene's end state. The stills are frames of the video itself.
- Thumbnail: `part1/storyboard/thumbnail.png`.
- The Remotion project is `part1/video/`, built from the *Model, Test, Prove* kit, with node_modules cloned (APFS).
- No audio, no MP4, no commits.

**Length.** 8,502 narrated characters.
- The script-based estimate is 11:22, at 14.3 characters a second.
- At the real eleven_v4 rate of about 13.7 characters a second, the narration is about 10:20, and the video about 11:20 with the three countdowns, five chapter cards and scene gaps. That is in line with the outline's ~11.5 min.
- Nothing in the outline was dropped.

**Narration.** Written as data in `video/src/script/p1.mjs` and `p2.mjs`, with `{cue}` marks and `<gap 4>` at the three pauses (S0402, S0502, S0603).
- **Spoken forms** (Appendix B) are written straight into the narration; the list is in a comment in `script.mjs`. `::` paths are read as segments ("crate, front of house, hosting, add to waitlist"); there's also "rust-C", "cargo dot toml", "source main dot R-S", "dash dash lib", and error codes digit by digit ("E zero six oh three").
- **Captions:** `tools/meta.mjs` maps the spoken forms back to code in the captions (`crate::front_of_house::hosting::add_to_waitlist`, `src/main.rs`, `--lib`, `E0603`, …); the *Model, Test, Prove* caption table was replaced.

**Every value is real.** `video/src/code.ts` is generated from `check/cases/*` (cargo/rustc 1.98.1):
- the listings (Listings 7-1, 7-3, 7-5, 7-7, 7-8, 7-9, 7-10, the backyard files, the two-binary package);
- every terminal and compiler text: the backyard run, the `cargo run` "could not determine which binary" error, the first E0603 block of each failing build, the `Finished` build, E0616, E0451, and the two unused-variable warnings.

The comments are lowercase as on the page (`// absolute path`); the line numbers in the messages are unchanged by that.

Checked again today, in `scratchpad rpl67/check/ch7p1`:
- `cargo new my-project` prints `Creating binary (application) …` and the `note:` line;
- the two-binary package builds `my-project`, `second` and `libmy_project.rlib`;
- `cargo run --bin my-project` prints `hello from the library`;
- `--bin second` prints `second binary`.

The `cargo run --bin my-project` terminal in S0504 shows cargo's real status lines before the output.

**Shared pieces.**
- `rustkit.tsx` and `palette.ts` are the chapter 6 Part 1 copies from scratchpad `rpl67/shared/`, unchanged.
- `kit.tsx` matches the shared one (Rust palette).
- `chrome.tsx` matches too, with one change: the chapter bumper no longer prints the word "Chapter", because the Rust videos never say "chapter" on screen. Part 2 should do the same.
- **This series' own recurring element,** the module tree, is `video/src/moduletree.tsx`. It is copied to scratchpad `rpl67/shared/ch7-moduletree.tsx` for Part 2, and provides:
  - `treeLayout`;
  - `ModuleTree`, with privacy state per node (dim, dashed and padlocked while private; bright, solid and unlocked once `pub`, from a cue), pulses, lit edges, routes that draw segment by segment and can turn red from a segment on, and tags;
  - `Lock`;
  - `RESTAURANT`.
- **Other helpers** are in `video/src/ch7.tsx`: `Fx`, `Illus`, `Lab`, `Pop`, `FileTree`, `Susan` (the lazy susan) and `FileIcon`.

**Heavy effects, each once:**

| Effect | Scene | What it shows |
|---|---|---|
| `paper` | S0103 | the `Cargo.toml` sheet. The effect makes only the texture; the real text is laid on top, tagged "texture: illustration" |
| `gridlines` | S0201 | the rules card's ruled grid, fading up behind the rows |
| `zoomBlur` | S0401 | the camera's rush along the absolute route. Its blur peaks mid-move, centred on `add_to_waitlist` |
| `venetianBlinds` | S0403 | slats closing over `hosting`, in a horizontal direction with 7 slats |
| `longShadows` | S0602 | the toast's shadow falling across the module boundary; the cloche casts none |
| `checkerboard` | S0604 | `Breakfast`'s board. The effect makes the board; the two field tiles sit on it |

**Changes from the per-slide animations:**
- **S0001:** the one-file program filling the card is illustrative Rust, never compiled, and tagged *illustration*. The three blocks dim their lines on "hide", with the caption "details hidden inside".
- **S0101:** `rustc main.rs` prints nothing on success, so the terminal shows only the command.
- **S0102:** the cookbook's function names (`random`, `thread_rng`, `gen_range`) are tagged *illustration*. The two projects pointing at it are labelled "project A" and "project B".
- **S0103:** the `note:` line is shown wrapped over two lines, with the URL dimmed, to fit the card.
- **S0104:**
  - The second library tile bounces off after the three build products land (on "three"), not on "at most one", because the tray must exist first.
  - The error line is shown at 18 px so it fits.
- **S0201:** the rules card shrinks at the end, but isn't carried into S0202 as a corner reference; the backyard scene needs the space.
- **S0302:** the directory listing lists all five functions' paths.
- **S0402:** the "move" is shown as three tree states (moved into `dining`, both moved into `customer_experience`, then the original), each with ✓/✗ against the two calls. A dragged node with routes re-checked is too busy at this size.
- **S0403, S0502:** only the first E0603 block is shown in full. A line notes that the same error comes again for the relative path (line 12).
- **S0502:** the blinds lifting off `hosting` are plain CSS slats, as a callback to S0403, so `venetianBlinds` stays one use.
- **S0504:**
  - The platter's rim items are a mix from the whole video (`hello`, `add_to_waitlist`, `Breakfast`, `Appetizer`, `eat_at_restaurant`), and the middle has `helper` and `seasonal_fruit`. It is tagged *illustration*.
  - The binary's call is tagged *for example*, with "my-project in the package; my_project in code".
- **S0602:**
  - The listing (Listing 7-9) is shown in full at 17 px.
  - The reaching hand is a simple SVG arm from the right edge, because emoji don't render reliably.
- **S0603:** after `summer`, the cloche turns half-transparent so the peaches show "under the dome".
- **S0701:**
  - The lazy susan's cards show short labels for their icons ("Cargo.toml, the written sheet", "the box round the crate root", "the module tree", "a route from crate to a leaf").
  - It turns to "crate", then "module" within the same sentence, then "path".
  - The closing tree is the restaurant as it ends: `hosting`, `add_to_waitlist`, `Breakfast`, `Appetizer` and `eat_at_restaurant` light one by one; `front_of_house`, `back_of_house` and `seat_at_table` stay dim.

**Errors found:** none in the outline or the source beyond Appendix A.

**Pitfalls:**
- An effect's canvas must sit inside the frame.
- Pattern effects (`gridlines`, `checkerboard`, `paper`) replace what they wrap, so put the real content on top of them, not inside.
- `TerminalCard` lines don't wrap: long cargo lines need a smaller `s`.
- The module tree spreads wide at `colW` 330–400: keep `colW` about 245–300 when a code card shares the frame.

---

## Storyboard notes, Part 2 · *Short Names, Same Tree* (2026-12-11)

**The storyboard.**
- `storyboard/index.html`: 17 scenes in 7 chapters, 98 stills (one per narration cue plus each scene's end state), all reviewed; thumbnail `storyboard/thumbnail.png`.
- The project is `video/`, built from the *Model, Test, Prove* kit (newest tooling: stills retry, caption map) with the Rust series' shared files copied unchanged from scratchpad `rpl67/shared/`: `kit.tsx`, `chrome.tsx` (series palette and background), `palette.ts`, `rustkit.tsx` (RustCard, TerminalCard, CompilerMessage) and `ch7-moduletree.tsx` (the chapter's module tree, published by Part 1; byte-identical). Aeneas-only files (GoalView, lean, motifs, code, values) were removed.
- **Length.** The estimator (14.3 characters a second) says 8:07. The narration is 5,949 characters, about 7:15 of speech at the real eleven_v4 rate (~13.7 cps), so the video should come to about **7:50** with the three countdowns, scene gaps and chapter bumpers. That is under the outline's ~10 minutes. Every point of the outline is said; the outline's longer phrasings were tightened, not dropped, and nothing was padded.

**Narration.**
- Written as data in `video/src/script/p1.mjs` (chapters 0–2) and `p2.mjs` (3–6), with `{cue}` marks and `<gap 4>` at the three pauses (S0102, S0104, S0502).
- Spoken forms (outline Appendix B) are written into the narration and listed in `script.mjs`: `::` as a short pause between segments, `std` "standard" (and "S-T-D" where the code itself is read), `io` "I-O", `cmp` "C-M-P", `Rng` "R-N-G", `IoResult` "I-O result", error codes digit by digit ("E zero four three three").
- Added beyond the outline's wording: the glob beat also names the prelude pattern (the outline's S4.3 bullet), and S0202 opens with a one-line contrast so its first sentence isn't spoken over an empty frame.
- `tools/meta.mjs` still carries *Model, Test, Prove*'s spoken-to-code caption map; replace it with this video's forms before building captions.

**Every value on screen is real cargo/rustc 1.98.1 output.**
- `video/tools/gen-out7.mjs` writes `src/out7.ts`, verbatim, from the chapter's `check/cases/*/expected.txt` and sources (r7-11, r7-12, r7-12super, r7-13, r7-15, r7-15clash, r7-16, r7-17, r7-17x, b7-14, rsplit, rsplit0, rsplitw, rboth) and from extra runs in scratchpad `rpl67/ch7p2/` (below). `src/ch7.ts` slices each compiler message block out of those outputs (`block(case, /^error\[E…\]/)`), so every error and warning card is rustc's text exactly: E0433 and its unused-import warning, E0252 (with the `as OtherResult` suggestion), E0603, both E0583s, E0761.
- **Extra programs compiled and run for this storyboard** (all with cargo 1.98.1, `--offline`):
  - the `use` line moved, unchanged, into `mod customer` (`use crate::front_of_house::hosting;` inside `customer`): compiles. The chapter's own fix case writes `use super::front_of_house::hosting;`; the scene moves the root's line as-is, so that exact variant was checked.
  - the `rand = "0.8.5"` build: today it compiles libc, zerocopy, cfg-if, getrandom, rand_core, ppv-lite86, rand_chacha 0.3.1 and **rand 0.8.8** (shown with *yours will differ*).
  - `use std::{cmp::Ordering, io};` in a program using both: prints `Less`.
  - `use std::io::{self, Write};` in a program writing with both: prints `hello`.
  - the glob example (`use std::collections::*;` with a HashMap and a HashSet): prints `1 2` (*for example*).
  - the in-between split (lib.rs with `mod front_of_house;`, `front_of_house.rs` still holding `pub mod hosting { … }` inline): compiles. That state is shown in S0501.
- Tagged as pictures: the `ls -l` symbolic-link listing (S0101), the shop window (S0201), the two views (S0202), the name-clash chips (S0403), the editor tabs (S0503) and the `#include` line (*for example*, S0501).

**Changes from the per-slide animations** (all small, for legibility or honesty):
- S0001: the four-call card stays until the tree draws ("first, a quick recap" in between), so the recap sentence isn't spoken over a blank frame. The relative route is drawn from `eat_at_restaurant` to `crate` in blue beside the gold absolute route.
- S0101: the outline's link from the short call back to the listing is drawn as an arrow from the call to the `use` line's `hosting`; the listing's arrow runs from the short name to its target. The privacy check is shown as two green underlines on the `use` line's segments with labels (`front_of_house` visible from the root; `hosting` is `pub`).
- S0102: the regions are drawn with the code inside them; the `use` line itself slides into `customer` for the first fix and back for the `super::` fix. The E0433 and warning cards show their first five lines (the headline, location and caret); the help lines are cut, visibly, by the card ending.
- S0103: each style is shown as its `use` line and its call; the "from hosting" tag sits over the call.
- S0104: the two type cards: the first takes the slot; the second stops against it, outlined red, and shakes; the compiler's own `as` suggestion is boxed in green in the E0252 card. The two answers are shown as the checked files with their bodies cut to `{ … }`.
- S0201: the lib card, window and outside run clear before the long path's E0603 card prints, so the 13-line message has room.
- S0301: Rng flies from the sack into the `use` line rather than "stepping out"; the small sacks are `rand_chacha` and `rand_core` (both in the real build).
- S0401: `lines` is drawn as gold stripes behind the shared `use std::` prefix (masked to a band, at 55% opacity, under the text); the merged line then replaces the two.
- S0403: the clash is shown as two chips (`your name` × `a new name, after an upgrade`, *illustration*); "from where?" is written under the panel, outside the distortion.
- S0501: the error is shown by briefly removing the new file; "declared once" and the `#include` line clear when the E0583 card prints.
- S0503: three file trees side by side (named files, older `mod.rs`, the same module twice), then the pixelated row of five `mod.rs` tabs.
- S0601: the markers are pills on and under the tree: `↪ use` beside the root, the `restaurant::hosting` sign under it, `rand`, `std` and `{…} · *` in a row below, and each module's file under its node.

**Heavy effects** (each once, as allotted): `uvTranslate` S0201 (the window's contents sliding to the front), `burlap` S0301 (the delivered sack), `lines` S0401 (the shared prefix), `barrelDistortion` S0403 (the glob swelling the scope; it eases back to flat for `mod tests`), `linearProgressivePixelate` S0503 (`mod.rs` tabs blurring into each other).

**Countdowns** (S0102, S0104, S0502): checked at mid-pause frames; each shows only the question, its setup and the ring.

**Pitfalls found.**
- `lines` with `maskToSourceAlpha` over an opaque band renders as a near-solid block above later siblings; draw it in its own low-opacity layer with `zIndex` below the text, with a real `gap`.
- `ModuleTree` with four levels at `colW` 430 runs off a 1920 frame; keep `x + 3·colW + width(add_to_waitlist)` under 1900 (here `x` 220, `colW` 370 at `s` 40).
- `burlap`'s sack labels need their font fitted to the sack width (`rand_chacha` clips otherwise).
- The kit's `tools/stills.mjs` captures cue frames only; render mid-pause frames with `tools/frame.mjs ID@fN` to check countdowns.

---

## Video notes, Part 1 · *Private by Default* (2026-12-11)

**The video.**
- `part1/out/a-place-for-everything-1.mp4`: **10:37** (637.0 s), 1080p30, voiced by Clyde on eleven_v4.
- The narration is 10:11 (610.9 s), including the three 4 s countdowns.
- 8,502 characters are spoken (8,526 billed) over about 599 s of speech, so the real rate is **about 14.2 characters a second**. That is faster than the 13.7 assumed, which is why the video is under the storyboard's ~11:20 estimate.
- It rendered once, at `--concurrency=3`, with a private temp folder (`TMPDIR`) because other renders share the machine.

**Chapters**

| Starts | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:46 | Packages and crates |
| 2:31 | The rules on one card |
| 3:42 | Modules make a tree |
| 4:50 | Paths |
| 6:20 | Opening up with pub |
| 8:16 | super, structs and enums |
| 10:10 | Close |

**STT check.** It used its own cache file, `scratchpad stt-cache-a-place-1.json`, and flagged 2 of 22 scenes:
- S0103, 0.859: the transcript writes `Cargo.toml` and `src/main.rs` for the spoken forms;
- S0402, 0.894: names are run together, e.g. "EatAtRestaurant".

Neither is a mispronunciation. The risky terms all came through as intended: "rust-C" was heard as `rustc`; "lib dot R-S" and "main dot R-S" as `lib.rs` and `main.rs`; "E zero six oh three" as `E0603`; and "pub", "super", "mod" and the double-colon paths as written. Nothing was regenerated.

**Captions.** `tools/meta.mjs` holds this video's spoken-to-code table, which replaces *Model, Test, Prove*'s. Two fixes were made after the first build:
- The absolute path is split across a cue break, so it is written `crate::` / `front_of_house::hosting::add_to_waitlist`.
- The restaurant's "front of house" and "back of house", the places in S0301, stay in words; only the module names become code.

The srt has 192 cues.

**After voicing.**
- The storyboard was re-rendered with the real timing (`storyboard/index.html` now reads 10:37 as voiced).
- All 22 end states were checked; nothing ends early, late or overlapping, and no fixes were needed.

**MP4 check.** 31 frames were taken from the rendered file and reviewed in montages:
- all 22 scene ends;
- the three countdowns, at mid-gap (S0402, S0502, S0603): each shows only the question, its code, the static tree or listing, and the ring;
- one frame partway through each heavy effect: `paper` (S0103), `gridlines` (S0201), `zoomBlur` (S0401), `venetianBlinds` (S0403), `longShadows` (S0602) and `checkerboard` (S0604).

All were correct, and nothing was re-rendered.

**Other files.**
- `part1/out/`: `chapters.txt`, `a-place-for-everything-1.srt` and `thumbnail.png`.
- `part1/deck/`:
  - `index.html`, retitled from the *Logic Plus Control* deck to "Private by Default";
  - `video.mp4`, a hard link to the render;
  - `thumb.jpg` (1280 px), `chapters.js`, `video.json` (637.03 s) and `captions.vtt`.
- `src/script.mjs`'s `SLUG` is now `a-place-for-everything-1`, so the srt matches the MP4's name.

**Pitfalls.**
- `meta.mjs` caption maps run on caption chunks, so a spoken path that crosses a chunk break needs its own rule.
- Words that are both code and plain English ("front of house") need exceptions.

---

## Video notes, Part 2 · *Short Names, Same Tree* (2026-12-11)

**The video.**
- `out/a-place-for-everything-2.mp4`: 7:40.5, 1920×1080 at 30 fps, H.264 with AAC audio. It rendered once at `--concurrency=3`, with a private temp folder.
- Narration: Clyde on eleven_v4, all 17 scenes voiced and timed from the real audio. That is 439.1 s including the three 4-second countdowns: 5,973 characters in about 427 s of speech, **about 14.0 characters a second**. That is faster than the 13.7 assumed, so the video is a little under the storyboard's ~7:50 estimate.
- `out/` also holds `chapters.txt`, `a-place-for-everything-2.srt` (143 cues) and `thumbnail.png`.
- The player page is `deck/`: `index.html` (retitled *Short Names, Same Tree*), `video.mp4` (a hard link to the render), `thumb.jpg`, `chapters.js`, `video.json` (460.5 s) and `captions.vtt`.
- The storyboard was restilled with the real timing; it now reads 7:41.

**Chapters.**

| Start | Chapter |
|---|---|
| 0:00 | Cold open |
| 0:37 | use makes a shortcut |
| 2:49 | Re-exporting with pub use |
| 3:36 | External packages, and std |
| 4:22 | Shorter use lists |
| 5:25 | Modules in their own files |
| 7:11 | Close |

**Speech-to-text check.**
- Run with this video's own cache, `stt-cache-a-place-for-everything-2.json`. Five of 17 scenes were flagged (S0104, S0301, S0401, S0402, S0502; lowest similarity 0.811). Every flag is the transcriber's spelling, not a misread:
  - digits for spelled-out numbers (0.8.5, E0252);
  - `Cargo.toml`, `crates.io`, `src/hosting.rs` and `front_of_house/hosting.rs` written as file names;
  - "cmp" and "IO" for "C-M-P" and "I-O";
  - "RNG" for "R-N-G".
- Every risky term came through as intended: use, as, pub use, rand, crates.io, standard collections HashMap, the glob, mod dot R-S. Nothing was regenerated.

**Captions.**
- `tools/meta.mjs`'s caption map was replaced with this video's spoken-to-code forms: `std::collections::HashMap`, `std::cmp::Ordering`, `std::io::Write`, `std::io::Result`, `IoResult`, `front_of_house.rs`, `lib.rs`, `mod.rs`, `Cargo.toml`, `crates.io`, `Rng`, `front_of_house`, `add_to_waitlist`, `eat_at_restaurant`, E0433, E0252, E0603, E0583, E0761, 0.8.5 and 0.8.8.
- The captioner now **never breaks a cue inside a phrase the map rewrites**. Before, "front / of house dot R-S" and "E zero five eight / three" were split across cues and couldn't be mapped. No spoken forms remain in the captions.

**After voicing.**
- I restilled with the real timing and checked every scene's end state; all were right.
- One cosmetic fix, made before the render: in S0503 the "illustration: an editor's tabs" tag overlapped the first tab, so it was moved below the row.

**MP4 check.**
- 25 frames were taken from the rendered file:
  - all 17 scene ends;
  - the three countdowns, taken mid-gap, which show only the question, its setup and the ring;
  - one mid-motion frame per heavy effect (`uvTranslate` S0201, `burlap` S0301, `lines` S0401, `barrelDistortion` S0403, `linearProgressivePixelate` S0503).
- All were correct, so no re-render was needed.

**Pitfalls.**
- When a caption map rewrites multi-word spoken forms, the chunker must not split inside them. `meta.mjs` now marks those words as no-break.
- Under load, `npx remotion ffprobe` can take over two minutes. Run it in the background.

---

## Appendix A: Corrections and checks (cargo/rustc 1.98.1)

Every example was rebuilt (`check/check.py`, 25 cases, all matching). Differences between today's output and the printed page, all shown as today's on screen:

1. **`cargo new`** prints `Creating binary (application) `my-project` package` (the page has `Created`), followed by a new line: `note: see more `Cargo.toml` keys and their definitions at https://doc.rust-lang.org/cargo/reference/manifest.html`.
2. **E0603 labels** now fit on one line: `function `add_to_waitlist` is not publicly re-exported`. The printed version wraps. The gutter is also padded when line numbers have two digits (` 2 |` beside `12 |`).
3. **Line numbers.** With the `// Absolute path` and `// Relative path` comments on their own lines, the calls are at lines 9 and 12 in both builds. The printed second error block has 10 and 13, because its file had different spacing. The screen uses today's numbers for the code shown.
4. **E0433 has new wording.** The page has `error[E0433]: failed to resolve: use of undeclared crate or module `hosting``. Today it is `error[E0433]: cannot find module or crate `hosting` in this scope`, with the label `use of unresolved module or unlinked crate `hosting`` and an added `= help: if you wanted to use a crate named `hosting`, use `cargo add hosting` to add it to your `Cargo.toml``. The `help: consider importing this module through its public re-export` / `use crate::hosting;` lines are unchanged.
5. **Lint notes** now say `#[warn(dead_code)]` (part of `#[warn(unused)]`) on by default, and the same for `unused_imports` and `unused_variables`. Warnings the page doesn't print, for unused functions, fields and variables, appear in today's builds of Listings 7-1, 7-8, 7-9, 7-10, 7-15 and 7-16. The screen shows them only where the narration mentions them (S6-4).
6. **`rand = "0.8.5"`** resolves to rand 0.8.8 with today's registry, labelled *yours will differ*. It was built `--offline` from the local cache; nothing was downloaded.
7. **Errors the page describes but doesn't print, captured today:**
   - E0616, the private field assignment (S6-2);
   - E0451, the private field in a struct literal (S6-3);
   - E0252, two `Result`s (S1-4);
   - E0603, `front_of_house` private from a binary in the same package (S2-1);
   - E0583, a module file not found (S5-1, S5-2);
   - E0761, both file styles at once (S5-3);
   - plain `cargo run` with two binaries (S1-4).
8. **Listing 7-15's bodies** (`--snip--`) were filled with `Ok(())` to compile. The screen keeps `--snip--`.
9. **Comment case.** The page's comments are lowercase (`// absolute path`); the check files capitalise them (`// Absolute path`). The screen shows the page's text, and nothing else changes: the line numbers are the same.
10. **Source errors:**
    - "Listing 7-21 … src/front _of_house.rs" has a stray space, an extraction artifact;
    - the page's second E0603 block has line numbers 10 and 13 for the same file as the first (see 3).

## Appendix B: Pronunciation (ElevenLabs)
- `::` "path separator", or read the segments with a short pause; `crate::front_of_house` "crate, front of house".
- `pub` "pub"; `mod` "mod"; `use` "use"; `super` "super"; `self` "self"; `as` "as".
- `front_of_house` "front of house"; `add_to_waitlist` "add to waitlist"; `eat_at_restaurant` "eat at restaurant"; `seasonal_fruit` "seasonal fruit"; `IoResult` "I-O result".
- `Cargo.toml` "cargo dot toml"; `src/lib.rs` "source lib dot R-S"; `mod.rs` "mod dot R-S"; `rustc` "rust-C"; crates.io "crates dot I-O".
- E0603 "E zero six oh three", and the same for the other error codes.
- `HashMap` "hash map"; `rand` "rand"; `Rng` "R-N-G"; `std` "standard", or "S-T-D" where the code is read.

## Appendix C: Build plan
- Two Remotion projects, `part1/video` and `part2/video`, on the Rust series kit: palette, code card, terminal card, compiler message card and countdown ring.
- New components:
  - `ModuleTree`: nodes, privacy states, routes and blinds; shared by both parts;
  - `CompilerMessage`: carets, labels and notes;
  - `FileTree`.
- Every terminal and compiler text comes from `check/cases/*/expected.txt`.
- Effects: `paper`, `gridlines`, `zoomBlur`, `venetianBlinds`, `longShadows` and `checkerboard` in Part 1; `uvTranslate`, `burlap`, `lines`, `barrelDistortion` and `linearProgressivePixelate` in Part 2. Check each effect's real behaviour before building (REMOTION_GUIDE §8 and memory pitfalls).

## Appendix D: Decisions
1. **Two parts,** split at `use`, the point where the module system changes from "where things are" to "how you name them". Part 1 is about 11.5 min, Part 2 about 10.
2. **The restaurant is the source's own example,** so it carries both parts. The few metaphors added (a lazy susan, a cutlery tray, a dumbwaiter, a cloche, a shop window, a burlap sack) stay in that world, which none of the ch1–5 videos use.
3. **The pause in S4.2 is placed before the privacy error,** because the "which path breaks" question is about paths alone.
4. **The cheat sheet** (S2) is kept as one reference card, because it previews the vocabulary for everything after it.
5. **Workspaces and the later command-line program** are left out as forward references. The API Guidelines link becomes "a contract with its users".
6. **Cuts if long, in order:** Part 1's S5.4 (the bin-and-lib pattern) and S1.4's `cargo run` error; Part 2's S3.2 (std) and S4.2 (`self`). Together they save about 1.5 min.

## Appendix E: Coverage of the source

| Source | Where |
|---|---|
| Opening; the four features (pp. 115–116) | 1·S0 |
| Packages and Crates (pp. 116–117) | 1·S1 |
| Modules Cheat Sheet; backyard (pp. 117–118) | 1·S2 |
| Control Scope and Privacy with Modules; Listings 7-1, 7-2 (pp. 118–119) | 1·S3 |
| Paths for Referring to an Item; Listings 7-3, 7-4 (pp. 119–121) | 1·S4 |
| Exposing Paths with `pub`; Listings 7-5 to 7-7; Best Practices (pp. 121–123) | 1·S5 |
| Starting Relative Paths with `super`; Listing 7-8 (pp. 123) | 1·S6.1 |
| Making Structs and Enums Public; Listings 7-9, 7-10 (pp. 124–125) | 1·S6.2–6.4 |
| Bringing Paths into Scope with `use`; Listings 7-11, 7-12 (pp. 125–126) | 2·S1.1–1.2 |
| Creating Idiomatic `use` Paths; Listings 7-13 to 7-15 (pp. 126–127) | 2·S1.3–1.4 |
| Providing New Names with `as`; Listing 7-16 (p. 127) | 2·S1.4 |
| Re-exporting Names with `pub use`; Listing 7-17 (pp. 127–128) | 2·S2 |
| Using External Packages (pp. 128–129) | 2·S3 |
| Nested Paths; Listings 7-18 to 7-20 (p. 129) | 2·S4.1–4.2 |
| The Glob Operator (pp. 129–130) | 2·S4.3 |
| Separating Modules into Different Files; Listings 7-21, 7-22; Alternate File Paths (pp. 130–131) | 2·S5 |
| Summary (p. 131) | 1·S7, 2·S6 |

## Appendix F: Device ledger

**Part 1:**

| Slide | Device | Heavy effect |
|---|---|---|
| S0-1 | a card lengthening past the frame while the camera pulls back to a sliver, then splitting into labelled blocks | — |
| S0-2 | lazy susan turning four cards to face the camera | — |
| S1-1 | a crate box stretching from one file to two | — |
| S1-2 | service bell (binary) and open cookbook (library) | — |
| S1-3 | `Cargo.toml` as a sheet, with a convention tag on `src/main.rs` | `paper` |
| S1-4 | build products dropping into a tray; a second library tile bouncing off | — |
| S2-1 | a reference card filling a grid row by row | `gridlines` |
| S2-2 | each `mod` line lighting its file in the tree | — |
| S3-1 | cutlery tray compartments as modules, utensil tags as functions | — |
| S3-2 | the tray re-forming as the module tree, with a directory-listing shadow | — |
| S4-1 | the camera rushing along the absolute route; a second, relative route | `zoomBlur` |
| S4-2 | a node dragged to a new parent, routes re-checked segment by segment | — |
| S4-3 | blinds closing over the private module | `venetianBlinds` |
| S5-1 | visibility arrows: green upward, red stopped downward | — |
| S5-2 | an open module node with its leaf still dim (pause) | — |
| S5-3 | path segments turning green with their reasons | — |
| S5-4 | a platter with public items on the rim, the binary's arrows landing there | — |
| S6-1 | a dumbwaiter carrying the call up one floor | — |
| S6-2 | toast with a long shadow, fruit under a cloche | `longShadows` |
| S6-3 | the constructor filling the cloche from inside (pause) | — |
| S6-4 | struct fields chosen square by square; enum variants lit at once | `checkerboard` |
| S7-1 | lazy susan callback, with icons | — |

**Part 2:**

| Slide | Device | Heavy effect |
|---|---|---|
| S0-1 | the repeated prefix glowing as an amber column; the module tree | — |
| S0-2 | three hairline pointers from labels to the tree | — |
| S1-1 | an `ls -l` symbolic-link entry for the shortcut | — |
| S1-2 | the shaded reach of a `use` stopping at a child's border; a probe finding nothing (pause) | — |
| S1-3 | a provenance tag vs a ghost question mark | — |
| S1-4 | two same-named cards jamming in one slot; a label retyped (pause) | — |
| S2-1 | a shop window whose contents slide to the front | `uvTranslate` |
| S2-2 | staff's and customer's views, tiles flying across and leaving ghosts | — |
| S3-1 | a crate delivered in a cloth sack, with smaller sacks of dependencies | `burlap` |
| S3-2 | `std` as a built-in shelf | — |
| S4-1 | guide lines pulling two prefixes into one | `lines` |
| S4-2 | a `self` token filling the empty tail | — |
| S4-3 | a scope bulging under a glob | `barrelDistortion` |
| S5-1 | a module body lifting into its own file under a fixed tree; `#include` struck out | — |
| S5-2 | a file dropping into the parent-named folder; a misplaced one rejected (pause) | — |
| S5-3 | `mod.rs` editor tabs pixelating into each other | `linearProgressivePixelate` |
| S6-1 | markers settling on the unchanged tree | — |
