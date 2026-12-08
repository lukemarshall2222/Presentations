# Never Twice
### 116 defects in a verified real-time kernel: how each was found, and what stops it coming back
*An explainer built from `docs/bugs_found.md` in the IronOxide workspace (written 2026-12-08; not yet committed there, HEAD 7962f145 of 2026-12-06). It lists every defect found between IronOxide's first commit (2026-10-08) and 2026-12-08: 116 identifiers in 13 areas, plus 11 items still open. Each entry has four parts: how it was found, what it was, how it was corrected, and what would catch it if it came back. Names, counts and the headline numbers of the stories below were checked against the tree and against `docs/verification_plan.md` and `docs/pacemaker/findings.md` on 2026-12-08 (Appendix A).*

A rendered video (MP4, 1920×1080, 30 fps) built with the Remotion pipeline of *Inside IronOxide*, with ElevenLabs voiceover (Clyde, eleven_v4).
- **It is standalone.** It reintroduces IronOxide in two minutes and makes no callbacks to other videos.
- **It never points at its source.** The screen and the VO never say "the document", "this list", "section 8" or "entry K-13".
  - A defect's identifier (`K-13`, `PM-10`) appears only as a small ledger number in the corner of its card, like a ticket number. It is never spoken.
  - Requirement numbers (`R9.9`), pacemaker finding numbers (`B52`), file paths and function names appear only inside a card, a code panel or a record the screen is showing.
- **It is honest about status.** Where a defect has no check that would catch it again, or the check has not been rerun since a later change, the card says so. The 11 open items get a section of their own.
- **Short pauses between scenes:** about 0.6 s, no end holds. **Three pause-and-try beats** (S4, S7, S11) use the 4-second countdown ring.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~42 min (16 sections, 126 slides, each listed with its animation at the end of its section). Clean split point after S8: part 1, *the Kernel* (~23 min), and part 2, *the tools, the evidence and the application* (~19 min). See Appendix D. |
| **Assumed audience** | Programmers who read basic Rust and know what an interrupt, a mutex and a test are. No formal-methods background: the video says what a proof, a contract and a mutant are when they first appear. |
| **Thesis** | IronOxide is a small Rust kernel whose central claims are proved, and it still had defects: 116 kinds of them in two months. Proving it did not stop the bugs. It moved where they were found. In October they showed up by running the code. In November proofs that would not go through found them, and audits found them by reading. By December they were in the proofs and checks themselves: statements that said nothing, and gates that passed for the wrong reason. Each fix names the check that would fail if the defect came back. What has no such check is written down as still open. |
| **One-line answer** | Bugs did not stop when the proofs started; they moved. Each fix leaves a named check behind, and eleven things are still open, in writing. |

