# Until the Next Tick *(working title)*
### Tasks in RavenSPARK: `delay until` and absolute time, declaring that you block, task types, objects and bodies, the loop that never ends, your own unprotected state, and the periodic, sporadic and epoch templates

*An outline for a presentation of part of "The SPARK Ravenscar Profile", Issue 1.9 (12 October 2010), read from `material/ravenscar-guide.pdf` (a 60-page browser print):*
- *§3.3.1, the delay statement (pp. 16–17);*
- *§3.3.2, tasks: type declarations, subtypes, objects and bodies (pp. 17–20);*
- *§3.3.4, potentially blocking operations (p. 30);*
- *Appendix A.1, the periodic task (p. 41); A.2.1, the sporadic task released by a suspension object (pp. 41–43); A.4, coordinated start-up (pp. 49–50);*
- *the matching design-rationale notes in Appendix C (R9–R20, R34–R35, pp. 54–57), the predefined packages in §3.1.3 (pp. 12–13) and the profile summary in §2.1 (pp. 8–9) for the refresher.*

*Release by protected entry (A.2.2) is left out except for one line. Nothing was compiled or analysed: there is no Examiner on this machine, so the code is reviewed, not run.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "this section" or "this page". It names no people or publications, and doesn't mention other videos. It opens with a short refresher of what Ravenscar and RavenSPARK are, so it needs nothing before it.
- **The annotation style is dated.** The code uses the SPARK 2005 `--#` comment annotations, checked by the SPARK Examiner. The video says so once, in 1-1, and then presents the rules as they are written.
- **Reviewed, not run.** Code on screen is real code from the source, with its slips corrected and labelled *corrected*. Examples invented for the video are labelled *for example*.
- **Voicing:**
  - Ravenscar is "Ravens-car"; RavenSPARK is "Raven spark"; SPARK is "spark".
  - `delay until` is said as words; `Ada.Real_Time` is "Ada real time"; `Suspend_Until_True` is "suspend until true"; `Set_True` is "set true".
  - `--# declare delay;` is "a declare delay annotation"; `--#` is never spoken.
  - `TheTimer` is "the timer"; `Timer2` is "timer two"; `ProcessWhenReady` is "process when ready"; `LocalState` is "local state"; `Release_Time` is "release time"; `T_SO` is "T S O".
  - Times: "ten milliseconds", "seven milliseconds".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.

**Animation.** Ten sections, 13 slides: §2, §4 and §8 have two each. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided** (grep of every outline):
  - control towers and flight strips, railways and points, airlocks, stamps, doorways;
  - the piano roll, the potter's wheel and kiln, asterisk footnotes;
  - staircases, metronomes, meshed gears;
  - the bell tower and the apothecary jars (kept for the two neighbouring Ravenscar videos).
  - "Orrery" and "comet" appear in no earlier outline; "planet" appears only as a passing word (a rover, an ellipse), never as a device.
- **Recurring element** (deliberate): **the orrery.**
  - A brass orrery on a dark base. Each periodic task is a planet on its own arm, circling forever on its own fixed period. Its orbit track is the task's plain `loop … end loop`, a closed ring with no way off.
  - The ring is graduated: each notch is a release time, `Release_Time + Period`. A planet waits at a notch (`delay until`), then sweeps to the next.
  - All planets start from one alignment, the epoch, set when the program starts.
  - A sporadic task is a comet, parked on a tether at the edge until something releases it. It makes one pass, then parks again.
  - The orrery appears in 1-1, gains planets through the video, and the outro shows it fully running.
- The countdown ring is used for the three pause beats. Colours:
  - code in syntax colours;
  - `--#` annotations in lilac;
  - priorities in gold;
  - protected state in teal, unprotected state in slate;
  - wrong in rose, accepted in green.
- **Heavy effects,** each used once and for one meaning, all six from this video's pool:
  - `rainFall` (2-1): clock ticks falling past a `delay until` and collected by nothing: `derives null`;
  - `barrelDistortion` (2-2): a relative delay's orbit bulging outward lap after lap, the drift;
  - `duotone` (3-1): "may block" spreading up a call tree, each caller turning two-tone;
  - `radialProgressivePixelate` (5-1): a planet breaking up as it runs off an orbit that has an exit;
  - `fractalNoise` (6-1): unprotected state full of whatever was there before anything set it;
  - `lightLeak` (9-1): the flash of the epoch, the moment every planet is released.
- Code from the source carries its section reference in small type (e.g. *§3.3.2 · p. 18*); corrected code carries *corrected*; invented code carries *for example*.


**Storyboard (2026-12-11).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 85 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 13, one per slide. Chapters: Cold open, Waiting, Declaring, Never ending, Own state, Patterns, Close.
- **Runtime:** about 10:49, estimated from the script with no audio yet, including the three 4 s countdowns. That is close to the ≈ 11 min target.
- **Code highlighting:** the project's `src/pat.tsx` has an Ada + SPARK 2005 highlighter shared by the three Ravenscar videos: `--#` annotations lilac with their keywords bold, comments dim italic, pragma names and attributes gold.
- **Effects:** all six, once each, as listed above. Each was checked at full size.
  - SVG gradient fills don't survive inside an effect canvas, so the planet and sun inside `barrelDistortion` (2-2) use solid fills.
  - `lightLeak` (9-1) is masked to a soft ellipse over the orrery; unmasked it fills its whole box.
  - `fractalNoise` (6-1) runs at half opacity so the box reads as static, not white paper.
