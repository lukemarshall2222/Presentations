# Rust In, Proof Out *(working title)*
### From a Rust crate to a first checked proof with Aeneas: the tools, the six steps, and what each file is for

*An outline for a presentation of "From Rust to First Proof: Getting Started" (`documentation/getting-started.md`) from the Aeneas repository, commit 7d2dc39 (2026-12-04). The combined documentation is in `material/aeneas-documentation.md`, lines 65–219. Where the walkthrough leans on ideas it doesn't explain (the `Result` type, `U32`, the `⦃ ⦄` notation, what `step` does), the video takes them from "Aeneas Overview for Proof Engineers" in the same folder (lines 223–686).*

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** The video never says "the documentation", "the guide", "the getting-started page", "the overview", "the README", "skill file", or any section name. It just explains how to do it.
- **Reviewed, not run.** This outline was written from the material only; nothing was built or executed. The six corrections in the Check lists below come from cross-reading the material against itself and against the Aeneas source at the same commit (read, not run).
- **Code on screen is the material's own,** cut to what the frame needs. The Rust function in §5 is the obvious source for the generated Lean the material gives; it is labelled as an example.
- **Mono rules carry over:** ⇒ for steps, never ⟹; write 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min, ≈ 24 frames, in 8 sections. |
| **Assumed audience** | A Rust programmer who has heard of formal verification and maybe seen a proof assistant, but has not used Aeneas. Lean is introduced only as far as one theorem needs: a function call, a type, `theorem … := by …`. |
| **Thesis** | Aeneas lets you prove things about real Rust by turning it into pure Lean code. Getting there is six steps: Charon turns your crate into LLBC, Aeneas turns LLBC into Lean files, you wrap those in a Lean project pinned to the same Lean as Aeneas, you state what a function does as a theorem, you prove it with feedback after every step, and a final build confirms it all. |
| **One-line answer** | Charon, then Aeneas, then a Lean project around the output, then a spec, then `step`, until there are no errors and no `sorry`. |

---

## 1. Cold open: a promise about a Rust function

**What the source covers:** a complete walkthrough from Rust source code to a verified Lean proof using Aeneas.

**How it plays in the video:**
- **Hook:** a five-line Rust function `add_overflow(a: u32, b: u32) -> u32 { a + b }`. Under it, a claim in plain words: "if the sum fits in a u32, this returns the sum, and never panics". A grey question mark: tests can try some inputs, but can a computer check *every* input? Then a green check: yes, as a Lean theorem.
- **Title and road map:** "Rust In, Proof Out", then the pipeline as six numbered stations: Rust → LLBC → Lean → project → spec → proof.

---

## 2. What Aeneas does, in one minute *[Overview §1, §2.3, §3.2, context only]*

**What the source covers:** Aeneas translates Rust programs into pure functional programs, primarily Lean, for formal verification. The pipeline is Rust → Charon (a Rust compiler plugin) → LLBC (Low-Level Borrow Calculus, an intermediate representation) → Aeneas → pure functional code. Rust's ownership rules mean a mutable reference is unique, so Aeneas can turn references into plain values: no heap model, no pointer reasoning. Anything that can go wrong at run time (panic, overflow, out-of-bounds) becomes `fail` in a `Result` type; success is `ok v`. Rust integers become bounded types `U32`, `I64` …, each with `.val`, the plain number inside, and checked arithmetic.

**Check:**
- Only the Lean backend is used here; the other backends (F\*, Coq, HOL4) get one dim line at most.

- **The overview's `incr` example drops a result.** It translates `fn incr(x: &mut i32) -> i32 { *x = *x + 1; *x }` to `def incr (x : I32) : Result I32`, but a function that both returns a value and changes `*x` has to hand back the new `x` as well (the translation returns the updated value of every `&mut` argument). The video uses `fn incr(x: &mut u32) { *x += 1 }`, whose translation really is one value in, one value out: `def incr (x : U32) : Result U32 := x + 1#u32`.

**How it plays in the video:**
- **The pipeline** as a conveyor: a Rust file enters Charon, an LLBC block comes out, enters Aeneas, Lean files come out. You stand at the end with a proof.
- **Why it can work:** a `&mut` arrow from two owners is impossible in Rust; so a reference can be treated as the value it points to. One frame.
- **Result:** a function box with two exits: `ok v` (gold) and `fail` (rose). `a + b` on `U32` takes the fail exit if the sum is over 4,294,967,295.
- **Pause beat:** "What does `add_overflow 4000000000 500000000` give?" Answer: `fail`, because 4,500,000,000 is over `U32.max` = 4,294,967,295.

---

## 3. What you need *[Prerequisites]*

**What the source covers:** four tools: Lean 4 at the version in Aeneas's `backends/lean/lean-toolchain`; Charon, the Rust compiler frontend that produces LLBC; Aeneas itself (`./bin/aeneas`); and lean-lsp-mcp, an MCP server for interactive proof development (`pip install lean-lsp-mcp`).

