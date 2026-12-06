# Plus One, Proved *(working title)*
### Getting started with Creusot: a new project, a first contract, `cargo creusot`, and what to do when a proof fails

*An outline for a presentation of the first section of the Creusot User Guide, "Quick start" with its sub-page "Editor configuration" (`material/Creusot-guide.pdf`, pages 1–4; the PDF is the dev version of the guide, printed 2026-12-05). Where the quick start leans on ideas it doesn't explain (what `@` means, what Coma and verification conditions are, what the Why3 IDE shows), the video takes them from the same guide's Tutorial (pp. 13–18), Basic concepts (pp. 30–31), Installation (pp. 5–11) and Command-line Interface (pp. 79–83). Claims about commands were checked against the Creusot source at commit 4e12205 (2026-12-04): `cargo-creusot/src/new.rs`, `why3find_wrapper.rs`, `main.rs` and `guide/src/quickstart.md` (read, not run).*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the guide", "the documentation", "the quick start", "the tutorial", "the thesis", or names any section. It just explains how to get started.
- **Reviewed, not run.** Nothing was installed, built or proved. The terminal output on screen is drawn, not captured, and is labelled as a sketch where it shows more than the source states.
- **Code on screen is the real template.** `cargo creusot new` writes `src/lib.rs` from `LIB_TEMPLATE` in `cargo-creusot/src/new.rs`, and its parameter is `a`, not the `x` the printed page shows.
- **Mono rules carry over:** ⇒ for steps, never ⟹; write 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min, ≈ 23 frames, in 10 sections. |
| **Assumed audience** | A Rust programmer who writes unit tests and has heard of formal verification, but has never used a verifier. No logic background: contracts are read aloud as sentences. |
| **Thesis** | Creusot lets you write what a Rust function should do as a contract, two attributes above the function. One command, `cargo creusot`, turns the crate into verification conditions and hands them to automatic provers. If it succeeds, the contract holds for every input the precondition allows, not just the ones you tested. If it fails, `-i` opens the exact goal that didn't go through. |
| **One-line answer** | `cargo creusot new`, write `requires` and `ensures`, run `cargo creusot`, and add `-i` when something fails. |

---

## 1. Cold open: a test checks one input *[Tutorial, "My second contract", context only]*

**What the source covers:** unit tests check the output for specific inputs; contracts specify the output for all inputs that satisfy the preconditions, as a relation between inputs and outputs. A successful `cargo creusot` run gives "the certainty that functions defined in this package satisfy their contracts".

**How it plays in the video:**
- **Hook:** `add_one(2) == 3` with a green tick, then a scatter of other inputs as grey dots: 0, −7, 1,000,000 … and one rose dot at `i64::MAX`. "A test checks the inputs you thought of."
- **The turn:** a contract card slides over the scatter: "for every a with a < max: result = a + 1". All the grey dots turn green and the rose one is fenced off by the precondition.
- **Title:** "Plus One, Proved", subtitle "A first proof with Creusot" (the checker bans "getting started"). A road map of four stops: a new project → the contract → `cargo creusot` → when a proof fails.

---

## 2. What Creusot does, in one minute *[Quick start: "Compile and prove"; Tutorial, "Verifying the contract"; Installation]*

**What the source covers:** `cargo creusot` compiles the Rust crate to Coma, an intermediate verification language of the Why3 platform. Why3 generates verification conditions from the Coma code, and Why3find runs automatic provers on them. The installation provides `cargo-creusot`, the compiler `creusot-rustc`, `why3` and `why3find`, and the provers Alt-Ergo, Z3, CVC5, CVC4 and Colibri2. There are three ways to install: the `INSTALL` script, Nix, or by hand.

**Check:**
- The provers listed are the installation's (pp. 9–10). The video names them on one dim line only.
- Installation is not this video's topic. It gets one frame: the three routes, and `cargo creusot version` to see what you have. Nix users skip the rustup-based editor setup in §9.

**How it plays in the video:**
- **The pipeline as a conveyor:** a Rust crate goes into `creusot-rustc` (blue), and Coma files come out (slate cards in a `verif/` tray). Why3 cuts each Coma file into small goals (gold tickets). Why3find hands the tickets to a row of five prover icons (Alt-Ergo, Z3, CVC5, CVC4, Colibri2), and green ticks come back.
- **One dim strip:** "install: `./INSTALL` script · Nix · by hand", then "`cargo creusot version` shows the toolchain and tools".

