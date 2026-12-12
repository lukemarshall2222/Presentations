# Fixed Tasks, Fixed Rules *(working title)*
### Why concurrent Ada needs more than the Ravenscar profile: what Ravenscar allows, the eight ways a Ravenscar program can still go wrong, and how RavenSPARK rules each one out before the program runs

*An outline for a presentation of the opening of "The SPARK Ravenscar Profile" (Issue 1.9, 12 October 2010; `material/ravenscar-guide.pdf`, a 60-page browser print): §1 Introduction and §2 An overview of the SPARK Ravenscar profile, PDF pp. 7–10, including the real-time program model diagram on p. 8. The rationale notes of Appendix C (PDF pp. 54–58) are woven in where they explain a rule: R11, R12, R16, R18, R20 and R25. A few lines of code are borrowed from later pages (p. 18, p. 20, p. 47) to make a hazard concrete; each carries its page tag. Everything was read, not run: no Examiner is available. Two claims were checked against the Ada 2005 Reference Manual (H.6, C.7.3).*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "the report", "this section" or "this page", and names no people or publications. In particular, it doesn't name the authors or title of the technical report the source leans on. It speaks of "the Ravenscar profile" itself. It assumes a viewer who knows some Ada and has met SPARK's annotations; `--# global` and `--# derives` are recapped in one line when they first appear.
- **Reviewed, not run.** Code on screen is real code from the PDF, tagged with its page in small type. Examples invented for the video are labelled *for example*.
- **One period note, once.** The annotations shown are the SPARK 2005 style, written as `--#` comments. The video says so in one line (§7) and spends no time on later versions of SPARK.
- **Voicing:**
  - Ravenscar is "Ravens-car", and RavenSPARK is "Raven spark".
  - The Examiner is "the Examiner".
  - `Suspend_Until_True` is "suspend until true", and `Partition_Elaboration_Policy` is "partition elaboration policy".
  - `No_Task_Termination` is "no task termination", and `Ada.Task_Termination` is "Ada task termination".
  - `--#` is never spoken; say "the annotation".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.

**Animation.** Each section is one or two slides, 12 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - control towers, railways and airlocks;
  - stamps and doorways;
  - the piano roll, the potter's kiln and the asterisk footnotes of the last two Creusot videos;
  - fences, conveyors and staircases.

  Bell towers, belfries and carillons appear in no earlier outline.
- **Recurring element** (deliberate): **the bell tower.**
  - A Ravenscar program is drawn as a bell tower in cross-section. Each task is a bell with its own ringer, hung on a fixed frame.
  - The floors of the tower are priorities, higher floors for more urgent ringers.
  - The tower clock at the top is the high-precision clock.
  - Shared state is a lever box on a landing, with a single handle and a lock, so only one ringer can work it at a time. Each lever box has a painted ceiling line, the highest floor allowed to reach it.
  - Interrupts are a bell-pull hanging outside the tower, worked from the street.
  - Each hazard in §3–§5 is an incident in the tower:
    - a bell that silently stops;
    - two ringers waiting on one rope;
    - ringing before the frame is rigged;
    - a bell that was never hung.
  - The tower appears in 1-1. Each hazard slide returns to it, and the outro shows it with every incident ruled out.
- The countdown ring is used for the three pause beats. Role colours:
  - Ada code in syntax colours;
  - annotations in lilac;
  - hazards in rose;
  - ruled out in green;
  - priorities in gold.
- **Heavy effects,** each used once and for one meaning, from this video's allotted pool (none is shared with the other two Ravenscar videos):
  - `waves` (1-1): the bells' sound going out over the town, and one bell's waves going flat;
  - `tvSignalOff` (3-1): a task dying silently, its bell's indicator collapsing to a line and going dark;
  - `lightning` (3-2): a ceiling violation, struck the moment a high-floor ringer reaches a low lever box;
  - `shatter` (4-1): an unprotected shared value broken by two writers at once;
  - `blur` (4-2): data that hasn't been initialised yet, unreadable until elaboration reaches it;
  - `contrast` (6-1): every hazard brought into sharp view at once, before the program runs.