- **Deviations from the animation text:**
  - **1-1:** the `--#` line is engraved on the face of the base. A small blue label *round and round, never ending* appears on "never ending", and a lilac note *SPARK 2005 style: annotations written as `--#` comments* on "annotations". On the title the whole orrery scales down and moves below the title box.
  - **2-1:** the four tiles are a 2 × 2 grid, and the second reads *procedure*. The column has a small clock face at the top and a dashed tray at the bottom, *nothing collects them*; the caption *changes when, never what* sits under it.
  - **2-2:** the drifting planet turns rose and leaves a rose mark at each place it came to rest, further behind each notch. The counter shows *+3 ms* per lap (*for example*). A caption after "settle" reads *Each lap waits from whenever the last one finished, so the lateness adds up.*
  - **3-1:** the call tree is vertical (`Step` → `Pace` → `Wait_Until`), with the protected operation above `Step`. `Wait_Until`'s body sits under its specification, and `--# declare suspends => SO;` is a chip below. `Read_Port` joins as a side branch of `Step`, tagged *declare delay (written)* and *body hidden: the annotation is a promise*. A caption reads *Call one that delays, and you delay too: say so, all the way up.*
  - **4-1:** the rivet tags sit inside the sheet at its right edge. The closed package body is a box with a padlock outline. The no-arithmetic example is a separate dark card at the right (*for example*), and *with no globals, a task could only use up clock ticks* appears under it.
  - **4-2:** the mould is a brass block on a workbench line; a gold *10* plate drops into it and the planet arcs from it onto the empty arm. The struck `SameAsTimer` own line sits under the code card, not in place. The record is a dashed box with a planet inside, struck through.
  - **5-1:** the ring draws itself while the loop stays bracketed in the code (no bracket flying across). The gated ring's gap is on its right side, with `exit when Done;` above it. During the walk-through a label under the ring names the current step.
  - **6-1:** the task's dotted reach arcs over to the box; after the rule a green line writes `0` into it. The answer sits in the right column: *It is.*, then the reason.
  - **7-1:** the notch labels sit below the front notches and above the back ones. The clean-annotation card is at bottom right, with the `ClockTime` line struck through and faded; the corrected-comment note is small at the left.
  - **8-1:** the comet's pass circles the orrery and returns to its tether. The second comet comes in from above right, and its tether is cut with a rose bar. The template and its corrected own annotation are on two code cards at the right.
  - **8-2:** `StartTask` and the task body are one card, *package body P*. The comet is frozen mid-pass through the question; the signal lines run from the code card to the flag.
  - **9-1:** the two relaxations are gold chips under the code (*Clock: only into a constant*, *Milliseconds: only with fixed arguments*). `Task1`'s body comes in at bottom right with *end name corrected*.
  - **10-1:** the flag rises about five seconds into the recap and the comet makes its one pass then. The title card fades in over the dimmed recap.
- **Source references removed (2026-12-11, after review):** page and section numbers of the source ("p. 47", "§3.3.3.4", "A.4") were taken off every panel title and small label, so the video doesn't point to a document it never names. Panels are titled by what they show ("package Epoch", "the protected stack", "a task type").


**Video (2026-12-11).** `out/until-the-next-tick.mp4`, 9:53, 1920×1080, seven chapters. It was voiced by Clyde on eleven_v4, about 8,200 characters, with no redos.
- **Speech-to-text check:** only spellings ("raven's car", "startup", "local state").
- **Full-size frame check:** every cue and scene end at the voiced timing. Fixes: in 5-1 the *for example* tag now fades with the exiting-orbit example instead of staying on screen; in 7-1 the three captions under the orbit are staggered by 10 frames so they no longer overlap during the crossfade.
- **Player and viewer:** it plays from `deck/` and is in the viewer's SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min, 13 slides, in 10 sections. |
| **Assumed audience** | A programmer who knows some Ada and has seen SPARK's `--#` annotations (`global`, `derives`), but not its concurrency rules. |
| **Thesis** | In RavenSPARK a task is a fixed, named, never-ending loop whose timing and blocking are declared up front. It waits only for an absolute time or a single release signal. It initialises any private state it uses itself. Because all of this is written in package specifications, the checker can rule out drift, hidden blocking, start-up races and termination without seeing the whole program. |
| **One-line answer** | Declare the task type in a spec, give it a priority and its globals, end its body in a loop that never exits, and wait only `until` a time or on one named signal. |