---

## 3. A new project *[Quick start: "Create a project"]*

**What the source covers:** `cargo creusot new project-name` creates a project directory with the basic elements of a Rust project verified with Creusot. `src/lib.rs` holds an example function with a contract.

**Check:**
- **The directory is `project-name`.** The page says the command "creates a directory `package-name`". `new` calls `fs::create_dir(args.name)` (`new.rs`), so the directory has the name you gave. The video says "a directory with that name".
- **What it writes** (`create_project` in `new.rs`):
  - `Cargo.toml`, with a `creusot-std` dependency and a lint entry for `cfg(creusot)`;
  - `src/lib.rs`;
  - `why3find.json`, the prover configuration (Installation: "we recommend not modifying" it);
  - `.gitignore` listing `target`, `_creusot_erasure`, `*.coma`, `.why3find` and `.cargo`;
  - for a dev build of Creusot, `.cargo/config.toml`, which points `creusot-std` at the local checkout.
- **Options:** `--main` adds `main.rs`, `--tests` adds `tests/test.rs`, and `--no-std` sets up a no-std crate.

**How it plays in the video:**
- A terminal: `$ cargo creusot new project-name`. A file tree grows: `project-name/` with `Cargo.toml`, `why3find.json`, `.gitignore`, `src/lib.rs`. Each file gets a one-line tag. `why3find.json` gets "prover settings, leave it alone".
- One dim line: `--main`, `--tests` and `--no-std` exist.

---

## 4. The contract *[Quick start: the example; Tutorial, "My first contract"; Basic concepts]*

**What the source covers:**
```rust
use creusot_std::prelude::*;

#[requires(a@ < i64::MAX@)]
#[ensures(result@ == a@ + 1)]
pub fn add_one(a: i64) -> i64 {
    a + 1
}
```
- A contract has preconditions (`requires`: what callers must guarantee) and postconditions (`ensures`: what the function guarantees). The return value is called `result`.
- `@` is the view operator: it maps a Rust value to a mathematical one. For `i64`, `a@` is an `Int`, an unbounded mathematical integer. Arithmetic in contracts is on `Int`, so `x < x + 1` is always true there, which isn't so for machine integers.
- A function satisfies its contract when, for every input satisfying the preconditions, the result satisfies the postconditions.
- In a normal build the Creusot attributes erase themselves. The crate must `use creusot_std::prelude::*` (Basic concepts).

**How it plays in the video:**
- The template builds line by line: the `use` line, then `requires`, `ensures` and the body. `requires` is gold ("what the caller must promise"), `ensures` is green ("what the function promises back"), and `result` is lit.
- **The view operator:** `a` as a fixed-width box with a ceiling (`i64::MAX` = 9,223,372,036,854,775,807), and `a@` as a point on an endless number line. "Contracts talk about the number line."
- The contract read aloud as one sentence: "for every `a` below the maximum, the result, as a number, is `a` plus one."
- **Erasure:** a `cargo build` beside it, where the two attribute lines grey out: "ordinary builds ignore them."
- **Pause beat:** "Why `<` and not `≤`?" Answer: if `a` equals `i64::MAX`, then `a + 1` overflows, and the function would panic in a debug build. `<` keeps `a + 1` within range.

---

## 5. `cargo creusot`: compile and prove *[Quick start: "Compile and prove"; Tutorial, Why3 IDE goals]*

**What the source covers:** `cargo creusot` compiles the crate to Coma, then runs provers on the verification conditions via Why3find. A successful run means every function in the package satisfies its contract, for every argument that satisfies the preconditions.

**Check:**
- **Which goals `add_one` produces.** The source never lists them. The goal labels are taken from the tutorial's own description of `sum_up_to`, where each `+` on machine integers gives an `[integer overflow]` goal and the postcondition gives a `[<fn> ensures]` goal. So `add_one` has two goals, `[integer overflow]` for `a + 1` and `[add_one ensures]`. The frame labels this "the goals, in outline", not captured output.
- **Where files go:** Coma files go under `verif/` (`OUTPUT_PREFIX` in `main.rs`), named by crate and path. The tutorial's example is `verif/creusot_tutorial_rlib/creusot_tutorial/sum_up_to.coma`. Proof results go in a `proof.json` in a directory beside each Coma file (`find_dangling` in `main.rs`).
- **What gets committed:** the generated `.gitignore` excludes `*.coma` but not `proof.json`. So Coma files are rebuilt on every run, while the proofs found are kept with the code.