- Code from the PDF carries its page tag in small type; invented code carries *for example*; the two stale Ada claims carry *corrected*.


**Storyboard (2026-12-11).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 82 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 12, one per slide. Chapters: Cold open, What Ravenscar allows, Run-time errors, Erroneous programs, A task that ends, Ruled out.
- **Runtime:** about 10:34, estimated from the script with no audio yet, including the three 4 s countdowns. That is on the ≈ 10 min target; the final audio will set the true length.
- **Effects:** all six, once each, as listed above. Each was checked at full size (`video/tools/full.mjs`).
  - `waves` paints three sound bands (one per bell) streaming over the town, each a dark band masked to fade at the right, with blue and pale-blue stripes.
  - `tvSignalOff` runs for 12 frames and shows the test card, then the lamp folds to a line (CSS) and goes dark.
  - `lightning` is a single strike between the hand and the handle, for about 40 frames.
  - `shatter` is applied to the counter alone, in a tight 220 px box.
  - `blur` is applied to the read value only.
  - `contrast` covers the tower, from 0.28 to 1.
- **Highlighting and palette:** the Ada + SPARK-annotation highlighter (`src/pat.tsx`) and the series palette: tasks blue, protected objects teal, annotations lilac, priorities and pragmas gold, interrupts orange, errors rose, ruled out green, clock slate.
- **Spoken forms:** Ravenscar is respelt "Ravens-car", RavenSPARK "Raven spark", SPARK "Spark", 31 "thirty one", Ada 2005 "Ada two thousand and five"; `tools/meta.mjs` reverses them for captions.
- **Deviations from the animation text:**
  - **1-1:** the ripples are three horizontal sound bands (one per bell) running out over a row of houses, not concentric rings; the middle band flattens and fades, then *stopped, and nobody heard* sets in its place. The title card carries a one-line caption under it: *Ravenscar fixes the shape · SPARK proves the code · together: ruled out before it runs*.
  - **1-2:** the code inside each bell is drawn as grey code-lines, not text. *the gap* has a short sub-line that includes Ravenscar's own run-time errors (from p. 7).
  - **2-1:** the Atomic counter sits on the wall of the middle floor; the padlock sits on the frame beside the clock. The `entry` note is a small line under the suspension-object tag, and *every one known in advance* is joined by a `pragma Restrictions (…)` chip.
  - **2-2:** the p. 8 labels are mono boxes beside each part; the floors read 20 / 15 / 10, the lever box's ceiling is 20, and a ringer climbs from 10 to the box, whose lock shows 20. The ceiling, FIFO and absolute-delay rules are a column at the left; absolute delays are shown as `delay until NextPeriod;` against a struck-through `delay 0.5;`.
  - **3-1:** the code panels are a column to the right of the tower, each joined to its bell by a dashed line, with each task's status lamp (a little waveform screen) beside its panel. The *no run-time errors* seals are rings on each panel's corner.
  - **3-2:** the four incidents are separate two-floor vignettes, not tower vignettes. On the pause the vignettes fade, and the real code (handler type, stack's own annotation, handler body) fills the top. The answer is drawn below as two floors (31 and 1), not in the tower.
  - **4-1:** the shattered counter settles into a red `73`, not a garbled number beside it; the rebuilt counter goes into *task 1's* cupboard.
  - **4-2:** the two packages are two boxes (Monitor rigged, Counters hatched until rigged) with a gold progress line. The read value is a small box inside Monitor showing an unset number, blurred until the end; a *held* label marks the frozen ringer.
  - **4-3:** the flow is a lilac line through the bell chamber that breaks at the empty hook with a rose ×, and continues dashed.
  - **5-1:** the rope wheel is a closed loop with a gold bead running round it; the cut rope is a second wheel below, with one strand cut and frayed in rose. A `pragma Restrictions (No_Task_Termination);` chip opens the slide.
  - **6-1:** incidents are numbered markers (1–8) on the tower that turn from rose to green as their table row is set; the ceiling incident is a lever box whose ceiling line (*ceiling 5*) is below its caller's floor.
  - **7-1:** the recap is three coloured blocks; the outro tower has four bells and arcs drawn as plain SVG arcs. On the title, everything behind dims so the title card reads clearly.
- **Source references removed (2026-12-11, after review):** page and section numbers of the source ("p. 47", "§3.3.3.4", "A.4") were taken off every panel title and small label, so the video doesn't point to a document it never names. Panels are titled by what they show ("package Epoch", "the protected stack", "a task type").


**Video (2026-12-11).** `out/fixed-tasks-fixed-rules.mp4`, 9:33, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 8,000 characters, with no redos.
- **Speech-to-text check:** only spellings ("raven's car", "runtime", "two thousand and five").
- **Full-size frame check:** every cue and scene end at the voiced timing. One fix: an on-screen "R16" (the source's rationale number) was removed.
- **Captions:** a spoken "Ada two thousand and five" split across two cues; `tools/meta.mjs` now joins it before splitting, so the caption reads "Ada 2005".
- **Player and viewer:** it plays from `deck/` and is the first video in the viewer's new SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 12 slides, in 7 sections. |
| **Assumed audience** | A programmer who knows some Ada and has met SPARK annotations, but has not written concurrent Ada. |
| **Thesis** | The Ravenscar profile cuts Ada tasking down to a fixed, predictable set: fixed tasks, fixed shared objects, fixed priorities, absolute-time delays. It still leaves eight ways for a program to go wrong: some raise exceptions at run time, some are erroneous, and one is implementation-defined. RavenSPARK subsets Ravenscar again and adds annotations, so that the Examiner can rule out every one of them statically, from package specifications alone. |
| **One-line answer** | Ravenscar makes concurrency predictable; RavenSPARK makes its remaining failures impossible to compile past the Examiner. |

**Pause beats (3):**
- §3, slide 3-2: an interrupt handler at priority 31 calls into a protected stack whose ceiling priority is 1. Is that allowed?
- §4, slide 4-2: a task in one package reads a counter that another package's body sets during elaboration. Is the read safe?
- §5, slide 5-1: a task body whose final loop has `exit when Done;`. Would RavenSPARK accept it?

---

## Where the source needs correcting

1. **`pragma Partition_Elaboration_Policy` is already in Ada.** The source (p. 10) calls it "agreed for addition to the next revision" and "not yet part of the Ada language". It was added in Ada 2005, Annex H.6. With the `Sequential` policy, task activation is held back until elaboration is complete, which is exactly the fix the source describes. The video gives the pragma as existing, labelled *corrected*. RavenSPARK's own rule (R16) still matters, because the Ravenscar profile itself says nothing about which elaboration policy is used.
2. **Task termination handling is already in Ada.** The source (p. 10) calls attempts to add "a formal task termination handling mechanism" to the next revision "immature". Ada 2005 already has `Ada.Task_Termination` (C.7.3): fall-back and task-specific termination handlers. A handler only reports a termination; it doesn't make terminating safe in a Ravenscar program. So the point stands, and RavenSPARK still forbids termination outright. The video says this in one line, labelled *corrected*.
3. **"There are currently two supported profiles"** and similar present-tense statements about the Examiner belong to 2010. The video avoids version claims and describes the rules, not the tool's history.

**Additions** (from later pages and Appendix C, not in pp. 7–10):
- **The mechanism for each hazard:**
  - the `suspends` property (R12);
  - static priorities (R25);
  - the plain-loop rule (R20, p. 20);
  - the initialisation rule (R16);
  - task types announced in package specifications (R11, R18).

  §2.3 only promises that the errors are eliminated; the video shows how, one line each.
- **A real ceiling violation:** the interrupt-handler example on p. 47 calls a stack with ceiling 1 from priority 31, and the source admits it won't work.

---

## 1. Cold open: a bell that stops *[§1 Introduction, p. 7]*

**From the source:**
- "an unhandled exception will cause a sequential program to terminate"; during the execution phase of a concurrent program, it "is not so readily detected" (p. 9).
- The Ravenscar profile gives "deterministic concurrency", SPARK gives "predictable sequential execution", and combining them provides "the means to construct highly-reliable concurrent programs" (p. 7).

**What the video says:**
- "A sequential program that hits an unhandled exception stops, and you notice. A concurrent program can lose one task to the same exception, and keep running without it."
- "Ada has a cut-down set of tasking features for programs that must not fail like that: the Ravenscar profile. It removes a lot. It doesn't remove everything."
- "SPARK already proves sequential Ada free of run-time errors. Put the two together, add a few rules, and the concurrent failures can be ruled out too, before the program ever runs."
- Title: *Fixed Tasks, Fixed Rules*, subtitle *Ravenscar and RavenSPARK*.

*Animation, slide 1-1 · the tower rings.*
- The bell tower in cross-section, drawn in thin line: three bells on a frame, a ringer at each rope, the tower clock at the top.
- The clock ticks. On "keep running", each bell swings in turn, and sound rings out from the louvres as concentric ripples across the town below (`waves`).
- On "lose one task", the middle bell's swing stops mid-arc. Its ripples go flat and fade, while the other two keep ringing. A small rose label hangs by it: *stopped, and nobody heard*.
- On "Ada has a cut-down set", the tower dims back and the title sets over it.

**Terms introduced:** task, unhandled exception.

### 1-2 · Two halves, one goal *[§1 Introduction, p. 7]*

**From the source:** the Ravenscar profile says nothing about the sequential code, and adopting it doesn't eliminate "certain forms of erroneous or implementation-defined behaviour". It also "defines a number of new errors which must be detected at run time" (p. 7). The concurrent features are optional: with them off, SPARK and the Examiner behave as before. "RavenSPARK" names the new features (p. 7).

**What the video says:**
- Two halves of one program: the concurrent shape, which the Ravenscar profile controls, and the sequential code inside each task, which SPARK controls.
- "Ravenscar fixes the shape. SPARK checks the code. The trouble lives where they meet."
- The plan:
  - what Ravenscar allows;
  - the eight ways a Ravenscar program can still go wrong;
  - how RavenSPARK rules each one out.

*Animation, slide 1-2 · the frame and the bells.*
- The tower splits into two layers that slide apart horizontally. The frame and ropes, labelled *Ravenscar: the shape*, go left; the bells themselves, each with a small code panel inside, labelled *SPARK: the code*, go right.
- On "where they meet", they slide back together. The joints where ropes meet bells glow rose: *the gap*.
- The three stops set beneath as three small bell icons: *allowed · still wrong · ruled out*.

**Terms introduced:** Ravenscar profile, SPARK, RavenSPARK.

---

## 2. What Ravenscar allows *[§2.1, pp. 8–9]*

**From the source:**
- The profile is turned on in the compiler by `pragma Restrictions` and other configuration pragmas (p. 8).
- A Ravenscar program is made of:
  - "a fixed set of non-terminating, library-level tasks";
  - a fixed set of shareable global variables: protected objects, or objects of a `pragma Atomic` type;
  - a fixed set of synchronisation objects: protected objects with a single entry, or predefined suspension objects;
  - high-precision timing;
  - deterministic scheduling and locking policies.

**What the video says:**
- "Everything is fixed before the program starts: which tasks exist, which objects they share, which objects they wait on. No task is created later, and none is meant to end."
- Tasks talk only through shared objects that are safe to share: protected objects, which lock; atomic variables, which are read and written in one indivisible step; and suspension objects, simple flags a task can wait on.
- "Four kinds of thing, every one of them known in advance."

*Animation, slide 2-1 · a fixed frame.*
- An empty bell frame on a gold baseline: *before the program starts*.
- The parts are hung into the frame one at a time, each with a short tag:
  - three bells, *tasks, fixed, never ending*;
  - a lever box with a lock, *protected object*;
  - a single brass counter on a wall, *Atomic*;
  - a small flag on a hook, *suspension object*.
- On "every one of them known in advance", a padlock icon appears on the frame itself: no new parts can be hung.

**Terms introduced:** protected object, `pragma Atomic`, suspension object, entry.

### 2-2 · The real-time model *[§2.1.2, pp. 8–9; diagram p. 8]*

**From the source:**
- The diagram on p. 8 shows: a clock feeding three tasks; other inputs and outputs; interrupts arriving into shared objects (PO, SO, Atomic); shared data in the middle; private data under the outer tasks.
- Interrupts reach tasks through handlers written as protected procedures. Tasks and protected objects have priorities.
- Protected objects use **ceiling locking**. Tasks are dispatched **FIFO within priorities**. Delays are to absolute times, not relative ones. Together these make execution deterministic and suitable for schedulability analysis (p. 9).
- Tasks "may access unprotected data provided they do not do so concurrently with other tasks" (p. 8).

**What the video says:**
- Walk the diagram once: clock in, tasks, shared objects in the middle, private data to the sides, interrupts from outside, outputs out.
- "Each protected object has a ceiling: a priority at least as high as anyone who calls it. While a task runs inside, it runs at that ceiling, so nobody who might use the same object can cut in."
- "Equal priorities take turns, first come first served, and a task that waits, waits until an absolute time, not 'for half a second'. That's what lets you work out in advance whether every task meets its deadline."

*Animation, slide 2-2 · the tower, mapped.*
- The p. 8 diagram is redrawn as the tower: the clock at the top; three bells (Task 1, 2, 3) on the frame; the lever box (PO, SO, Atomic) on the landing between them; two private cupboards (*Private Data*) under the outer bells; the street bell-pull (*Interrupts*) outside on a dashed line; *Other Inputs* and *Outputs* as two hatches.
- Each part lights as it's named, and its original box label from the p. 8 diagram sits beside it in small type.
- On "ceiling", the floors gain gold numbers and the lever box's ceiling line is painted on the wall at its floor. A ringer climbs to the box, and the box's lock shows the ceiling number while it's held.
- On "first come first served", two ringers on the same floor queue at a rope in arrival order.
- A small tag: *diagram, p. 8*.

**Terms introduced:** priority, ceiling locking, FIFO within priorities, absolute delay, schedulability.

---

## 3. Errors that raise exceptions *[§2.2.1, p. 9]*

**From the source:**
- **Unhandled exceptions** (§2.2.1.1). The profile doesn't address them. In a concurrent program they can cause:
  - silent abandonment of an interrupt handler;
  - silent termination of a task;
  - premature exit from a protected action, "possibly leaving it in an inconsistent state".

  SPARK's existing proof of absence of run-time errors handles the sequential code inside each task and protected object.
- **Exceptions due to concurrency** (§2.2.1.2). Four checks apply:
  1. a priority ceiling violation: calls from a task to protected operations must follow a non-decreasing priority chain;
  2. more than one task waiting on the same suspension object;
  3. more than one call queued on a protected entry;
  4. a potentially blocking operation executed inside a protected action.

**What the video says (slide 3-1):**
- "First, exceptions from ordinary code: an overflow, an index out of range. In a concurrent program they don't stop the program; they quietly remove part of it." The three effects, one line each.
- "SPARK already proves sequential code free of these. Prove it for the code inside every task and every protected object, and what's left are exceptions that only concurrency can cause."

*Animation, slide 3-1 · a bell goes silent.*
- Back in the tower, small, three code panels appear above the three bells, one per task.
- On "quietly remove part of it", the middle panel shows a red `Constraint_Error` (*for example*). The bell's small status lamp collapses to a thin horizontal line and goes dark, like an old screen switching off (`tvSignalOff`). The bell hangs still; the others keep swinging.
- The three effects set as rose lines beside the tower: *handler abandoned · task gone · protected action half done*.
- On "SPARK already proves", a green *no run-time errors* seal (a ring, not a stamp) settles over each of the three code panels in turn.

**What the video says (slide 3-2):**
- "Now the four errors that only concurrency causes."
  - "A call must never go *down* in priority: a task may only call a protected object whose ceiling is at least its own priority."
  - "Only one task may ever wait on a given suspension object."
  - "Only one call may ever be queued on a given entry."
  - "And code inside a protected action must never block: no delay, no waiting."
- **Pause beat 1:** "An interrupt handler runs at priority 31. It calls into a protected stack whose ceiling is 1. Allowed?"
  - *Answer:* no. The call goes down from 31 to 1, which is a ceiling violation, raised at run time. The fix is to raise the stack's ceiling to at least 31.

*Animation, slide 3-2 · four incidents, then one strike.*
- Four small tower vignettes in a row, each drawn as one incident:
  - a ringer from a high floor reaching down to a low lever box;
  - two ringers both waiting at one flag;
  - two ringers queued at one rope;
  - a ringer inside the locked lever box, stopping to wait for the clock.

  Each gets its one-line rule underneath as it's named.
- The pause beat: the real code from p. 47 on a panel: `pragma Interrupt_Priority (31);` on the handler's type, and `--# own protected State : StackType (priority => 1, suspendable);` from the stack on p. 45. The countdown ring runs, and nothing moves.
- On the answer, the bell-pull's ringer (floor 31) reaches for the stack's lever box, whose ceiling line is painted at floor 1. A single bolt strikes between hand and handle (`lightning`), and a rose label sets: *ceiling violation*. Then the ceiling line slides up to 31 in green: *raise the ceiling*.
- Small type: *pp. 45, 47 · as written, this example fails the ceiling check*.

**Terms introduced:** ceiling violation, potentially blocking operation.

---

## 4. Errors that make a program erroneous *[§2.2.2, p. 10]*

**From the source:**
- **Unprotected shared variables** (§2.2.2.1). Sharing one makes execution possibly erroneous. In principle you could show by timing that accesses never overlap, but "more robust protection requires a check that unprotected data can never be shared".
- **Elaboration races** (§2.2.2.2). Library-level tasks are activated in package-elaboration order and can run before all library-level data has been elaborated, so "a task may access global data before the elaboration code has initialized it". The source's suggested fix is `pragma Partition_Elaboration_Policy`, "not yet part of the Ada language" (corrected below).
- **Program incompleteness** (§2.2.2.3). Forgetting to `with` a package that contains a task "does not make the program illegal; it simply becomes a legal but different program performing a subset of its intended action."
- **From the rationale:**
  - **R16:** "a task that uses unprotected state is solely responsible for its initialization"; protected state must be initialised statically, at declaration.

**What the video says (slide 4-1):**
- "Two tasks, one ordinary variable. If both write at once, the result can be anything: a value neither of them wrote."
- "You could argue from timing that they never overlap. RavenSPARK doesn't accept arguments; it checks that unprotected data is never shared at all."

*Animation, slide 4-1 · one rope, two ringers.*
- Two ringers on different floors both reach for the same bare counter on the wall, with no lever box and no lock. Their two values, `3` and `7` (*for example*), fly at it at the same moment.
- The counter's face breaks into fragments (`shatter`). The fragments settle into a garbled number: *neither wrote this*.
- On "checks", the counter is rebuilt and moved into one ringer's private cupboard; the other ringer's arm is crossed out in rose: *not yours*.

**What the video says (slide 4-2):**
- "Tasks start as their packages elaborate. A task can begin running before some other package has finished setting up its data."
- **Pause beat 2:** "*For example:* package `Counters` sets `Count := 0` in its body, during elaboration. A task in package `Monitor`, elaborated first, reads `Count` as soon as it starts. Is the read safe?"
  - *Answer:* no. The task may run before `Counters` elaborates, and read an uninitialised value.
- "Ada has a pragma that holds every task back until elaboration finishes: partition elaboration policy, sequential." *(corrected: it has been part of Ada since 2005.)*
- "RavenSPARK closes the gap with its own rule, whatever policy is chosen. A task that uses unshared data must initialise it itself. Shared, protected data must be initialised where it's declared, before any task exists."

*Animation, slide 4-2 · ringing before the frame is rigged.*
- Two packages as two scaffold sections of the tower, rigged one after the other, left to right, by a progress line: *elaboration order*.
- The pause beat: the *for example* code on two small panels, `Monitor`'s task reading `Count` and `Counters`' body assigning it. The countdown ring runs, and nothing moves.
- On the answer, `Monitor`'s ringer starts ringing as soon as its own section is rigged. When it reads `Count`, the value is still out of focus and unreadable (`blur`), because the progress line hasn't reached `Counters` yet. A rose label: *read before it was set*.
- On "holds every task back", all ringers freeze until the progress line reaches the end; then the blur lifts and `0` is sharp. A small *corrected · Ada 2005, H.6* tag.
- On "RavenSPARK closes the gap", two green rules set:
  - *a task initialises the unprotected data it uses*;
  - *protected data is initialised at its declaration*.

  Small type: *R16*.

**What the video says (slide 4-3):**
- "And the quietest one: leave out the package that contains a task, and the program still compiles. It just doesn't do everything it should."
- "RavenSPARK catches it by checking how information flows through the whole program, against what the main program says it should be."

*Animation, slide 4-3 · a bell never hung.*
- The tower with an empty hook on the frame, where a fourth bell should be. On "still compiles", a green *builds* tick appears beside the tower, which still rings with three bells.
- A dotted outline of the missing bell fades in on the hook, with a rose label: *legal, but not the program you meant*.
- On "how information flows", a faint arrow runs through the tower from the bell-pull to the outputs and breaks at the empty hook: *the whole-program flow won't match*.

**Terms introduced:** erroneous execution, elaboration, elaboration race, program incompleteness.

---

## 5. Implementation-defined: a task that ends *[§2.2.3, p. 10]*

**From the source:** the profile includes `pragma Restrictions (No_Task_Termination)`, but what happens when a task terminates anyway is implementation-defined. Attempts to add a standard termination mechanism are "at an immature state" (corrected below). "A means of showing that tasks will not terminate is therefore essential." From later pages: "The last statement of a task body must be a plain loop with no exit statements" (p. 20, R20). The source's `Timer` body on p. 20 is the model.

**What the video says:**
- "The profile says tasks don't end. If one does, what happens next depends on the compiler."
- "Ada can now report a task that ends, with a termination handler, but reporting isn't preventing." *(corrected: `Ada.Task_Termination` has been part of Ada since 2005.)*
- "RavenSPARK prevents it: every task body has to end in a loop with no way out."
- **Pause beat 3:** "*For example:* this task body ends `loop … exit when Done; end loop;`. Would RavenSPARK accept it?"
  - *Answer:* no. The final loop must be a plain loop with no exit statement; any exit is a path to termination.

*Animation, slide 5-1 · the rope with no end.*
- The real `Timer` task body from p. 20 on a panel, its `loop … end loop;` outlined in green.
- Beside it, a bell rope drawn as a closed loop over a wheel, turning steadily: *a plain loop*.
- On "reporting isn't preventing", a small handler panel (`Ada.Task_Termination`, *corrected · Ada 2005, C.7.3*) appears beside the tower. It lights when a bell stops, but the bell stays stopped.
- The pause beat: the *for example* body with `exit when Done;` on a second panel. The countdown ring runs, and nothing moves.
- On the answer, the `exit when` line outlines in rose. The rope beside it is shown with a cut end hanging loose: *a way out is a way to stop*.

**Terms introduced:** `No_Task_Termination`, plain loop.

---

## 6. RavenSPARK: ruled out before it runs *[§2.3, p. 10; Appendix C]*

**From the source:**
- RavenSPARK is built "in exactly the same way as the sequential SPARK language": language restrictions ("RavenSPARK subsets the Ravenscar subset!") plus annotations. With them it can be shown "statically, without requiring a complete program closure" that every error of §2.2 is eliminated (p. 10).
- The analyses of sequential SPARK are kept, and partition-wide analyses are added. A command-line switch selects the new profile.
- The rationale shows how checks work from specifications only:
  - **R11, R18:** task types live in package specifications, and each task object is announced with its type, so priority-ceiling and sharing checks need no package bodies;
  - **R12:** each task declares what it suspends on;
  - **R25:** priorities must be static.

**What the video says:**
- "RavenSPARK cuts the Ravenscar subset down again, and asks for a few more annotations. In return, the Examiner can rule out every one of those failures, using only package specifications, without needing the whole program."
- The eight hazards, each with its answer, one line each:

  | hazard | ruled out by |
  |---|---|
  | unhandled exceptions | proof of absence of run-time errors in every task and protected object |
  | ceiling violation | static priorities on every task and protected object, checked along every call |
  | two tasks on one suspension object or entry | each task declares what it `suspends` on |
  | blocking inside a protected action | procedures that may delay or suspend must say so |
  | unprotected sharing | shared state must be declared protected; the rest is checked to be used by one task |
  | elaboration races | tasks initialise their own unprotected data; protected data is initialised at declaration |
  | a missing task | whole-program information flow, checked against the main program's annotation |
  | a task that ends | every task body ends in a plain loop |

- "That's the shape: Ravenscar makes the program predictable, and RavenSPARK makes its remaining failures impossible to get past the Examiner."

*Animation, slide 6-1 · the tower in full light.*
- The tower again, now with every incident from §3–§5 marked faintly in rose:
  - the silent bell;
  - the low lever box;
  - the shared counter;
  - the half-rigged scaffold;
  - the empty hook;
  - the cut rope.
- On "rule out every one", the whole picture sharpens, from faint to crisp (`contrast`), and every incident is visible at once.
- The eight rows of the table fill in one per beat beside the tower, and each incident turns from rose to green as its row is set.
- On "only package specifications", the tower's walls go translucent, showing only the labelled frame and tags, with no bell interiors: *specs only*.
- A real task-type declaration from p. 18 sits small under the table, with its `--# declare Suspends => DataReady;` line lit: *each task says what it waits on*.

**Terms introduced:** RavenSPARK profile, static analysis, partition (one line).

---

## 7. Outro *[recap]*

**What the video says:**
- Recap card:
  - **Ravenscar:** fixed tasks, fixed shared objects, ceiling locking, FIFO within priorities, absolute delays;
  - **still possible:** silent exceptions, the four concurrency errors, unprotected sharing, elaboration races, missing tasks, task termination;
  - **RavenSPARK:** a stricter subset plus annotations, checked from specifications, before the program runs.
- One period note: "These annotations are SPARK's classic comment style, lines that begin with dash dash hash."
- "Fix the tasks, fix the rules, and let the Examiner check every bell before the tower rings."
- Title card.

*Animation, slide 7-1 · every bell rings.*
- The recap rows fill in on the left, one per beat.
- On the right, the tower from 1-1 again, now complete: four bells, every lever box's ceiling line at or above the floors of the ringers who use it, no cut ropes. The bells ring in their fixed order, and their sound goes out as plain concentric arcs (drawn, with no heavy effect).
- A one-line sample annotation in lilac sets under the recap: `--# global in out P.State;` with *p. 18* in small type.
- The title card fades in.

---

## Corrections and additions

1. `pragma Partition_Elaboration_Policy` has been in Ada since 2005 (H.6); the source (2010) says it is "not yet part of the Ada language". The video gives the pragma as existing. RavenSPARK's initialisation rule still applies, because the Ravenscar profile doesn't fix the elaboration policy.
2. Ada 2005 has `Ada.Task_Termination` (C.7.3); the source calls a standard termination mechanism "immature". The video notes the handler exists, but that reporting a termination doesn't prevent it.
3. *(Additions.)*
   - The mechanism behind each hazard, taken from later pages and the rationale (R11, R12, R16, R18, R20, R25).
   - The real ceiling violation of pp. 45/47, which the source itself admits.
   - One line placing the annotations in SPARK's classic `--#` style.

## Open decisions

- **The title.** Alternatives: *Eight Ways to Fail*; *Ring Before Rigging*.
- **How much of the p. 8 diagram to keep literally.** The outline maps it onto the tower; an alternative is to show the original diagram first for two seconds, then morph it into the tower.
- **Rate monotonic analysis.** The source names it as an example of schedulability analysis. The video says "work out in advance whether every task meets its deadline" and doesn't name the method; it could add the name in small type.
- **Pause beat 2 is invented** (*for example*). There is no elaboration-race code in the source; the alternative is to show the rule only, with no pause, and move the pause to §4-3.
- **`pragma Atomic` restrictions** (scalar types, single-field records) belong to the next video; here they are named only.
