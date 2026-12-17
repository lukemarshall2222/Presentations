# The Interrupt Controller Schedules *(working title)*
### Real-time scheduling with no kernel: the Stack Resource Policy, the interrupt controller's own start rule, the mapping that joins them, locks that cost one register write, and what async and await add

*An outline for the first video on RTIC (Real-Time Interrupt-driven Concurrency, v2), from `material/RTIC-docs.pdf` pages 1–7: "Is RTIC an RTOS?", "The past, current and future" (Stack Resource Policy, SRP analysis, the hardware-accelerated scheduler, the mapping, the future with async/await) and "RTIC the model". Bracketed headings name the source's parts, for the builder only. Every number on screen is either a figure the source states or a value computed by `check/check.py` (18,173 checks, all passing); the timelines and the three-task nesting example are defined there.*

A rendered video (Remotion) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.
- **It is standalone.** It never says "the book", "the guide", "the documentation", "this chapter", "section", "page" or "figure", and never refers to another video. RTIC is introduced from nothing, and every term is defined where it first appears.
- **RTIC is always spoken "R-T-I-C"** (the user's standing request). The narration below is already written in spoken form; Appendix B lists every spoken form.
- **The scope is the model, not the syntax.** No `#[app]`, no `spawn`, no attribute or code from an application appears. The closing line looks ahead only to what this video has shown: a declaration of tasks and resources that the compiler can see whole.
- **Priorities on the logical scale.** Higher number = more important, as the source writes them throughout. The hardware's inverted numbering (on Cortex-M, smaller numbers are more urgent) is not shown; Appendix A.2 explains.
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause beats** (S2.4, S4.3, S5.2), each with the 4-second countdown ring.
- **One animation per slide, written under its beat (`*Animation, slide Sx-y*`), and no device twice.** The rules:
  - Each animation shows what the narration is on. One moving idea per slide, moving only while the narration is on it.
  - During each countdown only the question, its diagram and the ring show; nothing moves or hints at the answer.
  - Scenarios that are not in the source (task C and D in the pauses, the tick timeline, the three-task nesting example, the async task with three awaits) are tagged *illustration* the first time they appear; their values come from `check/check.py`.
  - **The world is an instrument-maker's bench,** used lightly: brass, glass and engraved scales under a warm bench light. It frames the mechanism; it never becomes a story. Sections S3 and S6–S8 lean on plain diagrams.
  - **Recurring elements** (the only devices that appear on more than one slide):
    - **R1, the ceiling thermometer:** a tall max–min thermometer on the right of the bench, its scale engraved 0–5, its red spirit column showing the system ceiling `Π`. Introduced in S4.1; used in S4.2, S4.3, S4.6, S5.1, S5.2 and S8.3. A small steel index inside the tube (the instrument's own "remember the last level" marker) appears in S4.6 only.
    - **R2, task chips:** rounded brass-edged chips lettered A, B, C, D, each with its priority numeral riveted on (A teal, B coral, C violet, D green). They stand at the height of their priority whenever they sit beside R1.
    - **R3, the resource badge:** R (and in S5, R1 and R2) as slate-blue enamel badges with their ceiling engraved under the letter.
    - **R4, the countdown ring** for the three pauses.
  - **Heavy effects, each used once and for one meaning:**
    - `lightning`: the hardware event that starts a task with no kernel involved (S0-1);
    - `starburst`: the moment the policy's rule and the hardware's rule coincide (S3-3);
    - `scanlines`: the interrupt controller's register snapshot, read off a monitor (S4-5);
    - `venetianBlinds`: switching interrupts off at their sources on cores without the register (S4-7);
    - `longShadows`: a critical section's bounded shadow over the task it delays (S5-3);
    - `linearProgressiveBlur`: which thread uses which resource, unreadable at compile time (S6-1);
    - `evolve`: an async task revealed one section at a time, between its awaits (S7-2).

    All seven come from the least-used end of the ledger (11–12 uses each) and none repeats a set from the Verified Rust, Purpose-Built or IronOxide videos, the nearest neighbours on this subject.
  - **First choices that collided with earlier outlines and were replaced** (grepped across all outlines in `products/`):
    - **the device family itself.** A theatre (prompt desk, cue lights, fly loft) was the first choice, but *Model-Checked Rust* Part 5 already builds a theatre (prompt book, cue lamps, curtain, counterweight, proscenium, understudies), and *Fewer Dimensions* Part 2 a toy theatre with a batten. Air-traffic control (*Model-Checked Rust* Part 1: holding pattern, flight strips, radar, hangar), railway signalling (*Every Time Round*, *Why3* parts: signal box, single-line token) and a canal or reservoir with stop planks (*Common Ground* Part 2) were also taken. The instrument bench is unused.
    - a go/no-go gauge for the requirements (*Pause and Encode*, *Model-Checked Rust* Part 3), now a four-legged lab stool;
    - a push-rod linkage for the mapping (*Start, Stop, Reset*), then a decal transfer (*Why3* Part 13), now valve sockets;
    - a chart recorder, piano roll, ticker tape or filmstrip for the timeline (all used), now a chronophotograph;
    - a telescope collapsing for nested locks (used eight times), now washers on a peg;
    - a bell jar, a certificate, a concertina fold and a core sample (all used): dropped.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 13 min: 9 sections, 30 beats, about 9,900 characters of narration (≈ 12.2 min at 13.5 characters a second), plus three 4 s pauses and 0.6 s gaps (≈ 12.8 min in all). |
| **Assumed audience** | Someone who programs, has heard of interrupts and of "tasks" or threads, and knows Rust exists. No real-time scheduling theory, no Arm architecture, no async internals. |
| **Thesis** | Scheduling usually needs a kernel. RTIC needs none, because one well-studied policy (the Stack Resource Policy) and the start rule the interrupt controller already follows are the same rule. Map each task to an interrupt and the system ceiling to one register, and the hardware schedules the tasks, a lock costs a register write, and the policy's guarantees (no deadlocks, no data races, one shared stack, bounded waiting) come for free. That only works because every task and resource is declared up front, which a threaded RTOS can't offer. Rust's async and await then relax the one awkward requirement, running to completion, without breaking the rest. |
| **One-line answer** | The interrupt controller is the scheduler; the compiler works out the rest. |

**Terminology.** Each term is said once, where it first appears, with its definition on screen:
- **Task**, **priority** (static), **preempt**, **run to completion**.
- **Resource**, **lock** / **critical section**, **data race**, **deadlock**.
- **Stack Resource Policy (SRP)**, **ceiling** `π(r)`, **system ceiling** `Π`.
- **Interrupt controller** (NVIC on Cortex-M, CLIC on RISC-V), **interrupt vector**, **pending**, **enabled**, **BASEPRI** (the base-priority register).
- **Priority inversion**.
- **async / await**, **future**, **executor**.
- **init**, **idle**, **hardware task**, **software task**, **local** and **shared** resources.

### Notation on screen
- `π(R)` for a resource's ceiling, `Π` for the system ceiling, in a serif math face, each labelled in words the first time (*π(R): the highest priority of any task that uses R*; *Π: the highest ceiling among resources held now*).
- Rules as numbered two-line cards, the hardware's in copper type, the policy's in brass type, matching clause for clause.
- Pseudo-code for the lock exactly as the source gives it: `old_ceiling = Π`, `Π = π(r)`, *execute code within critical section*, `Π = old_ceiling`.
- Times in the illustrated timeline are in **ticks**, a unit with no stated length.
- Never more than about four lines of text beside a diagram.

### Palette
- Bench: deep blue-black `#0e1418`, with a warm pool of light (`#f3d9a4` at 8% opacity) centred on whatever the narration is on.
- Brass `#c8a24a` for the policy (rule card, ceilings engraved on badges); copper `#b87333` for the hardware (vector table, sockets, register).
- Thermometer spirit: red `#d9534f`; glass `#cfe3ea` at 25%.
- Task chips: A teal `#3fb6a8`, B coral `#f08a5d`, C violet `#a78bfa`, D green `#8bd17c`. Resource badges slate blue `#6a8fd8`.
- Text off-white `#ecebe6`; muted labels `#8e9aa3`; red only for "blocked" and "rejected".

### The scenarios (from `check/check.py`)
- **The running example** (the source's): A at priority 2 and B at priority 4 both use R, so `π(R) = max(2, 4) = 4`.
- **The timeline** (*illustration*, ticks): A requested and starts at 1; A locks R at 2 (`Π` 0 → 4); B requested at 3, blocked (4 is not above 4); A unlocks at 5 (`Π` → 0) and B starts at once, preempting A; B locks and unlocks R itself (`Π` 4 → 0 at 6) and completes at 6; A resumes and completes at 7. B waited **2 ticks**, inside A's **3-tick** critical section.
- **The snapshot** (the source's table): vector 0 = A, priority 2, enabled, pending; vector 1 = B, priority 4, enabled, not pending. With BASEPRI at 0 the hardware starts A.
- **Nesting** (*illustration*): A = 1, B = 3, C = 5; R1 used by A and B (`π = 3`), R2 used by A and C (`π = 5`). A locks R1 then R2, releases R2 then R1: `Π` goes **0, 3, 5, 3, 0**. At `Π = 3` only C may start; at `Π = 5`, neither.
- **Start safety:** in every small system tried (three tasks, priorities 1–4, two resources with every usage pattern, every set of held resources: **15,702 cases**), a task allowed to start never uses a held resource.
- **The two rules agree** in all **1,240** cases tried (one to three tasks, distinct priorities, every request set, `Π` from 0 to 4).
- **400 random systems** simulated: every task completes, no lock ever finds its resource held, locks are always released last-in, first-out.
- **The async task** (*illustration*): three awaits, so four sections.

### Pause beats (4 s countdown ring each)
1. **S2.4:** *Task C, at priority 3, also uses R. What is R's ceiling now?* Still 4: the ceiling is set by the highest user.
2. **S4.3:** *While A holds R, task D at priority 5 is requested. D uses no resources. Does it start?* Yes: 5 is above the system ceiling of 4, and above A.
3. **S5.2:** *A holds only R1, so the system ceiling is 3. B (priority 3) and C (priority 5) are both requested. Which runs?* C. B waits until A releases R1.

---

## S0. Cold open (~0.8 min) *[Preface; "Is RTIC an RTOS?"]*

**S0.1: No kernel**
- Most real-time operating systems include a kernel: software that keeps deciding which task runs next. R-T-I-C has no such kernel. The decision is made by hardware that's already on the chip: the interrupt controller.
- *On screen:* a microcontroller; its interrupt controller; a dashed outline labelled *kernel?* that stays empty.

*Animation, slide S0-1*
- **A strike with nobody in between.** A microcontroller sits at the centre of the bench, drawn as a clean package outline with one external pin on its left edge labelled *event*. Inside it, a copper block labelled *interrupt controller*; beside that block, a dashed grey box labelled *kernel?*, empty.
- On "decides which task runs next", the dashed box pulses once, faintly, as if expecting to be used.
- On "R-T-I-C has no such kernel", **`lightning`** (strike type, one short bolt of about 16 frames, Fx box covering the whole package) runs from the pin straight into the copper block. The block lights, and a teal task bar slides out of it and starts filling left to right. The dashed box never lights, and fades out as the bar runs.
- End state: the chip, the lit controller, a task running; no kernel box.

**S0.2: Three things to join**
- To see why that works, and why it's safe, we need three things: a scheduling policy with strong guarantees, the hardware's own rule for starting interrupts, and a mapping from one to the other. After that: what Rust's async and await add, and the model a whole application is built from.
- *On screen:* *a policy*, *the hardware's rule*, *a mapping*; then *async*, *the model*.

*Animation, slide S0-2*
- The chip shrinks to the lower right. **Two brass binding posts** stand on the bench, like the terminals of an old instrument: the left engraved *policy*, the right *hardware*.
- On "a mapping from one to the other", a copper wire is wound round the left post, drawn across the bench and wound round the right one; the wire is labelled *mapping*. A tiny needle on a galvanometer face between them flicks to the right: connected.
- On "async and await" and "the model", two smaller engraved tags slide in below the wire, in that order.
- End state: two posts, one wire, two tags.

## S1. Kernel or no kernel (~1.2 min) *["Is RTIC an RTOS?"; "RTIC – The Past, current and Future"]*

**S1.1: RTOS or framework?**
- Is R-T-I-C a real-time operating system? Its developers call it a hardware-accelerated one: the scheduling is done by the interrupt controller, the N-V-I-C on Cortex M chips or the C-L-I-C on RISC five, not by a software kernel. Others call it a concurrency framework, because there is no kernel at all, and the drivers come from separate hardware abstraction layers. Both descriptions point at the same fact.
- *On screen:* *hardware-accelerated RTOS* / *concurrency framework*; NVIC (Cortex-M), CLIC (RISC-V); *drivers: separate HAL crates*.

*Animation, slide S1-1*
- **A field-guide key.** A naturalist's dichotomous key is drawn on a cream card: one question per fork, as in a guide to identifying plants.
- First fork, on "Is R-T-I-C a real-time operating system?": *Does something schedule tasks by priority?* The path goes *yes*.
- On "Its developers call it": the next fork, *Is the scheduler software?*, goes *no: the interrupt controller (NVIC on Cortex-M, CLIC on RISC-V)*, ending at a leaf labelled *hardware-accelerated RTOS*.
- On "Others call it": a second path is traced in a different ink from the same fork: *Is there a kernel? no. Where do drivers come from? separate HALs*, ending at a leaf labelled *concurrency framework*.
- On "Both descriptions point at the same fact", the two leaves slide together and their shared stem lights: *no software kernel; the hardware schedules*.
- End state: the key with both leaves joined on one stem.

**S1.2: Where the ideas come from**
- The ideas come from real-time systems research at Luleå University of Technology in Sweden: the concurrency model of a language called Timber, a scheduler built on the Stack Resource Policy, the R-T-F-M core language, and an abstract timer design. The policy is the heart of it.
- *On screen:* *Luleå University of Technology*; *Timber*, *RTFM-SRP scheduler*, *RTFM-core*, *abstract timer*.

*Animation, slide S1-2*
- **A stack of lenses.** A brass microscope objective is shown in cut-away: four glass lens elements in a tube. As each influence is named, its lens drops into the tube from above and seats with a click: *Timber*, *RTFM-SRP scheduler*, *RTFM-core*, *abstract timer*. The tube's barrel is engraved *Luleå University of Technology*.
- On "The policy is the heart of it", a beam of light enters the top, passes through all four, and focuses on a point below; the second lens (*RTFM-SRP*) glows brass, and the focus point is labelled *RTIC*.
- End state: the objective, the SRP lens lit, the focused point.

## S2. The Stack Resource Policy (~2.1 min) *[Stack Resource Policy based scheduling; SRP analysis]*

**S2.1: Six properties at once**
- The Stack Resource Policy is a way to schedule tasks that share resources on a single core. It gives six properties at once. Scheduling is preemptive, yet free of deadlocks and data races. It's efficient with resources. All tasks run on one shared stack. Each task runs to completion, and its access to shared resources never waits. A high-priority task can be held up by a lower one, but only for one named critical section. And the whole thing is simple enough to analyse before it runs, for response times and schedulability.
- *On screen:* the six properties as short labels.

*Animation, slide S2-1*
- **A case of calibration weights.** A wooden case with a fitted velvet tray opens on the bench: six brass weights in six recesses, each a different size, none yet engraved.
- On each property, one weight lifts out on a short arc and stands on the bench, and its engraving writes on as the narrator says it: *preemptive, no deadlocks, no races*; *resource-efficient*; *one shared stack*; *run to completion, wait-free access*; *inversion: one critical section at most*; *analysable before it runs*.
- End state: six engraved weights in a row in front of the open, empty case. (The case returns in S8.2.)

**S2.2: Four requirements**
- In return, it asks four things of the system. Each task has a fixed, static priority. Tasks run on a single core. Every task runs to completion. And resources are claimed and released last in, first out: the last one locked is the first one released.
- *On screen:* *static priorities*, *single core*, *run to completion*, *last in, first out*.

*Animation, slide S2-2*
- **A four-legged lab stool.** A round brass seat engraved *SRP* hovers above the bench. On each requirement, one leg screws up into the seat from below, its label running down the leg: *static priority*, *single core*, *run to completion*, *last in, first out*.
- On the fourth leg the stool drops the last centimetre onto the bench and stands.
- A brief demonstration on "last one locked is the first one released": a small loop of string ties the first leg to the fourth, showing the order; nothing else moves.
- End state: the stool standing on four labelled legs.

**S2.3: A ceiling for every resource**
- The policy needs to know, before the program runs, every task's priority and which resources it uses. From that, it gives each resource a static ceiling: the highest priority of any task that uses it. Task A, at priority two, and task B, at priority four, both use resource R. So R's ceiling is the larger of two and four: four.
- *On screen:* `π(R) = max(p(A), p(B)) = max(2, 4) = 4`; the source's graph: A (2) — R — B (4) *[builder: after the p. 3 diagram]*.

*Animation, slide S2-3*
- **A clamp stand.** A laboratory retort stand rises from the bench, its rod engraved 0–5 like a ruler. Chip A (2) clips on at height 2 and chip B (4) at height 4, both on the left of the rod; thin threads run from each chip to the R badge, which hangs on a sliding boss clamp.
- On "the highest priority of any task that uses it", the boss clamp slides up the rod, carrying R, until it touches the highest thread's height and locks with a turn of its thumbscrew at **4**.
- On "the larger of two and four: four", the formula writes itself beside the stand, and the badge's engraving fills in: *π = 4*.
- End state: the stand, A at 2, B at 4, R clamped at 4, the formula.

**S2.4: A third user (pause beat)**
- Before the answer: add a task C, at priority three, that also uses R. What is R's ceiling now?
- *[4 s countdown]*
- Still four. A ceiling is set by the highest-priority user, and C is below B.
- *On screen:* the question card; then *π(R) = max(2, 4, 3) = 4*.

*Animation, slide S2-4*
- **Question:** the stand from S2-3 stays still; chip C (3, *illustration*) waits beside it unattached; the question card and the ring. Nothing moves during the countdown.
- **Answer:** C clips on at height 3, its thread runs to R, and the boss clamp gives one small tug upward and does not move. The formula gains a third term, and the *4* stays.
- End state: three chips on the stand, R still at 4.

## S3. Two rules for starting (~1.7 min) *[RTIC the hardware accelerated real-time scheduler]*

**S3.1: What an interrupt vector holds**
- Now the hardware. On an Arm Cortex M chip, each entry in the interrupt vector table holds four things: the function to run, a static priority, an enabled bit, and a pending bit. An interrupt is pending when it has been requested and hasn't run yet.
- *On screen:* `v[i].fn`, `v[i].priority`, `v[i].enabled`, `v[i].pending`, each with a word: *what to run*, *how important*, *allowed?*, *requested?*

*Animation, slide S3-1*
- **A magic lantern.** A brass magic lantern on the bench projects onto a pale screen behind it. The screen shows an empty table row headed `v[i]`.
- On each field, a glass lantern slide is pushed into the slot; its field appears projected in the row, slightly soft-edged and warm: `fn`, then `priority`, `enabled`, `pending`, each with its word underneath.
- On "requested and hasn't run yet", the *pending* cell flickers on and off once, like a slide being changed.
- End state: the projected four-field row, copper type, words beneath.

**S3.2: The hardware's rule**
- The interrupt controller runs interrupt i when two things hold. First: it's pending, it's enabled, and its priority is higher than the base-priority register, if that register is in use. Second: among all the interrupts that pass the first test, it has the highest priority. The first condition is a filter, and that filter is what lets R-T-I-C decide which tasks may start.
- *On screen:* the hardware's rule card, copper: *1. pending ∧ enabled ∧ priority > BASEPRI*; *2. highest priority among those*.

*Animation, slide S3-2*
- **A sorting board.** A tilted wooden board with pins, like a bagatelle board, has three gates across it labelled *pending?*, *enabled?*, *priority > BASEPRI?*, and a tray at the bottom. Five copper balls, each stamped with an interrupt's priority (1, 2, 3, 4, 5), roll in from the top, staggered.
- On "it's pending": the ball stamped 1 isn't pending, so it is turned aside at the first gate into a side gutter.
- On "it's enabled": the ball stamped 5 is disabled, so it is turned aside at the second gate.
- On "higher than the base-priority register": a brass bar across the third gate is set at 2, and the ball stamped 2 bounces off it.
- On "the highest priority": balls 3 and 4 land in the tray, and the 4 rises out of it on a small spring and lights.
- The rule card writes itself beside the board as each gate acts.
- End state: board, gutters, ball 4 lit, the rule card.

**S3.3: The policy's rule, side by side**
- Here is the policy's rule. A task runs when it has been requested and its priority is higher than the current system ceiling, and it has the highest priority of all such tasks. Lay the two rules side by side, and they line up, clause for clause. That's no coincidence: the hardware was designed with real-time scheduling in mind.
- *On screen:* the policy's rule card, brass: *1. requested ∧ priority > Π*; *2. highest priority among those*; *pending ↔ requested*, *BASEPRI ↔ Π*.

*Animation, slide S3-3*
- **An overhead projector.** The hardware's rule, printed on a clear acetate in copper ink, lies on the glass of an overhead projector; the policy's rule, in brass ink on a second acetate, is brought down over it at a slight angle.
- On "they line up, clause for clause", the second acetate rotates into register: *requested* lands on *pending*, *Π* on *BASEPRI*, and line 2 on line 2. The overlapping words darken where the inks combine.
- On "no coincidence", **`starburst`** (about 24 rays in brass and dark, smoothness 0.6, origin at the acetates' centre, on its own layer behind the projected light and masked to a soft circle) blooms once behind the aligned sheets and fades over about a second.
- The word *enabled*, which has no partner on the policy's sheet, stays copper alone; a small note: *the extra filter R-T-I-C can use*.
- End state: the aligned acetates; the two pairings labelled.

## S4. The mapping (~3.5 min) *[RTIC the hardware accelerated real-time scheduler: system ceiling, Example, Mapping, the NVIC example, claim]*

**S4.1: The system ceiling**
- The policy's rule needs one more number: the system ceiling. It's the highest ceiling among the resources held right now, so it rises and falls as the program runs. On an idle system, with nothing held, it's zero.
- *On screen:* `Π = max { π(r) : r held now }`; *nothing held: Π = 0*.

*Animation, slide S4-1*
- **R1 arrives.** The ceiling thermometer stands up on the right of the bench, glass catching the bench light: a tall max–min thermometer with its scale engraved 0–5 and *Π* on its cap. The red spirit column sits at **0**.
- On "rises and falls as the program runs", a faint ghost column rises to 4 and drops back to 0 (dashed outline only, so the real reading never leaves 0).
- On "with nothing held, it's zero", the definition writes itself beside the tube.
- End state: R1 at 0, the definition.

**S4.2: The example, run**
- Run the example. The system is idle, and A is requested. Its priority, two, is above zero, so it starts at once. A locks R, and the system ceiling jumps to R's ceiling: four. Now B is requested. B's priority is four, and four is not higher than four, so B can't start; it waits, pending. When A releases R, the ceiling falls back to zero, and B starts immediately, preempting A. B uses R itself, finishes, and A carries on where it left off.
- *On screen:* the timeline (*illustration*, ticks 1–7, from `check.py`): *1 A starts*, *2 A locks R: Π = 4*, *3 B requested: blocked*, *5 A releases R: Π = 0, B starts*, *6 B finishes*, *7 A finishes*.

*Animation, slide S4-2*
- **A chronophotograph.** The scene is recorded like a Marey study of motion: one long photographic plate, in sepia, on which each moment is exposed in turn at a new position left to right, so the whole run ends up on one image. Each exposure shows chips A and B and R1 at that instant; earlier exposures stay on the plate, fainter.
- Exposure 1 (on "A is requested"): A's chip stands above the spirit, lit; *t = 1*.
- Exposure 2 (on "A locks R"): R's badge clips onto A, and R1's column shoots to **4**.
- Exposure 3 (on "B is requested"): B's chip rises to height 4 and stops flush with the top of the column; a red hairline between them reads *4 > 4? no*. B stays dim.
- Exposure 4 (on "releases R"): the column drops to **0**, and B lights and stands in front of A, A dimmed behind it.
- Exposures 5 and 6 (on "finishes" and "carries on"): B fades; A relights, then fades. *t = 6*, *t = 7*.
- End state: the full plate, seven moments in a row, the timeline labels under them.

**S4.3: A task that touches nothing (pause beat)**
- While A holds R, a task D, at priority five, is requested. D uses no resources. Does it start?
- *[4 s countdown]*
- Yes. Five is higher than the ceiling of four, and higher than A's two. D runs straight away: nothing it could touch is held.
- *On screen:* the question card; R1 at 4; chip D at 5 (*illustration*).

*Animation, slide S4-3*
- **Question:** R1 reads 4; A stands at 2 wearing R's badge; D (green, 5) waits beside the scale. The ring. Nothing moves.
- **Answer:** D's chip rises along the scale to 5, clears the top of the spirit with a visible gap, and lights; A dims behind it. *5 > 4* writes in brass next to the gap.
- End state: D lit above the column.

**S4.4: Tasks into sockets**
- The mapping to hardware is direct. Each task becomes an interrupt vector: its function goes in the vector's function slot, and its priority becomes the vector's priority. The system ceiling becomes the base-priority register. Raise that register, and every task at or below it is held back by the hardware itself. Which vectors to use is up to the programmer.
- *On screen:* `v[i].fn = t`, `v[i].priority = p(t)`; *Π → BASEPRI*; *the choice of vectors: the programmer's*.

*Animation, slide S4-4*
- **Valve sockets.** A copper chassis lies on the bench with a row of ceramic valve sockets numbered 0, 1, 2, 3 (the interrupt vectors). Each task chip turns into a small glass valve with its letter on the envelope and its priority on the base.
- On "its function goes in the vector's function slot": valve A lowers into socket 0 and seats with a twist; on "its priority becomes the vector's priority", the socket's engraved label fills in *priority 2*. Valve B seats in socket 1 (*priority 4*). The filaments warm to a faint orange.
- On "The system ceiling becomes the base-priority register": a single copper trace draws from R1's cap down to a small register block on the chassis labelled *BASEPRI*, which shows R1's reading (0).
- On "Raise that register": R1 rises to 4 for a moment (ghost), *BASEPRI* reads 4, and both valves' filaments dim; it settles back to 0 and they glow again.
- End state: two valves in sockets 0 and 1, the trace, *BASEPRI 0*.

**S4.5: A snapshot of the controller**
- Here's the controller just after A has been made pending. Row zero is A: priority two, enabled, pending. Row one is B: priority four, enabled, not pending. The base-priority register is at zero, so the hardware starts A.
- *On screen:* the source's table: *Index 0: A, 2, true, true*; *Index 1: B, 4, true, false*; *BASEPRI 0 → runs A*.

*Animation, slide S4-5*
- **A register monitor.** The chassis tilts away and a small green-phosphor monitor on an arm swings in front of it, showing the controller's table as a register dump, **`scanlines`** (amount about 0.3, spacing 3, offset scrolling slowly) across the screen for its whole time on screen.
- The rows type out character by character as they're read: index, fn, priority, enabled, pending.
- On "so the hardware starts A", a cursor block jumps to row 0 and the row inverts (dark text on green); a small line below types *BASEPRI = 0 → A*.
- End state: the monitor with row 0 inverted.

**S4.6: A lock is one register write**
- A lock is a named critical section. Save the old system ceiling; set the ceiling to the resource's ceiling; run the code; put the old ceiling back. With the base-priority register, that costs two machine instructions on the way in and one on the way out.
- *On screen:* `old_ceiling = Π`, `Π = π(r)`, *execute code within critical section*, `Π = old_ceiling`; *enter: 2 instructions*, *exit: 1*.

*Animation, slide S4-6*
- **The steel index.** Close-up on R1's tube. Inside it, above the spirit, a small steel index (the dark sliver a max–min thermometer uses to remember a reading) rests on the column at **0**.
- On "Save the old system ceiling": the index is held where it is by a small magnet drawn against the glass, *old = 0*.
- On "set the ceiling": the spirit rises to **4** and leaves the index behind at 0.
- On "run the code": a short teal bar runs beside the tube.
- On "put the old ceiling back": the spirit falls until it meets the index at 0, and the magnet lets go.
- On "two machine instructions on the way in and one on the way out": two small engraved ticks appear at the bottom of the rise and one at the bottom of the fall, labelled *in: 2*, *out: 1*.
- End state: R1 at 0, the index resting on it, the four lines of pseudo-code, the tally.

**S4.7: No register, same ceiling; and no cost**
- Some cores have no such register. There, the same ceiling is made by switching off the interrupts it should hold back, at their enable bits. One instruction can cover thirty-two interrupts, so on a Cortex M zero, one is enough. Either way, the ceilings and the masks are worked out when the program is compiled, so locking costs nothing extra at run time.
- *On screen:* *no BASEPRI: clear the enable bits instead*; *one instruction: up to 32 interrupts*; *Cortex-M0 / M0+: one*; *ceilings and masks: computed at compile time*.

*Animation, slide S4-7*
- **Blinds over the pilot lamps.** A grid of 32 small jewelled pilot lamps, four rows of eight, each a numbered interrupt source, glows on a copper panel, with one wide engraved bar above them labelled *one 32-bit mask*.
- On "switching off the interrupts it should hold back", **`venetianBlinds`** (horizontal slats, about 16, progress 0 → 1 over about 0.8 s) closes over exactly the lamps that would be held back (those at or below the ceiling); the others stay lit.
- On "one instruction can cover thirty-two", the engraved bar flashes once across all 32 lamps at the same moment.
- On "worked out when the program is compiled", the mask's bit pattern appears in small engraved digits on the bar, already filled in, with the caption *computed at compile time*. The blinds reopen.
- End state: the panel, the engraved mask, the caption.

## S5. What the policy guarantees (~3.0 min) *[Stack Resource Policy properties; claim LIFO; "outstanding properties"]*

**S5.1: Locks that nest**
- Locks can nest, as long as they're released in reverse order. Take three tasks: A at one, B at three, C at five. R one is used by A and B, so its ceiling is three. R two is used by A and C, so its ceiling is five. A locks R one: the ceiling goes to three. Then R two: five. Releasing R two puts back three, and releasing R one puts back zero. Each lock only has to remember the level it found.
- *On screen:* A = 1, B = 3, C = 5 (*illustration*); `π(R1) = 3`, `π(R2) = 5`; the sequence *Π: 0 → 3 → 5 → 3 → 0*.

*Animation, slide S5-1*
- **Washers on a peg.** Beside R1, a short brass peg stands on the bench. Each lock drops a brass washer onto the peg, stamped with the level it found; each release lifts the top washer off.
- On "A locks R one": a washer stamped *0* drops on; R1 rises to **3**.
- On "Then R two": a washer stamped *3* drops on top of it; R1 rises to **5**.
- On "Releasing R two puts back three": the top washer lifts, turns face-up to show *3*, and R1 falls to **3**.
- On "releasing R one puts back zero": the last washer lifts, shows *0*, and R1 falls to **0**.
- On "only has to remember the level it found", the empty peg glints: the washers can only come off in the reverse of the order they went on.
- End state: empty peg, R1 at 0, the sequence under it.

**S5.2: Which one runs? (pause beat)**
- A holds only R one, so the system ceiling is three. B, at three, and C, at five, are both requested. Which one runs?
- *[4 s countdown]*
- C. Five is above three; B's three is not. B waits until A releases R one.
- *On screen:* the question card; R1 at 3; chips B and C.

*Animation, slide S5-2*
- **Question:** R1 reads 3; A stands at 1 with R1's badge; B (3) and C (5) wait on the left of the scale. The ring. Nothing moves.
- **Answer:** C rises to 5 and lights above the column; B rises to 3 and stops level with the top of the spirit, dim, a small red *3 > 3? no* beside it.
- End state: C lit, B waiting at the column's top.

**S5.3: Priority inversion, with a limit**
- When B waits behind A, a lower-priority task is delaying a higher one. That's called priority inversion, and here it has a limit. In the run we watched, B was requested at tick three and started at tick five: it waited two ticks, inside A's three-tick critical section. A task can be held up by at most one critical section of a lower task, never by a chain of them.
- *On screen:* *priority inversion*; B waited **2** ticks; A's critical section **3** ticks; *at most one critical section*.

*Animation, slide S5-3*
- **A shadow with a fixed length.** The S4.2 run is redrawn as two horizontal lanes on a pale tracing-paper panel (lighter than the bench, so a shadow can show): A's lane below, B's above, ticks 0–8 along the bottom. A's critical section is a solid slate block from tick 2 to tick 5.
- On "a lower-priority task is delaying a higher one", **`longShadows`** (angle pointing up and slightly right, length growing to exactly the block's height above it, dark slate at about 0.6 opacity) makes the block cast a shadow up into B's lane. B's pending stretch, from 3 to 5, lies inside the shadow.
- On "waited two ticks", a bracket under B's lane reads *2*; on "three-tick critical section", one under the block reads *3*.
- On "never by a chain of them", a second, dimmer block is drawn in A's lane further right, and its shadow does not reach back over B's waiting stretch.
- End state: the lanes, the one shadow, the two brackets.

**S5.4: One shared stack**
- Because every task runs to completion, and can only be interrupted by a higher one, tasks nest. B, started on top of A, always finishes before A carries on. So all of them can share one stack, each new task's frame placed on the last, instead of each task reserving a stack of its own, sized for its worst case.
- *On screen:* *one stack*: idle, A, B frames; the ghost of *one stack per task* with unused space shaded.

*Animation, slide S5-4*
- **Microscope slides in a slide box.** A tall slide box stands on the bench, open at the front. On "tasks nest", a glass slide labelled *idle* slides into the bottom slot, then *A* on top of it, then *B* on top of A, each frame drawn on its slide as a small coloured block.
- On "always finishes before A carries on", B's slide slides out first, then A's.
- On "instead of each task reserving a stack of its own", three separate small boxes appear to the left as a faded ghost, one per task, each mostly empty glass, their unused space hatched; they fade, leaving the one box.
- End state: the single slide box with *idle* in it.

**S5.5: Why nothing ever waits for a lock**
- And here's why no task ever waits for a lock. A task can only start when its priority is above the system ceiling. If any resource it uses were held, that resource's ceiling, and so the system ceiling, would be at least the task's own priority. So by the time it starts, everything it might lock is already free. No task waits inside a lock, so no two can wait on each other: no deadlock. And no two can be inside the same resource at once: no data race.
- *On screen:* the argument in three lines; *no deadlock*, *no data race*; a check tag: *15,702 small systems and held sets tried: 0 exceptions* (from `check.py`).

*Animation, slide S5-5*
- **A three-line argument assembled on the bench.** Three brass rails are laid one above another, each carrying one sentence of the argument on a sliding plate: *starts only if p > Π*; *if one of its resources were held, Π ≥ p*; *so all of its resources are free*. Each plate slides home on its rail as the narrator reaches it, and a small brass pin drops through all three when the last is home.
- On "no deadlock" and "no data race", two engraved labels light under the rails.
- On the last word, a tiny check tag swings in from the lower left on a string: *15,702 cases tried: 0 exceptions*.
- End state: the pinned rails, the two labels, the tag.

## S6. Why threads can't (~0.6 min) *["how come SRP ... not adopted by any other mainstream RTOS?"]*

**S6.1: What a thread hides**
- If it's this simple, why don't other real-time operating systems do it? Because they're built on threads. In a threaded program, which thread touches which resource is spread through code that only decides at run time, and there's no known way to extract it when compiling. Without it, the ceilings can't be computed, and last-in, first-out locking can't be guaranteed. R-T-I-C's tasks and resources are declared up front, so all of it is known.
- *On screen:* *threads: dependencies unknown at compile time*; *→ no ceilings, no LIFO guarantee*; *RTIC: declared up front*.

*Animation, slide S6-1*
- **A listing that goes out of focus.** A threaded program scrolls up the left half of the frame: two thread functions, a mutex table, calls through a function pointer that might take either mutex, a branch on a runtime value deciding which one. Above it, a horizontal arrow runs from *compile time* on the left to *run time* on the right.
- On "spread through code that only decides at run time", **`linearProgressiveBlur`** (start sharp at the left, blur growing to about 24 px at the right, through `HtmlInCanvas`) settles over the listing, so the parts that depend on run time (the pointer call, the branch) are the ones that blur. The lines that could connect threads to mutexes are drawn faintly, and blur out with them.
- On "declared up front", the right half shows a short declared list, *tasks: A (2), B (4)*, *resources: R used by A, B*, perfectly sharp, and its ceiling *π(R) = 4* engraves beside it.
- End state: the blurred listing on the left, the sharp declaration on the right.

## S7. What async and await add (~2.0 min) *["RTIC into the Future"]*

**S7.1: Pausing without a heap**
- Rust also has async and await, built-in support for cooperative multitasking. At each await, a task pauses, and the compiler generates the code that keeps the local variables it will need when it resumes. Collections from Rust's standard library would allocate memory for those saved contexts at run time. On a small real-time system that's slow and risky, since running out of memory stops the program. Static allocation is the better choice.
- *On screen:* *await: pause here*; *saved: the locals that span the await*; *dynamic allocation: slow, can run out*; *static allocation*.

*Animation, slide S7-1*
- **A flower press.** A task's code runs down the left in a narrow card; three local variables (`count`, `buf`, `next`) float beside it as small labelled leaves.
- On "At each await, a task pauses": the card reaches a line marked *await*, and the leaves are laid in a wooden flower press, the press's screw turns down, and they're pressed flat onto a card the exact size of the press.
- On "allocate memory ... at run time", a ghost of a second, growing press drifts in on a heap of loose cards and wobbles, with *out of memory?* in red over it.
- On "Static allocation is the better choice", the ghost fades; the one press slides into a fixed slot in a wooden rack whose size is engraved *fixed when compiled*.
- End state: the pressed card in its fixed slot.

**S7.2: Running to completion, in pieces**
- From the policy's point of view, async lifts the run-to-completion requirement. Each stretch of code between two awaits can be treated as a task of its own, which does run to completion. One rule keeps this sound: the compiler rejects any await while a resource is held, because pausing inside a lock would break the last-in, first-out order.
- *On screen:* a task with three awaits = four sections (*illustration*); *await inside a lock: rejected at compile time*.

*Animation, slide S7-2*
- **One task, revealed a section at a time.** A long teal task bar lies across the frame with three thin await marks cut into it. On "each stretch of code between two awaits", **`evolve`** (direction left, feather about 0.05, progress stepping 0 → 0.25 → 0.5 → 0.75 → 1) reveals the bar one section at a time, each section getting its own small label, *section 1* to *section 4*, and a small engraved end stop at its right end, *runs to completion*.
- On "rejects any await while a resource is held", a slate lock bracket (R's badge) closes around the middle of the bar, and an await mark tries to cut inside it: the cut glows red and a compiler-style note slides up, *await inside a lock: rejected*. The bracket stays whole.
- End state: four labelled sections, the bracket intact, the red note.

**S7.3: Each await is a state**
- What async brings is convenience. A common task sends a sequence of requests and waits for each result. Without async, you'd split it into sub-tasks and keep a state variable to know which step comes next. With async, each await is a state, and the compiler builds the stepping for you. Futures also combine: you can wait for either of two, for all, or for any, which is how timeouts are written.
- *On screen:* a hand-written state machine beside the same steps written with awaits; *either / all / any*; *→ timeouts*.

*Animation, slide S7-3*
- **A match that straightens out.** On the left, the hand-written version: `match state { 0 => …, 1 => …, 2 => … }`, each arm sending a request and setting `state = n + 1`, with small arrows looping from each arm back to the top.
- On "With async, each await is a state", the looping arrows retract, the `match` and `state =` lines dissolve, and the three arm bodies slide into a straight column: `send(a).await;` `send(b).await;` `send(c).await;`. Each former arm number stays beside its line as a faint grey label, *state 0*, *state 1*, *state 2*.
- On "either of two, for all, or for any", two of the awaits are bracketed by a small fork drawn in brass: *either*; then all three: *all*. On "timeouts", one branch of the fork is labelled *timer*.
- End state: the straight column with its ghost state labels and the either-fork.

## S8. The whole model (~1.8 min) *["RTIC the model"]*

**S8.1: Resources and four kinds of task**
- Now the whole model. An R-T-I-C application declares a set of resources, local or shared, and a set of tasks: init, idle, hardware tasks and software tasks. Init runs before anything else and returns the resources. Tasks preempt each other by static priority. Idle has the lowest priority, for background work, or to sleep until something happens. Hardware tasks are bound to interrupts; software tasks are run by async executors, one for each priority level.
- *On screen:* *resources: local, shared*; *tasks: init, idle, hardware, software*; *init first, returns the resources*; *idle lowest*; *hardware tasks ↔ interrupts*; *software tasks ↔ an executor per priority*.

*Animation, slide S8-1*
- **A diorama.** A shallow wooden display box, cut open at the front like a museum diorama. Its back wall is engraved with a priority scale, 0 to 3, like R1's, and each figure stands on a thin brass rod at the height of its priority (the chips' convention since S2-3), not on shelves.
- On "init runs before anything else and returns the resources", a small figure labelled *init* stands at the box's entrance, hands out two kinds of tokens (slate *shared* tokens and copper *local* tokens, each with its owner's initial), and steps out of the box.
- On "Idle has the lowest priority", a figure labelled *idle* sits on the box's base at 0, with a tiny moon above it for "sleep".
- On "Hardware tasks are bound to interrupts", **callback to S0-1's *event* pin:** two figures, at heights 2 and 3, are each wired to their own small copper *event* pin on the box's outer edge, drawn exactly like the pin on S0-1's chip; a pulse runs along one wire and its figure lights. (No `lightning`: that effect stays S0-1's.)
- On "software tasks are run by async executors, one for each priority level", the remaining figures stand on rods at 1 and 2, and at each of those two heights one small clockwork engine is mounted on the back wall, labelled *executor*.
- End state: the full diorama.

**S8.2: What the compiler guarantees**
- At compile time, this model is analysed under the Stack Resource Policy, and code is generated with the guarantees we've seen: no data races, no deadlocks, one shared stack. Hardware tasks are scheduled directly by the hardware; software tasks, by executors generated for this application. The design keeps both the policy's rules and Rust's own soundness rules, so the model is correct by construction. And the generated code costs no more than code written by hand.
- *On screen:* *race-free, deadlock-free, one stack*; *hardware tasks: by the hardware*; *software tasks: generated executors*; *correct by construction*; *zero-cost*.

*Animation, slide S8-2*
- **Callback to S2.1's case of weights.** The six engraved weights from S2.1 return to the bench in a row. On each guarantee, the matching weight is lifted back into its velvet recess, and a second line engraves under its first: *preemptive, no deadlocks, no races* gains *checked at compile time*; *one shared stack* gains *nested priorities*; *run to completion, wait-free* gains *awaits split tasks*; and so on.
- On "correct by construction", the case's lid closes with a brass clasp engraved *SRP + Rust*.
- On "costs no more than code written by hand", a small brass plate on the lid reads *zero-cost*.
- End state: the closed case with its clasp and plate.

**S8.3: Close**
- So R-T-I-C's scheduler is the interrupt controller, a lock is a register write, and the guarantees come from a declaration of tasks and resources that the compiler can see whole.
- *On screen:* the title; R1 at 0.

*Animation, slide S8-3*
- The bench light narrows to a small pool on the thermometer, which reads 0, and on the chip from S0-1, its controller still faintly lit. The title sets over the dark bench: *The Interrupt Controller Schedules*. The bench lamp clicks off; the thermometer's glass keeps a last glint for a beat.

---

## Appendix A: Corrections and checks

### A.1 Values computed by `check/check.py` (18,173 checks)
- The running example's ceiling (4); Π for nothing held (0) and for R held (4); B blocked while A holds R.
- Pause 1: the ceiling with C(3) added stays 4. Pause 2: D(5) starts while A holds R. Pause 3: at Π = 3, C runs and B waits; B alone cannot start.
- The timeline: every event and time in S4.2 (A starts 1, locks 2, B requested 3, unlock 5, B starts 5 preempting A, B completes 6, A completes 7), B's 2-tick wait, A's 3-tick critical section, and the wait bounded by it.
- The two start rules agree in all 1,240 cases tried; a disabled vector is filtered out; the snapshot starts A at BASEPRI 0.
- The nesting example: ceilings 3 and 5, Π = 0, 3, 5, 3, 0; who may start at each level.
- Start safety in all 15,702 cases tried.
- 400 random systems: completion, no lock ever finds its resource held, last-in, first-out release.
- One 32-bit mask word for 32 interrupts; the async illustration's four sections.
- The script writes `check/values.json` for the build.

### A.2 Notes on the source (none of them shown as errors)
1. **The start rules leave out "higher than the task now running".** Both two-clause rules (hardware and policy) say only "higher than BASEPRI / Π" and "highest among those". In the hardware, a pending interrupt must also outrank the one currently active, and under the policy a task must be the highest-priority active task. The video's examples are chosen so this never changes an answer, and `check.py` applies it (`running_prio`). The narration keeps the two clauses as the source gives them; S4.2 and the pauses say "and higher than A" where it matters.
2. **Hardware priority numbering is inverted.** On Cortex-M, a smaller priority number is more urgent, and a BASEPRI of 0 means "mask nothing". The source writes logical priorities (higher = more important) throughout, and RTIC translates them for the hardware. The video uses the logical scale only.
3. **"The SRP model itself extends on Priority Inheritance Protocols."** Baker's Stack Resource Policy is usually described as building on the Priority Ceiling Protocol, a relative of priority inheritance. The video doesn't trace SRP's ancestry. *(From the real-time scheduling literature, not from the source.)*
4. **"Rust runs into a panic on an out-of-memory condition."** In a program using Rust's standard library, an allocation failure aborts by default; in a `no_std` embedded program the default handler panics. The video says "running out of memory stops the program", which is true either way.
5. **"Two machine instructions on enter and one on exit"** is the source's figure for the BASEPRI lock; the video states it as a figure, without showing the instructions.
6. **"The generated code infers no additional overhead"**: "incurs" is meant. (Wording only.)
7. *(Outside this video's scope, for the series:)* the default priority. The source says an unspecified priority is 0, but two later example comments say it is "assumed to be 1". The macro source (`rtic-macros`, `parse.rs`) gives 0 for software tasks and 1 for hardware tasks, and rejects 0 for hardware tasks.

### A.3 Added for the video (not in the source)
- The tick timeline in S4.2, including what happens after A releases R (the source stops at "B will be blocked from starting"); computed by `check.py` from the source's own rules.
- Tasks C and D and both their pauses; the three-task nesting example and its pause.
- The argument in S5.5 for why no task waits on a lock (the source states the properties, "deadlock and race-free" and "wait free access", without the argument). It is the standard argument for the policy, and `check.py` confirms it case by case.
- The bounded-inversion picture in S5.3 (the source states the bound).
- The one-shared-stack picture in S5.4 (the source states the property).
- The async illustration (three awaits, four sections) and the `match`-to-await picture in S7.3.
- The 32-lamp mask panel in S4.7 (the source says one instruction covers up to 32 interrupts).

## Appendix B: Pronunciation (ElevenLabs)

| Written | Spoken |
|---|---|
| RTIC | R-T-I-C (always) |
| RTOS | written out: "real-time operating system" |
| NVIC | N-V-I-C |
| CLIC | C-L-I-C |
| RTFM | R-T-F-M |
| SRP | written out: "the Stack Resource Policy" |
| Cortex-M, Cortex-M0 | "Cortex M", "Cortex M zero" |
| RISC-V | "RISC five" (risk five) |
| Arm | "arm" |
| Luleå | LOO-leh-oh |
| BASEPRI | written out: "the base-priority register" |
| π(R) | "R's ceiling" |
| Π | "the system ceiling" |
| HAL | written out: "hardware abstraction layers" |
| async / await | AY-sink, a-WAIT |
| LIFO | written out: "last in, first out" |
| R1, R2 | "R one", "R two" |

## Appendix C: Build plan

- **Platform:** Remotion. This is a systems explainer, not mathematics (the user's rule: Manim for maths, Remotion otherwise).
- **Kit:** start from `products/pause-and-sort/video` (chrome, countdown ring, `values.ts` pattern, `timeline.mjs`, `tools/timing.mjs`, `tools/stills.mjs`, `tools/tts.mjs`, `tools/meta.mjs`).
- **Values:** `check/check.py` writes `check/values.json`; copy it to `src/values.json` and draw every number from it (the timeline, nesting levels, counts).
- **New components** in `src/bench.tsx`:
  - `Thermometer` (R1: scale, spirit level, optional steel index, ghost column);
  - `TaskChip` (R2) and `Badge` (R3);
  - one-off drawings per slide: the binding posts, the key card, the objective, the weights case, the stool, the clamp stand, the lantern, the sorting board, the projector acetates, the chronophotographic plate, the valve chassis, the monitor, the pilot-lamp panel, the washer peg, the lane panel, the slide box, the argument rails, the threaded listing, the flower press, the evolve bar, the `match` morph, the diorama.
- **Heavy effects:** seven, listed in the header; each used once. Mind REMOTION_GUIDE §8:
  - `lightning` needs its `Fx` box to contain the whole package, and is too short for storyboard stills (check with `tools/frame.mjs`);
  - `starburst` fills its whole rectangle, so run it on its own layer behind the acetates with a soft circular mask;
  - `longShadows` needs a lighter surface under the block (the tracing-paper panel), or the shadow won't show on the dark bench;
  - `scanlines` only on the monitor's screen;
  - `linearProgressiveBlur` and `venetianBlinds` through `HtmlInCanvas` (keep it inside the viewport; fade it with an overlay, not opacity).
- **Pauses:** three, with the shared countdown ring; nothing moves during the countdown.

## Appendix D: Decisions and cuts

- **Scope.** This video covers the model only. App syntax, spawning, resources in code, channels, timers, other targets, the comparison with other systems and migration are left out; nothing in the narration points at them.
- **Source masking** gets one sentence and one slide (S4.7). The full picture of how masking works on cores without BASEPRI (the timeline with t1–t4) is not shown here.
- **The research lineage** is reduced to the four named influences (S1.2); no publications are listed.
- **"Response times and overall schedulability"** are named as things the policy makes analysable (S2.1), not explained.
- **Futures' composability** (either, all, any) is shown as a picture (S7.3); no `select` code appears.
- **Cut:** "the API reference is available here"; the version links and badges; "Feel free to skip to section RTIC the model".

## Appendix E: Coverage of the source

| Source (pages 1–7) | Where |
|---|---|
| Preface: hardware-accelerated Rust RTOS, concurrency framework | S0-1 |
| Is RTIC an RTOS? (NVIC, CLIC; no kernel; external HALs) | S1-1 |
| The past: LTU, Timber, RTFM-SRP, RTFM-core, Abstract Timer | S1-2 |
| SRP: the six properties | S2-1, S5-3 to S5-5, S8-2 |
| SRP: the four requirements | S2-2, S5-1 |
| SRP analysis: static ceilings, the A/B example and graph | S2-3, S2-4 |
| The hardware scheduler: vector fields, the two conditions, filter | S3-1, S3-2 |
| The SRP conditions, "the similarities are striking" | S3-3 |
| System ceiling Π, the example (B blocked) | S4-1, S4-2, S4-3 |
| Mapping: vectors, BASEPRI or masking | S4-4 |
| The NVIC snapshot table | S4-5 |
| Claim as a named critical section, 2 + 1 instructions | S4-6 |
| No BASEPRI: masking, 32 interrupts per instruction, compile-time constants, zero cost | S4-7 |
| Why other RTOSes don't use SRP | S6-1 |
| RTIC into the future: async/await, static allocation, lifting run-to-completion, await-while-holding rejected | S7-1, S7-2 |
| What async/await brings: ergonomics, composable futures | S7-3 |
| RTIC the model; the outstanding properties; correct by construction; zero-cost | S8-1, S8-2 |

## Appendix F: Device ledger

| Slide | Device |
|---|---|
| S0-1 | `lightning` from a pin to the interrupt controller; the empty *kernel?* box |
| S0-2 | two binding posts joined by a copper wire; a galvanometer needle |
| S1-1 | a naturalist's dichotomous key whose two leaves share a stem |
| S1-2 | four lens elements seating in a microscope objective; light focusing on *RTIC* |
| S2-1 | a case of six calibration weights, each engraved as it's lifted out |
| S2-2 | a lab stool whose four legs are the requirements |
| S2-3 | a retort clamp stand; the boss clamp sliding to the highest thread |
| S2-4 | (pause) the clamp tugging and not moving |
| S3-1 | a magic lantern projecting the vector entry's four fields |
| S3-2 | a bagatelle sorting board with three gates and a tray |
| S3-3 | two acetates on an overhead projector coming into register; `starburst` |
| S4-1 | R1 introduced; a ghost column |
| S4-2 | a chronophotograph: seven exposures of the run on one plate |
| S4-3 | (pause) D rising past the spirit |
| S4-4 | task valves seated in numbered valve sockets; a trace to *BASEPRI* |
| S4-5 | a green-phosphor register monitor with `scanlines`; the row inverting |
| S4-6 | the max–min thermometer's steel index holding the old level |
| S4-7 | `venetianBlinds` over a panel of 32 jewelled pilot lamps; the engraved mask |
| S5-1 | washers stamped with the level found, on a peg |
| S5-2 | (pause) C over the spirit, B level with it |
| S5-3 | `longShadows` from a critical section over B's lane |
| S5-4 | microscope slides in a slide box; ghost per-task boxes |
| S5-5 | three brass rails with sliding plates, pinned; the check tag |
| S6-1 | `linearProgressiveBlur` over a threaded listing; the sharp declaration |
| S7-1 | a flower press; the ghost press on a heap; a fixed slot in a rack |
| S7-2 | `evolve` revealing four sections; a red await inside the lock |
| S7-3 | a `match` straightening into a column of awaits; the either-fork |
| S8-1 | a diorama with figures on rods at their priority heights, init's tokens, executors; callback to S0-1's *event* pins |
| S8-2 | callback: S2-1's weights returned and the case closed |
| S8-3 | the bench lamp clicking off on R1 at zero |
