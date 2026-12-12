# Read Twice, Different Answer *(working title)*
### Flow analysis and proof in RavenSPARK: the main program as the map of the whole program, shared variables that change between reads, one pure write per sequence, whole-program flow and the missing task, converting a sequential program, and what can still be proved

*An outline for a presentation of part of "The SPARK Ravenscar Profile", Issue 1.9 (12 October 2010), read from `material/ravenscar-guide.pdf` (a 60-page browser print):*
- *§3.3.5, the main subprogram (pp. 30–31);*
- *§3.4, flow analysis: communicating protected variables, thread-level flow, program-wide flow (pp. 31–34);*
- *§3.5, converting existing sequential SPARK programs (p. 34);*
- *§3.6, proof support: run-time checks and partial correctness (pp. 34–35);*
- *the design-rationale note on program termination in Appendix C (R34, p. 57); the stopwatch's partition annotation (§4.1, p. 38) as a one-line preview only; the profile summary in §2.1–2.3 (pp. 8–10) for the refresher.*

*Nothing was compiled or analysed: there is no Examiner on this machine, so the code and annotations are reviewed, not run.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "this section" or "this page". It names no people or publications, and doesn't mention other videos. It opens with a short refresher of what Ravenscar and RavenSPARK are, and recaps `global` and `derives` in one line, so it needs nothing before it.
- **Nothing on screen points to the source.** No page numbers, section numbers or rationale numbers appear in any panel or label. Panels are titled by what they show (*the main program*, *a swap through a shared variable*, *a protected body with postconditions*). The page tags in this outline are production notes only.
- **The annotation style is dated.** The code uses the SPARK 2005 `--#` comment annotations, checked by the SPARK Examiner. The video says so once, in 1-1, and then presents the rules as they are written.
- **Reviewed, not run.** Code on screen is real code from the source. Examples invented for the video are labelled *for example*.
- **Voicing:**
  - Ravenscar is "Ravens-car"; RavenSPARK is "Raven spark"; SPARK is "spark".
  - `--# main_program;` is "the main program annotation"; `--#` is never spoken.
  - `SetTo` is "set to"; `StartButton` is "start button"; `TheStoredData` is "the stored data"; `CallCount` is "call count"; `IncBy` is "inc by"; `InitVal` is "init val".
  - `X~` / `CallCount~` is read "the old value of X" / "the old value of call count".
  - `derives Y from X, T` is read "Y is derived from X and T".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.

**Animation.** Nine sections, 12 slides: §2, §6 and §8 have two each. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided** (grep of every outline):
  - control towers and flight strips, railways and points, airlocks, stamps, doorways;
  - the piano roll, the potter's wheel and kiln, asterisk footnotes;
  - the bell tower, the apothecary jars and the orrery (the earlier Ravenscar videos), and the kiosk, the dovecote and the stopwatch cutaway (kept for the three neighbouring ones);
  - survey stakes and fences.
  - "Irrigation", "sluice", "watershed" and "tracer dye" appear in no earlier outline. "Basin" and "channel" appear only as passing words, never as a device; "dye" appears only as plot colouring.
- **Recurring element** (deliberate): **the irrigated valley, with tracer dye.**
  - Each variable is a **basin**; each statement or `derives` clause is a **channel** that carries water from basins into a basin. Information flow is **dye**: a drop of colour put into an input basin shows everywhere that input can reach.
  - Each task, and each interrupt handler, is a **field** of the valley with its own channels (tasks in blue, handlers in orange).
  - A basin of private state sits inside one field. A **shared basin** (a communicating protected variable, teal) sits between fields, and any field's channel can refill it at any moment, so every time you draw from it the water may be new.
  - A protected variable with a mode is a **weir to the river**: water only leaves (or only arrives), so no field can pass dye to another through it.
  - The **main program's partition annotation** is the **watershed map** of the whole valley, drawn on parchment at the head of the valley, saying which inputs colour which basins.
  - The valley appears in 1-1, is mapped in §2, flooded with dye in §6, and seen whole in the outro.
- The countdown ring is used for the three pause beats. Colours (the series palette):
  - tasks blue, protected objects and shared basins teal, `--#` annotations lilac, priorities and pragmas gold, interrupts orange, the clock slate;
  - wrong in rose, legal or proved in green.
- **Heavy effects,** each used once and for one meaning, all six from this video's pool:
  - `wave` (4-1): the surface of shared basin `T` disturbed by another field's inflow between `Swap`'s write and its read;
  - `rings` (5-1): each pure write to a shared basin spreading rings across the valley, where another field can catch the value before the next write;
  - `saturation` (6-1): tracer dye from `A` deepening basin by basin through the transitive closure, until `D` is fully coloured;
  - `linearProgressiveBlur` (6-2): the part of the valley that was never brought into the program fading from view, edge first;
  - `lut` (7-1): the same valley re-read through a new colour table, a sequential program seen as a one-task concurrent one;
  - `halftoneLinearGradient` (8-1): a proof's certainty breaking into dots and thinning out where it reaches a shared basin.
