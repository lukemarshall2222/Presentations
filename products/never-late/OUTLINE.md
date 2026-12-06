# Never Late
### Rust on a Cortex-M4 that can show it meets every deadline: the IronOxide tutorial
*An explainer for the IronOxide tutorial (`Kiro-Experimentation/IronOxide/docs/tutorial.md`, dated 2026-11-10). It was checked against the workspace as of 2026-12-04; where the two disagree, the outline follows the code (see Appendix A).*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier decks.
- **It is standalone.** Every term it uses is introduced on screen, and it makes no callbacks to other videos.
- **It teaches the material without pointing at its source.** The screen and the VO never say "the tutorial", "this document", "Step 3", "Section 4.4" or "Part II". Section tags like *[§4.3]* and *[Step 3]* in this outline are production notes only.
  - Rule numbers (`PR-16`) and requirement numbers (`R29.1`) appear only inside an error message or a report that the screen is showing.
  - File paths (`apps/p1-demo/…`) may appear on screen as captions, for viewers who want to follow along in the repository.
- **Short pauses between frames:** about 0.6 s after each frame's narration, as in the last decks.
- **Three pause-and-try beats** (S4, S5, S10) use the 4-second countdown ring from *Pause and Try*.
- **It covers every section of the source,** some in less detail. Appendix E maps each source section to the beats that cover it.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~31 min by section estimates (17 sections, ~60 storyboard frames). There is a clean split point after S8 if this becomes two videos: *the ideas*, ~14.5 min, and *building it*, ~16.5 min (see Appendix D). |
| **Assumed audience** | Programmers who have used threads, mutexes and interrupts at least once, and who can read basic Rust (closures, `match`, traits, `#[derive]`). No real-time, scheduling-theory or formal-methods background. |
| **Thesis** | In hard real-time software a late answer is a wrong answer, and no amount of testing reaches the worst case. The way out is to restrict the program until it has a mathematical model, then prove things about the model. Ravenscar's restrictions are fixed tasks, fixed priorities, one wait point per task and ceiling locks. IronOxide brings this to Rust on the Cortex-M4 and adds what Ravenscar leaves to others:<br>• every Partition is walled in memory by the MPU and held to its time Budget by the Kernel;<br>• the whole configuration is generated from one declaration and re-checked by independent tools. |
| **One-line answer** | You write one `rsk::app!` declaration: Partitions, Tasks with a period, deadline, Budget and priority, Resources, and Endpoints. The generator turns it into scheduler tables, a memory map, typed Task contexts and a Task Model. On the chip, the interrupt controller is the scheduler, `BASEPRI` is the lock and the MPU is the wall. `cargo xtask verify` runs the checkers, the proofs and the response-time analysis that show every deadline is met. |

**Terminology (say each once, when it first appears):**
- **Hard real-time:** each piece of work has a deadline, and missing it is a failure, not a slowdown.
- **Task:** a recurring activity with a name, a priority and a body function. *Not a thread.*
- **Job:** one run of a Task's body, from its first statement to its `return`.
- **Release:** the instant a Job becomes eligible to run.
- **Periodic / sporadic:**
  - A periodic Task is released by the clock on a fixed grid.
  - A sporadic Task is released by an event, no more often than its **MIT** (minimum inter-arrival time).
- **Deadline:** how long after its Release a Job must be finished.
- **Budget:** the most execution time one Job may use. It must be at least the body's **WCET** (worst-case execution time, measured on hardware).
- **Preemption:** a more urgent Job suspends the running one.
- **Response time:** Release to finish. The worst case is what the **Analyzer** bounds.
- **Resource / Critical Section:** shared data inside one Partition, and the closure that gets exclusive access to it.
- **Ceiling / System Ceiling:**
  - A Resource's Ceiling is the highest priority of any Task that uses it.
  - The System Ceiling is the highest Ceiling currently held.
- **SRP:** the Stack Resource Policy, the ceiling-based locking rule.
- **Partition:** the unit of isolation, with its own crate, memory, peripherals, criticality level (A–E) and fault responses.
- **MPU:** the Memory Protection Unit, the chip's hardware that walls each Partition in.
- **Endpoint:** a bounded, Kernel-owned message channel between Partitions.
- **Protocol / session type:** a contract for who sends what to whom, in what order.
- **Typestate:** a pattern where each protocol state is its own Rust type.
- **Kernel:** the privileged code. It is the only `unsafe` code in a build.
- **Safe state:** where the system goes when its run ends or a fault escalates.
- **Profile:** the list of restrictions, numbered PR-01 to PR-39.
- **Notation:** times and sizes always carry their unit on screen (`10.ms()`, `32.KiB()`), exactly as in a declaration. Code is shown as real Rust, never pseudocode.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Code is set in JetBrains Mono with light syntax colour.
- **Colour code, fixed for the whole video:**
  - 🟫 **Rust/copper:** the Kernel. This covers privileged code, its rung above every Task, intake handlers, the Health Monitor and Kernel-owned mailboxes. *(It also nods to the name.)*
  - 🟨 **Amber:** time: Release arrows ↑, deadline flags ▼, Budget meters, the clock.
  - 🟪 **Lilac:** the declaration and everything generated from it (`rsk::app!`, `gen/`, `summary.txt`).
  - 🟦 **Sky / 🌸 rose / 🏜️ sand:** the three Partitions of the demo: part0 (level A), part2 (level B), part1 (level C). A Task's Job blocks take its Partition's hue, in a shade of its own.
  - 🩶 **Slate:** hardware (the chip, NVIC, MPU, timers, the HIL rig) and terminal panels.
  - 🟩 **Green:** schedulable, ✓, slack, a passing check.
  - 🟥 **Red:** a deadline miss, an overrun, a fault, a compile or build error.
- **Motion rules:**
  - One new idea per beat.
  - Timelines draw left to right in time with the narration; a Job block grows as it runs.
  - Code appears a few lines at a time with the current line highlighted. Never more than ~12 lines of Rust on screen at once.
  - Every rule or formula is shown next to a worked instance.

### Recurring motifs
1. **The Timeline.**
   - A horizontal axis in milliseconds, with one lane per Task, ordered by priority (highest on top).
   - Amber ↑ marks Releases, amber ▼ flags deadlines, and Job blocks grow in the Task's hue.
   - A preempted Job splits, with a thin dashed bracket joining its halves. A missed deadline gets a red ✗.
   - This is the workhorse of the video.
2. **The Priority Ladder.**
   - Rungs 1–7, with a rust-coloured Kernel rung above 7. Each Task sits on its rung.
   - The NVIC (a slate chip) is the referee: it presses the highest lit "pending" bulb.
3. **The Ceiling Bar.**
   - A translucent rust bar on the Priority Ladder that rises to a Resource's Ceiling when a lock is taken.
   - Rungs at or below the bar grey out: *cannot start*. On the hardware frames it is labelled `BASEPRI`.
4. **The Growing Window.** The response-time iteration, made visual:
   - A window of width R opens on the Timeline for the Task under analysis.
   - Higher-priority Jobs released inside it drop in as blocks, and the window widens.
   - It repeats until the window stops growing. It ends with a green ✓ if it stopped before the deadline flag, a red ✗ if it ran past it.
5. **The Budget Meter.**
   - A small amber battery on a Job block that drains as the Job runs.
   - When it empties, the Partition's response stamp lands: `END_JOB` (scissors), `RESTART_PARTITION` (circular arrow), `STOP_PARTITION` (stop sign), `SAFE_STATE` (shield), `RECORD_ONLY` / `RECORD_AND_CONTINUE` (pencil).
6. **The Memory Map.**
   - A vertical address strip, flash above RAM.
   - MPU regions are walled rooms with power-of-two sizes, and each Partition's stack sits on the floor of its RAM room.
   - A running Job's **view** lights up as at most eight rooms. A stray pointer bounces off a wall with a red spark (MemManage fault).
7. **The Mailbox.**
   - A rust-coloured, Kernel-owned box between two Partitions, with `capacity` slots.
   - `send` drops a card in; on a full box the card bounces back stamped *Full*. `recv` pulls out the oldest card, or nothing.
   - On a channel from a lower level to a higher one, a validation turnstile (green/red) stands at the receiver's end.
8. **The Conversation.**
   - The Ping protocol as a two-column sequence chart (roles `a` and `b`).
   - A projection lens splits it into each role's local view.
   - Each local view then becomes a row of **typestate cards** `S0 → S1 → S0 …`. Each card shows only the method buttons that state has; a missing method is a blank slot.
9. **The Pipeline.** A lilac declaration card → the generator → a fan of `gen/` files → four crates → one binary → QEMU or the board.
10. **The Gauntlet.**
    - A column of gates from cheapest (compile errors) to costliest (the hardware rig), each labelled with what it catches.
    - A bug card falls down the column until a gate catches it.
11. **The Terminal.**
    - A slate console panel. QEMU output streams into it, each debug letter coloured as its Task.
    - The letters can lift off and land on the Timeline's lanes.

