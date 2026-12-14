# Never Late
### Rust on a Cortex-M4 that can show it meets every deadline: tasks, ceilings, budgets and walls, from one declaration to a checked binary
*An explainer for the IronOxide tutorial (`Kiro-Experimentation/IronOxide/docs/tutorial.md`, dated 2026-11-10), checked against the workspace as of 2026-12-04. Where the two disagree, the outline follows the code (Appendix A). Code, numbers and corrections are the old outline's (the reveal.js deck's outline, replaced by this file).*

A rendered video (Remotion, 1920×1080) of 59 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 59 files `F01.mp3` … `F59.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** Every term it uses is introduced on screen, and it makes no callbacks to other videos. The screen never says "the tutorial", "this document", "Step N", "Section N" or "Part II"; tags like *[§4.3]* and *[Step 3]* in this outline are production notes only. The recorded voice never says them either (Appendix D).
  - Rule numbers (`PR-16`) and requirement numbers (`R29.1`) appear only inside an error message or a report that the screen is showing. Where the voice speaks of the rules as a set ("rules one to thirty-nine", F08), the screen shows a count, *39 rules*, and one example error message (Appendix D).
  - File paths (`apps/p1-demo/decl/src/lib.rs`) may appear as small captions, for viewers who want to follow along in the repository.
- **No people beyond flat icons.** The voice names no person except authors in the reading list (F58), shown as text on book and paper cards. Crew, operators and engineers are never drawn; the space station is shown as hulls, hatches, ports and panels, with no figures in it. The Mars Pathfinder lander (F06) and the rig's boards (F21, F54) are flat icons.
- **Labels.** Anything drawn that is not from the source is labelled on screen: *illustration* for the wheel and controller (F01), the five housings (F03), the lander (F06), the rig drawings (F21, F54), every station drawing that stands for something (modules, hatches, ports, the EVA clock, the umbilicals, the mission patches) and the room sizes in the station plan where the source gives none; *for example* for the Ada features in F07 and the run lengths in F21; *sketch* for the fan of interleavings (F04) and the number line in F15. Appendix A.6 lists them.
- **The voiceover is fixed.** Same 59 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (13.88 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "deadline" (12.40 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S4.3, F14; S5.3, F18; S10.5, F36), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment, as the mechanism itself made visible: a Release grid a late Job can't bend, a response time fed back into its own equation, pending lamps pressing on the underside of the ceiling, a Job's view opening hatch by hatch, a port that takes copies and never waits, a state token swallowed by the method it calls, a bare number laid on two rulers, a slack too thin to see until the camera dives into it. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S5-3 recalls S5-2's bar; S13-2 recalls S13-1's shutter; S13-3 recalls S7-1's port; S14-2 recalls S0-2's letters; S15-1 recalls S11-5's panel; S16-1 recalls S2-1, S4-1, S5-2, S6-3, S3-3, S8-1, S8-2 and S0-2).
  - **The metaphor world of this video is a space station.** Partitions are modules sealed by hatches; the MPU is the set of hatches a crew member may open on a shift; the Kernel's own module is copper and always sealed; an Endpoint is a pass-through port in the Kernel's frame between two modules; an interrupt's MIT is an airlock's cycle time; a Budget is an EVA's consumables clock; the declaration is the mission plan that every station system takes its copy from; a new application berths with umbilicals; the event log is the caution-and-warning panel; the debug output is a downlink; the deadline is the docking window, drawn as the timetable's amber ▼; next experiments are mission patches; the verification job's steps are passes around a globe. Plain timelines, the priority ladder, the response-time arithmetic, code and the memory layout need no metaphor and get none. Nothing is borrowed from the other worlds of the four videos remade alongside this one (a parachute-packing loft, a locksmith's and safe-maker's shop, a crossword setter's desk) or from any earlier video's world (Appendix D lists the taken ones).
  - Nothing repeats the devices of the two Remotion videos on the same system: from *Inside IronOxide*, no Flow boxes with a dot running along each new edge, no sequence-diagram lanes, no lock hatching on the schedule bars, no In / Kept / Out card, no entry train, no flash and RAM layout bars; from *Never Twice*, no time-base dial, no bug card or fence, no calendar of dots, no component map with pins, no tilted 3D memory map with rising walls, no pan along a pipeline, no turnstile, no stacked bar for the response-time sum, no split screen. And none of the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, rows of status chips, x-ray pass, exploded 3D view, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins. Pass and fail marks are the main idea of no slide; one stamp appears, in S14-3, because the voice says "notice the stamp".
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text smaller than 24 px; never more than ~12 lines of Rust on screen at once.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `gridlines` (S3-2, F10): the fixed grid of absolute instants that periodic Releases land on, laid across the timetable: a grid a late Job can't bend;
    - `dropShadow` (S4-1, F12): the Kernel's rung lifted one level above every Task rung, its shadow falling across all seven: nothing a Task declares can mask it;
    - `invert` (S5-1, F16): the small priority ladder flipped for two seconds as H waits for M: priority inversion, shown as an inversion;
    - `irisWipe` (S6-3, F22): a circular hatch irising open on the Job's own modules: the Kernel loading that Partition's view into the MPU;
    - `chromaticAberration` (S13-3, F47): the writer's module splitting into colour fringes as its stray write hits another Partition's wall: the one fault beat;
    - `sphere` (S14-5, F55): the verification job's track wrapped onto a turning globe, each step a pass that downlinks one piece of evidence.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 36:14.3 of recorded speech (2,174.27 s over 59 frames, including the three 4 s pauses), about **36:53** with ~0.65 s per scene for tails and gaps. 17 sections, 59 slides. |
| **Assumed audience** | Programmers who have used threads, mutexes and interrupts at least once, and who can read basic Rust (closures, `match`, traits, `#[derive]`). No real-time, scheduling-theory or formal-methods background. |
| **Thesis** | In hard real-time software a late answer is a wrong answer, and no amount of testing reaches the worst case. The way out is to restrict the program until it has a mathematical model, then prove things about the model. Ravenscar's restrictions are fixed tasks, fixed priorities, one wait point per task and ceiling locks. IronOxide brings this to Rust on the Cortex-M4 and adds what Ravenscar leaves to others: every Partition is walled in memory by the MPU and held to its time Budget by the Kernel, and the whole configuration is generated from one declaration and re-checked by independent tools. |
| **One-line answer** | You write one `rsk::app!` declaration: Partitions, Tasks with a period, deadline, Budget and priority, Resources, and Endpoints. The generator turns it into scheduler tables, a memory map, typed Task contexts and a Task Model. On the chip, the interrupt controller is the scheduler, `BASEPRI` is the lock and the MPU is the wall. `cargo xtask verify` runs the checkers, the proofs and the response-time analysis that show every deadline is met. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Hard real-time:** each piece of work has a deadline, and missing it is a failure, not a slowdown.
- **Task:** a recurring activity with a name, a priority and a body function. *Not a thread.* **Job:** one run of a Task's body, from its first statement to its return. **Release:** the instant a Job becomes eligible to run.
- **Periodic / sporadic:** released by the clock on a fixed grid, or by an event no more often than its **MIT** (minimum inter-arrival time).
- **Deadline:** how long after its Release a Job must be finished. **Budget:** the most execution time one Job may use; at least the body's **WCET** (worst-case execution time, measured on hardware). **Preemption.** **Response time:** Release to finish; the worst case is what the **Analyzer** bounds.
- **Resource / Critical Section:** shared data inside one Partition, and the closure that gets exclusive access to it. **Ceiling / System Ceiling:** the highest priority of any Task that uses a Resource; the highest Ceiling currently held. **SRP:** the Stack Resource Policy.
- **Partition:** the unit of isolation, with its own crate, memory, peripherals, criticality level (A–E) and fault responses. **MPU:** the memory protection unit. **Endpoint:** a bounded, Kernel-owned message channel between Partitions. **Protocol / session type**, **projection**, **typestate**.
- **Kernel:** the privileged code, the only `unsafe` code in a build. **Safe state.** **Profile:** the list of restrictions (39 rules).
- The tools' names, on the vocabulary card (S8-3): App_Declaration, Kernel, Health_Monitor, Generator, Task_Model, Analyzer, App_Prover, Profile_Lint, Link_Checker, Config_Checker, Flight_Build, HIL rig, semihosting, safe state, operating duration.

### Notation on screen
- **Words in Figtree; code, numbers, addresses and units in JetBrains Mono** (ligatures off).
- **Times and sizes always carry their unit** exactly as a declaration writes them (`10.ms()`, `32.KiB()`); in prose, *10 ms*, *32 KiB*. Cycles are written with thousands separators (`249,700`).
- **Code is real Rust from the source**, never pseudocode, and never more than ~12 lines at once; long `match` arms are abridged with `…` where marked.
- **The response-time equation** as `R_i = C_i + Σ ⌈R_i / T_j⌉ · C_j`, Σ over the Tasks above i; iterations as `3 → 4 → 4`.
- **Arrows** in chains as ⇒ (*period ⇒ priority*), never ⟹; halves as 1/2, never ½.

### Spoken forms (as recorded)
- Letter by letter where the script hyphenated them: "M-I-T", "M-P-U", "R-S-K OK" (`RSK-OK`), "N-R-F fifty-two eight-forty" (nRF52840). RTIC was recorded as "R-tick" (F08).
- `BASEPRI` as "the base-priority register"; typestate as "type-state"; `try_recv` as "try-receive"; `send_req` as "send request". Full table in Appendix B.

### Visual language
- **Ground** #16181d; ink #ebe7e0, dim ink #8b919c, hairlines #343a46. Rounded cards, flat shapes, thin outlines.
- **The colour code of the old deck, fixed for the whole video** (each with one role):
  - **rust/copper** #e08a5b: the Kernel: privileged code, its rung above every Task, the intake handler, the Health_Monitor, Kernel-owned storage (the pass-through port), the Kernel's own module;
  - **amber** #ffbf5e: time: Release arrows ↑, deadline flags ▼, Budgets, MIT windows, the countdown ring;
  - **lilac** #b39dff: the declaration and everything generated from it (`rsk::app!`, `gen/`, `summary.txt`, manifests, skeletons);
  - **sky** #6aa9ff, **rose** #ee8fd8, **sand** #cdb98f: the three Partitions of the demo, part0 (level A), part2 (level B) and part1 (level C); a Task's Job blocks take its Partition's hue in a shade of its own;
  - **slate** #9aa3b5: hardware (the chip, the NVIC, the MPU, timers, the HIL rig) and terminal panels;
  - **green** #5fd99a: schedulable, ✓, slack, a passing check;
  - **red** #ff6b6b: a deadline miss, an overrun, a fault, a compile or build error; always with a word or ✗, never colour alone.
- **Code colours:** keywords #8fb4d9, strings and chars #e3c4a8, macros lilac, units amber, the current line on a hairline band.
- **The station world adds one colour, for metaphor only:** **hull** #c9ced6 for module hulls, hatch rims and port frames. The working parts the metaphor stands for keep their role colours: a module's interior is its Partition's hue, the Kernel's module is copper.
- **The ground stays calm.** No drifting particles; the camera moves only where a slide's animation says so; never more than ~3 lines of prose on screen at once.

### Recurring elements
1. **The timetable.** A horizontal axis in milliseconds, one lane per Task, ordered by priority (highest on top). Amber ↑ marks Releases, amber ▼ flags deadlines (the docking window closing), and Job blocks grow in the Task's hue as it runs; a preempted Job splits, with a thin dashed bracket joining its halves. No hatching. Born in S0-1; in S0-2, S3-2, S3-3, S4-1, S4-3, S5-1, S5-3, S5-4, S6-1, S11-2, S11-4, S11-5, S12-2, S12-3, S13-2 and S14-2.
2. **The priority ladder.** Rungs 1–7 with a copper Kernel rung above 7 and a slate NVIC chip at its side; each Task's rung has a pending lamp. The **ceiling bar** is a translucent copper bar that rises to a Resource's Ceiling; rungs at or below it dim. Born in S4-1; in S5-1 (small), S5-2, S5-3, S5-4, S12-1, S14-1 and S16-1.
3. **The station plan.** The memory map drawn as a station: flash and RAM as two rows of modules joined by hatches, each Partition's rooms in its hue, the Kernel's in copper, peripheral windows as portholes in a module's wall. Hatches drawn open or sealed. Born in S6-3; in S6-4, S8-1, S13-1, S13-3 and S16-1.
4. **The downlink.** A slate console panel; the demo's debug letters stream into it, each coloured as its Task (A control, E echo, B sensor sky; D pulse, C log sand; F filter, G sampler rose). Born in S0-2; in S9-1, S10-5, S11-4 and S14-2.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (checked by hand or against the workspace on 2026-12-04)
- **Response-time analysis, three Tasks** (times in ms):

  | Task | Priority | T | C | D | R | slack |
  |---|---|---|---|---|---|---|
  | A | 7 | 10 | 1 | 10 | 1 | 9 |
  | B | 5 | 20 | 3 | 20 | 3 → 4 → 4 | 16 |
  | C | 2 | 40 | 5 | 40 | 5 → 9 → 9 | 31 |

  - C step by step: start at 5. In 5 ms, one A and one B: 5 + 1 + 3 = 9. In 9 ms, still one of each: 9. Stable.
  - Variation, C's work = 12: 12 → 12 + 2·1 + 1·3 = 17 → 17. Fine. (The old outline's second variation, B's work = 9, is not in the recording and is not shown.)
- **Priority inversion and SRP, the textbook scenario.** H (7), M (5), L (2); L locks a Resource it shares with H, so the Ceiling is 7. Mutex: H blocks, M preempts L and runs as long as it likes. SRP: the System Ceiling is 7; neither H nor M is *above* 7, so neither starts; L finishes its section, then H, then M. H is delayed by exactly one Critical Section.
- **The smallest application** (one Partition `main`, level C; one Task `tick`): period 10 ms, deadline 10 ms, Budget 1 ms, priority 1, `operating_duration = 100.ms()`. Releases at 0, 10, …, 90 ms: **ten** `T`s, and the safe state exits 0 if the count is 10. Period 7 ms: 0, 7, …, 98: **15**. Period back at 10 ms with duration 95 ms: **10**. 10 ms → **250,000 ticks** of the 25 MHz time base; 1 ms → **25,000 cycles**. Code at `0x00030000`, RAM at `0x20008000`, each 32 KiB, a 4 KiB stack, the Task on vector 36 (Appendix A.3).
- **Two Tasks collide** (`tick` P2, every 10 ms, Budget 1 ms; `slow` P1, every 25 ms, 3 ms of work): offset 5 ms, `slow` runs 5–8, no `tick` Release inside; offset 8 ms, `slow` runs 8–11 and `tick`'s Release at 10 lands inside: `s T S`. Priorities swapped: `tick` waits, 10 → 11. By hand with 3 ms of work: R_tick = 1, R_slow = 3 → 4 → 4 (labelled *by hand, with the 3 ms of work*). `slow` deadline 2 ms: one deadline miss per Release, four in the run; with `deadline_miss = STOP_PARTITION`, one miss, then a Partition stop.
- **The ceiling at work** (*our numbers*; Appendix A.2): `alpha` P7, every 10 ms; `beta` P5, every 20 ms, offset 9 ms, holds `state` 9–12; `mid` P6, no Resources, offset 11 ms, 5 ms of work. Mutex: `alpha` blocks at 10, `mid` runs 11–16, `beta` finishes 16–17, `alpha` 17–18: response 8 ms. SRP: neither `alpha` nor `mid` may start; `beta` unlocks at 12, `alpha` 12–13, `mid` 13–18: response 3 ms, blocking 2 ms whatever `mid` does.
- **Ceilings in the small Resource example:** `state` used by `alpha` (7) and `beta` (5): Ceiling 7; `other` used by `alpha` alone: Ceiling 7.
- **The Endpoint `telemetry`:** `control` sends every 10 ms; `log` drains every 40 ms, up to four. Four messages pile up between drains: capacity 4 is exactly enough. Capacity 2: two refused sends per 40 ms; the sender is never delayed.
- **The Ping protocol:** global `rec L { choice at a { Req(u32): a→b; Rep(u32): b→a; continue L } or { Stop(): a→b; end } }`; projection onto `a`: `rec L.b!{Req(u32).b?{Rep(u32).L}, Stop().end}`. Payload 8 bytes (a label word plus the `u32`); capacity 1, one message in flight each way.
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

  - The QEMU run (log of 2026-12-03): `AFCGABDAEABFDACAEBFDAABDFAECABDAFGAEBDACABDFAEDABFADCAEBFAA`, then `RSK-SAFE-STATE`, the counters (`control=20`, `sensor=9`, `log=5`, `pulse=9`, `echo=6`, `blocked_releases=9`, `filter=8`, …), then `RSK-OK`. The first letters decode as `control`, `filter`, `log`, `sampler`, all released at 0 ms, in priority order; then `control` again at 10 ms.