- Real code carries a short descriptive title (*the main program*, *a swap through a shared variable*); invented code carries *for example*.


**Storyboard (2026-12-11).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 79 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 12, one per slide. Chapters: Cold open, The map, Shared variables, The whole program, Proof, Close. Motif file `video/src/valley.tsx` (basins, channels, fields, sluice, weir, the parchment map, the real code); scenes in `video/src/scenes/a.tsx`–`e.tsx`.
- **Runtime:** about 10:01, estimated from the script with no audio yet, including the three 4 s countdowns and the chapter cards. That's on the ≈ 10 min target.
- **Effects:** all six, once each, on the slides allotted, each checked at full size: `wave` (4-1, `T`'s surface while the other task pours in), `rings` (5-1, ripples in a spreading teal band per blind write), `saturation` (6-1, `B`, `C`, `D` deepening from grey in turn), `linearProgressiveBlur` (6-2, task 4 blurring from its far edge), `lut` (7-1, the valley first seen through an old-map sepia table, which fades to the series colours), `halftoneLinearGradient` (8-1, the green band of certainty breaking into dots at `Y := T`).
- **Nothing on screen points to the source:** no page, section or rationale numbers; panels are titled by what they show.
- **Deviations from the animation text:**
  - **1-1:** the fields carry no "task" labels (the shared basin is labelled *shared*); small labels *wrote blue* / *read back: green* mark the two moments; a three-line card (Ravenscar, RavenSPARK, the `--#` style) stands in for the outline's spoken-only refresher.
  - **2-1:** the code card is the real main program with its end-of-line comments trimmed; the side tags read *← whole program* and *← main program alone*.
  - **2-2:** the map's three icons sit in one row with the stream name `FirstFloorFire` (a real stream name from the source) on the line below; the valley under it is two task fields and one spring.
  - **3-1:** the weir's label `own protected out Port` sits beside it, and the port caption sits above task 3, so neither collides with the closing caption.
  - **4-1:** the corrected annotation is shown by rewriting lines 2–3 of the same card, tagged *corrected annotation, as given*; a small green *writes T in between* label marks the other task's pour.
  - **5-1:** `P` is drawn from above as a round pool with three faint fields; *saw 10* / *saw 20* labels appear under the fields the rings reach; the *for example* card's comment was dropped and its title carries *for example*. The `rings` effect paints bright ripple lines inside a spreading teal band (a full white disc read as a blob).
  - **6-1:** the "channel maps slide together" beat is a lilac dashed outline drawn round all three fields (*joined*), with the outer fields nudged inward; the map shows *claimed* and *computed* lines with a green tick.
  - **6-2:** the context clause is an invented four-package `with` (*for example*); the struck package is the fourth; task 4 blurs and fades to a dashed outline; the stopwatch preview is its first five annotation lines, comments omitted.
  - **7-1:** the sequential main program is invented (*for example*, `Sensors.State`, `Display.State`); the main thread is a slate field with a dashed loop path; the start-up bar fills before the figure walks.
  - **8-1:** the band of certainty is a vertical green bar beside the code card; the drafted posts are a separate card (*for example*); the exception field shows a figure turning rose.
  - **8-2:** the protected body is split over two cards (*… continued*); the two fields are drawn as side-view tanks (levels for `0`, `InitVal`, *old value* and `+ X`); the teal fence is drawn round both cards and tanks.
  - **9-1:** recap rows are shortened to one line each so they don't wrap; the valley sits right, at half scale.


**Video (2026-12-11).** `out/read-twice-different-answer.mp4`, 9:00, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 7,600 characters, with no redos.
- **Speech-to-text check:** only spellings ("raven spark", "outport", "runtime").
- **Full-size frame check:** every cue and scene end at the voiced timing. Fixes:
  - in 2-2 the `pragma Priority (10);` tag sits above the map on a dark backing; on the parchment it was gold on cream and its text ran past its box;
  - in 7-1 the main program's walking loop is lower and flatter, so the figure no longer crosses the `Display.State` label at the top of its lap.
- **Player and viewer:** it plays from `deck/` and is in the viewer's SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 12 slides, in 9 sections. |
| **Assumed audience** | A programmer who knows some Ada and has seen SPARK's `--#` annotations (`global` names what a subprogram touches; `derives` says which outputs come from which inputs), but not how they work when several tasks share data. |
| **Thesis** | In sequential SPARK a variable holds whatever you last put in it, so flow analysis can follow values from the top of a subprogram to the bottom. Once tasks share a variable, another task can change it between your write and your read. RavenSPARK keeps flow analysis sound by treating every read of a shared variable as a fresh input and allowing only one blind write per sequence. It then adds a whole-program flow relation, claimed by the main program and computed by joining every task and handler together. Proof still works for everything that doesn't depend on shared state. |
| **One-line answer** | Every read of a shared variable is a new input; write it once; let the main program state the whole program's flow; and prove what doesn't depend on another task's timing. |

**Pause beats (3):**
- §4: `Swap` exchanges `X` and `Y` through a shared variable `T`, annotated `derives Y from X & X from Y & T from X`. Is that annotation right?
- §5: `SetTo (10); Modify; SetTo (20); SetTo (30); Get (X);` on a shared variable. In sequential SPARK the first three statements would only be "ineffective". Why is this sequence illegal here?
- §6: Task 1 derives `B` from `A`, Task 2 derives `C` from `B`, Task 3 derives `D` from `C`. Can `A` affect `D`?

---

## Where the source needs care

No outright errors were found in these pages. Three points need care:

1. **"Context clause" against "closure" in the main-program rules (§3.3.5, p. 31).** Rule 2 talks about every package "in the transitive closure of the main subprogram", but rule 4 says the plain loop is needed "if the main program's context clause does not include any packages which declare task objects". Read literally, a program whose only task sits in a package reached indirectly, not named in `Main`'s own context clause, would still have to end in a loop. The rationale (R34, p. 57) states the real intent: "at least one plain loop in the program, either in a task or in the main program itself". The video states the rule by its intent (no tasks anywhere in the program, so the main program must loop) and doesn't quote rule 4's wording.
2. **The proved `Accumulator` can overflow (§3.6.2, p. 35).** `IncBy` computes `CallCount + 1` and `TheStoredData + X` with no precondition. Its postconditions are fine as functional statements, but the run-time-check conditions the source itself recommends generating (§3.6.1) can't be discharged as written: nothing stops either sum exceeding `Integer'Last`. The video shows the body as written and adds one line in small type: *as written, the overflow checks on `IncBy` need a precondition*.
3. **A wrapped comment in the stopwatch's partition annotation (p. 38).** The print breaks `-- this is a user-defined, interrupt stream name` across two lines, leaving `name` alone. Only the annotation's first lines are shown, as a preview, so the comment is omitted there.

**Additions** (not spelled out in the source):
- **Why a suspension object turns into an input only at the whole-program level.** Inside a task, suspending on an object only changes *when* the task runs, so the object is never an input to the task's own `derives`. At the whole-program level it is added as an input to everything the task produces, because whether those values ever appear depends on someone releasing the task. The source gives both rules (pp. 14, 33) but not the reason they differ; the video gives it in one line.
- **The transitive closure, said plainly.** "Keep following channels until nothing new is reached." The source gives the A→B→C→D example; the video uses it as pause beat 3.
- **The overflow caveat on `IncBy`** (point 2 above).

---

## 1. Cold open: read twice, different answer *[§2.1–2.3, pp. 8–10; §3.4, p. 31]*

**From the source:**
- A Ravenscar program is "a fixed set of non-terminating, library-level tasks" that share data only through protected objects, suspension objects or atomic variables (p. 8).
- RavenSPARK adds annotations so that the profile's errors can be shown absent statically, and "additional, partition-wide forms of analysis" are introduced (p. 10).
- Flow analysis of sequential code is "modified to capture the essential volatility of shareable protected variables whose values can be changed by other program threads at any time" (p. 31).

**What the video says:**
- "In ordinary code, if you write a value into a variable and read it straight back, you get what you wrote. With several tasks sharing that variable, you might not: another task can write in between."
- "Ravenscar is a strict subset of Ada tasking: a fixed set of never-ending tasks, sharing data only through protected objects. RavenSPARK adds annotations so a checker can prove the program keeps the rules, before it runs. This is the older SPARK style, with annotations written as `--#` comments."
- "SPARK's flow analysis follows every value from input to output: `global` names what a subprogram touches, `derives` says which outputs come from which inputs. This video is about what that analysis has to change when variables are shared, and what can still be proved."
- Title: *Read Twice, Different Answer*, subtitle *Flow analysis and proof in RavenSPARK*.

*Animation, slide 1-1 · the valley.*
- A dark field. A valley draws itself from the top down: three terraced fields side by side, each with a small basin inside it, and between the fields one larger teal basin, fed by short channels from all three.
- On "write a value", a blue drop of dye falls into the shared basin from the left field's channel; the basin tints blue. On "read it straight back", the left field draws from it, and in the same moment the right field's channel pours in green: the water the left field draws comes out green.
- On "`global` … `derives`", two lilac lines write themselves on a parchment strip pinned at the head of the valley: `--# global in out P.State;` and `--# derives P.State from P.State;`.
- The title sets above the valley; the water in the shared basin keeps a faint, slow shimmer underneath.

**Terms introduced:** task, Ravenscar profile, RavenSPARK, flow analysis, `global`, `derives`.

---

## 2. The main program draws the map *[§3.3.5, pp. 30–31; R34, p. 57]*

**From the source:**
- In sequential SPARK the main program "provides the start point for the algorithm" and is where "the linkable closure of the program is calculated". In a Ravenscar program most of the work is in the tasks; the main program's context clause "still performs the vital role of defining what components form the overall program", but its body "may just be a single null statement".
- With the `ravenscar` profile selected, `--# main_program;` must be followed by a *partition annotation*: at least a moded `global`, optionally a `derives`, describing "the overall information flow of the entire partition".
- The partition annotation must mention every own variable in the `global` of every task, every interrupt handler and the environment task, in every package in the program's closure; and, for each protected object with an interrupt handler, its interrupt stream names (or the object's own name if it has none).
- The main program must declare a priority with a literal or constant value.
- If there are no tasks, the main program's body must end in a plain loop with no `exit`, so the program never terminates (R34).
- The example (p. 31):
  ```
  with P;           -- P is the only other package in the program closure and declares a task
  --# inherit P;
  --# main_program; -- main program annotation
  --# global in out P.State; -- partition annotation follows main_program
  --# derives P.State from P.State;
  procedure Main
  --# derives ; -- this is the flow relation for the environment task only
  is
    pragma Priority (10); -- a priority is mandatory and must appear here
  begin
     null; -- all the real work is done somewhere else, in this case by the task in package P
  end Main;
  ```