**Pause beats (3):**
- §2: two periodic tasks, one waiting with a relative `delay Period;` (*for example*), one with `delay until Release_Time;`. After an hour, which one is still on time?
- §6: the task in package `P` reads `LocalState` every time round its loop, yet its annotation says `LocalState` is derived from nothing. Is the annotation right?
- §8: `Set_True` is called twice while the sporadic task is busy. How many more times does it run?

---

## Where the source needs correcting

1. **Wrong package name in the sporadic template (A.2.1.2, p. 42).** The comment says `T_SO will be of type Ada.Asynchronous_Task_Control.Suspension_Object`. Suspension objects come from `Ada.Synchronous_Task_Control`, as §3.1.3.2 and the example in A.2.1.3 both show. The video shows the comment corrected.
2. **Mismatched end name in the epoch example (A.4, p. 50).** `task body Task1 … end T;` should end `end Task1;`. Shown corrected.
3. **A dotted name written with an underscore (A.1, p. 41).** The template's comment refers to `Ada_Real_Time.ClockTime`; it is `Ada.Real_Time.ClockTime`, the own variable declared in §3.1.3.1. Corrected in the comment shown.
4. **The first task examples import `P.State` (§3.3.2.1, pp. 18–19).** `Timer`, `Timer2` and `ProcessWhenReady` all derive `P.State from P.State` (or `from *`), which imports it. Rule 4 on the very next page says a task may not import unprotected state. So these examples are legal only if `P.State` is protected state, and the source never shows package `P`'s annotation. The video labels `P.State` *protected in this example* where it appears, and doesn't use these examples to illustrate rule 4. For that it uses A.2.1.3, where `LocalState` is plainly unprotected.
5. **Cosmetic slips, not shown on screen.**
   - The task-body grammar spells `definining_identifier` (p. 20, and again in B.4). Any grammar shown on screen uses `defining_identifier`.
   - §3.3.1 writes `--# declare Delay;` with a capital D, and §3.3.4 writes `declare delay;`. Annotations are case-insensitive. The video uses lower case throughout.
   - A.1's `Period` is declared as a variable where a constant would do (the stopwatch and A.4 use constants). It is kept as written, since it is legal; it is noted only here.

**Additions** (not in the source):
- **Why absolute time stops drift.** The source requires absolute delays and says they make execution "deterministic" and "amenable to schedulability analysis" (p. 9). It also says the profile has no relative delays (p. 13). It doesn't spell out the drift a relative delay causes. The video explains it in pause beat 1: a relative delay is measured from whenever the task got round to asking, so every lap's late start adds up. This is standard real-time reasoning and is labelled as an explanation, not a quotation.
- **A suspension object is a flag, not a counter.** The source says a released sporadic task runs "just once and suspend[s] again unless some other process sets T_SO to True during the task body loop's execution" (p. 42). The video draws the consequence: two `Set_True` calls during one pass are worth one more run, not two. This follows from `Set_True` only ever setting the object True (§3.1.3.2).
- **Why a task may not delay inside a function or protected operation.** These are the rationale notes R9 (a delay part-way through an expression would make results depend on evaluation order) and R1 (blocking inside a protected action is forbidden by the profile). They are woven into §2.

---

## 1. Cold open: a loop that must never stop *[§2.1, pp. 8–9; §1, p. 7]*

**From the source:**
- A Ravenscar program has "a fixed set of non-terminating, library-level tasks". They share data only through protected objects, suspension objects or atomic variables, use "high-precision timing facilities" and run under "deterministic scheduling and locking policies".
- Delays must be "based on absolute time rather than relative time".
- RavenSPARK adds annotations so that the profile's errors can be shown absent "statically, without requiring a complete program closure" (p. 10).
- It is selected with the Examiner's `ravenscar` profile switch (§3.1.1, p. 11).

**What the video says:**
- "Some programs have jobs that must run forever, on time: sample a sensor every fifty milliseconds, wake when a button is pressed. Ada calls each job a task."
- "The Ravenscar profile is a strict subset of Ada tasking: a fixed set of tasks, all declared at library level, none of them ever ending, waiting only for absolute times, sharing data only through protected objects."
- "RavenSPARK goes further: annotations that let a checker prove the rules are kept before the program ever runs. This is the older SPARK style, with annotations written as `--#` comments."
- "This video is about the tasks themselves: how they wait, how they're declared, and the patterns they come in."
- Title: *Until the Next Tick*, subtitle *Tasks in RavenSPARK*.

*Animation, slide 1-1 · the orrery.*
- A dark field. A brass orrery assembles from the base upward: base, central spindle, then three empty arms swinging out to their rings, each ring graduated with small notches.
- On "a fixed set of tasks", a planet drops onto each arm, and three engraved plaques set into the base, one per beat: *fixed set of tasks*, *absolute time only*, *fixed priorities*.
- On "never ending", the planets begin to circle, each at its own speed, notch to notch.
- On "annotations", a lilac `--#` line engraves itself along the rim of the base: `--# global in out P.State;`.
- The title sets above the orrery; the planets keep a slow, steady circuit underneath.

**Terms introduced:** task, Ravenscar profile, RavenSPARK.

---

