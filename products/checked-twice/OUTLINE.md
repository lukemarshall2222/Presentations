# Checked Twice
### What IronOxide proves, what it tests on real boards, and how
*An explainer built from two sources in the IronOxide workspace: `docs/components_and_proofs.md` (what is proved of each component, and how) and `docs/rig_tests.md` (the hardware-rig tests and their results so far), both dated 2026-12-04. Supporting facts (tool versions, solver pairs, the hardware rules, the pacemaker properties) were checked in `docs/verification_plan.md`, `docs/proofs_and_assumptions.md` and `docs/pacemaker/proofs.md` on the same day. Facts, numbers and corrections are the old outline's (Appendix A). This line is production metadata only: the screen and the voice never cite a source.*

A rendered video (Remotion, 1920×1080) of 65 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 65 files `F01.mp3` … `F65.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It reintroduces every term it uses and assumes no other video; nothing on screen says "part", "last time" or "as we saw". It teaches the material without pointing at its sources: the screen and the voice never say "this document", "the components file", "section 4" or "row 7", and tags like *[CP §4]* (components and proofs) and *[RT §2]* (rig tests) are production notes only.
  - Requirement numbers (`R9.10`), task numbers (`task 7.3`), register IDs (`TBR-02`), hardware-rule IDs (`HW-04`) and finding IDs (`B52`) appear only inside a report or record the screen is showing, never spoken.
  - File paths (`Sched/Restore.lean`, `crates/rsk-logic`) may appear as small captions, for viewers who want to look them up.
  - The recorded voice breaks none of these rules (Appendix D). It says "we'll see" (F16) and "the measurement we already saw" (F37), which point inside this video.
- **It is honest about status.** Every rig result shown carries the small mark **run on an earlier binary**, because the Kernel changed after the last recorded run (S2-3). Open failures (the plain cycle-attribution test, the first hour run's missed pulse) are shown as failures, in red, and the stress configuration's by-design Analyzer FAIL is shown as one, muted.
- **Settled facts** (Appendix A): 17 Kani harnesses on the Kernel's logic; HW-04, HW-09 and HW-14 are the rules with untested parts; 14 configurations of generated tables; isolation attempts with no window in a configuration were skipped, not silent successes.
- **No people on screen** beyond flat icons: the isolation walkers (S7-3) are flat slate figures; the programmer and the person writing Lean proofs are never drawn. The pacemaker is drawn as two Chamber boxes, never a body. The pacemaker is described on screen as *an exercise in verification, not a medical device*, and the organisation behind its published specification is not named.
- **Labels.** Anything drawn that is not from the source is labelled: *illustration* for every parachute-loft drawing and for the input terrain, the wrong goal, the falling slip and the hourglass; *for example* for invented values (the rejected binary, the example report, the time-to-ticks working, the rejected declaration, the instruction list, the Analyzer's iteration); *illustrative* for the pacemaker's intervals, as the old outline has it. Appendix A.15 lists them.
- **The voiceover is fixed.** Same 65 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*pyr (10.60 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "stands" (11.20 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds); only the last scene holds about 1.5 s on the title.
- **Two pause beats** (S4.4, F20; S11.4, F52), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment, as its own mechanism made visible: a ghost contract keyed out of the code, a lock's peg that its unlock lands on, an hourglass that stops while its Job is preempted, a DMA arrow that bends round the MPU's wall, registers folded into a pack and unfolded exactly, a suspension line traced to an end tied to nothing. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-11 and S15-3 recall S1-1's ladder; S2-3 recalls S2-2's example report; S4-1 lifts S3-1's Kernel band; S5-5 recalls S5-2's spool; S6-2 recalls S1-3's invariant clause; S11-2 recalls S0-1's pyramid; S11-4 recalls S11-3's canopy; S12-4 recalls S2-1's bench; S13-2 recalls S1-4's register; S15-2 continues S15-1's list).
  - **The metaphor world of this video is a parachute-packing loft.** Canopies are folded in a set order, a packing log is kept, a rigger inspects every pack a second time, and drop tests are made with weighted dummies. It is used where a metaphor helps and nowhere else: the rigger's seal on the read-back (S2-2), a spool of line whose turns are the clock's high word (S5-2), the automatic activation device that fires a reserve from any state (S6-2, a caption only), tell-tale threads over the DMA guard bytes (S7-3), drop-test targets for the hardware rules (S8-3), registers folded into a pack in a set order (S8-4), the theorem as a canopy on four suspension lines and the line check that finds one tied to nothing (S11-3, recalled in S11-4), the packing log of pacemaker runs and the heart simulator as a weighted dummy (S12-4), and the rigger's two inspection tags (S13-2). The seal stays a small lead crimp on a thread, with no word on it and no slam: it is never a *VERIFIED* stamp. Plain proof trees, the Ladder, code, rig reports and timing diagrams need no metaphor. Nothing is borrowed from the other three videos of this batch (a space station, a locksmith's and safe-maker's shop, a crossword setter's desk) or from earlier videos' worlds.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, rows of status chips, x-ray pass, exploded 3D view, split screen, card flip (S11-3's "flip the theorem over" becomes a canopy lifting on its lines), onion skin, crumpling, label maker, torn-off calendar or sorting bins. Nor the devices of the Remotion videos on the same system: *Never Twice* (the Bug Card and its green fence, the Calendar of dots, the time base as a round dial with a sweeping hand, odometers, the bench assembling on springs, a 14-tile ✓ flip, a ring-buffer track, diff columns, a stacked-bar response sum, a scanner bar down a listing, a magnifier across the map), *Switch It Off* (gutter switches, twin pips, the Z3 box, cost meters, rulers, bricks, histograms) and *Inside IronOxide* (its Flow diagrams with a dot running along each new edge, the 382 µs entry train, the timing-record hash match). Pass and fail marks are the main idea of no slide; the closest are S8-3 (rules landing in their targets) and S11-6 (one account swollen past its limit).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text smaller than 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `contourLines` (S1-2): a field of contour lines spreading behind `plan_frame` to the frame's edges while sample dots fade: the proof covers every input, not a sample;
    - `colorKey` (S1-3): the teal ghost contract keyed out of the card in one pass: what runs is the same text, minus the ghost parts;
    - `saturation` (S6-2): the whole frame drained to grey as the system drops into the safe state, where events bounce off with no effect;
    - `lines` (S7-1): diagonal hatching laid into the band under each Partition's stack: nothing there is writable, so an overflow faults;
    - `pattern` (S10-5): every stack painted with a fine repeating motif before the run, worn away by use: painting gives the lower bound;
    - `fractalNoise` (S14-1): an amber cloud over the Chip shelf: every timing figure is measured, not derived.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, a camera pull-back in S0-1). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹ (S4-5's configuration card reads `ok ==> self.wf()`, which is code, not a ⟹ arrow); 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 35:04.9 of recorded speech (2,104.86 s over 65 frames, including the two 4 s pauses), about **35:47** with ~0.65 s per scene for tails and gaps. 16 sections, 65 slides. |
| **Assumed audience** | Programmers who read basic Rust (functions, `match`, closures, traits) and know what an interrupt and a mutex are. No formal-methods background: the video explains what a contract, an invariant, a model checker and an SMT solver are when they first appear. |
| **Thesis** | A claim like "every Job finishes by its deadline" stands on many smaller claims, and no single tool reaches all of them. IronOxide splits the work. Provers check the source, the compiled code and the machine code of the assembly stubs; verified checkers read every binary it builds; and a rig of real boards measures the times and tests the hardware facts that no proof can reach. Each claim says which of these stands behind it, and what it assumes. |
| **One-line answer** | Verus proves the Kernel's Rust source. Aeneas translates the compiled code to Lean, where the same functions are proved again, along with runs, the hardware model and the deadline theorem. Creusot proves the application code. Kani re-checks the compiled code bit for bit. Verified checkers read each binary, the type checker refuses misuse, and 915 planted bugs show that the proofs bite. Three nRF52840 boards and a logic analyzer measure what all of this assumes. |

### Terminology (on screen each is named once, when it first appears)
- **Kernel:** the privileged code that schedules, isolates and accounts; the only `unsafe` code in a build. **Partition:** a walled-off part of the application with its own memory, peripherals, criticality and fault responses.
- **Task, Job, Release:** a Task is a recurring activity with a priority and a body; a Job is one run of that body; a Release is the instant a Job becomes eligible to run. **Periodic / sporadic:** released by the clock every period, or by an event no more often than its **MIT** (minimum inter-arrival time; the voice says it in full).
- **Deadline, Budget, response time:** how long after its Release a Job must finish; the most processor time one Job may use; Release to finish. **WCRT** (worst-case response time) appears only inside the stress report; the voice says "analysed worst case".
- **Critical Section / Ceiling / System Ceiling:** the closure with exclusive use of a shared Resource; the highest priority of any Task that uses the Resource; the highest Ceiling currently held.
- **Safe state:** where the system goes when a fault escalates; nothing is released in it. **Health Monitor:** records a fault and applies its Partition's response.
- **Analyzer:** computes each Task's worst-case response time from the declaration and the measured times. **The deadline theorem** (the design's *Property 18*, shown only inside theorem names).
- **Contract** (`requires`, `ensures`), **invariant** (`Kernel::inv`), **ghost code**, **model**, **trusted** (stated and assumed, and registered), **SMT solver** (Z3, CVC5, CVC4, Alt-Ergo), **proof assistant** (Lean), **bounded model checker** (Kani, on CBMC), **mutant** (a planted bug a named proof must catch; the voice says "planted bug").
- **Rig:** the bench of boards, probes and a logic analyzer that runs the real binaries. **Judge:** the code (`rsk-hil`) that turns the Kernel's records and the analyzer's capture into judged steps.

### Notation on screen
- **Words in Figtree; code, numbers and file names in JetBrains Mono** (ligatures off). Code cards show the real contract or theorem, trimmed with `…` but never paraphrased into pseudocode; ghost parts in the tool's hue, executable code in normal syntax colour.
- **Times always carry their unit** (`15 ms`, `12,500 cycles`, `124.8 µs`). At the 64 MHz core clock, 64 cycles are one microsecond (said once, S2-1); both are shown where the source gives both.
- **Rig results** always show *recorded <date>* (the record's last commit date, on or after the run), never *run <date>*, and the mark **run on an earlier binary**.
- **Arrows** in chains as ⇒ or →, never ⟹; no ½ anywhere.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- Acronyms spelled out where the script hyphenated them: "S-M-T", "C-V-C five", "C-V-C four", "C-B-M-C", "D-M-A" (for EasyDMA), "A-P-I", "I-D", "C-R-C", "N-R-F fifty-two eight-forty", "J-Link". Tools by name: "Verus", "Aeneas", "Charon", "Lean", "Creusot", "Why3", "Kani", "Alt-Ergo", "Z3". `kani::any()` is said "kani any".
- Registers and hardware in words: the voice says "the priority mask" (BASEPRI), "the interrupt controller" (NVIC), "the memory protection unit" or "the protection unit" (MPU), "the compiler's mid-level form" (MIR), "elf reader". It never says `cargo xtask`, "Property 18", "WCRT", "Δ_entry" or RTIC; if RTIC were ever spoken it would be R-T-I-C. Full table in Appendix B.

### Visual language
- **Canvas:** near-black ground `#16181d`, flat pastel shapes, rounded cards, text ink `#ebe7e0`, dim ink `#8b919c`, hairlines `#343a46`, JetBrains Mono for code with light syntax colour.
- **The old outline's colour code, fixed for the whole video:**
  - **Rust/copper** `#e08a5b`: the Kernel and its parts (entry cores, Kernel-owned mailboxes, the Ceiling Bar, the Health Monitor).
  - **Amber** `#ffbf5e`: time: Releases ↑, deadlines ▼, Budgets, and every measured number from the rig; also the question cards and the countdown ring.
  - **Slate** `#9aa3b5`: hardware: the chip, boards, probes, the analyzer, terminals, the rig bracket.
  - **Green** `#5fd99a`: proved, ✓, pass. **Red** `#ff6b6b`: fail, fault, a caught bug's ✗, an open finding, the crack in the Ladder; always with a word or mark, never colour alone.
  - **Tool hues** (each tool's badge, brackets and code cards): **Verus** teal `#5ec4b6`; **Aeneas → Lean** periwinkle `#8a9cff`; **Creusot** orchid `#d58fe0`; **Kani** tangerine `#f0a35e`; **verified checkers on every build** lilac `#c3a6ff` (the colour of the declaration and everything generated from it); **compile-time rules** white outline only.
  - **Partition hues** (sky `#6aa9ff` for `part0`, sand `#cdb98f` for `part1`, rose `#ee8fd8` for `part2`) appear only where a Partition's Jobs, memory or faults are shown.
- **Added, as the old deck had it:** **trust gold** `#f2d16b` for the Trust Tag padlock and *Assumes* rows only.
- **The loft world adds one colour, for metaphor only:** **canopy nylon** `#c9ced6` for the loft drawings (the seal's thread aside, which is red): the spool, the pack, the canopy and its lines, the drop-test targets, the log page, the inspection tags. It never means proved or failed; the working parts the metaphor stands for keep their role colours (a register tile folded into the pack stays slate; the canopy's hypothesis lines end in gold padlocks).
- **The ground stays calm.** The camera moves only where a slide's animation says so.

### Recurring elements
1. **The Ladder of Levels** *(the spine of the video).* Five shelves, bottom to top: **Chip** (filled slate), **Binary** (slate outline), **Compiled code** (periwinkle outline), **Source** (teal outline), **Specification** (white). Each tool lands as a bracket on a hook beside the shelves it reaches: Verus and Creusot on Source; Lean on Compiled code, with a thin reach to Binary for the stubs; Kani dashed on Compiled code (bounded); the checkers on Binary; the rig on Chip. The gap between Specification and Source stays open; the gap between Compiled code and Binary is a red crack (the compiler's back end, assembler and linker) that the checker and stub brackets patch in parts. Built in S1-1; full-size again in S1-11, S14-1 and S15-3, small in S1-4, S1-6 to S1-10, S2-3, S4-4 and S8-4.
2. **The Evidence Card**, with its corner tray. A card with three rows: **Claim** (a plain sentence), **How** (tool badges: Verus · Lean · Creusot · Kani · checker · rule · planted bugs · rig), **Assumes** (gold, empty when there is nothing of its own). Born in S3-1; each section's cards file into a small tray in the lower-right corner, and in S15-1 and S15-2 the tray's stacks fold into the guarantees list.
3. **The Rig Report.** A terminal-style card: the run's name (`--isolation`), its key numbers, **PASS** or **FAIL** as a plain word (never a slammed stamp), *recorded <date>*, and in its corner the small red-edged tag **run on an earlier binary**, tied on with a thread. Born in S2-2 (an example, with no figures), marked in S2-3, then on every rig result: S4-5, S5-5, S5-6, S6-3, S6-4, S7-3, S8-3, S10-5, S11-5, S11-6, S12-4 (on the run log), S13-2.
4. **The Trust Tag.** A small gold padlock on anything trusted (an `external_body`, a trusted contract, a hypothesis of a theorem, the cycle-counter read). Unlocked padlocks never appear: an item is either proved or tagged. Born in S1-4.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s, on the two pause beats only (S4-4, S11-4).

### Running examples (all from the workspace, checked 2026-12-04)
- **Verus contract:** `plan_frame(floor, bottom, top) -> Option<u32>`, placing a new Job's stack frame: if it returns a frame, the frame is 8-aligned, at or above `bottom`, and `frame + FRAME_BYTES <= floor`; if `None`, one of three stated reasons holds (S1-2, S1-3, S1-10).
- **Verus invariant clause:** `&&& (self.safe_state ==> self.no_release())` in `Kernel::inv` (added 2026-12-04; S1-3, recalled S6-2).
- **Trusted Verus specification:** `cell_with_own`, a `#[verifier::external_body]` whose contract says the closure runs once on the cell's value (S1-4).
- **Lean theorem on extracted code:** `periodic_release_made` (S1-6).
- **Creusot contract:** `account(p, st, c, instant)` in the pacemaker's pacing step: if the Chamber's report is still unconfirmed, `^st == *st` (S1-8).
- **Kani harness:** `uj_007_frame_layout`, `let entry: u32 = kani::any();` (S1-9).
- **Compile-time rule:** a Critical Section entered twice fails with `error[E0499]`; a `Plain` message type with padding fails a `const` assertion (S1-10, S9-4).
- **Figures from the run of 2026-12-04:** Verus verified 353 items on `rsk-logic`, 489 on `rsk-kernel`, 78 on `rsk` and 327 on `rsk-gen`, 1,247 in all; the Lean build ran 3,779 jobs with no error; Creusot proved `pm-core` in 197 files under both solver pairs; the mutation register holds 915 planted bugs.
- **Rig figures:** quoted in S4-5, S5-5, S5-6, S6-3, S6-4, S7-3, S8-3, S10-5, S11-5, S11-6, S12-3 and S13-2, from the rig records, each with its date. None is of the present binary.

### Pause beats (4 s countdown ring each)
1. **S4.4, why prove it twice?** *Every Kernel function is already proved, by Verus, to return. Why prove the same thing again, in Lean?* *(The two proofs read different text. Verus reads the source; Lean reads what the compiler made of it, through Charon and Aeneas. A mistake would have to slip past both, and each is checked by a different kernel.)*
2. **S11.4, when a Job needs more than its Budget.** *The theorem supposes no Job needs more than its Budget. So what happens on the real board when one does?* *(The Kernel detects the overrun and applies that Partition's response, both proved earlier (S5-4, S6-1). The theorem stops covering that Job, and the containment proofs keep the damage inside its Partition. The next test, stress, checks exactly that.)*

---

## S0. Cold open (~0.7 min)

**S0.1: How do you know?**
- IronOxide is a small Rust kernel for a Cortex-M4 microcontroller, and it exists to make one claim: every Job finishes within its bound.
- That claim stands on hundreds of smaller ones: the right Task runs, a lock is always released, this register means what the code thinks it means.
- No single tool checks them all: provers on the source, provers on the compiled code, programs that read the finished binary, and measurement on real boards. The question the video answers: *how do you know?* Then the title, **Checked Twice**.

*Voiceover (recorded, F01, 42.32 s; cues pyr 10.60 · tools 21.72 · title 34.64):*
> IronOxide is a small Rust kernel for a Cortex-M4 microcontroller, and it exists to make one claim: every job finishes within its bound. {pyr} That claim stands on hundreds of smaller ones. That the right task runs. That a lock is always released. That this register means what the code thinks it means. {tools} No single tool can check them all. Some are checked by provers on the source, some on the compiled code, some by programs that read the finished binary, and some can only be measured on real boards. {title} This video is about which is which, how each check works, and what is still assumed. In short: how do you know?

*Animation, slide S0-1 · How do you know?*
- On "claim:" (6.64 s) one sentence types in at centre, **Every Job finishes within its bound.**; on "every" (7.76 s) a thin amber Timeline draws under it, and three Job blocks grow along it, each ending just before its ▼, the last on "bound." (9.64 s).
- **The device: the claim lifted to show what it stands on.** pyr (10.60 s): on "stands" (11.20 s) the camera pulls back and the sentence becomes the apex block of a pyramid; on "hundreds" (11.80 s) rows of smaller claim blocks build downward beneath it, row by row to the bottom edge. Three blocks lift a little and take their words as they are said: "task" (14.32 s) *the right Task runs*, "lock" (16.00 s) *a lock is always released*, "register" (18.48 s) *this register means what the code thinks*.
- tools (21.72 s): on "single" (21.92 s) one grey tool bracket slides along the pyramid's side and spans only two rows before it stops, *one tool*. Then each block's left edge takes the colour of what checks it, a band at a time: on "source," (25.76 s) teal and orchid, on "compiled" (27.36 s) periwinkle and tangerine, on "binary," (30.64 s) lilac, on "boards." (33.52 s) slate.
- title (34.64 s): on "assumed." (39.24 s) three low blocks take a small gold padlock each. On "short:" (40.40 s) the pyramid recedes to the lower half and the title sets above it, **Checked Twice**, with *What IronOxide proves, what it tests on real boards, and how* beneath; on "know?" (41.68 s) *How do you know?* writes in amber under the subtitle.

---

## S1. The proof setup (~5.7 min) *[CP §1]*

**S1.1: The Ladder of Levels**
- A proof is always a proof about some text. Five levels, bottom up: the chip, the binary it runs, the compiled code, the Rust source, and on top the specification, what was meant.
- Between the compiled code and the binary sit the compiler's back end, the assembler and the linker: a crack in the ladder.
- Different tools read different levels, so each catches what the others can't see.

*Voiceover (recorded, F02, 28.16 s; cues mid 9.28 · top 13.32 · crack 17.20):*
> A proof is always a proof about some text. Picture five levels. At the bottom, the chip itself, and the binary it runs. {mid} Above them, the compiled code, and the Rust source you wrote. {top} And on top, the specification: what you meant. {crack} Between the compiled code and the binary sit the compiler's back end, the assembler and the linker. Different tools read different levels, so each catches what the others can't see.

*Animation, slide S1-1 · The Ladder of Levels*
- On "text." (2.48 s) a short line sets top-left, *a proof is about some text*. **The device: the Ladder of Levels built shelf by shelf (recurring 1).** On "chip" (6.48 s) the Chip shelf sets at the bottom, filled slate, with a tiny die drawing beside it; on "binary" (7.68 s) the Binary shelf above it, slate outline, a few hex bytes at its right end.
- mid (9.28 s): on "compiled" (10.24 s) the Compiled code shelf, periwinkle outline, with three basic-block boxes; on "source" (12.08 s) the Source shelf, teal outline, with one line of Rust.
- top (13.32 s): on "specification:" (14.40 s) the Specification shelf, white, with the plain sentence from the cold open; on "meant." (16.20 s) a faint gap opens between it and Source, which stays open.
- crack (17.20 s): on "compiler's" (19.84 s) a jagged red crack splits the gap between Compiled code and Binary; *back end*, *assembler* and *linker* drop into it as they are said, the last on "linker." (22.32 s). On "Different" (23.48 s) five empty bracket hooks set along the ladder's right side, one per shelf, unlabelled: each fills when its tool appears.

**S1.2: Verus: a contract on the source**
- Verus is a verifier for Rust: next to a function you write what it guarantees. The example places a new Job's stack frame: `plan_frame(floor, bottom, top) -> Option<u32>`.
- If it returns a frame, the frame is 8-aligned, at or above `bottom`, and `frame + FRAME_BYTES <= floor`; if it returns `None`, one of three stated reasons holds.
- Verus turns that into logic problems for an SMT solver, Z3, and proves it for every possible input, not a sample. Without being asked, it also proves no arithmetic overflows, no index goes out of range, nothing panics.

*Voiceover (recorded, F03, 36.96 s; cues ens 9.52 · smt 20.80 · free 29.28):*
> Verus is a verifier for Rust. Next to a function, you write what it guarantees. Here, the function that places a new job's stack frame. {ens} If it returns a frame, the frame is eight-byte aligned, at or above the stack's bottom, and fits below the floor. If it returns nothing, one of three stated reasons holds. {smt} Verus turns that into logic problems for an S-M-T solver, Z3, and proves it for every possible input, not a sample of them. {free} And without being asked, it also proves that no arithmetic overflows, no index goes out of range, and nothing panics.

*Animation, slide S1-2 · Verus: a contract on the source*
- On "function," (3.28 s) a code card sets left of centre with the real signature of `plan_frame`; on "places" (7.20 s) a small stack drawing beside it gains a new frame slot between `bottom` and `floor` marks.
- ens (9.52 s): the four `ensures` clauses type in teal under the signature, one as each is said: "aligned," (12.40 s) `frame % 8 == 0`, "above" (13.36 s) `frame >= bottom`, "fits" (15.04 s) `frame + FRAME_BYTES <= floor`, "nothing," (17.44 s) the `None` clause with its three reasons.
- smt (20.80 s): on "logic" (22.00 s) the teal clauses fold into a single formula chip that slides right into a box labelled `Z3`. **The device: the whole input terrain lit at once, not sampled.** On "every" (26.32 s) `contourLines` grows a field of contour lines behind the card out to the frame's edges, *every (floor, bottom, top)* (*illustration*); on "sample" (28.28 s) three sample dots drop onto it, then fade, while one green ✓ over the whole field stays lit.
- free (29.28 s): the field settles to a faint ground. Three pills set in a row under the card as they are said: "overflows," (32.72 s) *no overflow*, "index" (33.84 s) *no index out of range*, "panics." (36.16 s) *no panic*.

**S1.3: Ghost code, and one invariant for the whole Kernel**
- The contract is ghost code: it exists for the proof and is erased from the program that runs. What runs is the same text, minus the ghost parts.
- The Kernel carries one big invariant, `Kernel::inv`: every Kernel function needs it on entry and must restore it on exit.
- So adding a line to it proves that line of every state between calls, for example the clause added on 2026-12-04: `&&& (self.safe_state ==> self.no_release())`, in the safe state nothing is released.

*Voiceover (recorded, F04, 26.48 s; cues erase 3.80 · inv 10.24 · clause 18.32):*
> The contract is ghost code. It exists for the proof, {erase} and it's erased from the program that runs: what runs is the same text, minus the ghost parts. {inv} The kernel also carries one big invariant: a statement every kernel function needs on entry, and must restore on exit. {clause} So adding a line to it proves that line of every state between calls. Like this one: in the safe state, nothing is released.

*Animation, slide S1-3 · Ghost code, and one invariant for the whole Kernel*
- On "ghost" (0.96 s) the `plan_frame` card returns at centre, its `requires` and `ensures` lines in teal, the body in plain syntax colours.
- **The device: the ghost lines keyed out.** erase (3.80 s): on "erased" (4.16 s) `colorKey` keys out the teal, and the ghost lines vanish from the card in one pass; on "program" (4.80 s) the remaining lines close up. On "same" (7.44 s) a caption sets under it, *what runs: the same text, minus the ghost parts*.
- inv (10.24 s): the card shrinks to the top-left. On "invariant:" (12.32 s) a wide copper-edged band sets across the lower third, `Kernel::inv`; on "entry," (15.68 s) six thin arcs rise out of it, each labelled with a Kernel function (`select`, `start`, `lock`, …), and on "exit." (17.36 s) each lands back on the band.
- clause (18.32 s): on "line" (18.88 s) a new row slides into the band, `&&& (self.safe_state ==> self.no_release())`; on "every" (20.64 s) the six arcs re-light one after another, each having to carry the new row too. On "safe" (24.08 s) the clause's `safe_state` lights, and on "released." (25.68 s) its `no_release()`.

**S1.4: Models, and what is trusted**
- Verus can only read Rust, so whatever isn't Rust gets a model written in Verus: the interrupt controller and the MPU (`hw_model.rs`), the assembly stubs (`stub_model.rs`), the history of a run (`history.rs`). The code is proved against the models.
- At the very bottom, a few functions are a single register access or instruction, and no Rust proof sees inside them, for example `cell_with_own` with `#[verifier::external_body]`. Their contracts are trusted: stated and assumed.
- Each trusted item is listed in a register, and `cargo xtask check` fails on any that isn't. In all, Verus verifies 1,247 items across four crates (353 · 489 · 78 · 327). Caption: `Verus 0.2026.10.04 · Z3 4.16.0`.

*Voiceover (recorded, F05, 36.80 s; cues trust 14.08 · reg 26.20 · count 31.28):*
> Verus can only read Rust. So whatever isn't Rust gets a model: the interrupt controller and the memory protection unit, the assembly stubs, the history of a run. The code is proved against the model. {trust} At the very bottom, a few functions are a single register access or a single instruction, and no Rust proof can see inside them. Their contracts are trusted: stated, and assumed. {reg} Each one is listed in a register, and the build's check fails on any that isn't. {count} In all, Verus verifies twelve hundred and forty-seven items, across four crates.

*Animation, slide S1-4 · Models, and what is trusted*
- On "Rust." (1.36 s) a small Rust card sets at the left. On "model:" (4.48 s) three grey blueprint cards slide in beside it, each as its subject is named: "interrupt" (5.52 s) `hw_model.rs`, "assembly" (8.80 s) `stub_model.rs`, "history" (10.08 s) `history.rs`. On "against" (12.72 s) thin lines link the Rust card to all three.
- trust (14.08 s): on "single" (16.48 s) two leaf functions set at the bottom, one line each; on "inside" (21.24 s) a teal probe line runs down to each and stops at its outline. On "trusted:" (23.52 s) **the Trust Tag (recurring 4)** is born: a gold padlock clips onto each leaf, and `#[verifier::external_body]` lights on `cell_with_own`.
- **The device: the register that refuses an unlisted padlock.** reg (26.20 s): on "register," (27.64 s) a ruled register page sets at the right, one line per padlock, each line drawing a thin thread to its leaf. On "fails" (29.20 s) a third padlocked leaf appears with no line on the page, and a build light under the page turns red, *unregistered: build fails*; the leaf fades.
- count (31.28 s): on "twelve" (33.12 s) a counter rolls up to `1,247 verified`; on "crates." (36.00 s) it splits into four crate tags, 353 · 489 · 78 · 327, and a small ladder at the lower right takes the teal **Verus** bracket on its Source shelf, with the caption `Verus 0.2026.10.04 · Z3 4.16.0`.

**S1.5: Aeneas: from the compiled crate to Lean**
- The second route starts from what the compiler made: the crate is compiled, ghost code already gone, to the compiler's mid-level form (MIR).
- A tool called Charon extracts it, and Aeneas translates it into pure definitions in Lean (`Sched/Kernel.lean`). Lean then checks hand-written theorems about those definitions.
- Lean is a proof assistant: a person writes the proof step by step, and Lean's small kernel checks every step. These theorems are about the code as compiled, not the text Verus read.

*Voiceover (recorded, F06, 30.48 s; cues pipe 8.56 · lean 14.72 · assist 17.92):*
> The second route starts from what the compiler made. The crate is compiled, ghost code already gone, to the compiler's mid-level form. {pipe} A tool called Charon extracts it, and Aeneas translates it into pure definitions in Lean. {lean} Lean then checks theorems about those definitions. {assist} Lean is a proof assistant: a person writes the proof step by step, and Lean's small kernel checks every step. So these theorems are about the code as compiled, not about the text Verus read.

*Animation, slide S1-5 · Aeneas: from the compiled crate to Lean*
- On "compiler" (1.68 s) a Rust card sets on the upper part of the frame, its ghost lines teal. **The device: down the ladder, one form per shelf.** On "compiled," (3.92 s) a copy of it drops one level; on "ghost" (4.56 s) the copy has no teal lines; on "mid-level" (7.16 s) the copy redraws as a small graph of basic blocks, `bb0 → bb1 → bb2`, labelled *MIR*.
- pipe (8.56 s): on "Charon" (9.28 s) a tag *Charon* lifts the block graph out; on "Aeneas" (11.00 s) a tag *Aeneas* sets beside it and the graph drops another level, now a periwinkle Lean card, `def periodic_release …`; on "pure" (12.56 s) its result type lights, *a pure function: no mutation*.
- lean (14.72 s): on "theorems" (15.68 s) a theorem card snaps under the definition, `theorem periodic_release_made …`.
- assist (17.92 s): on "person" (20.00 s) proof steps write in under the theorem one line at a time, *written by hand*; on "kernel" (23.28 s) a narrow slot sets at the right, *Lean's kernel*, and on "every" (24.24 s) each step passes through it in turn and ticks ✓. On "compiled," (27.44 s) a caption, *about the code as compiled*; on "Verus" (29.52 s) the teal Rust card above dims, *not the text Verus read*.

**S1.6: A theorem about the compiled code**
- One of the theorems, `periodic_release_made`, read in plain words: if the compiled release function succeeds, for a periodic Task with nothing pending, outside the safe state,
- then the only change it makes is that the Task is now pending: the scheduler part of the new state is exactly `make_pending` of the old one.
- Even "this function returns for every input" is a theorem here (`Sched/CoreTotal.lean`): no overflow, no bad index, no panic, now on the compiled code.

*Voiceover (recorded, F07, 24.40 s; cues if 3.36 · then 10.24 · total 14.00):*
> Here's one of them. Read it in plain words. {if} If the compiled release function succeeds, for a periodic task with nothing pending, outside the safe state, {then} then the only change it makes is that the task is now pending. {total} Even "this function returns for every input" is a theorem here. That means no overflow, no bad index and no panic, now on the compiled code.

*Animation, slide S1-6 · A theorem about the compiled code*
- On "one" (0.40 s) the theorem card sets at the top in periwinkle, the real statement trimmed with `…`.
- if (3.36 s): its hypotheses light one at a time with a plain gloss under each: "succeeds," (5.04 s) *the compiled release returns `ok k'`*, "periodic" (6.52 s) *a periodic Task*, "nothing" (7.52 s) *nothing pending*, "outside" (8.80 s) *not in the safe state*.
- **The device: two state records, one field different.** then (10.24 s): on "only" (10.48 s) two state records set below, `k` and `k'`, field by field in rows; on "change" (10.80 s) a thin comparison line runs down the rows and each pair takes an *=*, except `sched`, where `k'` reads `make_pending sched`; on "pending." (12.96 s) that Task's dot in the row turns amber.
- total (14.00 s): the records slide aside. On "returns" (15.36 s) a tile sets, *returns for every input*, over a small `Result` with three exits, which close as they are said: "overflow," (19.36 s), "index" (20.88 s), "panic," (21.76 s). On "compiled" (23.20 s) the tile drops onto the Compiled code shelf of a small ladder.

**S1.7: What Lean adds**
- Lean also does what is awkward in Verus. It proves things about whole runs, by induction (method F): the deadline theorem lives here.
- It takes the hardware's contract as a parameter (`HSpec`, `LSpec`), and builds it from proven parts where it can (method G). It has a model of the processor's instructions, so the assembly stubs are proved from the bytes of the linked binary (method H).
- Verus and Lean both prove the Kernel's functions, from different text, so a slip would have to happen twice. Lean covers the compiled code and reaches down to the binary for the stubs. Caption: `Charon · Aeneas · Lean 4 · 3,779 build jobs`.

*Voiceover (recorded, F08, 32.96 s; cues cls 8.96 · mach 14.72 · two 21.16 · land 28.16):*
> Lean also does things that are awkward in Verus. It proves things about whole runs, by induction: the deadline theorem lives here. {cls} It takes the hardware's contract as a parameter, and builds it from proven parts where it can. {mach} It has a model of the processor's instructions, so the assembly stubs are proved from the bytes in the linked binary. {two} And because Verus and Lean both prove the kernel's functions, from different text, a slip would have to happen twice. {land} So Lean covers the compiled code, and reaches down to the binary for the stubs.

*Animation, slide S1-7 · What Lean adds*
- On "runs," (4.96 s) a chain of state dots draws left to right, each arrow labelled with a Kernel function; on "induction:" (5.88 s) the first dot rings green and each arrow passes the ring on to the next, out to the frame edge, *every run*. On "deadline" (6.96 s) a tag hangs at the chain's far end, *the deadline theorem lives here*.
- **The device: the hardware contract as a socket.** cls (8.96 s): on "parameter," (11.16 s) the theorem card from the chain shows an empty socket, `(hw : HSpec)`; on "builds" (11.92 s) three small proven pieces slide together into a plug, and on "proven" (12.64 s) the plug seats into the socket.
- mach (14.72 s): on "instructions," (16.64 s) a strip of hex halfwords sets across the lower third; on "bytes" (19.28 s) each halfword drops a Thumb mnemonic beneath it, `push`, `mrs`, `stmdb`, ….
- two (21.16 s): on "both" (22.64 s) one function name sets at centre with a teal bracket above it and a periwinkle bracket below; on "twice." (27.12 s) both brackets light at once.
- land (28.16 s): on "compiled" (29.20 s) the periwinkle **Lean** bracket lands on Compiled code in the small ladder; on "binary" (31.36 s) a thin extension reaches down to Binary, tagged *stubs*. The caption `Charon · Aeneas · Lean 4 · 3,779 build jobs` sets under it.

**S1.8: Creusot: proofs about application code**
- Application code is proved with Creusot. A contract on a pacemaker's pacing step, `account(p, st, c, instant)`, written as a `#[cfg_attr(creusot, …)]` attribute on the real function: if the Chamber's report is still unconfirmed, the state is unchanged (`^st == *st`).
- Creusot translates the code to Why3, which splits it into goals for SMT solvers. Every goal is proved twice: once using only Alt-Ergo or Z3, once using only CVC5 or CVC4. A bug in one solver can't pass a goal on its own.
- The Kernel calls an application makes are trusted contracts on this side; the Kernel's side of them is proved with Verus.

*Voiceover (recorded, F09, 37.36 s; cues why 11.36 · twice 17.52 · api 30.24):*
> Application code is proved with Creusot. Here's a contract on a pacemaker's pacing step: if the chamber's report is still unconfirmed, the step leaves the state unchanged. {why} Creusot translates the code to Why3, which splits it into goals for S-M-T solvers. {twice} Every goal is proved twice: once using only Alt-Ergo or Z3, and once using only C-V-C five or C-V-C four. A bug in one solver can't pass a goal on its own. {api} The kernel calls an application makes are trusted contracts on this side. The kernel's side of them is proved with Verus.

*Animation, slide S1-8 · Creusot: proofs about application code*
- On "Creusot." (1.84 s) an orchid code card sets, the real `account` function with its contract as an attribute above it. On "unconfirmed," (7.64 s) the condition lights with a plain gloss, and on "unchanged." (10.00 s) `^st == *st`.
- why (11.36 s): on "Why3," (13.12 s) the card's contract slides into a box labelled *Why3*; on "goals" (15.12 s) five goal chips drop out of the box in a row.
- **The device: two lanes that share no solver.** twice (17.52 s): on "twice:" (18.72 s) every chip forks into two lanes; on "Alt-Ergo" (20.56 s) lane one takes the badges *Alt-Ergo · Z3*, on "C-V-C" (23.84 s) lane two *CVC5 · CVC4*, and each chip ends in a ✓ in both. On "bug" (26.92 s) a wrong goal (*illustration*) enters, and lane one's Z3 badge cracks and passes it; on "own." (29.44 s) lane two refuses it with a red ✗, and the goal stays unproved.
- api (30.24 s): on "trusted" (32.64 s) gold padlocks clip onto the `rsk::` calls inside the card; on "Verus." (36.68 s) a teal tag sets beside them, *the Kernel's side: proved*, and the orchid **Creusot** bracket lands on the Source shelf of a small ladder, tagged *applications*.

**S1.9: Kani: every input, bit for bit, at one size**
- Kani is a bounded model checker. In a harness (`uj_007_frame_layout`), `kani::any()` stands for every possible value at once: `let entry: u32 = kani::any();`.
- The compiled function becomes one large formula, and CBMC searches it for a counterexample. It finds none.
- Kani is bit-precise and checks the compiled code, but only at the sizes of one configuration: a second check of what Verus proves for every size, and the first check of bit encodings, like the words that program the MPU.

*Voiceover (recorded, F10, 33.04 s; cues cbmc 7.60 · bits 17.12):*
> Kani is a bounded model checker. In a harness, "kani any" stands for every possible value at once. {cbmc} The compiled function becomes one large formula, and a solver called C-B-M-C searches it for a counterexample. It finds none. {bits} Kani is bit-precise, and it checks the compiled code, but only at the sizes of one configuration. So here it's a second check of what Verus proves for every size, and the first check of bit encodings, like the words that program the memory protection unit.

*Animation, slide S1-9 · Kani: every input, bit for bit, at one size*
- On "harness," (2.80 s) a tangerine-accented code card sets with the harness header; on ""kani" (3.68 s) `kani::any()` lights. **The device: one variable holding every value at once.** On "every" (5.28 s) the `entry` variable's value box fills with dozens of overlapping hex values at once, layered and translucent, none of them on top.
- cbmc (7.60 s): on "formula," (9.84 s) the function below the harness redraws as one long formula strip; on "C-B-M-C" (11.84 s) a box labelled *CBMC* takes it; on "counterexample." (14.00 s) a slot under the box, *counterexample:*, waits, and on "none." (16.08 s) it reads *none* and the overlapping values settle to one quiet grey.
- bits (17.12 s): on "bit-precise," (17.76 s) a 32-cell bit row sets under the slot; on "configuration." (22.40 s) a dashed tangerine box closes round one slice of a size axis, *one configuration's sizes*. On "Verus" (25.76 s) a teal band runs along the whole axis and off the frame's right edge, *every size*.
- On "encodings," (29.20 s) the bit row groups into fields; on "protection" (31.92 s) the dashed tangerine **Kani** bracket lands on Compiled code in a small ladder: the dashes mean bounded.

**S1.10: Three more ways a claim is held**
- Three more ways a claim is held. Some claims are about one binary, not every input: this image is the configuration, no stack overflows. A checker that is itself proved correct reads the binary at build time, and the build fails on "no".
- Some claims are kept by the compiler: lock the same Resource twice, and the program doesn't compile (`error[E0499]`).
- And to show a proof says something at all, the project plants bugs that a named proof must catch: 915 of them.

*Voiceover (recorded, F11, 32.64 s; cues rule 18.32 · mut 24.56):*
> Three more ways a claim is held. Some claims are about one binary, not every input: this image is the configuration, no stack overflows. For those, a checker that is itself proved correct reads the binary at build time, and the build fails on "no". {rule} Some claims are kept by the compiler: lock the same resource twice, and the program doesn't compile. {mut} And to show a proof says something at all, the project plants bugs that a named proof must catch. Nine hundred and fifteen of them.

*Animation, slide S1-10 · Three more ways a claim is held*
- On "binary," (4.64 s) a binary file icon sets in the left third; on "image" (7.12 s) and "overflows." (9.44 s) two claim tags hang from it, *this image is the configuration*, *no stack overflows*.
- **The device: three holds, side by side.** On "checker" (11.76 s) a lilac frame stands at the binary's right, *a proved checker*, and the binary passes through it; on "fails" (16.64 s) a second binary (*for example*) stops in the frame on *no*, and a build light beside it turns red.
- rule (18.32 s): in the middle third, on "lock" (20.80 s) one line types, `cx.state.lock(|s| cx.state.lock(|t| …))`; on "compile." (23.84 s) a red underline runs under the inner `lock` and `error[E0499]` sets beneath it.
- mut (24.56 s): in the right third, `plan_frame`'s `frame % 8 == 0` line sets; on "plants" (27.76 s) a small red bug walks in and the `8` changes to `4`; on "catch." (30.00 s) the teal Verus badge beside it turns red, ✗ *caught*, and the bug is crossed out. On "Nine" (30.80 s) a tally under it reads `915`.

**S1.11: The Ladder, so far**
- That's the proof side: Verus and Creusot on the source, Lean and Kani on the compiled code, the checkers and the stub proofs on the binary.
- And nothing on the chip: none of this reaches the silicon. For that, there's a bench.

*Voiceover (recorded, F12, 14.16 s; cues chip 8.88):*
> That's the proof side. Verus and Creusot on the source, Lean and Kani on the compiled code, checkers and the stub proofs on the binary. {chip} And nothing on the chip. None of this reaches the silicon. For that, there's a bench.

*Animation, slide S1-11 · The Ladder, so far*
- **The device: the full ladder, with one hook left empty (callback S1-1).** On "proof" (0.48 s) the ladder of S1-1 returns at full size, its hooks still empty. The brackets snap on as named: "Verus" (1.68 s) teal on Source, "Creusot" (2.24 s) orchid on Source, "Lean" (3.84 s) periwinkle on Compiled code, "Kani" (4.24 s) dashed tangerine on Compiled code, "checkers" (6.24 s) lilac on Binary, "stub" (6.88 s) the thin periwinkle reach onto Binary.
- chip (8.88 s): on "nothing" (9.20 s) the Chip shelf's hook stays empty and blinks slowly; on "silicon." (11.52 s) a small *?* sets in it. On "bench." (13.44 s) a slate bench outline draws faintly below the Chip shelf.

---

## S2. The rig setup (~1.8 min) *[RT §1, intro]*

**S2.1: The bench**
- The rig: three nRF52840-DK development boards (*Target*, *Stimulus*, and a spare, not wired), each on a J-Link debug probe to the host, and a logic analyzer with eight channels (`fx2lafw`).
- The Target runs the application under test. The Stimulus board drives pulses into it: its pin P1.01 is wired to the Target's GPIOTE input, which releases the sporadic Task `pulse`.
- Every `pulse` Job toggles a response pin, P1.10, which the analyzer records on D0, along with a mirror of the stimulus on D6. At 64 MHz, 64 cycles are one microsecond. Caption: `probe-rs 0.32.0 · sigrok-cli 0.7.2`.

*Voiceover (recorded, F13, 33.84 s; cues la 7.20 · stim 10.16 · trace 20.40 · units 27.04):*
> The rig is three N-R-F fifty-two eight-forty development boards, each on a J-Link debug probe to the host. {la} And a logic analyzer, with eight channels. {stim} The target board runs the application under test. The stimulus board drives pulses into it: its pin is wired to an input that releases the sporadic task, pulse. {trace} Every pulse job toggles a response pin, which the analyzer records, along with a mirror of the stimulus. {units} One number for later: the chip runs at sixty-four megahertz, so sixty-four cycles are one microsecond.

*Animation, slide S2-1 · The bench*
- On "three" (0.80 s) three slate boards set in a row across the lower half, already on the bench; on "boards," (3.68 s) their tags, *Target*, *Stimulus* and *Spare (not wired)*, the spare dimmed. On "J-Link" (4.96 s) a probe cable draws from each to a host icon at the top right.
- la (7.20 s): on "analyzer," (7.92 s) the analyzer box sets at the lower right; on "eight" (8.88 s) its pins label D0 … D7, with D0 and D6 lit.
- **The device: one pulse's round trip traced through the wiring.** stim (10.16 s): on "target" (10.48 s) the Target lights, *application under test*. On "pulses" (14.64 s) one amber pulse leaves the Stimulus board's `P1.01` and travels the wire to the Target's input, `GPIOTE`; on "releases" (17.84 s) a Job block labelled `pulse` appears inside the Target.
- trace (20.40 s): on "toggles" (21.44 s) the Job flips `P1.10`, and an edge travels to D0; on "mirror" (25.28 s) the stimulus's mirror reaches D6. Two short channel lanes beside the analyzer show the D6 edge and the D0 answer a little later, with the gap between them marked amber, *pulse to response*.
- units (27.04 s): on "sixty-four" (29.48 s) a tag sets, `64 MHz`; on "cycles" (31.76 s) sixty-four tick marks close up into one bracket, `64 cycles = 1 µs`.

**S2.2: One run, one command**
- A run is one command: `cargo xtask hil --release-timing --short`. It builds the Application for a named variant of the declaration and checks the binary with the same verified checkers (Config_Checker, Link_Checker).
- It flashes the board, reads the flash back and compares the hash with the Build_Manifest's, so the board runs exactly what was built. Then it runs.
- Afterwards it reads the Kernel's own records out of RAM over the probe: an event log, a ring of the last 512 Kernel entries, the release timing, the Budget accounts. A judge written in code (`rsk-hil`) turns those and the analyzer's capture into steps, and a report comes out, each step judged by code.

*Voiceover (recorded, F14, 41.44 s; cues build 2.16 · flash 9.04 · read 18.64 · rep 35.36):*
> A run is one command. {build} It builds the application for a named variant of the declaration, and checks the binary with the same verified checkers. {flash} It flashes it, reads the flash back and compares the hash with the build manifest, so the board runs exactly what was built. Then it runs. {read} Afterwards it reads the kernel's own records out of RAM over the probe: an event log, a ring of the last five hundred and twelve kernel entries, the release timing, the budget accounts. A judge, written in code, turns those and the analyzer's capture into steps. {rep} And out comes a report, each step judged by code, not by someone squinting at a trace.

*Animation, slide S2-2 · One run, one command*
- On "command." (1.20 s) a terminal sets at the top and types `cargo xtask hil --release-timing --short`. Six station boxes set along the middle of the frame, unlit.
- build (2.16 s): on "builds" (2.32 s) station 1, *Build*, lights, with a small variant tag; on "checks" (6.00 s) station 2, *Check*, lights lilac, with `Config_Checker` and `Link_Checker` chips.
- **The device: the rigger's seal on the read-back.** flash (9.04 s): on "flashes" (9.24 s) station 3 lights and the binary flows into a board icon; on "back" (10.88 s) it flows back out; on "hash" (12.24 s) two hash strings set one above the other, the board's and the manifest's, and their characters light in pairs; on "exactly" (15.12 s) a thin red thread draws between the board and the manifest and a small lead seal crimps shut on it (*illustration*: the seal a rigger puts on a packed parachute, unbroken while the pack is unopened). On "runs." (17.60 s) station 4 lights.
- read (18.64 s): on "records" (20.64 s) station 5 lights and four record strips slide up the probe cable from the board's RAM as they are named: "event" (23.12 s), "ring" (24.16 s) (a strip of 512 ticks), "release" (27.28 s), "budget" (28.32 s). On "judge," (30.00 s) station 6, `rsk-hil`, lights; on "capture" (33.68 s) an analyzer trace joins the four strips going in.
- rep (35.36 s): on "report," (36.16 s) **the Rig Report (recurring 3)** is born below the stations: a terminal-style card whose step rows print one by one, each with a ✓, tagged *for example* (no figures yet). On "squinting" (40.00 s) the station row dims.

**S2.3: What the rig is for, and the caveat**
- The rig covers the bottom shelf. It has two jobs: test, rule by rule, that the chip behaves like the hardware model the proofs assume; and measure every time the deadline theorem takes as given.
- One caveat, said once and kept on screen: the Kernel's code changed after the last of these runs (a refused receive, the safe state, the EasyDMA write service, deadline and Budget events in the safe state).
- Every result shown is from the binary before those changes: every Rig Report from here on carries the mark **run on an earlier binary**.

*Voiceover (recorded, F15, 31.76 s; cues jobs 2.72 · cav 14.16):*
> So the rig covers the bottom shelf. {jobs} It has two jobs: test, rule by rule, that the chip behaves like the hardware model the proofs assume, and measure every time the deadline theorem takes as given. {cav} One caveat, said once and kept on screen. The kernel's code changed after the last of these runs: a refused receive, the safe state, the D-M-A write service, deadline and budget events in the safe state. Every result you'll see is from the binary before those changes.

*Animation, slide S2-3 · What the rig is for, and the caveat*
- On "bottom" (1.52 s) the small ladder sets at the left, and a slate **Rig** bracket lands on its Chip shelf.
- jobs (2.72 s): on "rule" (5.04 s) a card sets at the right, *the chip is the hardware model: tested rule by rule*, with an arrow from the bracket; on "measure" (10.48 s) a second card, *every time figure: measured*; on "theorem" (12.16 s) a small theorem card at the far right takes an arrow from it.
- **The device: four changes that land after the last run.** cav (14.16 s): on "caveat," (14.40 s) a short horizontal timeline sets across the lower third, with a slate marker, *last recorded run*. On "changed" (18.88 s) the timeline extends to the right, and four copper ticks land after the marker as they are named: "receive," (21.80 s), "safe" (22.48 s), "D-M-A" (23.60 s), "deadline" (25.44 s).
- On "result" (28.32 s) the example Rig Report from S2-2 slides in above the timeline and the mark ties onto its corner, a small red-edged tag, **run on an earlier binary**; on "before" (30.40 s) a thin line runs from the tag down to the timeline's left side, before the four ticks. The mark stays on every Rig Report from here on.

---

## S3. The map (~0.8 min) *[CP §2–§10 headings]*

**S3.1: The map**
- The system as a map. The Kernel's logic: the scheduler, the time base, the intake of sporadic events, Budgets and the Health Monitor; memory and its protection (the MPU).
- Under them, the architecture layer (Kernel_Arch): entry code, drivers and assembly stubs, sitting on a model of the hardware. Message channels (Endpoints), protocols and the API applications call.
- The Generator that turns one declaration into tables, and the checkers that re-read the binary; the Analyzer that bounds response times; two applications, a demo and an experimental pacemaker (PACEMAKER).
- For each part: what is proved, by what, and what the rig adds, as Evidence Cards: the claim, how it's held, and what it assumes.

*Voiceover (recorded, F16, 47.44 s; cues arch 12.72 · msg 19.92 · gen 24.48 · an 30.40 · app 33.28 · card 38.00):*
> Here's the system, as a map. The kernel's logic: the scheduler, the time base, the intake of sporadic events, budgets and the health monitor. Memory, and its protection. {arch} Under them, the architecture layer: entry code, drivers and assembly stubs, sitting on a model of the hardware. {msg} Message channels and protocols, and the A-P-I applications call. {gen} The generator that turns one declaration into tables, and the checkers that re-read the binary. {an} The analyzer that bounds response times. {app} And two applications: a demo, and an experimental pacemaker. {card} For each part we'll see what is proved, by what, and what the rig adds, as cards like this one: the claim, how it's held, and what it assumes.

*Animation, slide S3-1 · The map*
- **The device: the system drawn as a cross-section, top to bottom.** On "logic:" (3.12 s) a wide copper band sets across the upper middle, *Kernel logic*; its compartments open as named: "scheduler," (4.24 s), "time" (5.20 s), "intake" (6.40 s), "budgets" (8.24 s), "health" (9.12 s). On "Memory," (10.48 s) a narrow column sets at its right, *memory · MPU*.
- arch (12.72 s): on "architecture" (13.52 s) a second copper band slides in under the first, *Kernel_Arch*, with compartments on "entry" (15.12 s), "drivers" (16.12 s) and "assembly" (16.80 s); on "model" (18.32 s) a dashed slate blueprint draws beneath it as its floor, *hardware model*.
- msg (19.92 s): on "channels" (20.40 s) a box sets at the right edge, *Endpoints · protocols*, and on "A-P-I" (22.32 s) a strip above the Kernel, *Partition API*. gen (24.48 s): on "generator" (24.64 s) a lilac column sets down the left edge, *declaration → Generator → tables*, and on "checkers" (28.16 s) a lilac box at its foot, *checkers*, with an arrow into the binary at the bottom.
- an (30.40 s): on "analyzer" (30.56 s) an amber box sets top-left, *Analyzer*. app (33.28 s): on "demo," (35.04 s) and "pacemaker." (36.80 s) two Partition boxes set on top of the API strip, *demo* and *PACEMAKER (experimental)*. Each box takes a tiny row of tool badges as it lands.
- card (38.00 s): on "cards" (42.72 s) **the Evidence Card (recurring 2)** is born at the lower right, its three rows filling as named: "claim," (44.32 s) *a Job's frame is 8-aligned and inside its stack*, "held," (45.60 s) a teal Verus badge, "assumes." (46.56 s) *—*. It files into a small tray in the corner, where each section's cards will gather.

---

## S4. The Kernel's logic (~2.5 min) *[CP §2, rows 1–3 and 9–11; RT §2 self-test]*

**S4.1: Nothing goes wrong in any function**
- Start with the Kernel's logic (`crates/rsk-logic`): the scheduling code, with no hardware and no assembly in it. It's the most thoroughly proved part.
- Verus checks every function for overflow, bad indexes and panics, and that each keeps the invariant: 353 items. Lean proves, on the compiled code, that each function returns (`Sched/Total*.lean`). Kani runs 17 harnesses at the demo's sizes.
- Evidence Card: *No Kernel function overflows, indexes out of range or panics, and every one keeps the invariant.* · Verus · Lean · Kani.

*Voiceover (recorded, F17, 32.24 s; cues verus 8.48 · lean 17.68 · kani 22.00 · card 25.76):*
> Start with the kernel's logic: the scheduling code, with no hardware and no assembly in it. It's the most thoroughly proved part. {verus} Verus checks every function for overflow, bad indexes and panics, and that each keeps the invariant: three hundred and fifty-three items. {lean} Lean proves, on the compiled code, that each function returns. {kani} And Kani runs seventeen harnesses at the demo's sizes. {card} So no kernel function overflows, indexes out of range or panics, and every one keeps the invariant.

*Animation, slide S4-1 · Nothing goes wrong in any function*
- On "logic:" (1.28 s) the Kernel-logic band from S3-1 lifts out and opens into a grid of 24 function tiles, each a function name in mono; on "hardware" (4.04 s) and "assembly" (4.80 s) two greyed tags, *hardware*, *assembly*, are crossed off at the grid's side.
- **The device: one edge per tool.** verus (8.48 s): on "every" (9.44 s) a teal line draws along the left edge of every tile, sweeping row by row; on "fifty-three" (15.92 s) a count sets beside the grid, `353 verified`.
- lean (17.68 s): on "compiled" (18.80 s) a periwinkle line draws along the bottom edge of every tile; on "returns." (20.88 s) a legend line sets, *each function returns*.
- kani (22.00 s): on "seventeen" (23.04 s) a dashed tangerine line draws along the top edge of a subset of tiles, and a count reads `17 harnesses`; on "sizes." (25.00 s) a tag, *at the demo's sizes*.
- card (25.76 s): the grid shrinks left. The Evidence Card (recurring 2) fills on the right: claim on "overflows," (26.96 s), badges Verus · Lean · Kani on "panics," (29.20 s), and on "invariant." (31.36 s) it files into the corner tray.

**S4.2: The right Job runs**
- The scheduler: the Task dispatched is always the one the selection function returns, and it's eligible to run.
- Example run: L is released, runs, and locks a Resource, so the Ceiling rises. H is released and waits, blocked once, by one lower Critical Section, never more. Then H runs, M runs, and L resumes last: preempted Jobs come back last in, first out.
- Each is a postcondition of a scheduler function in Verus (`select`, `start`, `lock`, `unlock`, `finish_top`), proved again on the compiled functions in Lean (`Sched/Select.lean`, `Sched/Blocking.lean`). Three Evidence Cards, two provers each.

*Voiceover (recorded, F18, 35.76 s; cues lock 7.92 · h 13.20 · order 19.52 · fns 26.80 · cards 33.56):*
> Next, the scheduler. The task dispatched is always the one the selection function returns, and it's eligible to run. {lock} Here, L is released, runs, and locks a resource, so the ceiling rises. {h} H is released now, and waits: blocked once, by one lower critical section, and never more. {order} Then H runs, M runs, and L resumes last: preempted jobs come back last in, first out. {fns} Each of these is a postcondition of a scheduler function in Verus, and proved again on the compiled functions in Lean. {cards} Three claims, two provers each.

*Animation, slide S4-2 · The right Job runs*
- On "scheduler." (0.80 s) a priority ladder sets at the left (H on 6, M on 4, L on 2, a Kernel rung on top), with a three-lane Timeline across the rest of the frame; on "selection" (4.24 s) a `select` pointer stands at the ladder and points at the one eligible rung.
- **The device: the Ceiling Bar that holds H back once.** lock (7.92 s): on "released," (9.12 s) an amber ↑ on L's lane, and on "runs," (9.84 s) L's block grows; on "locks" (10.40 s) a copper outline wraps the block's next part, *Critical Section*; on "rises." (12.24 s) a copper Ceiling Bar slides up the ladder past H's rung.
- h (13.20 s): on "released" (13.80 s) an ↑ on H's lane, and H's dot stops under the Ceiling Bar; on "once," (15.84 s) a single bracket marks H's wait, *blocked once*; on "never" (18.40 s) the bracket's tag adds *by one lower Critical Section, never more*, as L's section ends and the bar drops.
- order (19.52 s): on "H" (19.92 s) H's block grows and L is pushed onto a small stack column at the right; on "M" (20.88 s) M (released meanwhile) runs on top of L's stack slot; on "L" (21.84 s) L pops off and resumes. On "last" (24.72 s) the stack column labels itself *last in, first out*.
- fns (26.80 s): five function pills set under the Timeline, each gaining a teal ✓ on "Verus," (29.68 s) and a periwinkle ✓ on "Lean." (32.64 s). cards (33.56 s): on "Three" (33.56 s) three Evidence Cards fan in and file into the tray.

**S4.3: Over a whole run**
- A claim about one call isn't a claim about a run. A whole run: lock A, lock B, unlock B, unlock A. Every unlock restores exactly the Ceiling its matching lock found.
- Verus proves this with lemmas over a ghost history of the run; Lean proves it by induction over the run of the Kernel's own functions (`Sched/Restore.lean`, `Sched/RestoreK.lean`).
- Evidence Cards: *The System Ceiling is restored by the unlock that matches a lock.* · *No deadlock.* Assumes only what the boot already checks (`Config::validate`).

*Voiceover (recorded, F19, 29.68 s; cues rest 9.36 · how 13.76 · cards 22.00):*
> A claim about one call isn't a claim about a run. So take a whole run: lock A, lock B, unlock B, unlock A. {rest} Every unlock restores exactly the ceiling its matching lock found. {how} Verus proves this with lemmas over a ghost history of the run; Lean proves it by induction over the run of the kernel's own functions. {cards} So the ceiling is always restored, and the system never deadlocks. The only thing assumed is what the boot already checks.

*Animation, slide S4-3 · Over a whole run*
- On "call" (1.04 s) a single state box sets at the left; on "run." (2.72 s) a row of five state boxes draws out from it across the frame, each with a small Ceiling gauge.
- **The device: a peg left by each lock, which its unlock lands on.** On "lock" (5.28 s) the second box's gauge rises to 4, and a small peg is left on its side at the old level, 0; on "lock" (6.16 s) the third rises to 6, leaving a peg at 4. On "unlock" (7.24 s) the gauge drops and lands exactly on the 4-peg, which lights; on "unlock" (8.08 s) it drops onto the 0-peg.
- rest (9.36 s): arcs draw over the row joining each lock to its unlock, A outside, B inside, on "matching" (12.08 s); on "found." (12.80 s) both pegs pulse once.
- how (13.76 s): on "ghost" (15.92 s) a dotted teal copy of the row runs above it, *ghost history*; on "induction" (18.76 s) a periwinkle step arrow sets under the row and repeats along it box to box, *holds here, so holds after the next step*.
- cards (22.00 s): on "restored," (23.44 s) and "deadlocks." (25.20 s) two Evidence Cards fill; on "boot" (28.08 s) the second's *Assumes* row reads *what the boot's own `Config::validate` checks*.

**S4.4: Pause: why prove it twice?**
- Pause beat: every Kernel function is already proved by Verus to return. Why prove the same thing again, in Lean?
- The answer: the two proofs read different text. Verus reads the source; Lean reads what the compiler made of it. A mistake would have to slip past both, and each is checked by a different kernel.

*Voiceover (recorded, F20, 27.79 s; cues pause 10.08 · ans 15.23; gap 11.23–15.23 s):*
> [curious] A question to try. Every kernel function is already proved, by Verus, to return. Why prove the same thing again, in Lean? {pause} Pause, and think it through. `<gap 4>` {ans} The two proofs read different text. Verus reads the source. Lean reads what the compiler made of it. A mistake would have to slip past both, and each is checked by a different kernel.

*Animation, slide S4-4 · Pause: why prove it twice?*
- On "question" (0.24 s) an amber question card sets centre-left; its lines write in with the voice, the last on "Lean?" (8.40 s).
- pause (10.08 s): on "think" (10.56 s) the card holds; **the countdown ring (recurring 5)** runs in the top-right corner from 11.23 s to 15.23 s, and nothing else moves.
- **The device: two nets on two shelves.** ans (15.23 s): on "different" (16.51 s) a small ladder sets at the right; on "Verus" (18.03 s) a teal net spans its Source shelf, on "Lean" (20.03 s) a periwinkle net spans Compiled code.
- On "mistake" (22.75 s) a small red slip (*illustration*) falls from the top; on "both," (24.71 s) it would have to pass the teal net and the periwinkle net, each woven differently, and the first catches it. On "kernel." (27.11 s) each net shows its own small checker tag, *Verus · Z3* and *Lean's kernel*.

**S4.5: Boot validation, and the smoke test**
- Two smaller results: a configuration the boot's validation accepts is well formed (Verus: `ok ==> self.wf()`; Lean: `Sched/Boot.lean`).
- The Kernel's slot tables, Endpoint index state and event log each behave exactly like an abstract map or sequence (their Verus `view()`s).
- The first touch of the rig, the self-test (`cargo xtask hil`): PASS, recorded 2026-11-16. It finds the boards, reads the flash back against the manifest, sees `RSK-OK` in 9.4 s and counts 11 pulse Releases. **Run on an earlier binary.**

*Voiceover (recorded, F21, 23.68 s; cues maps 6.00 · smoke 13.92):*
> Two smaller results. A configuration the boot's validation accepts is well formed. {maps} And the kernel's slot tables, channel indexes and event log each behave exactly like an abstract map or sequence. {smoke} Then the first touch of the rig: the self-test. It finds the boards, reads the flash back against the manifest, and sees the kernel boot and count pulses.

*Animation, slide S4-5 · Boot validation, and the smoke test*
- On "validation" (3.40 s) a small gate sets at the left with a configuration card passing through it, `ok ==> self.wf()`; on "formed." (4.96 s) the card takes a green outline, *well formed*.
- **The device: concrete tables paired line by line with their abstract maps.** maps (6.00 s): on "slot" (6.72 s) a concrete slot table sets in the middle, rows of indexes and words; on "abstract" (11.52 s) an abstract map sets beside it, `{task ↦ instant}`; on "map" (12.00 s) thin lines join each table row to its map entry, one after another. On "sequence." (12.48 s) the event log beside it pairs with a sequence `[e₁, e₂, …]` the same way.
- smoke (13.92 s): on "self-test." (16.24 s) a Rig Report (recurring 3) slides in at the right, `cargo xtask hil`, with its mark *run on an earlier binary*. Its rows print as named: "boards," (18.08 s) *3 boards found*, "manifest," (20.24 s) *read-back hashes = manifest*, "boot" (22.16 s) *`RSK-OK` in 9.4 s*, "pulses." (22.88 s) *11 pulse Releases*; **PASS**, *recorded 2026-11-16*.

---

## S5. Time (~3.1 min) *[CP §2 rows 4–7; CP §4 time-base row; RT §2 release timing]*

**S5.1: Releases that do not drift**
- If each Release were a little late, the error would add up. Instead a periodic Task is released at its offset plus a whole number of periods, exactly: O + k·T, no drift.
- When the timer fires, the Kernel's sweep visits every slot and serves only the ones armed and due. Verus states it in the timer function's postcondition (`periodic_release_served`); Lean proves the sweep reaches every slot, on the compiled code (`Sched/Timer.lean`, `Sched/TimerAll.lean`).
- Not claimed: that nothing is due when the sweep ends. A handler may arm a slot the sweep has passed, and then the hardware simply fires again.

*Voiceover (recorded, F22, 37.76 s; cues sweep 12.64 · cards 19.60 · not 27.36):*
> Time. If each release were a little late, the error would add up. Instead, a periodic task is released at its offset plus a whole number of periods, exactly. No drift. {sweep} And when the timer fires, the kernel's sweep visits every slot, and serves only the ones that are armed and due. {cards} Verus states it in the timer function's postcondition; Lean proves the sweep reaches every slot, on the compiled code. {not} One thing is carefully not claimed: that nothing is due when the sweep ends. A handler may arm a slot the sweep has passed, and then the hardware simply fires again.

*Animation, slide S5-1 · Releases that do not drift*
- On "late," (2.56 s) an amber lane draws with Releases where each lands a little later than the last; on "add" (3.92 s) the growing offsets fill red under the lane, *drift*.
- On "Instead," (4.96 s) a second lane sets below with tick marks at O, O + T, O + 2T, …; on "exactly." (10.52 s) its Releases snap onto the ticks, and on "drift." (11.76 s) the first lane fades.
- **The device: a slot row walked by one bead.** sweep (12.64 s): on "fires," (13.44 s) a row of eight timer slots sets across the lower half, some armed (amber dot), some not; on "visits" (15.12 s) a bead walks the row from the first slot to the last; on "armed" (18.20 s) each slot it reaches that is armed and due fills green as it passes, and the others stay grey.
- cards (19.60 s): on "postcondition;" (21.52 s) and "compiled" (25.76 s) two Evidence Cards fill at the right and file into the tray.
- not (27.36 s): on "claimed:" (29.04 s) a small note sets, *not claimed*. On "arm" (33.36 s) a slot behind the bead turns armed; on "fires" (36.72 s) the bead starts a new walk from the first slot and serves it.

**S5.2: A 64-bit clock from a 32-bit counter**
- The hardware counter is 32 bits wide, and it wraps; the Kernel's instant doesn't.
- The Kernel keeps a 64-bit instant that is the true count of ticks across every wrap (Verus: `ArchState::extend`; Lean: `Hw/TimeBaseProofs.lean`), assuming two readings are never a whole counter period apart.
- That assumption is proved as well: after every entry, the Kernel has a housekeeping compare armed within 2,000,000 ticks.

*Voiceover (recorded, F23, 24.56 s; cues card 6.24 · arm 16.96):*
> The hardware counter is thirty-two bits wide, and it wraps. The kernel's instant doesn't. {card} The kernel keeps a sixty-four-bit instant that is the true count of ticks across every wrap, proved in Verus and in Lean, assuming two readings are never a whole counter period apart. {arm} And that assumption is proved as well: after every entry, the kernel has a housekeeping compare armed within two million ticks.

*Animation, slide S5-2 · A 64-bit clock from a 32-bit counter*
- **The device: a line spool whose turns are the high word.** On "counter" (0.64 s) a spool of line sets at centre (*illustration*: a spool from the packing loft), a reading window over the line showing a 32-bit value; on "wraps." (3.20 s) the window passes `FFFF FFFF` and starts again at `0000 0000`.
- On "instant" (4.96 s) a small turn counter lights on the spool's hub, and on "doesn't." (5.28 s) it ticks from 0 to 1 at the wrap.
- card (6.24 s): on "sixty-four-bit" (7.20 s) a 64-bit value sets above the spool in two coloured halves, the hub's count on the left and the window's value on the right; on "wrap," (10.80 s) the spool turns again, the hub ticks to 2 and the value runs on without a jump. On "assuming" (13.68 s) two glance marks set on the line, less than one turn apart, *readings less than one counter period apart*.
- arm (16.96 s): the Evidence Card fills at the right with that assumption. On "entry," (20.08 s) a small compare marker clips onto the line just ahead of the window; on "million" (23.44 s) a bracket from the window to the marker, *armed within 2,000,000 ticks*.

**S5.3: Sporadic arrivals cannot flood**
- Sporadic Tasks are released by events, and events come in storms: here, an edge every 3 ms.
- The Kernel accepts a Release only when none is held and a whole minimum inter-arrival time (MIT, 15 ms here) has passed since the last; then it masks the line for that long, so edges inside the window bounce off.
- The number of intakes is bounded: a clause of the Kernel invariant in Verus (`intakes_linked`), and a theorem on the compiled code in Lean (`Sched/Intakes.lean`, `Sched/MaskFrame.lean`).

*Voiceover (recorded, F24, 28.32 s; cues mask 8.24 · card 20.64):*
> Sporadic tasks are released by events, and events can come in storms. Here, an edge every three milliseconds. {mask} The kernel accepts a release only when none is held, and a whole minimum inter-arrival time has passed since the last. Then it masks the line for that long, so edges inside the window bounce off. {card} And the number of intakes is bounded. That's a clause of the kernel invariant in Verus, and a theorem on the compiled code in Lean.

*Animation, slide S5-3 · Sporadic arrivals cannot flood*
- On "events," (2.04 s) an interrupt lane draws across the upper half; on "storms." (3.92 s) edges start to arrive along it; on "three" (6.64 s) their spacing is marked, *3 ms*.
- **The device: mask spans planted by each accepted edge.** mask (8.24 s): on "accepts" (8.72 s) the first edge turns into an amber ↑, *accepted*; on "minimum" (11.84 s) a grey span plants behind it on the lane, *15 ms*, its length matching.
- On "masks" (16.04 s) the span darkens, *masked*; on "bounce" (19.44 s) the edges that fall inside it bounce off as small grey ✗ and drop away, while the next edge after the span's end is accepted and plants the next span.
- card (20.64 s): on "intakes" (21.40 s) a small counter under the lane counts only the accepted edges, with a ceiling line it never crosses, *bounded*; on "Verus," (24.96 s) and "Lean." (27.76 s) the Evidence Card fills and files into the tray.

**S5.4: Budgets and deadlines**
- Budgets: time is charged only to the Job that's actually executing, so when L is preempted its meter freezes.
- When L's Budget hits zero, the overrun is detected and reported once per Job, not over and over (Verus; Lean `Sched/Overrun.lean`, `Sched/Slots.lean`).
- An armed deadline slot always belongs to a Task with a Release pending or a Job in progress (Lean `Sched/Deadline.lean`). One thing is trusted here: the single read of the cycle counter.

*Voiceover (recorded, F25, 25.52 s; cues over 8.32 · cards 14.96):*
> Budgets. Time is charged only to the job that's actually executing, so when L is preempted, its meter freezes. {over} When L's budget hits zero, the overrun is detected, and reported once per job, not over and over. {cards} And an armed deadline slot always belongs to a task with a release pending, or a job in progress. One thing is trusted here: the single read of the cycle counter.

*Animation, slide S5-4 · Budgets and deadlines*
- On "Budgets." (0.00 s) a two-lane Timeline (H above, L below) draws across the upper half. **The device: the Budget as an hourglass laid on its side when its Job is preempted** (*illustration*). On "executing," (3.76 s) L's block grows and an amber hourglass under it runs, sand falling.
- On "preempted," (5.68 s) H's block starts above and L's hourglass tips onto its side; on "freezes." (7.20 s) its sand lies still, and the line between the bulbs stops.
- over (8.32 s): H ends and the hourglass rights itself as L resumes. On "zero," (9.44 s) the top bulb empties; on "detected," (10.88 s) one red flag sets on L's lane, *overrun*; on "once" (12.24 s) L runs on past two more Kernel entries, and on "over." (14.16 s) no second flag appears at either.
- cards (14.96 s): on "deadline" (15.68 s) an Evidence Card fills, *an armed deadline slot belongs to a Task with a Release pending or a Job in progress*; on "trusted" (22.08 s) a second card, for the Budget accounting, takes a gold padlock (recurring 4) on its *Assumes* row, and on "counter." (24.80 s) the row reads *the cycle-counter read*.

**S5.5: On the rig: release timing**
- On the rig, `--release-timing` runs for 180 s (short) or 3,660 s (hour), with the stimulus pulsing and SPIM0 chaining EasyDMA transfers to load the bus. Both runs pass (recorded 2026-12-04).
- Hour run: 823,330 periodic Releases, all at their nominal instant; largest release lag 8,866 cycles (138.5 µs) against a bound of 12,500 cycles (about 195 µs); 203,333 of 203,333 pulses answered; the longest a Kernel interrupt waited (the hold) 6,980 cycles (109.1 µs) against 11,000.
- Short run: 40,487 Releases; lag 7,986 cycles (124.8 µs); hold 6,821 cycles (106.6 µs); 9,999 of 9,999 pulses; pulse to response 100–12,240 µs, median 2,380 (hour: 100–12,640, median 2,450). 13 counter wraps in the hour run, all handled: where the clock proof meets real wraps. **Run on an earlier binary.**

*Voiceover (recorded, F26, 43.44 s; cues lag 11.04 · pulse 25.20 · bars 28.64 · wraps 34.40):*
> On the rig, the release-timing test runs for three minutes, or for an hour, with the stimulus pulsing and D-M-A transfers loading the bus. Both runs pass. {lag} In the hour run: eight hundred and twenty-three thousand periodic releases, every one at its nominal instant. The largest release lag was under a hundred and forty microseconds, against a bound of about a hundred and ninety-five. {pulse} Every one of two hundred thousand pulses was answered. {bars} And the longest a kernel interrupt had to wait was a hundred and nine microseconds, against its bound. {wraps} Thirteen counter wraps, all handled. The proof said the clock is right across every wrap; the hour run is where wraps actually happen.

*Animation, slide S5-5 · On the rig: release timing*
- On "release-timing" (1.04 s) a Rig Report (recurring 3) spans the frame, `--release-timing`, two columns, *short · 180 s* and *hour · 3,660 s*, its mark *run on an earlier binary* in the corner; on "loading" (7.76 s) a small bus strip at its foot fills with back-to-back transfer blocks, *SPIM0 · EasyDMA*. On "pass." (9.92 s) both columns read **PASS**, *recorded 2026-12-04*.
- lag (11.04 s): rows print in both columns. On "twenty-three" (13.08 s) *823,330 Releases* (short 40,487); on "nominal" (16.88 s) *all at O + kT*; on "lag" (19.20 s) *largest lag 8,866 cycles · 138.5 µs* (short 7,986 · 124.8 µs).
- **The device: measured fills that stop short of the bound.** On "bound" (22.48 s) the lag row becomes a bar: a white bound tick at *12,500 cycles · ~195 µs* and an amber fill that grows from the left and stops at 138.5 µs.
- pulse (25.20 s): on "pulses" (26.96 s) *203,333 / 203,333 answered* (short 9,999 / 9,999), with *pulse to response: median 2,450 µs*. bars (28.64 s): on "wait" (30.56 s) the hold row's bar fills and stops at *6,980 cycles · 109.1 µs*, against its tick at *11,000*.
- wraps (34.40 s): on "Thirteen" (34.40 s) the *counter wraps* cell lights, *13* (short 0), and a small spool from S5-2 turns once beside it (callback); on "happen." (42.80 s) a thin line joins the cell to the hour column's header.

**S5.6: The pulse that was missed**
- That run wasn't always green. The first hour run, on 2026-11-01, failed one step: one pulse in 203,333 went unanswered, 587.879 s in, while every Kernel-side check passed.
- It was analysed, the Kernel changed, and the run has passed since. But that one pulse stays on the record as an open observation. **Run on an earlier binary.**

*Voiceover (recorded, F27, 24.08 s; cues open 15.12):*
> That run wasn't always green. The first hour run, in November, failed one step: one pulse in two hundred thousand went unanswered, nine minutes and forty-eight seconds in, while every kernel-side check passed. {open} It was analysed, the kernel changed, and the run has passed since. But that one pulse stays on the record, as an open observation.

*Animation, slide S5-6 · The pulse that was missed*
- **The device: a record whose one red row stays as green rows stack beneath it.** On "first" (2.72 s) a run record sets at the top of the frame, *hour run · 2026-11-01*, with its mark; on "failed" (4.92 s) its verdict prints **FAIL**.
- On "unanswered," (8.88 s) one row prints red, *pulses answered: 203,332 / 203,333*; on "forty-eight" (10.80 s) a timestamp beside it, *587.879 s*. On "kernel-side" (12.96 s) the rows under it print green one by one, *release lag ✓*, *hold ✓*, *events ✓*, *Budget accounts ✓*.
- open (15.12 s): on "analysed," (15.44 s) a slate note clips to the record, *analysed*; on "changed," (16.80 s) a copper tick, *Kernel changed*; on "since." (18.72 s) two later records stack below, each green, each **PASS** with its mark.
- On "pulse" (20.56 s) the red row in the first record keeps a red dot, which stays lit while the later records sit below it; on "open" (22.80 s) a tag hangs from the dot, *open observation*.

---

## S6. Faults and the safe state (~2.2 min) *[CP §2 rows 8, 10, 12; RT §2 boot checks, response]*

**S6.1: Containment**
- Three Partitions, each with its Jobs, flags, a Budget account and timer slots. Something goes wrong in one of them.
- The Health Monitor records the event first, then applies that Partition's response. A response other than the safe state changes only its own Partition's Tasks: every other Partition's Jobs, flags, Budget accounts and timer slots are exactly as they were.
- Evidence Card · Verus of the functions (`response_applied`, `violation_applied`) · Lean for every state a run can reach (`Sched/Contain*.lean`).

*Voiceover (recorded, F28, 32.64 s; cues fault 7.68 · rec 10.32 · resp 12.80 · card 27.20):*
> Faults. Picture three partitions, each with its jobs, flags, a budget account and timer slots. {fault} Now something goes wrong in one of them. {rec} The health monitor records the event first, {resp} and then applies that partition's response. A response other than the safe state changes only its own partition's tasks. Every other partition's jobs, flags, budget accounts and timer slots are exactly as they were. {card} That's proved in Verus of the functions, and in Lean for every state a run can reach.

*Animation, slide S6-1 · Containment*
- On "three" (1.52 s) three Partition columns set across the frame, sky, sand and rose; their contents fill as named: "jobs," (3.60 s) Job blocks, "flags," (4.32 s) two flags, "budget" (5.12 s) a Budget bar, "timer" (6.16 s) a row of slots.
- **The device: before-ghosts that coincide in the untouched columns.** fault (7.68 s): on "wrong" (8.64 s) a red spark lands in the sand column. At the same moment a faint outline copy of each column's contents (its *before*) sets exactly over it.
- rec (10.32 s): on "records" (11.12 s) the copper Health Monitor box at the top writes a line into a log strip, marked *1*.
- resp (12.80 s): on "applies" (13.28 s) the response arrives, marked *2*: in the sand column the Job blocks end and the flags reset, pulling away from their ghost. On "other" (21.28 s) the sky and rose columns' contents and ghosts are shown still lying exactly on each other, and on "exactly" (25.36 s) each takes a thin green outline and an *=*.
- card (27.20 s): on "Verus" (28.00 s) and "Lean" (30.00 s) the Evidence Card fills; on "reach." (32.20 s) it files into the tray.

**S6.2: The safe state is really safe**
- The safe state is where the system goes when a fault escalates, and it's proved to be safe: nothing is pending or deferred in it. A deadline or Budget event that arrives there has no effect, and an entry that starts in it changes nothing.
- Two planted bugs that break this (in `serve_slot`) are caught. It's carried by the invariant clause from earlier, `self.safe_state ==> self.no_release()`.
- The handlers of last resort, the code that runs when something is badly wrong, are proved to reach the safe state from any Kernel state at all (Lean `Sched/LastResort.lean`; one Kani harness), even one with a garbled log index.

*Voiceover (recorded, F29, 29.28 s; cues events 7.92 · mut 14.64 · card 17.52 · last 20.80):*
> The safe state is where the system goes when a fault escalates, and it's proved to be safe. Nothing is pending or deferred in it. {events} A deadline or budget event that arrives there has no effect, and an entry that starts in it changes nothing. {mut} Two planted bugs that break this are caught. {card} It's carried by that invariant clause from earlier. {last} And the handlers of last resort, the code that runs when something is badly wrong, are proved to reach the safe state from any kernel state at all.

*Animation, slide S6-2 · The safe state is really safe*
- **The device: the frame drained of colour, and events that bounce off it.** On "escalates," (2.72 s) a copper border draws round the frame and `saturation` drains the whole picture from full colour to grey over about 1.5 s; on "Nothing" (5.52 s) the Kernel's pending and deferred lists show empty.
- events (7.92 s): on "deadline" (8.36 s) and "budget" (8.88 s) two event arrows fly in from the left and bounce off the grey Kernel box; on "effect," (10.80 s) a small *no effect* tag. On "entry" (12.08 s) an entry arrow goes in and comes out unchanged, *changes nothing*.
- mut (14.64 s): on "planted" (14.88 s) two small red bugs (the only colour on screen) crawl into a `serve_slot` card; on "caught." (16.84 s) both are crossed out, ✗ ✗.
- card (17.52 s): on "clause" (19.12 s) the invariant clause from S1-3 slides in under the card (callback), and the Evidence Card fills.
- last (20.80 s): on "resort," (21.92 s) a dozen Kernel-state dots scatter round the frame, one tagged *garbled log index*; on "any" (27.60 s) each draws an arrow into the safe state, like a parachute's automatic activation device that fires the reserve whatever the jumper is doing (*illustration*, a small caption only); on "all." (28.88 s) the last arrow lands.

**S6.3: On the rig: corrupted boots**
- The boot checks are tested by breaking the boot on purpose (`--boot-checks`). For each case, the rig writes a mutation number over the probe and resets, and the boot corrupts one thing before its checks run. The judge requires the safe state, exactly the one matching check bit, and no Task released.
- Cases 1–4: a recorded CPUID that differs (bit 8), recorded priority bits of 8 against 3 implemented (bit 4), the wrong clock source (bit 10), PRIGROUP changed (bit 9). Case 11: lazy floating-point stacking switched on (bit 17). Case 12: the main stack overflowing below RAM (a HardFault, escalated from a BusFault, nothing reported).
- The untouched build has to boot normally, to `RSK-OK`. PASS, recorded 2026-12-04. **Run on an earlier binary.**

*Voiceover (recorded, F30, 32.08 s; cues c1 17.92 · c2 24.00 · ok 29.36):*
> The boot checks are tested by breaking the boot on purpose. For each case, the rig writes a mutation number over the probe and resets, and the boot corrupts one thing before its checks run. The judge requires the safe state, exactly the one matching check bit, and no task released. {c1} A wrong chip I-D, wrong priority bits, the wrong clock source, a changed priority grouping. {c2} Lazy floating-point stacking switched on. The main stack overflowing below RAM. {ok} And the untouched build has to boot normally.

*Animation, slide S6-3 · On the rig: corrupted boots*
- On "purpose." (2.64 s) a Rig Report (recurring 3) sets at the left, `--boot-checks`, with its mark. On "mutation" (5.36 s) a number writes into a small cell over the probe line; on "resets," (7.44 s) a reset arrow loops back to the boot.
- **The device: a status word where each corruption lights exactly one bit.** On "corrupts" (8.88 s) a 32-cell boot-check word sets across the right half, all dark; on "requires" (12.44 s) the judge's rule prints above it, *safe state · exactly one bit · no Task released*.
- c1 (17.92 s): four case rows print, and with each one bit lights red and goes dark again: "chip" (18.32 s) *case 1 · CPUID* → bit 8, "priority" (19.60 s) *case 2 · priority bits 8 vs 3* → bit 4, "clock" (21.04 s) *case 3 · clock source* → bit 10, "grouping." (23.04 s) *case 4 · PRIGROUP* → bit 9.
- c2 (24.00 s): on "Lazy" (24.00 s) *case 11 · lazy FP stacking* → bit 17; on "overflowing" (27.44 s) *case 12 · main stack below RAM*: no bit, a red *HardFault (from a BusFault)* tag instead, *expected*.
- ok (29.36 s): on "untouched" (29.68 s) the last row, *unmutated*, prints with the word still dark; on "normally." (31.36 s) `RSK-OK` and **PASS**, *recorded 2026-12-04*.

**S6.4: On the rig: injected faults**
- Fault responses are tested by injecting faults (`--response`): Tasks overrun under each kind of response, touch memory they shouldn't, overrun inside a Critical Section, restart, stop, and finally enter the safe state. 45 events, recorded in the expected order. PASS, recorded 2026-11-29.
- Meanwhile the Partition that injects nothing (`part0`) keeps running: 190 control Jobs, exactly as expected (189–190), with echo 63 and sensor 90, until the safe state at 1.9 s.
- Along the way, this test helped pin down a real bug: a stacking fault left pending behind an entry that ended a Job. Two witness builds reproduced it on the rig (the safe state followed 0.86 ms after an intake's stack violation), and then it was fixed. **Run on an earlier binary.**

*Voiceover (recorded, F31, 36.80 s; cues p0 17.76 · find 25.52):*
> Fault responses are tested by injecting faults. Tasks overrun under each kind of response, touch memory they shouldn't, overrun inside a critical section, restart, stop, and finally enter the safe state. Forty-five events, recorded in the expected order. {p0} Meanwhile, the partition that injects nothing just keeps running: a hundred and ninety control jobs, exactly as expected. {find} Along the way, this test helped pin down a real bug: a stacking fault left pending behind an entry that ended a job. Two witness builds reproduced it on the rig, and then it was fixed.

*Animation, slide S6-4 · On the rig: injected faults*
- On "injecting" (1.76 s) a Rig Report (recurring 3) sets at the left, `--response`, with its mark. **The device: recorded events dropping into an expected-order template.** Beside it, an empty template column of 45 slots, each labelled with the event it expects.
- Injected faults arrive as named and each recorded event drops into its slot, which ticks: "overrun" (3.92 s), "touch" (6.52 s), "inside" (8.48 s), "restart," (10.24 s), "stop," (11.20 s), "safe" (12.96 s), the slots between filling in a quick run. On "Forty-five" (14.16 s) a count, *45 / 45*, and on "order." (16.80 s) **PASS**, *recorded 2026-11-29*.
- p0 (17.76 s): on "nothing" (19.68 s) a sky panel at the right shows `part0`'s three counters ticking: control, echo, sensor. On "ninety" (22.20 s) control stops at *190* beside *expected 189–190*, with echo *63* and sensor *90*; on "expected." (24.32 s) a small *safe state at 1.9 s* tag under them.
- find (25.52 s): on "bug:" (28.24 s) a small finding card slides in below: a stacking fault drawn as a red marker waiting behind an entry that ended a Job, on "pending" (30.16 s). On "witness" (33.04 s) two witness chips set under it, *safe state 0.86 ms after the stack violation*; on "fixed." (36.24 s) the card takes a green *fixed* tag.

---

## S7. Walls in memory (~1.8 min) *[CP §3; CP §4 EasyDMA row; RT §2 isolation, measurement HW-15]*

**S7.1: What the MPU views guarantee**
- Each Partition runs inside a view the MPU enforces. Verus proves, from the layout's well-formedness (`PartitionLayout::wf`), that views share nothing writable, that no view grants Kernel memory or a Kernel peripheral, that a read-only window isn't writable, and that nothing below a Partition's stack is writable, so a stack overflow faults instead of corrupting something.
- Kani then checks, bit for bit, that the two hardware words programming each region (RBAR and RASR) encode exactly that view.
- Evidence Card. Assumes: the MPU decides the way the hardware model says (tested in S8).

*Voiceover (recorded, F32, 36.64 s; cues views 6.16 · kani 24.48 · card 31.92):*
> Memory. Each partition runs inside a view that the memory protection unit enforces. {views} Verus proves, from the layout's well-formedness, that views share nothing writable, that no view grants kernel memory or a kernel peripheral, that a read-only window isn't writable, and that nothing below a partition's stack is writable, so a stack overflow faults instead of corrupting something. {kani} Kani then checks, bit for bit, that the two hardware words programming each region encode exactly that view. {card} What's assumed is that the protection unit decides the way the hardware model says.

*Animation, slide S7-1 · What the MPU views guarantee*
- On "Memory." (0.00 s) a tall memory map sets at the left: Kernel RAM (copper), `part0`, `part1`, `part2` RAM (sky, sand, rose), peripheral windows, a read-only window. On "view" (2.88 s) `part0`'s view lays over it as a translucent stencil.
- **The device: stencils that never share a writable byte.** views (6.16 s): on "share" (9.84 s) the three Partition stencils lay over the map in turn, each sliding past the others with no writable cell under two at once; on "grants" (12.24 s) each stencil is shown stopping short of the copper band; on "read-only" (15.44 s) the read-only window lights in every stencil without a write mark.
- On "below" (18.48 s) the band under each Partition's stack fills with diagonal hatching from `lines`, for about three seconds, *no write*; on "overflow" (21.36 s) a stack in one Partition grows down into its hatched band and sparks red, *faults*, instead of crossing into the next region.
- kani (24.48 s): on "words" (27.76 s) two 32-bit words set at the right, `RBAR` and `RASR`; on "region" (28.96 s) `RASR`'s cells group into fields, *size · subregions · access*, and a thin line runs from each field to the matching edge of `part0`'s stencil; on "view." (30.96 s) a tangerine ✓.
- card (31.92 s): on "protection" (33.28 s) the Evidence Card fills, with a gold padlock on *Assumes: the MPU decides as the hardware model says*; on "says." (35.92 s) it files into the tray.

**S7.2: Buffers, EasyDMA, and Kernel RAM**
- Peripherals with their own DMA (EasyDMA) can write memory behind the MPU's back, so the Kernel checks every transfer: a request is granted only for the owner's permitted buffer (Verus `ok == spec_…`; Kani `dma_permitted_matches_recomputation`).
- The EasyDMA write service reaches only the caller's own peripheral, and never a pointer or count register; four planted bugs in it are caught.
- A Job that writes only what its view grants leaves Kernel RAM untouched, so a message stored in a Kernel mailbox is the one a later receive copies out (Verus model lemma · Config_Checker on each binary · Lean joins the two, `Sched/StorageJoin.lean`).

*Voiceover (recorded, F33, 33.44 s; cues cards 11.44 · ram 24.16):*
> Peripherals with their own D-M-A can write memory behind the protection unit's back, so the kernel checks every transfer. A request is granted only for the owner's permitted buffer. {cards} That's proved in Verus, and checked bit for bit by Kani. The D-M-A write service reaches only the caller's own peripheral, and never a pointer or count register; four planted bugs in it are caught. {ram} And a job that writes only what its view grants leaves kernel RAM untouched, so a message stored in a kernel mailbox is the one a later receive copies out.

*Animation, slide S7-2 · Buffers, EasyDMA, and Kernel RAM*
- On "D-M-A" (1.36 s) the memory map returns small at the left with an MPU wall drawn round each Partition's region; a peripheral icon sets outside it. **The device: a DMA arrow that bends round the MPU wall.** On "behind" (2.92 s) an arrow from the peripheral curls round the wall's edge into memory, untouched by the wall.
- On "checks" (5.84 s) a copper Kernel gate sets on the arrow's path at the peripheral, `dma_permitted`; on "owner's" (9.52 s) a request for the owner's buffer passes, ✓; on "buffer." (10.48 s) a request aimed at another Partition's buffer stops at the gate, ✗.
- cards (11.44 s): on "Verus," (12.16 s) and "Kani." (14.32 s) the first Evidence Card fills. On "service" (16.16 s) the peripheral's register block opens, its own data registers lit; on "pointer" (19.76 s) and "count" (20.40 s) the `PTR` and `MAXCNT` registers grey out behind a copper bar; on "four" (21.68 s) four small red bugs try the service and each is crossed out, ✗ × 4.
- ram (24.16 s): on "untouched," (27.76 s) a Job's writes land only inside its stencil, and the copper Kernel RAM band stays still; on "stored" (29.60 s) a message sets into a slot of the Kernel mailbox; on "copies" (32.84 s) a later receive lifts out a copy that lies exactly on the stored one. The third card fills.

**S7.3: On the rig: the access matrix**
- On the rig (`--isolation`, PASS, recorded 2026-11-29), a Task in each Partition walks an access matrix: reads, writes and jumps to places it must not reach (another Partition's RAM and code, Kernel RAM, Kernel peripherals, below its own stack, a read-only window).
- Every attempt that has an address faults and ends the Job; the ones this configuration has no such window for are skipped. `part0.control` 27 attempts, 25 faults (23 MemManage, 2 BusFault); `part1.log` 27, 24 faults; `part2.sampler` 27, 24 faults. No walker survived. EasyDMA: 5 of 5 bad requests refused, 2 of 2 good ones accepted.
- And the footprint, one hardware fact the proofs assume, measured directly in the measurement configuration: an EasyDMA transfer into a 64-byte buffer with 8-byte guards on both sides, at 8 Mbps, 1 Mbps and 125 kbps on SPIM0, and 8 Mbps on SPIM1. The guards are never touched. **Run on an earlier binary.**

*Voiceover (recorded, F34, 36.96 s; cues fault 8.36 · dma 18.08 · foot 22.88):*
> On the rig, a task in each partition walks an access matrix: reads, writes and jumps to places it must not reach. {fault} Every attempt that has an address faults, and ends the job; the ones this configuration has no such window for are skipped. No walker survived. {dma} Five bad D-M-A requests are refused, and two good ones accepted. {foot} And one hardware fact the proofs assume is measured directly: a D-M-A transfer into a sixty-four-byte buffer with eight-byte guards on both sides, at three bit rates, and on a second peripheral. The guards are never touched.

*Animation, slide S7-3 · On the rig: the access matrix*
- On "access" (3.04 s) a Rig Report (recurring 3) frames the upper two-thirds, `--isolation`, with its mark; inside it a grid: three rows (one per Partition walker, a flat slate icon), columns for the forbidden targets. **The device: walkers stepping across a forbidden grid.** On "reads," (4.48 s), "writes" (5.24 s) and "jumps" (5.84 s) the column groups label themselves *read · write · execute*.
- fault (8.36 s): on "address" (9.44 s) each walker steps into its first cell and a red spark lands, *fault*; on "ends" (11.08 s) the walker drops back to the row's start with *END_JOB*, and steps again, cell after cell. On "skipped." (15.32 s) the cells with no such window grey out, *skipped*. On "survived." (16.96 s) counters set at each row's end, *27 · 25 faults*, *27 · 24*, *27 · 24*, and **PASS**, *recorded 2026-11-29*.
- dma (18.08 s): on "refused," (20.08 s) a row of five DMA request chips bounces off the gate, ✗ × 5; on "accepted." (22.04 s) two pass, ✓ × 2.
- foot (22.88 s): on "sixty-four-byte" (28.32 s) a 64-byte buffer sets below the report with 8-byte guard cells on both sides, and a fine red thread strung across each guard (a tell-tale: it breaks if anything touches it). On "three" (32.24 s) three transfers fill the buffer in turn, labelled *8 Mbps · 1 Mbps · 125 kbps*, and on "second" (33.76 s) a fourth, *SPIM1 · 8 Mbps*; on "never" (36.00 s) both threads still hang unbroken, with the mark on the panel.

---

## S8. Down to the metal (~3.1 min) *[CP §4; RT §2 hardware-model differential tests]*

**S8.1: Entry cores over a hardware model**
- The layer where Rust meets the hardware. Every way into the Kernel (a supervisor call, an interrupt, the time base, a fault, the boot, and the rest) has an entry core, each proved in Verus over a model of the hardware: 489 items (`rsk-kernel`).
- After every entry, the priority mask (BASEPRI) is the value the Kernel's state calls for, the one vector pended is the selected Task's, and the memory view loaded is the dispatched Job's Partition's. Lean (every core returns and keeps the invariant) and Kani (`arch_records_match_the_stack_over_kernel_entries`) check these cores again.
- If a Partition runs out of stack at dispatch, that's the Partition's fault, not the Kernel's (Verus `stack_violation_core`; a host test runs the real cores through it).

*Voiceover (recorded, F35, 37.36 s; cues left 17.12 · card 29.04 · stack 31.68):*
> Now the layer where Rust meets the hardware. Every way into the kernel, a supervisor call, an interrupt, the time base, a fault, the boot, has an entry core, and each is proved in Verus over a model of the hardware: four hundred and eighty-nine items. {left} After every entry, the priority mask is the value the kernel's state calls for, the one vector pended is the selected task's, and the memory view loaded is the dispatched job's partition's. {card} Lean and Kani check these cores again. {stack} And if a partition runs out of stack at dispatch, that's the partition's fault, not the kernel's.

*Animation, slide S8-1 · Entry cores over a hardware model*
- On "hardware." (1.84 s) a copper box, *entry cores*, sets at centre on a dashed slate blueprint, *hardware model*. On "way" (3.44 s) entry paths fan into it from the left as named: "supervisor" (4.88 s), "interrupt," (6.16 s), "time" (7.04 s), "fault," (8.00 s), "boot," (8.72 s). On "eighty-nine" (15.44 s) a count sets under it, `489 verified`.
- **The device: three readouts that snap to what the Kernel's state calls for.** left (17.12 s): three readouts set on the right, each with a target value from the Kernel's state above it. An entry pulses through, and on "priority" (18.80 s) the BASEPRI readout swings and settles on its target; on "vector" (22.48 s) the pended-vector readout settles on the selected Task's; on "memory" (25.36 s) the MPU-view readout settles on the dispatched Job's Partition's colour.
- card (29.04 s): on "Lean" (29.04 s) and "Kani" (29.52 s) the Evidence Card fills with periwinkle and tangerine badges beside the teal one.
- stack (31.68 s): on "out" (32.88 s) a dispatch arrow aims into a Partition box whose stack strip is full; on "partition's" (34.96 s) the red fault marker lands on the Partition box, and on "kernel's." (36.56 s) the copper box stays clear.

**S8.2: The edge of the proofs: trusted leaves**
- Follow the calls all the way down and you reach the leaves: ten functions of the hardware trait (`Cm4Hw`: `apply`, `ram_read`, `ram_write`, `now`, `cycles`, …) plus a plain `read` and `write` (and `write_u8`). Each is a single register access or a single instruction.
- Below that line there's nothing for a Rust prover to read, so each is stated as one step of the model and trusted, and each has a test on the rig.
- Just above the line everything is proved: what each driver writes to the registers (Verus against a register-file model; Lean `Hw/Model.lean`), that choosing a driver for an action is exactly the model's step (`Sched/ApplyHw.lean`), and that after boot no interrupt's priority changes and no Kernel vector is ever disabled (`Sched/VecPrio.lean`, `Sched/NeverDisabled.lean`).

*Voiceover (recorded, F36, 35.76 s; cues leaves 3.84 · above 20.96):*
> Follow the calls all the way down, and you reach the leaves. {leaves} Ten functions of the hardware trait, plus a plain read and write. Each is a single register access or a single instruction. Below that line there's nothing for a Rust prover to read, so each is stated as one step of the model and trusted, and each has a test on the rig. {above} Just above the line, though, everything is proved: what each driver writes to the registers, that choosing a driver for an action is exactly the model's step, and that after boot, no interrupt's priority changes and no kernel vector is ever disabled.

*Animation, slide S8-2 · The edge of the proofs: trusted leaves*
- **The device: a call tree followed down to its padlocked leaves.** On "calls" (0.48 s) a call tree starts at the top with one entry core and branches downward: drivers, then the hardware trait; on "leaves." (2.72 s) it reaches a row of leaves along the lower third.
- leaves (3.84 s): on "Ten" (3.84 s) ten leaves light with their names, and on "plain" (6.40 s) the plain `read` and `write` (and `write_u8`) join the row. On "single" (8.64 s) each leaf shows its one operation, *volatile read*, *volatile write*, *one instruction*.
- On "Below" (11.84 s) a dashed line draws under the leaves' tops; on "nothing" (13.04 s) the space below it greys, *nothing for a Rust prover to read*. On "trusted," (18.00 s) a gold padlock (recurring 4) drops onto every leaf; on "rig." (20.00 s) each padlock takes a small slate tag, *rig test*.
- above (20.96 s): on "above" (21.28 s) the branches just over the line turn green as named: "driver" (24.40 s) *driver register writes*, "action" (27.52 s) *action → driver = the model's step*, "priority" (32.16 s) *no priority changed after boot*, "vector" (34.00 s) *no Kernel vector disabled*.

**S8.3: The hardware model, tested against the chip**
- The hardware model is fifteen rules about the chip: how priorities are encoded, how the priority mask works, how the interrupt controller arbitrates, what an exception pushes on the stack, how regions are matched, how the timer compare behaves, and so on.
- From the model come lemmas the Kernel proofs rely on: the interrupt controller takes the dispatch vector of exactly the Task the scheduling rule admits; a Kernel-level exception is never masked by BASEPRI; a Job cannot set PRIMASK.
- That the chip really is this model can't be proved, only tested: code in the boot and in probe Tasks performs each rule on the real chip and records what happened, and the judge compares. PASS, recorded 2026-11-29: 14 matched, 0 mismatched; three have parts the rig doesn't exercise (HW-04, HW-09, HW-14); the fifteenth, the EasyDMA footprint (HW-15), is the measurement already shown. **Run on an earlier binary.**

*Voiceover (recorded, F37, 42.08 s; cues lem 16.08 · test 19.52 · res 32.32):*
> The hardware model is fifteen rules about the chip: how priorities are encoded, how the priority mask works, how the interrupt controller arbitrates, what an exception pushes on the stack, how regions are matched, how the timer compare behaves, and so on. {lem} From the model come lemmas the kernel proofs rely on. {test} That the chip really is this model can't be proved; it can only be tested. So code in the boot and in probe tasks performs each rule on the real chip, records what happened, and the judge compares. {res} Fourteen matched, none mismatched. Three have parts the rig doesn't exercise, and the fifteenth, the D-M-A footprint, is the measurement we already saw.

*Animation, slide S8-3 · The hardware model, tested against the chip*
- On "fifteen" (1.36 s) fifteen rule cards set in a 5 × 3 grid across the upper half, blank; they take their names as the voice lists examples: "encoded," (4.60 s), "mask" (6.00 s), "arbitrates," (8.32 s), "pushes" (10.32 s), "matched," (12.60 s), "compare" (13.88 s), and on "on." (15.28 s) the rest fill in together.
- lem (16.08 s): on "lemmas" (17.12 s) three pills slide out from under the grid, *the controller takes exactly the admitted Task's vector*, *a Kernel exception is never masked by BASEPRI*, *a Job cannot set PRIMASK*.
- **The device: drop-test targets, the model's prediction ringed and the chip's record landing in it.** test (19.52 s): on "tested." (23.36 s) the grid moves into a Rig Report frame (recurring 3) with its mark. On "performs" (26.88 s) each card shows a small target ring: where the model says the result must land (*illustration*: a drop-test target from the packing loft). On "records" (29.20 s) a weighted marker falls onto each ring in turn, the chip's recorded result; on "compares." (31.12 s) the judge's line runs across the grid.
- res (32.32 s): on "Fourteen" (32.32 s) fourteen markers sit inside their rings and those cards turn green, *14 matched*; on "none" (33.60 s) *0 mismatched*. On "Three" (35.04 s) three cards take a small tag, *parts not tested*, with *HW-04 · HW-09 · HW-14* in the report's footer; on "fifteenth," (37.92 s) the fifteenth card points an arrow off-panel, *HW-15: the EasyDMA footprint, measured (S7-3)*, and **PASS**, *recorded 2026-11-29*.

**S8.4: The assembly stubs, proved from the binary**
- The assembly stubs switch from one Job to another. A resumed Job must get back exactly its registers (R4–R11, S16–S31), its stack pointer and PSP, and its CONTROL state.
- Proved in Verus against a model of the stubs, and then in Lean from the machine code itself: the halfwords of the linked binary are decoded by a model of the processor's instructions, and every path through each stub reaches the state the model says (`Sched/StubCode.lean`, `StubRefine.lean`, `StubPaths.lean`).
- No configurable-priority exception can split a stub, and the Kernel is never re-entered from a Kernel section (`NoReentry.lean`). Assumed: the instruction model is the processor's, which a test checks against two emulators. Any binary can be compared against the proved one (`cargo xtask stubs <binary>`).

*Voiceover (recorded, F38, 41.36 s; cues bin 9.76 · card 26.48 · cmp 38.36):*
> The assembly stubs switch from one job to another. A resumed job must get back exactly its registers, its stack pointer and its control state. {bin} This is proved in Verus against a model of the stubs, and then, in Lean, from the machine code itself: the halfwords of the linked binary are decoded by a model of the processor's instructions, and every path through each stub is shown to reach the state the model says. {card} No exception can split a stub, and the kernel is never re-entered from a kernel section. What's assumed is that the instruction model is the processor's, which a test checks against two emulators. {cmp} And any binary can be compared against the proved one.

*Animation, slide S8-4 · The assembly stubs, proved from the binary*
- **The device: registers folded into a pack in a set order, and unpacked exactly.** On "switch" (1.12 s) a Job's register set sets at the left as a column of labelled tiles; on "registers," (6.08 s) `R4`–`R11` and `S16`–`S31` fold one after another into a slate pack (*illustration*: a canopy folded in set order into its container), then on "stack" (7.20 s) `SP` and `PSP`, and on "control" (8.40 s) `CONTROL` last; the pack closes and a second Job's block runs beside it.
- bin (9.76 s): the pack sits at the left. On "halfwords" (16.72 s) a strip of hex halfwords sets across the middle, *read from the linked binary*; on "decoded" (18.76 s) a periwinkle decoder line turns each into a Thumb instruction under it; on "every" (21.92 s) the stub's paths branch out from the first instruction, and on "reach" (24.36 s) each path ends on the same box, *the stub model's state* ✓. The pack opens and the tiles unfold back into the column in reverse order, each landing in its old place.
- card (26.48 s): on "split" (27.60 s) and "re-entered" (29.88 s) the Evidence Card fills; on "assumed" (32.36 s) a gold padlock on its *Assumes* row, *the Armv7-M semantics is the processor's*, and on "emulators." (37.20 s) two small emulator chips set beside it.
- cmp (38.36 s): on "compared" (39.64 s) a terminal line types `cargo xtask stubs <binary>`, and the small ladder flashes: the periwinkle bracket reaches across the red crack onto Binary and patches part of it.

**S8.5: Reset, and checksums**
- Two quick ones. From the reset's very first action until the start clears it, interrupts stay masked (PRIMASK), and time zero comes only after a boot that passed its checks (Verus; Lean `reset_bracket`). The Link_Checker also confirms, in each binary, that the reset handler masks interrupts first.
- The Kernel's checksum and the Config_Checker's checksum compute the same CRC-32 of the same stated image, every field once and in order, both proved against one Lean definition (`Tools/CrcSpec.lean`).

*Voiceover (recorded, F39, 27.52 s; cues crc 17.84):*
> Two quick ones. From the reset's very first action until the start clears it, interrupts stay masked, and time zero comes only after a boot that passed its checks. The link checker also confirms, in each binary, that the reset handler masks interrupts first. {crc} And the kernel's checksum and the config checker's checksum compute the same C-R-C of the same stated image, both proved against one Lean definition.

*Animation, slide S8-5 · Reset, and checksums*
- **The device: one bar held from reset to start.** On "reset's" (1.88 s) a short timeline sets across the upper half from *reset* to *start*; on "first" (2.64 s) a copper bar starts at its left end, *interrupts masked*, and on "clears" (4.32 s) it runs to the right and ends exactly at *start*.
- On "time" (7.28 s) a *0* marker hovers over the timeline; on "passed" (9.68 s) the boot-check segment ticks green and the *0* drops into place just after it, never before.
- On "link" (11.48 s) a lilac tag sets at the timeline's left end; on "first." (16.80 s) the reset handler's first instruction lights, `cpsid i`, with a lilac ✓.
- crc (17.84 s): on "kernel's" (18.08 s) a copper CRC box sets at the lower left, on "config" (19.44 s) a lilac one at the lower right; on "image," (24.00 s) one image strip between them, its fields in order; on "definition." (26.64 s) both boxes draw an arrow up into one periwinkle card, `CrcSpec`.

---

## S9. Messages, protocols and the API (~1.9 min) *[CP §4 Endpoint and SVC rows; CP §9]*

**S9.1: Endpoint services**
- Partitions talk through Kernel-owned mailboxes (Endpoints). An accepted send appends at the back; an accepted receive takes the oldest message and delivers all of it.
- A refused send or receive leaves every channel exactly as it was. If a Partition is stopped or restarted, its channels are emptied and its peers are told (`PeerChanged`).
- All proved in Verus (`endpoint_send_core`, `endpoint_recv_core`), and again in Lean on the compiled entry cores (`Sched/Endpoint*.lean`); the raw byte copy itself is proved in Verus only.

*Voiceover (recorded, F40, 24.72 s; cues send 3.28 · recv 6.04 · ref 10.16 · stop 14.64 · card 20.40):*
> Partitions talk through kernel-owned mailboxes. {send} An accepted send appends at the back; {recv} an accepted receive takes the oldest message, and delivers all of it. {ref} A refused send or receive leaves every channel exactly as it was. {stop} And if a partition is stopped or restarted, its channels are emptied, and its peers are told. {card} All proved in Verus, and again in Lean on the compiled entry cores.

*Animation, slide S9-1 · Endpoint services*
- **The device: a queue that takes at the back and gives whole messages from the front.** On "mailboxes." (2.08 s) a copper queue sets between a sky `part0` box at the left and a sand `part1` box at the right, three slots long.
- send (3.28 s): on "appends" (4.48 s) a message block from `part0` slides into the queue's back slot.
- recv (6.04 s): on "oldest" (7.68 s) the front message lifts out toward `part1`; on "all" (9.20 s) its bytes travel as one block, none left behind in the slot.
- ref (10.16 s): on "refused" (10.36 s) a send arrives and bounces off the back, red; on "every" (12.28 s) a faint outline of the queue's earlier contents lies over it and matches cell for cell, *=*.
- stop (14.64 s): on "stopped" (15.68 s) `part1` greys; on "emptied," (18.08 s) the queue's slots clear; on "told." (19.56 s) a flag lights on `part0`, `PeerChanged`. card (20.40 s): on "Verus," (21.20 s) and "Lean" (22.48 s) the Evidence Card fills.

**S9.2: One specification for both sides of a call**
- When an application calls the Kernel, the API packs a request word and the Kernel unpacks it. Both sides are proved against one shared specification (`svc_abi`), so the Kernel reads back exactly the Endpoint, role and channel the API meant, and the API reads the reply exactly as the Kernel's codes mean it (Verus: 78 verified on `rsk`, plus `svc_served` on the Kernel).
- The call number is only ever read from an address checked to be in flash.
- Trusted: that a supervisor call really is one run of the Kernel's handler (ten trusted call specifications), and even that is proved in Lean up to the Rust half. Also on screen: `Shared::lock` runs the closure once; an EasyDMA buffer's bytes are reachable only when no transfer holds it.

*Voiceover (recorded, F41, 32.40 s; cues abi 6.40 · cards 19.68):*
> When an application calls the kernel, the A-P-I packs a request word, and the kernel unpacks it. {abi} Both sides are proved against one shared specification, so the kernel reads back exactly the endpoint, role and channel the A-P-I meant, and the A-P-I reads the reply exactly as the kernel's codes mean it. {cards} The call number is only ever read from an address checked to be in flash. What's trusted is that a supervisor call really is one run of the kernel's handler, and even that is proved in Lean up to the Rust half.

*Animation, slide S9-2 · One specification for both sides of a call*
- On "application" (0.64 s) a sky Partition box sets at the left and a copper Kernel box at the right. On "packs" (3.04 s) a 32-bit request word assembles at the left from three values; on "unpacks" (5.20 s) a copy of it travels right and the Kernel splits it.
- **The device: one field template laid over both sides of the word.** abi (6.40 s): on "shared" (8.32 s) a periwinkle-edged template, `svc_abi`, drops over the word on the left and a copy over the word on the right, with the same field boundaries; on "endpoint," (12.08 s), "role" (12.88 s) and "channel" (13.44 s) the matching fields light on both sides at once. On "reply" (16.76 s) a reply code travels back left and reads through the same template.
- cards (19.68 s): on "address" (21.68 s) a small address bar sets under the Kernel, flash range shaded, and on "flash." (22.96 s) the call number's address lands inside it, ✓.
- On "trusted" (24.24 s) a gold padlock clips onto the arrow between the two boxes, *one run of the Kernel's handler*; on "Lean" (30.64 s) a periwinkle bracket runs along the arrow and stops partway, *proved up to the Rust half*. Two small cards set beneath, on `Shared::lock` and EasyDMA buffers.

**S9.3: Protocols that cannot deadlock**
- Partitions can follow multiparty protocols: who sends what to whom, in what order (here three roles, alpha, beta and gamma).
- The Protocol_Checker runs on every build. It explores every configuration the protocol can reach, and accepts it only if none is deadlocked.
- The checker itself is proved in Verus, and again on its compiled code in Lean (`Proto/*.lean`). Evidence Card · checker on every build · Verus · Lean.

*Voiceover (recorded, F42, 20.16 s; cues chk 6.00 · card 14.92):*
> Partitions can follow multiparty protocols: who sends what to whom, in what order. {chk} The protocol checker runs on every build. It explores every configuration the protocol can reach, and accepts it only if none is deadlocked. {card} The checker itself is proved in Verus, and again on its compiled code in Lean.

*Animation, slide S9-3 · Protocols that cannot deadlock*
- On "multiparty" (1.20 s) three lifelines set at the left, *alpha*, *beta*, *gamma*; on "sends" (3.28 s) message arrows draw between them in order, the last on "order." (5.12 s).
- **The device: the reachable-configuration graph grown node by node, none stuck.** chk (6.00 s): on "build." (8.00 s) a single start node sets at the right; on "explores" (8.96 s) the graph grows outward node by node, each new node drawn with the arrows leaving it; on "reach," (11.60 s) it stops growing; on "deadlocked." (13.84 s) every node shows an outgoing arrow or the end mark, and none turns red.
- card (14.92 s): on "Verus," (16.64 s) and "Lean." (19.44 s) the Evidence Card fills and files into the tray.

**S9.4: The type checker as a prover**
- Some guarantees are kept by the type checker. Enter a Resource twice: a borrow error (`E0499`). Let a reference escape its Critical Section, reach an undeclared Resource, call an operation the protocol state doesn't allow, use a role value twice, or send a message type with padding (a failed `const` assertion): none of these compile.
- Each one has a rule-abiding twin that does.
- A fixture workspace of 21 crates checks that every rule-breaker fails with its named error and every twin compiles. Evidence Card: *API misuse does not compile.*

*Voiceover (recorded, F43, 31.44 s; cues twin 20.24 · card 23.60):*
> Some guarantees are kept by the type checker. Enter a resource twice: a borrow error. Let a reference escape its critical section, reach an undeclared resource, call an operation the protocol state doesn't allow, use a role value twice, or send a message type with padding: none of these compile. {twin} And each one has a rule-abiding twin that does. {card} A fixture workspace of twenty-one crates checks that every rule-breaker fails with its named error, and that every twin compiles.

*Animation, slide S9-4 · The type checker as a prover*
- **The device: six rule-breakers, each paired with a twin that compiles.** Six small code fixtures set in a 3 × 2 grid as named, each slamming into a red error line under it: "Enter" (2.96 s) *borrow error · `E0499`*, "escape" (7.20 s) *reference escapes*, "undeclared" (9.52 s) *undeclared Resource*, "operation" (11.44 s) *no such method in this state*, "role" (14.56 s) *value used after move*, "padding:" (17.60 s) *const assertion fails* (error kinds, not the compiler's wording). On "compile." (19.20 s) the six error lines pulse once together.
- twin (20.24 s): on "twin" (22.08 s) each fixture gets a twin beside it, one changed token, and each twin compiles with a green ✓.
- card (23.60 s): on "twenty-one" (24.96 s) the grid shrinks into a small crate rack, *21 crates*; on "fails" (27.60 s) and "compiles." (30.40 s) the Evidence Card fills, *API misuse does not compile*, with a white-outline rule badge.

---

## S10. From declaration to binary (~2.8 min) *[CP §6, §7, §8; RT §2 stack painting, nightly]*

**S10.1: The Generator's arithmetic**
- Everything starts from one declaration, which a Generator turns into tables: priority bytes, Ceilings, region sizes, the conversion of times into ticks, the timer-slot plan, the lock stack's capacity.
- Its arithmetic is proved: rounded in the safe direction, with no truncation anywhere. 327 items in Verus, and again in Lean (`Tools/Gen*.lean`).

*Voiceover (recorded, F44, 24.08 s; cues out 2.64 · card 14.08):*
> Everything starts from one declaration, {out} which a generator turns into tables. Priority bytes, ceilings, region sizes, the conversion of times into ticks, the timer-slot plan, the lock stack's capacity. {card} Its arithmetic is proved: rounded in the safe direction, with no truncation anywhere. Three hundred and twenty-seven items in Verus, and again in Lean.

*Animation, slide S10-1 · The Generator's arithmetic*
- On "declaration," (1.52 s) a lilac declaration card sets at the left. out (2.64 s): on "generator" (2.88 s) a Generator box sets beside it; numbers spill out to the right as named: "Priority" (5.12 s), "ceilings," (6.32 s), "region" (7.24 s), "conversion" (8.48 s), "timer-slot" (10.80 s), "lock" (12.24 s).
- **The device: a time rounded toward the safe side.** card (14.08 s): on "arithmetic" (14.32 s) the *times into ticks* number opens into its working (*for example*): a time in milliseconds, a tick length, and a quotient that falls between two whole ticks; on "rounded" (16.16 s) an arrow carries it to the neighbour marked *safe direction*, never the other one.
- On "truncation" (18.16 s) a wide value is shown landing in its field whole, with no digits cut off the end. On "twenty-seven" (20.76 s) a count sets, `327 verified`, and on "Lean." (23.36 s) the Evidence Card fills.

**S10.2: It refuses what it should, and says what it did**
- Before anything is generated, the declaration passes three gates: one for the numeric conditions (`accept`); one for ownership (`own_accept`: names, peripherals, interrupt lines, Resources, Endpoint ranges, a gating order with no cycle, chains and the receive-first rule); and one for the memory plan (`plan_check`: disjoint, aligned regions inside the Target's memory, nothing writable below a stack). Each gate is a checker proved to answer true exactly when its condition holds.
- A declaration that fails one produces nothing. After generation, a proved comparison (`derives`) checks that what was derived is what was declared, field by field (one-sided: that it never refuses a correct derivation is shown by runs).
- Not proved: the parser, the error messages and the emitted text. The Config_Checker reads the result back instead.

*Voiceover (recorded, F45, 43.68 s; cues stop 25.20 · derive 28.64 · not 35.68):*
> Before anything is generated, the declaration passes three gates. One for the numeric conditions; one for ownership: names, peripherals, interrupt lines, resources, a gating order with no cycle; and one for the memory plan: disjoint, aligned regions inside the target's memory. Each gate is a checker proved to answer true exactly when its condition holds. {stop} A declaration that fails one produces nothing. {derive} After generation, a proved comparison checks that what was derived is what was declared, field by field. {not} What isn't proved: the parser, the error messages and the emitted text. The config checker reads the result back instead.

*Animation, slide S10-2 · It refuses what it should, and says what it did*
- **The device: three gates with an output tray that stays empty on a fail.** On "three" (3.36 s) three gates set in a row across the middle, with an empty output tray after the last. On "numeric" (5.28 s) the first is labelled `accept`; on "ownership:" (7.56 s) the second, `own_accept`, its conditions writing small under it from "names," (8.48 s) to "cycle;" (12.96 s); on "memory" (14.64 s) the third, `plan_check`.
- On "exactly" (22.72 s) a good declaration passes all three and the tray fills with tables.
- stop (25.20 s): the tray clears. On "fails" (26.16 s) a second declaration (*for example*: two Resources owned twice) stops at `own_accept` with a red ✗; on "nothing." (27.44 s) the tray stays empty, *nothing emitted*.
- derive (28.64 s): the good declaration's tables return. On "comparison" (30.32 s) a lilac equation sets over the tray, `derived = declared`; on "field" (34.00 s) its fields check off one by one down a short list, and the equation closes. A small note sets under it, *one-sided: never refusing a correct derivation is shown by runs*.
- not (35.68 s): on "parser," (37.28 s), "messages" (38.40 s) and "text." (39.76 s) three grey strips set under the gates, *not proved*; on "back" (42.64 s) a lilac arrow runs from the emitted text back to a Config_Checker chip.

**S10.3: The tables, and the image**
- The generated tables of all fourteen configurations are proved in Lean (`Tab/<Configuration>/Proofs.lean`).
- Every accessor returns, every dispatch binding names a real Task and one of the board's interrupt lines, and the configuration image the Config_Checker reads is exactly the image of the configuration (`CONFIG`) the Kernel runs from: proved by evaluation, inside Lean's kernel. A compile-time assertion in the generated crate backs it.

*Voiceover (recorded, F46, 22.32 s; cues card 4.96):*
> The generated tables of all fourteen configurations are proved in Lean. {card} Every accessor returns, every dispatch binding names a real task and one of the board's interrupt lines, and the configuration image the checker reads is exactly the image of the configuration the kernel runs from. That last one is proved by evaluation, inside Lean's kernel.

*Animation, slide S10-3 · The tables, and the image*
- On "fourteen" (1.76 s) fourteen configuration tabs set in a column at the left, grouped under *demo*, *rig variants* and *pacemaker builds*; on "Lean." (3.92 s) each tab takes a thin periwinkle edge.
- card (4.96 s): on "accessor" (5.28 s) one tab opens into a table of accessors, each with an arrow out, *returns*; on "binding" (7.60 s) a dispatch binding row draws two lines, one to a Task name and one to a line number on a small board outline.
- **The device: two byte strips reduced to one by evaluation.** On "image" (12.72 s) two byte strips set across the lower half: the image the Kernel's `CONFIG` encodes to, and the image the checker reads. On "evaluation," (19.92 s) Lean's kernel reduces both sides, the strips' bytes resolving left to right, and on "kernel." (21.80 s) the two strips slide together and lie as one, `= true`.

**S10.4: Checkers that read the binary**
- Three checkers read the finished binary. The ELF reader: every read is in bounds, and a symbol it finds has the name you asked for (Verus · Lean).
- The Config_Checker: its decoders accept exactly the encoding of what they return, and the storage, the vector table and the peripheral windows are placed as the model says (Verus · Lean · 23 configuration mutants).
- The Link_Checker bounds stack use: its decoder reads each instruction's effect on the stack pointer exactly as the Lean machine semantics executes it; when it says yes, no function's frame and no chain of calls can exceed the stack it runs on (Lean `flow_ok_sound`, `mrun_within_frame`, `check_walk_within_usage`). An instruction it can't read fails the build.

*Voiceover (recorded, F47, 38.72 s; cues cfg 9.36 · link 20.16 · card 35.92):*
> Then three checkers read the finished binary. The elf reader: every read is in bounds, and a symbol it finds has the name you asked for. {cfg} The config checker: its decoders accept exactly the encoding of what they return, and the storage, the vector table and the peripheral windows are placed as the model says. {link} And the link checker, which bounds stack use. Its decoder reads each instruction's effect on the stack pointer exactly as the Lean machine semantics executes it. When it says yes, no function's frame and no chain of calls can exceed the stack it runs on. {card} An instruction it can't read fails the build.

*Animation, slide S10-4 · Checkers that read the binary*
- On "binary." (2.08 s) an ELF file sets across the top as a strip of sections (header, `.text`, `.rodata`, `.data`, symbols). **The device: three readers, each bracketing the part of the file it reads.** On "elf" (3.36 s) a lilac bracket spans the whole strip, *ELF reader*; on "bounds," (5.52 s) every read it makes draws as a short window inside the strip's ends; on "symbol" (6.48 s) one name lights and matches the name asked for.
- cfg (9.36 s): on "config" (9.52 s) a second bracket spans `.rodata`, *Config_Checker*; on "encoding" (13.08 s) the image there decodes into a small record and re-encodes to the same bytes; on "vector" (15.92 s) and "peripheral" (16.96 s) the vector table and the windows light in place.
- link (20.16 s): on "link" (20.56 s) a third bracket spans `.text`, *Link_Checker*; on "instruction's" (24.64 s) one function's instructions list beside it, each with its effect on SP (*for example*: `push {r4-r7, lr}` −20, `sub sp, #8` −8); on "frame" (32.36 s) their sum fills a column to the function's recorded frame, and on "chain" (33.04 s) a call chain stacks frames up to a line marked *the stack it runs on*, staying under it.
- card (35.92 s): on "can't" (36.80 s) one instruction in the list turns red, *unreadable*; on "build." (38.28 s) the build light at the corner goes red, and the Evidence Card sets, *no function's frame, and no chain of calls, exceeds its stack*.

**S10.5: On the rig: stack painting, and a checker caught**
- On the rig (`--stack`, PASS), every stack is painted with a pattern before the run and read back after. The deepest use seen is a lower bound on the true maximum; the Link_Checker's bound is an upper bound. They must never cross, and they don't. Measure configuration (recorded 2026-11-16): Kernel main stack 2,268 used / 3,928 bound (5,564 available); Partitions 280 / 2,088 · 184 / 256 · 208 / 2,056. Stress, short (recorded 2026-12-04): 1,268 / 4,576 (4,944); 152 / 1,880 · 176 / 280 · 336 / 2,008. **Run on an earlier binary.**
- The checkers are checked too. On 2026-11-27 the nightly campaign (`cargo xtask nightly`: verification plus the hour-long runs) caught the Link_Checker's decoder under-counting a class of stack frames by about 1,700 bytes, along with the main-stack bound on four rig builds; both were fixed. Each campaign so far (2026-11-18, 11-27, 12-04) failed on something and led to fixing it.

*Voiceover (recorded, F48, 34.00 s; cues night 15.08):*
> On the rig, every stack is painted with a pattern before the run, and read back after. The deepest use seen is a lower bound on the true maximum; the link checker's bound is an upper bound. They must never cross, and they don't. {night} And the checkers are checked too. In November, the nightly campaign, verification plus the hour-long runs, caught the link checker's decoder under-counting a class of stack frames by about seventeen hundred bytes. It was fixed. Each campaign so far has failed on something, and led to fixing it.

*Animation, slide S10-5 · On the rig: stack painting, and a checker caught*
- On "stack" (1.36 s) a Rig Report (recurring 3) sets at the left, `--stack`, with its mark; inside it four stack columns (the Kernel's main stack and three Partitions) stand empty. **The device: stacks painted before the run, the paint worn away by use.** On "painted" (1.92 s) `pattern` fills every column with a fine repeating motif from top to bottom, for about three seconds, then the motif settles to a flat painted tint.
- On "run," (3.44 s) each column's top is worn back as the run uses it; on "read" (4.16 s) the worn part is shown as amber, the deepest use seen. On "lower" (7.36 s) a mark at the amber's lowest point, *lower bound*; on "upper" (11.20 s) a white line further down, *the Link_Checker's bound*; on "cross," (13.12 s) the gap between them shades, and on "don't." (14.24 s) **PASS**, with the figures for the measure configuration (*recorded 2026-11-16*) and the stress run (*recorded 2026-12-04*).
- night (15.08 s): on "nightly" (18.56 s) a red card slides in at the right, *nightly campaign · 2026-11-27*; on "under-counting" (23.92 s) one column's white bound line drops by a block, *≈ 1,700 bytes under-counted*; on "fixed." (28.80 s) it returns to the correct depth with a green *fixed*. On "campaign" (30.16 s) three date chips set under the card, *11-18 · 11-27 · 12-04*, each with a small red *failed, then fixed*.

---

## S11. The deadline theorem (~3.8 min) *[CP §5; RT §2 stress, measurement, cycles]*

**S11.1: The Analyzer**
- The deadline claim starts with the Analyzer. For each Task it solves a recurrence: its own work, plus the longest blocking, plus Kernel overhead, plus the interference of more urgent Tasks, each counted once per Release that can land in the window: w = base + Σ ⌈(w + J)/T⌉ · C over the more urgent Tasks, where base holds C, the blocking B and the overhead O.
- Iterate from below until the number stops changing: the least fixed point, and the response-time bound.
- Verus and Lean (`Rta/*.lean`) both prove that's what the Analyzer computes, that each term is as specified, and that the verdict follows. Its input readers and report text are tested, not proved.

*Voiceover (recorded, F49, 35.12 s; cues iter 15.92 · card 23.28):*
> The deadline claim starts with the analyzer. For each task it solves a recurrence: its own work, plus the longest blocking, plus kernel overhead, plus the interference of more urgent tasks, each counted once per release that can land in the window. {iter} Iterate from below until the number stops changing: that's the least fixed point, and the response-time bound. {card} Verus and Lean both prove that's what the analyzer computes, that each term is as specified, and that the verdict follows. Its input readers and report text are tested, not proved.

*Animation, slide S11-1 · The Analyzer*
- On "analyzer." (1.84 s) an amber Analyzer box sets at the top left. On "recurrence:" (4.60 s) the recurrence writes across the upper half, and its terms underline in turn as named: "own" (5.92 s) `C`, "blocking," (7.44 s) `B`, "overhead," (8.88 s) `O`, "interference" (10.08 s) the sum; on "once" (13.20 s) the ceiling bracket `⌈(w + J)/T⌉` lights, *Releases that can land in the window*.
- **The device: an iteration table that grows until two rows agree.** iter (15.92 s): on "Iterate" (15.92 s) a narrow table sets below, one row per round (*for example*, in units of C): on "below" (16.56 s) row 1, *w = 3*; on "number" (17.52 s) row 2, *w = 4*; on "stops" (17.92 s) row 3, *w = 4*, and rows 2 and 3 join with a bracket. On "least" (19.84 s) the bracket labels itself *least fixed point*, and on "bound." (22.24 s) it carries the value up to a tag, *response-time bound R*.
- card (23.28 s): on "Verus" (23.28 s) and "Lean" (23.92 s) the Evidence Card fills; on "verdict" (29.76 s) a *schedulable* verdict sets under it.
- On "readers" (31.76 s) and "report" (32.32 s) two grey strips set beside the card, *JSON readers*, *report text*, and on "tested," (33.60 s) they take an amber outline, *tested, not proved*.

**S11.2: The deadline theorem, in layers**
- The theorem at the top of the pyramid (the design calls it Property 18): if the Analyzer reports a Task schedulable with bound R, every Job of that Task finishes within R.
- It's proved in Lean, in layers, each closer to the real machine: first over an abstract run (`Sched/Link.lean`); then over the Kernel's own extracted functions, with the compiled input check's answer standing in for hypotheses about the input (`property18_kernel_checked`); then over Kernel entries; and finally over a machine with the interrupt controller's pending bits, starting from reset (`property18_from_reset`).

*Voiceover (recorded, F50, 32.96 s; cues l1 15.28 · l2 17.68 · l3 25.52 · l4 27.44):*
> Now the theorem at the top of the pyramid. If the analyzer reports a task schedulable with bound R, every job of that task finishes within R. It's proved in Lean, in layers, each closer to the real machine. {l1} First, over an abstract run. {l2} Then over the kernel's own extracted functions, with the compiled input check's answer standing in for hypotheses about the input. {l3} Then over kernel entries. {l4} And finally, over a machine with the interrupt controller's pending bits, starting from reset.

*Animation, slide S11-2 · The deadline theorem, in layers*
- **The device: the pyramid's apex, with layers sliding in beneath it (callback S0-1).** On "pyramid." (1.76 s) the apex block of S0-1 returns alone at the top of the frame; on "schedulable" (4.72 s) and "within" (8.96 s) it writes its statement, *schedulable with bound R ⇒ every Job finishes within R*.
- On "layers," (12.00 s) a short scale sets down the right edge, from *abstract* at the top to *the machine* at the bottom.
- l1 (15.28 s): on "abstract" (16.32 s) a periwinkle slab slides in under the apex, *over an abstract run*. l2 (17.68 s): on "extracted" (19.36 s) a second slab slides under the first, *over the Kernel's extracted functions*; on "answer" (22.16 s) a small tag on it, *the compiled input check's answer in place of input hypotheses*, `property18_kernel_checked`.
- l3 (25.52 s): on "entries." (26.64 s) a third slab, *over entries*. l4 (27.44 s): on "machine" (28.72 s) a fourth, *over a machine with the interrupt controller's pending bits*; on "reset." (32.24 s) its left end draws a *reset* marker, `property18_from_reset`, level with *the machine* on the scale.

**S11.3: What it supposes**
- What the theorem supposes: each arrival is served within its jitter; no Job needs more than its Budget; each Kernel section stays within its measured bound; the model's run follows the machine's execution (`Follows`).
- That last one has a story: a proof (`Sched/FollowsFinding.lean`) showed that the assumption, as first written, holds for no configuration whose Tasks are all sporadic. The theorem was resting on something that could never be true. It was replaced with one stated for a single execution (`Along`), and two witnesses of it were proved (an entry that observes the time base; a Release followed by a dispatch, `Sched/WitnessRelease.lean`).
- No time bound is proved anywhere: every one is measured on the rig.

*Voiceover (recorded, F51, 40.80 s; cues find 16.24 · time 34.72):*
> Flip the theorem over, and here's what it supposes. Each arrival is served within its jitter. No job needs more than its budget. Each kernel section stays within its measured bound. And the model's run follows the machine's execution. {find} That last one has a story. A proof showed that the assumption, as first written, holds for no configuration whose tasks are all sporadic. The theorem was resting on something that could never be true. So it was replaced with one stated for a single execution, and two witnesses of it were proved. {time} And notice: no time bound is proved anywhere. Every one of them is measured on the rig.

*Animation, slide S11-3 · What it supposes*
- **The device: the theorem as a canopy held by four lines, and a line check that finds one tied to nothing** (*illustration*: a canopy and its suspension lines). On "Flip" (0.00 s) the theorem card lifts to the upper middle; on "supposes." (2.48 s) it spreads into a canopy outline, and four suspension lines hang from it, each ending in a gold padlock (recurring 4): "arrival" (4.28 s) *arrivals within their jitter*, "needs" (7.28 s) *no Job beyond its Budget*, "section" (9.84 s) *Kernel sections within measured bounds*, "follows" (13.68 s) *the run follows the execution* (`Follows`).
- find (16.24 s): on "story." (17.28 s) a small slider bead starts down the fourth line from the canopy, checking it; on "configuration" (22.24 s) the bead reaches the line's end; on "sporadic." (24.16 s) the end is shown tied to nothing, a red frayed tip, *holds for no all-sporadic configuration*. On "never" (27.36 s) the canopy's fourth corner sags.
- On "replaced" (29.36 s) the frayed line unclips and a new one clips on, `Along`, *for a single execution*; on "witnesses" (32.80 s) two anchors set at its foot, *an entry that observes the time base* and *a Release followed by a dispatch*, and on "proved." (33.92 s) the corner lifts level.
- time (34.72 s): on "time" (36.08 s) the first three lines light amber; on "measured" (39.52 s) they run on down off the canopy into a small slate bench at the bottom of the frame, *measured on the rig*.

**S11.4: Pause: when a Job needs more than its Budget**
- Pause beat: the theorem supposes no Job needs more than its Budget. So what happens on the real board when one does?
- The answer: the Kernel detects the overrun and applies that Partition's response, both proved earlier. The theorem stops covering that Job, and the containment proofs keep the damage inside its Partition. Which is exactly what the next test checks.

*Voiceover (recorded, F52, 30.43 s; cues pause 8.96 · ans 14.99; gap 11.00–14.99 s):*
> [curious] Try this one. The theorem supposes no job needs more than its budget. So what happens on the real board when one does? {pause} Pause, and think it through. `<gap 4>` {ans} The kernel detects the overrun, and applies that partition's response, both proved earlier. The theorem stops covering that job. And the containment proofs keep the damage inside its partition. Which is exactly what the next test checks.

*Animation, slide S11-4 · Pause: when a Job needs more than its Budget*
- On "one." (0.64 s) an amber question card sets centre-left; its lines write in with the voice, the last on "does?" (7.68 s).
- pause (8.96 s): on "think" (10.00 s) the card holds; the countdown ring (recurring 5) runs in the top-right corner from 11.00 s to 14.99 s, and nothing else moves.
- **The device: the Budget line going slack for one Job, while the Partition's walls hold (callback S11-3).** ans (14.99 s): on "detects" (15.55 s) a sand Partition box sets at the right with one Job running past its Budget, and a red *overrun* flag sets on it; on "applies" (17.15 s) the Partition's response arrives, and on "earlier." (19.95 s) two small green chips set under it, *proved: overrun reported once* and *proved: the response stays in its Partition*.
- On "covering" (22.11 s) a small canopy from S11-3 sets above the box, and its *Budget* line goes slack for that one Job only, *not covered*; on "containment" (24.07 s) the Partition's walls outline green, and on "inside" (25.87 s) the red stays within them while the neighbouring sky and rose boxes stay still. On "next" (29.07 s) a small arrow points right, *on the rig: stress*.

**S11.5: On the rig: stress**
- The stress test (`--stress`, short 180 s and hour 3,660 s, both PASS, recorded 2026-12-04) makes things go wrong on purpose: lower-criticality Tasks overrun their Budgets, and the stimulus storms the sporadic Task faster than its 15 ms MIT.
- The protected Partition (`part0`) doesn't notice. Hour run: control ran 366,000 Jobs, the longest 0.767 ms against an analysed worst case (WCRT) of 8.717 ms (echo 121,999 · 0.375 ms · 9.128 ms; sensor longest 5.970 ms). The storm was cut to at most one intake per window (242,850 of at most 244,001), and every Kernel figure stayed inside its bound: intake handler ≤ 2,296 cycles (bound 2,600), largest lag 10,708 cycles (bound 12,500), hold 7,450 cycles (bound 11,000).
- The Analyzer's verdict on the configuration as a whole is FAIL, by design: the unprotected Tasks (`part1.log`, `part2.sampler`) really aren't schedulable. What the run claims is the protected Partition, with a 15 % margin (25 % elsewhere). **Run on an earlier binary.**

*Voiceover (recorded, F53, 46.00 s; cues res 13.84 · fail 32.84):*
> The stress test makes things go wrong on purpose. Lower-criticality tasks overrun their budgets, and the stimulus storms the sporadic task faster than its minimum inter-arrival time, for three minutes, or for an hour. {res} The protected partition doesn't notice. Control ran three hundred and sixty-six thousand jobs, the longest under eight-tenths of a millisecond, against an analysed worst case of eight point seven. The storm was cut to at most one intake per window, and every kernel figure stayed inside its bound. {fail} And the analyzer's verdict on the configuration as a whole is a fail, by design: the unprotected tasks really aren't schedulable. What the run claims is the protected partition, with a fifteen percent margin.

*Animation, slide S11-5 · On the rig: stress*
- On "purpose." (2.32 s) a Rig Report (recurring 3) frames the frame, `--stress`, with its mark. **The device: a copper wall between rows that burn and a row that runs steady.** Inside it, three rows: `part1.log` and `part2.sampler` at the top, `part0` below, with a copper Partition wall between. On "overrun" (4.96 s) the upper rows' Job blocks run past their Budget marks and red overrun flags pop along them; on "storms" (7.20 s) a dense rain of stimulus edges falls on the `pulse` lane.
- res (13.84 s): on "doesn't" (15.20 s) the `part0` row's Job blocks keep their even rhythm under the wall. On "sixty-six" (18.28 s) its figures print, *control · 366,000 Jobs*; on "longest" (20.40 s) a small marker at *0.767 ms*, and on "worst" (24.08 s) its *WCRT 8.717 ms* line far to the right of it.
- On "intake" (28.36 s) the storm lane shows one accepted edge per window, *242,850 of at most 244,001*; on "every" (29.84 s) the Kernel figures print with their bounds, *intake ≤ 2,296 / 2,600 · lag 10,708 / 12,500 · hold 7,450 / 11,000*. Both columns read **PASS**, *recorded 2026-12-04*.
- fail (32.84 s): on "verdict" (33.76 s) a muted red line sets over the upper rows only, *Analyzer: FAIL, by design*; on "schedulable." (40.20 s) the label *not schedulable* hangs on each; on "protected" (42.64 s) a green outline closes round the `part0` row, and on "margin." (45.28 s) a tag, *15 % margin*.

**S11.6: On the rig: the numbers the theorem takes**
- The numbers the theorem takes come from one configuration built for measuring (PASS, recorded 2026-12-04): 40,495 Releases, the largest lag 5,964 cycles (93.2 µs), the hold 5,784 cycles (90.4 µs), 9,999 of 9,999 pulses answered, median 110 µs. They feed the theorem's third hypothesis.
- Cycle attribution (`--cycles`) checks the Budget accounting itself: two Tasks spin the same loop, one of them preempted, and their accounts should agree. With floating point they do (10.86 % against 15 %). In the plain variant they don't: FAIL, open (recorded 2026-12-04), 12.14 % against a limit of 10 %, because a Job's account also includes Kernel entries that interrupt it without a switch (about 3,500–3,700 cycles each). A change to the judgement is queued, not started.
- The difference per entry becomes a parameter of the analysis, Δ_entry: 2,837 cycles plain, 2,965 cycles FP. **Run on an earlier binary.**

*Voiceover (recorded, F54, 39.28 s; cues cyc 11.60 · var 20.40):*
> The numbers the theorem takes come from one configuration built for measuring: forty thousand releases, the largest lag ninety-three microseconds, the hold ninety. {cyc} One more test checks the budget accounting itself: two tasks spin the same loop, one of them preempted, and their accounts should agree. {var} With floating point, they do. In the plain variant they don't, by twelve percent against a limit of ten: a job's account also includes kernel entries that interrupt it without a switch. That one is open, and a change to the judgement is queued. The difference per entry becomes a parameter of the analysis.

*Animation, slide S11-6 · On the rig: the numbers the theorem takes*
- On "measuring:" (3.68 s) a Rig Report (recurring 3) sets at the left, *measurement configuration*, with its mark; its rows print as named: "forty" (4.80 s) *40,495 Releases*, "lag" (7.20 s) *5,964 cycles · 93.2 µs*, "hold" (9.88 s) *5,784 cycles · 90.4 µs*; on "ninety." (10.48 s) an arrow leaves the panel for a small gold padlock, *hypothesis 3*.
- **The device: two accounts for the same loop, one swollen by entries it never asked for.** cyc (11.60 s): on "spin" (15.68 s) two Task lanes set at the right, each running the same loop drawing (*the same fixed loop*); on "preempted," (17.52 s) the lower lane's run splits round a higher Job; on "accounts" (18.92 s) an account bar grows under each lane.
- var (20.40 s): on "floating" (20.76 s) a tab *FP* shows the two bars equal within their tolerance, *10.86 % · limit 15 %* ✓. On "plain" (22.80 s) the tab switches to *plain*, and on "twelve" (24.72 s) the lower bar runs past the upper, *12.14 % · limit 10 %*, **FAIL**, in red; on "entries" (29.68 s) the extra length splits into short copper slices, one per Kernel entry that interrupted the Job without a switch, *≈ 3,500–3,700 cycles each*.
- On "open," (32.96 s) a red dot sets on the result, *open*; on "queued." (35.04 s) a slate tag beside it, *change to the judgement queued*. On "parameter" (37.60 s) one copper slice lifts out into a pill, *Δ_entry: 2,837 cycles plain · 2,965 FP*.

---

## S12. Proofs about applications (~2.5 min) *[CP §10; RT §3]*

**S12.1: The demo's Partitions**
- Back to application code, and Creusot. A Resource can be declared with an invariant, here that a flag is only ever zero or one (`in_cs: v@ <= 1`), and every Critical Section that touches it must keep it so.
- Every loop carries a variant, so it provably ends within its declared bound; and there's no overflow anywhere.
- Twenty-six proof members cover the demo and the rig configurations, each proved under both solver pairs. Assumes: the Kernel calls they make (the `rsk` API's contracts), trusted on this side and proved on the Kernel's.

*Voiceover (recorded, F55, 31.20 s; cues var 13.36 · card 20.72):*
> Back to application code, and Creusot. A resource can be declared with an invariant: here, that a flag is only ever zero or one, and every critical section that touches it must keep it so. {var} Every loop carries a variant, so it provably ends within its declared bound, and there's no overflow anywhere. {card} Twenty-six proof members cover the demo and the rig configurations, each proved under both solver pairs. The kernel calls they make are trusted on this side, and proved on the kernel's.

*Animation, slide S12-1 · The demo's Partitions*
- On "resource" (3.52 s) an orchid code card sets at the left, a Resource declaration; on "invariant:" (4.96 s) its attribute lights, `in_cs: v@ <= 1`. On "flag" (6.88 s) a small two-position flag sets beside it, with only *0* and *1* marked; on "critical" (10.08 s) a Critical Section block opens over the flag, moves it, and on "so." (12.40 s) closes with the flag on one of its two marks.
- **The device: a loop variant that counts down to its floor.** var (13.36 s): on "loop" (13.68 s) a second orchid card sets, a loop with `#[variant(…)]`; on "variant," (14.48 s) a counter beside it shows the variant's value, and each pass of the loop arrow drops it by one; on "ends" (16.24 s) it reaches its floor and the loop exits, and on "bound," (17.36 s) a tag, *within its declared bound*. On "overflow" (18.64 s) a small *no overflow* pill.
- card (20.72 s): on "Twenty-six" (20.72 s) a count sets, *26 proof members*; on "both" (25.52 s) each member's badge shows two small lane marks, the two solver pairs. On "trusted" (28.64 s) the Evidence Card fills with a gold padlock on its *Assumes* row, and on "kernel's." (30.72 s) a teal tag beside the padlock, *proved on the Kernel's side*.

**S12.2: PACEMAKER: two safety properties**
- The second application is an experimental pacemaker, built from a published pacemaker specification as an exercise in verification, not as a medical device. Its Partitions: therapy, comms, diag. Its pacing step is proved with Creusot (`pm-core`, 197 files, both solver pairs, run 2026-12-04).
- P1: the ventricle is never paced within the upper-rate interval, so the heart is never driven too fast. P2: a Pace is always pending within the escape interval, so it's never left too slow, across every change of State and every command from the programmer.
- Assumes: two suppositions behind them (`url_floor`, the order of events), stated and not yet discharged for every Mode.

*Voiceover (recorded, F56, 37.52 s; cues p1 15.28 · p2 22.44 · as 32.80):*
> The second application is an experimental pacemaker, built from a published pacemaker specification as an exercise in verification, not as a medical device. Its pacing step is proved with Creusot, and two properties matter most. {p1} P one: the ventricle is never paced within the upper-rate interval, so the heart is never driven too fast. {p2} P two: a pace is always pending within the escape interval, so it's never left too slow, across every change of state, and every command from the programmer. {as} Two suppositions behind them are stated, and not yet discharged for every mode.

*Animation, slide S12-2 · PACEMAKER: two safety properties*
- On "pacemaker," (2.40 s) two small Chamber boxes set at the left, *atrium* and *ventricle*, with three Partition tags above them, *therapy · comms · diag*; on "medical" (8.96 s) a fixed caption sets at the bottom, *an exercise in verification, not a medical device*. On "Creusot," (12.08 s) an orchid badge.
- **The device: two windows round each Pace, one forbidding a Pace and one requiring one.** On "properties" (13.36 s) a two-lane cardiac Timeline draws across the frame, ventricular Pace spikes on the lower lane (intervals *illustrative*).
- p1 (15.28 s): on "upper-rate" (18.40 s) a red window opens after each spike, *upper-rate interval: no Pace*; on "fast." (21.28 s) a spike tries to land inside one and is refused, and the P1 card sets.
- p2 (22.44 s): on "pending" (24.64 s) a pending-Pace marker sets after each spike; on "escape" (25.52 s) an amber bracket opens round it, *escape interval*, and on "slow," (27.76 s) the marker is shown inside every bracket and the P2 card sets. On "change" (29.12 s) and "command" (30.64 s) a State change and a programmer command arrive on the lane, and the marker stays inside.
- as (32.80 s): on "suppositions" (33.04 s) two gold padlocks clip onto the cards, `url_floor` and *order of events*; on "mode." (36.88 s) a small tag, *not yet discharged for every Mode*.

**S12.3: PACEMAKER: more proved, one tested**
- Also proved: the instructions each step returns are those of the Pace its state has pending; a frame from the decoder really had its checksum (CRC); and only a Pace a timer compare could have delivered is counted as delivered.
- On the hardware side (`pm-hw`, the therapy Partition), a timing property (P8: the PVARP is extended in at most one of two successive cycles) is the declared invariant of the Resource `timing`, kept by every Critical Section.
- One property is only tested: that an unconfirmed Chamber always has a report to come. A randomized test of the step against a model of the driver checks it in ten Modes, and it found a real bug, now fixed: a late ventricular report could leave the atrium unpaced (finding B52 in the record shown).

*Voiceover (recorded, F57, 38.48 s; cues p8 15.04 · test 22.48):*
> Also proved: the instructions each step returns are those of the pace its state has pending; a frame from the decoder really had its checksum; and only a pace a timer compare could have delivered is counted as delivered. {p8} On the hardware side, a timing property is the declared invariant of a resource, kept by every critical section. {test} And one property is only tested: that an unconfirmed chamber always has a report to come. A randomized test checks it in ten modes, and it found a real bug, now fixed: a late ventricular report could leave the atrium unpaced.

*Animation, slide S12-3 · PACEMAKER: more proved, one tested*
- On "proved:" (0.48 s) three small Evidence Cards set in a row along the top, each filling as named: "instructions" (1.52 s), "decoder" (7.12 s), "delivered" (12.08 s).
- p8 (15.04 s): on "timing" (16.76 s) an orchid Resource box sets below, `timing`, with *P8* and its invariant in small print; on "kept" (20.00 s) three Critical Section blocks pass through it one after another, each leaving the invariant lit.
- **The device: a randomized test throwing schedules at the step until one breaks it.** test (22.48 s): on "tested:" (24.00 s) a card sets at the right outlined amber, not green, *tested, not proved*. On "randomized" (29.36 s) short random event sequences stream into a `step` box from the left, each coming out with a ✓; on "ten" (31.04 s) ten Mode tags set along the stream.
- On "found" (32.40 s) one sequence comes out red: on "late" (35.04 s) a late ventricular report sits in it, and on "unpaced." (37.76 s) the atrium in a small Chamber drawing stays dark. A finding record clips to the card, *B52 · fixed*.

**S12.4: On the rig: a heart simulator**
- On the rig, a second board plays the heart, and a judge written from the requirements reads the pace and sense lines off the analyzer.
- The runs: single-Chamber pacing across the parameter table (37), the inhibition window (24), hour-long runs in two Modes (VVI and DDD, 2 + 1), dual-Chamber pacing with 613 Paces judged against the instant each was due (16), the programmer link (2–4 each), injected faults (16), rate adaptation and related responses (29), the magnet, battery and temporary-pacing states (12). Every run passed, 2026-11-22 to 11-29, before the pacing step's last change on 12-04; they haven't been repeated since. **Run on an earlier binary.**
- Measured: release lag ≤ 108.0 µs; sense edge to the Kernel's timestamp ≤ 64.4 µs; hold ≤ 81.4 µs; longest responses `pace` 0.363 ms, `sense_v` 0.521 ms, `sense_a` 0.482 ms, `control` 1.080 ms.

*Voiceover (recorded, F58, 41.36 s; cues rec 8.48 · meas 33.20):*
> On the rig, a second board plays the heart, and a judge written from the requirements reads the pace and sense lines off the analyzer. {rec} Single-chamber pacing across the parameter table, the inhibition window, hour-long runs in two modes, dual-chamber pacing with six hundred and thirteen paces judged against the instant each was due, the programmer link, injected faults, rate adaptation, the magnet and battery states. Every run passed, before the pacing step's last change; they haven't been repeated since. {meas} And the timings were measured: a release lag of at most a hundred and eight microseconds, and the longest response, a little over a millisecond.

*Animation, slide S12-4 · On the rig: a heart simulator*
- On "second" (1.12 s) the bench from S2-1 returns small at the top, the Stimulus board relabelled *heart simulator*; on "heart," (2.24 s) a caption under it, *it plays the heart the way a weighted dummy plays the jumper in a drop test* (*illustration*). On "pace" (5.60 s) and "sense" (6.16 s) two analyzer lanes light; on "analyzer." (7.12 s) a slate judge chip reads them.
- **The device: a packing log of runs, one line per family.** rec (8.48 s): a ruled log page sets across the lower two-thirds, and a line writes as each family is named, with its run count: "Single-chamber" (8.48 s) *37*, "inhibition" (11.52 s) *24*, "hour-long" (12.92 s) *2 + 1*, "dual-chamber" (15.12 s) *16 · 613 Paces judged*, "programmer" (20.96 s) *2–4 each*, "injected" (22.08 s) *16*, "rate" (23.48 s) *29*, "magnet" (24.80 s) *12*.
- On "passed," (27.84 s) every line takes **PASS** in its last column; on "change;" (30.16 s) a rule draws under the last line with a copper note, *pacing step changed 12-04*, below every entry, and on "since." (32.16 s) the mark *run on an earlier binary* ties onto the page.
- meas (33.20 s): on "lag" (35.52 s) a figure sets beside the log, *release lag ≤ 108.0 µs*; on "longest" (38.48 s) the four longest responses list under it, *`control` 1.080 ms* last, on "millisecond." (40.40 s).

---

## S13. Keeping the proofs honest (~0.9 min) *[CP §1 M; RT §2 coverage; CP intro figures]*

**S13.1: A ✓ that means something**
- A green check is easy to get if the statement says nothing: `ensures true` always proves.
- So every proof here has at least one planted bug it must catch: a change to the Rust source, to a Lean file, to the Generator, or to a configuration, each registered with the proof that must reject it (`cargo xtask mutations`).
- 915 of them, every one caught. If a proof still passed with its bug in place, its statement would be shown to be empty.

*Voiceover (recorded, F59, 28.72 s; cues mut 6.96 · count 20.00):*
> A green check is easy to get if the statement says nothing. "Ensures true" always proves. {mut} So every proof here has at least one planted bug it must catch: a change to the Rust source, to a Lean file, to the generator, or to a configuration, each registered with the proof that must reject it. {count} Nine hundred and fifteen of them, every one caught. If a proof still passed with its bug in place, its statement would be shown to be empty.

*Animation, slide S13-1 · A ✓ that means something*
- On "check" (0.48 s) a function card sets at the left with `ensures true` under it; on "always" (5.28 s) a green ✓ lights beside it, and on "proves." (5.76 s) the ✓ is shown hollow, an outline with nothing inside.
- **The device: the same planted bug run against an empty statement and a real one.** mut (6.96 s): a second card sets at the right with a real `ensures`. On "bug" (9.68 s) a small red bug drops into the body of both cards at once; on "catch:" (10.32 s) the left card's ✓ stays lit and the right card's turns to a red ✗, *caught*.
- Four target chips set along the bottom as named, each with a bug going in and a ✗ coming back: "Rust" (11.92 s), "Lean" (13.12 s), "generator," (14.24 s), "configuration," (15.84 s); on "registered" (17.12 s) each chip takes a thin link to a proof name.
- count (20.00 s): on "Nine" (20.00 s) a terminal line, `cargo xtask mutations`, prints a few *killed* lines and a count rolls to `915`; on "caught." (22.80 s) *915 / 915*. On "empty." (28.20 s) the left card's hollow ✓ dims.

**S13.2: And the rest of the bookkeeping**
- Three more habits. Every Creusot goal is proved by two disjoint sets of solvers, and every Kernel function by two provers.
- Every trusted item is written in a register, and the check fails on one that isn't.
- The rig reruns its cases on an instrumented build (`--coverage`), to measure which lines of the Kernel the tests actually exercised: six recorded runs, all PASS (recorded 2026-12-04). **Run on an earlier binary.**

*Voiceover (recorded, F60, 21.92 s; cues reg 9.28 · cov 14.56):*
> Three more habits. Every Creusot goal is proved by two disjoint sets of solvers, and every kernel function by two provers. {reg} Every trusted item is written in a register, and the check fails on one that isn't. {cov} And the rig reruns its cases on an instrumented build, to measure which lines of the kernel the tests actually exercised.

*Animation, slide S13-2 · And the rest of the bookkeeping*
- **The device: two inspection tags on every pack** (*illustration*: a rigger inspects every packed parachute a second time and tags it). On "Creusot" (2.24 s) a row of goal cards sets across the top, each with an orchid tag; on "disjoint" (4.24 s) each takes two small tags, *Alt-Ergo · Z3* and *CVC5 · CVC4*. On "kernel" (6.76 s) a row of Kernel-function cards sets below, and on "provers." (8.08 s) each takes a teal tag and a periwinkle tag.
- reg (9.28 s): on "register," (11.56 s) the register page from S1-4 returns small at the right (callback), its padlock lines intact; on "fails" (12.72 s) the build light under it shows red once for a padlock with no line.
- cov (14.56 s): on "instrumented" (16.80 s) a Rig Report (recurring 3) sets at the bottom, `--coverage`, with its mark; on "lines" (18.72 s) a strip of Kernel source lines beside it takes a slate tick on each line as the rerun reaches it, and on "exercised." (20.96 s) six run rows read **PASS**, *recorded 2026-12-04*.

---

## S14. What no proof covers (~1.1 min) *[CP §11; RT §4]*

**S14.1: What no proof covers**
- The edges, all of them. The compiler, assembler and linker, the provers themselves, and the translation into Lean are assumed; that's reduced where a checker reads the binary (stubs, stack use, layout, images), and where two provers prove the same function.
- That the chip is the hardware model is tested, one rule at a time. Every timing figure (Kernel overheads, execution times, jitter) is measured, not derived; what a run supposes, arrivals and execution times, are hypotheses of the theorem.
- The parsers, reports and test tools (`rsk-hil`, `rsk-loom`, `rsk-model`, `rsk-wcet-agent`, `rsk-digest`, `xtask`; and the Profile lint's completeness, held by a conformance suite) are tested, not proved. And at the top: that the specification says what was meant. No tool checks that; people do, by reading it (helped where both sides share one statement, like `svc_abi` and the CRC definition).

*Voiceover (recorded, F61, 40.72 s; cues tc 2.48 · chip 15.04 · time 19.44 · tools 28.64 · spec 33.16):*
> Now the edges, all of them. {tc} The compiler, assembler and linker, the provers themselves, and the translation into Lean are assumed. That's reduced where a checker reads the binary, and where two provers prove the same function. {chip} That the chip is the hardware model is tested, one rule at a time. {time} Every timing figure is measured, not derived. And what a run supposes, arrivals and execution times, are hypotheses of the theorem. {tools} The parsers, reports and test tools are tested, not proved. {spec} And at the top: that the specification says what was meant. No tool checks that. People do, by reading it.

*Animation, slide S14-1 · What no proof covers*
- On "edges," (0.48 s) the Ladder (recurring 1) returns at full size with every bracket in place. **The device: each gap on the ladder lit in red outline, with what stands in for a proof beside it.**
- tc (2.48 s): on "compiler," (2.84 s) the crack between Compiled code and Binary outlines red; on "themselves," (5.48 s) a faint red halo rings every bracket; on "translation" (6.64 s) the arrow from Compiled code into Lean outlines red, all three tagged *assumed*. On "reduced" (9.52 s) the lilac and stub brackets brighten over the parts of the crack they patch, and on "two" (12.48 s) the teal and periwinkle brackets pulse together.
- chip (15.04 s): on "chip" (15.36 s) the gap between Binary and Chip outlines red, and on "rule" (18.00 s) the slate rig bracket beside it takes the tag *one test per rule*.
- time (19.44 s): on "measured," (20.80 s) `fractalNoise` grows an amber cloud over the Chip shelf for about three seconds, *every timing figure: measured*, then it settles to a flat amber haze; on "hypotheses" (26.60 s) four small gold padlocks set beside the ladder, *hypotheses of the theorem*.
- tools (28.64 s): on "parsers," (28.80 s) small grey boxes set off the ladder's left side, *parsers · reports · test tools*, and on "tested," (31.36 s) they take an amber outline. spec (33.16 s): on "specification" (34.48 s) the white top shelf and the gap under it outline red; on "People" (39.00 s) a small open-page icon sets beside it, *read by people*.

**S14.2: What the rig does not show**
- The rig has its own edges. Nothing it says is about the present binaries until the runs are repeated. Some cases no configuration produces (the chain case of a stack exhaustion, run on the host instead), or the probe prevents (the lockup reset after a main-stack overflow); also not shown: that an ENABLE write of 0 moves no byte, the EasyDMA write service's new refusal, and a late ventricular report in the pacemaker.
- Above all, it never shows a worst case: every timing figure is the largest seen in a run, not a bound. That's why the theorem takes those figures as hypotheses, and why they carry a margin.

*Voiceover (recorded, F62, 24.32 s; cues worst 11.40):*
> And the rig has its own edges. Nothing it says is about the present binaries until the runs are repeated. Some cases no configuration produces, or the probe prevents. {worst} And above all, it never shows a worst case. Every timing figure is the largest seen in a run, not a bound. That's why the theorem takes those figures as hypotheses, and why they carry a margin.

*Animation, slide S14-2 · What the rig does not show*
- On "edges." (1.36 s) a slate list starts at the left, a small icon per line; on "present" (3.84 s) line 1, *anything about the present binaries, until the runs are repeated*; on "produces," (8.76 s) line 2, *cases no configuration produces*; on "prevents." (10.32 s) line 3, *cases the probe prevents*, with the smaller items under it.
- **The device: a high-water mark on a wall with no ceiling.** worst (11.40 s): on "worst" (13.60 s) a tall slate wall sets at the right, with an amber high-water line partway up, *largest seen in a run*; on "case." (13.92 s) the wall above the line runs on up out of the frame, with no top drawn, *the worst case: not shown*.
- On "bound." (18.52 s) a dashed *bound?* label slides up the wall and out of frame without stopping. On "hypotheses," (21.48 s) a gold padlock clips onto the high-water line; on "margin." (23.76 s) a thin band sets above the line, *margin*.

---

## S15. The guarantees (~1.0 min) *[synthesis of CP §2–§10]*

**S15.1: The guarantees: the Kernel**
- The guarantees, 1–7: the Kernel cannot crash; the right Job runs; locks are safe and never deadlock; time is kept, without drift, across every wrap; sporadic work cannot flood the system; Budgets are enforced; faults stay in the Partition where they start.
- Each line has a one-line summary and its tool badges (as in Appendix A.3): *The Kernel cannot crash* (Verus on the source · Lean on the compiled code · Kani); *The right Job runs* (Verus · Lean · hardware model); *Locks are safe* (Verus · Lean over every run); *Time is kept* (Verus · Lean); *Sporadic work cannot flood* (Verus · Lean); *Budgets are enforced* (Verus · Lean); *Faults stay where they start* (Verus · Lean · Kani · mutants).

*Voiceover (recorded, F63, 20.16 s; cues g2 4.32 · g3 6.32 · g4 9.04 · g5 12.72 · g6 15.44 · g7 17.20):*
> So here is what is proved. The kernel cannot crash. {g2} The right job runs. {g3} Locks are safe, and never deadlock. {g4} Time is kept, without drift, across every wrap. {g5} Sporadic work cannot flood the system. {g6} Budgets are enforced. {g7} And faults stay in the partition where they start.

*Animation, slide S15-1 · The guarantees: the Kernel*
- **The device: card stacks folding into list lines, one per sentence.** On "proved." (1.20 s) the heading **Proved** sets at the top, and the corner tray (recurring 2) slides out to the left edge, holding every section's Evidence Cards in stacks.
- On "crash." (3.44 s) the S4 stack lifts out, its cards fold together edge to edge, and they become line 1, *The Kernel cannot crash*, with its badges at the right. g2 (4.32 s): on "right" (4.48 s) line 2 folds in, *The right Job runs*. g3 (6.32 s): on "Locks" (6.32 s) line 3, *Locks are safe*.
- g4 (9.04 s): on "Time" (9.04 s) the S5 stack folds into line 4, *Time is kept*; g5 (12.72 s): on "Sporadic" (12.72 s) line 5, *Sporadic work cannot flood*; g6 (15.44 s): on "Budgets" (15.44 s) line 6, *Budgets are enforced*.
- g7 (17.20 s): on "faults" (17.36 s) the S6 stack folds into line 7, *Faults stay where they start*; on "start." (19.52 s) each line's one-line summary has set under its headline, small.

**S15.2: The guarantees: memory, the build, deadlines, applications**
- The guarantees, 8–13: memory is walled; context switches are exact, down to the machine code; messages and protocols behave; the binary is the declaration; deadlines are met, for every Task the Analyzer reports schedulable, given the measured times; applications meet their contracts, including a pacemaker that paces neither too fast nor too slow.
- With badges: *Memory is walled* (Verus · Kani, bit for bit · Config_Checker per binary · Lean); *Context switches are exact* (Lean machine semantics · Verus stub model · Link_Checker); *Messages and protocols behave* (Verus · Lean · Protocol_Checker · compile-time rules); *The binary is the declaration* (verified checkers on every build · Verus · Lean); *Deadlines are met* (Lean · Verus for the Analyzer); *Applications meet their contracts* (Creusot, two solver pairs).

*Voiceover (recorded, F64, 23.52 s; cues g9 2.08 · g10 6.00 · g11 8.56 · g12 11.04 · g13 17.12):*
> Memory is walled. {g9} Context switches are exact, down to the machine code. {g10} Messages and protocols behave. {g11} The binary is the declaration. {g12} Deadlines are met, for every task the analyzer reports schedulable, given the measured times. {g13} And applications meet their contracts, including a pacemaker that paces neither too fast nor too slow.

*Animation, slide S15-2 · The guarantees: memory, the build, deadlines, applications*
- **The device: the guarantees list, continued (callback to S15-1).** The list shifts up into a narrower column. On "walled." (0.96 s) the S7 stack folds into line 8, *Memory is walled*. g9 (2.08 s): on "Context" (2.08 s) the S8 stack, line 9, *Context switches are exact*; on "machine" (4.80 s) its summary ends *down to the machine code*.
- g10 (6.00 s): on "Messages" (6.00 s) the S9 stack, line 10, *Messages and protocols behave*. g11 (8.56 s): on "binary" (8.72 s) the S10 stack, line 11, *The binary is the declaration*.
- g12 (11.04 s): on "Deadlines" (11.04 s) the S11 stack, line 12, *Deadlines are met*; on "measured" (15.76 s) a small amber tag on it, *given the measured times*.
- g13 (17.12 s): on "applications" (17.28 s) the S12 stack, line 13, *Applications meet their contracts*; on "neither" (21.32 s) its summary ends *never too fast, never too slow*. The tray is empty.

**S15.3: Checked Twice**
- Thirteen guarantees, each with its proof and each with its edges written down. Verus checked the code as written; Lean checked it as compiled; the checkers re-read the binary; real boards measured the rest.
- The final frame: all thirteen headlines in a compact two-column list under **Proved**, with the footnote *of the source and the compiled code; under the assumptions shown; with times measured on the rig*. Then the title card, **Checked Twice**.

*Voiceover (recorded, F65, 15.84 s; cues title 14.64):*
> Thirteen guarantees, each with its proof, and each with its edges written down. Verus checked the code as written. Lean checked it as compiled. The checkers re-read the binary. And real boards measured the rest. {title} Checked twice.

*Animation, slide S15-3 · Checked Twice*
- On "Thirteen" (0.00 s) the list compacts into two columns of headlines under **Proved**; on "edges" (4.08 s) the footnote sets under it.
- **The device: four sentences pinned to four shelves (callback S1-1).** A slim Ladder sets at the right edge. On "written." (7.20 s) a teal line runs from *Verus checked the code as written* to its Source shelf; on "compiled." (9.28 s) a periwinkle one to Compiled code; on "binary." (11.36 s) a lilac one to Binary; on "rest." (13.92 s) a slate one to Chip.
- title (14.64 s): on "Checked" (14.64 s) the list dims behind and the title sets at centre, **Checked Twice**; on "twice." (15.04 s) its subtitle, *What IronOxide proves, what it tests on real boards, and how*. It holds about 1.5 s past the voice.

---

## Appendix A: Facts and corrections

The old outline's open questions, resolved as the recorded voice has them. Nothing here changes a recorded word.
1. **Kani on `rsk-logic`: 17 harnesses.** One older list of assumptions says 15; the newer list of components says 17, and the recording says "seventeen" (F17). Shown as `17 harnesses` (S4-1).
2. **Creusot's application proofs: "each under two solver pairs".** This is the verification job's setting. The run of 2026-12-04 proved one demo Partition under one pair (51 files) and `pm-core` under both (197 files). The screen shows the two-pair lanes only on the 26 proof members of the job (S12-2) and the `pm-core` figure as run (S1-8).
3. **Isolation attempts that did not fault were skipped,** not silent successes: the configuration has no such window for them. Shown as grey, *skipped* (S7-3); `part0.control` 27 attempts, 25 faults (23 MemManage, 2 BusFault); `part1.log` and `part2.sampler` 27 each, 24 faults.
4. **The hardware rules with untested parts are HW-04, HW-09 and HW-14.** These IDs appear only on the three tagged cards inside the differential-test report (S8-3): 14 matched, 0 mismatched, recorded 2026-11-29.
5. **The generated tables are checked in 14 configurations.** The configurations are not named on screen; the count is shown once (S10-3).
6. **"The deadline theorem" in the voice.** *Property 18* appears only inside theorem names (`property18_from_reset`, S11-2) and in one small caption, *the design calls it Property 18*.
7. **The response-time recurrence** (S11-1) is drawn with the terms the recording names in order (own work `C`, blocking `B`, overhead `O`, interference counted per Release) and the iteration shown is *for example*. The exact terms in the Analyzer's `rta.rs` and `terms.rs` are to be checked against the drawing before the build (Appendix C step 6).
8. **Rig dates** are shown as *recorded <date>* (the record's last commit date, on or after the run), never *run <date>*.
9. **The pacemaker** follows *a published pacemaker specification*; the organisation is not named on screen or in the voice. The line *an exercise in verification, not a medical device* is kept (S12-2).
10. **No rig result is of the present binary.** Every rig panel, and the pacemaker's run log, carries the mark **run on an earlier binary** (S2-3 onward). If a run is repeated on the present binary before the build, update that panel and drop its mark.
11. **The clock is 64 MHz:** 64 cycles to the microsecond, consistent with the record's pairs (7,986 cycles = 124.8 µs). Said once, S2-1.
12. **B52** (a late ventricular report could leave the atrium unpaced; fixed) appears only as an ID inside the finding record that clips to the card in S12-3; the voice describes it without the ID.
13. **Open failures are shown as failures** (red, with a word): the plain cycle-attribution test (S11-6, FAIL, open) and the first hour run's missed pulse (S5-6). The stress configuration's Analyzer FAIL is by design and shown muted, with its reason (S11-5).
14. **Compile-time rejections** (S9-4) show error kinds, not compiler wording: *borrow error · `E0499`*, *reference escapes*, *undeclared Resource*, *no such method in this state*, *value used after move*, *const assertion fails*. Only `E0499` is a real error code quoted from the source.
15. **Labelled drawings** (not from the source). *Illustration*: the input terrain (S1-2), the wrong goal (S1-8), the seal on the read-back thread (S2-2), the falling slip (S4-4), the line spool (S5-2), the hourglass (S5-4), the automatic-activation-device caption (S6-2), the drop-test target rings (S8-3), the register pack (S8-4), the canopy and its lines (S11-3), the weighted-dummy caption (S12-4), the inspection tags (S13-2). *For example*: the rejected binary (S1-10), the example report before any figures (S2-2), the time-to-ticks working (S10-1), the rejected declaration (S10-2), the instruction list (S10-4), the iteration (S11-1). *Illustrative*: the pacemaker's intervals (S12-2). The exact label sits beside each in its slide's animation.

## Appendix B: Pronunciation as recorded

The audio is final; this table records how it was said, for subtitles and for any future pick-up line.

| Written on screen | Said in the recording | Where |
|---|---|---|
| nRF52840 | "N-R-F fifty-two eight-forty" | F13 |
| J-Link | "J-Link" | F13 |
| SMT | "S-M-T" | F03, F09 |
| CVC5, CVC4 | "C-V-C five", "C-V-C four" | F09 |
| CBMC | "C-B-M-C" | F10 |
| `kani::any()` | "kani any" | F10 |
| EasyDMA, DMA | "D-M-A" | F15, F26, F33, F34, F37 |
| API | "A-P-I" | F16, F41 |
| ID | "I-D" | F30 |
| CRC | "C-R-C" | F39 |
| 64 MHz, 64 cycles | "sixty-four" | F13, F23, F34 |
| MIR | "the compiler's mid-level form" | F06 |
| MPU | "the memory protection unit", "the protection unit" | F05, F10, F32, F33 |
| NVIC | "the interrupt controller" | F05, F37, F50 |
| BASEPRI | "the priority mask" | F35, F37 |
| ELF reader | "elf reader" | F47 |
| µs, ms | "microseconds", "milliseconds", always in full | throughout |
| Verus, Aeneas, Charon, Lean, Creusot, Why3, Kani, Z3, Alt-Ergo | by name, as the voice's lexicon has them | throughout |

- **Never said:** BASEPRI, PRIMASK, NVIC or MPU as letters, MIR, "Property 18", WCRT, Δ_entry, `cargo xtask`, RTIC (it would be R-T-I-C if it ever were), any requirement, task, register, rule or finding ID.
- **Audio tags:** `[curious]` on the two pause questions (F20, F52) only; no other tags. A neutral line follows each question, so the tag does not bleed into the answer.

## Appendix C: Remotion build plan

1. **Kit.** Copy `products/purpose-built/part1/video` to `products/checked-twice/video` (src: `Board`, `Main`, `Root`, `chrome`, `fx`, `index`, `kit`, `lib`, `motifs`, `scenes`, `script.mjs`, `timeline.mjs`; tools: `frame.mjs`, `meta.mjs`, `stills.mjs`). Set `C` in `kit.tsx` to the colour code of §0: ground `#16181d`, ink `#ebe7e0`, dim `#8b919c`, hairline `#343a46`, Kernel `#e08a5b`, amber `#ffbf5e`, slate `#9aa3b5`, green `#5fd99a`, red `#ff6b6b`, Verus `#5ec4b6`, Lean `#8a9cff`, Creusot `#d58fe0`, Kani `#f0a35e`, checkers `#c3a6ff`, trust gold `#f2d16b`, Partitions `#6aa9ff` / `#cdb98f` / `#ee8fd8`, canopy nylon `#c9ced6`.
2. **Motifs.** Rewrite `motifs.tsx` for this video: `Ladder` (five shelves, hooks, brackets, the crack), `EvidenceCard` with `CardTray`, `RigReport` with its tied-on `EarlierMark`, `TrustTag`, `CountdownRing`, and the loft drawings (`Spool`, `Pack`, `Canopy` with lines, `DropTarget`, `LogPage`, `InspectionTag`, `Seal`). Keep the kit's `Timeline`, priority ladder and code-card helpers.
3. **Audio.** Copy `deck/audio/F01.mp3` … `F65.mp3` to `video/public/audio/`. No TTS: the voice is final.
4. **Timing.** Build `src/timing.json` from `deck/audio/FNN.js` (`window.NARR.FNN`: duration, cues, gaps, words). Scene ids `F01` … `F65`; each animation step keys either a cue name (`pyr`) or a word time written as `'12.4s'`. Scene length = audio duration + 0.3 s tail; 200 ms advance; the last scene holds about 1.5 s. Expected total about 35:47.
5. **Pauses.** F20 gap 11.233–15.230 s and F52 gap 10.998–14.995 s: the countdown ring runs exactly over the gap, top-right, with nothing else in that corner and nothing else moving.
6. **Facts to check while building:** the recurrence's terms against the Analyzer (A.7); every rig panel has its mark (A.10); no frame shows a source reference or a spoken-ID leak.
7. **Heavy effects,** each on its own masked layer, for a few seconds, then settled to a flat or still state:

| Effect | Slide · frame | Window | Expected handling |
|---|---|---|---|
| `contourLines` | S1-2 · F03 | ~26.3–29 s | Draws its own random terrain: accept that, mask to the area behind the card, fade sample dots as the field spreads; freeze to a still at the end. |
| `colorKey` | S1-3 · F04 | from ~4.2 s, one pass | Ghost lines drawn in one flat key colour on their own layer so the key takes them cleanly; pure blue keys at once even at similarity 0, so use the teal layer's flat fill as the key and test the threshold. |
| `saturation` | S6-2 · F29 | ~2.7–4.2 s | On the picture layer only; the mutants and the arrows into the safe state sit above it, unaffected. |
| `lines` | S7-1 · F32 | ~18.5–21.5 s | The generated hatching replaces its rectangle: one masked layer per band under each stack. |
| `pattern` | S10-5 · F48 | ~1.9–4.9 s | Masked to the stack columns; the wearing-away is a mask that rises over the pattern, not a change of the pattern's parameters. |
| `fractalNoise` | S14-1 · F61 | ~20.8–23.8 s | Masked to the cloud over the Chip shelf; settles to a flat amber haze. |

   HtmlInCanvas limits: nothing moves outside the viewport; no opacity below 1 combined with overflow hidden and rounded corners. **Effect parameters are not yet checked.**
8. **Stills → review → render.** `tools/stills.mjs` for one still per animation step; review them against this outline (layout, text ≥ 24 px, the ring corner, the labels); then render to `products/checked-twice/out/checked-twice.mp4`.
9. **Not part of this plan:** publishing, committing, changes to the audio or narration.

## Appendix D: Decisions

- **Title kept:** *Checked Twice*.
- **Recorded lines that break a rule: none found.** "For each part we'll see …" (F16), "the measurement we already saw" (F37) and "the invariant clause from earlier" (F29) point inside this video. "A published pacemaker specification" (F56) names no organisation. No requirement, task, register, rule or finding ID is spoken.
- **Differences from the old deck.**
  - The **Component Map** no longer recurs: S3-1 draws the system once as a cross-section, and later sections use the Kernel band and the Partition hues directly.
  - The **Mutant Bug** is no longer a recurring element: a small red bug appears only where planted bugs are the subject (S1-10, S13-1); elsewhere (S6-2) only their effect is shown.
  - The **Rig Bench** appears once (S2-1) and is recalled once (S12-4), not on every rig slide; the Rig Report carries each result.
  - The **ribbon** becomes a small tied-on tag, *run on an earlier binary*, never slapped on.
  - The old deck's pass marks were stamped; here PASS and FAIL are printed words in a report.
  - **Lilac** follows the old outline's `#c3a6ff` (the deck's draw.js used `#b39dff`).
  - Partition hues mark the Partitions wherever they are drawn (S6-1, S6-4, S7-1, S9-2) and nowhere else.
  - The example report in S2-2 is marked *for example* until S2-3 gives the real one its mark.
  - Devices that the other videos on this system already used were replaced: the time base as a slot row walked by a bead, not a dial; the high word as a spool, not an odometer; the Budget as an hourglass on its side, not a segmented meter; the 14 matched rules as drop-test targets, not flipping tiles; the response-time terms as a recurrence written out, not a stacked bar; "flip the theorem over" as a canopy lifted on its lines, not a card flip.
  - `colorKey` and `fractalNoise` were used in *Switch It Off* for other meanings; here they mean "the ghost text vanishes, the executable text stays" and "measured, not derived".
- **Order** as the old outline: the two setups first, then the map, then each component's proofs paired with the rig tests that bear on it; what no proof covers just before the guarantees list.
- **Two pause beats,** both "why" questions, kept as recorded.
- **Build deviations (Remotion storyboard, 2026-12-13).** All six heavy effects were built as planned (Appendix C step 7), each gated to its window and settled to a still afterwards: `contourLines` behind the F03 card with a growing radial mask (the card's panel is translucent, so the lines show faintly through it for the three seconds), settling to faint still ellipses; `colorKey` on the F04 card (key = the teal ghost colour; similarity ramps 0.04 → 0.18 only, because higher values also key the dark card and its white text; a faint antialiased outline of the ghost lines stays for the ~20 frames until they collapse); `saturation` on the F29 picture layer only; `lines` on the three F32 guard bands; `pattern` masked to the four F48 stack columns; `fractalNoise` with an amber multiply over the F61 Chip shelf. Where the outline asks for a detail the source does not give, the screen shows less or labels it:
  - F07 and F17: fields and tiles the source does not name are shown as "…" (F17 names 9 of the 24 transitions).
  - F08 and F38: the halfword strip (`b5f0 f3ef 8009 e920 0ff0`) is labelled *for example*; mnemonics not given are "…".
  - F14: the seal's hash digits are *illustration*. F21: the slot table, abstract map and event log are *for example*. F27: the two later hour runs carry no date. F31: the response kinds are pills beside the 45-slot template, not a label per slot. F34: which cells are skipped is *illustrative*.
  - F35: the three readouts show a target position, not register values. F36: the leaves share one caption, *a single register access, or a single instruction*, instead of each naming its own operation (the source does not say which leaf is which); the plain leaves beyond the five named are "…".
  - F37: the nine rule cards the voice does not name are "…"; the tags HW-04, HW-09 and HW-14 sit on three of those unnamed cards (positions illustrative), with the IDs repeated in the footer.
  - F41: the request word's field layout is *illustrative*. F42: the alpha/beta/gamma messages are *for example* and the reachable-configuration graph is *illustration*. F43: the six fixtures and their twins are *for example* code.
  - F44: the time-to-ticks working is 5 ms ÷ 2 ms = 2.5 ticks (*for example*); the arrow marks the *safe direction* without saying which way that is in general. F45: the derived = declared checklist (priorities, Ceilings, regions, ticks) is a short illustrative list.
  - F46: the fourteen tabs read *configuration 1–14* with the three group names as one caption (the per-group counts are not given); accessors are unnamed; the image bytes are *for example*. F47: the symbol shown matching is *the name asked for*, not a real symbol.
  - F48: the Partitions' available stack is not given, so their column heights are *illustrative*; the ≈1,700-byte under-count is drawn on the `part0` column (*illustrative*). The Partition figures are listed as part0/part1/part2 in the order the source gives them.
  - F49: the iteration's bound is shown as *R = 4* (units of C, *for example*). F50: *the design calls it Property 18* is a small caption. F53: the echo and sensor figures are not shown; the Analyzer FAIL label is muted.
  - F55: the Resource and loop code cards are *for example* (the attribute `in_cs: v@ <= 1` is as the source has it). F57: the ten Mode tags are unnamed. F59: the real `ensures` is a placeholder, *a real statement* (*for example*).
  - F63–F65: each guarantee's small line under its headline is the tool list the outline gives for it; F64's *down to the machine code* and *never too fast, never too slow* are appended to those lines on their words.

## Appendix E: Coverage

| Frame | Old beat | Source sections |
|---|---|---|
| F01 | S0 | CP intro |
| F02 | S1.1 | CP §1 |
| F03–F05 | S1.2 | CP §1 A–D; CP intro figures |
| F06–F08 | S1.3 | CP §1 E–H; CP §10 ControlLaw |
| F09 | S1.4 | CP §1 I |
| F10 | S1.5 | CP §1 J |
| F11–F12 | S1.6 | CP §1 K–M |
| F13 | S2.1 | RT §1 |
| F14 | S2.2 | RT §1 |
| F15 | S2.3 | RT intro |
| F16 | S3 | CP §2–§10 (overview) |
| F17 | S4.1 | CP §2 every function; CP §1 J |
| F18 | S4.2 | CP §2 scheduler |
| F19 | S4.3 | CP §2 scheduler over a run |
| F20 | S4.4 | CP §1 (two proofs), pause |
| F21 | S4.5 | CP §2 boot validation, refinement; RT §2 self-test |
| F22 | S5.1 | CP §2 time base |
| F23 | S5.2 | CP §4 time base wrap |
| F24 | S5.3 | CP §2 intake |
| F25 | S5.4 | CP §2 Budgets, deadline events |
| F26–F27 | S5.5 | RT §2 release timing (and the missed pulse) |
| F28 | S6.1 | CP §2 Health Monitor |
| F29 | S6.2 | CP §2 safe state, last resort |
| F30 | S6.3 | RT §2 boot checks |
| F31 | S6.4 | RT §2 fault responses |
| F32 | S7.1 | CP §3 layout and MPU, stack use |
| F33 | S7.2 | CP §3 buffers, Kernel RAM; CP §4 EasyDMA services |
| F34 | S7.3 | RT §2 isolation; RT §2 measurement HW-15 |
| F35 | S8.1 | CP §4 entry cores, stack exhaustion |
| F36 | S8.2 | CP §4 drivers, hardware trait, volatile accesses |
| F37 | S8.3 | CP §4 hardware model; RT §2 differential tests |
| F38 | S8.4 | CP §4 assembly stubs |
| F39 | S8.5 | CP §4 shells and reset, checksums |
| F40 | S9.1 | CP §4 Endpoint services |
| F41 | S9.2 | CP §4 SVC interface; CP §9 Partition API |
| F42 | S9.3 | CP §9 Protocol_Checker |
| F43 | S9.4 | CP §1 L; CP §9 RoleSlot/PerTask, API rules |
| F44 | S10.1 | CP §7 Generator |
| F45 | S10.2 | CP §7 Generator |
| F46 | S10.3 | CP §6 generated tables |
| F47 | S10.4 | CP §8 Config_Checker, Link_Checker, ELF reader |
| F48 | S10.5 | RT §2 stack painting, nightly campaign |
| F49 | S11.1 | CP §5 Analyzer core and front end |
| F50 | S11.2 | CP §5 Property 18 |
| F51 | S11.3 | CP §5 its suppositions, time bounds |
| F52 | S11.4 | CP §5, pause |
| F53 | S11.5 | RT §2 stress |
| F54 | S11.6 | RT §2 measurement, cycle attribution |
| F55 | S12.1 | CP §10 demo Partitions |
| F56–F57 | S12.2 | CP §10 PACEMAKER pm-core, pm-hw, therapy, comms, diag |
| F58 | S12.3 | RT §3 PACEMAKER rig |
| F59–F60 | S13 | CP §1 M; RT §2 coverage; CP intro figures |
| F61–F62 | S14 | CP §11; RT §4; CP §8 Profile lint |
| F63–F65 | S15 | CP §2–§10 (synthesis) |

CP = `components_and_proofs.md`, RT = `rig_tests.md` (production tags only). Every source part in the old outline's coverage table maps to at least one frame above.

## Appendix F: Device ledger

One main device per slide; recurring elements and named callbacks are the only repeats.

| Slide | Frame | Main device |
|---|---|---|
| S0-1 | F01 | The claim lifted to show the pyramid of claim blocks beneath it, each block's edge in its checker's colour (camera pull-back) |
| S1-1 | F02 | The Ladder of Levels built shelf by shelf, with the red crack (recurring 1 born) |
| S1-2 | F03 | The whole input terrain lit at once while sample dots fade (`contourLines`) |
| S1-3 | F04 | Ghost lines keyed out (`colorKey`); arcs that leave and land on the `Kernel::inv` band |
| S1-4 | F05 | A register that refuses an unlisted padlock (Trust Tag, recurring 4, born) |
| S1-5 | F06 | Down the ladder, one form per shelf: Rust → MIR block graph → Lean definition; proof steps pass through the kernel slot |
| S1-6 | F07 | Two state records with one field different |
| S1-7 | F08 | The hardware contract as a socket filled by a plug of proven parts |
| S1-8 | F09 | Two lanes that share no solver |
| S1-9 | F10 | One variable holding every value at once; a dashed box at one size against Verus's open band |
| S1-10 | F11 | Three holds side by side: the build gate, `E0499`, a caught bug; tally 915 |
| S1-11 | F12 | The full ladder with an empty Chip hook (callback S1-1) |
| S2-1 | F13 | One pulse's round trip traced through the bench wiring |
| S2-2 | F14 | The rigger's lead seal crimped on the read-back thread (*illustration*, no stamp); Rig Report (recurring 3) born, *for example* |
| S2-3 | F15 | Four Kernel changes landing after the last run; the mark tied on |
| S3-1 | F16 | The system as a top-to-bottom cross-section; Evidence Card (recurring 2) born, filed to the corner tray |
| S4-1 | F17 | One edge per tool on 24 function tiles |
| S4-2 | F18 | The Ceiling Bar holding H back once; a LIFO stack |
| S4-3 | F19 | A peg left by each lock, on which its unlock lands |
| S4-4 | F20 | Two nets on two shelves (pause; ring 11.23–15.23 s) |
| S4-5 | F21 | Concrete tables paired line by line with abstract maps; the self-test report |
| S5-1 | F22 | A drift lane against an exact lane; a slot row walked by one bead |
| S5-2 | F23 | A line spool whose turns are the high word |
| S5-3 | F24 | Mask spans planted by each accepted edge |
| S5-4 | F25 | The Budget as an hourglass on its side, stopping while its Job is preempted |
| S5-5 | F26 | Measured fills stopping short of the bound; 13 wraps (spool callback S5-2) |
| S5-6 | F27 | A record whose one red row stays as green rows stack beneath it |
| S6-1 | F28 | Before-ghosts that coincide in the untouched columns; recorded first, then the response |
| S6-2 | F29 | The frame drained (`saturation`); events bounce off; arrows from any state into the safe state |
| S6-3 | F30 | A boot-check status word where each corruption lights one bit |
| S6-4 | F31 | Recorded events dropping into an expected-order template |
| S7-1 | F32 | Stencils that never share a writable byte; hatching under each stack (`lines`); RASR fields |
| S7-2 | F33 | A DMA arrow that bends round the MPU wall through the Kernel gate |
| S7-3 | F34 | Walkers stepping across a forbidden grid; tell-tale threads on the guard bytes |
| S8-1 | F35 | Three readouts that snap to the called-for values |
| S8-2 | F36 | A call tree followed down to padlocked leaves under a dashed line |
| S8-3 | F37 | Drop-test targets: the model's prediction ringed, the chip's record landing in it |
| S8-4 | F38 | Registers folded into a pack in a set order and unpacked exactly; halfword decode; ladder patch |
| S8-5 | F39 | One bar held from reset to start; two CRCs into one definition |
| S9-1 | F40 | A queue taking at the back and giving whole messages from the front |
| S9-2 | F41 | One field template laid over both sides of the request word |
| S9-3 | F42 | The reachable-configuration graph grown node by node, none stuck |
| S9-4 | F43 | Six rule-breakers, each paired with a twin that compiles |
| S10-1 | F44 | A time rounded toward the safe side |
| S10-2 | F45 | Three gates with an output tray that stays empty on a fail |
| S10-3 | F46 | Two byte strips reduced to one by evaluation |
| S10-4 | F47 | Three readers, each bracketing the part of the ELF it reads |
| S10-5 | F48 | Stacks painted (`pattern`) and the paint worn away; the nightly red card |
| S11-1 | F49 | An iteration table run until two rows agree |
| S11-2 | F50 | The apex with layers sliding in beneath it (callback S0-1) |
| S11-3 | F51 | The theorem as a canopy on four lines; a line check finds one tied to nothing |
| S11-4 | F52 | The Budget line going slack for one Job while the walls hold (callback S11-3; pause; ring 11.00–14.99 s) |
| S11-5 | F53 | A copper wall between burning rows and a steady row |
| S11-6 | F54 | Two accounts for the same loop, one swollen by entries |
| S12-1 | F55 | A loop variant counting down to its floor |
| S12-2 | F56 | Two windows round each Pace |
| S12-3 | F57 | A randomized test throwing schedules at the step until one breaks it |
| S12-4 | F58 | A packing log of runs; the heart simulator as the weighted dummy (bench callback S2-1) |
| S13-1 | F59 | The same planted bug run against an empty statement and a real one |
| S13-2 | F60 | Two inspection tags on every pack; register callback S1-4; coverage ticks |
| S14-1 | F61 | The ladder's gaps lit red; amber cloud over Chip (`fractalNoise`) |
| S14-2 | F62 | A high-water mark on a wall with no ceiling |
| S15-1 | F63 | Card stacks folding into list lines |
| S15-2 | F64 | The same list, continued (callback S15-1) |
| S15-3 | F65 | Four sentences pinned to four shelves (callback S1-1); title |

**Heavy effects:** `contourLines` S1-2, `colorKey` S1-3, `saturation` S6-2, `lines` S7-1, `pattern` S10-5, `fractalNoise` S14-1; once each, no swap.
