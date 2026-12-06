# verus-cov: what it can do, how it does it, and where it stops

**Project:** `../Kiro-experimentation/proof-coverage`: a Rust workspace of 8 crates (about 88k lines with tests), plus a patch to Verus and a VS Code extension.

**State read:** 2026-12-05. Report schema 2.2.0, sidecar format 6.

**How this was built:**
- The analysis core (`verus-cov-core`) was read directly.
- The Verus driver and patch, the trust/report/model crates, and the solver/CLI/editor were read file by file. Claims that mattered were spot-checked.
- The tool was run on `examples/tutorial`. It reproduced the README's output exactly.
- `cargo test --workspace` was run (results in §5).

Paths below are relative to the project root.

---

## 1. In one paragraph

`verus-cov` is **proof coverage** for [Verus](https://github.com/verus-lang/verus). Test coverage asks which code the tests ran. This tool asks which code the proofs used.

You run it in place of `verus`. When the crate verifies, it reports a status for every statement and every `requires`, `ensures`, `invariant` and `decreases` clause:
- some proof **needed** it, or
- every proof went through **without** it.

It also reports:
- vacuous proofs;
- the trusted base;
- coverage totals per function, module and crate.

To find all this, it turns each source element's assumptions into **switches** inside Verus's SMT queries. It then asks Z3 which switches each goal's proof actually needs.

---

## 2. Capabilities

### 2.1 Per-element proof coverage

**What counts as an element.** Six kinds (`crates/verus-cov-model/src/source.rs:39`):
- exec statement
- proof statement
- `requires` clause
- `ensures` clause
- loop `invariant` clause
- `decreases` clause

Closure clauses, assert-by clauses and the requires/ensures of loops are elements too.

**Goal kinds and categories.** Every goal (a *proof obligation*) has one of nine kinds. Each kind maps to a category by a fixed function (`verus-cov-model/src/obligation.rs:60`):

| Category | Goal kinds |
|---|---|
| **Spec** | postcondition, assertion, loop invariant, callee precondition |
| **Safety** | arithmetic overflow, division by zero, bounds, termination |
| **Unclassified** | goal notes not in the pinned table (type invariants, `open_invariant`, atomic updates, ...) |

**Statuses per category.** Each element gets one status in each of the three categories. So a statement needed only to avoid an overflow does not count as support for the spec.

| Status | Meaning | Evidence |
|---|---|---|
| `necessary` | Some goal's proof failed (sat/incomplete) with it switched off | that check |
| `redundant` | It was in Z3's first proof, but the goal still proved with it off | an `unsat` check with it off |
| `unused` | It was not in the unsat core of any goal | the confirmation check (`unsat` with only the core on) |
| `unused` / `no_hypothesis_occurrence` | It appears in no query of that category at all | none needed |
| `assumed_necessary` + reason | The tool couldn't tell, so it plays safe | depends on the reason (10 reasons) |
| `trusted` / `not_verified` | Trusted code (`assume`, `external_body` specs), or code Verus doesn't check | from source syntax |

**Coverage ratio.** `(necessary + assumed) / (necessary + assumed + redundant + unused)`, per category. It is computed for each function, module and crate from summed counts (`verus-cov-model/src/report.rs:480`).

### 2.2 Vacuity warnings

- **Unsatisfiable preconditions.**
  - One extra check per function asks whether its `requires` clauses can all hold at once, together with the background facts and type constraints (`crates/verus-cov-core/src/vacuity/precondition.rs`).
  - If they can't, every proof of that function holds vacuously.
  - Tutorial: `impossible` has `x > 5, x < 3`.
- **Body-independent postconditions.**
  - Flags an `ensures` clause proved from the function's `requires` clauses alone, without any part of the body (`vacuity/body_independence.rs`).
  - Tutorial: `next` has `requires x < 5` and `ensures x < 10`.
  - Bit-vector functions and consts are exempt.

Neither check changes any status.

### 2.3 Trusted base

**Function classes.** Each function is `verified`, `external_body`, `external` or `contains_assume` (`crates/verus-cov-trust/src/function_class.rs`). The rules mirror Verus's own `external.rs`:
- module, impl and trait attributes;
- `verus!` opt-in;
- nested items;
- axiom and `assume_specification` forms.

**Element trust classes** (`trust_class.rs`):
- `external_body` specs and `assume`/`admit` statements are `trusted`.
- External code and functions excluded by `--verify-*` are `not_verified`.

**Unknown attributes.** An attribute not on the 117-entry known list for the pinned Verus commit puts the function in the trusted base, with a diagnostic. The same happens for a construct the parser couldn't inspect, such as an unknown macro (`mapper.rs:99-182`).

**Report contents.** The report lists:
- each trusted element, with the goals that rely on it (`covered_obligations`);
- the line counts of trusted bodies;
- per-module counts.

### 2.4 Exec functions with no `ensures`

These get a flag (`missing_ensures.rs`). A trait method whose trait is declared outside the crate gets `trait_spec_unknown` instead.

### 2.5 When the crate does not verify

- No checks run.
- The report has `result_status: verification_failed` and the failed goals, sorted by span.
- The terminal lists up to 10 of them.
- The exit code is 1.

### 2.6 Output, CI and settings

**JSON report.**
- `verus-cov-report.json`, versioned by a JSON Schema. Schemas 1.0.0 to 2.2.0 are embedded, and all of them still parse.
- It contains every element, goal, check record (enabled labels, result, resource limit and use, time), status, rollup and warning.
- Every `redundant` or `unused` status points at the `unsat` check that backs it.

**Writing.**
- The write is atomic: temp file, fsync, then rename.
- It refuses to overwrite a source file.

**Terminal and exit codes.**
- A terminal summary of at most 20 lines.
- Exit codes: 0 verified, 1 verification failed, 2 usage, 3 Verus error, 4 unsupported setup, 5 report write, 6 internal.

**Options.** Every option starts with `--verus-cov-`; everything else goes to Verus.

| Option | Default |
|---|---|
| shrinking on/off | on |
| cost multiplier | 3 |
| time budget | 10 × the Verus run time, capped at 30 min |
| seed | 0 |
| jobs | one per core |
| output path | `verus-cov-report.json` |

**Determinism.** With the same inputs and seed, the statuses are the same whatever `jobs` is set to, unless the time budget runs out.

### 2.7 `cargo verus-cov`

This is a Cargo wrapper (`crates/verus-cov-cli/src/bin/cargo-verus-cov.rs`, `cargo.rs`).

**One package:**
1. Reads `cargo metadata`.
2. Re-implements Cargo's resolver-2 feature resolution.
3. Picks the lib, or the only bin.
4. Builds non-Verus dependencies.
5. Exports each Verus dependency's `.vir`.
6. Runs `verus-cov` with the right `--extern`, `--import` and `--cfg` flags.

**`--workspace`.**
- Runs each member one after another.
- Merges the reports into `verus-cov-workspace.json`, keeping the strongest status per element.
- With `--track`, it is meant to record which ensures clauses of the other members a member's proofs use. See §4.3: this is not in the committed patch.

### 2.8 VS Code extension (`editors/vscode`)

**What it shows:**
- Colours the code from the report:
  - red: unused or redundant exec code, and unverified code;
  - orange: trusted code;
  - grey (optional): unused or redundant proof text.
- Gutter icons and overview-ruler marks.
- Hovers with the status, its reason and its meaning.
- A status bar to switch between spec and safety.
- Commands to jump to the next or previous uncovered span.

**How it reads reports:**
- It finds reports by glob and watches them.
- It dims files edited since the run started.
- It converts the report's column units to the editor's.

### 2.9 What the tutorial crate shows

The tutorial is 32 elements; the report has 18 goals and 70 Z3 checks.

| Function | Finding |
|---|---|
| `square` | `assert(v < 20)` is unused (dead proof text). The lemma call is needed. |
| `clamp` | `requires hi > 0` is unused for the spec: `r <= hi` holds without it. |
| `count_up` | `invariant i >= 0` is unused (trivial for `u32`). `decreases` is needed only by the safety goal (termination). |
| `next` | Its ensures follows from its requires alone (body-independent). The body `x + 1` is unused. |
| `impossible` | Contradictory requires, so it is vacuous. |
| `increment_unchecked` | `assume(x < 100)` is trusted and listed with the goals that rely on it. |
| `read_sensor` | `external_body`: its spec is trusted and its body is `not_verified`. |
| `log_value` | It appears in no query (`no_hypothesis_occurrence`). |

Spec coverage was 58.62% and safety coverage 20.69%.

Every `ensures` clause shows `unused`, because nothing in the crate calls these functions. That is the per-crate limitation of §4.1 in action.

---

## 3. How it does it

### 3.1 The pipeline (`crates/verus-cov-cli/src/pipeline.rs`)

1. **Split the arguments**: `--verus-cov-*` options versus Verus arguments.
2. **Reject denied Verus flags** (§4.5).
3. **Preflight:**
   - find `verus` on `PATH` and its Z3;
   - check that Verus is one of two pinned *patched* commits (via a `PATCH_SHA256` file beside the binary);
   - check that Z3 is 4.16.0;
   - hash the Z3 binary.
4. **Run Verus once, with labeling on** (`VERUS_COV_DIR` set).
   - If any goal fails, run Verus again *without* labels; that run decides.
   - If the clean run verifies, the label-only failures go on as warnings. Their goals mostly become `instrumentation_divergence`.
5. **Read the sidecar and build the source model**, then **classify trust**.
6. **Analyze each goal** with Z3 (§3.4–3.6), in parallel workers.
7. **Run the vacuity checks**, compute rollups, write the report, print the summary.

### 3.2 The Verus patch: putting switches into the SMT (`crates/verus-cov-verus/primary-patch/verus.patch`)

About 1,670 added lines across Verus's `vir`, `air` and `rust_verify` layers. Everything is off unless `VERUS_COV_DIR` is set.

**Elements.** One element per span id of each clause, block statement, tail, loop invariant/decreases, assert-by requires and closure requires/ensures.

**Labels.** Each element gets a Boolean label `cov%v<span id>`.

**Guards.**
- Every assumption an element contributes becomes `(=> L h)`, or `(=> (and L1 … Ln) h)` when it has several owners.
- Switching off any one owner's label frees the guard. That is equivalent to deleting the assumption.
- With every label on, the query is equivalent to the original.
- `assume(false)` becomes `(not L)`.

**Classification.** Every assertion is one of:
- **Prelude**: Verus's own background (fuel, type invariants, library axioms). Always on, no switch.
- **Control flow.**
- **Hypothesis**: guarded.
- **Uncertain**: could not be classified. Counted as an *unattributed hypothesis*.

**Sidecar.** The patch writes JSON: `elements.json`, plus one `queries-<n>.json` per AIR context. These hold the SMT text with check-sat, push/pop and rlimit commands stripped, the goal offset, and each goal's label and note.

### 3.3 Mapping back to source (`crates/verus-cov-verus/src/source_model/`, `primary/elements.rs`)

**Parsing the crate itself:**
- Files are parsed with `verus_syn`, the syn fork pinned to the Verus commit, with an upstream-`syn` fallback.
- The file set comes from rustc dep-info.
- `#[cfg]` is evaluated with `verus_keep_ghost` true.
- Literal `macro_rules` invocations are expanded.

**Mapping.** Each VIR element is mapped to the innermost compatible source element whose span contains its anchor. The outermost macro call site serves as the anchor.

**Failures.**
- An unmapped element's label is replaced by `true`, so its hypotheses become unattributed.
- Goals from std `#[derive]` code are dropped.
- Consts and derive code are treated as Prelude.

### 3.4 Finding and classifying goals (`crates/verus-cov-verus/src/obligations/`, `pinned.rs`)

- There is one goal per `%%location_label%%N` in each counted query.
- The kind comes from Verus's error-note text, using a table pinned to the commit. Index preconditions map to `bounds`; notes not in the table map to `unclassified`.
- Goals Verus checks once per pointer width carry a width of 32 or 64.

### 3.5 Per-goal checks (`crates/verus-cov-core/src/checks.rs`, `shrink.rs`)

Each goal runs a fixed sequence of checks, one Z3 session per goal.

**1. Initial check.**
- Every label is on and an unsat core is requested.
- Resource limit: `max(2L, L + 100,000)`, where L is the limit of Verus's own run.
- If the result is not unsat, every labeled element gets `assumed_necessary / instrumentation_divergence`.
- An unsat answer with a missing or foreign core is downgraded to `solver_error`.

**2. Confirmation check.**
- Only the core's labels are on.
- Limit: `clamp(ceil(3 × baseline cost), 10,000, 2³²−1)`.
- If unsat: every label outside the core is `unused`, backed by this check.

**3. Shrinking pass.**
- Labels in the core are tried one at a time, in source order, starting from the core.
- **Unsat:** the label stays off (`redundant`). The removal is cumulative: later checks run with it off.
- **Sat / incomplete:** the label goes back on (`necessary`).
- **Unknown / limit / error:** `assumed_necessary` with that reason.
- At most one check per core label. It is a bounded pass, not a search for a minimum.
- The final core is checked against invariants: it must equal the start minus the removed labels, and the last unsat check must have exactly the final core on. A violation is an internal error, never a status.

**4. Fallback pass** (when the confirmation check is not unsat).
- Starts from *all* labels.
- Labels outside Z3's unconfirmed core are tried first, in **groups** that double after unsat and halve otherwise. About `log₂ n` checks for n removable labels.
- Runs in a second round, so it doesn't eat the budget of confirmed goals.

**5. External pass.** For ensures clauses of tracked crates:
- one check with all of them off;
- then one check per clause.

### 3.6 Turning check results into statuses (`obligation_status.rs`, `element_status.rs`)

**Per goal and element**, the first matching rule applies:

| Rule | Status |
|---|---|
| unsupported construct | `assumed / unsupported_feature` |
| unlabelable | `assumed / unlabelable` |
| initial check not unsat | `assumed / instrumentation_divergence` |
| confirmation check not unsat | `assumed / core_not_confirmed` |
| outside the core | `unused` |
| shrinking disabled | `assumed / shrinking_disabled` |
| shrink check completed | that check's result |
| otherwise | `assumed / budget_exhausted` |

Then, if the query had any **unattributed hypothesis**, `redundant` and `unused` become `assumed / unattributed_hypothesis`. A claim of non-use is only made when every assumption in the query could be switched off.

**Per element and category:**
1. Trusted or not-verified wins.
2. Otherwise `necessary` if any goal needed it.
3. Otherwise `assumed`, with the reason chosen by a fixed precedence.
4. Otherwise `redundant` or `unused`, but only if *no* goal in that category had an unattributed hypothesis or an unsupported construct.

**Invariant checks** guard every rule: unsat backing, complete disabling, one status per pair, and element soundness.

### 3.7 Driving Z3 (`crates/verus-cov-solver/`)

**The process.**
- One `z3 -smt2 -in` process per worker.
- Every check sends `(reset)` and the whole query again. There is no push/pop, so a check's answer depends only on its query, labels, limit and seed.
- Labels are switched with `(check-sat-assuming (L1 … Ln))`.

**Cost and limits.**
- Cost is the change in `rlimit-count`, which is deterministic.
- No Z3 timeouts or threads are used, because they make that count nondeterministic.
- `unknown` at or over the limit counts as `resource_limit_exceeded`, because Z3 4.16 reports such a stop as an incomplete-quantifiers result.

**Optional `z3fork` helper** (C, links libz3).
- Parses the query once, then `fork()`s a child per check.
- About 1.5–2× faster on crates that are quick to solve; no gain on slow ones.
- Verdicts are identical, but resource counts differ by up to ~300 units.

**Time budget** (`crates/verus-cov-core/src/budget.rs`).
- Counts wall-clock busy time of shrink checks only; overlapping checks are charged once.
- When it runs out, running checks get SIGINT, then are killed within 1 s, and become `stopped`.
- Labels not yet tried get `budget_exhausted`.

**Parallelism.**
- Goals run on scoped worker threads, which pull goals from a shared counter.
- Results are merged in identifier order, so they don't depend on the job count.

### 3.8 How it was engineered

- **Spec-driven.** Kiro specs live in `.kiro/specs/verus-cov/`: requirements, design and tasks, about 2,700 lines. Seven measurement spikes and a dated decision log are in `spikes/DECISIONS.md`.
- **Pure core.** The core is written against `SolverSession`, `VerusDriver` and `Clock` traits, so it runs with a mock solver and a simulated clock.
- **Property tests.** 46 numbered properties (`prop_01` … `prop_46`) check invariants against generated inputs: shrinking invariants, status precedence, soundness of `unused`, schema round-trips, atomic writes, determinism under seeds and jobs.
- **Integration tests.** Tests against the real patched Verus need `VERUS_COV_INTEGRATION=1`.

---

## 4. Current limitations

### 4.1 What the answers mean

- **`necessary` over-approximates.**
  - The pass is one bounded sweep in a fixed order, not a minimal-core search.
  - An element marked necessary may be replaceable by another one.
  - `incomplete` counts as necessary.
- **"Switched off" is not "deleted".**
  - The element's terms stay in the query, so an assert that only supplies a trigger term can show as `unused` and still be needed.
  - The README reports 1 such case in 144 deletions on a 15k-line crate.
- **Results are per crate.**
  - An `ensures` used only by callers in other crates shows `unused`; in the tutorial, every `ensures` does.
  - Cross-crate tracking is unfinished (§4.3).
- **Safety coverage is low by design.** Overflow and bounds goals need few facts, and 29–51% of elements of real crates appear in no safety query.
- **Unattributed hypotheses.** Anything the patch can't attribute blocks every `redundant` or `unused` claim in that goal's category. On real crates this can turn many results into `assumed_necessary`.

### 4.2 Goals and constructs it does not analyze

- **Goals Verus proves without Z3:** `by (compute)` and `integer_ring`.
- **Std `#[derive]` code:** its goals are dropped.
- **Goal notes not in the pinned table:** they become `unclassified`. In a failing run, an error note outside both lists makes the whole run a Verus error (exit 3). Both lists are audited, not proven complete.
- **Macros:** only `macro_rules` invocations that match a rule with no `$` token-for-token are expanded. Any other macro outside a known-safe list puts its function in the trusted base as "uninspected".
- **Unknown attributes:** anything not on the known list for the pinned commit sends the function to the trusted base.
- **`#[cfg]`:** predicates other than `not`/`all`/`any`/`name = "value"` evaluate to false.
- **Parse fallbacks:** a file only upstream `syn` can parse loses its function bodies (`BodyNotExtracted`).

### 4.3 Paths that exist in the model but are not wired up

- **Unsupported-feature constructs.** Both drivers always pass an empty `unsupported_constructs` list (`primary/mod.rs:175`, `fallback/mod.rs:78`). The `unsupported_feature` status for constructs is reached only through trust-mapper diagnostics.
- **Unlabelable elements.** The committed patches always write `unlabelable: Vec::new()`, so `assumed / unlabelable` never arises from the primary driver.
- **Cross-crate tracking** (`--track`, `VERUS_COV_TRACK`):
  - The CLI, the model and `cargo verus-cov` support it.
  - Neither committed `.patch` file implements it.
  - The code exists only in the uncommitted local Verus checkout (`.tools/verus-src/source/vir/src/cov.rs`, modified 2026-12-05 evening).
  - So a fresh `build.sh` build would produce no tracked-crate data.
- **The fallback driver** (parsing Verus's `--log smt` text) is implemented but not selected for either pinned commit. It can't attribute body hypotheses at all, so nearly everything would be `assumed_necessary`, and it gives no goal spans.
- **Placeholders.** The crate-root rule is still a placeholder (D-17), and there is only one goal-ordering option.

### 4.4 Versions and platforms

**Versions.**
- Verus: exactly two commits (`0.2026.10.04.426d8b0` and `0.2026.12.05.6b7d896`). Each must be a patched build from source (about 5 min and 1.1 GB), whose `PATCH_SHA256` must match the pinned hash.
- Z3: 4.16.0 only.
- There is no override.

**The second Verus port:**
- has not been run on a large crate;
- has not been checked for byte-identical SMT with labeling off;
- is skipped by the `cargo verus-cov` tests.

**Porting cost.** Each new Verus version needs a new port. The last one left 16 hunks to merge by hand.

**Platforms.**
- On Unix, the budget stop sends SIGINT first. Elsewhere, every stop kills Z3 outright.
- `z3fork` needs Unix `fork`, and its build script pins only Darwin-arm64.
- Cross-machine determinism of the resource counts is untested (one of the open items in the decision log).

### 4.5 Verus flags it refuses

These give exit 4 (`pinned.rs:629-691`):
- `--log-dir`, `--error-format`, `--profile`, `--profile-all`
- `-V capture-profiles`, `-V debug`, `-V axiom-usage-info`, `-V cvc5` (Z3 only), `-V no-solver-version-check`, `-V allow-inline-air`, `-V ignore-unexpected-smt`
- `--no-lifetime`, `--no-erasure-check`, `--no-external-by-default`
- any `--smt-option …random_seed`

### 4.6 Cost

- **Checks per goal:** 2 + one per element of its first core.
- **Measured slowdown** on eight real crates: 4–25× Verus alone, or 3–11× with `z3fork`.
- **Slow-to-solve crates gain nothing.** A 20k-line kernel crate takes 19 min with a 15-min budget. Finishing every check takes 31 min, mostly one goal with 146 elements.
- **Budget runs out often.** The default budget (10× Verus time, max 30 min) was raised on 2026-12-05 because real crates ran out. Anything not checked in time becomes `assumed_necessary / budget_exhausted`.
- **A goal that fails only with labels** costs one extra full Verus run.

### 4.7 Tooling

**`cargo verus-cov`:**
- Always `--locked`.
- Needs pre-built patched std, alloc and nostd roots.
- Refuses packages with no lib and several bins.
- `--workspace` runs members sequentially, silently skips non-Verus and multi-bin members, and writes no summary if any member fails.

**Editor:**
- Reads schema 2.x only, and silently skips unknown status values.
- Can't show the `unclassified` category.
- Staleness is an mtime heuristic.

**Overhead benchmark:** two small placeholder fixtures only.

---

## 5. Test suite

`cargo test --workspace` on 2026-12-05: **880 passed, 0 failed, 0 ignored**, across 83 test binaries.

This run did not set `VERUS_COV_INTEGRATION=1`. The tests that drive the real patched Verus return early without it, and they count as passes. So this run exercised the pure core, the mock-solver properties and the report layer, not the Verus driver end to end. The tutorial run in §2.9 did exercise it end to end.

## 6. Open items the project records itself (`spikes/DECISIONS.md`, "Still open")

- Cross-machine determinism of `rlimit-count`.
- Completeness of the unlisted-goal-note list, especially for the second Verus version.
- The second Verus version on a large crate, and byte-identical SMT with labeling off.
- The few-unit resource differences between `z3fork` and the `z3` executable.
