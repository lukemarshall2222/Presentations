# Checked Twice
### What IronOxide proves, what it tests on real boards, and how
*An explainer built from two sources in the IronOxide workspace: `docs/components_and_proofs.md`, which lists what is proved of each component and how, and `docs/rig_tests.md`, which lists the hardware-rig tests and their results so far. Both are dated 2026-12-04. Supporting facts (tool versions, solver pairs, the hardware rules, the pacemaker properties) were checked in `docs/verification_plan.md`, `docs/proofs_and_assumptions.md` and `docs/pacemaker/proofs.md` on the same day.*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style and pipeline as *Never Late*.
- **It is standalone.** It reintroduces every term it uses and makes no callbacks to other videos. A viewer who has seen *Never Late* will recognise the system, but nothing depends on it.
- **It teaches the material without pointing at its sources.** The screen and the VO never say "this document", "the components file", "section 4" or "row 7". The section tags in this outline, like *[CP §4]* (components and proofs) and *[RT §2]* (rig tests), are production notes only.
  - Requirement numbers (`R9.10`), task numbers (`task 7.3`) and register IDs (`TBR-02`) appear only inside a report or record the screen is showing.
  - File paths (`Sched/Restore.lean`, `crates/rsk-logic`) may appear as small captions, for viewers who want to look them up.
- **It is honest about status.** Every rig result shown carries the small stamp **"run on an earlier binary"**. The Kernel changed after the last recorded run (see S2). Open failures are shown as failures.
- **Short pauses between frames:** about 0.6 s after each frame's narration, with no end holds, as in the last decks.
- **Two pause-and-try beats** (S4 and S11) use the 4-second countdown ring from *Pause and Try*.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~33 min (16 sections, ~60 storyboard frames). Clean split point after S9 if this becomes two videos: *the Kernel*, ~18 min, and *the build, the deadline and the applications*, ~15 min (see Appendix D). |
| **Assumed audience** | Programmers who read basic Rust (functions, `match`, closures, traits) and know what an interrupt and a mutex are. No formal-methods background: the video explains what a contract, an invariant, a model checker and an SMT solver are when they first appear. |
| **Thesis** | A claim like "every Job finishes by its deadline" stands on many smaller claims, and no single tool reaches all of them. IronOxide splits the work. Provers check the source, the compiled code and the machine code of the assembly stubs; verified checkers read every binary it builds; and a rig of real boards measures the times and tests the hardware facts that no proof can reach. Each claim says which of these stands behind it, and what it assumes. |
| **One-line answer** | Verus proves the Kernel's Rust source. Aeneas translates the compiled code to Lean, where the same functions are proved again, along with runs, the hardware model and the deadline theorem. Creusot proves the application code. Kani re-checks the compiled code bit for bit. Verified checkers read each binary, the type checker refuses misuse, and 915 mutants show that the proofs bite. Three nRF52840 boards and a logic analyzer measure what all of this assumes. |

**Terminology (say each once, when it first appears):**
- **Kernel:** the privileged code that schedules, isolates and accounts. It is the only `unsafe` code in a build.
- **Partition:** a walled-off part of the application with its own memory, peripherals, criticality and fault responses.
- **Task, Job, Release:**
  - A **Task** is a recurring activity with a priority and a body.
  - A **Job** is one run of that body.
  - A **Release** is the instant a Job becomes eligible to run.
- **Periodic / sporadic:** a periodic Task is released by the clock every period. A sporadic Task is released by an event, no more often than its **MIT** (minimum inter-arrival time).
- **Deadline, Budget, response time:**
  - The **deadline** is how long after its Release a Job must be finished.
  - The **Budget** is the most processor time one Job may use.
  - The **response time** runs from Release to finish.
- **Critical Section / Ceiling / System Ceiling:**
  - A **Critical Section** is the closure that has exclusive use of a shared Resource.
  - A Resource's **Ceiling** is the highest priority of any Task that uses it.
  - The **System Ceiling** is the highest Ceiling currently held.
- **Safe state:** where the system goes when a fault escalates. Nothing is released in it.
- **Analyzer:** the tool that computes each Task's worst-case response time from the declaration and the measured times.
- **Contract:** a function's `requires` (what the caller must make true) and `ensures` (what the function then guarantees).
- **Invariant:** a statement that holds before and after every call.
- **Ghost code:** code that exists only for the proof and is erased from the program that runs.
- **SMT solver:** an automatic theorem prover for logic over integers, bit-vectors and arrays. Z3, CVC5, CVC4 and Alt-Ergo are the ones used here.
- **Proof assistant:** a tool where a person writes the proof step by step and a small kernel checks every step (Lean here).
- **Bounded model checker:** a tool that runs code on every possible input up to a fixed size, by turning it into one large logic problem (Kani, on CBMC).
- **Model:** a specification-only description of something that is not Rust: the hardware, the assembly stubs, a run.
- **Trusted:** stated and assumed, not proved. Every trusted item is registered, and a build check fails on one that is not.
- **Mutant:** a deliberate bug planted in the source or a proof file that a named proof must reject.
- **Rig:** the bench of boards, probes and a logic analyzer that runs the real binaries.
- **Notation:** times always carry their unit on screen (`15 ms`, `12,500 cycles`, `124.8 µs`). At the 64 MHz core clock, one microsecond is 64 cycles; say the conversion once (S2) and show both thereafter where the source does.