**What the video says:**
- "In a concurrent program the main program does almost nothing. Its body can be a single `null`. All the work is in the tasks."
- "But it still decides what the program *is*: the packages it names are the packages in the program. Leave one out and you have a different program."
- "So RavenSPARK gives it a second job. After the main program annotation comes a *partition annotation*: a `global` and `derives` for the whole program, every task and every interrupt handler together."
- "Notice the two `derives`. The one after the main program annotation is for the whole program. The one on `procedure Main` is just for the main program's own thread, which here does nothing, so it derives nothing."

*Animation, slide 2-1 · a null body.*
- The real `Main` code card, upper left, typed in line by line.
- On "a single `null`", the body line `null;` lights; a small figure for the main program's own thread stands idle at the head of the valley, empty-handed.
- On "the packages it names", the `with P;` line lights, and a channel from that line runs down to the valley: the field for `P`'s task fills in, its basin `P.State` appearing.
- On "a second job", the two partition lines (`--# global in out P.State;` / `--# derives P.State from P.State;`) lift off the code card onto a parchment strip at the head of the valley: the start of the watershed map.
- On "Notice the two derives", the partition `derives` and the empty `--# derives ;` on `procedure Main` both light, side by side, with tags *the whole program* and *the main program alone*.

*Animation, slide 2-2 · what the map must show.*
- The parchment map at the head of the valley grows to the full width. Along its top edge, three icons appear one per beat: a blue field (*every task's globals*), an orange spring (*every interrupt handler's globals*), the idle figure (*the main program's own globals*).
- On "interrupt stream names", a spring at the valley's edge is labelled with a stream name in orange; a dotted line carries the name onto the map.
- On "a priority", a gold `pragma Priority (10);` tag pins itself to the corner of the map.
- On "no tasks at all", the valley's fields fade to outlines, and the idle figure walks a closed loop path at the head of the valley, round and round: *no tasks, so the main program loops*.

**Terms introduced:** environment task (the main program's own thread), partition annotation, the main program annotation.

---

## 3. Shared, or only connected to the outside *[§3.4, pp. 31–32]*

**From the source:**
- A variable can be shared between threads only if it is declared `own protected`. A *communicating* protected variable is one "which can cause inter-task communication because it can be referenced and updated": an own protected variable *without a mode* is the only kind.
- A protected variable *with* a mode is connected to the outside world, and its mode can only be `in` or `out`, so "information flow cannot occur between tasks that share it". Several tasks might share a protected `out` port: they write one at a time, the environment receives every value, "but one task cannot pass information to another via the shared use of the out port".
- A "thread" means "execution of a task or interrupt handler" (footnote, p. 60).

**What the video says:**
- "Not every shared variable is a problem for flow analysis. The ones that matter are *communicating*: protected, with no mode, so one task can write a value and another can read it."
- "A protected variable with a mode is a port to the outside world. An `out` port can be shared by several tasks, each writing in turn, but none of them can read what another wrote. Water goes out, nothing comes back."
- "From here on, 'shared variable' means a communicating one."

*Animation, slide 3-1 · basin or weir.*
- Two structures side by side at the edge of the valley.
- Left: a teal shared basin between two fields, with channels running both into and out of each field. On "one task can write … another can read", a blue drop goes in from the left field and comes out into the right one: *communicating*.
- Right: a teal weir at the valley's edge, spilling into a river that runs off-screen, labelled `own protected out Port`. On "each writing in turn", the two fields' channels pour into it alternately; the water goes over the weir and away, and no channel runs back from it into either field: *only to the outside*.
- A small rose ✗ appears on a dotted line drawn from the weir back to the right field, and fades: *no flow back*.

**Terms introduced:** communicating protected variable, moded (external) protected variable, thread.

---

## 4. Every read is a new input *[§3.4.1, pp. 32–33]*

**From the source:**
- Flow within a subprogram, task body or protected body is "largely unaltered from sequential SPARK". The difference: "If a referenced variable may be shared then it has to be considered an 'import' at any point where it is read since the value obtained by the read may be provided from outside the sequence of statements".
- The example, "clearly a foolish design":
  ```
  procedure Swap (X, Y : in out Integer)
  --# global out T; -- T is a communicating protected variable
  --# derives Y    from X &
  --#         X    from Y &
  --#         T    from X;
  is
  begin
     T := X; -- definitely puts X in T and this value may get read by another thread
     X := Y; -- no communicating variables involved, straightforward assignment
     Y := T; -- T may no longer have X in it, another thread may have updated it
  end Swap;
  ```
- The rule: "A referenced protected variable is regarded as being imported at each point where it is referenced regardless of what updates have been made to it earlier."
- The correct annotation:
  ```
  --# global in out T;
  --# derives Y    from X, T &
  --#         X    from Y &
  --#         T    from X;
  ```
- The extra input lets the whole-program analysis connect `Swap` to the other operations that write `T`.

**What the video says:**
- "Here's a swap that uses a shared variable `T` as its scratch space. Not a good design, but a clear example. Its annotation is the one you'd write for ordinary code: `Y` comes from `X`, `X` from `Y`, and `T` from `X`."
- **Pause beat 1:** "Is that annotation right?"
  - *Answer:* "It isn't. Between `T := X` and `Y := T`, another task can write `T`. So `Y` might get `X`, or whatever that task wrote. `Y` is derived from `X` *and* `T`, and `T` becomes an input: `global in out T`."
- "That's the rule: every read of a shared variable is a fresh input, whatever you wrote to it before."

*Animation, slide 4-1 · the basin moves.*
- The real `Swap` code card, left, with its first annotation. On the right, a small piece of the valley: three basins in a row, `X`, `T` (teal, shared) and `Y`, with channels between them, and a neighbouring field's channel running into `T` from above, its sluice closed.
- On the walk-through, dye follows each line in turn: blue from `X` into `T`; amber from `Y` into `X`; then from `T` towards `Y`.
- The pause beat: the code card with its annotation, and the valley at rest. The countdown ring runs, and nothing moves.
- On "another task can write T", the neighbouring field's sluice opens. Green water pours into `T`, and its surface ripples and slops (`wave`): the blue is stirred into green. Then the channel from `T` carries green into `Y`.
- The annotation lines rewrite themselves on the code card: `global out T` becomes `global in out T`, and `derives Y from X` gains `, T`, lit in lilac. A small tag: *corrected annotation, as given*.
- On "every read … a fresh input", a small open spout appears over `T`: *new water at every read*.

**Terms introduced:** import at every reference.

---

## 5. Write it once *[§3.4.1, p. 33]*

**From the source:**
- "A sequence of statements may only include a single instance of a statement which updates a communicating protected variable without also referencing it."
- With operations on a communicating protected variable `P`:
  ```
  procedure SetTo (X : in Integer);
  --# global out P;
  --# derives P from X; -- updates P without referencing it

  procedure Modify;
  --# global in out P;
  --# derives P from P;

  procedure Get (X : out Integer);
  --# global in P;
  --# derives X from P;
  ```
  the sequence `SetTo (10); Modify; SetTo (20); --!  SetTo (30); --!  Get (X);` is illegal, because it has several pure updates of `P`.
- "In sequential SPARK the first three statements would be marked as ineffective. They are not ineffective in RavenSPARK because another program thread might be able to read the value 10 before it became 20, or 20 before it suddenly became 30!"
- The rule is like SPARK's single `return` per function, and is met the same way: compute in local variables and write the shared variable once.
- Typical programs rarely meet this rule, because protected objects are used for "disciplined communication between tasks rather than as arbitrary scratchpad variables".
- Flow relations for tasks and interrupt handlers assume the task will eventually run, or the interrupt will eventually occur; "temporal effects such as delaying or suspending" have no significance for information flow.

**What the video says:**
- "Three procedures on a shared variable `P`: `SetTo` writes it without looking at it, `Modify` updates it from itself, `Get` reads it."
- **Pause beat 2:** "`SetTo (10); Modify; SetTo (20); SetTo (30); Get (X);`. In ordinary SPARK, the first three would just be flagged as ineffective: their results are overwritten. Why is this sequence illegal here?"
  - *Answer:* "Because they aren't ineffective any more. Another task can read the ten before it becomes twenty, or the twenty before it becomes thirty. Each blind write is a value the rest of the program might see. So RavenSPARK allows one blind write per sequence: work things out in local variables, then write the shared variable once."
- "And time doesn't enter into it. The analysis assumes every task eventually runs and every interrupt eventually arrives. Delays and waits change *when*, never *what*."

*Animation, slide 5-1 · rings on the water.*
- The three real declarations on a code card, left, each lit as it's named. On the right, the shared basin `P` from above, with three other fields drawn faintly around it.
- The pause beat: the sequence in a second card under the first, with the rose `--!` marks beside `SetTo (20);` and `SetTo (30);` as written. The countdown ring runs, and nothing moves.
- On the answer, the sequence steps through. Each `SetTo` drops its value into `P`, and rings spread from the drop across the valley (`rings`): *10*, then *20*, then *30*, each ring reaching the surrounding fields, where a faint hand dips in and catches it. The rings for 10 and 20 reach the fields before the next value lands.
- On "write the shared variable once", a second card types in beside the sequence (*for example*): three lines into a local variable `V`, then one `SetTo (V);`, lit green. One drop, one set of rings.
- On "time doesn't enter into it", a slate clock face in the corner of the valley fades to a ghost: *delays change when, not what*.

**Terms introduced:** pure (blind) update, the single-update rule.

---

## 6. The whole valley *[§3.4.2, pp. 33–34; p. 14]*

**From the source:**
- Program-wide (partition-wide) flow analysis combines "the flow relations for all the active components of the program (i.e. all the tasks and interrupt handlers) in a way that connects shared outputs of one task with inputs of another". The result is compared with the partition annotation on the main program, and differences are reported as flow errors "in the usual way".
- How it is calculated:
  1. For each task (found through each package's `own task` annotation), any object the task suspends on (its `suspends` property) is added as an import "that influences the exports of that task".
  2. For each interrupt handler (found through `own protected` property lists), the name of its interrupt source is added as an import; by default the protected object's name, or a user-chosen stream name.
  3. The union of these enriched relations is taken, connecting values one task generates with values another references.
  4. The transitive closure of the union is taken, "because each task runs continuously and the effects of inter-task information flows may eventually propagate to all tasks that share information". Example: "if Task 1 derives B from A and Task 2 derives C from B and Task 3 derives D from C then taking the closure ensures that the possible influence of A on D is detected."
- A suspension object is only ever an export in a thread-level annotation, and an import only at partition level (p. 14).
- The same analysis guards against an incomplete program: "The failure to with a package containing a task does not make a program illegal, it simply becomes a different, legal program with a subset of the intended behaviour." Omitting a task "is certain to affect the calculated partition-wide flow relation which will then not match that claimed in the partition annotation."

**What the video says:**
- "Now the whole program. The checker takes every task's flow relation and every interrupt handler's, and joins them."
- "First it adds what each one waits on. A task that suspends on an object produces nothing until something releases it, so at this level the object becomes an input to everything the task produces. Each interrupt handler gets its source as an input: the button, the sensor, under whatever name you gave it."
- "Then it joins them all together, and follows the connections all the way through."
- **Pause beat 3:** "Task one derives `B` from `A`. Task two derives `C` from `B`. Task three derives `D` from `C`. Can `A` affect `D`?"
  - *Answer:* "Yes. The tasks run forever, so whatever reaches `B` eventually reaches `C`, and then `D`. That's why the checker takes the transitive closure: it keeps following connections until nothing new is reached."
- "The result is compared with the partition annotation, the flow the main program claims. Any difference is a flow error."
- "This also catches something no other check can. Leave a package with a task out of the main program, and the program is still legal. It's just a different program, doing less than you meant."
- "But leaving a task out is certain to change the computed flow, so it no longer matches the claim, and the checker reports it."

*Animation, slide 6-1 · dye through the valley.*
- The valley seen whole: three fields in a row, each with its own channels; basins `A`, `B`, `C`, `D` along a stream that winds from field to field; the parchment map pinned at the head.
- On "what each one waits on", a small teal gate at the mouth of one field (its suspension object) lifts, and a channel from it is drawn into that field's outputs in lilac. On "its source", an orange spring at the valley's edge is labelled with a stream name, and its channel joins a handler's field.
- On "joins them all", the three fields' channel maps slide together and their shared basins merge into one drawing.
- The pause beat: the three task relations on a card, `B from A`, `C from B`, `D from C`, and the valley still, `A` holding a drop of colour. The countdown ring runs, and nothing moves.
- On the answer, the dye leaves `A` and runs field to field. Each basin it reaches deepens from grey to full colour in turn (`saturation`), `B`, then `C`, then `D`, until `D` is as saturated as `A`. A lilac line writes itself on the map: `D from A`.
- On "compared with the partition annotation", the map's claimed lines and the computed lines are laid side by side, and each pair ticks green.

*Animation, slide 6-2 · the field that wasn't planted.*
- The valley as at the end of 6-1, with a fourth field at the far right whose task drives basin `D`.
- On "leave a package out" (the narration's callback to the main program naming its packages), that field's `with` line is struck from a small context-clause card at the head of the valley. The fourth field fades from the valley, its far edge going first, blurring progressively towards the stream (`linearProgressiveBlur`), until only an outline remains.
- On "still legal", a green *compiles* tag appears; on "a different program", a rose *not the program you meant* tag appears under it.
- On "certain to affect", the computed flow on the map loses its `D` line; the claimed line above it stays, now unmatched, and turns rose: *flow error*.
- One line in small type at the bottom, a preview of the real stopwatch partition annotation's first lines, `--# global in User.StartButton, User.StopButton, User.ResetButton, …`, captioned *a real program states its flow this way, inputs named after its buttons*.

**Terms introduced:** partition-wide (program-wide) flow, union, transitive closure, an incomplete program.

---

## 7. Starting from a sequential program *[§3.5, p. 34]*

**From the source:**
- A first step into RavenSPARK can be adding one interrupt handler or task to an existing sequential SPARK program.
- The existing program's main program will usually contain a scheduler, an endless loop, which already meets the rule that the main program loops if there are no other tasks.
- The main program imports and exports own variables in the packages it uses. That's allowed, because tasks may use unprotected state that isn't shared. Some of that state may be initialised at declaration and imported by the main program; that's also legal, because "the main subprogram, unlike other tasks, does not run until program elaboration is complete".
- So "we can therefore convert a legal sequential SPARK program to a legal RavenSPARK one by simply adding a partition annotation which, initially at least, will be identical to the current main program annotation". The result is "a tasking program comprising a single task (the environment task)".
- Then add concurrency: convert unprotected state that now has to be shared into protected state, and adjust the partition (and perhaps main program) annotation to take in the new tasks and handlers.

**What the video says:**
- "You don't have to start from scratch. Take a working sequential SPARK program. Its main program probably already runs an endless loop: a scheduler. That's already allowed."
- "Copy the main program's own `global` and `derives` into a partition annotation, word for word. Now it's a RavenSPARK program with a single task, the main program itself, and the same flow."
- "Then add a task or an interrupt handler. Any state it now shares becomes protected, and the partition annotation grows to say what the new piece contributes."
- "The main program can safely read state that's initialised as its package starts up, because it doesn't run until all of that is finished. That's the one thread that can."

*Animation, slide 7-1 · the same valley, re-read.*
- A single-field valley: one large field (the main program's own thread) with its basins and channels, a closed loop path for its scheduler running round the field.
- On "word for word", the main program's `global` and `derives` lines copy themselves from a code card onto a fresh parchment map, line for line.
- On "a single task", the whole scene is re-graded through a different colour table (`lut`): the same valley, the same channels, now in the series colours, the field turning task blue and the map turning lilac. Nothing in the shapes changes.
- On "add a task", a second field is ploughed beside the first. A basin the two now share turns teal (*protected*), and a new line writes itself onto the map.
- On "doesn't run until all of that is finished", a small progress bar under the valley, labelled *start-up*, fills; only when it is full does the main program's figure begin walking its loop.

**Terms introduced:** converting a sequential program.

---

## 8. What can still be proved *[§3.6, pp. 34–35]*

**From the source:**
- Run-time checks are generated exactly as without the profile, and they are "strongly recommended": an unhandled exception in a task or interrupt handler "could cause difficult-to-diagnose failure modes", and if a task terminates because of one, what happens next is implementation-defined.
- "There is currently no support for partial correctness proofs involving communicating, protected variables." To avoid invalid proofs, SPARK forbids potentially communicating protected variables from appearing in proof annotations. Because tasks can neither be called nor terminate, proof annotations are not allowed on task types or task bodies.
- This doesn't stop proving sequential code, or proving that protected operation bodies do what they should "in terms of the protected elements they manipulate". The example (p. 35):
  ```
  protected body Accumulator
  is
     function Get return Integer
     --# global TheStoredData;
     --# return TheStoredData;
     is
     begin
        return TheStoredData;
     end Get;

     procedure Clear
     --# global out CallCount, TheStoredData;
     --# derives CallCount, TheStoredData from ;
     --# post CallCount = 0 and TheStoredData = InitVal;
     is
     begin
       CallCount := 0;
       TheStoredData := InitVal;
     end Clear;

     procedure IncBy (X : in Integer)
     --# global in out CallCount, TheStoredData;
     --# derives CallCount     from * &
     --#         TheStoredData from *, X;
     --# post CallCount = CallCount~ + 1 and
     --#      TheStoredData = TheStoredData~ + X;
     is
     begin
       CallCount := CallCount + 1;
       TheStoredData := TheStoredData + X;
     end IncBy;
  end Accumulator;
  ```
- Properties not depending on shared objects can also be proved: in `Swap`, that the final `X` is the initial `Y`; but nothing about the final `Y`, which depends on `T`.

**What the video says:**
- "Proof first of all means proving there are no run-time errors, and that's unchanged. It matters more here: an exception inside a task doesn't stop the program, it silently stops that task."
- "What you can't do is write a pre- or postcondition about a shared variable. Its value can change under you, so any proof about it could be wrong. And tasks themselves carry no proof annotations: nobody calls a task, and it never returns."
- "Everything else is still provable. Inside a protected body, its fields behave like ordinary variables, because no other task can touch them while you're in there. So the accumulator can promise exactly what `Clear` and `IncBy` do."
- "And for `Swap`: you can prove `X` ends up as the old `Y`. About `Y` you can prove nothing, because it came through `T`."

*Animation, slide 8-1 · where proof thins out.*
- The `Swap` code card on the left, with two lilac postcondition lines drafted under it (*for example*): `--# post X = Y~;` and `--# post Y = X~;`.
- On "run-time errors", a green *no run-time errors* tick sits on the card's corner; a small blue field beside it with a figure silently stopping is labelled *an exception in a task stops only that task*.
- On "can't write a pre- or postcondition about a shared variable", a band of certainty, solid green, is drawn from the top of the code card downwards. Where it reaches the line `Y := T;`, it breaks into halftone dots that thin out to nothing (`halftoneLinearGradient`). The post line for `Y` turns rose, struck through; the post line for `X` stays green.
- On "tasks themselves carry no proof annotations", a small task-type card appears with a struck-through `--# post …` line and the note *nothing calls a task; it never returns*.

*Animation, slide 8-2 · inside the protected body.*
- The real `Accumulator` protected body, typed in on a code card with a teal border, its three `post`/`return` annotations lit lilac.
- On "behave like ordinary variables", the teal border closes like a fence around the card, and the fields `CallCount` and `TheStoredData` inside it are drawn as two private basins with still water.
- On "Clear", `CallCount` empties to 0 and `TheStoredData` fills to a marker *InitVal*; a green tick beside `Clear`'s post.
- On "IncBy", `CallCount` rises one notch from a ghost line marked *old value*, and `TheStoredData` rises by `X`; a green tick beside `IncBy`'s post. Each `~` on the card is underlined, captioned *the old value of*.
- One line in small type under the card: *as written, the overflow checks on IncBy need a precondition*.

**Terms introduced:** run-time checks, partial correctness, `post`, `~` (the old value).

---

## 9. Outro *[recap]*

**What the video says:**
- Recap card:
  - **the main program:** names the program's packages, and states the whole program's flow in a partition annotation;
  - **shared means communicating:** protected, no mode; a moded one only talks to the outside;
  - **every read is new:** a shared variable is an input wherever you read it;
  - **write once:** one blind write per sequence, the rest in local variables;
  - **the whole program:** every task and handler joined, waits and interrupt sources as inputs, followed to the end, and checked against the claim; a missing task shows up;
  - **from sequential:** copy the main program's annotation, then grow;
  - **proof:** run-time checks as always; nothing about shared variables; protected bodies and private code fully.
- "In a concurrent program you can't trust a second look at shared state. RavenSPARK doesn't try to: it counts every look as new, and checks the whole valley at once."
- Title card.

*Animation, slide 9-1 · the watershed.*
- The recap rows fill in on the left, one per beat.
- On the right, the whole valley seen from above, all fields planted, the parchment map at its head complete. A single drop of dye at each input spreads along every channel at once, and the basins colour in; the map's lines light green one by one as the colours arrive.
- The title card fades in.

**Terms introduced:** none.

---

## Corrections and additions

1. Rule 4 of the main-program rules is stated by its intent (no tasks anywhere, so the main program loops), not by its wording about the context clause.
2. The `Accumulator` body is shown as written, with one small-type note that `IncBy`'s overflow checks need a precondition.
3. The stopwatch partition annotation appears only as a short preview, without its wrapped comment.
4. *(Additions.)*
   - Why a suspension object is an input only at the whole-program level.
   - The transitive closure, said as "follow connections until nothing new is reached".
   - The single-update rule's fix shown as a short *for example* card (compute in a local, write once).

## Open decisions

- **The title.** Alternatives: *Every Read Is New*; *The Whole Valley*.
- **The moded-variable slide (3-1).** It could be folded into §4 as a one-line aside to save about forty seconds, if the runtime runs long.
- **The `Swap` postconditions in 8-1.** They are invented (*for example*) to make the point visible; the source only says what could and couldn't be proved. Keep them, or show the claim in words only.
- **How much of the partition-annotation rules to show (2-2).** All four rules are summarised as icons; the full rule list (including interrupt stream names) could be cut to "every task, every handler, the main program" if it crowds the slide.
- **The stopwatch preview in 6-2.** One small-type line; drop it if it feels like a trailer.