**Terminology (say each once, when it first appears):**
- **Kernel:** the privileged code that schedules, isolates and accounts. It is the only `unsafe` code in a build.
- **Partition:** a walled-off part of an application, with its own memory, peripherals and fault responses.
- **Task, Job, Release:** a Task is a recurring activity; a Job is one run of it; a Release is the instant a Job becomes eligible to run.
- **Periodic / sporadic:** released by the clock every period, or by an event no more often than its **MIT** (minimum inter-arrival time).
- **Deadline / Budget:** how long after its Release a Job must finish; the most processor time one Job may use. Breaking the Budget is an **Overrun**.
- **Critical Section / Ceiling:** the closure with exclusive use of a shared Resource; the highest priority of any Task that uses it.
- **Safe state:** where the system goes when a fault escalates. Nothing is released in it.
- **The rig:** three nRF52840 boards, debug probes and a logic analyzer that run the real binaries and judge them.
- **Proof / contract / invariant:** a machine-checked argument that code meets a statement for every input; a function's `requires` and `ensures`; a statement that holds between every call.
- **Mutant:** a deliberate bug planted in code or a proof file that a named proof or check must reject.
- **Audit:** a reading of the code by a reviewer looking for defects, with each finding put to attempts to refute it.
- **The fence** (the video's own word): the check named for a fix, which would fail if the defect came back.

### Visual language
- **Canvas:** the *Inside IronOxide* kit. Navy background with a drifting dot grid, rounded cards, Figtree for text, JetBrains Mono for code and numbers; chapter pill top left, segmented progress bar, a bumper card at each chapter.
- **IronOxide colours, unchanged:** blue = a Task or Job; amber = the Kernel; violet = a Partition; teal = data, a Resource, an Endpoint; gold = the declaration, a Ceiling, a Budget; red = a fault, a refusal, **the defect**; green = a pass, a proof, **the fence**.
- **Six means of finding, one hue and icon each** (new in this video):
  - **Running** on QEMU, the board or the rig: slate, a board icon.
  - **Reading** (audits, reviews, inspection): ice white, a magnifier.
  - **A proof that would not go through**, or a search for a witness: periwinkle, a ✓ with a gap in it.
  - **The verification job's own runs** (mutation, conformance, builds, time bounds): lilac, a gear.
  - **A randomized or differential search** written for one question: cyan, a die.
  - **A second user**, the pacemaker application: orchid, a heart.
- **Status:** a fence that has not been rerun since a later change carries an amber "not rerun" tag. An open item is an amber fence with a gap.
- **One animation per slide.** Each section ends with a list of its slides, and each slide has one animation idea. The rules for that list:
  - Each animation shows how its defect actually works, or how the fix changes it; none is decoration.
  - No device is used twice, except the motifs below and two deliberate callbacks: the cold open's dial (S0-1) is K-4 seen whole; S10-4 replays S5.2's instruction playhead for the same window.
  - Restraint: at most one moving idea per slide, and it moves only while the narration is on it. The heavier tools (shader effects, motion blur, 3D) appear once or twice each; most slides are plain DOM and SVG motion.

### Recurring motifs
1. **The Bug Card** *(the unit of the video).* A card with a red stripe, a small date chip, the ledger number in the corner, and the icon of the means that found it. It has four rows, revealed on cue:
   - **Found by**, with the means icon;
   - **What**, in one or two plain sentences;
   - **Corrected**, the change;
   - **Fence**, the proof, mutant, test or rig step that fails if it returns.

   When the Fence row lands, a green fence draws itself round the card's red bug icon. Stories (about 20) get a full card and a diagram. Everything else gets a **ledger strip**: a one-line card with the same four parts compressed, several to a screen.
2. **The Calendar.** A strip from 8 Oct to 8 Dec with one dot per defect at the date it was first found, coloured by its means. It grows as the video goes, and fills in S14, where the shift from slate (running) to white and periwinkle (reading, proving) becomes visible. *Its data is Appendix F, column "Means"; that classification is this outline's draft and must be confirmed before drawing (Appendix A.1).*
3. **The Component Map.** The one-screen IronOxide diagram from S1: Kernel logic, Kernel_Arch and its stubs, memory and MPU, the hardware model, the Partition API, the Generator → tables → checkers, the Analyzer, the provers, the rig, the pacemaker. Each defect lands on it as a red pin where it lived. By S14 the map is covered, and the pins can be filtered by means.
4. **The Fix Arrow.** A red curved arrow from one fix to a defect it caused or left incomplete. Four in the video: K-3 → K-9 (the same mistake in another branch), K-19 → K-22 (a fix that was wrong), API-3 → RG-9 (a fix that broke three rig scripts silently), K-21 → RG-12 (a corrected safe state that invalidated two test assumptions). VO line, once: "a fix is a change, and changes have bugs."
5. **The Unrun Check.** A grey check icon with a stopped clock: a check that existed and would have caught the defect, but did not run on that binary. Three appearances: HM-4 (the Link_Checker), CC-1/VJ-1 (a step that ran on nothing and was stored as a pass), PM-15 (a crate the lint never read).

### Running numbers (all quoted from the records of their dates, not re-measured)
- 116 identifiers covering more than 116 defects, in 13 areas; 11 items open.
- IronOxide's history: first commit 2026-10-08; 326 commits to 2026-12-06.
- The mutation register: 967 entries on 2026-12-08 (the video says "nearly a thousand" if it says anything).
- Story numbers are listed in each section, with the date of the record.

---

## S0. Cold open (~50 s)

**Visual.**
- **29 October.** A board on a bench. Its LED stops; the debug probe's terminal reads "lockup"; a watchdog reset. Caption: *the first run on the real chip.*
- Hard cut. **4 December.** A green ✓ next to a theorem about deadlines, in periwinkle. The camera pushes in on one of its hypotheses; the line turns red; caption: *no execution can satisfy this.* The ✓ was true, and said nothing.
- Zoom out. Between the two dates, the Calendar fills with 116 red dots in a few seconds, then 11 amber ones at the end.

**VO gist.** A small Rust kernel whose job is to make sure an answer is never late. Its central claims are proved by machine. In two months of building it, 116 kinds of defect were found and fixed. Some froze the chip; one was a proof that was true and said nothing. The question is not how a verified kernel can have bugs, but how they were found, and what stops each one coming back.

**On screen at the end:** title card **Never Twice**, subtitle *116 defects in a verified real-time kernel: how each was found, and what stops it coming back.*


**Slides and animation**
- **S0-1 · 29 October.** The time base as a round dial with a sweeping hand. A compare marker is placed just behind the hand and blinks "missed". The hand has to go all the way round; a small watchdog ring beside it (a `Pie` draining) empties first, and the frame cuts to black on a reset flash.
- **S0-2 · 4 December.** A green ✓ card stands on a tower of padlocked blocks, its hypotheses. The camera pushes in on one block with a `perceptual-scale` zoom. A `clip-path` opens its face, and it is hollow: the ✓ stays lit above nothing.
- **S0-3 · 116.** The Calendar axis draws itself. 116 red dots fall onto it, each landing on its date with a short spring and a seeded sideways jitter (`random(id)`), so busy days pile up. Eleven amber dots settle last at the right edge.
- **S0-4 · Title.** The dots on the axis slide together into one line, which becomes the title's underline. A small green fence then draws itself round the word *Twice*.

---

## S1. IronOxide in two minutes (~2 min)

*Standalone orientation. Everything later lands on this map.*

- **The kernel.** A Cortex-M4 microcontroller (an nRF52840), a Rust Kernel in the Ravenscar style: declared Tasks with fixed priorities, Jobs that run to completion, ceilings instead of mutexes, a Budget and a deadline per Job. A small Timeline shows two Tasks, a Release ↑, a Job, a deadline ▼.
- **The walls.** Partitions in their own memory, enforced by the MPU; faults handled by a declared response; the safe state when a fault escalates.
- **The build.** One declaration; a Generator writes tables and code; checkers read the linked binary (Config_Checker, Link_Checker); an Analyzer computes each Task's worst-case response time.
- **The proofs.** Four tools, one badge each, one line each: Verus on the Rust source; Aeneas translating the compiled code into Lean; Kani checking compiled code bit for bit at one size; Creusot (Creu-zoh) on application code. Mutants check that the proofs reject planted bugs.
- **The rig.** Three boards, probes, a logic analyzer; one command builds, checks, flashes, runs and judges.
- **The second user.** A pacemaker pulse-generator application built on the kernel, following a published specification. Caption: *a test application, not a medical device.*
- **End state:** the Component Map, assembled from those pieces, with every box empty of pins.

**VO close.** "All of this was built in two months. Here is what went wrong in it."


**Slides and animation** *(the whole section is one large world, the Component Map at 3× screen size, and the camera travels between its regions; each slide is one stop)*
- **S1-1 · The kernel.** Camera rests on the Kernel region. A release arrow shoots up, a Job block grows along a timeline rail, and a deadline flag drops onto the rail ahead of it as a ▼, landing just after the Job finishes.
- **S1-2 · The walls.** The memory map tilts back in CSS 3D (`rotateX` 55°). Each Partition's region rises out of the floor as a coloured wall (`translateZ`), shows the separation for two seconds, and lowers flat again.
- **S1-3 · The build.** A slow pan from left to right along the pipeline: declaration, Generator, binary, checkers, Analyzer. Each stage lights only while it is at screen centre.
- **S1-4 · The proofs.** Four tool badges are dealt from a face-down deck into a row. Each flips over (`rotateY` 180°) as it is named, showing its one line.
- **S1-5 · The rig.** The bench assembles: three boards, then probes, then the logic analyzer drop onto the table on springs, and wires draw between them with `evolvePath`.
- **S1-6 · The second user.** A two-lane trace draws left to right, sensed beats on one lane and pace marks on the other, with the caption fading in under it.
- **S1-7 · The map.** The camera pulls back from the last stop to show the whole Component Map at once: every slide so far was a close-up of one picture.

---

## S2. Reading a bug (~1.5 min)

- **What counts.** A defect is something that was wrong and was then changed:
  - flight code that misbehaved;
  - a tool that accepted what it should refuse, or the reverse;
  - a statement that was false or said nothing;
  - a check that passed or failed for a reason other than the code under test.

  Not counted: a Budget or deadline changed after measuring, and an analysis that fails by a margin that was accepted. On screen: two grey cards slide away labelled "tuning" and "accepted margin".
- **The Bug Card**, built once in full with a placeholder bug: Found by / What / Corrected / Fence. The fence draws itself. VO: a fix is not finished until it names what would catch the defect again. Sometimes that is a proof, sometimes a planted mutant, a test, or a rig step; sometimes nothing yet, and then the card says so.
- **The six means**, as six icons in a row, with one sentence each: running it; reading it; a proof that would not go through; the build's own runs; a search written for one question; a second program built on the kernel.
- **The Calendar** draws its empty axis, 8 Oct to 8 Dec. VO: the order the video follows is roughly the order things were found.


**Slides and animation**
- **S2-1 · What counts.** Four labelled bins along the bottom. Example cards drop into them: a crashing Kernel call, a wrong accept, a hollow statement, a check passing for the wrong reason. Two grey cards, "tuning" and "accepted margin", bounce off the bin lids and slide out of frame.
- **S2-2 · The Bug Card.** The card builds row by row. On the Fence row, green posts spring up round the bug icon one after another with a staggered delay, and the rails draw between them.
- **S2-3 · Six means.** The six icons stand on a turntable in CSS 3D. It rotates one step per sentence, bringing each icon to the front at full size while the others recede and dim.
- **S2-4 · The Calendar.** The axis draws from 8 Oct to 8 Dec. A day cursor steps along it with `posterize: 3`, so it moves in jerky calendar-flip steps rather than gliding.

---

## S3. First runs: QEMU and the board (~3 min) *[§1.1, §1.2 K-4, K-5; HM-4; CC-1; LK-1; LK-2]*

### S3.1 The first demo on QEMU, 23 October (~1.25 min)
Ledger strips, four to a screen, each landing a pin on the map and a dot on the Calendar:
- **K-1.** A source masked for its MIT window was never unmasked if its Job ended inside the window: the unmask was tied to the Job, not to the window's end. *Fence:* a Verus property and its intake bound; the Lean intake bound; the rig's storm runs.
- **K-2.** The MPU loader rewrote a region's base while the region was enabled; the first Partition with a peripheral window faulted inside the view switch. *Fence:* Kani's MPU encoder harnesses; the Lean register model; the rig's isolation matrix.
- **K-3.** Two defects in one panic. The panic shell sits in Kernel flash, which a Job cannot execute, so the panic itself faulted. And the panic branch read the running Task after the response had already ended it, so it planned no unwind. *Found by* the conformance suite's fault injection. *Fence:* the conformance case; Verus contracts on the entry cores. **Fix Arrow** stub, pointing forward: "the same mistake, twice more" (S4).
- **CC-1.** The first build-check step checked no binary: it matched a package id against a name and found nothing. Corrected the same day. **Unrun Check** first appearance: *"a step that ran on nothing"*, with a forward note to S11.
- **LK-1 / LK-2.** The Link_Checker never reported direct recursion (the call graph dropped edges from a function to itself). And its indirect-call rule rested on coincidence: the only candidate targets were data words that happened to equal a function address.

### S3.2 The first run on the chip, 29 October (~1.75 min)
- **K-4, a story.** *Visual:* a counter running up a 32-bit dial; a compare value written just behind the hand. The nRF timer's compare is absolute: an instant the counter has already passed matches only when the counter wraps all the way round. The Kernel wrote compares as close as 2 ticks ahead; the write itself takes longer than that. Long before the wrap, the watchdog reset the chip.
  - *Corrected:* the driver pends the time-base interrupt itself when the instant has passed by the time the compare is written.
  - *Fence:* a differential test on the rig (S4, HM-1), the drivers' Lean model, Verus's timer contract.
- **K-5.** The boot did not wait for the crystal oscillator: the clock status register reads "running" for the internal RC oscillator too. *Found by* a boot check failing, and the safe state reporting which one. VO: a check doing its job on day one.
- **HM-4, a short story with the Unrun Check.** Each release of two Tasks raised an instruction-access fault on the board; QEMU never faulted. Small Job wrappers had been inlined across crates and linked into Kernel code, which a Job cannot execute. The Link_Checker has a rule that reports exactly this, but it had not been run on that binary. *Corrected:* the Generator marks every wrapper `#[inline(never)]`. *Fence:* the Link_Checker now runs on every flight and rig binary. The grey check icon turns green.


**Slides and animation**
- **S3.1-1 · K-1, the source left masked.** The interrupt line is a pipe with a valve. The valve closes at the event, and a window timer starts filling beside it. The Job ends inside the window, and the valve stays shut for good. After the fix, the valve opens exactly when the timer completes.
- **S3.1-2 · K-2, rebased while enabled.** A lit MPU region slides along the address bar to its new base while still lit, and for a moment it covers its neighbour, which flashes red. The fixed version dims the region first, moves it dark, then lights it again.
- **S3.1-3 · K-3, the panic.** A Job's arrow runs into a door marked "panic shell" in amber Kernel flash. The door does not open, and a fault spark lands. Second beat: the stack of levels has one rung lifted away before the panic branch reads it, so the unwind has no rung to climb.
- **S3.1-4 · CC-1, a step that ran on nothing.** A search beam sweeps a shelf of binaries labelled with package ids, looking for a name. It finds nothing. The result prints "0 checked ✓", then the ✓ greys out and a stopped clock appears beside it (the Unrun Check).
- **S3.1-5 · LK-1 and LK-2.** A call graph draws itself. A function's arrow back to itself draws, then fades to a dashed ghost, never reported. Next to it, one data word's hex digits roll like reels until they happen to match a function address, and the match lights as a false "candidate".
- **S3.2-1 · K-4, the compare already passed.** The camera zooms with `perceptual-scale` into the two-tick gap between "now" and the compare. The write instruction's duration, drawn as a bar, is longer than the gap and overruns the mark. Zoom back out: the counter has to go all the way round. Fix: the driver sees the instant has passed, and a "pend" arrow fires at once.
- **S3.2-2 · K-5, the wrong oscillator.** Two waves side by side: a wobbly RC oscillator and a clean crystal wave whose amplitude is still building. The status light shows "running" for both. The boot proceeds on the wobbly one. Fix: a progress bar under the crystal must fill before the boot moves on.
- **S3.2-3 · HM-4, wrappers in Kernel code.** Small wrapper boxes travel along curved paths (`getPointAtLength`) into the system crate and land in the amber Kernel-code band of the flash map. A Job's arrow hits one and sparks. The Link_Checker icon beside it is grey with a stopped clock; its clock starts, it sweeps, and it flags the box. With the fix, the boxes slide back to the Partition's band.

---

## S4. The rig's first weeks (~4 min) *[§1.2 K-6 to K-11, K-14; HM-1, HM-2; LK-3; API-1; RG-1, RG-2, RG-5]*

### S4.1 The rig's own first bugs (~30 s)
- **RG-1.** With three boards attached, the wrong one was flashed: the probe was chosen by position. Now each board is named by its probe's serial number.
- **RG-2.** The board reset when the probe detached. With no debugger, the program's exit call is a fault, then a lockup, then a watchdog reset, and the next boot failed its check of the reset reason. *Corrected* in flight code: the safe state skips that call when no debugger is attached.
- VO: before the rig could find the kernel's bugs, it had to stop making its own.

### S4.2 The storm at 190 ms (K-6, a story, ~1 min)
- *Visual:* a Gantt of the last 20 ms of a run. `control`'s Jobs, then a solid wall of Kernel entries; a deadline ▼ passes with no Job.
- About one run in eight missed `control`'s deadline at 190 ms. The Kernel's RAM trace showed the stimulus interrupt entering every 27 µs.
- *What:* near the end of the operating duration, the intake refuses a Release that would land after the end. The refusal left the source unmasked. A level-triggered source that no Job clears pends again at once: an interrupt storm that starved every Task.
- *Corrected:* the intake masks the source when it refuses. *Fence:* the intake's Verus specification, a Kani harness, the Lean intake bound.

### S4.3 The response suite, 2 November (~1.25 min)
- **K-7.** A Partition restart did not re-initialize the Partition: the Kernel acknowledged the request and did nothing. A restarted counter never returned to 0. *Fence:* the zeroing loop proven in Verus (since 2026-12-06), the Config_Checker's check of the zero table, the response suite.
- **K-8, set-up for the pause.** A Task's slots are served in slot order, and its release slot comes before its deadline slot. *Visual:* two timer slots due at the same instant, `release` above `deadline`; the Job is still running.

### S4.4 Pause and try (~30 s incl. 4 s gap)
- **Question card:** *"A Job is still running. At the same instant its Task's next Release and its own deadline are due. The release is served first. What happens to the deadline miss?"*
- 4-second countdown ring.
- **Answer:** the Release is held behind the running Job, and the miss is reported a period late, as if it belonged to the next Job. *Corrected:* an instant's due deadline events are served before its other events. *Fence:* `timer_event`'s Verus contract; the response suite.

### S4.5 More from the same week (~1 min)
Ledger strips:
- **K-9.** A refused EasyDMA request under "end the Job" returned into the Job it had just ended. The Kernel went to the safe state at 212 ms. It was K-3's mistake again, in the EasyDMA branch, and by inspection in the raise branch. **Fix Arrow** K-3 → K-9 draws.
- **K-10.** A Job killed by a timer entry had a supervisor call already pending; it was served with no running Job, and the Kernel panicked at 36.9 s. The first guard then let it run twice (found by the audit of 13 November). *Fence:* a Kani harness, Lean's stale-call theorems.
- **K-11.** The Budget account dropped the running segment at every timed event that was not the Job's own Budget event; the first execution-time measurements came out as wrapped negative numbers.
- **LK-3.** The Kernel's stack room was miscounted in rig builds: 776 bytes left against a worst case of 3,564. The first measurement runs died within a second.
- **HM-1.** The hardware model said a compare 2 ticks ahead fires. The rig's differential test: 0 to 7 ticks ahead never fired, 8 and more always did. The model says 16. *Visual:* a bar of 0–16 ticks, red to 7, green from 8, the model's marker moving from 2 to 16.
- **HM-2.** Two SPIM register addresses in the target table were read-only counters, not the list registers.
- **API-1.** A Partition variable declared with a non-zero value was zero at run time, because Partition data is zeroed, not loaded. A new compile-time check found it at once: an isolation test's "not written" mark had never been in memory, so a rig row had accepted an unwritten record.
- **RG-5.** Five small defects of the differential and boot-check builds (one probe faulted itself; one record was overwritten on reboot; one read the cycle counter too early; one word was lost under the flash loader; the debugger caught the reset a test needed).
- **K-14.** After one restart in about ninety, a transfer started again within 150 µs of being stopped: a shortcut the Partition had set turned the Kernel's stop into a start. *Fence:* the stop order proven in Verus.


**Slides and animation**
- **S4.1-1 · RG-1, the wrong board.** Three boards labelled 1, 2, 3 by position. The flash cable plugs into the wrong one. The labels flip to serial numbers, and the cable reroutes to the right board.
- **S4.1-2 · RG-2, reset on detach.** A row of dominoes: exit call, fault, lockup, watchdog, reboot, failed reset check. The probe cable is pulled and they topple in order. With the fix, the first domino is lifted out (a "debugger attached?" check) and nothing falls.
- **S4.2-1 · K-6, the storm.** The Gantt plays `control`'s Jobs up to 190 ms. Then the camera zooms into a strip that looks solid and reveals a dense comb of thin entry bars, one every 27 µs. The deadline ▼ passes over with no Job. Fix: at the refusal, a shutter slides down over the source line, and the comb stops.
- **S4.3-1 · K-7, the restart that did nothing.** A counter reads 47. The restart button presses, and an "acknowledged ✓" stamp appears, but the counter does not move. With the fix, a wipe crosses the Partition's RAM bytes, turning each to `00`, and the counter rolls down to 0 like an odometer.
- **S4.3-2 · K-8, set-up.** Two tickets at a service counter, both stamped with the same instant: `release` first in the queue, `deadline` behind it. The release ticket is served and set aside as "held", while the deadline ticket waits.
- **S4.4 · Pause.** The question card and the countdown ring. Answer: the deadline ticket hops to the front of the queue, and the miss is logged against the right Job.
- **S4.5-1 · K-9, the same mistake again.** K-3's card slides back in from the left, and a red Fix Arrow arcs to K-9. Two code cards side by side: the same line, "read the running Job", highlights in both at the same moment.
- **S4.5-2 · K-10, the late supervisor call.** A request letter sits in a mailbox while its sender, the Job, is removed. The letter is delivered to an empty chair, and the Kernel panics. First guard: the letter is delivered twice, a copy appearing beside it. Fix: the mailbox's "pending" flag is lowered when the Job is ended.
- **S4.5-3 · K-11, the dropped segment.** The Budget meter is segmented. At each other timed event, the segment being charged breaks off and falls out of the bottom. The measured value runs below zero and wraps to a ten-digit number.
- **S4.5-4 · LK-3, stack room.** A glass marked 776 bytes high; the worst-case water level is 3,564. Water pours in and spills over the rim, and the run dies.
- **S4.5-5 · HM-1, the compare distance.** A firing range: compare shots fired 0 to 16 ticks ahead. Below 8 they fall short, from 8 they hit. The model's marker slides from 2 to 16.
- **S4.5-6 · HM-2, wrong addresses.** A row of register mailboxes from 0x53C to 0x550. The "LIST" stickers sit on the two read-only AMOUNT boxes, each with a padlock. The stickers peel off and move four bytes along.
- **S4.5-7 · API-1, the value that was never loaded.** A declaration reads `= 0xFFFF_FFFF`. The RAM cell beside it flips its split-flap digits to `0000_0000` at reset. A test row's "not written" box was ticked against that mark, and now unticks.
- **S4.5-8 · RG-5, five build defects.** A 5-up grid of tiny loops, each in stop-motion (`posterize: 4`): a probe faulting itself; a record overwritten on reboot; a counter read before it wrapped; a word under the flash loader vanishing; a debugger catching a reset.
- **S4.5-9 · K-14, the stop that became a start.** A DMA channel as a conveyor belt. The Kernel presses STOP. A small lever the Partition had set flips STOP into START, and the belt restarts within 150 µs. Fix: the lever is reset before the stop.

---

## S5. The once-an-hour fault (~3 min) *[§1.2 K-12, K-13; RG-3, RG-4]*

### S5.1 Bisecting an Overrun (K-12, ~1 min)
- One stress run in which the `log` Task finished above its Budget, and nothing was reported.
- *Visual:* a column of binaries, bisected, until one remains, labelled `33cb41c`; then "reproduced to the cycle".
- *What:* when a charge taken at another timed event pushed the account past the Budget, the Budget event assumed the Overrun had already been reported. The Job ran on, uncounted.
- *Corrected:* a `reported` flag, set at the report, cleared with the account. *Fence:* the flag in the Kernel's invariant; a mutant that leaves it unset and is killed.
- **Found with it**, two ledger strips: the stress judge said "never froze" from the last 512 events only, so an earlier freeze was overwritten (RG-3); the injected Overrun in `log` never fired, because it was keyed on a count that did not advance (RG-4).

### S5.2 UsageFault, once an hour (K-13, a story, ~2 min)
- **The symptom.** One UsageFault of `control` in a short timing run. The rig was taught to print the fault record; the campaign of 6 November reproduced it three times. The record: the processor returning to Thread mode while another exception, another Partition's dispatch vector, was still active.
- **The window.** *Visual:* a Seq diagram of a dispatch stub's last instructions: `cpsie i` (interrupts back on) … return. A higher dispatch vector arrives in that gap; later, a second window is found at the stub's very first instruction. VO: a window of a few instructions, hit about once an hour.
- **Three fixes, the first one wrong.**
  1. The vector re-pends itself. A witness build that widens the window shows a livelock: 362,283 entries in 0.7 s. *(red ✗)*
  2. The return window is fenced by masking faults across it (`cpsid f`). *(✓)*
  3. The entry instruction, found when the records were refreshed: the vector is deferred, and the stub it preempted owes the unwind. *(✓)*
- **Fence.** The witness build: with the fix, 189 occurrences handled in 180 s; without it, the first fault at 141 ms. Plus a rig step, Verus's architectural invariant, and Lean theorems for the late and deferred cases.
- Forward note on screen: *"this window turns up again in a proof (S10) and in the timing analysis (S9)."*


**Slides and animation**
- **S5.1-1 · K-12, bisecting.** Forty binaries stacked like cards. A binary search: half the stack slides off left or right at each step, until one card is left, `33cb41c`. Then two cycle counters, run A and run B, roll and stop on the same digits: reproduced to the cycle.
- **S5.1-2 · RG-3 and RG-4, the judge's blind spots.** A ring buffer of 512 slots as a circular track with a write head lapping it (`extrapolateRight: 'wrap'`). A red "freeze" marker in one slot is overwritten when the head comes round again. Beside it, an injected Overrun's trigger is wired to a counter frozen at 0, so its spark never fires.
- **S5.2-1 · K-13, the fault record.** The fault record types out line by line on a terminal with the `scanlines` effect. `magnify` sweeps over the two decisive lines: returning to Thread mode, another dispatch vector active.
- **S5.2-2 · The window.** The stub's instructions in a column, with a playhead stepping instruction by instruction. A bracket marks the window between interrupts back on and the return. Then a time-lapse: the camera pulls out to an hour-long strip with thousands of preemption ticks at seeded random positions. Only one lands inside a window, and it is circled.
- **S5.2-3 · Three fixes.** (1) A re-pend arrow chases its own tail in a loop while an odometer spins to 362,283 in 0.7 s, its digits smeared by `CameraMotionBlur`. A red ✗. (2) A shutter labelled "faults masked" slides over the return window. (3) At the entry instruction, the deferred vector hands a small "owed unwind" token to the stub it preempted.
- **S5.2-4 · The fence.** Split screen with the same witness build on both sides. Left, with the fix: a green counter ticks to 189 handled in 180 s. Right, without it: a red stop at 141 ms.

---

## S6. The first audit (~3 min) *[§1.3 K-15 to K-21; K-10 second half; PF-1, PF-2]*

- **Set-up (~20 s).** On 13 November a reviewer read the evaluation branch line by line. Each finding was put to two attempts to refute it. None of these had been seen on hardware. Each fix is one commit with one mutant. *Visual:* the magnifier icon sweeps the Component Map; white pins drop.
- **Ledger strips, two screens (~1.75 min):**
  - **K-15.** The boot's "clear all PPI channels" wrote to the enable-set register: all 32 channels enabled. Now the clear register, and a boot check reads the result back. *Fence:* a Kani case against the datasheet address, typed independently.
  - **K-16.** EasyDMA windows were mapped read-write to their owner, so a Partition could bypass the Kernel's mediation with a plain memory write. Now read-only; a boot check; two mutants; an isolation attempt on the rig.
  - **K-17.** The EasyDMA tables for four peripheral classes were wrong for a mediation that writes a byte length as the count. Those classes now have no mediated registers, and an Application that owns one is refused.
  - **K-18.** Any Endpoint role could report a rejected message against its peer, and so impose the peer Partition's fault response. Now only the receiving role, after a delivery, over a validated edge.
  - **K-19.** A held Release's deadline was disarmed when the previous Job ended, so a miss of the Job started from it was never logged. It was visible in a committed record: 144 release overlaps against 136 logged misses. *Visual:* the two numbers side by side, the gap of 8 in red. **Fix Arrow** stub: "this fix was wrong" (S7).
  - **K-20.** One Kernel entry can end two Jobs; the architecture layer unwound one level and returned into the second Job's context. Now each level record names the Task below it.
  - **K-21.** Four more: an interrupt-bound sporadic Task's source left masked after "end the Job"; Kernel entries trusting the stack pointer (a frame written with no upper bound, a call served on a frame never stacked); an MIT violation that punished the released Task instead of the sender; and a safe state that waited for an interrupt that could never come, so the watchdog reset the chip. **Fix Arrow** stub: K-21 → RG-12 (S11).
  - **K-10, second half**, the stale-call guard that ran the call twice.
- **The audit also read the evidence (~1 min):**
  - **PF-1.** Two mutants counted as "killed" had ended in a solver resource limit, not a failed proof. A proof that runs out of resources says nothing. *Visual:* a mutant card with ✗ "killed"; the ✗ peels off to reveal "resource limit". The lemmas were restructured so both mutants fail a named postcondition.
  - **PF-2.** The verification plan stated as proven three facts held only by inspection, and one sentence about masking was wrong as written. They were stated and proven, with mutants, and the plan corrected.


**Slides and animation**
- **S6-1 · The audit.** A magnifier glides across the Component Map. Each finding it drops is a white card; two small "refute" darts fly at it and bounce off, and only then is it pinned.
- **S6-2 · K-15, all 32 channels.** A panel of 32 PPI switches. A "clear all" command goes to the wrong register, and all 32 flip ON in a fast cascade. With the fix, they flip off, and a boot check reads them back with a green ✓.
- **S6-3 · K-16, the writable window.** An EasyDMA window as a teller's booth with the Kernel inside. A Partition's arrow reaches round through an open side window, a plain memory write, and sets the transfer itself. With the fix, the side window glazes over with a padlock.
- **S6-4 · K-17, the wrong ruler.** Four peripheral icons, each measured with a ruler marked "bytes". For UARTE, SAADC, PWM and RADIO the ruler's ticks do not match the peripheral's own unit, and the ruler cracks. The four icons grey out: no longer mediated.
- **S6-5 · K-18, the forged rejection.** An Endpoint pipe between two Partitions. The sender slips a "rejected" note back up the pipe, and the peer Partition's fault response fires. With the fix, a gate on the pipe accepts the note only from the receiving end after a delivery, and the forged note is bounced.
- **S6-6 · K-19, 144 against 136.** Two counters roll up side by side, 144 release overlaps and 136 logged misses. A bar per overlap draws below them; eight bars stay hollow outlines.
- **S6-7 · K-20, two levels ended at once.** Job levels as a stack of plates. One entry knocks off two plates, the unwind lifts only one, and execution returns onto the wrong plate, which tilts. With the fix, each plate carries a label naming the plate below it, and the unwind lifts both.
- **S6-8 · K-21, four more.** A 2×2 grid, each tile with its own motion: a padlock on a source that is never removed; a stack-pointer arrow pointing past the stack top, with a frame written into empty space; a red card handed to the wrong Task (the released one, not the sender); a sleeping figure waiting for a doorbell whose wire is cut, while a watchdog alarm clock rings.
- **S6-9 · PF-1, killed by a resource limit.** A mutant card with a red ✗ "killed". The ✗ peels back like a sticker (`page-turn`) to show "resource limit" underneath. With the fix, a new ✗ lands labelled with the named postcondition that failed.
- **S6-10 · PF-2, proven by inspection.** Three lines of the plan carry a "proven" highlighter mark. A magnifier finds the small print, "held by inspection". The highlights fade, and the lines retype with the corrected wording.

---

## S7. When the proof would not go through (~3.5 min) *[§1.4 K-22 to K-26; HM-3; CC-2; LK-4; LK-5; AN-1]*

- **Set-up (~15 s).** A proof that will not go through is a question: is the proof missing something, or is the code wrong? These are the times it was the code. Periwinkle icon.
- **K-23 (~30 s).** Proving the deadline theorem needed "a Job takes its Budget event only when no Task is waiting to be dispatched". It was not true of the Kernel: the timer entry runs above a pending dispatch. *Corrected* in the Kernel: the Budget event is disarmed at the entry that pends a dispatch, and the Overrun is found when the Job resumes.
- **K-24, K-25 (~30 s).** Proving the assembly stubs against a machine model: a frame address of 0 would have read as "no dispatch" after the Job had been started. Stating a postcondition: a send that was not accepted still took a slot in the queue (reachable only with an inconsistent table); the same on the receive side three weeks later.
- **K-19 → K-22, set-up.** The Fix Arrow from S6 draws. K-19's fix kept a Task's deadline slot armed whenever a Release was held. *Visual:* a slot labelled "deadline", a held Release; then a second kind of held Release, "deferred", which arms its slot only later.

### S7.1 Pause and try (~30 s incl. 4 s gap)
- **Question card:** *"A Job ends in time. A deferred Release of its Task is held, and it will arm the deadline slot only later. The fix keeps the slot armed. What is in the slot until then?"*
- 4-second countdown ring.
- **Answer:** the ended Job's own deadline, so a Job that finished in time is reported as a miss. *Found by* trying to prove, in Lean on the compiled code, that the slot is disarmed at a Job's end. *Corrected:* disarmed unless a Release is pending. *Fence:* the deadline-slot invariant in Lean and Verus; a Lean mutant.

### S7.2 More found by proving (~1.75 min)
- **K-26.** The Lean proof of the stubs' machine code against an Armv7-M semantics: the stub's floating-point push sets a control bit (FPCA) that the stub models did not have. An unused stub with no Handler-mode guard was removed. *Fence:* every path of the linked stubs simulates the model; a build step compares each binary's stubs with the proven halfwords.
- **HM-3.** Restructuring the register path for Kani: two address guards were too wide. An exception number past the arrays would have reached the system control block. Both are now registered mutants, and killed.
- **CC-2.** Proving the Config_Checker's recomputation: a malformed model could underflow, overflow a shift, or overflow a base address. None reachable from the Generator's output.
- **LK-4, a short story.** A Lean comparison of the Link_Checker's instruction decoder with the instruction semantics found two misreadings, and a campaign found a third: `sub sp, sp, #const` with the constant's top bit set was not read at all. That is how a frame of a kilobyte or more is allocated. *Visual:* the pacemaker's `therapy` stack bound, a bar at **3,224 bytes** growing to **15,864 bytes**. Now every encoding is read, and one that can write the stack pointer in an unread form fails the build.
- **LK-5.** Jump tables were decoded as instructions, and some writes of the program counter were not read as branches. Now each body is walked with a checked certificate of its flow and stack heights.
- **AN-1.** The Analyzer had no term for the timer work of lower-priority Tasks, which runs above every Task. Found by the Lean work on the deadline theorem, charging overheads where the Kernel spends them.


**Slides and animation**
- **S7-0 · A proof that would not go through.** The gapped ✓ icon. Its gap fills with a question mark, which splits along a fork into two outcomes, "proof missing" and "code wrong". The camera follows the second branch.
- **S7-1 · K-23, served ahead of a dispatch.** Priority levels as floors of a building, with the timer entry on the top floor and a pending dispatch waiting on a lower floor. The Budget event is served on the top floor while the dispatch waits below. With the fix, the Budget event is switched off at the floor where the dispatch is pended.
- **S7-2 · K-24 and K-25.** Left: a frame pointer reads `0x0000_0000`. The Kernel's view, "Job started", and the stub's view, "no dispatch", split apart as two diverging panels. Right: a queue of slots. A send takes one, which lights, then fails to copy, leaving the slot occupied by a ghost box. With the fix, the slot pops back to empty.
- **S7-3 · K-22, set-up.** The Fix Arrow from S6-6 draws into a deadline-slot card. Beside it, two tags: "held Release" (arms the slot now) and "deferred Release" (arms it later), with a gap of time between "Job ends" and "arms".
- **S7.1 · Pause.** The question card and the countdown ring. Answer: a faded ghost of the ended Job's deadline is still in the slot, and when its time comes a false "miss" alarm rings. With the fix, the slot is wiped when the Job ends.
- **S7.2-1 · K-26, a bit nobody modelled.** The stub's instructions run beside a 32-bit CONTROL register strip. At the floating-point push, the FPCA bit lights in the real register but stays dark in the model's copy below it. A diff overlay draws a red box round the one bit.
- **S7.2-2 · HM-3, the guard too wide.** An address guard is a doorway. A too-wide doorway lets an exception number from past the arrays walk through into the system control block. The doorway narrows to the channel's own registers, and the number bounces off.
- **S7.2-3 · CC-2, crashes on bad input.** Three values on number lines, each running off the end. A priority above 8 underflows and reappears at the far right. A shift by 64 empties the line. A base near the top of memory wraps to the bottom. A "proven" seal stamps all three lines.
- **S7.2-4 · LK-4, the unread instruction.** A scanner bar reads down a listing. On the line `sub sp, sp, #const` it flickers and skips. The stack bar beside it starts at 3,224 bytes, then grows on a count-up to 15,864, and the box it must fit in visibly grows to match.
- **S7.2-5 · LK-5, data read as code.** A jump table's bytes decode as garbled red instructions. Then the certificate walk: flow arrows draw from the entry (`evolvePath`), jumping over the table block, which turns grey: data, not code.
- **S7.2-6 · AN-1, the missing term.** The response-time sum as a stacked bar. A hidden term, lower Tasks' timer work, slides up from below the line and joins the stack, and the bar grows past where it stood.

---

## S8. Hardening the Kernel: the late audits (~2.5 min) *[§1.5 K-27 to K-33; HM-5; API-2 to API-5]*

- **Set-up (~10 s).** Two more audits, on 29 November and 3 December, and the work after them. Almost all found by reading.
- **K-27, a short story (~30 s).** A stacking fault pending behind a Kernel entry that had just ended the Job was charged to the Kernel: safe state, rated high. *Measured* on the rig with a witness build; after the fix, six stack violations, each a Partition restart, no Kernel fault.
- **Ledger strips (~1.25 min):**
  - **K-28.** A Budget event armed from a stale reading of the time base, 30 ticks early in the host case. Every entry now reads the time first.
  - **K-29.** A dispatch whose frame does not fit the stack was not a stack violation; in one chain case it was a Kernel fault. *Fence:* Verus; a host test. Amber tag: "not run on the board".
  - **K-30.** Reading the time base wrote state an entry was holding, through a second mutable reference.
  - **K-31.** The floating-point unit was configured after code that may use it. Now the boot's first action.
  - **K-32.** An overflow of the Kernel's own stack overwrote the Kernel's data with no fault. *Visual:* the Kernel's RAM, the stack moving from top to bottom, so an overflow faults. Amber tag: "the lockup reset itself not shown: the probe prevents it".
  - **K-33.** Seven smaller behaviours: a sixteenth Partition; a window below a Partition's RAM; Releases in the safe state; an ENABLE value that selects other serial modes; a transfer restarted over a reclaimed buffer; a call number decoded outside verified code; the reset handler's raw loops (verified code since 6 December).
  - **HM-5.** The stub model's supervisor call did not write the reply into a Job's frame when the frame lay above the main stack. Corrected with a premise, proven from the layout for each of the fourteen configurations. Two suppositions remain open (S13).
  - **API-2 to API-5.** The Partition API: a buffer's lent flag that could be cleared by swapping the buffer; Resource cells reachable past the lock, as public statics, rated high (**Fix Arrow** stub → RG-9, S11); a message type's padding crossing the Partition boundary undefined; a slot borrowed twice; a loop bound naming a variable. Each now a compile error or a proof.
- **End of part 1 (~15 s).** The Component Map's Kernel half, dense with pins, every one fenced in green except a few amber tags. If split: title card *Never Twice, part 1*.


**Slides and animation**
- **S8-0 · Two more audits.** Two calendar pages, 29 November and 3 December, turn with the `page-turn` effect.
- **S8-1 · K-27, blamed on the Kernel.** A stacking fault queued behind a Kernel entry; a blame arrow points at the Kernel, and the safe state looms. The arrow swings to the Partition. Then six green pins drop, one per stack violation in the witness run, each labelled "restart".
- **S8-2 · K-28, a stale reading.** The time base as a wall clock. An entry looks at an old sepia photograph of the clock, 30 ticks behind, and arms the Budget event from it, too early. With the fix, every entry glances at the live clock first, and the photo dissolves.
- **S8-3 · K-29 to K-31.** Three quick beats. A frame too large for the stack's remaining room jams in the gap and reads as a fault. Two pens write the same field at once and leave an ink blot. A floating-point move flies past a switch marked "FPU configured" before the switch is flipped.
- **S8-4 · K-32, the silent overflow.** The Kernel's RAM as a column with the stack at the top. The stack grows down into the data cells, which turn red one by one, silently. Re-laid with the stack at the bottom: growing down, it hits the floor and sparks.
- **S8-5 · K-33, seven smaller.** The seven items in a tall list; the camera tracks down it one item per sentence (a vertical follow shot), each item ticking as the camera passes.
- **S8-6 · HM-5, the reply that missed.** A supervisor-call reply arrow aims at a Job's frame, and misses when the frame lies above the main stack. A premise card slides in, then fourteen small configuration tiles flip to green ✓ one by one.
- **S8-7 · API-2 to API-5.** Four tiles. A "lent" sticky note on a buffer comes off when the buffer is swapped for another. Lockers holding Resource cells stand with doors ajar, then close and lock. An envelope with holes for padding bytes leaks data through them. Two borrows reach for the same slot, and the second is refused.
- **S8-8 · End of part 1.** The Kernel half of the Component Map, dense with green-fenced pins. The camera pulls out with parallax: the pin layer drifts faster than the map, which drifts faster than the grid behind.

---

## S9. The tools that build and check (~4 min) *[§4: GEN, CC, LK, AN, PC, LT; HM-6]*

*If split, part 2 opens with a 30 s recap of S1 and S2: the map, the Bug Card, the six means.*

### S9.1 The Generator (~45 s)
- **GEN-1.** A cyclic wait: two sporadic Tasks each released only by the other's message are never released. It passed every Protocol theorem. *Found by* an independent review of the deadlock-freedom proof. Now a Generator rule.
- **GEN-2.** Role states numbered in reverse branch order; later, a failed table search that answered "state 0".
- **GEN-3.** Six wrong accepts closed by the audits: a raise of another Partition's Signal given an index the Kernel refuses at every raise; four sizes taken modulo 2³²; a chain deadline under a tick that became no deadline; name clashes left to the compiler; a chain hop against its Endpoint's flow; a generated crate that did not compare its image with the configuration.

### S9.2 The checkers (~1 min)
- **CC-3.** Recomputations that disagreed with the Generator: a lock stack of 1 for an Application with no Resource; three timer slots where a discarding Task has two; Endpoint storage looked for under the demo's crate name only (found by the pacemaker).
- **CC-4.** Things no tool read: the model's schema, the zero table, the copy table, the vector order, the windows' placement, a missing stack-bounds file.
- **LK-2, second time.** On 18 November the isolation build's fetch probe lost its only candidate target; function tables in a Partition's code were never read.
- **LK-6.** Four smaller decoder and stack-bound misses.
- **LT-1, LT-2.** Code the Profile_Lint did not read (feature-gated code, loops inside macro tokens, attributes in three places), and a conformance runner that accepted a case without its evidence.

### S9.3 The Analyzer and UPPAAL (~45 s)
- **AN-2.** Three kinds of Kernel entry cost nothing in the analysis: the deferred dispatch from S5, a dispatch taken twice, and a stale supervisor call. Terms were added; the machine-level counts are still not proven (S13).
- **AN-3.** Wrong accepts and wrong inputs: an Endpoint spanning cores; a housekeeping clock fixed at a constant; another configuration's measured record taken; of two records the first, not the largest; a FAIL reported as REJECTED.
- **AN-4.** The UPPAAL model export had never been checked. In it nothing forced an eligible Task to start, so a deadline miss was reachable in all 50 models, including the 11 the Analyzer passes, and the model checker crashed on the stopwatches. Fixed in two versions. Amber tag: "corpus not rerun since 21 November".

### S9.4 The Protocol_Checker: a search finds 437 (PC-1, a story, ~1 min)
- *Visual:* a cyan die rolls 100,000 generated Protocols through two machines side by side, the checker and the verified side. A counter of disagreements stops at **437**: accepted by the checker, refused by the verified side.
- *What:* a recursion in whose body a role takes no part was projected to "end" for that role, even when the body continued an enclosing recursion. An unbounded stream was accepted with a bound of 1.
- *Corrected:* a rule (`collapse_vacuous`), and the theory's projection uses the same one. *Fence:* the search and an enumeration of 1,305,724 small Protocols agree; two mutants; the progress theorem.
- **PC-2** strip: four smaller refusals (a dropped role state, a label with two payloads, reserved words as names, bounds from an unverified explorer).

### S9.5 The model of the processor (HM-6, ~20 s)
- A differential test of the Lean Armv7-M model against two emulators found three disagreements, none in a case a stub executes (alignment of SP, the exception return's arithmetic, registers at an entry). *Fence:* 15,604 handler states agree with QEMU; 243,049 encodings agree with LLVM's disassembler. Run by hand.


**Slides and animation**
- **S9.1-1 · GEN-1, the cyclic wait.** Two sporadic Tasks as two meshed gears, each turned only by the other. Neither turns. A rule card slides between them, and the pair is refused.
- **S9.1-2 · GEN-2, reverse order.** A role's states push onto a list tail-first, so their numbers come out 3, 2, 1, 0. The list flips over to the right order.
- **S9.1-3 · GEN-3, six wrong accepts.** Six declaration items roll through an open turnstile marked "validation". The turnstile closes, and the six roll back one by one, each bouncing with its reason.
- **S9.2-1 · CC-3 and CC-4.** Two columns, "Generator" and "recomputed", with values side by side; three rows disagree and get diff highlights (1 vs 0, 3 vs 2 slots, the wrong crate name). Below, five sealed envelopes (tables no tool read) open one at a time.
- **S9.2-2 · LK-2, LK-6, LT-1, LT-2.** Source files as a heat map of "read by the lint" (`interpolateColors` from cold blue to warm). Feature-gated code and macro tokens stay cold. With the fix, warmth spreads into them. In a corner, the fetch probe's only candidate vanishes in a puff, leaving the rule with nothing to check.
- **S9.3-1 · AN-2, free Kernel entries.** Three coins, one per entry kind, drop into a cost jar with a hole in its base and fall straight through. The hole is patched, and the coins stack up.
- **S9.3-2 · AN-3, wrong inputs.** Records on a conveyor into the Analyzer. One carries another configuration's colour tag and slips in. A balance weighs two records for the same item and picks the lighter. A FAIL stamp lands reading REJECTED, then swaps to FAIL.
- **S9.3-3 · AN-4, the UPPAAL export.** Fifty small model tiles. A red "miss reachable" dot lights in all fifty, including the eleven with a green "passed" tag. Inside one tile, a preempted Task's token waits and is never resumed.
- **S9.4-1 · PC-1, 437.** A cyan die rolls, generating Protocols that pour into two machines side by side, the checker and the verified side. Where they disagree, a red chip falls into a tray. The tray's counter stops at 437. Then a count-up to 1,305,724 small Protocols, with the disagreement counter frozen at 0.
- **S9.4-2 · PC-2, four smaller.** Four refusal stamps land in a row, each with a one-line reason.
- **S9.5 · HM-6, three machines.** Three columns, the Lean model, Unicorn and QEMU, step the same instruction in lockstep. Register values print under each. In three places one column differs and outlines red. Two counters close the slide: 15,604 states and 243,049 encodings agree.

---

## S10. Bugs in the proofs themselves (~3.5 min) *[§5 PF-3 to PF-10]*

- **Set-up (~20 s).** These are defects of the evidence, not of the flight code: a statement that was false, said nothing, or was weaker than claimed. *Visual:* a green ✓ beside `ensures true`. VO: a ✓ is easy to get if the statement asks for nothing.
- **PF-3 (~25 s).** The first verified Protocol acceptance was stricter than the checker it described. A search written for the purpose found `rec X { D(u32): d -> b; rec Y { continue X } }`: accepted by the checker, refused by the specification.
- **PF-4, PF-6 (~40 s).** Two conditions that no real configuration satisfied. A Lean precondition asked every Task for a release slot, and a discarding sporadic Task has none, so the theorem was empty for such configurations. A table condition was stated of every 8-bit identifier, and false of every generated configuration. *Fence:* the conditions are now proven per generated configuration, so an unsatisfiable one fails the build.
- **PF-5 (~15 s).** "Every table accessor returns" was false: four index with their argument. Now asked only in range, and the cores are proven to call in range.
- **PF-7 (~25 s).** The deadline theorem's notion of "taken" was false in the window of S5's UsageFault. Deriving it instead of assuming it showed Property 18 did not cover that window. Now proven through the window; the Analyzer has its term (S9.3).

### S10.1 Hypotheses no execution satisfies (PF-8, a story, ~1.25 min)
- *Visual:* a theorem card, `property18_…` at machine level, with a stack of hypotheses beneath it, each a padlock. A search for a witness: an execution that satisfies them all. The `lock` hypothesis turns red.
- *What:* that hypothesis cannot hold of any execution in which a Job enters a Critical Section twice. For all-sporadic configurations this is itself proven as a theorem; the periodic case is not covered by that proof. So the machine-level theorems were true and empty.
- *Corrected:* the hypotheses restated per execution and witnessed by real executions. The run-level theorems were never affected.
- **PF-9, the fence.** A witness register: every hypothesis structure must name a witness or be listed as open, and a build check enforces it. *Visual:* the padlocks each get a small green "witness" tag; three stay amber, "open".

### S10.2 Smaller statements (PF-10, ~30 s)
One screen of strips: a property not monotone as worded; a premise a proof could not do without; a pacemaker bound said to follow from validation that does not; a statement written for an audit finding that was false as first written, and proving it found two pacemaker defects (S12); the cost of a Kernel entry stated too low; the kernel's blocking term defined three ways in a month; wrong dates in 45 files ("the cause was writing dates without reading the clock"); a finding reported open from a stale note two days after it was proven.


**Slides and animation**
- **S10-0 · A ✓ on nothing.** `ensures true` with a green ✓, inside an empty picture frame.
- **S10-1 · PF-3, stricter than the checker.** The found Protocol types out. Its nested `continue X` draws an arrow from the inner `rec` back out to the outer one. The checker's verdict lights green and the specification's red, and the specification's arrow is shown stopping at the inner boundary.
- **S10-2 · PF-4 and PF-6, conditions nothing satisfied.** A precondition as a lock. Generated configurations file past one by one, each trying its key; none fits, and each bounces. With the fix, each configuration has its own key cut and turned (one proof per configuration).
- **S10-3 · PF-5, accessors that do not return.** Four accessors as four vending slots. An out-of-range coin jams one. A guard plate saying "in range" slides over the slots.
- **S10-4 · PF-7, the window again.** *Callback:* the instruction playhead from S5.2 replays. As it enters the window, a "Taken" stamp hovers and fails to land. Then it lands, and the window is shaded "proven".
- **S10.1-1 · PF-8, hypotheses no execution satisfies.** A field of dots, one per possible execution, with a search spotlight sweeping it for one that satisfies every padlocked hypothesis. The `lock` padlock turns red. Every execution in which a Job enters a Critical Section twice greys out, and the spotlight finds nothing left.
- **S10.1-2 · PF-9, the witness register.** A ledger opens. Each padlock gets a small green "witness" tag tied to a real execution, except three, which get amber "open" tags.
- **S10.2 · PF-10, smaller statements.** A corkboard. Eight index cards are pinned one per sentence. On the dates card, 45 calendar sheets tear off and re-stamp, and a clock face glances into frame: "written without reading the clock".

---

## S11. Checks that passed for the wrong reason (~3 min) *[§6: VJ-1 to VJ-7; RG-6 to RG-13; LT-2]*

- **Set-up (~10 s).** A defect here hides other defects.

### S11.1 The verification job (~1 min)
- **VJ-1.** A step that did not run, or had nothing to check, was stored as a pass, in 31 places. The **Unrun Check** returns, linking back to CC-1 on day one. Now such a result is "inconclusive", never a pass.
- **VJ-2.** The assumption gate: an entry with an empty name covered every construct of its kind, and two kinds of trusted construct were unknown to it. Tightened, it found 69 trusted constructs in no entry.
- **VJ-5.** The mutant judge counted any failure as a kill, including a mutant that did not compile. Now it asks for the prover's own refusal. Callback to PF-1.
- **VJ-3, set-up.** Lean's build does not fail on `sorry`, an unfinished proof. So the job counted the word in Lean's output, and failed on any count above 0. *Visual:* the job's search pattern, `'sorry'`, in straight quotes; Lean's actual message, with the word in backticks.

### S11.2 Pause and try (~30 s incl. 4 s gap)
- **Question card:** *"The build does not fail on an unfinished proof. The gate searches the output for the word in straight quotes. The prover prints it in backticks. What did the gate report?"*
- 4-second countdown ring.
- **Answer:** 0, every time, including with a `sorry` in the tree. Noticed during the deadline-theorem work. Now both spellings are counted.

### S11.3 The rest of the job, and the harnesses (~30 s)
Strips: a mutation runner that copied 7.2 GB per mutant (VJ-4); a step total printed as a literal ("31/26"), a cross-check that warned on every run, a retry that reported "no files to prove" (VJ-6); a model-checking driver that held its lock so long it explored almost nothing, a Kani mask not updated, solver time limits, two link mutations that found no symbol to change because the compiler had folded the function away (VJ-7, LT-2).

### S11.4 The rig's judges (~1 min)
- **RG-10, a short story.** The cycle test's result depended on where the linker put a loop: 5.5 or 10.6 cycles an iteration by alignment. A Task's account moved from 77,984 to 44,066 cycles with no code change. With the loop aligned, a real excess showed: 12% against a 10% limit. It was re-judged by subtracting the Kernel entries that switch nothing: 7.60%, against the unchanged 10%. On screen, small: *"the method changed, not the limit."*
- **RG-9.** Three pacemaker rig scripts read state cells by names that no longer existed, after the API change of S8. Eleven of twenty steps exited 1. **Fix Arrow** API-3 → RG-9 draws. Amber tag: "nothing ties the scripts' names to the Generator's".
- **RG-6, RG-7, RG-8, RG-11, RG-12, RG-13** strips: a late Job before the first counter wrap that the judge could not place; stack painting on a core that was still running; a trace step judging 512 events left over from the previous run (recorded as vacuous); judges that accepted a symbolic bound and an unprinted counter; instrumentation defects, including two test assumptions invalidated by the corrected safe state (**Fix Arrow** K-21 → RG-12); a utilization that seemed to jump from 96% to 104% because an earlier figure was analysed without its sibling records.


**Slides and animation**
- **S11.1-1 · VJ-1, a pass that never ran.** A report table with 31 green PASS rows. The `thermal-vision` effect passes over it like an X-ray: those 31 rows are cold, with nothing inside. They relabel "inconclusive".
- **S11.1-2 · VJ-2, the wildcard entry.** A gate with a key ring; one key has a blank name and turns in every lock. The gate is tightened, and a counter of trusted constructs found in no entry rolls to 69.
- **S11.1-3 · VJ-5, any fall a kill.** A mutant trips at the door, a compile error, before reaching the prover, and the judge's board still adds "killed". With the fix, the judge waits for the prover's own refusal mark before the tally moves.
- **S11.1-4 · VJ-3, set-up.** Two strings, `'sorry'` and the word in backticks. The camera zooms in (`perceptual-scale`) on the quote characters until the difference fills the screen.
- **S11.2 · Pause.** The question card and the countdown ring. Answer: the gate's counter shows 0 and stays there, while in the file tree beside it one file glows with an unfinished proof.
- **S11.3 · VJ-4, VJ-6, VJ-7, LT-2.** Four quick tiles: crates of 7.2 GB stacking up per mutant; the heading fraction "31/26" with the top number counting past the bottom; a padlock clamped round a whole program bar so the model checker's cursor can barely get in; a mutation tool hunting for a function name that the compiler has folded away (its search box returns empty).
- **S11.4-1 · RG-10, where the linker put a loop.** The loop's code on a grid of 16-byte fetch lines. Shifted by alignment, it straddles a line boundary, and the per-iteration cost toggles between 5.5 and 10.6. A Task's account morphs from 77,984 to 44,066 cycles next to an empty code diff. Then a gauge: 12% against a 10% limit, re-judged at 7.60%, with a small padlock on the limit needle: unchanged.
- **S11.4-2 · RG-9, the renamed cells.** Three scripts look up names in a directory. The entries have moved since S8, and each lookup returns a blank card. A scoreboard of 20 steps flips 11 of them red. The Fix Arrow from API-3 draws in.
- **S11.4-3 · Six judges.** Six exhibits on a table, each lit in turn by an overhead lamp as the narrator names it: a late Job before the first wrap; paint on a running core; 512 stale events; a symbolic bound accepted; instrumentation defects, with the Fix Arrow from K-21; a utilization that only seemed to jump from 96% to 104%.

---

## S12. The second user: PACEMAKER (~4 min) *[§7 PM-1 to PM-21; §7.4; API-2, CC-3, LK-4]*

### S12.1 What it is, and what it found in the kernel (~50 s)
- A pacemaker pulse generator built on the kernel, following a published specification. Partitions for therapy, communication and diagnostics. A simulated heart on the stimulus board produces beats and watches the paces. Caption: *a test application, not a medical device.*
- **The kernel defects it found**, three orchid pins on the Component Map:
  - an idle, enabled SPIM gives no "stopped" event, so a buffer stayed lent forever (the application works round it; the kernel was not changed for it);
  - the Config_Checker looked for Endpoint storage under the demo's crate name (S9.2);
  - the Link_Checker's unread stack instruction, 3,224 bytes against 15,864 (S7.2).

### S12.2 Therapy (~2 min)
- **PM-1.** The first scheme for arming a Pace (a timer compare set ahead of time by a Job) needed five corrections. Every one was found by model tests and board runs; none by review.
- **PM-3, a story.** A restart of the therapy Partition just after a pulse paced again 21 ms later. *Visual:* two pace pulses on a logic-analyzer trace, 21 ms apart, a restart marker between. A restart zeroes the Partition's state but leaves the timer as it was; a pulse that had ended but not been reported was handed to the new incarnation as if at instant 0, the next Pace was armed in the past, and fired at once. *Corrected:* every start disarms both compares, drives both pins low and clears the flags.
- **PM-4.** In two modes, continuous noise on the atrial line was tracked: the ventricle paced every 500 ms for 16 s in the sense-storm run.
- **PM-5.** In the one cycle between Fallback beginning and the Mode changing, the atrium was paced into the tachycardia. No requirement was broken; it was decided the Mode changes at that event. Caption: *recorded: wrong if the tachycardia ends within 20 ms.*
- **PM-6 to PM-9** strips: a Pace recorded with an interval of zero (one of 64 records); data still supplied at a battery level where it must not be; a forced pulse that software ended, never reported, so its chamber never armed again (amber: "not run on the rig"); a magnet during Fallback pacing at the Fallback rate.
- **PM-10 and PM-11 (~40 s).** An audit asked for "a chamber whose last Pace is unconfirmed has a Pace armed or forced". Trying to prove it found a late ventricular report that left the atrium unpaced for good (PM-10). A randomized search written for the same statement found a second path, a change of state at an accounted Pace (PM-11). *Fence:* an invariant proven to be kept by every Job of the Partition; the search, with nothing found in 1,900 runs since. **PM-2** strip: an earlier case found by a generated test.

### S12.3 Builds, proofs and measurements of the application (~1 min)
Strips, two screens:
- **PM-12, PM-13.** Stack declared too small twice; code region outgrown three times (in one, the run script hid the failure).
- **PM-14.** The rig's judge left not compiling after the parameter set got a 29th word.
- **PM-15.** The therapy crate was never linted, and a note said it was. **Unrun Check**, third appearance.
- **PM-16.** A QEMU check expecting the wrong marker; the code was right.
- **PM-17.** A proof at the solvers' limit; split into five functions, no statement changed.
- **PM-18.** A Budget of 350 µs restarted the therapy; raised by decision.
- **PM-19, PM-20, PM-21.** Measurements disturbed by the debug probe; an injected miss that depended on where pulses fell; captures that began 14 s after launch when flashing takes 14.1 s.


**Slides and animation**
- **S12.1-1 · What it is.** A two-channel scope trace scrolls: sensed beats on top, paces below. The simulated heart board and the target board sit either side with a wire between them, and the "not a medical device" caption stays fixed.
- **S12.1-2 · What it found in the kernel.** Three orchid pins drop onto the Component Map. Each sends out one soft ring, like a pulse, as it lands.
- **S12.2-1 · PM-1, five corrections.** The arming timeline diagram with a version slider beneath it. The slider steps v1 → v5, and each step changes one thing in the diagram, labelled.
- **S12.2-2 · PM-3, paced again 21 ms later.** A logic-analyzer trace with two pace pulses 21 ms apart and a restart marker between them. The Partition's state box blanks out at the restart, and an unreported pulse is handed to the new box stamped "instant 0". The next Pace's compare is placed behind the counter, and it fires at once. With the fix, at every start, both compare markers clear and both pins drop low.
- **S12.2-3 · PM-4, noise tracked.** The atrial lane fills with dense noise (the `white-noise` effect on that lane only). Below it, the ventricle paces every 500 ms, tracking it. With the fix, the noise is flagged and the ventricular paces return to their own rate.
- **S12.2-4 · PM-5, one cycle late.** Two lanes, "phase" and "Mode". The Mode lane changes one event after the phase. The cycle between them is shaded and holds an atrial Pace landing on a tachycardia beat. With the fix, the two lanes switch at the same event.
- **S12.2-5 · PM-6 to PM-9.** Four tiles: a ruler collapsing to zero length; a battery gauge falling while data packets keep flowing past a line labelled ERT, then stopping at it; a pulse with an unsent envelope beside it, and its chamber frozen on "Keep"; a magnet icon over a rate dial that stays on Fallback, then moves to the magnet rate.
- **S12.2-6 · PM-10 and PM-11.** The statement card. A proof tree grows branch by branch (`evolvePath`), and one branch ends at a red counterexample. Beside it, dice roll and a run counter ticks, and the search finds a second path. Both feed a shield labelled with the invariant, and the run counter continues to 1,900 with nothing found.
- **S12.3-1 · PM-12 and PM-13, outgrown.** A box labelled 4 KiB bulges as its contents grow, then is replaced by 8, 12 and 16 KiB boxes, each sliding in as the last strains. The same beat for the code region: 32 → 64 → 96 KiB.
- **S12.3-2 · PM-14 to PM-18.** Five quick tiles: a 29th word with no slot in a 28-slot table; a crate with a "linted ✓" note while the lint's eye icon stays shut (the Unrun Check, third time); an expected marker and an actual marker side by side, the expectation corrected; one proof block cracking into five pieces with nothing else changing; a Job bar outgrowing a 350 µs Budget line, which steps up to 450 and then 500.
- **S12.3-3 · PM-19 to PM-21.** A probe tip touches the board, and the timeline behind it stutters and freezes. Then two progress bars race: "flashing" ends at 14.1 s, "capture starts" at 14.0 s. `magnify` shows the 0.1 s sliver where they overlap; the capture bar slides to 16 s.

---

## S13. Still open (~2 min) *[§8, all 11 items]*

**Visual.** Eleven amber fences with gaps, one per line, building down the screen. Items 7 and 8 are grey, "accepted, not defects".

1. **One stimulus pulse of 203,333 went unanswered** in the first hour-long run. Never reproduced; no cause known.
2. **Two findings block the machine-level proof** of the stale-entry run; no stale supervisor-call entry has been measured.
3. **Two suppositions** of the supervisor call's frame layout remain premises.
4. **A preempted Job's registers are visible to the next Job dispatched**, which may be another Partition's: an information flow between Partitions. No requirement forbids it; it was recorded, not changed.
5. **The message-copy proof's premise** is assumed.
6. **The run-to-run spread of release jitter and of the stamp term** is recorded, not explained.
7. *(grey)* The measure configuration's analysis FAIL at 104%, and the stress configurations' margin FAILs, are accepted as margin.
8. *(grey)* Released Resources are reported as a count, accepted.
9. **Pacemaker:** two findings open; the kernel unchanged for the idle-SPIM buffer; the stronger form of "pacing goes on" unproven.
10. **The UPPAAL corpus** left out of the last two rounds; one mutant open.
11. **Checks not rerun after later changes.** A full verification run, Kani and the hour-long campaigns were last run on recorded dates, not after every fix.

**VO close.** "Eleven lines. The point is not that they are few; it is that they are written down."


**Slides and animation**
- **S13-1 · Eleven open fences.** Each line arrives as an amber fence segment with a visible gap, building down the screen. Items 7 and 8 arrive in grey, labelled "accepted". Four lines carry a small motion of their own:
  - **(1)** a strip of 203,333 ticks with `magnify` gliding to the one hollow tick;
  - **(4)** a preempted Job's registers seen faintly through a frosted pane by the next Job;
  - **(6)** a jittering measurement whose spread band widens and narrows;
  - **(11)** a "last run" date stamp beside a later "changed" stamp.
- **S13-2 · Written down.** The camera holds still on the list; the only motion is the amber gaps pulsing once each, top to bottom.

---

## S14. What the record shows (~1.5 min) *[synthesis]*

- **The Calendar, full.** Every dot in place. *Visual:* the dots sort by colour within each week. Slate dominates late October and early November; periwinkle rises in mid-November; white and lilac dominate the last two weeks. VO: the bugs did not stop when the proofs started. They moved: from what the chip does, to what the code says, to what the proofs and checks claim.
- **Six tallies** run up beside the Calendar, one per means (the draft counts in Appendix F; confirm before drawing).
- **Patterns the entries show** (three short beats, each one a callback):
  - **Fixes cause bugs.** The four Fix Arrows draw together.
  - **Checks that exist must run.** The three Unrun Checks light together.
  - **No single means finds everything.** The map's pins filtered by colour, one means at a time: each colour covers parts the others leave bare.
- **Not claimed:** that the list is complete. Caption, small: *defects recorded only in commit messages or task notes may be missing.*


**Slides and animation**
- **S14-1 · The Calendar, sorted.** Every dot in place. Within each week the dots slide into colour-sorted stacks, each travelling its own short curved path, so the week columns become small stacked bars. The shift from slate to white and periwinkle appears as the stacks settle.
- **S14-2 · Six tallies.** Six counters count up beside the stacks in the six means colours.
- **S14-3 · Patterns.** (a) The four Fix Arrows redraw at once across a miniature of their cards. (b) The three Unrun Check clocks start ticking together. (c) The Component Map separates into six translucent layers along the depth axis, one per means, in an exploded CSS 3D view. It slowly orbits, showing each layer covering parts the others leave bare, then collapses back flat.

---

## S15. Close (~30 s)

**Visual.** The Component Map with every pin fenced, the amber gaps of S13 still visible. The Bug Card from S2 returns, blank, and its four row labels hold: Found by, What, Corrected, Fence.

**VO.** "Every defect here was found by something: a board, a reader, a proof, a search, a second program. And every fix left a check behind, so the same mistake cannot pass the same way twice. What has no check yet is written down."

**Final frame.** Title card **Never Twice**. Hold ~1.5 s.


**Slides and animation**
- **S15-1 · The blank card.** The Component Map, every pin fenced, the amber gaps still visible. The blank Bug Card fades in at centre, and its four row labels light in turn as the VO names them.
- **S15-2 · Title.** A slow dolly back with gentle perspective, the map receding. The title **Never Twice** settles, and a green fence draws round it once.

---

## Storyboard notes (2026-12-08)

The storyboard is `storyboard/index.html`: 120 scenes in 16 chapters, one still per narration cue plus each scene's end state, beside the narration with its cues. Timing is estimated from the script (37:35 of narration, about 40 minutes with chapter bumpers); nothing is voiced yet. The scenes are the real video components in `video/src/scenes/a.tsx` to `e.tsx`, with shared motifs in `video/src/motifs.tsx`.

Changes from the slide list above:
- **Slides merged or numbered differently.** The 126 slide entries became 120 scenes: pause beats and set-ups share scenes where the narration runs on. Scene ids are `S` + chapter + index (S0001 to S1502), not the outline's S3.1-1 labels.
- **`magnify` replaced by a plain zoom lens** (`Lens` in `motifs.tsx`) in S0503 and S1211. The GPU effect rendered as a dark disc in our renderer. S13's hollow tick uses a spotlight instead of a third lens.
- **The audit calendar pages (S0801) flip in CSS 3D**, not with `page-turn`, which the outline had used twice.
- **Effects actually used:** `scanlines` (S0503), `thermalVision` (S1101), `whiteNoise` (S1205), `CameraMotionBlur` (S0505). All render in our pipeline; motion blur shows only in the rendered video, not in pinned storyboard stills.
- **No invented code.** Where a story needed code, it shows schematic steps (S0407) or the real form of an instruction (S0709, `sub sp, sp, #const`); register values in S0911 are illustrative, and labelled so on screen.
- **The narration says "a theorem … for those runs it said nothing"** (S0002), not "any run": the unsatisfiable hypothesis is proven only for runs in which a Job takes a lock twice, and only for all-sporadic configurations.

## Appendix A: Facts to confirm before building

1. **The means classification (Appendix F).** The source says each entry names its means but does not tabulate them; the column is this outline's reading of each *Found by*. Several entries are mixed (CC-3, LK-6, PF-10, VJ-6, VJ-7, RG-12, PM-13, PM-19). Confirm per entry before drawing the Calendar and the tallies; draft totals: running 38, reading 38, proving 18, job runs 13, search 5, second user 1, mixed 3.
2. **The source is uncommitted.** `docs/bugs_found.md` is untracked in the IronOxide repo and says "to 2026-12-08", while HEAD is 2026-12-06 20:49. Confirm it is final, and whether later commits change any entry.
3. **Checked on 2026-12-08** (all present): the 116 identifiers by area (K 33, HM 6, API 5, GEN 3, CC 4, LK 6, AN 4, PC 2, LT 2, PF 10, VJ 7, RG 13, PM 21); 11 open items; every function, type, mutant and Lean file the stories name (the Lean files are under `proofs/aeneas/lean/Sched/`); the story numbers 27 µs, 776/3,564, 144/136, 33cb41c, 362,283 / 0.7 s, 189 / 180 s, 141 ms, 36.9 s, 212 ms, 437, 1,305,724, 15,604, 243,049, 7.2 GB, 3,224/15,864, 77,984/44,066, 7.60%, 31 places, 69 constructs, 203,333, all present in the verification plan or the pacemaker records.
4. **"One run in eight" (K-6) and "about once an hour" (K-13)** are the plan's words, not measured rates; keep them approximate in the VO.
5. **K-4's wrap time.** The VO avoids stating how long the 32-bit wrap takes. If a figure is wanted, compute it from the nRF time base's tick rate in the target table.
6. **Pacemaker dates.** PM-2 is given only as "stage E2", and PM-13 and PM-19 span several findings (B23/B37/B54; B10 to B35); the ledger's 11-22 for the last two is a placeholder. Place them on the Calendar by the dates in `docs/pacemaker/findings.md` and `docs/pacemaker/tasks.md`.
7. **The pacemaker's source.** As in earlier videos: say "a published pacemaker specification", don't name the organisation, keep "not a medical device".
8. **Decisions attributed to "the user".** The source says some changes were made "on the user's decision" (PM-5, PM-18, HM-5) and some FAILs were "accepted by the user". The VO says "it was decided" or "accepted as margin", and never names a person.
9. **The mutation register** has 967 entries today (915 on 2026-12-04). Say "nearly a thousand" if the number is spoken.
10. **Rig and proof freshness.** Section 8's last item applies to every fence: where an entry says its check was not rerun, the card carries the amber tag. Current list from the entries: K-29 (host test only), K-32 (lockup not shown), PM-8 (not on the rig), AN-4 (corpus not rerun), RG-8 (vacuous step), HM-6 (run by hand).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| Verus | VEER-us | "Veerus" |
| Aeneas | ih-NEE-us | "Aeneas" |
| Charon | KAIR-on | "Kairon" |
| Creusot | kruh-ZOH | "Creu-zoh" |
| Kani | KAH-nee | "Kahnee" |
| Lean, `sorry` | leen; sorry | "Lean"; "the word sorry" |
| UPPAAL | UP-all | "Uppaal" |
| QEMU, Unicorn | as before; unicorn | — |
| nRF52840 | N-R-F fifty-two eight-forty | as before |
| MPU, PPI, SPIM | M-P-U, P-P-I, S-P-I-M | spelled out |
| EasyDMA | easy D-M-A | "Easy D-M-A" |
| UsageFault | usage fault | "a usage fault" |
| `cpsie i`, `cpsid f` | interrupts on, faults off | describe; never read the mnemonic |
| MIT | M-I-T | "M-I-T", after "minimum inter-arrival time" once |
| ATR, ERT, AAI, DDD, VDD, DDI | spelled out | "A-T-R", "D-D-D" |
| ppm | pulses per minute | in full |
| µs | microseconds | in full |
| RTIC | R-T-I-C | if ever spoken |
| `cargo xtask` | cargo x-task | "cargo x-task" |

## Appendix C: Build plan

1. **Project.** `products/never-twice/video/`, copied from `products/inside-ironoxide/video/` (kit, chrome, timeline, Board, tools; `node_modules` by APFS clone). Retitle `tools/stills.mjs` and `tools/meta.mjs`.
2. **Script as data.** `src/script/p1.mjs`–`p3.mjs` (S0–S8, S9–S12, S13–S15), `{cue}` marks per beat, `<gap 4>` at the three pause beats; `src/script.mjs` with the 16 chapters.
3. **Scenes.** Reuse `src/lib.tsx` (Flow, Seq, Gantt, Tbl, Code, IO, Bul, Chips, Box). New components:
   - `BugCard` (four rows on cues, the fence drawing round the bug icon, the amber tag);
   - `Strip` (a compact ledger card, three to five per screen);
   - `Calendar` (dots by date and means, growing; sort-by-colour mode for S14);
   - `MapPins` (the Component Map with pins and a means filter);
   - `FixArrow` and `UnrunCheck`;
   - `Tally` (six counters).
   - For the slide animations: a `WorldCamera` (shot list, `perceptual-scale` zoom; S1, S8-8, S15) and a `Dial` (S0-1, S3.2-1). Effects used, each once or twice: `magnify`, `scanlines`, `thermal-vision`, `white-noise`, `page-turn` (in `HtmlInCanvas`); `CameraMotionBlur` (S5.2-3); CSS 3D (S1-2, S2-3, S14-3). See `REMOTION_GUIDE.md` at the repo root for each API.
4. **Check.** Contact sheets of every scene, end state and mid-cue for the stories; no source references on screen.
5. **Voice, render, upload.** `node tools/tts.mjs --final` (three workers on disjoint chapter ranges), `node tools/timing.mjs`, render at crf 24, `node tools/meta.mjs`, thumbnail. Then `node tools/youtube-upload/upload.mjs products/never-twice` (private). Add to the viewer and the local index once rendered. Nothing is published as an artifact.

## Appendix D: Decisions

- **Title.** *Never Twice* is a working title. It echoes the two other IronOxide titles and the idea of the fence. It could be read as a promise that no defect recurs, which the video does not claim: the closing VO says "the same mistake cannot pass the same way twice", and S13 lists what has no fence. Alternatives: *Found and Fenced*, *Where the Bugs Went*.
- **Pipeline.** Remotion, as for *Inside IronOxide*: the result is an MP4 ready for YouTube. The reveal.js pipeline of the two earlier IronOxide decks would also work and could be converted with `tools/deck-export`.
- **Order.** Part 1 follows time for the Kernel (October runs → the rig → the hunt → the first audit → proofs → the late audits), because the shift in how bugs were found over time is the thesis. Part 2 goes by area (tools, proof statements, checks, the application), where chronology would scatter related entries.
- **Depth.** About twenty stories get a full card and a diagram; every other identifier appears as a ledger strip, so every identifier is on screen at least once (Appendix F). The VO names what each strip is about but does not read every strip in full; the strips are paced to be read.
- **Identifiers.** Shown small in a card's corner as ledger numbers, never spoken. Requirement and finding numbers stay inside cards only.
- **Names of people.** None. "The user", "a reviewer" in the source become "it was decided" and "a reviewer"; no names are given anywhere in the source.
- **Pause beats.** Three, each asking what a specific ordering or check does (K-8, K-22, VJ-3), answerable from what the screen has just shown.
- **Split option.** After S8: part 1 *The Kernel* (S0–S8, ~23 min), part 2 *The tools, the evidence and the application* (S9–S15, ~19 min), with a 30 s recap at the start of part 2.
- **Not editorialising.** S14's patterns are only what the entries show (the four Fix Arrows, the three Unrun Checks, the Calendar). No claim that the list is complete; the source itself says entries recorded only in commits or task notes may be missing.

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| Opening paragraph, "How to read it", Sources | S2; Appendix A.2, A.3; S14's "not claimed" caption |
| Summary table, the six means | S2, S14, Appendix F |
| §1.1 K-1 to K-3 | S3.1 |
| §1.2 K-4, K-5 | S3.2 |
| §1.2 K-6 to K-11, K-14 | S4.2 to S4.5 |
| §1.2 K-12, K-13 | S5 |
| §1.3 K-15 to K-21 | S6 |
| §1.4 K-22 to K-26 | S7 |
| §1.5 K-27 to K-33 | S8 |
| §2 HM-1, HM-2 | S4.5 |
| §2 HM-3 | S7.2 |
| §2 HM-4 | S3.2 |
| §2 HM-5 | S8 |
| §2 HM-6 | S9.5 |
| §3 API-1 | S4.5 |
| §3 API-2 to API-5 | S8, S12.1 |
| §4.1 GEN-1 to GEN-3 | S9.1 |
| §4.2 CC-1 | S3.1, S11.1 |
| §4.2 CC-2 | S7.2 |
| §4.2 CC-3, CC-4 | S9.2, S12.1 |
| §4.3 LK-1, LK-2 | S3.1, S9.2 |
| §4.3 LK-3 | S4.5 |
| §4.3 LK-4, LK-5 | S7.2, S12.1 |
| §4.3 LK-6 | S9.2 |
| §4.4 AN-1 | S7.2 |
| §4.4 AN-2 to AN-4 | S9.3 |
| §4.5 PC-1, PC-2 | S9.4 |
| §4.6 LT-1, LT-2 | S9.2, S11.3 |
| §5 PF-1, PF-2 | S6 |
| §5 PF-3 to PF-10 | S10 |
| §6.1 VJ-1 to VJ-7 | S11.1 to S11.3 |
| §6.2 RG-1, RG-2, RG-5 | S4.1, S4.5 |
| §6.2 RG-3, RG-4 | S5.1 |
| §6.2 RG-6 to RG-13 | S11.4 |
| §7.1 PM-1 to PM-11 | S12.2 |
| §7.2, §7.3 PM-12 to PM-21 | S12.3 |
| §7.4 found by the pacemaker in rsk | S12.1 |
| §8 items 1 to 11 | S13 |

## Appendix F: The ledger (calendar data and coverage)

Date = first found (as the source gives it). Means (draft, Appendix A.1): **R** running (QEMU, board, rig) · **A** reading (audits, review, inspection) · **P** a proof that would not go through, or a witness search · **J** the verification job's own runs (mutation, conformance, builds, time bounds) · **S** a randomized or differential search · **U** the second user · **X** mixed. Depth: **story** (full card and diagram) or **strip**.

| ID | Date | Means | Beat | Depth | One line |
|---|---|---|---|---|---|
| K-1 | 10-23 | R | S3.1 | strip | MIT mask not lifted when the Job ended inside the window |
| K-2 | 10-23 | R | S3.1 | strip | MPU region rebased while enabled |
| K-3 | 10-23 | J | S3.1 | strip | panic faulted before its service; no unwind planned |
| K-4 | 10-29 | R | S3.2 | story | absolute compare already passed: lockup, watchdog reset |
| K-5 | 10-29 | R | S3.2 | strip | boot did not wait for the crystal |
| K-6 | 11-01 | R | S4.2 | story | refused intake left the source unmasked: interrupt storm |
| K-7 | 11-02 | R | S4.3 | strip | Partition restart re-initialized nothing |
| K-8 | 11-02 | R | S4.3–4.4 | story (pause) | own deadline miss lost behind a same-instant Release |
| K-9 | 11-02 | R | S4.5 | strip | refused EasyDMA request returned into the ended Job |
| K-10 | 11-02 | R | S4.5, S6 | strip | killed Job's late supervisor call; guard ran it twice |
| K-11 | 11-02 | R | S4.5 | strip | Budget account dropped the running segment |
| K-12 | 11-05 | R | S5.1 | story | Overrun inferred as already reported |
| K-13 | 11-05 | R | S5.2 | story | dispatch vector in a stub's window: UsageFault |
| K-14 | 11-06 | R | S4.5 | strip | shortcut turned the stop into a start |
| K-15 | 11-13 | A | S6 | strip | PPI clear wrote the enable-set register |
| K-16 | 11-13 | A | S6 | strip | EasyDMA windows writable: mediation bypassed |
| K-17 | 11-13 | A | S6 | strip | four EasyDMA tables wrong |
| K-18 | 11-13 | A | S6 | strip | any role could forge a rejection |
| K-19 | 11-13 | A | S6 | strip | held Release's deadline disarmed (144 vs 136) |
| K-20 | 11-13 | A | S6 | strip | one entry ends two Jobs |
| K-21 | 11-13 | A | S6 | strip | four more (masked source, stack pointer, MIT, safe state) |
| K-22 | 11-17 | P | S7, S7.1 | story (pause) | K-19's fix reported a false miss |
| K-23 | 11-14 | P | S7 | strip | Budget event ahead of a pending dispatch |
| K-24 | 11-13 | P | S7 | strip | frame address 0 read as "no dispatch" |
| K-25 | 11-16 | P | S7 | strip | refused send took a slot |
| K-26 | 11-26 | P | S7.2 | strip | stub's push set FPCA |
| K-27 | 11-29 | A | S8 | story (short) | stacking fault charged to the Kernel |
| K-28 | 11-29 | A | S8 | strip | Budget event from a stale time reading |
| K-29 | 11-29 | A | S8 | strip | frame that does not fit not a stack violation |
| K-30 | 11-29 | A | S8 | strip | time read wrote state an entry held |
| K-31 | 11-29 | A | S8 | strip | FPU configured too late |
| K-32 | 11-29 | A | S8 | strip | Kernel stack overflow silent |
| K-33 | 11-29 | A | S8 | strip | seven smaller behaviours |
| HM-1 | 11-02 | R | S4.5 | strip | compare distance 2 → 16 ticks |
| HM-2 | 11-02 | A | S4.5 | strip | SPIM list registers mis-addressed |
| HM-3 | 11-06 | P | S7.2 | strip | two address guards too wide |
| HM-4 | 10-29 | R | S3.2 | story (short) | Job wrappers linked into Kernel code |
| HM-5 | 12-03 | A | S8 | strip | stub model's supervisor-call reply |
| HM-6 | 11-30 | S | S9.5 | strip | Lean processor model vs two emulators |
| API-1 | 11-02 | J | S4.5 | strip | non-zero static zero at run time |
| API-2 | 11-23 | U | S8, S12.1 | strip | reclaim and the lent flag |
| API-3 | 12-03 | A | S8 | strip | cells reachable past the lock |
| API-4 | 12-03 | A | S8 | strip | padding; slot borrowed twice |
| API-5 | 12-05 | A | S8 | strip | loop bound naming a variable; overflow |
| GEN-1 | 11-08 | A | S9.1 | strip | cyclic wait passed every Protocol theorem |
| GEN-2 | 11-08 | J | S9.1 | strip | role states in reverse order |
| GEN-3 | 11-29 | A | S9.1 | strip | six wrong accepts |
| CC-1 | 10-23 | J | S3.1, S11.1 | strip | first step checked no binary |
| CC-2 | 11-13 | P | S7.2 | strip | crashes on a malformed model |
| CC-3 | 11-16 | X | S9.2 | strip | recomputations disagreed with the Generator |
| CC-4 | 11-29 | A | S9.2 | strip | things no tool read |
| LK-1 | 10-23 | J | S3.1 | strip | direct recursion never reported |
| LK-2 | 10-23 | R | S3.1, S9.2 | strip | indirect-call rule rested on coincidence |
| LK-3 | 11-02 | R | S4.5 | strip | Kernel stack room miscounted |
| LK-4 | 11-26 | P | S7.2 | story (short) | decoder misread stack instructions (3,224 → 15,864) |
| LK-5 | 11-27 | P | S7.2 | strip | jump tables decoded as code |
| LK-6 | 11-26 | X | S9.2 | strip | four smaller |
| AN-1 | 11-14 | P | S7.2 | strip | no term for lower Tasks' timer work |
| AN-2 | 12-01 | P | S9.3 | strip | three entry kinds cost nothing |
| AN-3 | 11-21 | A | S9.3 | strip | wrong accepts and inputs |
| AN-4 | 10-26 | A | S9.3 | strip | UPPAAL export never checked |
| PC-1 | 11-08 | S | S9.4 | story | search found 437 disagreements |
| PC-2 | 11-09 | A | S9.4 | strip | four smaller |
| LT-1 | 11-22 | A | S9.2 | strip | code the lint did not read |
| LT-2 | 12-05 | A | S9.2, S11.3 | strip | conformance runner accepted cases without evidence |
| PF-1 | 11-13 | A | S6 | strip | mutants "killed" by a resource limit |
| PF-2 | 11-13 | A | S6 | strip | facts stated as proven, held by inspection |
| PF-3 | 11-08 | S | S10 | strip | specification stricter than the checker |
| PF-4 | 11-19 | P | S10 | strip | precondition no discarding configuration met |
| PF-5 | 11-20 | P | S10 | strip | "every accessor returns" false |
| PF-6 | 12-02 | P | S10 | strip | table condition false of every configuration |
| PF-7 | 11-29 | P | S10 | strip | "taken" false in the entry window |
| PF-8 | 12-04 | P | S10.1 | story | hypotheses no execution satisfies |
| PF-9 | 12-03 | A | S10.1 | strip | hypothesis structures with no witness |
| PF-10 | 11-13 | X | S10.2 | strip | smaller statements |
| VJ-1 | 12-03 | A | S11.1 | strip | a step that did not run stored as a pass |
| VJ-2 | 12-03 | A | S11.1 | strip | assumption gate too wide (69) |
| VJ-3 | 11-15 | P | S11.1–11.2 | story (pause) | `sorry` counted by the wrong spelling |
| VJ-4 | 11-15 | J | S11.3 | strip | 7.2 GB per mutant |
| VJ-5 | 12-03 | A | S11.1 | strip | mutant judge counted any failure |
| VJ-6 | 11-08 | J | S11.3 | strip | smaller defects of the job |
| VJ-7 | 10-24 | J | S11.3 | strip | harness and model-test defects |
| RG-1 | 11-01 | R | S4.1 | strip | probe chosen by position |
| RG-2 | 11-01 | R | S4.1 | strip | reset on probe detach |
| RG-3 | 11-05 | R | S5.1 | strip | "never froze" from the last 512 events |
| RG-4 | 11-05 | R | S5.1 | strip | injected Overrun never fired |
| RG-5 | 11-02 | R | S4.5 | strip | five build-variant defects |
| RG-6 | 11-21 | R | S11.4 | strip | late Job before the first wrap |
| RG-7 | 11-16 | R | S11.4 | strip | painting a running core |
| RG-8 | 11-16 | R | S11.4 | strip | trace step read stale entries |
| RG-9 | 12-05 | R | S11.4 | strip | scripts read renamed cells |
| RG-10 | 12-04 | R | S11.4 | story (short) | loop alignment moved the cycle test |
| RG-11 | 12-03 | A | S11.4 | strip | judges that accepted too much |
| RG-12 | 12-03 | R | S11.4 | strip | instrumentation defects |
| RG-13 | 12-06 | R | S11.4 | strip | measurements misread |
| PM-1 | 11-22 | R | S12.2 | strip | arming scheme: five corrections |
| PM-2 | stage E2 | S | S12.2 | strip | atrial Pace not armed (generated test) |
| PM-3 | 11-24 | R | S12.2 | story | restart paced again 21 ms later |
| PM-4 | 11-25 | R | S12.2 | strip | atrial noise tracked |
| PM-5 | 11-25 | R | S12.2 | strip | one cycle paced into the tachycardia |
| PM-6 | 11-25 | R | S12.2 | strip | interval recorded as zero |
| PM-7 | 11-25 | A | S12.2 | strip | data supplied at ERT and ERP |
| PM-8 | 12-03 | A | S12.2 | strip | forced pulse never reported |
| PM-9 | 12-03 | A | S12.2 | strip | magnet during Fallback |
| PM-10 | 12-04 | P | S12.2 | story | late ventricular report: atrium unpaced |
| PM-11 | 12-04 | S | S12.2 | story | change of state at an accounted Pace |
| PM-12 | 11-22 | J | S12.3 | strip | stack too small, twice |
| PM-13 | 11-22 | J | S12.3 | strip | code region outgrown three times |
| PM-14 | 11-25 | J | S12.3 | strip | judge left not compiling |
| PM-15 | 11-22 | A | S12.3 | strip | therapy crate not linted |
| PM-16 | 11-27 | J | S12.3 | strip | QEMU check expected the wrong marker |
| PM-17 | 11-25 | J | S12.3 | strip | proof at the solvers' limit |
| PM-18 | 11-24 | R | S12.3 | strip | Budget of 350 µs restarted therapy |
| PM-19 | 11-22 | R | S12.3 | strip | measurements disturbed by the probe |
| PM-20 | 11-25 | R | S12.3 | strip | injected miss depended on pulse timing |
| PM-21 | 12-06 | R | S12.3 | strip | capture began before flashing ended |
| Open 1–11 | — | — | S13 | list | still open |

Draft totals: R 38 · A 38 · P 18 · J 13 · S 5 · U 1 · X 3 = 116.