**Check:**
- lean-lsp-mcp is for AI agents doing the proof work; a person gets the same feedback from the Lean editor plugin. Say so, so a human viewer doesn't think it's required.

**How it plays in the video:** four chips: Lean (pinned version), Charon, Aeneas, and lean-lsp-mcp (marked "for AI agents").

---

## 4. Step 1: Rust to LLBC *[Step 1]*

**What the source covers:** from the crate root (where `Cargo.toml` is), `charon cargo --preset=aeneas --dest-file=my_crate.llbc` compiles the code and writes `my_crate.llbc`, a serialized intermediate representation. Common flags: `--exclude=<path>` skips functions or traits (e.g. `core::fmt::Debug::fmt`); `--opaque=<path>` keeps an item but not its body; `--translate-all-methods` includes all trait method implementations.

**How it plays in the video:**
- A terminal at the crate root; the command, with each part lit in turn: `charon cargo` (run the build through Charon), `--preset=aeneas` (the settings Aeneas expects), `--dest-file` (where to write). A `.llbc` file drops out.
- The three flags as three dials on the conveyor: exclude (item drops off), opaque (item passes as a sealed box: name and type, no body), translate-all-methods (every trait method comes along).

---

## 5. Step 2: LLBC to Lean *[Step 2; Overview §3.1, §4.4]*

**What the source covers:** `aeneas -backend lean my_crate.llbc -dest proofs -subdir /MyCrate/Code -split-files -namespace MyCrate` writes Lean files under `proofs/MyCrate/Code/`: `Types.lean` (Rust types as Lean inductive types), `Funs.lean` (Rust functions as Lean functions returning `Result`), and two templates, `FunsExternal_Template.lean` and `TypesExternal_Template.lean`, with stubs for what Aeneas couldn't translate. Flags: `-dest` output directory, `-subdir` subdirectory within it, `-namespace` Lean namespace prefix, `-split-files`.

**Check:**
- **`-split-files` is described wrongly** as "one file per declaration group". In the Aeneas source (`src/Main.ml`), the flag "splits the definitions between different files for types, functions, etc.", which is what the table of generated files shows. Without it, everything goes into one file. The video says "split types, functions and the templates into separate files".

**How it plays in the video:**
- The command, with each flag lit and labelled.
- Four files fan out into `proofs/MyCrate/Code/`: Types (teal), Funs (blue), and the two templates (dashed, grey) with a "you finish these" tag.
- **What comes out:** the Rust function beside its Lean translation `def add_overflow (a : U32) (b : U32) : Result U32 := a + b`. Arrows match `u32` → `U32`, `-> u32` → `Result U32`. "The return type says: this might fail."

---

## 6. Step 3: a Lean project around the code *[Step 3; Overview §3.1, §5]*

**What the source covers:** in `proofs/`: `lakefile.lean`, `lean-toolchain`, `MyCrate.lean` (the module root, importing everything), and `MyCrate/` with `Code/` (generated), `Spec/` (your pure specifications) and `Properties/` (your proofs). Copy `lean-toolchain` from Aeneas's `backends/lean/`. The lakefile says `require aeneas from "/path/to/aeneas/backends/lean"` and declares the package and a default library target `MyCrate`. Copy each `_Template` file to the name without `_Template` and fill in the external definitions: models of functions Aeneas couldn't translate (FFI, standard-library internals).

**Check:**
- Why copy the templates instead of editing them: Aeneas regenerates the `_Template` files on every run but never overwrites `TypesExternal.lean` / `FunsExternal.lean` (Overview §3.1). That's the reason to give, and it's not in the walkthrough itself.
- Why the toolchain must match: the Aeneas Lean library is compiled with one Lean version, and a project can only use a library built for the Lean it runs.

**How it plays in the video:**
- The folder tree builds row by row, colour-coded: generated (blue), yours (green), config (grey).
- `lean-toolchain`: one line, copied from Aeneas with an arrow; "same Lean as the library".
- `lakefile.lean`: four meaningful lines, the `require aeneas` line lit.
- Templates: Aeneas's run overwrites the `_Template` file (a stamp on it each run); your copy beside it is left alone. Fill in the stubs.

---

## 7. Step 4: the first spec *[Step 4; Overview §4]*

**What the source covers:** `Properties/Basic.lean` imports `Aeneas` and `MyCrate.Code.Funs`, opens `MyCrate`, and states:

```lean
@[step]
theorem add_overflow_spec (a b : U32) (h : a.val + b.val ≤ U32.max) :
  add_overflow a b ⦃ c => c.val = a.val + b.val ⦄ := by
  unfold add_overflow
  step
```

`import Aeneas` brings in the tactics and primitives; `@[step]` registers the theorem for the `step` tactic; `⦃ c => … ⦄` is the weakest-precondition notation: the function succeeds and its result `c` satisfies … . The proof unfolds the definition, and `step` applies the spec of `U32` addition, using `h` for the overflow check (Overview §4.4).