## 2. Waiting for a time *[§3.3.1, pp. 16–17; R9, R1]*

**From the source:**
- `delay_statement ::= delay until expression;` The expression must be of type `Ada.Real_Time.Time`, an absolute time.
- A delay may appear in a task body or an unprotected procedure. It may not appear in a function (R9) or a protected operation (R1).
- For flow analysis a delay is `derives null from` the values its expression reads. If those are only constants, it is "semantically identical … to a null statement". If the expression reads variables, including the clock via `Ada.Real_Time.Clock`, they must be defined but "are not otherwise used".
- The profile has no relative delays, so the `Duration` conversions are left out of `Ada.Real_Time` (p. 13).

**What the video says:**
- "A task waits with `delay until`, and only `delay until`: an absolute time on the real-time clock, not 'wait this long'."
- "You can write it in a task body or an ordinary procedure, never in a function and never inside a protected operation."
  - In a function, a pause part-way through evaluating an expression would let the result depend on evaluation order.
  - Inside a protected operation it would block while holding the lock.
- "To the flow analysis, a delay changes *when*, never *what*. It derives nothing: `derives null from` whatever the time expression reads."

*Animation, slide 2-1 · ticks that land nowhere.*
- The code card, upper left: `delay_statement ::= delay until expression;` and under it `delay until NextPeriod;` from the `Timer` body.
- Four small tiles fan out below it, each lit as it's named: *task body* ✓, *unprotected procedure* ✓, *function* ✗ (rose), *protected operation* ✗ (rose). Under each ✗, a one-line reason in small type: *evaluation order* and *blocking while locked*.
- On "changes when, never what", a narrow column opens at the right. Clock ticks fall down it as streaks (`rainFall`), past the lilac line `derives null from NextPeriod`, and nothing at the bottom collects them.
- The rain thins and stops as the line settles.

*Animation, slide 2-2 · pause: which one drifts?*
- Two small planets on two rings side by side (*for example*):
  - the left one's arm carries the label `delay Period;` (relative), with a small *not allowed in Ravenscar* tag;
  - the right one's carries `delay until Release_Time;`.
- Both rings have the same notches, 50 ms apart.
- The pause beat: the question sets beneath, the countdown ring runs, and nothing moves.
- On the answer, both planets run several laps.
  - The right one leaves every notch exactly on its mark.
  - The left one starts each lap a little late, because each lap waits a full period from whenever the work finished, and the lateness adds up. Its orbit bulges outward lap after lap (`barrelDistortion`), and its arrival marks fall further behind the notches. A small counter beside it reads *+3 ms, +6 ms, +9 ms…* (*for example*).
- The bulge eases out as the answer finishes, leaving the right planet on its marks in green.

**Terms introduced:** `delay until`, `Ada.Real_Time.Time`, absolute delay.

---

## 3. Saying that you block *[§3.3.1, p. 17; §3.3.4, p. 30; R10, R12]*

**From the source:**
- A procedure (not a task body) that contains a delay must say so: `procedure Wait_Until (T : in Ada.Real_Time.Time); --# derives null from T; --# declare Delay;`. The body is `delay until T;`.
- "The delay annotation is transitive and must be propagated up the call tree" (R10). It lets blocking be detected "without requiring access to the entire program call tree".
- A procedure that suspends on a suspension object says `--# declare suspends => SO;`.
- Functions may not suspend or delay at all (R9). A protected operation may not call a procedure that delays or suspends (§3.3.3.8 rule 4, p. 28).
- The `delay` property can also mark procedures with hidden bodies that may block, for example in input/output (p. 30).

**What the video says:**
- "If an ordinary procedure might wait, it has to admit it in its specification: `declare delay`, or `declare suspends`, naming what it waits on."
- "And the admission travels. Any procedure that calls one that delays is itself a procedure that delays, and must say so too, all the way up."
- "That's what lets the checker spot a blocking call inside a protected operation from the specifications alone, without reading every body in the program."
- "If a body is hidden, say it's hand-written input or output, the checker can't look inside, so the annotation is your promise."

*Animation, slide 3-1 · the stain that climbs.*
- `Wait_Until`'s real specification on a code card, with its `--# declare delay;` line lit lilac.
- To its right, a small call tree drawn as nodes and lines: `Wait_Until` at the bottom; above it `Pace` (*for example*); above that `Step` (*for example*); and, in a separate branch at the top, a teal box `protected operation`.
- On "the admission travels", each node from the bottom up turns two-tone (`duotone`, slate and gold), and its own small `declare delay` tag appears beside it as it changes.
- On "inside a protected operation", a dashed call line from the teal box down to `Step` turns rose, with *blocking call: rejected*.
- On "hidden", a final node with a padlock outline, `Read_Port` (*for example*), takes its two-tone only from its written tag, with *promise* in small type.

**Terms introduced:** `declare delay`, `declare suspends`, potentially blocking operation.

---

## 4. Declaring a task *[§3.3.2.1, pp. 17–19; R11, R13–R15]*

