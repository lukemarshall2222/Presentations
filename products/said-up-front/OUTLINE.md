# Said Up Front *(working title)*
### Switching on concurrent SPARK: the analysis profile, the predefined clock, suspension and interrupt packages, priorities in the configuration file, four pragmas, and the six properties that every task and shared object declares in advance

*An outline for a presentation of §3.1 "Supporting environment" and §3.2 "Additional annotations" of "The SPARK Ravenscar Profile" (Issue 1.9, 2010; `material/ravenscar-guide.pdf`, PDF pp. 11–16). The design-rationale notes R1–R37 of its Appendix C (pp. 54–58) are drawn in where they explain a rule. The text was read in full from the PDF's text layer and checked against the page images. No SPARK Examiner is available, so nothing was run: every annotation on screen is reviewed, not checked by the tool.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "the report" or "this section", and names no people or publications (the source's references and change history are not used). It doesn't mention any other video.
  - It assumes a viewer who knows some Ada and has met SPARK's annotations (`global`, `derives`, own variables).
  - Slide 1-1 recaps what the Ravenscar profile and RavenSPARK are, in one slide.
- **Era.** The video says once, in 1-1, that this is SPARK's 2005-era annotation style: comments starting `--#`, read by the SPARK Examiner. It is shown as written, not translated into modern SPARK.
- **Reviewed, not run.** Code on screen is the source's own:
  - the SPARK specifications of `Ada.Real_Time`, `Ada.Synchronous_Task_Control` and `Ada.Interrupts`;
  - the configuration-file excerpts;
  - the property table.

  Anything invented for the video is labelled *for example*.
- **Voicing:**
  - Ravenscar is "Ravens-car", RavenSPARK is "Raven spark", and the Examiner is "the Examiner".
  - `Ada.Real_Time` is "Ada real time", `Ada.Synchronous_Task_Control` is "Ada synchronous task control" and `Ada.Interrupts` is "Ada interrupts".
  - `Suspend_Until_True` is "suspend until true", `Set_True` / `Set_False` are "set true" / "set false", and `Current_State` is "current state".
  - `Attach_Handler` is "attach handler", `Interrupt_Priority` is "interrupt priority" and `Interrupt_ID` is "interrupt I D".
  - `ClockTime` is "clock time", `Seconds_Count` is "seconds count", `Time_Span` is "time span".
  - `E'Count` is "E count", and `--#` is never spoken (say "the annotation").
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.

**Animation (added 2026-12-11).** Each section is one slide, except §3, §4 and §8 (two each), 12 in all. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided:**
  - control towers and radar, railways, airlocks, stamps and wax seals, doorways, piano rolls, kilns, asterisk footnotes;
  - bell jars and jars standing for references (the Scheme and ML videos), and the labelled test vial (*Plus One, Proved*);
  - drawers, hourglasses, ladders and staircases;
  - the bell tower (the first Ravenscar video) and the orrery (the third).
- **Recurring element** (deliberate): **the apothecary's shelf.**
  - Every package-level object of the program is a stoppered glass jar on a long wooden shelf. Tasks and shared objects stand in front, plain variables behind.
  - What each jar is and how it behaves is written on its paper **label**: its kind (`task`, `protected`), its properties (`priority => 10`, `suspendable`, …), and any admission (`declare suspends => …`).
  - The checker is a **lamp** that moves along the shelf and reads labels only. It never lifts a stopper: the labels are the specifications and the contents are the bodies.
  - The shelf appears in 1-1. Each later slide adds to a label or to the shelf, and the outro shows the shelf fully labelled.
- The countdown ring is used for the three pause beats, with role colours:
  - Ada code in syntax colours;
  - `--#` annotations in lilac;
  - properties in gold;
  - things the profile removes in rose;
  - accepted in green.
- **Heavy effects,** each used once and for one meaning. They come from this video's allotted pool (the six- and seven-use end of the ledger); the five effects the guide marks as overused are avoided.
  - `bevelAlpha` (1-1): the jars as solid, stoppered glass, whose contents can't be read from outside;
  - `hue` (2-1): one switch turns the whole shelf from the sequential profile to the ravenscar one;
  - `lines` (3-1): the clock as a stream of times flowing in from outside the program;
  - `curves` (4-2): a reading that goes stale as the thing it read changes;
  - `scale` (5-1): `Interrupt_Priority` stretching the priority range above `Priority'Last`;
  - `linearGradient` (8-2): the lamp sweeping the shelf, lighting labels and leaving contents dark.
- Code from the source carries a small tag with its section (e.g. *§3.1.3.1*), not a page reference. Invented items carry *for example*.