**Check:**
- **`#setup_aeneas_simps` is deprecated.** The walkthrough puts it in the file and calls it a key element. In Aeneas's source at this commit (`backends/lean/Aeneas/Tactic/Setup.lean`), the command has printed a deprecation warning since May 2026. It still runs, so the walkthrough's file still works, but the video leaves it out and mentions it once as a line you may meet in older examples.
- **The bound is `≤`, not `<`.** The walkthrough's `a.val + b.val ≤ U32.max` is exactly "the sum fits". The overview's version of this example uses `<`, which is stronger than needed (it rules out a sum of exactly `U32.max`). The video uses `≤` and says why.

**How it plays in the video:**
- The theorem builds a part at a time: the name; the arguments `(a b : U32)`; the hypothesis `h` ("if the sum fits"); the claim `add_overflow a b ⦃ c => c.val = a.val + b.val ⦄`, read aloud as "add_overflow succeeds, and its result c has value a plus b".
- **Pause beat:** "Could you drop `h`?" Answer: no. With `a = b = U32.max` the sum doesn't fit, the call fails, and there is no `c` to talk about.
- `@[step]` as a card filed in a drawer labelled `step`: callers of `add_overflow` reuse this spec without re-proving it.
- The proof: `unfold add_overflow` (the goal becomes `(a + b) ⦃ … ⦄`), then `step` (it finds the addition spec, uses `h`, the goal closes). Infoview: "No goals".
- One short dim line: older examples have a `#setup_aeneas_simps` line; it's deprecated now.

---

## 8. Steps 5 and 6: proving with feedback, then building *[Step 5, Step 6, Checklist]*

**What the source covers:** use lean-lsp-mcp for interactive proof development: tools like `lean_goal` and `lean_diagnostic_messages` show the proof state and errors with sub-second feedback. Install it with `pip install lean-lsp-mcp` (or `uvx lean-lsp-mcp`). "Zero errors + zero sorry = proof complete." Then `cd proofs && lake build`. The checklist: the `.llbc` is produced; `Types.lean` and `Funs.lean` are generated; the templates are renamed and filled in; `lean-toolchain` matches; the lakefile requires Aeneas; `lake build` succeeds; the first `@[step]` theorem type-checks; the lean-lsp-mcp tools can open and query files.

**Check:**
- **`lean_edit` isn't a lean-lsp-mcp tool.** The walkthrough lists `lean_goal`, `lean_edit` and `lean_diagnostic_messages`; the lean-lsp-mcp reference in the same folder lists `lean_goal`, `lean_diagnostic_messages`, `lean_hover_info`, `lean_multi_attempt`, `lean_code_actions`, `lean_verify` and others, but no `lean_edit`. The video names `lean_goal`, `lean_diagnostic_messages` and `lean_multi_attempt`.
- **Build once first, not only last.** The walkthrough puts `lake build` at the end, but its own checklist expects the generated code to build before the first theorem, and the lean-lsp-mcp reference says to run `lake build` before the first interactive use, or the first query times out compiling dependencies. The video builds twice: once after step 3 (the generated code compiles, the dependencies are ready) and once at the end.
- "Zero sorry" means in your proofs *and* in anything they rely on: a template stub left unfilled is a hole too. `lean_verify` reports axiom use.

**How it plays in the video:**
- The loop: edit → goal and errors shown → edit, each turn under a second. Two windows: a person in the editor with the infoview; an agent calling `lean_goal`, `lean_diagnostic_messages`, `lean_multi_attempt`.
- "Done" as two counters: errors 0, sorry 0, both green.
- `lake build`: once early, once at the end.
- **Checklist** as eight ticks that land one by one.

---

## 9. Outro

- **Recap:** the six stations again, each with its one command or file.
- **What this buys you:** a checked fact about the real Rust function, for every input, and a `@[step]` spec that the next proof up can reuse.
- **Last line:** "Rust in, proof out."

---

## Pause beats

| # | Section | Question | Answer |
|---|---|---|---|
| 1 | §2 | What does `add_overflow 4000000000 500000000` give? | `fail`: 4,500,000,000 is over `U32.max` = 4,294,967,295 |
| 2 | §7 | Could you drop the hypothesis `h`? | No: for `a = b = U32.max` the call fails, so no result `c` exists |

## Corrections to the source (summary)

1. `-split-files` splits types, functions and templates into separate files; it does not make one file per declaration group.
2. `#setup_aeneas_simps` has been deprecated since May 2026 (it warns); the first proof doesn't need it.
3. The no-overflow bound is `a.val + b.val ≤ U32.max`; the overview's `<` is stronger than needed.
4. lean-lsp-mcp has no `lean_edit` tool.
5. Run `lake build` once before interactive proving as well as at the end.
6. The overview's `incr` example (not used in the video) leaves out the updated `x` from its result.

## Open decisions

- Final title (alternatives: *Six Steps to a Proof*, *Charon, Aeneas, Lean*).
- Whether to keep the one-minute "what Aeneas does" section, or assume the viewer already knows.