**From the source:**
- A task is "an autonomous 'main program'". It is never called or explicitly started; it "runs continuously after the associated task object is activated".
- Task types must be declared in a package specification, in the visible or private part (R11). The checker needs the type's `global` annotation where each task object is declared, to check priority ceilings and that tasks don't share unprotected state.
- The rules:
  1. a priority pragma is required, with a static argument containing no operators (R13, R14);
  2. a `global` annotation is mandatory (R15);
  3. a `derives` annotation is needed for information-flow analysis;
  4. no importing unprotected state (covered in §6);
  5. the only declare property is `Suspends`, mandatory if the task suspends.
- The first example:
  ```ada
  task type Timer
  --# global in out P.State;
  --# derives P.State from P.State;
  is
     pragma Priority (10);
  end Timer;
  ```

**What the video says:**
- "A task is a little main program that runs alongside the others. Nobody calls it and nobody starts it: once its object exists, it runs."
- "You write a task type, and it must sit in a package specification. That's so the checker can see what every task touches, its globals, without opening any package body."
- Three requirements, one per beat:
  - **a priority:** a plain static value, no arithmetic in the pragma (put a computed value in a constant instead);
  - **globals:** a task with none could do nothing but use up clock ticks;
  - **derives:** if you want information-flow analysis.
- "`P.State` here is protected state; that matters, as we'll see."

*Animation, slide 4-1 · the maker's drawing.*
- The `Timer` declaration on a code card, drawn as an orrery maker's working drawing: a cream sheet with a thin ruled border and a title block reading *task type Timer · package spec*.
- On "it must sit in a package specification", a small outline of a package spec frames the sheet, and a dim package body beside it stays closed: *not needed*.
- On each requirement, a brass rivet sets into the sheet's margin beside its line: gold beside `pragma Priority (10);`, lilac beside `--# global …`, lilac beside `--# derives …`. Each rivet has a one-word tag: *required*, *required*, *for flow analysis*.
- On "no arithmetic", a ghost line `pragma Priority (5 + 5);` (*for example*) appears under the pragma and is struck through in rose, with `Ten : constant := 5 + 5;` → `pragma Priority (Ten);` beside it in green (*for example*).
- On "protected state", `P.State` gains a small teal outline: *protected in this example*.

**From the source (4-2):**
- Discriminants must be static, discrete and without defaults. A named subtype must supply them before any object is declared (R17).
- A task object is an own variable and must appear in its package's own annotation as `own task`, announced with its *type*, not its subtype (R18). This lets the checker find every task instance from specifications alone.
- "The modifiers … only affect the immediately adjacent identifier": `--# own in X, Y : Integer;` makes only `X` mode `in`.
- Task objects must be declared directly in library-level packages, never as part of a composite type, a parameter or a function result (R35).

**What the video says (4-2):**
- "A discriminant lets one type serve several tasks, say with different priorities. But you can't declare an object from the bare type: name a subtype with the values first."
- "Each task object is a package-level variable, so it goes in the package's own annotation, marked `task`, and announced with its type, not its subtype. From that line alone, the checker knows every task in the program."
- "Careful with modifiers: in an own annotation, a word like `in` reaches only the next name."
- "And tasks live at library level, never inside a record or passed as a parameter: the set of tasks is fixed."

*Animation, slide 4-2 · one type, many planets.*
- `Timer2 (Pr : System.Priority)` with `pragma Priority (Pr);` on a code card. Below it, three lines appear in turn:
  - `subtype SameAsTimer is Timer2 (10);`
  - `TheTimer : SameAsTimer;`
  - `--# own task TheTimer : Timer2;`
- Beside the code, a mould on the orrery's workbench casts a planet sized by its priority: a `10` plate drops in and a planet of that size rolls onto an empty arm of the orrery.
- On "the type, not the subtype", `Timer2` in the own annotation lights green, and a ghost `SameAsTimer` in its place is struck through in rose.
- On "a modifier only reaches the next name", a separate line `--# own in X, Y : Integer;` appears. A short gold bracket from `in` spans only `X`; `Y` stays plain, with *not `in`* beside it.
- On "only at library level", a small record outline with a planet inside it is struck through in rose: *not inside records, parameters or results*.

**Terms introduced:** task type, task subtype, task object, `own task`.

---

## 5. A body that never ends *[§3.3.2.4, p. 20; R19, R20]*

**From the source:**
- One body per task type. It may be in the package body or a separate subunit.
- If the type's annotation mentions abstract state that is refined in the package body, the body needs a second annotation in terms of the constituents: `global` and possibly `derives`, but no proof contexts or declare annotation (R19).
- "The last statement of a task body must be a plain loop with no exit statements" (R20). Task termination would lead to implementation-defined behaviour.
- The example:
  ```ada
  task body Timer
  is
     NextPeriod : Ada.Real_Time.Time;
  begin
     NextPeriod := Epoch.TimerStart;
     loop
        delay until NextPeriod;
        P.ProcessTheState;
        NextPeriod := NextPeriod + Epoch.TimerPeriodicity;
     end loop;
  end Timer;
  ```

