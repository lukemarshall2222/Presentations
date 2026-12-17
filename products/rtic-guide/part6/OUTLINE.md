# Other Chips, Other Versions *(working title)*
### Locks on Arm cores with and without the base-priority register, source masking step by step, the RISC-V backends, reading the generated code, R-T-I-C beside an RTOS and Embassy, and moving an application from version 1 to version 2

*An outline for the sixth video on RTIC (Real-Time Interrupt-driven Concurrency, v2), from `material/RTIC-docs.pdf` page 8 (the RISC-V backends), pages 78–79 (inspecting generated code) and pages 82–102 ("RTIC vs. the world", "RTIC vs. Embassy", the examples repository, "Migrating from v1.0.x to v2.0.0", "Under the hood", "Target Architecture"). Bracketed headings name the source's parts, for the builder only. Every number on screen is either a figure the source states or a value computed by `check/check.py` (all checks passing; see A.1); the masking timeline, the pause scenarios and the blinky timings are defined there.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "the guide", "the documentation", "this chapter", "section", "page" or "figure", and never refers to another video. The few terms it needs (task, priority ceiling, lock, software task, monotonic) are taught again in S0.2, where they're first used.
- **RTIC is always spoken "R-T-I-C"** (the user's standing request). The narration below is already written in spoken form; Appendix B lists every spoken form.
- **Priorities on the logical scale.** Higher number = more important, as the source writes them. The hardware's inverted numbering is not shown.
- **Code is verbatim.** Every listing on screen is copied from the source (Appendix G) and checked by `check.py`; excerpts are marked *excerpt*, and the published migration diff is shown as published, then set beside the diff computed from the two listings.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **two pause beats** (S2.2, S7.3), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.** The rules:
  - Each animation shows what the narration is on. One moving idea per slide, moving only while the narration is on it.
  - During each countdown only the question, its diagram and the ring show; nothing moves or hints at the answer.
  - Scenarios that are not in the source (tasks C and D, the blink timelines) are tagged *illustration* the first time they appear; their values come from `check/check.py`.
  - **The world is an airport terminal and the travel around it, from the passenger's side:** gates, signs, the concourse, luggage and the things travellers carry. It frames the material lightly and never becomes a story. The cockpit, the control tower and air-traffic control are kept out (taken elsewhere), and so are passports, visas, luggage tags, boarding passes, customs, x-ray, carousels and moving house (all taken in earlier outlines). Sections S4 and S7 lean on plain code panels.
  - **Recurring elements** (the only devices that appear on more than one slide):
    - **R1, the cabin case:** a dark-teal hard-shell cabin case, lid open, its fitted tray holding the application as small labelled items: four task chips, one resource badge, a priority list. It opens the video (S0-1) and closes it (S8-1), contents unchanged.
    - **R2, task chips:** rounded chips lettered A, B, C, D with their priority numerals (A teal, B coral, C violet, D green); idle is a grey bar at 0.
    - **R3, the resource badge:** R as a slate-blue enamel badge with its ceiling under the letter.
    - **R4, the countdown ring** for the two pauses.
  - **Heavy effects, each used once and for one meaning:**
    - `whiteBalance`: the same application under different local conditions (S0-1);
    - `linearProgressivePixelate`: unformatted generated code coming into focus as it is formatted (S4-1);
    - `snowFall`: availability lost, the one property that depends on what is there at run time (S5-2);
    - `shatter`: the version-one scheduling calls broken out of the API (S6-2);
    - `pageTurn`: the move from the version-one listing to the version-two listing (S7-2);
    - `skew`: the published diff that doesn't line up with the programs it describes (S7-4).

    None of the six is used in parts 1–3 of this series.
  - **First choices that collided with earlier outlines and were replaced** (grepped across all outlines in `products/`):
    - **the device family.** A plain travel world was the first idea, but passports, visas, luggage tags, boarding passes, customs, x-ray, carousels, packing lists and "moving house" are all taken. The airport terminal, seen from the passenger's side, is unused.
    - a "you are here" marker on the directory (5 uses), now a lit start dot;
    - a take-a-number dispenser for 0–255 (used twice), now gate numbers along a moving walkway;
    - a snowbound runway or taxiway (9 and 12 uses), now the view through one gate window;
    - a glass timetable or kiosk screen for `shatter` (43 and 49 uses), now a glass ticket-office window;
    - an itinerary printout for the expansion file (used twice), now a printed seat-back card;
    - the diff on a pillar or notice board (23 and 5 uses), now taped to a lounge wall;
    - a split screen for "same outcome" (29 uses), now twin CCTV monitors;
    - a blanking plate over the empty sign socket (taken by part 5, written alongside), now a bare sign bracket;
    - open-air stands, a luggage strap, a folded map and lid stickers (all used), now bus gates, a stitched flap, a guidebook and travel patches.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 14.75 min: 9 sections, 28 beats, about 11,600 characters of narration (≈ 14.3 min at 13.5 characters a second), plus two 4 s pauses and 0.6 s gaps (≈ 14:45 in all; `values.json`, `outline`). |
| **Assumed audience** | Someone who programs, knows what an interrupt is and has met the idea of tasks sharing data under priorities. They may not remember the exact R-T-I-C words, so S0.2 gives them again. No Arm or RISC-V architecture assumed. |
| **Thesis** | An R-T-I-C application is a declaration of tasks, priorities and resources, and that declaration doesn't change from chip to chip. What changes underneath is how a lock is made (one register on most Arm cores, switching interrupt sources off on the others, a software dispatcher on some RISC-V parts), and it makes no difference to what the program does. Between versions, the change that does touch your code is time: in version 2, a task awaits a delay instead of being spawned into the future. |
| **One-line answer** | Different ground, same declaration; and in version 2, time is awaited, not scheduled. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Task**, **priority**, **resource**, **priority ceiling**, **lock**, **software task**, **monotonic** (all in S0.2).
- **Base-priority register (BASEPRI)**, **source masking**, **NVIC**, **pending**, **enable bit**.
- **Core exception** (HardFault, SVCall, PendSV, SysTick).
- **Backend**, **dispatcher**, **CLINT**, **HART**.
- **Expansion**, **rustfmt**, **cargo expand**, **SCR** (system control register).
- **Confidentiality, integrity, availability**; **HAL**, **PAC**, **executor**.
- **async / await**, **delay / delay_until**, **Arbiter**, **Channel**.

### Notation on screen
- Code in a monospace face on dark panels, highlighted line by line; no listing taller than about 14 lines at once.
- `π(R) = 2` for a ceiling, labelled once in words (*R's ceiling: the highest priority of any task that uses R*).
- Times in the masking timeline are the source's moments **t1–t4**, with no length; blink times are in **seconds**.
- Never more than about four lines of text beside a diagram.

### Palette
- Terminal: night blue `#0f1720` floor, concourse glass `#9fc3d6` at 20%, warm sign amber `#f2b84b` for anything that holds tasks off (the boarding sign, a closed gate door, a lock).
- Arm: copper `#b87333`; RISC-V: sea green `#4fb39a`; version 1: dusty mauve `#b08aa6`; version 2: bright teal `#3fc1c9`.
- Task chips: A teal `#3fb6a8`, B coral `#f08a5d`, C violet `#a78bfa`, D green `#8bd17c`; idle grey `#6c7780`. Resource badge slate blue `#6a8fd8`.
- Diff: removed `#e06c75` on `#3a1f24`, added `#98c379` on `#1f3324`.
- Text off-white `#ecebe6`; muted labels `#8e9aa3`.

### The scenarios (from `check/check.py`)
- **The masking timeline** (the source's): idle at 0, B at priority 1, A at priority 2; R used by A and B, so `π(R) = 2`. t1: B locks R, which disables A in the NVIC. t2: A becomes pending and does not start. t3: B unlocks, A is re-enabled and preempts B. t4: A completes; B resumes. Under BASEPRI, BASEPRI goes to 2 at t1 and back to 0 at t3; every start, pend and completion happens at the same moment.
- **Task C** (*illustration*): priority 3, no resources, pending at t2. It starts at once under both methods; only A is disabled.
- **Task D** (*illustration*): priority 2, no resources. It waits for the unlock under both methods.
- **Agreement:** masking and BASEPRI give identical outcomes in all 1,296 small runs tried (three tasks, priorities 1–3, every set of users of R, every pend time).
- **Table 1:** 7 cores; 3 masking (M0, M0+, M23), 4 ceiling (M3, M4, M7, M33).
- **Table 2:** 3 backends; ✓ counts 3, 1, 2. Four backends named in prose (adds ESP32-C6). Priorities 0–255: 256 levels.
- **SCR:** `1 << 1` = 2, bit 1 only.
- **Blinky:** v1 blinks at 1, 2, 3 s (1000 ticks at 1000 Hz = 1 s; first one scheduled from init); v2 at 0, 1, 2 s (spawned at once, delay at the end of the loop). LED on after init, then off, on, off. The computed diff: 20 lines removed, 18 added.

### Pause beats (4 s countdown ring each)
1. **S2.2:** *Task C, priority 3, uses no resources. It becomes pending at t2, while B holds the lock. Does it start?* Yes, at once: the lock disabled tasks up to R's ceiling, 2.
2. **S7.3:** *In version one, the first blink came one second after start. When does it come in version two?* Straight away, at 0 s; then 1 s, 2 s.

---

## S0. Cold open (~0.9 min) *[RTIC on RISC-V devices; Target Architecture, introduction]*

**S0.1: Same case, different ground**
- An R-T-I-C application is a list: tasks, the priorities they run at, and the resources they share. That list doesn't change from chip to chip. What changes is the ground underneath it: which register a lock can use, whether interrupts come from real hardware or from software pretending to be hardware, and which version of the framework you're on. This is about those differences, and how little of your code they touch.
- *On screen:* R1, the cabin case; then four labels in turn: *Cortex-M4*, *Cortex-M0*, *RISC-V*, *v1 → v2*.

*Animation, slide S0-1*
- **One case, four arrival halls.** R1 sits open on a plain floor at centre: chips A and B, badge R, a small priority list. Behind it, a wide photograph of an arrival hall, softly out of focus.
- On "the ground underneath it", the hall behind the case changes four times, one per clause, each a hard cut with a hall name in a small sign: *Cortex-M4*, *Cortex-M0*, *RISC-V*, *v1 → v2*. On each cut, **`whiteBalance`** shifts the whole frame to that hall's light: warm sodium (temperature +0.6), cool fluorescent (−0.5, tint +0.2), green-tinged LED (tint −0.4), then neutral. The case's contents never move; only their colour cast changes.
- On "how little of your code they touch", the effect settles to neutral and the case's contents brighten slightly against the hall.
- End state: the open case under neutral light; the four hall names stacked small at the right.

**S0.2: The few words we need**
- A few words first. A task is a function the interrupt hardware starts, at a fixed priority. A resource shared between tasks has a priority ceiling: the highest priority of any task that uses it. A lock on that resource holds off every task at or below the ceiling until it's released, so nothing else can touch the data meanwhile. A software task has no interrupt of its own; the framework borrows a spare one to start it. And a monotonic is a timer whose count only goes up, used to wait until a given time.
- *On screen:* the five terms and one-line definitions; `π(R) = max priority of R's users`.

*Animation, slide S0-2*
- **A terminal directory.** A tall backlit directory panel, the kind beside an escalator, rises from the bottom of the frame. It has five coloured zones, each a term: *task*, *priority ceiling*, *lock*, *software task*, *monotonic*.
- As each term is spoken, its zone lights and its one-line definition types into it. On "priority ceiling", chips A (2) and B (1) appear on a small floor plan inside the zone, a thread runs from each to badge R, and *π(R) = 2* engraves under the badge. On "lock", the zone's floor plan gains an amber line at height 2. On "software task", a chip without a wire borrows a spare one from a spool. On "monotonic", a counter in the zone ticks upward and never back.
- At the end, a lit start dot appears at the top of the panel and a route draws down through six destinations: *locks on Arm*, *masking*, *RISC-V*, *generated code*, *R-T-I-C and the rest*, *version 1 → 2*.
- End state: the directory, five lit zones, the route drawn.

## S1. A lock on Arm (~1.3 min) *[Target Architecture: Table 1, Priority Ceiling]*

**S1.1: One number over the gates**
- On most Arm Cortex M cores, a lock costs almost nothing, because these cores have a base-priority register. Write a number into it, and every interrupt at that priority or below is held back, while those above still run. So a lock writes the resource's ceiling into the register, and putting the old value back is the unlock. One register write each way, and the hardware does the rest.
- *On screen:* *BASEPRI = 2*; tasks at or below 2 held; tasks above 2 run.

*Animation, slide S1-1*
- **The boarding-group sign.** A concourse seen in perspective: five gates numbered 1–5 down one side, and above the walkway a single amber sign reading *NOW BOARDING: GROUPS ABOVE 0*. A small label under it: *base-priority register*.
- On "write a number into it", the sign's digit rolls from 0 to 2. Gates 1 and 2 dim and their waiting chips sit down; gates 3 to 5 stay lit, and a chip at gate 4 walks through.
- On "putting the old value back", the digit rolls back to 0 and gates 1 and 2 relight. Two counters appear beside the sign: *lock: 1 write*, *unlock: 1 write*.
- End state: the sign at 0, all gates lit, the two counters.

**S1.2: Which cores have it**
- Not every core has that register. Of the seven common Cortex M cores, four have it: the M three, M four and M seven, from the Arm v7 M architecture, and the M thirty-three, from Arm v8 M mainline. Three don't: the M zero and M zero plus, from Arm v6 M, and the M twenty-three, from Arm v8 M baseline. On those three, R-T-I-C uses a different method, called source masking.
- *On screen:* the seven cores with architecture and method (Table 1): ceiling ×4, masking ×3.

*Animation, slide S1-2*
- **A travel-adapter guide card.** A long laminated card like the ones sold with plug adapters: a column of seven "destinations" (the cores), each with its "local standard" (the architecture), and two plug-shape columns at the right, a round copper plug headed *priority ceiling* and a flat sea-green plug headed *source masking*.
- On each core as it's named, its row lights and a small plug icon drops into the right column: four copper (M3, M4, M7, M33), three sea-green (M0, M0+, M23). Rows group by colour as the plugs land, without changing order.
- On "source masking", the three sea-green rows lift slightly from the card and their architecture cells (*ARMv6-M*, *ARMv8-M-base*) underline.
- End state: the card with seven rows, 4 copper and 3 sea-green; the counts *4* and *3* at the column feet.

**S1.3: No sign to hang**
- Source masking does without the register. Instead of one number saying who may start, a lock goes to the interrupt controller and switches off, one by one, the interrupts of the tasks that have to wait. The functionality is the same as with the base-priority register, with one exception, which comes in a moment. First, let's watch a lock happen this way.
- *On screen:* *no BASEPRI → switch interrupt sources off*; *same functionality, one exception*.

*Animation, slide S1-3*
- **A bare bracket.** The concourse from S1-1 again, but in sea green and labelled *Cortex-M0*. Where the boarding sign hung, there's only a **bare sign bracket**, its two cable ends taped off and dangling.
- On "switches off, one by one", a small switch appears on the doorframe of each gate, each with its own tiny indicator lamp; the lamps on gates 1 and 2 turn amber one after the other, a clear beat apart. (The individual doors are shown in S2-1; here only the switches.)
- On "with one exception", a fifth, doorless gate at the end of the row is outlined in dashes with a question mark, and left there.
- End state: the bare bracket, five switch lamps, the dashed gate with its question mark.

## S2. Source masking, step by step (~2.9 min) *[Target Architecture: Source Masking, Figure 1]*

**S2.1: A lock in four moments**
- Take two tasks and the idle loop. Task B has priority one, task A priority two, and both use a resource R, so R's ceiling is two. At the first moment, B locks R. On a core without the register, that lock tells the interrupt controller, the N-V-I-C, to disable every task at or below the ceiling, which here means A. At the second moment, A becomes pending: an interrupt arrives, or B spawns it. A outranks B, but it's disabled, so it can't start. At the third moment, B unlocks: the controller re-enables A, and A preempts B straight away. At the fourth, A completes, and B carries on where it stopped.
- *On screen:* the timeline with idle (0), B (1), A (2), marks *t1*–*t4*; *π(R) = 2*; *A disabled* from t1 to t3.

*Animation, slide S2-1*
- **Two jet-bridge doors.** Two gates side by side, seen from the concourse: gate A (teal, priority 2) and gate B (coral, priority 1), each with a jet-bridge door that slides shut on a rail. Below, the source's timeline as a clean track diagram: three lanes (idle 0, B 1, A 2), with the moments *t1*–*t4* as tick marks still unlabelled.
- On "B locks R" (t1): B's lane is running; the *t1* mark lights, and gate A's jet-bridge door slides shut with an amber strip across it reading *disabled*. Badge R slides onto B's lane.
- On "A becomes pending" (t2): a teal passenger chip arrives at gate A's closed door and waits, marked *pending*; on the timeline, A's lane shows a dashed segment from t2.
- On "B unlocks" (t3): gate A's door slides open, the strip vanishes, the chip walks straight through, and A's lane turns solid while B's drops to dashed (*preempted*). Badge R moves to A's lane.
- On "A completes" (t4): A's lane ends; B's lane turns solid again from t4 on.
- End state: the full four-moment timeline, both doors open, *π(R) = 2* in the corner.

**S2.2: A task above the ceiling (pause beat)**
- Before the answer: add a task C, at priority three, that doesn't use R. It becomes pending at the second moment, while B still holds the lock. Does C start?
- *[4 s countdown]*
- Yes, at once. The lock switched off only the tasks up to R's ceiling, which is two, and C is above it. C preempts B, finishes, and B carries on with the lock still held.
- *On screen:* the question card; then *C: 3 > π(R) = 2 → starts at t2*.

*Animation, slide S2-2*
- **Question:** the timeline from S2-1, frozen at t2, with a fourth lane at the top for C (violet, 3, *illustration*) and a C chip pending at t2. To its left, a floor plan of three gates in a row with a retractable-belt **stanchion** line that runs from gate 1 to gate 2 and stops. The question card and the ring; nothing moves during the countdown.
- **Answer:** C's chip walks past the end of the stanchion belt and through gate 3; C's lane turns solid at t2 and ends a short way on, B's lane dashes for that stretch and resumes. Badge R stays with B. The answer line types in.
- End state: the timeline with C's short run inside B's lock; the stanchion still in place.

**S2.3: Same events, either way**
- Run the same moments on a core with the base-priority register, and every event lands at the same time: A waits, A preempts at the unlock, C runs straight through. That's what the same functionality means. Notice one more thing: the rule goes by priority, not by who shares. A task D at priority two that never touches R also waits for the unlock, under either method.
- *On screen:* two timelines, *BASEPRI* and *masking*, identical; *1,296 runs, all identical*; D (2) waits.

*Animation, slide S2-3*
- **Twin CCTV monitors.** Two security monitors on a bracket, each with a grainy concourse view and a running timestamp: the left labelled *Cortex-M4 · BASEPRI*, the right *Cortex-M0 · masking*. The left shows the boarding sign from S1-1; the right shows the switch lamps from S1-3.
- On "every event lands at the same time", both feeds replay t1–t4 side by side: on the left the sign's digit goes 0 → 2 → 0, on the right the lamp for gate A goes amber and back. Each time a chip starts, pends or completes, a small marker drops onto a shared strip under both monitors, and every marker lands on both at once. The counter *1,296 runs, all identical* ticks up under the strip.
- On "a task D at priority two", a green chip D (*illustration*) joins both feeds at gate 2, which has no thread to R, and waits on both until the unlock.
- End state: two monitors paused at t3, one shared strip of matched markers, D starting on both.

**S2.4: Four gates with no door**
- Now the exception. Some handlers aren't ordinary interrupts but core exceptions: HardFault, S-V-Call, PendS-V and SysTick. Masking works through the interrupt controller, and these sources can't be switched off there. So, on Arm v6 M and v8 M baseline, a task bound to one of them can't share a resource with other tasks: there would be no way to hold it off during someone else's lock. Everything else carries over unchanged.
- *On screen:* *HardFault · SVCall · PendSV · SysTick*; *masking: can't share resources*.

*Animation, slide S2-4*
- **Bus gates.** The dashed gate from S1-3 resolves into four bus gates at the end of the concourse, each just a painted bay and a name board: *HardFault*, *SVCall*, *PendSV*, *SysTick*. None has a door; each doorframe shows an empty mounting where a switch would go.
- On "can't be switched off there", a dashed amber line (a lock's reach) sweeps down the row of ordinary gates, closing their doors, and passes the four bus gates without effect.
- On "can't share a resource", a thread from badge R reaches toward the SysTick stand and stops short with a small red bar: *no shared resources*.
- End state: four doorless bus gates, the red bar, the ordinary gates reopening behind.

## S3. RISC-V (~1.6 min) *[RTIC on RISC-V devices; Target Architecture: RISC-V Devices, Table 2]*

**S3.1: Four heads for one adapter**
- R-T-I-C also runs on RISC five, and there a backend picks the method. Four are named. Two are for particular chips, the ESP thirty-two C three and the ESP thirty-two C six, and on those R-T-I-C works much as it does on Cortex M. The other two go almost anywhere. The machine-environment-call backend starts tasks by raising a software exception, on any RISC five device. The C-lint backend does the same job by writing a software-interrupt register in a core-local interruptor, the CLINT, on devices that have one.
- *On screen:* the four backend names; *ESP32-C3*, *ESP32-C6*: like Cortex-M; *mecall*: any RISC-V, exception; *clint*: CLINT, MSIP register.

*Animation, slide S3-1*
- **A travel adapter with interchangeable heads.** A sea-green adapter body lies in an open zip pouch; four heads sit in pouch slots, each stamped with a backend name: `riscv-esp32c3-backend`, `riscv-esp32c6-backend`, `riscv-mecall-backend`, `riscv-clint-backend`.
- On the two chip names, the two ESP heads click onto the body in turn, and each shows a tiny chip outline with a real interrupt-controller block inside, copper like the Arm ones.
- On "the machine-environment-call backend", its head clicks on and a small exception bolt-icon with *ecall* appears inside it; on "the C-lint backend", its head clicks on and a single register cell labelled *MSIP* flips from 0 to 1 inside it.
- End state: the body with the C-lint head fitted, the other three in their slots, each labelled.

**S3.2: Software pretending to be hardware**
- Those last two aren't full hardware: they emulate an interrupt controller in software. So they have no hardware tasks at all, only software tasks, and the number of software tasks isn't limited by how many physical interrupts the chip has. You don't list spare interrupts for them to borrow either: R-T-I-C generates its own. And priorities run from zero, for the idle task, all the way to two hundred and fifty-five.
- *On screen:* *software tasks only*; *not bounded by interrupt sources*; *no dispatchers list*; *priorities 0 … 255 (256 levels)*.

*Animation, slide S3-2*
- **A moving walkway past numbered gates.** A long moving walkway seen from above, its handrail running into the distance. Along it, gate number plates: 0, 1, 2, … The gates on the left are physical doors (*hardware interrupts*); on the right, painted outlines only.
- On "only software tasks", the physical doors fade out entirely; only the painted outlines remain. On "not limited", the walkway keeps going past where the last physical door had been, and gate plates keep appearing without end.
- On "R-T-I-C generates its own", a small label *dispatchers: generated* stamps onto the walkway's start. On "two hundred and fifty-five", the camera rushes along the walkway, the plates blurring by, and stops at a final plate *255*; plate *0* at the start is labelled *idle*. A counter reads *256 levels*.
- End state: plates 0 and 255 framed at the two ends of a long walkway; the counter.

**S3.3: Which one fits**
- Side by side: the ESP thirty-two C three backend has hardware tasks and software tasks, and its task count is bounded by the hardware. The machine-environment-call backend has software tasks only, on any device. The C-lint backend also has software tasks only, but needs one extra setting: which hardware thread, or HART, runs your application. For an E three ten X chip, you write backend equals H zero in the app attribute, and R-T-I-C always refers to HART H zero.
- *On screen:* Table 2 (three rows, five columns); the listing `#[rtic::app(device = e310x, backend = H0)]` (Appendix G, listing 2).

*Animation, slide S3-3*
- **A seat reservation.** The three backends as three rows on a comparison panel with five columns (*targets*, *config*, *hardware tasks*, *software tasks*, *bounded by HW*). Ticks drop in row by row: three, one, two.
- On "needs one extra setting", the C-lint row's *config* tick glows, and a small paper seat-reservation slip slides out of it, the kind tucked into a seat back on a long-distance service, with one printed field: *HART*. The e310x listing types in beside it; on "H zero", the field on the slip fills with *H0* and the same token in the listing highlights.
- End state: the panel with all ticks, the slip reading *HART: H0*, the listing.

## S4. Reading the generated code (~1.4 min) *[Inspecting generated code]*

**S4.1: What the app becomes**
- To see what an application turns into, there are two ways in. Every build leaves a file in the target folder called R-T-I-C expansion dot R-S. It holds only the expansion of the app attribute, not your whole program, and only for the last application you built. It isn't formatted, so run rust-format on it before you read it. Or use cargo expand, which expands every macro in your crate and gives the same output.
- *On screen:* `target/rtic-expansion.rs`; *the #[rtic::app] item only; last build only*; `$ rustfmt target/rtic-expansion.rs`; `cargo expand --example smallest | tail`.

*Animation, slide S4-1*
- **A seat-back card, unreadable then sharp.** A seat-back safety card, the folded kind found in a seat pocket, opens at centre. Its inside is a dense wall of generated Rust printed in one solid block with no line breaks, and under **`linearProgressivePixelate`** it is unreadable: blocks of 40 px at the right edge grading to 12 px at the left.
- On "the expansion of the app attribute only", a slim tab labelled *#[rtic::app]* pokes out of the card's top edge; the rest of the program sits as a greyed silhouette behind, labelled *not included*. On "the last application you built", a small date stamp on the card's corner reads *last build*.
- On "run rust-format", a command line `$ rustfmt target/rtic-expansion.rs` types beneath the card, and the pixelation's start and end points slide across the card left to right, block size falling to 1 behind the sweep: the wall breaks into indented lines as it sharpens.
- On "cargo expand", a second command `cargo expand --example smallest | tail` types under the first, with a small *=* between the two outputs.
- End state: the sharp, indented card; both commands below it.

**S4.2: A main that sleeps**
- Here's the end of that file for the smallest possible application. Its main function disables interrupts, then takes the core peripherals. The next line sets bit one of the system control register: one shifted left by one is two, and that bit tells the core to go back to sleep after each interrupt handler. Then interrupts come back on, and main loops forever on wait for interrupt. There's no scheduling loop here at all. Between interrupts, the chip just sleeps.
- *On screen:* the expansion listing (Appendix G, listing 1), *excerpt, as printed*; a 32-cell register strip *SCR*, bit 1 set; `1 << 1 = 2`.

*Animation, slide S4-2*
- **An eye mask and a chime.** The expansion listing sits on a dark panel at left, marked *excerpt, as printed*. At right, a departure-lounge seat seen side-on, with a traveller silhouette beside a closed eye mask on the armrest.
- Each line highlights as it's described. On `interrupt::disable()`, a small speaker grille above the seat (the terminal's public-address chime) goes grey. On `core.SCB.scr.modify(|r| r | 1 << 1)`, a 32-cell strip labelled *SCR* slides in under the listing; a *1* shifts left one place into cell 1 and lights it, and `1 << 1 = 2` writes beside the strip, with *sleep after each handler* under cell 1.
- On `interrupt::enable()`, the grille goes back to white. On `loop { rtic::export::wfi() }`, the eye mask goes on; the grille chimes once (one ring of sound waves), the silhouette sits up for a beat (*a handler runs*), then the mask goes back on by itself. This repeats once more, faster.
- End state: the listing with the loop highlighted, the strip with bit 1 lit, the traveller asleep.

## S5. R-T-I-C and the rest (~3.4 min) *[RTIC vs. the world; RTIC vs. Embassy; Awesome RTIC examples]*

**S5.1: Lowest level, no promises from above**
- How does this compare with a traditional real-time operating system? It's hard to compare like with like. R-T-I-C works at the lowest level of abstraction there is, the interrupts themselves, and its abstractions cost nothing at run time. An operating system, on its own, promises nothing about the safety of the system built on it. Not even a formally verified kernel like S-E-L four does. As its own F-A-Q puts it: an OS kernel, verified or not, does not automatically make a system secure.
- *On screen:* *lowest level of abstraction · zero-cost*; the seL4 quote in full (A.2), attributed *seL4 FAQ*.

*Animation, slide S5-1*
- **A travel advisory.** A tall information stand in the concourse displays a printed **travel advisory** notice in a clear sleeve: a header bar *ADVISORY*, and an empty body.
- On "the lowest level of abstraction", a small stack diagram draws beside the stand: *application / RTOS / hardware*, with R-T-I-C drawn as a thin band pressed right against *hardware*; the label *zero-cost* attaches to it.
- On "Not even a formally verified kernel", the advisory's body fills with the seL4 quote, line by line, and the attribution *seL4 FAQ* signs off at the bottom. A small badge *verified* on the RTOS layer of the stack remains, but the advisory's header bar flashes once.
- End state: the advisory with the full quote; the stack diagram beside it.

**S5.2: Three things to protect**
- Security is often split three ways: confidentiality, keeping data from those who shouldn't see it; integrity, keeping it accurate and complete; and availability, keeping it there for those who should. A traditional operating system can guarantee neither of the first two, because both need the critical code itself to be trusted. And once memory is handed out while the program runs, availability becomes the application's problem as well: whether the memory will still be there when it's needed.
- *On screen:* *confidentiality · integrity · availability*; *needs trusted code*; *dynamic allocation → availability is the application's problem*.

*Animation, slide S5-2*
- **Three gate windows.** Three tall gate windows in a row look out onto the stands, each with a name stencilled on the glass: *confidentiality*, *integrity*, *availability*. Through each, an aircraft on a stand in clear night air.
- On "neither of the first two", the first two windows' stencils underline in amber and a small tag *needs trusted code* hangs below them.
- On "memory is handed out while the program runs", **`snowFall`** begins, masked to the third window only (flakes 300, wind 0.2, opacity rising over 3 s): the aircraft behind it disappears into snow while the other two windows stay clear. A small boarding light beside it switches from green to amber: *delayed*.
- End state: two clear windows, one snowed in, the *delayed* light.

**S5.3: Every seat assigned**
- R-T-I-C's answer is to have your back. Everything is declared up front: the tasks, their priorities, the resources and who uses each, so the whole system is known before it runs. Rust then looks after integrity: no unexpected aliasing, changes only where they're declared, lifetimes and valid data. And the kernel itself can't fail inside, because it never allocates memory at run time.
- *On screen:* *static, declarative model*; *Rust: aliasing · mutability · lifetimes · data validity*; *infallible kernel, no dynamic allocation*.

*Animation, slide S5-3*
- **A seat map, fully assigned.** A cabin seat map in plan view, rows and aisles, every seat empty and grey.
- On "everything is declared up front", every seat fills in one sweep from front to back: task chips in their priority rows, badge R at a seat between A and B with a thin line to each. A *closed* stamp lands on the map's header: no seats added later.
- On "Rust then looks after integrity", four small icons attach along the aisle, each with a word: *aliasing*, *mutability*, *lifetimes*, *data validity*.
- On "never allocates memory at run time", a dashed *add seat* button at the end of the map greys out and stays grey.
- End state: the full seat map, the four icons, the greyed button.

**S5.4: Package or independent**
- Embassy is the other well-known option for async embedded Rust. It provides hardware abstraction layers as well as an executor, the runtime that drives the async tasks. R-T-I-C provides only the execution framework. Device support comes from elsewhere: a peripheral access crate and a hardware abstraction layer that you choose yourself, for example from the S-T-M thirty-two R-S project.
- *On screen:* *Embassy: HAL (embassy-stm32) + executor (embassy-executor)*; *R-T-I-C: framework only*; *+ PAC + HAL (stm32-rs)*.

*Animation, slide S5-4*
- **A package-holiday brochure and a self-booked trip.** Left: a glossy holiday **brochure**, its cover headed *Embassy*, opening to a single bundled offer with two items printed in it: *HAL: embassy-stm32* and *executor: embassy-executor*, under one price tag.
- Right: three separate items laid on a table, as a self-booked trip: a slim card *R-T-I-C: framework*, and two blank slots beside it.
- On "you choose yourself", two separate cards drop into the slots from above: *PAC* and *HAL*, each stamped *stm32-rs*.
- End state: the brochure on the left, three cards on the right.

**S5.5: Swapping souvenirs**
- The two also differ in where exclusive access comes from. R-T-I-C wants it at the lowest level it can get, ideally guarded by the hardware itself. But the pieces mix. R-T-I-C's monotonics work inside Embassy's executor, and Embassy's sync primitives work inside an R-T-I-C application, though R-T-I-C's own sync crate is the recommended choice there. And there's a shared repository of example projects to start from.
- *On screen:* *exclusive access: as low as possible, ideally hardware-guarded*; *rtic-monotonics → embassy-executor*; *embassy-sync → R-T-I-C (rtic-sync recommended)*; *examples repository*.

*Animation, slide S5-5*
- **Two rucksacks.** Two open rucksacks on a bench, one with *Embassy* stitched on its flap, one with *R-T-I-C*. Inside the R-T-I-C one, a small padded case with a hardware-lock icon: *exclusive access, hardware-guarded*.
- On "R-T-I-C's monotonics", a small souvenir clock labelled *rtic-monotonics* lifts out of the R-T-I-C rucksack and drops into the Embassy one. On "Embassy's sync primitives", a souvenir *embassy-sync* lifts the other way; as it lands, a small card *rtic-sync recommended* clips on beside it.
- On "repository of example projects", a slim guidebook labelled *examples* slips into a side pocket of each rucksack.
- End state: two rucksacks with swapped souvenirs and the same guidebook.

## S6. From version one to version two (~2.0 min) *[Migrating from v1.0.x to v2.0.0: Rust Nightly & stable, Migrating to rtic-monotonics, Software tasks must now be async, Using rtic-sync]*

**S6.1: Four compartments**
- Now, versions. Moving an application from R-T-I-C version one to version two comes in four steps. First, the toolchain: version two point one runs on stable Rust from one point seventy-five, while older releases need a nightly compiler. Second, timers move out into their own crates. Third, software tasks become async. Fourth, a new crate, R-T-I-C sync, takes over some of what spawning used to do.
- *On screen:* *1 · stable Rust ≥ 1.75 (v2.1.0)*; *2 · monotonics → rtic-time, rtic-monotonics*; *3 · software tasks: async*; *4 · rtic-sync*.

*Animation, slide S6-1*
- **Packing cubes.** An empty holdall lies open, and four zip-up packing cubes sit beside it, numbered 1–4, each a different shade between mauve (v1) and teal (v2).
- On each step, its cube zips shut with its label showing (*stable Rust 1.75*, *monotonics*, *async tasks*, *rtic-sync*) and drops into the holdall in order, nesting against the previous one.
- End state: the holdall packed with four labelled cubes, zipped half shut, *v1 → v2* on its tag.

**S6.2: Spawned later, or waiting**
- In version one, a timer was declared inside the app with a monotonic attribute, and a task was scheduled for later with spawn after or spawn at. In version two, that attribute is gone. Timers live in two crates, R-T-I-C time and R-T-I-C monotonics, set up with a macro, and instead of being spawned into the future, a task waits for itself: delay waits for a duration, and delay until waits for an instant.
- *On screen:* *v1: #[monotonic], spawn_after, spawn_at*; *v2: rtic-time + rtic-monotonics, delay, delay_until*.

*Animation, slide S6-2*
- **A ticket-office window.** An old glass ticket-office window, mauve-framed, with its services gilded on the glass: `#[monotonic]`, `spawn_after`, `spawn_at`.
- On "that attribute is gone", **`shatter`** breaks the glass (pattern bricks, centre at the gilded text, strength high, gravity on): the three gilded words fall away with the pieces.
- Behind the empty frame, a teal self-service panel is revealed, with two crate labels at its top, *rtic-time* and *rtic-monotonics*, and on "delay" and "delay until" two buttons light in turn, labelled `delay` and `delay_until`.
- End state: the empty mauve frame around the teal panel, two lit buttons.

**S6.3: A loop that never leaves**
- Software tasks must now be async functions, and that changes what a task can be. A task may now never return, as long as there's an await inside its loop: each await hands the processor back. Here, a task loops forever, waiting on a channel, and handles each value as it arrives. It can still lock shared resources, as before.
- *On screen:* the run-forever listing (Appendix G, listing 3); *no return needed, if the loop awaits*.

*Animation, slide S6-3*
- **A shuttle-bus loop.** A terminal shuttle bus runs a closed loop road drawn in plan view, with one stop labelled `recv().await`. The listing sits at the right.
- As `loop {` highlights, the bus drives the loop. At the stop it halts and its roof light goes dim (*waiting*); while it waits, other small chips pass along the road in the background (*others run*). A parcel arrives at the stop; the bus collects it, its roof light comes on, and on `do_something_with_value(value);` it drives round again.
- On "lock shared resources", badge R rides on the bus roof for one lap and is handed off at the stop.
- End state: the bus at the stop again, waiting; the listing with `.await` highlighted.

**S6.4: Taking turns and passing things**
- For the cases where you used to spawn a task just to hand it something, R-T-I-C sync has two tools. An Arbiter lets tasks await their turn at a shared resource, with no lock: one at a time gets it, and the rest wait. A Channel carries values from one task to another, and it works from async and non-async tasks alike.
- *On screen:* *Arbiter: await access, no lock*; *Channel: task → task (async and non-async)*.

*Animation, slide S6-4*
- **A photo booth and a left-luggage counter.** Left: a **photo booth** with a curtain and a short queue of three chips; above it, *Arbiter*. One chip goes in, the curtain closes, a strip of photos drops into the slot, the chip leaves and the next goes in; the queue never pushes.
- Right: a **left-luggage** counter with *Channel* above it. A coral chip hands over a parcel and receives a numbered tag; a teal chip later presents the tag and collects the parcel. A small grey chip without an *async* badge also hands one in (*non-async*).
- End state: the booth with one inside and one waiting; the counter with one parcel on the shelf.

## S7. Blinky, before and after (~2.7 min) *[Migrating: A complete example; Blinky v1; Blinky v2; diff]*

**S7.1: Version one books the next one**
- Here's a complete version-one application: an L-E-D that blinks. Its monotonic is the SysTick timer, ticking a thousand times a second. Init starts that timer at thirty-six megahertz, sets up the L-E-D, switches it on, and schedules blink for a thousand ticks later: one second. Blink flips the L-E-D, and its last act is to schedule itself again, another second on. So the blinks come at one, two and three seconds, each one booking the next.
- *On screen:* v1 excerpts (Appendix G, listing 4); *1000 ticks ÷ 1000 Hz = 1 s*; blink times *1 s, 2 s, 3 s*.

*Animation, slide S7-1*
- **Return tickets.** The v1 listing scrolls on a mauve-edged panel at left, highlighting `type MonoTimer = Systick<1000>;`, `Systick::new(cx.core.SYST, 36_000_000)` and the first `blink::spawn_after(...)`. At right, a time axis 0–4 s and an LED lamp, lit after init.
- On "a thousand ticks later", a small **return ticket** prints from the init line and flies to the 1 s mark, labelled *1000 ticks = 1 s*.
- On "its last act", at 1 s the ticket is punched, the LED goes dark, and the last line of blink, `blink::spawn_after(...)`, prints a new return ticket that flies to 2 s; at 2 s the LED lights and a ticket flies to 3 s; and so on to 3 s.
- End state: the axis with punched tickets at 1, 2, 3 s and a fresh one at 4 s; the LED dark.

**S7.2: Version two waits instead**
- Now version two. The imports change, and one macro line outside the app creates a SysTick monotonic called Mono, at a thousand hertz. Init loses its third return value, starts Mono instead, and spawns blink once, with nothing about time. Blink becomes async and wraps its old body in a loop. At the end of each pass, it awaits Mono's delay of a thousand milliseconds, and goes round again.
- *On screen:* v2 excerpts (Appendix G, listing 5); *(Shared, Local)*; *spawn once*; *delay at the end of the loop*.

*Animation, slide S7-2*
- **A travel journal's page turns.** The v1 listing from S7-1 now sits on the right-hand page of an open travel journal, its spine down the middle, a mauve ribbon marker.
- On "Now version two", **`pageTurn`** (fold from the right edge, fold radius generous, back page in paper colour) lifts the v1 page and turns it over; the new right-hand page holds the v2 listing, teal-edged.
- Each change highlights as it's named: `systick_monotonic!(Mono, 1000);`; the shortened `(Shared, Local)`; `Mono::start(...)`; `blink::spawn().ok();`; `async fn blink`, with `loop {` and its closing brace drawn as a bracket around the old body; `Mono::delay(1000.millis()).await;` at the bottom of the loop.
- End state: the journal open at v2, with the loop bracket and the delay line lit.

**S7.3: When is the first blink? (pause beat)**
- Before the answer: in version one, the first blink came one second after start. When does it come in version two?
- *[4 s countdown]*
- Straight away. Blink is spawned with no delay, and the delay sits at the end of the loop, so the blinks come at zero, one and two seconds. Each blink is a second earlier than before; the rhythm is the same.
- *On screen:* the question card; then *v1: 1, 2, 3 s · v2: 0, 1, 2 s*.

*Animation, slide S7-3*
- **Question:** a gate screen with two lines: *v1 first blink: 1 s* and *v2 first blink: ?*, the v2 loop excerpt below it. The ring; nothing moves during the countdown.
- **Answer:** the *?* flips to *0 s*. Below, two time axes stack: v1's blinks at 1, 2, 3 s and v2's at 0, 1, 2 s, linked by short arrows each shifting one second left. A small LED beside each axis toggles in step: off, on, off.
- End state: the gate screen answered; the two axes, one second apart.

**S7.4: Two diffs**
- A diff of these two programs is published alongside them, marked as possibly not fully accurate, and it doesn't match them. It imports a different SysTick type and creates a token by hand. It keeps the monotonics in init's return type. It puts the delay at the top of the loop, which would bring back the one-second start. And it drops a closing brace. Here instead is the diff worked out from the two listings themselves: twenty lines out, eighteen in.
- *On screen:* the published diff as published, marked *published, "may not be 100% accurate"*, its four mismatches circled; then the computed diff (A.1), *20 removed · 18 added*.

*Animation, slide S7-4*
- **Taped askew to a lounge wall.** The published diff appears as a long printout taped to the wall of the departure lounge, red and green lines intact. Under **`skew`** (x 7°, y −3°, origin top left) it hangs crooked, and it eases further off true on each mismatch as it's named: `use rtic_monotonics::Systick;` and `create_systick_token!()` circled; `init::Monotonics` circled; `SysTick::delay(1000.millis()).await;` at the loop's top circled, with a tiny axis *1, 2, 3 s*; the gap where `-        }` should be, marked with a red caret.
- On "worked out from the two listings", a clean printout slides in beside it, square to the frame, and the skew on the old one relaxes to 0° as it fades behind: the computed diff, removed and added lines in two blocks, *20 removed · 18 added* at its foot.
- End state: the computed diff, square; the published one faint behind it.

## S8. Close (~0.5 min) *[Under the hood: work in progress]*

**S8.1: The same case**
- So one application crosses chips and versions with little change. On Arm cores without the base-priority register, locks switch interrupt sources off instead, with the same result. On RISC five, a backend picks the method. The generated code is there to read. And in version two, time is something a task waits for, not something it's spawned into.
- *On screen:* R1; four one-line recaps.

*Animation, slide S8-1*
- **The case, packed and closed.** R1 sits under plain neutral light (no effect), contents as in S0-1. Four embroidered travel patches press onto its lid, one per sentence: a gate switch lamp (*masking*), an adapter head (*RISC-V*), a seat-back card (*generated code*), a shuttle-bus loop (*v2: await*).
- On the last sentence, the lid closes and the case stands upright on its wheels.
- End state: the closed case with four patches.

---

## Appendix A: Corrections and checks

### A.1 Values computed by `check/check.py` (213 checks)
- **Table 1:** seven rows in source order; method derived from the prose rule (masking ⇔ ARMv6-M or ARMv8-M-base) matches every row; 3 masking, 4 ceiling; seven check marks on the page.
- **Table 2:** three rows; ✓ counts 3, 1, 2, consistent with the prose (software-only backends, unbounded, clint config); ESP32-C6 absent from the table, present in the prose list; priorities 0–255 stated twice, 256 levels.
- **Masking timeline:** t1 B locks R (disables A; BASEPRI 2); t2 A pending, not started; t3 B unlocks, A preempts B; t4 A completes, B resumes. Starts, pends and completions identical under both methods.
- **Pause 1:** C (3) starts at t2 under both; only A disabled. **D (2, no resources)** waits under both.
- **Agreement:** masking and BASEPRI identical in all **1,296** small runs.
- **The wording check:** with the literal reading of "equal to or less than any task which shares resources with B" (see A.2.4), a C at 3 sharing a second resource with B is blocked needlessly; the per-resource ceiling reading matches BASEPRI.
- **SCR:** `1 << 1` = 2, only bit 1 set; the printed expansion is 15 lines.
- **Blinky:** both listings verbatim (p.94/p.95 split handled); v1 63 lines, v2 61; the computed diff, 20 removed and 18 added, contains every line shown on screen; the blink body is kept, indented one level; v1 at 1, 2, 3, 4 s; v2 at 0, 1, 2, 3 s; the published diff's order at 1, 2, 3, 4 s; LED on at init, then off, on, off; 1000 ticks at 1000 Hz = 1 s; 36_000_000 once in each listing.
- **The published diff:** each of its `+` lines listed in A.2.9 is absent from the v2 listing; `init::Monotonics` kept as context; the removed lines skip the `}` that closes `else`; it imports `Systick` and calls `SysTick::delay`.
- **Quotes and prose** checked verbatim: the seL4 quote; the CIA definitions; Embassy and mixing sentences; migration steps; the run-forever listing; the "work in progress" line.
- **The outline:** beat count, pause count, one animation per beat in order, no forbidden self-references, "RTIC" never written in the narration; the narration length and runtime estimate (`values.json`, `outline`); every listing in Appendix G verbatim.
- The script writes `check/values.json` for the build.

### A.2 Notes on the source
1. **"Three different backends", then four.** The RISC-V paragraph says "currently, RTIC implements three different backends" and lists four (esp32c3, esp32c6, mecall, clint). The video says "four are named".
2. **Table 2 omits the ESP32-C6 backend** that the prose lists, and its caption repeats Table 1's ("Critical Section Implementation by Processor Architecture") although it compares backends. The video shows the three rows as given, under its own heading.
3. **mecall and clint are each called "equivalent" to the other** ("equivallent", sic). The difference the prose gives is the trigger: Machine Environment Call exceptions vs software interrupts via the CLINT's MSIP register. The video gives that difference.
4. **The masking wording.** "Disabling … all other tasks which have a priority equal to or less than any task which shares resources with B" read literally means up to the highest priority among *all* B's sharers, across all its resources. The behaviour that mirrors BASEPRI ("a virtual priority ceiling") is up to the ceiling of *the resource being locked*. `check.py` shows the two readings differ when B shares a second resource with a higher task. The video uses the ceiling of the locked resource.
5. **Core exceptions** (HardFault, SVCall, PendSV, SysTick) "cannot share data with other tasks" under masking. *(Outside knowledge, not shown:)* HardFault has a fixed priority above any configurable level, so BASEPRI can't hold it off either. The video says only what the source says, for the masking cores.
6. **"cargo xtask build-example"** in the prose, while the command shown is `cargo xtask example-build`. Not shown.
7. **The expansion listing is an excerpt.** Its `main` shows no call to `init`, and it is 15 lines although `tail` prints 10 by default. The video labels it *excerpt, as printed*. That bit 1 of SCR is SLEEPONEXIT is outside knowledge (the Armv7-M architecture reference), consistent with the source's own `set_sleeponexit` elsewhere.
8. **The migration prose and the complete example disagree on setup.** The prose describes "a `create_X_token` from rtic-monotonics"; the complete v2 example uses `systick_monotonic!(Mono, 1000);` and `Mono::start`. The video says "set up with a macro" and shows the complete example's code.
9. **The published diff doesn't match the two listings** (it says it "may not be 100% accurate"): `+use rtic_monotonics::Systick;`, `create_systick_token!()` and `Systick::start(cx.core.SYST, 36_000_000, mono_token)` instead of the listing's macro and `Mono::start`; `init::Monotonics` kept in init's return type; `blink::spawn().unwrap()` instead of `.ok()`; `SysTick::delay` (capital T, a type it doesn't import) placed *before* `rprintln!`, which would make the first blink come at 1 s; and its removed lines skip the `}` that closes `else`. The video shows these mismatches and the computed diff.
10. **"Under the hood"** says "This is chapter is currently work in progress" (sic). The video takes nothing from it.
11. **Typos, wording only:** "traditional a Real-Time Operating System"; "as both requires"; "holds your back" (the video says "have your back").
12. *(Outside this video's scope, for the series:)* the default priority. The macro source (`rtic-macros`, `parse.rs`) gives 0 for software tasks and 1 for hardware tasks.

### A.3 Added for the video (not in the source)
- Tasks C and D, and the pause on C; the 1,296-run agreement check.
- The SCR bit's meaning (sleep after each handler) and "no scheduling loop".
- The blink timelines (1, 2, 3 s vs 0, 1, 2 s) and the pause on them; the source gives the code, not the timings.
- The diff computed from the two listings.
- The security stack diagram in S5.1 (the source states the level of abstraction in words).

## Appendix B: Pronunciation (ElevenLabs)

| Written | Spoken |
|---|---|
| RTIC | R-T-I-C (always) |
| RTOS | written out: "real-time operating system" |
| NVIC | N-V-I-C |
| BASEPRI | written out: "the base-priority register" |
| Cortex-M0, M0+, M23, M33 | "Cortex M zero", "M zero plus", "M twenty-three", "M thirty-three" |
| ARMv6-M, ARMv7-M, ARMv8-M-base / -main | "Arm v6 M", "Arm v7 M", "Arm v8 M baseline / mainline" |
| SVCall, PendSV | "S-V-Call", "PendS-V" |
| RISC-V | "RISC five" (risk five) |
| ESP32-C3, ESP32-C6 | "ESP thirty-two C three", "… C six" |
| riscv-mecall-backend | written out: "the machine-environment-call backend" |
| CLINT, riscv-clint-backend | "C-lint" (see-lint); "the C-lint backend" |
| HART, H0 | "hart"; "H zero" |
| e310x | "E three ten X" |
| rtic-expansion.rs | "R-T-I-C expansion dot R-S" |
| rustfmt | "rust-format" |
| seL4, FAQ | "S-E-L four", "F-A-Q" |
| stm32-rs | "S-T-M thirty-two R-S" |
| SysTick, Mono | "sys-tick", "mono" |
| 1.75, v2.1.0 | "one point seventy-five", "version two point one" |
| spawn_after, spawn_at, delay_until | "spawn after", "spawn at", "delay until" |
| LED | "L-E-D" |
| async / await | AY-sink, a-WAIT |

## Appendix C: Build plan

- **Platform:** Remotion (systems explainer, not mathematics).
- **Kit:** start from `products/pause-and-sort/video` (chrome, countdown ring, `values.ts` pattern, `timeline.mjs`, `tools/timing.mjs`, `tools/stills.mjs`, `tools/tts.mjs`, `tools/meta.mjs`).
- **Values:** `check/check.py` writes `check/values.json`; copy it to `src/values.json` and draw from it the tables, the timeline events, the 1,296 runs, the SCR value, the blink times and both diffs.
- **New components** in `src/terminal.tsx`:
  - `CabinCase` (R1), `TaskChip` (R2), `Badge` (R3);
  - `MaskTimeline` (the t1–t4 lanes, reused only in S2-1 and S2-2's frozen state);
  - `CodePanel` with line highlights and an *excerpt* tag; `DiffPanel` (removed/added colouring);
  - one-off drawings per slide: the directory, the boarding sign, the adapter card, the bare sign bracket, the jet-bridge doors, the stanchion, the CCTV pair, the bus gates, the adapter pouch, the moving walkway, the reservation slip, the seat-back card, the lounge seat and eye mask, the advisory stand, the gate windows, the seat map, the brochure, the rucksacks, the packing cubes, the ticket-office window, the shuttle loop, the photo booth and left-luggage counter, the return tickets, the journal, the gate screen, the taped printout.
- **Heavy effects:** six, listed in the header; each used once. Mind REMOTION_GUIDE §8:
  - `whiteBalance` on the whole frame, values interpolated over ~8 frames at each cut, not instant;
  - `linearProgressivePixelate`: animate its start/end UV points across the card, not the block sizes alone; keep it inside the card's box;
  - `snowFall` composited over the third window only (mask by the window's rectangle);
  - `shatter`: render the glass pane as its own layer so the pieces don't take the teal panel with them; check the seed gives pieces large enough to read the gilded words falling;
  - `pageTurn` on the right-hand page only; back page in the journal's paper colour;
  - `skew` on the printout layer only, eased.
- **Pauses:** two, with the shared countdown ring; nothing moves during the countdown.

## Appendix D: Decisions and cuts

- **Scope.** Only the pages listed at the top. Locks, resources and software tasks are re-taught in one beat (S0.2), not derived; their full model belongs to the other parts of the series and is never pointed to.
- **The priority-ceiling page** ("covered by the Resources page") adds nothing beyond S1.1 and is not quoted.
- **The RISC-V section** keeps all four backends from the prose and the three-row table from the target pages; the discrepancy goes in A.2, not the narration.
- **The comparisons** keep the source's claims and its seL4 quote; no other RTOS is named, and no claim about Embassy is added beyond what the source says.
- **The migration** shows the complete example's code (with `systick_monotonic!`) rather than the `create_X_token` form in the prose; the published diff is shown as published and then replaced by the computed one, both labelled.
- **Cut:** the pool/alloc note's Rust 1.37 aside; the examples repository's list of projects; "Under the hood" (work in progress: one closing line was considered and dropped, since it would only say something is missing); the `fd -u rtic-expansion.rs` listing of per-example targets; the full rtic-time and rtic-monotonics API lists.

## Appendix E: Coverage of the source

| Source | Where |
|---|---|
| p.8: RTIC on RISC-V, the four backends, mecall exceptions, clint MSIP | S3-1 |
| pp.78–79: rtic-expansion.rs, rustfmt, tail, cargo expand, the expansion listing | S4-1, S4-2 |
| pp.82–83: RTIC vs the world; lowest abstraction, zero-cost; seL4 quote; CIA; dynamic allocation; static model, Rust integrity, infallible kernel | S5-1, S5-2, S5-3 |
| p.84: RTIC vs Embassy; HAL + executor vs framework; exclusive access; mixing | S5-4, S5-5 |
| p.85: Awesome RTIC examples | S5-5 (one line) |
| pp.86–90: migration steps: stable Rust 1.75; rtic-time and rtic-monotonics; async software tasks; rtic-sync Arbiter and Channel | S6-1 to S6-4 |
| pp.91–95: complete example, blinky v1 and v2 | S7-1, S7-2, S7-3 |
| pp.95–97: the diff | S7-4 |
| p.98: Under the hood (work in progress) | D (cut) |
| p.99: target architecture, Table 1, no BASEPRI on ARMv6-M/v8-M-base, exception handlers | S1-1, S1-2, S1-3, S2-4 |
| p.100: source masking and Figure 1 (t1–t4); core exceptions | S2-1 to S2-4 |
| pp.100–102: RISC-V devices; emulated controllers; Table 2; dispatchers; 0–255; HART H0 | S3-2, S3-3 |

## Appendix F: Device ledger

| Slide | Device |
|---|---|
| S0-1 | R1, the cabin case; four arrival halls; `whiteBalance` |
| S0-2 | a backlit terminal directory with five zones and a route from a lit start dot |
| S1-1 | a boarding-group sign whose digit rolls 0 → 2 → 0 over five gates |
| S1-2 | a travel-adapter guide card: seven destinations, copper and sea-green plugs |
| S1-3 | a bare sign bracket with taped-off cables; a switch lamp on each doorframe |
| S2-1 | two jet-bridge doors sliding shut and open over the t1–t4 lanes |
| S2-2 | (pause) a retractable-belt stanchion that ends at gate 2 |
| S2-3 | twin CCTV monitors replaying both methods onto one marker strip |
| S2-4 | four bus gates with no door and no switch |
| S3-1 | a travel adapter in a zip pouch, four interchangeable heads |
| S3-2 | a moving walkway past numbered gate plates, 0 to 255 |
| S3-3 | a seat-reservation slip filling in *HART: H0* |
| S4-1 | a seat-back safety card under `linearProgressivePixelate`, sharpened by rustfmt |
| S4-2 | a lounge seat, an eye mask and a public-address chime; the SCR bit strip |
| S5-1 | a travel advisory in a clear sleeve on an information stand |
| S5-2 | three gate windows, one snowed in by `snowFall` |
| S5-3 | a cabin seat map filled in one sweep; a greyed *add seat* button |
| S5-4 | a package-holiday brochure beside self-booked cards |
| S5-5 | two rucksacks swapping souvenirs; a shared guidebook |
| S6-1 | four packing cubes zipping into a holdall |
| S6-2 | a glass ticket-office window broken by `shatter`; a self-service panel behind |
| S6-3 | a terminal shuttle bus on a loop road with one stop |
| S6-4 | a photo booth (Arbiter) and a left-luggage counter (Channel) |
| S7-1 | return tickets flying to 1, 2, 3 s; an LED lamp |
| S7-2 | a travel journal; `pageTurn` from the v1 page to the v2 page |
| S7-3 | (pause) a gate screen with a blank first-blink time |
| S7-4 | a printout taped askew under `skew`; the square computed diff |
| S8-1 | R1 closed under neutral light, four travel patches on the lid |

## Appendix G: Listings

Copied verbatim from the source; `check.py` confirms each appears in it, line for line.

Listing 1, the expansion (p.79), *excerpt, as printed*:
```rust
#[doc = r" Implementation details"]
mod app {
    #[doc = r" Always include the device crate which contains the vector table"]
    use lm3s6965 as _;
    #[no_mangle]
    unsafe extern "C" fn main() -> ! {
        rtic::export::interrupt::disable();
        let mut core: rtic::export::Peripherals = core::mem::transmute(());
        core.SCB.scr.modify(|r| r | 1 << 1);
        rtic::export::interrupt::enable();
        loop {
            rtic::export::wfi()
        }
    }
}
```

Listing 2, the clint configuration (p.101):
```rust
#[rtic::app(device = e310x, backend = H0)]
mod app {
  // your application here
}
```

Listing 3, a task that runs forever (p.89):
```rust
#[task(local = [ my_channel ] )]
async fn my_task_that_runs_forever(cx: my_task_that_runs_forever::Context) {
    loop {
        let value = cx.local.my_channel.recv().await;
        do_something_with_value(value);
    }
}
```

Listing 4, blinky v1 (pp.92–93), *excerpt*:
```rust
use systick_monotonic::{fugit::Duration, Systick};
    #[monotonic(binds = SysTick, default = true)]
    type MonoTimer = Systick<1000>;
    #[init]
    fn init(cx: init::Context) -> (Shared, Local, init::Monotonics) {
        let mono = Systick::new(cx.core.SYST, 36_000_000);
        led.set_high().unwrap();
        // Schedule the blinking task
        blink::spawn_after(Duration::<u64, 1, 1000>::from_ticks(1000)).unwrap();
    #[task(local = [led, state])]
    fn blink(cx: blink::Context) {
        rprintln!("blink");
        blink::spawn_after(Duration::<u64, 1, 1000>::from_ticks(1000)).unwrap();
    }
```

Listing 5, blinky v2 (pp.94–95), *excerpt*:
```rust
use rtic_monotonics::systick::prelude::*;
systick_monotonic!(Mono, 1000);
    #[init]
    fn init(cx: init::Context) -> (Shared, Local) {
        Mono::start(cx.core.SYST, 36_000_000); // default STM32F303 clock-rate is 36MHz
        led.set_high().unwrap();
        // Schedule the blinking task
        blink::spawn().ok();
        (Shared {}, Local { led, state: false })
    }
    #[task(local = [led, state])]
    async fn blink(cx: blink::Context) {
        loop {
            rprintln!("blink");
            Mono::delay(1000.millis()).await;
        }
    }
```