### Visual language
- **Canvas:** the *Never Late* look. Near-black background (`#16181d`), flat pastel shapes, rounded cards, JetBrains Mono for code with light syntax colour.
- **Colour code, fixed for the whole video:**
  - 🟫 **Rust/copper:** the Kernel and its parts (as in *Never Late*).
  - 🟨 **Amber:** time: Releases ↑, deadlines ▼, Budgets, every measured number from the rig.
  - 🩶 **Slate:** hardware: the chip, boards, probes, the analyzer, terminals.
  - 🟩 **Green:** proved, ✓, pass. 🟥 **Red:** fail, fault, a killed mutant's ✗, an open finding.
  - **Tool hues** (new in this video; each tool's badge, brackets and code cards use its hue):
    - **Verus:** teal `#5ec4b6`.
    - **Aeneas → Lean:** periwinkle `#8a9cff`.
    - **Creusot:** orchid `#d58fe0`.
    - **Kani:** tangerine `#f0a35e`.
    - **Verified checkers on every build:** lilac `#c3a6ff`, the *Never Late* colour of "the declaration and everything generated from it".
    - **Compile-time rules:** white outline only.
  - **Partition hues** (sky, rose, sand, as in *Never Late*) appear only in the rig scenes, where a Partition's Jobs or faults are shown.
- **Code cards:** the real contract or theorem, trimmed with `…` but never paraphrased into pseudocode. Ghost parts (`requires`, `ensures`, `proof fn`) are set in the tool's hue; the executable code stays in normal syntax colour, so the viewer sees what is erased.

### Recurring motifs
1. **The Ladder of Levels** *(the spine of the video).* A vertical stack of five shelves, bottom to top:
   - **Chip** (slate): what the silicon does.
   - **Binary** (slate outline): the linked machine code.
   - **Compiled code** (periwinkle outline): the crate after compilation (MIR), before the backend.
   - **Source** (teal outline): the Rust text with its ghost annotations.
   - **Specification** (white): what was meant.

   Each tool is drawn as a coloured bracket that spans the shelves it reaches.
   - Verus spans Source.
   - Aeneas/Lean spans Compiled code. Its machine semantics (method H) spans Binary for the stubs.
   - Kani spans Compiled code, as a dashed bracket because it is bounded.
   - Creusot spans Source, for applications only.
   - The checkers span Binary.
   - The rig spans Chip.

   The gap between Specification and Source is "the specification says what was meant", and stays a gap. The gap between Compiled code and Binary is the compiler and linker: it shows as a crack, and the checker and stub brackets patch parts of it. The ladder returns in S1, S2, S8, S14 and S15.
2. **The Component Map.** A one-screen system diagram, introduced in S3. Its boxes:
   - Kernel logic, Kernel_Arch with its stubs, and the hardware model.
   - Memory/MPU.
   - Timing: the Analyzer.
   - The Generator, the generated tables, and the binary checkers (Config_Checker, Link_Checker, ELF reader).
   - Protocols and the Partition API.
   - Applications: the demo and PACEMAKER.

   At the start of each body section the map dims except the box being covered, which lifts out and becomes the section's stage.
3. **Evidence Card.** The unit claim of the video. A card with three rows:
   - **Claim:** a plain sentence.
   - **How:** tool badges (Verus · Lean · Kani · checker · rule · mutant · rig).
   - **Assumes:** small text, empty when there is nothing of its own.

   Cards stack in a column as a section proceeds, and every section ends on its stack. In S15 all stacks collapse into the guarantees list.
4. **Rig Bench.** The slate bench from S2: three boards, two of them wired, a J-Link probe on each, and the logic analyzer with eight channels, two of them live. Rig results enter as **Rig Report** panels: a terminal-style card with the run's name (`--isolation`), a PASS or FAIL stamp, three to six key numbers, and the "run on an earlier binary" ribbon in the corner.
5. **Mutant Bug.** A small red bug icon. It crawls into a line of code, the line turns red, the proof's badge flashes, the bug is crossed out with a ✗ "killed", and a counter ticks (915 by the end).
6. **Trust Tag.** A small padlock tag on anything trusted (a `#[verifier::external_body]`, a `trusted` contract, a hypothesis of a theorem). Unlocked padlocks never appear: an item is either proved or tagged.

### Running examples (all from the workspace, checked 2026-12-04)
- **Verus contract (method A):** `plan_frame(floor, bottom, top) -> Option<u32>`. It places a new Job's stack frame. If it returns a frame, the frame is 8-aligned, at or above `bottom`, and `frame + FRAME_BYTES <= floor`; if it returns `None`, one of three stated reasons holds.
- **Verus invariant clause (method B):** `&&& (self.safe_state ==> self.no_release())` in `Kernel::inv_unrecorded`. It was added on 2026-12-04 and is proved of every Kernel state between calls.
- **Trusted Verus specification (method D):** `cell_with_own`, a `#[verifier::external_body]` whose contract says the closure runs once on the cell's value.
- **Lean theorem on extracted code (method E):** `periodic_release_made`. If the compiled `Kernel::periodic_release` returns `k'` for a periodic Task that has no Release pending, outside the safe state, then the scheduler part of `k'` is exactly `make_pending` of the old one.
- **Creusot contract (method I):** `account(p, st, c, instant)` in the pacemaker's pacing step. If the Chamber's report is still unconfirmed, the state is unchanged (`^st == *st`).
- **Kani harness (method J):** `uj_007_frame_layout`, with `let entry: u32 = kani::any();` and so on: a bit-precise check of the exception frame's layout for symbolic inputs.
- **Compile-time rule (method L):** a Critical Section entered twice fails with `error[E0499]`; a `Plain` message type with padding fails a `const` assertion.
- **Figures from the run of 2026-12-04:**
  - Verus verified 353 items on `rsk-logic`, 489 on `rsk-kernel`, 78 on `rsk` and 327 on `rsk-gen`: **1,247 in all**.
  - The Lean build ran **3,779 jobs** with no error.
  - Creusot proved `pm-core` in **197 files** under both solver pairs.
  - The mutation register holds **915 mutants**.
- **Rig figures:** the tables of S2 and S5 to S12, quoted from the rig records, each with its date. None is of the present binary.

---

## S0. Cold open (~45 s)

**Visual.**
- Black screen. One sentence types in, centre: **"Every Job finishes within its bound."**
- A thin amber Timeline slides under it with three Jobs, each finishing before its ▼.
- The sentence lifts off the Timeline and the screen zooms out: under it sits a whole pyramid of smaller claim cards, dozens of them, holding it up.
  - Top row: "the right Task runs", "locks never deadlock", "the clock does not drift".
  - Lower rows: "no overflow", "this register means that", "the chip raises this exception".
- Each card's corner flickers with a tool badge: teal, periwinkle, orchid, tangerine, lilac, and slate for the rig.

**VO gist.** One sentence about a small Rust kernel for a Cortex-M4 microcontroller, IronOxide, and the one claim it exists to make. That claim stands on hundreds of smaller ones, and no single tool can check them all. Some are checked by provers on the source, some by provers on the compiled code, some by programs that read the finished binary, and some can only be measured on real boards. This video is about which is which, how each check works, and what is left assumed. End on the question the whole video answers: *"How do you know?"*

**On screen at the end:** the title card, **Checked Twice**, with the subtitle *What IronOxide proves, what it tests on real boards, and how.*

---

## S1. The proof setup (~3.5 min) *[CP §1]*

*The first of the two setup sections the video opens with. Four provers, what each reads, and what each is good for, in about a minute each for Verus and Lean and less for the other two. Then the three non-prover methods in one beat.*

### S1.1 Why more than one prover (~25 s)
- The **Ladder of Levels** builds shelf by shelf, bottom up: Chip, Binary, Compiled code, Source, Specification.
- VO: a proof is about some text. Verus reads the source, but the board runs a binary, and between the two stand the compiler and the linker. Different tools read different shelves, so each catches what the others cannot see.
- The brackets are not drawn yet: each appears when its tool is introduced.

### S1.2 Verus: contracts on the source (~55 s) *[CP §1 A–D]*
- **What it is.** A verifier for Rust: you write `requires` and `ensures` next to the code, and Verus turns "the body meets its contract, for every input" into SMT problems and hands them to Z3. It also proves, without being asked, that no arithmetic overflows its type, no index is out of range and nothing panics.
- **Visual: the `plan_frame` card.**
  - The signature and its four `ensures` lines, in teal.
  - Animated: a slider runs over `floor`, `bottom` and `top`. A green ✓ stays lit the whole time; the claim is for every input, not for the slider's samples.
- **Ghost erasure.** The teal lines fade out, and what remains is the executable function. "The program that runs is the same text with the ghost parts erased."
- **One invariant for the whole Kernel (method B).**
  - `Kernel::inv` appears as a box that every Kernel function's arrow enters and leaves.
  - The new clause slots in: `&&& (self.safe_state ==> self.no_release())`.
  - VO: add a line to the invariant, and every Kernel function must now prove it.
- **Models (method C).** Three grey blueprint cards: `hw_model.rs` (the NVIC, BASEPRI, the MPU's decision, the exception frame), `stub_model.rs` (the assembly stubs) and `history.rs` (the ghost history of a run). VO: Verus can only read Rust, so whatever is not Rust gets a model written in Verus, and the code is proved against the model.
- **Trusted specifications (method D).** `cell_with_own` with `#[verifier::external_body]`: a Trust Tag clips onto it.
  - VO: a handful of functions are one register access or one instruction, which no Rust proof can see inside. Their contracts are assumed.
  - Every one of them is listed in a register, and `cargo xtask check` fails on any that is not listed.
- **Badge lands:** teal **Verus** bracket over the Source shelf. Caption: `Verus 0.2026.10.04 · Z3 4.16.0`.
- **Counter:** `1,247 verified` (353 · 489 · 78 · 327, for four crates).

### S1.3 Aeneas and Lean: proofs about the compiled code (~1 min) *[CP §1 E–H]*
- **The pipeline, animated left to right:**
  - `crate.rs` → **rustc** → MIR, the compiler's mid-level form, with the ghost code already erased.
  - → **Charon** extracts it.
  - → **Aeneas** translates it into pure Lean definitions (`Sched/Kernel.lean`).
  - → **Lean** checks hand-written theorems about those definitions.
- VO: Verus proves things about the text you wrote. Here the same functions are proved again from what the compiler made of them. Lean is a proof assistant: a person writes the proof, and Lean's small kernel checks every step.
- **The `periodic_release_made` card** (periwinkle). Read it in plain words: "if the compiled release function succeeds for a periodic Task with nothing pending, outside the safe state, the only change is that the Task is now pending."
- **Totality.** Short beat: "this function returns for every input" is itself a Lean theorem. It means no overflow, no bad index and no panic, now on the compiled code (`Sched/CoreTotal.lean`).
- **What Lean adds that Verus cannot do easily.** Four quick tiles, each a single icon plus a caption:
  - **Runs (F).** A transition system written by hand, whose steps are the Kernel's functions; theorems by induction over every run. The deadline theorem lives here (S11).
  - **Assumption classes (G).** The proof takes the hardware's contract as a parameter (`HSpec`, `LSpec`); where the hardware can be built from proven parts, it is.
  - **A machine semantics (H).** The Armv7-M instructions the stubs use, with a decoder. Halfwords read from a linked binary are proved to run to the state the stub model says.
  - **Two provers, one function.** Verus on the source, Lean on the compiled code: a slip in one proof would have to be matched in the other.
- **Badge lands:** a periwinkle **Lean** bracket over Compiled code, and a thin periwinkle bracket reaching down to Binary, labelled "stubs only". Caption: `Charon · Aeneas · Lean 4 · 3,779 build jobs`.
- One small caption on the way out: "Aeneas was first tried on one pure control law; it now carries the Kernel, the drivers, the tables and the tools."

### S1.4 Creusot: proofs about the application (~35 s) *[CP §1 I]*
- **What it is.** A Rust verifier that translates code to Why3, which hands each proof goal to SMT solvers. It handles what application Task bodies use, closures in particular.
- **The `account` card** (orchid), with its `ensures` as a `#[cfg_attr(creusot, …)]` attribute sitting on the real function.
- **Two solver pairs.** Each goal splits into two lanes: the first lane proves it with Alt-Ergo or Z3 only, the second with CVC5 or CVC4 only. Both lanes must end in ✓. VO: a bug in one solver cannot pass a goal on its own.
- **Trust Tag:** the `rsk` API calls appear to Creusot as `trusted` contracts. The Kernel side of those calls is proved with Verus (S9).
- **Badge lands:** orchid **Creusot** bracket over Source, labelled "applications".

### S1.5 Kani: every input, bit for bit, at one size (~30 s) *[CP §1 J]*
- **What it is.** A bounded model checker. `kani::any()` stands for every value at once; the compiled function becomes one logic formula, and CBMC searches it for a counterexample.
- **The `uj_007_frame_layout` card** (tangerine): three `kani::any()` inputs fan out into a cloud of possible values.
- VO: it is bit-precise and checks the compiled code, but only at the sizes of one configuration. Here it is a second check of what Verus proves for every size, and the first check of bit encodings like the MPU's region words.
- **Badge lands:** a dashed tangerine **Kani** bracket over Compiled code. The dashes mean bounded.

### S1.6 Three more ways a claim is held (~30 s) *[CP §1 K–M]*
- **Verified checkers on every build (K), lilac.** Some claims are about one binary, not every input: "this image is the configuration", "no stack overflows". A function proved correct reads the binary at build time, and the build fails on "no". A lilac bracket lands on the Binary shelf.
- **Compile-time rules (L), white outline.** The Rust type checker refuses the program. A card types in `cx.state.lock(|s| cx.state.lock(|t| …))` and a red `error[E0499]` appears.
- **Mutants (M), red.** Not a proof but a check on proofs. A planted bug that a named proof must reject (Mutant Bug motif, first appearance): a bug crawls into `plan_frame`, Verus's badge goes red, ✗ "killed". The counter reads `915`.
- **End state:** the full Ladder with all brackets placed, except the Chip shelf, which stays empty and blinking. VO: "None of this reaches the silicon. For that there is a bench." → S2.

---

## S2. The rig setup (~1.75 min) *[RT §1, intro]*

*The second setup section: the hardware, how one run works, and the honest caveat about dates.*

### S2.1 The bench (~40 s)
- **Visual: the Rig Bench draws in.**
  - Three nRF52840-DK boards labelled **Target**, **Stimulus** and **Spare (not wired)**, each with a J-Link probe cable to a laptop.
  - A logic analyzer: an 8-channel `fx2lafw` box.
- **Wiring animates as the VO names it:**
  - Stimulus **P1.01** → the Target's GPIOTE input, which releases the sporadic Task `pulse`. A pulse travels along the wire.
  - The Target toggles **P1.10** in every `pulse` Job → analyzer **D0**.
  - A mirror of the stimulus → analyzer **D6**.
  - Two traces scroll on the analyzer's screen: D6 pulses and the D0 answers, slightly later.
- Caption: `probe-rs 0.32.0 · sigrok-cli 0.7.2`.
- VO: one fact for the units used from here on. The chip's clock runs at 64 MHz, so 64 cycles are one microsecond.

### S2.2 One run, one command (~45 s)
- A terminal types `cargo xtask hil --release-timing --short`. A horizontal pipeline then lights stage by stage:
  1. **Build** the Application for a named declaration variant.
  2. **Check** the binary: Config_Checker, Link_Checker (lilac chips; these are the K checkers from S1).
  3. **Flash**, then **read the flash back** and compare its hash with the Build_Manifest's (a hash chip with ✓).
  4. **Run.**
  5. **Read the Kernel's records out of RAM over the probe:** the event mirror, a ring of the last 512 Kernel entries, the release-timing record and the Budget accounts.
  6. **Judge:** `rsk-hil` combines those records with the analyzer's capture into a step-by-step report.
- A Rig Report panel assembles at the end as the first example. VO: one rig job at a time; the judge is code, so the verdict does not depend on someone reading a trace.

### S2.3 What the rig is for, and the caveat (~20 s)
- Back to the Ladder: a slate **Rig** bracket lands on the Chip shelf. Two arrows leave it:
  - one to "the hardware model is the chip" (it tests the rules the proofs assume, S8);
  - one to "every time figure" (it measures what the deadline theorem takes as given, S11).
- **The caveat.** A red ribbon, **"run on an earlier binary"**, stamps the corner of the Rig Report. VO: the Kernel's code changed three times on the day of the last records: a refused receive, the safe state, the EasyDMA write service, and deadline and Budget events in the safe state. Every result in this video is of the binary before those changes, and none has yet been repeated. The ribbon stays on every rig panel from here on.

---

## S3. The map (~1 min) *[CP §2–§10 headings]*

**Visual.**
- The Component Map draws in, in the order the video will visit it:
  - **Kernel logic** (rust), with its sub-boxes: scheduler, time base, intake, Budgets, Health Monitor.
  - **Memory and MPU**.
  - **Kernel_Arch**: entry cores, drivers, assembly stubs, and the hardware model as a slate blueprint.
  - **Endpoints, protocols and the Partition API**.
  - **The Generator → generated tables → binary checkers**.
  - **The Analyzer** and the deadline theorem.
  - **Applications**: the demo, and PACEMAKER.
- Each box gets a tiny tool-badge row as it lands, previewing the methods used there (from the "How" columns).

**VO gist.**
- The Kernel is the code that schedules, walls and accounts. The Partitions are the walled-off applications. A Generator turns one declaration into tables, and checkers re-read the binary it produced. The Analyzer bounds response times.
- The video walks the map in that order. For each part it shows what is proved, by what, and what the rig adds.
- Each part ends on a stack of Evidence Cards, and at the end the stacks are gathered into one list.

**Production note.** Keep this section short. Its job is orientation and a first appearance of the Evidence Card: one example card, "a Job's frame is 8-aligned and inside its stack · Verus · —", files into a corner tray.

---

## S4. The Kernel's logic (~2.5 min) *[CP §2, rows 1–3 and 9–11; RT §2 self-test]*

*The pure scheduling logic in `crates/rsk-logic`: no hardware, no assembly. It is the most thoroughly proved part, so its pattern is shown in full once; later sections can move faster.*

### S4.1 Nothing goes wrong in any function (~30 s)
- The crate fans out as a grid of function tiles. A teal wave passes over them (Verus: no overflow, no bad index, no panic, `inv` kept; 353 verified).
- Then a periwinkle wave (Lean on the compiled code: each function returns, from `Sched/Total*.lean`).
- Then a dashed tangerine wave over a subset (Kani: 17 harnesses at the demo's sizes).
- **Evidence Card:** *"No Kernel function overflows, indexes out of range or panics, and every one keeps the invariant."* · Verus · Lean · Kani.

### S4.2 The right Job runs (~45 s)
- Visual: the Priority Ladder from *Never Late* (rungs 1–7, a Kernel rung on top, a copper Ceiling Bar).
  - Three pending dots light. `select` picks one, which glows, and a Job block starts on a small Timeline.
  - A more urgent Release arrives; the running Job is pushed onto a stack, the new one runs, then pops back. Label: "last in, first out".
  - A Critical Section raises the Ceiling Bar, and one lower Critical Section is shown blocking a Release once, never twice.
- Code cards flash in sequence: `select`, `start`, `lock`, `unlock`, `finish_top`, each with a teal ✓ and a periwinkle ✓ (`Sched/Select.lean`, `Sched/Blocking.lean`).
- **Evidence Cards:**
  - *"The Task dispatched is the one `select` returns, and it is eligible."*
  - *"A preempted Job resumes last in, first out."*
  - *"Mutual exclusion holds; the ceiling protocol holds; at most one lower Critical Section blocks a Release."*

### S4.3 Over a whole run (~35 s)
- Visual: a ribbon of Kernel states. Lock, lock, unlock, unlock: the Ceiling Bar rises, rises, falls, falls, and each fall lands exactly on the level it had before the matching lock.
- VO: a statement about one function call is not a statement about a run. Here Verus proves lemmas over a ghost history of the run, and Lean proves the same by induction over the run of the Kernel's functions (`Sched/Restore.lean`, `Sched/RestoreK.lean`).
- **Evidence Cards:** *"The System Ceiling is restored by the unlock that matches a lock."* · *"No deadlock."* (Assumes: only what the boot's own `Config::validate` checks.)

### S4.4 Pause and try (~30 s incl. 4 s gap)
- **Question card:** *"Every Kernel function is proved to return. Why prove the same thing again in Lean?"*
- 4-second countdown ring.
- **Answer:** the two proofs read different text. Verus reads the source; Lean reads what the compiler made of it, through Charon and Aeneas. A mistake would have to slip past both, and each is checked by a different kernel. The Ladder flashes the two brackets on different shelves.

### S4.5 Boot validation, refinement, and the first rig touch (~20 s)
- Quick tiles:
  - *"A configuration `Config::validate` accepts is well formed"* (Verus: `ok ==> self.wf()`; Lean: `Sched/Boot.lean`).
  - *"Slots, Endpoint index state and the event log each behave as their abstract map or sequence"* (Verus `view()`s).
- **Rig Report (self-test):** `cargo xtask hil`, **PASS** (2026-11-16): read-back hashes equal to the manifest's, `RSK-OK` in 9.4 s, 11 pulse Releases counted. VO: the smoke test. The boards are found, the binary is the one built, and the Kernel boots.

---

## S5. Time (~3 min) *[CP §2 rows 4–7; CP §4 time-base row; RT §2 release timing]*

### S5.1 Releases that do not drift (~40 s)
- Visual: an amber Timeline with periodic Releases at O, O+T, O+2T … and a ghost Timeline where each release lands slightly late, so the error accumulates, labelled "drift".
  - The ghost fades; the real Releases snap to O + kT exactly.
- Visual: a ring of timer slots. A sweep hand visits every slot and serves those that are armed and due; unarmed slots stay grey.
- **Evidence Cards:**
  - *"A periodic Task is released at offset + k·period, with no drift."*
  - *"A timer entry serves only armed, due slots, and its sweep reaches every slot."* · Verus (`periodic_release_served` in `timer_event`'s postcondition) · Lean (`Sched/Timer.lean`, `Sched/TimerAll.lean`).
- One-line honesty note on screen, small: "not claimed: that no slot is due when the entry returns (a handler may arm one the sweep has passed; the hardware then re-enters at once)".

### S5.2 A 64-bit clock from a 32-bit counter (~25 s)
- Visual: an odometer of 32 bits rolling over, and a 64-bit odometer above it counting on smoothly.
- **Evidence Card:** *"The 64-bit instant is the true tick count across every wrap."* · Verus (`ArchState::extend`) · Lean (`Hw/TimeBaseProofs.lean`). **Assumes:** two readings less than one counter period apart. Small follow-up chip: "that itself is proved: the Kernel always arms a housekeeping compare within 2,000,000 ticks."

### S5.3 Sporadic arrivals cannot flood (~30 s)
- Visual: an interrupt line receiving a storm of edges. After the first accepted edge, a shutter (the masked line) closes for one MIT; the edges inside it bounce off grey.
- **Evidence Card:** *"A Release is accepted only when none is held and one MIT has passed; the source is masked for one MIT; the number of intakes is bounded."* · Verus (`intakes_linked` is a clause of `inv`) · Lean (`Sched/Intakes.lean`, `Sched/MaskFrame.lean`).

### S5.4 Budgets and deadlines (~35 s)
- Visual: a Budget Meter drains only while its Job's block is running; when a higher Job preempts, the meter freezes. At zero: one red **OVERRUN** stamp, and only one, even though the Job continues to the next entry.
- **Evidence Cards:**
  - *"Time is charged only to the executing Job; an overrun is detected and reported once per Job; an armed Budget slot belongs to the top Job."* · Verus · Lean (`Sched/Overrun.lean`, `Sched/Slots.lean`). **Assumes:** the cycle-counter read (trusted).
  - *"An armed deadline slot belongs to a Task with a Release pending or a Job in progress."* · Verus (carried beside `inv`) · Lean (`Sched/Deadline.lean`).

### S5.5 On the rig: release timing (~50 s)
- **Visual:** the Rig Bench, with the stimulus pulsing and SPIM0 chaining EasyDMA transfers. The bus is shown busy on purpose.
- **Rig Report: `--release-timing`.** Two columns, short (180 s) and hour (3,660 s), both **PASS** (2026-12-04). The numbers fill in row by row:

  | | Short | Hour |
  |---|---|---|
  | Periodic Releases, all at O + kT | 40,487 | 823,330 |
  | Largest release lag (bound 12,500 cycles) | 7,986 cycles · 124.8 µs | 8,866 cycles · 138.5 µs |
  | Hold, the longest a Kernel interrupt waited (bound 11,000) | 6,821 cycles · 106.6 µs | 6,980 cycles · 109.1 µs |
  | Stimulus pulses answered | 9,999 / 9,999 | 203,333 / 203,333 |
  | Pulse to response | 100–12,240 µs, median 2,380 | 100–12,640 µs, median 2,450 |
  | Counter wraps handled | 0 | 13 |
  | Compares left to hardware; closest to the counter | 237,527; 2 ticks | 4,835,881; 1 tick |

- Each "bound" number animates as a horizontal bar, with the measured value as an amber fill stopping short of it.
- **The story beat:** the 13 wraps light up, matching S5.2's odometer. VO: the proof says the clock is right across every wrap; the hour run is where wraps actually happen.
- **The missed pulse.** A side card slides in: the first hour run, 2026-11-01, **FAIL**. One pulse of 203,333 was not answered, 587.879 s in, while every Kernel-side check passed. It was analysed, the Kernel changed, and the run has passed since; the pulse stays recorded as an open observation. The card keeps a red dot.

---

## S6. Faults and the safe state (~2.25 min) *[CP §2 rows 8, 10, 12; RT §2 boot checks, response]*

### S6.1 Containment (~45 s)
- Visual: three Partition columns (sky, rose, sand), each with a few Job blocks, flags, a Budget meter and timer slots.
  - A fault zaps the sand column. The Health Monitor (copper) writes an event into a log first (the event lands in a log strip with a ✓ "recorded first"), then applies the response: sand's Jobs end and its flags reset.
  - The sky and rose columns are outlined in green and freeze-frame with a "=" sign: unchanged.
- **Evidence Card:** *"The event is recorded first; a response other than the safe state changes only its own Partition's Tasks. Other Partitions' Jobs, flags, Budget accounts and timer slots are as they were."* · Verus (`response_applied`, `violation_applied`) · Lean (`Sched/Contain*.lean`, for every state a run reaches).

### S6.2 The safe state really is safe (~35 s)
- Visual: the system drops into the safe state (the whole screen desaturates, with a copper border). Then:
  - a deadline event and a Budget event arrive and bounce off with no effect;
  - a Release tries to start and finds no slot;
  - a Mutant Bug crawls into `serve_slot` and is killed (×2, counter +2).
- **Evidence Card:** *"In the safe state no Release is pending or deferred; a deadline or Budget event served in it takes no effect; an entry that starts in it changes nothing."* · Verus (the invariant clause from S1) · mutants ×2.
- **Handlers of last resort:** a copper funnel. From any Kernel state, even a garbled log index, the handler returns in the safe state. · Lean (`Sched/LastResort.lean`) · Kani (one harness).

### S6.3 On the rig: corrupted boots (~25 s)
- **Rig Report: `--boot-checks`**, **PASS** (2026-12-04). Case tiles flip one by one:
  - case 1, a recorded CPUID that differs → bit 8;
  - case 2, recorded priority bits of 8 against 3 implemented → bit 4;
  - case 3, the wrong clock source → bit 10;
  - case 4, PRIGROUP changed → bit 9;
  - case 11, lazy FP stacking switched on → bit 17;
  - case 12, the main stack overflowing below RAM → HardFault escalated from a BusFault, nothing reported.
- The judge's rule is shown once: safe state, exactly one boot-check bit, no Task released. The unmutated build runs to `RSK-OK`.

### S6.4 On the rig: injected faults (~30 s)
- **Rig Report: `--response`**, **PASS** (2026-11-29): 45 events in the expected order.
  - Faults inject one by one: overruns under each response, a memory fault, an overrun inside a Critical Section, a restart, a stop, the safe state.
  - `part0`, which injects nothing, keeps counting in a side panel: control 190 Jobs (189–190 expected), echo 63, sensor 90, until the safe state at 1.9 s.
- **Finding beat (small card):** a stacking fault left pending behind an entry that ended a Job. Two witness builds reproduced it on the rig (the safe state followed 0.86 ms after an intake's stack violation). It was then fixed.

---

## S7. Walls in memory (~2 min) *[CP §3; CP §4 EasyDMA row; RT §2 isolation, measurement HW-15]*

### S7.1 What the MPU views guarantee (~40 s)
- Visual: a Memory Map column. It shows Kernel RAM (copper), part0/part1/part2 RAM (sky, sand, rose), peripheral windows, and a read-only window.
  - For each Partition, its view highlights as a stencil. The stencils never overlap on a writable byte; none touches copper.
  - Below each stack, a hatched "no write" band.
- **Evidence Card:** *"Partition views share nothing writable; no view grants Kernel memory or a Kernel peripheral; a read-only window is not writable; nothing below a Partition's stack is writable, so a stack overflow faults."* · Verus (lemmas from `PartitionLayout::wf`) · Kani (*"the RBAR and RASR words encode the view, bit for bit"*). **Assumes:** the MPU decides as the hardware model says (tested in S8).
- Kani beat: the 32-bit RASR word is shown as 32 cells; the cells flip through symbolic values, then settle into fields (size, subregions, access) with a ✓.

### S7.2 Buffers, EasyDMA and Kernel RAM (~35 s)
- Visual: a Partition requests an EasyDMA transfer. The Kernel checks `dma_permitted`: an owner's permitted buffer → ✓; another Partition's buffer → ✗.
- **Evidence Cards:**
  - *"An EasyDMA request is granted only for the owner's permitted buffer."* · Verus (`ok == spec_…`) · Kani (`dma_permitted_matches_recomputation`).
  - *"A register write through the EasyDMA service reaches only the caller's own peripheral, never a pointer, count or list register."* · Verus · mutants ×4.
  - *"A Job that writes only what its view grants leaves Kernel RAM as it was, so a stored message is the one a later receive copies out."* · Verus (model lemma) · Config_Checker on each binary · Lean joins the two (`Sched/StorageJoin.lean`).

### S7.3 On the rig: the access matrix (~45 s)
- **Rig Report: `--isolation`**, **PASS** (2026-11-29).
  - Visual: a walker icon per Partition steps through a grid of addresses it must not reach: another Partition's RAM and code, Kernel RAM, Kernel peripherals, below its stack, the read-only window.
  - Every step lands on a red fault spark, followed by "END_JOB".
  - Counters: `part0.control` 27 attempts, 25 faults (23 MemManage, 2 BusFault); `part1.log` 27 attempts, 24 faults; `part2.sampler` 27 attempts, 24 faults. "No walker survived an attempt."
  - EasyDMA row: 5 of 5 bad requests refused (buffer on the stack, in another Partition, in Kernel RAM, past the end of RAM, on an absent channel), and 2 of 2 good ones accepted.
- **HW-15 beat (measurement configuration):** a 64-byte buffer with 8-byte guards drawn on both sides. Four transfers (8 Mbps, 1 Mbps and 125 kbps on SPIM0; 8 Mbps on SPIM1) fill the buffer, and the guards stay untouched ✓. VO: the proofs assume an EasyDMA transfer touches exactly its buffer, and this is where that is checked.
- *Production note:* the matrix counts attempts, not faults; some attempts are expected to succeed silently (for example, reads of a window the view allows). Do not imply that 27 attempts should give 27 faults. Appendix A asks to confirm what the non-faulting attempts were.

---

## S8. Down to the metal (~3 min) *[CP §4; RT §2 hardware-model differential tests]*

*Where the Rust meets registers, instructions and exceptions. The Ladder returns: this section works its lowest three shelves.*

### S8.1 Entry cores over a hardware model (~45 s)
- Visual: the five entry paths fan into the Kernel: supervisor call, interrupt, time base, unwind, fault (plus start and boot).
  - Each core is a copper box sitting on a slate blueprint, the hardware model, with four dials: BASEPRI, the pended vector, the MPU view and the per-level records.
- **Evidence Card:** *"Every entry core: no overflow, no panic; the per-level records agree with the Kernel's preemption stack; BASEPRI is the value the Kernel's state calls for; the one vector pended is the selected Task's; the view loaded is the dispatched Job's Partition's."* · Verus (489 verified, `rsk-kernel`) · Lean (every core returns and keeps the invariant) · Kani (`arch_records_match_the_stack_over_kernel_entries`).
- **Stack exhaustion beat:** a dispatch into a Partition with no stack room is shown as that Partition's fault, not the Kernel's. · Verus (`stack_violation_core`) · a host test runs the real cores through it, since no rig configuration produces that order of Jobs.

### S8.2 The edge of the proofs: trusted leaves (~30 s)
- Visual: zoom into the bottom of the call tree. The leaves are ten trusted functions of `Cm4Hw` (`apply`, `ram_read`, `ram_write`, `now`, `cycles`, …) plus `read`, `write` and `write_u8`, each a single volatile access or instruction. Every leaf gets a Trust Tag.
- VO: below this line there is nothing for a Rust prover to read. Each leaf is stated as one step of the model and assumed, and each has a differential test on the rig.
- Short positive beat: what sits just above the leaves *is* proved. The drivers' register writes (Verus against a register-file model; Lean `Hw/Model.lean`), and that the dispatch from an action to a driver is the model's step (Lean `Sched/ApplyHw.lean`). Also proved: no core changes a line's priority or clears a Kernel vector's enable bit after boot (`Sched/VecPrio.lean`, `Sched/NeverDisabled.lean`).

### S8.3 The hardware model, and testing it against the chip (~45 s)
- Visual: the slate blueprint opens into fifteen rule cards, HW-01 to HW-15:
  - priority encoding (3 implemented bits)
  - execution priority
  - BASEPRI and BASEPRI_MAX
  - PRIMASK and privilege
  - NVIC arbitration
  - the exception frame
  - exception return
  - Handler-mode privilege
  - MPU region match, overlap and subregions
  - eager FP stacking
  - precise BusFaults
  - timer compare and the near-counter rule
  - the cycle counter
  - tail-chaining and late arrival
  - the EasyDMA footprint
- **Model lemmas** flash on three cards (Verus C):
  - *"The NVIC takes the dispatch vector of exactly the Task the scheduling rule admits."*
  - *"A Kernel-level exception is never masked by BASEPRI."*
  - *"A Job cannot set PRIMASK."*
- VO: that the chip *is* this model can't be proved, only tested. So code in the Kernel's two boot phases and in Task probes performs each rule on the real chip and records what happened, and the judge compares that record with the model.
- **Rig Report: Hardware_Model differential tests**, **PASS** (2026-11-29). The rule cards flip green one by one: **14 matched, 0 mismatched**; 3 carry a small "parts not tested" tag. HW-15 points to S7's footprint test.

### S8.4 The assembly stubs, proved from the binary (~45 s)
- Visual: a context switch. A Job's registers (R4–R11, S16–S31, SP, PSP, CONTROL) are packed into a box and saved; another Job runs; the box is unpacked exactly.
- Then the key beat: the halfwords of the *linked binary* scroll by as hex. A periwinkle decoder turns them into Thumb instructions, and every path through the stub is traced to the stub model's final state.
- **Evidence Cards:**
  - *"A resumed Job gets back R4–R11, S16–S31, its stack pointer, PSP and CONTROL."*
  - *"No configurable-priority exception is taken between two instructions of a stub."*
  - *"The Kernel is not re-entered from a Kernel section."*
  - · Verus (the stub model) · Lean (method H: `Sched/StubCode.lean`, `StubRefine.lean`, `StubPaths.lean`, `NoReentry.lean`) · `cargo xtask stubs <binary>` compares any binary with the proved file.
  - **Assumes:** the hand-written Armv7-M semantics is the processor's. It is cross-run against two emulators by a test.
- The Ladder flashes: here the periwinkle bracket reaches down to the Binary shelf and patches part of the compiler crack.

### S8.5 Reset, checksums (~15 s)
- Two quick tiles:
  - *"PRIMASK is held from the reset's first action to the start's clear, and instant 0 comes only after a boot that passed."* · Verus · Lean (`reset_bracket`) · Link_Checker checks `Reset` masks interrupts first in each binary.
  - *"The Kernel's and the Config_Checker's CRC-32 cover a stated image, every field once and in order"*, both against one Lean definition (`Tools/CrcSpec.lean`).

---

## S9. Messages, protocols and the API (~2 min) *[CP §4 Endpoint and SVC rows; CP §9]*

### S9.1 Endpoint services (~35 s)
- Visual: a Kernel-owned mailbox (copper) between two Partitions.
  - An accepted send appends at the back; an accepted receive takes the oldest and delivers the whole message.
  - A refused send bounces, and every channel stays as it was (a "=" overlay).
  - A Partition stop empties its channels, and the peer's flag turns on ("PeerChanged").
- **Evidence Card:** *"An accepted argument names a real Endpoint, role and permitted buffer; send appends; receive takes the oldest, whole; a refused operation changes no channel; a stop or restart empties the Partition's channels and flags the peers."* · Verus (`endpoint_send_core`, `endpoint_recv_core`) · Lean (`Sched/Endpoint*.lean`, on the compiled cores). Small print: the raw byte copy itself is proved in Verus only, since no translation reaches it.

### S9.2 One specification for both sides of a supervisor call (~30 s)
- Visual: a supervisor call drawn as a bridge. On the left, the Partition API (`crates/rsk`) builds a request word; on the right, the Kernel's handler decodes it.
  - A single document card, `svc_abi`, sits in the middle with arrows to both sides: "both sides are proved against this one predicate".
- **Evidence Card:** *"Each API operation issues its service's call with a request word from which the Kernel reads back the same Endpoint, role and channel; the reply is read as the Kernel's codes mean; the call number is read only from an address checked to be in flash."* · Verus (78 verified on `rsk`, plus `svc_served` on the Kernel). **Assumes:** that a supervisor call of a Job is one run of the Kernel's handler (ten trusted call specifications; the stub-to-handler composition is proved in Lean up to the Rust half).
- Also: *"`Shared::lock` runs the closure once between lock and unlock; an EasyDMA buffer's bytes are reachable only when no transfer holds it."*

### S9.3 Protocols cannot deadlock (~25 s)
- Visual: a three-party protocol diagram (alpha, beta, gamma) with message arrows. The Protocol_Checker explores every reachable configuration as a small graph, and no node is red (deadlocked).
- **Evidence Card:** *"A multiparty Protocol the checker accepts has no reachable deadlocked configuration; projection and the role operations are the specification's."* · checker on every build (K) · Verus · Lean (`Proto/*.lean`).

### S9.4 The type checker as a prover (~30 s)
- Visual: six small code fixtures, each slamming into a red compile error:
  1. a Resource entered twice → `E0499`;
  2. a reference escaping its Critical Section;
  3. an undeclared Resource;
  4. a role operation its state does not allow (the method simply does not exist);
  5. a role value used twice (moved);
  6. a `Plain` type with padding → a failed `const` assertion.
- Then the rule-abiding twins compile ✓.
- **Evidence Card:** *"API misuse does not compile."* · compile-time rules · a fixture workspace of 21 crates checks that each rule-breaker fails with the named error and each rule-abider compiles.

---

## S10. From declaration to binary (~2.75 min) *[CP §6, §7, §8; RT §2 stack painting, nightly]*

### S10.1 The Generator does arithmetic you can trust (~35 s)
- Visual: a declaration card (lilac) passes through the Generator, and numbers spill out: priority bytes, Ceilings, region sizes, timer-slot plan, lock-stack capacity.
- **Evidence Card:** *"Priority bytes, Ceilings, region sizes, time scaling (rounded in the safe direction), the timer-slot plan and the lock-stack capacity are computed as stated, with no truncation."* · Verus (327 verified) · Lean (`Tools/Gen*.lean`).

### S10.2 It refuses what it should, and says what it did (~40 s)
- Visual: three gates the declaration passes through. A failing configuration is stopped at a gate, and nothing is emitted.
  - **`accept`:** true exactly when the numeric conditions hold.
  - **`own_accept`:** true exactly when ownership holds: names, peripherals, interrupt lines, Resources, Endpoint ranges, gating order with no cycle, chains and the receive-first rule.
  - **`plan_check`:** the memory plan's regions are disjoint, aligned, inside the Target's memory, and nothing writable lies below a stack.
- Then a **`derives` comparison** runs on every generation: "what was derived is what was declared, field by field".
  - Small print, one-sided: that it never refuses a correct derivation is shown by runs, not proved.
- **Evidence Card** · checker on every build · Verus · Lean on `accept` · mutants.
- **Not proved, said plainly:** the parsing, the diagnostics and the emitted text. The Config_Checker reads the result back instead (next beat).

### S10.3 The tables and the image (~25 s)
- Visual: 14 small configuration tiles (the demo, the rig variants, the pacemaker builds). Each gets a periwinkle ✓ for its table accessors in Lean (`Tab/<Configuration>/Proofs.lean`).
- **Evidence Card:** *"Each table accessor returns for every argument; a dispatch binding names a real Task and one of the board's lines; the image the Config_Checker reads is the image of the `CONFIG` the Kernel runs from."* · Lean (the last by evaluation in Lean's kernel) · a compile-time assertion in the generated crate.

### S10.4 Checkers that read the binary (~40 s)
- Visual: an ELF file opens like a drawer. Three readers step in.
  - **ELF reader:** every read is in bounds; a symbol found has the name asked for. (Verus · Lean)
  - **Config_Checker:** the image decoders return for every input and accept exactly the encoding of what they return; storage placed as required; vector table, zero table and peripheral windows as the Task Model says. (Verus · Lean · 23 configuration mutants)
  - **Link_Checker:** its decoder reads each instruction's effect on SP exactly as the Lean machine semantics executes it. When its check says yes, no run of a function's body takes SP further than the recorded frame, and call-graph walks stay within the recorded usage. (Verus · Lean `flow_ok_sound`, `mrun_within_frame`, `check_walk_within_usage`.) An instruction it cannot read leaves the function without a bound, and the build fails.
- **Evidence Card:** *"No function's frame, and no chain of calls, exceeds the stack it runs on."* · checker on every build.

### S10.5 On the rig: stack painting, and a campaign that caught a checker (~35 s)
- **Rig Report: `--stack`**, **PASS**. Stack regions are painted with a pattern, the app runs, and the regions are read back; the painted "high-water" line stays below the Link_Checker's bound line.

  | Configuration | Kernel main stack: used / bound (available) | Partitions: used / bound |
  |---|---|---|
  | measure (2026-11-16) | 2,268 / 3,928 (5,564) | 280 / 2,088 · 184 / 256 · 208 / 2,056 |
  | stress, short (2026-12-04) | 1,268 / 4,576 (4,944) | 152 / 1,880 · 176 / 280 · 336 / 2,008 |

- VO: painting gives a lower bound, the deepest use seen. The checker gives an upper bound. They must not cross.
- **The nightly campaign** (`cargo xtask nightly`: the verification job, then the hour-long timing and stress runs). A red card: on 2026-11-27 it caught the Link_Checker's decoder under-counting a class of stack frames by about 1,700 bytes, and the main-stack bound on four rig builds. Both were fixed. VO: the checkers are checked too. Campaigns on 2026-11-18, 11-27 and 12-04 each failed on something they then led to fixing.

---

## S11. The deadline theorem (~3.5 min) *[CP §5; RT §2 stress, measurement, cycles]*

*The top of the pyramid from S0. The theorem, how it is built in layers, exactly what it assumes, and how the rig provides those assumptions.*

### S11.1 The Analyzer (~35 s)
- Visual: the response-time recurrence iterates on screen: R = C + B + O + Σ ⌈(R + J)/T⌉·C. A number climbs 3 → 4 → 4 and stops: "least fixed point".
- **Evidence Card:** *"The response time reported is the least fixed point of the recurrence; the blocking, overhead and interference terms are as specified; the verdict follows."* · Verus · Lean (`Rta/*.lean`).
- Small print: the front end's input refusals and name resolution are proved; the JSON readers and the report text are not.

### S11.2 Property 18, in layers (~60 s)
- **The statement, large:** *"A Task the Analyzer reports schedulable with bound R has every Job finished within R."*
- Visual: four stacked layers, each a periwinkle slab that slides under the one before:
  1. **over an abstract run** (`Sched/Link.lean`);
  2. **over the Kernel's extracted functions**, with the compiled input check's answer in place of the input hypotheses (`property18_kernel_checked`);
  3. **over entries**;
  4. **over a machine with the interrupt controller's pending bits, from reset** (`property18_from_reset`).
- VO: each layer brings the statement closer to the real machine. Lean only, because it is a statement about runs.

### S11.3 What it supposes (~45 s)
- The theorem card flips over to show its hypotheses as four Trust Tags:
  1. each arrival is served within its jitter;
  2. a Job needs no more than its Budget;
  3. each Kernel section is within its measured bound;
  4. the run follows the execution (`Follows`, or `Along` for one execution).
- **The finding beat (the most surprising story in the video):** `Sched/FollowsFinding.lean` *proved* that `Follows`, as first stated, holds of **no** all-sporadic configuration. The assumption could never be met, so for those configurations the theorem said nothing.
  - Visual: the `Follows` tag cracks; `Along` replaces it. Two "witness" chips land under it: one entry that observes the time base, and a Release followed by a dispatch at the level of the Kernel's functions (`Sched/WitnessRelease.lean`).
  - VO: a proof can rest on an assumption that is never true. Here a proof caught one.
- **"Every time bound: nothing proved."** A slate card: no static execution-time analysis. All times are measured on the rig. Arrows run from hypotheses 1–3 to the bench.

### S11.4 Pause and try (~30 s incl. 4 s gap)
- **Question card:** *"The hypotheses say a Job needs no more than its Budget. What happens on the real board when one doesn't?"*
- 4-second countdown ring.
- **Answer:** the Kernel detects the overrun and applies that Partition's response, which S5 and S6 proved. The theorem stops covering that Task's Job, and the containment proofs keep it from spreading. The next beat tests exactly that.

### S11.5 On the rig: stress (~45 s)
- **Rig Report: `--stress`**, short (180 s) and hour (3,660 s), both **PASS** (2026-12-04).
  - Visual: lower-criticality Tasks overrun on purpose (red Budget meters at zero), and the stimulus storms `pulse` faster than its 15 ms MIT. Meanwhile `part0` (sky) runs on, untouched.

  | | Short | Hour |
  |---|---|---|
  | `part0.control`: Jobs · longest response · WCRT | 18,000 · 0.767 ms · 8.717 ms | 366,000 · 0.767 ms · 8.717 ms |
  | `part0.echo` | 5,999 · 0.319 ms · 9.128 ms | 121,999 · 0.375 ms · 9.128 ms |
  | `part0.sensor`, longest response | 5.930 ms | 5.970 ms |
  | Storm: intakes against 15 ms MIT windows | 11,944 of at most 12,001 | 242,850 of at most 244,001 |
  | Intake handler (bound 2,600 cycles) | ≤ 2,296 cycles · 35.9 µs | ≤ 2,296 cycles |
  | Largest release lag (bound 12,500) | 9,492 cycles | 10,708 cycles |
  | Hold (bound 11,000) | 7,450 cycles · 116.4 µs | 7,450 cycles |

- **The honest line:** the Analyzer's verdict on the stress configuration as a whole is **FAIL**. `part1.log` and `part2.sampler` are not schedulable, by design of the scenario. What the run claims is the protected Partition, whose measured values must keep a 15 % margin (25 % elsewhere).
- Visual: a "FAIL by design" stamp on the two unprotected rows, in muted red, and a green outline around `part0`.

### S11.6 On the rig: the numbers the theorem takes (~30 s)
- **Measurement configuration**, **PASS** (2026-12-04): the configuration every Kernel timing parameter and execution time is measured on. 40,495 Releases; largest lag 5,964 cycles (93.2 µs); hold 5,784 cycles (90.4 µs); 9,999 of 9,999 pulses answered, median 110 µs. An arrow carries these into hypothesis 3's Trust Tag.
- **Cycle attribution, `--cycles`:**
  - Visual: two Tasks spin the same fixed loop, one preempted and one not. If a Job is charged only its own cycles, their mean accounts should agree.
  - **Floating-point variant: PASS**, 10.86 % against 15 %.
  - **Plain variant: FAIL, open** (2026-12-04): 12.14 % against 10 %. A Job's account also includes the Kernel entries that interrupt it without a switch, about 3,500–3,700 cycles each. A change to the judgement is queued and not started.
  - The red dot stays on this card. The per-entry difference becomes the parameter **Δ_entry**: 2,837 cycles plain, 2,965 cycles FP.

---

## S12. Proofs about applications (~2.25 min) *[CP §10; RT §3]*

### S12.1 The demo's Partitions (~30 s)
- Visual: the demo's Task bodies (`control`, `echo`, `sensor`, …) as orchid code cards. Each loop carries a `variant` badge (it terminates), and each Resource its declared invariant (`in_cs: v@ <= 1`).
- **Evidence Card:** *"Partition code meets its declared contracts and invariants; every loop terminates within its declared bound; no overflow."* · Creusot (26 members, each under two solver pairs). **Assumes:** the `rsk` API's contracts (trusted on this side, proved on the Kernel's).

### S12.2 PACEMAKER (~55 s)
- Visual: a heart outline with two Chambers (atrium, ventricle) and a pacing lead. The pacemaker application runs as Partitions: therapy, comms, diag.
  - On a cardiac Timeline, a minimum-spacing window ("upper-rate interval") and a maximum-gap window ("escape interval") are drawn around each ventricular Pace.
- **Evidence Cards** · Creusot (`pm-core`, 197 files, both solver pairs, run 2026-12-04):
  - **P1:** *"No ventricular Pace within the upper-rate interval."*
  - **P2:** *"A Pace is pending within the escape interval, across changes of State and commands."*
  - *"The instructions the step returns are those of the Pace its state has pending; a frame the decoder returns had its CRC; only a Pace a compare can have delivered is accounted."*
  - **P8** (on `pm-hw` and the therapy Partition): *"the PVARP is extended in at most one of two successive cycles"*, kept as the declared invariant of the Resource `timing` by every Critical Section.
  - **Assumes:** two suppositions not yet discharged for every Mode (`url_floor`, the order of events). The registers' behaviour.
- **The tested, not proved, beat:** *"An unconfirmed Chamber has a report to come"* is not proved. A randomized test of `step` against a model of the driver checks it in ten Modes, and it found finding **B52** in the old `step`. The card is outlined in amber, not green: tested.

### S12.3 On the rig: a heart simulator (~40 s)
- Visual: the Rig Bench again, with the Stimulus board relabelled **heart simulator**. The analyzer captures the pace and sense lines, and a judge written from the requirements reads the capture.
- A record shelf fills with labelled binders:
  - E1 single-Chamber pacing over the parameter table (37 runs);
  - inhibition window (24);
  - hour-long VVI and DDD (2 + 1);
  - E2 dual-Chamber, 613 Paces judged against their due instants (16);
  - the programmer link (2–4 each);
  - E3 injected faults (16);
  - E4 rate-adaptive, hysteresis, smoothing, atrial tachycardia response, noise (29);
  - E5 magnet, battery, temporary pacing (12).
- Every binder is stamped **PASS**, with a ribbon: "runs from 2026-11-22 to 11-29; the pacing step changed on 12-04 (B52); not repeated since".
- Measured: release lag ≤ 108.0 µs; sense edge to the Kernel's timestamp ≤ 64.4 µs; hold ≤ 81.4 µs; longest responses `pace` 0.363 ms, `sense_v` 0.521 ms, `sense_a` 0.482 ms, `control` 1.080 ms.
- Small print on screen: the medical framing is an experiment in specification and verification, not a medical device.

---

## S13. Keeping the proofs honest (~1.25 min) *[CP §1 M; RT §2 coverage; CP intro figures]*

**Visual and beats.**
- **The question:** a green ✓ is easy to get if the statement says nothing. Example on screen: `ensures true` gets a ✓ and is useless.
- **Mutants.** The Mutant Bug motif runs as a montage. Bugs crawl into Rust source, into Lean files, into the Generator, into a configuration, and each is killed by its named proof or checker.
  - The counter spins up to **915**.
  - The `cargo xtask mutations` terminal prints a few "killed" lines.
  - VO: every proof has at least one planted bug it must catch, which shows its statement constrains something.
- **Disjoint solvers and two provers.** A reminder chip from S1: every Creusot goal is proved twice by disjoint solver sets, and the Kernel's functions are proved by both Verus and Lean.
- **Registered assumptions.** Each Trust Tag is listed in a register, and `cargo xtask check` fails on an unregistered `external_body`. Shown as a padlock dropping into a ledger.
- **Coverage on the rig.** `--coverage` reruns the rig cases on an instrumented build and merges the counters into a source-coverage report. All six recorded runs PASS (2026-12-04). VO: it measures which lines the rig actually exercised.

---

## S14. What no proof covers (~1.75 min) *[CP §11; RT §4]*

*Shown before the guarantees, so the guarantees are read with their edges in view.*

**Visual.** The Ladder of Levels one last time, with every bracket in place. Now the gaps light up in red outline, one per beat, each with what stands in for a proof.

| Gap | On the Ladder | What stands in |
|---|---|---|
| The compiler, assembler, linker; the provers' own soundness; the Aeneas translation | The crack between Compiled code and Binary; a halo around every bracket | Assumed. Reduced where a checker reads the binary (stubs, stack use, layout, images) and where two provers prove the same function |
| That the chip is the hardware model | Between Binary and Chip | One differential test per rule on the rig (S8) |
| Every Kernel overhead, execution time and jitter | An amber cloud over the Chip shelf | Measurement on the rig (S11) |
| The model's side of a run: arrivals, the execution a Job needs, that the run follows the machine | Property 18's Trust Tags | Hypotheses of the theorem |
| JSON readers, report texts, `main` functions, the Generator's parsing and emission | Small grey boxes off to the side | Tests and read-back |
| The Profile lint's completeness (does it catch every rule-breaker?) | A grey box beside the Generator's | A conformance suite |
| Test tooling (`rsk-hil`, `rsk-loom`, `rsk-model`, `rsk-wcet-agent`, `rsk-digest`, `xtask`) | Outside the frame | Their own tests; none runs in the product |
| That the specification says what was meant | The top shelf, white | Nothing mechanical: reading, and one shared statement where both sides use it (`svc_abi`, the CRC definition) |

**Then: what the rig does not show** (slate list, quick):
- anything about the present binaries, until the runs are repeated;
- the chain case of a stack exhaustion (no declared configuration produces it; run on the host instead);
- the lockup reset after a main-stack overflow, with a probe attached;
- that an ENABLE write of 0 moves no byte, and the EasyDMA write service's new refusal;
- a late ventricular report in the pacemaker (B52), which needs a `pace` Job hundreds of milliseconds late;
- **a worst case**. Every timing figure is the largest seen in a run, not a bound.

**VO close.** None of this is hidden. Every gap is written down next to the claim it limits, which is what makes the list that follows worth reading.

---

## S15. The guarantees (~2 min) *[synthesis of CP §2–§10]*

**Visual.** All the Evidence Card stacks from S4–S12 fly in from the edges and merge. Each merged group collapses into one line of a single list, with its tool badges at the right. The list builds top to bottom, one line per VO sentence. The final frame holds the whole list, under the heading **"Proved"**, with the footnote *"of the source and the compiled code; under the assumptions shown; with times measured on the rig."*

**The list (final on-screen wording; each line ≤ 2 rows):**

1. **The Kernel cannot crash.** No Kernel function overflows, indexes out of range or panics; every entry returns and keeps the Kernel invariant. *(Verus on the source · Lean on the compiled code · Kani)*
2. **The right Job runs.** The dispatched Task is the most urgent eligible one; a preempted Job resumes last in, first out; the interrupt controller takes exactly the vector the scheduler chose. *(Verus · Lean · hardware model)*
3. **Locks are safe.** Mutual exclusion and the ceiling protocol hold; the System Ceiling is restored at every matching unlock; there is no deadlock; at most one lower Critical Section blocks a Release. *(Verus · Lean over every run)*
4. **Time is kept.** Periodic Releases fall at offset + k·period with no drift; every armed, due timer slot is served; the 64-bit clock is exact across counter wraps. *(Verus · Lean)*
5. **Sporadic work cannot flood.** A sporadic Release is accepted at most once per MIT, its interrupt is masked in between, and the number of intakes is bounded. *(Verus · Lean)*
6. **Budgets are enforced.** Time is charged only to the Job executing; an overrun is detected and reported once per Job. *(Verus · Lean)*
7. **Faults stay where they start.** A fault is recorded first; its response changes only its own Partition; the safe state releases nothing; the last-resort handlers reach the safe state from any Kernel state. *(Verus · Lean · Kani · mutants)*
8. **Memory is walled.** No two Partitions share writable memory; no Partition reaches Kernel memory or Kernel peripherals; a stack overflow faults; EasyDMA moves only the owner's permitted buffers; a Job cannot disturb Kernel RAM. *(Verus · Kani, bit for bit · Config_Checker per binary · Lean)*
9. **Context switches are exact.** The stubs' machine code, read from the linked binary, restores every saved register; no exception splits a stub; the Kernel is never re-entered; reset masks interrupts before anything else. *(Lean machine semantics · Verus stub model · Link_Checker)*
10. **Messages and protocols behave.** Endpoints deliver whole messages, oldest first; a refused operation changes nothing; the API and the Kernel read every call the same way; an accepted protocol cannot deadlock; API misuse does not compile. *(Verus · Lean · Protocol_Checker · compile-time rules)*
11. **The binary is the declaration.** Nothing is generated for a configuration outside the rules; what is derived is what was declared; the memory plan is disjoint and aligned; the image the checker reads is the configuration the Kernel runs; no stack can overflow its bound. *(verified checkers on every build · Verus · Lean)*
12. **Deadlines are met.** A Task the Analyzer reports schedulable with bound R finishes every Job within R, from reset, on a machine with the interrupt controller's pending bits, given the measured times and the run's hypotheses. *(Lean · Verus for the Analyzer)*
13. **Applications meet their contracts.** Partition bodies keep their Resources' invariants, terminate their loops and never overflow; the pacemaker never paces the ventricle inside the upper-rate interval and always has a Pace pending within the escape interval. *(Creusot, two solver pairs)*

**VO gist.**
- Read the lines briskly, a sentence each; don't read the badges.
- Then the close: *"Thirteen guarantees, each with its proof and each with its edges written down. Verus checked the code as written, Lean checked it as compiled, the checkers re-read the binary, and real boards measured the rest. Checked twice."*

**Final frame.** Title card **Checked Twice** fades in under the list, and the list dims behind it. Hold ~1.5 s.

---

## Appendix A: Facts to confirm before building

1. **The Kani harness count on `rsk-logic`.** The components list says 17 harnesses; the assumptions list (2026-12-01) says 15. The outline uses 17, the newer figure. Confirm with `grep -c 'kani::proof' crates/rsk-logic`.
2. **The demo Partition under one solver pair.** "Run today" figures say one demo Partition was proved with one solver pair (51 files) on 2026-12-04, while the verification job proves every member under two. The video says "each under two solver pairs" of the verification job, which was not re-run on this tree. Keep that wording, or add "by the last verification job".
3. **The non-faulting isolation attempts.** For example, part0's 27 attempts gave 25 faults. Find out what the other 2 were (expected silent reads?) so S7.3's VO says it correctly. Rig record: `docs/hil/` isolation file.
4. **"3 with parts not tested"** in the differential tests. Name which three rules, for the small tags in S8.3.
5. **The 14 configurations** of the generated tables: list them for the S10.3 tiles.
6. **The Property 18 name.** The source calls it "Property 18" (from the design's numbering). On screen, decide between showing "Property 18" (it appears in theorem names such as `property18_from_reset`) or calling it "the deadline theorem" and showing the number only in file names. The outline uses both; see Appendix D.
7. **The response-time recurrence** drawn in S11.1. Check it against the Analyzer's actual terms in `rta.rs` and `terms.rs`: blocking B, overhead O, jitter J and the intake terms. Draw the real form, not a textbook one.
8. **Rig dates.** Each table above quotes the record's last commit date, which is on or after the run. Show them as "recorded 2026-12-04", not "run 2026-12-04".
9. **The pacemaker's origin.** The application follows a published pacemaker specification (`docs/pacemaker/PACEMAKER.pdf`). Decide whether to name the source on screen. Default: don't name the organisation; say "a published pacemaker specification". Also keep the "not a medical device" line.
10. **Rig-result freshness.** If any rig run is repeated on the present binary before the build, update the tables and drop the ribbon on those panels.
11. **The clock rate.** 64 MHz gives 64 cycles per µs, consistent with the source's pairs (7,986 cycles = 124.8 µs). Confirm, since S2.1 states it.
12. **The B52 summary wording.** Check `docs/pacemaker/findings.md` B52 to phrase S12.2's one-line description correctly.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Verus | VEER-us | "Veerus" |
| Aeneas | ih-NEE-us | "Aeneas" (check it; else "Ee-nee-us") |
| Charon | KAIR-on | "Kairon" |
| Creusot | kruh-ZOH | "Kruh-zoh" |
| Kani | KAH-nee | "Kahnee" |
| Lean | leen | "Lean" |
| Why3 | why three | "Why three" |
| Z3, CVC5, CVC4 | zee three; C-V-C five; C-V-C four | "Zee three", "C-V-C five" |
| Alt-Ergo | alt-ER-go | "Alt-Ergo" |
| CBMC | C-B-M-C | "C-B-M-C" |
| SMT | S-M-T | "S-M-T" |
| MIR | mir (one word) | "the compiler's mid-level form", or "M-I-R" if needed |
| nRF52840 | N-R-F fifty-two eight-forty | as *Never Late* |
| BASEPRI, PRIMASK, FAULTMASK | base-pri, pri-mask, fault-mask | "base-pree", "pree-mask" |
| NVIC | N-V-I-C | "N-V-I-C" |
| MPU | M-P-U | "M-P-U" |
| RBAR, RASR | R-bar, R-A-S-R | "R-bar", "R-A-S-R" |
| EasyDMA | easy D-M-A | "Easy D-M-A" |
| SPIM0 | spim zero | "S-P-I-M zero" |
| GPIOTE | G-P-I-O-T-E | "the G-P-I-O-T-E input", or just "an input pin" |
| J-Link | jay-link | "J-Link" |
| probe-rs | probe R-S | "probe-R-S" |
| sigrok | SIG-rock | "Sigrok" |
| PVARP | PEE-varp | "P-V-A-R-P" (safer) |
| VVI, DDD | V-V-I, D-D-D | spelled out |
| WCRT | worst-case response time | always said in full |
| Δ_entry | delta entry | "delta entry" |
| µs | microseconds | always in full |
| QEMU | (as *Never Late*: one word) | — |
| `cargo xtask` | cargo x-task | "cargo x-task" |

## Appendix C: Build plan

1. **Storyboard.** About 60 frames, built with *Never Late*'s `storyboard/draw.js` kit plus new helpers:
   - `ladder5`, the Ladder of Levels, with brackets as hooks;
   - `ecard`, the Evidence Card;
   - `rigbench`, the Rig Bench (boards, probes, analyzer, traces);
   - `rreport`, the Rig Report panel, with its ribbon;
   - `mutant`, the bug;
   - `trust`, the padlock tag;
   - `pipeline`, the Charon → Aeneas → Lean pipeline and the HIL run;
   - `badge`, the tool badges.

   Reuse the Timeline, Priority Ladder, Budget Meter, Memory Map and mailbox helpers as they are.
2. **Narration.** `narration/main/FNN.txt` with `{cue}` markers; two `<gap 4>` pause beats (S4.4, S11.4). Mild tags only, no [whispers]. Test on eleven_v3, final on eleven_v4 with Clyde.
3. **Deck.** The *Never Late* pipeline unchanged: `tools/tts.mjs` (with its retries), `tools/build-index.mjs`, `lib/player.js`, `scenes/common.js` plus new verbs:
   - `bracket` (a bracket snaps onto shelves);
   - `cardIn` (an Evidence Card files into its stack);
   - `kill` (the mutant crawl, ✗ and counter tick);
   - `ribbon` (the earlier-binary ribbon slaps on);
   - `tableFill` (Rig Report rows fill in with bound bars).
4. **Checks.** Screenshot every motion step; confirm no frame shows a source-doc reference; confirm every rig panel has the ribbon.

## Appendix D: Decisions

- **Order.** The video opens with the two setups (S1 provers, S2 rig), as asked, then orients with the map (S3). The body pairs each component's proofs with the rig tests that bear on it, rather than doing all proofs and then all tests. This keeps "proved" and "measured" side by side for each claim, which is the video's point.
- **Trust base before guarantees.** S14 (what no proof covers) comes immediately before S15, so the closing list is read with its limits fresh, and the list's footnote can be short.
- **Guarantees list: proved items only.** Measured facts, such as release lag and intake-handler time, are not in the list. They appear in S14 and S11 as what the theorem takes. Tested-only items (the B52 invariant, coverage) are also excluded. Thirteen lines; if the final cut needs fewer, merge 4+5 and 9+1.
- **Naming the deadline theorem.** Say "the deadline theorem" in the VO; show "Property 18" on screen only where a theorem name contains it.
- **Split option.** After S9: part 1, "Proving the Kernel" (S0–S9, ~18 min), and part 2, "From declaration to deadline" (S10–S15, ~15 min). Part 2 would need a 30 s recap of the setups and the Ladder.
- **Pause beats.** Two, not three: this video is denser in claims and lighter in worked problems. Both questions ask "why", not "compute this".
- **Open failures shown as failures.** The plain cycle test (FAIL, open), the first hour run's missed pulse, and the stress configuration's by-design Analyzer FAIL are shown in red with their explanations. They are not hidden.

## Appendix E: Coverage of the sources

| Source part | Outline beats |
|---|---|
| CP intro, "where the figures come from" | S1 counters, S13, Appendix A.2 |
| CP §1 A–D (Verus) | S1.2 |
| CP §1 E–H (Aeneas, Lean) | S1.3 |
| CP §1 I (Creusot) | S1.4, S12 |
| CP §1 J (Kani) | S1.5, S4.1, S7.1 |
| CP §1 K–M (checkers, rules, mutants) | S1.6, S9.4, S10, S13 |
| CP §2 every function; boot validation; refinement | S4.1, S4.5 |
| CP §2 scheduler; scheduler over a run | S4.2, S4.3 |
| CP §2 time base; intake; Budgets; deadline events | S5.1, S5.3, S5.4 |
| CP §2 safe state; Health Monitor; last resort | S6.1, S6.2 |
| CP §3 layout and MPU; buffers; Kernel RAM; stack use | S7.1, S7.2, S10.4 |
| CP §4 entry cores; stack exhaustion | S8.1 |
| CP §4 EasyDMA services | S7.2 |
| CP §4 Endpoint services; SVC interface | S9.1, S9.2 |
| CP §4 drivers; hardware trait; volatile accesses | S8.2 |
| CP §4 hardware model | S8.3 |
| CP §4 assembly stubs | S8.4 |
| CP §4 shells and reset; checksums | S8.5 |
| CP §4 time base wrap | S5.2 |
| CP §5 Analyzer core and front end | S11.1 |
| CP §5 Property 18; its suppositions; time bounds | S11.2, S11.3 |
| CP §6 generated tables | S10.3 |
| CP §7 Generator | S10.1, S10.2 |
| CP §8 Config_Checker, Link_Checker, ELF reader, Profile lint | S10.4 (the lint: one line in S14, "conformance suite, not proved complete") |
| CP §9 Protocol_Checker; Partition API; RoleSlot/PerTask; API rules | S9.2, S9.3, S9.4 |
| CP §10 demo Partitions; PACEMAKER pm-core, pm-hw, therapy, comms, diag; ControlLaw | S12.1, S12.2 (ControlLaw: one line in S1.3, "Aeneas was first tried on one pure control law") |
| CP §11 what no proof covers | S14 |
| RT intro (earlier binaries) | S2.3, the ribbon on every panel |
| RT §1 the rig | S2.1, S2.2 |
| RT §2 self-test | S4.5 |
| RT §2 hardware-model differential tests | S8.3 |
| RT §2 boot checks | S6.3 |
| RT §2 isolation | S7.3 |
| RT §2 fault responses (and the stack-probe witnesses) | S6.4 |
| RT §2 release timing (and the missed pulse) | S5.5 |
| RT §2 stress | S11.5 |
| RT §2 measurement (and HW-15) | S11.6, S7.3 |
| RT §2 cycle attribution | S11.6 |
| RT §2 stack painting | S10.5 |
| RT §2 coverage | S13 |
| RT §2 nightly campaign | S10.5 |
| RT §3 PACEMAKER rig | S12.3 |
| RT §4 what the rig does not show | S14 |