**What the video says:**
- "One body per task type: set-up first, then a loop. And the loop is the last thing in the body. A plain loop: no `exit`, no `while`, no way out."
- "What happens when a task ends is left to the implementation, so RavenSPARK makes ending impossible to write."
- "If the package hides its state behind an abstraction, the body repeats its globals in terms of the hidden parts, just as a procedure body would."
- Walk through `Timer`: start at a time from a shared start-up package, wait until it, do the work, advance by one period, go round again.

*Animation, slide 5-1 · a ring with no gate.*
- `task body Timer` on a code card, with `loop … end loop` bracketed in gold.
- Beside it, one orrery arm and its ring, drawn large. The bracket's shape lifts off the code and becomes the ring: closed, graduated, no break.
- On "no way out", a second ring appears below it (*for example*), with a small gap labelled `exit when Done;`. Its planet runs round once, reaches the gap, flies off the end and breaks up into coarse blocks spreading from its centre (`radialProgressivePixelate`), with *implementation-defined* in rose.
- The broken ring fades. The closed ring above keeps its planet circling.
- On the walk-through, the code lines light in turn as the planet waits at a notch (`delay until NextPeriod`), flashes (`P.ProcessTheState`), and moves to the next notch (`+ Epoch.TimerPeriodicity`).

**Terms introduced:** task body, plain loop, second (refined) annotation.

---

## 6. State that's yours alone *[§3.3.2.1 rule 4, p. 19; A.2.1.3, pp. 42–43; R16]*

**From the source:**
- Rule 4: "A task (other than the environment task) may not import unprotected state variables; furthermore, the unprotected variables it exports may not appear in the initializes clause of the package in which they are declared." So "a task is solely responsible for initializing any unprotected state that it uses", which "is sufficient to avoid race conditions during elaboration".
- R16: library-level tasks may start before all elaboration code has run, so a task importing state that elaboration initialises could read it first.
- The example, A.2.1.3:
  ```ada
  task type TT
  --# global    out LocalState, -- may not import unprotected LocalState
  --#               SO;
  --# derives LocalState,
  --#         SO         from ;
  --# declare suspends => SO;
  ...
  task body TT is
  begin
     LocalState := 0; -- a task is responsible for initializing unprotected state it uses
     loop
        Ada.Synchronous_Task_Control.Suspend_Until_True (SO);
        LocalState := LocalState + 1;
     end loop;
  end TT;
  ```

**What the video says:**
- "Tasks can start running before the program has finished setting up its packages. So if a task reads a variable that package start-up is meant to initialise, it might read it first."
- "RavenSPARK's answer is simple: a task may use unprotected state, but only state that it alone sets up. It may not import it, and that state can't be initialised anywhere else."
- **Pause beat 2:** "This task reads `LocalState` every time round its loop, yet its annotation says `LocalState` is derived from nothing. Is the annotation right?"
  - *Answer:* yes. The body sets `LocalState` to zero before the loop, so every value it later reads was made inside the task. No value comes in from outside; that's exactly what the rule asks for. And since nothing else initialises it, there's no start-up race to lose.

*Animation, slide 6-1 · noise before the first write.*
- A slate box labelled `LocalState` sits beside a small planet on its arm.
- On "might read it first", the box fills with shifting static (`fractalNoise`): *whatever was there*. A dotted arrow from the planet reaches into the box before a separate *package start-up* bar along the bottom has finished filling: *read too early*, in rose.
- On "only state that it alone sets up", the static clears. A short line from the planet writes `0` into the box before the planet starts its first lap, and the package start-up bar no longer touches the box.
- The pause beat: the real `TT` declaration and body on two code cards (*A.2.1.3 · pp. 42–43*), with `derives LocalState … from ;` and `LocalState := LocalState + 1;` both outlined. The countdown ring runs, and nothing moves.
- On the answer, `LocalState := 0;` lights green. A small arrow loops from the `+ 1` line back to that zero, inside the task's own outline: *every value made here*.

**Terms introduced:** unprotected state, elaboration race.

---

## 7. The periodic task *[A.1, p. 41]*

**From the source:**
- A periodic task runs at set intervals, controlled by a `delay until` with an absolute time. The first time comes from the clock or, more usually, from a program-wide start time in an epoch package.
- The template:
  ```ada
  task body T
  is
     Release_Time: Ada.Real_Time.Time:= Epoch.T_Start;
     Period : Ada.Real_Time.Time_Span :=
                Ada.Real_Time.Milliseconds(50);
  begin
     <initialisation code>
     loop
        delay until Release_Time;  -- deterministic release
        Do_Periodic_Work;
        Release_Time := Release_Time + Period;
     end loop;
  end T;
  ```
- If the first release were instead `Ada.Real_Time.Clock`, the task type's annotation would have to import `Ada.Real_Time.ClockTime`, "probably deriving null from it".

**What the video says:**
- "Here's the shape every periodic task takes: one release time, one period, one loop."
- "Wait until the release time, do the work, then add one period to the *previous release time*, not to the clock. That's what keeps it on its marks."
- "Start from a shared start time, not from reading the clock, and the task's annotation stays clean: no clock in its globals."

