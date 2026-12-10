# Model-Checked Rust *(working title for the series)*
### Checking Rust code with Kani: proof harnesses, nondeterministic inputs, reading the results, and the features that make bounded proofs scale, applying it to real code, how Kani itself is built and tested, and what its verdicts assume, in eight standalone videos

*An outline for a five-video series on the Kani book, "The Kani Rust Verifier" (model-checking.github.io/kani, printed 2026-12-05 as `material/Kani-guide.pdf`, 199 pages). It covers the book's first three sections that teach the tool: Getting started (from "Using Kani" on; installation is left out), the Tutorial, and the Reference. The Crates documentation page is skipped. The text was read from the book's Markdown source (model-checking/kani commit 02261a0, 2026-11-30, `docs/src`) with every included example inlined; the per-video bundles are in `source/part1.md` … `source/part5.md`, made by `source/bundle.py`. Code was checked with Kani 0.68.0 (CBMC 6.11.0).*

This is one outline for all eight videos. Parts 6, 7 and 8 were added on 2026-12-10: Part 6 from the fourth section, Application; Part 7 from the fifth, Developer documentation; and Part 8 from the sixth, Limitations, with the closing FAQ page as its epilogue. The printed PDF includes none of them. Each part is one video, and each is written so it can be watched on its own: anything it needs from another part comes back as a short refresher on screen, never as "as we saw".

The format matches the earlier explainers, and the series is the sibling of Verified Rust: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.
- **Standalone.** A video assumes no other video. It never says "the guide", "the book", "the tutorial", "the reference", "this chapter", "this section", "a later section", "see …", a page title used as a pointer, or a page or section number. Tags like *[pp. 12–27]* are production notes only.
- **Forward references become plain statements.** Where the source says "we'll see later", the video says what is true now, or leaves it out.
- **No people or project-history names on screen** (authors, contributors, the blog, the RFC book, issue numbers). The video is about Kani, not about its documentation.
- **Code is real.** Every code sample that appears on screen was run through Kani 0.68.0, and every piece of output shown is the one that version prints, cut to its key lines with the cut shown as "…". Each part's **Check** notes say what was run and what came back. Where the source is out of date, the video follows the tool and the Check notes say so.
- **Mono rules carry over:** write 1/2, never ½; use ⇒ (not ⟹) for "evaluates to" or "becomes" in mono text.

---

## 0. Production frame

| | |
|---|---|
| **Series** | Eight videos, one per part below. Videos 1–5 were built as "Model-Checked Rust · video N of 5"; videos 6–8, added later, are labelled "Model-Checked Rust · video N", so the built five stay unchanged. Each is about 15–22 min (about 25–35 frames), with two or three pause beats (a 4-second countdown) where the viewer predicts what Kani will report. |
| **Assumed audience** | A Rust programmer: comfortable with ownership, borrowing, `struct`/`enum`, traits, `Vec`, `Option`/`Result`, `cargo test`, and ideally property-based testing. Has never used a model checker, a SAT solver or a formal verification tool. No mathematics beyond "for every input". |
| **Thesis** | Kani checks a Rust function for every value its inputs could take, not just the ones a test picks. You write a proof harness, much like a test, but its inputs come from `kani::any()`; Kani turns the harness and the code it calls into one big logical question and hands it to a SAT solver through CBMC. The answer is either "no input breaks it", or a concrete counterexample. The proof is bounded: loops are unrolled up to a limit, and Kani tells you when the limit was not enough. |
| **One-line answer** | Write a harness, let every input be possible, and let Kani show you the one that breaks your code. |

---

<!-- Each part below was written after its source bundle was read in full and its code was run. Parts follow the book's order. -->

## Part 1. Using Kani and reading its results *[pp. 9–18]*

**Video:** "Read the Verdict" — video 1 of 5 · ≈ 16 min · ≈ 26 frames · pause beats: 3 (§1.5 an `assert!` behind an `if` that can never be true; §1.5 a harness whose two assumptions contradict each other; §1.6 a `cover!` asking for a one-character string made of five valid UTF-8 bytes)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part1/` (the source's example crate copied to `results/`, the crates `align/`, `hostcfg/` and `testsflag/`, and 9 single files in `single/`, with their `.out` files) with Kani 0.68.0 (CBMC 6.11.0). Three output details hold for every run shown below. Every run starts with `Kani Rust Verifier 0.68.0` / `CBMC 6.11.0` and a `warning: use of an unstable feature` block about `#![feature(register_tool)]`; never show the warning. The default (`regular`) format also prints CBMC's progress lines between `Checking harness …` and `RESULTS:` (`Generating GOTO Program`, `Solving with CaDiCaL 3.0.0`, `SAT checker: instance is SATISFIABLE`, …); cut them as "…". Kani indents the `- Status:` lines with a tab; on screen use spaces.

### 1.1 Cold open *[pp. 9, 11]*

**What the source covers:**
- Nothing directly: the source starts with commands. The video opens on a small function of its own so that a harness, `kani::any()` and a verdict are on screen before anything is explained.
  ```rust
  /// Round `x` up to the next multiple of `align`.
  fn round_up(x: u32, align: u32) -> u32 {
      (x + align - 1) / align * align
  }

  #[test]
  fn rounds_up() {
      assert_eq!(round_up(10, 8), 16);
      assert_eq!(round_up(16, 8), 16);
  }

  #[kani::proof]
  fn check_round_up() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      let r = round_up(x, align);
      assert!(r >= x);
  }
  ```

**Check:**
- `single/01b_round_up_test.rs` (the same file with the harness behind `#[cfg(kani)]`), `rustc --test`: `test result: ok. 1 passed; 0 failed`.
- `kani 01_round_up.rs` (3.6 s): seven checks, three of them `FAILURE`:
  ```
  Check 1: round_up.assertion.1
           - Status: FAILURE
           - Description: "attempt to add with overflow"
           - Location: 01_round_up.rs:3:6 in function round_up
  Check 2: round_up.assertion.2
           - Status: FAILURE
           - Description: "attempt to subtract with overflow"
  Check 3: round_up.assertion.3
           - Status: FAILURE
           - Description: "attempt to divide by zero"
  …
  Check 6: check_round_up.assertion.1
           - Status: SUCCESS
           - Description: "assertion failed: r >= x"
  …
  SUMMARY:
   ** 3 of 7 failed
  …
  VERIFICATION:- FAILED
  …
  Complete - 0 successfully verified harnesses, 1 failures, 1 total.
  ```
  The harness's own `assert!(r >= x)` is `SUCCESS`: on every input where `round_up` returns at all, the result is at least `x`. The three failures are checks Kani added itself.
- The failing inputs, from `kani 01_round_up.rs -Z concrete-playback --concrete-playback=print` (`07_playback.out`): add overflow at `x = 4294967295, align = 4294967295`; subtract overflow at `x = 0, align = 0`; divide by zero at `x = 4294967295, align = 0`. Only `align = 0` goes on screen (as the red value picked from the cloud); the playback feature itself is not shown.

**How it plays in the video:**
- A plain Rust editor (no colours yet) with `round_up` and its test. The test runner ticks green. "Two tests, both pass. Ship it?"
- The cloud motif, first appearance: two lilac streams labelled `x: u32` and `align: u32` pour into the blue `round_up` box; a counter under them reads *4,294,967,296 × 4,294,967,296 pairs*. "A test tries the inputs you think of. This video is about a tool that tries all of them."
- The teal harness types itself in below the test, `kani::any()` glowing lilac. The terminal runs `kani round_up.rs`; the slate-grey CBMC machine takes harness and function, hums for a beat (*3.6 s*) and stamps red: `VERIFICATION:- FAILED`. Three red lines slide out: *attempt to add with overflow · attempt to subtract with overflow · attempt to divide by zero*. One red value is picked out of the cloud and held up: `align = 0`. "You didn't write a single check for these. Kani found all three, and it ran nothing."
- Title card: **Read the Verdict** · Model-Checked Rust · video 1 of 5.

**Terms introduced:** Kani (named), proof harness (named), `kani::any()` (named), verification result.

---

### 1.2 A proof harness, and what Kani checks *[p. 11]*

**What the source covers:**
- A **proof harness** is a function annotated with `#[kani::proof]`, much like a test is annotated with `#[test]`. Kani analyses all proof harnesses where `cargo test` would run all tests.
- (`kani::any()` and `kani::assume(…)` are used in the source's cover examples without being defined. The video defines them from what the tool does: `kani::any()` stands for every value of its type; `kani::assume(c)` keeps only the executions where `c` is true.)
- Each harness produces a set of **checks** (also called properties); the harness passes only if every check does.
- The bound, named only: loops are unrolled up to a limit (`--default-unwind <n>`, `#[kani::unwind(n)]`), which can force termination when CBMC would otherwise unwind a loop indefinitely.

**Check:**
- `01_round_up.rs`: 7 checks from one `assert!`: `attempt to add with overflow`, `attempt to subtract with overflow`, `attempt to divide by zero` (twice, once as `assertion`, once as `arithmetic_overflow`), `attempt to multiply with overflow`, `division by zero`, and the user's `assertion failed: r >= x`.
- The fixed function (`03_round_up_checked.rs`, 2.9 s):
  ```rust
  fn round_up(x: u32, align: u32) -> Option<u32> {
      if align == 0 {
          return None;
      }
      Some(x.checked_add(align - 1)? / align * align)
  }

  #[kani::proof]
  fn check_round_up() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      if let Some(r) = round_up(x, align) {
          assert!(r >= x);
          assert!(r - x < align);
      }
  }
  ```
  `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` The extra subtraction `r - x` gets its own overflow check (`attempt to subtract with overflow`, `SUCCESS`).
- With `kani::assume` instead of `Option` (`05_vacuous_cover.rs`, harness `check_round_up_small_fixed`: `assume(align > 0 && align < 8)`, `assume(x < 100 || x > 1000)`, `assume(x < 1_000_000)`): `** 0 of 7 failed`, `SUCCESSFUL` (0.13 s).
- `10_panics.rs`, harness `check_index_and_unwrap` (`a[i]` with `i: usize = kani::any()` on a 3-element array, then `.unwrap()` on an `Option` that can be `None`): `FAILURE` `"index out of bounds: the length is less than or equal to the given index"` and `FAILURE` `"called \`Option::unwrap()\` on a \`None\` value"`; `** 2 of 5 failed`. Confirms the list of automatic checks said in the voice-over.
- `10_panics.rs`, harness `check_loop_bound` (`for i in 0..n` with `n: u8 = kani::any()` under `#[kani::unwind(3)]`): `check_loop_bound.unwind.0` / `FAILURE` / `"unwinding assertion loop 0"`, `VERIFICATION:- FAILED`, then `[Kani] info: Verification output shows one or more unwinding failures.` / `[Kani] tip: Consider increasing the unwinding value or disabling \`--unwinding-assertions\`.` Confirms the outro tease ("Kani tells you when the bound was too small"). The same run also marks the loop's other checks `UNDETERMINED`; not shown.
- Not used: a version asserting `r % align == 0` for all `u32` pairs (`02_round_up_assume.rs`) was still running after 3 minutes and was stopped. Keep `%` of two free `u32`s off screen.

**How it plays in the video:**
- **Test vs harness**, side by side. Left, blue: `#[test] fn rounds_up()` with two fixed inputs drawn as two dots. Right, teal: `#[kani::proof] fn check_round_up()` with `kani::any()` drawn as the lilac cloud. "A harness looks like a test. The difference is where the inputs come from."
- **`kani::any()`**: the line `let align: u32 = kani::any();` alone; the lilac value under it fans out into the whole `u32` range, 0 at one end, 4294967295 at the other. Caption: *not a random value: every value, at once.* "Kani doesn't pick a number. It reasons about all of them together."
- **What gets checked:** the one-line body of `round_up` with each operator lit in turn: `+` (overflow), `-` (overflow), `/` (divide by zero), `*` (overflow), and the harness's `assert!`. Each spawns a small check tag; seven tags stack up beside the code. "You wrote one assertion. Kani adds a check wherever Rust would panic: arithmetic overflow, division by zero, an index out of bounds, an `unwrap` on `None`, and your own asserts."
- **Fix and narrow:** the `Option` version replaces the body; the machine stamps green, `VERIFICATION:- SUCCESSFUL`. Then one gold line drops into a harness: `kani::assume(align > 0 && align < 8);`, and the `align` stream narrows to seven values. "`assume` narrows the cloud. Only inputs that pass it are checked. Remember that: it comes back later." A small gold strip at the bottom: *loops are unrolled up to a bound you set.*

**Terms introduced:** proof harness, `#[kani::proof]`, `kani::any()`, check (property), `kani::assume`, bound (named only).

---

### 1.3 Running Kani: one file, or a whole package *[pp. 9–11]*

**What the source covers:**
- Two ways to run Kani: `kani filename.rs [OPTIONS]` builds one file and checks every harness in it (small examples, learning); `cargo kani [OPTIONS]` works on a Cargo package like `cargo test`, handles dependencies, and is the recommended way for real projects.
- **Common flags** (both commands): `--harness <name>` checks one harness instead of all; `--default-unwind <n>` sets a default loop bound; `--tests` builds in test mode (`cfg(test)` set, dev-dependencies available); `--concrete-playback=[print|inplace]` turns a failure into a unit test (experimental). `cargo kani --help` lists the rest.
- **Defaults in `Cargo.toml`:** flags under `[package.metadata.kani.flags]` (or `[workspace.metadata.kani.flags]`), same names as on the command line, e.g. `default-unwind = "1"`; flags without a value are set with `true`.
- **The build:** Kani sets `cfg(kani)` for the crate and its dependencies, injects the `kani` crate, and sets `cfg(kani_host)` for build scripts and proc-macro crates. A plain `cargo build` doesn't know the `kani` crate, so put harnesses in a `#[cfg(kani)] mod verification { use super::*; … }`, the way tests go in `#[cfg(test)]`. That holds for harnesses under `tests/` too. Since Rust 1.80 the compiler checks `cfg` names; to silence the warning, declare `cfg(kani)` in `[lints.rust] unexpected_cfgs = { level = "warn", check-cfg = ['cfg(kani)'] }`.
- Rust Analyzer setup (a `kani_ra` dependency plus editor settings).

**Check:**
- `align/` (`round_up` from §1.2 in `src/lib.rs`, a `#[cfg(test)]` module, and `#[cfg(kani)] mod verification` with `check_round_up` and `check_align_one`):
  - `cargo build` without the lint config: `warning: unexpected \`cfg\` condition name: \`kani\``, with a help line suggesting the exact `[lints.rust]` entry above. With it: no warning. `cargo test`: `1 passed`.
  - `cargo kani` (3.6 s): `Checking harness verification::check_align_one...`, `Checking harness verification::check_round_up...`, then `Complete - 2 successfully verified harnesses, 0 failures, 2 total.` Harness names carry their module path.
  - `cargo kani --harness check_align_one`: only that harness runs; `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`
  - With `[package.metadata.kani.flags]` `default-unwind = "1"` and `output-format = "terse"`: `cargo kani -v` shows `--unwind 1` passed to `cbmc`, and the output is the terse one (§1.7). Confirms the `Cargo.toml` defaults.
- `hostcfg/` (the same crate plus a `build.rs` that prints which cfg it sees): under `cargo kani` the build script reports `cfg(kani_host) is set`; under `cargo build`, neither. Confirms the build-process claim.
- `testsflag/` (a harness inside `#[cfg(test)] mod tests`): `cargo kani` says `No proof harnesses (functions with #[kani::proof]) were found to verify.`; `cargo kani --tests` finds `tests::check_double` and verifies it.
- **Out of date:** `--concrete-playback` is no longer usable alone: `error: The \`--concrete-playback\` option is unstable and requires \`-Z concrete-playback\` to be used.` (`07_playback_noZ.out`). Not shown in this video.
- Installation was not run here (needs the network): `cargo install --locked kani-verifier`, then `cargo kani setup`.
- Leave out: Rust Analyzer setup (editor configuration with no effect on what Kani reports), `[workspace.metadata.kani.flags]` beyond a mention, concrete playback (a feature with its own workflow; it needs more than a line).

**How it plays in the video:**
- **Install, one line:** a grey strip at the top of the first frame: `cargo install --locked kani-verifier` · `cargo kani setup`. No voice beyond "Kani installs as a cargo plugin."
- **Two commands:** split screen. Left, a single file icon and `kani round_up.rs`: *one file, every harness in it.* Right, a package (folder with `Cargo.toml` and `src/`) and `cargo kani`: *a whole package, dependencies included.* A faint `cargo test` sits behind `cargo kani` and slides out of the way. "If you know `cargo test`, you know `cargo kani`. It finds every harness instead of every test."
- **Where harnesses live:** `src/lib.rs` with blue `round_up`, a `#[cfg(test)] mod tests` block, and a teal `#[cfg(kani)] mod verification` block below it. Two build lanes run from the file. `cargo build`: the teal block fades out, the build ticks green. `cargo kani`: the teal block lights up, a small `kani` crate icon slides in beside it, labelled *injected*, and the harnesses go to the CBMC machine. "Under Kani, `cfg(kani)` is set and the `kani` crate is there. Everywhere else, the harnesses don't exist." A footnote strip: the yellow `unexpected cfg condition name: kani` warning, then the two-line `[lints.rust]` entry that silences it.
- **Flags:** a terminal with `cargo kani --harness check_align_one`; the output scrolls to `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` Beside it a short card of flags: `--harness <name>` *one harness*, `--default-unwind <n>` (gold) *loop bound*, `--tests` *build with cfg(test)*. Then the card flips to its `Cargo.toml` form:
  ```toml
  [package.metadata.kani.flags]
  default-unwind = "1"
  ```
  "Any flag can live in `Cargo.toml` as a default, under the same name."

**Terms introduced:** `kani`, `cargo kani`, `--harness`, `--default-unwind`, `--tests`, `cfg(kani)`, `[package.metadata.kani.flags]`, check-cfg lint.

---

### 1.4 Reading a report *[pp. 13, 17]*

**What the source covers:**
- Each harness's output has a `RESULTS:` list; every check prints `Check N: <name>`, `Status`, `Description`, `Location`. The harness's result follows from the statuses: all checks successful means the harness is successful; otherwise verification fails.
- At the end of each harness, a `SUMMARY:` with the count of failed checks (and unreachable ones), the cover count if there are cover properties, and the verdict line `VERIFICATION:- SUCCESSFUL` or `FAILED`.

**Check:**
- One check, from `01_round_up.rs`, with its four parts:
  ```
  Check 1: round_up.assertion.1
           - Status: FAILURE
           - Description: "attempt to add with overflow"
           - Location: 01_round_up.rs:3:6 in function round_up
  ```
  The name is `<function>.<kind>.<n>`; the function is where the check sits (`round_up`), not the harness.
- After the per-check list, a failing harness lists each failure again (`Failed Checks: attempt to add with overflow` / `File: "01_round_up.rs", line 3, in round_up`), then the verdict and `Verification Time: 3.2800758s`. After all harnesses, `Manual Harness Summary:` names the failures (`Verification failed for - check_round_up`) and ends with the `Complete - …` line. The source doesn't show the `Failed Checks:` lines or the `Manual Harness Summary:` block; both are real in 0.68.0.

**How it plays in the video:**
- **Anatomy of a check:** the four-line `Check 1` block enlarged; labels hang off each part. `Check 1:` *its number in this run* · `round_up.assertion.1` *where it lives* · `Status: FAILURE` (red, ✗) *the answer* · `Description:` *what was checked* · `Location:` *file:line:column*. "Every check has the same four lines. The status is the one that matters."
- **The three levels of verdict**, drawn as nested boxes, bottom-up: many check tags → one harness box with `SUMMARY: ** 3 of 7 failed` and the stamp `VERIFICATION:- FAILED` → the whole-run box with `Complete - 0 successfully verified harnesses, 1 failures, 1 total.` "One failed check fails the harness. The last line counts harnesses." The `Failed Checks:` list slides out of the harness box as a shortcut: *the failures, repeated at the end.*

**Terms introduced:** `RESULTS`, `Status`, `Description`, `Location`, `SUMMARY`, `VERIFICATION:- SUCCESSFUL` / `FAILED`, the `Complete` line.

---

### 1.5 Four results for a check *[pp. 13–15]*

**What the source covers:**
- A check's status is one of four:
  1. `SUCCESS`: the property holds. It may hold **vacuously**: because the check is unreachable, or because the harness is **over-constrained**. Example `success_example`: `sum` of `1..4` is 6, `assert_eq!(sum, 6)` → `SUCCESS`.
  2. `FAILURE`: the property doesn't hold. Example `failure_example`: `let arr = [1, 2, 3]; assert_ne!(arr.len(), 3);` → `FAILURE`.
  3. `UNREACHABLE`: no execution reaches the check, so it holds vacuously; the containing function is unused, or the harness never triggers the condition. Reachability is checked for assert macros, arithmetic overflow, negation overflow, index out of bounds, and divide/remainder by zero. Example `unreachable_example`: `let x = 5; let y = x + 2; if x > y { assert!(x < 8); }` → `UNREACHABLE`.
  4. `UNDETERMINED`: Kani couldn't decide, for example because the program uses a construct Kani doesn't support. Example `undetermined_example`: the assertion after a call to a function with `std::arch::asm!("nop")` → `UNDETERMINED`.

**Check:**
- `results/` (the source's example crate, `cargo kani`, 3 min 38 s in all, almost all of it the cover example of §1.6): `Complete - 5 successfully verified harnesses, 2 failures, 7 total.` (failures: `undetermined_example`, `failure_example`).
- `success_example`: `Check 8: success_example.assertion.2` / `Status: SUCCESS` / `Description: "assertion failed: sum == 6"`; summary `** 0 of 32 failed (1 unreachable)` (the unreachable one is a shift check inside the standard library's formatting code), `SUCCESSFUL`.
- `failure_example`: `Check 1: failure_example.assertion.1` / `FAILURE` / `"assertion failed: arr.len() != 3"`; `** 1 of 1 failed`, `FAILED`.
- `unreachable_example`: `Check 1: unreachable_example.assertion.1` / `SUCCESS` / `"attempt to add with overflow"` (the `x + 2`), `Check 2: unreachable_example.assertion.2` / `UNREACHABLE` / `"assertion failed: x < 8"`; `** 0 of 2 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. **Pause beat 1 answer: `UNREACHABLE`, and the harness passes.**
- `undetermined_example`: `Check 1: unsupp.unsupported_construct.1` / `FAILURE` / `"TerminatorKind::InlineAsm is not currently supported by Kani. …"`, `Check 2: undetermined_example.assertion.1` / `UNDETERMINED` / `"assertion failed: x == 0"`; `** 1 of 2 failed (1 undetermined)`, `VERIFICATION:- FAILED`, then `** WARNING: A Rust construct that is not currently supported by Kani was found to be reachable. Check the results for more details.` Before verification, the build warns `Found the following unsupported constructs: - TerminatorKind::InlineAsm (1)` / `Verification will fail if one or more of these constructs is reachable.` **Correction:** the source shows only the `UNDETERMINED` check; the harness as a whole **fails**, because Kani adds a failing `unsupported_construct` check where the unsupported code is reached. On screen, cut the description after "supported by Kani." (it ends in an issue link).
- The source's `#[feature(asm)]` on `unsupp` draws `warning: crate-level attribute should be an inner attribute`; it is not needed (`asm!` is stable). `08_undetermined_clean.rs` without it gives the same results. Show that version.
- **Out of date:** check numbers and names in the source's printed output don't match 0.68.0: `success_example.assertion.4` is now `Check 8: success_example.assertion.2`; `failure_example.assertion.2` is `Check 1: failure_example.assertion.1`; `undetermined_example.assertion.2` is `undetermined_example.assertion.1`. Statuses and descriptions match. Use the real ones.
- Over-constrained harness (`04_vacuous.rs`): `round_up` from §1.1 with `kani::assume(align > 0 && align < 8); kani::assume(x < 100 && x > 1000);` (the `&&` is a typo for `||`). Result: `round_up.assertion.1`–`.4` (add, subtract, divide, multiply) and `check_round_up_small.assertion.1` (`"assertion failed: r >= x"`) all `UNREACHABLE`; the two CBMC-level checks `round_up.arithmetic_overflow.1` and `round_up.division-by-zero.1` are `SUCCESS`; `** 0 of 7 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` **Pause beat 2 answer: SUCCESSFUL, with nothing actually checked.** So in this version an over-constrained harness mostly shows up as `UNREACHABLE`, not `SUCCESS`; only the checks Kani doesn't test for reachability say `SUCCESS`.

**How it plays in the video:**
- **The four stamps** laid out once as a legend, used for the rest of the video: green ✓ `SUCCESS`, red ✗ `FAILURE`, amber ? `UNREACHABLE`, amber ? `UNDETERMINED`.
- **SUCCESS and FAILURE, one frame:** `success_example` (a three-step loop adding 1, 2, 3; a running total 1, 3, 6 drawn above it) stamps green. `failure_example` (`[1, 2, 3]`, `assert_ne!(arr.len(), 3)`) stamps red. "These two say what you'd expect. The other two are why this video exists."
- **Pause beat 1 (4 s countdown):**
  ```rust
  #[kani::proof]
  fn unreachable_example() {
      let x = 5;
      let y = x + 2;
      if x > y {
          assert!(x < 8);
      }
  }
  ```
  On screen: *What status does Kani give `assert!(x < 8)`?* Countdown ring top-right. Reveal: the path from `let y` forks at the `if`; the branch into it is drawn dashed and goes nowhere (5 is never greater than 7). Amber `UNREACHABLE` on the assert; below it the harness summary `** 0 of 2 failed (1 unreachable)` and a green `VERIFICATION:- SUCCESSFUL`. "No execution gets there. So the assertion was never tested, and the harness still passes."
- **UNDETERMINED:** `unsupp` with `std::arch::asm!("nop")` drawn as a sealed black box; the CBMC machine can't see into it. The assert after the call gets the amber `UNDETERMINED`. Then the twist: a red tag appears on the black box itself, `unsupp.unsupported_construct.1 · FAILURE`, and the harness stamp is red, `VERIFICATION:- FAILED`, with the line *A Rust construct that is not currently supported by Kani was found to be reachable.* "Kani won't guess. If it reaches code it can't model, the whole harness fails, and the build warned you beforehand."
- **Pause beat 2 (4 s countdown):** the §1.1 `round_up` with a narrowed harness:
  ```rust
  #[kani::proof]
  fn check_round_up_small() {
      let x: u32 = kani::any();
      let align: u32 = kani::any();
      kani::assume(align > 0 && align < 8);
      kani::assume(x < 100 && x > 1000);
      let r = round_up(x, align);
      assert!(r >= x);
  }
  ```
  On screen: *`round_up` still has its overflow bug. What is the verdict?* Reveal: the gold `assume` lines narrow the lilac cloud; the second one cuts it to nothing (no `x` is both below 100 and above 1000). Then the report: five amber `UNREACHABLE` tags, two green `SUCCESS` tags, and the stamp **green**, `VERIFICATION:- SUCCESSFUL`. A beat; the green stamp gets an amber outline. "Green, for a function we know is broken. Nothing reached the checks, so nothing failed. A passing harness only tells you about the inputs that got through."
- **Two kinds of empty success,** one closing line on screen: *unreachable check · over-constrained harness* → *passes without testing anything.* "The fix is to ask Kani a different kind of question: not 'can this fail?' but 'can this happen?'"

**Terms introduced:** `SUCCESS`, `FAILURE`, `UNREACHABLE`, `UNDETERMINED`, vacuous success, over-constrained harness, unsupported construct.

---

### 1.6 Cover properties: can this happen? *[pp. 15–17]*

**What the source covers:**
- `kani::cover!(cond)` checks whether a condition *can* occur at a point in the code. Its result is one of:
  1. `SATISFIED`: Kani found an execution that reaches the point with the condition true. Example `cover_satisfied_example`: two `u8`s, `y /= 2`, a subtract-the-smaller loop (`#[kani::unwind(256)]`); can `x == 24 && y == 72` after more than two rounds? Yes.
  2. `UNSATISFIABLE`: Kani proved the condition impossible there. Example `cover_unsatisfiable_example`: five arbitrary bytes that are valid UTF-8 can't form a string of at most one character.
  3. `UNREACHABLE`: the `cover!` itself is never reached (vacuously unsatisfiable). Example `cover_unreachable_example`: two non-empty `Range<i32>`s with `r2.start > r1.end` and `r2.end < r1.end`, impossible together.
  4. `UNDETERMINED`: as for checks.
- Unlike an unreachable assertion, an unreachable or unsatisfiable cover may point to an incomplete proof.

**Check:**
- `cover_satisfied_example` (8.6 s): `Check 3: cover_satisfied_example.cover.1` / `Status: SATISFIED` / `Description: "cover condition: i > 2 && x == 24 && y == 72"` / `Location: src/main.rs:60:9 in function cover_satisfied_example`. Also `cover_satisfied_example.unwind.0` / `SUCCESS` / `"unwinding assertion loop 0"`: the bound of 256 was enough. Summary: `** 0 of 6 failed` / `** 1 of 1 cover properties satisfied` / `VERIFICATION:- SUCCESSFUL`. One input that does it, traced in plain Rust (`09_cover_trace.rs`): `x = 240`, `y = 144` (halved to 72): `(240, 72) → (168, 72) → (96, 72) → (24, 72)` at `i = 3`.
- `cover_unsatisfiable_example` (207 s, the slowest run in this part): `Check 67: cover_unsatisfiable_example.cover.1` / `Status: UNSATISFIABLE` / `"cover condition: s.chars().count() <= 1"` / `src/main.rs:75:9`. Summary: `** 0 of 448 failed (29 unreachable)` / `** 0 of 1 cover properties satisfied` / `VERIFICATION:- SUCCESSFUL`. **Pause beat 3 answer: `UNSATISFIABLE`; a UTF-8 character is at most 4 bytes, so 5 valid bytes are at least 2 characters.**
- `cover_unreachable_example` (0.02 s): `Check 1: cover_unreachable_example.cover.1` / `Status: UNREACHABLE` / `"cover condition: r2.contains(&0)"` / `src/main.rs:90:13`. Summary: `** 0 of 49 failed` / `** 0 of 1 cover properties satisfied (1 unreachable)` / `VERIFICATION:- SUCCESSFUL`.
- In all three, the harness's verdict is `SUCCESSFUL`: an unsatisfied cover doesn't fail verification. The source doesn't say so; it's the reason to read the cover line of the summary yourself.
- **Out of date:** check numbers in the source's printed output (`Check 1`, `Check 46`, `Check 3`) are now `Check 3`, `Check 67`, `Check 1`. Names, statuses, descriptions and locations match.
- Cover as a guard against vacuity (`05_vacuous_cover.rs`): the pause-beat-2 harness with `kani::cover!();` after the call: `Check 1: check_round_up_small.cover.1` / `Status: UNREACHABLE` / `Description: "cover location"`; summary `** 0 of 7 failed (5 unreachable)` / `** 0 of 1 cover properties satisfied (1 unreachable)` / `SUCCESSFUL`. With the typo fixed (`x < 100 || x > 1000`, plus `x < 1_000_000`) and `kani::cover!(x > 1000);`: `SATISFIED`, `** 1 of 1 cover properties satisfied`, `** 0 of 7 failed`, `SUCCESSFUL`.

**How it plays in the video:**
- **The question flips:** an `assert!` card (teal, *must always hold*) beside a rose `kani::cover!` card (*can this ever happen?*). "An assertion asks whether anything breaks it. A cover asks whether anything reaches it. Kani answers with an example, or a proof that there is none."
- **SATISFIED:** the `cover_satisfied_example` loop, rose `cover!` line highlighted, gold `#[kani::unwind(256)]` on top (*loops are unrolled up to 256 times; Kani checks that was enough*). The lilac clouds for `x` and `y` collapse to one path drawn as a ladder: `(240, 72) → (168, 72) → (96, 72) → (24, 72)`, the last rung glowing rose. Green ✓ `SATISFIED`. "Kani found a run that gets there. Here is one."
- **Pause beat 3 (4 s countdown):**
  ```rust
  #[kani::proof]
  #[kani::unwind(6)]
  fn cover_unsatisfiable_example() {
      let bytes: [u8; 5] = kani::any();
      let s = std::str::from_utf8(&bytes);
      if let Ok(s) = s {
          kani::cover!(s.chars().count() <= 1);
      }
  }
  ```
  On screen: *Five bytes of valid UTF-8, read as one character or none. SATISFIED or UNSATISFIABLE?* Reveal: a UTF-8 ruler with character widths 1, 2, 3, 4 bytes; five boxes never fit under one character. Red ✗ `UNSATISFIABLE`. Small grey caption: *this one took Kani a few minutes: every 5-byte array.* "That's not 'didn't find one'. It's a proof that there is none."
- **UNREACHABLE cover:** two number lines with the ranges `r1` and `r2`; the conditions `r2.start > r1.end` and `r2.end < r1.end` push `r2` both right of and inside `r1`; it can't be drawn. Amber ? `UNREACHABLE` on the `cover!`.
- **The guard:** back to the pause-beat-2 harness. A rose `kani::cover!();` drops in after the call to `round_up`. Report: amber `UNREACHABLE`, `"cover location"`. The summary gains a second line, `** 0 of 1 cover properties satisfied (1 unreachable)`, glowing rose, under a stamp that is still green. Fix the typo (`&&` → `||`), cover `x > 1000`: rose `SATISFIED`, `** 1 of 1 cover properties satisfied`. "The verdict stays green either way. The cover line is what tells you the harness reached anything."

**Terms introduced:** cover property, `kani::cover!`, `SATISFIED`, `UNSATISFIABLE`, `UNREACHABLE` (for covers), `#[kani::unwind(n)]` (named).

---

### 1.7 The summary, and results for other tools *[pp. 17–18]*

**What the source covers:**
- The summary at the end of each harness's report: the overall result of all checks, of cover properties (if any), and the verification result, e.g. `** 0 of 786 failed (41 unreachable)` / `** 0 of 1 cover properties satisfied` / `VERIFICATION:- SUCCESSFUL`.
- **SARIF:** `cargo kani --sarif kani.sarif` writes a SARIF report (Static Analysis Results Interchange Format) for tools such as GitHub Code Scanning, with a GitHub Actions step to upload it.
- **JSON:** `cargo kani -Z export-json --export-json kani.json` writes tool versions, configuration and every harness's outcome; the format is unstable. An `INCOMPLETE` marker is written before verification and replaced at the end.
- (Not in this section's text, but in its example crate's `Cargo.toml`: `output-format = "regular"`. `--output-format` takes `regular` (the default), `terse` or `old`.)

**Check:**
- The source's sample summary is a made-up size; the real one from `cover_unsatisfiable_example` has the same shape: `** 0 of 448 failed (29 unreachable)` / `** 0 of 1 cover properties satisfied` / `VERIFICATION:- SUCCESSFUL`. Show that.
- `cargo kani --output-format terse` (`align_terse.out`): per harness only
  ```
  Checking harness verification::check_round_up...

  VERIFICATION RESULT:
   ** 0 of 13 failed

  VERIFICATION:- SUCCESSFUL
  Verification Time: 2.6067934s
  ```
  then `Manual Harness Summary:` and the `Complete` line. No per-check list.
- `kani 01_round_up.rs --sarif round_up.sarif`: SARIF 2.1.0, driver `Kani` `0.68.0`, three results, each `"ruleId": "kani.cbmc.assertion"`, `"level": "error"`, message `[check_round_up] attempt to add with overflow` (and subtract, divide), with file, line and column. On the passing `align` crate: `"results": []`.
- **Correction:** `cargo kani -Z export-json --export-json kani.json` fails in 0.68.0: `error: invalid value 'export-json' for '--unstable <UNSTABLE_FEATURE>'`. The working form is `cargo kani -Z unstable-options --export-json kani.json` (`--help`: "requires `-Z unstable-options`"). The source describes a newer Kani. The file (30 KB for two harnesses) has top-level keys `metadata`, `project`, `tools`, `harness_metadata`, `error_details`, `property_details`, `cbmc`, `verification_results`, `coverage`; `verification_results.summary` reads `total_harnesses: 2, successful: 2, failed: 0`.
- The `INCOMPLETE` marker behaviour was not checked here; leave it out.
- The GitHub Actions upload step needs GitHub; not run. Keep it off screen.
- Leave out: `--output-format old`, the JSON schema, the upload step.

**How it plays in the video:**
- **Reading the summary**, the habit the video ends on: the real three-line summary from the UTF-8 harness, each line with a hand-drawn ring in turn. `** 0 of 448 failed` (green: *nothing broke*) · `(29 unreachable)` (amber: *checks nothing reached; are any of them yours?*) · `** 0 of 1 cover properties satisfied` (rose: *was this expected?*) · `VERIFICATION:- SUCCESSFUL` (the stamp). "Three numbers, not one. The stamp tells you nothing failed; the other two tell you how much was really tested." Aside, grey: most of those 448 checks are inside the standard library's UTF-8 code, which Kani checks too.
- **Shorter, and for machines:** a terminal toggles `--output-format terse`: the long check list collapses to `VERIFICATION RESULT: ** 0 of 13 failed` and the stamp. Then two file icons fly out of the CBMC machine. `kani.sarif`, with one result line `[check_round_up] attempt to add with overflow · 01_round_up.rs:3:6`, and a tag *for code-scanning tools*. `kani.json` with an orange padlock and the flag `-Z unstable-options --export-json kani.json`, tag *versions, config, every harness's result; format may change*.

**Terms introduced:** summary, `--output-format terse`, SARIF (`--sarif`), JSON export (`--export-json`, unstable).

---

### 1.8 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the stack of result stamps:
  1. *A harness is a test whose inputs are every value:* `#[kani::proof]`, `kani::any()`, run with `kani file.rs` or `cargo kani`.
  2. *Kani checks more than your asserts:* overflow, division by zero, out-of-bounds, panics, each a check with a status.
  3. *Green can be empty:* `UNREACHABLE` checks and over-constrained `assume`s pass without testing anything; `UNDETERMINED` means Kani couldn't model the code, and fails the harness.
  4. *Ask "can this happen?" with `cover!`*, and read the cover line of the summary, because a cover never turns the stamp red.
- One-line tease, on the `round_up` harness: "A harness can check four billion squared inputs in seconds. With loops, it needs a bound, and Kani tells you when the bound was too small."
- End card: *Model-Checked Rust · video 1 of 5*.

**Terms introduced:** none.

---

**Frame plan:**
- 1.1 Cold open — 2
- 1.2 A proof harness, and what Kani checks — 4
- 1.3 Running Kani: one file, or a whole package — 4
- 1.4 Reading a report — 2
- 1.5 Four results for a check — 6 (pause beats 1 and 2)
- 1.6 Cover properties: can this happen? — 5 (pause beat 3)
- 1.7 The summary, and results for other tools — 2
- 1.8 Outro — 1
- **Total: 26 frames, ≈ 16 min**

**Corrections to the source:**
- The undetermined example's harness fails as a whole (`VERIFICATION:- FAILED`, with a failing `unsupported_construct` check and a warning); the source shows only the `UNDETERMINED` check.
- JSON export needs `-Z unstable-options` in 0.68.0; `-Z export-json` is rejected as an invalid value.
- `--concrete-playback` needs `-Z concrete-playback`; it can't be used alone.
- Check numbers and some names in the printed outputs are out of date (`success_example.assertion.4` → `Check 8: success_example.assertion.2`; `failure_example.assertion.2` → `Check 1: failure_example.assertion.1`; `undetermined_example.assertion.2` → `.assertion.1`; cover checks 1/46/3 → 3/67/1).
- `#[feature(asm)]` on `unsupp` is unneeded and draws a warning; drop it on screen.
- The sample summary (`0 of 786 failed (41 unreachable)`) is not a real run of the examples; use the real `0 of 448 failed (29 unreachable)`.
- Not a correction, but worth knowing: an over-constrained harness in 0.68.0 shows most of its checks as `UNREACHABLE`, not `SUCCESS`; and an unsatisfied or unreachable cover never changes the verdict.

**Open choices:**
- Title alternatives: "Every Value at Once"; "Green Can Be Empty".
- The cold open and §1.2 use a function of our own (`round_up`), since the source has no harness with `kani::any()` outside the cover examples. The tutorial's own examples (`estimate_size`, `find_midpoint`, `get_wrapped`) are left for the video that covers them. OK to keep?
- Pause beat 3 depends on knowing a UTF-8 character is 1 to 4 bytes; the reveal shows the ruler, but the question could carry a hint (*a UTF-8 character is 1–4 bytes*) if that's too hard cold.
- The `UNSATISFIABLE` run took 207 s here; the caption says "a few minutes". Drop the caption if timings shouldn't appear.

---

## Part 2. First harnesses: failures, loops and nondeterministic values *[pp. 20–39]*

**Video:** "One in Four Billion" — video 2 of 5 · ≈ 20 min · ≈ 34 frames · pause beats: 3 (§2.7 the midpoint rewritten as `low + (high - low) / 2`, with no assumption; §2.8 the fixed loop, at most 10 passes, under `#[kani::unwind(10)]`; §2.10 `kani::any()` for a `NonZeroU32`, then `assert!(quantity.get() != 0)`)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part2/` with Kani 0.68.0 (CBMC 6.11.0): the five example crates copied from `source/docs/tutorial/` (`first-steps-v1`, `first-steps-v2`, `kinds-of-failure`, `loops-unwinding`, `arbitrary-variables`), nine modified copies of them (`first-steps-v1-playback`, `kof-unsafe`, `kof-playback`, `lu-fixed`, `lu-nounwind`, `lu-L20`, `lu-L50`, `lu-L100`, `av-bounds`), and 15 single files in `files/` run with `kani FILE.rs` (plus one plain `rustc` check), about 48 runs in all; every run's output is saved as a `.out` file (crate runs in the folder itself, single files beside their source). Proptest 1.12.0 was available offline, so the property tests were run too (`cargo test --offline`); `vector-map` 1.1.0 was fetched for the inventory crate. Two output details hold for every result shown below. This version numbers the checks and counts them differently from the source's sample output (for example `Check 1:` where the source shows `Check 3:`, `1 of 1 failed` where it shows `1 of 2 failed`). And after the `SUMMARY:` block it prints `Verification Time: …` and a closing `Complete - N successfully verified harnesses, M failures, T total.` line. On screen, show the `RESULTS:` entry for the failing check (or nothing, when it succeeds), the `SUMMARY:` block, and the `VERIFICATION:-` stamp.

**The spine.** One small function with one bad input among 4,294,967,296 opens the video: a property test with 10,000 random cases misses it, and Kani finds it at once. From there the video stays on the viewer's side of the harness: what Kani checks without being asked (panics, overflow, out-of-bounds, bad pointers, division by zero), how a harness narrows the inputs to the ones the function was meant for (`kani::assume`) and states what should come out (`assert!`), why a loop needs a bound and how to find the right one, and how to make `kani::any()` produce values of your own types. Three pause beats ask the viewer to predict Kani's verdict before it appears.

### 2.1 Cold open *[pp. 21–23]*

**What the source covers:**
- `estimate_size` (crate `first-steps-v1`) sorts a `u32` into size classes; one branch panics.
  ```rust
  fn estimate_size(x: u32) -> u32 {
      if x < 256 {
          if x < 128 {
              return 1;
          } else {
              return 3;
          }
      } else if x < 1024 {
          if x > 1022 {
              panic!("Oh no, a failing corner case!");
          } else {
              return 5;
          }
      } else {
          if x < 2048 {
              return 7;
          } else {
              return 9;
          }
      }
  }
  ```
- A property test that feeds it 10,000 random `u32`s passes: only 1 input in about 4 billion fails, so random testing is very unlikely to hit it, even with a million samples.
- A Kani harness with `kani::any()` finds the failure immediately.

**Check:**
- `cargo test --offline` in `first-steps-v1`: `test tests::doesnt_crash ... ok` (and `it_works ... ok`); `test result: ok. 2 passed; 0 failed`.
- `cargo kani` in `first-steps-v1` (harness `check_estimate_size`): `Check 1: estimate_size.assertion.1` / `- Status: FAILURE` / `- Description: "Oh no, a failing corner case!"` / `- Location: src/lib.rs:14:13 in function estimate_size`; `SUMMARY: ** 1 of 1 failed`; `VERIFICATION:- FAILED`; `Complete - 0 successfully verified harnesses, 1 failures, 1 total.` About 3 s end to end; the solver itself reports `Runtime decision procedure: 0.000316292s`. **Out of date:** the source shows this as `Check 3:`.
- The only failing input is `x = 1023` (the branch `1022 < x < 1024`). Concrete playback (see §2.3) confirms it: the generated test carries `// 1023`.
- Arithmetic for the voice: 2³² = 4,294,967,296 values; 10,000 random cases hit 1023 with probability about 1 in 430,000 per run.

**How it plays in the video:**
- `estimate_size` on the left in blue, its seven branches drawn as a small decision tree beside it; the `panic!` leaf is a tiny red dot. On the right, a test runner: `doesnt_crash`, a counter spinning up to 10,000 as random dots rain onto a long `u32` number line from 0 to 4,294,967,295. Every dot lands green. `test tests::doesnt_crash ... ok`. "Ten thousand random inputs. Not one of them broke it."
- Zoom into the number line until one point is visible: `1023`, red. "There is exactly one bad input. Ten thousand tries find it about once in four hundred thousand runs."
- The teal harness slides in, three lines: `#[kani::proof]`, `let x: u32 = kani::any();`, `estimate_size(x);`. The whole number line turns into a lilac cloud flowing into the slate-grey CBMC machine; a red ✗ stamp comes out almost at once with `"Oh no, a failing corner case!"` and `VERIFICATION:- FAILED`. One red value is picked out of the cloud: `x = 1023`. "Kani didn't get lucky. It checked every value at once."
- Title card: **One in Four Billion** · Model-Checked Rust · video 2 of 5.

**Terms introduced:** property test (named), proof harness, `kani::any()` (both explained in §2.2).

---

### 2.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates the Kani basics the rest of the video relies on, so it stands alone.

**Check:**
- The harness on this frame is `check_estimate_size` from `first-steps-v1`, run both ways: `cargo kani` in the crate and `kani src/lib.rs` as a single file. Both print `Complete - 0 successfully verified harnesses, 1 failures, 1 total.`

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *A proof harness* (teal): the three-line harness from the cold open, with `#[cfg(kani)]` above it in faint grey. "A harness looks like a test: a function with no arguments, marked `#[kani::proof]`. `cargo kani` runs every harness in a crate; `kani file.rs` runs a single file; `--harness name` picks one." The `#[cfg(kani)]` line gets a caption: *left out of normal builds.*
  2. *`kani::any()`* (lilac): one value drawn as a cloud. "`kani::any()` doesn't pick a value. It stands for every value of its type at once."
  3. *The checker* (slate): harness plus the code it calls go into the CBMC machine with its small SAT box. "Kani turns the harness and everything it calls into one logical question for a solver: is there any input that breaks a check?"
  4. *The answer*: one check row `Status: SUCCESS` (green ✓) and one `Status: FAILURE` (red ✗), then the stamp `VERIFICATION:- SUCCESSFUL` / `FAILED`. "Successful means no value in the cloud breaks anything. Failed means at least one does."

**Terms introduced:** none new (proof harness, `#[kani::proof]`, `kani::any()`, `cargo kani`, `--harness`, CBMC, check, verification result restated).

---

### 2.3 Reading the answer *[pp. 22–23]*

**What the source covers:**
- The harness had no assertions of its own. By default Kani looks for a whole set of errors, including any reachable `panic!` and any failing `assert!`.
- If Kani had succeeded on this harness, that would amount to a proof that no `u32` makes `estimate_size` panic.
- By default Kani reports *that* a check fails, not *how*. Concrete playback (an experimental feature) turns the failure into a concrete input.

**Check:**
- Full `RESULTS:` entry and summary as in §2.1. The summary block: `SUMMARY:` / `** 1 of 1 failed` / `Failed Checks: Oh no, a failing corner case!` / `File: "src/lib.rs", line 14, in estimate_size` / `VERIFICATION:- FAILED`.
- `cargo kani -Z concrete-playback --concrete-playback=inplace` (copy `first-steps-v1-playback`): `INFO: Now modifying the source code to include the concrete playback unit test:` / `- kani_concrete_playback_check_estimate_size_6323293968261416923.` The test added to `src/lib.rs`:
  ```rust
  fn kani_concrete_playback_check_estimate_size_6323293968261416923() {
      let concrete_vals: Vec<Vec<u8>> = vec![
          // 1023
          vec![255, 3, 0, 0],
      ];
      kani::concrete_playback_run(concrete_vals, check_estimate_size);
  }
  ```
  `cargo kani playback -Z concrete-playback` then runs it as an ordinary test: `panicked at src/lib.rs:14:13: Oh no, a failing corner case!`; `test result: FAILED. 2 passed; 1 failed`. (It also printed `WARNING: Failed to rustfmt modified source code`; harmless, keep off screen.) The number in the test's name differs from run to run; on screen cut it to `kani_concrete_playback_check_estimate_size_…`.
- `--concrete-playback=print` prints the same test without editing the file (used in §2.6).

**How it plays in the video:**
- **Anatomy of a result** (one frame): the `RESULTS:` entry and the `SUMMARY:` block on a dark panel, with labels pulled out to the side: *check name* (`estimate_size.assertion.1`), *status*, *description* (the panic message), *location* (`src/lib.rs:14:13`). The stamp at the bottom. "Each check is one thing that could go wrong. The summary counts how many did."
- **Checks you didn't write** (one frame): the harness again, with an empty space where an `assert!` would go. Over `estimate_size`, the places Kani checks light up as small slate pins: the `panic!` call. Caption: *checked by default: panics, failing `assert!`s, and more.* "We never asked Kani to look for a panic. It always does." Then the flip side, one line: "If this had come back successful, that would be a proof: no `u32` can make this function panic."
- **From failure to a test** (one frame): an orange padlock chip *`-Z concrete-playback` (experimental)* beside the command. The generated test types itself into the file, the `// 1023` comment highlighted in red and joined by a thread to the red value in the cloud. `cargo kani playback` runs it: the panic message again, now as an ordinary failing test. "Kani hands you the input as a unit test you can run, debug and keep."

**Terms introduced:** check, `RESULTS:` / `SUMMARY:`, default checks, concrete playback, `-Z` (unstable feature flag).

---

### 2.4 More than panics *[pp. 23–24]*

**What the source covers:**
- Kani finds other kinds of failure too. Replacing the `panic!` branch with a null-pointer dereference, `unsafe { return *(0 as *const u32) };`: the compiler only warns (`#[warn(deref_nullptr)]`), the code still runs, and Kani reports `dereference failure: pointer NULL`.
- An example the compiler doesn't complain about at all: `return 1 << x;`. Kani reports a shift overflow.

**Check:**
- `files/fs_null.rs` (the null dereference in place of the `panic!`): **Correction:** rustc 1.98 rejects this outright. `error: dereferencing a null pointer` / `this code causes undefined behavior when executed` / ``= note: `#[deny(deref_nullptr)]` on by default``. The lint is deny-by-default now, so the code doesn't build, under Kani (`kani-compiler exited with status exit status: 101`) or plain `rustc` (`files/fs_null_plain.rs`, same error).
- `files/fs_null_allow.rs` (same, with `#[allow(deref_nullptr)]` on the function): `Check 2: estimate_size.safety_check.2` / `- Status: FAILURE` / `- Description: "null pointer dereference occurred"`; `** 1 of 3 failed`; `VERIFICATION:- FAILED`. **Correction:** the failing check is now `null pointer dereference occurred`; the source's `dereference failure: pointer NULL` (`estimate_size.pointer_dereference.1`) still appears but reports `SUCCESS`, because the new safety check catches the dereference first.
- `files/fs_shift.rs` (`return 1 << x;`): rustc compiles it with no warning. Kani: `Check 1: estimate_size.assertion.1` / `- Status: FAILURE` / `- Description: "attempt to shift left with overflow"`; `** 1 of 1 failed`; `VERIFICATION:- FAILED`. **Out of date:** the source's second failing check, `estimate_size.undefined-shift.1` / `"shift distance too large"`, is no longer printed; there is one check.

**How it plays in the video:**
- **Swap the bad branch** (one frame): the `panic!` leaf of the decision tree is replaced by `unsafe { return *(0 as *const u32) };`. A compiler panel stamps red first: `error: dereferencing a null pointer`, with its note `` `#[deny(deref_nullptr)]` on by default``. "The compiler catches this one itself." An `#[allow(deref_nullptr)]` line slides on (grey, *for the demo only*); the CBMC machine stamps red: `"null pointer dereference occurred"`. "With the lint switched off, Kani still finds it: the dereference happens at x = 1023, and Kani knows that address is null."
- **One the compiler can't see** (one frame): the leaf becomes `return 1 << x;`. Compiler panel: green, no warnings. Kani: red, `"attempt to shift left with overflow"`. The only input that reaches the leaf, 1023, travels down the tree; beside it a 32-cell ruler for a `u32`, and the `1` shifted 1023 places runs far off its end. "Shifting by more than the width of the type is an overflow. Rust checks it in debug builds; Kani checks it for every input that can reach it."

**Terms introduced:** null-pointer dereference, shift overflow, safety check.

---

### 2.5 Assume, call, assert *[pp. 24–25]*

**What the source covers:**
- The function seems designed for a few thousand inputs, yet the harness tries billions. Make the expectation explicit (crate `first-steps-v2`): the panic branch is fixed (it returns 4) and `estimate_size` begins with `assert!(x < 4096);`.
- The old harness, which still passes any `u32`, now fails on that assertion. That isn't interesting: of course callers that break the precondition fail.
- A harness's job is like a property test's: set up the preconditions, call the function, assert the postconditions. `kani::assume` sets up a precondition:
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn verify_success() {
      let x: u32 = kani::any();
      kani::assume(x < 4096);
      let y = estimate_size(x);
      assert!(y < 10);
  }
  ```

**Check:**
- `cargo kani --harness will_fail` (the old harness on the new function): `Check 1: estimate_size.assertion.1` / `- Status: FAILURE` / `- Description: "assertion failed: x < 4096"`; `** 1 of 1 failed`; `VERIFICATION:- FAILED`.
- `cargo kani --harness verify_success`: `Check 1: estimate_size.assertion.1` / `SUCCESS` / `"assertion failed: x < 4096"`; `Check 2: verify_success.assertion.1` / `SUCCESS` / `"assertion failed: y < 10"`; `** 0 of 2 failed`; `VERIFICATION:- SUCCESSFUL`; `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`
- Kani's description for an `assert!` is always the text `assertion failed: …`, even when the check succeeds. Worth a caption so viewers aren't confused by a green `assertion failed: y < 10`.

**How it plays in the video:**
- **Say what you expect** (one frame): `assert!(x < 4096);` types itself in at the top of `estimate_size` (blue code, the line glowing); the panic leaf turns into `return 4`. The old harness runs: red, `"assertion failed: x < 4096"`. "Now the function says what it expects. And the harness still hands it every `u32`, including the ones it says it doesn't accept."
- **Narrow the cloud** (one frame): a gold `kani::assume(x < 4096);` line enters the harness. The lilac cloud passes through a gold gate and only the slice 0 … 4095 comes out. "`assume` doesn't check anything. It tells Kani: only consider inputs where this holds." Then `assert!(y < 10);` in teal at the end of the harness. CBMC: two green rows and `VERIFICATION:- SUCCESSFUL`. A small grey note under the green rows: *the description is the assertion's text, whatever the status.*
- **The pattern** (one frame): the harness split into three labelled bands: gold *assume what callers promise*, blue *call the code*, teal *assert what should come out*. "This is the shape of most harnesses. It's the shape of a good property test too; the difference is that the inputs are every value, not a sample." One caution line in gold: *every `assume` removes inputs from the proof; keep only the ones callers really promise.*

**Terms introduced:** precondition, postcondition, `kani::assume`, `assert!` in a harness.

---

### 2.6 Out of bounds, with and without `unsafe` *[pp. 26–28]*

**What the source covers:**
- Rust checks indexing at run time. `get_wrapped` (crate `kinds-of-failure`, `src/bounds_check.rs`) means to wrap a large index back into range, but its `+ 1` is a bug:
  ```rust
  /// Wrap "too-large" indexes back into a valid range for the array
  fn get_wrapped(i: usize, a: &[u32]) -> u32 {
      if a.len() == 0 {
          return 0;
      }
      return a[i % a.len() + 1];
  }
  ```
  A property test over random `(i, Vec<u32>)` finds the failure immediately, thanks to Rust's bounds check.
- Rewrite the last line with `unsafe { *a.as_ptr().add(i % a.len() + 1) }`: the run-time check is gone, the out-of-bounds read is undefined behaviour that doesn't necessarily crash, and the property test passes.
- Kani harness `bound_check`: `size: usize = kani::any()` with `kani::assume(size < 4096)`, `index: usize = kani::any()`, `vec![0; size]`, call. Kani still finds the bug; for the unsafe version it reports a pointer error, `dereference failure: pointer outside object bounds`.
- There are hundreds of checks in the output (the source says 345) because the standard library's `Vec` code is checked too.
- Exercises: switch back to safe indexing (Kani reports an index-out-of-bounds failure); try concrete playback (it gives `size = 1`, `index = 2^64`); fix the bug and verify; fix the unsafe version and verify it.

**Check:**
- **Note:** the example crate's `bounds_check.rs` ships the *safe* indexing (`a[i % a.len() + 1]`); the unsafe line is only a comment. The unsafe version was made in the copy `kof-unsafe`.
- Property tests: safe version, `test bounds_check::tests::doesnt_crash ... FAILED`, `index out of bounds: the len is 1 but the index is 1`. Unsafe version: `test bounds_check::tests::doesnt_crash ... ok`.
- `kof-unsafe`, `cargo kani --harness bound_check`: `Check 256: bounds_check::get_wrapped.pointer_dereference.5` / `- Status: FAILURE` / `- Description: "dereference failure: pointer outside object bounds"`; `SUMMARY: ** 1 of 355 failed (7 unreachable)` / `Failed Checks: dereference failure: pointer outside object bounds` / `File: "src/bounds_check.rs", line 11, in bounds_check::get_wrapped`; `VERIFICATION:- FAILED`. About 2 s. **Out of date:** the source prints `1 of 345 failed (8 unreachable)`.
- `kinds-of-failure` (safe, as shipped): `** 1 of 351 failed (7 unreachable)` / `Failed Checks: index out of bounds: the length is less than or equal to the given index`; `VERIFICATION:- FAILED`. **Out of date:** the source prints `1 of 343 failed (8 unreachable)`.
- `files/gw_fixed_safe.rs` (`a[i % a.len()]`): `** 0 of 350 failed (7 unreachable)`, `VERIFICATION:- SUCCESSFUL`. `files/gw_fixed_unsafe.rs` (`*a.as_ptr().add(i % a.len())`): `** 0 of 354 failed (7 unreachable)`, `VERIFICATION:- SUCCESSFUL`.
- Concrete playback, `cargo kani -Z concrete-playback --concrete-playback=print --harness bound_check` (copy `kof-playback`): this run picked `// 27ul` and `// 6809442636584189951ul`, i.e. `size = 27`, `index = 6809442636584189951`; 6809442636584189951 % 27 = 26, so the index read is 26 + 1 = 27 in a 27-element vector. **Correction:** the source's reading of its own playback (`size = 1` and `index = 2^64`) is off by one: the bytes `255 × 8` are 2⁶⁴ − 1 (`usize::MAX`), and no `usize` can be 2⁶⁴. Either counterexample works; the solver may return any one. On screen use the size-27 one from this run.
- "Unreachable" checks are counted in the summary in brackets; this crate has 7 (code in `Vec`'s allocation paths that this harness can't reach). Keep to one caption.

**How it plays in the video:**
- **The wrap that overshoots** (one frame): `get_wrapped` in blue. A 5-element array drawn as boxes, an index arrow wrapping round with `%` and then stepping one box too far with `+ 1`, off the end. A property-test panel beside it: red, `index out of bounds: the len is 1 but the index is 1`. "Safe Rust catches this at run time, and random testing trips over it quickly."
- **Remove the guard rail** (one frame): the last line morphs into the `unsafe { *a.as_ptr().add(…) }` form (blue with an `unsafe` tag). The same property test now goes green, `doesnt_crash ... ok`, while the arrow still lands past the end, onto a hatched grey patch labelled *someone else's memory*. "Same bug. The test passes, because reading past the end doesn't have to crash. That's what makes undefined behaviour so hard to find."
- **Kani on the unsafe version** (one frame): the `bound_check` harness, a lilac cloud for `index` and a gold-gated cloud for `size` (`size < 4096`). CBMC stamps red: `dereference failure: pointer outside object bounds`, and the summary line `** 1 of 355 failed (7 unreachable)`. A red value pair is picked out of the clouds: `size = 27`, `index = 6809442636584189951`, with the sum `index % 27 = 26`, `+ 1 = 27` worked underneath. "Kani checks every pointer read, whether or not anything would crash." A grey caption on the 355: *most of these checks are inside `Vec`; Kani checks the library code your harness runs, too.*
- **Fix, and both versions verify** (one frame): two columns, safe and unsafe. Top row, buggy: safe gives `index out of bounds: the length is less than or equal to the given index`, unsafe gives `pointer outside object bounds`: "the same bug, reported in the words of each version." The `+ 1` is deleted; bottom row, both green, `0 of 350 failed` and `0 of 354 failed`. "Remove the bug, and Kani proves both versions safe for every vector up to 4095 elements and every index."

**Terms introduced:** undefined behaviour, pointer check, unreachable check, counterexample.

---

### 2.7 Overflow and arithmetic *[pp. 28–30]*

**What the source covers:**
- Drop the empty-slice guard (`return a[i % a.len()];` alone): Kani reports it as a maths error, division by zero in `%`, not as a bounds error.
- Integer overflow: `simple_addition(a, b) = a + b` on `u32`. A property test finds it; Kani reports `attempt to add with overflow`. Rust disables this check in `--release` builds by default (it can be re-enabled). If wrapping is intended, write `a.wrapping_add(b)` and Kani reports no issues.
- The classic midpoint bug, found in many binary-search and quicksort implementations: `(low + high) / 2` overflows. The common fix `low + (high - low) / 2` brings a new failure: `high - low` underflows when `high < low`. Adding `kani::assume` that `high > low` makes it verify, at the cost of a new way to misuse the function. A correctness check: `assert!(result as u64 == (a as u64 + b as u64) / 2);`, comparing against a simpler computation in a wider type, which is also a way to avoid the overflow in the first place.

**Check:**
- `files/gw_nobase.rs` (no empty-slice guard, same `bound_check` harness): `** 1 of 350 failed (7 unreachable)` / `Failed Checks: attempt to calculate the remainder with a divisor of zero` / `File: "gw_nobase.rs", line 2, in get_wrapped`; `VERIFICATION:- FAILED`.
- `cargo kani --harness add_overflow`: `** 1 of 1 failed` / `Failed Checks: attempt to add with overflow` / `File: "src/overflow.rs", line 7, in overflow::simple_addition`; `VERIFICATION:- FAILED`. **Out of date:** the source prints `1 of 2 failed`.
- `files/ov_wrapping.rs` (`a.wrapping_add(b)`): `** 0 of 0 failed`, `VERIFICATION:- SUCCESSFUL`. There is literally nothing left to check: the `+` was the only possible failure.
- `cargo kani --harness midpoint_overflow` (`(low + high) / 2`): `Check 1: overflow_quicksort::find_midpoint.assertion.1` / `FAILURE` / `"attempt to add with overflow"`; the two `"attempt to divide by zero"` checks are `SUCCESS`; `** 1 of 3 failed`; `VERIFICATION:- FAILED`.
- `files/mp_sub_noassume.rs` (`low + (high - low) / 2`, harness unchanged): `** 1 of 4 failed` / `Failed Checks: attempt to subtract with overflow` / `File: "mp_sub_noassume.rs", line 2, in find_midpoint`; `VERIFICATION:- FAILED`. **Pause beat 1 answer: fails, `attempt to subtract with overflow`.**
- `files/mp_sub_assume.rs` (`kani::assume(b > a)` plus the `u64` assertion) and `files/mp_sub_assume_ge.rs` (`kani::assume(a <= b)` plus the same assertion): both `** 0 of 8 failed`, `VERIFICATION:- SUCCESSFUL`. The weaker `a <= b` is enough; on screen use it (it also allows `low == high`).
- `files/mp_u64.rs` (`((low as u64 + high as u64) / 2) as u32`, no assumption, same assertion): `** 0 of 7 failed`, `VERIFICATION:- SUCCESSFUL`. `files/mp_bits.rs` (`(low & high) + ((low ^ high) >> 1)`, no assumption): `** 0 of 6 failed`, `VERIFICATION:- SUCCESSFUL` (an answer to "can you avoid the assumption?"; off screen unless time allows).
- `files/mp_naive_assert.rs` (the original `(low + high) / 2` with the assertion): still `attempt to add with overflow`; Kani reports the overflow before the assertion matters.

**How it plays in the video:**
- **Division by zero** (one frame, quick): `get_wrapped` loses its `if a.len() == 0` guard (the lines fade out). The `%` glows; CBMC stamps red: `attempt to calculate the remainder with a divisor of zero`. "Fix the bounds bug carelessly and you get a different kind of failure: an empty slice makes `%` divide by zero."
- **Adding two numbers** (one frame): `simple_addition` and its two-line harness. On a `u32` ruler, two lilac arrows add and the sum runs off the end at 4,294,967,295: red, `attempt to add with overflow`. A small tag: *debug builds panic here; release builds wrap silently unless overflow checks are on.* Then `a.wrapping_add(b)`: the arrow wraps round to the start of the ruler, green, `0 of 0 failed`. "When wrapping is what you meant, say so. Then there's nothing left to check."
- **Pause beat 1 (4 s countdown):** first `find_midpoint` with `(low + high) / 2` stamps red, `attempt to add with overflow` ("a bug that sat in binary searches for years"). Then the body changes to
  ```rust
  fn find_midpoint(low: u32, high: u32) -> u32 {
      return low + (high - low) / 2;
  }
  ```
  with the harness unchanged (`a` and `b` both `kani::any()`). On screen: *No more `low + high`. Does Kani accept it now?* Countdown ring top-right. Reveal: red stamp, `attempt to subtract with overflow`, and a red pair from the cloud with `high` below `low`. "Nothing stops a caller passing `high` smaller than `low`, and then `high - low` goes below zero in a type that can't."
- **Assume, then prove it right** (one frame): a gold `kani::assume(a <= b);` enters the harness, and a teal line `let result = find_midpoint(a, b);` and `assert!(result as u64 == (a as u64 + b as u64) / 2);`. CBMC: `0 of 8 failed`, green. "Now Kani proves more than 'no overflow': it proves the answer equals the midpoint worked out in 64 bits, for every valid pair." Last beat: the gold `assume` gets a small warning flag, *a new way to call it wrong*; the body swaps to `((low as u64 + high as u64) / 2) as u32` and the `assume` line fades away: green again, `0 of 7 failed`. "Two different ways to compute the same thing, proved equal, is often the most practical meaning of 'correct'."

**Terms introduced:** division by zero (`%` by zero), arithmetic overflow and underflow, `wrapping_add`, reference implementation (as "a simpler computation to compare against").

---

### 2.8 Loops and unwinding *[pp. 31–33]*

**What the source covers:**
- `initialize_prefix` (crate `loops-unwinding`) has an off-by-one bug that only bites on the last pass of the loop:
  ```rust
  fn initialize_prefix(length: usize, buffer: &mut [u8]) {
      // Let's just ignore invalid calls
      if length > buffer.len() {
          return;
      }

      for i in 0..=length {
          buffer[i] = 0;
      }
  }
  ```
  The harness bounds the problem with `LIMIT = 10` and carries `#[kani::unwind(1)]`, deliberately too low:
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  #[kani::unwind(1)] // deliberately too low
  fn check_initialize_prefix() {
      const LIMIT: usize = 10;
      let mut buffer: [u8; LIMIT] = [1; LIMIT];

      let length = kani::any();
      kani::assume(length <= LIMIT);

      initialize_prefix(length, &mut buffer);
  }
  ```
- With `unwind(1)`: an "unwinding assertion" failure, with every other check undetermined. Without the attribute: Kani doesn't terminate.
- Kani can only handle loops with a bound it can see; few real loops are "obviously constant". So: put an upper bound on the problem (`LIMIT`) and tell Kani the loop bound (`#[kani::unwind]`). The unwinding assertion checks that the bound was high enough.
- Exercise: raise the bound. 10 is not enough; at 11 the unwinding failure goes away and the real bug shows: index out of bounds. Then fix the off-by-one and get the proof through.
- The rule: the unwind bound must be one more than the number of loop iterations. (A note: with `break`/`continue` the count can be less obvious, sometimes needing two or three more.)
- Setting the bound from outside: `--default-unwind x` for every harness without its own bound; `cargo kani --harness check_initialize_prefix --unwind 11` to override one harness; `default-unwind = "1"` under `[workspace.metadata.kani.flags]` in `Cargo.toml` to force every harness to state a bound.

**Check:**
- `cargo kani` (as shipped, `unwind(1)`): `Check 52: initialize_prefix.unwind.0` / `- Status: FAILURE` / `- Description: "unwinding assertion loop 0"` / `- Location: src/lib.rs:11:5`; `SUMMARY: ** 1 of 52 failed (51 undetermined)` / `Failed Checks: unwinding assertion loop 0` / `File: "src/lib.rs", line 11, in initialize_prefix`; `VERIFICATION:- FAILED`; then two new lines: `[Kani] info: Verification output shows one or more unwinding failures.` / ``[Kani] tip: Consider increasing the unwinding value or disabling `--unwinding-assertions`.`` 51 rows say `Status: UNDETERMINED`. **Out of date:** the source prints `1 of 67 failed (66 undetermined)` and no `File:` line or info/tip lines.
- `lu-nounwind` (attribute removed): no result. Killed after 240 s, still printing `Unwinding loop _RNv…initialize_prefix.0 iteration 3213 file src/lib.rs line 11 …`. Confirms non-termination (the count keeps climbing because `length` is symbolic and the solver hasn't been asked yet: CBMC unrolls first, solves after).
- `cargo kani --harness check_initialize_prefix --unwind N` (overrides the attribute): N = 2 and N = 10: `** 1 of 52 failed (51 undetermined)`, `unwinding assertion loop 0`. N = 11: `** 1 of 52 failed` / `Failed Checks: index out of bounds: the length is less than or equal to the given index` / `File: "src/lib.rs", line 12, in initialize_prefix`. N = 12: the same. **Out of date:** the source prints `1 of 68 failed`.
- **Correction (explanation):** the source's reason for 11 ("11 iterations on an array of size 10, so the bound needed to be 11") doesn't match its own "one more than the iterations" rule. What happens: with `length = 10` the buggy loop *starts* an 11th pass (`i = 10`), and that pass panics on `buffer[10]`, so no path ever reaches a 12th loop test. The fixed loop shows the rule cleanly: `lu-fixed` (`for i in 0..length`, at most 10 passes): `--unwind 10` gives `** 1 of 37 failed (36 undetermined)`, `unwinding assertion loop 0`; `--unwind 11` gives `** 0 of 37 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. **Pause beat 2 answer: unwinding assertion fails at 10; 11 verifies.**
- `--unwind` without `--harness`: `error: the following required arguments were not provided: --harness <HARNESS_FILTER>`. Confirms "only for a specific harness".
- `lu-nounwind` with `cargo kani --default-unwind 11`: `** 1 of 52 failed`, the index-out-of-bounds failure. `loops-unwinding` (attribute `unwind(1)`) with `--default-unwind 11`: still `unwinding assertion loop 0`; the attribute wins, as stated. `lu-nounwind` with `[workspace.metadata.kani.flags]` / `default-unwind = "1"` added to `Cargo.toml`: `** 1 of 52 failed (51 undetermined)`, `unwinding assertion loop 0`, i.e. it now terminates.
- Not run: the `break`/`continue` note (an imprecise "sometimes two or three more"). Left out of the video.

**How it plays in the video:**
- **The off-by-one** (one frame): `initialize_prefix` in blue beside a 10-box buffer. The loop writes zeros box by box for `length = 10`; the eleventh write (`i = 10`) lands just past the end, red. "`0..=length` runs one time too many. The bug only shows on the very last pass, with the very largest length."
- **A loop Kani can't finish** (one frame): the harness in teal, with `LIMIT = 10` and the gold `kani::assume(length <= LIMIT)`. First with no `unwind` line: the CBMC machine starts unrolling the loop into a long ribbon of copies of the body, the counter beside it ticking `iteration 1 … 100 … 3213` while a clock runs to four minutes; no stamp ever comes. "Kani doesn't run the loop. It copies its body out, once per pass, and only then asks the solver. Here it can't tell when to stop copying."
- **The unwind bound** (one frame): a gold `#[kani::unwind(1)]` line appears; the ribbon is cut by a gold scissor after one copy, and at the cut a gold check sits: *unwinding assertion: no path needs another pass.* It fails: red `unwinding assertion loop 0`; behind it 51 amber "?" rows, `UNDETERMINED`, and the summary `** 1 of 52 failed (51 undetermined)`. "The bound is too low, and Kani tells you so. It doesn't pretend the copies it made were the whole loop. Everything past the cut is undetermined: not passed, not failed, not checked."
- **Raise it** (one frame): a dial on the `unwind` value, turned 1 → 10 → 11, with the command `cargo kani --harness check_initialize_prefix --unwind 11` under it. At 10: still red, unwinding assertion. At 11: the unwinding check turns green and a different red row appears: `index out of bounds: the length is less than or equal to the given index`, line 12. "Ten isn't enough, because the buggy loop tries an eleventh pass. Eleven is, and now we can see the real bug."
- **Pause beat 2 (4 s countdown):** the bug fixed, `for i in 0..length`, the buffer showing at most 10 writes, and the harness with `#[kani::unwind(10)]`. On screen: *The loop now runs at most 10 times. With unwind(10), what does Kani report?* Countdown ring top-right. Reveal: red, `unwinding assertion loop 0`, `1 of 37 failed (36 undetermined)`. Then the dial to 11: `0 of 37 failed`, `VERIFICATION:- SUCCESSFUL`. "The bound counts loop tests, not passes. Ten passes need an eleventh test, the one that finds the loop is over. So: one more than the most passes the loop can make."
- **Where a bound can come from** (one frame): three cards, gold. `#[kani::unwind(11)]` on the harness (*best: lives with the harness*); `--default-unwind 11` (*for harnesses without their own*), with a small arrow showing the attribute still wins; `--unwind 11` with `--harness` (*override one harness while experimenting*). Below, a `Cargo.toml` snippet `[workspace.metadata.kani.flags]` / `default-unwind = "1"`: *every harness stops quickly until it states a real bound.*

**Terms introduced:** loop unwinding, unwind bound, `#[kani::unwind]`, unwinding assertion, `UNDETERMINED`, `--unwind`, `--default-unwind`, `[workspace.metadata.kani.flags]`.

---

### 2.9 What a bounded proof proves *[pp. 33–34]*

**What the source covers:**
- The general method for getting a bounded proof through: put a real upper bound on the problem (`LIMIT`); start from a reasonable unwind guess and raise it until the unwinding assertion goes away; if that gets too slow, lower the problem's bound.
- This is a bounded proof, unlike full verification: the harness shows `initialize_prefix` has no errors for slices of size 10, and says nothing about 11 and up. The size is a balance between assurance and Kani's run time; large bounds are worth it only when very high assurance is needed or bigger inputs might fail in new ways.
- Exercise: raise `LIMIT` and the unwind together; when does it take more than a few seconds? (The source: `LIMIT = 100` takes about 3.8 s on the author's machine; some proofs scale poorly even to 5 iterations.)
- Consequence: Kani scales poorly to "big string problems" like parsing, where strange behaviour often needs inputs longer than 10–20 characters.

**Check:**
- `lu-L20`, `lu-L50`, `lu-L100` (fixed loop, `LIMIT` = N, `#[kani::unwind(N + 1)]`): all `** 0 of 37 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. End to end 1.0 s, 1.6 s, 2.1 s; `Verification Time` 0.14 s, 0.55 s, 1.42 s. The source's 3.8 s is machine-dependent; on screen give the shape (time grows with the bound) and "about two seconds at 100", not the source's figure.

**How it plays in the video:**
- **The guarantee, drawn to scale** (one frame): a row of buffer sizes 0, 1, 2, … 10 shaded green, then 11, 12, … fading into grey with a gold fence at 10. "This harness proves something exact: no length up to 10 breaks `initialize_prefix`. Beyond the fence, it says nothing." Beside it, a small plot of the three timings (20, 50, 100 against 0.14 s, 0.55 s, 1.42 s of solver time), rising. "Raising the bound costs time. This loop is cheap; others get expensive at five passes." One grey line: *parsers often need inputs of 20 characters or more before they misbehave, which is where bounded proofs get hard.*
- **The recipe** (one frame): three numbered steps in gold: *1. bound the problem in the harness (`LIMIT`) · 2. start from a guess for `unwind` and raise it until the unwinding assertion passes · 3. if it gets slow, shrink the problem, not the unwind.* "Kani always tells you whether the bound was enough. It's your job to choose a problem size that's worth proving."

**Terms introduced:** bounded proof, problem bound (as distinct from the unwind bound).

---

### 2.10 Nondeterministic values of your own types *[pp. 35–38]*

**What the source covers:**
- `kani::any()` creates nondeterministic (symbolic) values. Kani is bit-precise: it considers every bit pattern that would be *valid* for the type, never one that would be undefined behaviour. Kani ships `kani::any()` for most primitive types and some `std` types.
- An inventory (crate `arbitrary-variables`, `inventory.rs`): `Inventory { inner: VecMap<ProductId, NonZeroU32> }` with `update` and `get`; `ProductId = u32`. The harness `safe_update` (with `#[kani::unwind(3)]`) starts with an empty inventory, takes `id` and `quantity: NonZeroU32` from `kani::any()`, asserts `quantity.get() != 0`, updates, and asserts `inventory.get(&id).unwrap() == quantity`. Verification succeeds: `kani::any()` never returns 0 for `NonZeroU32`, so that first assertion is only a demonstration.
- Types without an implementation: implement `kani::Arbitrary` (recommended; works with `Option<MyType>`, arrays and so on); implement Bolero's `TypeGenerator` (for sharing harnesses with fuzzing and property testing); or write a function that builds the value from nondeterministic parts (needed for types from another crate, and for passing a bound). The `kani` crate isn't on crates.io, so implementations go behind `#[cfg(kani)]` and the derive is written `#[cfg_attr(kani, derive(kani::Arbitrary))]`:
  ```rust
  #[derive(Copy, Clone)]
  #[cfg_attr(kani, derive(kani::Arbitrary))]
  pub enum Rating {
      One,
      Two,
      Three,
  }
  ```
  For the same enum from an external crate:
  ```rust
  pub fn any_rating() -> Rating {
      match kani::any() {
          0 => Rating::One,
          1 => Rating::Two,
          _ => Rating::Three,
      }
  }
  ```
  As a random generator this would be heavily biased towards `Three`; to Kani it is three possibilities, no more likely or less likely than each other.

**Check:**
- `cargo kani --exact --harness inventory::verification::safe_update` part of the run in `arbitrary-variables`: `Check 27: inventory::verification::safe_update.assertion.1` / `SUCCESS` / `""NonZeroU32 is internally a u32 but it should never be 0.""`; `Check 28: …assertion.2` / `SUCCESS` / `"assertion failed: inventory.get(&id).unwrap() == quantity"`; `** 0 of 611 failed (10 unreachable)`; `VERIFICATION:- SUCCESSFUL`. About 7 s for the two harnesses below.
- **Note:** `cargo kani --harness safe_update` as written in the source runs *two* harnesses, `safe_update` and `exercise_solution::verification::safe_update_with_any`, because `--harness` matches any name containing the text (`Complete - 2 successfully verified harnesses, 0 failures, 2 total.`). `--exact` with the full path runs just one. Keep the command off screen, or show it with `--exact`.
- `files/nz_any.rs`: `nonzero_any` (`let quantity: NonZeroU32 = kani::any(); assert!(quantity.get() != 0);`): `** 0 of 7 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`. `plain_any` (same with `u32`): `- Status: FAILURE` / `"assertion failed: quantity != 0"`, `** 1 of 1 failed`. **Pause beat 3 answer: succeeds; `kani::any()` never produces a 0 `NonZeroU32`.**
- `files/any_bool.rs` (`let b: bool = kani::any();`, transmuted to `u8`, `assert!(byte <= 1)`): `** 0 of 1 failed`, `VERIFICATION:- SUCCESSFUL`; backs the `bool` register picture.
- `cargo kani --harness check_rating` (derived `Arbitrary`, asserts `(1..=3).contains(&rating.as_int())`): `** 0 of 63 failed`, `VERIFICATION:- SUCCESSFUL`.
- `av-bounds`, harness `check_any_rating` (`any_rating()` then `assert!(matches!(r, Rating::One | Rating::Two | Rating::Three))`): `** 0 of 2 failed`, `VERIFICATION:- SUCCESSFUL`. `match kani::any()` with integer patterns compiles (the type is inferred as `i32`).
- Not run: Bolero (needs an external framework and its own runner). Left out of the video.

**How it plays in the video:**
- **Only valid values** (one frame): a 32-bit register drawn as a row of cells, every bit lilac, *all 4,294,967,296 patterns* for `u32`. Then the same register labelled `NonZeroU32`: the all-zero pattern is struck out and greyed. A third, `bool`, one byte with only `0000 0000` and `0000 0001` lit. "Kani is bit-precise: it considers every bit pattern the type allows, and only those. A value Rust says can't exist never comes out of `kani::any()`."
- **The inventory** (one frame): `Inventory` in blue with its `VecMap<ProductId, NonZeroU32>` field, `update` and `get` as two small arrows in and out. The `safe_update` harness beside it, teal, with its two lilac `kani::any()` lines and gold `#[kani::unwind(3)]` (caption: *`VecMap` searches with a loop*).
- **Pause beat 3 (4 s countdown):**
  ```rust
  let quantity: NonZeroU32 = kani::any();
  assert!(quantity.get() != 0);
  ```
  On screen: *`kani::any()` stands for every value. Can Kani find a zero here?* Countdown ring top-right. Reveal: green, `0 of 7 failed`, `VERIFICATION:- SUCCESSFUL`. Beside it, the same two lines with `u32`: red, `assertion failed: quantity != 0`. "Every *valid* value. For `NonZeroU32`, zero isn't one." Then the whole `safe_update` stamps green: what we put in with `update` comes back out of `get`, for every id and every quantity.
- **Your own types** (one frame): the `Rating` enum with the `#[cfg_attr(kani, derive(kani::Arbitrary))]` line in teal; `kani::any::<Rating>()` fans out into three lilac blobs, `One`, `Two`, `Three`. Caption: *derive works when every field has `kani::any()`; `#[cfg_attr(kani, …)]` keeps it out of normal builds.* Below, `any_rating` for a type you can't derive on (it's from another crate): `match kani::any()` with `0`, `1`, `_`. A tempting picture first: a bar chart with `Three` taking almost all of the integer line. Then the bars collapse to three equal blobs. "As a random generator, this would almost always say `Three`. Kani isn't sampling. It sees three branches, and checks all three."

**Terms introduced:** nondeterministic (symbolic) value, bit-precise, type validity, `kani::Arbitrary`, `#[derive(kani::Arbitrary)]` / `#[cfg_attr(kani, …)]`, `--exact`.

---

### 2.11 Bounding a nondeterministic collection *[pp. 38–39]*

**What the source covers:**
- `kani::any()` works for `[T; N]`, which has a fixed size, but not for a slice up to size N or a `Vec`: a nondeterministic collection needs a bound, and `kani::any()` takes no arguments. Build one instead, from an empty collection plus a bounded nondeterministic number of entries, or implement or derive `BoundedArbitrary`, which takes a fixed bound.
- Exercise: write `any_inventory(bound: u32) -> Inventory`. Try "exactly `bound`" and "up to `bound`". Bounds must be very small: nondeterministic-size heap structures don't scale well, and a harness like `safe_update` starting from `any_inventory(2)` "will probably take a couple of minutes".

**Check:**
- `av-bounds`, an "up to `bound`" builder (the shape of the crate's `exercise_solution.rs`):
  ```rust
  fn any_inventory(bound: u32) -> Inventory {
      let size: u32 = kani::any();
      kani::assume(size <= bound);
      let mut inner = VecMap::new();
      for _ in 0..size {
          let id: ProductId = kani::any();
          let quantity: NonZeroU32 = kani::any();
          inner.insert(id, quantity);
      }
      Inventory { inner }
  }
  ```
  Harness `up_to_1` (`any_inventory(1)`, `#[kani::unwind(3)]`, then `update` and the `get` assertion): `** 0 of 638 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, 6 s end to end. `up_to_2` (`any_inventory(2)`, `#[kani::unwind(4)]`): `** 0 of 638 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, 9 s end to end (`Verification Time: 7.508325s`). **Out of date:** the source's "a couple of minutes" for size 2. The "exactly `bound`" builder (no `size` variable, `for _ in 0..bound`), harness `exactly_2` with `#[kani::unwind(4)]`: `** 0 of 637 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, 7 s end to end.
- **Note:** the crate's own `exercise_solution.rs` calls `any_inventory(0)`, so its harness only ever starts from an empty inventory; it verifies (`0 of 639 failed (10 unreachable)`) but doesn't exercise the bound.
- `files/arr_bounded.rs`: `let arr: [u8; 4] = kani::any();` verifies; `#[derive(kani::BoundedArbitrary)]` on a struct with a `#[bounded] items: Vec<u8>` field and `kani::bounded_any::<_, 3>()` verifies `b.items.len() <= 3`. `BoundedArbitrary` is named only in this video.

**How it plays in the video:**
- **No argument, no bound** (one frame): `kani::any::<[u8; 4]>()` drawn as four lilac cells, fixed width, green. `kani::any::<Vec<u8>>()` drawn as a lilac strip stretching off the right edge, struck through: *no `kani::any()` for `Vec`*. "A fixed-size array is fine. A vector could be any length, and `any()` has nowhere to put a limit."
- **Build it yourself** (one frame): `any_inventory` in teal, its gold lines highlighted: `kani::assume(size <= bound)` and the loop that inserts `size` lilac entries. Two small switches: *exactly `bound`* (drop the `size` variable, loop `bound` times) and *up to `bound`* (as shown). A timing strip: `any_inventory(1)` 6 s, `any_inventory(2)` 9 s, both green. "Keep these bounds small: heap-allocated structures of unknown size are where Kani slows down fastest." One grey line: *`BoundedArbitrary` does the same thing as a derive, with the bound as a parameter.*

**Terms introduced:** bounded nondeterministic value, `BoundedArbitrary` (named).

---

### 2.12 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the `estimate_size` decision tree with its one red leaf now green:
  1. *Checked without asking:* panics, failed `assert!`s, overflow, division by zero, out-of-bounds indexing and bad pointer reads, in your code and the library code it calls.
  2. *Assume, call, assert:* `kani::assume` narrows the inputs to what callers promise; `assert!` says what must come out.
  3. *Loops need a bound:* `#[kani::unwind(n)]`, one more than the most passes; the unwinding assertion tells you when it's too low, and the proof only covers problems up to the size you chose.
  4. *`kani::any()` means every valid value:* derive `kani::Arbitrary` for your own types, and build collections with an explicit bound.
- One-line tease, on the gold `LIMIT = 10` fence from §2.9: "A harness proves a loop only up to its bound. Kani can also check a function once against a contract, then rely on that contract wherever the function is called."
- End card: *Model-Checked Rust · video 2 of 5*.

**Terms introduced:** none.

---

**Frame plan:**
- 2.1 Cold open — 2
- 2.2 What to carry in — 1
- 2.3 Reading the answer — 3
- 2.4 More than panics — 2
- 2.5 Assume, call, assert — 3
- 2.6 Out of bounds, with and without `unsafe` — 4
- 2.7 Overflow and arithmetic — 4 (pause beat 1)
- 2.8 Loops and unwinding — 6 (pause beat 2)
- 2.9 What a bounded proof proves — 2
- 2.10 Nondeterministic values of your own types — 4 (pause beat 3)
- 2.11 Bounding a nondeterministic collection — 2
- 2.12 Outro — 1
- **Total: 34 frames, ≈ 20 min**

Left out, and why: the Bolero `TypeGenerator` route (needs a separate framework and runner; one route to `any()` for custom types is enough here); the `break`/`continue` unwinding note (vague in the source and not reproduced); the pointer to Kani's list of limitations ("failures Kani cannot spot"), which belongs with a video on what Kani checks and doesn't; the bit-trick midpoint (checked, kept in reserve).

**Corrections to the source:**
- Result numbering and counts are out of date throughout (`Check 1` not `Check 3` for `estimate_size`; `1 of 1 failed` not `1 of 2` for `add_overflow`; `1 of 355 (7 unreachable)` and `1 of 351 (7 unreachable)` not 345/343 (8 unreachable) for `bound_check`; `1 of 52 (51 undetermined)` and `1 of 52` not 67/66 and 68 for `initialize_prefix`).
- `*(0 as *const u32)` no longer compiles: `deref_nullptr` is deny-by-default (an error, not a warning).
- With the lint allowed, the failing check is `null pointer dereference occurred`, not `dereference failure: pointer NULL` (which now reports SUCCESS).
- `1 << x` gives one failing check (`attempt to shift left with overflow`); the `undefined-shift` / "shift distance too large" check is no longer printed.
- The concrete-playback reading `index = 2^64` should be 2⁶⁴ − 1 (`usize::MAX`); playback values also vary between runs.
- The reason the buggy loop needs unwind 11 is that its 11th pass panics; the "one more than the iterations" rule is shown by the fixed loop (10 passes → 11).
- `any_inventory(2)` verifies in about 9 s, not "a couple of minutes"; the crate's exercise solution uses `any_inventory(0)`.
- `--harness safe_update` also runs `safe_update_with_any` (substring match); use `--exact` with the full name.
- The example crate `kinds-of-failure` ships the safe indexing in `bounds_check.rs`; the unsafe version shown first in the text is only a comment there.

**Open choices:**
- Title: **One in Four Billion** (chosen). Alternatives: **Every Corner at Once**; **How High to Unwind**.
- §2.4: show the null-pointer example at all? Since rustc now refuses it, it needs an `#[allow]` to reach Kani. Option: keep only the `1 << x` example and give §2.4 one frame (then 33 frames).
- §2.7: keep the `u64` rewrite (no `assume`) as the last beat, or end on the `assume` version and its warning flag?
- §2.11: show the "exactly `bound`" variant's code, or only name it as a switch? (Both builders were run and verify.)

---

## Part 3. Arbitrary values, harness attributes, bounded values and `kani list` *[pp. 40–56]*

**Video:** "Up to Sixteen" — video 3 of 5 · ≈ 20 min · ≈ 31 frames · pause beats: 3 (§3.3 whether `kani::any::<char>()` can produce a surrogate or out-of-range code; §3.7 the verdict of a `should_panic` harness whose check fails; §3.8 `#[kani::unwind(3)]` on a three-element loop)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part3/` (44 single files, each with its `.out`, plus one Cargo crate `my_crate/`) with Kani 0.68.0 (CBMC 6.11.0). Two output details hold for every run below: every compile prints `warning: use of an unstable feature … #![feature(register_tool)]` before `Checking harness …`, and any harness that makes a `char` (or an array of them) also prints `warning: Found the following unsupported constructs: caller_location (1), foreign function (1)`; neither affects the result. On screen, hide both warnings and show only the `Check N:` block(s) that matter, the `SUMMARY` lines, the `VERIFICATION:-` stamp line and the `Complete - …` line. Single-file `kani` compiles as Rust 2015, so `use kani::Arbitrary;` fails there (`error[E0432]: unresolved import \`kani\``) unless `extern crate kani;` comes first; in a Cargo crate (edition 2021) it works. Code on screen that needs the import comes from `my_crate/`.

**The spine.** A harness has two halves: the values that go in, and the instructions written above it. The video opens on a proof that passes for code that is wrong, because the input was only "every vector up to length 16". Then it works through the controls in order: what `kani::any()` really means for a type (every *valid* value), how to narrow it (`any_where`, `assume`), how to get it for your own types (derive or write `Arbitrary`), the attributes that turn a function into a harness and change how it is checked (`proof`, `should_panic`, `unwind`, `solver`, then `stub` and the contract attributes in brief), back to the cold open's bound with `bounded_any` and why a bounded proof is only as good as its bound, and finally `kani list`, which shows what you have. The experimental features themselves (stubbing, contracts, loop contracts, autoharness) are named here only as far as the attribute list needs; each gets the orange padlock and one line.

### 3.1 Cold open *[pp. 51–52]*

**What the source covers:**
- A function that reverses a vector, and a harness that checks reversing twice gives back the input, for every `Vec<bool>` of length at most 16:
  ```rust
  #[kani::proof]
  #[kani::unwind(17)]
  fn check_reverse_is_its_own_inverse() {
      let input: Vec<bool> = kani::bounded_any::<_, 16>();
      let double_reversed = reverse_vector(reverse_vector(input.clone()));
      for i in 0..input.len() {
          assert_eq!(input[i], double_reversed[i])
      }
  }
  ```
- A wrong version, `bad_reverse_vector`, which pops only the first 16 elements and pushes `T::default()` for the rest, passes the same harness.
  ```rust
  fn bad_reverse_vector<T: Default>(mut input: Vec<T>) -> Vec<T> {
      let mut reversed = vec![];
      for i in 0..input.len() {
          if i < 16 {
              reversed.push(input.pop().unwrap());
          } else {
              reversed.push(T::default())
          }
      }
      reversed
  }
  ```

**Check:**
- `22_reverse_good.rs` (correct `reverse_vector`, bound 16, `unwind(17)`): `** 0 of 605 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL` (about 8 s).
- `23_reverse_bad.rs` (`bad_reverse_vector`, same harness): `** 0 of 605 failed (10 unreachable)`, `VERIFICATION:- SUCCESSFUL` (about 10 s). The wrong code passes, as the source says.
- `24_reverse_bad_17.rs` (bound 17, `unwind(18)`): `Check 34: check_reverse_is_its_own_inverse.assertion.1 - Status: FAILURE - Description: "assertion failed: input[i] == double_reversed[i]"`, `** 1 of 605 failed (10 unreachable)`, `VERIFICATION:- FAILED` (about 13 s).
- `24b_playback.out` (same file, `-Z concrete-playback --concrete-playback=print`): the counterexample is a vector of length 17 whose first element is `true` (the rest don't matter). Twice "reversed", it comes back with `false` in position 0.
- No `-Z` flag is needed for `bounded_any` in 0.68.0, although the source calls the feature experimental.

**How it plays in the video:**
- `bad_reverse_vector` on the left (blue), the `if i < 16` line glowing faintly. "Here's a function that reverses a vector. It has a bug: after sixteen elements it stops reversing and pads with `false`."
- The harness slides in on the right (teal), its `bounded_any::<_, 16>()` call in lilac with a gold `16`. A lilac cloud of vectors of lengths 0 to 16 flows into the CBMC machine. Green stamp: `VERIFICATION:- SUCCESSFUL`. "Kani checked every vector up to length sixteen. Every one passes."
- The gold `16` ticks to `17` (and `unwind(17)` to `18`). The cloud grows by one ring; one red vector is picked out of it: 17 cells, the first one `true`. Red stamp: `VERIFICATION:- FAILED`. "One element more, and Kani finds it. The proof was true. It just wasn't about what we thought."
- Title card: **Up to Sixteen** · Model-Checked Rust · video 3 of 5. Under it, a one-line promise: *what goes into a harness, what goes on top of it, and how far it reaches.*

**Terms introduced:** bound (gold, first use), `bounded_any` (named).

---

### 3.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates the Kani basics the rest of the video relies on, so it stands alone.

**Check:**
- `01_refresher.rs`:
  ```rust
  fn halve_then_double(x: u8) -> u8 {
      (x / 2) * 2
  }

  #[kani::proof]
  fn check_round_trip() {
      let x: u8 = kani::any();
      assert!(halve_then_double(x) == x);
  }
  ```
  Output: `Check 4: check_round_trip.assertion.1 - Status: FAILURE - Description: "assertion failed: halve_then_double(x) == x" - Location: 01_refresher.rs:8:5 in function check_round_trip`, then `SUMMARY: ** 1 of 4 failed`, `Failed Checks: assertion failed: halve_then_double(x) == x`, `VERIFICATION:- FAILED`, `Complete - 0 successfully verified harnesses, 1 failures, 1 total.` (Checks 1–3, division by zero and overflow inside `halve_then_double`, are `SUCCESS`.)

**How it plays in the video:**
- One frame, three tiles built up in turn:
  1. *A harness is a test with no chosen input:* the teal `#[kani::proof]` line over `check_round_trip`. "Kani finds every function marked `#[kani::proof]` and checks it."
  2. *`kani::any()` is every value:* `let x: u8 = kani::any();` with a lilac cloud of all 256 bytes flowing into `halve_then_double`. "Not a random byte. All of them at once."
  3. *Reading a result:* the cut output, with three labels: the `Check 4:` line ("one check per thing that could go wrong; its name is *function.class.number*"), the red `FAILURE` row, and the stamp `VERIFICATION:- FAILED`. A red `1` is picked out of the cloud: "Any odd number breaks it; 1 halves to 0 and doubles back to 0."

**Terms introduced:** none new (harness, `#[kani::proof]`, `kani::any()`, check, status, verification stamp restated).

---

### 3.3 Every value of a type: the `Arbitrary` trait *[pp. 41–42]*

**What the source covers:**
- `Arbitrary` is where `kani::any()` comes from. A type implements it when Kani can represent every value of the type, so unbounded types such as `Vec` can't.
  ```rust
  pub trait Arbitrary
  where
      Self: Sized,
  {
      fn any() -> Self;
      fn any_array<const MAX_ARRAY_LENGTH: usize>() -> [Self; MAX_ARRAY_LENGTH] {
          [(); MAX_ARRAY_LENGTH].map(|_| Self::any())
      }
  }
  ```
- Basic usage: `let x: u32 = kani::any();` is every `u32`; `let y: bool = kani::any();` is both `true` and `false`; `let z: [char; 10] = kani::any();` is an array of length 10 where each element can be any `char`.
- Kani implements `Arbitrary` for the primitive types and some standard library types.

**Check:**
- `02_basic_any.rs` (the three `any()` calls feeding a `my_function` that asserts `z[3] != 'Q'` when `y && x == 7`): `Check 7: my_function.assertion.2 - Status: FAILURE - Description: "assertion failed: z[3] != 'Q'"`, `** 1 of 265 failed (7 unreachable)`, `VERIFICATION:- FAILED`. Kani found `y = true`, `x = 7`, `z[3] = 'Q'` together.
- `03_char_valid.rs`:
  ```rust
  #[kani::proof]
  fn char_is_always_valid() {
      let c: char = kani::any();
      let n = c as u32;
      assert!(n <= 0x10FFFF);
      assert!(n < 0xD800 || n > 0xDFFF);
  }
  ```
  `** 0 of 69 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`. **Pause beat 1 answer: no; `kani::any()` only produces valid `char`s.**
- `08_nonzero.rs`: `let n: NonZeroU8 = kani::any(); let q = 200 / n.get(); assert!(q <= 200);` verifies (`** 0 of 10 failed (1 unreachable)`); the division-by-zero check passes, so `any()` never yields 0 for `NonZeroU8`.
- `10_vec_any.rs` (`let v: Vec<u8> = kani::any();`): compile error `error[E0277]: the trait bound \`std::vec::Vec<u8>: kani::Arbitrary\` is not satisfied`.
- `any_array`: in single-file mode `u8::any_array::<4>()` needs the trait in scope (see the note at the top); `04b_any_array_fq.rs` (`<u8 as kani::Arbitrary>::any_array::<4>()`) verifies, and `my_crate`'s `check_modify` (`use kani::Arbitrary;` then `u8::any_array::<2>()`) verifies. `kani::any()` on an array type does the same job and needs no import, so the screen shows that form.

**How it plays in the video:**
- **The trait card:** the `Arbitrary` trait in lilac, two methods. `any()` is highlighted: "One method, one job: stand for every value of the type." `any_array` gets a smaller caption: *an array of N independent `any()`s.*
- **Three clouds:** `u32` (a long lilac bar from 0 to 4 294 967 295), `bool` (two dots), `[char; 10]` (ten slots, each with its own small cloud). They flow into `my_function`; red stamp with `assertion failed: z[3] != 'Q'`, and the three values Kani picked light up together: `y = true`, `x = 7`, `z[3] = 'Q'`. "Kani doesn't try values one at a time. It found the one combination of three inputs that breaks the assert."
- **"Every value" means every valid value:** a `char` cell expands into the 32-bit range 0 … 0xFFFFFFFF. Two parts of it are greyed out with hatching: the surrogate gap 0xD800 … 0xDFFF and everything above 0x10FFFF. "A `char` is stored in 32 bits, but most bit patterns aren't a `char`."
- **Pause beat 1 (4 s countdown):** the `char_is_always_valid` harness. On screen: *Can `kani::any()` hand back a `char` that's in the gap, or above 0x10FFFF?* Countdown ring top-right. Reveal: green stamp, `0 of 69 failed`. "Never. `kani::any()` only makes values that are legal for the type, the same way safe Rust only can."
- **One strip, same idea:** `NonZeroU8` as a byte bar with 0 greyed out; `200 / n.get()` stamps green. "The type says not zero, so `any()` never gives zero."
- **Where it stops:** `let v: Vec<u8> = kani::any();` types in; red compile error `the trait bound Vec<u8>: kani::Arbitrary is not satisfied`. The `Vec` drawn as a row of cells running off the right edge. "A vector can be any length. There's no 'every value' Kani could hold, so `Vec` doesn't get `any()`. To get one, you have to give it a bound."

**Terms introduced:** `Arbitrary`, `any()`, `any_array` (named), valid value, unbounded type.

---

### 3.4 Narrowing the cloud: `any_where` and `assume` *[p. 42]*

**What the source covers:**
- `kani::any_where` and `kani::assume()` add constraints to arbitrary values:
  ```rust
  #[kani::proof]
  fn verify_with_constraints() {
      let x: u32 = kani::any_where(|t| *t < 1000); // Constrain x to be less than 1000
      kani::assume(x % 2 == 0); // Constrain x to be even

      // Now x represents all even numbers from 0 to 998
      my_function(x);
  }
  ```

**Check:**
- `05_any_where.rs`, harness `verify_with_constraints` with a `my_function` that asserts `x < 1000`, `x % 2 == 0` and `x <= 998`: `** 0 of 13 failed`, `VERIFICATION:- SUCCESSFUL`.
- Harness `verify_998_reachable` (same constraints, `kani::cover!(x == 998)` and `kani::cover!(x == 999)`): cover 1 `SATISFIED`, cover 2 `UNSATISFIABLE`, `** 1 of 2 cover properties satisfied`. So the range really is "even, 0 … 998", top end included. The cover lines are evidence only; on screen they appear as two rose ticks, not as code.

**How it plays in the video:**
- The full `u32` bar in lilac. `any_where(|t| *t < 1000)` lands as a gold clamp: everything above 999 fades. "`any_where` takes a condition and keeps only the values that meet it."
- `kani::assume(x % 2 == 0)` in gold: every odd tick in the remaining range fades, leaving a comb 0, 2, 4, … 998. "`assume` does the same thing as its own line. Kani throws away every path where the condition is false."
- Two rose markers on the comb: 998 lit (*reached*), 999 dark (*never reached*). "What's left is exactly the even numbers up to 998."
- One grey caption: *a narrower cloud means a weaker claim: you've proved it only for what's left.*

**Terms introduced:** `kani::any_where`, `kani::assume` (restated as gold), constraint.

---

### 3.5 Your own types: derive or write `Arbitrary` *[pp. 42–43]*

**What the source covers:**
- `#[derive(kani::Arbitrary)]` works for structs and enums when every field (or every variant's fields) implements `Arbitrary`.
  ```rust
  #[derive(kani::Arbitrary)]
  struct Point {
      x: i32,
      y: i32,
  }

  #[derive(kani::Arbitrary)]
  enum Status {
      Ready,
      Processing(u32),
      Error { code: (char, i32) },
  }
  ```
  `let point: Point = kani::any();` gives any `x` and any `y`; `let status: Status = kani::any();` can be any variant, with any payload.
- A manual implementation adds constraints or custom logic. Kani's own `Arbitrary` for `NonZeroU8` takes any `u8`, assumes it isn't 0, and wraps it:
  ```rust
  impl Arbitrary for NonZeroU8 {
      fn any() -> Self {
          let val = u8::any();
          kani::assume(val != 0);
          unsafe { NonZeroU8::new_unchecked(val) }
      }
  }
  ```
- An alternative way to add value constraints is the `Invariant` trait.

**Check:**
- `06_derive_point.rs` (with `fn process_point(p: Point) -> i32 { p.x + p.y }`): `Check 1: process_point.assertion.1 - Status: FAILURE - Description: "attempt to add with overflow"`, `** 1 of 1 failed`, `VERIFICATION:- FAILED`.
- `07_derive_status.rs` (the `match` with one `kani::cover!` per arm: `Ready`; `Processing(id)` with `id == u32::MAX`; `Error { code }` with `code == ('\u{10FFFF}', -1)`): `** 3 of 3 cover properties satisfied`, `VERIFICATION:- SUCCESSFUL`. Every variant, and the extreme payloads, are reachable.
- `11_derive_vec_field.rs` (`#[derive(kani::Arbitrary)] struct Bag { items: Vec<u8> }`): `error[E0277]: the trait bound \`std::vec::Vec<u8>: kani::Arbitrary\` is not satisfied`. Confirms "all fields must implement `Arbitrary`".
- The `NonZeroU8` impl is Kani's own; user code can't write it (Rust's orphan rule: neither the trait nor the type is yours). The same pattern on a type you own, `09b_manual_impl_fq.rs`:
  ```rust
  struct Even(u32);

  impl kani::Arbitrary for Even {
      fn any() -> Self {
          let val: u32 = kani::any();
          kani::assume(val % 2 == 0);
          Even(val)
      }
  }
  ```
  with a harness asserting `(e.0 / 2) * 2 == e.0`: `** 0 of 6 failed`, `VERIFICATION:- SUCCESSFUL`. (`09_manual_impl.rs`, writing `u32::any()` as the source does, also verifies.)
- `33_invariant.rs`: `kani::Invariant` exists in 0.68.0 with one method, `fn is_safe(&self) -> bool`, and a *safe* `impl` (writing `unsafe impl` gives `error[E0199]: implementing the trait \`kani::Invariant\` is not unsafe`). Named only in the video.

**How it plays in the video:**
- **Derive a struct:** `Point` with its derive line in lilac; two i32 clouds snap into the two fields. `process_point` adds them; red stamp `attempt to add with overflow`, with two large values picked out of the two clouds. "Deriving `Arbitrary` gives you every `Point`, including the ones you didn't think of."
- **Derive an enum:** `Status` as three doors. A lilac cloud splits three ways: one dot through `Ready`, a u32 bar through `Processing`, a `(char, i32)` pair of clouds through `Error`. Three rose ticks appear on the three `match` arms. "Every variant, with every payload."
- **The rule:** one line under both: *derive works when every field already implements `Arbitrary`.* A `Vec` field is tried; red `not satisfied`.
- **Write it yourself:** `Even` with its four-line `impl` in lilac; the `assume` line gold. The u32 bar becomes a comb. "Make any value, throw away the ones you don't want, wrap what's left. That's also how Kani builds `NonZeroU8`: take any byte, assume it isn't zero." The harness stamps green.
- A grey footnote line: *another way to state which values are valid: the `Invariant` trait.*

**Terms introduced:** `#[derive(kani::Arbitrary)]`, manual `impl Arbitrary`, `Invariant` (named only).

---

### 3.6 Marking a harness: `#[kani::proof]` *[p. 44]*

**What the source covers:**
- Kani's attributes mark functions as harnesses and control how they're checked. The list: `#[kani::proof]`, `#[kani::should_panic]`, `#[kani::unwind(<number>)]`, `#[kani::solver(<solver>)]`, `#[kani::stub(<original>, <replacement>)]`, and the contract attributes.
- `#[kani::proof]` marks a function as a proof harness: like a test harness (especially a property-based one), it may use the Kani API such as `kani::any()`. A harness is the smallest unit Kani verifies. `kani` and `cargo kani` collect every function with the attribute and verify each.
- Example: `#[kani::proof] fn my_harness() { assert!(1 + 1 == 2); }` prints `Checking harness my_harness...`, then CBMC's messages and the results.
- Any other Kani attribute without `#[kani::proof]` is a compile error. `#[kani::proof]` works only on functions without parameters.

**Check:**
- `12_my_harness.rs`: `Checking harness my_harness...`, `** 0 of 2 failed`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`
- `13_proof_params.rs` (`fn harness_with_input(x: u8)`): `error: functions used as harnesses cannot have any arguments`.
- `14_unwind_no_proof.rs` (`#[kani::unwind(4)]` on a plain function): `error: the \`unwind\` attribute also requires the \`#[kani::proof]\` attribute`. `31_should_panic_no_proof.rs`: `error: the \`should_panic\` attribute also requires the \`#[kani::proof]\` attribute`.

**How it plays in the video:**
- **The attribute stack:** a teal harness card with an empty slot above its `fn` line. The five attribute names fan out beside it as teal tags, the last two (`stub`, contract attributes) with small orange padlocks. "Everything Kani needs to know about a harness, apart from its body, is written on top of it."
- **Collect, then check:** a file of mixed functions; the ones carrying `#[kani::proof]` lift out and line up in a queue into the CBMC machine. A terminal prints `Checking harness my_harness...`, then the green stamp and the `Complete - 1 successfully verified harnesses …` line. "Every harness is checked on its own. One harness, one verdict."
- **Two rules,** each a small red card: a harness with a parameter `(x: u8)` → `functions used as harnesses cannot have any arguments` ("inputs come from `kani::any()` inside the body, never from a caller"); `#[kani::unwind(4)]` on a plain function → `the unwind attribute also requires the #[kani::proof] attribute`.

**Terms introduced:** attribute, proof harness (restated), harness collection.

---

### 3.7 Expecting a panic: `#[kani::should_panic]` *[pp. 45–46]*

**What the source covers:**
- `#[kani::should_panic]` says a harness is expected to panic: *negative verification*, like `#[should_panic]` for unit tests.
- It only changes the overall result. Three outcomes:
  - `VERIFICATION:- FAILED (encountered no panics, but at least one was expected)` when no check failed;
  - `VERIFICATION:- FAILED (encountered failures other than panics, which were unexpected)` when some failed checks aren't panics;
  - `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)` otherwise.
- Whether a failed check is a panic is decided by its class, the middle part of the check name `<function>.<class>.<number>`. The source says the class is `panic` (`Check 1: my_harness.panic.1`), that panics include `panic!`, `assert!`, `assert_eq!`, `unwrap` and the panics Rust inserts for indexing, overflow and division by zero, and that `kani::assert`, `kani::check` and contract postconditions (class `assertion`) are not panics.
- Recommended only for negative harnesses that complement positive harnesses already proving something interesting.
- Limitation: it can't pin down *which* panic; after a code change, the panic found may not be the one you meant.
- Example: a `Device` whose `init` asserts `!self.is_init`; calling `init` twice should panic:
  ```rust
  #[kani::proof]
  #[kani::should_panic]
  fn cannot_init_device_twice() {
      let mut device = Device::new();
      device.init();
      device.init();
  }
  ```
  Result: `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`.

**Check:**
- `15_should_panic_device.rs`:
  - `cannot_init_device_twice`: `Check 1: Device::init.assertion.1 - Status: FAILURE - Description: "assertion failed: !self.is_init"`, `** 1 of 13 failed`, `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`. **Pause beat 2 answer: SUCCESSFUL, even though a check failed.**
  - The same body without `should_panic` (`cannot_init_device_twice_plain`): `VERIFICATION:- FAILED`.
  - `init_once_does_not_panic` (one `init`, with `should_panic`): `** 0 of 13 failed`, `VERIFICATION:- FAILED (encountered no panics, but at least one was expected)`.
  - Last line: `Complete - 1 successfully verified harnesses, 2 failures, 3 total.`
- **Correction (class name):** in 0.68.0 the class of a panic is `assertion`, not `panic`: `Device::init.assertion.1` above, and the same for `panic!` (`panic_macro.assertion.1`), overflow (`overflow_is_a_panic.assertion.1`), out-of-bounds indexing, division by zero, and `Option::unwrap` (`std::option::unwrap_failed.assertion.1`); all count as panics (`16_should_panic_kassert.rs`, all `SUCCESSFUL (encountered one or more panics as expected)`). The screen uses the real names.
- **Correction (`kani::assert`):** a `should_panic` harness whose only failure is `kani::assert(x < 255, "x is below the top")` reports `Check 1: kani_assert_is_not_a_panic.assertion.1 - Status: FAILURE` and `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`. In 0.68.0 it counts as a panic, the opposite of what the source says. `kani::check` does not exist in 0.68.0 (`16_kani_check_missing.rs`: `error[E0425]: cannot find function \`check\` in crate \`kani\``). The source describes a newer Kani here; the video doesn't make either claim.
- What does give "failures other than panics" in 0.68.0 (`17_should_panic_other.rs`): a null-pointer dereference (class `safety_check`, `Failed Checks: null pointer dereference occurred`) and an unwinding failure (class `unwind`, `unwinding assertion loop 0`) each give `VERIFICATION:- FAILED (encountered failures other than panics, which were unexpected)`, also when a real panic fails alongside (`ub_and_panic`).

**How it plays in the video:**
- **Negative verification:** a teal harness card gets a second tag, `#[kani::should_panic]`, drawn with an inverted stamp outline. "Sometimes the right behaviour is to panic. A device that's already initialised should refuse to be initialised again."
- The `Device` code (blue): `init` with its `assert!(!self.is_init)` line marked.
- **Pause beat 2 (4 s countdown):** the `cannot_init_device_twice` harness, and under it the real check block, `Check 1: Device::init.assertion.1 … Status: FAILURE … "assertion failed: !self.is_init"`, with the stamp line blank. On screen: *A check failed. What's the verdict?* Countdown ring top-right. Reveal: green stamp `VERIFICATION:- SUCCESSFUL (encountered one or more panics as expected)`. "The check still fails, exactly as before. `should_panic` only flips how the whole harness is judged."
- **Three outcomes,** a three-row table built one row at a time, each with its stamp: no check fails → red *no panics, but at least one was expected* (`init` called once); only panics fail → green *as expected*; something that isn't a panic fails → red *failures other than panics*. For the third row a small strip: a null-pointer dereference, class `safety_check`. "Undefined behaviour is never what you expected."
- **What counts as a panic:** the check name split into its three parts, `Device::init` · `assertion` · `1`, with the middle one lit. Around it, chips that all land in the `assertion` class: `assert!`, `panic!`, `unwrap()` on `None`, overflow, index out of bounds, divide by zero. "The class decides it. Every panic Rust can raise is in this class."
- **The catch:** two copies of the harness; in the second, the code has changed and a different line panics, an overflow instead of the `assert!`. Both stamp green. "`should_panic` can't tell you *which* panic it saw. Use it beside positive harnesses that prove what the code does, never instead of them."

**Terms introduced:** `#[kani::should_panic]`, negative verification, check class, positive / negative harness.

---

### 3.8 Loop bounds: `#[kani::unwind]` *[pp. 47–48]*

**What the source covers:**
- `#[kani::unwind(<number>)]` turns off Kani's automatic unwinding and unwinds every loop up to that number of times. Automatic unwinding doesn't always terminate.
- After unwinding, Kani verifies. If a loop wasn't unwound enough, at least one unwinding assertion fails (there's one per loop) and verification fails.
- Example: `my_sum` over `vec![1, 2, 3]`, asserting the sum is 6. Without the attribute it verifies: Kani finds the unwinding value itself. The value needed is the largest number of iterations of any loop plus one: here 3 + 1 = 4.
  ```rust
  fn my_sum(vec: &Vec<u32>) -> u32 {
      let mut sum = 0;
      for elem in vec {
          sum += elem;
      }
      sum
  }

  #[kani::proof]
  #[kani::unwind(3)]
  fn my_harness() {
      let vec = vec![1, 2, 3];
      let sum = my_sum(&vec);
      assert!(sum == 6);
  }
  ```
  With `unwind(3)`: `Failed Checks: unwinding assertion loop 0`, `VERIFICATION:- FAILED`, and the info/tip lines. With `unwind(4)`: `VERIFICATION:- SUCCESSFUL`.

**Check:**
- `18_unwind_none.rs` (no attribute): `** 0 of 201 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`.
- `18_unwind_3.rs`: `Check 202: my_sum.unwind.0 - Status: FAILURE - Description: "unwinding assertion loop 0"`; then
  ```
  SUMMARY:
   ** 1 of 202 failed (201 undetermined)
  Failed Checks: unwinding assertion loop 0
   File: "18_unwind_3.rs", line 3, in my_sum

  VERIFICATION:- FAILED
  [Kani] info: Verification output shows one or more unwinding failures.
  [Kani] tip: Consider increasing the unwinding value or disabling `--unwinding-assertions`.
  ```
  **Pause beat 3 answer: fails; 3 isn't enough for 3 iterations.**
- `18_unwind_4.rs`: `** 0 of 201 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`.
- **Out of date:** the source prints `1 of 187 failed (186 undetermined)` and `0 of 186 failed`, and a path `/home/ubuntu/devices/src/main.rs, line 32`. Use the real counts and file shown above.
- `34_unbounded_loop.rs` (`for i in 0..n` with `n: u32 = kani::any()`, no attribute): still unwinding after 60 s (`Unwinding loop … iteration 2243`), killed. This backs "automatic unwinding doesn't always terminate".

**How it plays in the video:**
- **Unwinding, one picture:** the `for` loop drawn as a circular track; unwinding cuts it into a straight road of copies, lap 1, lap 2, lap 3, with a gold barrier after the last copy. "Kani can't check a loop as a loop. It copies the body out, once per lap, and puts a check at the end: did we need more?"
- **When the road never ends:** a loop over `0..n` with `n` from `kani::any()`; the terminal's `Unwinding loop … iteration` counter spins up past 2 000 with no verdict. "With no limit, Kani can keep unwinding forever. `#[kani::unwind(N)]` sets the limit."
- The `my_sum` code and harness, `vec![1, 2, 3]` drawn as three cells.
- **Pause beat 3 (4 s countdown):** the harness with `#[kani::unwind(3)]` in gold. On screen: *Three elements, unwind 3. What does Kani say?* Countdown ring top-right. Reveal: red stamp, `Failed Checks: unwinding assertion loop 0`, with the `[Kani] tip:` line in grey. "Three laps run, but the loop needs a fourth visit to its condition to find out it's done. Kani can't see that last check, so it can't promise anything."
- The gold number ticks to `4`; green stamp. On the straight road a fourth, short segment appears: the test that exits. Caption: *unwind value = most loop iterations + 1.*
- A short callback to the cold open: `bounded_any::<_, 16>()` beside `#[kani::unwind(17)]`, both gold. "Sixteen elements, seventeen."

**Terms introduced:** unwinding, `#[kani::unwind(N)]`, unwinding assertion, unwind value.

---

### 3.9 Choosing the solver: `#[kani::solver]` *[pp. 48–49]*

**What the source covers:**
- `#[kani::solver(<solver>)]` changes the solver CBMC uses, which may change verification time. Options: `minisat`, `cadical` (the default), `kissat`, `z3`, `bitwuzla`, `cvc5`, or `bin="<SAT_SOLVER_BINARY>"` for a custom SAT solver on the path.
- Example: `#[kani::solver(cadical)]` on a harness that sorts `[2, 3, 1]` and checks the result with three `assert_eq!`s.
- The default may change between Kani versions, so if the solver choice matters a lot for a harness, annotate it even when it's the current default.

**Check:**
- `19_solver_*.rs` (the sort harness, once per solver):
  - no attribute: `Solving with CaDiCaL 3.0.0`, `VERIFICATION:- SUCCESSFUL`, about 0.37 s. CaDiCaL is the default in 0.68.0.
  - `cadical`: the same, about 0.36 s. `minisat`: `Solving with MiniSAT 2.2.1 with simplifier`, `SUCCESSFUL`, about 0.37 s. `kissat`: `Solving with External SAT solver`, `SUCCESSFUL`, about 0.54 s (Kani ships a `kissat` binary in its own `bin/`).
  - `z3`, `bitwuzla`, `cvc5`: `Running SMT2 … using Z3` (and so on), then `** 0 of 930 failed (101 unreachable)` but `VERIFICATION:- FAILED`. None of the three is installed on this machine; Kani gives no clearer message. They must be installed separately. Keep these runs off screen.

**How it plays in the video:**
- The CBMC machine with its small SAT box; the box slides out and a row of interchangeable cartridges is shown beside it: `cadical` (lit, *default*), `minisat`, `kissat`, then a group `z3 · bitwuzla · cvc5` with a small note *SMT solvers, installed separately*, and `bin="…"` as a blank cartridge.
- The sort harness with `#[kani::solver(cadical)]` in teal; green stamp. "Same question, different engine. The answer doesn't change; the time it takes can."
- Caption: *if a harness is only fast with one solver, write that solver down, even if it's today's default.*

**Terms introduced:** SAT solver (restated), `#[kani::solver]`, CaDiCaL, SMT solver (named).

---

### 3.10 The rest of the list: stubs and contracts *[pp. 49–50]*

**What the source covers:**
- `#[kani::stub(<original>, <replacement>)]` replaces one function or method with another during compilation (stubbing is an experimental feature).
- Contract attributes, listed only:
  - proof harness for contracts: `#[kani::proof_for_contract(name-of-function)]`
  - verified stubbing: `#[kani::stub_verified]`
  - function contracts: `#[kani::requires]`, `#[kani::modifies]`, `#[kani::ensures]`, `#[kani::recursion]`
  - loop contracts: `#[kani::loop_invariant]`, `#[kani::loop_modifies]`, `#[kani::loop_decreases]`.

**Check:**
- `20_stub.rs`:
  ```rust
  fn read_sensor() -> u8 {
      42 // stands for real hardware I/O
  }

  fn mock_sensor() -> u8 {
      kani::any()
  }

  fn scaled() -> u16 {
      read_sensor() as u16 * 4
  }

  #[kani::proof]
  #[kani::stub(read_sensor, mock_sensor)]
  fn check_scaled() {
      assert!(scaled() <= 1020);
  }
  ```
  Without a flag: `error: Using the stub attribute requires activating the unstable \`stubbing\` feature`. With `-Z stubbing`: `check_scaled` `VERIFICATION:- SUCCESSFUL`; a second harness `check_scaled_wrong` asserting `scaled() == 168` (true for the real `read_sensor`) `FAILED`, which shows the stub really replaced it.
- `21_contract_attrs.rs`: all nine contract attribute names compile and run under `-Z function-contracts -Z loop-contracts -Z stubbing` (`stub_verified` needs `-Z stubbing` as well, `error: Using the stub_verified attribute requires activating the unstable \`stubbing\` feature` otherwise; loop contracts also need `#![feature(stmt_expr_attributes)]` and `#![feature(proc_macro_hygiene)]`). The file exists only to confirm the names; its results are not used.

**How it plays in the video:**
- **Stub, one frame:** `scaled` calls `read_sensor` (blue). An orange padlocked `#[kani::stub(read_sensor, mock_sensor)]` tag lands on the harness; the `read_sensor` box is swapped for `mock_sensor`, which emits a lilac cloud instead of a fixed 42. Green stamp. "A stub swaps a function for another one, only while Kani checks. Handy for code Kani can't or shouldn't look into, like hardware. It's experimental, so it needs `-Z stubbing`." The padlock glows on the `-Z stubbing` flag.
- **Contracts, one card:** an orange-padlocked card in three groups, the names in lilac (function and loop contracts) and teal (`proof_for_contract`, `stub_verified`): *checking a function against its contract · using a checked contract in place of the function · writing the contract · loop contracts*. "These attributes let you state what a function or a loop promises, and check it once. They belong to Kani's experimental features, each with its own `-Z` flag." No code.

**Terms introduced:** stub, `#[kani::stub]`, `-Z` flag (orange padlock), contract attribute (names only).

---

### 3.11 Bounded values for unbounded types *[pp. 51–53]*

**What the source covers:**
- An experimental feature to bound otherwise unbounded types. `Vec<T>` has no `Arbitrary` because a vector can grow without limit; instead, prove the property up to a bound. The proof holds only up to the bound, but can still give confidence.
- The reversing example (§3.1): `kani::bounded_any::<_, 16>()` makes a vector of length at most 16; with `#[kani::unwind(17)]` Kani proves `reverse_vector` is its own inverse for vectors up to size 16.
- **Proof incompleteness:** this is not a complete proof. `bad_reverse_vector` passes the same harness. Bounded proofs are useful but incomplete; it may be worth testing several bounds.
- **Custom bounded types:** Kani provides several `BoundedArbitrary` implementations, and a derive macro; mark the fields to bound with `#[bounded]`, and every other field must implement `Arbitrary`:
  ```rust
  #[derive(BoundedArbitrary)]
  struct MyVector<T> {
      #[bounded]
      vector: Vec<T>,
      capacity: usize
  }
  ```
- Limitation: one bound for the whole type; all bounded fields share it.

**Check:**
- `22_reverse_good.rs`, `23_reverse_bad.rs`, `24_reverse_bad_17.rs`, `24b_playback.out`: as in §3.1.
- `25_derive_bounded.rs` (`#[derive(kani::BoundedArbitrary)]` on `MyVector<T>`, harness `let v: MyVector<u8> = kani::bounded_any::<_, 4>();` with `#[kani::unwind(5)]`, asserting `v.vector.len() <= 4` and covering `len == 4 && capacity == usize::MAX`): `** 0 of 155 failed (2 unreachable)`, `** 1 of 1 cover properties satisfied`, `VERIFICATION:- SUCCESSFUL`.
- **Correction (minor):** the source's bare `#[derive(BoundedArbitrary)]` fails without an import (`25b_derive_bounded_bare.rs`: `error: cannot find derive macro \`BoundedArbitrary\` in this scope`, `error: cannot find attribute \`bounded\` in this scope`). Write `#[derive(kani::BoundedArbitrary)]`, as the screen does.
- `32_two_bounded.rs` (two `#[bounded]` `Vec<u8>` fields, `bounded_any::<_, 3>()`): both lengths ≤ 3, and `a.len() == 3 && b.len() == 3` is reachable (`SATISFIED`): one bound, shared.
- `26_bounded_other.rs`: `String` and `Option<Vec<u8>>` also work with `bounded_any::<_, 3>()` (`VERIFICATION:- SUCCESSFUL`). Not needed on screen beyond "several types".
- The source's text calls it "`BoundedAny`"; the function is `kani::bounded_any` and the trait is `kani::BoundedArbitrary`. Use those names.

**How it plays in the video:**
- **A gold lid on `Vec`:** the `Vec` from §3.3, running off the screen, gets a gold cap at length 16. `kani::bounded_any::<_, 16>()` in lilac with the `16` in gold. "There's no 'every vector'. But there is 'every vector up to length 16': every length from 0 to 16, every element any value."
- **Back to the cold open:** the good `reverse_vector` with the harness: green. Then `bad_reverse_vector`: green as well, the two stamps side by side. "Both pass. The proof is exactly as strong as its bound."
- **Where the bug lives:** a length axis 0 … 20; the checked region 0 … 16 shaded gold; the bug's region, 17 and up, shaded red beyond it. The bound moves to 17; the counterexample from §3.1 drops out (17 cells, first `true`), and the red stamp. Caption: *a bounded proof says nothing past its bound. Try more than one.*
- A one-line cost note, grey: *16 took about 10 seconds, 17 about 13; bigger bounds cost more.*
- **Your own bounded types:** `MyVector<T>` with `#[derive(kani::BoundedArbitrary)]` in lilac, the `#[bounded]` field marked gold, `capacity: usize` with an ordinary lilac cloud. "Mark the fields that need a bound. Everything else is ordinary `Arbitrary`." A second gold field slides in under the same cap: *one bound per type, shared by every bounded field.*

**Terms introduced:** `kani::bounded_any`, `BoundedArbitrary`, `#[bounded]`, bounded proof, incompleteness.

---

### 3.12 What you've got: `kani list` *[pp. 54–56]*

**What the source covers:**
- `kani list <FILE>` or `cargo kani list` gives an overview of the harnesses and contracts in a project: useful for seeing which code has verification and tracking progress.
- Options: `--format pretty|markdown|json` (default `pretty`, tables on the terminal; `markdown` and `json` write the same information to files) and `--std` (for a local copy of the standard library, standalone `kani` only).
- Two tables: *Contracts* (functions with contract attributes and the `#[kani::proof_for_contract]` harnesses for each, `NONE` if there aren't any) and *Standard Harnesses* (every `#[kani::proof]`).
- By default only hand-written harnesses are listed.

**Check:**
- `my_crate/` (a crate built to match the source's example: `example::implementation::{bar, foo, func}` and `example::prep::parse` under contracts; `check_bar`, `check_foo_u32`, `check_foo_u64`, `check_func`, `check_modify`, `check_new` in `example::verify`). `cargo kani list -Z function-contracts` prints exactly the source's two tables (rows, `NONE` for `parse`, `Total | 4 | 4` and `Total | 2`); the header reads `Kani Rust Verifier 0.68.0 (cargo plugin)` (the source shows `0.65.0 (standalone)`).
- `cargo kani -Z function-contracts` on the same crate: all six harnesses `VERIFICATION:- SUCCESSFUL`, `Complete - 6 successfully verified harnesses, 0 failures, 6 total.`
- **Correction:** without `-Z function-contracts`, `cargo kani list` on a crate with contracts stops with `error: Using the proof_for_contract attribute requires activating the unstable \`function-contracts\` feature`. The source doesn't mention the flag.
- `--format markdown` prints `Wrote list results to …/kani-list.md` (the same two tables in Markdown); `--format json` writes `kani-list.json` with `standard-harnesses`, `contract-harnesses`, `contracts` and `totals` (`"standard-harnesses": 2, "contract-harnesses": 4, "functions-under-contract": 4`).
- `30_list_single.rs` (two plain harnesses, `kani list`): `Contracts: No contracts or contract harnesses found.` and a Standard Harnesses table with `check_a`, `check_b`, `Total | 2`.
- `--std` not run (needs a local copy of the standard library source). Left out of the video.

**How it plays in the video:**
- A terminal types `cargo kani list -Z function-contracts` (the flag with an orange padlock, since this crate uses contracts). The *Contracts* table draws row by row. The `parse` row's `NONE` cell flashes amber. "Four functions have contracts. Three are checked by a harness. One isn't, and this table is how you'd notice."
- The *Standard Harnesses* table follows: `check_modify`, `check_new`, `Total 2`. "And every ordinary harness, by name."
- Two small file icons drop out of the terminal: `kani-list.md` and `kani-list.json`, labelled `--format markdown` and `--format json`. "The same overview, as a file you can keep in CI or track over time."
- Caption: *`list` reads the code; it doesn't verify anything.* Beside it, a single `cargo kani` run of the same crate with `Complete - 6 successfully verified harnesses, 0 failures, 6 total.`

**Terms introduced:** `kani list`, `cargo kani list`, `--format`, contract harness (named), standard harness.

---

### 3.13 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built over the cold open's two stamps (green at 16, red at 17):
  1. *`kani::any()` is every valid value:* `Arbitrary` gives it for primitives and arrays; derive it or write it for your own types; `any_where` and `assume` narrow it.
  2. *Attributes say how a harness is checked:* `proof` marks it, `should_panic` flips the verdict for panics, `unwind` sets the loop limit, `solver` picks the engine; `stub` and the contract attributes are experimental.
  3. *A bounded proof is as strong as its bound:* `bounded_any` and `BoundedArbitrary` give every value up to N, and nothing past it.
  4. *`kani list` shows what you have:* harnesses, contracts, and the contracts nothing checks.
- One-line tease, shown on the amber `NONE` cell: "A contract with no harness is a promise nobody has checked yet."
- End card: *Model-Checked Rust · video 3 of 5*.

**Terms introduced:** none.

---

**Frame plan:**
- 3.1 Cold open — 2
- 3.2 What to carry in — 1
- 3.3 Every value of a type: the `Arbitrary` trait — 4 (pause beat 1)
- 3.4 Narrowing the cloud: `any_where` and `assume` — 2
- 3.5 Your own types: derive or write `Arbitrary` — 3
- 3.6 Marking a harness: `#[kani::proof]` — 2
- 3.7 Expecting a panic: `#[kani::should_panic]` — 4 (pause beat 2)
- 3.8 Loop bounds: `#[kani::unwind]` — 3 (pause beat 3)
- 3.9 Choosing the solver: `#[kani::solver]` — 1
- 3.10 The rest of the list: stubs and contracts — 2
- 3.11 Bounded values for unbounded types — 4
- 3.12 What you've got: `kani list` — 2
- 3.13 Outro — 1
- **Total: 31 frames, ≈ 20 min**

**Left out:** the `--std` option of `kani list` (needs a local standard-library checkout; nothing to show); the autoharness `--list` flag (belongs to the experimental autoharness feature); the full list of `Arbitrary` implementations (a pointer to API docs, not a lesson); `bin="…"` beyond its cartridge in §3.9.

**Corrections to the source:**
- `should_panic`: in 0.68.0 a panic's check class is `assertion` (`Device::init.assertion.1`), not `panic` as in the source's `my_harness.panic.1`.
- `should_panic`: a failed `kani::assert` counts as a panic in 0.68.0 (`SUCCESSFUL (encountered one or more panics as expected)`), not as a non-panic failure; `kani::check` doesn't exist (`E0425`). The "failures other than panics" outcome comes from safety checks (e.g. null-pointer dereference) and unwinding assertions.
- `unwind` example output is out of date: real counts are `1 of 202 failed (201 undetermined)` with `unwind(3)` and `0 of 201 failed (2 unreachable)` with `unwind(4)` (source: 187/186), and the path is the real file, not `/home/ubuntu/devices/src/main.rs, line 32`.
- `kani list` header is `0.68.0 (cargo plugin)`, not `0.65.0 (standalone)`; on a crate with contracts, `list` needs `-Z function-contracts`.
- `#[derive(BoundedArbitrary)]` needs the path (`kani::BoundedArbitrary`) or an import; the source's text calls the function "`BoundedAny`" (it is `kani::bounded_any`); no `-Z` flag is needed for it in 0.68.0.
- Manual `impl Arbitrary for NonZeroU8` is Kani's own and can't be written in user code (orphan rule); the screen shows the same pattern on a user type (`Even`).
- Not in the source, noted for production: `z3`, `bitwuzla` and `cvc5` must be installed separately; without them `#[kani::solver(z3)]` reports `VERIFICATION:- FAILED` with `0 of 930 failed`. `stub_verified` needs `-Z stubbing` as well as `-Z function-contracts`.

**Open choices:**
- Title alternatives: "Dials on the Harness"; "Any Value, Up to a Bound".
- The cold open spends the bounded-reverse surprise up front, and §3.11 returns to it with the counterexample. The other order (hold it back as a fourth pause beat in §3.11, open on the `should_panic` "a failed check that passes" instead) is possible; I'd keep the bound as the hook, since the title rests on it.
- §3.10 shows one runnable stub example on screen, more than the attribute list itself gives (one line). If the stubbing video wants that example for itself, cut §3.10 to one frame (the padlocked tags only).

---

## Part 4. Experimental features: automatic harnesses, coverage, concrete playback *[pp. 57–83, 113–115]*

**Video:** "Write, Measure, Replay" — video 4 of 5 · ≈ 19 min · ≈ 30 frames · pause beats: 3 (§4.8 which of two loops gets through the default unwinding bound; §4.9 a function that writes to two `Cell`s, under an automatic harness; §4.10 what coverage reports after the assumption is narrowed)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part4/` (7 small crates and 10 single files, 34 recorded runs, each with its `.out`; `run.sh` wraps a run with a 600 s limit) with Kani 0.68.0 (CBMC 6.11.0). Crates: `first-steps-v1`, `first-steps-v2` and `first-steps-v2-2048` (copies of the book's example crates), `screen_sizes` (the cold-open crate), `screen_cov` (the coverage crate, header-free so its line numbers start at 1), `playback` (crate `halves`), plus `sizes` (a wider probe crate). Single files are in `refresher/` and `probe/`. Three output details hold for every autoharness run shown below. The default output is terse and parallel: every per-harness line is prefixed `Thread N:` and harnesses finish in any order; the summary table at the end is sorted, successes first. The skipped-functions table is preceded by a line asking users to comment on a GitHub issue (with its URL): never show it. And a run always prints a `Manual Harness Summary:` block, even when there are no manual harnesses (`No proof harnesses (functions with #[kani::proof]) were found to verify.`): cut it unless the frame is about manual harnesses (§4.9). On screen, show tables and the `Complete - …` line; cut CBMC's progress lines and the `register_tool` warning.

**The spine.** Every harness raises three chores: someone has to write it, someone has to ask how much of the code it actually reached, and when it fails, someone has to turn the counterexample into something you can step through. Kani has an experimental tool for each, and each sits behind its own orange padlock, a `-Z` flag. The video follows the life of one small function, `estimate_size`, the same function in every section. **Write:** `autoharness` writes the obvious harness (`x = any(); f(x)`) for every function in a crate and runs them all; most of the video goes here, because it is the tool a Rust programmer will reach for first, and because its green results need reading with care: what gets a harness, what goes into it, which defaults it runs under, and what a `Success` does not promise. **Measure:** coverage shows that a green harness can still leave lines of the function unreached. **Replay:** concrete playback turns a failure into an ordinary `#[test]` you can run and debug. The three pause beats each test one way a result can mislead: a failure that is really a bound, a success that misses an alias, and a success that never reached a line.

### 4.1 Cold open *[pp. 58–60]*

**What the source covers:**
- Many harnesses have the same shape: make an arbitrary value for each argument of `foo`, then call `foo`. The `autoharness` subcommand writes those harnesses itself and runs them.
- The running example is `estimate_size`, which panics on one input:
  ```rust
  fn estimate_size(x: u32) -> u32 {
      if x < 256 {
          if x < 128 {
              return 1;
          } else {
              return 3;
          }
      } else if x < 1024 {
          if x > 1022 {
              panic!("Oh no, a failing corner case!");
          } else {
              return 5;
          }
      } else {
          if x < 2048 {
              return 7;
          } else {
              return 9;
          }
      }
  }
  ```

**Check:**
- `screen_sizes/` (crate `sizes`: `estimate_size` as above, `average(a, b) = (a + b) / 2`, `midpoint(a, b) = a / 2 + b / 2 + (a % 2 + b % 2) / 2`, `initial(name: &str) -> Option<char>`; all `pub`, no harnesses). `cargo kani autoharness -Z autoharness` (`12_screen_sizes.out`):
  ```
  Kani generated automatic harnesses for 3 function(s):
  | sizes | average           |
  | sizes | estimate_size     |
  | sizes | midpoint          |
  Kani did not generate automatic harnesses for 1 function(s).
  | sizes | initial          | Requires --bounded-arguments for argument(s) name: &str |
  …
  Autoharness Summary:
  | Crate | Selected Function | Kind of Automatic Harness | Verification Result |
  | sizes | midpoint          | #[kani::proof]            | Success             |
  | sizes | average           | #[kani::proof]            | Failure             |
  | sizes | estimate_size     | #[kani::proof]            | Failure             |
  …
  Complete - 1 successfully verified functions, 2 failures, 3 total.
  ```
  (exit code 1).

**How it plays in the video:**
- A Rust editor with the `sizes` crate: four short blue functions, `estimate_size`, `average`, `midpoint`, `initial`, and no harness anywhere. "Four functions. No tests, no harnesses."
- A terminal types `cargo kani autoharness -Z autoharness`. The `-Z autoharness` part carries a small orange padlock. Three rows light up one after another in a table: green `Success` for `midpoint`, red `Failure` for `average` and `estimate_size`; `initial` slides into a separate grey "skipped" tray with its reason. Under the table: `Complete - 1 successfully verified functions, 2 failures, 3 total.` "Kani wrote a harness for three of them, checked every input, and found two bugs. We didn't write a line."
- Two questions appear over the table, each pinned to a row. On `estimate_size`'s red row: *which input?* On `midpoint`'s green row: *did it reach every line?* "A result is only half the story. You also want the input that broke it, and you want to know how much of the code was actually checked."
- Three tool icons build across the screen, a pen (*write*), a ruler (*measure*), a replay arrow (*replay*), each with an orange padlock. Title card: **Write, Measure, Replay** · Model-Checked Rust · video 4 of 5.

**Terms introduced:** automatic harness (named), experimental feature (named).

---

### 4.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates the Kani basics the rest of the video relies on, so it stands alone.

**Check:**
- `refresher/refresher.rs` (`estimate_size` from §4.1 plus the harness below). `kani refresher.rs` (`00_refresher.out`):
  ```
  Check 1: estimate_size.assertion.1
  	 - Status: FAILURE
  	 - Description: "Oh no, a failing corner case!"
  …
  VERIFICATION:- FAILED
  Verification failed for - check_estimate_size
  Complete - 0 successfully verified harnesses, 1 failures, 1 total.
  ```
- The `kani::assume(x < 4096)` tile uses the `verify_success` harness, checked in §4.10: `VERIFICATION:- SUCCESSFUL`.
- The unwinding tile uses `bit_count` from §4.8: `Failed Checks: unwinding assertion loop 0`.

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *A harness is a test with every input:* the teal harness
     ```rust
     #[kani::proof]
     fn check_estimate_size() {
         let x: u32 = kani::any();
         estimate_size(x);
     }
     ```
     with a lilac cloud of every `u32` flowing into the blue function. "`kani::any()` stands for every value of its type at once."
  2. *Assumptions narrow the cloud:* a gold `kani::assume(x < 4096);` line cuts the cloud at 4096. "Inputs the assumption rules out are never checked."
  3. *Reading a result:* the three lines `Check 1: estimate_size.assertion.1` / `- Status: FAILURE` / `- Description: "Oh no, a failing corner case!"`, then the red stamp `VERIFICATION:- FAILED` and the `Complete - 0 successfully verified harnesses, 1 failures, 1 total.` line. "Each check gets a status; one failure fails the harness."
  4. *Proofs are bounded:* a loop drawn as a coil, cut by a gold line after a fixed number of turns. A red tag on the cut: `unwinding assertion`. "Kani unrolls each loop a fixed number of times. If that isn't enough, it says so with a failed check; it doesn't stay quiet."

**Terms introduced:** none new (proof harness, `kani::any()`, `kani::assume`, check, status, unwinding assertion restated).

---

### 4.3 Experimental means `-Z` *[p. 57]*

**What the source covers:**
- Kani has experimental features beyond the ones described; `cargo kani --help` lists them all. To use one, pass `--unstable` or `-Z` followed by the feature's name.

**Check:**
- `kani --help` in 0.68.0 lists 18 values under `-Z, --unstable <UNSTABLE_FEATURE>`, among them `autoharness`, `concrete-playback`, `function-contracts`, `loop-contracts`, `quantifiers`, `source-coverage`, `stubbing`, `unstable-options`.
- Without the flag, each of the three tools in this video refuses to run:
  - `cargo kani autoharness` → `error: The \`autoharness\` subcommand is unstable and requires -Z autoharness`
  - `cargo kani --coverage --harness verify_success` → ``error: The `--coverage` option is unstable and requires `-Z source-coverage` to be used.``
  - `cargo kani --concrete-playback=print` → ``error: The `--concrete-playback` option is unstable and requires `-Z concrete-playback` to be used.``
- The long form works too: `cargo kani autoharness --unstable autoharness --list` runs.
- The feature name for coverage is `source-coverage`, not `coverage`; the option itself is `--coverage`.

**How it plays in the video:**
- Three doors in a row, each with an orange padlock and a nameplate: *autoharness*, *coverage*, *concrete playback*. A terminal under the first door types `cargo kani autoharness`; the padlock shakes and the red error line prints. Then `-Z autoharness` is appended and the padlock clicks open. The other two doors show their keys: `-Z source-coverage` (with `--coverage`), `-Z concrete-playback` (with `--concrete-playback=…`).
- One line on screen: *`-Z <feature>` = `--unstable <feature>` · full list: `kani --help`*. "Experimental features sit behind a flag so you always know when you're using one. Their options and output can change from one version to the next."
- The orange padlock stays on screen next to every command for the rest of the video.

**Terms introduced:** experimental (unstable) feature, `-Z` / `--unstable`.

---

### 4.4 The harness you would have written *[pp. 58–61, 76]*

**What the source covers:**
- **The idea:** to verify `foo`, make arbitrary values for each of its arguments, then call `foo`. `autoharness` scans the crate for functions whose arguments it can generate, generates a harness for each, and runs them. The harnesses are internal: Kani does not change your source code.
- **Usage:** `cargo kani autoharness -Z autoharness` for a crate, or `kani autoharness -Z autoharness <FILE>` for one file. `kani autoharness --help` lists the options.
- **Per-function message:** `Autoharness: Checking function foo against all possible inputs...` (or `foo's contract`, §4.7).
- **Output in three stages:** the selected and skipped tables before verification (unless `--quiet`); each harness's result as it finishes; then the `Autoharness Summary` table (columns `Crate`, `Selected Function`, `Kind of Automatic Harness`, `Verification Result`; sorted by name, successes first) and `Complete - N successfully verified functions, M failures, T total.` Manual harnesses in the crate are verified in the same run and reported in a separate `Manual Harness Summary`.
- **Parallel by default:** as if `--jobs` and `--output-format=terse` had been passed; one CBMC process per thread, results arrive in any order, each line prefixed with its thread. `-j <N>` caps the threads (lower it if memory runs out). `--output-format=regular` verifies one at a time with full per-check output (and can't be combined with `--jobs`). Plain `cargo kani` stays sequential.
- The source's worked example runs `estimate_size` with `--output-format=regular` and shows `Check 3: estimate_size.assertion.1 … Status: FAILURE … Description: "Oh no, a failing corner case!"`, then `Verification failed for - estimate_size` and `Complete - 0 successfully verified functions, 1 failures, 1 total.`

**Check:**
- `screen_sizes/`, terse (`12_screen_sizes.out`), one finished harness:
  ```
  Thread 12: Autoharness: Checking function average against all possible inputs...
  Thread 12:
  VERIFICATION RESULT:
   ** 1 of 3 failed
  Failed Checks: attempt to add with overflow
   File: "src/lib.rs", line 24, in average

  VERIFICATION:- FAILED
  ```
  `midpoint`: `** 0 of 13 failed` / `VERIFICATION:- SUCCESSFUL`.
- `screen_sizes/` with `--output-format=regular` (`12c_screen_sizes_regular.out`): harnesses run one after another, each starting `Autoharness: Checking function … against all possible inputs...`; for `estimate_size`:
  ```
  Check 1: estimate_size.assertion.1
  	 - Status: FAILURE
  	 - Description: "Oh no, a failing corner case!"
  	 - Location: src/lib.rs:10:13 in function estimate_size
  ```
  and for `average`: `Check 1: average.assertion.1 … "attempt to add with overflow" … src/lib.rs:24:5`.
- **Correction:** on the source's own crate (`first-steps-v1`, `02_ah_v1_regular.out`) the failing check is `Check 1: estimate_size.assertion.1`, not `Check 3`. That crate also has a manual harness, `check_estimate_size`, so the real run first verifies it and prints `Manual Harness Summary: Verification failed for - check_estimate_size` before the autoharness table; the source's printed output leaves that out. The `Verification failed for - estimate_size` line does not appear in 0.68.0's autoharness output; the table carries the result.

**How it plays in the video:**
- **The pattern** (one frame): the teal `check_estimate_size` harness from the refresher on the left. Its two lines fade to placeholders, `let x = kani::any();` and `f(x);`, and the harness becomes a stamp labelled *for each function*. The stamp presses once beside each function in the crate, leaving a faint teal ghost of a harness next to it. "This harness is so predictable that Kani can write it for you. For each function: make every argument with `kani::any()`, call it, check everything that can go wrong inside." Caption: *the harnesses live inside Kani; your source doesn't change.* Two commands under it: `cargo kani autoharness -Z autoharness` · `kani autoharness -Z autoharness file.rs`.
- **Three stages of output** (one frame): a timeline with three stations. *Before:* the selected and skipped tables. *During:* result blocks dropping in out of order, each tagged `Thread 12:`, `Thread 1:`, `Thread 9:`; four little CBMC machines run side by side. *After:* the summary table, sorted, successes first, and the `Complete` line. "The harnesses run in parallel, one checker per core, so results arrive in whatever order they finish. The table at the end is the one to read." Small grey caption: *`-j N` caps the threads.*
- **One at a time, in full** (one frame): `--output-format=regular` appended. The parallel machines merge into one. The `estimate_size` block prints in the familiar per-check form (`Check 1: estimate_size.assertion.1`, red `FAILURE`, the description). Beside it, `average`'s check: `attempt to add with overflow`, with `(a + b)` underlined in the code and a picture of two big `u32` bars that add up past the top of the range. `midpoint`, green, halves first. "The terse output is for scanning a crate. Regular output is for reading one failure."

**Terms introduced:** `autoharness`, automatic harness, selected / skipped functions, `Autoharness Summary`, terse vs regular output, `-j` / `--jobs`.

---

### 4.5 Which functions get a harness *[pp. 62–67]*

**What the source covers:**
- **Candidates:** functions defined in the crate being verified (free functions, inherent methods, trait-implementation methods, trait methods with default bodies). Functions from dependencies are not candidates.
- **Selection checks,** in a fixed order; the first one a function fails is its single skip reason. The reasons users see include `Can only be called at compile time`, `Generic Function: <detail>`, `The function does not have a body`, `Did not match provided filters`, `Explicit tail calls are not supported`, `Unsupported variadic calling convention`, `Missing Arbitrary implementation for argument(s) …`, `Requires --bounded-arguments for argument(s) …`.
- **Include and exclude patterns:** `--include-pattern` and `--exclude-pattern` take regular expressions, matched against the path with the crate name in front (`my_crate::foo`). Unanchored unless anchored. If both are given, a function must match an include and no exclude: exclude wins. Patterns match the instantiated name of a generic (`my_crate::foo::<i32>` doesn't match `^my_crate::foo$`).
- **`--list`** compiles and lists the automatic (and manual) harnesses without verifying. (`--format markdown|json` writes a file.)
- **Generic functions:** Kani verifies one instantiation. It tries `i32, u32, usize, u8, i64, u64, f64, f32, bool, char` for every type parameter, then mixes, then types from the crate that implement the bounds (limited search), then `()`. Example `foo<T: Eq>(x: T, y: T)` that panics when `x == y` becomes `foo::<i32>`, shown by that name. A success for `foo::<i32>` says nothing about `foo::<u8>`. `usize` const generics are set to 2.

**Check:**
- Skip reasons: `screen_sizes/` gives `| sizes | initial | Requires --bounded-arguments for argument(s) name: &str |`. `probe/shapes.rs` (`lookup(m: &HashMap<u32, u32>, k: u32)`) gives `| shapes | lookup | Missing Arbitrary implementation for argument(s) m: &std::collections::HashMap<u32, u32> |` (`11_shapes.out`).
- Patterns: `cargo kani autoharness -Z autoharness --include-pattern '^sizes::average$'` (`12b_screen_sizes_include.out`): only `average` is selected (Failure); the other three are listed as skipped with `Did not match provided filters`; `Complete - 0 successfully verified functions, 1 failures, 1 total.` (Same in `sizes/` with `--include-pattern checksum`, `04_ah_checksum_regular.out`.)
- `--list` (`sizes/`, `10_list.out`): prints the selected and skipped tables, then a `Contracts:` table (`ratio` with `kani::internal::automatic_harness`) and a `Standard Harnesses (#[kani::proof]):` table of five, ending `| Total | | 5 |`; no verification, exit 0.
- Generics: `probe/contract.rs`, `not_equal<T: Eq>` (the source's `foo`, renamed) is selected as `not_equal::<i32>` and fails: `Check 1: not_equal::<i32>.assertion.1 … Status: FAILURE … "x and y are equal"` (`13_contract.out`); summary row `| contract | not_equal::<i32>  | #[kani::proof] | Failure |`.

**How it plays in the video:**
- **Who's eligible** (one frame): a crate drawn as a box with its functions inside, dependencies drawn as a separate box outside it (greyed out: *not candidates*). Each function inside walks through a row of gates; at the first gate it fails, it drops into the skipped tray with that gate's label. Two real rows land in the tray: `initial · Requires --bounded-arguments for argument(s) name: &str` and `lookup · Missing Arbitrary implementation for argument(s) m: &std::collections::HashMap<u32, u32>`. "A function is skipped when Kani can't make one of its arguments. The table tells you which argument and why." (§4.6 returns to `initial`.)
- **Choosing by name** (one frame): `--include-pattern '^sizes::average$'` typed; the crate name `sizes::` lights up in front of each function name as the regex slides along. Only `average` passes; the others go grey with `Did not match provided filters`. One line: *both given? exclude wins.* Then `--list`: the tables print and the CBMC machine stays dark. "`--list` shows what would run, without running it."
- **Generics: one type, chosen for you** (one frame):
  ```rust
  pub fn not_equal<T: Eq>(x: T, y: T) {
      if x == y {
          panic!("x and y are equal");
      }
  }
  ```
  A slot machine of candidate types spins (`i32`, `u32`, `usize`, `u8`, …) and stops on `i32`. The summary row prints `not_equal::<i32>` with a red `Failure`. A stack of other instantiations, `::<u8>`, `::<String>`, `::<MyType>`, sits behind it in grey, unchecked. "Kani checks one instantiation and puts it in the name. A pass for `i32` tells you nothing about the others."

**Terms introduced:** skip reason, `--include-pattern` / `--exclude-pattern`, `--list`, instantiation (monomorphization, named once).

---

### 4.6 What goes into each harness *[pp. 67–72]*

**What the source covers:**
- **Arbitrary types:** `kani::any()`. For `&T` or `&mut T`, a value of `T` is generated in storage that lives for the whole harness and a reference to it is passed.
- **Structs and enums without `Arbitrary`:** Kani synthesizes a generator, field by field, choosing an enum variant nondeterministically. Private fields are fine. No `derive` is needed; this is only for autoharness. Not for bare-reference or `NonNull` fields, or types with lifetime arguments.
- **Primitive slices and `Vec`:** `&[T]`, `&mut [T]`, `Vec<T>` with `T` a primitive integer or float are generated "without a length bound", with no "(bounded)" marker. The loop-unwinding bound still applies to loops over them.
- **Bounded arguments, opt-in:** strings and slices of other element types need `--bounded-arguments`; otherwise the function is skipped with `Requires --bounded-arguments`. Bounds: up to 16 elements for slices, 4 bytes for `&str`, 15 bytes plus NUL for C strings; `BoundedArbitrary` types (e.g. `String`, `Vec<bool>`) up to 4. Such harnesses are marked "(bounded)" and a note after the table repeats that results hold only up to the bounds. The bounds are said to be configurable with `--slice-bound`, `--string-bound`, `--bounded-arbitrary-bound`.
- Further models (left out of the video, see the cut list): raw pointers (null, out of bounds, or valid), `Box`/`Rc`/`Arc` (the "(refcount)" marker), `Fn`-bound closures, `fmt` trait implementations, `Formatter`, string-pattern searchers, `--constructor-args` ("(ctor)").

**Check:**
- `probe/shapes.rs` (`11_shapes.out`): `struct Point { x: i32, y: i32 }` (private fields, no derive) with `pub fn manhattan(&self) -> i32 { self.x.abs() + self.y.abs() }`, and `enum Shape { Circle(u32), Square(u32) }` with `area`. Both selected (`Point::manhattan`, `area`). `Point::manhattan`: `** 2 of 14 failed` with `attempt to negate with overflow` (inside `i32::abs`, file path in the toolchain's `core`) and `attempt to add with overflow` at line 10; `area`: `** 3 of 4 failed`, `attempt to multiply with overflow` at lines 21 and 22. On screen show the `attempt to add with overflow` line and the `abs` overflow by name only.
- **Correction (primitive slices are capped in this version):** `probe/slice_len.rs`, `probe/slice_len2.rs` (`05_slice_len.out`, `06_slice_len2.out`): `fn lt20(data: &[u8]) { assert!(data.len() < 20); }` → `Success`; `lt17` → `Success`; `lt16` → `Failure`. Same for `&mut [u8]` and `&[i32]` (`mut_lt20`, `i32_lt20` → `Success`). So in 0.68.0 a direct primitive slice argument has **at most 16 elements**, with no "(bounded)" marker, and the result is the same with `--default-unwind 40` (`06b_…`). `Vec<u8>` is unbounded as described: `fn vec_len(v: Vec<u8>) { assert!(v.len() < 20); }` → `Failure` (`assertion failed: v.len() < 20`). A consequence: `checksum(data: &[u8])` with a `for` loop passes its `unwinding assertion loop 0` at the default bound of 20 (`04_ah_checksum_regular.out`), while the same loop over a `Vec<u8>` fails it (`07_bounded_default.out`).
- `probe/bounded.rs` without the flag (`07_bounded_default.out`): `flags(data: &[bool])`, `initial(name: &str)`, `short_name(name: &str)` all skipped with `Requires --bounded-arguments for argument(s) …`. With `--bounded-arguments` (`07b_bounded_args.out`):
  ```
  | bounded | flags             | #[kani::proof] (bounded)  | Success             |
  | bounded | initial           | #[kani::proof] (bounded)  | Success             |
  | bounded | short_name        | #[kani::proof] (bounded)  | Success             |
  …
  Note: harnesses marked "(bounded)" use bounded nondeterministic values for some arguments (--bounded-arguments);
  their verification results only hold up to the bounds, i.e., bugs that require larger input values may be missed.
  ```
  `short_name` is `assert!(name.len() <= 4);`, so its `Success` confirms the 4-byte string bound; `flags` returns `data.len() < 17` and is not a check, so it confirms nothing about the slice bound.
- **Out of date:** the "(bounded)" note does not list the bounds the run used; it prints only the two lines above. `--slice-bound`, `--string-bound` and `--bounded-arbitrary-bound` do not exist in 0.68.0: each gives `error: unexpected argument '--slice-bound' found` (etc.), and none is in `kani autoharness --help`.

**How it plays in the video:**
- **Values Kani can make** (one frame): a conveyor belt of argument types going into a harness-shaped machine. `u32` → a lilac cloud. `&u32` → a lilac value placed in a box that stays for the whole run, with an arrow (the reference) handed to the function. Then `struct Point { x: i32, y: i32 }` with a small lock on its private fields: the machine opens it, fills each field with its own cloud, closes it. No `#[derive]` line appears anywhere. "You don't need to implement anything. Kani builds structs and enums field by field, private fields included." The run: `Point::manhattan` → red, `attempt to add with overflow` (`i32::MIN.abs()` overflows too: one caption).
- **Vectors and slices of numbers** (one frame): two buckets. `Vec<u8>`: open-ended, values spill out the top; `assert!(v.len() < 20)` stamps red. `&[u8]`: a bucket with a thin gold line at 16, and `assert!(data.len() < 20)` stamps green. Caption: *this version: slices of numbers hold at most 16 elements, and the table doesn't mark it. A `Vec` can be any length.* "When length matters, check what you were given."
- **Strings: opt in, and know the bound** (one frame): `initial(name: &str)` in the skipped tray from §4.5. `--bounded-arguments` is typed; the function moves into the selected table, and its row reads `#[kani::proof] (bounded)` with the "(bounded)" tag in gold. A ruler under a string: *strings: up to 4 bytes · slices: up to 16 elements*. Then `short_name`, which asserts `name.len() <= 4`, stamps green with a gold outline. The two-line note under the table appears in grey. "A bounded green means: no bug in anything this small. Strings are capped low because reasoning about UTF-8 is expensive."

**Terms introduced:** synthesized `Arbitrary` (for autoharness), `--bounded-arguments`, the "(bounded)" marker.

---

### 4.7 Contracts: assumed going in, checked coming out *[pp. 59, 73, 75]*

**What the source covers:**
- If a function has a function contract, autoharness generates a `#[kani::proof_for_contract]` harness instead and prints `Autoharness: Checking function foo's contract against all possible inputs...`. Loop contracts are verified the same way. So `-Z autoharness` implies `-Z function-contracts` and `-Z loop-contracts`.
- `#[kani::requires(…)]` preconditions are assumed on entry: `requires(x != 0)` excludes `x == 0`. Each `#[kani::ensures(…)]` is checked on return. The usual checks (panics, overflow, division by zero, memory) still run under the assumed precondition.
- Autoharness doesn't read caller obligations from an `unsafe fn`'s documentation; write them as `requires`.
- Specifications are assumed: a precondition (or a type's `Invariant::is_safe`) stronger than needed hides inputs a real caller could pass.

**Check:**
- `probe/contract.rs` (single file, so `#[kani::requires]` is written directly; in a crate it is `#[cfg_attr(kani, kani::requires(d != 0))]`; `sizes/src/lib.rs` does that and gets the same `proof_for_contract` `Success`, `03_ah_sizes.out`), with `--output-format=regular` (`13_contract.out`):
  ```rust
  pub fn ratio_plain(n: u32, d: u32) -> u32 {
      n / d
  }

  #[kani::requires(d != 0)]
  #[kani::ensures(|r: &u32| *r <= n)]
  pub fn ratio(n: u32, d: u32) -> u32 {
      n / d
  }
  ```
  - `Autoharness: Checking function ratio_plain against all possible inputs...` → `Check 1: ratio_plain.assertion.1 … Status: FAILURE … "attempt to divide by zero"`.
  - `Autoharness: Checking function ratio's contract against all possible inputs...` → the `ensures` check (`Description: "|r: &u32| *r <= n"`) and the divide-by-zero checks all pass; `VERIFICATION:- SUCCESSFUL`.
  - Summary: `| contract | ratio | #[kani::proof_for_contract] | Success |`, `| contract | ratio_plain | #[kani::proof] | Failure |`.
- No `-Z function-contracts` was passed: `-Z autoharness` alone accepts the contract attributes (the help text says `Implies -Z function-contracts and -Z loop-contracts`).

**How it plays in the video:**
- **Two versions of one function** (one frame): `ratio_plain` and `ratio` side by side. `ratio_plain` gets its automatic harness: the cloud of `d` includes 0, which reaches `n / d`: red, `attempt to divide by zero`. On `ratio`, the lilac contract card appears on top of the function, `requires d != 0` above, `ensures |r| *r <= n` below. The terminal line reads `Checking function ratio's contract against all possible inputs...`. The cloud passes through the `requires` half first and the 0 drops out; the result passes through the `ensures` half on the way out: green. The summary row reads `#[kani::proof_for_contract]`. "With a contract, Kani checks the function the way its callers are promised to use it: precondition assumed, postcondition checked." One orange key opens three small padlocks at once: *`-Z autoharness` also turns on function and loop contracts.*
- **Assumed means trusted** (one frame): the `requires` half of the card turns gold-edged. A second card with an over-strong precondition, `requires d > 100`, sits beside it: the cloud shrinks to a sliver, green stamp, and a grey bracket marks all the values `1 … 100` that were never tried. "Whatever you write in `requires` is assumed, not checked. Make it stronger than it needs to be, and the inputs it rules out are never tested." One line: *`unsafe fn` rules in doc comments aren't read; write them as `requires`.*

**Terms introduced:** `#[kani::proof_for_contract]` (as the automatic harness kind), contract (`requires` assumed, `ensures` checked).

---

### 4.8 The defaults: 60 seconds and 20 rounds *[pp. 76–77]*

**What the source covers:**
- So that one harness can't hold up the whole run, automatic harnesses get a 60-second timeout (as if `--harness-timeout 60s`) and a loop-unwinding bound of 20 (as if `--default-unwind 20`). Automatic harnesses have no `#[kani::unwind]`, so 20 applies to every loop unless `--unwind` is given. Unwinding checks stay on: a loop that needs more turns fails an unwinding assertion instead of being cut short silently.
- The defaults apply only to automatic harnesses; manual harnesses in the same run get their usual bounds. An explicit `--harness-timeout`, `--default-unwind` or `--unwind` applies to every harness; a manual harness's `#[kani::unwind]` still wins over `--default-unwind`.
- When any automatic harness fails, Kani prints a reminder of these two defaults after the table, because the failure may be a timeout or a low bound rather than a bug. Try larger values, or a loop contract.

**Check:**
- `probe/loops.rs` (`09_loops.out`):
  ```rust
  pub fn digits(mut n: u32) -> u32 {
      let mut count = 1;
      while n >= 10 {
          n /= 10;
          count += 1;
      }
      count
  }

  pub fn bit_count(mut n: u64) -> u32 {
      let mut count = 0;
      while n != 0 {
          count += (n & 1) as u32;
          n >>= 1;
      }
      count
  }
  ```
  `kani autoharness -Z autoharness loops.rs`:
  ```
  | loops | digits            | #[kani::proof]            | Success             |
  | loops | bit_count         | #[kani::proof]            | Failure             |
  Note that `kani autoharness` sets default --harness-timeout of 60s and --default-unwind of 20.
  If verification failed because of timing out or too low of an unwinding bound, try passing larger values for these arguments (or, if possible, writing a loop contract).
  Complete - 1 successfully verified functions, 1 failures, 2 total.
  ```
  `bit_count`'s failure: `Failed Checks: unwinding assertion loop 0` / `File: "loops.rs", line 12, in bit_count`. **Pause beat 1 answer: `digits` passes (at most 9 turns for a `u32`); `bit_count` fails the unwinding check (up to 64 turns).**
- `--default-unwind 65` (`09b_loops_unwind65.out`): both `Success`, `Complete - 2 successfully verified functions, 0 failures, 2 total.`, no reminder note; each harness takes under 0.1 s. `--default-unwind 64` (`09c_…`): `bit_count` still `Failure` (64 turns need a 65th unrolling to see the loop exit).
- **Out of date:** `--harness-timeout` is itself unstable in 0.68.0: `kani autoharness -Z autoharness loops.rs --harness-timeout 5s` gives ``error: The `--harness-timeout` option is unstable and requires `-Z unstable-options` to be used.``; with `-Z unstable-options` added it runs. Changing the timeout therefore needs a second `-Z` flag; changing the unwinding bound doesn't.

**How it plays in the video:**
- **Two limits on every automatic harness** (one frame): a stopwatch reading *60 s* and a coil cut by a gold line after *20* turns, both stamped onto the teal automatic-harness ghost from §4.4. A manual harness beside it has neither stamp. "Kani gives automatic harnesses two limits so one slow function can't hold up the rest. Your own harnesses keep the limits they'd have anyway." Grey caption: *`--default-unwind N` changes the bound · `--harness-timeout` needs `-Z unstable-options` too.*
- **Pause beat 1 (4 s countdown):** `digits` and `bit_count` side by side, each loop drawn as a coil with the gold line at 20. On screen: *Each loop is unrolled 20 times. Which function passes?* Countdown ring top-right. Reveal: `digits` green, `bit_count` red with `unwinding assertion loop 0`. The coils fill in: `digits` divides by 10 each turn and stops after at most 9 turns (4,294,967,295 has ten digits); `bit_count` shifts one bit per turn and can need 64. The reminder note prints under the table, highlighted. "This failure isn't a bug in `bit_count`. It's the bound, and Kani says so."
- **Raise the bound** (one frame): `--default-unwind 65` appended; the gold line moves out past 64; both rows green. A small counter shows that 64 is not enough: *64 turns + 1 to see the loop end.* "Kani never quietly stops at the bound. A loop that needs more turns fails its unwinding check, so a green result means every turn was checked."

**Terms introduced:** `--default-unwind`, harness timeout, the reminder note.

---

### 4.9 What a green row promises *[pp. 77–81]*

**What the source covers:**
- **What `Success` means:** no failing check for any of the inputs the harness generated. A timeout or an exhausted unwinding bound is a failure, not a success.
- **Markers in the `Kind` column:** "(bounded)" (bounded arguments, §4.6), "(ctor)" (constructor-generated values, opt-in), "(refcount)" (`Rc`/`Arc` with only one owner). A `Success` without any marker still has limits.
- **The soundness caveats:** one instantiation per generic function (§4.5); **no aliasing between arguments**: every reference, pointer, slice or string argument has its own storage, so `fn f(a: &T, b: &T)` never sees `a` and `b` pointing at the same place (`core::ptr::eq(a, b)` is always false), though a caller could pass the same reference twice; bounded arguments only up to the bound; reference counts always 1 strong, 0 weak; `--constructor-args` may reach only some values, and mined invariants are a heuristic.
- **Other limits, unmarked:** `Fn`-bound closures are modelled as returning a fresh arbitrary value with no side effects; generated raw pointers are always aligned and never dangling; `fmt` harnesses use default formatting and a sink that never fails; preconditions and `Invariant::is_safe` are assumed.

**Check:**
- `probe/alias.rs` (`08_alias.out`):
  ```rust
  use std::cell::Cell;

  pub fn set_both(a: &Cell<u32>, b: &Cell<u32>) {
      a.set(1);
      b.set(2);
      assert!(a.get() == 1);
  }

  #[cfg(kani)]
  #[kani::proof]
  fn same_cell_twice() {
      let c = Cell::new(0);
      set_both(&c, &c);
  }
  ```
  `kani autoharness -Z autoharness alias.rs`: `set_both` is selected (`Cell<u32>` is generated without complaint). One run verifies both harnesses:
  ```
  Manual Harness Summary:
  Verification failed for - same_cell_twice
  Complete - 0 successfully verified harnesses, 1 failures, 1 total.

  Autoharness Summary:
  | alias | set_both          | #[kani::proof]            | Success             |
  Complete - 1 successfully verified functions, 0 failures, 1 total.
  ```
  The manual harness's failure: `Failed Checks: assertion failed: a.get() == 1` / `File: "alias.rs", line 6, in set_both`. The process exits 1 (the manual failure). **Pause beat 2 answer: autoharness reports `Success`; a caller who passes the same cell twice makes the assert fail.**

**How it plays in the video:**
- **The fine print on a green row** (one frame): the green `midpoint` row from §4.1, magnified. Its definition prints under it: *no failing check for any input the harness generated.* The word *generated* glows. Around the row, the limits from this video gather as small cards, each with an icon: *one instantiation* (§4.5's slot machine), *(bounded)* (gold ruler), *slices of numbers: ≤ 16* (§4.6's bucket), *no shared arguments* (two separate boxes), *closures return anything, change nothing*, *raw pointers always aligned, never dangling*. "Green means: none of the inputs Kani made breaks it. The question is always which inputs Kani made."
- **Pause beat 2 (4 s countdown):** `set_both` alone on screen (no manual harness yet), with its two `&Cell<u32>` arguments. On screen: *Can a caller make this assert fail? What will autoharness report?* Countdown ring top-right. Reveal: the autoharness row stamps green, `Success`. The picture shows why: two separate cells, `a` and `b`, each with its own box; `a` gets 1, `b` gets 2, `a` still holds 1.
- **The caller Kani didn't imagine** (one frame): one cell `c`, with both arrows `a` and `b` pointing into it. `a.set(1)` writes 1; `b.set(2)` overwrites it with 2; `a.get() == 1` turns red. The teal manual harness `same_cell_twice` types itself under the function; the same command runs again and now prints two summaries: `Manual Harness Summary: Verification failed for - same_cell_twice` in red above the green autoharness row. "Autoharness never passes the same thing twice. Real callers can. An automatic harness is a fast first pass; the harness you write is where you say what callers really do."

**Terms introduced:** soundness caveat (as "what a pass doesn't cover"), aliasing, `Manual Harness Summary`.

---

### 4.10 Coverage: what the harness reached *[p. 83]*

**What the source covers:**
- A harness that assumes `x < 4096` passes, but has it really exercised the whole function? If the function changes and the assumption doesn't, it may not.
- Kani reports coverage per harness: `cargo kani --coverage -Z source-coverage --harness verify_success` verifies the harness and then prints coverage information. With `x < 4096`, every line of `estimate_size` is reported `FULL`.
- With `kani::assume(x < 2048)`, Kani reports `src/lib.rs, 24, NONE`: the case `x >= 2048` is no longer covered.
- The function here is the second version of `estimate_size`: it begins with `assert!(x < 4096);`, and the corner case returns `4` instead of panicking. The harness is:
  ```rust
  #[cfg(kani)]
  #[kani::proof]
  fn verify_success() {
      let x: u32 = kani::any();
      kani::assume(x < 4096);
      let y = estimate_size(x);
      assert!(y < 10);
  }
  ```

**Check:**
- `screen_cov/` (the source's `first-steps-v2` code without its header comments and `proptest` tests, so `estimate_size` occupies lines 1–23 and `return 9;` is line 20). `cargo kani --coverage -Z source-coverage --harness verify_success` with `x < 4096` (`23_screen_cov_4096.out`): `** 0 of 2 failed`, `VERIFICATION:- SUCCESSFUL`, then
  ```
  Source-based code coverage results:

  src/lib.rs (estimate_size)
   * 1:1 - 4:15 COVERED
   * 5:12 - 5:19 COVERED
   …
   * 18:20 - 18:21 COVERED
   * 20:20 - 20:21 COVERED
   * 23:1 - 23:2 COVERED

  src/lib.rs (verify_success)
   * 27:1 - 32:2 COVERED
  ```
  followed by `[info] Coverage results saved to …/target/kani/aarch64-apple-darwin/kanicov_2026-12-06_07-42`.
- With `kani::assume(x < 2048)` (`24_screen_cov_2048.out`): still `VERIFICATION:- SUCCESSFUL` and `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`; the only change is ` * 20:20 - 20:21 UNCOVERED`, the `9` in `return 9;`. **Pause beat 3 answer: verification still passes; the region for `return 9` (the `x >= 2048` branch) is uncovered.**
- On the source's own crate (`first-steps-v2`, `14_cov_4096.out`, and the `x < 2048` copy `first-steps-v2-2048`, `15_cov_2048.out`) the same thing happens at its line numbers: ` * 24:20 - 24:21 UNCOVERED`.
- **Out of date:** 0.68.0 does not print per-line `FULL` / `NONE` (`src/lib.rs, 24, NONE`). It prints source regions, `start_line:col - end_line:col`, each `COVERED` or `UNCOVERED`, grouped by function under `Source-based code coverage results:`.

**How it plays in the video:**
- **A green that may not mean much** (one frame): the second `estimate_size` (blue) and `verify_success` (teal, with its gold `kani::assume(x < 4096)`). Green stamp. A short caption: *the corner case now returns 4, and the function asserts `x < 4096` up front.* "This harness passes. But a pass only covers the code the harness reached. If someone later narrows the assumption, or the function grows a new branch, the harness can stay green while part of the code goes unchecked." The command types itself with its orange padlock: `cargo kani --coverage -Z source-coverage --harness verify_success`.
- **Reading the report** (one frame): the report on the right, the code on the left with line numbers. Each `COVERED` region lights a green underline under exactly the span it names; `20:20 - 20:21` points at the single character `9` in `return 9;`. A small key: *line:column – line:column*. "Kani marks each piece of code that some input reached. Every region here was reached." Grey caption: *also saved under `target/kani/…/kanicov_…`.*
- **Pause beat 3 (4 s countdown):** the gold assumption is edited to `kani::assume(x < 2048);`. On screen: *Will verification still pass? Which region won't be reached?* Countdown ring top-right.
- **Reveal** (one frame): the verdict is green again, `VERIFICATION:- SUCCESSFUL`. In the report one line changes: ` * 20:20 - 20:21 UNCOVERED`, amber, with a "?" over the `9` of `return 9;` in the code. The lilac cloud is drawn stopping at 2048 and the `else` branch beyond it is dim. "Same green stamp. But no input ever got to `return 9`, so nothing in that branch was checked. Coverage is how you catch a harness that has stopped looking."

**Terms introduced:** source coverage, `--coverage`, `-Z source-coverage`, region, `COVERED` / `UNCOVERED`.

---

### 4.11 Concrete playback: from counterexample to unit test *[pp. 113–115]*

**What the source covers:**
- When a check fails, `-Z concrete-playback --concrete-playback=[print|inplace]` generates a Rust unit test that plays back the failing harness with concrete values. Tests are generated for failed assertions and for reachable cover statements.
- `print` prints the test (copy it into the module with the harness; also the quick way to see which values `kani::any()` produced). `inplace` writes it into your source; commit first, so it's easy to undo. An identical test isn't added twice.
- Run it with `cargo kani playback -Z concrete-playback -- <test name>`; the output is like `cargo test`'s, starting with a `Running unittests …` line. Debug the binary with `rust-gdb` or `lldb`, or with an experimental VS Code extension.
- Example: `a: u8`, `b: u16`, `assert!(a / 2 * 2 == a && b / 2 * 2 == b)` yields a test with `concrete_vals` `vec![133]` (133) and `vec![135, 137]` (35207, its bytes).
- Limits: no tests for failing non-panic checks (such as UB checks), since they wouldn't trigger at run time; no tests for several failures in one harness; generate and play back with the same Kani version and the same extra compile options. (Concrete playback isn't supported by `autoharness`.)

**Check:**
- `refresher/refresher.rs` with `-Z concrete-playback --concrete-playback=print` (`00b_refresher_playback.out`; the same from `first-steps-v1`, `20_v1_playback.out`):
  ```rust
  /// Test generated for harness `check_estimate_size`
  ///
  /// Check for `assertion`: "Oh no, a failing corner case!"

  #[test]
  fn kani_concrete_playback_check_estimate_size_6323293968261416923() {
      let concrete_vals: Vec<Vec<u8>> = vec![
          // 1023
          vec![255, 3, 0, 0],
      ];
      kani::concrete_playback_run(concrete_vals, check_estimate_size);
  }
  ```
  then `INFO: To automatically add the concrete playback unit test(s) to the src code, run Kani with \`--concrete-playback=inplace\`.` 1023 = 0x3FF; its four little-endian bytes are 255, 3, 0, 0.
- `playback/` (crate `halves`, the source's example as `#[cfg(kani)]` harness `proof_harness`), `print` (`16_playback_print.out`, repeated in `16b_…` with identical output): the failing check is `Check 7: proof_harness.assertion.5 … "assertion failed: a / 2 * 2 == a && b / 2 * 2 == b"`, and the test holds `// 254` `vec![254]` and `// 65535` `vec![255, 255]` (test name `kani_concrete_playback_proof_harness_1932303812715308806`). **Correction:** the values differ from the source's 133 / 35207 (the source says "similar"); here `a` is even and only `b` is odd. The generated test also has a three-line doc comment (harness and check) that the source's sample lacks.
- `inplace` (`17_playback_inplace.out`): `INFO: Now modifying the source code to include the concrete playback unit test:` / `  - kani_concrete_playback_proof_harness_1932303812715308806.`; `git diff --stat`: `src/lib.rs | 15 +++++++++++++++`.
- `cargo kani playback -Z concrete-playback -- kani_concrete_playback_proof_harness_1932303812715308806` (`18_playback_run.out`):
  ```
       Running unittests src/lib.rs (target/aarch64-apple-darwin/debug/build/halves/…/out/halves-…)

  running 1 test
  test kani_concrete_playback_proof_harness_1932303812715308806 ... FAILED
  …
  thread '…' panicked at src/lib.rs:6:5:
  assertion failed: a / 2 * 2 == a && b / 2 * 2 == b
  …
  test result: FAILED. 0 passed; 1 failed; 0 ignored; 0 measured; 0 filtered out; finished in 0.00s
  ```
- Cover: `probe/pb_cover.rs`, `kani::cover!(x > 1022 && x < 1024, "the corner case")` → `Status: SATISFIED`, and playback prints a test headed `/// Check for \`cover\`: "the corner case"` with `// 1023` (`22_pb_cover.out`).
- With autoharness: `cargo kani autoharness -Z autoharness -Z concrete-playback --concrete-playback=print` → `error: Conflicting options: --concrete-playback isn't compatible with --jobs specifying multiple threads.` (`19_…`); adding `--output-format=regular` → `error: The autoharness subcommand does not support concrete playback` (`19b_…`). Confirms the source.
- **Out of date (limitations):** `probe/pb_limits.rs` (`21_pb_limits.out`). A harness with two failing `kani::assert`s (`a != 7`, `b != 9`) gets **two** tests, one per failed check (`// 7, // 0` and `// 0, // 9`), with no warning. A harness that reads `*p.add(i)` past a 3-byte array fails four pointer checks (`Offset value overflows isize`, `… pointer outside object bounds`, …) and gets **four** tests, one per check (index values such as `3ul`), with no warning. Whether those UB tests fail when run was not checked; keep them off screen.

**How it plays in the video:**
- **The input, as a test** (one frame): the refresher's red `check_estimate_size` result. A small red value is picked out of the lilac cloud and lifted up: `1023`. The command `kani … -Z concrete-playback --concrete-playback=print` (orange padlock) prints the test, built line by line: `#[test]`, the name, `// 1023`, `vec![255, 3, 0, 0]`, `kani::concrete_playback_run(concrete_vals, check_estimate_size);`. Beside `vec![255, 3, 0, 0]`, the four bytes slot together into 1023 (little-endian). "Kani turns the counterexample into an ordinary unit test. Each `kani::any()` gets the bytes of the value that broke the code, in the order the calls happen." Caption: *1023: the one input that hits the panic.*
- **Reading the values** (one frame): the two-variable harness (`a: u8`, `b: u16`, `assert!(a / 2 * 2 == a && b / 2 * 2 == b)`). The printed test shows `// 254` and `// 65535`. A beat on `254`: it's even, so `a / 2 * 2 == a` holds; then `65535` is odd: `65535 / 2 * 2` is 65534, and the `&&` fails on the right. "`print` is also the quickest way to see what `kani::any()` chose. Here the bug is in `b`, not `a`."
- **Into your source, and run it** (one frame): `--concrete-playback=inplace`; the test slides into the file under the harness (an `INFO: Now modifying the source code…` line in the terminal). Caption: *commit first, so it's easy to undo · an identical test isn't added twice.* Then `cargo kani playback -Z concrete-playback -- kani_concrete_playback_proof_harness_…`: output in `cargo test`'s familiar shape, `Running unittests src/lib.rs`, `… FAILED`, `panicked at src/lib.rs:6:5`. Small icons for `rust-gdb`, `lldb` and an editor: "Now it's a test like any other: run it, set a breakpoint, step through."
- **Covers, and the limits** (one frame): a rose `kani::cover!(x > 1022 && x < 1024, "the corner case")` marked `SATISFIED`; playback gives a test with `// 1023` for it too. "A cover that's reachable gives you an input that reaches it." Then three grey lines: *one test per failing check · same Kani version and the same options to play back · not available with autoharness (write a harness, then play it back).* The last line shows the real error, `The autoharness subcommand does not support concrete playback`.

**Terms introduced:** concrete playback, `--concrete-playback=print` / `inplace`, `cargo kani playback`, `concrete_vals`.

---

### 4.12 Outro

**How it plays in the video:**
- Recap as three short lines, each with its tool icon and orange padlock, built over the `estimate_size` code with its three marks from the video (the red row, the amber `9`, the `1023` test):
  1. *Write:* `autoharness` writes `x = any(); f(x)` for every function it can, and runs them all. Read the table, then read what a green row doesn't cover: one instantiation, no shared arguments, bounded sizes, and the unwinding bound of 20.
  2. *Measure:* `--coverage` shows which parts of the code any input reached. A pass says nothing about the rest.
  3. *Replay:* concrete playback turns a counterexample into a `#[test]` you can run and debug.
- One-line tease, on `ratio`'s contract card from §4.7: "A contract like this can also stand in for the function it describes, wherever that function is called, so the checker doesn't have to look inside it again."
- End card: *Model-Checked Rust · video 4 of 5*.

**Terms introduced:** none.

---

**Left out, and why:** the long middle of the autoharness page is reference material for unusual signatures, so the video keeps what a Rust programmer meets on day one (plain values, structs and enums, `Vec` and slices, strings, generics, contracts, loops) and leaves out: raw-pointer arguments and their pointer states; `Box`/`Rc`/`Arc` and the "(refcount)" marker; `Fn`-bound closure models (kept as one caveat card); `fmt` trait harnesses and the `Formatter` model; `str::pattern` searchers; `--constructor-args`, the "(ctor)" marker, mined invariants, `--check-invariants` and vacuous harnesses (an opt-in under-approximation that needs its own explanation of representation invariants); layout niches and the `Invariant` trait (one would need the trait introduced first); `--std` and verifying the standard library; `--list --format markdown|json`; the details of the instantiation search (16 crate types, 256 attempts, `()` fallback, const generics set to 2, SIMD); the include/exclude conflict warning and whitespace rules; the contributor architecture section; the request-for-comments sections. For coverage, the raw JSON files and the `kani-cov` tool (not in the source). For playback, the UB-check and multiple-failure limitations (out of date, see corrections). The issue links throughout the source are never shown.

**Frame plan:**
- 4.1 Cold open — 2
- 4.2 What to carry in — 1
- 4.3 Experimental means `-Z` — 1
- 4.4 The harness you would have written — 3
- 4.5 Which functions get a harness — 3
- 4.6 What goes into each harness — 3
- 4.7 Contracts: assumed going in, checked coming out — 2
- 4.8 The defaults: 60 seconds and 20 rounds — 3 (pause beat 1)
- 4.9 What a green row promises — 3 (pause beat 2)
- 4.10 Coverage: what the harness reached — 4 (pause beat 3)
- 4.11 Concrete playback: from counterexample to unit test — 4
- 4.12 Outro — 1
- **Total: 30 frames, ≈ 19 min**

**Corrections to the source:**
- Autoharness example (regular output): the failing check is `Check 1: estimate_size.assertion.1`, not `Check 3`; on the source's crate the manual harness `check_estimate_size` also runs and fails (`Manual Harness Summary`), and no `Verification failed for - estimate_size` line is printed (§4.4).
- Primitive slice arguments (`&[u8]`, `&mut [u8]`, `&[i32]`) are not unbounded in 0.68.0: they hold at most 16 elements, with no "(bounded)" marker; `Vec<u8>` is unbounded as described (§4.6).
- The "(bounded)" note after the table doesn't list the bounds used; `--slice-bound`, `--string-bound` and `--bounded-arbitrary-bound` don't exist in 0.68.0 (`unexpected argument`) (§4.6).
- `--harness-timeout` also needs `-Z unstable-options` with autoharness (§4.8).
- Coverage output is region-based (`20:20 - 20:21 UNCOVERED` under `Source-based code coverage results:`), not per-line `FULL` / `src/lib.rs, 24, NONE` (§4.10).
- Concrete playback example values are 254 and 65535 (`vec![254]`, `vec![255, 255]`), not 133 and 35207; the generated test now carries a doc-comment header (§4.11).
- Concrete playback limitations are out of date: one test is generated per failing check, including several failures in one harness and failing pointer (UB) checks, with no warning (§4.11).

**Open choices:**
- Title: **Write, Measure, Replay** (chosen). Alternatives: **Harnesses for Free**; **The Harness Writes Itself** (fits autoharness best, but undersells coverage and playback).
- The 16-element cap on primitive slices (§4.6) is 0.68.0 behaviour that the current documentation says is gone. Keep it as an on-screen caption tied to "this version", or drop the slice bucket and show only `Vec<u8>`?
- §4.11's two-variable example (`a` even, `b` odd) is kept as a reading exercise rather than a pause beat; it could replace pause beat 1 if a playback pause is wanted, since a = 254 is a fair surprise.
- The tease in §4.12 points at contracts standing in for functions (stubbing by contract). Swap for a neutral one if the next video's subject turns out different.

---

## Part 5. Experimental features: stubbing, function contracts, loop contracts and quantifiers *[pp. 84–112, 116–118]*

**Video:** "Stand-Ins" — video 5 of 5 · ≈ 20 min · ≈ 30 frames · pause beats: 3 (§5.4 a stub that always returns 42, under `assert!(key != 0)`; §5.5 a caller of a verified stub that forgets to rule out zero; §5.6 a loop that forgot its decrement, under an invariant)

All code for this part was checked in `/private/tmp/claude-502/s/940143441927/scratchpad/kani/check/part5/` (1 crate with 4 harnesses and 74 single files, each run recorded in its `.out`; `bin/to` wraps a run with a time limit, and each folder's `run.sh` re-runs it) with Kani 0.68.0 (CBMC 6.11.0). Folders: `stub-rand/` (a crate on `rand` 0.8.8, built offline), `stubs/`, `contracts/`, `loops/` (with `loops/diag/` for six probes) and `quant/`. Four output details hold for every run shown below. Loop contracts on a single file need `#![feature(stmt_expr_attributes)]` and `#![feature(proc_macro_hygiene)]` at the top, and Kani then prints three `warning: use of an unstable feature` blocks: never show them, and hide the two `#![feature]` lines on screen once §5.6 has shown them. Contract and loop-contract runs report many checks Kani adds on its own (`__CPROVER_contracts_…`, `pointer_dereference`, `free`): a 7-line loop gives 56 checks. On screen, show only the checks named in each beat, then `SUMMARY`, the stamp and the `Complete - …` line. Stub lines print with spaces around `::` (`- Stub: rand :: random -> mock_random`); show them as printed. Times are from this machine and are given as rough sizes, never to the millisecond.

**The spine.** Every earlier tool checks code by running all of it, symbolically, and every loop and recursion is unrolled up to a bound. That stops working when the code is big, slow, unsupported, or loops a few billion times. This video is about one idea used three ways: **put something smaller in the code's place, and check the replacement separately.** A *stub* replaces a function with one you wrote; Kani trusts it (orange padlock, unchecked). A *function contract* replaces a function with its promise; Kani checks the promise once, in its own harness, then uses it at every call (a stub with a receipt). A *loop invariant* replaces a loop with one arbitrary turn of it; Kani checks the invariant by induction, so no bound is needed. *Quantifiers* are the vocabulary that lets one line say something about every element. The three pause beats each test what the stand-in hides: a stub that hides a value, a contract whose `requires` the caller must now prove, and an invariant that hides a loop that never ends. Everything here sits behind a `-Z` flag, and the video says so with the padlock every time.

### 5.1 Cold open *[pp. 96–98]*

**What the source covers:**
- A loop that counts `x` down to 1:
  ```rust
  #[kani::proof]
  fn simple_loop() {
      let mut x: u64 = kani::any_where(|i| *i >= 1);

      while x > 1 {
          x = x - 1;
      }

      assert!(x == 1);
  }
  ```
  `x` has no upper bound, so to check this Kani would have to unwind the loop up to `u64::MAX` times, which is intractable.
- One attribute, `#[kani::loop_invariant(x >= 1)]` on the `while`, lets Kani check it without unwinding: `kani simple_loop_with_loop_contracts.rs -Z loop-contracts`.

**Check:**
- `loops/l01_simple_loop.rs`, plain `kani` (`l01.out`): CBMC unwinds without end, printing `Unwinding loop … iteration 5428 …` after 90 s, when the run was stopped. At that pace, 2⁶⁴ turns are out of reach.
- Same file, `--default-unwind 10` (`l01b.out`):
  ```
  Check 9: simple_loop.unwind.0
  	 - Status: FAILURE
  	 - Description: "unwinding assertion loop 0"
  …
   ** 1 of 9 failed (8 undetermined)
  VERIFICATION:- FAILED
  ```
- `loops/l02_simple_loop_contract.rs`, `kani … -Z loop-contracts` (`l02.out`): `Check 10: simple_loop_with_loop_contracts.loop_invariant_base.1 … SUCCESS`, `Check 14: ….loop_invariant_step.1 … SUCCESS`, `Check 17: ….assertion.2 … "assertion failed: x == 1" … SUCCESS`, ` ** 0 of 56 failed`, `VERIFICATION:- SUCCESSFUL`, `Verification Time: 0.04…s`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`
- **Out of date:** the source's printed output says ` ** 0 of 99 failed` and numbers the step checks 14 and 15; 0.68.0 reports 56 checks, one `loop_invariant_step` check (14) and two new `loop_step_unwinding` checks (15, 16, `"Check step was unwound for loop …"`). Use the real one.

**How it plays in the video:**
- The loop on the left, blue, with the lilac cloud of every `u64` from 1 up pouring into `x`. A terminal on the right runs `kani simple_loop.rs`; lines `Unwinding loop … iteration 1, 2, 3 …` scroll faster and faster, the counter racing past 5,000 while a clock in the corner shows 90 s. A gold progress bar under it, labelled *2⁶⁴ turns*, has not visibly moved. "Kani checks loops by unrolling them. This one could run eighteen quintillion times."
- The same run with a gold cap, `--default-unwind 10`: red stamp, `unwinding assertion loop 0`. "Cap the unrolling, and Kani tells you, honestly, that the cap wasn't enough."
- One lilac line slides onto the loop: `#[kani::loop_invariant(x >= 1)]`, with an orange padlock tag `-Z loop-contracts` on the command. The CBMC machine runs for a blink: green stamp, `VERIFICATION:- SUCCESSFUL`, and a small `0.04 s`. "Every `u64`. No unrolling. One line."
- Beat: "That line is a stand-in: something smaller than the loop, put in its place and checked on its own. This video is about stand-ins for functions, and for loops, and what each one costs you." Title card: **Stand-Ins** · Model-Checked Rust · video 5 of 5.

**Terms introduced:** loop invariant (named only), stand-in (the video's word for the idea, not a Kani term).

---

### 5.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new; this frame restates the Kani basics the rest of the video relies on, so it stands alone.

**Check:**
- Every snippet on this frame comes from files that ran here: the harness and the capped run from `loops/l01_simple_loop.rs` / `l01b.out`; the bounded harness `loops/l25_bounded_ok.rs` (`#[kani::unwind(6)]`, `any_where(|i| *i >= 1 && *i <= 5)`): ` ** 0 of 15 failed`, `VERIFICATION:- SUCCESSFUL`; the missing-flag errors from `stubs/s08_noflag.out` (`error: Using the stub attribute requires activating the unstable \`stubbing\` feature`) `contracts/c09_noflag.out` (`error: Using the proof_for_contract attribute requires activating the unstable \`function-contracts\` feature`) and `quant/q09_noflag.out` (`error: Use of unstable feature \`quantifiers\`: experimental quantifiers`).

**How it plays in the video:**
- One frame, four tiles built up in turn, each with its colour chip:
  1. *A harness* (teal): `#[kani::proof] fn …` "looks like a test, but runs for every input at once."
  2. *Every input* (lilac): `kani::any()` and `kani::any_where(…)` as the lilac cloud flowing into the code; `kani::assume(…)` as a gold sieve narrowing it. A failing check is one red value picked out of the cloud.
  3. *Loops are unrolled* (gold): the loop drawn as a strip of copies of its body, cut by a gold scissor at `#[kani::unwind(6)]`. If the loop could still go round after the last copy, the `unwinding assertion` fails: "Kani never quietly stops early."
  4. *Experimental means `-Z`* (orange padlock): `-Z stubbing`, `-Z function-contracts`, `-Z loop-contracts`, `-Z quantifiers` on four padlocked tags. "Use the attribute without its flag and Kani stops with an error." One small grey note under the loop-contracts tag: *except loop invariants: without the flag they are ignored, and the loop is unrolled as usual.*

**Terms introduced:** none new (harness, `kani::any`, `any_where`, `assume`, unwinding, unwinding assertion, `-Z` restated).

---

### 5.3 One idea, three stand-ins *(overview; pp. 84, 94, 96)*

**What the source covers:**
- Stubbing replaces a function or method with another one during verification: for features Kani doesn't support, for code that is slow to verify, or for code that has been verified separately.
- Contracts state guarantees about a function's behaviour; once Kani verifies them, it can replace each call with the contract, which makes callers cheaper to check.
- Loop contracts abstract a loop as a block with no loop in it, which removes the bound that unwinding puts on the inputs.

**Check:** none (no code on this frame).

**How it plays in the video:**
- One frame, a three-row table drawn as three swaps. Each row: a blue box (the real thing) slides out, a smaller box slides in, and a label says who checks the smaller box.
  1. *Stub:* a function → a function you wrote. Orange padlock: *you vouch for it; Kani doesn't check it.*
  2. *Function contract:* a function → its `requires` / `ensures` card (lilac). Teal tick: *checked once, by its own harness; used at every call.*
  3. *Loop invariant:* a loop → one arbitrary turn of it (lilac). Teal tick: *checked by induction; no bound.*
- A fourth, smaller chip under the table: *quantifiers: `forall!` and `exists!`, one line about every element.* "That's the whole video: three stand-ins, and the words to describe them."

**Terms introduced:** stub, function contract, loop contract (all named; each defined in its own section).

---

### 5.4 Stubs: a function you vouch for *[pp. 84–93]*

**What the source covers:**
- **Three reasons to stub:** unsupported features (for example inline assembly), bad performance (for example deserialization code), compositional reasoning (code verified separately, replaced by a simpler version that mimics it). Stubbing and mocking mean the same thing here.
- **`#[kani::stub(<original>, <replacement>)]`**, enabled by `-Z stubbing`. Names are resolved with Rust's normal rules (imports and renames included). The attribute is per harness, so different harnesses can stub the same function differently or not at all, and it may appear several times on one harness.
- **The example:** a harness that XORs data with a key from `rand::random()` and back:
  ```rust
  use rand::random;

  #[cfg(kani)]
  fn mock_random<T: kani::Arbitrary>() -> T {
      kani::any()
  }

  #[cfg(kani)]
  #[kani::proof]
  #[kani::stub(rand::random, mock_random)]
  fn encrypt_then_decrypt_is_identity() {
      let data: u32 = kani::any();
      let encryption_key: u32 = rand::random();
      let encrypted_data = data ^ encryption_key;
      let decrypted_data = encrypted_data ^ encryption_key;
      assert_eq!(data, decrypted_data);
  }
  ```
  Without the stub Kani can't verify it. With it, `cargo kani -Z stubbing --harness encrypt_then_decrypt_is_identity` reports one check, SUCCESS. Replacing `random` with `kani::any()` is fair: `rand::random` may return any `u32`.
- **Stubs are printed** before verification (`- Stub: rand::random -> mock_random`), so the assumptions they add are visible.
- **What can be stubbed:** functions and methods only (not types, macros or intrinsics); `extern "C"` functions; trait methods by fully qualified path (`<MyType as MyTrait>::method`), including through `dyn Trait`. Stub sets (`kani::stub_set!` + `#[kani::use_stub_set(…)]`) reuse a group of stubs across harnesses.
- **Errors:** the original or the stub doesn't exist; two stubs for the same original on one harness; incompatible signatures. Compatible means: same number of parameters, same parameter and return types, same number of generic parameters (names may differ); trait bounds may differ as long as every call site satisfies the stub's bounds (that is why `mock_random`'s `T: Arbitrary` is accepted for `u32`).
- Stubbing private methods (reaching into private fields with `transmute`) works but is brittle and not recommended.

**Check:**
- `stub-rand/` (`rand = "0.8"`, locked to 0.8.8), `cargo kani -Z stubbing --harness encrypt_then_decrypt_is_identity` (`h1.out`):
  ```
  Checking harness encrypt_then_decrypt_is_identity...
    - Stub: rand :: random -> mock_random
  …
  Check 1: encrypt_then_decrypt_is_identity.assertion.1
  	 - Status: SUCCESS
  	 - Description: "assertion failed: data == decrypted_data"
  …
   ** 0 of 1 failed
  VERIFICATION:- SUCCESSFUL
  ```
  **Out of date:** the stub line prints spaces around `::` (`rand :: random`).
- Harness `unstubbed` (same body, no stub) (`h_unstubbed.out`): the build stops: `error: internal compiler error: Kani unexpectedly panicked at … kani-compiler/src/intrinsics.rs:243:17` with `assertion failed: matches!(output.kind(), … IntTy::I32 …)`. So "Kani can't verify this without the stub" still holds in 0.68.0; on screen show only `error: internal compiler error: Kani unexpectedly panicked …` and say "Kani can't get through `rand`'s code".
- **Pause beat 1:** `always_42<T: From<u8>>() -> T { T::from(42) }`, harness `key_is_never_zero` with `#[kani::stub(rand::random, always_42)]` and `assert!(encryption_key != 0)` (`h_key_is_never_zero.out`): `- Stub: rand :: random -> always_42`, ` ** 0 of 1 failed`, `VERIFICATION:- SUCCESSFUL`. **Answer: SUCCESSFUL.** The same harness with `mock_random` (`h_key_is_never_zero_any.out`): `Status: FAILURE`, `"assertion failed: encryption_key != 0"`, `VERIFICATION:- FAILED`.
- `stubs/s05_missing.rs`: `error: failed to resolve \`no_such_stub\`: unable to find \`no_such_stub\` inside module \`s05_missing\``. `s06_conflict.rs`: `error: duplicate stub mapping: original mapped to one and two`. `s07_incompatible.rs` (`fn original(x: u32)` stubbed by `fn wrong(x: u64)`): `error: Cannot stub \`original\` by \`wrong\`.` / `- Expected type \`u32\` for parameter 1, but found \`u64\``. `s04_bad_sig.rs` (the source's `foo`/`bar` example): `error: type \`&str\` doesn't implement trait \`DoIt\`, so \`foo\` cannot be stubbed by \`bar\`. All trait bounds of the stub must be satisfied by the original's call sites.` All are compile errors (no verification runs).
- `s01_ffi.rs` (extern "C" stub): `- Stub: my_c_function -> my_c_function_stub`, SUCCESSFUL. `s02_trait.rs`: `- Stub: < MyType as MyTrait > :: method -> stub_method`, SUCCESSFUL. `s09_transmute.rs` (private-field workaround): SUCCESSFUL.
- **Correction:** the source's stub-set example (`mock_read(_path: PathBuf)`, `mock_write(_path: PathBuf, _contents: &[u8])`) fails to compile: `error: mismatch in the number of generic parameters: original function/method \`std::fs::read\` takes 1 generic parameters(s), stub \`mock_read\` takes 0` (and the same for `write`, 2). `s10_stub_set_fixed.rs` with `mock_read<P: AsRef<Path>>(_path: P)` and `mock_write<P: AsRef<Path>, C: AsRef<[u8]>>(…)` verifies, printing both stub lines. Keep stub sets to a one-line mention; if shown, show the fixed version.
- `s08_noflag.rs` (no `-Z stubbing`): `error: Using the stub attribute requires activating the unstable \`stubbing\` feature`.
- Leave out: the lifetime-erasure note, the trait-patterns list (supertraits, overridden defaults, the two known limitations), stub-set visibility and path resolution, the `transmute` workaround (beyond one caption), concrete playback with stubs. They are reference detail, not ideas.

**How it plays in the video:**
- **Why stub** (one frame): three small panels. A blue function with an `asm!` block marked with a grey "?" (*Kani can't model it*); a blue function with a long tail of code and a slow clock (*Kani can model it, slowly*); a blue function with a green tick already on it (*checked somewhere else*). In each, an orange-padlocked replacement slides over the original. "Stubbing swaps one function for another, for one harness, while Kani checks it."
- **The `rand` example** (one frame): the harness in teal and blue, the call `rand::random()` highlighted. First run, no stub: red, `error: internal compiler error: Kani unexpectedly panicked …`, cut. "Kani can't get through `rand`'s code." Then `mock_random` appears in orange with its padlock; the attribute `#[kani::stub(rand::random, mock_random)]` types in above the harness; the command gets `-Z stubbing`. The terminal shows `- Stub: rand :: random -> mock_random` first, then `Check 1 … SUCCESS` and the green stamp. "Kani tells you which stubs it used, before it says anything else." Caption: *a random key can be any `u32`, and so can `kani::any()`: a fair swap.*
- **Pause beat 1 (4 s countdown):** a second stub, `always_42`, returns `42` every time; the harness
  ```rust
  #[kani::proof]
  #[kani::stub(rand::random, always_42)]
  fn key_is_never_zero() {
      let encryption_key: u32 = rand::random();
      assert!(encryption_key != 0);
  }
  ```
  On screen: *A real random `u32` can be 0. What does Kani report?* Countdown ring top-right. Reveal: green stamp, `VERIFICATION:- SUCCESSFUL`. A beat; the green stamp gets an orange outline, and the stub line `- Stub: rand :: random -> always_42` glows. "Kani checked your harness against the stub, not against `rand`. The stub said 42, so the key is never 0." Swap the stub back to `mock_random`: the lilac cloud returns, one red `0` is picked out of it, red stamp, `assertion failed: encryption_key != 0`. Caption: *a stub must be able to return anything the real function could.*
- **The rules** (one frame, quick): a stub card with four checkboxes being ticked against the original's signature: *same number of parameters · same types · same return type · same number of generic parameters (names may differ).* Under it, three red one-liners slide past, each a real error cut to its key words: `failed to resolve \`no_such_stub\``, `duplicate stub mapping`, `Expected type \`u32\` for parameter 1, but found \`u64\``. "Kani refuses a stub that doesn't fit, before it checks anything."
- **What else can be stubbed** (one frame): three chips. `extern "C" fn my_c_function` with its stub (*C and system calls*); `#[kani::stub(<MyType as MyTrait>::method, stub_method)]` (*trait methods, by full path, even behind `dyn`*); `kani::stub_set!(io_stubs, …)` (*a named group of stubs for many harnesses*). One grey line along the bottom: *functions and methods only; not types or macros. Stubbing private methods works, but breaks when the code changes.*

**Terms introduced:** stub, mock, `#[kani::stub]`, `-Z stubbing`, stub compatibility, stub set (named).

---

### 5.5 Function contracts: a stand-in with a receipt *[pp. 94–95, 88]*

**What the source covers:**
- **The problem:** code that calls `gcd`:
  ```rust
  fn gcd(mut max: u8, mut min: u8) -> u8 {
      if min > max {
          std::mem::swap(&mut max, &mut min);
      }

      let rest = max % min;
      if rest == 0 { min } else { gcd(min, rest) }
  }
  ```
  Euclid's algorithm takes up to about 1.5 times as many steps as the inputs have bits; two large 64-bit numbers can take almost 96 recursive calls. Unrolling each of them, at every call site, is expensive.
- **Contracts** state guarantees about the function:
  ```rust
  #[kani::requires(min != 0 && max != 0)]
  #[kani::ensures(|result| *result != 0 && max % *result == 0 && min % *result == 0)]
  #[kani::recursion]
  fn gcd(mut max: u8, mut min: u8) -> u8 { … }
  ```
  `requires` restricts the nondeterministic inputs to nonzero ones (`max % min` would divide by zero); `ensures` checks that the result divides both inputs; `recursion` is required on a recursive function with contracts.
- **Verify the contract** with a harness: `#[kani::proof_for_contract(gcd)] fn check_gcd() { let max: u8 = kani::any(); let min: u8 = kani::any(); gcd(max, min); }`, run with `kani -Z function-contracts`.
- **Use it:** `#[kani::stub_verified(gcd)]` on a caller's harness replaces every call to `gcd` with its verified contract (a *verified abstraction*), which greatly reduces verification time. It needs a `proof_for_contract` harness for `gcd` to exist; plain `#[kani::stub]` can be combined with contracts too.

**Check:**
- `contracts/c01_gcd_contract.rs`, `kani … -Z function-contracts` (`c01_gcd_contract.out`): ` ** 0 of 346 failed (5 unreachable)`, `VERIFICATION:- SUCCESSFUL`, about 12 s, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` (A `Found the following unsupported constructs: caller_location, foreign function … Verification will fail if one or more of these constructs is reachable` warning prints; they aren't reachable. Hide it.)
- `c02_gcd_norequires.rs` (the `requires` line deleted): `Status: FAILURE`, `"attempt to calculate the remainder with a divisor of zero"` at `max % min`, `VERIFICATION:- FAILED`.
- `c03_gcd_norecursion.rs` (no `#[kani::recursion]`): FAILURE, `"No recursive call to function _RNCNCNv… when checking contract _RNCNCNv…"` (mangled names; on screen cut to `No recursive call to function … when checking contract …`).
- `c04_gcd_wrong_ensures.rs` (ensures claims the result is even): FAILURE on the ensures itself, `Description: "|result| *result % 2 == 0 && max % *result == 0 && min % *result == 0"`. (Also a second FAILURE, `remainder with a divisor of zero` inside the `ensures` closure, because `% 2 == 0` no longer guards `max % *result`.) Not on screen; it confirms an `ensures` failure is reported by its own text.
- `c05_stub_verified.rs` (`gcd` + its contract harness + `simplify(num, den)`, which calls `gcd` and divides both by the result; harnesses assume `num != 0 && den != 0` and assert `n != 0 && d != 0`), each run with `-Z function-contracts -Z stubbing --harness … --exact`:
  - `check_simplify_unstubbed` (no stub, no bound): recursion unwinds without end, `Unwinding recursion gcd… iteration 643` after 120 s, stopped.
  - `check_simplify_unwound` (`#[kani::unwind(14)]`): ` ** 0 of 242 failed`, SUCCESSFUL, about 4 s.
  - `check_simplify` (`#[kani::stub_verified(gcd)]`): `- Verified stub: c05_stub_verified::gcd`, ` ** 0 of 231 failed (8 unreachable)`, SUCCESSFUL, about 0.1 s.
  - **Pause beat 2:** `check_simplify_no_assume` (the `kani::assume` line removed): `Check 13: gcd::{closure#1}.assertion.1`, `Status: FAILURE`, `Description: "min != 0 && max != 0"`, `VERIFICATION:- FAILED`. **Answer: FAILED, on `gcd`'s `requires`.**
- `c06_gcd_u64.rs` (the same file with every `u8` made `u64`): `check_simplify` with `stub_verified(gcd)` verifies in about 2 s (` ** 0 of 231 failed (8 unreachable)`), but the contract harness `check_gcd` itself did not finish within 550 s (64-bit `%` is hard for the SAT solver). So the 64-bit contract is not *verified* here, and a verified stub isn't sound without it: keep the whole demo at `u8` on screen, and say nothing about 64-bit timings.
- **Correction:** `stub_verified` needs `-Z stubbing` as well as `-Z function-contracts`; with only the latter, `error: Using the stub_verified attribute requires activating the unstable \`stubbing\` feature`.
- **Correction:** `#[kani::panics_if(…)]` and `#[kani::panics_only_if(…)]` don't exist in 0.68.0 (`c07_panics_if.rs`: `error[E0433]: cannot find \`panics_if\` in \`kani\``; neither name is in the installed library). Leave them out.
- `c08_modifies.rs` (`#[kani::modifies(x)]` with `old(*x)` in `ensures`): SUCCESSFUL. Not in this part's source; not on screen.
- Leave out: the verified-stub/`Arbitrary` recursion note, `modifies` and `old` (the source doesn't cover them here), and the pointer to the blog post.

**How it plays in the video:**
- **The cost of unrolling** (one frame): `gcd` in blue, a recursion drawn as a staircase of calls, `gcd(233, 144)` → `gcd(144, 89)` → … → `gcd(2, 1)`, eleven calls deep, the worst case for `u8`. Beside it, a caller `simplify(num, den)` that calls `gcd` and divides both numbers by the result. Three runs of the caller's harness as three bars: *no bound: still unrolling after 2 minutes* (grey, open-ended), *`#[kani::unwind(14)]`: ≈ 4 s* (gold), and an empty third slot. "Every caller pays for every step of `gcd`, every time."
- **The contract card** (one frame): the three attributes type in above `gcd` in lilac and teal. The card from the sibling series is reused: top half `requires min != 0 && max != 0` (*what callers must promise*), bottom half `ensures |result| …` (*what `gcd` promises back*). `result` is drawn as a lilac chip flowing out of the function into the closure. One gold note on `requires`: *inside `gcd`'s own check, this narrows the cloud, like `assume`.* A tiny teal tag on `#[kani::recursion]`: *needed because `gcd` calls itself.*
- **Checking the contract** (one frame): `#[kani::proof_for_contract(gcd)]` harness in teal, two lilac clouds `max`, `min` flowing in. The `requires` sieve removes the 0 column; the CBMC machine runs; green stamp, `VERIFICATION:- SUCCESSFUL`, `0 of 346 failed`. Then the `requires` line is pulled out: a red `0` falls through to `max % min`, red stamp, `attempt to calculate the remainder with a divisor of zero`. Put it back: green. "The harness is short because the contract does the talking: Kani checks the body against the card, for every pair."
- **The swap** (one frame): the caller's harness gains `#[kani::stub_verified(gcd)]`; the command gets two padlocked tags, `-Z function-contracts -Z stubbing`. The staircase of `gcd` calls collapses into the card. The terminal shows `- Verified stub: …::gcd` and a green stamp; the third bar fills in at *≈ 0.1 s*. "A stub you vouch for is a promise. A verified stub is a promise with a receipt: the `proof_for_contract` harness."
- **Pause beat 2 (4 s countdown):** the same caller harness with the `kani::assume(num != 0 && den != 0)` line struck out:
  ```rust
  #[kani::proof]
  #[kani::stub_verified(gcd)]
  fn check_simplify_no_assume() {
      let num: u8 = kani::any();
      let den: u8 = kani::any();
      let (n, d) = simplify(num, den);
      assert!(n != 0 && d != 0);
  }
  ```
  On screen: *`gcd`'s contract has been verified. What does Kani report now?* Reveal: red stamp; the failing check's description is the `requires` text itself, `"min != 0 && max != 0"`. The card flips: at the call, its top half lights as *must show*, the bottom half as *may assume*. "Inside `gcd`'s proof, `requires` was assumed. At a call, it's checked. That's the price of the stand-in, and it's what makes it sound."
- **Two kinds of stand-in** (one frame, short): side by side, `#[kani::stub(f, g)]` with the orange padlock (*unchecked: you vouch for `g`*) and `#[kani::stub_verified(f)]` with a teal tick (*checked: `f`'s contract has its own harness*). One grey line: *a `requires` that fails at a call is a bug in the caller; an `ensures` that fails in the contract harness is a bug in the function.*

**Terms introduced:** `#[kani::requires]`, `#[kani::ensures]`, `#[kani::recursion]`, `#[kani::proof_for_contract]`, `#[kani::stub_verified]`, verified stub, `-Z function-contracts`.

---

### 5.6 Loop invariants: one turn stands in for all *[pp. 96–112]*

**What the source covers:**
- **What a loop invariant is:** an expression that holds on entering the loop and after every execution of the body. `#[kani::loop_invariant(cond)]` goes directly on a `while`, `loop` or `for`; `cond` is a Boolean expression over the variables in scope. Several invariants on one loop mean their `&&`. Enabled by `-Z loop-contracts`; a single file needs `#![feature(stmt_expr_attributes)]` and `#![feature(proc_macro_hygiene)]`.
- **How Kani uses it** (induction): the invariant is asserted before the first iteration (base case); then the loop's variables are given arbitrary values and the invariant is assumed (an arbitrary iteration); if the guard holds, the body runs once and the invariant is asserted again (inductive step), and that path is then cut off with `kani::assume(false)`; otherwise the code after the loop runs knowing `!guard && invariant`. For the countdown, the loop becomes:
  ```rust
  assert!(x >= 1); // base case
  x = kani::any();
  kani::assume(x >= 1);
  if x > 1 {
      x = x - 1;
      assert!(x >= 1); // inductive step
      kani::assume(false);
  }
  assert!(x == 1); // after the loop: x <= 1 && x >= 1
  ```
- **Too weak / too strong:** if `!guard && invariant` doesn't imply what comes after, the assertion after the loop fails (too weak); if the invariant isn't true at the start or can't be kept by the body, the base or step check fails (too strong). Advice: start from what you need after the loop, include bounds on the loop variable, include relations between variables.
- **Partial vs total correctness:** invariants alone prove *if the loop ends, the result is right*. Termination needs a *variant*, `#[kani::loop_decreases(expr)]`, an integer that strictly decreases on every iteration and is bounded below. Without one, a loop that never ends can be "proved". Tips: `n - i` for counting up, `x` for counting down.
- **Extras:** `on_entry(expr)` (value before the loop) and `prev(expr)` (value in the previous iteration; Kani then asserts the loop runs at least once); `kani::index` (the current iteration's position in a `for` loop); `#[kani::loop_modifies(&i, &a)]` to list memory the loop may write (otherwise inferred); loop invariants inside a function with contracts (`has_loop`), with both flags.
- **Worked example:** binary search with `lo <= hi && hi <= arr.len()` and `loop_decreases(hi - lo)`, walked through establishment, preservation, postcondition and termination.
- **Limitations:** `while let` is unsupported; inferred `loop_modifies` can miss writes made by called functions; contracts aren't checked for side effects; decreases measures are integer-only, single-dimension, and have known bugs (measures with arithmetic are computed once before the loop, so the check fails; multi-dimensional measures aren't processed correctly).

**Check:**
- `loops/l23_nofeature.rs` (no `#![feature]` lines): `error[E0658]: attributes on expressions are experimental`, `error[E0658]: macro attributes on expressions are unstable`. `l22_loop_noflag.rs` (feature lines but no `-Z loop-contracts`): no error, no warning; CBMC unwinds without end (stopped after 300 s). The invariant was ignored.
- `l02_simple_loop_contract.rs`: see §5.1. The named checks in order: `loop_invariant_base` ("Check invariant before entry for loop …"), `loop_assigns`, `assertion.1` ("attempt to subtract with overflow"), `assigns` ("Check that x is assignable"), `loop_invariant_step` ("Check invariant after step for loop …"), two `loop_step_unwinding`, `assertion.2` (`x == 1`).
- `l03_inv_true.rs` (`loop_invariant(true)`): `Check 17: weak.assertion.2`, `Status: FAILURE`, `"assertion failed: x == 1"`; base and step SUCCESS. ` ** 1 of 44 failed`.
- `l04_inv_strong.rs` (`loop_invariant(x > 1)`): `Check 6: strong.loop_invariant_step.1`, `Status: FAILURE`, `"Check invariant after step for loop strong.0"`; the base check is SUCCESS.
- **Correction:** the base check only applies when the loop is entered. `diag/F.rs` (`x = 1`, invariant `x > 1`, false at the start): base SUCCESS, verified. `diag/E.rs` (`x >= 1`, invariant `x > 1000`): base FAILURE. So in 0.68.0 "the invariant must hold at the start of each iteration before the loop guard is checked" is true only for runs that enter the loop. On screen say "before the first turn".
- **Pause beat 3:** `l18_forgot.rs`, the countdown with `x = x;` in place of `x = x - 1;` and `loop_invariant(x >= 1)`: ` ** 0 of 55 failed`, `VERIFICATION:- SUCCESSFUL`; the assertion `x == 1` after the loop is reachable and SUCCESS (not UNREACHABLE). **Answer: SUCCESSFUL.** Bounded contrast, `l24_forgot_unwind.rs` (`x` in 1…5, `#[kani::unwind(6)]`, no invariant): `Check 14: forgot_the_decrement_bounded.unwind.0`, `Status: FAILURE`, `"unwinding assertion loop 0"`, `VERIFICATION:- FAILED`. Unrolling notices a loop that doesn't stop; an invariant doesn't.
- The source's own example `l05_infinite.rs` (`while true { x = x; }`): `VERIFICATION:- SUCCESSFUL`, but the assertion after the loop is `Status: UNREACHABLE` (` ** 0 of 54 failed (1 unreachable)`), so Kani does flag it in amber. **Out of date:** the source says the assertion is "proved". The `l18` loop is the better on-screen case: there the assertion really is reported SUCCESS.
- **Correction (decreases):** in 0.68.0 `#[kani::loop_decreases]` can't be shown working.
  - A plain-variable measure produces no decreases check at all: `l07_simple_decreases.rs` (`u8`) and `l07b` (`u64`) verify with no `loop_decreases` check in the list; `l19_forgot_decreases.rs` (the forgotten decrement with `loop_decreases(x)`) still verifies, ` ** 0 of 55 failed`; `l20_sometimes.rs` (decrement only when `kani::any()` is true) verifies; `l06_infinite_decreases.rs` likewise.
  - A measure with arithmetic gets a check that fails on loops that do decrease: `l21_n_minus_i.rs` (`while i < n { i = i + 1 }`, `loop_decreases(n - i)`): `Check 16: count_up.loop_decreases.1`, `Status: FAILURE`, `"Check variant decreases after step for loop count_up.0"`; the source's binary search `l08_binary_search.rs` (`loop_decreases(hi - lo)`): `Check 24: binary_search.loop_decreases.1`, FAILURE. CBMC also prints `warning: ignoring >=`. This is the source's own listed bug (measures computed before the loop), and it hits its own worked example.
  - `l09_nested.rs` (the source's two-component `loop_decreases(n - i, n - j)`): **Out of date:** not "accepted with wrong results" but a hard error: `error: multi-dimensional \`#[kani::loop_decreases]\` (multiple comma-separated expressions) is not yet supported and may produce unsound results. Use a single expression instead.`
  - So the video teaches partial correctness, shows the gap (pause beat 3), shows unrolling as the way to catch the gap here, and names `loop_decreases` as the attribute meant to close it, labelled *not reliable in this version*. The binary-search walkthrough is left out for the same reason (its decreases clause fails here).
- `l10_old_prev.rs` (`on_entry(i) == 100`, `prev(i) == i + 2`): ` ** 0 of 157 failed (4 unreachable)`, SUCCESSFUL. `l11_forloop.rs` (`kani::index`, needs `-Z quantifiers` too): SUCCESSFUL. `l12_has_loop.rs` (`has_loop` with `requires(i>=2)`, `ensures(|ret| *ret == 2)`, `-Z loop-contracts -Z function-contracts`): ` ** 0 of 137 failed (1 unreachable)`, SUCCESSFUL. `l13`–`l17` (the five `loop_modifies` examples: raw pointer, references, `&a[3..20]`, `slice_from_raw_parts`, the `enumerate` loop listing only `&sum`): all SUCCESSFUL.
- Leave out: the CBMC assigns-clause background, the decreases semantics (`old_measure` / `new_measure`), the comparison with other tools, Floyd's paper, the lexicographic tuple section, and the full limitations list beyond one caption.

**How it plays in the video:**
- **Putting it on** (one frame): the countdown loop from the cold open, with `#[kani::loop_invariant(x >= 1)]` in lilac on the `while`. Two grey `#![feature(…)]` lines appear at the top of the file with a small note *needed on a single file*, and the padlocked tag `-Z loop-contracts`. A grey aside: without the flag, the same file runs the old way, unrolling forever: the invariant is silently ignored. "An invariant is a fact that's true every time the loop is about to go round."
- **How Kani uses it** (two frames). Frame 1: the loop drawn as a circular track with a checkpoint flag. Three numbered beats light in turn:
  1. *Before the first turn:* `assert!(x >= 1)` — the flag holds on entry (base case).
  2. *Any turn at all:* the lilac cloud replaces `x` with an arbitrary value, a gold `assume(x >= 1)` sieves it. "We don't know which turn this is. We only know the flag holds."
  3. *One turn:* if `x > 1`, the body runs once, then `assert!(x >= 1)` again (inductive step). That path then stops (a gold barrier, `assume(false)`).
  Frame 2: the exit path. The guard fails (`x <= 1`) and the flag holds (`x >= 1`): the two gold facts meet and squeeze `x` to exactly `1`; `assert!(x == 1)` goes green. The real output scrolls alongside, cut to three checks: `loop_invariant_base … SUCCESS`, `loop_invariant_step … SUCCESS`, `assertion failed: x == 1 … SUCCESS`. "Two small checks, base and step, and one turn of the loop stands in for all of them. That's induction."
- **Too weak, too strong** (one frame): two copies of the loop. Left, `loop_invariant(true)`: base and step green, but after the loop nothing pins `x`: the cloud after the loop still holds 0, and `assertion failed: x == 1` is red. *Too weak: true, but it doesn't say enough.* Right, `loop_invariant(x > 1)`: `Check invariant after step` is red, with `x = 2 → 1` drawn as the counterexample. *Too strong: the body can't keep it.* A three-row symptom table fades in under both: *assertion after the loop fails → too weak · step fails → too weak or too strong · base fails → too strong.* Advice chip: *start from what you need after the loop; add the bounds; add how the variables relate.*
- **Pause beat 3 (4 s countdown):** the countdown loop with its decrement replaced:
  ```rust
  #[kani::loop_invariant(x >= 1)]
  while x > 1 {
      x = x; // forgot: x = x - 1;
  }
  assert!(x == 1);
  ```
  On screen: *For any x > 1 this loop never ends. What does Kani report?* Reveal: green stamp, `VERIFICATION:- SUCCESSFUL`, and `assertion failed: x == 1 … SUCCESS`. The track from the induction frame comes back: base holds; one turn keeps `x >= 1` (it keeps everything); the exit path still squeezes `x` to 1. "Every check is right. What they prove is: *if* the loop ends, `x` is 1. They never asked whether it ends." Caption: *invariants give partial correctness.*
- **Catching it** (one frame): the same loop under plain unrolling, `x` in 1…5 and a gold `#[kani::unwind(6)]`: red stamp, `unwinding assertion loop 0`. "Unrolling notices a loop that doesn't stop. An invariant doesn't look." Then `#[kani::loop_decreases(x)]` slides in beside the invariant with a lilac label *a value that must go down every turn, and can't go below 0*, and an orange padlock tag reading *not reliable in Kani 0.68: on this loop it reported success*. "Kani has an attribute meant for termination. In this version it isn't dependable yet, so check that loops end with a small bounded harness, like this one."
- **Talking about other turns** (one frame): three lilac chips, each with its one-line example, all checked: `on_entry(i)` (*the value before the loop*: `on_entry(i) == 100`), `prev(i)` (*the value one turn ago*: `prev(i) == i + 2`, on a loop stepping down by 2), `kani::index` (*which turn of a `for` loop this is*). The track from the induction frame, with a ghost of the previous lap and the starting line marked. Grey caption: *`while`, `loop` and most `for` loops; not `while let`.*
- **What the loop may touch, and loops inside contracts** (one frame): `#[kani::loop_modifies(&i, &a)]` over a loop writing `a[i] = 1`: the memory the loop may write lights up, the rest stays dark. "In the arbitrary turn, only these can have changed. Kani usually works this out itself; this says it explicitly." Then `has_loop`, a function with a `requires` / `ensures` card and a loop invariant inside, checked by its `proof_for_contract` harness with both padlocked flags, `-Z loop-contracts -Z function-contracts`: green. "Stand-ins compose: the loop's invariant proves the function's contract."

**Terms introduced:** `#[kani::loop_invariant]`, `-Z loop-contracts`, base case, inductive step, induction, partial correctness, termination, variant / `#[kani::loop_decreases]` (named, with its caveat), `on_entry`, `prev`, `kani::index`, `#[kani::loop_modifies]`.

---

### 5.7 Quantifiers: one line about every element *[pp. 116–118, 101]*

**What the source covers:**
- `kani::forall!(|i in (lo, hi)| condition)`: the condition holds for every `i` in the range. `kani::exists!(|i in (lo, hi)| condition)`: it holds for at least one.
  ```rust
  #[kani::proof]
  fn test_forall() {
      let v : [u8;10] = [10; 10];
      assert!(kani::forall!(|i in (0,10)| v[i] == 10) );
  }

  #[kani::proof]
  fn test_exists() {
      let v : [u8;5] = [1, 2, 3, 4, 5];
      assert!(kani::exists!(|i in (0,v.len())| v[i] == 3));
  }
  ```
- The bound variable is always a `usize`. Quantifiers work in `assert!` and in `kani::assume` (`kani::assume(kani::forall!(|i in (0,10)| a[i] <= 20))`, used in the loop-contract `for` example).
- The default SAT backend supports only constant bounds. A quantifier with a symbolic bound can't be encoded; Kani reports `FAILED` and points to an SMT backend (`#[kani::solver(z3)]` or `--solver z3`).
- Deep call stacks inside the predicate (array indexing among them) can slow quantifiers down; raw-pointer reads are an alternative. Predicates containing safety checks are rejected under `-Z valid-value-checks` / `-Z uninit-checks`, and checks inside a predicate are not guaranteed to be kept.

**Check:**
- `quant/q01_forall.rs`, `kani … -Z quantifiers`: ` ** 0 of 9 failed`, SUCCESSFUL. `q02_exists.rs`: ` ** 0 of 9 failed`, SUCCESSFUL.
- `q06_forall_fail.rs` (`v[7] = 11` before the same `forall!`): `Check 2: test_forall_fails.assertion.2`, `Status: FAILURE`, `"assertion failed: kani::forall!(|i in (0,10)| v[i] == 10)"`.
- `q07_any_array.rs` (`a: [u8; 8] = kani::any()`, `kani::assume(kani::forall!(|i in (0, 7)| a[i] <= a[i + 1]))`, `assert!(a[0] <= a[7])`): ` ** 0 of 23 failed`, SUCCESSFUL.
- `q04_symbolic.rs` (`n: usize = kani::any_where(|n| *n <= 10)`, `forall!(|i in (0, n)| v[i] == 10)`): `Check 1: symbolic_bound.assertion.1 … FAILURE`, then `error: the solver backend does not support quantifiers with non-constant bounds and ignored 1 quantifier expression(s), replacing them with unconstrained values.` and `Use an SMT solver backend that supports quantifiers, e.g. \`#[kani::solver(z3)]\`.`, `VERIFICATION:- FAILED`.
- `q05_symbolic_z3.rs` (same, with `#[kani::solver(z3)]`): **can't be run here**: Z3 is not installed on this machine, so every check comes back `Status: ERROR`. Keep the Z3 route as a caption only; show no Z3 output.
- `q09_noflag.rs` (no `-Z quantifiers`): `error: Use of unstable feature \`quantifiers\`: experimental quantifiers`.
- `q03_vec_ptr.rs` (the source's raw-pointer `forall!` over a 128-element `Vec`): SUCCESSFUL. `q08_pointer_witness.rs` (the source's `exists!` with `ptr.add(i)`, constant bounds `(0, 2)`): FAILED even *without* the extra UB options, with the same `non-constant bounds` error and seven `pointer outside object bounds` failures (about 21 s); `-Z valid-value-checks` gives the same result rather than a rejection. **Out of date:** the source says this predicate is rejected only with the extra UB options. Not on screen.
- Quantifiers inside a loop invariant that also mention loop variables proved fragile: `loops/diag/B.rs` (`forall!(|k in (0, 5)| k >= lo || arr[k] < target)`, true at entry since `lo = 0`) fails its base check; `l26`/`l27` (binary search with a quantified invariant) fail the same way. Keep quantifiers out of loop invariants on screen.
- Leave out: the safety-check and pointer-predicate limitations (one grey line at most), the array-indexing performance note.

**How it plays in the video:**
- **`forall!`** (one frame): a row of ten slots `v[0] … v[9]`, a lilac `i` sweeping across, every slot ticking green; then one slot changed to `11` and the sweep stops on it, red, `assertion failed: kani::forall!(…)`. Syntax under it in mono: `|i in (0, 10)|` with a note *`i` is a `usize`; the range is `(start, end)`, end not included* (holds for the examples: `(0,10)` over a 10-element array). Padlocked tag: `-Z quantifiers`.
- **`exists!`** (one frame): the five-slot row `[1, 2, 3, 4, 5]` with a lilac `i` hopping until it lands on the `3`: green. "`forall!` asks every slot. `exists!` needs one witness." The two side by side as the frame's last beat: *for every i … · for some i …*.
- **Describing inputs** (one frame): a lilac cloud of 8-element arrays; `kani::assume(kani::forall!(|i in (0, 7)| a[i] <= a[i + 1]))` as a gold sieve that lets through only the sorted ones; `assert!(a[0] <= a[7])` green. "One line says *sorted* for every array Kani considers."
- **Bounds must be fixed** (one frame, short): the range `(0, n)` with `n` a lilac chip from the cloud; the SAT box inside the CBMC machine shakes its head: red stamp, `the solver backend does not support quantifiers with non-constant bounds …` cut, and the hint `Use an SMT solver backend that supports quantifiers, e.g. #[kani::solver(z3)]`. "Kani won't silently drop the quantifier. It fails, and tells you which solver can handle it." Grey caption: *with a fixed range, the default solver is fine.*

**Terms introduced:** quantifier, `kani::forall!`, `kani::exists!`, `-Z quantifiers`, SAT vs SMT backend (named), `#[kani::solver(z3)]` (named).

---

### 5.8 Putting it together: a sum with no bound in sight *[pp. 101, 116]*

**What the source covers:**
- The `for`-loop example combines all three: a quantified assumption on the input, a loop invariant using `kani::index`, and an assertion after the loop.
  ```rust
  #[kani::proof]
  fn forloop() {
      let mut sum: u32 = 0;
      let a: [u8; 10] = kani::any();
      kani::assume(kani::forall!(|i in (0,10)| a[i] <= 20));
      #[kani::loop_invariant(sum <= (kani::index as u32 * 20) )]
      for x in a {
          sum = sum + x as u32;
      }
      assert!(sum <= 200);
  }
  ```

**Check:**
- `loops/l11_forloop.rs`, `-Z loop-contracts -Z quantifiers`: ` ** 0 of 144 failed`, SUCCESSFUL, about 0.1 s.
- Scaled up: `for x in a` (by value) stops verifying somewhere between 64 and 100 elements (`l32_forloop_64`: ` ** 0 of 144 failed`; `l32_forloop_100`, `l29_forloop_1000`: `Check invariant after step for loop forloop.0 … FAILURE`). With `for x in a.iter()` and `*x` (`l31_forloop_iter_100`, `l31_forloop_iter_1000`): SUCCESSFUL, ` ** 0 of 233 failed (3 unreachable)`, about 0.25 s and 0.9 s; `l33_forloop_iter_100000` (100,000 elements): SUCCESSFUL, `Verification Time: 118…s`. Plain unrolling for comparison (no invariant, `kani::assume(*x <= 20)` inside the loop): 10 elements with `#[kani::unwind(11)]` (`l30_forloop_unwind.rs`): SUCCESSFUL, about 0.2 s; 1,000 elements with `#[kani::unwind(1001)]` (`l34_forloop_unwind_1000.rs`): SUCCESSFUL, ` ** 0 of 73 failed (1 unreachable)`, `Verification Time: 271…s` (about 4½ min, plus the unwinding itself). So at 1,000 elements: ≈ 1 s with the invariant, ≈ 4½ min unrolled. The invariant's cost still grows with the array (the array itself is in the formula), just far more slowly; the video must not say it is constant.
- On screen use the `.iter()` version with 1,000 elements (checked): `let a: [u8; 1000] = kani::any();`, `forall!(|i in (0,1000)| a[i] <= 20)`, `for x in a.iter() { sum = sum + *x as u32; }`, `assert!(sum <= 20000)`.

**How it plays in the video:**
- **Three colours, one harness** (one frame): the harness built line by line, each line tagged with its stand-in: the lilac cloud of arrays (`kani::any()`), the gold `assume(forall!(…))` sieve (*every element at most 20*), the lilac `loop_invariant(sum <= kani::index as u32 * 20)` on the loop (*after k turns, the sum is at most 20·k*), the teal `assert!(sum <= 20000)`. The CBMC machine runs once: green, *≈ 1 s* for 1,000 elements. "No unrolling: the invariant is checked for one turn, and the quantifier describes all thousand inputs in one line."
- **The size dial** (one frame): a dial labelled *array length* turning from 10 to 1,000. Two timers side by side: *unrolled* (≈ 0.2 s at 10, climbing to ≈ 4½ min at 1,000) and *invariant* (≈ 0.1 s at 10, ≈ 1 s at 1,000). Then the dial goes on to 100,000 for the invariant alone: ≈ 2 min, a size unrolling can't reach at all. "The stand-in doesn't make the data smaller; the array is still all there. What it removes is the thousand copies of the loop." Grey caption: *loop over `a.iter()` here; over the array by value, the step check failed at 100 elements in this version.*

**Terms introduced:** none new.

---

### 5.9 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built up over the three swaps from §5.3:
  1. *Stubs* (orange padlock): replace a function for one harness; Kani checks your code against the stub, so the stub must allow everything the real function could do.
  2. *Function contracts* (lilac card, teal tick): `requires` and `ensures`, checked once by `proof_for_contract`, then used at every call by `stub_verified`; at a call, the `requires` must be shown.
  3. *Loop invariants* (lilac flag): base case plus one arbitrary turn replaces all turns; that proves *if the loop ends, the result holds*, so check termination separately.
  4. *Quantifiers* (lilac sweep): `forall!` and `exists!` over a fixed `usize` range say one thing about every element.
- Closing line, on the series' one-line answer: "Write a harness, let every input be possible, and when the code is too big to unroll, put something smaller in its place, and make Kani check that too."
- End card: *Model-Checked Rust · video 5 of 5*.

**Terms introduced:** none.

---

**Frame plan:**
- 5.1 Cold open — 2
- 5.2 What to carry in — 1
- 5.3 One idea, three stand-ins — 1
- 5.4 Stubs: a function you vouch for — 5 (pause beat 1)
- 5.5 Function contracts: a stand-in with a receipt — 6 (pause beat 2)
- 5.6 Loop invariants: one turn stands in for all — 8 (pause beat 3)
- 5.7 Quantifiers: one line about every element — 4
- 5.8 Putting it together: a sum with no bound in sight — 2
- 5.9 Outro — 1
- **Total: 30 frames, ≈ 20 min**

**Corrections to the source:**
- Loop-contract output: 56 checks, not 99; one `loop_invariant_step` check plus two new `loop_step_unwinding` checks (§5.1).
- Stub lines print with spaces around `::`: `- Stub: rand :: random -> mock_random` (§5.4).
- The stub-set example doesn't compile: `std::fs::read` and `write` are generic, so the stubs need `P: AsRef<Path>` (and `C: AsRef<[u8]>`) (§5.4).
- `stub_verified` needs `-Z stubbing` as well as `-Z function-contracts` (§5.5).
- `#[kani::panics_if]` / `#[kani::panics_only_if]` don't exist in 0.68.0 (`cannot find \`panics_if\` in \`kani\``) (§5.5).
- The invariant's base check applies only when the loop is entered; an invariant false at the start of a loop that never runs still verifies (§5.6).
- `while true { x = x; }` isn't "proved": the assertion after it is reported UNREACHABLE (the verdict is still SUCCESSFUL) (§5.6).
- `loop_decreases` doesn't work as described: a plain-variable measure produces no check (a non-terminating loop still verifies), and an arithmetic measure (`n - i`, the binary search's `hi - lo`) fails on loops that do decrease (§5.6).
- A multi-dimensional `loop_decreases(a, b)` is a hard compile error, not accepted syntax (§5.6).
- The `pointer_witness` `exists!` fails even without the extra UB options, with a `non-constant bounds` error on constant bounds (§5.7).
- The `for x in a` example stops verifying at somewhere between 64 and 100 elements (step check fails); `a.iter()` scales (§5.8).

**Open choices:**
- Title: **Stand-Ins** (chosen). Alternatives: **Past the Bound**; **Checked Once, Used Everywhere**.
- `loop_decreases` (§5.6): shown with an orange "not reliable in Kani 0.68" label, as written, or dropped from the screen entirely (keeping partial correctness, the pause beat and the bounded-harness check)? The source spends seven pages on it, but none of its examples can be shown working on this version.
- §5.8 shows `a.iter()` instead of the source's `for x in a`, because the by-value loop fails its step check from about 100 elements in 0.68.0. If the series would rather keep the source's code exactly, keep it at 10 elements and drop the size dial (30 → 29 frames).
- §5.4's "why stub" frame could be dropped (30 → 29 frames) if the video runs long; the three reasons fit in one sentence over the `rand` frame.

---

## Part 6. Application: choosing a tool, where to start on real code, and debugging slow proofs *[docs `application.md`, `tool-comparison.md`, `tutorial-real-code.md`, `debugging-slow-proofs.md`; not in the printed PDF]*

**Video:** "Follow the Tests" — video 6 · 13:58 · 28 slides · pause beats: 3 (§6.10 a first harness with no assertion at all: will Kani report anything?; §6.11 a harness that assumes version 1: it still verifies, so what does coverage show?; §6.16 the slow-proof example's own property: slow, or wrong?)

**Source.** The book's fourth section, Application, which follows the Reference. Its four pages are short (13, 34, 93 and 107 lines of Markdown) and mostly advice, with code only in the slow-proof page. The printed PDF (`material/Kani-guide.pdf`) holds only the first three sections, so the text was read from `source/docs/` (model-checking/kani commit 02261a0, 2026-11-30): `application.md`, `tool-comparison.md`, `tutorial-real-code.md` and `debugging-slow-proofs.md`. The concurrency note quotes `rust-feature-support.md` § Concurrency, which `tool-comparison.md` links to.

All code for this part was checked in `/private/tmp/claude-502/s/466989949776/scratchpad/kani/check/part6/` with Kani 0.68.0 (CBMC 6.11.0):
- one crate, `header/`, whose steps are kept as `s01_lib_bug.rs` … `s06_lib_post.rs`, re-run by `run_h.sh`;
- 40-odd single files in `single/`, each run recorded in its `.out`;
- `bin/to`, which wraps a run with a wall-clock cap and kills the whole process group, so a timed-out CBMC doesn't linger.

The output details from Part 1 still hold: never show the `register_tool` warning, cut CBMC's progress lines as "…", and use spaces for the tab before `- Status:`. Times are from this machine, a single run each, and vary between runs (the `u8` proof below took 0.46 s once and 1.85 s another time). On screen, give them as rough sizes ("under a second", "about a minute and a half", "still running after four minutes"), never to the millisecond.

**The spine.** The earlier videos teach what Kani does. This one is about where to point it and what to do when it won't finish. It moves in three steps.
- **Which tool:** Kani is the third of three ways to check a property, after fuzzing and property testing. It is the only one of the three that is exhaustive, and the price is that some problems are too big for the solver.
- **Where to start:** follow your tests. Pick a self-contained function that untrusted input reaches. Write the smallest possible first proof (any input, call the function, assert nothing) and let it show you what's missing.
  - The running example is a 4-byte header parser that trusts its length field. It is invented for the video and labelled *for example*.
  - Its first proof finds a real out-of-bounds slice with no assertion written.
  - Coverage then catches a harness that assumes too much.
  - `#[kani::unwind(1)]` shows a loop's bound is needed before anything slow happens.
  - Only then do real assertions go in.
- **When it's slow:** three causes and seven fixes, each shown with a measured before and after.
  - Multiplication that commutes is proved in under a second for `u8`, and is still running after 200 seconds for `u16`.
  - A loop over a bounded vector takes 0.3 s at 2 elements and 101 s at 100.
  - On one mid-size problem, the solver choice decides whether it finishes at all.

  The source's own slow-proof example turns out to be a fast *failure*, and the third pause beat is built on that.

**Animation (added 2026-12-10).** This part is written for Remotion, like the later videos, not as a reveal deck. Each section is one to three slides, 28 in all. Each slide's animation sits directly under its beat as *Animation, slide 6-x-y · …*, where x is the section number and y the slide.
- **One animation per slide,** and each shows what the narration is on. No device is used twice in this video, and none of Parts 1–5's signature devices returns except as a named callback. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it is being talked about, and nothing moves during a countdown.
- **Recurring elements** (deliberate, from §11 of this outline):
  - the role colours and the code panel's gutter bars;
  - the CBMC machine and its verdict stamps;
  - the lilac cloud of inputs, and the red value picked out of it;
  - gold for assumptions and bounds, and the orange padlock for `-Z` features and unchecked ground;
  - the countdown ring.

  Two are this video's own:
  - **the header parser's code panel**, the same panel at the same place each time (6-1-1, 6-10-x to 6-13-1);
  - **the byte strip**, a buffer drawn as a row of byte boxes, with the four header boxes tinted by field (version, flags, length ×2).

  A small **time chip** sits beside every run whose duration matters. It shows a rough phrase ("under a second", "still running after four minutes"), never a figure in milliseconds.
- **Heavy effects,** each used once in the video and for one meaning, all from the least-used end of the ledger:
  - `zoomBlur` (6-1-3: the pull-back from one parser to a whole codebase);
  - `zigzag` (6-6-1: interleaved threads, flattened to one track);
  - `roughenEdges` (6-9-1: rough ground to avoid at first);
  - `fisheye` (6-10-3: the counterexample read one field at a time);
  - `linearProgressivePixelate` (6-11-2: code the proof never saw);
  - `shrinkwrap` (6-16-1: the input space shrunk to a smaller question);
  - `invert` (6-16-3: the "slow" proof that was simply false);
  - `saturation` (6-17-2: checks switched off, drained of colour).
- Invented material (the header parser, the codebase map) carries the label *for example* on screen.

**Storyboard (2026-12-10).** Built as a Remotion project in `part6/video` (narration in `src/script.mjs`, one scene per slide, S0001–S0501). The stills and narration are in `part6/storyboard/index.html`: 28 scenes in six parts, 148 stills, 15:17 estimated from the script (no audio yet). Where it differs from the animation text above:
- **6-16-1:** the partition is three range tiles side by side (*≤ 100 · under a second*, *≤ 1023 · about 3 minutes*, *the rest · ?*), not a grid.
- **6-13-1:** the three `debug_assert!` lines that drift into the parser are labelled *next step (a sketch)*; they were not run.
- **6-15-2:** the race is time-lapsed so kissat's flag lands on "Kissat finishes", and the other two meet the four-minute wall on "still running at four".
- The narration's written forms (`u16`, `CBMC`, `-Z`, Kani) go through `src/spoken.mjs` before the voice; Kani is voiced "Kah-nee".

**Video (2026-12-10).** `part6/out/follow-the-tests.mp4`, 13:58, 1920×1080. It was voiced by Clyde on eleven_v4: 11,467 characters and 13:31 of speech. A speech-to-text check against the script found only spelling differences: numbers transcribed as digits, the voice's "Kah-nee" heard as "connie", and the solver names. It plays from `part6/deck/` (chapters, captions, thumbnail) and is in the viewer as Part 6. The storyboard was rebuilt from the voiced timing.

### 6.1 Cold open *(tutorial-real-code.md, "Your first proof"; example invented)*

**What the source covers:**
- A first proof on real code takes a simple form:
  - nondeterministically initialize the inputs, with as few constraints as possible;
  - call the function;
  - don't assert any postconditions yet.
- Even with no postcondition, the checks Kani makes along the way are meaningful results.

**Check:**
- The unit test on screen (`s00_lib_bug_with_test.rs`, `parses_a_well_formed_message`: `[1, 0, 0, 2, 0xAB, 0xCD]` parses to version 1 with body `[0xAB, 0xCD]`) passes under `cargo test` (`s00_cargo_test.out`: `test result: ok. 1 passed`).
- `s01_lib_bug.rs` (the parser below) with the harness
  ```rust
  #[kani::proof]
  fn parse_any_buffer() {
      let bytes: [u8; 8] = kani::any();
      let len: usize = kani::any_where(|n| *n <= 8);
      let buf = &bytes[..len];
      let _ = parse(buf);
  }
  ```
  `cargo kani` (`s01_first.out`):
  ```
  ** 1 of 53 failed
  VERIFICATION:- FAILED
  ```
  The failed check sits in `core::slice::index::slice_index_fail`. Its description is Kani's placeholder, `"This is a placeholder message; Kani doesn't support message formatted at runtime"`, because the panic message is formatted at runtime.
- `cargo kani -Z concrete-playback --concrete-playback=print` (`s01_playback.txt`) gives the buffer `[1, 255, 0, 5, 255, 255, 255, 255]`. That is version 1, flags 255, and a declared body of 5 bytes where only 4 follow.
- The parser (`s01_lib_bug.rs`, lines 7–26):
  ```rust
  /// A 4-byte header (version, flags, 16-bit body length), then the body.
  pub fn parse(buf: &[u8]) -> Option<(Header, &[u8])> {
      if buf.len() < 4 {
          return None;
      }
      let version = buf[0];
      if version != 1 && version != 2 {
          return None;
      }
      let flags = buf[1];
      let body_len = u16::from_be_bytes([buf[2], buf[3]]) as usize;
      let body = &buf[4..4 + body_len];
      if version == 2 && flags & 0x80 != 0 && body.is_empty() {
          return None;
      }
      Some((Header { version, flags, body_len }, body))
  }
  ```

**What the video says:**
- Here is a small parser of the kind found at the edge of a real program. Bytes arrive from outside, and the parser reads a version, some flags and a length, then hands back the body. Its unit tests pass: a well-formed 6-byte message parses.
- The harness makes no claim. It builds any buffer of up to 8 bytes, calls `parse`, and stops. Kani still says FAILED, and the counterexample is a header that claims a 5-byte body with only 4 bytes behind it. The parser trusted its input.
- So where in a real codebase do you write that first harness, what do you do with the answer, and what if Kani never answers? Title card: **Follow the Tests** · Model-Checked Rust · video 6.

*Animation, slide 6-1-1 · A parser with passing tests*
- The header parser's code panel sets in at the right, blue gutter, labelled *for example*.
- A byte strip of six boxes `01 00 00 02 AB CD` slides in from the left edge, *from outside*. Each line of `parse` highlights in turn as it reads, and the bytes it reads lift into four labelled slots under the panel:
  - `buf[0]` drops into *version*;
  - `buf[1]` into *flags*;
  - `buf[2]` and `buf[3]` merge into *length = 2*;
  - the last two boxes into *body*.
- A terminal strip at the bottom prints `test result: ok. 1 passed` in green.

*Animation, slide 6-1-2 · No claim, still FAILED*
- The four harness lines type in, teal, above the parser.
- A lilac fan of byte strips pours from `kani::any()` into `parse`. The strips have every length from 0 to 8 boxes, so the fan's right edge is ragged. They pass through the CBMC machine, and a red stamp comes out: `** 1 of 53 failed`.
- One strip is pulled out of the fan in red: `01 FF 00 05 FF FF FF FF`. It lays itself under the slots: version 1, flags 255, length 5.
- At the slice line `&buf[4..4 + body_len]`, a bracket stretches over the body: four real boxes, then a fifth box drawn dashed in red past the end of the buffer. This is the ghost byte, the one the length promised and the buffer doesn't have.

*Animation, slide 6-1-3 · Title*
- The camera pulls back fast from the parser, with `zoomBlur` on the move: the video's one rush of speed. The panel shrinks into a single tile in a **codebase map**, a grid of about sixty file tiles grouped into modules by faint outlines (*for example*). The parser's tile keeps a thin red outline.
- The blur settles, and the title sets over the map: **Follow the Tests** · Model-Checked Rust · video 6. The map stays in place for 6-7-1 and 6-18-1.

**Terms introduced:** first proof (the source's phrase).

---

### 6.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new. This frame restates the Kani basics the video relies on, so it stands alone.

**Check:** every snippet comes from files that ran here: `s01`–`s06`, `single/f02_max_8.rs` (`kani::bounded_any::<_, 8>()` with `#[kani::unwind(9)]`) and `s02_cov.out` (coverage).

**What the video says:** one frame, four tiles:
1. *A harness:* `#[kani::proof]` looks like a test, but runs for every input at once.
2. *Every input:*
   - `kani::any()` and `kani::any_where(…)` give every value;
   - `kani::assume(…)` narrows them;
   - `kani::bounded_any::<_, N>()` gives a collection of every length up to N.
3. *Loops are unrolled:* `#[kani::unwind(N)]` or `--unwind N` caps the unrolling. If the loop could still go round, the *unwinding assertion* fails, so Kani never stops early without saying so.
4. *The answer:* per check, SUCCESS, FAILURE, UNREACHABLE or UNDETERMINED, then `VERIFICATION:- SUCCESSFUL` or `FAILED`. Experimental features need `-Z …`.

*Animation, slide 6-2-1 · What to carry in*
- A face-down stack of four cards sits in the corner. Each card is dealt face-up into its place in a 2 × 2 grid as it is named, and each is drawn from this video's own example:
  1. *A harness:* the `#[kani::proof]` line in teal over a `#[test]` line in grey, which slides out from under it.
  2. *Every input:* a small lilac cloud flows through a gold `assume` sieve and comes out narrower. A `bounded_any` vector beside it shows boxes 0 to N, with N in gold.
  3. *Loops are unrolled:* a loop drawn as a row of turns, a gold cut after the third, and an amber flag where a fourth could still go.
  4. *The answer:* four status chips (green, red, amber, amber) over a small stamp. A tiny orange padlock reads `-Z …`.
- Once all four cards are down, the stack is gone, and nothing else moves.

**Terms introduced:** none new.

---

### 6.3 When to reach for Kani *(application.md)*

**What the source covers:**
- Kani is worth applying when three things hold:
  1. the project is moderately important and written in Rust;
  2. the team has already invested heavily in testing;
  3. the team wants to invest further for a much higher degree of assurance.
- If you haven't already, try property testing and fuzzing first (for example with `bolero`). They are cheap to apply, easy to adopt and debug, and give good results.

**Check:** none (no code).

**What the video says:**
- The three conditions as a checklist.
- A ladder of assurance, cheapest rung first: unit tests, then property tests and fuzzing, then proof. Kani is the top rung, not the first one. "If you haven't tried the middle rung, try it first: it's cheap, and it finds a lot."

*Animation, slide 6-3-1 · When to reach for Kani*
- **The ladder of assurance**, three rungs drawn on the right:
  - *unit tests* at the bottom, lit;
  - *property tests and fuzzing* in the middle, lit;
  - *proof (Kani)* at the top, dim, held shut by three small bolts.
- **The checklist** on the left, three boxes. As each condition is read, its box ticks and one bolt on the top rung slides out:
  - *an important Rust project*;
  - *already well tested*;
  - *wants much more assurance*.
- After the third bolt the top rung lights. A gold note then appears on the middle rung: *not tried yet? start here: it's cheap, and it finds a lot.*

**Terms introduced:** none (fuzzing and property testing are defined in §6.4).

---

### 6.4 Fuzzing, property testing, model checking *(tool-comparison.md)*

**What the source covers:**
- **Fuzzing** (for example `cargo-fuzz`) is *unguided* random testing:
  - it feeds random bytes and checks generic properties, such as "doesn't crash" or "doesn't commit undefined behaviour";
  - an evolutionary loop rewards inputs that reach new branches;
  - it is excellent at security boundaries, because it assumes nothing about valid input.
- **Property testing** (for example Proptest) is *guided* random testing:
  - a strategy constrains the random values, to focus on interesting values or to avoid assertions that only hold on a constrained set;
  - the test states a real property: *for all inputs of some kind, this holds*;
  - it only samples a few values, often weighted toward edge cases, so it can't prove the property.
- **Model checking** is used much like those two, but it is non-random and exhaustive, though often only up to a bound on input or problem size. Its properties are effectively proofs.
- Instead of trying every concrete input, it encodes program traces as symbolic SAT/SMT problems and hands them to a solver.
  - SAT/SMT solving is NP-complete, yet many practical programs are model-checked in milliseconds to seconds.
  - The notable exception: you can try to reverse a cryptographic hash with a model checker, but it won't terminate.

**Check:**
- **The hash remark holds for cryptographic hashes, not for hashes in general.** `single/e03_hash_8.rs` asks Kani for an 8-byte input whose FNV-1a hash is `0xdeadbeef` (`kani::cover!`, `#[kani::unwind(9)]`). The result is `** 1 of 1 cover properties satisfied` in 0.7 s: Kani found a preimage. With 2 and 4 bytes (`e03_hash_2/4.out`) it proved in 0.07 s and 0.4 s that none exists. A non-cryptographic hash is easy prey; a cryptographic one is built not to be. Not shown as code; the line on screen says *cryptographic*.

**What the video says:**
- A three-column comparison, one row at a time:

  | | Fuzzing | Property testing | Model checking (Kani) |
  |---|---|---|---|
  | Inputs | random bytes, unguided | random values from a strategy | every value, symbolically (up to a bound) |
  | Property | generic: no crash, no UB | stated: for all inputs of this kind… | stated, and checked for all |
  | Result | bugs found | bugs found, from a sample | a proof, or a counterexample |
  | Best at | security boundaries | broad, cheap coverage | assurance on a bounded problem |
- How a model checker avoids trying every input: the harness and the code it calls become one logical formula, and a SAT/SMT solver answers it. That is NP-complete in general, but usually milliseconds to seconds in practice.
- The exception: a cryptographic hash is built so that no solver can run it backwards.

*Animation, slide 6-4-1 · Three ways to check a property*
- **Three input squares** head the three columns. Each square is the same space of inputs, drawn as a faint grid:
  - *fuzzing:* random lilac dots land anywhere. Each dot that reaches a new branch spawns a few neighbours (the evolutionary loop). Gaps remain.
  - *property testing:* dots land in clusters that a strategy picks, weighted toward the edges and corners. Gaps remain.
  - *model checking:* the whole square fills with lilac in one sweep, up to a dashed gold line marked *bound*.
- Then the table's four rows build under the squares, one row at a time: *Inputs, Property, Result, Best at*.
- The *Result* row ends in a small stamp for Kani's column only: *a proof, or a counterexample*.

*Animation, slide 6-4-2 · Not every input: one formula*
- The harness and the start of `parse` sit side by side. Their lines slide together and fold into a single long ribbon of clauses joined by `∧`, tinted teal, then blue.
- The ribbon feeds into the SAT box inside the CBMC machine, which answers: `SAT` or `UNSAT`. Two captions follow: *NP-complete in general*, then, under it, *usually milliseconds to seconds*.
- **The exception:** a box marked *cryptographic hash* appears with a one-way arrow through it. A forward arrow passes through easily. A backward arrow, *find the input*, runs into the box and stops. The SAT box's spinner keeps turning under the caption *built so that no solver can run it backwards*.

**Terms introduced:** fuzzing, property testing, guided/unguided, SAT/SMT solver (restated).

---

### 6.5 The price: debugging the proof *(tool-comparison.md, end of first part)*

**What the source covers:**
- Model checking proves non-trivial properties in about the time a test suite takes to run.
- The downside: many kinds of property quickly become too large to model-check. Writing harnesses then needs the skill to see why the solver isn't terminating, and to restructure the problem so that it does.
- That process is "debugging the proof".

**Check:** the numbers for this frame are the two runs that open §6.14: `single/d2x_comm_u8.out` (0.46 s, `VERIFICATION:- SUCCESSFUL`) and `single/d2x_comm_u16.out` (no verdict after 200 s, capped).

**What the video says:**
- Two tiles: *as fast as a test suite* (most harnesses, under a second) and *too big to finish* (one more byte of input, and the same question stops answering).
- "When that happens, the proof has a bug of its own: it's asking the solver too much. Fixing it is called debugging the proof, and it's the last part of this video."

*Animation, slide 6-5-1 · The price: debugging the proof*
- Two terminals side by side, each under a copy of the commutativity harness.
- **The left one** runs. Its time chip reads *under a second*, and it gives a green stamp: *as fast as a test suite*.
- **The right one:** the type token `u8` in its harness is selected and typed over as `u16`, one word changed, with a gold underline. Its run starts, and its time chip counts up through *a minute*, *two minutes*, *still running*. No stamp comes out.
- A small tag clips onto the right-hand harness: *the proof has a bug: it asks too much*. The term **debugging the proof** sets under both terminals.

**Terms introduced:** debugging the proof.

---

### 6.6 Concurrent code: other tools *(tool-comparison.md "Looking for concurrency?"; rust-feature-support.md "Concurrency")*

**What the source covers:**
- Kani does not support verifying concurrent code. It emits a warning when it meets concurrent code and compiles it as if it were sequential.
- Two tools to look at instead:
  - **Loom** checks all possible interleavings, so it is sound, like Kani;
  - **Shuttle** picks interleavings at random, so it scales to larger problems, like property testing.

**Check:**
- `single/e02d_atomic_only.rs` (an `AtomicU32` with `fetch_add` and `load`) warns
  ```
  warning: Kani currently does not support concurrency. The following constructs will be treated as sequential operations:
               - atomic_load (3)
               - atomic_xadd (5)
  ```
  and then reports `** 0 of 60 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`, checked as if single-threaded, as the docs say.
- **Harsher than the docs:**
  - `single/e02b_atomic.rs`, which adds a `std::sync::Mutex`, fails on `call to foreign "C" function \`pthread_mutexattr_init\` is not currently supported by Kani`, with `** 1 of 462 failed (461 undetermined)`.
  - `single/e02_thread.rs` and `e02c_spawn_noassert.rs`, using `std::thread::spawn`, crash the compiler: `thread 'rustc' … panicked at kani-compiler/src/intrinsics.rs:243:17`, `Kani unexpectedly panicked during compilation.`

  The video says "Kani doesn't verify concurrent code", which all three runs bear out. It shows the atomics warning and doesn't show the crash.

**What the video says:**
- Two threads drawn as two interleaving tracks, and Kani's view of them as one straight track, under the warning text. "Kani checks concurrent code as if it ran on one thread, and says so."
- Two cards:
  - *Loom:* every interleaving, so sound, like Kani;
  - *Shuttle:* random interleavings, so it scales, like property testing.

*Animation, slide 6-6-1 · Concurrent code*
- **Two threads** are drawn as two tracks of operations, blue and slate. `zigzag` runs across the pair at full amplitude, so the tracks cross back and forth. That crossing is the interleaving: whichever goes next.
- The warning types in above them, `Kani currently does not support concurrency…`, with `atomic_load` and `atomic_xadd` listed. As it finishes, the `zigzag` amplitude eases to zero, and the two tracks straighten and merge into one straight track: *checked as if on one thread*.
- **Two cards** slide up below:
  - *Loom:* the tracks fanned out into every interleaving, under a small *sound* tag;
  - *Shuttle:* three interleavings picked at random, under a small *scales* tag.

**Terms introduced:** interleaving, Loom, Shuttle.

---

### 6.7 Where to start: follow your tests *(tutorial-real-code.md, opening)*

**What the source covers:**
- Starting proofs on a real project can be daunting. You are trying to do three things:
  1. find a place where a proof would be valuable;
  2. find a place where proving something won't be too hard, just to start;
  3. work out a feasible longer-term goal.
- "By far, the best strategy is to follow your testing."
  - Proof is valuable where you have written many tests, for the same reasons.
  - Changes that make a function more unit-testable also make it more provable.
  - Existing unit tests, and especially property tests, point to a self-contained function to start with.

**Check:** none (no code).

**What the video says:**
- The three goals as three pins on a map of a codebase: *valuable*, *doable now*, *worth growing into*.
- "The best guide is already in your repository: your tests." The places where tests cluster are the places proof pays. A property test is a harness waiting to happen: it already says *for all inputs of this kind*.

*Animation, slide 6-7-1 · Follow your tests* (callback: the codebase map from 6-1-3)
- The map returns, without the title. Test files light up as small green dots on the tiles they exercise. Dots gather densely over some modules and sparsely over others.
- Three pins drop onto the map, one at a time, each where the dots point:
  - *valuable*, on the densest cluster;
  - *doable now*, on a small, self-contained tile with a few tests;
  - *worth growing into*, on the module around it.
- One dot, labelled *property test*, gets a teal ring. Its header line, `proptest! { fn …(x in any::<u16>()) … }`, slides out, and `#[kani::proof] fn …() { let x: u16 = kani::any(); … }` slides in. Caption: *it already says "for all inputs"*.

**Terms introduced:** none.

---

### 6.8 Where proof pays *(tutorial-real-code.md, "Where is proof valuable?")*

**What the source covers:** four places where proof is valuable:
1. Where complicated things happen with untrusted user input. These are the critical entry points, and good places to fuzz as well.
2. Where `unsafe` is used heavily. Tests have usually concentrated there already.
3. Where a complicated implementation solves a much simpler abstract problem. This is ideal for property testing. But the usual property test, a long random list of operations compared against an abstract model, doesn't port directly to model checking.
4. Where normal testing "smells" intractable.

**Check:** none (no code). The cold open's parser is case 1.

**What the video says:**
- Four tiles, built one at a time:
  - *untrusted input*, tagged with the parser from §6.1;
  - *`unsafe` code*;
  - *a complex implementation of a simple idea*;
  - *where testing feels hopeless*.
- Under tile 3, one caveat: "the random-operations-against-a-model style of property test doesn't carry straight over. Kani wants short, bounded sequences."

*Animation, slide 6-8-1 · Where proof pays*
- Four tiles. Each tile's icon is drawn on as a single stroke while it is named:
  - *untrusted input:* an arrow crossing a dashed boundary from outside, with a tiny thumbnail of the header parser tagged to it;
  - *`unsafe` code:* a block wrapped in hazard tape;
  - *a complex implementation of a simple idea:* a long, tangled path beside a short, straight one, both ending at the same point;
  - *where testing feels hopeless:* a test tube with ∞ on it.
- **The caveat under tile 3:** a long tape of random operations (`push, pop, push, insert, …`) unrolls beside a small model. A pair of gold scissors snips it down to three operations. Caption: *Kani wants short, bounded sequences.*

**Terms introduced:** none.

---

### 6.9 Where it's easier to start, and what to avoid *(tutorial-real-code.md, "Where is it easier to start?")*

**What the source covers:**
- **Easier starts:**
  1. crates or files with few dependencies, because dependencies can blow up a proof;
  2. your dependencies themselves, which may be valuable to more projects than yours;
  3. well-tested code, because changes for unit-testability help provability.
- **Avoid at first:**
  1. many loops, especially nested ones, which need bounds;
  2. inductive data structures of unbounded size (linked lists, trees), which need size bounds too;
  3. input/output code, because Kani doesn't model I/O; separate the I/O from pure computation;
  4. deep call graphs;
  5. significant global state.

**Check:** none (no code).

**What the video says:**
- Two columns, *start here* (3 items) and *not yet* (5 items), built one line at a time.
- One link back to §6.8: "Testable code and provable code are mostly the same code. Pull the I/O out, and the pure part can be proved."

*Animation, slide 6-9-1 · Start here, and what to avoid*
- **Two columns of cards**, built one line at a time:
  - *start here:* three cards with clean, sharp edges;
  - *not yet:* five cards (*many loops · unbounded lists and trees · I/O · deep call graphs · global state*). As each one is read, `roughenEdges` frays its border: rough ground for a first proof.
- **The I/O card** comes back to the middle. It splits along a seam into an orange shell, `read socket · write file`, and a clean blue core, `fn decode(&[u8])`. The core slides across into the *start here* column. Caption: *pull the I/O out, and the pure part can be proved.*

**Terms introduced:** inductive data structure.

---

### 6.10 Your first proof *(tutorial-real-code.md, "Your first proof", steps 1–3; example invented)*

**What the source covers:**
- A first proof has three parts:
  1. inputs from `kani::any`, with as few constraints as possible;
  2. a call to the function;
  3. no postconditions yet.
- Running it tells you four things:
  1. which unexpected constraints the inputs need (`kani::assume`) to avoid "expected" failures;
  2. whether you've over-constrained (the coverage report, §6.11);
  3. whether Kani supports all the Rust features involved;
  4. whether the problem is tractable (§6.12).

**Check:**
- The harness and run from §6.1: `s01_first.out`, `** 1 of 53 failed`, `VERIFICATION:- FAILED`. It took about 2 s in all and 0.23 s of verification.
- The harness uses a slice of any length 0 … 8, not a fixed `[u8; 8]`. The reason is in §6.11 (`h02_cov.out`).
- The fix (`s02_lib_fixed.rs`) adds, before the slice:
  ```rust
      if buf.len() - 4 < body_len {
          return None;
      }
  ```
  `s02_fixed.out`: `** 0 of 55 failed`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.` The subtraction can't underflow, because the length is already known to be at least 4. The 55 checks include the overflow check on that line, and it holds.
- **Pause beat 1 answer:** yes, Kani reports FAILED, with no assertion in the harness. Default checks (bounds, overflow, …) are assertions too.

**What the video says:**
- The three-step recipe, then the harness built in three lines, labelled by step.
- **Pause beat 1:** "This harness asserts nothing. Will Kani report anything?" 4-second countdown.
- Answer: FAILED. "Every slice index, every arithmetic step, every `unwrap` is a check Kani makes on its own. The harness gave it every possible buffer. One of them lies about its length."
  - The counterexample bytes, decoded field by field: version 1, flags 255, length 5, then only 4 body bytes.
- The fix, three lines, and the green stamp. "Two minutes of work, and the parser can't be made to read past its buffer."

*Animation, slide 6-10-1 · The recipe* (pause beat 1)
- **Three recipe chips** on the left: *1 · every input*, *2 · call it*, *3 · claim nothing (yet)*.
- The harness types in on the right, one step at a time. A thin wire runs from each chip to the lines it produced:
  - chip 1 to the `bytes` and `len` lines;
  - chip 2 to `let _ = parse(buf);`;
  - chip 3 to the blank space where an `assert!` would go, a dashed empty line.
- **Pause:** the question sets in, *This harness asserts nothing. Will Kani report anything?*, and the countdown ring runs for 4 s, top right. Nothing else moves.

*Animation, slide 6-10-2 · Checks you didn't write*
- The red stamp lands, `VERIFICATION:- FAILED`.
- The parser panel is the same one as 6-1-1, now with Kani's own checks made visible. Small amber check markers pop into the gutter, one per site:
  - each `buf[…]` index;
  - the `4 + body_len` addition;
  - the slice `&buf[4..4 + body_len]`.

  A counter beside them climbs to *53 checks*.
- The markers turn green one after another; the slice's marker turns red. Caption: *every index, every sum, every slice: assertions Kani writes for you.*

*Animation, slide 6-10-3 · Read the counterexample, then fix it*
- The red counterexample strip `01 FF 00 05 FF FF FF FF` lies across the screen. A `fisheye` lens travels along it, swelling one field at a time while its label sets underneath:
  - `01`, *version 1*;
  - `FF`, *flags 255*;
  - `00 05`, *length 5*;
  - then the four body boxes, *only 4 bytes*, while the lens bulges the empty space after them.
- **The fix:** three lines, `if buf.len() - 4 < body_len { return None; }`, slide into the parser just above the slice line. A gold tag on `buf.len() - 4` reads *safe: length ≥ 4 checked above*.
- The red strip is fed in again. It turns back at the new line, into `return None`. Green stamp, `** 0 of 55 failed`, with the time chip at *two minutes of work*.

**Terms introduced:** none new (default checks restated).

---

### 6.11 Coverage: did the proof assume too much? *(tutorial-real-code.md, step 2 of "what running it tells you")*

**What the source covers:** check over-constraint with the coverage report, `--coverage -Z source-coverage`. Ideally coverage is 100 %; when it isn't, it is usually because you assumed too much.

**Check:**
- `s02_cov.out`, the fixed parser with the slice harness, run with `cargo kani --coverage -Z source-coverage`. Result: `VERIFICATION:- SUCCESSFUL`, and every region of `parse` is `COVERED`, with no `UNCOVERED` line. The output starts
  ```
  Source-based code coverage results:

  src/lib.rs (parse)
   * 8:1 - 9:21 COVERED
   * 10:16 - 10:20 COVERED
   …
  ```
- `s03_over_cov.out`, the same with `kani::assume(buf.first() == Some(&1));` added ("only version 1, for now"). It still reports `** 0 of 99 failed`, `VERIFICATION:- SUCCESSFUL`, but now
  ```
   * 13:24 - 13:36 UNCOVERED
   * 14:16 - 14:20 UNCOVERED
   * 22:24 - 22:41 UNCOVERED
   * 22:45 - 22:58 UNCOVERED
   * 23:16 - 23:20 UNCOVERED
  ```
  These are the `version != 2` test, its `return None`, and the whole version-2 flag check.
- **The harness shape over-constrains too** (`h02_cov.out`). With `let buf: [u8; 8] = kani::any();` and no assume at all, `* 10:16 - 10:20 UNCOVERED`: the `return None` for buffers shorter than 4. An 8-byte array is never shorter than 4. That is why the harness takes a slice of any length up to 8.
- **Pause beat 2 answer:** the proof still says SUCCESSFUL. Coverage shows that every version-2 line was never reached, so the proof says nothing about version 2.

**What the video says:**
- The green stamp from §6.10, and the coverage report under it: every region covered.
- Someone narrows the input to version 1 only, "for now". **Pause beat 2:** "It still verifies. What will coverage show?"
- Answer: five UNCOVERED regions, all on the version-2 path. "Green, and silent about half the parser. An `assume` is a promise the proof never checks."
- One aside, smaller: the first draft of this harness used a fixed 8-byte array, and coverage flagged the short-buffer branch. "The input type can over-constrain too."

*Animation, slide 6-11-1 · Coverage* (pause beat 2)
- The green stamp from 6-10-3 sits top left. The coverage report prints in a terminal beside the parser, one row at a time. As each `COVERED` row prints, its region of the panel takes a soft green wash, like a highlighter, until the whole of `parse` is washed.
- A gold line slides into the harness with a sticky note, *for now*: `kani::assume(buf.first() == Some(&1));`. The lilac fan of strips narrows: every strip whose first box isn't `01` falls away.
- The stamp is still green.
- **Pause:** the question sets in, *It still verifies. What will coverage show?*, and the countdown ring runs for 4 s, top right. Nothing else moves.

*Animation, slide 6-11-2 · Green, and silent about half the parser*
- The report reprints. Five rows come up `UNCOVERED`, and each points at its region in the panel. `linearProgressivePixelate` runs across those regions, left to right: the `version != 2` test, its `return None`, and the whole version-2 flag check. Their code coarsens into blocks: *the proof never saw this*.
- The green stamp stays green, right beside the pixelated code. Caption: *an `assume` is a promise the proof never checks.*
- **The aside**, a small inset at the bottom: an earlier draft of the harness with `let buf: [u8; 8] = kani::any();`. Its one `UNCOVERED` row, `10:16 - 10:20`, the short-buffer `return None`, pixelates the same way. Caption: *the input type can over-constrain too.*

**Terms introduced:** over-constrained (the source's word).

---

### 6.12 Is it tractable? Start at one *(tutorial-real-code.md, steps 3–4)*

**What the source covers:**
- The first run also shows whether Kani supports all the Rust features involved, and whether the problem is tractable.
- Try `#[kani::unwind(1)]` to force early termination, and work up from there.

**Check:**
- `s04_lib_unwind1.rs`: a harness that parses any buffer and passes the body to `checksum`, a loop over the body:
  ```rust
  pub fn checksum(body: &[u8]) -> u8 {
      let mut sum: u8 = 0;
      for b in body {
          sum = sum.wrapping_add(*b);
      }
      sum
  }
  ```
  With `#[kani::unwind(1)]` (`s04_unwind1.out`):
  ```
  Check …: checksum.unwind.0
     - Status: FAILURE
     - Description: "unwinding assertion loop 0"
     - Location: src/lib.rs:30:5 in function checksum
  …
   ** 1 of 119 failed (118 undetermined)
  VERIFICATION:- FAILED
  ```
  It returns in under a second.
- `s05_lib_unwind5.rs` with `#[kani::unwind(5)]` (`s05_unwind5.out`): `** 0 of 119 failed (1 unreachable)`, `VERIFICATION:- SUCCESSFUL`, in about half a second. The body is at most 4 bytes, because the buffer is at most 8 and the header takes 4. Four turns plus the exit test make 5.
- Unsupported features: the Kani feature-support list is not covered here beyond §6.6. On screen, one line: "an unsupported feature shows up as a warning when compiling, and a failed check if it's reached."

**What the video says:**
- "Before you trust a harness, make sure it can finish." `#[kani::unwind(1)]` on the checksum harness gives a fast red answer: the loop needs more. Raise it to 5, which is enough because the body is at most 4 bytes, and the answer is green.
- "Start at one and work up. A harness that answers quickly, even with FAILED, is a harness you can build on. One that never answers tells you nothing."

*Animation, slide 6-12-1 · Start at one*
- The `checksum` loop appears beside the parser. Under it lies the body as a byte strip of four boxes, the most a body can be here.
- `#[kani::unwind(1)]` lights gold in the harness, and a gold bracket drops onto the strip with a width of one turn:
  - it covers the first box, and the other three boxes overhang it;
  - at the bracket's edge, a red flag reads `unwinding assertion loop 0` at `src/lib.rs:30:5`: *the loop could still go round*;
  - red stamp; time chip *under a second*.
- The number in the attribute becomes 5, and the bracket stretches to match. It covers all four boxes plus a small notch past the end for the exit test (*4 turns + the exit = 5*). The flag drops away.
  - Green stamp; time chip *about half a second*.
- Caption: *a fast red answer is a harness you can build on.*

**Terms introduced:** tractable.

---

### 6.13 Then say what should be true *(tutorial-real-code.md, end of "Your first proof")*

**What the source covers:**
- Once something works, prove more interesting properties than Kani's defaults by adding assertions, in the harness and in the code under test.
- Even with no postcondition, the assertions met along the way are meaningful results.

**Check:** `s06_lib_post.rs`:
```rust
#[kani::proof]
fn parse_any_buffer() {
    let bytes: [u8; 8] = kani::any();
    let len: usize = kani::any_where(|n| *n <= 8);
    let buf = &bytes[..len];
    if let Some((h, body)) = parse(buf) {
        assert!(body.len() == h.body_len);
        assert!(4 + h.body_len <= buf.len());
        assert!(h.version == 1 || h.version == 2);
    }
}
```
`s06_post.out`: `** 0 of 61 failed`, `VERIFICATION:- SUCCESSFUL`, `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`

**What the video says:**
- Three assertions slide into the harness, each read as an English sentence:
  - *the body is exactly as long as the header says*;
  - *it fits in the buffer*;
  - *only versions 1 and 2 get through*.

  Green.
- "For every buffer of up to eight bytes, these hold. Next step: grow the eight, or put the same sentences inside the parser as `debug_assert!`s, so every harness that calls it checks them."

*Animation, slide 6-13-1 · Then say what should be true*
- Three `assert!` lines slide into the harness's `if let` block one at a time. Under each, its English sentence sets in. Matching tokens light in pairs, code and word together:
  - `body.len() == h.body_len` ↔ *the body is exactly as long as the header says*;
  - `4 + h.body_len <= buf.len()` ↔ *it fits in the buffer*;
  - `h.version == 1 || h.version == 2` ↔ *only versions 1 and 2 get through*.
- Green stamp, `** 0 of 61 failed`.
- On *next step*, the three sentences lift off and drift into the parser panel. There they land as three faint `debug_assert!` lines at its return, dashed, as a preview: *every harness that calls it checks them.*

**Terms introduced:** postcondition (restated).

---

### 6.14 Why proofs get slow *(debugging-slow-proofs.md, "Common causes")*

**What the source covers:** three common causes of slow or non-terminating proofs:
1. **complex or large nondeterministic types**: strings (UTF-8 validity rules), or large bounded collections such as a long vector;
2. **large value operations**: multiplication, division and modulo, especially on wide types such as `u64`;
3. **unbounded loops**: if Kani can't find a bound, it unwinds forever.

**Check:**
- Cause 2, measured with `single/d2x_comm_*.rs`:
  ```rust
  #[kani::proof]
  fn multiplication_commutes_u8() {
      let x: u8 = kani::any();
      let y: u8 = kani::any();
      assert!(x.wrapping_mul(y) == y.wrapping_mul(x));
  }
  ```
  - `u8`: `VERIFICATION:- SUCCESSFUL`, 0.46 s in one run and 1.85 s in another.
  - `u16`: no verdict after 200 s (`d2x_comm_u16.out`, capped by `bin/to`).
  - The same holds for `(x / y) * y + x % y == x` (`d3x_divmod_u8` 0.26 s; `d3x_divmod_u16` no verdict after 200 s).
- Cause 1, measured with `single/f02_max_N.rs`. The harness is `let vec: Vec<u8> = kani::bounded_any::<_, N>();`, then `largest(&vec)`, a hand-written loop, then `assert!(m >= vec[i])` for any index `i`, with `#[kani::unwind(N + 1)]`. Every run reports `** 0 of 245 failed (2 unreachable)`, `VERIFICATION:- SUCCESSFUL`:

  | N | Verification time |
  |---|---|
  | 2 | 0.27 s |
  | 8 | 0.58 s |
  | 32 | 6.6 s |
  | 100 | 101 s |

  `bounded_any` needed no `-Z` flag here.
- A standard-library `sort()` in place of `largest` timed out at 240 s even with N = 2. That run is not shown; it is the reason the example is a hand-written loop.
- Cause 3: the unbounded loop is Part 5's cold open (`x` counted down from any `u64`). On screen it is one line, with no new run.

**What the video says:**
- Three tiles, each with its measured cliff:
  - *wide arithmetic:* multiplication that commutes, proved in about a second for 8-bit numbers, still running after three minutes for 16-bit;
  - *big inputs:* the largest element of a vector, a third of a second at 2 elements and a minute and a half at 100;
  - *loops with no bound:* unwinds forever.
- "One more byte of input can turn a second into forever. The fixes are mostly about giving that byte back."

*Animation, slide 6-14-1 · Three cliffs*
- Three small charts side by side. Each plots time (log scale) against the size of the question, and each is drawn on as a line while it is read:
  - *wide arithmetic:* two points. 8-bit sits low, *about a second*. The 16-bit point is an arrow off the top of the chart, *still running after three minutes*.
  - *big inputs:* four points for 2, 8, 32 and 100 elements, climbing from *a third of a second* to *a minute and a half*.
  - *loops with no bound:* no points at all, only an arrow off the top, *unwinds forever*.
- The three curves bend up at the same height, so a dashed gold line runs across all three charts there: *the cliff*.

**Terms introduced:** none new.

---

### 6.15 First fixes: bound the loops, try another solver *(debugging-slow-proofs.md, strategies 1–2)*

**What the source covers:**
- **Limit loop iterations.** First check whether unbounded unwinding is the cause, using `#[kani::unwind]` or `--unwind`. If a low bound fails but a high bound is too slow, write a loop contract instead.
- **Use different solvers.** They perform differently on different problems. Use `#[kani::solver]` or `--solver`.

**Check:**
- Loop limit: §6.12's runs (`s04`/`s05`).
- Solvers: `kani --help` lists `[possible values: bitwuzla, cadical, cvc5, kissat, minisat, z3, bin=<SAT_SOLVER_BINARY>]`, with CaDiCaL as the default. bitwuzla, cvc5 and z3 are not installed on this machine, and Part 5's notes show that a missing solver turns up as a misleading FAILED.
- `single/d6_comm_u16_1023.rs` is the commutativity harness for `u16` with `any_where(|x| *x <= 1023)` on both inputs, run three ways:

  | Solver | Result |
  |---|---|
  | `--solver kissat` | `VERIFICATION:- SUCCESSFUL` in 170 s (`Solving with External SAT solver`) |
  | `--solver cadical` | no verdict after 240 s |
  | `--solver minisat` | no verdict after 240 s |

  These are single runs. On the smaller `u8` problem all three finish in 2–3 s (`d5_comm_u8_*.out`).

**What the video says:**
- Strategy 1, the cheapest test: cap the loops. If a low cap fails and a high cap is slow, a loop invariant replaces the loop with one arbitrary turn. That is Kani's loop-contract feature, experimental, behind `-Z loop-contracts`. One line on screen, no new code.
- Strategy 2: three solver lanes on the same problem. Kissat finishes in under three minutes. CaDiCaL, the default, and MiniSat are still running at four. "Same question, same Kani: one flag decided whether it finished." Small note: *the SMT solvers (z3, cvc5, bitwuzla) are installed separately.*

*Animation, slide 6-15-1 · Bound the loops* (callback: the gold bracket from 6-12-1)
- The gold bracket returns over a much longer byte strip, too long to fit on screen:
  - set short, it gives a red flag at its edge;
  - set long enough, its time chip runs on with no verdict.
- **The way out:** the strip's boxes fold together into one box, *any turn*, inside a lilac ring, *the invariant*. An orange padlock reads `-Z loop-contracts`. A small caption calls back to the earlier video: *one turn stands in for all*.

*Animation, slide 6-15-2 · Try another solver*
- **Three lanes** run left to right, each starting from the same problem card: *`u16` × `u16`, both ≤ 1023*. The lanes are *kissat*, *CaDiCaL (default)* and *MiniSat*. The time axis along the top runs to four minutes, and a gold wall stands at the four-minute mark.
- The race runs time-lapsed, with a clock chip in rough words:
  - kissat's marker reaches a green flag at *under three minutes*;
  - CaDiCaL's and MiniSat's markers are still mid-lane when they meet the wall, *still running at four*.
- The flag `--solver kissat` lights on the winning lane. Caption: *same question, same Kani: one flag decided whether it finished.*
- A small grey note at the bottom: *z3, cvc5, bitwuzla: installed separately.*

**Terms introduced:** `--solver`, `#[kani::solver]` (restated).

---

### 6.16 Shrink the question: concrete values, smaller collections, partitions *(debugging-slow-proofs.md, strategies 3–5)*

**What the source covers:**
- **Remove sources of nondeterminism.** Replace `kani::any()` with concrete values to isolate the problem. If the proof becomes fast, the symbolic inputs are the issue. Then partition the input, or restrict it to a smaller range if that is acceptable.
- **Reduce collection sizes.** If smaller sizes are acceptable, use `bounded_any::<_, 2>()` rather than `bounded_any::<_, 100>()`.
- **Partition the input space.** Split one slow proof into several harnesses over bounded ranges. The source's example:
  ```rust
  #[kani::proof]
  fn test_multiplication_slow() {
      let x: u64 = kani::any();
      let y: u64 = kani::any();

      // This might be too slow for the solver
      let result = x.saturating_mul(y);
      assert!(result >= x || x == 0);
  }
  ```
  and a version with `kani::any_where(|x| *x <= 100)` on both, "insert harnesses for other ranges". (Automatic partitioning is a tracked request; not shown.)

**Check:**
- **Source error: the example's property is false, so it fails fast instead of running slowly.**
  - `single/d01_mul_slow.rs` (the source's code, verbatim): `VERIFICATION:- FAILED` in 0.02 s.
  - `single/d02_mul_small.rs`, the source's ≤ 100 version: also `FAILED`, 0.03 s. Concrete playback gives `x = 1`, `y = 0`: `saturating_mul` returns 0, which is less than 1. The assertion forgets `y == 0`.
  - With the property corrected to `assert!(y == 0 || result >= x);`, it proves for `u8`, `u16`, `u32` and even `u64` in under 0.2 s (`d1x_mul_ok_*.out`, all `SUCCESSFUL`). `saturating_mul` with this property isn't slow at all.
  - So the video takes the source's strategies and uses commutativity (§6.14) as the slow example.
- Concrete values: `single/d4b_comm_u16_concrete.rs` (`x = 42`, `y = 100`) gives `SUCCESSFUL` in 0.02 s, against no verdict after 200 s for every `u16`.
- Partition: `single/d4_comm_u16_small.rs` (`any_where(|x| *x <= 100)` on both) gives `SUCCESSFUL` in 0.76 s. The ≤ 1023 range takes 170 s with kissat (§6.15), and the full range has no verdict. A partition helps only if every piece is tractable. Say so.
- Collection size: the `f02_max_N` table from §6.14 (2 → 0.27 s, 100 → 101 s).
- **Pause beat 3 answer:** neither slow nor fine. It fails at once, with `x = 1` and `y = 0`. Before you debug a slow proof, make sure the property is true.

**What the video says:**
- The ladder of shrinking, each rung with its time on the commutativity harness:
  - every `u16`: still running;
  - both at most 100: under a second;
  - `x = 42` and `y = 100`: instant.

  "If concrete values are fast, the problem is the size of the question, not the code. Ask a smaller one: a range, or several ranges, each a separate harness."
- The collection rung: `bounded_any::<_, 100>()` at a minute and a half against `bounded_any::<_, 2>()` at a third of a second, for a smaller claim. "Smaller is weaker: say which bound you proved."
- **Pause beat 3:** the multiplication harness that is commonly given as the slow example, `assert!(result >= x || x == 0)` after `x.saturating_mul(y)` over every `u64`. "Is this proof slow?"
- Answer: Kani fails it in a fiftieth of a second. `x = 1`, `y = 0`: one times zero is zero, which is less than one. "Before you debug a slow proof, check it isn't a wrong one." With `y == 0 ||` added, it proves for every `u64` in a fifth of a second.

*Animation, slide 6-16-1 · Shrink the question*
- The input space of the commutativity harness is drawn as a big lilac square, *every `u16` × every `u16`*, with a time chip reading *still running*.
- `shrinkwrap` pulls the square in tight around a small corner, *both ≤ 100*. The time chip changes to *under a second*.
- It shrinks again to a single point, *x = 42, y = 100*, and the time chip changes to *instant*.
- The square then comes back and is cut into a grid of range tiles, each tile a harness of its own:
  - the ≤ 100 tile is green;
  - the ≤ 1023 tile reads *about three minutes*;
  - the far tiles read *?*.

  Caption: *each piece must be tractable.*
- **Collection size:** a `bounded_any` vector of 100 boxes shrinks to 2, and its time chip goes from *a minute and a half* to *a third of a second*. A gold label pins to the harness: *proved for up to 2*. Caption: *smaller is weaker: say which bound you proved.*

*Animation, slide 6-16-2 · Is this proof slow?* (pause beat 3)
- The harness types in, in teal:
  ```rust
  #[kani::proof]
  fn test_multiplication_slow() {
      let x: u64 = kani::any();
      let y: u64 = kani::any();
      let result = x.saturating_mul(y);
      assert!(result >= x || x == 0);
  }
  ```
  A small grey tag reads *often given as a slow-proof example*.
- **Pause:** the question sets in, *Is this proof slow?*, and the countdown ring runs for 4 s, top right. Nothing else moves.

*Animation, slide 6-16-3 · Not slow: wrong*
- The red stamp lands almost at once, with the time chip at *a fiftieth of a second*. As it lands, `invert` flips the whole frame to its negative for a beat and back: the question had it the wrong way round.
- The counterexample is written out as arithmetic: `x = 1`, `y = 0` → `1 × 0 = 0`, and `0 < 1`. The `assert!` line takes a red underline.
- `y == 0 ||` slides into the assertion. Green stamp, time chip *a fifth of a second*, captioned *every `u64`*.
- Caption: *before you debug a slow proof, check it isn't a wrong one.*

**Terms introduced:** partitioning the input space.

---

### 6.17 Last resorts: stubs, and fewer checks *(debugging-slow-proofs.md, strategies 6–7)*

**What the source covers:**
- **Use stubs.** Replace a complex function body with a stub, or with a verified stub (a contract), as a simpler abstraction.
- **Disable unnecessary checks.**
  - If you're after functional correctness rather than safety, you may disable the memory-safety checks (`kani --help` lists the options), at the risk of missing undefined behaviour.
  - Or use `--prove-safety-only` to assume no panic happens and look only for safety violations. Kani's own checks, such as `kani::assert` and contract postconditions, are still checked.

**Check:**
- `kani --help` lists `--no-memory-safety-checks`, `--no-overflow-checks`, `--no-undefined-function-checks`, `--no-unwinding-checks`, `--no-default-checks` and `--prove-safety-only`.
- `single/e01_safety.rs`:
  ```rust
  fn read_at(buf: &[u8; 4], i: usize) -> u8 {
      assert!(i < 8, "index too large");
      unsafe { *buf.as_ptr().add(i) }
  }
  ```
  with a harness passing any buffer and any `i`.
  - Plain `kani` (`e01_safety.out`): `** 3 of 15 failed`. The failures are `"index too large"`, `"Offset result and original pointer must point to the same allocation"` and `"dereference failure: pointer outside object bounds"`.
  - With `--prove-safety-only -Z unstable-options` (`e01_safety_only.out`): `** 2 of 12 failed`. The panic is assumed away; the two memory-safety failures remain.
  - With `--no-memory-safety-checks` (`e01_--no-memory-safety-checks.out`): `** 2 of 9 failed`. The out-of-bounds dereference check is gone, and the panic and the offset check remain.
- **Out of date:** `--prove-safety-only` alone is rejected: `Error: The \`--prove-safety-only\` option is unstable and requires \`-Z unstable-options\` to be used.` The screen shows the flag together with `-Z unstable-options`.
- Stubs: no new run. Part 5 covers stubbing and contracts. Here it is one line: *a stub is trusted, not checked; a verified stub (a contract) is checked separately.*

**What the video says:**
- Stubs: the expensive function slides out and a small stand-in slides in. "If the slow part is a function you've checked elsewhere, or can vouch for, put a stand-in in its place. A verified stub, a contract, is the safer kind."
- Fewer checks: `read_at` and its three failures. With `--prove-safety-only` (plus `-Z unstable-options`), the panic drops out and the two memory errors stay. With `--no-memory-safety-checks`, the out-of-bounds read drops out. "Every check you turn off is a bug Kani promises not to look for. Use it to focus, never to get a green stamp."

*Animation, slide 6-17-1 · Use a stand-in*
- The harness sits at the top of a call tree that fans out below it. One subtree, under `expensive_fn` (*for example*), is large and dense, and a counter beside the tree reads its size in nodes.
- That subtree collapses up into a single leaf, shown two ways in turn:
  - an orange, padlocked leaf, *stub: you vouch for it*;
  - a lilac contract card with a teal tick, *verified stub: checked separately*.
- The node counter drops each time. Caption: *the safer kind has a receipt.*

*Animation, slide 6-17-2 · Fewer checks*
- `read_at` and its harness are on screen. Three red failure markers sit on its lines: *index too large*, *offset out of the allocation*, *pointer outside object bounds*. The count reads `** 3 of 15 failed`.
- `--prove-safety-only -Z unstable-options` types into the command. The panic's marker, and the checks that go with it, drain to grey under `saturation`. They stay on screen as grey ghosts, still visible, no longer looked at. The count reads `2 of 12`.
- Reset. `--no-memory-safety-checks` types in. This time the out-of-bounds marker drains to grey, and the count reads `2 of 9`.
- Caption, over the grey ghosts: *every check you turn off is a bug Kani promises not to look for.*

**Terms introduced:** `--prove-safety-only`, `--no-memory-safety-checks` (named).

---

### 6.18 Outro

**What the source covers:** a summary of the section. The source's closing list of worked examples is a list of links (a Rust standard library CVE, part of Firecracker, a `Rectangle` example); it is not shown as links (no pointers to documentation or the blog).

**Check:** none.

**What the video says:**
- Recap in three lines:
  - *which tool:* fuzz and property-test first; Kani for exhaustive, bounded proof;
  - *where:* follow your tests, to untrusted input, `unsafe` and simple ideas with complex code; start with any input, a call and no assertions; check coverage; start loops at one;
  - *when it's slow:* bound loops, try solvers, shrink the question, stub, and check the property first.
- One line: Kani has been applied this way to code in the Rust standard library and in the Firecracker virtual machine monitor.
- One-line answer: **Start where your tests already are, let every input in, and when the solver stalls, ask it a smaller question.**
- Card: Model-Checked Rust · video 6.

*Animation, slide 6-18-1 · Outro* (callback: the codebase map from 6-1-3 and 6-7-1)
- The codebase map returns with its three pins. As each recap line is read, a route is drawn on the map:
  - *which tool:* a small three-rung ladder at the map's edge, top rung lit;
  - *where:* the route runs from the test-dot cluster to the parser's red-outlined tile, passing three stops: *any input · coverage · unwind 1*;
  - *when it's slow:* at the route's end, a lilac square shrinks once into a smaller one.
- One plain line sets below: *used this way on the Rust standard library and the Firecracker virtual machine monitor.*
- The answer line sets in white over the map, and then the card: Model-Checked Rust · video 6.

**Terms introduced:** none.

---

## Part 7. Developer documentation: how Kani is built, tested, measured and kept sound *[docs `dev-documentation.md`, `conventions.md`, `cbmc-hacks.md`, `rustc-hacks.md`, `stable-mir.md`, `cheat-sheets.md`, `testing.md`, `regression-testing.md`, `performance-comparisons.md`, `benchcomp-cli.md`, `benchcomp-conf.md`, `benchcomp-parse.md`, `profiling.md`; not in the printed PDF]*

**Video:** "Who Checks the Checker" *(working title)* — video 7 · 15:36 · 32 slides · pause beats: 3
- §7.1: a harness whose only obstacle is one `asm!("nop")` that Kani can't model. Will it verify?
- §7.9: the generated C tests `Option<bool>` by asking whether its byte is 2. Why 2?
- §7.12: the loop gets its own bound of 12 through `--unwindset`. What does Kani report now?

**Source.** This part covers the fifth section, Developer documentation, which follows Application. It has thirteen short pages, 1,272 lines of Markdown in all. The longest are `rustc-hacks.md` (250 lines, mostly editor setup) and `regression-testing.md` (214). The printed PDF has only the first three sections, so the text was read from `source/docs/`, at model-checking/kani commit 02261a0 (2026-11-30). The section says plainly that it is written for people who work on Kani, not for its users, and that its commands and configurations may stop working without notice. The video says so too.

**Check setup.**
- The Kani repository was fetched at the same commit, so the scripts, test files and configuration on screen are the real ones and not the docs' paraphrases. It is the full SHA `02261a064d757bbaa5dd10e51f35d26d957131c3`, in scratchpad `kani/repo/kani`.
- Everything a user can run was run with the installed Kani 0.68.0 (CBMC 6.11.0), in `/private/tmp/claude-502/s/466989949776/scratchpad/kani/check/part7/`:
  - copies of three of Kani's own tests: `asm_reach.rs`, `asm_unreach.rs` and `assert_eq.rs`;
  - the loop example, `loops.rs`;
  - `fixme_lib.rs`;
  - a 14-line `dbg/t.rs` used for every "see what Kani sees" flag.
- Each run is recorded in its `.out`, capped with `../part6/bin/to`.
- Commands that need a Kani source checkout and its own build were not run, and the video labels them *from Kani's repository*. That covers `cargo build-dev`, `kani-regression.sh`, `compiletest`, `benchcomp`, samply and a custom `rustc`. Their scripts and configuration files were read at the commit instead.

**Where the source and the tool disagree.** The video follows the tool.
1. `--cbmc-args` and `--gen-c` now need `-Z unstable-options`. Without it, Kani 0.68 stops with "The `--cbmc-args` option is unstable and requires `-Z unstable-options` to be used."
2. `--show-loops` on the source's loop example lists one loop label, not three. The label's hash differs too: it is mangled and changes between builds, as the source warns.
3. `KANI_LOG=...=trace` gives no trace lines on a release build. Kani prints a hint that "`kani_compiler::kani_middle=trace` would enable the TRACE level", and tells you to remove the `max_level_debug` feature. Debug-level lines still come out (148 of them for the small file), and that is the level the video uses.
4. The docs' `cd docs; ./build-docs.sh` is now `scripts/build-docs.sh`.
5. The docs' Python unit tests "test the CBMC JSON parser". At this commit the CBMC output parser is Rust, `kani-driver/src/cbmc_output_parser.rs`, and the Python unit tests in `tools/benchcomp/test/` test benchcomp.
6. The docs' example `benchcomp` config uses a `dump_graph` visualization. No visualizer of that name exists at this commit; the visualizers are `run_command`, `error_on_regression`, `dump_yaml` and `dump_markdown_results_table`. The video shows only those.
7. Profiling output is named `driver-<date>.json.gz`, not `driver.json.gz` (`scripts/cargo-kani`).
8. `kani-fixme` is no longer a separate set of files. At this commit `tests/kani-fixme` is a symlink to `tests/kani`, which is consistent with the docs' description: the same files, run in reverse.
9. `KANI_REACH_DEBUG` produced no `.dot` file on the release build, as the docs say it won't ("only work on debug builds").

**The spine.** The earlier videos are about using Kani. This one opens the box. A verifier is a program too, so how do the people who build it keep it honest? It moves in four steps.
1. **The rule.** Kani must never say "no error" when there is one. Anything it can't model becomes a loud failure, never a silent guess. The cold open runs one of Kani's own regression tests to show it.
2. **Seeing what Kani sees.** One 14-line harness is followed through every stage Kani can show: the files it keeps, the MIR it compiles, the C it hands to CBMC, the type layout, the logs, and CBMC's own options, down to a bound for a single loop.
3. **Keeping it honest.**
   - One script runs before every merge: formatting, unit tests and fifteen suite runs.
   - Tests come in kinds: verify, expected output, UI, whole packages, borrowed code, scripts.
   - "Fixme" tests are bugs written down as tests that are expected to fail.
4. **Keeping it fast, and keeping up with the compiler.**
   - benchcomp compares versions and fails the build on a slowdown, with thresholds tuned to solver noise.
   - samply shows where Kani's own time goes.
   - Kani sits on top of `rustc` and is moving to its stable interface, StableMIR.

**Recurring example.** The `dbg/t.rs` harness is invented for the video and labelled *for example* on screen. It has a function `first(o: Option<bool>) -> bool`, which matches on `Some(b) => b`, `None => false`, and a harness that checks `first(o)` implies `o.is_some()`. Every flag in the middle part runs on it. The cold open's harness, the loop example and the `assert_eq!` test are Kani's own files, shown as they are.

**Standalone and tone.**
- The video says "Kani's developers" or "people working on Kani", never "the developer documentation" as a pointer.
- The repository is named once, as "Kani's source repository on GitHub". No people, issue numbers or project history appear. Links that end in an issue number are cut to `…/issues/…`.
- Every tool that needs `-Z` or a source checkout carries the orange padlock and the note *may change without notice*.

**Animation (added 2026-12-10).** Written for Remotion, like Part 6. Each section is one to three slides, 32 in all, and each slide's animation sits directly under its beat as *Animation, slide 7-x-y · …*.
- **One animation per slide,** and each shows what the narration is on. No device is used twice in this video. None of Part 6's devices returns: the card deal, the ladder, the input squares, the byte strip, the codebase map, the race lanes, the call tree. Nor does any of Parts 1–5's signature devices: the unwind dial, the cut coil. Devices from other series were checked too: no turnstile, chute, tripwire, pegboard or nested frames. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it is talked about, and nothing moves during a countdown.
- **Recurring elements** (deliberate):
  - from the series (§11 of this outline): the role colours and the code panel's gutter bars, the CBMC machine and its verdict stamps, gold for bounds, and the countdown ring;
  - **the padlock legend**, this video's own. Three keys on a ring stand for three kinds of tool: a green open padlock (*works on an installed Kani*), an orange padlock (*needs `-Z unstable-options`*) and a slate padlock (*needs Kani's source*). After 7-3-1 the legend docks top-right, and each command on screen wears the matching small padlock;
  - **the pipeline strip** from 7-7-1: four stations, `kani` → Kani's compiler → CBMC → report. It stays as a thin breadcrumb along the top through 7-12-2, with the station being shown lit;
  - **the `t.rs` panel**, the example harness, always at the same place on the left (7-7-1 to 7-10-1);
  - two named callbacks: **the blurred `asm!` block** (7-1-1, then 7-5-2 and 7-15-1) and **the back of the stamp** (7-1-3, then 7-21-1).
- **Heavy effects,** each used once and for one meaning, all from the least-used end of the ledger (three earlier uses each) and none shared with Part 6:
  - `blur` (7-1-1: the assembly Kani can't see into);
  - `bevelAlpha` (7-6-1: the copyright notice pressed into every file);
  - `pixelDissolve` (7-7-1: the temporary files Kani normally deletes);
  - `tvSignalOff` (7-11-1: Kani's output parser crashing, the video's one fault beat);
  - `whiteNoise` (7-16-2: the solver's timing noise);
  - `vignette` (7-17-1: "focus on subtree only" in a flamegraph);
  - `longShadows` (7-18-1: Kani in the shadow of the compiler it is built on);
  - `noiseDisplacement` (7-19-1: the compiler's internal API shifting with every nightly).
- Invented material (`t.rs`, the 16 × 16 value grid, the flamegraph's bars) carries *for example* on screen. Kani's own files show their real paths.

**Storyboard (2026-12-10).** Built as a Remotion project in `part7/video`, on the Part 6 kit. The narration is in `src/script.mjs`, one scene per slide (S0001–S0502). Its written forms go through `src/spoken.mjs` for the voice (MIR, rustc, YAML, benchcomp, KANI_LOG, CBMC; Kani as "Kah-nee"). The stills and narration are in `part7/storyboard/index.html`: 32 scenes in six parts (Cold open, The rule, See what Kani sees, Keeping it honest, Fast and current, Close), 183 stills, 17:13 estimated from the script with no audio yet. The real `--debug` lines shown in 7-10-2 are sampled from `dbg/debug.out` into `src/debuglines.json`. Where the storyboard differs from the animation text below:
- **7-11-1:** `tvSignalOff` blends the crashed terminal into a no-signal test pattern rather than collapsing it to a line, and dims it under the label *no signal: Kani crashed, no report*.
- **7-18-1:** the Kani block stands beside the compiler, not on top of it, joined by a dashed *uses its crates* link, so that the compiler's long shadow can fall across it.
- **7-11-2:** the rolled hash lands on `6JP7pnlEvdt`, labelled *another build (for example)*.
- **7-9-1:** the C is cut, with empty `;` lines and blank lines removed, and the panel title says so.
- **Labelled *for example*:**
  - the false-negative code card in 7-4-1;
  - the flag-line file and `config.yml` in 7-14-3;
  - the flamegraph in 7-17-1.
- **7-13-1:** the `cargo clean` / `cargo build-dev` cheat-sheet line isn't on screen, because the narration doesn't say it.
- **Shortened beats:**
  - 7-13-1's main-line commit dots are fixed;
  - the nightly date in 7-19-1 ticks forward and lands on the pinned `2026-11-23`.

**Video (2026-12-10).** `part7/out/who-checks-the-checker.mp4`, 15:36, 1920×1080. It was voiced by Clyde on eleven_v4: 13,130 characters, plus 498 to redo S0003 and S0405, where Kani first came out as "Kané" and "Kane".
- **Speech-to-text check:** after the redo, only spelling differences against the script (Kani heard as "carney" or "connie", the solver and tool names joined or split).
- **Captions:** they now map the voice's spellings back to written forms (Kani, CBMC, MIR, rustc, YAML). The same fix was applied to Part 6's captions.
- **Full-size frame check:** three fixes before the final render: the licence plates' text overflowing in 7-6-1, the TODO thread crossing its file path, and the long shadow hiding the Kani block in 7-18-1.
- It plays from `part7/deck/` and is in the viewer as Part 7. The storyboard was rebuilt from the voiced timing.

---

### 7.1 Cold open *(conventions.md, "Verification errors"; tests/expected/report/unsupported/)*

**What the source covers:**
- When Kani can't model an instruction or a local construct, it does not fail to compile. It puts an assertion failure in its place, through `codegen_unimplemented()`, which blocks execution whenever that construct is reached.
- A crate still verifies, as long as no harness can reach the construct.
- If a harness can reach it, verification fails, and every check except the failed ones is marked `UNDETERMINED`.

**Check:** `asm_reach.rs` is Kani's own regression test `tests/expected/report/unsupported/reachable/test.rs`, copied unchanged. It ran on 0.68.0 (`asm_reach.out`):
- Compile time: `warning: Found the following unsupported constructs: - TerminatorKind::InlineAsm (1)`, then `Verification will fail if one or more of these constructs is reachable.`
- Check 1, `unsupp.unsupported_construct.1`: `FAILURE`, "TerminatorKind::InlineAsm is not currently supported by Kani. Please post your example at …/issues/…".
- Check 2, `assertion failed: x == 0`: `UNDETERMINED`.
- Summary: `** 1 of 2 failed (1 undetermined)`, then `VERIFICATION:- FAILED`, then `** WARNING: A Rust construct that is not currently supported by Kani was found to be reachable. Check the results for more details.`
- The test's own `expected` file lists exactly these lines, so 0.68 matches the repository.
- The `#![feature(asm)]` line produces two unrelated warnings, "stable since 1.59.0" and "unused variable". They are cut from the screen.

**What the video says:**
- A tiny harness on screen:
  ```rust
  fn unsupp(x: &mut u8) {
      unsafe {
          std::arch::asm!("nop");
      }
  }

  #[kani::proof]
  fn main() {
      let mut x = 0;
      unsupp(&mut x);
      assert!(x == 0);
  }
  ```
  `nop` does nothing, and nothing touches `x`. The assertion is plainly true.
- But Kani can't see inside assembly. **Pause beat 1:** "Kani can't model that one line. What does it report: SUCCESSFUL, FAILED, or something else?" (countdown)
- Reveal: `VERIFICATION:- FAILED`. The unsupported construct is the one failure. The assertion everyone can see is true is marked `UNDETERMINED`: not proved, not refuted. Then the closing warning line.
- "Kani would rather tell you it doesn't know than tell you something false. Today: how the people who build Kani keep it that way."
- Title card: **Who Checks the Checker** · Model-Checked Rust · video 7.

*Animation, slide 7-1-1 · A harness Kani can't see into*
- The code panel types in line by line, with gutter bars: blue for `fn unsupp`, teal for the harness.
- As the narration reaches "Kani can't see inside assembly", the three lines of the `unsafe { asm!("nop"); }` block go soft under `blur`. Every other line stays sharp. A small slate tag clips to the blurred block: *opaque to Kani*.
- `assert!(x == 0);` gets a thin white underline, *plainly true*. Nothing else moves.

*Animation, slide 7-1-2 · Pause beat 1, then the answer*
- The countdown ring runs in the top-right corner. Nothing moves while it runs. The panel stays exactly as 7-1-1 left it, under the question *Kani can't model one line. SUCCESSFUL, FAILED, or something else?*
- Reveal: the report prints line by line in a terminal to the right.
  - Check 1 lands with a red ✗: *unsupported construct*.
  - Check 2 lands amber with a "?": `UNDETERMINED`, on `assertion failed: x == 0`.
- A dotted slate thread then draws from the "?" back to the blurred block. The red `VERIFICATION:- FAILED` stamp lands, and the `** WARNING …` line slides in under it as a full-width banner.

*Animation, slide 7-1-3 · Title*
- The FAILED stamp lifts off the terminal and turns over in 3D, one slow half-turn. Its back is a plain report card with three empty boxes: *tested · measured · sound*.
- The card settles at the left, and the title sets beside it: **Who Checks the Checker** · Model-Checked Rust · video 7. The card is kept for 7-21-1.

**Terms introduced:** unsupported construct (restated), UNDETERMINED (restated).

---

### 7.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new. This frame restates the Kani basics the video relies on, so it stands alone.

**Check:** every snippet comes from files run here: `dbg/t.rs` (`plain.out`), `loops.rs` (`unw_base.out`) and `assert_eq.rs` (`assert_eq.out`).

**What the video says:** one frame, four tiles.
1. *A harness:* `#[kani::proof]`, inputs from `kani::any()`, and Kani checks it for every input at once.
2. *Results per check:* `SUCCESS`, `FAILURE`, `UNREACHABLE` and `UNDETERMINED`, then the stamp, `VERIFICATION:- SUCCESSFUL` or `FAILED`.
3. *Loops are unrolled:* `#[kani::unwind(N)]` caps the unrolling, and an *unwinding assertion* fails if N wasn't enough.
4. *Under the hood:* Kani compiles the harness and everything it calls, then hands the result to a model checker, CBMC, which asks a SAT solver.

*Animation, slide 7-2-1 · What to carry in*
- One real harness, `check_initialize_prefix` from Kani's loop example, sits in the centre. Four clear acetate sheets slide over it from the right, one per tile, and each sheet marks one layer of the same code:
  1. *A harness:* a teal bracket around `#[kani::proof]`.
  2. *Every input:* lilac on `kani::any()` and gold on `kani::assume(length <= LIMIT)`.
  3. *Loops are unrolled:* gold on `#[kani::unwind(1)]`, with the note *too low → the unwinding assertion fails*.
  4. *Under the hood:* a small CBMC machine prints the four status chips beside the panel.
- Each sheet's label stays in its corner. When the fourth is down, nothing moves.

**Terms introduced:** none new.

---

### 7.3 Kani's own workbench *(dev-documentation.md)*

**What the source covers:**
- Kani is open source and open to outside contributions. The easiest contribution is to report an issue you hit while using it.
- The developer material covers coding conventions, command cheat sheets, working with CBMC, working with `rustc`, testing, the move to StableMIR, and profiling.
- A note: it is meant for Kani developers, not users. The project is under heavy development, and commands or configurations may stop working without notice, so users shouldn't rely on them.

**Check:** the drift list above shows the warning is real. Four commands or files described in the docs had already moved or changed at the commit read.

**What the video says:**
- Kani is open source. "The cheapest way to help is to report a problem you hit."
- This video tours the workbench that Kani's own developers use. Some of it helps anyone who uses Kani, like seeing what Kani compiled or giving one loop its own bound. All of it is for people working on Kani, and it can change without notice.
- On screen: a padlock key for the video:
  - *works on an installed Kani*;
  - *needs `-Z unstable-options`*;
  - *needs Kani's source*.

*Animation, slide 7-3-1 · Kani's own workbench*
- A plain bench line runs across the lower third. Four small icons set along it as the narration names what's coming:
  - an eye (*see what Kani sees*);
  - a test tube (*tests*);
  - a stopwatch (*speed*);
  - a compiler gear (*built on `rustc`*).
- A speech bubble, *report a problem: the cheapest help there is*, pops once over the bench and fades.
- **The padlock legend:** a key ring drops in, holding three keys, and each key turns in its own padlock as it is read:
  - green, which springs open: *works on an installed Kani*;
  - orange: *needs `-Z unstable-options`*;
  - slate: *needs Kani's source*.
- The ring shrinks and docks in the top-right corner, where it stays as the legend. The last line sets: *all of it can change without notice*.

**Terms introduced:** none.

---

### 7.4 One rule above the rest: no false negatives *(conventions.md, "Code for soundness")*

**What the source covers:**
- Kani exists to give assurance that critical Rust code is free of certain classes of security and correctness problems, so the tool must be *sound*.
- For the errors Kani can check, it must never report "no error" when there is one: no *false negatives*.
- So development leans toward correctness. Any incorrect modelling that could make the analysis unsound, and that can't be fixed soon, must be mitigated.

**Check:** none (a principle). §7.5 shows its three forms.

**What the video says:**
- A 2 × 2 grid: the code has a bug or doesn't, and Kani says FAILED or SUCCESSFUL.
  - *False positive:* Kani reports a problem that isn't one. It's annoying, but you go and look.
  - *False negative:* Kani says SUCCESSFUL on buggy code. That is the one a verifier must never produce, because nobody goes and looks.
- "Sound means: for the problems Kani checks, SUCCESSFUL is never a lie. Everything else in Kani's own house rules bends around that."

*Animation, slide 7-4-1 · No false negatives*
- A 2 × 2 grid draws on. Its columns are *the code has a bug* and *the code is fine*; its rows are *Kani says FAILED* and *Kani says SUCCESSFUL*. Each cell fills as it is named.
  - *False positive* (fine, but FAILED) turns amber, and a small eye icon reads *you go and look*.
  - *False negative* (bug, but SUCCESSFUL) shows a code card with a green SUCCESSFUL stamp on it. As the narration says "nobody goes and looks", the stamp turns translucent, and the red bug underneath shows through.
- The other three cells dim to 30%. The line sets: *for what Kani checks, SUCCESSFUL is never a lie.*

**Terms introduced:** sound, false negative, false positive.

---

### 7.5 Three ways to fail safely *(conventions.md, "Compilation errors", "Internal compiler errors", "Verification errors")*

**What the source covers:**
- **Compilation errors:** a construct Kani can't handle at all gets a clear, user-friendly error. For example, Kani can't handle the unwind panic strategy, so it fails compilation for a crate that uses it. Messages follow `rustc`'s diagnostic style guide, through the compiler's own error utilities, or the driver's `util` module.
- **Internal compiler errors:** developers are encouraged to check their assumptions inside the compiler with `assert!()` or `unreachable!()`, with a meaningful message. A crash is a worse experience than a result, but better than a wrong answer.
- **Verification errors:** when a construct that has no global effect can't be modelled, `codegen_unimplemented()` puts a failing assertion in its place. Code that never reaches it still verifies. Code that does reach it fails, with the other checks `UNDETERMINED`.

**Check:**
- The two compile-time refusals are quoted from `kani-compiler/src/codegen_cprover_gotoc/compiler_interface.rs` at the commit (lines 657–665):
  - "Kani requires overflow checks in order to provide a sound analysis."
  - "Kani can only handle abort panic strategy (-C panic=abort)."
- The compiler holds 438 `assert!(` / `unreachable!(` calls (a grep count, given on screen as "hundreds").
- The doc comment on `codegen_unimplemented_stmt` (`codegen/assert.rs`) says the same two things: "Fail verification in a machine-detectable manner if reachable" and "Warn about unsupported features at compile-time".
- `asm_unreach.rs` is Kani's test `report/unsupported/unreachable`. It puts the `asm!` call behind `if x + y == 6`, where `x = 0` and `y = 5`, a branch that can never run. On 0.68 (`asm_unreach.out`):
  - the compile-time warning still lists `InlineAsm (1)`;
  - all checks report `SUCCESS`, including the unsupported-construct check, and the result is `VERIFICATION:- SUCCESSFUL`.

**What the video says:**
- Three doors, from earliest to latest:
  1. *Refuse to compile:* the two real messages above. Kani turns overflow checks on and needs `panic=abort`. Without them, a result could be wrong, so it won't give one.
  2. *Stop with an internal error:* Kani's compiler is full of `assert!` and `unreachable!` lines guarding its own assumptions. "If an assumption breaks, Kani crashes with a message rather than carry on with a wrong model."
  3. *Fail the verification, only where it matters:* the cold open's harness again, then its twin with the `asm!` behind a branch that can't run. Same warning at compile time, but now `VERIFICATION:- SUCCESSFUL`. "An unsupported line costs you nothing until a harness can reach it."
- One line under all three: *if Kani can't be right, it says so*.

*Animation, slide 7-5-1 · Refuse, or stop*
- A horizontal path runs from *compile* to *verify*, with three door frames along it. This slide opens the first two.
- **Door 1, refuse to compile:** two refusal slips push out of a slot in the first door, one after the other, each with its real text:
  - "Kani requires overflow checks in order to provide a sound analysis."
  - "Kani can only handle abort panic strategy (-C panic=abort)."
- **Door 2, stop with an internal error:** a small fuse box opens in the second door. One fuse is labelled *an assumption*: `assert!(…)` / `unreachable!(…)`. Current flows through it as a line of moving dots. A dot of the wrong shape arrives, the fuse blows with one bright flick, the circuit opens, and a message tag drops from it: *a crash with a message, not a wrong model*. A counter under the box reads *hundreds of these in Kani's compiler*.

*Animation, slide 7-5-2 · Fail, only where it matters* (callback: the blurred `asm!` block)
- **Door 3** opens onto two panels side by side: the cold open's harness, with its blurred block, and its twin.
- In the twin, `if x + y == 6` evaluates in place: `0 + 5 == 6` becomes `false`. The path from the `if` into the blurred block is hatched in gold and labelled *never runs*.
- One compile-time warning card, *Found the following unsupported constructs: InlineAsm (1)*, drops between the two and splits into two copies, one landing on each panel: the same warning for both.
- Then the stamps: red FAILED on the left, green SUCCESSFUL on the right. The line *if Kani can't be right, it says so* sets across all three doors.

**Terms introduced:** internal compiler error (ICE).

---

### 7.6 House rules *(conventions.md, "Formatting", "Exceptions", "Copyright notice", "Create detailed issues for TODO tasks", "Performant but readable")*

**What the source covers:**
- **Formatting is automated,** and CI checks it on every pull request:
  - `rustfmt` for Rust, configured by `rustfmt.toml`;
  - `clippy`, being enabled, with some lints still disabled;
  - `clang-format` for C and `autopep8` for Python.
- **Exceptions are local:** use an `#[allow]` on the code, never a crate-wide switch.
- **Every source file starts with a copyright and licence notice.** Changes to another project's file keep its header and add a "Modifications Copyright" line. An automated check enforces this, with an exclude list.
- **A TODO comment is fine,** if it doesn't hurt users or correctness and it links to an issue that describes the task.
- **Performant but readable:**
  - don't trade code quality for a small gain;
  - sort match arms, enum variants and struct fields alphabetically;
  - prefer concise, meaningful names, exhaustive matches, and declarative code over imperative.

**Check:**
- At the commit:
  - `rustfmt.toml` sets edition 2024, `style_edition = "2024"` and `use_small_heuristics = "Max"`.
  - `.cargo/config.toml` disables `clippy::expect_fun_call`, `or_fun_call` and `new_without_default` on purpose, and `needless-borrow` and `bool-to-int-with-if` as "new lints that we are not compliant yet".
  - `scripts/ci/copyright-exclude` lists `.json`, `.md`, `.png`, `Cargo.lock` and others.
- Every Kani file read for this part begins with the two-line notice.
- Real TODO: `kani-compiler/src/kani_middle/attributes.rs`, line 1276: `// TODO: Argument validation should be done as part of the kani_macros crate`, followed by a line with an issue link. The link is shown cut to `…/issues/…`.

**What the video says:**
- One frame, four cards:
  1. *Formatting is a machine's job:* `rustfmt`, `clippy`, `clang-format` and `autopep8`, all checked in CI.
  2. *Exceptions stay local:* an `#[allow(…)]` on one item, not the whole crate.
  3. *Every file says whose it is:* the two-line notice, `// Copyright Kani Contributors` and `// SPDX-License-Identifier: Apache-2.0 OR MIT`.
  4. *A TODO points at an issue:* the real comment above.
- One line for the style rule: *fast, but not at the price of reading it*. Sort alphabetically, match exhaustively, and say what, not how.

*Animation, slide 7-6-1 · House rules*
- Four cards, set one at a time in a row:
  1. *Formatting is a machine's job:* a ragged block of Rust snaps to clean alignment in one beat. The four tool names sit beneath it.
  2. *Exceptions stay local:* an `#[allow(…)]` sticker presses onto one function. A crate-wide switch beside it greys out and takes an X.
  3. *Every file says whose it is:* a stack of three file tabs. The two-line notice is pressed into each tab's header as a raised metal plate, with `bevelAlpha` giving it the bevel, as if stamped into every file.
  4. *A TODO points at an issue:* the real comment from `attributes.rs`, with an elastic thread running from its end to a small tag reading `…/issues/…`.
- The style line sets under all four: *fast, but not at the price of reading it.*

**Terms introduced:** none.

---

### 7.7 What Kani keeps *(cheat-sheets.md "Debug"; rustc-hacks.md "Inspecting the MIR")*

**What the source covers:**
- `--keep-temps` keeps the CBMC symbol table and the GOTO program that Kani would otherwise delete.
- Kani's compiler runs a *reachability analysis*: starting from each harness, it collects every function the harness can reach, including those from dependencies and `std`, and compiles only those.

**Check:**
- `dbg/t.rs`:
  ```rust
  fn first(o: Option<bool>) -> bool {
      match o {
          Some(b) => b,
          None => false,
      }
  }

  #[kani::proof]
  fn check_first() {
      let o: Option<bool> = kani::any();
      if first(o) {
          assert!(o.is_some());
      }
  }
  ```
  The plain run gives `VERIFICATION:- SUCCESSFUL` (`plain.out`).
- `kani t.rs --keep-temps` (`keep.out`) left these files beside `t.rs`:
  - `libt.rlib` and `t.kani-metadata.json`;
  - for the harness: `….out`, the GOTO binary (36 KB); `….symtab.out`; `….pretty_name_map.json`; and `….type_map.json`.

  The harness files are named by the mangled harness name, `t__RNvCsc7KNWHoKrPE_1t11check_first`.

**What the video says:**
- The example harness, labelled *for example*: `first` and the harness, a few lines each.
- Kani's pipeline as a row of stations, with each station's real file under it from `--keep-temps`:
  1. `kani` starts the run;
  2. Kani's compiler, built on `rustc`, compiles only what the harness can reach, and writes `….symtab.out` and the GOTO program (`….out`);
  3. CBMC reads the GOTO program and asks the solver;
  4. Kani reads CBMC's answer back and prints the report.
- "Normally all of that is deleted. `--keep-temps` keeps it, and the next three flags let you read it."

*Animation, slide 7-7-1 · What Kani keeps*
- The `t.rs` panel sets on the left, labelled *for example*. It stays there through 7-10-1.
- **The pipeline strip** draws across the right: four stations joined by arrows, `kani` → Kani's compiler (built on `rustc`) → CBMC → report. Under each station its real files appear as small file chips:
  - `….symtab.out` and `….out` (the GOTO program, 36 KB) under the compiler;
  - the kept JSON maps beside them.
- "Normally all of that is deleted": the file chips break up and vanish under `pixelDissolve`.
- "`--keep-temps` keeps it": the flag types into the command above the strip, the chips build back up pixel by pixel in reverse, and a small teal pin fixes them in place.
- The strip then shrinks to the top edge as the breadcrumb, with the compiler station lit.

**Terms introduced:** GOTO program, reachability analysis, `--keep-temps`.

---

### 7.8 What Kani compiles: the MIR *(rustc-hacks.md "Inspecting the MIR"; cheat-sheets.md)*

**What the source covers:**
- Setting `RUSTFLAGS=--emit=mir` shows the MIR that goes into code generation. Of the files written, the one to read ends in `kani.mir`.
- It holds the entire MIR collected by the reachability analysis, including functions from dependencies and `std`. A function body that is specialised several times is dumped once per specialisation, even when the body doesn't change.

**Check:** `RUSTFLAGS=--emit=mir kani t.rs` (`dbg/mir/mir.out`) wrote `t.mir` (102 lines) and `t__…check_first.symtab.kani.mir` (220 lines).
- The `.kani.mir` file holds 12 functions. Two are the user's, `t::first` and `t::check_first`. The rest are Kani's: `kani::any::<Option<bool>>`, `<bool as kani::Arbitrary>::any`, `kani::assume`, `kani::any_raw::<u8>` and others, plus `Option::<bool>::is_some` from `core`.
- `first` in MIR (lines 100–128):
  - `bb0`: `_2 = discriminant(_1); switchInt(move _2) -> [0: bb2, 1: bb3, otherwise: bb1];`
  - `bb1`: `unreachable;`
  - `bb2`: `_0 = false;`
  - `bb3`: `_3 = ((_1 as variant#1).0: bool); _0 = _3;`
  - `bb4`: `return;`

**What the video says:**
- `RUSTFLAGS=--emit=mir kani t.rs`, then open the file ending `kani.mir`.
- *MIR* is the Rust compiler's own simplified form of a function: basic blocks, each ending in a jump. Kani translates MIR, not Rust source.
- `first` in MIR, side by side with its Rust. The `match` becomes `discriminant`, then `switchInt` with three exits: `None` (0), `Some` (1), and an `otherwise` that is `unreachable`.
- The function list: a 14-line file becomes 220 lines of MIR. "That's the reachability analysis at work: `kani::any`, `assume` and `is_some` from the standard library all come along, because the harness can reach them. Nothing it can't reach is compiled."

*Animation, slide 7-8-1 · What Kani compiles: the MIR*
- `first` in Rust sits beside `first` in MIR. Thin connector lines draw from the `match` to `discriminant(_1)` and `switchInt`. Three arrows leave `switchInt`:
  - `0` to `bb2`, `_0 = false`;
  - `1` to `bb3`, the `Some` field;
  - `otherwise` to `bb1`, `unreachable`, which is greyed.
- **Reachability:** the whole `.kani.mir` file appears as a tall, thin minimap on the right edge. Its line count counts up from 14 to 220. Bands in the minimap take role colours: the user's two functions blue, Kani's `any`, `assume` and `any_raw` teal, and `Option::is_some` from `core` slate. The twelve function names list beside their bands.
- The line sets: *only what the harness can reach is compiled.*

**Terms introduced:** MIR, basic block.

---

### 7.9 The same function in C *(cheat-sheets.md "Debug"; cbmc-hacks.md)*

**What the source covers:** `--gen-c` writes the GOTO program back out as C-like code (`.c`) that a person can read.

**Check:** `kani t.rs -Z unstable-options --gen-c` (`dbg/genc.out`) printed "Generated C code written to …check_first.c" and "Demangled GotoC code written to …check_first.demangled.c" (13 KB and 11 KB). `first` in the demangled file (lines 283–324):
  ```c
  _Bool first(struct std::option::Option<bool> o)
  {
    ...
    var_2 = *((unsigned char *)&o) - 2 == 0 ? 0 + 0 : 1;
    switch(var_2)
    {
      case 0:
        goto bb2;
      case 1:
        break;
      default:
      ...
        /* unreachable code */
        assert(0);
        __CPROVER_assume(0);
    }

  bb3:
    ;
    b = o.Some.0;
    var_0 = b;
    goto bb4;

  bb2:
    ;
    var_0 = 0;
    ...
  ```
- In the harness, the user's assertion appears as `/* [KANI_CHECK_ID_…] assertion failed: o.is_some() */ assert(var_4 != 0);`, followed by `__CPROVER_assume(var_4 != 0);`.
- Without `-Z unstable-options`, 0.68 refuses: "The `--gen-c` option is unstable and requires `-Z unstable-options` to be used."

**What the video says:**
- `kani t.rs -Z unstable-options --gen-c` (padlock: *needs `-Z unstable-options`*). Two files come out, and the one to read is `….demangled.c`.
- `first` in that C. The MIR's blocks are still there, `bb2`, `bb3` and `bb4`. The `unreachable` block has become `assert(0)`, so if Kani were wrong about it being unreachable, it would be a failed check, not a silent assumption.
- One line stands out: `*((unsigned char *)&o) - 2 == 0`. The discriminant is read as one byte, and the value is `None` exactly when that byte is 2.
- **Pause beat 2:** "`Option<bool>` is `None` when its byte is 2. Why 2?" (countdown)
- Reveal in §7.10.

*Animation, slide 7-9-1 · The same function in C*
- The orange padlock lights on the command: `-Z unstable-options --gen-c`. Two file chips come out, and the `.demangled.c` one opens.
- **Label migration:** the MIR block labels from 7-8-1, `bb2`, `bb3` and `bb4`, lift off and fly to their places in the C, keeping their colours. So the blocks are visibly the same ones.
- `unreachable` flies too, and on landing turns into `assert(0);` with a red outline: *if Kani were wrong about this, it would be a failed check*.
- A slow push-in to the line `*((unsigned char *)&o) - 2 == 0`, and a gold ring draws around the `2`.

*Animation, slide 7-9-2 · Pause beat 2*
- The push-in holds, with the gold ring on the `2`. The question sets: *`Option<bool>` is `None` when its byte is 2. Why 2?*
- The countdown ring runs. Nothing moves.

**Terms introduced:** `--gen-c`.

---

### 7.10 Layouts and logs *(rustc-hacks.md "Debugging type layout", "Enable rustc logs"; cheat-sheets.md "Debug")*

**What the source covers:**
- **Type layout:** pass `-Zprint-type-sizes` to the compiler, through `RUSTFLAGS`, to print the layout it computes. The docs' example output for `Option<bool>` is 1 byte with alignment 1. `Some` is 1 byte with field `.0` 1 byte, and `None` is 0 bytes.
- **Logs:**
  - `kani --debug file.rs` turns on debug logging;
  - `KANI_LOG` gives finer control over source and verbosity, for example `KANI_LOG="kani_compiler::kani_middle=trace"`;
  - `RUSTC_LOG` controls the Rust compiler's own logs, but its debug and trace levels need a custom `rustc` build.
- **The reachability graph:** with `KANI_REACH_DEBUG` set, Kani writes a DOT graph of the reachability traversal, filtered to paths that end at functions whose names contain its value. This only works on debug builds.

**Check:**
- `RUSTFLAGS=-Zprint-type-sizes kani t.rs` (`dbg/ts/ts.out`) printed four lines, identical to the docs:
  ```
  print-type-size type: `std::option::Option<bool>`: 1 bytes, alignment: 1 bytes
  print-type-size     variant `Some`: 1 bytes
  print-type-size         field `.0`: 1 bytes
  print-type-size     variant `None`: 0 bytes
  ```
- `kani t.rs --debug` (`dbg/debug.out`) gave 1,017 lines, 578 of them `DEBUG`. The first one is `DEBUG kani_driver::project: build compile krate="t" input="t.rs" …`.
- `KANI_LOG="kani_compiler::kani_middle=trace"` (`dbg/log.out`) printed the hint that trace needs the `max_level_debug` feature removed, plus the debug-level lines. One of them is `DEBUG kani_compiler::kani_middle::provide run_mir_passes, def_id=DefId(0:4 ~ t[8d3a]::first)`. The video uses `=debug`, which was run too (`dbg/log_debug.out`): 144 `DEBUG kani_compiler::kani_middle…` lines, no hint, `VERIFICATION:- SUCCESSFUL`.
- `KANI_REACH_DEBUG= kani t.rs` wrote no `.dot` file on the installed release build.

**What the video says:**
- `RUSTFLAGS=-Zprint-type-sizes kani t.rs`, and the four real lines.
- Pause answered: `Option<bool>` is one byte, the same size as a `bool`, and `None` takes no bytes of its own. A `bool` only ever holds 0 or 1, so the compiler stores `None` in a value a `bool` can't have, 2. That's why the C tests for 2. "You can't know that from the Rust, but Kani has to: it models the bytes."
- Logs, in one tile:
  - `kani --debug` is the broad switch;
  - `KANI_LOG="kani_compiler::kani_middle=debug"` narrows it to one module, with one real line shown;
  - "the finer trace level, and the reachability graph from `KANI_REACH_DEBUG`, need a debug build of Kani itself" (padlock: *needs Kani's source*).

*Animation, slide 7-10-1 · One byte, 256 values*
- The four real `print-type-size` lines type in at the top right.
- Beneath them, a 16 × 16 grid of small cells draws on: every value one byte can hold, 0 to 255, labelled *for example: one byte*.
  - On "a `bool` only ever holds 0 or 1", cells 0 and 1 light blue (`false`, `true`).
  - On "`None` takes no bytes of its own", a lilac `None` token drops into cell 2 and sits there.
  - The other 253 cells stay grey.
- A thin line links cell 2 to the gold-ringed `2` in a small inset of the C line from 7-9-1. Pause answered.

*Animation, slide 7-10-2 · Logs*
- **`kani --debug`:** log lines stream upward fast in a terminal, with a line counter running to 1,017 at the side.
- **`KANI_LOG="kani_compiler::kani_middle=debug"`:** lines that don't match collapse like an accordion into hairlines. The matching lines close up into a short stack, and one real line holds still, in full: `DEBUG kani_compiler::kani_middle::provide run_mir_passes, … first`.
- **A third tile** with the slate padlock: *trace level · the reachability graph (`KANI_REACH_DEBUG`)*, *need a debug build of Kani*. Its tiny greyed graph sketch never lights.

**Terms introduced:** type layout, niche (said once as "a value the type can't have", the name shown small).

---

### 7.11 Talking to CBMC directly *(cbmc-hacks.md "CBMC arguments")*

**What the source covers:**
- Kani accepts common CBMC options as its own, such as `--default-unwind <n>`. For anything else there is `--cbmc-args`.
- `--cbmc-args` switches modes: every argument after it goes to CBMC, so all of Kani's own arguments must come first. The form is `cargo kani [<kani-args>]* --cbmc-args [<cbmc-args>]*`.
- If CBMC won't print a verification result for the options given, add Kani's `--output-format old` to turn off Kani's processing of CBMC's output.

**Check:**
- `kani loops.rs --output-format old --cbmc-args --show-loops` on 0.68: refused, "The `--cbmc-args` option is unstable and requires `-Z unstable-options` to be used."
- `kani loops.rs -Z unstable-options --output-format old --cbmc-args --show-loops` (`show_loops.out`) printed:
  ```
  Loop _RNvCskxCDb1bS9oT_5loops17initialize_prefix.0:
    file loops.rs line 11 column 5 function initialize_prefix
  ```
  It then ended with `Complete - 1 successfully verified harnesses, 0 failures, 1 total.`, although nothing was verified.
- The same command without `--output-format old` (`show_loops_new.out`) made Kani panic at `kani-driver/src/cbmc_output_parser.rs:477:21`: `called Result::unwrap() on an Err value: Error("data did not match any variant of untagged enum ParserItem" …)`.
- `loops.rs` is the source's own loop example (`docs/src/tutorial/loops-unwinding/src/lib.rs`), unchanged:
  - `initialize_prefix(length, buffer)` returns early if `length > buffer.len()`, then runs `for i in 0..=length { buffer[i] = 0; }`;
  - the harness has `#[kani::unwind(1)] // deliberately too low`, a buffer of 10 bytes, and `kani::assume(length <= LIMIT)`.

**What the video says:**
- The command line split at `--cbmc-args`: Kani's arguments on the left in teal, CBMC's on the right in slate. "Everything after the switch goes to CBMC. Kani's own arguments go before it." In 0.68 the switch itself needs `-Z unstable-options` (padlock).
- Why `--output-format old` matters: shown side by side, the same `--show-loops` command with and without it. Without it, Kani tries to read a verification result that isn't there and crashes. With it, CBMC's own text comes straight through. Kani still prints "1 successfully verified harnesses" afterwards, so the video adds a small note: *ignore the summary, nothing was verified*.
- What `--show-loops` gives: one loop, and its label. The function name is mangled, followed by `.0`, the loop's index. "That label is how you talk to CBMC about one loop. It's built from a mangled name, so it changes between builds: copy it fresh each time."

*Animation, slide 7-11-1 · Talking to CBMC directly* (heavy effect: the fault beat)
- The command sits as one long bar. At `--cbmc-args` it snaps in two:
  - the left half, Kani's arguments, slides to a teal Kani box;
  - the right half slides into the slate CBMC machine.
  The orange padlock lights on `-Z unstable-options`.
- Two terminals below run the same `--show-loops` command.
  - **Without `--output-format old`,** the left terminal starts printing CBMC's preamble. Then Kani's parser fails, and the terminal collapses to a bright line and a dot under `tvSignalOff`. The panic text sets as a caption under the dark screen: `called Result::unwrap() on an Err value … ParserItem`.
  - **With `--output-format old`,** CBMC's own lines come straight through on the right, ending in the loop label.

*Animation, slide 7-11-2 · A label for one loop*
- The label `_RNvCskxCDb1bS9oT_5loops17initialize_prefix.0` sits large, and braces draw under its parts:
  - *mangled function name*, with the readable part `initialize_prefix` lit inside it;
  - `.0`, *loop index 0*.
- On "it changes between builds", the hash characters `CskxCDb1bS9oT` roll like a slot reel and land on different characters. The tag *copy it fresh each time* pins under it.
- Kani's closing summary line, `1 successfully verified harnesses`, prints under the label, takes a thin strike-through, and gets the note *ignore this: nothing was verified*.

**Terms introduced:** `--cbmc-args`, `--output-format old`, loop label.

---

### 7.12 One bound per loop *(cbmc-hacks.md "Individual loop bounds")*

**What the source covers:**
- `--default-unwind <n>` sets the bound for every loop in a harness. Using the highest bound everywhere is safe, but the solver may take longer, because every loop is unrolled that far.
- To bound loops one at a time, get their labels with `--show-loops`, then pass CBMC `--unwindset label_1:bound_1,label_2:bound_2,…`.
- The labels come from mangled function names and an index, so they are likely to change between versions. The method is "highly unstable".

**Check:**
- `kani loops.rs` as written (`unw_base.out`) fails, with `Failed Checks: unwinding assertion loop 0`: the `unwind(1)` is too low, as its comment says.
- `kani loops.rs -Z unstable-options --cbmc-args --unwindset _RNvCskxCDb1bS9oT_5loops17initialize_prefix.0:12` (`unwset_12.out`):
  - the unwinding assertion now holds;
  - `** 1 of 52 failed`, with `Failed Checks: index out of bounds: the length is less than or equal to the given index`;
  - `VERIFICATION:- FAILED`, in about 0.2 s.
- `:11` gives the same result (`unwset_11.out`).
- The failure is a real bug in the example: `0..=length` writes `buffer[length]`, so `length = 10` on a 10-byte buffer is out of bounds. The CBMC bound overrides the harness's own `#[kani::unwind(1)]` for that loop.

**What the video says:**
- `loops.rs` on screen: the function, and the harness with `#[kani::unwind(1)] // deliberately too low`. Run as is, it gives `unwinding assertion loop 0`: FAILURE. One turn isn't enough.
- One loop, one bound: `-Z unstable-options --cbmc-args --unwindset <label>:12`.
- **Pause beat 3:** "The loop now has twelve turns, more than it can ever take. What does Kani report?" (countdown)
- Reveal: still `VERIFICATION:- FAILED`, but for a different reason: `index out of bounds`. With the bound out of the way, Kani reaches the real bug. `0..=length` includes `length`, so a length of 10 writes `buffer[10]`.
- "Per-loop bounds matter when one loop needs to be deep and the rest don't: only that loop pays. But the label is a mangled name, so this is a tool for a debugging session, not something to put in a build script."

*Animation, slide 7-12-1 · One bound per loop*
- The `loops.rs` panel: `initialize_prefix` above and the harness below, with `#[kani::unwind(1)] // deliberately too low` in gold.
- Run as is, a single red row prints: `unwinding assertion loop 0`: FAILURE.
- The `--unwindset <label>:12` flag types into the command. A gold paper clip slides onto the `for i in 0..=length` line, and only that line, carrying the tag `:12`. The rest of the code is untouched.

*Animation, slide 7-12-2 · Pause beat 3, then the real bug*
- The question sets: *twelve turns, more than the loop can ever take. What does Kani report?* The countdown ring runs, and nothing moves.
- Reveal: still a red FAILED, but the failed row now reads `index out of bounds`.
- Beside it, a row of ten cells, the buffer, labelled `buffer: [u8; 10]`. With `length = 10`, an index marker steps along from 0 to 9, ticking each cell. At 10 it steps past the end onto a red dashed ghost cell, `buffer[10]`.
- In the code, the `=` of `..=` flashes gold once.

**Terms introduced:** `--unwindset`, `--default-unwind` (restated).

---

### 7.13 One script before every merge *(testing.md; regression-testing.md opening; cheat-sheets.md "Build", "Test")*

**What the source covers:**
- Kani is tested for two reasons:
  1. to catch *regressions*, features that worked and stopped working after a change, by running a broad set of working tests before any change is committed;
  2. to collect *metrics*, quantitative measures of the software.
- `./scripts/kani-regression.sh` runs it all: the Kani test suites, Rust unit tests, Python unit tests and script-based tests. It runs on every pull request that is opened, updated or merged, so it's worth running locally first.
- From the cheat sheet:
  - build with `cargo build-dev`, after a `cargo clean` if `rustc` panics with "failed to lookup `SourceFile` in new context";
  - delete the regression caches under `build/<target>/tests/`;
  - run one suite with `cargo run -p compiletest -- --suite kani --mode kani`.

**Check:**
- `scripts/kani-regression.sh` at the commit (130 lines) runs, in order:
  1. a CBMC and kissat version check;
  2. the format check, `kani-fmt.sh --check`;
  3. `cargo build-dev`;
  4. unit tests for `cprover_bindings`, `kani-compiler`, `kani-driver`, `kani_metadata`, `compiletest` and `kani-cov`, plus the `kani` library with concrete playback and the macros;
  5. a `TESTS` list of 15 suite/mode pairs, each run through `compiletest` with a per-test timeout, `KANI_REGRESSION_TEST_TIMEOUT`, which defaults to 2400 s;
  6. Firecracker codegen, a `--manifest-path` check and a workspace build that must have no warnings.
- `cargo build-dev` is an alias in `.cargo/config.toml`: `run --target-dir target/tools -p build-kani -- build-dev`.
- Kani was not built or tested here.

**What the video says:**
- Two reasons, two words: *regressions* (it worked, a change broke it) and *metrics* (measure it, so you can tell).
- One script runs before every change lands: `./scripts/kani-regression.sh`, with its real stages as a short pipeline:
  - formatting;
  - build;
  - unit tests;
  - fifteen test-suite runs, each test with a time limit;
  - a codegen check on Firecracker, a real-world virtual machine monitor.
- The 40-minute per-test cap gets one sentence: it is there so that a test that never finishes shows up as a failure with output, rather than a stuck build.
- The cheat-sheet line to remember is `cargo clean` before `cargo build-dev` when the compiler panics about a `SourceFile`.
- Padlock: *needs Kani's source*.

*Animation, slide 7-13-1 · One script before every merge*
- A small git graph: the `main` line runs across the screen, and a pull-request branch curves toward it. Where they would meet sits a lock cylinder drawn in cross-section, with six pin stacks:
  - *format*;
  - *build*;
  - *unit tests*;
  - *15 suite runs*, which counts up 1 to 15 as it rises;
  - *Firecracker codegen*;
  - *workspace, no warnings*.
- As each stage is named, its pin rises to the shear line.
- When all six line up, the cylinder turns, and the branch joins `main`.
- Beside the suites pin, a small hourglass: *each test: 40 minutes at most, so a hang shows up as a failure*. The slate padlock sits on the script name. The cheat-sheet line, `cargo clean` then `cargo build-dev`, sets at the bottom.

**Terms introduced:** regression, regression testing, `compiletest`.

---

### 7.14 Which suite a test belongs in *(regression-testing.md "Kani testing suites", "Testing stages", "Testing options")*

**What the source covers:**
- Most tests are single Rust files run as `kani file.rs <options>`. Kani extends `compiletest`, the Rust compiler's test framework, to run them, which gives it parallel runs for free.
- The suites:
  - `kani` passes if verification succeeds;
  - `firecracker`, `prusti` and `smack` work the same way, on code taken from those projects;
  - `kani-fixme` runs the ignored tests;
  - `expected` also requires every line of a `*.expected` file to appear in the output;
  - `ui` is like `expected`, but for warnings and other user-facing output;
  - `cargo-kani` runs whole packages, with arguments in `Cargo.toml` and an expected file per harness;
  - `cargo-ui` is the package version of `ui`;
  - `script-based-pre` runs scripts and checks their output and exit codes.
- The rule of thumb:
  - only codegen and verification success matter, as for a pattern that used to crash: `kani` or `cargo-kani`;
  - user-facing output: `ui` or `cargo-ui`;
  - a specific check passing or failing: `expected`.
- Single-file tests run in three stages:
  1. `check`: is it valid Rust?
  2. `codegen`: can Kani generate GOTO-C?
  3. `verify`: CBMC's result.

  A failure names the stage, as in `error: test failed: expected check success, got failure`. The older `// kani-<stage>-fail` header still works, but `expected` tests are preferred because they say which failure is expected.
- Options for one test go in a top-of-file comment, `// kani-flags: <options>`, for example `// kani-flags: --default-unwind 4`. Package tests put them in `Cargo.toml`.
- Exec mode, in `script-based-pre`: a directory with a `config.yml` naming `script`, an optional `expected` and an optional `exit_code` (0 if not given). The docs' example script echoes a line and exits 1.
- Rust unit tests cover `cprover_bindings`, `kani-compiler` and `cargo-kani`. Python unit tests cover the CBMC JSON parser (out of date, see the drift list).

**Check:**
- `assert_eq.rs` is Kani's test `tests/expected/assert-eq/main.rs`:
  ```rust
  #[kani::proof]
  fn main() {
      let x = 1;
      let y = 2;
      assert_eq!(x + 1, y);
      assert_eq!(x, y); //Expected failure
      assert_ne!(x, y);
  }
  ```
  Its `expected` file lists `SUCCESS` for `x + 1 == y`, `FAILURE` for `x == y` and `UNREACHABLE` for `x != y`. On 0.68 (`assert_eq.out`), those are Checks 2–4 exactly: Check 1 is overflow (`SUCCESS`), then `** 1 of 4 failed (1 unreachable)` and `VERIFICATION:- FAILED`. So a test that *fails verification* is a passing `expected` test.
- `tests/` at the commit holds 20 suite folders. The largest are `expected` (1,255 files), `kani` (696), `script-based-pre` (509) and `ui` (350).
- 147 files in `tests/kani` carry a `// kani-flags:` line. The most common is `-Z stubbing` (35 files), then `-Zfunction-contracts` (15).

**What the video says:**
- A shelf of suites, with each label from the real `TESTS` list. Two questions sort a new test onto the shelf:
  - *Do you only care that it compiles and verifies?* Then `kani`, or `cargo-kani` for a package.
  - *Do you care what it prints?* Then `expected` for check results, and `ui` for warnings and messages.
- The `assert_eq!` test and its `expected` file side by side. Each expected line lights as the real 0.68 output matches it. "This test passes because verification fails, in exactly the way the file says."
- Three stages a test can fail at, `check`, `codegen` and `verify`, as three gates. A failing test names its gate.
- `// kani-flags:` at the top of a test file is how a test asks for options. The most common one in Kani's own suite is `-Z stubbing`.
- One tile for script tests: a `config.yml` with `script`, `expected` and `exit_code`, for checks no single Rust file can express.

*Animation, slide 7-14-1 · Which suite a test belongs in*
- A test card with two punch positions in its top edge: *only compile & verify?* and *check what it prints?*
- The column of suite names from the real `TESTS` list sets on the right, each with a thin bar for its file count. `expected` is longest at 1,255 files, then `kani` at 696.
- Three example cards are punched, one at a time, and fed into a reader slot. Each lights its suite name as it passes:
  - punched at the first position: `kani`;
  - punched at the second, for check results: `expected`;
  - punched at the second, for warnings: `ui`.

*Animation, slide 7-14-2 · A test that passes because verification fails*
- The `assert_eq!` test on the left, its `expected` file in the middle, and the real 0.68 output on the right.
- Each expected line draws a connector to its match in the output, and both ends light: `SUCCESS`, then `FAILURE`, then `UNREACHABLE`.
- The output's red `VERIFICATION:- FAILED` stamp lands. Beside it, a green badge pops: *test passes*.

*Animation, slide 7-14-3 · Stages, flags and scripts*
- A file folder with three tabs, *check*, *codegen* and *verify*. A failing test's folder slides in with its *check* tab red, and the real message prints: `expected check success, got failure`.
- The top line of a test file, `// kani-flags: -Z stubbing`, lights. A small bar chart grows up from it: the most common flags across Kani's own tests, 35, then 15, then 9.
- A last card for script tests: `config.yml`, with three keys, `script`, `expected` and `exit_code`, which tick on one by one.

**Terms introduced:** test suite, `.expected` file, `kani-flags`, exec mode.

---

### 7.15 Fixme: a bug, written down as a test *(regression-testing.md "Fixme tests")*

**What the source covers:**
- A test whose name contains `fixme` or `ignore` is one Kani doesn't support yet: it returns the wrong verification result.
- The `kani-fixme` suite runs only those tests, from the `kani` folder, and *expects them to fail*. A fixme test passes when it fails.
- Contributions of fixme tests that show a bug or an unsupported feature are welcome. Ideally they comment on the expected result, the actual result and the related issues.
- When a change makes a fixme test pass, rename it so its name no longer says `fixme` or `ignore`.

**Check:**
- At the commit, `tests/kani-fixme` is a symlink to `tests/kani`. 23 files there have `fixme` or `ignore` in their name.
- Among them is `tests/kani/Asm/main_fixme.rs`, the same unsupported `asm!("nop")` as the cold open, in a fixme test.
- `tests/kani/Unwind-Attribute/fixme_lib.rs`:
  - it says "Added to fix me because there are no tests for the annotations themselves";
  - its `main` harness asserts `1 == 2`;
  - run on 0.68 (`fixme_plain.out`), both harnesses fail: `Complete - 0 successfully verified harnesses, 2 failures, 2 total.`

  It isn't shown, because its comment is about missing tests and not a clean example.

**What the video says:**
- A test with `fixme` in its name is a known wrong answer, kept on purpose. The `kani-fixme` suite runs those and expects them to fail.
- Callback: the cold open's `asm!("nop")` has a fixme test of its own, `Asm/main_fixme.rs`, shown with its file name.
- "When someone teaches Kani to handle it, the test starts passing, the suite turns red, and the fix is to rename the file. A bug report you can run, which tells you when it's fixed."
- One line for viewers: "If you find something Kani gets wrong, a small fixme test is one of the most useful things you can send."

*Animation, slide 7-15-1 · Fixme: a bug, written down as a test* (callback: the blurred `asm!` block)
- The file tab `Asm/main_fixme.rs` opens on the same blurred `asm!("nop")` block from the cold open.
- A two-line key sets for the `kani-fixme` suite: *FAILED → ✓ · SUCCESSFUL → ✗*. The suite expects the wrong answer.
- **Time-lapse:** a label reads *someday: Kani learns to model this*. The blur clears from the block, the run turns green SUCCESSFUL, and the `kani-fixme` suite badge turns red.
- A text cursor walks into the file name and deletes `_fixme`, and the badge returns to green.
- The viewer line sets: *a small fixme test is one of the most useful things you can send.*

**Terms introduced:** fixme test.

---

### 7.16 Is Kani getting slower? benchcomp *(performance-comparisons.md; benchcomp-cli.md; benchcomp-conf.md; benchcomp-parse.md)*

**What the source covers:**
- `benchcomp`, in Kani's repository, runs several *variants* of a command on one or more benchmark suites, parses each suite's results, and emits visualizations or acts on them.
- Example uses:
  - compare the current and previous Kani, and exit 1 on a regression;
  - graph performance across historical versions;
  - compare SAT solvers, flags or environment variables.
- Features:
  - copies each suite into a fresh directory per variant, so build leftovers can't skew timings;
  - parses different kinds of suite into one format;
  - driven by one config file you can share or check in;
  - extensible with your own parsers and visualizations;
  - caches runs, so `benchcomp visualize` can redraw without re-running.
- Quick start: `git worktree add new HEAD`, then `git worktree add old $(git describe --tags --abbrev=0)`, then `benchcomp --config tools/benchcomp/configs/perf-regression.yaml`. The CI config exits 1 if `success`, `solver_runtime`, `number_vccs` or similar regress, and prints a Markdown table for GitHub's CI summary.
- The pipeline is `run`, then `collate`, then `visualize`, each also a subcommand:
  - each suite × variant runs and is parsed to its own YAML;
  - collate merges them into `result.yaml`;
  - visualize draws graphs, writes Markdown or fails on regression.
- A **variant** is a command line, a directory and an environment (with `${var}` expansion).
- **Filters** are external commands that get the results as JSON on stdin and return YAML.
- **Parsers** are built in (`module: kani_perf`), or any executable (`command: ./my-cool-parser.sh`) that prints YAML with a `metrics` and a `benchmarks` section, run once per variant. To contribute one, give it a `main(working_directory)` returning the dict and put it in `tools/benchcomp/benchcomp/parsers`.

**Check:**
- `tools/benchcomp/configs/perf-regression.yaml` at the commit:
  - two variants, `kani_new` and `kani_old`, in the directories `new` and `old`, each running `scripts/kani-perf.sh` with `RUST_TEST_THREADS: "1"`;
  - one suite, `kani_perf`, using the `kani_perf` parser;
  - visualizations: `dump_yaml`, then `dump_markdown_results_table` with diff columns for `number_vccs` and `number_program_steps`, bold when they change by more than 10%, and % change for the runtimes, bold above 50%, then `error_on_regression`.
- Its `solver_runtime` rule has a comment with real measurements. Over seven runs, benchmarks whose formulas were identical had old→new solver-time ratios from 0.41× to 2.41×, and one harness ranged from 38.8 s to 116.0 s. So a slowdown only counts above 4× when the VCC count, step count and solver instance size are unchanged, and above 1.5× otherwise. A harness that newly needs 10 s or more of solver time also counts.
- `tests/perf` holds suites such as `btreeset`, `hashset`, `s2n-quic`, `smol_str`, `string` and `vec`.
- benchcomp was not run here.

**What the video says:**
- The question: "Did this change make Kani slower?" A timing compared once is noise, so Kani has a tool for it, `benchcomp` (padlock: *needs Kani's source*).
- Its three steps as a pipeline:
  1. *run* each suite under each variant, in a fresh copy;
  2. *collate* everything into one `result.yaml`;
  3. *visualize*: a table, or exit code 1 on a regression.
- A variant is three things: a command, a directory and an environment. The real CI config's two variants are `kani_old` (the last release, checked out with `git worktree`) and `kani_new` (the change).
- The real threshold, as one striking fact: on identical formulas, the solver's time still swung from 0.41× to 2.41×. So the CI rule only calls a slowdown real past 4× when the formula didn't change, and past 1.5× when it did. "Measuring a solver means measuring its noise first."
- One tile: a parser is any program that prints YAML, `metrics` then `benchmarks`, so a team can compare its own harnesses across Kani versions or solvers the same way.

*Animation, slide 7-16-1 · Is Kani getting slower? benchcomp*
- The slate padlock is on `benchcomp`.
- **The variants:** a repository trunk splits into two worktree folders: `old` (the last release tag) and `new` (HEAD). Each folder is labelled with its three parts: command, directory, environment.
- **Run:** each folder runs `scripts/kani-perf.sh` and produces a YAML sheet.
- **Collate:** the two sheets slide together into one, `result.yaml`.
- **Visualize:** the merged sheet feeds three outputs, set left to right with their real names: `dump_yaml`, `dump_markdown_results_table` and `error_on_regression`. The last one ends in the exit code `1`.

*Animation, slide 7-16-2 · Measure the noise first*
- A horizontal axis of old→new solver-time ratio, with a mark at 1×.
- A bar for "the same formula, run again" sits on it and jitters under `whiteNoise`. The grain swells and settles, and the bar's end swings across a shaded band from 0.41× to 2.41×.
- Two threshold lines then draw: gold *1.5× — the formula changed* and red *4× — the formula didn't*. One example bar at 3× settles under the 4× line, labelled *same formula: not called a slowdown*.
- A last tile: a parser is any program that prints YAML. Two keys, `metrics:` and `benchmarks:`, type in.

**Terms introduced:** benchmark suite, variant, regression threshold.

---

### 7.17 Where Kani's time goes: profiling *(profiling.md)*

**What the source covers:**
- Kani is profiled with `samply`, which samples the stack periodically to build flamegraphs.
- Steps:
  1. Install samply.
  2. Build Kani with `cargo build-dev --profile profiling`: release optimisations, with debug info kept.
  3. Put that Kani on your `PATH` and run `FLAMEGRAPH=[OPTION] cargo kani` in a crate. `driver` profiles the whole driver run; `compiler` profiles each call to Kani's compiler. The two are recorded separately because samply usually can't follow the driver's subprocess.
- The default rate is 8000 Hz, set in `session.rs` for the compiler and in the `cargo-kani` script for the driver.
- Run `cargo clean` just before profiling the compiler, or some of the workspace won't be recompiled.
- Output goes to `flamegraphs/`: one driver file and one `compiler-{crate}.json.gz` per crate. `samply load` opens it in a local viewer. The `kani-compiler` process is usually at the bottom of the thread list. "Focus on subtree only" zooms in on one function.

**Check:**
- At the commit:
  - `Cargo.toml` has `[profile.profiling]`: `inherits = "release"`, `debug = true`, `strip = "none"`, `lto = "off"`;
  - `scripts/cargo-kani` sets `FLAMEGRAPH_SAMPLING_RATE=8000`, and with `FLAMEGRAPH=driver` runs `samply record … -o flamegraphs/driver-<date>.json.gz --save-only`;
  - `kani-driver/src/session.rs` reads the `FLAMEGRAPH` variable.
- samply was not run here.

**What the video says:**
- benchcomp says *whether* Kani got slower, and a profiler says *where*.
- Recipe in four lines (padlock: *needs Kani's source*):
  1. build with the `profiling` profile (release speed, debug symbols kept);
  2. `cargo clean`;
  3. `FLAMEGRAPH=compiler cargo kani` (or `=driver`);
  4. `samply load flamegraphs/….json.gz`.
- A flamegraph explained in one sentence: each bar is a function, its width is the share of time, and the functions it calls sit on top of it. "Focus on subtree only" zooms in on one bar.
- Why two settings: the driver starts the compiler as a separate process, and the profiler can't follow it across, so each is measured on its own.

*Animation, slide 7-17-1 · Where Kani's time goes: profiling*
- The slate padlock is on the four-line recipe, which sets at the left.
- A flamegraph builds from the bottom on the right, labelled *for example*. Sample dots, *8000 a second*, land on the stacks, and each bar widens as its dots arrive. Callers sit at the bottom and callees on top.
- "Focus on subtree only": `vignette` darkens everything outside one subtree, and that subtree then widens to fill the frame.
- **Why two settings:** two process lanes, *driver* and *compiler*, with a dotted spawn arrow between them. A small probe icon travels along the driver lane and stops at the process boundary, unable to cross.

**Terms introduced:** profiler, flamegraph, sampling rate.

---

### 7.18 Built on the Rust compiler *(rustc-hacks.md)*

**What the source covers:**
- Kani is built on `rustc`. Its crates aren't on crates.io and need bootstrapping, so they aren't declared in Kani's `Cargo.toml`.
- **Editor support:**
  - **VS Code:** set `rust-analyzer.rustc.source` to `"discover"`, and the workspace symbol search scope to include dependencies. Mark the crates that use `rustc` with `[package.metadata.rust-analyzer] rustc_private=true`, and install `rustc-dev` with `rustup`.
  - **Debugging in VS Code:** use the CodeLLDB extension, with a snippet at the start of `main` that asks VS Code to attach to the current process. Nightly pretty-printing is poor; the docs' note dates from June 2022.
  - **RustRover / CLion:** add optional path dependencies on the `rustc` crates, plus a feature that enables them, and toggle it in the IDE. Roll this back before opening a PR.
  - **Emacs:** lsp-mode, rust-mode and rust-analyzer, with `lsp-rust-analyzer-rustc-source` pointing at the matching `rustc`'s `Cargo.toml`. Optional flycheck, company and clippy. TRAMP remote use is unstable.
- **A custom `rustc`,** for verbose logs, a debug build to step through, or testing changes:
  1. start from the commit matching the workspace's `rustc --version`;
  2. clone and build stage 2 (`./configure …; ./x.py build -i --stage 2`);
  3. `rustup toolchain link custom-toolchain build/<target>/stage2`, and copy the tools into it;
  4. `rustup override set custom-toolchain`, then `cargo clean` and `cargo build-dev`.

**Check:**
- `rust-toolchain.toml` at the commit pins `channel = "nightly-2026-11-23"` with `rustc-dev` among its components.
- `kani-dependencies` pins CBMC 6.11.0, kissat 4.0.1 and z3 5.3.3 (macOS).
- The installed 0.68.0's generated C refers to `nightly-2026-08-21` in a library path (`dbg/…demangled.c`). Each release pins its own nightly.
- Nothing here was run.

**What the video says:**
- Kani is a plug-in to the Rust compiler, not a separate parser. It uses the compiler's own crates, which aren't published on crates.io, so Kani pins one exact nightly toolchain (the real line from `rust-toolchain.toml`).
- What that costs a developer, as three short tiles:
  - *your editor needs telling:* rust-analyzer has to be pointed at the compiler's source (`rustc.source = "discover"`, `rustc_private = true`);
  - *a debugger has to attach:* a few lines at the top of `main` ask the editor to attach to the running Kani;
  - *you may need your own compiler:* build `rustc` stage 2 at the same commit, link it as a toolchain, and override it for the Kani workspace.
- Padlock: *needs Kani's source*. Editor config text is not shown line by line.

*Animation, slide 7-18-1 · Built on the Rust compiler*
- A wide, heavy slab, *the Rust compiler's crates (not on crates.io)*, with a small teal Kani block standing on top of it.
- As the narration says Kani pins one exact nightly, `longShadows` throws the slab's long shadow across the Kani block. A tag types on: `channel = "nightly-2026-11-23"`.
- Three tiles rise from below, one at a time:
  - *your editor needs telling:* `rustc.source = "discover"`, `rustc_private = true`;
  - *a debugger has to attach:* a small "attach" arrow from an editor window to a running Kani;
  - *you may need your own compiler:* stage 2 → `rustup toolchain link` → `rustup override`.
- The slate padlock is on all three.

**Terms introduced:** `rustc_private`, toolchain pin, stage 2 build.

---

### 7.19 StableMIR: a stable door into the compiler *(stable-mir.md)*

**What the source covers:**
- Kani works with the Rust compiler team on *StableMIR*, a stable API for third-party tools. Kani already uses the new APIs, though they aren't stable yet.
- They live in the compiler crate `rustc_public`, kept close to the internal interfaces but cleaner:
  1. the compiler context (`TyCtxt`) is hidden, cached thread-locally, so StableMIR code must run inside a `run` call;
  2. `DefId` is split into specific types, such as `FnDef` and `StaticDef`;
  3. methods move from `TyCtxt` onto types: `TyCtxt.instance_mir` becomes `Instance::body`;
  4. `Instance::body` comes already instantiated (monomorphised), with types resolved and constants evaluated.
- **Performance:** `Ty` is just an identifier, and `TyKind` is built on demand by `Ty::kind` and not cached, so callers should cache it themselves. The first experiments showed a small penalty, with no effect on overall compile time.
- **Bridging:** `rustc_internal::internal()` and `rustc_internal::stable()` convert both ways. They are in `rustc_public_bridge`, are not planned for stabilisation, and may be incomplete. Don't call anything else in that crate except `run`.
- **Read-only:** use StableMIR to get information, not to create or modify items; that may cause an internal compiler error.
- **Naming:**
  - when names clash, add `Stable` or `Internal`;
  - a migrated module defaults to stable names, and an unmigrated one adds `Stable` to stable items;
  - for example, `codegen_ty(&mut self, Ty)` and `codegen_ty_stable(&mut self, TyStable)`.

**Check:**
- At the commit:
  - `codegen_ty` is in `codegen/typ.rs` (line 585);
  - `codegen_ty_stable` is in `codegen/ty_stable.rs` (line 24);
  - of the compiler's 81 source files (`kani-compiler/src`), 62 have a `use rustc_public::` line and 48 a `use rustc_middle::` line;
  - `rustc_internal::internal`/`stable` appear 243 times.
- Nothing was run.

**What the video says:**
- The problem: Kani reads the compiler's internal data structures, and those change with every nightly. That's why Kani pins a nightly, and why moving it forward is work.
- StableMIR is a public, stable interface to the same information, built with the compiler team. Kani has been moving onto it, and at the commit read both interfaces live side by side.
- Three differences, as before/after pairs:
  - `tcx.instance_mir(…)` becomes `instance.body()`, so methods live on the thing they describe;
  - one `DefId` for everything becomes `FnDef`, `StaticDef` and the rest, so the type says what it is;
  - `Ty` is an ID and `TyKind` is fetched on demand: "cheap to pass around; ask for details only when you need them, and keep them".
- Bridging: `internal()` and `stable()` convert either way, and StableMIR is read-only.
- Naming, with the real pair: `codegen_ty` and `codegen_ty_stable`.

*Animation, slide 7-19-1 · StableMIR: a stable door into the compiler*
- The compiler is drawn as a wall with two doors.
  - The left door, *internal API*, has a surface that wavers under `noiseDisplacement`. A nightly date above it ticks forward, and on each tick the shapes of its labels shift.
  - The right door, *StableMIR (`rustc_public`)*, stays perfectly still.
- Kani's wires run from the Kani block to both doors. Two counters set on the wires: *62 files* on the stable door and *48* on the internal one: *both, side by side*.

*Animation, slide 7-19-2 · What changes*
- Three before/after rows. In each, the left expression slides right and morphs character by character into its counterpart:
  - `tcx.instance_mir(…)` becomes `instance.body()`;
  - one `DefId` splits into three type tokens: `FnDef`, `StaticDef`, …;
  - a small `Ty` token, an ID, unfolds into a `TyKind` card on demand. The card drops into a cache box marked *keep it*.
- A two-way arrow, `internal()` ⇄ `stable()`, links the two doors. A pencil icon beside StableMIR greys out: *read-only*.
- `codegen_ty` and `codegen_ty_stable` align one above the other, with the suffix `_stable` lit.

**Terms introduced:** StableMIR, `rustc_public`, monomorphisation (said as "with the generic types filled in").

---

### 7.20 The workbench in one page *(cheat-sheets.md "CBMC", "Git")*

**What the source covers:**
- **CBMC directly, from C:**
  - `goto-cc file.c -o file.out`;
  - `goto-instrument --print-internal-representation file.out`, or `cbmc --show-symbol-table --json-ui`, or `cbmc --show-goto-functions`;
  - recover C with `goto-instrument --dump-c`.
- **Git:**
  - Kani merges pull requests by *squash and merge*: the PR title becomes the commit message, and its commits become a bulleted body that can be edited at merge time, so "typo fix" commits don't matter;
  - add your fork as a remote;
  - reset everything, submodules included;
  - merge `origin/main` into a PR branch rather than rebase, since squashing makes the extra merge harmless;
  - check out a PR locally with `git fetch origin pull/$ID/head:pr/$ID`;
  - push to someone else's PR;
  - `git grep`;
  - move a commit made to `main` by mistake onto a branch.

**Check:** these are standard `git` and CBMC tools, shown as the docs give them. Not run here: no source checkout was built, and there is no C example.

**What the video says:**
- One summary card, grouped, each line a command with its purpose. Padlock: *needs Kani's source* where it applies.
  - *Build and test:*
    - `cargo build-dev`;
    - `./scripts/kani-regression.sh`;
    - `cargo run -p compiletest -- --suite kani --mode kani`.
  - *See what Kani sees:*
    - `--keep-temps`;
    - `RUSTFLAGS=--emit=mir`;
    - `-Z unstable-options --gen-c`;
    - `RUSTFLAGS=-Zprint-type-sizes`;
    - `--debug` and `KANI_LOG`.
  - *Talk to CBMC:*
    - `-Z unstable-options --output-format old --cbmc-args --show-loops`;
    - `--unwindset <label>:N`.
  - *Contribute:* squash and merge, so the PR title is the commit message, and "typo fix" commits disappear.

*Animation, slide 7-20-1 · The workbench in one page*
- A blank page with four group headers: *Build and test*, *See what Kani sees*, *Talk to CBMC*, *Contribute*.
- Each command flies into its group from a thumbnail of the slide where it was shown. The thumbnails flash up briefly around the page edge, then fade. Each line keeps its small padlock from the legend.
- The last group fills with one line, *squash and merge: the PR title is the commit message*. Nothing else moves.

**Terms introduced:** squash and merge.

---

### 7.21 Outro *(no new source)*

**What the source covers:** a summary of the section.

**Check:** none.

**What the video says:**
- Recap in four lines:
  - *the rule:* no false negatives. Refuse to compile, crash with a message, or fail the check, but never say SUCCESSFUL on a guess;
  - *seeing what Kani sees:* kept files, MIR, generated C, type layouts, logs, and CBMC's own options down to one loop's bound;
  - *keeping it honest:* one regression script before every merge, suites sorted by what a test cares about, and fixme tests as runnable bug reports;
  - *keeping it fast and current:* benchcomp tuned to solver noise, flamegraphs, and a move onto StableMIR.
- One-line answer: **A verifier earns your trust the same way your code does: it's tested, it's measured, and when it can't be sure, it says so.**
- Card: Model-Checked Rust · video 7.

*Animation, slide 7-21-1 · Outro* (callback: the back of the stamp, from 7-1-3)
- The report card from the back of the stamp returns, with its three empty boxes: *tested · measured · sound*.
- The four recap lines set one at a time beside it. As each is read, a box ticks:
  - *the rule* ticks **sound**;
  - *seeing what Kani sees* adds a fourth, smaller line on the card, *seen*, and ticks it;
  - *keeping it honest* ticks **tested**;
  - *fast and current* ticks **measured**.
- The answer line sets in white under the card, then the card: Model-Checked Rust · video 7.

**Terms introduced:** none.

---

## Part 8. Limitations: what a verdict assumes, what Kani checks and doesn't, unsupported features, overrides, and two questions *[docs `limitations.md`, `soundness.md`, `undefined-behaviour.md`, `rust-feature-support.md`, `rust-feature-support/intrinsics.md`, `rust-feature-support/unstable.md`, `overrides.md`, and `faq.md`; not in the printed PDF]*

**Video:** "On One Condition" *(working title)* — video 8 · 12:14 · 27 slides · pause beats: 3
- §8.1: two `&mut` to the same `u32`, which Rust calls undefined behaviour. Does Kani flag it?
- §8.9: `assert!(1.0_f64.sin() > 0.8)`, which is true when run. What does Kani say?
- §8.11: a `#[track_caller]` function asks for its caller's line. Will the harness verify?

**Source.** The sixth section, Limitations, follows Developer documentation. It has seven pages, 682 lines of Markdown, and two of them are mostly tables:
- `rust-feature-support.md`: 202 lines, a 90-row table against the Rust Reference;
- `intrinsics.md`: 279 lines, 222 compiler intrinsics and 21 platform intrinsics.

The book's last page, the **FAQ** (`faq.md`, 59 lines, two questions), is too short for a video of its own, so it closes this one as a labelled epilogue (§8.17) that can be cut cleanly. The text was read from `source/docs/` (model-checking/kani commit 02261a0, 2026-11-30). The section's overview names only three of its pages; `soundness.md` sits among them in the table of contents and is the most useful page for users.

**Check setup.** Every claim a user could test was run with Kani 0.68.0 (CBMC 6.11.0), one small file per claim, in `/private/tmp/claude-502/s/466989949776/scratchpad/kani/check/part8/`. Each run is recorded in its `.out` and capped with `../part6/bin/to`. The Kani repository at the same commit (scratchpad `kani/repo/kani`) was read for anything the docs refer to: the `sin` model's own test, and the driver's property list. All code on screen is from these files, or quoted from the docs and labelled.

**Where the source and the tool disagree.** These are the most drift of any part, because the pages are partly lists that age. The video follows the tool and says so where it matters.
1. **Memory leaks are not checked by default.** `soundness.md` lists "Memory leaks" among the default checks.
   - `leak.rs` (`std::mem::forget(Box::new(7u32))`) gives `VERIFICATION:- SUCCESSFUL`.
   - Only `-Z unstable-options --cbmc-args --memory-leak-check` reports it (`leak_cbmc.out`: `Failed Checks: dynamically allocated memory never freed`).
   - The driver at the commit has a description for CBMC's `memory-leak` property (`cbmc_property_renderer.rs`), but nothing passes the check.
2. **`--no-overflow-checks` doesn't silence integer overflow.** `soundness.md` says each default check "can be individually disabled with `--no-XXX-checks`". But `overflow_no.out` (`a + b` on two `u8`) still fails with `attempt to add with overflow`. That check is Rust's own overflow panic, and Kani compiles with overflow checks on and requires them (it refuses to compile without them).
3. **Global assembly is an error, not a warning.**
   - `soundness.md` says `global_asm!` "is ignored with a warning".
   - `rust-feature-support.md` says Kani "aborts execution", and the tool agrees (`globalasm.out`): "Crate globalasm contains global ASM, which is not supported by Kani. Rerun with `-Z unstable-options --ignore-global-asm` to suppress this error (**Verification results may be impacted**)."
4. **Concurrent code doesn't always "compile as sequential".** `thread::spawn` (`thread.out`) still crashes the compiler in 0.68: `thread 'rustc' panicked at kani-compiler/src/intrinsics.rs:243:17`. Atomics do compile, as the docs say (`atomic.rs`: `fetch_add` then `load`, `SUCCESSFUL`).
5. **`sqrt` is exact now.** `rust-feature-support.md` lists `sqrt` as over-approximated, along with `sin` and `cos`. But `sqrt3.rs` proves `2.0_f64.sqrt()` lies between 1.414 and 1.415, and `sin` still behaves as described (§8.9).
6. **Two "No" rows are out of date.**
   - "Dereferencing unaligned raw pointers: No": `unaligned.out` fails with `misaligned pointer dereference: address must be a multiple of its type's alignment`, and `soundness.md` lists misaligned pointers as checked.
   - The intrinsic `drop_in_place: No`: `dropinplace.out` drops a `Vec` in place and verifies.
7. **A note on the `sin` model.** The docs say `sin`/`cos` "basically return a nondeterministic value between -1 and 1". Kani's own test (`tests/kani/Intrinsics/Math/Trigonometry/sinf64.rs`) adds one exception: 0.0 returns 0.0. So `sin(0.0) == 0.0` verifies (`sin2.out`), and the demonstration uses 1.0 instead.

**The spine.** Every earlier video ended on a verdict. This one is about the fine print under it. `SUCCESSFUL` means "no failing check was found", and that rests on three conditions:
- the program has no undefined behaviour Kani doesn't check for;
- every unwinding assertion passed;
- the features the program uses are ones Kani models faithfully.

The video moves in four steps:
1. **What Kani checks**, by default and opt-in, each shown failing on a tiny real harness.
2. **What it doesn't, and why that matters:** undefined behaviour voids the whole program's meaning, and with it the verdict.
3. **How Kani handles what it can't model:**
   - over-approximation, which is sound but can cry wolf;
   - `assert(false)` for unsupported constructs;
   - errors for what it can't contain at all;
   - overrides for what it models on purpose.
4. **Two questions people ask,** and the answer line: *a verdict is true on one condition: that nothing in the code is outside what Kani models.*

**Standalone and tone.**
- The video never says "this chapter", "the soundness page" or "the table below". It says "Kani's documentation keeps a list" at most once, without a pointer.
- Issue numbers are not shown.
- Where a doc claim is out of date, the video shows what 0.68 does and adds one line: *Kani's own list says otherwise; the tool is what counts.*
- The aliasing example, the `sin` example, the `track_caller` example and the other small harnesses are invented for the video and labelled *for example*. The FAQ's `Rating` code is the docs' own.

**Animation (added 2026-12-10).** Written for Remotion, like Parts 6 and 7. Each section is one to three slides, 27 in all, and each slide's animation sits directly under its beat as *Animation, slide 8-x-y · …*.
- **One animation per slide,** each showing what the narration is on, and no device used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - Part 7's acetate sheets, fuse box, tumbler lock, punch cards, value grid, pipeline strip, key ring and stamp flip;
  - Part 6's card deal, ladder, byte strip, codebase map and race lanes;
  - Verified Rust 8's asterisks and footnotes, for exclusions;
  - dominoes, the return-address label, and carved or engraved text (Part 3).
- **Recurring elements** (deliberate):
  - from the series: the role colours and the gutter bars, the CBMC machine and its verdict stamps, the orange padlock on `-Z` flags, and the countdown ring;
  - **the verdict plinth**, this video's own. The green `VERIFICATION:- SUCCESSFUL` stamp stands on a small plinth. Each condition the video names adds one labelled pillar under it, six in all:
    1. *no unchecked UB*;
    2. *bounds held*;
    3. *nothing unsupported reached*;
    4. *no maths false alarm*;
    5. *not hidden by an override*;
    6. *sequential*.

    The plinth appears in 8-1-3, docks small in the bottom-right corner, and gains a pillar each time a condition is named. 8-16-1 brings it back full size, and in 8-7-1 its ground melts.
- **Heavy effects,** each used once and for one meaning, from the least-used end of the ledger (three earlier uses each), none shared with Parts 6 or 7:
  - `shine` (8-1-2: the polished-looking SUCCESSFUL on undefined code);
  - `vibrance` (8-5-1: turning a check on brings hidden colour up);
  - `liquidContours` (8-7-1: a program with UB loses its meaning);
  - `contrast` (8-9-2: `sin`'s sharp value washed into a grey band);
  - `gridlines` (8-10-1: the Rust Reference laid out as a grid);
  - `lightning` (8-12-1: Kani's compiler crashing on `thread::spawn`, the video's one fault beat);
  - `dropShadow` (8-14-1: an override hovering over the code it replaces).
- Invented harnesses carry *for example*. The FAQ's `Rating` code and every printed output are real.

**Storyboard (2026-12-10).** Built as a Remotion project in `part8/video`, on the Part 7 kit. The narration is in `src/script.mjs`, one scene per slide (S0001–S0405). This video's own pieces (the plinth and the real code from `check/part8`) are in `src/motifs8.tsx`. The voice's forms go through `src/spoken.mjs`, which adds u32, NaN, ABI, and `(true)`/`(false)` read as words. The stills and narration are in `part8/storyboard/index.html`: 27 scenes in five parts (Cold open, What gets checked, What gets modelled, Refused and replaced, Close), about 13:10 estimated from the script, with no audio yet. Where the storyboard differs from the animation text below:
- **The pillar order** follows the order the narration names the conditions: UB, bounds, maths, unsupported, sequential, override.
- **8-1-3:** the plinth docks as soon as the title appears.
- **8-2-1:** the four Polaroids sit in a row.
- **8-5-1:** `vibrance` runs from muted (-0.55) to vivid (+0.9) as the flag goes on.
- **8-7-1:** `liquidContours` is a pattern generator, so the code panel fades under a contour field rather than bending. A strip of the same field ripples under the plinth's base.
- **8-9-2:** the stub trap is drawn in a magnified inset around 0.84, with the platform ticks labelled *for example*.
- **8-11-2:** the report rows are the real check names (`Location::<'_>::line.pointer_dereference.1`–`6`).
- **8-16-1:** instead of thumbnails, each lit pillar lists its condition with a fading *from: <slide title>* line.
- **8-18-1:** each recap line lights a group of pillars.

**Video (2026-12-10).** `part8/out/on-one-condition.mp4`, 12:14, 1920×1080. It was voiced by Clyde on eleven_v4: 10,233 characters, plus 561 to redo S0303, where Kani first came out as "Kane".
- **Speech-to-text check:** after the redo, only spelling differences against the script (Kani heard as "connie" or "carny", British spellings, numbers as digits).
- **Captions:** they map the voice's spellings back to written forms (Kani, u32, NaN, ABI, `kani::assume(false)`, `kani::cover!(true)`).
- **Full-size frame check:** every cue and scene end (128 frames) at the voiced timing; nothing needed changing. The storyboard was rebuilt from the voiced timing.
- It plays from `part8/deck/` (chapters, captions, thumbnail) and is in the viewer as Part 8.

---

### 8.1 Cold open *(soundness.md, "What Kani Does NOT Check"; example invented)*

**What the source covers:**
- Kani does not detect pointer aliasing violations (Stacked Borrows / Tree Borrows). It doesn't track reference lifetimes or enforce Rust's aliasing rules.
- If an aliasing violation causes a memory-safety or assertion failure, Kani detects the symptom but not the cause.

**Check:** `alias.rs` ran on 0.68 (`alias.out`): `** 0 of 35 failed`, `VERIFICATION:- SUCCESSFUL`.
```rust
#[kani::proof]
fn two_mut_refs() {
    let mut x = 0u32;
    let p = &mut x as *mut u32;
    let a = unsafe { &mut *p };
    let b = unsafe { &mut *p };
    *a += 1;
    *b += 1;
    assert!(x == 2);
}
```
Two live `&mut` to the same place is undefined behaviour in Rust, though this program happens to compute 2.

**What the video says:**
- The harness, labelled *for example*. Two mutable references to one `u32`, made through a raw pointer, both used.
- "Rust's rules say this program has undefined behaviour: two live mutable references to the same place."
- **Pause beat 1:** "Does Kani flag it?" (countdown)
- Reveal: `VERIFICATION:- SUCCESSFUL`, 35 checks, none failed. The aliasing rule isn't one of them.
- "That's not a bug in Kani. It's a limit, written down. Every verdict Kani gives comes with conditions. This video is about reading them."
- Title card: **On One Condition** · Model-Checked Rust · video 8.

*Animation, slide 8-1-1 · Two mutable references*
- The harness types in, labelled *for example*, with gutter bars teal.
- A small box labelled `x: u32` sits right of the panel. As `let a` and `let b` appear, one arrow draws from each line to the same box: two arrows, one target, both amber.
- On "Rust's rules say", a tag pins beside the box: *two live `&mut` to one place = undefined behaviour*.

*Animation, slide 8-1-2 · Pause beat 1, then the answer* (heavy effect)
- The question sets, *Does Kani flag it?*, and the countdown ring runs. Nothing moves.
- Reveal: a terminal prints `** 0 of 35 failed`, and the green SUCCESSFUL stamp lands. A `shine` sweep glints across the stamp once: it looks spotless.
- The two amber arrows from 8-1-1 stay drawn beside it, unchanged.

*Animation, slide 8-1-3 · Title: the plinth*
- The SUCCESSFUL stamp lifts, and a stone plinth slides in under it, empty, with room for pillars. A thin gold line traces the plinth's base: *every verdict stands on conditions*.
- The title sets above: **On One Condition** · Model-Checked Rust · video 8.
- Stamp and plinth shrink into the bottom-right corner, where they stay as the recurring plinth with no pillars yet.

**Terms introduced:** undefined behaviour (UB), aliasing.

---

### 8.2 What to carry in *(refresher; no source pages)*

**What the source covers:** nothing new.

**Check:** snippets from `overflow.out`, `assume_false.out` and `check/part7/asm_reach.out`.

**What the video says:** four tiles.
1. *A harness* checks a function for every input from `kani::any()`.
2. *Checks:* Kani adds checks of its own (overflow, bounds, pointers, panics), and each comes back `SUCCESS`, `FAILURE`, `UNREACHABLE` or `UNDETERMINED`.
3. *Bounded:* loops unroll up to a limit, and an *unwinding assertion* fails if the limit was too low.
4. *Unsupported constructs:* where Kani can't model a line, it puts a failing check in its place, which only matters if a harness can reach it.

*Animation, slide 8-2-1 · What to carry in: four Polaroids*
- Four Polaroid frames drop onto the frame, slightly rotated. Each develops, fading from blank grey into its picture, as its tile is named:
  1. a harness line with `kani::any()`;
  2. four status chips;
  3. a loop with *unwinding assertion* in red;
  4. a line reading *not currently supported* in amber.
- Once all four have developed, nothing moves.

**Terms introduced:** none new.

---

### 8.3 Two kinds of limit *(limitations.md)*

**What the source covers:**
- Like other tools, Kani has limitations. Some are inherent, coming from the techniques it is built on, or from the undecidability of the properties it tries to prove. Others are a matter of time and effort, such as specific unsupported Rust features.
- What follows covers undefined behaviour, the current support for Rust features, and overrides.

**Check:** none (no code).

**What the video says:**
- Two piles:
  - *inherent:* bounded model checking, undecidable properties, and undefined behaviour;
  - *not yet:* features not modelled, gaps in checks, and stale lists.
- "The first pile won't change. The second changes with every release, so this video shows what Kani 0.68 actually does, and says where Kani's own lists have fallen behind."

*Animation, slide 8-3-1 · Two kinds of limit*
- **Left, *inherent*:** the items print straight into the dark ground in heavy type, *bounded model checking*, *undecidable properties*, *undefined behaviour*, as if they were part of the floor.
- **Right, *not yet*:** a blackboard with the same kind of list in chalk, *features not modelled*, *gaps in checks*, *stale lists*.
- On "changes with every release", an eraser wipes one line on the board, and a chalk tag, *Kani 0.68: tested*, writes itself in the corner.

**Terms introduced:** inherent limitation, undecidable (said as "no tool can decide it for every program").

---

### 8.4 What Kani checks by default *(soundness.md, "Enabled by default")*

**What the source covers:**
- On by default:
  - arithmetic overflow (add, sub, mul, div, rem, shift, negation);
  - division by zero (integer and float);
  - pointer dereference validity: null, dangling, deallocated or dead, out of bounds, misaligned;
  - array and slice bounds;
  - panics: `assert!`, `unwrap()`, `expect()`, `panic!()`, `unreachable!()` and any other panic path;
  - shift distance: negative, or past the bit width;
  - float-to-integer conversion of non-finite values;
  - memory leaks.
- Each "can be individually disabled with `--no-XXX-checks` flags".

**Check:**
- `shift.rs` (`1u32 << s` for any `s`): `attempt to shift left with overflow`, FAILED.
- `float2int.rs` (`f.to_int_unchecked::<i32>()` for any `f32`): two failures, "attempt to convert a non-finite value to an integer" and "… a value out of range of the target integer".
- `unaligned.rs` (reading a `u32` at byte offset 1): `misaligned pointer dereference: address must be a multiple of its type's alignment`.
- `leak.rs`: **SUCCESSFUL**. There is no leak check by default; see drift 1. `--cbmc-args --memory-leak-check` turns it on.
- `overflow_no.rs` with `--no-overflow-checks`: still `attempt to add with overflow` (drift 2).
- Flags in `kani --help` (0.68): `--no-default-checks`, `--no-memory-safety-checks`, `--no-overflow-checks`, `--no-undefined-function-checks`, `--no-unwinding-checks`.

**What the video says:**
- A checklist of the default checks. Three of them are shown failing on three-line harnesses (shift, float to int, misaligned read), each with its real one-line failure.
- One row in the list gets a correction: *memory leaks*. On 0.68 a forgotten `Box` verifies. Leak checking is real, but you have to ask CBMC for it: `-Z unstable-options --cbmc-args --memory-leak-check` reports "dynamically allocated memory never freed".
- The off switches: the five `--no-…-checks` flags. One caution: integer overflow is Rust's own check, compiled into the code, so `--no-overflow-checks` doesn't make `a + b` overflow go away.

*Animation, slide 8-4-1 · Default checks, firing*
- The default-check list builds down the left side, eight rows.
- On the right, three tiny harness cards (*for example*) each have a small smoke alarm mounted above them. As each runs, its alarm's light blinks red, and its real one-line failure prints under the card:
  - shift → `attempt to shift left with overflow`;
  - float to int → `…non-finite value to an integer`;
  - misaligned read → `misaligned pointer dereference…`.
- The matching row in the list ticks as each alarm fires.

*Animation, slide 8-4-2 · One correction, and the off switches*
- The *memory leaks* row gets a gold correction tag, *only on request*.
- A tiny `Box` card floats up and away from its harness (`mem::forget`). No alarm sounds, and the run prints SUCCESSFUL.
- Then `--cbmc-args --memory-leak-check` types on, with the orange padlock. The run repeats, and a fourth smoke alarm blinks: `dynamically allocated memory never freed`.
- **The off switches:** five toggle switches labelled with the `--no-…-checks` flags. The overflow toggle flips off, but the `a + b` card's alarm still blinks red, under the note *Rust's own check: compiled in*.

**Terms introduced:** default checks.

---

### 8.5 Checks you turn on *(soundness.md, "Opt-in (unstable)"; rust-feature-support.md, "Uninitialized memory")*

**What the source covers:**
- `-Z valid-value-checks`: values must meet their type's validity rules (`bool` is 0 or 1, `char` is a valid scalar value, enum discriminants are in range). Writing invalid bytes isn't reported by itself; reading them as that type is. It tracks one byte, chosen nondeterministically, per harness.
- `-Z uninit-checks`: memory must be initialised before it is read through pointers. Partial and experimental.
- Without the flag, `kani::any()` only ever produces valid values, but a `transmute` to an invalid value (such as `0` into `NonZeroU32`) isn't caught.

**Check:**
- `nonzero2.rs` (`let _n: NonZeroU32 = unsafe { transmute(0u32) };`):
  - plain: `** 0 of 0 failed`, **SUCCESSFUL**;
  - with `-Z valid-value-checks` (`nonzero2_vv.out`): `Undefined Behavior: Invalid value of type std::num::NonZero<u32>`, FAILED.
- `uninit2.rs` (read a `u32` from a fresh `alloc(Layout::new::<u32>())`):
  - plain: SUCCESSFUL;
  - with `-Z uninit-checks` (`uninit2_z.out`): `Undefined Behavior: Reading from an uninitialized pointer of type *mut u32`, FAILED.
- A first attempt through `MaybeUninit::uninit()` (`uninit_z.out`) failed for a different reason: "Interaction between raw pointers and unions is not yet supported." That shows what "partial" means. It is not shown.

**What the video says:**
- Two before/after pairs. Each is the same harness, run twice, with the verdict changing when the flag goes on:
  - a zero transmuted into a `NonZeroU32`;
  - a read from fresh, never-written memory.
- Both are padlocked `-Z`, unstable, with the docs' own warning that they may change.

*Animation, slide 8-5-1 · `-Z valid-value-checks`* (heavy effect)
- The harness `transmute(0u32)` into `NonZeroU32` runs plain, and a green SUCCESSFUL appears. The frame's colours are slightly muted.
- The flag types on with its orange padlock. As the run repeats, `vibrance` swells the whole frame's colour, and the value `0` inside the `NonZeroU32` box glows red: `Undefined Behavior: Invalid value of type NonZero<u32>`. Then the stamp turns red.

*Animation, slide 8-5-2 · `-Z uninit-checks`*
- A freshly allocated `u32` is drawn as four byte cells filled with grey static and a "?" each: never written.
- The read arrow from `let v = *p` reaches the cells, and the plain run is green.
- With the flag on, the same arrow turns red where it touches the static: `Reading from an uninitialized pointer of type *mut u32`.

**Terms introduced:** valid value, uninitialised memory.

---

### 8.6 What Kani doesn't check *(soundness.md, "What Kani Does NOT Check"; undefined-behaviour.md, list)*

**What the source covers:** not detected, or detected only as a symptom:
- data races (sequential code only);
- aliasing violations, and mutation of immutable data: no tracking of reference lifetimes, so caught only if they cause an observable failure;
- incorrect inline assembly (not supported);
- ABI violations and code compiled for platform features the platform lacks (Kani relies on `rustc`);
- invalid values from `transmute`, unless `-Z valid-value-checks` is on;
- undefined behaviour through compiler intrinsics: best effort.

**Check:** `alias.rs` (cold open) and `nonzero2.rs` (§8.5) are the runs behind two of the rows. The rest are statements of scope and weren't tested.

**What the video says:**
- A second checklist, *not checked*, each row with its reason in a few words:
  - *data races:* sequential only;
  - *aliasing:* lifetimes aren't tracked;
  - *mutating immutable data:* likewise;
  - *inline assembly:* not modelled;
  - *ABI and target features:* left to `rustc`;
  - *invalid values:* only with the flag.
- Callback to the cold open: the aliasing row is the one it hit. "Kani catches the symptom if there is one: a crash, a wrong answer. It doesn't catch the rule being broken."

*Animation, slide 8-6-1 · What Kani doesn't check*
- Six rows build as dashed-outline ghost cards, each with a closed-eye icon and its reason in a few words.
- Callback: on "the aliasing row", that row fills in with a miniature of 8-1-1's two arrows meeting one box.
- The docked plinth gains its first pillar: *no unchecked UB*.

**Terms introduced:** ABI (said once as "how functions are called at the machine level").

---

### 8.7 Undefined behaviour voids the verdict *(undefined-behaviour.md)*

**What the source covers:**
- Rust's definition of UB is broad, and UB can have unexpected, non-local effects. It "affects the entire program".
- A program with UB has no defined semantics. In principle it, and its MIR, could do anything, including break the guarantees Kani checks. So every verification result carries the proviso that the program has no UB.
- Rust's own list of UB is not exhaustive: there is no formal model of what unsafe code may do.

**Check:** none (a principle).

**What the video says:**
- The proviso, stated plainly: *a verdict holds only if the program has no undefined behaviour*. That includes the kinds Kani doesn't check.
- Why: once a program has UB, the language says nothing about what it means, so there is nothing left for a proof to be about.
- The practical reading: inside `unsafe`, Kani's SUCCESSFUL is strong evidence, not a certificate. Pair it with the opt-in checks, and keep `unsafe` small enough to reason about.
- One line: even Rust's own list of undefined behaviour says it isn't complete.

*Animation, slide 8-7-1 · UB voids the verdict* (heavy effect)
- The cold open's harness returns, centre, with its SUCCESSFUL stamp standing on the plinth beside it.
- On "nothing left for a proof to be about", `liquidContours` takes the code panel. Its lines dissolve into flowing contour bands, and the ground under the plinth ripples the same way. The stamp tilts, but doesn't fall.
- The proviso sets in plain type above it: *a verdict holds only if the program has no undefined behaviour*.
- Then the waves calm, and the panel re-forms.

**Terms introduced:** semantics (said as "what the program means").

---

### 8.8 The other conditions *(soundness.md, "Soundness Caveats")*

**What the source covers:**
- **CBMC** is mature, but like any complex software may have bugs. Kani pins one CBMC version and runs CBMC's regression suite in CI.
- **Bounded verification:** results are sound only if every unwinding assertion passes.
- **Floating point:** bit-precise IEEE 754 for standard operations. Platform-specific behaviour, such as x87 extended precision, may differ.
- **Object size limits:** pointers use a fixed number of object bits, 16 by default (`--cbmc-args --object-bits N`). A program with more than 2^N objects may wrap incorrectly.
- **Function pointers:** an unresolved one is modelled as a call to any function with a compatible signature. That is sound but may give spurious failures. The unstable `--restrict-vtable` narrows the targets, but it is a known soundness issue: it can drop valid targets and miss real failures.
- **Standard-library models:** Kani swaps in its own versions of the two formatting helpers that `#[derive(Debug)]` calls (`debug_struct_fields_finish`, `debug_c_like_enum_write_str`). The real ones use `memchr`, whose word-at-a-time loop makes CBMC much slower. Each model is an assumption that it behaves like the original. A `#[kani::stub]` of one of them overrides the model.

**Check:**
- In 0.68's `kani -Z unstable-options --help`: `--ignore-global-asm`, `--no-restrict-vtable`, and `restrict-vtable` among the `-Z` features.
- Object bits and `--restrict-vtable` were not run. An object-count overflow needs more than 65,536 allocations, which is slow to run and is only described.
- `check/part7/unw_base.out` (`1 of 52 failed (51 undetermined)`) is the bounded-verification example.

**What the video says:**
- Five more conditions, as a column of small cards, each with its one-line meaning:
  1. *the checker itself:* CBMC, pinned and regression-tested;
  2. *the bound:* only trust SUCCESSFUL if every unwinding assertion passed (callback image: 51 checks left undetermined behind one too-low bound);
  3. *object count:* up to 2^16 objects by default;
  4. *function pointers:* sound but noisy, and the unstable flag that makes them precise can make them unsound;
  5. *a few standard-library models:* Kani's own `Debug` formatting helpers, each one an assumption.
- Floats get their own beat (§8.9).

*Animation, slide 8-8-1 · The other conditions: a scroll*
- A paper scroll unrolls downward from the top edge. Five numbered clauses print onto it in turn, each with its one-line meaning.
- Clause 2, *the bound*, carries a small inset: one red row above 51 amber rows.
- On clause 2, the docked plinth gains *bounds held*. The scroll stays unrolled.

**Terms introduced:** object bits (said as "how many separate objects a pointer can name"), model (restated).

---

### 8.9 Sound, but it can cry wolf: floating point *(rust-feature-support.md, "Floating point operations"; intrinsics.md, maths rows)*

**What the source covers:**
- Floats are supported, but some operations are **over-approximated**: trigonometric functions, and `sqrt` too, per the docs. `sin` and `cos` return a nondeterministic value between -1 and 1, largely ignoring their input.
- That range always includes the real value, so proofs stay sound. But Kani can raise errors that can't happen when the code runs, which makes it unsuitable for some properties of numerical code, such as precision.
- A failing proof can sometimes be repaired with a stub that approximates more closely. But real behaviour varies by platform, OS, architecture and compiler, so a stub that is too precise can make the proof unsound.
- The intrinsics table marks `exp`, `log`, `pow`, `fma`, `sin` and `cos` (f32 and f64) "Partial: results are overapproximated".

**Check:**
- `sin1.rs` (`let x: f64 = 1.0; assert!(x.sin() > 0.8);`): **FAILED**, `assertion failed: x.sin() > 0.8`. The same expression run natively (`sin1_run`) prints `0.8414709848078965`, so the assertion is true.
- `sin2.rs`: `sin(0.0) == 0.0` verifies, because the model special-cases 0.0 (Kani's own test says so).
- `sqrt3.rs`: `2.0_f64.sqrt()` is proved to lie between 1.414 and 1.415. `sqrt` is no longer over-approximated (drift 5).

**What the video says:**
- `assert!(1.0_f64.sin() > 0.8)`. Run it, and `sin(1.0)` is 0.841…
- **Pause beat 2:** "True when you run it. What does Kani say?" (countdown)
- Reveal: FAILED. To Kani, `sin` of anything but zero is "some number between -1 and 1", and 0.5 is one of those.
- The trade, said plainly: *sound* (the real answer is always among the possibilities), but *imprecise* (it can fail on a true claim). Over-approximation errs toward false alarms, never toward false comfort.
- The fix and its trap: a stub that returns a tighter range can rescue the proof, but if it's tighter than every real platform, the proof is no longer sound.
- One correction line: `sqrt` used to be on this list. In 0.68 it's exact (the 1.414 proof).

*Animation, slide 8-9-1 · Pause beat 2*
- A horizontal number line from -1 to 1. A gold tick marks 0.8, and a white dot marks 0.841, under a terminal line `0.8414709848078965` labelled *run natively*.
- The code line `assert!(x.sin() > 0.8)` sits above, and the question sets: *True when you run it. What does Kani say?*
- The countdown ring runs. Nothing moves.

*Animation, slide 8-9-2 · Sound, but imprecise* (heavy effect)
- Reveal: in Kani's view, the white dot smears into a band covering the whole line from -1 to 1. As it spreads, `contrast` drops across the line until the band is flat grey.
- A red dot lands inside the band at 0.5, and the red FAILED stamp appears.
- Two labels set: *sound: the real answer is in the band* and *imprecise: so are wrong ones*.
- **The stub trap:** a narrow gold band labelled *stub* slides in around 0.84. Three small platform ticks then appear, and one falls just outside the narrow band and turns red: *too tight is unsound*.
- A last line: *`sqrt` is exact in 0.68*. The plinth gains *no maths false alarm*.

**Terms introduced:** over-approximation, spurious failure (restated as "a false alarm").

---

### 8.10 How much of Rust Kani covers *(rust-feature-support.md, the table)*

**What the source covers:**
- The table follows the Rust Reference, rating each feature **Yes** (no known issue), **Partial** (known issues) or **No** (analyses shouldn't be trusted).
- 71 language rows: 57 Yes, 13 Partial and 1 No (`await` expressions).
- **Partial:** patterns; closure, pointer, function-pointer, trait-object, impl-trait, type-parameter and inferred types; dynamically sized types; type coercions; destructors; special types and traits. The underlying semantics of some advanced features aren't formally defined.
- Special types: `Box`, `Rc`, `Arc`, `Pin`, `Deref`, `Copy` and `Clone` are Yes. `UnsafeCell`, `PhantomData`, operator traits and `Drop` are Partial.
- UB rows: only dangling raw pointers are Yes, and intrinsics are Partial. The rest are No: data races, unaligned raw pointers, aliasing, mutating immutable data, unsupported platform features, invalid values.

**Check:** counted from the table at the commit. The "unaligned raw pointers: No" row is contradicted by 0.68 (`unaligned.out`), and "invalid values: No" is out of date where `-Z valid-value-checks` is on (`nonzero2_vv.out`).

**What the video says:**
- The table as a wall of 71 small tiles, coloured by rating: mostly green, a band of amber in the type system, and one red (`await`).
- Where the amber sits: the advanced parts of the type system (trait objects, closures, function pointers, DSTs) and destructors. "Not 'unsupported': supported, with known gaps. Worth a second look if your proof leans on them."
- The UB rows, briefly, with the two that 0.68 does better than the table says (misaligned reads are caught; invalid values are, with a flag).

*Animation, slide 8-10-1 · How much of Rust Kani covers* (heavy effect)
- `gridlines` draws a faint grid across the frame: the Rust Reference as a map.
- 71 small tiles flip onto the grid in Reference order, coloured by rating: green, amber, and one red (`await`).
- A slow push-in to the amber cluster (closures, pointers, trait objects, DSTs, destructors), with a bracket reading *supported, with known gaps*.
- Below, the UB rows flip in. Two of them, *unaligned raw pointers* and *invalid values*, flip again to green-edged tiles tagged *0.68 does better*.

**Terms introduced:** none new (DST said as "types whose size is only known at run time").

---

### 8.11 Unsupported, but only if reached *(rust-feature-support.md, "Code generation for unsupported features"; intrinsics.md)*

**What the source covers:**
- The general rule: an unsupported feature compiles to `assert(false)` followed by `assume(false)`. The assert fails verification if the statement is reachable, and the assume stops exploring that path. Code that doesn't reach it verifies normally, so industrial crates with unsupported corners can still be checked.
- Any intrinsic not in the tables is unsupported. `caller_location` is one of the 13 marked No.

**Check:** `trackcaller.rs` ran on 0.68 (`trackcaller.out`):
```rust
use std::panic::Location;

#[track_caller]
fn whence() -> u32 {
    Location::caller().line()
}

#[kani::proof]
fn caller_location() {
    let l = whence();
    assert!(l > 0);
}
```
`Check 1: std::panic::Location::<'_>::caller.unsupported_construct.1 … FAILURE`, "caller_location is not currently supported by Kani. …", then `** 1 of 8 failed (7 undetermined)` and `VERIFICATION:- FAILED`.

**What the video says:**
- `#[track_caller]` and `Location::caller()` are ordinary Rust: they are how a function reports where it was called from.
- **Pause beat 3:** "This harness just asks for a line number. Will it verify?" (countdown)
- Reveal: FAILED, with one failure, *caller_location is not currently supported*, and the other seven checks undetermined.
- The rule behind it: an unsupported line becomes `assert(false)`, then `assume(false)`. It fails if reached, and nothing after it is explored. If no harness reaches it, it costs nothing.
- Reading the report: one unsupported construct can turn a whole report amber. Look for *not currently supported* before believing anything else in it.

*Animation, slide 8-11-1 · Pause beat 3*
- The `track_caller` harness types in, labelled *for example*. A speech bubble on `Location::caller()` asks *who called me?*, and a thin arrow points up to the call `whence()` in the harness.
- The question sets: *This harness just asks for a line number. Will it verify?*
- The countdown ring runs. Nothing moves.

*Animation, slide 8-11-2 · Unsupported, but only if reached*
- Reveal: one red row, `caller_location is not currently supported by Kani`. From it, the seven rows below turn amber one after another, like a stain spreading: `** 1 of 8 failed (7 undetermined)`, FAILED.
- **The rule:** the unsupported line is replaced by two small blocks, `assert(false)` in red and `assume(false)` drawn as a wall. The path past the wall fades out.
- A side branch that never reaches the line stays green.
- The plinth gains *nothing unsupported reached*.

**Terms introduced:** none new (unsupported construct restated).

---

### 8.12 Where Kani stops instead *(rust-feature-support.md, "Code generation…", "Assembly", "Concurrency", "Panic strategies"; soundness.md)*

**What the source covers:**
- In a few cases Kani aborts, because an unsupported feature could affect the analysis everywhere. Global assembly is the example.
- Assembly isn't supported, inline or global.
- Concurrency is out of scope: verifying concurrent programs is an open research problem. Kani warns when it meets concurrent code and compiles it as if it were sequential.
- Panic strategies: Kani doesn't support stack unwinding, only abort. Code that relies on unwinding to clean up resources or restore consistency isn't checked on that path.

**Check:**
- `globalasm.rs` (`std::arch::global_asm!("nop");`) is a compile error: "Crate globalasm contains global ASM, which is not supported by Kani. Rerun with `-Z unstable-options --ignore-global-asm` to suppress this error (**Verification results may be impacted**)." (drift 3)
- `thread.rs` (`thread::spawn(|| 1u8)` then `join`) panics the compiler in 0.68 (drift 4).
- `atomic.rs` verifies: atomics are compiled as atomic blocks and assumed sequential.
- The panic-strategy point was not run on its own. The compiler's own refusal is in `kani-compiler/src/codegen_cprover_gotoc/compiler_interface.rs` at the commit ("Kani can only handle abort panic strategy").

**What the video says:**
- When the risk is global, Kani refuses outright. `global_asm!` stops the build, and an escape hatch exists (`--ignore-global-asm`) with its own warning, *results may be impacted*.
- Threads: the intended behaviour is "warn, and treat it as sequential". On 0.68, spawning a thread crashes Kani's compiler instead. Atomics compile, on the assumption that only one thread exists. "Either way, nothing about concurrency is being checked." For concurrency, use a tool built for it, such as Loom.
- Panics: Kani models abort, not unwinding, so cleanup that only runs while unwinding is never checked.

*Animation, slide 8-12-1 · Where Kani stops instead* (heavy effect: the fault beat)
- **Global assembly:** the compile error card drops in, real text. Beside it, a side door labelled `--ignore-global-asm`, with a warning sign: *results may be impacted*.
- **Threads:** the `thread::spawn` harness feeds into a box labelled *Kani's compiler*. One `lightning` strike hits the box, and the panic line prints under it: `thread 'rustc' panicked at kani-compiler/src/intrinsics.rs:243:17`.
- **Atomics:** a quiet card follows, `fetch_add` then `load`, SUCCESSFUL, captioned *assumed single-threaded*.
- The plinth gains *sequential*.

*Animation, slide 8-12-2 · Panics: abort, not unwind*
- A panic point at the top splits into two exits.
  - *Abort* runs straight down to a stop sign, lit.
  - *Unwind* runs through two boxes, `drop()` and *cleanup*, and is dimmed, with the label *never checked by Kani*.

**Terms introduced:** panic strategy (abort / unwind).

---

### 8.13 Intrinsics and unstable features *(intrinsics.md; rust-feature-support/unstable.md)*

**What the source covers:**
- **Compiler intrinsics:** 222 listed, 73 Yes, 136 Partial and 13 No. Anything not listed is unsupported.
  - All 101 atomic intrinsics are Partial. They compile as an atomic block, but the code is assumed sequential, so results "should not be trusted".
  - The float maths intrinsics are Partial (over-approximated).
  - `offset`, `ptr_offset_from` and `transmute` are Partial: they don't check every UB condition.
  - The volatile intrinsics are Partial.
  - No: `caller_location`, `drop_in_place`, `frem_fast`, `move_val_init`, `nontemporal_store`, the four `prefetch_*`, `rustc_peek`, `try`, `round_ties_even_f16`/`f128`.
- **Platform (SIMD) intrinsics:** 21 listed, all Yes. `simd_rem` doesn't check float overflow.
- **Unstable Rust features** are out of scope, and any support for them is unstable too. Not supported: generators, C-variadics, explicit tail calls (`become`).

**Check:**
- Counted from the tables at the commit.
- `drop_in_place` verifies on 0.68 (`dropinplace.out`, drift 6).
- `caller_location` was confirmed unsupported (§8.11).

**What the video says:**
- One bar per table: compiler intrinsics 73 / 136 / 13, and SIMD 21 / 0 / 0. Most of the amber is the 101 atomic variants.
- What "Partial" means here, in three groups: *atomics* (assumed single-threaded), *float maths* (over-approximated), and *pointer and transmute* (not every UB condition checked).
- Unstable Rust: out of scope, with three examples named.
- One line: lists like these lag the tool. `drop_in_place` is marked No and works on 0.68. "When it matters, try it."

*Animation, slide 8-13-1 · Intrinsics and unstable features*
- Two horizontal bars grow from the left:
  - *compiler intrinsics:* green 73 · amber 136 · red 13;
  - *SIMD:* green 21.
- The amber segment splits to show a dense hatched block, *101 atomic variants*. Three labels pin to the rest of the amber: *assumed single-threaded*, *over-approximated maths*, *not every UB condition checked*.
- Three tags, *generators*, *C-variadics* and `become`, slide into a box marked *out of scope*.
- A `drop_in_place` tile stamped *No* turns over to show *works in 0.68*.

**Terms introduced:** intrinsic (said as "an operation the compiler provides directly").

---

### 8.14 What Kani replaces on purpose: overrides *(overrides.md; soundness.md, "Models of standard library functions")*

**What the source covers:**
- Model checking doesn't run the program. It encodes it, and some library functions, such as system calls and I/O, need modelling to be analysable. Kani overrides some standard-library definitions:
  - `assert`, `assert_eq` and `assert_ne` skip string formatting, give a more informative message, and add instrumentation;
  - `debug_assert*` are rewritten as the matching `assert*`;
  - `print`, `eprint`, `println` and `eprintln` skip formatting and I/O;
  - `unreachable!` skips formatting and invokes `panic!()`;
  - `std::process::abort` and `exit` invoke `panic!()`.

**Check:**
- `print.rs`: a `Display` impl whose `fmt` panics, printed with `println!("{}", Loud)`. Result: `** 0 of 0 failed`, **SUCCESSFUL**. The formatting never ran, so the panic inside it was never checked.
- `debugassert.rs`: `debug_assert!(x < 255)` for any `u8` gives `Failed Checks: assertion failed: x < 255`. `debug_assert!` is always checked.
- `exit.rs`: `std::process::exit(0)` when `x == 3` gives `Failed Checks: Function exit() was invoked`, FAILED.

**What the video says:**
- Overrides as a short table: *what you write* → *what Kani does instead*.
- Three consequences, each with its real run:
  - `debug_assert!` is checked even though it vanishes from release builds;
  - `exit()` counts as a failure, so a harness that can reach `exit` fails;
  - `println!` skips formatting, so a bug inside a `Display` impl that only runs when printing is invisible to Kani.
- "Overrides make proofs faster and quieter. The cost is that the code they replace isn't the code being checked."

*Animation, slide 8-14-1 · Overrides* (heavy effect)
- Five rows. In each, the original card sits flat (`println!`, `assert!`, `debug_assert!`, `unreachable!`, `exit`), and the override card lifts in over it.
- `dropShadow` grows under the override, so the original sits in its shadow, faded: *not the code being checked*.

*Animation, slide 8-14-2 · Three consequences*
- Three mini runs side by side:
  1. `debug_assert!`: a *release build* toggle hides the line, but Kani's run still shows it, FAILED;
  2. `exit(0)`: FAILED, `Function exit() was invoked`;
  3. `println!` of a `Display` whose `fmt` panics: the `fmt` body sits behind a closed door marked *skipped*, and the run is SUCCESSFUL with `0 of 0` checks.
- The plinth gains *not hidden by an override*.

**Terms introduced:** override.

---

### 8.15 Finding a soundness bug *(soundness.md, "Reporting Soundness Issues")*

**What the source covers:** if you believe Kani missed a real issue (a false negative), file a bug report with the soundness label on Kani's issue tracker.

**Check:** none.

**What the video says:**
- One line, as a the rule the whole series rests on: a false negative is the one bug a verifier must not have, so Kani's tracker gives it a label of its own. If you find one, report it, with the smallest harness that shows it.

*Animation, slide 8-15-1 · Finding a soundness bug*
- A bug-report card slides up with a label chip, `[F] Soundness`. A small harness file clips to it, captioned *the smallest harness that shows it*.
- One line sets under it: *the one bug a verifier must not have*.

**Terms introduced:** none.

---

### 8.16 Reading a verdict, all conditions together *(synthesis; no new source)*

**What the source covers:** nothing new. This beat gathers the conditions from §8.4–§8.14.

**Check:** none.

**What the video says:** a checklist to run before believing `VERIFICATION:- SUCCESSFUL`:
1. no unwinding assertion failed or was switched off;
2. no *not currently supported* line was reached;
3. the code under test has no UB of the kinds Kani doesn't check (aliasing, races, ABI), or you've used the opt-in checks;
4. no over-approximated maths is hiding a false alarm, or masking a stub that's too precise;
5. what you care about isn't inside an overridden function (printing, formatting, exit);
6. it's sequential code.

Each point refers back to the run that showed it.

*Animation, slide 8-16-1 · Reading a verdict*
- The docked plinth grows back to centre, full size, with the SUCCESSFUL stamp on top and all six pillars under it.
- Each pillar lights in turn as its check is read, and a tiny thumbnail of the slide where it was shown flashes beside it.
- When the sixth lights, the plinth stands complete. Nothing else moves.

**Terms introduced:** none.

---

### 8.17 Epilogue: two questions people ask *(faq.md)*

**What the source covers:**
1. **`kani::assume(false)` doesn't fail. Why?** An assumption that is false blocks every path after it, so the checks after it show as `UNREACHABLE`; that's expected. If you didn't expect it, use `kani::cover!` to see which conditions are possible, in case the harness is over-constrained.
2. **Implementing `kani::Arbitrary` for a type from another crate gives error E0117.** That's Rust's orphan rule. Write a function that builds the value from nondeterministic parts instead (the docs' `Rating` example: match `kani::any()` on 0, 1 and anything else). For `std` types, request an `Arbitrary` impl in Kani's library. Otherwise, vendor the crate or contribute the impl to it.

**Check:**
- `assume_false.rs` / `cover_assume.rs` (`kani::assume(x > 200 && x < 100)`, then `kani::cover!(true)` and `assert!(x == 0)`): the assertion is `UNREACHABLE`, the cover is `UNREACHABLE` (`** 0 of 1 cover properties satisfied (1 unreachable)`), and the verdict is `SUCCESSFUL`.
- `orphan.rs` (`impl kani::Arbitrary for std::net::Ipv4Addr`): `error[E0117]: only traits defined in the current crate can be implemented for types defined outside of the crate`.
- `rating.rs` (the docs' `Rating` and `any_rating`, unchanged, with three `kani::cover!`s): all three variants `SATISFIED`.

**What the video says:**
- Labelled on screen *two questions people ask*.
- Question 1: an impossible assumption gives SUCCESSFUL with everything after it unreachable. "Successful, and checked nothing." The habit that catches it: add a `kani::cover!(true)` after your assumptions. If it's unreachable, you've assumed too much.
- Question 2: the orphan-rule error, and the workaround, a plain function that builds the value (the real `Rating` code), with the three covers proving every variant is reachable.

*Animation, slide 8-17-1 · Epilogue: `assume(false)`*
- A small label sets in a corner: *two questions people ask*.
- A number line from 0 to 255. Two ranges draw on it, `x > 200` and `x < 100`. Their overlap is highlighted, and it is empty.
- The code after the assumption greys out as UNREACHABLE. The SUCCESSFUL stamp lands as an outline only, hollow: *successful, and checked nothing*.
- `kani::cover!(true)` types in, and its row shows UNREACHABLE in amber: *you've assumed too much*.

*Animation, slide 8-17-2 · Epilogue: the orphan rule*
- Two shipping crates on a dock: *your crate* and `std`, with a customs line painted between them.
- An `impl kani::Arbitrary for Ipv4Addr` card tries to cross the line and is stopped by a barrier stamped `E0117`.
- The workaround drives up instead: the real `any_rating` function, building a `Rating` from `kani::any()`. Three cover rows light SATISFIED, one per variant.

**Terms introduced:** orphan rule.

---

### 8.18 Outro *(no new source)*

**What the source covers:** none.

**Check:** none.

**What the video says:**
- Recap in three lines:
  - *checked:* the default list, plus two opt-in checks; leaks only on request;
  - *not checked:* aliasing, races and ABI, and UB voids every verdict;
  - *modelled:* over-approximated maths, unsupported lines as `assert(false)`, overrides, and a few outright refusals.
- One-line answer: **A Kani verdict is true on one condition: that nothing in your program lies outside what Kani models. Knowing that edge is part of using it.**
- Card: Model-Checked Rust · video 8.

*Animation, slide 8-18-1 · Outro*
- The three recap lines set one by one. With each, the matching pillars of the plinth (bottom right) glow briefly: *checked*, *not checked*, *modelled*.
- The plinth slides to centre under the answer line, set in white: *A Kani verdict is true on one condition…*
- Card: Model-Checked Rust · video 8.

**Terms introduced:** none.

---

## 10. Running order and runtime

| # | Working title | Part | Frames | Runtime | Pause beats |
|---|---|---|---|---|---|
| 1 | Read the Verdict | Using Kani and reading its results | ≈ 26 | ≈ 16 min | 3 |
| 2 | One in Four Billion | First harnesses: failures, loops and nondeterministic values | ≈ 34 | ≈ 20 min | 3 |
| 3 | Up to Sixteen | Arbitrary values, harness attributes, bounded values and `kani list` | ≈ 31 | ≈ 20 min | 3 |
| 4 | Write, Measure, Replay | Experimental: automatic harnesses, coverage, concrete playback | ≈ 30 | ≈ 19 min | 3 |
| 5 | Stand-Ins | Experimental: stubbing, function contracts, loop contracts, quantifiers | ≈ 30 | ≈ 20 min | 3 |
| 6 | Follow the Tests | Application: choosing a tool, where to start on real code, debugging slow proofs | 28 | 13:58 | 3 |
| 7 | Who Checks the Checker | Developer documentation: soundness rules, seeing what Kani sees, testing, benchmarking, profiling, `rustc` and StableMIR | 32 | 15:36 | 3 |
| 8 | On One Condition | Limitations (and the FAQ): what a verdict assumes, checks on and off, UB, unsupported features, overrides | 27 | 12:14 | 3 |
| | **Total** | | **≈ 238** | **≈ 2 h 18 min** | **24** |

Each video stands alone. Watched in order, each one assumes only a one-frame refresher of what came before.

**Decided:** `#[kani::loop_decreases]` stays on screen in video 5 for one beat, labelled *not reliable in Kani 0.68* (orange padlock), because the run confirmed both failures: `loop_decreases(n - i)` reports FAILURE on a loop that does decrease, and a plain-variable measure produces no check. The video teaches partial correctness and catches the non-terminating loop by unrolling.

---

## 11. Visual language and recurring motifs

These hold across all eight videos so that a viewer who watches several sees one system. They match the sibling series Verified Rust wherever the idea is the same.

- **Ground and type:** near-black ground (#16181d), warm paper-white text, Figtree for words, JetBrains Mono (no ligatures) for code.
- **Roles have colours, everywhere:**
  - **the code under test** (ordinary Rust, compiled and run): blue #6aa9ff
  - **nondeterministic values** (`kani::any()`, `any_where`, `Arbitrary`) and **contracts** (`requires`, `ensures`, `modifies`, loop invariants): lilac #b39dff
  - **proof harnesses** and Kani's own attributes and calls (`#[kani::proof]`, `kani::assume`, `#[kani::unwind]`): teal #5ec4b6
  - A code panel marks each line's role with a thin bar in its gutter (blue code under test, teal harness, lilac contract).
- **Results:** a check that holds is green #5fd99a with a ✓ (`SUCCESS`, `SATISFIED`); a failed check is red #ff6b6b with a ✗ (`FAILURE`, `UNSATISFIABLE`); `UNREACHABLE` and `UNDETERMINED` are amber #ffbf5e with a "?". The summary line `VERIFICATION:- SUCCESSFUL` / `FAILED` is the stamp.
- **The checker** is a slate-grey (#9aa3b5) machine labelled CBMC, with a smaller SAT box inside it when the video needs to say "solver". The harness and the code it calls go in, a verdict stamp comes out. The machine never shows its insides beyond that.
- **Every possible input** is drawn as a fan or cloud of lilac values flowing into the function; a counterexample is one red value picked out of the cloud.
- **Assumptions and bounds** (`kani::assume`, unwind limits, `BoundedArbitrary` sizes) are gold #ffbf5e: they narrow the cloud or cut a loop short.
- **Stubs, experimental `-Z` features and unchecked ground** are orange #e08a5b with a small padlock.
- **Cover properties** (`kani::cover!`) are rose #ee8fd8.
- **Pause beats** use the countdown ring in the top-right corner (4 s) and ask the viewer to predict Kani's result before it appears.