- **The Analyzer on the demo** (report of 2026-12-04, **placeholder timing, not evidence**; cycles at 25 MHz): `control`: T = D = 250,000; C = 25,000; B = 212,500 (from `sensor`'s Critical Section on `state`); overheads 12,200 (O 8,400, J 500, intake and housekeeping 3,300). **R = 249,700, slack 300 cycles (12 µs).** Utilisation 89%. PASS. `pulse`: R ≈ 319,200 cycles ≈ 12.8 ms, under its 15 ms deadline.

### Pause beats (4 s countdown ring each)
1. **S4.3, R for C** (F14, gap 11.73–15.73 s). *C has five milliseconds of work, a period of forty, and both A and B above it. What's its worst-case response time?* *(Start at 5. In 5 ms one A and one B can land: 5 + 1 + 3 = 9. In 9, still one of each. So 9, with 31 ms to spare, and all three tasks are schedulable. With 12 ms of work, the answer is 17.)*
2. **S5.3, who runs next?** (F18, gap 11.55–15.54 s). *L is holding the Resource it shares with H, so the bar is at 7. H is released, then M. Who runs next?* *(Neither. 7 isn't above 7, and 5 isn't either. L finishes its Critical Section, the bar drops, H runs, then M. H waited for exactly one Critical Section, and M couldn't make that any worse.)*
3. **S10.5, period seven** (F36, gap 22.05–26.04 s). *Change the period to seven milliseconds. How many T's now?* *(Releases at 0, 7, 14, … 98: fifteen. At the old period with a 95 ms run, ten again.)*

---


## S0. Cold open (~0.6 min)

**S0.1: Late is wrong**
- A brake controller checks the wheel every 10 ms, and each time it answers in time.
- One answer is right but 30 ms late: by then the wheel has already locked.
- In this kind of software, late is the same as wrong.

*Voiceover (recorded, F01, 16.96 s; cues rel 3.96 · late 7.64 · cap 13.36):*
> A brake controller checks the wheel every ten milliseconds. {rel} Each time, it has a moment to answer, and it does. {late} But if one answer is right, and thirty milliseconds late, the wheel has already locked. {cap} In this kind of software, late is the same as wrong.

*Animation, slide S0-1 · Late is wrong*
- On "brake" (0.20 s) a slate controller box sets at the left, wired to a wheel at the right (*illustration*); on "wheel" (1.44 s) the wheel starts turning. On "every" (1.84 s) the timetable (recurring 1) draws below them: one lane, a 0–60 ms axis, amber ↑ at 0, 10, 20 ms.
- rel (3.96 s): on "moment" (5.20 s) a short green answer block grows after each ↑, with an amber ▼ 10 ms after it; on "answer," (5.60 s) a small token runs from each block along the wire to the wheel, and by "does." (6.72 s) three have arrived and the wheel turns on.
- **The device: the answer that arrives after the wheel has stopped.** late (7.64 s): on "right," (8.84 s) the next block lights with a small *correct value* tag; on "thirty" (9.52 s) its token sets off late, sliding 30 ms along the axis past its ▼, which turns red with ✗ *missed*. On "locked." (12.60 s) the wheel stops dead and a red skid streak draws under it; the token reaches the wheel only then, and bounces off.
- cap (13.36 s): on "late" (14.96 s) a caption writes across the lower third, *late*; on "same" (15.84 s) an *=* sets after it; on "wrong." (16.24 s) *wrong* in red. Nothing moves after.

**S0.2: The promise**
- Seven tasks run on one small chip: each letter is one task finishing its work, in three walled-off partitions.
- Before it ever runs, arithmetic shows that every deadline holds; while it runs, the hardware holds every wall.
- Title card: **Never Late**.

*Voiceover (recorded, F02, 21.20 s; cues lanes 3.88 · title 17.60):*
> This is seven tasks running on one small chip. {lanes} Each letter is one task finishing its work, in three walled-off partitions. Before it ever runs, arithmetic shows that every deadline holds. While it runs, the hardware holds every wall. {title} This is how to build software that can show it is never late.

*Animation, slide S0-2 · The promise*
- On "seven" (0.48 s) the downlink (recurring 4) opens at the left and the recorded run streams into it, each letter in its Task's colour: `AFCGABDAEABFDAC…` (the QEMU log of 2026-12-03).
- **The device: letters lifting out of the downlink into three sealed modules.** lanes (3.88 s): on "letter" (4.08 s) the letters lift off the console one by one and land as small blocks on seven timetable lanes; on "three" (7.04 s) three module hulls draw round the lanes, sky round `control`, `echo` and `sensor`, rose round `filter` and `sampler`, sand round `pulse` and `log` (*illustration*), and on "partitions." (7.96 s) their hatches swing shut.
- On "arithmetic" (10.72 s) a short green sum writes beside each lane, and on "holds." (12.96 s) each ends in a small ✓. On "hardware" (15.20 s) a slate clamp locks each hatch rim, and on "wall." (16.56 s) the hulls thicken by one line.
- title (17.60 s): on "build" (18.36 s) the modules draw back and shrink into the distance as the title **Never Late** sets; on "never" (20.48 s) an amber ▼ settles under *Late*.

---

## S1. Software that must not be late (~1.5 min) *[§1]*

**S1.1: The chip**
- A microcontroller is a whole small computer on one chip: a core, flash for the program, some RAM, and peripherals such as timers, serial ports and pins.
- The Cortex-M4: tens of megahertz, no cache, no operating system, a few hundred kilobytes of memory.
- Chips like this sit inside pacemakers, insulin pumps, brakes, aircraft actuators and railway signals.

*Voiceover (recorded, F03, 25.92 s; cues m4 11.20 · where 19.00):*
> A microcontroller is a whole small computer on one chip: a core, flash for the program, some RAM, and peripherals like timers, serial ports and pins. {m4} The Cortex-M4 runs at tens of megahertz, with no cache, no operating system, and a few hundred kilobytes of memory. {where} Chips like this sit inside pacemakers, insulin pumps, brakes, aircraft actuators and railway signals.

*Animation, slide S1-1 · The chip*
- On "microcontroller" (0.16 s) a slate chip draws centre-left, square with pins on four sides. Its blocks light as they are named: *core* on "core," (4.32 s), *flash* on "flash" (4.88 s), *RAM* on "RAM," (6.48 s), and on "peripherals" (7.44 s) a peripheral band whose parts light on "timers," (8.52 s), "serial" (9.28 s) and "pins." (10.32 s).
- m4 (11.20 s): on "Cortex-M4" (11.44 s) a slate tag *Cortex-M4* clips to the chip; four spec lines write beside it, *tens of MHz* on "megahertz," (13.44 s), *no cache* on "cache," (14.76 s), *no operating system* on "system," (15.92 s), *a few hundred KB* on "kilobytes" (17.36 s).
- **The device: one chip dropped into five housings.** where (19.00 s): the chip shrinks to a token; five housing outlines set in a row across the lower half (*illustration*). The token drops into each as it is named and the housing lights: on "pacemakers," (20.40 s), "insulin" (21.36 s), "brakes," (22.48 s), "aircraft" (23.32 s) and "railway" (24.84 s). Nothing moves after.

**S1.2: Two ways to fail, and why testing is not enough**
- Two ways to fail: a wrong value, or the right value too late. Hard real-time: every piece of work has a deadline, and missing it is a failure.
- A timing bug can hide in one interleaving out of billions; a week of tests lights up only a sliver of them.
- So safety standards for aircraft (DO-178C) and medical devices (IEC 62304) ask for an argument that the worst case meets every deadline.

*Voiceover (recorded, F04, 31.60 s; cues hard 7.04 · fan 12.88 · std 22.56):*
> A program like this can fail in two ways: a wrong value, or the right value too late. {hard} Hard real-time means every piece of work has a deadline, and missing it is a failure. {fan} And you can't test your way to confidence. A timing bug can hide in one interleaving out of billions, and a week of tests lights up only a sliver of them. {std} So the safety standards for aircraft and medical devices don't ask for more testing. They ask for an argument that the worst case meets every deadline.

*Animation, slide S1-2 · Two ways to fail*
- On "wrong" (3.40 s) a red card sets at the left, *wrong value*; on "right" (5.04 s) a second card beside it, *right value*, and on "late." (6.08 s) it slides on past an amber ▼, *too late*.
- hard (7.04 s): on "real-time" (7.36 s) a header writes over the second card, *hard real-time*; on "deadline," (10.04 s) a small ▼ hangs under every piece of work in a row of blocks; on "failure." (12.00 s) the line *missing it is a failure*.
- **The device: a fan of interleavings with only a sliver lit.** fan (12.88 s): the cards slide up. On "interleaving" (17.20 s) a fan of hairlines opens from one point across the lower half (*sketch*), and on "billions," (18.32 s) it thickens into a near-solid wedge. On "week" (19.36 s) a slate lamp, *a week of tests*, lights a narrow sliver of it; on "sliver" (21.28 s) one hairline far outside the sliver turns red, *the bug*.
- std (22.56 s): two slate tags set above the fan, *DO-178C · aircraft* on "aircraft" (23.84 s) and *IEC 62304 · medical devices* on "medical" (24.80 s). On "argument" (28.60 s) a frame draws round the whole fan, *an argument that…*, and on "worst" (29.28 s) it closes over the red hairline too, *…the worst case meets every deadline*.

**S1.3: One chip, mixed importance**
- One chip often carries work of very different importance: the brake logic and a diagnostic logger. The more important the work, the more it costs to assure.
- The logger may have bugs, but it must not be able to hurt the brakes, in memory or in time: robust partitioning, spatial and temporal.
- IronOxide: a kernel, a set of code generators and a verification toolchain, for this kind of software, in Rust, on the Cortex-M4.

*Voiceover (recorded, F05, 31.28 s; cues rp 10.72 · io 20.96):*
> One chip often carries work of very different importance: the brake logic, and a diagnostic logger. The more important the work, the more it costs to assure. {rp} The logger may have bugs, but it must not be able to hurt the brakes, in memory or in time. That's robust partitioning: spatial, and temporal. {io} IronOxide is a kernel, a set of code generators and a verification toolchain for writing exactly this kind of software, in Rust, on the Cortex-M4.

*Animation, slide S1-3 · One chip, mixed importance*
- **The device: hull thickness for importance.** On "chip" (0.32 s) a large chip outline; on "brake" (4.00 s) a sky module docks inside it, *brake logic · level A*; on "logger." (6.08 s) a sand module beside it, *diagnostic logger · level E* (*illustration*). On "important" (7.44 s) the brake module's hull thickens layer by layer while the logger's stays thin; on "assure." (9.72 s) a scale under them, *A … E*, and the line *more important ⇒ more to assure*.
- rp (10.72 s): on "bugs," (11.60 s) a small red bug mark appears inside the logger. On "memory" (14.72 s) the wall between the two modules lights, *memory*; on "time." (15.68 s) a two-lane timetable strip sets below, and the logger's block is clipped where its time ends, *time*.
- On "spatial," (18.64 s) the wall's tag reads *spatial*, and on "temporal." (19.84 s) the strip's tag reads *temporal*, both under one heading, *robust partitioning*.
- io (20.96 s): the modules slide left; on "IronOxide" (20.96 s) a copper title sets; three chips under it, *a kernel* on "kernel," (22.08 s), *code generators* on "generators" (23.68 s), *a verification toolchain* on "toolchain" (25.28 s); on "Rust," (29.04 s) the line *Rust · Cortex-M4 · crate prefix `rsk`*.

---

## S2. Why threads don't fit, and Ravenscar (~1.9 min) *[§2, §3]*

**S2.1: Four questions with no answer**
- Ordinary threads and mutexes are convenient, and almost impossible to analyse: how long can an urgent thread wait for a lock? Can two threads deadlock? How big will a queue get? How many threads will there be?
- On Mars Pathfinder, in 1997, the first question stalled the lander until a watchdog reset it.
- The real-time community's answer was a smaller language: restrict programs until they have a mathematical model, then prove things about the model.

*Voiceover (recorded, F06, 33.12 s; cues q1 5.60 · q2 10.64 · mars 14.56 · ans 21.88):*
> Ordinary threads and mutexes are convenient, and almost impossible to analyse. {q1} How long can an urgent thread wait for a lock? Can two threads deadlock? {q2} How big will a queue get? How many threads will there be? {mars} On Mars Pathfinder, in 1997, the first question stalled the lander, until a watchdog reset it. {ans} The real-time community's answer wasn't a cleverer scheduler. It was a smaller language: restrict programs until they have a mathematical model, then prove things about the model.

*Animation, slide S2-1 · Four questions with no answer*
- On "threads" (0.64 s) four slate strands snake across the frame and cross; on "mutexes" (1.12 s) small knots form where they cross; on "impossible" (3.64 s) the tangle pulls tighter.
- **The device: a tangle no question can untie, trimmed until a model fits.** q1 (5.60 s): question tags pin onto the tangle one by one, each left with an open *?*: on "wait" (7.28 s) *how long can an urgent thread wait for a lock?*, on "deadlock?" (9.60 s) *can two threads deadlock?*; q2 (10.64 s): on "queue" (11.44 s) *how big will a queue get?*, on "threads" (12.88 s) *how many threads will there be?*
- mars (14.56 s): on "Mars" (14.76 s) a flat lander icon sets at the right, *Mars Pathfinder, 1997* (*illustration*); on "first" (17.80 s) the first tag detaches from the tangle and lands on it; on "stalled" (18.56 s) the lander greys; on "watchdog" (20.16 s) a small slate watchdog mark beside it lights, and on "reset" (20.84 s) the lander comes back.
- ans (21.88 s): on "smaller" (26.08 s) the tangle is trimmed: its loose ends cut away until four straight lanes remain; on "model," (30.16 s) a lilac card clips to the lanes, *a mathematical model*; on "prove" (31.36 s) a thin green line joins the card to the line *prove things about the model*.

**S2.2: Ravenscar**
- 1997: a workshop in the Yorkshire village of Ravenscar defined a subset of Ada's concurrency features that fits such a model. Each restriction removes a feature that would break the analysis, and buys a guarantee.
- Tasks declared once, never created at run time, each with one fixed priority; one wait point per task; shared data only under ceiling locks, and nobody waits inside a lock; delays to absolute instants, queues of one item, no dynamic memory.
- It became the standard profile for high-integrity Ada: satellites, avionics, railways.

*Voiceover (recorded, F07, 40.08 s; cues r1 14.32 · r2 20.24 · r3 23.20 · r4 28.16 · use 34.16):*
> In 1997, a workshop in the Yorkshire village of Ravenscar defined a subset of Ada's concurrency features that fits such a model. Each restriction removes a feature that would break the analysis, and buys a guarantee. {r1} Tasks are declared once, never created at run time, each with one fixed priority. {r2} Each task has exactly one wait point. {r3} Shared data lives only under ceiling locks, and nobody waits inside a lock. {r4} Delays go to absolute instants, queues hold one item, and there's no dynamic memory. {use} It became the standard profile for high-integrity Ada, in satellites, avionics and railways.

*Animation, slide S2-2 · Ravenscar*
- On "1997," (0.08 s) a slate tag, *Ravenscar, North Yorkshire, 1997*; on "Ada's" (5.60 s) a long band of feature tiles sets across the upper half, *Ada concurrency* (*for example*: tasks created at run time, changing priorities, many wait points, waiting inside a lock, relative delays, long queues, the heap).
- **The device: a feature lifted out of the band, a guarantee dropped into its gap.** On "removes" (9.88 s) a first tile rises out of the band and fades; on "buys" (12.56 s) a green tile drops into the gap it left. r1 (14.32 s): on "created" (16.40 s) *tasks created at run time* lifts out and *a finite set to analyse* drops in; on "fixed" (18.88 s) *changing priorities* ⇒ *a fixed schedule*.
- r2 (20.24 s): on "one" (21.76 s) *many wait points* ⇒ *one execution time per run*. r3 (23.20 s): on "ceiling" (24.96 s) *unrestricted locks* ⇒ *bounded blocking, no deadlock*; on "nobody" (26.08 s) *waiting inside a lock* ⇒ the same green tile widens over both gaps.
- r4 (28.16 s): on "absolute" (29.04 s) *relative delays* ⇒ *no drift*; on "queues" (30.48 s) *long queues* ⇒ *one item*; on "dynamic" (32.72 s) *the heap* ⇒ *memory known at build time*. The band is now all green.
- use (34.16 s): on "high-integrity" (36.00 s) the band's label changes to *Ravenscar profile*; three small tags hang under it, on "satellites," (37.60 s), "avionics" (38.40 s) and "railways." (39.36 s).

**S2.3: What IronOxide adds**
- IronOxide carries Ravenscar to Rust, and adds three things: spatial partitioning (every task unprivileged, behind the MPU), temporal partitioning (budgets and arrival rates enforced by the kernel), and configuration generated from one declaration, re-checked by independent tools, with the kernel and the analysis proven.
- Its closest relative is RTIC: the same interrupt-controller trick, but every task runs with full privilege.
- The restrictions are called the Profile, 39 rules, and their numbers turn up in error messages.

*Voiceover (recorded, F08, 38.96 s; cues temp 10.80 · gen 15.92 · rtic 24.80 · prof 32.48):*
> IronOxide carries Ravenscar to Rust, and adds three things. Spatial partitioning: every task runs unprivileged, behind the memory protection unit. {temp} Temporal partitioning: the kernel enforces time budgets and arrival rates. {gen} And configuration generated from one declaration, then re-checked by independent tools, with the kernel and the analysis proven correct. {rtic} Its closest relative is R-tick, which uses the same interrupt-controller trick, but runs every task with full privilege. {prof} The restrictions are called the Profile, rules one to thirty-nine, and you'll meet their numbers in error messages.

*Animation, slide S2-3 · What IronOxide adds*
- **The device: three modules docking onto the Ravenscar core.** On "Ravenscar" (1.28 s) a slate core module sets centre, *Ravenscar*; on "Rust," (2.08 s) a copper rim draws round it, *in Rust*; on "three" (3.20 s) three empty docking ports glow on its sides (*illustration*).
- On "Spatial" (4.56 s) the first module docks, *spatial partitioning*; on "unprivileged," (7.44 s) its interior shows small Job tokens each behind its own shut hatch, *unprivileged, behind the MPU*. temp (10.80 s): the second docks, *temporal partitioning*, with a short amber timetable strip inside; *budgets* on "budgets" (13.84 s), *arrival rates* on "arrival" (14.56 s).
- gen (15.92 s): the third docks, lilac, *one declaration ⇒ generated configuration*; on "independent" (20.16 s) two slate checker tags clip to it, *re-checked independently*; on "proven" (23.28 s) a green line, *kernel and analysis proven*.
- rtic (24.80 s): on "R-tick," (26.24 s) a smaller twin station slides in at the right, *closest relative: RTIC*; on "interrupt-controller" (28.08 s) one slate NVIC chip links both stations; on "privilege." (31.36 s) every hatch on the twin stands open, *full privilege*.
- prof (32.48 s): on "Profile," (33.84 s) a lilac tag under the core, *the Profile*; on "thirty-nine," (35.60 s) a counter beside it reaches *39 rules*; on "error" (37.96 s) one compiler line types out beneath: `error: [PR-03] a Task declares exactly one Priority`.

---

## S3. Tasks, Jobs and Releases (~1.5 min) *[§4.1]*

**S3.1: A Task is not a thread**
- A Task is a recurring activity (read the sensor, update the output) with a name, a priority and a body function.
- It is not a thread: no stack between runs, and no loop you write.
- A Job is one run of the body, from its first statement to its return. It can't pause or sleep in the middle; its only wait point is the return.

*Voiceover (recorded, F09, 23.84 s; cues job 14.08 · wait 19.12):*
> A Task is a recurring activity: read the sensor, update the output. It has a name, a priority and a body function. It is not a thread: no stack between runs, and no loop you write. {job} A Job is one run of the body, from its first statement to its return. {wait} It can't pause or sleep in the middle. Its only wait point is the return.

*Animation, slide S3-1 · A Task is not a thread*
- On "recurring" (1.04 s) a Task card sets at the left; on "sensor," (3.12 s) its activity line writes, *read the sensor, update the output*; its three fields fill on "name," (5.84 s), "priority" (6.64 s) and "body" (7.68 s): `sensor` · `5` · `fn sensor(cx)` (*for example*).
- **The device: a thread's endless loop cut into Jobs.** On "thread:" (9.68 s) a slate thread draws at the right: a looping arrow with a stack column hanging from it; on "stack" (10.72 s) the column empties and fades; on "loop" (12.40 s) the loop arrow is cut at three points and its pieces lay themselves flat along a timetable lane as separate blocks.
- job (14.08 s): on "Job" (14.64 s) one block lights in its Task's hue, *a Job*; a bracket marks its left end on "first" (17.04 s), *first statement*, and its right end on "return." (18.48 s), *return*.
- wait (19.12 s): on "pause" (19.92 s) a small pause mark tries to sit in the middle of the block and slides off greyed; on "sleep" (20.48 s) a sleep mark does the same; on "return." (23.52 s) the right end glows amber, *the only wait point*.

**S3.2: Where Releases come from**
- A periodic Task is released by the clock on a fixed grid of absolute instants. If one Job runs late, the next Release still lands on its grid point: the schedule never drifts.
- A sporadic Task is released by an event (a timer, a pin edge, a signal from another Task); the declaration promises a minimum inter-arrival time, the MIT.
- An event that comes too soon is deferred to the end of that window: the kernel enforces the promise.

*Voiceover (recorded, F10, 33.60 s; cues late 8.16 · spor 14.80 · defer 27.12):*
> Where do Releases come from? A periodic Task is released by the clock, on a fixed grid of absolute instants. {late} If one Job runs late, the next Release still lands on its grid point, so the schedule never drifts. {spor} A sporadic Task is released by an event: a timer, a pin edge, or a signal from another Task. The declaration promises a minimum inter-arrival time, the M-I-T. {defer} An event that comes too soon is deferred to the end of that window. The kernel enforces the promise.

*Animation, slide S3-2 · Where Releases come from*
- **The device: the Release grid laid by `gridlines`, which a late Job can't bend.** On "periodic" (2.56 s) a timetable lane draws; on "clock," (4.56 s) `gridlines` paints a fine amber grid across the lane for about 2 s, then settles into plain amber hairlines; on "absolute" (6.60 s) an ↑ lands on every hairline, *absolute instants*.
- late (8.16 s): on "late," (9.12 s) one Job block grows past its usual length into the next window; on "next" (9.92 s) the next ↑ still lands on its hairline. On "drifts." (13.44 s) a faint ghost ↑, measured from the late Job's end instead, sets a little to the right and is struck out, *no drift*.
- spor (14.80 s): a second lane below, with no grid; events drop onto it at uneven spacing as they are named, a timer mark on "timer," (17.84 s), a pin-edge mark on "pin" (18.64 s), a signal mark on "signal" (19.68 s), each becoming an ↑. On "minimum" (23.44 s) an amber bracket of fixed width trails every ↑, *MIT*.
- defer (27.12 s): on "soon" (28.32 s) a new event lands inside a bracket; on "deferred" (29.16 s) its ↑ slides right to the bracket's end; on "promise." (32.88 s) the bracket's outline turns copper, *enforced by the kernel*.

**S3.3: Three more numbers**
- Say a task runs every 10 ms with 3 ms of work each time. It carries three more numbers.
- A deadline: how long after its Release the Job must be finished; at most the period, so only one Job of a task is ever in flight. A budget: the most execution time one Job may use; it must cover the body's worst-case execution time, measured on the real hardware.
- A priority from 1 to 7, 7 the most urgent, fixed at build time.

*Voiceover (recorded, F11, 32.56 s; cues dl 7.92 · bud 17.44 · prio 26.88):*
> Say a task runs every ten milliseconds, with three milliseconds of work each time. It carries three more numbers. {dl} A deadline: how long after its Release the Job must be finished. It's at most the period, so only one Job of a task is ever in flight. {bud} A budget: the most execution time one Job may use. It has to cover the body's worst-case execution time, measured on the real hardware. {prio} And a priority, from one to seven, seven the most urgent, fixed when you build.

*Animation, slide S3-3 · Three more numbers*
- On "ten" (1.52 s) a timetable lane with ↑ every 10 ms; on "three" (3.12 s) a 3 ms Job block grows in each window.
- **The device: one Job taking on three tags.** dl (7.92 s): the camera pushes in on one window. On "deadline:" (8.08 s) an amber ▼ sets 10 ms after the ↑ with a bracket between them, *deadline*; on "period," (13.44 s) the ▼ is shown sitting exactly on the next ↑; on "flight." (16.56 s) a ghost second Job tries to start before the ▼ and stays faint, *one Job in flight*.
- bud (17.44 s): on "budget:" (17.76 s) an amber sleeve slides over the Job block, *budget*; on "worst-case" (22.96 s) a slate bar, *measured WCET*, sets inside the sleeve; on "hardware." (25.96 s) the sleeve settles just longer than the slate bar, *covers it*.
- prio (26.88 s): on "priority," (27.28 s) a number slot 1–7 sets at the lane's left end; on "seven," (29.68 s) the 7 lights, *most urgent*; on "build." (32.12 s) a small lilac pin locks the slot, *fixed at build time*.

---

## S4. Scheduling, and the arithmetic of "on time" (~2.4 min) *[§4.2, §4.3]*

**S4.1: Preemption, done by the hardware**
- The rule is one sentence: always run the most urgent released Job, and if a more urgent one arrives, suspend the current one at once.
- A good default is rate-monotonic: the shorter the period, the higher the priority.
- On a Cortex-M4 the interrupt controller already runs the most urgent thing first: every task gets its own interrupt, releasing a task lights its pending bit, and the kernel sits one level above them all, where nothing a task declares can mask it.

*Voiceover (recorded, F12, 34.72 s; cues rm 9.60 · nvic 15.08 · kern 29.84):*
> The scheduling rule is one sentence: always run the most urgent released Job, and if a more urgent one arrives, suspend the current one at once. {rm} A good default is rate-monotonic: the shorter the period, the higher the priority. {nvic} And on a Cortex-M4, the scheduler isn't a loop in software. The interrupt controller already runs the most urgent thing first. IronOxide gives every task its own interrupt, and releasing a task just lights its pending bit. {kern} The kernel sits one level above them all, where nothing a task declares can mask it.

*Animation, slide S4-1 · Preemption, done by the hardware*
- On "rule" (0.72 s) the sentence writes across the top; on "suspend" (7.28 s) a two-lane timetable below: a low Job is running when a high ↑ lands, and on "once." (8.56 s) the low block splits at that instant, its halves joined by a thin dashed bracket around the high Job.
- rm (9.60 s): on "rate-monotonic:" (10.64 s) three lanes with periods 10, 20 and 40 ms shuffle so that the shortest is on top; on "higher" (13.52 s) priorities 7, 5, 2 slide onto them, *period ⇒ priority*.
- **The device: the ladder's pending lamps, and a Kernel rung whose shadow falls on every rung below.** nvic (15.08 s): on "scheduler" (16.88 s) a small software-loop icon is struck out; on "interrupt" (19.64 s) the priority ladder (recurring 2) builds rungs 1–7 with the slate NVIC chip at its side; on "own" (25.52 s) each Task's lane draws a thin line to its rung; on "pending" (28.64 s) one rung's lamp lights and the NVIC presses it, and its Task starts.
- kern (29.84 s): on "kernel" (30.08 s) a copper rung sets above rung 7; on "above" (31.20 s) `dropShadow` lifts it: its shadow falls across all seven Task rungs for about 2.5 s. On "mask" (34.16 s) a lilac mask bar rising from below stops under the copper rung, *can't mask the kernel*.

**S4.2: Response-time analysis**
- A task's worst-case response time is its own work, plus the work of every higher-priority Job that can land while it is still waiting: `R_i = C_i + Σ ⌈R_i / T_j⌉ · C_j`.
- R appears on both sides: start at the task's own work and repeat until the answer stops changing.
- Three tasks: A (priority 7, T 10, C 1), B (5, 20, 3), C (2, 40, 5). R_A = 1. R_B: 3, one A lands, 4; in 4 still one A: 4, well inside its deadline of 20.

*Voiceover (recorded, F13, 39.76 s; cues read 13.76 · three 20.64 · b 26.80):*
> Now, the arithmetic that answers: will every deadline be met? A task's worst-case response time is its own work, plus the work of every higher-priority Job that can land while it's still waiting. {read} R appears on both sides, so start at its own work, and repeat until the answer stops changing. {three} Take three tasks. A has nothing above it, so its response time is one millisecond. {b} B starts at three. In three milliseconds, one A can land, so four. In four, it's still just one A, so B's response time is four, well inside its deadline of twenty.

*Animation, slide S4-2 · Response-time analysis*
- On "arithmetic" (0.88 s) a heading writes, and on "met?" (4.08 s) it reads *will every deadline be met?* The equation builds term by term: `R_i = C_i` on "own" (7.84 s); `+ Σ ⌈R_i / T_j⌉ · C_j` on "plus" (8.76 s); the Σ's range, *over the tasks above i*, on "higher-priority" (9.92 s).
- **The device: R fed back into its own equation.** read (13.76 s): on "both" (14.64 s) both R's light amber; on "repeat" (17.68 s) an arrow loops from the left-hand R round into the right-hand side; on "stops" (18.88 s) a small tag on the loop, *until it stops changing*.
- three (20.64 s): on "three" (20.88 s) the three-task table sets at the right (priority, T, C; R and D columns empty); on "one" (25.28 s) A's R cell fills, *1*.
- b (26.80 s): on "three." (27.76 s) B's 3 enters the loop; a 3 ms strip opens under it, and on "land," (31.00 s) one A block drops into the strip; on "four." (32.00 s) the loop puts out *4* and carries it round; on "four," (33.12 s) the strip widens to 4 ms and still holds one A; on "four," (36.96 s) the output equals the input and the loop arrow stops turning. On "twenty." (39.04 s) B's cell reads *4*, with a green margin to its deadline, *20*.

**S4.3: Pause and try: R for C**
- *C has 5 ms of work, a period of 40, and both A and B above it. What's its worst-case response time?* (4 s pause.)
- 5 → 5 + 1 + 3 = 9 → 9: R_C = 9 ms, 31 ms to spare. All three tasks are schedulable.
- With 12 ms of work, the answer is 17. Three tasks or thirty, it's the same few lines of arithmetic.

*Voiceover (recorded, F14, 41.25 s; cues pause 10.24 · rev 15.73 · var 32.77; gap 11.73–15.73 s):*
> [curious] Your turn. C has five milliseconds of work, a period of forty, and both A and B above it. What's its worst-case response time? {pause} Pause, and try it. `<gap 4>` {rev} Start at five. In five milliseconds, one A and one B can land: five plus one plus three is nine. In nine, still one of each. So nine, with thirty-one milliseconds to spare, and all three tasks are schedulable. {var} Give C twelve milliseconds of work, and the answer is seventeen. Three tasks or thirty, it's the same few lines of arithmetic.

*Animation, slide S4-3 · Pause and try: R for C*
- On "turn." (0.40 s) a question card sets at the left: *C: work 5 ms, period 40 ms, A and B above it. Worst-case response time?*; the table from S4-2 stays at the right, and on "above" (6.64 s) the A and B rows light.
- pause (10.24 s): on "try" (11.16 s) everything holds; the countdown ring (recurring 5) runs from 11.73 s to 15.73 s in the top-right corner, and nothing else moves.
- **The device: each task's docking window, with its response pulled in before the window closes.** rev (15.73 s): on "five." (16.53 s) a 5 ms strip opens on C's lane; on "one" (19.01 s) an A block and on "one" (19.89 s) a B block drop in; on "nine." (23.73 s) the sum writes, *5 + 1 + 3 = 9*; on "nine," (24.85 s) the strip widens to 9 ms and still holds one of each, *stable*.
- On "spare," (29.41 s) C's docking window draws, from its ↑ to its ▼ at 40, and the 9 ms strip sits inside it with a green margin, *31*; on "schedulable." (31.53 s) A's and B's windows draw above it, margins *9* and *16*, all green.
- var (32.77 s): on "twelve" (33.33 s) C's work grows to 12; on "seventeen." (35.81 s) its strip becomes *12 + 2·1 + 1·3 = 17* and the margin shrinks, still green; on "arithmetic." (40.29 s) a caption, *three tasks or thirty: the same few lines*.

**S4.4: What the real Analyzer adds**
- The real Analyzer uses the same equation, with four additions: a blocking term from shared data; release jitter, measured on the hardware; the kernel's own overheads; and room for a less trusted task to overrun a little before the kernel stops it.
- The Analyzer itself is proven to compute the least fixed point of the equation, and its verdict becomes one of the pieces of evidence.

*Voiceover (recorded, F15, 25.44 s; cues b 4.56 · jo 8.08 · ov 12.56 · prov 17.76):*
> The real Analyzer uses the same equation, with four additions. {b} A blocking term, from shared data. That's next. {jo} Release jitter, measured on the hardware, and the kernel's own overheads. {ov} And room for a less trusted task to overrun a little, before the kernel stops it. {prov} The Analyzer itself is proven to compute the least fixed point of the equation, and its verdict becomes one of the pieces of evidence.

*Animation, slide S4-4 · What the real Analyzer adds*
- On "equation," (2.08 s) the equation from S4-2 sets small along the top; on "four" (3.12 s) four empty sockets draw after it.
- b (4.56 s): on "blocking" (4.64 s) `+ B` plugs into the first socket, *blocking from shared data*; on "next." (7.20 s) a small *next* bookmark clips to it. jo (8.08 s): on "jitter," (8.48 s) `+ J`, *release jitter, measured*; on "overheads." (11.52 s) `+ O`, *kernel overheads*.
- ov (12.56 s): on "overrun" (14.80 s) the fourth socket fills, *+ overrun allowance (less trusted tasks)*, in copper because the kernel stops it.
- **The device: iterates hopping along a number line to the first point that maps to itself.** prov (17.76 s): a number line draws across the lower half (*sketch*); on "compute" (19.88 s) an iterate dot hops right, each landing where the last one's value sends it; on "least" (20.32 s) it lands on a point that sends it nowhere new, which rings green, *least fixed point*; on "point" (21.04 s) a second such point further right stays grey, *not this one*.
- On "verdict" (22.88 s) a verdict card lifts from the green point, and on "evidence." (24.64 s) it slides into a slim folder, *evidence*.

---

## S5. Sharing without waiting: SRP (~2.2 min) *[§4.4]*

**S5.1: The mutex, and what goes wrong**
- Two tasks that share a counter share it through a Resource, and touch it only inside a Critical Section. The obvious tool is a mutex.
- L takes the lock; H, the most urgent task, is released, tries the lock and blocks; then M, which needs nothing, preempts L and runs as long as it likes. H is now waiting for M.
- The most urgent work is waiting for something that has nothing to do with it, and the response-time equation has no term for that.

*Voiceover (recorded, F16, 33.60 s; cues lock 11.28 · mid 18.08 · unb 25.76):*
> Two tasks that share a counter share it through a Resource, and touch it only inside a Critical Section. The obvious tool is a mutex. Here's what goes wrong. {lock} L takes the lock. H, the most urgent task, is released, tries the lock, and blocks. {mid} Then M, which needs nothing, preempts L, and runs as long as it likes. H is now waiting for M. {unb} The most urgent work in the system is waiting for something that has nothing to do with it, and the response-time equation has no term for that.

*Animation, slide S5-1 · The mutex, and what goes wrong*
- On "counter" (1.44 s) a Resource card, *counter*, with two user tags; on "Critical" (5.64 s) a bracket under it, *Critical Section*; on "mutex." (8.24 s) a single slate baton labelled *mutex* sets on the card.
- lock (11.28 s): a timetable with lanes H (7), M (5), L (2), and a small priority ladder at the left with the three on their rungs. On "takes" (11.60 s) L's block starts and picks up the baton; on "released," (15.20 s) H's ↑; on "blocks." (16.96 s) H's lane greys at that instant, *waiting for the baton*.
- **The device: priority inversion, drawn inverted.** mid (18.08 s): on "preempts" (20.24 s) M's ↑ and M's block pushes in, and L's block halts with the baton still on it; on "likes." (22.40 s) M's block keeps growing. On "waiting" (24.32 s) `invert` flips the small ladder card for about 2 s, so the order of who is really running reads upside down, tagged *priority inversion*.
- unb (25.76 s): on "nothing" (29.20 s) a dashed red link draws from H's waiting lane to M's block; on "term" (32.64 s) the equation from S4-2 appears small with an empty red slot, *no term for this*, and M's block runs on off the right edge under an open bracket, *unbounded*.

**S5.2: Ceilings**
- The Stack Resource Policy: every Resource gets a Ceiling at build time, the highest priority of any task that uses it. H at 7 and L at 2 give a Ceiling of 7.
- While a Resource is held, the System Ceiling rises to its Ceiling: when L locks, the bar goes up to 7.
- Exactly one rule: a Job may start only if its priority is strictly above the System Ceiling.

*Voiceover (recorded, F17, 28.16 s; cues bar 13.88 · rule 21.28):*
> IronOxide uses the Stack Resource Policy instead. Every Resource gets a Ceiling when you build: the highest priority of any task that uses it. H at seven and L at two give a Ceiling of seven. {bar} While a Resource is held, the System Ceiling rises to its Ceiling. When L locks, the bar goes up to seven. {rule} And there's exactly one rule: a Job may start only if its priority is strictly above the System Ceiling.

*Animation, slide S5-2 · Ceilings*
- On "Stack" (1.36 s) a heading, *Stack Resource Policy*. On "Ceiling" (5.12 s) the Resource card returns with a badge slot; on "highest" (6.96 s) its two users' priorities, 7 and 2, rise as numbers toward the badge, and on "seven." (12.88 s) the larger one drops into it, *Ceiling 7*.
- **The device: the ceiling bar rising on lock.** bar (13.88 s): the priority ladder with H on 7, M on 5, L on 2; on "held," (14.92 s) the translucent copper ceiling bar (recurring 2) waits at the foot of the ladder; on "locks," (18.80 s) L's lamp shows a lock, and the bar rises, reaching rung 7 on "seven." (20.40 s).
- rule (21.28 s): on "rule:" (22.64 s) the rule writes under the ladder; on "strictly" (26.20 s) every rung at or below the bar dims; on "Ceiling." (27.52 s) only the copper Kernel rung above it stays lit.

**S5.3: Pause and try: who runs next?**
- *L holds the Resource it shares with H, so the bar is at 7. H is released, then M. Who runs next?* (4 s pause.)
- Neither: 7 isn't above 7, and 5 isn't either. L finishes its Critical Section, the bar drops, H runs, then M.
- H waited for exactly one Critical Section, and M couldn't make that any worse.

*Voiceover (recorded, F18, 31.54 s; cues pause 10.12 · rev 15.54 · one 26.10; gap 11.55–15.54 s):*
> [curious] Your turn. L is holding the Resource it shares with H, so the bar is at seven. H is released, then M. Who runs next? {pause} Pause, and think. `<gap 4>` {rev} Neither of them. Seven isn't above seven, and five isn't either. L finishes its Critical Section, the bar drops, H runs, then M. {one} H waited for exactly one Critical Section, and M couldn't make that any worse.

*Animation, slide S5-3 · Pause and try: who runs next?*
- On "holding" (1.68 s) the ladder from S5-2 returns with the bar at 7 (callback S5-2) and L's block running on a short timetable strip beneath it; on "released," (6.72 s) H's pending lamp lights; on "M." (7.68 s) M's lamp lights; on "next?" (8.96 s) a *?* sets beside the ladder, to its left.
- pause (10.12 s): on "think." (11.04 s) everything holds; the countdown ring runs from 11.55 s to 15.54 s in the top-right corner, and nothing else moves.
- **The device: pending lamps pressing on the underside of the bar.** rev (15.54 s): on "Neither" (15.54 s) both lit lamps rise and press up against the bar's underside, and stop there; on "seven," (18.02 s) H's tag reads *7 > 7? no*; on "five" (18.98 s) M's reads *5 > 7? no*.
- On "finishes" (20.74 s) L's block completes on the strip; on "drops," (23.06 s) the bar falls; H's lamp goes first and its block runs on "runs," (24.42 s), then M's on "M." (25.30 s).
- one (26.10 s): on "exactly" (26.94 s) an amber bracket spans H's wait, exactly the length of L's section, *one Critical Section*; on "worse." (30.66 s) a ghost of a longer M block slides in under the bracket and the bracket doesn't move.

**S5.4: What that buys, and what it costs**
- Each property is proven for the kernel, not assumed: blocking bounded by one Critical Section (the B in the equation); no deadlock, because nobody ever waits for a lock; no lock queues, since lock never blocks; running Jobs nest like a stack, hence the name.
- In hardware the bar is the base-priority register, `BASEPRI`; a lock is a call into the kernel that raises it, and unprivileged task bodies can't touch it.
- The cost: a long Critical Section in a low task delays every high task that shares the Resource.

*Voiceover (recorded, F19, 39.36 s; cues stack 14.56 · hw 22.40 · cost 32.64):*
> That one rule buys a lot, and each property is proven for the kernel, not assumed. Blocking is bounded by one Critical Section: that's the B in the equation. There's no deadlock, because nobody ever waits for a lock. {stack} There are no lock queues, since lock never blocks. And running Jobs nest like a stack, which is where the name comes from. {hw} In hardware, the bar is the base-priority register. A lock is a call into the kernel that raises it. Task bodies run unprivileged, and can't touch it. {cost} The cost: a long Critical Section in a low task delays every high task that shares the Resource.

*Animation, slide S5-4 · What that buys, and what it costs*
- On "proven" (3.28 s) a heading, *proven for the kernel (Verus), not assumed*. On "bounded" (6.72 s) an amber bracket one Critical Section long sets on H's lane, *B*, and on "equation." (10.16 s) it flies up into the `+ B` of a small equation; on "deadlock," (11.60 s) a line, *no deadlock: nobody waits for a lock*.
- **The device: preemptions drawn as nested arcs.** stack (14.56 s): on "queues," (15.44 s) a line, *no lock queues: lock never blocks*. On "nest" (18.96 s) a timetable with L running, M preempting L, and H preempting M; an arc joins each Job's start to its end above the lanes, H's inside M's inside L's; on "stack," (19.60 s) the three arcs fold down into a column of three, *a stack*; on "name" (21.00 s) the word *Stack* lights in the heading.
- hw (22.40 s): the ladder sets at the right; on "base-priority" (24.24 s) its ceiling bar narrows into a slate register field, `BASEPRI = 7`; on "kernel" (27.60 s) a copper arrow runs from a `lock` call to the field; on "unprivileged," (30.24 s) an arrow from a Task body reaches for the field and stops at a dashed line, *unprivileged*.
- cost (32.64 s): on "long" (33.76 s) L's Critical Section on the timetable stretches; on "delays" (36.24 s) H's waiting bracket stretches with it by the same amount; on "shares" (38.00 s) a line, *every high task that shares the Resource*.

---


## S6. Walls in time and in space (~2.6 min) *[§4.5, §4.6]*

**S6.1: Budgets**
- The analysis assumes every Job stays within its budget; a buggy, less trusted task might not. So the kernel charges every Job to its budget, with a hardware timer.
- When the budget runs out, the kernel applies the partition's declared overrun response: end the Job (`END_JOB`), restart the partition (`RESTART_PARTITION`) or stop it (`STOP_PARTITION`), go to the safe state (`SAFE_STATE`), or just record it.
- Only the most trusted partition may record and carry on (`RECORD_AND_CONTINUE`), because stopping it would be worse. Every other partition is cut off when its time runs out: temporal partitioning, which lets the analysis of the important code ignore what the unimportant code does.

*Voiceover (recorded, F20, 38.72 s; cues out 11.52 · list 16.40 · rac 22.96):*
> The analysis assumes every Job stays within its budget. A buggy, less trusted task might not. So the kernel charges every Job to its budget, with a hardware timer. {out} When the budget runs out, it applies the partition's declared overrun response. {list} End the Job. Restart the partition, or stop it. Go to the safe state. Or just record it. {rac} Only the most trusted partition may record and carry on, because stopping it would be worse. Every other partition is cut off when its time runs out. That's temporal partitioning, and it lets the analysis of the important code ignore what the unimportant code does.

*Animation, slide S6-1 · Budgets*
- On "assumes" (0.72 s) a timetable with a sky lane (level A) above a sand lane (level C); each Job carries an amber allowance strip under it. On "buggy," (4.00 s) a sand Job starts and keeps on running.
- **The device: an EVA's consumables clock (*illustration*): the budget counts down on the Job as it works, and the module's own procedure brings it in.** On "charges" (7.84 s) a slate timer chip clips to the sand Job and an amber countdown appears on it; on "timer." (10.72 s) the countdown runs while the block grows.
- out (11.52 s): on "out," (12.52 s) the countdown reaches zero and blinks; on "declared" (14.36 s) a response card slides out of a small rack on the sand module's hull, *overrun response*.
- list (16.40 s): the rack opens to six cards, each lighting as it is said: `END_JOB` on "End" (16.40 s), `RESTART_PARTITION` on "Restart" (17.52 s), `STOP_PARTITION` on "stop" (18.96 s), `SAFE_STATE` on "safe" (20.32 s), and `RECORD_ONLY` / `RECORD_AND_CONTINUE` on "record" (21.92 s).
- rac (22.96 s): on "trusted" (23.80 s) a sky Job runs past zero and goes on, a small pencil mark logged beside it, `RECORD_AND_CONTINUE`; on "cut" (29.84 s) the sand Job's block is clipped exactly at zero, `END_JOB`; on "ignore" (36.16 s) a green analysis bracket over the sky lane stops short of the sand lane, which dims beneath it, *ignored by the analysis*.

**S6.2: Budgets come from measurement; taming interrupts**
- A hardware rig runs every Job on the real board and records the longest run plus a margin; the Analyzer refuses any budget below that record.
- QEMU has no cycle counter, so budgets aren't enforced there: a long Job only misses its deadline.
- Interrupts: a chattering sensor line can fire as often as it likes. The kernel's intake handler timestamps each accepted event and masks the line for one MIT, so it costs at most one intake per window. Too many deferrals in a row count as a fault of the partition.

*Voiceover (recorded, F21, 40.64 s; cues ana 8.48 · qemu 12.32 · chat 21.68 · thr 36.88):*
> Budgets come from measurement. A hardware rig runs every Job on the real board, and records the longest run, plus a margin. {ana} The Analyzer refuses any budget below that record. {qemu} One warning: the QEMU emulator has no cycle counter, so budgets aren't enforced there. A long Job only misses its deadline. {chat} The same idea tames interrupts. A chattering sensor line can fire as often as it likes. The kernel's intake handler timestamps each accepted event, and masks the line for one M-I-T, so it costs at most one intake per window. {thr} And too many deferrals in a row count as a fault of the partition.

*Animation, slide S6-2 · Budgets come from measurement; taming interrupts*
- On "rig" (2.88 s) a slate rig sets at the left, a board and a logic analyzer (*illustration*); on "every" (3.60 s) run lengths drop as dots onto a short axis beside it (*for example*); on "longest" (6.24 s) a line marks the longest, and on "margin." (7.52 s) a second line beyond it, *record*.
- ana (8.48 s): on "refuses" (9.32 s) a budget slider set below the record turns red and springs back up to the record line by "record." (11.20 s).
- qemu (12.32 s): on "QEMU" (13.60 s) a slate emulator panel replaces the rig, with a struck-out *cycle counter*; on "enforced" (17.60 s) the budget line on it turns dashed; on "deadline." (20.56 s) a long Job runs straight through it, and only its ▼ turns red.
- **The device: the airlock cycle.** chat (21.68 s): on "chattering" (24.24 s) a sensor line at the left fires a burst of event ticks; on "intake" (28.16 s) a copper airlock sets at the line's end (*illustration*); on "accepted" (30.08 s) the first event passes the inner hatch and is stamped with its time. On "masks" (31.36 s) the outer hatch shuts and an amber cycle bar, one MIT long, starts to fill; the events behind it wait outside. On "window." (35.92 s) the bar is full and the hatch reopens, *at most one intake per window*.
- thr (36.88 s): on "deferrals" (37.56 s) a counter of waits in a row climbs past a mark, `mit_threshold`; on "fault" (39.36 s) the owning module's hull flashes red once.

**S6.3: The MPU's walls**
- A partition is the unit of isolation: a criticality level, its own crate, its own code and RAM, up to five peripheral windows, and its own fault responses. Resources never cross partitions.
- When a Job starts, the kernel loads its partition's view into the MPU: shared read-only code, its own code, its own RAM, and its windows. At most eight regions.
- The Job runs unprivileged: it can't change that view, mask interrupts, or reach the kernel or another partition. A stray pointer hits a wall, and the fault is charged to the partition that made it.

*Voiceover (recorded, F22, 39.12 s; cues view 14.72 · unpriv 27.04 · stray 34.48):*
> A partition is the unit of isolation. It has a criticality level, its own crate, its own code and RAM, up to five peripheral windows, and its own fault responses. Resources never cross partitions. {view} When a Job starts, the kernel loads its partition's view into the memory protection unit: shared read-only code, its own code, its own RAM, and its windows. At most eight regions. {unpriv} The Job runs unprivileged, so it can't change that view, mask interrupts, or reach the kernel or another partition. {stray} A stray pointer hits a wall, and the fault is charged to the partition that made it.

*Animation, slide S6-3 · The MPU's walls*
- On "partition" (0.16 s) the station plan (recurring 3) draws: a flash row and a RAM row of modules joined by hatches, sky, rose and sand rooms for the three partitions and a copper Kernel module (room sizes *illustration*). On "isolation." (1.76 s) a partition card attaches to the sky module; its lines light on "level," (4.16 s), "crate," (5.20 s), "code" (6.24 s), "RAM," (6.72 s), "windows," (8.72 s) (*up to five*) and "responses." (10.40 s). On "cross" (12.96 s) a small Resource token at a hatch stays on its side.
- **The device: the Job's view opened by an iris hatch.** view (14.72 s): on "starts," (15.28 s) a sky Job token enters the sky module; on "view" (17.84 s) `irisWipe` opens the plan through a circular hatch centred on that module, for about 1.5 s. Inside, the rooms of its view light as named: *shared read-only code (core + rsk)* on "shared" (20.24 s), *its code* on "own" (21.84 s), *its RAM* on "RAM," (23.12 s), *its windows* on "windows." (24.08 s). On "eight" (25.60 s) a count beside the plan, *≤ 8 MPU regions*.
- unpriv (27.04 s): on "unprivileged," (27.92 s) the token turns hollow; then three things it can't reach grey out as they are named: the MPU's slate panel on "change" (29.68 s), an interrupt lever on "mask" (30.72 s), and the copper module, its hatch staying sealed, on "kernel" (32.40 s); the rose and sand rooms stay dark on "another" (33.04 s).
- stray (34.48 s): on "stray" (34.64 s) a dashed pointer leaves the token toward the dark rose room and stops at the hatch rim, red; on "charged" (37.12 s) a small red tag, *fault: part0*, hangs on the sky module.

**S6.4: Three details that shape declarations**
- A partition's stack sits at the floor of its RAM, so an overflow hits the wall before it corrupts anything.
- Memory rooms are powers of two, placed largest first; a layout that doesn't fit is rejected when the code is generated, not discovered when it links.
- DMA could write past the walls, so the kernel checks that every DMA buffer lies in the partition's own RAM. And data crossing from a less trusted partition to a more trusted one must be validated by the receiver; a rejected message is the sender's fault.

*Voiceover (recorded, F23, 37.12 s; cues pow 9.60 · dma 19.28 · val 28.08):*
> A few details shape how you declare a partition. Its stack sits at the floor of its RAM, so an overflow hits the wall before it corrupts anything. {pow} Memory rooms are powers of two, placed largest first, and a layout that doesn't fit is rejected when the code is generated, not discovered when it links. {dma} Peripherals with direct memory access could write past the walls, so the kernel checks that every DMA buffer lies in the partition's own RAM. {val} And when data crosses from a less trusted partition to a more trusted one, the receiver must validate it. A rejected message is the sender's fault.

*Animation, slide S6-4 · Three details that shape declarations*
- On "stack" (3.80 s) the sky RAM room opens in section, its stack sitting on the floor; on "overflow" (6.24 s) the stack grows downward and meets the floor bulkhead with a small red spark; on "anything." (8.56 s) the data above it is untouched.
- **The device: rooms in doubling lengths, berthing largest first.** pow (9.60 s): on "powers" (10.64 s) four rooms set in a row, 4, 8, 16 and 32 KiB, each twice the last in length; on "largest" (12.08 s) they berth along the RAM spine, the 32 KiB room first; on "fit" (14.56 s) one more room overhangs the spine's end; on "rejected" (15.32 s) it turns red, *rejected at generation*, and on "links." (18.32 s) a grey tag, *at link time*, is struck out.
- dma (19.28 s): on "direct" (20.16 s) a slate DMA arm sets inside the room; on "past" (22.12 s) its dashed reach envelope pushes out through the walls; on "checks" (23.92 s) a copper clip trims the envelope back to the room's own RAM, and on "own" (27.16 s) a tag, *buffer inside its own RAM*.
- val (28.08 s): on "less" (29.52 s) a message token crosses a hatch from a sand room toward a sky room; on "validate" (33.44 s) a small probe at the sky side samples it; on "sender's" (36.08 s) a rejected one is pushed back, and a red tag lands on the sand room.

---

## S7. Messages between Partitions (~1.9 min) *[§4.7]*

**S7.1: Endpoints**
- Tasks in different partitions talk through Endpoints: bounded channels whose storage belongs to the kernel.
- A send copies the message in and never waits; if the box is full, the sender gets an error back. A receive copies out the oldest message, or gets nothing.
- You declare the capacity, the message type and how many operations a Job may make. Messages are plain data (`Plain`): copyable, no pointers, every bit pattern valid. Neither side waits, and neither side can corrupt the box.

*Voiceover (recorded, F24, 34.56 s; cues send 9.52 · recv 16.24 · decl 20.24):*
> Resources never cross partitions, so tasks in different partitions talk through Endpoints: bounded channels whose storage belongs to the kernel. {send} A send copies the message in, and never waits. If the box is full, the sender gets an error back. {recv} A receive copies out the oldest message, or gets nothing. {decl} You declare the capacity, the message type, and how many operations a Job may make. Messages are plain data: copyable, no pointers, every bit pattern valid. Neither side waits, and neither side can corrupt the box.

*Animation, slide S7-1 · Endpoints*
- **The device: a pass-through port that takes copies, not hand-offs.** On "partitions," (1.36 s) two modules side by side, sky and sand; on "Endpoints:" (5.20 s) a pass-through port opens in the wall between them, set in a copper frame (*illustration*); on "bounded" (6.20 s) it shows four slots; on "kernel." (8.48 s) a copper tag, *storage owned by the kernel*.
- send (9.52 s): on "copies" (10.24 s) the sky side's message card stays where it is while a copy slides into the first slot; on "never" (11.84 s) the sky Task's lane below runs on without a gap. On "full," (13.68 s) all four slots are taken, and on "error" (15.24 s) the next copy slides back out to the sender with `Err(full)`.
- recv (16.24 s): on "oldest" (17.76 s) the sand side draws out the leftmost card and the rest shift along; on "nothing." (19.28 s) from an empty port its draw returns `None`.
- decl (20.24 s): three tags clip to the frame, `capacity` on "capacity," (20.80 s), `payload` on "type," (22.24 s), `ops` on "operations" (23.36 s). On "plain" (26.32 s) one card turns face-out, *Plain: Copy · no pointers · every bit pattern valid*. On "corrupt" (33.36 s) a hand-tool icon from each module reaches toward the slots and stops at the copper frame.

**S7.2: A contract about order**
- A Protocol adds a contract about order. The smallest useful one, Ping: role a repeatedly chooses either to send a request, get a reply and go round again, or to send stop, and the conversation ends.
- A checker projects it onto each role: a sees "send a request, then receive a reply, or send stop"; b sees the mirror image.
- It also proves the protocol can't deadlock, and works out how big each channel's buffer must be: here, one message in flight each way.

*Voiceover (recorded, F25, 34.32 s; cues proj 15.12 · proof 25.60):*
> A Protocol adds a contract about order. Here's the smallest useful one. Role a repeatedly chooses: either send a request, get a reply, and go round again, or send stop, and the conversation ends. {proj} A checker projects this onto each role. a sees: send a request, then receive a reply, or send stop. b sees the mirror image. {proof} It also proves the protocol can't deadlock, and works out how big each channel's buffer must be: here, one message in flight each way.

*Animation, slide S7-2 · A contract about order*
- On "Protocol" (0.48 s) a heading; on "smallest" (3.52 s) the Ping protocol draws centre as a loop graph: a node *L*, then the first branch, `Req(u32): a → b` on "request," (8.32 s), `Rep(u32): b → a` on "reply," (9.44 s), and the arc back to *L* on "round" (10.40 s); the second branch, `Stop(): a → b` on "stop," (12.48 s), ending in *end* on "ends." (14.08 s).
- **The device: the global loop casting one projection onto each role's wall.** proj (15.12 s): on "projects" (15.76 s) a soft light comes up behind the graph and two walls set left and right, *role a*, *role b*; on "sees:" (18.40 s) a's wall takes its own image of the loop, `rec L.b!{Req(u32).b?{Rep(u32).L}, Stop().end}`, sends as solid arrows, receives as hollow; on "mirror" (24.40 s) b's wall takes the mirror image, sends and receives swapped.
- proof (25.60 s): on "deadlock," (27.52 s) a green line under the graph, *can't deadlock*; on "buffer" (30.40 s) a channel draws each way between the walls; on "one" (32.32 s) each shrinks to exactly one slot, *one message in flight each way*.

**S7.3: Typestate**
- The generator turns each role into a typestate API: one Rust type per protocol state. In state 0, role a's value has two methods, `send_req` and `send_stop`; state 1 has only `try_recv`.
- Every method consumes the state it's called on and returns the next: `send_req` takes you to state 1, a reply back to 0.
- Calling `try_recv` in state 0 is a compile error: the method isn't there. A task can't send the wrong message at the wrong time. The same machinery handles more roles, end-to-end deadlines along a chain of tasks, and one role waiting on another's receive.

*Voiceover (recorded, F26, 41.84 s; cues cons 15.76 · err 24.96 · more 34.40):*
> The generator turns each role into a type-state API: one Rust type per protocol state. In state zero, role a's value has two methods: send request, and send stop. State one has only try-receive. {cons} Every method consumes the state it's called on, and returns the next one. Send request takes you to state one, and a reply takes you back to zero. {err} So calling try-receive in state zero is a compile error: the method simply isn't there. A task can't send the wrong message at the wrong time. {more} The same machinery handles more roles, end-to-end deadlines along a chain of tasks, and one role waiting on another's receive.

*Animation, slide S7-3 · Typestate*
- On "type-state" (2.16 s) a heading, *typestate: one Rust type per protocol state*; on "state." (5.76 s) two tokens set, `S0` and `S1`. On "zero," (7.20 s) `S0` shows two sockets, `send_req` lighting on "request," (10.72 s) and `send_stop` on "stop." (11.92 s); on "try-receive." (14.32 s) `S1` shows one, `try_recv`.
- **The device: a state token swallowed by the method it calls, and the next one handed out.** cons (15.76 s): on "consumes" (16.48 s) the `S0` token slides into its `send_req` socket and is gone; on "returns" (18.72 s) an `S1` token comes out the far side. On "one," (21.84 s) `S1` goes into `try_recv`, and on "zero." (24.00 s) a `Rep` card and a fresh `S0` token come out.
- err (24.96 s): on "try-receive" (25.52 s) a `try_recv` plug aims at the `S0` token, which has no socket for it; on "compile" (27.60 s) a red compiler line sets under it, *no method `try_recv` on the state-0 type*; on "wrong" (32.08 s) a caption, *wrong message, wrong time: doesn't compile*.
- more (34.40 s): on "roles," (36.00 s) a third role's token sets beside the two; on "chain" (38.16 s) an amber thread runs through three task tokens, *end-to-end deadline*; on "receive." (41.24 s) one role's socket is tied to another's receive, *after =*.

---

## S8. From one declaration to a checked binary (~2.0 min) *[§4.8, §5]*

**S8.1: The Pipeline**
- Everything is configured from one place, the app declaration. A generator turns it into a task model for the Analyzer, a linker script and memory map, typed manifests for every partition, a readable summary, and skeleton code (`gen/`: `task_model.json`, `link.x`, `memory.x`, manifests, `summary.txt`, `skeletons/`).
- The code lives in four crates: the declaration (`decl/`); one crate per partition with the task bodies (`part/`); a system crate with the safe state (`system/`); and a binary that just links the kernel (`bin/`). Four, because the linker places each partition's crate in that partition's own memory, and one kernel binary holds exactly one application.
- The macro checks every rule and exports the manifests, each partition crate expands its own, and the verify command runs every checker, proof and analysis.

*Voiceover (recorded, F27, 45.12 s; cues gen 4.32 · crates 15.04 · why 26.24 · flow 35.12):*
> Everything is configured from one place: the app declaration. {gen} A generator turns it into a task model for the Analyzer, a linker script and memory map, typed manifests for every partition, a readable summary, and skeleton code. {crates} The code lives in four crates: the declaration; one crate per partition, holding the task bodies; a system crate with the safe state; and a binary that just links the kernel. {why} Four, because the linker places each partition's crate in that partition's own memory, and one kernel binary holds exactly one application. {flow} The macro checks every rule and exports the manifests, each partition crate expands its own, and the verify command runs every checker, proof and analysis.

*Animation, slide S8-1 · The Pipeline*
- **The device: one mission plan fanning into the copies each part needs, then crates sliding into their rooms.** On "declaration." (3.12 s) a lilac sheet sets centre, `rsk::app! { … }`, like a mission plan (*illustration*).
- gen (4.32 s): copies peel off the sheet and fly to their places, each landing as it is named: `task_model.json` to a slate *Analyzer* tag on "task" (6.00 s), `link.x` on "linker" (7.92 s) and `memory.x` on "memory" (8.88 s), one manifest per partition on "manifests" (10.24 s), `summary.txt` on "summary," (12.88 s), and `skeletons/` on "skeleton" (13.68 s); they gather in a lilac tray, `gen/`.
- crates (15.04 s): four crate boxes set in a row under the sheet: `decl/` on "declaration;" (17.36 s), `part/` on "partition," (19.20 s), `system/` on "system" (21.60 s), `bin/` on "binary" (23.92 s).
- why (26.24 s): on "linker" (27.20 s) the station plan (recurring 3) sets at the right; on "own" (30.40 s) each partition crate slides into its partition's room, matching its hue; on "one" (33.68 s) the `bin/` box shows a single slot, *one application per kernel binary*.
- flow (35.12 s): four steps light along the bottom: on "macro" (35.28 s) *the macro checks every rule, exports manifests*; on "expands" (39.84 s) *each partition crate expands its own*; on "verify" (41.36 s) `cargo xtask verify`; on "analysis." (44.48 s) *every checker, proof and analysis*.

**S8.2: The Gauntlet**
- Every property is checked by the cheapest tool that can catch it: compile errors (touching what you didn't declare), the Profile Lint (unbounded loops, unsafe code), the Link Checker (recursion), the Config Checker (recomputes the memory map independently).
- Then the expensive gates: boot-time checks, kernel proofs in Verus and Kani, the Analyzer, Creusot proofs of the task bodies, and measurements on real hardware. `cargo xtask verify` runs the middle gates; `cargo xtask hil` runs the last.
- Rust's types give the first gate. Deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis.

*Voiceover (recorded, F28, 45.12 s; cues exp 17.04 · cmd 29.28 · types 34.16):*
> Every property is checked by the cheapest tool that can catch it. Compile errors catch touching what you didn't declare. A lint catches unbounded loops and unsafe code. A link checker catches recursion. A config checker recomputes the memory map independently. {exp} Then come the expensive gates: boot-time checks, proofs of the kernel in Verus and Kani, the Analyzer, Creusot proofs of the task bodies, and finally, measurements on real hardware. {cmd} The verify command runs the middle gates. The hardware command runs the last. {types} Rust's types give the first gate. Deadlock freedom, timing, panic freedom and stack bounds each come from a proof or an analysis, and the project never pretends otherwise.

*Animation, slide S8-2 · The Gauntlet*
- **The device: concentric shields round the binary, cheapest outermost, each stopping the bugs it can.** On "cheapest" (1.76 s) a core sets centre, *the binary*, and thin rings draw round it, the outermost thinnest.
- On "Compile" (3.84 s) the outer ring lights, *compile errors*, and a red bug card flying in, *touching what you didn't declare*, stops on it on "declare." (6.16 s); on "lint" (7.28 s) ring 2, *Profile Lint*, stops *unbounded loop* and *unsafe*; on "link" (10.88 s) ring 3, *Link Checker*, stops *recursion*; on "config" (13.32 s) ring 4, *Config Checker*, with a small redrawn memory map beside it, *recomputed independently*, on "independently." (15.44 s).
- exp (17.04 s): the inner rings, thicker, light one by one: *boot-time checks* on "boot-time" (19.28 s), *Verus · Kani: the kernel* on "Verus" (21.60 s), *Analyzer* on "Analyzer," (22.96 s), *Creusot: task bodies* on "Creusot" (24.00 s), *HIL rig* on "hardware." (28.16 s).
- cmd (29.28 s): on "verify" (29.44 s) the middle rings glow lilac, `cargo xtask verify`; on "hardware" (32.00 s) the innermost glows slate, `cargo xtask hil`.
- types (34.16 s): on "first" (35.52 s) the outer ring's label gains *Rust's types*; property tags move inward to the rings that give them, on "Deadlock" (36.56 s), "timing," (37.84 s), "panic" (38.48 s) and "stack" (39.20 s), each under *a proof or an analysis*.

**S8.3: The words the tools use**
- The names you'll see in generated files, reports and error messages: App_Declaration; Kernel, and its Health_Monitor (detects overruns, misses and faults); Generator and the Task_Model it writes.
- Analyzer and App_Prover; Profile_Lint, Link_Checker and Config_Checker.
- Flight_Build, HIL rig, semihosting, safe state, operating duration. A card to pause on.

*Voiceover (recorded, F29, 30.72 s; cues mid 15.60 · last 21.92):*
> These are the names you'll see in generated files, reports and error messages. The app declaration. The kernel, and its health monitor, which detects overruns, misses and faults. The generator, and the task model it writes. {mid} The Analyzer, and the app prover. The profile lint, the link checker and the config checker. {last} A flight build, the hardware rig, semihosting, the safe state, and the operating duration. Pause here if you want to keep this card.

*Animation, slide S8-3 · The words the tools use*
- **The device: a vocabulary card whose names take the colour of what they belong to.** On "names" (0.56 s) a card frame sets, three columns. Each name writes in as it is said, in its role's colour: *App_Declaration* lilac on "app" (5.52 s); *Kernel* copper on "kernel," (7.28 s); *Health_Monitor* copper on "health" (8.44 s), with three small marks, *overruns · misses · faults*, on "overruns," (9.92 s); *Generator* and *Task_Model* lilac on "generator," (12.64 s) and "model" (14.16 s).
- mid (15.60 s): *Analyzer* green on "Analyzer," (15.76 s); *App_Prover* green on "prover." (17.20 s); *Profile_Lint*, *Link_Checker*, *Config_Checker* slate on "profile" (18.32 s), "link" (19.52 s) and "config" (20.56 s).
- last (21.92 s): *Flight_Build* on "flight" (22.08 s), *HIL rig* on "rig," (23.68 s), *semihosting* on "semihosting," (24.32 s), *safe state* on "safe" (25.52 s), *operating duration* on "operating" (26.72 s). On "Pause" (28.32 s) the card settles and nothing moves after.

---

## S9. Getting set up (~1.2 min) *[Before you start]*

**S9.1: The toolchain and the first run**
- Very little is needed: Rust is pinned by the repository (1.95.0, `rust-toolchain.toml`), every dependency is vendored so builds need no network (`--frozen`), add the Cortex-M4 target (`thumbv7em-none-eabihf`), and put QEMU on the path. The proof tools (Verus, Kani, Creusot) are only for the full verification job.
- Run the static checks (`cargo xtask check`, about a minute), then `cargo xtask qemu`: it builds the demo in release mode and runs it on an emulated Arm board (`mps2-an386`) with semihosting for output. That board has no cycle counter.
- The output is one letter per Job, then the safe state's report, ending in `RSK-OK`. It is decoded at the end.

*Voiceover (recorded, F30, 37.84 s; cues proof 13.12 · check 16.72 · emu 21.44 · out 30.00):*
> To follow along, you need very little. Rust is pinned by the repository, and every dependency is vendored, so builds need no network. Add the Cortex-M4 target, and put QEMU on your path. {proof} The proof tools are only needed for the full verification job. {check} Run the static checks, which take about a minute, then the QEMU command. {emu} It builds the demo in release mode, and runs it on an emulated Arm board, with semihosting for output. That board has no cycle counter. {out} The output is one letter per Job, then the safe state's report, ending in R-S-K OK. We'll decode it at the end.

*Animation, slide S9-1 · The toolchain and the first run*
- **The device: a pre-flight switch panel, one switch flipped per item.** On "little." (1.76 s) a slate panel of four toggle switches sets at the left (*illustration*); each flips up as it is said: *Rust 1.95.0, pinned* (`rust-toolchain.toml`) on "pinned" (3.20 s); *vendored · builds `--frozen`, no network* on "vendored," (6.08 s); `rustup target add thumbv7em-none-eabihf` on "target," (10.24 s); `qemu-system-arm` on the PATH on "QEMU" (11.28 s).
- proof (13.12 s): on "proof" (13.28 s) a fifth switch sets under a closed guard cover, *Verus · Kani · Creusot: full verification job only*.
- check (16.72 s): on "static" (17.04 s) a command line types at the right, `cargo xtask check`, with *≈ 1 min*; on "QEMU" (19.92 s) a second, `cargo xtask qemu`.
- emu (21.44 s): on "release" (22.48 s) a tag, *release build*; on "emulated" (24.32 s) a slate board icon, `-M mps2-an386 -cpu cortex-m4`; on "semihosting" (25.92 s) a thin line from the board to the host; on "cycle" (28.80 s) a struck-out *cycle counter* on the board.
- out (30.00 s): on "letter" (31.04 s) the downlink (recurring 4) fills with the demo's letters; on "report," (33.28 s) `RSK-SAFE-STATE` and the counters; on "OK." (35.44 s) `RSK-OK` in green; on "end." (37.36 s) a small bookmark on the panel, *decoded later*.

**S9.2: An application on disk, and two habits**
- Every application is four crates in one folder (`apps/<name>/`): `decl/` holds only the app block; `system/` the safe state; one `part/` crate per partition holds the task bodies; `bin/` has no code, just a short build script. Beside them, a generated folder, `gen/`, never edited by hand.
- The smallest real example has one partition and one task (`apps/hil-stimulus/`).
- Two habits: after any change to the declaration, regenerate (`cargo xtask gen`) and read the summary (`gen/summary.txt`); and run the cheap checks before the forty-minute verification job.

*Voiceover (recorded, F31, 36.48 s; cues crates 6.72 · gen 16.88 · small 20.96 · h1 25.36 · h2 32.72):*
> Every application is four crates in one folder. The declaration crate holds only the app block. {crates} The system crate holds the safe state. One crate per partition holds the task bodies. And the binary crate has no code at all, just a short build script. {gen} Next to them sits a generated folder that you never edit by hand. {small} The smallest real example has one partition and one task. {h1} Two habits save a lot of time. After any change to the declaration, regenerate, and read the summary file. {h2} And run the cheap checks before the forty-minute verification job.

*Animation, slide S9-2 · An application on disk, and two habits*
- **The device: a folder tree whose folders are tagged by who writes them.** On "folder." (2.56 s) the root, `apps/<name>/`; on "declaration" (3.92 s) `decl/` branches off with a tag, *you write: the `rsk::app!` block only*.
- crates (6.72 s): `system/` on "system" (6.88 s), *`rsk_system!()` + the safe state*; `part/` on "partition" (10.08 s), *the manifest + the task bodies*; `bin/` on "binary" (12.72 s), *`use rsk_entry as _;` + a short `build.rs`*.
- gen (16.88 s): on "generated" (17.92 s) `gen/` branches off in lilac, tagged *the generator writes*; on "never" (19.28 s) a lilac seal closes over it, *never edit by hand*.
- small (20.96 s): on "smallest" (21.20 s) a caption under the tree, `apps/hil-stimulus/`, *one partition, one task*.
- h1 (25.36 s): on "habits" (25.52 s) a loop draws at the right, *change the declaration ⇒ `cargo xtask gen` ⇒ read `gen/summary.txt`*, its arrow turning on "regenerate," (30.12 s) and reaching the summary on "summary" (31.52 s). h2 (32.72 s): on "cheap" (33.28 s) four short bars, `check · gen --check · tests · qemu`, set beside one long bar, *verify*, which stretches to *≈ 40 min* on "forty-minute" (34.64 s).

---

## S10. The smallest application (~3.2 min) *[Step 1]*

**S10.1: The shape of a declaration**
- A declaration has a header, then partitions, protocols, endpoints and chains. Every quantity carries its unit: `cycles`, `ticks`, `ns`, `us`, `ms`, `s`, `min`, `h`; `B`, `KiB`, `MiB`.
- The header names the board (`target = qemu_mps2_an386` or `nrf52840`), the profile (`Ravenscar`), how long the application runs (`operating_duration`), where the safe state is (`safe_state`) and the size of the event log (`log_capacity`).
- Each partition names its level, crate, memory sizes (`code`, `ram`, `stack`), three responses (`fault`, `overrun`, `deadline_miss`) and the peripherals it owns; inside go resources, per-task state, signals and tasks. Every mistake is reported at the exact place, naming the rule it breaks.

*Voiceover (recorded, F32, 36.96 s; cues units 6.00 · head 11.84 · part 19.60 · err 31.76):*
> A declaration has a header, then partitions, protocols, endpoints and chains. {units} Every quantity carries its unit: cycles, ticks, milliseconds, kilobytes. {head} The header names the board, the profile, how long the application runs, where the safe state is, and the size of the event log. {part} Each partition names its level, its crate, its memory sizes, its three responses, and the peripherals it owns. Inside it go resources, per-task state, signals and tasks. {err} And every mistake is reported at the exact place, naming the rule it breaks.

*Animation, slide S10-1 · The shape of a declaration*
- **The device: the declaration's outline as nested brackets, each slot filling as the voice reaches it.** On "header," (1.12 s) a lilac frame, `rsk::app! { … }`, with an empty header line; nested item brackets open below it on "partitions," (2.08 s), "protocols," (3.04 s), "endpoints" (3.92 s) and "chains." (4.88 s).
- units (6.00 s): on "unit:" (7.52 s) a shelf of unit chips sets along the bottom, amber; the named ones lift slightly as said, `cycles` on "cycles," (8.52 s), `ticks` on "ticks," (9.16 s), `ms` on "milliseconds," (9.96 s), `KiB` on "kilobytes." (10.56 s), with `ns us s min h B MiB` beside them.
- head (11.84 s): the header line fills chip by chip: `target = qemu_mps2_an386 | nrf52840` on "board," (12.72 s), `profile = Ravenscar` on "profile," (13.52 s), `operating_duration` on "runs," (15.52 s), `safe_state` on "safe" (16.48 s), `log_capacity` on "log." (18.72 s).
- part (19.60 s): the partition bracket fills: `level` on "level," (20.96 s), `crate` on "crate," (21.76 s), `code ram stack` on "memory" (22.56 s), `fault overrun deadline_miss` on "responses," (24.16 s), `peripherals` on "peripherals" (25.20 s); inside it, `resource` on "resources," (27.84 s), `state` on "per-task" (28.80 s), `signal` on "signals" (30.16 s), `task` on "tasks." (30.72 s).
- err (31.76 s): a `task` line without its priority sets in the bracket; on "exact" (33.84 s) a red underline draws under exactly that span; on "rule" (35.76 s) the message hangs from it, `error: [PR-03] a Task declares exactly one Priority`.

**S10.2: One Partition, one Task**
- The header targets QEMU, runs for 100 ms, then calls `crate::halt`. One partition, `main`, at level C, with 32 KiB each of code and RAM, a 4 KiB stack, and its three responses.
- One piece of per-task state, a counter: only `tick` touches it, so it survives between Jobs and needs no lock. One task: every 10 ms, a 10 ms deadline, a 1 ms budget, lowest priority.
- Leave off a unit, and the error points at that number: a bare 10 that meant milliseconds to you and ticks to the generator is exactly the kind of bug the project exists to stop.

```rust
rsk::app! {
    target = qemu_mps2_an386, profile = Ravenscar, operating_duration = 100.ms(),
    safe_state = crate::halt, log_capacity = 16;

    partition main (level = C, crate = tutorial_part, code = 32.KiB(), ram = 32.KiB(), stack = 4.KiB(),
                    fault = RESTART_PARTITION, overrun = END_JOB, deadline_miss = RECORD_ONLY,
                    mit_threshold = 10) {
        peripherals = [];
        state tick.count: u32 = 0;
        task tick (periodic, period = 10.ms(), deadline = 10.ms(), budget = 1.ms(), priority = 1);
    }
}
```

*Voiceover (recorded, F33, 44.96 s; cues part 8.16 · state 17.52 · task 25.28 · unit 33.28):*
> Here's the smallest real application. The header targets QEMU, runs for a hundred milliseconds, and then calls halt. {part} One partition, main, at level C, with thirty-two kilobytes each of code and RAM, a four-kilobyte stack, and its three responses. {state} One piece of per-task state: a counter. Only tick touches it, so it survives between Jobs, and needs no lock. {task} And one task: every ten milliseconds, a ten-millisecond deadline, a one-millisecond budget, lowest priority. {unit} Leave off a unit, and the error points at that number. A bare ten that meant milliseconds to you, and ticks to the generator, is exactly the kind of bug this whole project exists to stop.

*Animation, slide S10-2 · One Partition, one Task*
- On "header" (2.88 s) the header lines write, with margin notes outside the card: *QEMU* beside `qemu_mps2_an386` on "QEMU," (3.60 s), *runs 100 ms* beside `100.ms()` on "hundred" (5.32 s), *then calls halt* beside `crate::halt` on "halt." (7.20 s).
- part (8.16 s): on "main," (9.36 s) the `partition main` lines write; notes light on `level = C` on "C," (10.40 s), `32.KiB()` twice on "thirty-two" (11.28 s), `4.KiB()` on "four-kilobyte" (14.32 s), and the three responses on "responses." (16.24 s).
- state (17.52 s): on "counter." (19.76 s) `state tick.count: u32 = 0;` writes; on "lock." (24.48 s) its note, *only `tick` touches it: no lock*.
- task (25.28 s): the `task tick` line writes and its attributes light in turn: `period = 10.ms()` on "every" (26.84 s), `deadline = 10.ms()` on "ten-millisecond" (28.48 s), `budget = 1.ms()` on "one-millisecond" (30.24 s), `priority = 1` on "lowest" (31.76 s).
- **The device: one bare number laid on two rulers.** unit (33.28 s): on "unit," (33.84 s) the `.ms()` falls off `period = 10.ms()`, and the bare `10` turns red; on "number." (35.68 s) a caret points at it. On "milliseconds" (38.00 s) a ruler in ms sets below the card, and 10 spans a long stretch of it; on "ticks" (39.44 s) a second ruler in ticks sets under it, where 10 ticks is a hairline sliver (*0.4 µs at 25 MHz*); on "stop." (44.52 s) a caption, *every number carries its unit*.

**S10.3: The body, and a safe state that checks itself**
- The partition crate pulls in its generated manifest and defines one function per task. The body's context holds exactly what the declaration gave it, here just the counter. It adds one, saturating (the prover will ask that nothing overflows), and prints a `T`.
- The system crate supplies the safe state: it peeks at the counter, prints a marker, and exits with success if there were exactly ten Jobs.
- It runs privileged, after every partition has stopped. Count the Jobs and compare with what the schedule predicts: every example checks itself this way.

```rust
tutorial_decl::rsk_partition_main!();

pub fn tick(mut cx: rsk_ctx::Tick) {
    cx.count.with(|c| *c = c.saturating_add(1));
    rsk::debug(&[b'T']);
}
// system crate (abridged)
pub fn halt() -> ! {
    let n = tutorial_part::rsk_state::TICK_COUNT.peek();
    hw::semihosting_write(b"\nRSK-SAFE-STATE\n");
    hw::semihosting_exit(if n == 10 { 0 } else { 1 });
}
```

*Voiceover (recorded, F34, 37.20 s; cues cx 5.84 · halt 18.96 · count 27.84):*
> The partition crate pulls in its generated manifest, and defines one function per task. {cx} The body gets a context holding exactly what the declaration gave it: here, just the counter. It adds one, saturating, because the prover will ask that nothing overflows, and prints a T. {halt} The system crate supplies the safe state. It peeks at the counter, prints a marker, and exits with success if there were exactly ten Jobs. {count} It runs privileged, after every partition has stopped. Count the Jobs, and compare with what the schedule predicts: every example checks itself this way.

*Animation, slide S10-3 · The body, and a safe state that checks itself*
- On "manifest," (2.24 s) a code card writes `tutorial_decl::rsk_partition_main!();`; on "function" (4.00 s) `pub fn tick(mut cx: rsk_ctx::Tick) {`.
- **The device: the context as an issued kit with exactly one item in it.** cx (5.84 s): on "context" (6.72 s) `cx` opens beside the card as a kit tray with many empty slots; on "counter." (11.28 s) one slot fills, `count`, and the rest stay empty. On "saturating," (13.48 s) the `saturating_add` line writes and a small counter gauge beside it, set at `u32::MAX`, stays pinned instead of wrapping; on "T." (18.00 s) `rsk::debug(&[b'T']);`.
- halt (18.96 s): on "system" (19.04 s) a second card, `pub fn halt() -> ! {`; `TICK_COUNT.peek()` lights on "peeks" (21.80 s), `RSK-SAFE-STATE` on "marker," (23.36 s), and `if n == 10 { 0 } else { 1 }` on "ten" (26.56 s).
- count (27.84 s): on "privileged," (28.32 s) the `halt` card's edge turns copper; on "stopped." (30.68 s) a small partition module beside it dims; on "Count" (31.48 s) ten `T` marks line up along a 100 ms strip above ten amber ↑; on "predicts:" (33.84 s) each `T` pairs with its ↑, *10 = 10*.

**S10.4: Wiring it in**
- The binary crate has no code of its own: `use rsk_entry as _;` and a build script that points the linker at the generated files (`../gen`, `-Tlink.x`, `--nmagic`). Copy it from the smallest existing app.
- Five small edits wire it into the workspace: add the crates, register them, give them a QEMU feature, add one feature to the kernel's entry crate so it binds your application (the one edit outside `apps/`), and turn that feature on.
- The existing apps show the pattern; expect to adjust a name on the first build.

*Voiceover (recorded, F35, 29.84 s; cues five 11.60 · pattern 25.28):*
> The binary crate has no code of its own: just a use of the kernel's entry crate, and a build script that points the linker at the generated files. Copy it from the smallest existing app. {five} Then five small edits wire it into the workspace. Add the crates, register them, give them a QEMU feature, add one feature to the kernel's entry crate so it binds your application, and turn that feature on. {pattern} The existing apps show the pattern. Expect to adjust a name on the first build.

*Animation, slide S10-4 · Wiring it in*
- On "binary" (0.16 s) `bin/` opens: `main.rs` with `use rsk_entry as _;`; on "script" (5.60 s) `build.rs`, whose three lines `../gen`, `-Tlink.x` and `--nmagic` light on "generated" (7.20 s); on "Copy" (8.96 s) a faint copy slides in from a caption, `apps/hil-stimulus/bin/build.rs`.
- **The device: a new module berthing with five umbilicals (*illustration*).** five (11.60 s): the four crates, drawn as one small module, glide up to the workspace's hull; one umbilical connects as each edit is said: *members* on "crates," (15.60 s), `[workspace.metadata.rsk.crates]` on "register" (16.56 s), `qemu-mps2` feature on "QEMU" (17.84 s), and on "kernel's" (20.56 s) a longer one reaching round to the copper kernel module, `app-<name>` in `rsk-entry`, *the one edit outside apps/*; on "turn" (23.80 s) the fifth, *bin enables it*, and the new module's lights come on.
- pattern (25.28 s): on "pattern." (26.56 s) a caption, *the existing apps show the pattern*; on "adjust" (27.92 s) one umbilical's label blinks amber, *expect to adjust a name*.

**S10.5: Read the summary, run it, and pause and try**
- Generate and read the summary: everything written in milliseconds has become an integer. 10 ms is 250,000 ticks of a 25 MHz time base (1 ms is 25,000 cycles). Code at `0x00030000`, RAM at `0x20008000`, the task on vector 36.
- Run it (`cargo xtask qemu --bin tutorial`): ten `T`s, the safe-state marker, a clean exit.
- *Change the period to 7 ms. How many `T`s now?* (4 s pause.) Releases at 0, 7, 14, … 98: fifteen. A 95 ms run at the old period gives ten again; delete the budget, and the error says every required attribute is declared up front.

*Voiceover (recorded, F36, 42.84 s; cues run 12.40 · pause 17.41 · rev 26.04 · more 32.44; gap 22.05–26.04 s):*
> Generate, and read the summary. Everything you wrote in milliseconds has become an integer: ten milliseconds is two hundred and fifty thousand ticks of a twenty-five megahertz time base. {run} Run it, and you get ten T's, the safe-state marker, and a clean exit. {pause} [curious] Your turn. Change the period to seven milliseconds. How many T's now? `<gap 4>` {rev} Releases at zero, seven, fourteen, all the way to ninety-eight. Fifteen. {more} Shorten the run to ninety-five milliseconds at the old period, and it's ten again. And delete the budget, and the error tells you that every required attribute is declared up front.

*Animation, slide S10-5 · Read the summary, run it, and pause and try*
- On "summary." (1.36 s) a lilac `summary.txt` panel sets at the left: code `0x00030000`, RAM `0x20008000`, each `32 KiB`, stack `4 KiB`, `tick` on vector 36. On "integer:" (5.28 s) the `10.ms()` chip from S10-2 turns into `250,000 ticks`; beside it, on "twenty-five" (10.00 s), the hand arithmetic, *10 ms × 25 MHz = 250,000*, and `1.ms()` ⇒ `25,000 cycles` under it.
- run (12.40 s): the downlink at the right prints `T` after `T`, counted to *10* on "ten" (13.60 s); `RSK-SAFE-STATE` on "safe-state" (14.64 s); `exit 0` in green on "clean" (16.08 s).
- pause (17.41 s): on "seven" (19.56 s) the period chip changes to `7.ms()`; on "now?" (21.52 s) a question line, *how many `T`s?*; then everything holds, the countdown ring runs from 22.05 s to 26.04 s in the top-right corner, and nothing else moves.
- **The device: the run's Release instants counted on a 100 ms strip.** rev (26.04 s): a strip from 0 to 100 ms; an ↑ lands at 0 on "Releases" (26.04 s), at 7 on "seven," (27.64 s), at 14 on "fourteen," (28.32 s), and the rest at an even pace to 98 on "ninety-eight." (29.80 s); on "Fifteen." (31.20 s) a count beside the strip, *15*.
- more (32.44 s): on "ninety-five" (33.40 s) the strip shortens to 95 ms and its marks re-space to every 10 ms, 0 to 90, and on "again." (36.52 s) the count reads *10*. On "budget," (38.32 s) `budget = 1.ms()` deletes from the task line, and on "declared" (41.76 s) the error line sets under it: `requires budget = … (PR-27: the required attributes are declared up front)`.

---


## S11. Timing in practice (~3.5 min) *[Steps 2–3]*

**S11.1: What the manifest gives you**
- The generated partition file (`gen/partition_main.rs`) is about seventy lines, and reading it once removes most of the mystery. It defines a context type per task (`rsk_ctx`), read-only state for the safe state (`rsk_state`), resource handles (`rsk_resources`), typestate modules for endpoints (`rsk_roles`), the board's clocks (`rsk_target`), and the Job wrappers the kernel calls (`rsk_jobs`, not for you).
- From a body you can use per-task state (`PerTask<T>`: `get`, `set`, `with`), the time base (`rsk::now()`), a millisecond converter (`rsk_target::ms(n)`), debug output (`rsk::debug`), and memory-mapped I/O inside your own windows (`rsk::mmio::read` / `write`).
- There's no sleep, no wait, no timer and no wall clock. Periodic behaviour comes from declaring a periodic task, and nothing else.

*Voiceover (recorded, F37, 38.16 s; cues mods 6.56 · api 20.08 · none 29.68):*
> Open the generated partition file once. It's about seventy lines, and it removes most of the mystery. {mods} It defines a context type per task, read-only state for the safe state, resource handles, type-state modules for endpoints, the board's clocks, and the Job wrappers the kernel calls. Those last ones aren't for you. {api} From a body, you can use per-task state, the time base, a millisecond converter, debug output, and memory-mapped I/O inside your own windows. {none} There's no sleep, no wait, no timer and no wall clock. Periodic behaviour comes from declaring a periodic task, and nothing else.

*Animation, slide S11-1 · What the manifest gives you*
- On "generated" (0.48 s) a lilac file, `gen/partition_main.rs`, unrolls down the left; on "seventy" (3.44 s) a tag, *≈ 70 lines*.
- mods (6.56 s): the file divides into labelled sections, each lighting as named: `rsk_ctx` on "context" (7.28 s), `rsk_state` on "read-only" (9.32 s), `rsk_resources` on "resource" (11.36 s), `rsk_roles` on "type-state" (12.56 s), `rsk_target` on "clocks," (15.28 s), `rsk_jobs` on "wrappers" (16.36 s); on "aren't" (18.96 s) `rsk_jobs` greys, *not for you*.
- api (20.08 s): at the right, a short column of what a body can call, each line writing as said: `PerTask<T>` (`get`, `set`, `with`) on "per-task" (21.60 s), `rsk::now()` on "time" (22.96 s), `rsk_target::ms(n)` on "millisecond" (24.00 s), `rsk::debug` on "debug" (25.52 s), `rsk::mmio::read / write` on "memory-mapped" (26.80 s), *inside your own windows*.
- **The device: a tool board of painted outlines with no tools on it.** none (29.68 s): below the column, a pegboard with four painted outlines, each empty, labelled as named: *sleep* on "sleep," (30.08 s), *wait* on "wait," (30.88 s), *timer* on "timer" (31.68 s), *wall clock* on "clock." (32.96 s). On "periodic" (35.84 s) a lilac chip, `periodic`, sets beside the board, *the only way*.

**S11.2: Busy for 3 ms, and what you can't write**
- To be busy for 3 ms, loop on the time base; but every loop also needs a bound the lint can see, or it has no worst-case time (`'busy: while rsk::now().wrapping_sub(start) < rsk_target::ms(3) && i < 10_000_000`; or annotate with `#[rsk::bounds('scan = 8)]`).
- Now the 1 ms budget is too small. On QEMU nothing happens; on the board the kernel cuts the Job after 1 ms and the counter never moves. Raise it to `4.ms()`.
- What you can't write, with the error for each: `async fn` (doesn't compile), keeping a lock's `&mut` (borrow error), locking twice (`E0499`), `static mut` (`[PR-05]`), an endless loop (`[PR-16]`), recursion (Link Checker), a task with no priority (`[PR-03]`). And `cargo xtask gen --check` tells you if `gen/` has drifted from the declaration.

*Voiceover (recorded, F38, 41.04 s; cues bud 9.52 · cant 23.52 · drift 36.24):*
> To be busy for three milliseconds, loop on the time base. But every loop also needs a bound the lint can see, or it has no worst-case time. {bud} Now the one-millisecond budget is too small. On QEMU nothing happens, since budgets aren't enforced. On the board, the kernel cuts the Job after one millisecond, and the counter never moves. Raise it to four. {cant} And here's what you can't write, with the error you get for each: an async function, keeping a lock's reference, locking twice, a static mut, an endless loop, recursion, and a task with no priority. {drift} And if the generated folder has drifted from the declaration, the check command tells you.

*Animation, slide S11-2 · Busy for 3 ms, and what you can't write*
- On "busy" (0.32 s) the loop's code writes across the top; on "time" (2.96 s) its first guard, `rsk::now().wrapping_sub(start) < rsk_target::ms(3)`, lights amber.
- **The device: the loop's second guard as a stop the lint can see.** On "bound" (5.68 s) the second guard, `&& i < 10_000_000`, lights green, and below the code a dashed loop track gains a solid stop block at its end; on "worst-case" (8.08 s) a *WCET* tag clips to the track, which it could not do before the stop was there.
- bud (9.52 s): a timetable Job 3 ms long under a 1 ms amber sleeve, with a two-way toggle above it, *QEMU | board*. On "QEMU" (12.72 s) the toggle sits on QEMU and the Job runs through, its sleeve dashed; on "board," (16.88 s) the toggle flips and the Job is clipped at 1 ms; on "moves." (21.20 s) a `count` readout beside it stays at 0. On "four." (22.64 s) the sleeve becomes `budget = 4.ms()` and covers the Job.
- cant (23.52 s): seven short code lines set in a column at the right, each meeting its error as named: `async fn` ⇒ *doesn't compile* on "async" (27.12 s); a kept `&mut` ⇒ *borrow error* on "keeping" (28.40 s); a second `lock` ⇒ `E0499` on "locking" (29.84 s); `static mut` ⇒ `[PR-05]` on "static" (31.12 s); `loop {}` ⇒ `[PR-16]` on "endless" (32.32 s); a self-call ⇒ *Link Checker* on "recursion," (33.32 s); no `priority` ⇒ `[PR-03]` on "priority." (35.20 s).
- drift (36.24 s): on "drifted" (37.80 s) a command line, `cargo xtask gen --check`, and on "tells" (40.24 s) its reply, *gen/ is stale: regenerate*.

**S11.3: The timing contract**
- Each timing attribute is a promise with a consequence: a release inside the MIT (`period` / `mit`) is deferred, and too many in a row is a fault; the `offset` just spreads releases out; a missed `deadline` triggers the deadline response; an exhausted `budget`, the overrun response; `priority` can be shared, and the earlier release goes first.
- The same numbers feed the analysis: they are the contract between your application and the proof.
- On the board, every slice of a Job counts against its budget, even its calls into the kernel; the demo's budgets went up after the first measurements.

*Voiceover (recorded, F39, 36.64 s; cues contract 21.92 · board 27.84):*
> Each timing attribute is a promise with a consequence. A release inside the M-I-T is deferred, and too many in a row is a fault. The offset just spreads releases out. A missed deadline triggers the deadline response; an exhausted budget, the overrun response. Priorities can be shared, and the earlier release goes first. {contract} The same numbers feed the analysis, so they're the contract between your application and the proof. {board} On the board, every slice of a Job counts against its budget, even its calls into the kernel. The demo's budgets went up after the first measurements.

*Animation, slide S11-3 · The timing contract*
- **The device: a three-column contract, the numbers in the middle, the kernel's consequence on the left, the analysis on the right.** On "promise" (1.60 s) a contract card sets centre with its middle column of attributes. The left column fills row by row: on "deferred," (5.60 s) `period / mit` ⇒ *deferred; too many in a row ⇒ fault*; on "offset" (9.36 s) `offset` ⇒ *spreads releases out*; on "deadline" (12.32 s) `deadline` ⇒ *the deadline_miss response*; on "budget," (15.52 s) `budget` ⇒ *the overrun response*; on "shared," (18.88 s) `priority` ⇒ *may be shared; earlier release first*.
- contract (21.92 s): on "analysis," (23.44 s) the right column fills at once, each number feeding a term, *T · D · C · priority*; on "contract" (25.04 s) the card's header writes, *contract*; on "proof." (26.96 s) two signature lines at its foot, *your application* and *the proof*.
- board (27.84 s): on "slice" (29.12 s) a Job block below the card splits into slices, including thin copper slivers for kernel calls; on "kernel." (32.80 s) all the slices slide together under one budget sleeve; on "up" (34.88 s) a small column of the demo's budgets steps upward, *after the first measurements*.

**S11.4: Two Tasks collide**
- A second task, `slow`, every 25 ms with 3 ms of work, below `tick`. With offset 5, `slow` runs 5–8 and no `tick` lands inside it.
- At offset 8, `tick`'s release at 10 lands in the middle of `slow`'s Job; `tick` is higher, so it preempts, and the downlink shows `s T S`. Swap the priorities: the `T` moves after the `S`, 1 ms late, still well inside its deadline.
- By hand, with the 3 ms of work: R_tick = 1; R_slow = 3 → 4 → 4. Give `slow` a 2 ms budget: QEMU still runs clean; on the board the Job is cut and the closing `S` never prints.

*Voiceover (recorded, F40, 49.04 s; cues eight 13.52 · swap 25.20 · hand 32.40 · bud 40.16):*
> Add a second task, slow, every twenty-five milliseconds, with three milliseconds of work, below tick. With an offset of five, slow runs from five to eight, and no tick lands inside it. {eight} Move it to eight, and tick's release at ten lands in the middle of slow's Job. Tick has the higher priority, so it preempts, and the terminal shows a T between slow's start and end markers. {swap} Swap the priorities, and the T moves after the S: one millisecond late, still well inside its deadline. {hand} By hand, tick's response time is one. Slow's starts at three, becomes four with one tick, and stays at four. {bud} Give slow a two-millisecond budget, and QEMU still runs clean. On the board, the Job is cut, and the closing S never prints.

*Animation, slide S11-4 · Two Tasks collide*
- On "slow," (1.68 s) two timetable lanes set: `tick` (P2, every 10 ms, 1 ms) above `slow` (P1, every 25 ms, 3 ms of work); on "below" (6.56 s) the priority tags light, `tick` above.
- **The device: `slow`'s Job dragged along the axis by its offset until a `tick` Release lands inside it.** On "five," (8.56 s) an offset handle on `slow`'s lane sits at 5 and its Job sits at 5–8; on "inside" (12.52 s) the gap between `tick`'s ↑ at 0 and 10 shows clear around it.
- eight (13.52 s): on "eight," (14.00 s) the handle slides to 8 and the Job moves with it, 8–11; on "ten" (15.52 s) `tick`'s ↑ at 10 now falls inside it; on "preempts," (20.32 s) `slow`'s block splits around a `tick` block; on "between" (22.72 s) the downlink beside the lanes prints `s T S`.
- swap (25.20 s): on "priorities," (25.76 s) the two lanes trade places; on "after" (27.44 s) the downlink line rewrites as `s S T`; on "late," (29.52 s) `tick`'s block sits 1 ms after its ↑, 10 ⇒ 11, with a green margin to its ▼.
- hand (32.40 s): on "hand," (32.64 s) a card, *by hand, with the 3 ms of work*: `R_tick = 1` on "one." (34.64 s); `R_slow`: *3* on "three," (36.40 s), *4* on "four" (37.44 s), *4* on "four." (39.36 s). bud (40.16 s): on "two-millisecond" (40.96 s) a 2 ms sleeve on `slow`; on "QEMU" (42.48 s) the run plays clean; on "board," (45.12 s) the Job is clipped at 2 ms, and on "never" (48.00 s) the closing `S` in the downlink greys out.

**S11.5: The event log, and where the Analyzer fits**
- The kernel keeps a log of events, and the safe state can walk it; a clean run has exactly two: operating time ended (10), safe state entered (18). The kinds met most often: 1 panic, 2 MemManage, 6 overrun, 7 deadline miss, 9 MIT violation, 16 restart, 17 stop, 19 Job ended.
- Give `slow` a 2 ms deadline: one deadline miss for each of its four releases. Make misses stop the partition: one miss, then a stop, and `tick`'s counter freezes too.
- The verification job runs the Analyzer on the same numbers and fails if any response time exceeds its deadline. Blocking comes from Critical Sections: a long one in a low task is a deadline problem for a high one. In the demo, `sensor`'s 8 ms section once put `control` exactly at its 10 ms deadline; it is 5 ms now.

*Voiceover (recorded, F41, 47.20 s; cues kinds 10.08 · miss 12.56 · verify 24.64 · block 31.92):*
> The kernel keeps a log of events, and the safe state can walk it. A clean run has exactly two: the operating time ended, and the safe state was entered. {kinds} These are the kinds you'll meet most often. {miss} Give slow a two-millisecond deadline, and there's a deadline miss for each of its four releases. Make misses stop the partition, and you get one miss, then a stop, and tick's counter freezes too. {verify} The verification job runs the Analyzer on the same numbers, and fails if any response time is longer than its deadline. {block} Blocking comes from Critical Sections: a long one in a low task is a deadline problem for a high one. In the demo, sensor's eight-millisecond section once put control exactly at its ten-millisecond deadline. It's five milliseconds now.

*Animation, slide S11-5 · The event log, and where the Analyzer fits*
- On "log" (0.96 s) a log strip sets at the top; on "walk" (3.24 s) a cursor walks along it; on "two:" (5.76 s) two entries, *10 operating end* on "operating" (6.72 s) and *18 safe state* on "entered." (9.20 s).
- **The device: a caution-and-warning panel, one tile per event kind, lit as the log fills.** kinds (10.08 s): on "kinds" (10.52 s) a slate panel of eight unlit tiles sets below the strip, *1 panic · 2 MemManage · 6 overrun · 7 deadline miss · 9 MIT violation · 16 restart · 17 stop · 19 Job ended* (*illustration*).
- miss (12.56 s): on "deadline," (14.24 s) `slow`'s ▼ moves to 2 ms on a small timetable; on "four" (16.88 s) tile 7 lights four times, *× 4*. On "stop" (18.96 s) a chip, `deadline_miss = STOP_PARTITION`; on "one" (20.72 s) tile 7 lights once, then tile 17 on "stop," (21.76 s); on "freezes" (23.28 s) `tick`'s counter beside it freezes, *same partition*.
- verify (24.64 s): on "verification" (24.72 s) a command line, `cargo xtask verify`, with the Analyzer reading the Task Model; on "longer" (30.16 s) its rule, *any R > D ⇒ fail*.
- block (31.92 s): on "Critical" (33.04 s) a low lane's section bar; on "high" (37.60 s) an arrow from it to a high lane's response bracket. On "eight-millisecond" (40.24 s) `sensor`'s section, 8 ms, pushes `control`'s response bracket right onto its 10 ms ▼; on "five" (45.80 s) the section shrinks to 5 ms and the bracket pulls back, a green margin opening.

---

## S12. Sharing for real (~2.1 min) *[Step 4]*

**S12.1: Declaring Resources, and lock as a closure**
- Two resources (`state`, `other`), a signal (`tick`), three tasks: `alpha` (P7) uses both resources and raises the signal, `beta` (P5) uses `state`, `gamma` (sporadic, P3) is released by the signal. The generator computes each ceiling from the tasks that use it: both come out at 7.
- In the body, `lock` takes a closure, and the closure is the Critical Section: `cx.state.lock(|s| *s += 1)`. The lock is a kernel call: it checks that this task declared the resource, raises the bar, runs the closure, and lowers the bar.
- Lock the same resource inside its own closure, and you get a borrow error at compile time (`E0499`), not a deadlock at run time.

*Voiceover (recorded, F42, 39.04 s; cues ceil 12.08 · lock 17.92 · nest 31.76):*
> Here are two resources, a signal, and three tasks. Alpha uses both resources and raises the signal; beta uses the state; and gamma is released by the signal. {ceil} The generator computes each ceiling from the tasks that use it. Both come out at seven. {lock} In the body, lock takes a closure, and the closure is the Critical Section. The lock is a kernel call: it checks that this task declared the resource, raises the bar, runs the closure, and lowers the bar again. {nest} Lock the same resource inside its own closure, and you get a borrow error at compile time, not a deadlock at run time.

*Animation, slide S12-1 · Declaring Resources, and lock as a closure*
- On "resources," (0.72 s) the declaration snippet sets at the left: `resource state`, `resource other`, `signal tick`, and the three task lines, which light on "Alpha" (4.08 s) (`resources = [state, other], raises = [tick]`), "beta" (7.60 s) (`resources = [state]`) and "gamma" (9.68 s) (`sporadic, signal = tick`).
- ceil (12.08 s): on "computes" (12.92 s) lines draw from `alpha` (7) and `beta` (5) to `state`, and from `alpha` alone to `other`; on "seven." (16.88 s) both resources' ceiling badges read *7*.
- **The device: the closure's braces drawn as the bar's rise and fall.** lock (17.92 s): `cx.state.lock(|s| *s += 1)` writes at the right, beside a small priority ladder; on "closure," (19.60 s) the closure's braces glow; on "Critical" (21.44 s) a bracket under it, *Critical Section*. On "checks" (25.20 s) a copper check mark against the declaration; on "raises" (27.68 s) a cursor crosses the opening brace and the ceiling bar rises to 7; on "runs" (28.96 s) `*s += 1` lights; on "lowers" (30.16 s) the cursor crosses the closing brace and the bar falls.
- nest (31.76 s): on "same" (32.24 s) a second `cx.state.lock(…)` writes inside the closure; on "borrow" (35.28 s) it underlines red, `E0499`, *borrow error at compile time*; on "deadlock" (37.60 s) a grey tag, *deadlock at run time*, is struck out.

**S12.2: The ceiling at work**
- Side by side with a mutex: `beta` takes `state` at 9; `alpha` is released at 10, and a middle task, `mid`, at 11.
- With a mutex: `alpha` blocks on the lock, `mid` barges in and runs for 5 ms, and `alpha` finishes at 18. With the ceiling: neither `alpha` nor `mid` may start while `beta` holds `state`; `beta` unlocks at 12, `alpha` runs at once and finishes at 13, then `mid` runs.
- `alpha`'s blocking is 2 ms, whatever `mid` does; the demo counts these moments as blocked releases (`blocked_releases`, via an `in_cs` flag). A resource can also carry an invariant for the prover (`invariant |v: u32| v@ <= 1`).

*Voiceover (recorded, F43, 41.68 s; cues mutex 11.36 · srp 19.44 · block 30.72 · inv 37.56):*
> Let's watch the ceiling work, side by side with a mutex. Beta takes the shared state at nine. Alpha is released at ten, and a middle task, mid, at eleven. {mutex} With a mutex, alpha blocks on the lock, mid barges in and runs for five milliseconds, and alpha finishes at eighteen. {srp} With the ceiling, neither alpha nor mid may start while beta holds the state. Beta unlocks at twelve, alpha runs at once and finishes at thirteen, then mid runs. {block} Alpha's blocking is two milliseconds, whatever mid does. The demo counts these moments as blocked releases. {inv} A resource can also carry an invariant, for the prover to check later.

*Animation, slide S12-2 · The ceiling at work*
- On "watch" (0.36 s) three timetable lanes set, `alpha` (7), `mid` (6), `beta` (5), on an axis from 8 to 20 ms (*our numbers*; Appendix A.2); on "nine." (5.84 s) `beta`'s block starts and takes `state`; on "ten," (7.84 s) `alpha`'s ↑; on "eleven." (10.40 s) `mid`'s ↑.
- **The device: a replay over the ghost.** mutex (11.36 s): the run plays with a mutex: on "blocks" (12.80 s) `alpha`'s lane greys at 10; on "barges" (14.40 s) `mid`'s block grows 11–16; on "eighteen." (18.36 s) `beta` finishes 16–17 and `alpha` runs 17–18, *response 8 ms*.
- srp (19.44 s): the mutex run fades to a faint ghost, and on "ceiling," (19.68 s) the same lanes replay over it under the ceiling bar; on "neither" (20.48 s) the ↑ of `alpha` and `mid` wait under the bar; on "twelve," (25.44 s) `beta` unlocks and the bar drops; on "thirteen," (28.24 s) `alpha` runs 12–13; on "mid" (29.52 s) `mid` runs 13–18. `alpha`'s finish mark slides from the ghost's 18 back to 13, *response 3 ms*.
- block (30.72 s): on "two" (31.76 s) an amber bracket spans 10–12, *blocking 2 ms*; on "whatever" (32.96 s) `mid`'s ghost block stretches and the bracket stays put; on "blocked" (36.08 s) a counter, `blocked_releases`, steps up by one, with a small `in_cs` flag lit on `beta`'s section.
- inv (37.56 s): on "invariant," (39.12 s) a small tag on `state`, `invariant |v: u32| v@ <= 1`, *for the prover, later*.

**S12.3: Signals**
- A signal is the software way to release a sporadic task: `alpha` calls `cx.tick.raise()`, and `gamma` is released. If `gamma` is more urgent than `alpha`, it runs at once; if less, after `alpha`'s Job ends.
- Raise inside `gamma`'s MIT and the release is deferred: `raise` returns `false`, so the raiser knows, and the log records it (kind 9). Too many in a row, and the partition's fault response fires.
- In the demo, `control` raises every 30 ms against `echo`'s 20 ms MIT: every raise accepted. Every 10 ms against a 5 ms MIT is fine too; make it 15 ms, and some raises are deferred.

*Voiceover (recorded, F44, 44.32 s; cues when 7.44 · defer 14.96 · demo 27.76):*
> A signal is the software way to release a sporadic task. Alpha calls raise, and gamma is released. {when} If gamma is more urgent than alpha, it runs at once. If it's less urgent, it runs after alpha's Job ends. {defer} Raise inside gamma's M-I-T, and the release is deferred: raise returns false, so the raiser knows, and the log records it. Too many in a row, and the partition's fault response fires. {demo} In the demo, control raises every thirty milliseconds, against echo's twenty-millisecond M-I-T, so every raise is accepted. Raising every ten milliseconds against a five-millisecond M-I-T is fine too. Make it fifteen, and some raises are deferred.

*Animation, slide S12-3 · Signals*
- On "signal" (0.16 s) a heading; on "raise," (4.80 s) an arrow fires from `alpha`'s lane to `gamma`'s; on "released." (6.32 s) `gamma`'s ↑ lands.
- when (7.44 s): on "urgent" (8.52 s) `gamma`'s lane sits above `alpha`'s and its block runs at once, splitting `alpha`'s; on "less" (11.48 s) the lanes swap and `gamma`'s block waits until `alpha`'s ends, starting on "ends." (13.92 s).
- defer (14.96 s): on "inside" (15.52 s) a raise lands inside `gamma`'s amber MIT bracket; on "deferred:" (18.20 s) its ↑ slides to the bracket's end; on "false," (20.08 s) a small `false` travels back up the arrow to `alpha`; on "log" (22.24 s) a log entry, *9 MIT violation*; on "fires." (26.72 s) the module's hull tints red, *fault response*.
- **The device: a comb of raises laid over a comb of MIT windows.** demo (27.76 s): on "thirty" (29.96 s) a comb draws along the bottom, one tooth every 30 ms, *control's raises*; on "twenty-millisecond" (32.24 s) a 20 ms MIT window opens behind each tooth; on "accepted." (35.20 s) no tooth falls inside a window, and all turn green. On "five-millisecond" (38.48 s) the comb re-spaces to 10 ms with 5 ms windows: still all green; on "fifteen," (41.68 s) the windows widen to 15 ms, and on "deferred." (43.68 s) some teeth now fall inside one and turn amber, *some deferred*.

---

## S13. Interrupts, walls and conversations (~3.9 min) *[Step 5]*

**S13.1: An interrupt-released Task**
- A partition lists the peripherals it owns; each becomes an MPU window only that partition can reach, and the kernel owns the rest (QEMU: `CMSDK_TIMER0`, `CMSDK_TIMER1`, `CMSDK_DUALTIMER`, `CMSDK_UART0`, `CMSDK_UART1`, `CMSDK_GPIO0`).
- part1 owns the dual timer (`peripherals = [CMSDK_DUALTIMER]`), a 4 KiB window at `0x40002000`, and `pulse` is bound to its interrupt with a 15 ms MIT. When it fires, the kernel's intake handler takes it, timestamps it, masks the line, checks the MIT, and releases `pulse`.
- The Job acknowledges the event in the timer itself (`TIMER1_INTCLR`), because the kernel knows nothing about the timer's registers. The timer ticks every 18 ms, longer than the MIT, so every event is accepted.

*Voiceover (recorded, F45, 40.56 s; cues own 10.72 · intake 19.60 · ack 28.08):*
> A partition lists the peripherals it owns. Each becomes a window in the memory protection unit that only that partition can reach, and the kernel owns the rest. {own} Here, part one owns the dual timer, a four-kilobyte window, and pulse is bound to its interrupt, with a fifteen-millisecond M-I-T. {intake} When it fires, the kernel's intake handler takes it, timestamps it, masks the line, checks the M-I-T, and releases pulse. {ack} The Job acknowledges the event in the timer itself, because the kernel knows nothing about the timer's registers. The timer ticks every eighteen milliseconds, longer than the M-I-T, so every event is accepted.

*Animation, slide S13-1 · An interrupt-released Task*
- On "peripherals" (1.36 s) the station plan (recurring 3) returns, with a row of slate peripherals along its lower edge; on "window" (4.00 s) a porthole opens in a module's wall onto one of them; on "rest." (9.44 s) the unowned peripherals draw in behind the copper kernel module.
- own (10.72 s): on "part" (11.20 s) the sand module lights, *part1*; on "dual" (12.16 s) its porthole opens onto `CMSDK_DUALTIMER`; on "four-kilobyte" (13.32 s) a tag, *4 KiB window at `0x40002000`*; on "pulse" (15.16 s) `pulse`'s task line binds to the timer's interrupt; on "fifteen-millisecond" (17.20 s) `mit = 15.ms()`.
- **The device: an event token collecting five marks on its way to `pulse`.** intake (19.60 s): on "fires," (19.92 s) a token leaves the timer along a copper path; copper marks print on it as each step is said: *taken* on "takes" (22.08 s), a time on "timestamps" (23.12 s); on "masks" (23.88 s) a shutter drops over the line behind it; *MIT ✓* on "checks" (25.20 s); and on "releases" (26.56 s) it becomes `pulse`'s ↑ on a timetable lane.
- ack (28.08 s): on "acknowledges" (28.60 s) `pulse`'s Job reaches through its porthole and writes `TIMER1_INTCLR`; on "nothing" (32.16 s) the kernel module's view of the timer shows a blank panel. On "eighteen" (35.60 s) a second token arrives 18 ms after the first, after the shutter has lifted, and passes; on "accepted." (39.76 s) a third does the same.

**S13.2: Too often, and why 15 ms**
- Make the timer fire every 10 ms, faster than the MIT, and events start getting deferred: `pulse` runs less often, and every other task keeps its deadlines. The kernel is protecting the system from a peripheral that fires too often.
- Why a 15 ms deadline for a Job of well under a millisecond? `sensor`, above it, can run for several milliseconds first with its section held, and `control` can land twice. A 2 ms deadline gave a miss every time they met; 10 ms made the Analyzer reject the set.
- Today's analysis gives about 12.8 ms, on placeholder timing: under 15. Response-time analysis tells you the deadline you can actually promise. On the nRF52840 board the same task is released by a pin edge (GPIOTE, P1.01).

*Voiceover (recorded, F46, 52.72 s; cues why 16.48 · tried 30.40 · today 36.40):*
> Make the timer fire every ten milliseconds, faster than the M-I-T, and events start getting deferred. Pulse runs less often, and every other task keeps its deadlines. That's the kernel protecting the system from a peripheral that fires too often. {why} So why does pulse, whose Job takes well under a millisecond, have a fifteen-millisecond deadline? Because sensor, above it, can run for several milliseconds first, with its section held, and control can land twice. {tried} Two milliseconds gave a miss every time they met. Ten made the Analyzer reject the set. {today} Today's analysis gives about twelve point eight milliseconds, on placeholder timing: under fifteen. Response-time analysis is telling you the deadline you can actually promise. On the N-R-F fifty-two eight-forty board, the same task is released by a pin edge instead.

*Animation, slide S13-2 · Too often, and why 15 ms*
- On "ten" (1.52 s) tokens leave the timer every 10 ms; on "deferred." (6.20 s) those that reach the shutter while it is down wait behind it (callback S13-1); on "less" (7.84 s) `pulse`'s Job count beside the lane ticks more slowly; on "deadlines." (10.44 s) the six other lanes above it keep every ▼ green; on "protecting" (12.56 s) a caption, *the kernel protects the rest*.
- **The device: one worst-case run, with the deadline flag tried at three places.** why (16.48 s): the lanes reduce to three, `control`, `sensor`, `pulse`; on "pulse," (17.04 s) `pulse`'s Job, a thin sliver, *< 1 ms*; on "fifteen-millisecond" (20.44 s) its ▼ at 15. On "sensor," (23.04 s) from `pulse`'s ↑, `sensor`'s block runs first, its section held; on "twice." (29.28 s) two `control` blocks land, and `pulse`'s sliver is pushed far along the window.
- tried (30.40 s): on "Two" (30.40 s) the ▼ jumps to 2 ms, red, *missed*; on "Ten" (33.52 s) it jumps to 10, red, *Analyzer: rejected*.
- today (36.40 s): on "twelve" (38.08 s) `pulse`'s finish is marked, *≈ 12.8 ms (placeholder timing)*; on "fifteen." (41.68 s) the ▼ returns to 15, green ✓; on "promise." (46.24 s) a caption, *the deadline you can promise*; on "pin" (51.52 s) a footnote card, *nRF52840: released by a GPIOTE edge on P1.01*.

**S13.3: A second Partition, and a stray write**
- A second partition is just another partition block, with its own crate, its own manifest and its own memory. Partitions share nothing; the only way across is an endpoint.
- When a task in the level-B partition writes to the timer that part1 owns (`rsk::mmio::write(0x4000_2000, 0)`), it hits a wall: a MemManage fault (kind 2), charged to the writer; its own response applies, and part1 carries on as if nothing happened.

*Voiceover (recorded, F47, 24.00 s; cues write 11.52 · fault 16.32):*
> A second partition is just another partition block, with its own crate, its own manifest and its own memory. Partitions share nothing; the only way across is an endpoint. {write} So when a task in the level-B partition writes to the timer that part one owns, {fault} it hits a wall. The fault is charged to the writer, its own response applies, and part one carries on as if nothing happened.

*Animation, slide S13-3 · A second Partition, and a stray write*
- On "second" (0.32 s) a rose module berths beside the sand one, *part2 · level B*; its tags clip on as named, *own crate* on "crate," (3.60 s), *own manifest* on "manifest" (4.56 s), *own memory* on "memory." (5.84 s). On "nothing;" (7.84 s) the hatches between all modules seal; on "endpoint." (10.32 s) the copper pass-through port (callback S7-1) lights as the only opening.
- **The device: a write that crosses into another module's window and rebounds as a colour-split shock.** write (11.52 s): on "writes" (13.76 s) a rose Task's arrow, `rsk::mmio::write(0x4000_2000, 0)`, reaches toward part1's timer porthole.
- fault (16.32 s): on "wall." (16.80 s) it strikes the sand module's hatch rim and `chromaticAberration` splits the rose module's layer into colour fringes, on a dark backing, for about 1.5 s; on "charged" (18.32 s) a red slip, *kind 2 · MemManage*, travels back along the arrow and pins to the rose module; on "response" (20.00 s) the rose module runs its own response and dims briefly; on "carries" (22.00 s) `pulse`'s lane in the sand module keeps its rhythm.

**S13.4: A plain Endpoint**
- A real endpoint, from `control` to `log`: `endpoint telemetry: u32 { ctl => part0.control, sink => part1.log ops = 4 } capacity = 4, payload = 4;`
- `control` sends its count every 10 ms; `log` drains up to four every 40 ms. Four messages pile up between drains, so capacity 4 is exactly enough. At capacity 2, two sends a period are refused; `control` is never delayed, it just learns the message wasn't taken. If the other side restarts, it is told that too (`PeerChanged`).
- Because this channel can carry data from level C up to level A, the receiving role names a validation function (`validate = crate::f`, a total `fn(&T) -> bool`), and a rejected message counts as a fault of the sender.

*Voiceover (recorded, F48, 36.24 s; cues flow 3.76 · cap2 15.60 · val 26.72):*
> Here's a real endpoint, from control to log. {flow} Control sends its count every ten milliseconds, and log drains up to four messages every forty. Four messages pile up between drains, so a capacity of four is exactly enough. {cap2} Make it two, and two sends a period are refused. Control is never delayed: it just learns its message wasn't taken. And if the other side restarts, it's told that too. {val} Because this channel can carry data from level C up to level A, the receiving role names a validation function, and a rejected message counts as a fault of the sender.

*Animation, slide S13-4 · A plain Endpoint*
- On "endpoint," (0.88 s) the declaration line writes across the top; its ends light, `part0.control` on "control" (2.00 s) and `part1.log` on "log." (2.80 s).
- **The device: the port's fill level as a sawtooth.** flow (3.76 s): a plot draws below, *messages waiting* against time, 0–80 ms; on "sends" (4.24 s) the line steps up one slot every 10 ms; on "drains" (7.36 s) it drops to zero at 40 and 80; on "pile" (10.88 s) its teeth reach 4; on "exactly" (14.16 s) a dashed capacity line at 4 touches the tooth tops, *exactly enough*.
- cap2 (15.60 s): on "two," (16.16 s) the capacity line drops to 2; on "refused." (18.08 s) each tooth flattens at 2 and two red dots spill above it per period, *refused*; on "delayed:" (20.40 s) `control`'s lane under the plot runs with no gap; on "restarts," (24.16 s) a small tag on the `ctl` end, `PeerChanged`.
- val (26.72 s): on "level" (28.64 s) a *C ⇒ A* arrow along the channel; on "validation" (32.12 s) a probe at the `ctl` end, `validate = crate::f`, *a total `fn(&T) -> bool`*; on "sender." (35.52 s) a rejected card turns red and its fault tag pins to the sand side.

**S13.5: A Protocol in code**
- Each Job takes the role's state out of its slot, does one step, and stores the next state back.
- In state 0, send a request: on success you hold a state-1 value; on failure the state-0 value comes back inside the error, so nothing is lost. In state 1, try to receive: a reply takes you back to 0; an empty box or a bad message hands state 1 back; if the other partition restarted, the conversation starts over.
- Every arm ends in a state that is stored, and b mirrors it. Use a state twice, or call a method it doesn't have, and it won't compile; forget to store it, and the kernel logs a protocol violation (kind 12).

```rust
pub fn alpha(mut cx: rsk_ctx::Alpha) {
    let next = match cx.ping.take(State::Empty) {
        State::S0(a) => match a.send_req(1) {
            Ok(a1) => State::S1(a1),
            Err(NotSent::Full(a0)) | Err(NotSent::Refused(a0)) | … => State::S0(a0),
        },
        State::S1(a) => match a.try_recv() {
            Ok(RecvS1::Rep(_, a0)) => State::S0(a0),
            Err(NotReceived::Empty(a1)) | … | Err(NotReceived::Rejected(a1)) => State::S1(a1),
            Err(NotReceived::PeerChanged(a0)) => State::S0(a0),
        },
        other => other,
    };
    cx.ping.store(next);
}
```

*Voiceover (recorded, F49, 45.20 s; cues s0 8.96 · s1 20.00 · store 32.72):*
> Here's the Ping protocol in code. Each Job takes the role's state out of its slot, does one step, and stores the next state back. {s0} In state zero, send a request. On success, you hold a state-one value. On failure, the state-zero value comes back inside the error, so nothing is lost. {s1} In state one, try to receive. A reply takes you back to zero. An empty box or a bad message hands state one back. And if the other partition restarted, the conversation starts over. {store} Every arm ends in a state that gets stored, and b mirrors it. Use a state twice, or call a method it doesn't have, and it won't compile. Forget to store it, and the kernel logs a protocol violation.

*Animation, slide S13-5 · A Protocol in code*
- **The device: every arm's road leads back to the slot.** On "Ping" (0.48 s) the code card sets at the left (abridged as shown); on "takes" (3.28 s) a small slot draws beside `cx.ping.take(..)` and a state token lifts out of it; on "stores" (6.88 s) a faint return road draws from the bottom of the card back to the slot, beside `cx.ping.store(next)`.
- s0 (8.96 s): `State::S0(a) => match a.send_req(1)` lights; on "success," (11.68 s) the token rides the `Ok(a1)` arm as an `S1` token; on "failure," (14.64 s) the `Err(…(a0))` arm lights and the `S0` token rides inside an envelope marked *error*; on "lost." (19.04 s) the envelope opens at the road's end and the token is whole.
- s1 (20.00 s): on "receive." (21.72 s) `a.try_recv()` lights; on "reply" (22.64 s) the `Rep` arm carries an `S0` token; on "empty" (24.96 s) the `Empty | … | Rejected` arm carries `S1` back; on "restarted," (29.68 s) the `PeerChanged` arm carries a fresh `S0`, *starts over*.
- store (32.72 s): on "stored," (34.64 s) all the arms' roads join and run into the slot; on "mirrors" (35.92 s) a smaller mirrored card for role b sets at the right; on "twice," (37.68 s) and "doesn't" (39.36 s) two misuse lines under it underline red, *won't compile*; on "Forget" (41.60 s) the road stops short and the slot stays empty, and on "violation." (44.32 s) a copper log entry, *12 protocol violation*.

**S13.6: Starting from a skeleton**
- The generator also writes a skeleton for every role (`gen/skeletons/ping_a.rs`): an arm for every state, every message and every way a step can fail, with a `todo!()` wherever the decision is yours. It compiles as it stands.
- Copy it and fill in the to-dos one at a time; every error arm stays as generated.
- No build reads the skeleton folder, and it is rewritten on every change; when the protocol changes, the fresh skeleton shows which states your copy now has to cover. The same machinery handles three-party protocols (`triangle`), gating one role on another (`after =`), and chain deadlines (`chain`).

*Voiceover (recorded, F50, 37.60 s; cues fill 15.84 · copy 21.52 · more 31.44):*
> You don't have to write that match from nothing. The generator also writes a skeleton for every role: an arm for every state, every message, and every way a step can fail, with a to-do wherever the decision is yours. It compiles as it stands. {fill} Copy it, and fill in the to-dos one at a time. Every error arm stays as generated. {copy} No build reads the skeleton folder, and it's rewritten on every change. So when the protocol changes, the fresh skeleton shows you which states your copy now has to cover. {more} The same machinery handles three-party protocols, gating one role on another, and chain deadlines.

*Animation, slide S13-6 · Starting from a skeleton*
- On "skeleton" (4.20 s) a lilac card, `gen/skeletons/ping_a.rs`, sets at the left; its arms draw in as named, *every state* on "state," (7.12 s), *every message* on "message," (8.08 s), *every failure* on "fail," (10.08 s); on "to-do" (11.04 s) `todo!()` slots light amber; on "compiles" (13.92 s) a green tag, *compiles as it stands*.
- fill (15.84 s): on "Copy" (15.84 s) a copy slides out to the right, into `part/`; on "fill" (16.64 s) its `todo!()`s fill one at a time (`send_req(1)`, the `Rep` stored in `state`), and the `allow` line goes with the last; on "error" (19.28 s) the error arms stay outlined, *as generated*.
- **The device: the fresh skeleton laid over the copy as a stencil.** copy (21.52 s): on "No" (21.52 s) a tag on the skeleton folder, *no build reads this*; on "rewritten" (24.04 s) the skeleton card refreshes; on "changes," (26.80 s) the protocol gains a state; on "fresh" (27.68 s) the new skeleton slides over the copy as a translucent stencil; on "cover." (30.64 s) the arms the copy lacks show through as amber outlines.
- more (31.44 s): three small chips set along the bottom: `triangle` on "three-party" (32.80 s), `after =` on "gating" (34.32 s), `chain` on "chain" (36.40 s).

---

## S14. The whole system (~3.6 min) *[Step 6]*

**S14.1: The demo**
- The demo (`apps/p1-demo`) puts everything together: three partitions at three levels, seven tasks, shared resources with invariants, a signal, a timer-driven task, a floating-point task, a DMA request, five endpoints (one plain, four protocol), and an end-to-end deadline.
- The seven tasks by priority: `control` 7, `echo` 6, `sensor` 5, `pulse` 4, `filter` 3, `log` 2, `sampler` 1. Rate-monotonic, with sporadic tasks slotted in by their MIT, and one deliberate exception: `pulse` sits below `sensor`.
- The most trusted partition may finish an overrunning Job (`RECORD_AND_CONTINUE`); the others are cut off (`END_JOB`). Every message travelling upward is validated. Nearly every number in the declaration was changed at least once, after a measurement or an analysis.

*Voiceover (recorded, F51, 45.44 s; cues tasks 16.72 · rm 19.68 · resp 30.72):*
> The demo puts everything together: three partitions at three levels, seven tasks, shared resources with invariants, a signal, a timer-driven task, a floating-point task, a DMA request, five endpoints, and an end-to-end deadline. {tasks} Here are the seven tasks, by priority. {rm} The priorities are rate-monotonic, with sporadic tasks slotted in by their M-I-T, and one deliberate exception: pulse sits below sensor, on purpose. {resp} The most trusted partition may finish an overrunning Job; the others are cut off. Every message travelling upward is validated. And nearly every number in this declaration was changed at least once, after a measurement or an analysis.

*Animation, slide S14-1 · The demo*
- On "together:" (1.44 s) three modules set, sky, rose and sand, with level tags on "three" (2.44 s); items drop into them as named: seven task tokens on "seven" (4.56 s), two resources on "resources" (6.40 s), a signal on "signal," (8.00 s), a timer porthole on "timer-driven" (8.80 s), an FPU chip on "floating-point" (10.32 s), a DMA arm on "DMA" (11.84 s), five ports on "five" (13.28 s), and an amber thread through three tasks on "end-to-end" (14.64 s).
- tasks (16.72 s): on "seven" (17.20 s) the seven-task table builds row by row beside the priority ladder, each task on its rung (task, partition, priority, release).
- **The device: the tasks sorting themselves by period, with `pulse` stepping below where its MIT would put it.** rm (19.68 s): on "rate-monotonic," (20.64 s) a period or MIT tag lights on each row, 10, 20, 20, 15, 25, 40, 100; on "slotted" (23.16 s) the sporadic rows, `echo` (20) and `pulse` (15), show where their MIT alone would put them; on "exception:" (26.44 s) `pulse` lifts toward the rung its 15 ms would earn, above `echo` and `sensor`, and on "below" (28.16 s) settles back under `sensor`, tagged *on purpose*.
- resp (30.72 s): on "trusted" (31.24 s) the sky module's tag, `RECORD_AND_CONTINUE`; on "cut" (35.16 s) the others', `END_JOB`; on "upward" (37.52 s) arrows from sand to rose and sky, each with a small probe at its end; on "changed" (41.96 s) most numbers in the table blink once, and a caption sets, `apps/p1-demo/decl/src/lib.rs`, *changed after a measurement or an analysis*.

**S14.2: The run, decoded**
- Each letter is a Job finishing: A control, E echo, B sensor, D pulse, F filter, C log, G sampler.
- At 0 ms `control`, `filter`, `log` and `sampler` all run, in priority order; then `control` again at 10. The safe state checks every counter against the schedule's prediction: twenty `control` Jobs, nine blocked releases, eight `filter` Jobs and more, ending in `RSK-OK`.
- With the flood option (`cargo xtask qemu --flood`) every reply is invalid: the lower partition is rejected and restarted again and again, and `control` keeps every deadline. Temporal partitioning, made concrete.

*Voiceover (recorded, F52, 47.60 s; cues zero 14.96 · count 23.44 · flood 34.96):*
> Now the letters make sense. Each one is a Job finishing: A is control, E is echo, B sensor, D pulse, F filter, C log, and G sampler. {zero} At zero milliseconds, control, filter, log and sampler all run, in priority order. Then control again, at ten. {count} The safe state checks every counter against what the schedule predicts: twenty control Jobs, nine blocked releases, eight filter Jobs, and more, ending in R-S-K OK. {flood} And with the flood option, every reply is invalid. The lower partition is rejected and restarted, again and again, and control keeps every deadline. That's temporal partitioning, made concrete.

*Animation, slide S14-2 · The run, decoded*
- On "letters" (0.48 s) the downlink replays the run at the left (callback S0-2); a legend pins beside it, one key per letter as said: *A control* on "control," (5.32 s), *E echo* on "echo," (6.72 s), *B sensor* on "sensor," (8.08 s), *D pulse* on "pulse," (9.60 s), *F filter* on "filter," (10.96 s), *C log* on "log," (12.40 s), *G sampler* on "sampler." (13.84 s).
- zero (14.96 s): on "zero" (15.20 s) the first four letters, `A F C G`, drop from the downlink onto their lanes at 0 ms; on "priority" (19.76 s) they line up one after another, highest first; on "ten." (22.56 s) the next `A` lands at 10 ms.
- count (23.44 s): on "counter" (25.00 s) a list of counters sets, each beside its predicted value; they light green as said, `control=20` on "twenty" (27.36 s), `blocked_releases=9` on "nine" (28.80 s), `filter=8` on "eight" (30.44 s); on "OK." (33.92 s) `RSK-OK`.
- **The device: one module blinking through restarts while `control`'s lane holds steady.** flood (34.96 s): on "flood" (35.36 s) a command line, `cargo xtask qemu --flood`; on "invalid." (37.20 s) every reply card arriving at the sky module turns red; on "restarted," (40.12 s) the sand module, which sends the replies, blinks dark and light again and again, a restart counter climbing beside it; on "deadline." (43.76 s) `control`'s lane above keeps every ▼ green; on "concrete." (46.88 s) a caption, *temporal partitioning*.

**S14.3: The Analyzer's verdict**
- The Analyzer's verdict on the most urgent task, `control`: its own work (C 25,000), the blocking from `sensor`'s Critical Section (B 212,500) and the kernel's overheads (12,200) come to 249,700 cycles, against a deadline of 250,000.
- 300 cycles of slack: 12 microseconds. PASS, at 89% utilisation.
- But notice the stamp: placeholder timings. The real numbers come from measuring the hardware. The report is filed with the rest of the evidence (`target/xtask-verify/evidence/`, `analysis-rta-*`), and the Analyzer can be rerun by hand (`cargo run -p rsk-analyzer`, with `--placeholders` or measured records).

*Voiceover (recorded, F53, 35.20 s; cues slack 16.40 · stamp 24.00 · where 30.52):*
> Here's the Analyzer's verdict on the most urgent task, control. Its own work, the blocking from sensor's critical section, and the kernel's overheads come to two hundred and forty-nine thousand seven hundred cycles, against a deadline of two hundred and fifty thousand. {slack} That's three hundred cycles of slack: twelve microseconds. It passes, at eighty-nine percent utilisation. {stamp} But notice the stamp. These are placeholder timings. The real numbers come from measuring the hardware. {where} The report is filed with the rest of the evidence, and you can rerun the Analyzer by hand.

*Animation, slide S14-3 · The Analyzer's verdict*
- On "control." (3.44 s) a report card for `control` sets at the left; its terms write as said: `C 25,000` on "work," (5.12 s), `B 212,500` *(sensor's Critical Section)* on "blocking" (5.96 s), `overheads 12,200` on "overheads" (8.88 s); on "forty-nine" (10.68 s) they sum to `R = 249,700 cycles`; on "fifty" (15.12 s) `D = 250,000`.
- **The device: a slack too thin to see until the camera dives into it.** slack (16.40 s): a long bar across the lower half, 0 to 250,000, filled with R almost to its end; on "three" (16.76 s) the camera pushes in on the bar's right end until a green sliver fills the frame, *300 cycles*; on "twelve" (18.88 s) a tag, *= 12 µs at 25 MHz*; on "passes," (20.72 s) the camera pulls back, *PASS*, and on "eighty-nine" (21.76 s) *utilisation 89%*.
- stamp (24.00 s): on "stamp." (24.72 s) a large amber stamp lands across the card, *PLACEHOLDER TIMING: NOT EVIDENCE*; on "hardware." (29.44 s) a small slate rig icon beside it, *real numbers: measured*.
- where (30.52 s): on "filed" (31.20 s) a caption, `target/xtask-verify/evidence/` (`analysis-rta-*`); on "hand." (34.56 s) a command line, `cargo run -p rsk-analyzer … --placeholders`.

**S14.4: On the hardware**
- The same declaration has a board variant for the nRF52840 (`decl/src/nrf52840.rs`, feature `nrf52840`), generated into its own folder (`gen-nrf52840/`). A rig of two or three development kits and a logic analyzer drives it (`hil-rig.toml`).
- It can flash and run (`--spike-only`), measure release latency against a stimulus board (`--release-timing`), inject faults (`--response`), check isolation (`--isolation`), and measure the kernel's own costs (`--cycles`). Those measurements become the records the Analyzer reads (`docs/hil/`).
- The isolation suite: every partition tries every forbidden access, to every other partition and to the kernel, and each one must fault.

*Voiceover (recorded, F54, 36.00 s; cues rig 7.20 · modes 11.60 · rec 20.92):*
> The same declaration has a board variant for the N-R-F fifty-two eight-forty, generated into its own folder. {rig} A rig of two or three development kits and a logic analyzer drives it. {modes} It can flash and run, measure release latency against a stimulus board, inject faults, check isolation, and measure the kernel's own costs. {rec} Those measurements become the records the Analyzer reads. And the isolation suite is worth knowing about even without the hardware: every partition tries every forbidden access, to every other partition and to the kernel, and each one must fault.

*Animation, slide S14-4 · On the hardware*
- On "variant" (2.00 s) a second declaration card slides out from behind the first, `decl/src/nrf52840.rs` (feature `nrf52840`); on "folder." (6.28 s) its own tray, `gen-nrf52840/`.
- rig (7.20 s): on "rig" (7.40 s) a slate rig draws along the bottom, two development kits, a faint third, and a logic analyzer, wired (*illustration*; `hil-rig.toml`).
- modes (11.60 s): five command chips set above the rig as said: `--spike-only` on "flash" (12.12 s), `--release-timing` on "latency" (14.04 s), `--response` on "inject" (16.20 s), `--isolation` on "isolation," (17.52 s), `--cycles` on "costs." (19.84 s). rec (20.92 s): on "records" (22.24 s) record cards flow from the rig to a slate *Analyzer* tag, `docs/hil/`.
- **The device: the isolation matrix, every module against every other, each cell a forbidden access that must fault.** On "isolation" (24.48 s) a grid sets at the right, the three partitions and the kernel on both axes, the diagonal blank; on "every" (28.48 s) its cells fill row by row with small access arrows; on "fault." (35.52 s) every off-diagonal cell shows a red spark, *faults, as it must*.

**S14.5: The verification job**
- The full verification job (`cargo xtask verify`) takes about forty minutes: static checks, builds, tests, the kernel proofs in Verus and Kani, the Creusot proofs of every task body, the Analyzer and the QEMU run, one piece of evidence per step.
- Do the cheap checks first, and never run two at once: they share a working tree and a proof session.
- For your own bodies the prover asks for panic freedom: no overflow, no out-of-bounds index, no failing `unwrap`, every loop terminates. Four habits get you there: `saturating_add`, loop `invariant`s and `variant`s, contracts (`ensures`) on lock closures, and the generated helpers (`rsk_target::ms`), which carry contracts of their own. Each partition and configuration is its own proof member (`proofs/creusot/Cargo.toml`; `cargo creusot -p <member> -- --offline`).

*Voiceover (recorded, F55, 48.80 s; cues first 16.72 · panic 23.20 · member 43.68):*
> The full verification job takes about forty minutes. It runs the static checks, the builds, the tests, the kernel proofs in Verus and Kani, the Creusot proofs of every task body, the Analyzer, and the QEMU run, writing one piece of evidence per step. {first} Do the cheap checks first, and never run two at once: they share a working tree and a proof session. {panic} For your own bodies, the prover asks for panic freedom: no overflow, no out-of-bounds index, no failing unwrap, and every loop terminates. Four habits get you there: saturating arithmetic, loop invariants and variants, contracts on lock closures, and the generated helpers, which carry contracts of their own. {member} Each partition and configuration is its own proof member, so you can prove one at a time.

*Animation, slide S14-5 · The verification job*
- **The device: the job's steps as passes around a globe, each pass downlinking one piece of evidence.** On "full" (0.24 s) a flat strip sets across the upper half, a track with seven waypoints, `cargo xtask verify`; on "forty" (2.16 s) a tag, *≈ 40 min*. On "runs" (3.52 s) `sphere` wraps the strip onto a slowly turning globe (*illustration*), and its waypoints light as the steps are named: *static checks* on "static" (4.08 s), *builds* on "builds," (5.04 s), *tests* on "tests," (5.76 s), *Verus · Kani* on "Verus" (7.60 s); by about 8.5 s the globe unrolls flat again and the rest light on the strip, *Creusot* on "Creusot" (9.12 s), *Analyzer* on "Analyzer," (12.00 s), *QEMU* on "QEMU" (12.80 s). On "evidence" (15.12 s) an evidence card hangs under each waypoint.
- first (16.72 s): on "cheap" (17.04 s) four short steps set ahead of the track's start; on "never" (18.56 s) a second track tries to start alongside and is held, greyed, and on "session." (22.16 s) a caption, *one at a time: a shared working tree and proof session*.
- panic (23.20 s): on "panic" (25.44 s) a heading at the lower left, *panic-free*, with four lines as said: *no overflow* on "overflow," (26.88 s), *no out-of-bounds index* on "out-of-bounds" (27.92 s), *no failing unwrap* on "unwrap," (30.00 s), *every loop terminates* on "terminates." (31.52 s). Beside them four code chips: `saturating_add` on "saturating" (34.64 s), `invariant` / `variant` on "invariants" (36.48 s), `ensures` on a lock closure on "contracts" (38.32 s), `rsk_target::ms` with its contract on "generated" (40.24 s).
- member (43.68 s): on "member," (46.40 s) a small grid of partition × configuration cells, `proofs/creusot/Cargo.toml`; on "one" (47.76 s) one cell lights, `cargo creusot -p <member> -- --offline`.

---

## S15. Reference and next steps (~1.8 min) *[Part III]*

**S15.1: The event log**
- The event log on one card, to pause on: every kind you are likely to meet, and when the kernel raises it: 1 panic, 2 MemManage, 6 overrun, 7 deadline miss, 9 MIT violation, 10 operating end, 12 protocol violation, 16 Partition restart, 17 Partition stop, 18 safe state, 19 Job ended, 25 Endpoint full, 26 message rejected.
- The safe state reads it through four accessors: `log_len`, `log_kind`, `log_task`, `log_partition`.

*Voiceover (recorded, F56, 14.96 s; cues acc 8.00):*
> Here's the event log on one card, if you want to pause and keep it: every kind you're likely to meet, and when the kernel raises it. {acc} The safe state reads it through four accessors: the length, and each event's kind, task and partition.

*Animation, slide S15-1 · The event log*
- **The device: the caution-and-warning panel complete (callback S11-5), with four read heads under its log.** On "card," (1.52 s) the panel from S11-5 returns, grown to thirteen tiles; they set row by row from "every" (4.08 s), each with its number and name; on "raises" (7.00 s) each tile's one-line *when it's raised* writes under it at once.
- acc (8.00 s): on "accessors:" (9.84 s) a log strip draws beneath the panel and four read heads slide under it, one as each is said: `log_len` on "length," (11.04 s), `log_kind` on "kind," (12.72 s), `log_task` on "task" (13.52 s), `log_partition` on "partition." (14.08 s).

**S15.2: When something goes wrong**
- Twelve things most likely to go wrong, each with what it means and how to fix it: a rule number (`[PR-xx]`) points to its rationale (`docs/profile.md`); a missing attribute (`requires priority = …`) or unit (`write 10.ms()`) is one edit away; stale generated files need `cargo xtask gen` (and a commit of `gen/`); `E0499` on a nested lock means read the value out first; a lint rejecting a `static` means declare `state` or a `resource`.
- QEMU exiting (code 2) with no report: run it through `cargo xtask qemu`; a memory fault (kind 2) at `mmio::write`: the peripheral isn't yours; `rsk-entry binds exactly one Application`: one `app-*` feature per binary (on screen only).
- A Creusot failure on `+` or `/` wants `saturating_add`; an Analyzer FAIL on a short task is usually its blocking term; when the board counts fewer Jobs than QEMU, compare the budget with the measured WCET record.

*Voiceover (recorded, F57, 52.16 s; cues gen 12.80 · run 25.44 · proof 34.32):*
> And here are the twelve things most likely to go wrong, each with what it means and how to fix it. A rule number points you to its rationale; a missing attribute or unit is one edit away. {gen} Stale generated files need a regenerate. A borrow error on a nested lock means: read the value out first. And when the lint rejects a static, declare state or a resource instead. {run} If QEMU exits with no report, run it through the QEMU command. A memory fault on a write means the peripheral isn't yours. {proof} A proof that fails on a plus or a divide wants saturating arithmetic. An Analyzer failure on a short task is usually its blocking term. And when the board counts fewer Jobs than QEMU, compare the budget with the measured worst case. Pause on this one if you're about to start.

*Animation, slide S15-2 · When something goes wrong*
- **The device: twelve symptoms, each drawing a line to its fix as it is said.** On "twelve" (0.80 s) a grid of twelve symptom cards sets, three columns of four, each with an empty fix slot beside it; one card, `rsk-entry binds exactly one Application`, has its fix already printed, dim, *one `app-*` feature per binary*, because the voice skips it.
- On "rule" (6.56 s) a line draws from `[PR-xx] at a line` to *read the rule's rationale*, `docs/profile.md`; on "missing" (9.44 s) from `requires priority = …` to *add the attribute*; on "unit" (10.48 s) from `write 10.ms()` to *add the unit*.
- gen (12.80 s): on "Stale" (12.80 s) `generated files are stale` ⇒ `cargo xtask gen`, *commit gen/*; on "borrow" (16.20 s) `E0499` on a nested `lock` ⇒ *read the value out first*; on "lint" (20.96 s) *the lint rejects a static* ⇒ *declare state or a resource*.
- run (25.44 s): on "QEMU" (25.60 s) *QEMU exits 2, no report* ⇒ *run through `cargo xtask qemu`*; on "memory" (30.72 s) *kind 2 at `mmio::write`* ⇒ *add the peripheral, or check the offset*.
- proof (34.32 s): on "plus" (35.72 s) *Creusot fails on `+` or `/`* ⇒ `saturating_add`; on "short" (40.48 s) *the Analyzer FAILs a short task* ⇒ *read its B term*; on "fewer" (44.56 s) *board count < QEMU count* ⇒ *compare the budget with the WCET record*. On "Pause" (49.92 s) the grid settles, and nothing moves after.

**S15.3: Where to go next**
- In the repository: the design decisions (`design.md`), the requirements (`requirements.md`), the profile with each rule's rationale (`docs/profile.md`), the verification plan (`docs/verification_plan.md`), a matrix from requirement to code to evidence (`docs/traceability_matrix.md`), and the demo's fully commented declaration.
- For the theory: Burns and Wellings (*Real-Time Systems and Programming Languages*), the original response-time papers (Joseph & Pandya 1986; Audsley et al. 1993), Baker on the Stack Resource Policy (1991), the multiparty session-types paper (Honda, Yoshida & Carbone 2008), and the Ada reference manual's Ravenscar section (§D.13).
- Three experiments to try next: a chain deadline across the `telemetry` endpoint; the resource example in a level-B partition with an injected long Job; a third partition joining through a three-party protocol.

*Voiceover (recorded, F58, 40.96 s; cues bg 15.28 · next 27.52):*
> To go further, the repository has the design decisions, the requirements, the profile with each rule's rationale, the verification plan, and a matrix from requirement to code to evidence, plus the demo's fully commented declaration. {bg} For the theory, there's Burns and Wellings, the original response-time papers, Baker on the stack resource policy, the multiparty session-types paper, and the Ada reference manual's Ravenscar section. {next} And three experiments to try next: a chain deadline across the telemetry endpoint; the resource example in a level-B partition, with an injected long Job; and a third partition, joining through a three-party protocol.

*Animation, slide S15-3 · Where to go next*
- On "repository" (1.28 s) a column of document chips sets at the left, each as said: `design.md` on "design" (2.40 s), `requirements.md` on "requirements," (4.00 s), `docs/profile.md` on "profile" (4.80 s), `docs/verification_plan.md` on "verification" (7.48 s), `docs/traceability_matrix.md` on "matrix" (8.96 s), `apps/p1-demo/decl/src/lib.rs` on "commented" (13.44 s).
- bg (15.28 s): a second column of book and paper cards: *Burns & Wellings, Real-Time Systems and Programming Languages* on "Burns" (16.48 s); *Joseph & Pandya 1986 · Audsley et al. 1993* on "response-time" (18.16 s); *Baker 1991* on "Baker" (19.84 s); *Honda, Yoshida & Carbone 2008* on "multiparty" (22.36 s); *Ada Reference Manual §D.13 · the ISO Ravenscar guide* on "Ada" (24.56 s).
- **The device: three mission patches for three next experiments (*illustration*).** next (27.52 s): on "three" (27.92 s) three empty patch rings set across the lower right; each fills with its emblem and lettering as said: *a chain across telemetry* on "chain" (30.32 s), *level B, END_JOB, a long Job* on "level-B" (34.32 s), *a third partition on the triangle* on "third" (37.76 s).

---

## S16. Outro (~0.4 min)

**S16.1: Never late**
- Restrict the program until it has a model. Let the interrupt controller schedule, let the ceiling replace the mutex, and let the MPU and the budget build the walls.
- Then generate everything from one declaration, and check it all again, independently.
- Before you push anything, run the four cheap checks: `cargo xtask check` · `cargo xtask gen --check` · `cargo test -p rsk-gen -p xtask` · `cargo xtask qemu`. Title card: **Never Late**.

*Voiceover (recorded, F59, 23.36 s; cues model 2.80 · cmds 16.08 · title 19.76):*
> Restrict the program until it has a model. {model} Let the interrupt controller schedule, let the ceiling replace the mutex, and let the M-P-U and the budget build the walls. Then generate everything from one declaration, and check it all again, independently. {cmds} Before you push anything, run the four cheap checks. {title} [warm] That's how you build software that can show it is never late.

*Animation, slide S16-1 · Never late*
- On "Restrict" (0.00 s) a short line writes at the top, *restrict ⇒ model*, and on "model." (1.92 s) the lilac model card from S2-1 clips under it (callback S2-1).
- **The device: the station assembled from the video's own pieces (callbacks).** model (2.80 s): small versions of the earlier pictures dock into one station silhouette as named: the priority ladder (S4-1) on "interrupt" (3.12 s); its ceiling bar rising (S5-2) on "ceiling" (5.28 s); the station plan's hatches (S6-3) on "M-P-U" (7.52 s); a budget sleeve (S3-3) on "budget" (8.56 s); on "generate" (10.80 s) the lilac mission plan (S8-1) feeds all of them; on "independently." (14.72 s) the concentric shields (S8-2) close round the whole.
- cmds (16.08 s): on "four" (18.16 s) four command chips set in a row under the station: `cargo xtask check` · `cargo xtask gen --check` · `cargo test -p rsk-gen -p xtask` · `cargo xtask qemu`.
- title (19.76 s): on "build" (20.44 s) the station draws back and the title **Never Late** sets; on "never" (22.48 s) the amber ▼ from the cold open settles under *Late* (callback S0-2). Nothing moves after.

---


## Appendix A: Facts and corrections

From the old outline's running examples and its Appendix A (checked against the workspace on 2026-12-04; the code wins where the tutorial has drifted). Those that bear on what is shown:
1. **The demo's debug letters.** The tutorial says "`C` is `sensor`". The code says **A** control, **E** echo, **B** sensor (`apps/p1-demo/part0/src/lib.rs`), **C** log, **D** pulse (`part1`), **F** filter, **G** sampler (`part2`). The recording (F52) and the screen (S0-2, S14-2) use the code's mapping.
2. **The ceiling experiment** (S12-2). As the tutorial writes it, `beta` has offset 0, so `alpha` and `beta` are released together and `alpha` simply runs first; no Release lands inside `beta`'s section. The outline uses `beta` offset **9 ms** (holding `state` 9–12) and `mid` offset **11 ms**, worked out by hand: mutex, `alpha` 17–18, response 8 ms; SRP, `alpha` 12–13, response 3 ms, blocking 2 ms. The recording narrates exactly these times (F43). The lanes carry *our numbers* on screen. Not run on QEMU.
3. **Example 1's summary numbers** (S10-5). Code at `0x00030000`, RAM at `0x20008000`, vector 36, 10 ms ⇒ 250,000 ticks and 1 ms ⇒ 25,000 cycles at 25 MHz, as the tutorial states them. `apps/tutorial/` is not in the repository; `apps/hil-stimulus/gen/summary.txt` confirms the addresses and vector 36, but on the nRF52840 target. **Confirm the QEMU-target values before rendering the summary panel**, or show only the two conversions the voice speaks (F36 says only "two hundred and fifty thousand ticks of a twenty-five megahertz time base"). The code blocks in S10-2 and S10-3 are the tutorial's, which `xtask/tests/tutorial.rs` compiles.
4. **`sensor`'s Critical Section is 5 ms**, not 6 ms (the tutorial's table): it went 8 ⇒ 6 ⇒ 5 (comments in `apps/p1-demo/decl/src/lib.rs`, 2026-11-14); its Budget is 8.5 ms. F41 says "sensor's eight-millisecond section once put control exactly at its ten-millisecond deadline. It's five milliseconds now", which matches; S11-5 shows 8 ⇒ 5 without the intermediate 6.
5. **The Profile has 39 rules, PR-01 to PR-39** (`docs/profile.md`), not 36. The screen shows the count and, inside error messages only, `PR-03`, `PR-05`, `PR-16` and `PR-27`.
6. **Labels on things not from the source:** the wheel and controller (S0-1, *illustration*); the module hulls in S0-2, S1-3 and S2-3 (*illustration*); the five housings (S1-1, *illustration*); the fan of interleavings (S1-2, *sketch*); the lander (S2-1, *illustration*); the Ada feature tiles (S2-2, *for example*); the Task card's `sensor · 5` (S3-1, *for example*); the number line (S4-4, *sketch*); the EVA clock (S6-1, *illustration*); the rig and the run-length dots (S6-2, *illustration*, *for example*); the airlock (S6-2, *illustration*); the station plan's room sizes (S6-3, *illustration*); the pass-through port (S7-1, *illustration*); the mission plan (S8-1, *illustration*); the switch panel (S9-1, *illustration*); the umbilicals (S10-4, *illustration*); the caution-and-warning panel (S11-5, *illustration*); the 15 ms comb in S12-3 (which teeth are deferred is drawn qualitatively, *illustration*); the globe (S14-5, *illustration*); the rig (S14-4, *illustration*); the mission patches (S15-3, *illustration*). The tick ruler in S10-2 is exact: 10 ticks at 25 MHz is 0.4 µs.
7. **`pulse`'s analysed response** (S13-2): the report of 2026-12-04 gives R = 319,200 cycles ≈ 12.8 ms on placeholder timing; the tutorial says 11.5 ms. The recording says "about twelve point eight milliseconds, on placeholder timing", and the screen says the same. Re-read the report before rendering.
8. **`pulse`'s deadline history** (2 ms ⇒ misses logged; 10 ms ⇒ rejected by the Analyzer) is the tutorial's. 10 ms rejected is consistent with R ≈ 12.8 ms; the 2 ms history is not re-checked. Shown as the voice states it.
9. **The Analyzer numbers in S14-3** come from `target/xtask-verify/evidence/rta-p1-demo/report.txt` (2026-12-04): C 25,000, B 212,500, overheads 12,200 (O 8,400 + J 500 + 3,300 of intake and housekeeping), R 249,700, D 250,000, slack 300 cycles, utilisation 89%, PASS. They are **placeholder timing**; the report says so, and the stamp stays on screen.
10. **MIT deferral arithmetic** is narrated qualitatively in the recording ("some raises are deferred", F44; "Pulse runs less often", F46), because two of the tutorial's claims don't fit together (alternating deferrals against "the third consecutive deferral restarts"; "halves the count" against deferral to the MIT boundary). No counts are shown on screen.
11. **The colliding Tasks' hand analysis** (S11-4) uses the 3 ms of work; the Analyzer itself uses `slow`'s 6 ms Budget, zero offsets and overheads. Labelled *by hand, with the 3 ms of work*.
12. **The three-task RTA** and its variation C = 12 ⇒ 17, recomputed by hand. The old outline's second variation (B = 9 ⇒ C = 16) is correct but not in the recording, so it is not shown.
13. **The QEMU run** in `target/qemu/logs/p1-demo.log` (2026-12-03) matches the letters and counters (`control=20`, `sensor=9`, `log=5`, `blocked_releases=9`, `filter=8`). The first letters, `AFCG`, are `control`, `filter`, `log`, `sampler`, all released at 0 ms.
14. **Event kinds** match `crates/rsk-logic/src/logic/log.rs`. That file defines more kinds (3–5, 8, 11, 13–15, 20–23, 27); the panels show the ones a viewer will meet (eight in S11-5, thirteen in S15-1).
15. **Toolchain:** Rust 1.95.0 with `thumbv7em-none-eabihf` (`rust-toolchain.toml`). `cargo xtask qemu --flood` exists (`xtask/src/main.rs`, `xtask/src/qemu.rs`).
16. **The flood** (S14-2): the replies come from `log` (sink of `pingpong`, part1), so the module drawn restarting is the sand one. The tutorial says only "the lower Partition"; this is read from the demo's Endpoint table.
17. **The missing-attribute error** reads `… requires \`budget = ...\` (R21.3; PR-27: the required attributes are declared up front)` (`crates/rsk-gen/src/syntax.rs`); shown trimmed, without the requirement number.
18. **Workspace wiring (S10-4)** is the tutorial's description "from the patterns" of `apps/hil-stimulus/` and `apps/p1-demo/`; untried. Shown as five labelled umbilicals, not exact TOML.
19. **Peripheral names (S13-1)** match `crates/rsk-gen/src`. **The nRF52840 variant of `pulse`**: `binds = GPIOTE`, an edge on P1.01 (`apps/p1-demo/decl/src/nrf52840.rs`).
20. **Cycles and ticks on QEMU** both read as 25 MHz on the mps2-an386 model (10 ms = 250,000; 1 ms = 25,000). "Twelve microseconds" (F53) assumes that clock; confirm before rendering.
21. **History and references:** Ravenscar, the 8th International Real-Time Ada Workshop, North Yorkshire, 1997; Mars Pathfinder, 1997, priority inversion resolved by a watchdog reset; response-time analysis, Joseph & Pandya 1986 and Audsley et al. 1993; SRP, Baker 1991; multiparty session types, Honda, Yoshida & Carbone 2008. DO-178C uses Design Assurance Levels A–E; IEC 62304 uses software safety classes A–C, so S1-2 names the standards without levels, and S1-3's A–E scale is IronOxide's own criticality levels.
22. **"About forty minutes"** for the verification job is the tutorial's estimate, recorded as such (F31, F55).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records how the script wrote the terms that were spoken. Nothing here is to be re-recorded.

| Written on screen | Written in the script (as spoken) | Where |
|---|---|---|
| MIT | "M-I-T" (after "minimum inter-arrival time" on first use) | F10, F21, F39, F44–F46, F51 |
| MPU | "memory protection unit"; "M-P-U" | F08, F22, F45; F59 |
| `RSK-OK` | "R-S-K OK" | F30, F52 |
| nRF52840 | "N-R-F fifty-two eight-forty" | F46, F54 |
| RTIC | "R-tick" | F08 |
| `BASEPRI` | "the base-priority register" | F19 |
| typestate | "type-state" | F26, F37 |
| `try_recv`, `send_req`, `send_stop` | "try-receive", "send request", "send stop" | F26 |
| QEMU | "QEMU" | F21, F30, F33, F35, F38, F40, F57 |
| Verus, Kani, Creusot | "Verus", "Kani", "Creusot" | F28, F55 |
| Ravenscar, Ada | "Ravenscar", "Ada" | F07, F08, F58 |
| 1997 | "1997" (digits, read as a year) | F06, F07 |
| 250,000 | "two hundred and fifty thousand" | F36, F53 |
| 249,700 | "two hundred and forty-nine thousand seven hundred" | F53 |
| 12.8 ms | "twelve point eight milliseconds" | F46 |
| 89% | "eighty-nine percent" | F53 |
| 25 MHz | "twenty-five megahertz" | F36 |
| `32.KiB()`, `4.KiB()` | "thirty-two kilobytes", "a four-kilobyte stack" | F33 |
| 39 rules | "rules one to thirty-nine" | F08 |

Audio tags as recorded: `[curious]` at the start of each pause question (F14, F18, F36) and `[warm]` on the last line (F59). None is followed by a neutral reset tag; the recording is final, so this is noted only.

## Appendix C: Build plan

A Remotion project in `products/never-late/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/purpose-built/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 17 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Main.tsx` / `Root.tsx` / `index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `Board.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to this video's palette**: bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, copper #e08a5b, amber #ffbf5e, lilac #b39dff, sky #6aa9ff, rose #ee8fd8, sand #cdb98f, slate #9aa3b5, green #5fd99a, red #ff6b6b, hull #c9ced6; code keywords #8fb4d9 and strings #e3c4a8. The ring is amber.
2. **Write `src/motifs.tsx`** for this video: the timetable (lanes, ↑, ▼, growing and splitting Job blocks, sleeves for Budgets, offset handles, an optional ghost layer for S12-2), the priority ladder (rungs, pending lamps, NVIC chip, copper Kernel rung, the ceiling bar with a `BASEPRI` morph), the station plan (flash and RAM rows of modules, hatches open or sealed, portholes, the copper Kernel module, a pass-through port), the downlink (letters coloured per Task, a replay mode) and a Rust code card (keywords, macros lilac, units amber, line highlight, ≤ 12 lines). One-off pieces (the airlock, the EVA clock, the umbilicals, the switch panel, the shields, the caution-and-warning panel, the patches) live in their scenes.
3. **Audio.** Copy `deck/audio/F01.mp3 … F59.mp3` unchanged into `video/public/audio/`. Sound effects are optional; if kept, copy only `tick`, `zap` and `chime` from `deck/sfx/` (Release ticks in S0-1, the fault in S13-3, the reveal after each pause), at most one per slide, never during a gap.
4. **Timing.** Build `video/src/timing.json` from the 59 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F59`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'lanes'`) or by a recorded time key (`'12.60s'`, the word's start as written in this outline); a helper `at('locked.', 12.60)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's times.
5. **Pauses.** F14 has one 4.0 s gap, 11.729–15.726 s; F18 one, 11.546–15.543 s; F36 one, 22.047–26.044 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `gridlines` (S3-2, F10): a generated pattern that fills its rectangle, so run it on its own layer clipped to the periodic lane's band, amber lines on transparent at low opacity, spacing equal to one period on the axis, 4.56 s to about 6.6 s; then plain SVG hairlines at the same positions take over;
   - `dropShadow` (S4-1, F12): on the copper Kernel rung's layer only (the rung must have alpha round it), offset downward and a wide blur so the shadow reaches across rungs 1–7, dark colour at ~0.6, 31.20 s to about 33.9 s, eased in and out;
   - `invert` (S5-1, F16): on the small ladder card only, `amount` 0 ⇒ 1 ⇒ 0 over 24.32 s to about 26.4 s; on the dark ground the card becomes light, which is the point; keep the timetable outside the layer;
   - `irisWipe` (S6-3, F22): a reveal on the station-plan layer, centre at the sky module, radius from 0 to the frame's diagonal over 17.84 s to about 19.4 s, soft edge; the plan beneath it is already drawn with the view's rooms unlit;
   - `chromaticAberration` (S13-3, F47): on the rose module's layer, over a solid dark backing (the effect keeps transparency and shows nothing on an empty ground), `amount` up to a few pixels, 16.80 s to about 18.3 s;
   - `sphere` (S14-5, F55): on the strip layer (a flat equirectangular map of the track and its waypoints), wrapped and rotated slowly, 3.52 s to about 8.5 s, then the flat strip returns; keep the sphere's rectangle fully on screen.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no figure drawn, every illustration labelled, rule numbers only inside error messages, code exactly as given, text at least 24 px); then render to `out/never-late.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 36:53.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Never Late*, the old deck's title, kept: the recorded voice opens and closes on "never late" (F02, F59).
- **Recorded lines that break a rule, left as recorded:**
  - F08, "The restrictions are called the Profile, rules one to thirty-nine, and you'll meet their numbers in error messages." The voice speaks of the rules' numbers as a range. On screen there is no `PR-01 to PR-39`: the count *39 rules* and one example error message, `error: [PR-03] …`, keep rule numbers inside an error message.
  - F08 says "R-tick" for RTIC; a sibling video's notes prefer "R-T-I-C". Recorded, and left; the screen writes *RTIC*.
  - None of the 59 frames says "the tutorial", "this document", "Step N", "Section N" or "Part II", or names a requirement number. F30's "We'll decode it at the end" points forward inside the video (S14-2 does it); F29, F56 and F57 ask the viewer to pause on a card, which the cards allow by holding still.
- **On screen versus the old reveal.js deck:**
  - The old colour code is kept exactly; the ground stays #16181d. One colour is added, hull #c9ced6, for the station drawings only.
  - The old outline's eleven motifs are cut to five recurring elements. The Timeline, the Priority Ladder with its Ceiling Bar and the Terminal (now the downlink) stay; the Memory Map becomes the station plan. The others become one-slide devices of their own: the Growing Window becomes R fed back into its own equation (S4-2) and docking windows (S4-3); the Budget Meter becomes the EVA clock (S6-1); the Mailbox becomes the pass-through port (S7-1) and the sawtooth (S13-4); the Conversation becomes projections on two walls (S7-2) and the swallowed token (S7-3); the Pipeline becomes the fanning mission plan (S8-1); the Gauntlet becomes concentric shields (S8-2).
  - **Away from the related videos:** the old deck's validation turnstile (a *Never Twice* device) becomes a sample probe at the receiving hatch (S6-4, S13-4, S14-1); the old outline's two stacked timelines for mutex and SRP (a split screen) become one timetable replayed over its own ghost (S12-2); the response-time arithmetic is never a stacked bar; the schedule has no lock hatching (an *Inside IronOxide* device); the memory map never tilts into 3D with rising walls; the pipeline is never panned along.
  - The old cold-open wheel and Terminal are kept; the title arrives through the modules (S0-2).
  - The old "seven cards flipping from what it removes to what it buys" (S2.3) becomes tiles lifted out of a band and replaced (S2-2): no card flips.
  - The old "stamp rack" of responses (S6.1) becomes a rack of response cards on the module's hull, with no stamping; the only stamp in the video is S14-3's *PLACEHOLDER TIMING*, which the voice names.
  - The old "rack of error cards" (S11.4) becomes a column of code lines meeting their errors (S11-2); the old "symptom ⇒ cause ⇒ fix cards that flip" (S15.2) becomes a grid whose lines draw to their fixes (S15-2).
  - The old "shelf of document spines" (S15.3) becomes columns of chips and three mission patches.
  - S4-3 shows only the variation the voice speaks (C = 12 ⇒ 17), not the old deck's second one.
  - S15-2: the voice speaks eleven of the twelve rows; the twelfth (`rsk-entry binds exactly one Application`) is printed from the start, dim, so nothing moves without narration.
- **Station world.** Every metaphor is drawn from the space station, and each station part is used once: modules and hatches (the station plan), the airlock (S6-2), the EVA clock (S6-1), the iris hatch (S6-3), the berthing rooms (S6-4), the pass-through port (S7-1), the mission plan (S8-1), the switch panel (S9-1), the umbilicals (S10-4), the caution-and-warning panel (S11-5, called back in S15-1), the downlink, the docking window (the ▼), the globe (S14-5) and the mission patches (S15-3). The brake and wheel (S0-1) and the housings (S1-1) are the voice's own examples. Taken worlds not used: the household, the human body, a city from above, surveying, a helmsman, a competition pit, a submersible, a fire station, a wind tunnel, a map room, a control tower, search parties, a workshop, a recording studio, a theatre, weather, sport, optics, and the rest of the brief's list, including the parachute loft, the locksmith's shop, the crossword desk and the Purpose-Built worlds.
- **Heavy effects.** The six allotted, each used once, where its meaning is the slide's idea; no swap was needed: `gridlines` (the Release grid), `dropShadow` (the Kernel above every Task), `invert` (priority inversion), `irisWipe` (the view loading), `chromaticAberration` (the stray write), `sphere` (passes around the globe).
- **Build deviations (Remotion storyboard, 2026-12-13).** All 59 scenes are built; the ways they differ from the animation notes above:
  - Heavy effects as built. `gridlines` (F10): `gridSize` 210 px = one 10 ms period, `offsetX` 105 so the lines fall on 0, 10, 20 … ms, 4.56–6.70 s, with plain hairlines from 6.20 s. `dropShadow` (F12): instead of a fixed long offset, the shadow's `offsetY` sweeps 14 ⇒ 470 px (radius 16 ⇒ 36) over 31.20–34.00 s so it travels down across rungs 1–7. It works but is subtle. `invert` (F16): 24.32–26.60 s. `irisWipe` (F22): this effect cuts a hole in its layer, so it runs on a 92 % ground-coloured cover over the plan, centred on part0's RAM room, 17.84–19.60 s. `chromaticAberration` (F47): `amount` up to 6 px, 16.80–18.30 s, on the rose module over a ground-coloured backing. `sphere` (F55): radius 600 ⇒ 190, turning 1.2°/frame, 3.52–8.50 s, with the flat strip crossfading back from 8.10 s.
  - F02: the seven lanes are grouped by partition (control, echo, sensor | filter, sampler | pulse, log), not in priority order, so each hull wraps lanes that sit next to each other.
  - F12: the motif ladder's NVIC is hidden and a local NVIC box sits below the ladder. *can't mask the kernel* is set under the ladder.
  - F14: *all three schedulable* is set at the right of the axis caption, not under it.
  - F16: no card turns. While inverted, the H/M/L labels swap rungs (H to the bottom).
  - F21: the deferral tally has no number. A `mit_threshold` mark stands between the third and fourth boxes, and the first event fades as the tally sets.
  - F23: the overhanging 8 KiB room berths at the end of the spine and turns red there.
  - F24: four copies are sent (10.24–13.68 s) and four drawn (17.76–19.05 s). Each drawn card stacks in part1. The hand tools reach in from the module sides at slot height.
  - F25: the role walls are narrower (400 px), so the global graph's labels stay clear of them.
  - F26: the third role and the chain are three small tokens *a b c* at lower right.
  - F28: the property tags gather into one green card. Rings 2–8 glow lilac for *verify*.
  - F29: the last column is coloured by role.
  - F32: the missing-priority line is F33's task line minus `priority = 1`.
  - F33: the card is at x 40, with the notes in a right column.
  - F35: build.rs is shown as three chips, and the umbilical labels as a numbered list.
  - F36: the addresses are shown as given (Appendix A.3 still asks for them to be confirmed). A chime plays at 26.04 s, after the gap.
  - F37: the meanings of the sections are shown.
  - F38: code is shown as fragments only.
  - F39: the offset row has no analysis term, and the rising budgets have no numbers (*illustration*).
  - F41: sensor's section grows to 8 and then to 5, and the bracket length is illustrative.
  - F42: the task rows are pills, and the nested lock is labelled *illustration*.
  - F43: the System Ceiling band runs from 9 to 12.
  - F44: the heading reads *Signals*, and every other tooth is deferred (*illustration*).
  - F45: the peripheral order is changed. The plan labels are 34 px local (25 px on screen).
  - F46: part 1's delay is illustrative, and the other lanes get only a green ▼.
  - F47: the rose Task is unnamed. A zap plays at 16.80 s.
  - F49: the code scrolls in a 12-line window, so its final `}` never shows.
  - F50: the skeleton is a labelled schematic.
  - F51: the chain and port positions are illustrative.
  - F52: the restart counter is drawn as tally marks.
  - F54: the Kernel appears only as a target column.
  - F56: each tile's one-line *when it's raised* is the build's own wording, drawn from facts stated elsewhere in this outline (e.g. kind 12 from S13.5).
  - F57: the pre-printed `rsk-entry binds exactly one Application` chip is tightened (letter-spacing −0.8) so it fits at 24 px.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source (tutorial heading) |
|---|---|---|---|
| F01 | S0.1 | S0.1 | §1 |
| F02 | S0.2 | S0.2 | §1; Step 6 (the run) |
| F03 | S1.1 | S1.1 | §1 |
| F04 | S1.2 | S1.2, S1.3 | §1 |
| F05 | S1.3 | S1.4 | §1 |
| F06 | S2.1 | S2.1, S2.2 | §2 |
| F07 | S2.2 | S2.3 | §3 |
| F08 | S2.3 | S2.4 | §3 |
| F09 | S3.1 | S3.1 | §4.1 |
| F10 | S3.2 | S3.2 | §4.1 |
| F11 | S3.3 | S3.3 | §4.1 |
| F12 | S4.1 | S4.1, S4.2 | §4.2 |
| F13 | S4.2 | S4.3 | §4.3 |
| F14 | S4.3 | S4.4 | §4.3 (pause 1) |
| F15 | S4.4 | S4.5 | §4.3 |
| F16 | S5.1 | S5.1, S5.2 | §4.4 |
| F17 | S5.2 | S5.3 | §4.4 |
| F18 | S5.3 | S5.4 | §4.4 (pause 2) |
| F19 | S5.4 | S5.5 | §4.4 |
| F20 | S6.1 | S6.1 | §4.5 |
| F21 | S6.2 | S6.2, S6.3 | §4.5 |
| F22 | S6.3 | S6.4 | §4.6 |
| F23 | S6.4 | S6.5 | §4.6 |
| F24 | S7.1 | S7.1 | §4.7 |
| F25 | S7.2 | S7.2 | §4.7 |
| F26 | S7.3 | S7.3 | §4.7 |
| F27 | S8.1 | S8.1 | §5 |
| F28 | S8.2 | S8.2, S8.3 | §4.8 |
| F29 | S8.3 | S8.4 | §5 (vocabulary); Part III glossary |
| F30 | S9.1 | S9.1, S9.2 | Before you start |
| F31 | S9.2 | S9.3, S9.4 | Before you start |
| F32 | S10.1 | S10.1 | Step 1: the grammar |
| F33 | S10.2 | S10.2 | Step 1: Example 1 |
| F34 | S10.3 | S10.3, S10.4 | Step 1: Example 1 |
| F35 | S10.4 | S10.5 | Step 1: wiring into the workspace |
| F36 | S10.5 | S10.6, S10.7 | Step 1: generate and run (pause 3) |
| F37 | S11.1 | S11.1, S11.2 | Step 2: the generated modules, the API |
| F38 | S11.2 | S11.3, S11.4 | Step 2: Example 2; what you cannot write |
| F39 | S11.3 | S11.5 | Step 3: timing attributes |
| F40 | S11.4 | S11.6 | Step 3: Example 3 |
| F41 | S11.5 | S11.7, S11.8 | Step 3: the event log; where the Analyzer fits |
| F42 | S12.1 | S12.1, S12.2 | Step 4: Example 4 |
| F43 | S12.2 | S12.3 | Step 4: seeing the ceiling work (corrected numbers) |
| F44 | S12.3 | S12.4 | Step 4: Signals and sporadic Tasks |
| F45 | S13.1 | S13.1 | Step 5: peripherals; Example 5a |
| F46 | S13.2 | S13.2, S13.3 | Step 5: Example 5a |
| F47 | S13.3 | S13.4 | Step 5: a second Partition |
| F48 | S13.4 | S13.5 | Step 5: Example 5b |
| F49 | S13.5 | S13.6 | Step 5: Example 5c |
| F50 | S13.6 | S13.7 | Step 5: starting from a skeleton |
| F51 | S14.1 | S14.1 | Step 6: the full demo |
| F52 | S14.2 | S14.2 | Step 6: run it on QEMU |
| F53 | S14.3 | S14.3 | Step 6: the Analyzer's report |
| F54 | S14.4 | S14.4 | Step 6: run it on the nRF52840-DK |
| F55 | S14.5 | S14.5 | Step 6: the verification job; what the App Prover asks |
| F56 | S15.1 | S15.1 | Part III: event log kinds |
| F57 | S15.2 | S15.2 | Part III: common errors |
| F58 | S15.3 | S15.3 | Part III: where to go next |
| F59 | S16.1 | S16 | — (recap and title) |

Every heading of the tutorial is covered, as in the old outline's Appendix E; the grammar listing and the workspace TOML stay light, and the Signal and MIT-deferral counts stay qualitative (Appendix A.10).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the timetable, the priority ladder and its ceiling bar, the station plan, the downlink, the countdown ring) are not counted as devices unless a slide is built on them.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the answer token that reaches the wheel after it has locked | — |
| S0-2 | downlink letters lifting onto lanes inside three sealed modules | — |
| S1-1 | one chip dropped into five housings | — |
| S1-2 | a fan of interleavings with a week of tests lighting a sliver | — |
| S1-3 | hull thickness for criticality; one wall in memory, one cut in time | — |
| S2-1 | a tangle no question can untie, trimmed until a model fits | — |
| S2-2 | features lifted out of a band, guarantees dropped into the gaps | — |
| S2-3 | three modules docking onto the Ravenscar core; a twin with every hatch open | — |
| S3-1 | a thread's endless loop cut into Jobs | — |
| S3-2 | the Release grid a late Job can't bend; a sporadic event slid to its window's end | `gridlines` |
| S3-3 | one Job taking on three tags: window, sleeve, number | — |
| S4-1 | pending lamps pressed by the NVIC; the Kernel rung's shadow over all seven | `dropShadow` |
| S4-2 | R fed back into its own equation until it stops changing | — |
| S4-3 | docking windows with each response pulled in before they close (pause ring) | — |
| S4-4 | four sockets on the equation; iterates hopping to the least fixed point | — |
| S5-1 | priority inversion drawn inverted; a block that runs off the edge | `invert` |
| S5-2 | a Ceiling computed as the highest user; the bar rising on lock | — |
| S5-3 | pending lamps pressing on the underside of the bar (pause ring; callback S5-2) | — |
| S5-4 | preemptions as nested arcs folding into a stack; the bar narrowing into `BASEPRI` | — |
| S6-1 | an EVA clock counting down on the Job; the module's own response rack | — |
| S6-2 | the airlock cycle: one intake per MIT; a budget slider refused below the record | — |
| S6-3 | the Job's view opened by an iris hatch | `irisWipe` |
| S6-4 | rooms in doubling lengths berthing largest first; a DMA arm's reach clipped | — |
| S7-1 | a pass-through port that takes copies, not hand-offs | — |
| S7-2 | the global loop casting one projection on each role's wall | — |
| S7-3 | a state token swallowed by its method, the next one handed out | — |
| S8-1 | one mission plan fanning into its generated copies; crates sliding into their rooms | — |
| S8-2 | concentric shields round the binary, cheapest outermost | — |
| S8-3 | a vocabulary card whose names take their role's colour | — |
| S9-1 | a pre-flight switch panel flipped item by item | — |
| S9-2 | a folder tree tagged by who writes each folder; the habit loop | — |
| S10-1 | the declaration's outline as nested brackets filling slot by slot | — |
| S10-2 | one bare number laid on two rulers, ms and ticks | — |
| S10-3 | the context as an issued kit with one item; ten `T`s paired with ten Releases | — |
| S10-4 | a new module berthing with five umbilicals | — |
| S10-5 | Release instants counted on a 100 ms strip (pause ring) | — |
| S11-1 | a tool board of painted outlines with no tools on it | — |
| S11-2 | the loop's second guard as a visible stop; a QEMU / board toggle | — |
| S11-3 | a three-column contract signed by the application and the proof | — |
| S11-4 | `slow`'s Job dragged by its offset handle until a Release lands inside | — |
| S11-5 | a caution-and-warning panel lit as the log fills | — |
| S12-1 | the closure's braces as the bar's rise and fall | — |
| S12-2 | the SRP run replayed over the mutex run's ghost | — |
| S12-3 | a comb of raises laid over a comb of MIT windows | — |
| S13-1 | an event token collecting five marks on its way to `pulse` | — |
| S13-2 | one worst-case run with the deadline flag tried at 2, 10 and 15 (callback S13-1's shutter) | — |
| S13-3 | a stray write rebounding as a colour-split shock; the fault slip sent back (callback S7-1's port) | `chromaticAberration` |
| S13-4 | the port's fill level as a sawtooth, clipped at capacity 2 | — |
| S13-5 | every arm's road leading back to the slot; the state riding home inside the error | — |
| S13-6 | the fresh skeleton laid over the copy as a stencil | — |
| S14-1 | the seven tasks sorting by period, `pulse` settling below its slot | — |
| S14-2 | one module blinking through restarts while `control`'s lane holds (callback S0-2's letters) | — |
| S14-3 | a slack too thin to see until the camera dives into it; the placeholder stamp | — |
| S14-4 | the isolation matrix, every cell a forbidden access that faults | — |
| S14-5 | the job's steps as passes around a globe, each downlinking evidence | `sphere` |
| S15-1 | the caution-and-warning panel complete, four read heads (callback S11-5) | — |
| S15-2 | twelve symptoms each drawing a line to its fix | — |
| S15-3 | three mission patches for three next experiments | — |
| S16-1 | the station assembled from the video's own pieces; the title (callbacks S2-1, S4-1, S5-2, S6-3, S3-3, S8-1, S8-2, S0-2) | — |