**Storyboard (2026-12-11).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 73 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 12, one per slide. Chapters: Cold open, The switch, The clock, Flags, Pragmas, The labels.
- **Runtime:** about 8:34, estimated from the script with no audio yet, including the three 4 s countdowns and the chapter cards. That is under the ≈ 10 min target: the narration is tighter than the outline estimate, and the final audio will set the true length.
- **Effects:** all six, once each, as listed above, each checked at full size. `lines` is masked to the stream's shape; `linearGradient` is a screen-blended band with soft sides that moves with the lamp and fades when the lamp has read the shelf; `scale` holds the cabinet at 0.9 height until the stretch; `hue` holds the shelf 150° away from its colours until the switch flips.
- **Code highlighting:** a shared Ada + SPARK 2005 highlighter (`src/pat.tsx`): `--#` annotations lilac with annotation words bold, Ada keywords purple, pragma names gold. Code written on labels uses ink colours (`src/jars.tsx`).
- **Deviations from the animation text:**
  - **1-1:** the first label shows only *own task*; the full line `--# own task TheTimer : Timer2;` sets on a paper card above the shelf, joined to the jar by a dashed lilac line, with a small note *an annotation: a SPARK comment, in its 2005-era style · §3.3.2.3*. A caption *a fixed set: nothing is added while the program runs* stands in for the brackets "closing" the shelf.
  - **2-1:** the declare slip turns over to show *I declare…*; the two captions spell out the no-new-reserved-words point and the admission.
  - **3-1:** the `ClockTime` jar has no cork, so the stream can pour into it; the stream flows only until the tap is introduced. `To_Time_Span` is struck out alongside `To_Duration`.
  - **3-2:** the three tasks are labelled `Task1`–`Task3`, with the offsets under their plates rather than on the threads. The pause beat's tray is labelled *elaboration code*; on the answer the *your function* jar lifts off, ringed in rose, and the weights are marked *stays*.
  - **4-1:** the float sits just below the label when up. The answer's grey hand rises from below the shelf into the dashed region rather than touching the float from beneath; the two flow arrows are labelled *out, within a task* and *in, only for the whole program*, instead of a camera pull-back.
  - **4-2:** the reading card is a large paper card, `Current_State (DataReady)` / `True`; `curves` dulls it. The Set_False tag reads *Set_False · depends on timing*.
  - **5-1:** the cabinet shows boards every 5 priorities and hairlines between; the chalk mark at 15 reads `Default_Priority = (0 + 30)/2`. The jar that `pragma Priority (10)` moves starts at 4. `pragma Interrupt_Priority (31);` is shown in code at the stretch.
  - **6-1:** "straight after the procedure" is shown with another declaration (`procedure Reset;`, *for example*) slipped in between, rejected, then removed, rather than a blank line (a blank line wouldn't break the rule). The label card shows the real `Buttons` declaration with comments trimmed (§3.3.3.2). The warning slip sits to the left of the jar.
  - **7-1:** the single-field record is written as real Ada, `type Flag_Rec is record Value : Boolean; end record; pragma Atomic (Flag_Rec);` (*for example*), instead of the outline's shorthand. The *not stocked* card is pinned at bottom right, with the R8 and identity/termination lines as captions at left.
  - **8-1:** the label's example is the real `--# own protected WaitFor : Wait (priority => 10, suspendable);` (§3.3.3.4); the glyphs print in a row beneath the property band, with `interrupt` and `protects` dimmer and the note *(interrupt and protects: on other objects)*. The admission slip is `ProcessWhenReady`'s `--# declare suspends => DataReady;`, then `--# declare delay;`.
  - **8-2:** the shelf's jars are named *for example* (`DataReady`, `Worker`, `Logger`, `PO`, `Timer`, `Store`); `Wait_Until: declare delay` is a slip on the shelf edge with an arrow up to `Timer`'s slip. The lamp travels below the shelf and the light band rises from it.
  - **9-1:** the recap shelf is a compact version (Epoch, DataReady, Buttons at 31, Worker, the Atomic packet and the *not stocked* slip), with the lamp lit at the right end.
- **Source references removed (2026-12-11, after review):** page and section numbers of the source ("p. 47", "§3.3.3.4", "A.4") were taken off every panel title and small label, so the video doesn't point to a document it never names. Panels are titled by what they show ("package Epoch", "the protected stack", "a task type").


**Video (2026-12-11).** `out/said-up-front.mp4`, 7:53, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 6,500 characters, plus three redos.
- **Speech-to-text check:** "mode in" came out as "mowed in", so 3-1 now says "an input from outside, and protected". The closing "Said up front" twice came out as "Set up front" (the final d devoices), so it now reads "Everything is said up front."
- **Full-size frame check:** every cue and scene end at the voiced timing. Fixes: rationale numbers ("(R25)", "R3", "R2" and others) removed from screen text; the lamp's light band in 8-2 began as a hard-edged gold block off the left edge, and is now a soft elliptical glow.
- **Player and viewer:** it plays from `deck/` and is in the viewer's SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 12 slides, in 9 sections. |
| **Assumed audience** | A programmer who knows some Ada and has read SPARK annotations (`global`, `derives`, own variables), but not concurrent SPARK. |
| **Thesis** | Concurrent SPARK is switched on with one option, and then everything it checks is said up front. The clock, suspension objects and interrupts arrive as predefined packages with honest annotations. Priorities and sizes come from a configuration file. Every task and shared object carries its properties on its declaration. That is what lets the checker rule out Ravenscar's run-time errors from the specifications alone, without seeing the whole program. |
| **One-line answer** | Turn on the ravenscar profile, and declare on every label what each task and shared object is, how urgent it is and what it waits on: the checker reads the labels, never the contents. |

**Pause beats (3):**
- §3, slide 3-2: SPARK forbids calls to your own functions in elaboration code, yet `Ada.Real_Time.Milliseconds (50)` is allowed there. What makes it different?
- §4, slide 4-1: `Set_True` takes its suspension object `in out`, but its annotation says `derives S from ;`, with nothing on the right. Why isn't it `S from S`?
- §4, slide 4-2: `Ada.Synchronous_Task_Control` has a function `Current_State` that tells you whether a suspension object is set. Concurrent SPARK removes it. Why?

---

## Where the source needs correcting

1. **Whether the Examiner range-checks an interrupt ID: the source contradicts itself.**
   - §3.1.4.3 (p. 15) says the Examiner "does not currently check whether the second argument to pragma Attach_Handler is in the range of Interrupt_ID".
   - §3.1.5.3 (p. 15) says it checks that the argument "is provided but … does not process it further".
   - §3.3.3.2 (p. 23) says that if a range is configured "the Examiner will also check that the value lies in that range".

   The video says only what all three agree on: the interrupt ID must be there. The contradiction is recorded, not resolved.
2. **"A local, scalar type" (§3.1.5.4, p. 15).** The rationale (R31) says *user-defined* scalar type, and that is what "local" means here. The video says "a scalar type you declare".
3. **Minor, not shown.** The `hide` annotations end inconsistently: `--# hide Ada.Real_Time` has no semicolon, while the other two packages' `hide` lines have one. The video shows each listing as printed and doesn't comment.

**Additions** (not on these pages, from elsewhere in the source):
- The reasons behind the rules, from Appendix C:
  - R2 (`Clock` only for a constant);
  - R3 (static time functions in elaboration);
  - R4 (the `Set_True` annotation);
  - R5 (`Current_State` removed);
  - R6 (`Attach_Handler` placement);
  - R7, R31, R37 (`Atomic` on types only, and which types);
  - R8 (`E'Count` removed);
  - R10, R11, R12, R18, R26 (why properties live in specifications).
- The use the source gives for a `Clock` constant: an "Epoch" package of start times (§A.4, p. 50). It is named here only as the reason for the rule.

---

## 1. Cold open: a fixed shelf *[§1, §2.1, §2.3 as refresher; §3.2 intro]*

**From the source (pp. 7–10, recap only):**
- The Ravenscar profile is a subset of Ada tasking: a fixed set of tasks that never end; a fixed set of shared objects (protected objects, `Atomic` variables, suspension objects); absolute-time delays; fixed priorities.
- RavenSPARK "subsets the Ravenscar subset" and adds annotations, so that its run-time errors can be ruled out "statically, without requiring a complete program closure".
- §3.2 (p. 16): "RavenSPARK defines some additional annotations that are used by the Examiner in the detection of the errors".

**What the video says:**
- "Ravens-car is the part of Ada's tasking that's simple enough to analyse: a fixed set of tasks that run forever, a fixed set of shared objects they talk through, and fixed priorities."
- "Raven spark is SPARK for that subset. Its promise is to rule out the profile's run-time errors before the program runs, and to do it from the specifications alone."
- "That only works if everything that matters is said up front. This video is about how you say it: the switch, the packages, the pragmas and the labels." *(This is SPARK's 2005-era style: annotations in comments starting `--#`.)*
- Title: *Said Up Front*, subtitle *Concurrent SPARK, declared in advance*.

*Animation, slide 1-1 · a fixed shelf.*
- A long wooden shelf fills the lower half of the frame. Six stoppered glass jars stand on it, each with a blank paper label. The glass has depth and a hard rim, lit as solid objects with their contents hidden (`bevelAlpha`), so you can see that you can't see in.
- On "a fixed set of tasks", three jars get a small brass plate on the shelf edge, `task`; on "shared objects", two get `protected`. The shelf's ends close with two carved brackets: nothing is added at run time.
- On "from the specifications alone", a small oil lamp appears at the left end of the shelf, unlit.
- On "said up front", one label fills in with a line of lilac handwriting, `--# own task TheTimer : Timer2;`, and the stopper stays put.
- The title sets above the shelf.

**Terms introduced:** Ravenscar profile, RavenSPARK, the Examiner, annotation.

---

## 2. One switch *[§3.1.1 Command line; §3.1.2 New reserved words]*

**From the source (p. 11):**
- The command-line option is `profile`: `/pr=` (`-pr` on Unix), with values `sequential` (the default) or `ravenscar`, abbreviable to `s` and `r`.
- The concurrent features "are entirely optional"; if not selected, sequential SPARK and the Examiner "are unaffected".
- Capital-R "Ravenscar" is the Ada profile; lower-case "ravenscar" is the Examiner's analysis profile (§1, p. 7).
- No new reserved words, since Ada's are already reserved. But these become *accepted*:
  - `task`, `protected`, `entry` and `when`;
  - `delay until` (always together);
  - `declare`, "in the sense of 'I declare' meaning 'I am admitting that'", and not an Ada declaration;
  - `aliased`, "currently only useful in conjunction with hidden code that uses the 'Access attribute".

**What the video says:**
- "It's switched on with one option: profile equals ravenscar. The default is sequential, and if you never set it, nothing about ordinary SPARK changes."
- "No new keywords are invented. Ada's own tasking words, task, protected, entry, when and delay until, simply stop being rejected."
- "One word is borrowed with a new meaning: declare. It doesn't declare anything in the Ada sense. It's an admission: I declare that this procedure delays, or that this task waits on that object."

*Animation, slide 2-1 · the switch.*
- A brass two-position switch on the shelf's right bracket, marked `sequential` and `ravenscar`, with the command `-pr=ravenscar` typed beneath it in mono.
- On "profile equals ravenscar", the switch flips. The whole shelf, its jars and blank labels shift colour together from the cool sequential palette to the warm ravenscar one (`hue`). It is still the same shelf, now read under a different profile.
- On "simply stop being rejected", seven small paper slips slide out from under the shelf edge, one per word: `task`, `protected`, `entry`, `when`, `delay until`, `declare`, `aliased`. Each turns from rose to green as it settles.
- On "an admission", the `declare` slip turns over to show a handwritten line on its back: *I declare that…*

**Terms introduced:** analysis profile, `declare` (as admission).

---

## 3. The clock *[§3.1.3.1 Ada.Real_Time; R1, R2, R3]*

**From the source (pp. 12–13):**
```ada
package Ada.Real_Time
--# own protected in ClockTime : Time;
is
  type Time is private;
  ...
  function Clock return Time;
  --# global ClockTime;
  ...
  function Nanoseconds  (NS : Integer) return Time_Span;
  function Microseconds (US : Integer) return Time_Span;
  function Milliseconds (MS : Integer) return Time_Span;
  type Seconds_Count is range implementation-defined;
  ...
```
- `ClockTime` is an own variable of mode `in`, "the stream of clock times arriving from the environment", and is marked `protected` so it can be shared.
- `To_Duration` and `To_Time_Span` are left out because there are no relative delays (R1), and `Time_Unit` is left out as an implementation-defined real.
- SPARK normally allows no function calls in elaboration code. Two exceptions:
  1. `Clock` may initialise a constant in a library-level package (R2), which makes an "Epoch" possible.
  2. `Nanoseconds`, `Microseconds` and `Milliseconds` count as static and may be used in elaboration code if their argument is static (R3).
- R2: "Since each call … returns a potentially different value it does not make sense to use it to co-ordinate task start up other than via a constant … We can never know or make use of the absolute value of the constant but that does not stop us starting tasks at 'epoch + some_time_period'. Ultimately this rather un-SPARK like use of an external function is allowed because it is too useful to prohibit!"
- R3: user functions are banned from elaboration "to avoid elaboration order dependencies. Since the time conversion functions are predefined, this is not a problem".

**What the video says:**
- 3-1:
  - "The clock arrives as a package. The interesting line is the first annotation: the time is an own variable, mode in, and protected. To SPARK, the clock is a stream of values flowing in from outside, safe to share between tasks."
  - "Reading it is a function, Clock, whose only global is that stream."
  - "There's no Duration here, because the profile has no relative delays. Every wait is until an absolute time."
- 3-2:
  - "Two exceptions to a strict SPARK rule. Clock may set a constant at library level, once, as the program starts: a fixed starting point that every task can count from."
  - **Pause beat 1:** "SPARK forbids calling your own functions in elaboration code. Yet milliseconds of fifty is allowed there. What's the difference?"
    - *Answer:* "The rule exists to stop elaboration order from mattering. A predefined function can't depend on anything your packages set up, and with a static argument it always gives the same result. Milliseconds of fifty is as good as a constant."

*Animation, slide 3-1 · a stream from outside.*
- A new jar is set at the shelf's far left: `ClockTime`. Its label fills in with `--# own protected in ClockTime : Time;`, with `protected` and `in` in gold.
- On "a stream of values flowing in from outside", thin parallel lines run in from the left edge of the frame, beyond the shelf, and pour steadily into the jar's neck (`lines`). This is the only thing on screen that comes from outside the program.
- On "a function, Clock", a small brass tap appears on the jar's side, labelled `Clock`, with `--# global ClockTime;` on a tag tied to it.
- On "no Duration", a slip reading `To_Duration` is laid on the shelf and turns rose, and a short note sets beside it: *every wait is until an absolute time*.

*Animation, slide 3-2 · filled once, corked.*
- An empty jar `Epoch` stands next to `ClockTime`. On "may set a constant", the tap opens once, a single measure runs into `Epoch`, and a cork presses home. Its label reads `StartTime : constant Ada.Real_Time.Time := Ada.Real_Time.Clock;` *(§A.4)*.
- On "a fixed starting point", three thin threads run from the corked jar to three task jars along the shelf, each tagged with an offset: `+10 ms`, `+20 ms`, `+30 ms`.
- The pause beat: a balance pan with three brass weights, stamped `Milliseconds (50)`, stands beside a closed jar labelled *your function*. The countdown ring runs, and nothing moves.
- On the answer, the jar labelled *your function* is lifted off the elaboration tray, and the weights stay on it. A note sets below: *predefined + static argument = same result, whatever order packages elaborate in*.

**Terms introduced:** `ClockTime`, `Clock`, `Time_Span`, epoch (in passing), static time functions.

---

## 4. Waiting on a flag *[§3.1.3.2 Ada.Synchronous_Task_Control; R4, R5]*

**From the source (pp. 13–14):**
```ada
package Ada.Synchronous_Task_Control
is
  type Suspension_Object is limited private;

  procedure Set_True(S : in out Suspension_Object);
  --# derives S from ;
  -- Note the apparent mismatch between the parameter mode and the derives annotation.
  ...
  procedure Set_False(S : in out Suspension_Object);
  --# derives S from ;
  procedure Suspend_Until_True(S : in out Suspension_Object);
  --# derives S from ;
```
- R4: the run-time system reads `S` "in order to determine whether any tasks should now be started", but that is "outside the boundary of the code we are analysing". For flow purposes "calling Set_True or Set_False unconditionally assigns a new value to the suspension object passed. It is better that the annotation accurately describes this behaviour than that it is consistent with the parameter mode."
- It follows that suspension objects "are only ever exports in thread-level annotations"; they "may only be imports at the partition level".
- `Current_State` "is not supported since the function result is inherently unsafe". R5 adds that it was removed "not just because it can create race conditions but because it almost always will".
- `Set_False` "has to be used with considerable care since it is extremely easy to generate race conditions with it … We do not recommend the use of Set_False unless it is supported by suitable analysis such as model checking."

**What the video says:**
- 4-1:
  - "A suspension object is a flag a task can wait on. Set true raises it, set false lowers it, and suspend until true parks a task until it's raised."
  - **Pause beat 2:** "Set true takes its flag in out. But the annotation says S derives from nothing. Why not S from S?"
    - *Answer:* "The Ada run-time does read the flag, to decide which task to wake. But that's inside the run-time, outside the code being analysed. As far as your program's information flow goes, set true always gives the flag a new value that depends on nothing. The annotation describes what happens, rather than matching the parameter mode."
  - "So within a task, a suspension object only ever appears as an output. It only appears as an input when the whole program is analysed together."
- 4-2:
  - **Pause beat 3:** "The standard package also has a function, current state, that tells you whether the flag is up. Raven spark removes it. Why?"
    - *Answer:* "Because by the time you act on the answer, it may already be wrong. Another task can raise or lower the flag between your question and your next statement. That isn't an occasional race; it almost always is one."
  - "Set false survives, with a warning. Lowering a flag that someone else has just raised depends on timing, and the advice is not to use it without an analysis such as model checking."

*Animation, slide 4-1 · the float.*
- A jar `DataReady` holds water with a glass float inside: float up means `True`, float down means `False`. Its label reads `--# own protected DataReady (suspendable);`.
- On "set true raises it", a hand outside the jar lifts the float; on "set false lowers it", the float sinks; on "suspend until true", a small task jar further along the shelf dims, waiting, and brightens when the float rises.
- The pause beat: `Set_True (S : in out …)` above `--# derives S from ;`, with the empty space after `from` outlined in gold. The countdown ring runs, and nothing moves.
- On the answer, a dashed line is drawn around the shelf: *the code being analysed*. A second, grey hand reaches in from *outside* the dashed line, beneath the shelf, and touches the float: the run-time reading it. The annotation's empty right-hand side turns green.
- On "only ever appears as an output", an arrow leaves the `DataReady` label and none enters it. A second, faint arrow enters only when the camera pulls back to the whole shelf: *whole program*.

*Animation, slide 4-2 · a stale reading.*
- The pause beat: `function Current_State (S : Suspension_Object) return Boolean` sits beside the float jar, struck through in rose. The countdown ring runs, and nothing moves.
- On the answer, a small reading card next to the jar shows `True`, matching the raised float. On "may already be wrong", the float drops. The reading card doesn't change its word, but its tone slides from bright to dull and flat (`curves`): the same answer, now stale.
- On "set false survives", two hands reach for the float from opposite sides, one lifting and one pressing, with a rose tag *depends on timing*. A small note sets underneath: *not recommended without analysis, e.g. model checking*.

**Terms introduced:** suspension object, `Set_True`, `Set_False`, `Suspend_Until_True`; thread-level vs partition-level (in passing).

---

## 5. How urgent: priorities *[§3.1.4.1 Package System; §3.1.5.1 pragma Priority; §3.1.5.2 pragma Interrupt_Priority; R13, R14, R25]*

**From the source (pp. 14–15):**
- The configuration file can supply the priority ranges:
  ```ada
  subtype Any_Priority       is Integer      range  0 .. 31;
  subtype Priority           is Any_Priority range  0 .. 30;
  subtype Interrupt_Priority is Any_Priority range 31 .. 31;
  ```
  `Default_Priority` = `(Priority'First + Priority'Last)/2` is declared implicitly. If `Any_Priority` is given, the other two must be too. The values may be supplied even under the sequential profile.
- `pragma Priority` sets the priority of task types and the environment task, and the ceiling of protected types. It takes one static `Integer` argument (R25), checked against `System.Priority` if ranges are configured.
- `pragma Interrupt_Priority` accepts the wider `System.Any_Priority`. It is required for protected types with the interrupt property that use `Attach_Handler`.
- R25: "A design goal of RavenSPARK is to be able to detect all violations of the rules of the Ravenscar profile statically. Clearly this is unachievable if, for example, priorities are set dynamically."

**What the video says:**
- "Priorities come from a configuration file, so the Examiner knows your compiler's numbers. In this example ordinary priorities run from zero to thirty, and thirty-one is kept for interrupts. The default, fifteen, is worked out for you."
- "Pragma priority sets how urgent a task is, or a protected object's ceiling. Its argument must be static: you can't check priorities before the program runs if they're computed while it runs."
- "Pragma interrupt priority reaches above the ordinary range, into the band kept for interrupt handlers."

*Animation, slide 5-1 · the top shelf.*
- The configuration excerpt sets at left, from §3.1.4.1.
- Beside it, the shelf becomes a tall cabinet of numbered shelves: the lowest numbered `0`, the highest visible numbered `30`. Each task jar sits at the height its priority gives it, with a gold `priority => …` on its label.
- On "the default, fifteen", a small chalk mark appears at shelf 15: `Default_Priority`, with `(0 + 30)/2` written beside it.
- On "pragma priority", the line `pragma Priority (10);` sets in mono, and a jar slides to shelf 10. On "must be static", a second line, `pragma Priority (F (X));` (*for example*), turns rose.
- On "reaches above the ordinary range", the cabinet stretches upward (`scale`) to reveal one more shelf, `31`, edged in a different wood and labelled `Interrupt_Priority`. The stretch settles and stops.

**Terms introduced:** configuration file, `Priority`, `Interrupt_Priority`, `Default_Priority`, ceiling (in passing).

---

## 6. When the outside world rings *[§3.1.3.3 Ada.Interrupts; §3.1.4.3; §3.1.5.3 pragma Attach_Handler; R1, R6]*

**From the source (pp. 14–15):**
```ada
package Ada.Interrupts is
   type Interrupt_ID is implementation-defined discrete type;
private
  --# hide Ada.Interrupts;
end Ada.Interrupts;
```
- The profile allows only static attachment of interrupts, so SPARK provides only what `pragma Attach_Handler` needs (R1).
- The configuration file may give `type Interrupt_ID is range 1 .. 32;`.
- `pragma Attach_Handler` marks a parameterless protected procedure as an interrupt handler. It takes the procedure's name and an `Interrupt_ID`, and SPARK requires it to "immediately follow the subprogram to which it relates" (R6, "for consistency with sequential SPARK which … requires pragma Import to follow the subprogram to which it relates").
- "Clearly more than one interrupt handler should not be attached to a single interrupt identifier. As a reminder of this, the Examiner issues a warning at the point of declaration of each protected object that contains an interrupt handler."
- *(Whether the ID is range-checked: see "Where the source needs correcting", item 1.)*

**What the video says:**
- "Interrupts are attached once, when the program is built, never at run time. So the interrupts package is cut down to a single type: the interrupt I D."
- "Pragma attach handler joins a protected procedure to an interrupt. It must come straight after the procedure it names, the same rule SPARK already has for imports."
- "Two handlers on one interrupt would be a mistake the Examiner can't see from one package. So it warns, at every object that holds a handler, as a reminder to check."

*Animation, slide 6-1 · a speaking tube.*
- The cut-down `Ada.Interrupts` listing sets at top left.
- A brass speaking tube runs in from outside the frame, through the back of the shelf, to a mouthpiece numbered `7`.
- On "joins a protected procedure", a jar labelled `Buttons` (from §3.3.3.2) is placed under the mouthpiece. Its label shows `procedure Pressed;` and, on the very next line, `pragma Attach_Handler (Pressed, 7);`.
- On "straight after the procedure", the pragma line is lifted and moved one line lower, leaving a blank line between it and the procedure. It turns rose, then snaps back up and turns green.
- On "it warns", a small amber tag ties itself to the `Buttons` jar's neck: *one handler per interrupt? check*.

**Terms introduced:** `Interrupt_ID`, `Attach_Handler`, interrupt handler.

---

## 7. Atomic, and what's left out *[§3.1.5.4 pragma Atomic; §3.1.6 Additional attributes; R7, R8, R31, R37]*

**From the source (pp. 15–16):**
- `pragma Atomic` applies to a user-defined scalar type (R31), or to a non-tagged record with a single field of a predefined type (R37). Objects of such a type "can be safely shared between tasks". The pragma "may not be applied to an object" (R7).
- R7: "If an atomic object is passed as a parameter then its atomicity can change. By ensuring that atomicity is bound to a type, we avoid these difficulties."
- R31: a multi-field atomic record would let one task access `R.F` while another writes `R.G`, so atomic is "for simple items such as flags and counters; more complex data should be handled by a user-defined protected type".
- R37: the single-field record case was added because, without it, "it was impossible to have an Atomic object of a predefined type such as Boolean, Character, or Integer".
- No new attributes. `E'Count` is not supported (R8: it "can only return 0 or 1" and would bring run-time internals into the analysis). `E'Caller`, `T'Callable`, `T'Terminated`, `T'Identity` and `T'Storage_Size` are not supported (R1).

**What the video says:**
- "The simplest shared data is an atomic variable, read and written in one indivisible step. Atomic goes on a type, never on a single object, so an object can't lose its atomicity by being passed somewhere."
- "It's for flags and counters: a scalar type you declare, or a record with exactly one field, which is how you get an atomic Boolean or Integer. Anything bigger needs a protected object."
- "And some things are simply left out. Asking how many tasks wait on an entry can only answer zero or one here, and the answer lives inside the run-time. Questions about tasks' identity or whether they've ended don't fit a program whose tasks never end."

*Animation, slide 7-1 · one dose.*
- A paper powder packet, the kind an apothecary folds one dose into, lies on the shelf with `type MyInt is range Integer'First .. Integer'Last; pragma Atomic (MyInt);` *(§3.3.3.7)* on its fold.
- On "never on a single object", a second packet tries to take the pragma on an object, `pragma Atomic (State);` (*for example*), and the line turns rose.
- On "a record with exactly one field", a packet labelled `record Flag : Boolean; end record` (*for example*) is accepted in green. A compartment box with two compartments, `F` and `G`, is refused in rose, with two small hands reaching into different compartments at once.
- On "simply left out", a handwritten card *not stocked* is pinned to the shelf's end with six lines: `E'Count`, `E'Caller`, `T'Callable`, `T'Terminated`, `T'Identity`, `T'Storage_Size`.

**Terms introduced:** `pragma Atomic`, atomic type.

---

## 8. The labels *[§3.2 Additional annotations; R10, R11, R12, R18, R26]*

**From the source (p. 16):** the new annotations fall into three groups:
1. "A qualifier that can be used to indicate that an own variable is a task or protected object."
2. "A property list that may follow an own variable declaration."
3. "A declare annotation that follows the global and derives annotation of a task or subprogram."

| Property | Location | Argument | Meaning |
|---|---|---|---|
| `priority` | own protected | expression | the priority the object will have |
| `suspendable` | own protected | none | a suspension object, or a protected object with an entry |
| `interrupt` | own protected | optional | holds interrupt handlers; optionally names their sources |
| `protects` | own protected | identifier list | unprotected variables used solely by this object |
| `suspends` | unprotected procedure or task type | identifier list | what the operation suspends on |
| `delay` | unprotected procedure | none | may execute a delay (or other blocking action) |

**From the rationale (pp. 54–56):**
- R26: "We need to know from package specifications whether an own variable is potentially shareable. The protected modifier provides that information."
- R11: the ceiling check "is performed at the declaration of the task object", using the task type's visible `global` annotation.
- R12: the `suspends` property lets the main program check that no two tasks wait on the same object. "Without the suspends property, performing the check would require access to a complete linkable closure of the program."
- R18: type-announcing each task object "facilitates the main program check that task objects do not share unprotected state" without package bodies.
- R10: the transitive `delay` annotation "allows the detection of blocking without requiring access to the entire program call tree".

**What the video says:**
- 8-1:
  - "Everything so far ends up on a label, in three places."
  - "First, a word on the own variable: task, or protected."
  - "Second, a list of properties after it: its priority; suspendable, if a task can wait on it; interrupt, if it holds handlers; and protects, if it alone may touch some ordinary variables."
  - "Third, an admission on a task or procedure: declare suspends on this object, or declare delay."
- 8-2:
  - "Why say all this up front? Because every check can then be made from the specifications alone."
  - "Protected tells it what can be shared. A task's priority and globals let it check the ceilings where the task is declared. Suspends lets it check that no two tasks wait on the same thing. And delay travels up the call chain, so blocking is found without reading every body."
  - "Without the labels, each of those checks would need the whole program in hand."

*Animation, slide 8-1 · reading a label.*
- One jar comes forward and its label is drawn large, in three bands:
  - the top band shows the qualifier `own protected`;
  - the middle band shows the property list `(priority => 10, suspendable)`;
  - the bottom band is a torn-off slip tied to a different jar, a task: `--# declare suspends => DataReady;`.
- On each property's name, a small gold glyph prints onto the middle band and the table row lights beside it:
  - a priority shelf mark;
  - a glass float for `suspendable`;
  - a speaking-tube mouth for `interrupt`;
  - a small side cupboard behind the jar for `protects`.
- On "an admission", the bottom slip flips to show its handwriting: `suspends`, then `delay`.

*Animation, slide 8-2 · the lamp reads the shelf.*
- The oil lamp from 1-1 lights. It moves along the whole shelf, and a band of light travels with it, bright at label height and fading to dark over the jars' contents (`linearGradient`). Labels are lit, contents never are.
- As it passes each kind of label, a small green check rises beside it, one per sentence:
  - *shareable?* at `protected`;
  - *ceiling OK* at a task jar;
  - *one waiter per object* at two task jars whose `suspends` slips name different objects;
  - *blocking found* at a procedure whose `delay` slip is copied up to its caller's label.
- On "the whole program in hand", the camera pulls back. A second, faint shelf behind, the package bodies, stays dark throughout.

**Terms introduced:** qualifier, property list, `priority`, `suspendable`, `interrupt`, `protects`, `suspends`, `delay`, partition (in passing).

---

## 9. Outro *[recap]*

**What the video says:**
- Recap card:
  - **switch:** `-pr=ravenscar`; the sequential default is untouched;
  - **clock:** a protected input stream; `Clock` for one constant; static time functions;
  - **flags:** suspension objects; annotations that say what happens; `Current_State` gone;
  - **priorities:** from the configuration file, static, with an interrupt band above;
  - **interrupts:** attached statically, pragma right after its procedure;
  - **atomic:** on types, for single small values;
  - **labels:** task or protected, then the properties, then the admissions.
- "Concurrent SPARK doesn't guess. Everything it needs is written on the label, so it can check the whole shelf without opening a single jar."
- Title card.

*Animation, slide 9-1 · a labelled shelf.*
- The recap rows fill in on the left, one per beat.
- On the right, the shelf in full: every jar's label written, the cabinet's top shelf with `Buttons` at 31, the corked `Epoch`, the float jar, the powder packet, the *not stocked* card. The lamp rests, lit, at the right end, and every stopper is still in place.
- The title card fades in.

---

## Corrections and additions

1. **Range-checking interrupt IDs.** §3.1.4.3, §3.1.5.3 and §3.3.3.2 disagree about whether the Examiner range-checks the interrupt ID in `Attach_Handler`. The video claims only that the ID must be present.
2. **"Local, scalar type" (§3.1.5.4).** It is said as "a scalar type you declare", following R31.
3. *(Additions.)*
   - The rationale behind each rule, from Appendix C: R2, R3, R4, R5, R6, R7, R8, R10, R11, R12, R18, R25, R26, R31, R37.
   - The `Clock` constant shown in its use, an epoch (§A.4).
   - The `Buttons` handler example borrowed from §3.3.3.2.

## Open decisions

- **The title.** Alternatives: *On the Label*; *Declared in Advance*.
- **Seconds and Minutes.** *(Settled 2026-12-11.)* Standard Ada 2005's `Ada.Real_Time` (ARM D.8) declares `function Seconds (S : Integer) return Time_Span` and `function Minutes (M : Integer) return Time_Span`; the SPARK specification here omits them. The video stays with milliseconds, as the source does (`Milliseconds (1000)` for one second), and may add one small-type line, *standard Ada also has Seconds and Minutes; this specification lists only the three*.
- **`aliased`.** It is listed among the accepted words but useful only with hidden code; the video names it without explaining it. It could be dropped.
- **Footnote [1]** (the rejection changed from a syntax error to a semantic error at Examiner Release 7). Version history, so it is left out.
- **The command-line form.** The source gives `/pr=` as the primary form and `-pr` "on Unix". The video shows `-pr=ravenscar`; whether to show both is open.
- **The Set_False warning.** The source's mention of model checking could open a short aside on what model checking is. It is kept to a few words.