*Animation, slide 7-1 · notch to notch.*
- The template on a code card (*A.1 · p. 41*, comment *corrected*).
- Beside it, one ring of the orrery, enlarged, with notches labelled `T_Start`, `+50 ms`, `+100 ms`, `+150 ms`.
- The three loop lines light in turn as the planet moves:
  - it rests at a notch on `delay until Release_Time;`;
  - a small brass flash shows on `Do_Periodic_Work;`;
  - a thin gold arc measures exactly one period from *that notch* to the next on `Release_Time := Release_Time + Period;`.
- On "not to the clock", a ghost arc from where the planet finished its work (a little past the notch) is drawn in rose and struck through: *not from now*.
- On "no clock in its globals", the task type's annotation appears small below. A ghost `in Ada.Real_Time.ClockTime` line fades out of it.

**Terms introduced:** periodic task, release time, period.

---

## 8. The sporadic task *[A.2.1, pp. 41–43; §3.3.2.1 rule 5, p. 19; R12]*

**From the source:**
- A sporadic task is "released by some external stimulus rather than by the passing of time". The simplest release is a suspension object, "a kind of flag or semaphore".
- The task's type declares the object it waits on: `--# declare suspends => T_SO;`. Rule 5: this is mandatory whenever a task suspends, on a protected entry or with `Suspend_Until_True`. Several objects use the aggregate form `declare Suspends => (SO1, SO2, PO1);`.
- The suspension object is "just an export from the task", "never … an import": it affects only *when* the task runs.
- The body:
  ```ada
  loop
     Ada.Synchronous_Task_Control.Suspend_Until_True (T_SO);
     Do_Aperiodic_Work;
  end loop;
  ```
  Some other thread releases it with `Ada.Synchronous_Task_Control.Set_True (P.T_SO);`.
- R12: naming the object in the specification lets the checker confirm, at the main-program level, that no two tasks wait on the same object, which the profile forbids.
- A task can also wait on a protected object's entry, which can carry data (A.2.2).

**What the video says:**
- "Not every task runs on a timer. A sporadic task waits for something to happen. The simplest signal is a suspension object: a flag that is either true or false."
- "The task waits with `suspend until true`. Someone else calls `set true`. The task wakes, the flag drops back to false, it does its work and comes round to wait again."
- "Its type must name what it waits on: `declare suspends`. That's how the checker makes sure no two tasks ever wait on the same flag, a rule of the profile, checked from specifications alone."
- "To the flow analysis, the flag only says *when*. It's an export of the task, never an import."
- One line: "A task can also wait at a protected object's entry, which can hand it data as it wakes."
- **Pause beat 3 (slide 8-2):** "`Set_True` is called twice while the task is busy. How many more times does it run?"
  - *Answer:* once. A suspension object holds true or false, not a count. The first call sets it true and the second changes nothing. When the task comes round, it finds the flag up, runs once more and lowers it. If every signal matters, a suspension object is the wrong tool.

*Animation, slide 8-1 · the comet on its tether.*
- At the orrery's edge, a comet sits parked on a short tether hooked to a small signal flag, lowered. The flag is labelled `T_SO`.
- The template's `declare suspends => T_SO;` line lights lilac beside it.
- On "someone else calls set true", a thin line from a planet's arm (*another task*) reaches the flag and raises it. The tether slips, the comet makes one long pass across the orrery, and the flag drops itself as it leaves (*`Suspend_Until_True` resets it*).
- On "no two tasks", a second comet tries to hook onto the same flag. Its tether is cut in rose: *one waiter per object*.
- On "only says when", a small flow note sets under the flag: `T_SO` → *export only*.

*Animation, slide 8-2 · pause: two signals, one flag.*
- Package `P` and its body from A.2.1.3 on two code cards: `StartTask` calling `Set_True (SO)`, and the task body's loop.
- The comet is mid-pass (*busy*), and the flag is down.
- The pause beat: the question sets beneath, the countdown ring runs, and nothing moves.
- On the answer, two quick `StartTask` flashes reach the flag. The first raises it; the second finds it already up and does nothing, with a small rose *already True*. The comet finishes its pass, finds the flag up, makes exactly one more pass, drops the flag, and parks. A tally beside it reads *2 signals → 1 run*.

**Terms introduced:** sporadic task, suspension object, `Suspend_Until_True`, `Set_True`, `declare suspends`.

---

## 9. Starting together *[A.4, pp. 49–50; §3.1.3.1, p. 13; R2, R3]*

**From the source:**
- A common pattern sets each periodic task's first release to a fixed offset from one baseline start time, the "Epoch". Without it, each task starts as soon as it is activated.
- RavenSPARK relaxes two SPARK rules to make this possible:
  - `Ada.Real_Time.Clock` may initialise a constant directly in a library-level package (R2): "too useful to prohibit";
  - `Milliseconds` and the other conversion functions may be used in elaboration code when their arguments are static (R3).
