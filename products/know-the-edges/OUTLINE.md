# Know the Edges *(working title)*
### What a Creusot proof doesn't cover, and the command line that runs one: allowed panics, architecture, the `vec!` replacement, `cargo creusot` and its options, packages, cleaning up, and setting up a project

*An outline for a presentation of two sections of the Creusot User Guide: "Known limitations" (`guide/src/limitations.md`, 287 words) and "Command-line interface" (`guide/src/command_line_interface.md`, 902 words). The text and all code were read from the Creusot repository at commit 4e12205 (2026-12-04), a read-only clone. Nothing was installed, built or proved. Beyond the pages, it draws on:*
- *`creusot-std/src/std/vec.rs` (`Vec::push`'s contract, the `vec!` replacement and `from_elem`'s spec) and the prelude in `creusot-std/src/lib.rs`;*
- *`creusot/src/backend/ty.rs` (`uty_to_prelude`, which fixes `usize`'s width from the target);*
- *`tests/should_succeed/100doors.rs`, which imports and uses the replacement `vec!`;*
- *`cargo-creusot/src/main.rs`, `why3find_wrapper.rs` and `new.rs` (every subcommand and flag, the version check, the dangling-file warning, `init`'s config handling), and `creusot-args/src/options.rs`.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the documentation", "this section" or "this page", and names no people or publications. It assumes a viewer who has run `cargo creusot` on a small project and seen a proof pass and fail. The commands that viewer has met (`new`, `init`, `--only`, `-i`, `--replay`) get one line each, not a lesson.
- **Reviewed, not run.** Code and commands on screen are real: `creusot-std`, the tests, or the CLI's own definitions and messages. Examples invented for the video are labelled *for example*.
- **Voicing:**
  - Creusot is "Creu-zoh", and `cargo creusot` is "cargo Creu-zoh".
  - `usize` is "u-size" and `Vec` is "vec"; `vec!` is "the vec macro".
  - `--only=coma` is "only coma", `-p` is "dash p", `-j` is "dash j", `--` is "double dash".
  - `-Zbuild-std` is "build std", `why3find` is "why three find", and `repr(Rust)` is "Rust's default layout".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.


**Animation (added 2026-12-10).** Each section is one slide, except §6 (two), 12 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - fences, survey stakes and map edges, the obvious picture for limits;
  - stamps and seals on a certificate;
  - railway points, conveyors, airlocks and meshed gears, for the two-stage pipeline (*Every Time Round*, the Alpaydın videos, *True Between Calls*, *Nothing But Functions*);
  - ladders and staircases, for the order of `default-members`;
  - the player-piano roll of *What Actually Runs*, though §5 mentions the erasure check;
  - plus the recurring elements of the earlier Creusot videos.
- **Recurring elements** (deliberate):
  - **the asterisk.** The green *all goals proved* card from 1-1 carries a small asterisk. Each limitation unfolds one numbered footnote beneath it: 1 in 2-1, 2 in 3-1, 3 in 4-1. The outro shows the card with all three.
  - **the command rail.** From 5-1 on, a single shell line runs along the bottom of the frame: `$ cargo creusot`. Each slide snaps its flags or subcommand onto the rail as it's taught, coloured by group, and the outro reads the whole line.
  - the countdown ring for the three pause beats, and the series' role colours: Rust in syntax colours, logic in lilac, wrong in rose, proved in green, and orange for "at your own risk".
- **Heavy effects,** each used once and for one meaning, chosen from the six- and seven-use groups of the ledger, avoiding the five the guide marks as overused and every effect of the fourteen previous Creusot videos. None is shared with *What Actually Runs*.
  - `filmBurn` (2-1): the panic, burning through a proved frame;
  - `lut` (3-1): one scene through two targets' colour tables, with the same code and different constants;
  - `dotGrid` (4-1): memory as a grid of cells, stack above and heap below;
  - `pattern` (6-1): the files a pattern selects, filled with a pattern;
  - `dropShadow` (7-1): the package that gets checked, lifted off the workspace;
  - `speckle` (8-1): dust on orphaned proof files;
  - `colorCorrection` (10-1): two versions drifting out of balance, and `init` correcting them.
- Examples invented for the video carry *for example*; real messages are set in mono exactly as the code prints them, with their file name in small type.

**Storyboard (2026-12-10).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 75 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 12, one per slide. Chapters: Cold open, Limits, The command, Packages, Housekeeping, Close.
- **Runtime:** about 8:31, estimated from the script with no audio yet, including the three 4 s countdowns. That is under the ≈ 10 min target: the narration is tight, and the final audio will set the true length.
- **Effects:** all seven, once each, as listed above. Each was checked at full size. `pattern` is one layer over the whole tree, masked to the matched rows: separate layers per row failed to render now and then.
- **Recurring elements:** the corner card gains its footnotes in 2-1, 3-1 and 4-1, and the rail runs from 5-1 to the end. From 8-1 on, a subcommand row sits above the rail.
- **Deviations from the animation text:**
  - **Footnotes** are shortened to fit the corner card: *capacity overflow, out of memory: not ruled out*; *valid only for the target it was built for*; *use the stand-in vec!*.
  - **1-1:** two small labels sit under the halves: *1 · three things it leaves out* and *2 · the command line*.
  - **2-1:**
    - A blank line is opened in `push`'s listing to hold the empty `requires` slot.
    - The `Vec<String>` row reads *len 8 of a possible 18,446,744,073,709,551,615*, and its gauge turns rose with *out of memory*.
    - `filmBurn` chars the lower band in scattered holes rather than strictly from the edges inward.
    - The *capacity overflow* card sits to the right of the counter, with *a panic, with every goal proved*.
  - **3-1:**
    - On 64-bit the number line is broken (`//`), so `usize::MAX` fits on screen.
    - The sum's range is a gold bar up to *just under 8 billion*; on 32-bit, the part past `usize::MAX` turns rose, with *can overflow*.
    - The `lut` regrade covers the whole frame, background included, and crossfades in.
    - The layout box reads `size_of::<MyStruct>() = ?`.
  - **4-1:**
    - `std`'s macro is shown as `std::vec![1, 2, 3]`, struck through.
    - The hundred values are eight cells and *…and 92 more*.
    - `from_elem`'s spec is a lilac sentence with its source noted, not the listing.
  - **5-1:**
    - The first piece is fired and set down green, with *proved*.
    - The second piece, `bar.coma`, stays on the shelf with *no provers run: the kiln stays cold*.
    - The old piece, *built 10:15*, sits on the shelf from the start. On "skips to the second", *lib.rs · edited 10:42* appears, and its tag turns orange.
    - The rail shows `--only=coma`, then `--only=coma|prove`. The `no · warn · error` switch sits just above the `--erasure-check` chip.
  - **6-1:**
    - The tree (*for example*) has `a/`, `m/x/`, `m/y/` and `name/`.
    - The `::` = `/` card sits beside the pattern text, not under the rail, since the rail is at the bottom edge.
  - **6-2:**
    - The middle tray is *check again*, matching the narration.
    - Each flag gets a one-line description in its tray, and the rail gains `-i`, `--replay` and `-j N`.
  - **7-1:**
    - The answer caption reads *package b: Creusot's own setting wins*, and *only libraries and binaries are compiled* sits under the greyed cards.
    - `-- -Zbuild-std` carries a small *to Cargo* label.
    - `-p <PACKAGE>` returns to the rail from 8-1 on, as part of the synopsis.
  - **8-1:**
    - The orphaned files sit in a `foo/` folder card. That is how `verif/` keeps them, and the real warning lists the directory, `verif/demo/foo`.
    - The `doc` card is a sketch of a doc page, showing the `add_one` that `cargo creusot new` writes.
    - The doc card is at the lower left, and the `why3` chip at the right.
  - **9-1:**
    - `new` also writes `why3find.json`, as the code does.
    - The right folder starts empty, *(the folder you're in)*, and fills on `init`.
    - The repair is a separate card, *an existing Cargo.toml*, whose `creusot-std` version changes from `0.x.y` to `0.x.z` (*for example*), with *+ why3find.json, if it's missing*.
    - The toggles go on one at a time, not together, because `new.rs` refuses `--main` with `--no-std`. A note says so.
    - `--no-std` shows as a `#![no_std]` tag on `lib.rs`, which is what the code writes.
  - **10-1:**
    - The badges are neutral grey, so that the warm shift reads; `≠` / `=` sits between them.
    - On "init", the message's last line lights gold, and so does the `init` chip in the subcommand row.
  - **11-1:** the recap is two blocks to the right of the card, then the closing line, then the title card over a dimmed frame.


**Video (2026-12-10).** `out/know-the-edges.mp4`, 8:00, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 6,300 characters, with one redo.
- **Speech-to-text check:** the first "u size" in 3-1 came out as "size". The line was reworded to "the type usize becomes…" and that scene re-voiced; everything else differs only in spelling.
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed changing in the video. The `lut` scene's code looks garbled only in thumbnail sheets.
- **Player and viewer:** it plays from `deck/` and is in the viewer's Creusot category as *Known Limitations and the CLI*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 12 slides, in 11 sections. |
| **Assumed audience** | A Rust programmer who has proved something small with Creusot. |
| **Thesis** | A proof is exactly as strong as what was specified, on the machine it was compiled for. Three edges are worth knowing: some panics are allowed, sizes are fixed by the target, and `vec!` needs a stand-in. The command line is one main command with two stages, plus a handful of tools for choosing what to prove and keeping a project in order. |
| **One-line answer** | Know what the proof leaves out, then run `cargo creusot`: it compiles to Coma, proves, and takes patterns, packages and flags to narrow it down. |

**Pause beats (3):**
- §2: `v.push(())` on a `Vec<()>`, in a function whose proof went through. Can it panic?
- §3: an `add` on two `usize` values, each below four billion, proved on a 64-bit machine. Does the proof still hold on a 32-bit target?
- §7: a workspace sets `default-members = ["a"]` under `[workspace]` and `default-members = ["b"]` under `[workspace.metadata.creusot]`. Which package does `cargo creusot` check?

---

## Where the page and the code differ

1. **`cargo creusot config` doesn't exist at this commit.** The page lists `config [--update]`, which would configure `~/.cargo/config.toml` for development versions. `CargoCreusotSubCommand` has only `doc`, `new`, `init`, `clean`, `why3` and `version`. Its job is now done per package: `init` (and `new`) writes `[patch.crates-io]` into the package's own `.cargo/config.toml` for a development version, which the page also describes under `init`. The video doesn't mention `config`.
2. **`why3` has another mode.** The page shows only `cargo creusot why3 ide`. The code also accepts `why3 replay`, and rejects `why3 prove` as deprecated.
3. **Flags missing from the page's synopsis.** `-j` (maximum parallel provers), `--no-cache` (don't use the Why3find cache) and `--no-check-version` ("Allow mismatching creusot-std versions (use at your own risk!)").
4. **Patterns.** The page gives `name`, `name::*` and `m/*/f`. The code's help adds whole paths: `verif/a/b.coma`.
5. **A `setup status` subcommand is declared but not wired in.** It isn't reachable from the dispatch, so the video doesn't show it.

**Additions from the code** (not on the pages):
- `Vec::push`'s real contract has no capacity precondition: `#[check(terminates)] // can OOM` and `#[ensures((^self)@ == self@.snoc(v))]`.
- `usize` is normalized to the target's pointer width when it is translated (`uty_to_prelude`), so `usize::MAX` is a different constant on each target.
- The replacement `vec!` is in the prelude, whose comment says it is there to shadow `std`'s. The test suite still imports it by name: `use creusot_std::prelude::{vec, *};`, then `vec![false; 100]` (`100doors.rs`).
- The version check's real messages: "creusot-std is out of date." with "Possible fixes: run `cargo creusot init` or downgrade Creusot." (and the reverse, "creusot-std is newer than Creusot.").
- The dangling-file warning ends "Run 'cargo creusot clean' to remove them".

---

## 1. Cold open: what a proof promises *[Known limitations, intro]*

**From the source:** "Formal verification provides strong guarantees about your code. Nevertheless, it is important to be aware of the limits of what one has specified."

**What the video says:**
- A green "all goals proved". "This says: every contract holds, for the code Creu-zoh saw, on the machine it compiled for."
- "Two halves: first, three things that sentence leaves out; then the command line, every part of it."
- Title: *Know the Edges*, subtitle *Limits and commands in Creusot*.

*Animation, slide 1-1 · the asterisk.*
- A green card at centre: *all goals proved*.
- On "for the code Creu-zoh saw, on the machine it compiled for", those words set in small print under the card, and a small asterisk pops onto the end of its line.
- On "Two halves", the card slides to the left half; on the right, a dim, empty shell prompt `$` appears.
- The title and subtitle set above.

**Terms introduced:** none.

---

## 2. Some panics are allowed *[Some panics are allowed]*

**From the source:**
- The `Vec` methods that grow capacity (`push`, `insert`, `extend` and others) panic if the capacity overflows, and `creusot-std`'s contracts don't prevent it.
- Bounding a `Vec`'s length everywhere would be cumbersome, and you'd likely run out of memory first. Running out of memory is another failure Creusot doesn't prevent.
- The blind spot: a `Vec` of a zero-sized type makes the panic easy to reach.

**From the code:** `vec.rs`:
```rust
#[check(terminates)] // can OOM
#[ensures((^self)@ == self@.snoc(v))]
fn push(&mut self, v: T);
```

**What the video says:**
- `push`'s contract promises the new element is on the end, and asks nothing in return: no bound on the length.
- For ordinary types, memory runs out long before the length could overflow, and running out of memory isn't something Creu-zoh rules out anyway.
- **Pause beat 1:** "*For example:* a proved function calls `v.push(())` on a `Vec<()>`. Can it panic?"
  - *Answer:* yes. A unit value takes no memory, so a `Vec<()>` can reach the largest length a `usize` can hold without allocating anything. The next push overflows the capacity and panics, and nothing in the contract stopped it.

*Animation, slide 2-1 · zero width.*
- `push`'s real contract on a code panel. Above `#[ensures]` a dashed empty slot appears, labelled *no `requires`: no bound on the length*.
- Below, a `Vec<String>` (*for example*) drawn as a row of slots, with a memory gauge beside it. Each push adds a slot and raises the gauge; on "memory runs out", the gauge reaches its top long before the length counter has climbed far.
- The pause beat: the same row as a `Vec<()>`, its slots zero width, drawn as tick marks on a line. The countdown ring runs, and nothing moves.
- On the answer, the length counter spins up to `18,446,744,073,709,551,615` while the memory gauge stays at zero. On "the next push", the frame's edges burn inward (`filmBurn`), with `capacity overflow` in rose at the centre.
- The burn clears. The *all goals proved* card returns small in the corner, and footnote 1 unfolds beneath it: *¹ capacity overflow and out-of-memory are not ruled out*.

**Terms introduced:** capacity overflow, zero-sized type.

---

## 3. Proved for one machine *[Architecture specificity]*

**From the source:**
- Creusot compiles for a given target architecture, and the proofs are valid only for it.
- The sizes of many types are constants that depend on the architecture or on compiler optimizations. This affects `usize::MAX` and the sizes of `repr(Rust)` types, which Rust leaves unspecified.

**From the code:** `ty.rs`: `uty.normalize(tcx.sess.target.pointer_width)` turns `usize` into `u32` or `u64` before translation.

**What the video says:**
- "Before Creu-zoh translates anything, `usize` becomes either a thirty-two or a sixty-four bit number, whichever the target says."
- **Pause beat 2:** "*For example:* `#[requires(a@ < 4_000_000_000 && b@ < 4_000_000_000)] fn add(a: usize, b: usize) -> usize { a + b }` proves on a 64-bit machine. Does the proof hold on a 32-bit target?"
  - *Answer:* no. There, `usize::MAX` is about 4.29 billion, so two numbers each just under four billion can overflow. The proof was about the 64-bit `usize`. Run it again for each target you ship.
- The same goes for the size of a type with Rust's default layout: the compiler chooses it, and the proof sees only the choice for this build.

*Animation, slide 3-1 · two colour tables.*
- The *for example* `add` with its `requires` on a code panel. Beside it, a number line marked `0` and `usize::MAX`, with a tab above it reading *target: 64-bit*. `usize::MAX` reads `18,446,744,073,709,551,615`, and the bar for `a + b` sits well inside.
- The pause beat: the countdown ring runs, and nothing moves.
- On the answer, the tab flips to *32-bit*. The whole scene is regraded through a different colour table (`lut`): same code, same layout, a cooler cast. The `usize::MAX` mark slides in to `4,294,967,295`, and the `a + b` bar now runs past it in rose.
- On "Rust's default layout", a small struct box on the line shows `size_of` with a *chosen by the compiler* note.
- Footnote 2 unfolds under the corner card: *² valid for the target it was built for*.

**Terms introduced:** target architecture, `usize::MAX`.

---

## 4. The `vec!` stand-in *[vec! macro]*

**From the source:**
- `std`'s `vec!` "uses special magic" to initialize memory directly on the heap, and Creusot doesn't support it.
- The replacement, `creusot_std::std::vec::vec`, has the same meaning and is slightly less efficient: the contents are first built on the stack, then moved to the heap.
- It "needs to be explicitly imported in order to not conflict with Rust's default implementation".

**From the code:**
- `vec.rs`: the three forms expand to `Vec::new()`, `from_elem(elem, n)`, and `<[_]>::into_vec(Box::new([…]))`.
- `from_elem`'s spec: the result has length `n`, and each element is `elem` or a clone of it.
- `100doors.rs`:
  ```rust
  use creusot_std::prelude::{vec, *};
  // ...
  let mut door_open: Vec<bool> = vec![false; 100];
  ```

**What the video says:**
- The same `vec!` you know, a version Creu-zoh can read. It costs a copy from the stack, which is cheap for small vectors.
- "Import it by name, next to the star, so there's no doubt which `vec` you get."
- `vec![x; n]` comes with a spec: length `n`, every element `x` or a clone of it.

*Animation, slide 4-1 · stack, then heap.*
- Memory as a grid of cells (`dotGrid`): the upper band labelled *stack*, the lower *heap*.
- `std`'s `vec!` first, small and struck through: its three values appear directly in heap cells, with *not supported* beside it.
- Then the stand-in: `vec![false; 100]` from `100doors.rs`. Its values land in stack cells first, then slide down together into heap cells. A small note: *one extra move*.
- On "Import it by name", the line `use creusot_std::prelude::{vec, *};` sets above the grid, with `vec` lit next to the `*`.
- `from_elem`'s spec sets in lilac under the grid: *length `n`; each element `elem` or a clone*.
- Footnote 3 unfolds under the corner card: *³ use the stand-in `vec!`*.

**Terms introduced:** none new.

---

## 5. One command, two stages *[Command-line interface: `creusot`; Creusot options]*

**From the source:** `cargo creusot` compiles to Coma into `verif/`, then runs provers on the verification conditions with Why3find.
- `--only=coma` only typechecks and compiles, with no provers.
- `--only=prove` only runs the provers, and "your Coma files may be out of date!".
- `--erasure-check` reports erasure-check failures as errors (`=no` disables them, `=warn` is the default).

**What the video says:**
- The pipeline as two stages: Rust to Coma, then Coma to provers. `--only` stops after the first stage or skips to the second.
- *Recap, one line:* "`--only=prove` trusts that the Coma is current. If you edited Rust since, it isn't."
- The erasure check, which confirms the verified function is the shipped one, is a warning by default and becomes an error with `--erasure-check`.

*Animation, slide 5-1 · shape, then fire.*
- The command rail appears along the bottom: `$ cargo creusot`.
- Above it, a potter's wheel on the left, labelled *Rust → Coma*, and a kiln on the right, labelled *provers*, with a shelf marked `verif/` between them. A Rust file goes onto the wheel and comes off as a shaped Coma piece; the piece goes onto the shelf, then into the kiln, and comes out green.
- On "`--only` stops after the first stage", a second piece is shaped and left on the shelf; the kiln stays dark. `--only=coma` snaps onto the rail.
- On "skips to the second", the wheel stays still, and the kiln takes a piece from the shelf: an older one, its tag dated before the last edit, which turns orange: *your Coma files may be out of date!*. `--only=prove` joins the rail as the alternative to `coma`.
- On "the erasure check", `--erasure-check` snaps onto the rail, with a small switch `no · warn · error` sitting on `warn`.

**Terms introduced:** `--only`, `--erasure-check`.

---

## 6. Choosing what to prove *[Prover-specific options]*

**From the source:**
- Patterns select Coma files, for example `name`, `name::*`, `m/*/f`. Separators can be `::` or `/`. With no pattern, everything in the selected packages is proved.
- `-i` / `--ide-on-fail` opens the Why3 IDE on an unproved file.
- `--ide-always` opens it on exactly one file, whatever happened.
- `--replay` only checks the existing proofs, without making new ones.
- `--why3session` writes `why3session.xml` files (implied by `-i` and `--ide-always`).
- `--why3find-arg <ARG>` passes an argument through to `why3find prove`, and can be repeated.
- `--dry-run-why3find` prints the command without running it.

**From the code:** `why3find_wrapper.rs` also has `-j` ("Max parallel provers"), `--no-cache` ("Do not use the Why3find cache"), and whole-path patterns (`verif/a/b.coma`).

**What the video says:**
- Patterns name modules and functions, with `::` or `/`, and `*` for one segment. A path to one Coma file also works.
- The options in three groups:
  - **see it:** `-i`, `--ide-always`, `--why3session`;
  - **re-check it:** `--replay`, `--no-cache`;
  - **tune or inspect the prover run:** `-j`, `--why3find-arg`, `--dry-run-why3find`.

*Animation, slide 6-1 · what a pattern selects.*
- The `verif/` folder drawn as a small tree of modules and Coma files.
- `m/*/f` types onto the rail. The files it matches fill with a fine diagonal pattern (`pattern`), and the rest stay plain.
- `name::*` replaces it, and a different set fills. A small equivalence sits under the rail: `::` = `/`.
- `verif/a/b.coma` replaces it, and exactly one file fills.

*Animation, slide 6-2 · three trays.*
- Three open trays, labelled *see it*, *re-check it* and *tune the run*.
- The options drop from a pile above into their trays, one group per beat:
  - `-i`, `--ide-always`, `--why3session`;
  - `--replay`, `--no-cache`;
  - `-j`, `--why3find-arg`, `--dry-run-why3find`.
- As each tray fills, its first flag snaps onto the rail.

**Terms introduced:** pattern.

---

## 7. Which packages *[`-p`; default members; Cargo options]*

**From the source:**
- `-p <PACKAGE>` builds only that package. Otherwise, the workspace's *default members* are built, chosen in this order:
  1. `default-members` under `[workspace.metadata.creusot]`;
  2. `default-members` under `[workspace]`;
  3. Cargo's own default: the root package if there is one, else every member.
- Within a package, only libraries and binaries are compiled. Tests, examples and benches aren't supported yet.
- Everything after `--` goes to `cargo`, for example `-Zbuild-std`, which recompiles `core`, `std`, `alloc` and `proc-macro`.

**What the video says:**
- In a workspace, `-p` picks a package. Without it, Creu-zoh asks, in order: its own `default-members` setting, then Cargo's, then Cargo's fallback.
- **Pause beat 3:** "`[workspace]` says `default-members = [\"a\"]`, and `[workspace.metadata.creusot]` says `default-members = [\"b\"]`. Which does `cargo creusot` check?"
  - *Answer:* `b`. Creu-zoh's own setting wins, so you can prove a different set from the one `cargo build` builds by default.
- Tests, examples and benches are skipped: a contract in your test file isn't checked.
- Double dash hands the rest to Cargo, and `-Zbuild-std` is the one you'll reach for, when an erasure check targets `core` or `std`.

*Animation, slide 7-1 · lifted off the board.*
- A workspace drawn as a board with three package cards, `a`, `b` and `c`.
- On "`-p` picks a package", `-p a` snaps onto the rail, and card `a` lifts off the board with a soft shadow beneath it (`dropShadow`), then settles back.
- Three settings set as a numbered list beside the board: *1. `[workspace.metadata.creusot]`*, *2. `[workspace]`*, *3. Cargo's fallback*.
- The pause beat: a `Cargo.toml` excerpt (*for example*) with both `default-members` lines. The countdown ring runs, and nothing moves. `-p a` has left the rail.
- On the answer, list item 1 lights, and card `b` lifts.
- On "Tests, examples and benches", three small cards under the board, *tests*, *examples* and *benches*, grey out with *not compiled*.
- On "Double dash", `-- -Zbuild-std` snaps onto the rail's end, after a visible gap.

**Terms introduced:** default members, `--`.

---

## 8. Keeping things tidy *[`doc`; `clean`; `why3 ide`]*

**From the source:**
- `cargo creusot doc` is `cargo doc` that also renders contracts and logic functions.
- `cargo creusot clean [--force] [--dry-run]`: when a Rust function is removed or renamed, its Coma file follows, but its proof files (`proof.json`, `why3session.xml`) are left dangling. `cargo creusot` warns about them, and `clean` removes them. `--force` skips the confirmation, and `--dry-run` only lists them.
- `cargo creusot why3 ide <COMA_FILE|why3session.xml>` runs the Why3 IDE directly. It's "for experts and for troubleshooting": prefer `-i` or `--ide-always`, which keep the Coma up to date.

**From the code:**
- The warning ends "Run 'cargo creusot clean' to remove them".
- `why3 replay` also exists, and `why3 prove` is deprecated.

**What the video says:**
- `doc`: your API docs, with each function's contract shown beside it.
- `clean`: rename a function and its saved proof is orphaned. If you meant to keep it, move it by hand; otherwise `clean`. Try `--dry-run` first.
- `why3 ide` (and `why3 replay`): direct access to Why3, for troubleshooting. Day to day, `-i` is the safer door, because it rebuilds first.

*Animation, slide 8-1 · orphaned proofs.*
- A Rust function name `foo` on the left, linked to `verif/…/foo.coma` with its two proof files, `proof.json` and `why3session.xml`.
- On "rename a function", `foo` becomes `bar`, and the Coma file follows. The two proof files stay where they were and gather dust (`speckle`).
- The real warning sets in a terminal card: `found dangling files and directories:`, the two paths, then `Run 'cargo creusot clean' to remove them`.
- `clean --dry-run` on the rail lists them in the card. `clean` sweeps them off.
- On "`doc`", a small doc-page card appears with a function signature and its `requires`/`ensures` lines under it.
- On "`why3 ide`", a small `why3 ide | replay` chip appears in the corner: *for troubleshooting*. `-i` on the rail lights beside it: *rebuilds first*.

**Terms introduced:** dangling proof files.

---

## 9. Starting a project *[`new`; `init`]*

**From the source:**
- `cargo creusot new <NAME> [--main] [--tests] [--no-std]` creates the directory and runs `init` in it.
- `cargo creusot init [<NAME>]` creates a package if there's no `Cargo.toml`. If there is one, it adds or updates `creusot-std` to the version matching the installation, and adds `why3find.json` if it's missing.
- For a development version of Creusot, it also writes `[patch.crates-io] creusot-std = { path = "…" }` into the package's `.cargo/config.toml`.
- `--main` adds `main.rs`, `--tests` adds `tests/test.rs`, and `--no-std` sets up a no-std project.

**From the code:** `new.rs`. `init` on a workspace root with no `[package]` prints a message and doesn't touch dependencies.

**What the video says:**
- *Recap, one line:* `new` makes a folder, `init` works where you are.
- "`init` is also the repair command": run it again on an existing project and it brings `creusot-std` into step with your Creu-zoh.
- The three flags, one line each.

*Animation, slide 9-1 · a growing tree.*
- Two folder trees side by side. On `new`, a folder appears on the left, then a `Cargo.toml` and `src/lib.rs` inside it. On `init`, the same files appear in the right-hand folder, which was already there.
- On "the repair command", the right tree already holds a `Cargo.toml`. Its `creusot-std = "…"` line updates in place, and `why3find.json` is added beside it.
- A dashed `.cargo/config.toml` with `[patch.crates-io]` appears in the tree: *development version only*.
- On the three flags, three small toggles beside the tree switch on in turn, and each adds its file: `--main` adds `src/main.rs`, `--tests` adds `tests/test.rs`, and `--no-std` puts a `no_std` tag on `lib.rs`.

**Terms introduced:** none new.

---

## 10. Versions must match *[`version`; filled in from `check_contracts_version`]*

**From the source:** `cargo creusot version` prints the versions of Creusot and the tools it uses.

**From the code:** `main.rs`. Before compiling, `cargo creusot` compares its own version with the project's `creusot-std`:
```
creusot-std is out of date.
    creusot-std 0.x.y
    creusot     0.x.z
Possible fixes: run `cargo creusot init` or downgrade Creusot.
```
`--no-check-version` turns the check off: "use at your own risk!".

**What the video says:**
- The tool and the library ship together. If they drift apart, `cargo creusot` refuses, and the fix it suggests is `init`.
- `version` shows what you have, which is the first thing to paste into a bug report.
- *(The version numbers on screen are placeholders, labelled* for example*.)*

*Animation, slide 10-1 · out of balance.*
- Two version badges side by side, `creusot` and `creusot-std`, in the same colour.
- On "drift apart", the `creusot-std` badge's number steps back (*for example*), and its colour slides off balance (`colorCorrection`), warmer than its partner.
- The real error message sets in a terminal card: `creusot-std is out of date.`, the two version lines, and ``Possible fixes: run `cargo creusot init` or downgrade Creusot.``
- On "the fix it suggests is `init`", `init` lights in the message, and the badge's colour corrects back to match.
- `--no-check-version` appears in orange under the card, with *use at your own risk!*.
- On "`version`", `version` snaps onto the rail as the last subcommand.

**Terms introduced:** none new.

---

## 11. Outro *[recap]*

**What the video says:**
- Recap card, in two columns.
  - **What a proof doesn't cover:**
    - capacity overflow (easy with zero-sized types) and running out of memory;
    - a different target;
    - `std`'s `vec!` (import the stand-in).
  - **The commands:**
    - `cargo creusot [patterns] [-p] [--only] [-i]`;
    - `doc`, `clean`, `why3`;
    - `new`, `init`, `version`.
- "Read the contract, know the edges, and let one command do the rest."
- Title card.

*Animation, slide 11-1 · the card and the rail.*
- On the left, the *all goals proved* card with its asterisk and all three footnotes.
- Along the bottom, the complete rail reads as one synopsis, each group in its colour; the subcommands sit in a short row above it.
- The recap columns fill in above, one row per beat.
- The title card fades in.

---

## Corrections and additions

1. `cargo creusot config` is not a subcommand at this commit. `init` writes the per-package patch instead. The video omits `config`.
2. `cargo creusot why3` also has `replay`.
3. *(Additions.)*
   - `-j`, `--no-cache` and `--no-check-version`, with the version check's real message.
   - Whole-path patterns.
   - `Vec::push`'s real contract.
   - `usize` normalized to the target's pointer width.
   - The test suite imports the replacement `vec!` by name.

## Open decisions

- **The title.** Alternatives: *Proved, Within Limits*; *The Last Command*.
- **One video or two.** Limitations is short (three items) and the command line is a reference. Together they make one closing video of about ten minutes. Separately, the limitations would run about four minutes.
- **Overlap with the quick-start video.** That video already taught `new`, `init`, `--only`, `-i`, `--ide-always` and `--replay`. Here they are one-line recaps, so this video stands alone without repeating the lesson.
- **The `Vec<()>` example (§2).** It is invented, labelled *for example*, and not run. It relies on a zero-sized type's `Vec` having unlimited capacity, which is how `std` behaves.