**How it plays in the video:**
- The terminal: `$ cargo creusot`, then two progress bars: "compile to Coma", then "prove". Both end in green, and the final line is a ✓.
- **Two goals as tickets:** `[integer overflow] a + 1`, which uses the `requires` and gets a green tick, and `[add_one ensures]`, which checks `result@ == a@ + 1` and gets a green tick. An arrow from the `requires` line to the overflow ticket shows "this is what the precondition is for".
- **The files:** `verif/project_name_rlib/project_name/add_one.coma` (dashed, "rebuilt every run, git-ignored"), and next to it `add_one/proof.json` (solid, "kept: the proofs found").
- A green band: "for every a the precondition allows, the contract holds."

---

## 6. One step at a time *[Quick start: the numbered list]*

**What the source covers:** the two steps can be run separately. `--only=coma` only compiles. `--only=prove` only runs Why3find. You can also run proof search on specific Coma files under `verif/`, and several files can be given at once.

**Check:**
- **What `--only` does:** `--only=coma` also typechecks the contracts ("Only typecheck and compile to Coma, no provers", pp. 79–80). `--only=prove` may prove stale Coma files ("your Coma files may be out of date!").
- **Patterns, not only paths.** The page shows `verif/[COMA_FILE]` paths. The argument is a *pattern*: a name (`add_one`), a module path with wildcards (`project_name::*`, `m/*/f`), or a whole path ending in `.coma` (`why3find_wrapper.rs`, `SPattern`). The video shows the short name and says a path works too.

**How it plays in the video:**
- A switchboard with three positions: `cargo creusot` (both lights), `--only=coma` (compile only: "fast; checks the contracts are well-formed"), and `--only=prove` (prove only: "careful: may prove stale Coma").
- **Narrowing:** `$ cargo creusot add_one` lights one Coma card out of many, with "a name, a pattern like `project_name::*`, or a path under `verif/`".

---

## 7. When a proof fails *[Quick start: `-i`, `--ide-always`, `--replay`; Tutorial, "Inspecting proofs with Why3 IDE"]*

**What the source covers:** `-i` opens the Coma file in the Why3 IDE, but only if the proof fails. `--ide-always` opens it either way. When you know the proof will fail, searching again on every change is slow: `--replay` skips the search and reuses the existing `proof.json`. The Why3 IDE has three panes: on the left, the goal tree (green ticks for proved goals, blue question marks for the rest); top right, the source and a Task tab with the hypotheses and the goal; bottom right, messages.

**Check:**
- **`--replay` still checks.** The page says it reuses `proof.json` "as is". In the code it passes Why3find's `-r` ("Replay proofs only, no update"), and the command-line reference says it checks "if the existing proofs are valid". So it re-runs the saved proofs without searching for new ones and without updating the file. The video says exactly that.
- **`--ide-always` needs a single file.** It fails unless the pattern matches exactly one Coma file (CLI reference). The video's `--ide-always` example names one function. `-i` and `--ide-always` can't be combined (`ProveIdeWhen` is a `multiple = false` group).

**How it plays in the video:**
- **Break it on purpose:** the `ensures` line changes to `result@ == a@ + 2` (rose). `$ cargo creusot` ends in a rose ✗, and the `[add_one ensures]` ticket gets a blue "?".
- **Pause beat:** "Which goal still proves?" Answer: `[integer overflow]`. The body and the precondition didn't change, so `a + 1` still can't overflow. Only the promise about the result is wrong.
- `$ cargo creusot add_one -i`: a three-pane window sketch. On the left the goal tree (one ✓, one blue ?), top right the Task tab (hypothesis `a@ < i64::MAX@` ⊢ goal `a@ + 1 = a@ + 2`), bottom right messages. "-i opens only on failure."
- Two dim cards: `--ide-always` ("open it anyway: one file") and `--replay` ("re-check saved proofs; no new search").

---

## 8. Existing projects, and the older workflow *[Quick start: "Use Creusot in an existing Rust project"; "Legacy workflow with Why3 IDE"]*