- The package:
  ```ada
  package Epoch
  is
     StartTime  : constant Ada.Real_Time.Time := Ada.Real_Time.Clock;

     StartTask1 : constant Ada.Real_Time.Time := StartTime +
                             Ada.Real_Time.Milliseconds (10);
     StartTask2 : constant Ada.Real_Time.Time := StartTime +
                             Ada.Real_Time.Milliseconds (20);
     StartTask3 : constant Ada.Real_Time.Time := StartTime +
                             Ada.Real_Time.Milliseconds (30);

     Task1Period : constant Ada.Real_Time.Time_Span :=
                              Ada.Real_Time.Milliseconds (7);
     Task2Period : constant Ada.Real_Time.Time_Span :=
                              Ada.Real_Time.Milliseconds (19);
     Task3Period : constant Ada.Real_Time.Time_Span :=
                              Ada.Real_Time.Milliseconds (23);
  end Epoch;
  ```
- `Task1`'s body starts from `Epoch.StartTask1` and adds `Epoch.Task1Period` (shown with `end Task1;`, *corrected*).

**What the video says:**
- "To start a set of tasks in step, read the clock once, into a constant, and measure every start time from it."
- "Plain SPARK doesn't let you call functions while packages are being set up. RavenSPARK makes two exceptions: the clock, but only into a constant, and the millisecond conversions, but only with fixed arguments."
- "Because these are constants, they never show up in any task's annotations. Nobody knows the actual value of the start time, but everybody knows 'start time plus ten milliseconds'."
- Walk through: three tasks released at 10, 20 and 30 ms after the start, then running every 7, 19 and 23 ms.

*Animation, slide 9-1 · the alignment.*
- The `Epoch` package on a code card, the `Clock` line lit gold.
- The orrery, now with three planets, all lined up along one spoke: *StartTime*.
- On "read the clock once", a flash of warm light washes across the orrery from the aligned spoke (`lightLeak`), and *StartTime* engraves itself on the base.
- On "10, 20 and 30 ms", the planets release one after another, each from its own offset notch, as `StartTask1`, `StartTask2` and `StartTask3` light in the code.
- On "every 7, 19 and 23 ms", each ring's notch spacing sharpens to its own period, and the three planets settle into their different speeds.
- `Task1`'s body slides in small beneath, with its last line `end Task1;` and a *corrected* tag.

**Terms introduced:** epoch, coordinated start-up.

---

## 10. Outro *[recap]*

**What the video says:**
- Recap card:
  - **wait:** only `delay until` an absolute time; never in a function or protected operation;
  - **admit it:** `declare delay` and `declare suspends`, passed up the call tree;
  - **declare:** task type in a spec, a static priority, its globals, a task object announced as `own task` with its type;
  - **never end:** the body's last statement is a plain loop;
  - **your own state:** a task initialises any unprotected state it uses;
  - **patterns:** periodic from an epoch; sporadic on one suspension object, a flag, not a count.
- "A RavenSPARK task is a promise written down in advance: what it touches, what it waits for, and that it will still be going round long after everything else has started."
- Title card.

*Animation, slide 10-1 · the full orrery.*
- The recap rows fill in on the left, one per beat.
- On the right, the whole orrery runs: three planets on their own periods, each leaving its notches on time, and the comet parked at the edge. A single signal releases the comet for one pass.
- The title card fades in over the base.

---

## Corrections and additions

1. In A.2.1.2, the suspension object's package is `Ada.Synchronous_Task_Control`, not `Asynchronous`. Shown corrected.
2. In A.4, `task body Task1` ends `end Task1;`, not `end T;`. Shown corrected.
3. In A.1, `Ada_Real_Time.ClockTime` should be `Ada.Real_Time.ClockTime`. Shown corrected.
4. The `Timer` examples of §3.3.2.1 import `P.State`, which rule 4 allows only if `P.State` is protected. The source doesn't show `P`'s annotation. The video labels it protected and illustrates rule 4 with A.2.1.3 instead.
5. *(Cosmetic, not shown.)* `definining_identifier` in the task-body grammar; `declare Delay` versus `declare delay`; A.1's `Period` declared as a variable.
6. *(Additions.)*
   - Why relative delays drift.
   - Two `Set_True` calls during one pass are worth one run.
   - The reasons, from the rationale notes, that functions and protected operations can't delay.

## Open decisions

- **The title.** Alternatives: *Round and Round, On Time*; *Never Late, Never Done*.
- **`Timer` and `P.State`.** Keep `Timer` with a *protected in this example* label (current plan), or replace the first example with `TT` from A.2.1.3 throughout.
- **How much of the declaration grammar to show.** The plan shows code, not the grammar rules, in 4-1. The `task_type_declaration` grammar could appear small in a corner if a reference feel is wanted.
- **The second annotation (R19).** It gets one sentence in §5, without an example of refined state, because the source gives none for task bodies. An invented example labelled *for example* could be added if the point needs showing.
- **The drift counter in 2-2.** The *+3 ms, +6 ms…* figures are illustrative. They could be dropped in favour of the picture alone.