### Running examples (checked by hand or against the workspace on 2026-12-04)
- **Response-time analysis, three Tasks** (times in ms):

  | Task | Priority | T | C | D | R | slack |
  |---|---|---|---|---|---|---|
  | A | 7 | 10 | 1 | 10 | 1 | 9 |
  | B | 5 | 20 | 3 | 20 | 3 → 4 → 4 | 16 |
  | C | 2 | 40 | 5 | 40 | 5 → 9 → 9 | 31 |

  - Equation: `R_i = C_i + Σ_{j above i} ⌈R_i / T_j⌉ · C_j`.
  - C step by step: start at 5. In 5 ms, one A and one B: 5 + 1 + 3 = 9. In 9 ms, still one of each: 9. Stable.
  - Variation 1, C's work = 12: 12 → 12 + 2·1 + 1·3 = 17 → 17. Fine.
  - Variation 2, B's work = 9: R_B = 9 → 10 → 10, then C: 5 → 15 → 16 → 16. Fine.
- **Priority inversion and SRP, the textbook scenario.**
  - Tasks H (7), M (5), L (2). L locks a Resource it shares with H, so the Ceiling is 7.
  - Mutex: H blocks on the lock, M preempts L and runs as long as it likes, and H waits for M.
  - SRP: the System Ceiling becomes 7. H (7) is not *above* 7 and M (5) isn't either, so neither starts. L finishes its section, then H runs, then M.
  - H is delayed by exactly one Critical Section.
- **The smallest application** (one Partition `main`, level C; one Task `tick`):
  - Declared as: period 10 ms, deadline 10 ms, Budget 1 ms, priority 1, `operating_duration = 100.ms()`.
  - Releases at 0, 10, …, 90 ms, so **ten** `T`s, and the safe state exits 0 if the count is 10.
  - Period 7 ms: 0, 7, …, 98, so **15**. Period back at 10 ms and duration 95 ms: still **10**.
  - The summary turns times into integers: 10 ms → **250,000 ticks** of the 25 MHz time base, and 1 ms → **25,000 cycles**.
  - Code room at `0x00030000` and RAM room at `0x20008000`, each 32 KiB, a 4 KiB stack, Task on **vector 36**. *(Confirm on the QEMU target; see Appendix A.)*
- **Two Tasks collide** (`tick` P2, every 10 ms, Budget 1 ms; `slow` P1, every 25 ms, 3 ms of work):
  - Offset 5 ms: `slow` runs 5–8, 30–33, 55–58, 80–83. No `tick` Release lands inside a `slow` Job. (At 30 and 80 they are released together and `tick` simply goes first.)
  - Offset 8 ms: `slow` runs 8–11 and 58–61, and `tick`'s Releases at 10 and 60 land inside. The terminal shows `s T S`: preemption.
  - Priorities swapped: `tick` waits for `slow`, in this run by 1 ms (10 → 11). The analysis bound is 3 ms.
  - By hand with 3 ms of work: R_tick = 1, and R_slow = 3 → 4 → 4. *(The Analyzer itself uses the 6 ms Budget, not the 3 ms of work; see Appendix A.)*
  - `slow` deadline 2 ms: one kind-7 event (deadline miss) for each of its four Releases. With `deadline_miss = STOP_PARTITION`: one kind 7, then one kind 17 (Partition stopped).
- **The ceiling at work** (*our numbers*; the source's version doesn't show blocking, see Appendix A).
  - `alpha` P7, every 10 ms. `beta` P5, every 20 ms, **offset 9 ms**, holds `state` for 3 ms (9–12). `mid` P6, no Resources, **offset 11 ms**, 5 ms of work.
  - Mutex world:
    - at 10, `alpha` preempts `beta`, tries the lock and blocks; `beta` resumes;
    - at 11, `mid` preempts `beta` and runs 11–16;
    - `beta` finishes its section 16–17, then `alpha` runs 17–18. **Response 8 ms.**
  - SRP world:
    - at 10, `alpha` (7) is not above the Ceiling (7), and at 11 `mid` (6) isn't either;
    - `beta` unlocks at 12, `alpha` runs 12–13, then `mid` 13–18. **Response 3 ms, blocking 2 ms**, whatever `mid` does.
- **Ceilings in the small Resource example.** `state` is used by `alpha` (7) and `beta` (5), so its Ceiling is 7. `other` is used by `alpha` alone, so its Ceiling is also 7.
- **The Endpoint `telemetry`** (`control` sends every 10 ms; `log` drains every 40 ms, up to four messages):
  - Four messages pile up between drains, so capacity 4 is exactly enough.
  - With capacity 2: two refused sends per 40 ms. The sender is never delayed; it only learns the message wasn't taken.
- **The Ping protocol:**
  - Global: `rec L { choice at a { Req(u32): a→b; Rep(u32): b→a; continue L } or { Stop(): a→b; end } }`.
  - Projection onto `a`: `rec L. b!{ Req(u32). b?{ Rep(u32). L }, Stop(). end }`.
  - Payload 8 bytes: a label word plus the `u32`. Capacity 1, one message in flight each way.
- **The full demo** (`apps/p1-demo`, 200 ms on QEMU):

  | Task | Partition (level) | Prio | Release | Letter |
  |---|---|---|---|---|
  | `control` | part0 (A) | 7 | every 10 ms | **A** |
  | `echo` | part0 (A) | 6 | sporadic, Signal `tick`, MIT 20 ms | **E** |
  | `sensor` | part0 (A) | 5 | every 20 ms, offset 5 ms; holds `state` for **5 ms** | **B** |
  | `pulse` | part1 (C) | 4 | sporadic, dual timer, MIT 15 ms | **D** |
  | `filter` | part2 (B) | 3 | every 25 ms, uses the FPU | **F** |
  | `log` | part1 (C) | 2 | every 40 ms | **C** |
  | `sampler` | part2 (B) | 1 | every 100 ms, EasyDMA | **G** |

  - The QEMU run (log of 2026-12-03): `AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA`, then `RSK-SAFE-STATE`, then the counters (`control=20`, `sensor=9`, `log=5`, `pulse=9`, `echo=6`, `blocked_releases=9`, `filter=8`, …), then `RSK-OK`.
  - The first letters decode as `control`, `filter`, `log`, `sampler`, all released at 0 ms in priority order (A 7, F 3, C 2, G 1); `echo`, `sensor` and `pulse` aren't released yet. Then `control` again at 10 ms, …