**What the source covers:**
- In an existing project, `cargo creusot init` adds `creusot-std` as a dependency. With a dev version of Creusot not installed through Nix, it also writes a local `.cargo/config.toml` pointing at your `creusot-std`.
- The legacy workflow is for old projects with `why3session.xml`: run `cargo creusot --only=coma`, then `cargo creusot why3 ide FILE`. It just launches Why3's IDE on Coma files, so keeping them up to date is up to you. By contrast, `cargo creusot -i` recompiles and searches first.

**Check:**
- **What `init` adds:**
  - When `Cargo.toml` exists, `init` sets the `creusot-std` dependency.
  - It writes `why3find.json`, the `.gitignore` and the cargo config if they're missing. Files that already exist are left alone (`write` uses `create_new`).
  - It writes no source files.
  - The crate also needs `use creusot_std::prelude::*` before it can verify anything (Basic concepts).
- The legacy command is one dim card. It doesn't apply to new projects.

**How it plays in the video:**
- An existing tree (`Cargo.toml`, `src/…`): `$ cargo creusot init` adds `creusot-std` to `Cargo.toml` (green diff line), plus `why3find.json` and `.gitignore`. The `src/` folder stays untouched. Then a note: "add `use creusot_std::prelude::*;` where you write contracts".
- A dim card: "older projects with `why3session.xml`: `cargo creusot why3 ide FILE`, which doesn't recompile; prefer `-i`."

---

## 9. The editor *[Quick start: "Editor configuration"]*

**What the source covers:** rust-analyzer settings (VS Code: `.vscode/settings.json`) that typecheck Pearlite contracts on save and enable go-to-definition inside them:
- `rust-analyzer.check.overrideCommand`: `cargo creusot --only=coma -- --message-format=json`.
- `rust-analyzer.cargo.extraEnv`: `RUSTUP_TOOLCHAIN` set to Creusot's nightly (shown by `cargo creusot version`), and `RUSTFLAGS` set to `--cfg creusot --cfg feature="creusot"`.

`extraEnv` assumes rustup, so it doesn't work under Nix. Enable this only in Creusot projects.

**Check:**
- The page's nightly, `nightly-2026-10-26`, matches `rust-toolchain` at commit 4e12205. It changes with each Creusot version, which is why the page sends you to `cargo creusot version`. The video shows it as an example and says to check yours.

**How it plays in the video:**
- A settings panel with the two keys, each with a one-line gloss: "on save: run the Creusot compiler, not plain `cargo check`" and "so the editor sees contracts the way Creusot does".
- A typo in a contract (`reslt@`) gets a red squiggle on save. "Contract errors show up as you type."
- Dim footnotes: "rustup only; not under Nix" and "only in Creusot projects".

---

## 10. Outro

- **The loop:** write a contract → `cargo creusot` → ✓, or ✗ and then `-i` → fix the code or the contract → around again.
- **What a ✓ means:** the contract holds for every input the precondition allows. It is a statement about all inputs, not a sample.
- **Last line:** "Plus one, proved."

---

## Pause beats

| # | Section | Question | Answer |
|---|---|---|---|
| 1 | §4 | Why `a@ < i64::MAX@` and not `≤`? | At `a = i64::MAX`, `a + 1` overflows; `<` keeps the addition in range |
| 2 | §7 | With `ensures(result@ == a@ + 2)`, which goal still proves? | `[integer overflow]`: the body and the precondition are unchanged; only the ensures goal fails |

## Corrections to the source (summary)

1. `cargo creusot new project-name` creates a directory called `project-name`, not `package-name`.
2. The generated example's parameter is `a` (`LIB_TEMPLATE`), not `x`.
3. `--replay` re-checks the saved proofs without searching or updating. It doesn't reuse `proof.json` unchecked.
4. (Addition, not a fix.) The file argument is a pattern: a function name, a module path with `*`, or a path under `verif/`.
5. (Addition, not a fix.) `cargo creusot init` also adds `why3find.json`, a `.gitignore` and, for dev versions, `.cargo/config.toml` when they are missing. It writes no source files, so add the `use creusot_std::prelude::*;` line yourself.
6. (Note, not a fix.) The editor configuration's nightly date is tied to the Creusot version. Check yours with `cargo creusot version`.

## Open decisions

- The final title. Alternatives: *Contract, Then Prove*; *First Proof with Creusot*.
- Whether to give installation more than one strip, or leave it for a separate video.
- Whether the pipeline frame should name all five provers or just say "SMT solvers".