- **The Analyzer on the demo** (report of 2026-12-04, **placeholder timing, not evidence**; cycles at 25 MHz):
  - `control`: T = D = 250,000; C = 25,000; B = 212,500 (from `sensor`'s Critical Section on `state`); O = 8,400; J = 500; plus 3,300 of intake and housekeeping. So **R = 249,700, slack 300 cycles (12 µs)**: just under its 10 ms deadline.
  - Utilisation 89%. Result PASS.

---

## S0. Cold open (~50 s)

**S0.1: Late is wrong**
- A wheel and a slate brake controller. The Timeline shows a Release every 10 ms. One answer arrives 30 ms late, and the wheel icon locks in red.
  - VO: "A brake controller checks the wheel every ten milliseconds. If its answer is right but thirty milliseconds late, the wheel has already locked. In this kind of software, late is the same as wrong."

**S0.2: The promise**
- The Terminal streams the demo's letters, then `RSK-SAFE-STATE` and `RSK-OK`. The letters lift onto seven Timeline lanes in three Partition hues.
  - VO: "Here are seven tasks on one small chip, in three walled-off partitions. Before it ever runs, arithmetic shows that every deadline holds. While it runs, the hardware holds every wall. Let's see how to build one."
- Title card: **Never Late**.

---

## S1. Software that must not be late (~1.25 min) *[§1]*

**S1.1: The chip**
- A microcontroller drawn as one chip: core, flash, RAM, timers, serial ports, pins. Label: *Cortex-M4: tens of MHz, no cache, no operating system, a few hundred KB*.
- Around it, small icons: pacemaker, insulin pump, brakes, aircraft actuator, railway signal.

**S1.2: Two ways to fail**
- Two cards: *wrong value* and *right value, too late*. The second is **hard real-time**: every piece of work has a deadline.

**S1.3: You can't test your way there**
- An interrupt can land between any two instructions: a fan of possible interleavings, with a week of tests lighting a tiny sliver of it.
- Standards ask for analysis instead. Cards: DO-178C (aircraft), IEC 62304 (medical devices). Caption: *a written argument that the **worst** case meets every deadline*.
  - VO: "A timing bug can hide in one interleaving out of billions. So safety standards don't ask for more testing. They ask for an argument that covers the worst case."

**S1.4: One chip, mixed importance**
- The brake logic (level A) and a diagnostic logger (level E) on one chip. The A–E levels appear as a cost staircase.
- **Robust partitioning** in two halves: *spatial* (memory and peripherals) and *temporal* (processor time). The logger may have bugs; it must not be able to hurt the brakes.
- IronOxide, introduced: *a kernel, code generators and a verification toolchain, for Rust on the Cortex-M4*. Crate prefix `rsk`.

---

## S2. Why threads don't fit, and Ravenscar (~1.75 min) *[§2, §3]*

**S2.1: Four questions with no answer**
- An ordinary threads-and-mutexes program, with four questions that have no answer:
  - How long can a high-priority thread wait for a mutex?
  - Can two threads deadlock?
  - How big will the queue get?
  - How many threads will exist?
- The first one, illustrated: Mars Pathfinder, 1997. Priority inversion stalled the lander until a watchdog reset it.

**S2.2: Restrict, then prove**
- VO: "The real-time community's answer wasn't a cleverer scheduler. It was a smaller language: restrict programs until they have a mathematical model, then prove things about the model."

**S2.3: Ravenscar**
- 1997, a workshop in the Yorkshire village of Ravenscar defines a subset of Ada's concurrency features. Seven cards; each flips from *what it removes* to *what it buys*:
  - Tasks declared once, never created at run time → a finite set to analyse, no allocation.
  - One fixed priority each → a fixed schedule.
  - One wait point per task → each run has one execution time.
  - Shared data only under ceiling locks → bounded blocking, no deadlock.
  - No waiting inside a lock → the same.
  - Delays to absolute instants → no drift.
  - Queues of length one, no dynamic memory → memory known at build time.
- Used in satellites, avionics and railways.

**S2.4: What IronOxide adds**
- Three badges slide in:
  - **Spatial partitioning:** unprivileged Jobs behind the MPU.
  - **Temporal partitioning:** Budgets enforced, MITs enforced.
  - **Generated, cross-checked configuration and proofs:** one declaration in; tables, memory map and linker script out; independent checkers re-derive them; the Kernel is proven in Verus, Task bodies in Creusot, and the Analyzer's own arithmetic too.
- A side card: *closest relative: RTIC*. Same mechanism (the interrupt controller as scheduler, ceilings by priority masking). Different privilege model, a Kernel above every ceiling, and a generated-and-checked configuration.
- The restrictions are called the **Profile**, PR-01 to PR-39. "You'll meet those numbers in error messages."

---

## S3. Tasks, Jobs and Releases (~1.25 min) *[§4.1]*

**S3.1: A Task is not a thread**
- A Task card: a name, a priority, a body function. No stack between runs, no loop you write.
- A **Job** is one run of the body, start to `return`. It can't pause, wait or sleep in the middle. The only wait point is the return.

**S3.2: Where Releases come from**
- **Periodic:** the Timeline with ↑ at offset, offset + period, and so on. One Job runs late, and the next ↑ still lands on its grid point: *no drift*.
- **Sporadic:** an event (a timer, a pin edge, a Signal from another Task). Events arrive at random, but the declaration promises an **MIT**, and the Kernel enforces it: two Releases are never closer than that.

**S3.3: Three more numbers**
- **Deadline** (▼, at most the period or MIT, so only one Job of a Task is ever in flight), **Budget** (the Budget Meter; at least the measured WCET), **priority** (1–7, 7 most urgent, fixed at build time).
- The canonical picture: period 10 ms, deadline 10 ms, a 3 ms Job in each window.

---

## S4. Scheduling, and the arithmetic of "on time" (~2.25 min) *[§4.2, §4.3]*

**S4.1: Fixed-priority preemption**
- One sentence on screen: *always run the most urgent released Job; if a more urgent one arrives, suspend the current one at once*. The Timeline shows a split block.
- **Rate-monotonic:** shorter period, higher priority. It's the best fixed-priority assignment when deadlines equal periods and Tasks share nothing (Liu & Layland, 1973), and a good default otherwise.
- Equal priorities never preempt each other; the one declared first goes first.

**S4.2: The scheduler is hardware**
- The Priority Ladder with the NVIC as referee. Each Task owns an interrupt vector at its priority, and *releasing* a Task means lighting its pending bulb. The NVIC picks.
- The Kernel's rung sits above 7: no Task configuration can ever mask the Kernel.
  - VO: "On a Cortex-M4, the scheduler isn't a loop in software. The interrupt controller already knows how to run the most urgent thing first. IronOxide just gives every Task its own interrupt."

**S4.3: Response-time analysis**
- The equation, one term at a time: `R_i = C_i + Σ ⌈R_i / T_j⌉ · C_j` over the Tasks above i. Read: *your own work, plus every higher Job that can land while you're still waiting*.
- R appears on both sides, so you iterate until it stops changing.
- The Growing Window on the A/B/C table: R_A = 1; R_B: 3 → 4 → 4.

**S4.4: Pause and try** *(4 s countdown)*
- "C has work 5, period 40. What's its worst-case response time?" The table stays on screen. `<gap 4>`.
- Reveal: 5 → 5 + 1 + 3 = 9 → 9. **R_C = 9 ms**, slack 31. All three ✓.
- The two variations flash by (C = 12 → 17; B = 9 → C = 16). Both still ✓.
  - VO: "Three tasks or thirty, it's the same few lines of arithmetic."

**S4.5: What the real Analyzer adds**
- Four chips attach to the equation:
  - a **blocking** term B (from shared data, next section);
  - **release jitter** J, measured on the hardware;
  - the Kernel's own **overheads**;
  - the possibility of an **overrun** before the Kernel stops it.
- Caption: *proven to compute the least fixed point*. Its verdict becomes one of the evidence items.

---

## S5. Sharing without waiting: the Stack Resource Policy (~2 min) *[§4.4]*

**S5.1: Resources and Critical Sections**
- A **Resource**: a declared piece of data with a declared list of Tasks that use it. A Job touches it inside a closure, the **Critical Section**, which must finish without waiting.

**S5.2: The mutex, and what goes wrong**
- Timeline with H, M, L. L locks a mutex, H is released and blocks, and M is released and runs on and on. H, the most urgent work, waits for M, which has nothing to do with it.
- A red bracket marks *unbounded*. The response-time formula has no term for this.

**S5.3: Ceilings**
- Each Resource gets a **Ceiling**: the highest priority of any Task that uses it. The **System Ceiling** is the highest Ceiling currently held: the Ceiling Bar.
- **The one rule:** *a Job may start only if its priority is strictly above the System Ceiling.*

**S5.4: Pause and try** *(4 s countdown)*
- "L is holding the Resource it shares with H. The bar is at 7. H is released, then M. Who runs next?" `<gap 4>`.
- Reveal: neither does. L finishes its section, the bar drops, H runs, then M. H waited for exactly one Critical Section.

**S5.5: What that buys, and what it costs**
- Four cards, each with a small ✓ and the caption *proven in Verus*:
  - **bounded blocking**: one Critical Section at most, the B in the equation;
  - **no deadlock**: nobody ever waits for a lock;
  - **no lock queues**: `lock` never blocks;
  - **Jobs nest like a stack**: hence the name.
- In hardware the Ceiling Bar becomes `BASEPRI`, and a lock is a supervisor call that raises it. Task bodies are unprivileged, so they can't touch it.
- The cost: a long Critical Section in a low Task delays every high Task that shares the Resource.

---

## S6. Walls in time and in space (~2 min) *[§4.5, §4.6]*

**S6.1: Budgets**
- A Job with a Budget Meter. The meter empties and a response stamp lands. The six responses appear as a stamp rack:
  - `END_JOB`: end this Job. If it held a Resource, this escalates to a restart, so nobody sees half-written data.
  - `RESTART_PARTITION`: wipe and restart the whole Partition.
  - `STOP_PARTITION`: like a restart, then stay stopped.
  - `SAFE_STATE`: the whole system enters its safe state.
  - `RECORD_ONLY`: log it and carry on (deadline misses only).
  - `RECORD_AND_CONTINUE`: log it once and let the Job finish (overruns of the most trusted Partition only).
- The last stamp is the design's attitude: stopping the most critical code would be worse than letting it overrun.
  - VO: "Every other partition gets cut off when its time runs out. That's what lets the analysis of the important code ignore what the unimportant code does. That's temporal partitioning."

**S6.2: Budgets come from measurement**
- A slate HIL rig (an nRF52840 board and a logic analyzer) measures every Job. The record is the longest run plus a margin, and the Analyzer refuses a Budget below it.
- A warning card: *QEMU has no cycle counter: Budgets are not enforced there. A long Job only misses its deadline.*

**S6.3: Taming interrupts**
- A chattering sensor line fires many times. A rust-coloured intake handler timestamps each event, masks the line for one MIT, and only then releases the Task. Cost: at most one intake per MIT window.
- Too many deferrals in a row (more than the Partition's `mit_threshold`) counts as a fault of that Partition.

**S6.4: The MPU's walls**
- A **Partition** card: a level A–E, its own crate, a code room, a RAM room, up to five peripheral windows, and its own fault, overrun and deadline-miss responses. Every Task belongs to exactly one Partition, and Resources never cross a Partition boundary.
- The Memory Map. A Job starts, and its view lights up: shared read-only code (`core` + `rsk`), its Partition's code, its RAM, and its peripheral windows. That's at most eight regions.
- The Job runs unprivileged: it cannot change the MPU, mask interrupts, or reach the Kernel or another Partition. A stray pointer hits a wall: red spark, MemManage fault, charged to its own Partition.

**S6.5: Three details that shape declarations**
- The stack sits on the floor of the RAM room, so an overflow hits the wall before it corrupts anything.
- Rooms are powers of two (`32.KiB()`), placed largest first. A layout that doesn't fit is rejected when the code is generated, not discovered at link time.
- DMA could write past the MPU, so the Kernel checks every DMA buffer lies in the Partition's own RAM.
- And upward messages are checked: when data crosses from a lower level to a higher one, the receiver must declare a validation function. A rejected message is the sender's fault.

---

## S7. Messages between Partitions (~1.5 min) *[§4.7]*

**S7.1: Endpoints**
- The Mailbox between two Partitions. Its storage belongs to the Kernel, so neither side can corrupt it.
- `send` copies in and never waits; a full box returns an error. `recv` copies out the oldest message or returns `None`. Declared: `capacity`, `payload`, and `ops` per Job (the Analyzer charges each operation).
- Messages are `Plain`: `Copy`, no pointers, every bit pattern valid.

**S7.2: A contract about order**
- The Conversation: the Ping protocol as a sequence chart. Role `a` repeatedly either sends `Req`, gets `Rep` back and loops, or sends `Stop` and ends.
- The projection lens splits it. `a` sees *send Req then receive Rep, or send Stop*; `b` sees the mirror image.
- The checker also proves the protocol can't deadlock, and sizes each channel's buffer.

**S7.3: Typestate**
- Each state becomes a type. Card `S0` has two buttons, `send_req` and `send_stop`; card `S1` has one, `try_recv`.
- Pressing `try_recv` on `S0` is impossible: the button isn't there. A red compile-error ribbon shows what happens if you try.
  - VO: "A task can't send the wrong message at the wrong time. That's a compile error. And the checker has already shown that the right messages at the right times never deadlock."
- A small footnote card: a `chain` adds an end-to-end deadline across Tasks and Endpoints, and `after =` gates one role on another's receive. Same machinery, more roles.

---

## S8. From one declaration to a checked binary (~1.75 min) *[§4.8, §5]*

**S8.1: The Pipeline**
- A lilac `rsk::app!` card becomes four crates and one generated folder:
  - `decl/`: the declaration and nothing else;
  - `part/`: one crate per Partition, holding the Task bodies;
  - `system/`: the safe-state function;
  - `bin/`: no code, it just links the Kernel's entry crate;
  - `gen/` (never edited by hand): `task_model.json`, `link.x`, `memory.x`, the manifests, `summary.txt`, and starter `skeletons/`.
- Why four crates? The linker places each crate into its Partition's room, so each Partition needs its own crate. The declaration is separate because the system and Partition crates both depend on it. The binary is separate because exactly one application can be bound to the Kernel at a time.
- The flow, step by step:
  - The declaration macro validates every Profile rule, and exports one `rsk_system!` manifest plus one `rsk_partition_<name>!` per Partition.
  - Each Partition crate invokes its manifest, which expands to the context types, state cells, Resource proxies, role types and Job wrappers, and then defines one function per Task.
  - `cargo xtask gen` writes `gen/`, and `cargo xtask verify` runs every checker, proof and analysis, writing one evidence item each.

**S8.2: The Gauntlet**
- Bug cards fall through the gates:
  - **compile error:** touching state you didn't declare; keeping a lock's `&mut`; an `async` body;
  - **Profile Lint** (build error naming a PR rule): `static mut`, unbounded `loop`, `unsafe`;
  - **Link Checker:** recursion, an allocator, a floating-point instruction in a Task without `fpu`;
  - **Config Checker:** Ceilings, capacities or the memory map not matching the declaration. It's an independent re-computation;
  - **boot checks:** the wrong chip;
  - **Verus and Kani:** the Kernel's scheduling, locking and timing properties, and its unsafe hardware layer;
  - **the Analyzer:** a missed deadline;
  - **Creusot:** a body that can panic;
  - **the HIL rig:** real latencies and WCETs.
- `cargo xtask verify` lights the middle gates; `cargo xtask hil` lights the last.

**S8.3: Honest limits**
- Caption: *the type system gives you the first three; deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis.*
  - VO: "Rust's types do a lot of the work here, but not all of it, and the project never pretends otherwise."

**S8.4: The words the tools use**
- A vocabulary card, built a row at a time and held long enough to pause on. These are the names that appear in generated files, reports and error messages:
  - **App_Declaration:** the `rsk::app!` block;
  - **Kernel:** the privileged code, the only `unsafe` in a build;
  - **Health_Monitor:** the part of the Kernel that detects overruns, misses, MIT violations and faults, and applies the responses;
  - **Generator** (`rsk-gen`) and **Task_Model** (the JSON the Analyzer reads);
  - **Analyzer**, and the **App_Prover** (Creusot on the Partition crates);
  - **Profile_Lint**, **Link_Checker** and **Config_Checker**;
  - **Flight_Build:** a device build with debug output removed;
  - **HIL rig**;
  - **semihosting:** how an emulated program prints to the host and exits with a status;
  - **safe state** and **operating duration**.

*(Split point if this becomes two videos: see Appendix D.)*

---

## S9. Getting set up (~1.25 min) *[Before you start]*

**S9.1: The toolchain**
- A slate checklist:
  - Rust is pinned to 1.95.0 by `rust-toolchain.toml`;
  - every dependency is vendored, so builds run `--frozen` with no network;
  - `rustup target add thumbv7em-none-eabihf`;
  - `qemu-system-arm` on your PATH (the xPack QEMU 9.2 build or Homebrew's).
- A greyed line: *Verus, Kani and Creusot: only for the full verification job*.

**S9.2: The first run**
- `cargo xtask check` (the static checks, about a minute), then `cargo xtask qemu`.
- What `qemu` does, as a three-box strip:
  - it builds the demo in release mode for the target;
  - it launches `qemu-system-arm -M mps2-an386 -cpu cortex-m4` with semihosting on;
  - the mps2-an386 is QEMU's model of an Arm evaluation board. It has no cycle counter, which is why Budgets aren't enforced there.
- The Terminal fills with the demo's letters, then `RSK-SAFE-STATE`, the counters, and `RSK-OK`. Caption: *each letter is one Job; we'll decode them at the end.*

**S9.3: An application on disk**
- A folder tree grows under `apps/<name>/`. Each folder gets a "you write" note:
  - `decl/`: the `rsk::app!` block only;
  - `system/`: `rsk_system!()` plus the safe-state function;
  - `part/` (one per Partition): the manifest plus the Task bodies;
  - `bin/`: `use rsk_entry as _;` and a 30-line `build.rs`;
  - `gen/`: nothing; the generator writes it.
- Caption: *the smallest real one in the repository is `apps/hil-stimulus/`: one Partition, one Task.*

**S9.4: Two habits**
- Two sticky notes:
  - **After any declaration change, run `cargo xtask gen` and read `gen/summary.txt`.** Most mistakes are visible there before anything runs.
  - **Cheap checks before the forty-minute job:** `check`, `gen --check`, the tests, a QEMU run.

---

## S10. The smallest application (~2.5 min) *[Step 1]*

**S10.1: The shape of a declaration**
- A lilac skeleton of `rsk::app!` draws in: a header line, then any number of `partition`, `protocol`, `endpoint` and `chain` items.
- The units shelf:
  - times: `cycles`, `ticks`, `ns`, `us`, `ms`, `s`, `min`, `h`;
  - sizes: `B`, `KiB`, `MiB`.
- The header fields, one chip each:
  - `target`: `qemu_mps2_an386` or `nrf52840`; it decides clocks, peripheral names, the memory map and interrupt lines;
  - `profile = Ravenscar` (a `Jorvik` variant is reserved);
  - `operating_duration`, `safe_state`, `log_capacity`, and the optional `fp_flush_to_zero`.
- The Partition attributes, one chip each:
  - `level`, `crate`, `code`, `ram`, `stack`;
  - `fault`, `overrun`, `deadline_miss`;
  - `mit_threshold`, `peripherals`.
- Inside a Partition: `resource`, `state`, `signal`, and two shapes of `task`, periodic and sporadic.
- Caption: *every validation error names the rule it breaks, at the exact span*. Example: `[PR-03] a Task declares exactly one Priority`.

**S10.2: The declaration**
- The 10-line `rsk::app!` block for one Partition and one Task, revealed a clause at a time with a margin note per line:
  - target, `operating_duration = 100.ms()`, `safe_state = crate::halt`;
  - Partition `main`: level C, 32 KiB code and RAM, 4 KiB stack, the three responses;
  - `state tick.count: u32 = 0`: per-Task state. It survives between Jobs and needs no lock;
  - `task tick (periodic, period = 10.ms(), deadline = 10.ms(), budget = 1.ms(), priority = 1)`.
- A bare `10` in place of `10.ms()` turns red: *a unit takes no arguments: write `10.ms()`*.
  - VO: "Every number carries its unit. A bare ten that meant milliseconds to you and ticks to the generator is exactly the kind of bug this whole project exists to stop."

**S10.3: The body**
- Six lines of Rust:
  - `tutorial_decl::rsk_partition_main!();`
  - `pub fn tick(mut cx: rsk_ctx::Tick) { cx.count.with(|c| *c = c.saturating_add(1)); rsk::debug(&[b'T']); }`
- The context `cx` holds exactly what the declaration gave this Task, nothing else. `saturating_add` is a habit for later: the prover will ask that nothing overflows.

**S10.4: The safe state checks itself**
- `halt()` reads `TICK_COUNT.peek()`, prints `RSK-SAFE-STATE`, and exits 0 if the count is 10.
- It runs privileged, after every Partition has stopped, which is why it may peek at any state. On a real device with no debugger it would idle forever instead.
- Caption: *count the Jobs, compare with what the schedule predicts*. Every example checks itself this way.

**S10.5: Wiring it in**
- The binary crate: three attributes and `use rsk_entry as _;`. Its `build.rs` adds `../gen` to the linker path and passes `-Tlink.x` and `--nmagic`; copy the one in `apps/hil-stimulus/`.
- Five small edits light up on a mini workspace map:
  - add the four crates to `members`;
  - register them under `[workspace.metadata.rsk.crates]`, with the decl crate marked as the declaration;
  - add a `qemu-mps2` default feature to the system crate and the bin;
  - in the Kernel's entry crate, add an `app-<name>` feature for your system crate. It's the one edit outside `apps/`;
  - point the bin at that feature.
- Caption: *the existing apps show the pattern; expect to adjust a name on the first build.*

**S10.6: Read the summary**
- `cargo xtask gen`, then a lilac `summary.txt` panel:
  - code at `0x00030000`, RAM at `0x20008000`;
  - the Task on vector 36;
  - 10 ms → 250,000 ticks; 1 ms → 25,000 cycles.
- Small hand-arithmetic beside it: 10 ms × 25 MHz = 250,000.

**S10.7: Run it, and pause and try** *(4 s countdown)*
- `cargo xtask qemu --bin tutorial`. The Terminal prints ten `T`s, then `RSK-SAFE-STATE`, and the exit code 0 turns green.
- "Change the period to seven milliseconds. How many `T`s now?" `<gap 4>`.
- Reveal: Releases at 0, 7, …, 98: **fifteen**.
- Two quick follow-ups:
  - With the duration at 95 ms and the period back at 10 ms, the count is ten again.
  - Delete `budget`: the error `requires budget = … (PR-27: the required attributes are declared up front)` points at the Task.

---

## S11. Timing in practice (~2.75 min) *[Steps 2–3]*

**S11.1: What the manifest gives you**
- `gen/partition_main.rs` opens: about seventy lines for the one-Task example. "Read it once, and most of the mystery goes."
- Its modules, as labelled drawers:
  - `rsk_ctx`: one context struct per Task;
  - `rsk_state`: read-only handles to state cells, for the safe state;
  - `rsk_resources`: read-only handles to Resources;
  - `rsk_roles`: one typestate module per Endpoint role;
  - `rsk_target`: the board's clocks and memory map;
  - `rsk_jobs`: the Job wrappers the Kernel calls. Not for you.

**S11.2: What a body can use**
- A short API shelf:
  - `PerTask<T>`, with `get`, `set` and `with`;
  - `rsk::now()`, the time base in ticks; convert with `rsk_target::ms(n)`, never a raw tick count (25 MHz on QEMU, 16 MHz on the nRF52840);
  - `rsk::debug`;
  - `rsk::mmio::read` and `rsk::mmio::write`, inside declared windows only.
- An empty slot labelled *sleep, wait, timers, wall clock*. Periodic behaviour comes from declaring a periodic Task, and nothing else.

**S11.3: Busy for 3 ms, with a visible bound**
- The `'busy: while rsk::now() - start < ms(3) && i < 10_000_000` loop. The second guard glows: every loop needs a bound the lint can see, or it has no WCET.
- When the bound isn't visible in the guard, annotate the function instead: `#[rsk::bounds('scan = 8)]`.
- The Budget Meter: declared 1 ms against 3 ms of work.
  - On QEMU nothing happens.
  - On the board the Job is cut after 1 ms and `count` never increments.
- Raise the Budget to `4.ms()`.

**S11.4: What you can't write**
- A rack of error cards, each a one-liner:
  - `async fn` → doesn't compile;
  - keeping a lock's `&mut` → borrow error;
  - re-locking inside a lock → E0499;
  - `static mut` → `[PR-05]`;
  - `loop {}` with no bound → `[PR-16]`;
  - a function that calls itself → rejected by the Link Checker;
  - a missing `priority` → `[PR-03]`.
- After any change: `cargo xtask gen --check` reports when `gen/` has drifted from the declaration. The verification job enforces it too.

**S11.5: The timing contract**
- Five rows, each pairing an attribute with what the Kernel does when it's broken:
  - `period` / `mit`: a release inside the MIT is deferred; more than `mit_threshold` in a row is a fault of the Partition;
  - `offset`: never broken; it spreads releases out;
  - `deadline`: the `deadline_miss` response;
  - `budget`: the `overrun` response;
  - `priority`: shared priorities are allowed, and the earlier release goes first.
- Caption: *the same numbers feed the analysis: they are the contract between the application and the proof.*
- On the board, every slice of a Job counts against its Budget, including the supervisor calls it makes. That's why the demo's Budgets went up after the first hardware measurements.

**S11.6: Two Tasks collide**
- Timeline: `tick` (P2, every 10 ms) and `slow` (P1, every 25 ms, 3 ms of work).
  - Offset 5 ms: no overlap.
  - Offset 8 ms: `tick`'s Releases at 10 and 60 land inside `slow`'s Jobs. The block splits, and the Terminal shows `s T S`.
- Swap the priorities: the `T` moves after the `S`, 1 ms late, well inside its deadline.
- The hand calculation beside it, labelled *by hand, with the 3 ms of work*: R_tick = 1, R_slow = 3 → 4 → 4.

- Shrink `slow`'s Budget to 2 ms with the loop still at 3 ms. On QEMU the run stays clean; on the board `END_JOB` would cut each Job and `S` would never print.

**S11.7: The event log**
- The safe state walks the Kernel's log (kind, Task, Partition) and decides the exit code. A clean run has exactly two events: kind 10 (operating end) and 18 (safe state).
- A small legend of the kinds you'll meet while experimenting: 1 panic, 2 MemManage, 6 overrun, 7 deadline miss, 9 MIT violation, 16 restart, 17 stop, 19 Job ended.
- Give `slow` a 2 ms deadline: four kind-7 events appear, one per Release.
- Switch `deadline_miss` to `STOP_PARTITION`: one kind 7, then kind 17, and `tick`'s count freezes, because the whole Partition stopped.

**S11.8: Where the Analyzer fits**
- `cargo xtask verify` runs the Analyzer on the generated Task Model, with the rig's measured WCET records or with placeholders. It fails the job if any Task's worst-case response exceeds its deadline.
- Its blocking term comes from Critical Sections, so a low Task holding a Resource too long shows up as a *deadline problem of the high Task*.
- The demo's history, as a tiny before/after: `sensor`'s section was 8 ms, which put `control` exactly at its 10 ms deadline; it's now 5 ms.

---

## S12. Sharing for real (~2.25 min) *[Step 4]*

**S12.1: Declaring Resources**
- The small declaration: Resources `state` and `other`, Signal `tick`, Tasks `alpha` (P7), `beta` (P5) and `gamma` (sporadic, P3).
- The generator computes the Ceilings, and both badges read 7.

**S12.2: `lock` is a closure**
- `cx.state.lock(|s| *s += 1)`. The closure is the Critical Section.
  - The lock is a supervisor call: the Kernel checks the declaration, raises the bar, runs the closure, lowers the bar.
- Re-locking `state` inside its own closure: red E0499, *a borrow error, not a run-time deadlock*. Nested locks on different Resources release in last-in-first-out order, because closures nest that way.

**S12.3: The ceiling at work**
- Two Timelines stacked: *mutex* above, *SRP* below. They use the *ceiling at work* numbers: `beta` holds `state` 9–12 and `mid` arrives at 11.
  - Mutex: `alpha` finishes at 18.
  - SRP: `alpha` finishes at 13.
- A counter in `alpha` reads a flag `in_cs` that `beta` sets during its section; the demo counts these as `blocked_releases`.
- The optional `invariant |v: u32| v@ <= 1` appears briefly, captioned *for the prover, later*.

**S12.4: Signals**
- A Signal is the software release source. `cx.tick.raise()` is a Kernel call that releases `gamma`.
  - It takes effect at once if `gamma` is more urgent than the raiser, or after the raising Job ends if it's less.
- A raise inside `gamma`'s MIT is deferred and `raise` returns `false`, so the raiser knows, and the log gets a kind-9 event. Too many deferrals in a row, and the Partition's fault response fires.
- Two numbered examples, side by side:
  - The demo: `control` raises `tick` every third Job (every 30 ms) against `echo`'s 20 ms MIT, so every raise is accepted.
  - The small example: `alpha` raises every 10 ms against `gamma`'s 5 ms MIT, also all accepted. Raise the MIT to 15 ms and some raises are deferred. *(Narrate counts only once checked: see Appendix A.)*

---

## S13. Interrupts, walls and conversations (~3 min) *[Step 5]*

**S13.1: An interrupt-released Task**
- A Partition lists the peripherals it owns; each becomes an MPU window that only it can reach through `rsk::mmio`.
  - On QEMU: `CMSDK_TIMER0`, `CMSDK_TIMER1`, `CMSDK_DUALTIMER`, `CMSDK_UART0`, `CMSDK_UART1`, `CMSDK_GPIO0`.
  - On the nRF52840: `GPIOTE`, `P0`, `SPIM0`, `TIMER1`, `RTC1`, `PWM0`, `SAADC`, `UARTE0`, among others.
  - The Kernel owns the rest, including its own time-base timer; the summary says which.
- part1 declares `peripherals = [CMSDK_DUALTIMER]` and gets a 4 KiB window at `0x40002000`. `pulse` is bound to the timer's interrupt, with MIT 15 ms.
- The intake sequence, in rust: take the interrupt, timestamp it, mask the line, check the MIT, release `pulse`. The Job writes `TIMER1_INTCLR` to acknowledge it. The line unmasks after the MIT.
- `log` starts the timer in its first Job, at 18 ms per tick: longer than the MIT, so every event is accepted.

**S13.2: A peripheral that fires too often**
- Set the timer to 10 ms. Events now arrive inside the MIT: they're deferred, and the `pulse` count drops. The other lanes keep every deadline.
  - VO: "That's the Kernel protecting the rest of the system from a peripheral that fires too often."
  - *(Narrate qualitatively until the run is checked: see Appendix A.)*

**S13.3: Why is `pulse`'s deadline 15 ms?**
- Its Job takes well under a millisecond, so why such a long deadline? A Timeline answers:
  - `sensor`, at a higher priority, can run with its Critical Section held;
  - `control` lands twice in any 15 ms window.
- Two failed tries, each with its stamp:
  - **2 ms:** the Kernel logged a miss at every Release that coincided with `sensor`'s section;
  - **10 ms:** the Analyzer rejected the Task set.
- The current analysis puts `pulse`'s worst case at about 12.8 ms (placeholder timing), under 15 ✓.
  - VO: "This is response-time analysis doing its job on a real task set: it tells you the deadline you can actually promise."
- A footnote card: on the nRF52840 the same Task is released by a GPIOTE edge on pin P1.01. That's how the rig measures release latency. A cargo feature swaps the source; the declaration doesn't change.

**S13.4: A second Partition, and a stray write**
- A second Partition is just another `partition` block, with its own crate, its own manifest and its own disjoint rooms in the summary. Partitions share nothing; the only way across is an Endpoint.
- A level-B Partition does `rsk::mmio::write(0x4000_2000, 0)`, the timer that part1 owns. Red spark on the Memory Map: kind 2 (MemManage), charged to the writer. part1's counts carry on unaffected.

**S13.5: A plain Endpoint**
- `endpoint telemetry: u32 { ctl => part0.control, sink => part1.log ops = 4 } capacity = 4, payload = 4;`
- Code beside the Mailbox:
  - `control` does a `match` on `send`: `Ok`, `PeerChanged`, or anything else counts as *full*.
  - `log` drains in a loop bounded at four.
- The Mailbox fills with four cards between drains. At capacity 2, two cards bounce back each period stamped *Full*, and `control` isn't delayed at all.
- `PeerChanged`: what a Job sees after the other side restarted, so stale state is never mistaken for fresh messages.
- The validation turnstile: on any channel from a lower level to a higher one, the receiving role names `validate = crate::f`, a total `fn(&T) -> bool`. A rejected message is a fault of the *sender's* Partition. `telemetry`'s `ctl` role declares one even though `control` never reads, because the C-to-A direction exists.

**S13.6: A Protocol in code**
- `protocol Ping { … }` plus `endpoint ping: protocol Ping { a => part0.alpha, b => part0.beta } capacity = 1, payload = 8;`
- The summary prints each role's projection.
- The `a` role's body, highlighted state by state:
  - `cx.ping.take(..)` returns the current state;
  - in `S0`, `send_req` succeeds into `S1`, or fails and hands `S0` back inside the error, so nothing is lost;
  - in `S1`, `try_recv` gives `Rep` back into `S0`, or an error that hands `S1` back, or `PeerChanged`, which starts the conversation over;
  - `cx.ping.store(next)`.
- The `b` role mirrors it. Two misuses fail to compile: using a state twice, and calling a method the state doesn't have. Forgetting `store` is a run-time protocol violation, logged as kind 12.

**S13.7: Starting from a skeleton**
- `cargo xtask gen` also writes `gen/skeletons/ping_a.rs`: an arm for every state, every message, every failure, and a `todo!()` wherever the decision is yours. It compiles as it stands.
- Fill it in: one `send_req(1)`, store the `Rep` into `state`. The `todo!()`s fade one by one, and the `allow` attribute goes with the last. Every error arm stays as generated.
- No build reads `gen/skeletons/`, and `gen` rewrites it on every change. So you edit a copy, and after a protocol change the fresh skeleton shows which states your copy must now cover.
- Footnote: the same machinery, with more roles, gives you:
  - three-party protocols (the demo's `triangle`);
  - `after = <endpoint>` gating: call the gating role first, then the gated one, in the same Job;
  - end-to-end `chain` deadlines.

---

## S14. The whole system (~2.5 min) *[Step 6]*

**S14.1: The demo**
- Everything so far in one application: three Partitions at three levels, seven Tasks, two Resources with invariants, a Signal, a timer-bound sporadic Task, a floating-point Task, an EasyDMA request, one plain and four Protocol Endpoints, and a chain deadline.
- The seven-Task table builds row by row. Caption: *read `apps/p1-demo/decl/src/lib.rs` top to bottom; nearly every number in it was changed at least once after a measurement or an analysis.*
- Priorities run rate-monotonic. `pulse` (MIT 15 ms) sits below `sensor` (20 ms) by a deliberate choice, explained in the declaration's comments.
- Level A gets `RECORD_AND_CONTINUE`; the others get `END_JOB`. Every message from level C upward names a validation function.

**S14.2: The run, decoded**
- The Terminal replays the demo's letters. A legend pins **A** control, **E** echo, **B** sensor, **D** pulse, **F** filter, **C** log, **G** sampler.
- The first letters drop onto the Timeline: at 0 ms `control`, `filter`, `log` and `sampler` run in priority order, then `control` again at 10 ms.
- The counters tick green against their expectations: `control=20`, `blocked_releases=9`, `filter=8`, …, then `RSK-OK`.
  - The run also checks a floating-point state after eight `filter` Jobs, one injected rejected reply and the Partition stop it causes, and two injected protocol violations.
- `cargo xtask qemu --flood`: a variant where *every* reply is invalid. The lower Partition is flooded with rejections and restarts, and `control`'s lane stays green.
  - VO: "That's temporal partitioning made concrete: the trusted task keeps every deadline while its neighbour falls apart."

**S14.3: The Analyzer's verdict**
- A report card for `control`: C = 25,000, B = 212,500 (from `sensor`'s section), overheads 12,200, **R = 249,700 cycles against a deadline of 250,000**.
- A green sliver of slack, 300 cycles (12 µs). Result PASS, utilisation 89%.
- A large amber stamp: **PLACEHOLDER TIMING: NOT EVIDENCE**. Real numbers come from the rig.
  - VO: "Twelve microseconds of slack, on paper. And notice the stamp: these are placeholder timings. The real numbers come from measuring the hardware."
- Caption: the report lives under `target/xtask-verify/evidence/` (`analysis-rta-*`). The tool alone is `cargo run -p rsk-analyzer`, given the Task Model, the build manifest, and measured records or `--placeholders`.

**S14.4: On the hardware**
- The same declaration has a board variant: `decl/src/nrf52840.rs`, selected by the `nrf52840` feature. `gen` writes it to `gen-nrf52840/`, and the bin's `build.rs` picks the directory from the feature.
- The nRF52840-DK rig: two or three boards and a logic analyzer, wired as `hil-rig.toml` records. Five `cargo xtask hil` modes appear as chips, each its own declaration variant with its own `gen-<variant>/`:
  - `--spike-only`: flash, run, read the safe-state report;
  - `--release-timing`: release latency against the stimulus board;
  - `--response`: fault injection;
  - `--isolation`: every forbidden access, checked to fault;
  - `--cycles`: Kernel entry costs, written as timing records.
- The rig writes the WCET and Kernel timing records that the Analyzer reads, under `docs/hil/`.
- The isolation suite gets a beat of its own. Each Partition tries every forbidden access, to every other Partition and to the Kernel, and each one sparks red on the Memory Map.

**S14.5: The verification job**
- `cargo xtask verify`: about forty minutes. A progress bar steps through:
  - static checks, the network sandbox, builds, drift check, tests;
  - Verus, Kani, Creusot;
  - the Analyzer, QEMU.
  - One evidence item per step.
- Before it, the cheap four: `check`, `gen --check`, the tests, a QEMU run. Then one `verify` as confirmation, and never two at once: they share a working tree and a proof session.
- What the App Prover asks of a body. "Panic-free" means no overflow, no out-of-bounds index, no failing `unwrap`, and every loop terminates. Four idioms:
  - `saturating_add`, not `+`;
  - a loop `invariant` and `variant` on every time-base loop, under `#[cfg_attr(creusot, ..)]`;
  - an `ensures` on a lock closure that must keep a Resource invariant;
  - generated helpers like `rsk_target::ms`, which carry contracts. A `const fn` of your own without one returns an unconstrained value.
- Footnote: each Partition-and-configuration pair is one member of `proofs/creusot/Cargo.toml`, proven alone with `cargo creusot -p <member> -- --offline`.

---

## S15. Reference and next steps (~1.5 min) *[Part III]*

**S15.1: The event log**
- A full-screen card the viewer can pause on: kind, name, raised when.
  - 1 panic, 2 MemManage, 6 overrun, 7 deadline miss, 9 MIT violation, 10 operating end, 12 protocol violation;
  - 16 Partition restart, 17 Partition stop, 18 safe state, 19 Job ended, 25 Endpoint full, 26 message rejected.
- The four accessors: `log_len`, `log_kind`, `log_task`, `log_partition`.

**S15.2: When something goes wrong**
- Symptom → cause → fix, as cards that flip one after another (about 2 s each, then the whole grid holds for a pause):
  - `[PR-xx]` at a declaration line → the rule named → read it in `docs/profile.md`; usually one attribute fixes it;
  - `requires priority = …` → a missing attribute → the grammar lists every required one;
  - `write 10.ms()` → a missing unit → add it;
  - `generated files are stale` → the declaration changed → `cargo xtask gen`, and commit `gen/` with it;
  - E0499 on a nested `lock` → re-entering a Resource → read the value out first;
  - the lint rejects a `static` → state outside the declaration → declare `state` or a `resource`;
  - QEMU exits 2 with no report → semihosting is off → run through `cargo xtask qemu`;
  - kind 2 at `mmio::write` → outside your windows → add the peripheral, or check the offset;
  - `rsk-entry binds exactly one Application` → two `app-*` features, or none → one system crate per binary;
  - Creusot fails on `+` or `/` → unbounded arithmetic → `saturating_add`, or divide by something with a contract;
  - the Analyzer FAILs a short Task → blocking or interference → read the B term and the section it names;
  - the board's count is lower than QEMU's → Budget overruns ending Jobs → compare the Budget with the rig's WCET record.

**S15.3: Where to go next**
- In the repository, as a shelf of document spines:
  - `design.md`: the design decisions DD-01 to DD-13 and the comparison with Ada Ravenscar and RTIC;
  - `requirements.md`: every rule cited in an error message, with its rationale, and the full response-time equation;
  - `docs/profile.md`: the restriction table;
  - `docs/verification_plan.md`: the proof strategy and its assumptions;
  - `docs/traceability_matrix.md`: requirement to code to evidence;
  - the demo's commented declaration.
- Background reading, as book and paper cards:
  - Burns & Wellings, *Real-Time Systems and Programming Languages*;
  - Joseph & Pandya (1986) and Audsley et al. (1993) for response-time analysis;
  - Baker (1991) for SRP;
  - Honda, Yoshida & Carbone (2008) for multiparty session types;
  - the Ada Reference Manual §D.13 and the ISO guide to the Ravenscar profile.
- Three ideas for your next experiment:
  - add a `chain` across `telemetry` and watch the Analyzer bound it;
  - move the Resource example's Partition to level B with `END_JOB` and inject a long Job;
  - add a third Partition that joins the first two through the `Triangle` protocol.

---

## S16. Outro (~45 s)
- The Timeline, the Priority Ladder with its Ceiling Bar, and the Memory Map, side by side.
  - VO: "Restrict the program until it has a model. Let the interrupt controller schedule, let the ceiling replace the mutex, and let the MPU and the Budget build the walls. Then generate everything from one declaration, and check it all again, independently."
- A last pause-able card: **the cheap checks**, `cargo xtask check` · `cargo xtask gen --check` · `cargo test -p rsk-gen -p xtask` · `cargo xtask qemu`.
- Final card: title and subtitle.

---

## Appendix A: Facts to confirm before building
**Where the tutorial and the code disagree (the outline follows the code):**
- [x] **The demo's debug letters.** The tutorial says "`C` is `sensor`". The code says **A** control, **E** echo, **B** sensor (`apps/p1-demo/part0/src/lib.rs`), **C** log, **D** pulse (`part1`), **F** filter, **G** sampler (`part2`). S14.2 uses the code's mapping.
- [x] **`sensor`'s Critical Section is 5 ms**, not 6 ms (changed 2026-11-14, per the comments in `apps/p1-demo/decl/src/lib.rs`). Its Budget is 8.5 ms. Don't narrate "8 ms, shortened to 6 ms" as the current state.
- [x] **Profile rules run PR-01 to PR-39** (`docs/profile.md`), not PR-36.
- [ ] **`pulse`'s analysed response.** The tutorial says 11.5 ms. The report of 2026-12-04 says R = 319,200 cycles ≈ 12.8 ms (placeholder timing), and S13.3 quotes the report's figure. Re-read it before rendering.
- [ ] **`pulse`'s deadline history** (2 ms → misses logged, 10 ms → rejected by the Analyzer) is from the tutorial. 10 ms rejected is consistent with today's R ≈ 12.8 ms; the 2 ms history isn't re-checked.
- [x] **The Analyzer numbers in S14.3** come from `target/xtask-verify/evidence/rta-p1-demo/report.txt` (2026-12-04). They are **placeholder timing**: the report says so itself. Re-read them just before rendering, and keep the PLACEHOLDER stamp on screen.

**Experiments in the tutorial that don't work as described:**
- [ ] **The ceiling experiment.** As written, `beta` has offset 0, so `alpha` and `beta` are released *together* at 0, 20 and 40 ms, and `alpha` (P7) simply runs first. No `alpha` Release lands inside `beta`'s section, and `mid` at offset 1 doesn't create the mutex story either. The outline uses `beta` offset **9 ms** and `mid` offset **11 ms** (worked out in Running examples). Run it on QEMU, or at least re-derive it, before narrating the times.
- [ ] **MIT deferral arithmetic.** Two claims don't fit together:
  - "Every second raise is deferred" and "the third consecutive deferral restarts the Partition" can't both hold if deferrals alternate.
  - "A 10 ms timer against a 15 ms MIT halves the count" doesn't match deferral to the MIT boundary, which predicts Releases every 15 ms, or about ⅔ of the events.
  - Check `crates/rsk-logic/src/logic/time.rs` (deferral and threshold counting) or run both cases. S12.4 and S13.2 are narrated qualitatively until then.
- [ ] **Example 3's hand analysis uses the 3 ms of work, but the Analyzer uses the Budget.** `slow`'s Budget is 6 ms, the Analyzer treats every offset as zero, and it adds overheads. Its R_slow would be about 7 ms plus overheads, not 4. On screen, label the calculation *by hand, with the 3 ms of work*.

**Facts that check out:**
- [x] The QEMU run in `target/qemu/logs/p1-demo.log` (2026-12-03) matches the tutorial's letters and counters (`control=20`, `sensor=9`, `log=5`, `blocked_releases=9`, `filter=8`).
- [x] Event kinds match `crates/rsk-logic/src/logic/log.rs`. That file defines more kinds (3–5, 8, 11, 13–15, 20–23, 27) than the cheat-sheet shows; the cheat-sheet keeps the ones a viewer will meet.
- [x] The RTA table and both variations, recomputed by hand. The `telemetry` capacity arithmetic. The Example 1 counts (10, 15, 10).
- [x] The toolchain pin is Rust 1.95.0 with `thumbv7em-none-eabihf` (`rust-toolchain.toml`).
- [x] `cargo xtask qemu --flood` exists (`xtask/src/main.rs`, `xtask/src/qemu.rs`).
- [x] The missing-attribute error reads `… requires \`budget = ...\` (R21.3; PR-27: the required attributes are declared up front)` (`crates/rsk-gen/src/syntax.rs`). On screen, show it trimmed as in S10.7.
- [x] `Jorvik` is a reserved Profile variant (`crates/rsk-gen/src/profile_version.rs`).
- [ ] **Workspace wiring (S10.5)** is the tutorial's description, "from the patterns" of `apps/hil-stimulus/` and `apps/p1-demo/`. It hasn't been tried, since `apps/tutorial/` doesn't exist. Keep it at the level of "five small edits", not exact TOML.
- [x] **Peripheral name lists (S13.1)** match the names in `crates/rsk-gen/src`. The nRF list there is exactly the eight shown, but keep "among others" unless the board file says that is all.
- [x] **The nRF52840 variant of `pulse`**: `binds = GPIOTE`, an edge on P1.01 (`apps/p1-demo/decl/src/nrf52840.rs`).
- [ ] **Example 1's summary numbers.** `apps/tutorial/` doesn't exist in the repo; the tutorial says its wiring was described "from the patterns" of the existing apps.
  - `apps/hil-stimulus/gen/summary.txt` confirms code at `0x00030000`, RAM at `0x20008000` and vector 36, but on the nRF52840 target.
  - Confirm the QEMU-target values before showing a literal summary panel. Or build the example once: its code blocks are compiled by `xtask/tests/tutorial.rs`.
- [ ] **Cycles vs ticks on QEMU.** The report gives T in ticks and C in cycles, and both read as 25 MHz on the mps2-an386 model (10 ms = 250,000; 1 ms = 25,000). Confirm the CPU clock before saying "twelve microseconds".

**History and references:**
- [ ] Ravenscar: the 8th International Real-Time Ada Workshop, Ravenscar, North Yorkshire, 1997.
- [ ] Mars Pathfinder, 1997: priority inversion, resolved by a watchdog reset (and later fixed by enabling priority inheritance).
- [ ] Rate-monotonic optimality (among fixed-priority assignments, D = T, independent Tasks): Liu & Layland, 1973.
- [ ] Response-time analysis: Joseph & Pandya 1986, Audsley et al. 1993. SRP: Baker 1991.
- [ ] Certification levels: DO-178C uses Design Assurance Levels A–E. IEC 62304 uses software safety *classes* A–C; say "classes" if it is named alone.
- [ ] The verify job "about forty minutes on a laptop" is the tutorial's estimate. Re-time it once, or say "the better part of an hour".

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| IronOxide | "iron oxide" |
| `rsk` | "R-S-K" |
| Ravenscar | "RAY-vens-kar" |
| RTIC | "ar-tick" |
| Cortex-M4 | "cortex em four" |
| nRF52840 | "N-R-F fifty-two eight-forty" |
| NVIC | "N-V-I-C" |
| `BASEPRI` | "base-pry" |
| MPU | "M-P-U" |
| MIT | "M-I-T", first time "minimum inter-arrival time" |
| WCET | "worst-case execution time" (spell "W-C-E-T" only on second use) |
| QEMU | "KEE-mew" |
| `xtask` | "ex-task" |
| Verus | "VEER-us" |
| Kani | "KAH-nee" |
| Creusot | "kruh-ZOH" |
| Pearlite | "PURL-ite" |
| DO-178C | "D-O one-seventy-eight C" |
| IEC 62304 | "I-E-C sixty-two three-oh-four" |
| Audsley | "AWDZ-lee" |
| typestate | "type-state" |
| `32.KiB()` | "thirty-two kilobytes" |
| `500.us()` | "five hundred microseconds" |
| `⌈R / T⌉` | "R over T, rounded up" |
| `saturating_add` | "saturating add" |

**Narration rules:**
- Never read code character by character; say what it does.
- Never say "the tutorial", "this document", "Step N", "Section N" or "Part N".
- Say "PR-sixteen" only when an error card showing it is on screen.
- Write numbers as they should be spoken.
- Audio tags stay mild: no `[whispers]`, and add a neutral `[clear, steady voice]` reset after any strong tag.

## Appendix C: Build plan
```
never-late/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (a new kit for this deck: see below)
  narration/main/        # one FNN.txt per frame; {cue} markers, audio tags, <gap 4> for the three pauses
  deck/                  # scenes/fNN.js, lib/player.js, generated index.html (reveal/gsap from cdnjs)
  tools/                 # tts.mjs (with the trailing <gap N> support from Pause and Try), sfx.mjs, build-index.mjs, check-tags.mjs
```
- **Reuse:**
  - the player, `tts.mjs` with `<gap N>` and the `gaps` meta, `A.countdown` and the ring, `build-index.mjs` with cdnjs links, and the SFX set (tick, chime, pop, zap, ding, whoosh, stamp, snip);
  - from *Pause and Try*: the countdown ring and the `A.question`-style pause verb.
- **A new draw kit**, since none of the λ kits fit. Pieces:
  - `timeline()`: lanes, ↑ Releases, ▼ deadlines, Job blocks that can split, ✗ markers, a time axis in ms;
  - `ladder()` with a movable `ceilingBar()`;
  - `window()` for the Growing Window;
  - `meter()` (the Budget battery) and a stamp rack;
  - `memmap()`: rooms, walls, a lit view, a spark;
  - `mailbox()`: slots, bounce, turnstile;
  - `seqchart()` and `stateCards()`;
  - `pipeline()`, `gauntlet()`, `terminal()` with coloured streaming letters, and `summaryPanel()`;
  - `code()`: Rust with light highlighting (keywords, macros in lilac, units in amber, line highlight). It must hold ~12 lines at the usual size.
- **Voice:** Clyde on `eleven_v4` for the final render; `eleven_v3` for test narration.
- **Pacing:** short gaps (player tail `+0.3` s, auto-advance `200` ms, no scene holds, last frame ~1.5 s on the title card).
- **Pause beats (S4.4, S5.4, S10.7):** the narration ends with `<gap 4>`, and the scene runs the countdown ring through it, exactly as in *Pause and Try*.

## Appendix D: Decisions
Still open:
- **Title.** "Never Late" is the working title. Alternatives: "On Time, by Proof", "Deadlines You Can Prove", "Rust That Can't Be Late".
- **One video or two.** At ~31 min this is by far the longest deck yet. S8 is a natural break: *The Ideas* (S0–S8, ~14.5 min) and *Building It* (S9–S16, ~16.5 min). The second would need a 30 s recap of Tasks, ceilings and Partitions at its start.
- **How much Rust to assume.** The outline assumes viewers read closures and `match`. If the audience is newer to Rust, S13.6–S13.7 (the typestate `match`) should show the skeleton only, not the filled version.
- **Depth on the verification tools.** Verus, Kani and Creusot get one card each (S2.4, S8.2, S14.5). A dedicated ~1.5 min section on *how* the Kernel is proven would come from `docs/proofs_and_assumptions.md` and `docs/verification_plan.md`, which this outline doesn't draw on.
- **The hardware.** S14.4 shows the HIL rig as a montage. If real photos or logic-analyzer captures of the rig exist, they'd be worth using; otherwise it stays drawn.
- **Repository paths on screen.** The default is small captions (`apps/p1-demo/decl/src/lib.rs`) for viewers who want to follow along. The alternative is a clean screen with no paths.

## Appendix E: Coverage of the source
Every heading of the tutorial, and where the video covers it. "Light" means the beat gives the idea and skips some detail.

| Source section | Covered in | Depth |
|---|---|---|
| Intro (audience, how to read it) | Production frame (audience) | — |
| §1 The problem: software that must not be late | S0, S1 | full |
| §2 Why ordinary concurrency does not fit | S2.1–S2.2 | full |
| §3 Ravenscar in one page (table, three additions, RTIC, the Profile) | S2.3–S2.4 | full |
| §4.1 Tasks, Jobs and Releases | S3 | full |
| §4.2 Fixed-priority preemptive scheduling (rate-monotonic, NVIC, Kernel level) | S4.1–S4.2 | full |
| §4.3 Response-time analysis (equation, worked example, variations, the Analyzer's additions) | S4.3–S4.5 | full |
| §4.4 Priority inversion and the Stack Resource Policy | S5, S12.3 | full |
| §4.5 Budgets and temporal partitioning (responses, WCET, QEMU, MIT intake) | S6.1–S6.3 | full |
| §4.6 Partitions and spatial partitioning (MPU, stack, power-of-two rooms, DMA, validation) | S6.4–S6.5 | full |
| §4.7 Endpoints and Protocols (plain, session types, projection, typestate, chain, after) | S7 | full; `chain` / `after` light |
| §4.8 What checks what | S8.2–S8.3 | full |
| §5 From one declaration to a running binary (pipeline, vocabulary) | S8.1, S8.4 | full |
| Before you start (toolchain, first run, app layout, two habits) | S9 | full |
| Step 1: grammar, header fields, Partition attributes | S10.1 | light (no full grammar listing) |
| Step 1: Example 1 (decl, Partition crate, system crate, bin) | S10.2–S10.4 | full |
| Step 1: Wiring into the workspace | S10.5 | light (five edits, no TOML) |
| Step 1: Generate and run, Try it | S10.6–S10.7 | full |
| Step 2: generated modules, API, Example 2, what you cannot write | S11.1–S11.4 | full |
| Step 3: timing attributes table | S11.5 | full |
| Step 3: Example 3, event log, Try it | S11.6–S11.7 | full |
| Step 3: Where the Analyzer fits | S11.8 | full |
| Step 4: Example 4, Seeing the ceiling work, invariants | S12.1–S12.3 | full (corrected numbers) |
| Step 4: Signals and sporadic Tasks, Try it | S12.4 | qualitative until checked |
| Step 5: peripherals and interrupt releases, Example 5a | S13.1–S13.3 | full |
| Step 5: A second Partition, Try it | S13.4 | full |
| Step 5: Example 5b, plain Endpoint and validation | S13.5 | full |
| Step 5: Example 5c, Protocol Endpoint | S13.6 | full |
| Step 5: Starting from a skeleton (and `after` skeletons, triangle, chains) | S13.7 | full; `after` / triangle / chain light |
| Step 6: the full demo (table, reading the declaration) | S14.1 | full |
| Step 6: Run it on QEMU (checks, `--flood`) | S14.2 | full |
| Step 6: the Analyzer's report | S14.3 | full (current figures) |
| Step 6: Run it on the nRF52840-DK (variants, `hil` modes, isolation suite) | S14.4 | full |
| Step 6: The verification job | S14.5 | full |
| Step 6: What the App Prover asks of your bodies | S14.5 | full |
| Part III: Event log kinds | S11.7 (common kinds), S15.1 (full card) | full |
| Part III: Common errors and what they mean | S15.2 | full (all twelve rows) |
| Part III: Glossary | Terminology (said on first use), S8.4 vocabulary card | spread through the video |
| Part III: Where to go next (documents, reading, ideas) | S15.3 | full |
| Sources | — | production note only (Appendix A) |
