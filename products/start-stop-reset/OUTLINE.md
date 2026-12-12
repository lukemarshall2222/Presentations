# Start, Stop, Reset *(working title)*
### A whole RavenSPARK program, end to end: a three-button stopwatch built from interrupt handlers, a suspension object, one periodic task and a protected display, with its whole-program flow checked before a single body is written

*An outline for a presentation of part of "The SPARK Ravenscar Profile", Issue 1.9 (12 October 2010), read from `material/ravenscar-guide.pdf` (a 60-page browser print):*
- *§4 and §4.1, the simple stopwatch, in full: the figure, the four package specifications, the main program, and the three package bodies (pp. 36–40);*
- *§4.2, the mine pump, for one line only: the source gives its requirements but no code (p. 40);*
- *for the one-phrase recaps of the rules the example exercises: the Ravenscar components (§2.1, pp. 8–9), the ceiling rule (§2.2.1.2, p. 9; §3.3.3.8 rule 6, p. 28), suspension objects and the warning about `Set_False` (§3.1.3.2, pp. 13–14; §3.3.3.6, pp. 26–27), interrupt handlers (§3.3.3.2, p. 23), virtual protected elements and `protects` (§3.3.3.5, pp. 25–26), the main program and its partition annotation (§3.3.5, pp. 30–31) and partition-wide flow (§3.4.2, pp. 33–34);*
- *the port examples in Appendix A.3.3–A.3.4 (pp. 47–49), for comparison with the stopwatch's display port.*

*Nothing was compiled or analysed: there is no Examiner on this machine, so the code is reviewed, not run.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "this section" or "this page". It names no people or publications, and doesn't mention other videos. It opens with a short refresher of what Ravenscar and RavenSPARK are. Every rule the example relies on is recapped in a phrase where it first matters, so nothing before it is needed.
- **Nothing on screen points into the source.** No page numbers, section numbers or rationale numbers appear in any panel, label or caption. Panels are titled by what they show (*package Timer*, *the main program*, *Display's body*). Page tags in this outline are production notes only.
- **The annotation style is dated.** The code uses the SPARK 2005 `--#` comment annotations, checked by the SPARK Examiner. The video says so once, in 1-2, and then presents the code as written.
- **Reviewed, not run.** Code on screen is real code from the source, with its print artefacts mended. Code invented for the video is labelled *for example*. The more robust timer in 6-2 is labelled *for example, not from the source*.
- **Voicing:**
  - Ravenscar is "Ravens-car"; RavenSPARK is "Raven spark"; SPARK is "spark".
  - Identifiers are spoken as words, without underscores: `TuningData` "tuning data", `UserPriority` "user priority", `TimerPeriod` "timer period", `StartClock` "start clock", `StopClock` "stop clock", `ResetClock` "reset clock", `AddSecond` "add second", `TimingLoop` "timing loop", `Release_Time` "release time", `StartButton` "start button", `ClockTime` "clock time".
  - `Suspend_Until_True` is "suspend until true"; `Set_True` and `Set_False` are "set true" and "set false"; `Attach_Handler` is "attach handler"; `Interrupt_Priority` is "interrupt priority".
  - `Timer.Operate` is "timer dot operate" only where the dot matters; otherwise "operate". `Display.State` is "display's state".
  - The port address `16#FFFF_FFFF#` is never read aloud; the voice says "a fixed memory address".
  - `--#` is never spoken.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.

**Animation.** Eight sections, 13 slides: §1, §3, §4, §5 and §6 have two each. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided** (grep of every outline):
  - control towers, railways, airlocks, stamps, doorways, piano rolls, kilns, asterisk footnotes;
  - the bell tower, the apothecary jars and the orrery of the earlier Ravenscar videos, and the kiosk, dovecote and irrigation channels kept for their neighbours;
  - a stopwatch has appeared before only as a small timing prop (a race marker, a "too late" readout), never opened up, so the cutaway below is new. "Escapement", "case back" and "mainspring" appear in no earlier outline.
- **Recurring element** (deliberate): **the stopwatch, in cutaway.**
  - The source's own three-button stopwatch (*Start*, *Stop*, *Reset*, a display reading 42) is drawn large, then opened like a watchmaker's cutaway, so each package is a part of the mechanism:
    - the three **buttons** are User's interrupt handlers, drawn orange;
    - a spring-loaded **catch** is the suspension object `Operate`: up means the timer may run, down means it waits;
    - the **escapement**, a toothed wheel that releases one tick per second, is the Timer task, drawn blue;
    - the **display**, with a short wire from its counter to a terminal at a fixed address, is Display's protected object and its port, drawn teal;
    - an engraved **spec plate** inside the lid holds TuningData's constants.
  - The **case back** carries a wiring diagram: the main program's partition annotation, drawn as wires from the three buttons and the clock to the catch and the display.
  - The stopwatch appears whole in 1-1, opens in 2-1, gains parts through §3–§4, turns over to its case back in §5, and closes and runs in the outro.
- The countdown ring is used for the three pause beats. Colours follow the series palette:
  - tasks blue; protected objects teal; `--#` annotations lilac; priorities and pragmas gold; interrupts orange; the clock slate;
  - errors rose; legal green.
- **Heavy effects,** each used once and for one meaning, all six from this video's pool:
  - `radialProgressiveBlur` (2-1): the case opening, the eye drawn from the outside of the watch into its works;
  - `shadowsHighlights` (4-2): a dark corner lifted to show where the reset button's call reaches the display, the reason for its high ceiling;
  - `pattern` (5-1): the influence of each button travelling along the case-back wiring, each source with its own fill;
  - `chromaticAberration` (6-2): the race, a Stop press and the timer's re-arm landing at the same instant, so the catch shows a split double image;
  - `vibrance` (7-1): the count reaching the display through the port, the numerals coming up vivid;
  - `linearProgressivePixelate` (8-1): the mine pump, a bigger system sketched beside the stopwatch, coarse at one end because only its requirements are given here.
- Code from the source carries a small panel title saying what it is (*package User*, *Timer's body*); mended code carries *print artefact mended*; invented code carries *for example*.


**Storyboard (2026-12-11).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html` with 102 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 13, one per slide. Chapters: Cold open, The parts, Buttons and catch, The display, The wiring, The bodies, Close.
- **Runtime:** about 10:18, estimated from the script with no audio yet, including the three 4 s countdowns and the chapter cards (narration 9:59). That is a little under the ≈ 11 min target.
- **Code:** the shared Ada + SPARK 2005 highlighter in `src/pat.tsx`. The User, Display and Timer task-body listings have long comments wrapped to fit, and say so in their panel titles; the main program is shown with its end-of-line comments omitted (which also removes the print-artefact line), titled *the main program · end-of-line comments omitted* rather than *print artefact mended*. Display's body keeps the compact one-line `Initialize`/`AddSecond` bodies as the outline quotes them.
- **Effects:** all six, once each, as allotted, each checked at full size.
  - `radialProgressiveBlur` (2-1) wraps the whole watch and lid while the front fades and the lid swings open.
  - `shadowsHighlights` (4-2): the corner round the display's housing sits under a soft radial shade before the answer; on the answer the effect lifts its shadows while the shade fades, so the call path and the housing come up out of the dark. Without the shade the effect had nothing visible to lift.
  - `pattern` (5-1) is one layer: a single chevron tiled by the effect and masked to the wires (an SVG mask redrawn as each wire draws), flowing along them over the wires' own colours. So every source shares one chevron texture, carried in its wire's colour, rather than a different fill per source.
  - `chromaticAberration` (6-2) is applied to a small box holding two copies of the catch, one down and one up; the watch's own catch is hidden for that moment.
  - `vibrance` (7-1) sits on a copy of the display's inside, with the numerals in a muted teal that the effect brings up.
  - `linearProgressivePixelate` (8-1) is sharp over the left 40 % of the mine-pump sketch and coarse towards its far edge.
- **Deviations from the animation text:**
  - **1-1:** the count ticks from 42 once a second between Start and Stop, so it holds at whatever it has reached (43 with the estimated timing), not necessarily 44.
  - **1-2:** the rules are on a brass plate beside the watch, joined by a hinge, rather than on the turned lid; on the title the plate fades and the watch moves under the title box. The title card's subtitle is *A stopwatch in RavenSPARK* (as on the thumbnail), not *A RavenSPARK program, end to end*; the narration says the same. The `--#` note is a caption under the plate.
  - **2-1:** the four parts are labelled by leader lines to a column of labels at the right (*User · the buttons*, *Timer · the escapement*, *Display · the number*, *TuningData · the plate in the lid*), with `package TuningData` below them. The two `31`s are highlighted as one range (rows 4–6), then `15` alone.
  - **3-1:** the interrupt wires run up from above the button names to the three source tags. A caption at the bottom says what Start/Stop and Reset touch. The private-part panel's label sits at its top right.
  - **3-2:** the wheel-to-display arrow is short (the two parts are close); the clock's `null` line ends in a stop bar on the wheel, and its label sits under the watch. `TimingLoop` is a tag to the left of the case.
  - **4-1:** the display is shown through a detail window onto the lower half of the works; the State label sits inside the housing. The spark rises from below the sleeved wire and drops away.
  - **4-2:** Start, Stop and Reset sit on the `31` line and the wheel on `15`. The Reset call path runs along above the catch and down into the housing; *ceiling violation* sits beside it, and the source's comment about the surprisingly high priority comes in as a small card on "ceiling rule".
  - **5-1:** the turn-over is a horizontal flip. The case back has no buttons. Terminal names are dark chips on the brass. "Leave out a package" fades the Timer section and turns the wheel-to-display wire rose, with the `Timer.Operate,` line of the annotation marked rose, then restores it. The three missing bodies are dashed boxes under the watch.
  - **5-2:** the case back carries a small wheel (*TimingLoop*) between the catch and the display, so the chain bead visibly passes button → catch → task → display.
  - **6-1:** the clock is drawn twice: small in the works and enlarged as a dial at the top left, where the hand, the gold one-second mark and the three slightly late past marks are shown. The two procedures and the task body are on two cards.
  - **6-2:** the "here" gap is a rose bar beside the card. The labels *Stop: down* and *re-arm: up* sit beside the catch during the moment. The race-free sketch is titled *for example, not from the source · annotations omitted*; in the mechanism the catch is replaced by a teal box *Gate* and the re-arm spring goes. The display keeps counting up through the rest of the scene.
  - **7-1:** User's three handler bodies are three small cards above the watch. The `pragma Volatile (Port);` card is titled *for example, not from the source*, as the brief asked, rather than *for example: as the source's own port examples do*.
  - **8-1:** the closed watch ticks on the right throughout the recap; on the mine pump it shrinks to the lower middle and the sketch sits at the right. A caption carries the closing line.


**Video (2026-12-11).** `out/start-stop-reset.mp4`, 9:18, 1920×1080, seven chapters. It was voiced by Clyde on eleven_v4, about 7,800 characters, with no redos.
- **Speech-to-text check:** only spellings ("31" for "thirty one", run-together identifiers, "optimize").
- **Captions:** "thirty one" is joined into one token before captions are split; it had been breaking across two cues.
- **Full-size frame check:** every cue and scene end at the voiced timing. Fix: in 4-2 the `ResetClock → Initialize → State.Reset` label moved up under the green rod, out of the way of the orange Start and Stop lines. The dark shade round the display before the answer is the `shadowsHighlights` corner and stays as designed.
- **Player and viewer:** it plays from `deck/` and is in the viewer's SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min, 13 slides, in 8 sections. |
| **Assumed audience** | A programmer who knows some Ada and has seen SPARK's `--#` annotations (`global`, `derives`), but not its concurrency rules. |
| **Thesis** | A small concurrent program shows every RavenSPARK idea working together. Three interrupt handlers, one suspension object, one periodic task and one protected display are declared in package specifications. The main program states how information flows through the whole program. The checker can confirm that claim, and the priority rules, before any package body exists. The bodies then just do what the specifications promised, with one honest exception: a race the source itself points out. |
| **One-line answer** | Declare every part and its priority in the specs, write the whole program's flow on the main program, check it, and only then write the bodies. |

**Pause beats (3):**
- §4, slide 4-2: Display's protected object has no interrupt handler, yet its priority is 31, the very top. Why does it need a ceiling that high?
- §5, slide 5-2: read the main program's annotation. Does pressing Reset affect whether the clock is running?
- §6, slide 6-2: the timer waits on its catch, then immediately sets it again to keep itself running. What happens if Stop is pressed between those two lines?

---

## Where the source needs correcting

1. **A line break inside the partition annotation (p. 38).** The comment on `User.StopButton` wraps, so the print shows the word `name` alone at the start of the next line. That is a print artefact of the web page, not code. The video shows the annotation with the comment on one line, labelled *print artefact mended*.
2. **The display port has no `pragma Volatile` (p. 40).** Display's body places `Port` at a fixed address with `for Port'Address use 16#FFFF_FFFF#;`, but doesn't mark it `pragma Volatile`. The source's own port examples (pp. 48–49) add `pragma Volatile (RawPort); -- stop the compiler optimising the port away!`. Without it, a compiler may drop or merge the writes to the port. The video shows the body as written and adds the missing line in a small card labelled *for example: as the source's own port examples do*.
3. **The stop button uses `Set_False`, which the source itself advises against (pp. 14, 39).** The general rule says `Set_False` "has to be used with considerable care", is "extremely easy" to race with, and is not recommended without analysis such as model checking. The stopwatch's `StopClock` uses it, and the race it warns about is exactly the one the timer's own comment admits (pause beat 3). Not an error, but the video connects the two.
4. **Loose but harmless annotations (pp. 37–38, 40).** `Display.Initialize`, `PT.Reset` and `User`'s `ResetClock` all say the display's state is derived from itself (`from *`). Reset's refined body sets `Counter` and `Port` from nothing, so the abstract annotation claims a dependency that isn't there. More dependencies than needed is the safe direction for information flow, so this isn't wrong; the video shows the annotations as written and doesn't comment on them.
5. **Checked and found correct, noted so nobody "fixes" them:**
   - `TT`'s `derives Operate from &` (from nothing) is right: every operation on a suspension object derives it from nothing.
   - The partition annotation's `Timer.Operate from *` comes from the rule that a task's suspension object is added as an import of the task's exports, not from any body; and `Display.State` depends on the Start and Stop buttons because influence is closed transitively (buttons → catch → display).
   - The main program needs no plain loop of its own because the program contains a task, as its last comment says.

**Additions** (not in the source):
- **Each lap re-reads the clock, so the count drifts.** The timer's loop sets `Release_Time := Ada.Real_Time.Clock;` and then adds the period, every lap. That measures each second from whenever the task got round to reading the clock, which is how a relative delay behaves: small lateness adds up over a long run. It's a reasonable choice for a stopwatch that must resume cleanly after Stop, but it gives up the drift-free absolute schedule. Stated in one line in 6-1, labelled as an observation.
- **A more robust timer** (*for example, not from the source*; the source leaves this "as an exercise"). The catch is replaced by a small protected object with a `Running` flag and one entry, `Wait_Running`, whose barrier is `when Running`. Start sets `Running` to True, Stop sets it to False, and the task calls the entry once per lap. Nothing is re-armed by the task, so a Stop can't be overwritten. Shown in 6-2 after the answer, as a sketch, with the remark that it would need its own annotations and a ceiling of 31, since the interrupt handlers call it.
- **The counter's range.** `Counter : Natural := 0;` grows by one a second. Proving `Counter + 1` can't overflow would need a bound: a 32-bit `Natural` lasts about 68 years at one a second. Kept out of the narration; noted here for the open decisions.
- **Why the suspension object needs no ceiling.** The interrupt handlers call `Timer.StartClock`, which calls `Set_True` on `Operate`. A suspension object has no priority property, so there's no ceiling to break; only Reset's call into a protected object raises the priority question. One phrase in 4-2.

---

## 1. Cold open: a stopwatch *[§4.1 opening, p. 36; refresher from §2.1, pp. 8–9]*

**From the source:** "a simple stopwatch that counts and displays seconds. The watch has three buttons: the first starts the timer, the second stops it and the third resets the counter to zero but does not change whether the watch is running or not." The figure shows the watch with *Start*, *Stop* and *Reset* on top and a display reading 42.

**What the video says:**
- "Three buttons, one number. Start counts seconds, Stop pauses, and Reset sets the count back to zero without starting or stopping anything."
- "Inside, it's a concurrent program. Buttons arrive as interrupts, a task keeps time, and the display is shared. Let's build the whole thing, and have every part of it checked before it runs."

*Animation, slide 1-1 · three buttons.*
- The stopwatch from the source's figure, redrawn large at centre: a rounded case, three buttons on top labelled *Start*, *Stop*, *Reset*, the display reading `42`.
- On "Start counts seconds", *Start* presses down and the display ticks `42 → 43 → 44`, one tick a second.
- On "Stop pauses", *Stop* presses and the number holds at `44`.
- On "Reset", *Reset* presses and the number drops to `0`, still holding; a small caption: *zero, but still stopped*.
- On "a concurrent program", three faint tags fade in around the case and stay: *interrupts* (orange, by the buttons), *a task* (blue, inside), *shared* (teal, by the display).

**Terms introduced:** none yet.

### 1, second slide: What Ravenscar and RavenSPARK promise *[§1, p. 7; §2.1, pp. 8–9]*

**From the source:** the Ravenscar profile allows a fixed set of non-terminating tasks, shared data that is protected objects or Atomic variables, suspension objects and single-entry protected objects for synchronisation, absolute timing, and fixed priorities with ceiling locking. RavenSPARK adds annotations and restrictions so the remaining errors are ruled out statically.

**What the video says:**
- "Ravens-car is a subset of Ada's tasking: a fixed set of tasks that never end, shared data only inside protected objects, fixed priorities, and waits only until an absolute time or on one signal."
- "Raven spark adds annotations, so a checker can rule out the concurrency errors that are left, before the program runs. This is SPARK's 2005-era style: the annotations are comments starting with dash dash hash."
- Title: *Start, Stop, Reset*, subtitle *A RavenSPARK program, end to end*.

*Animation, slide 1-2 · the rules on the lid.*
- The stopwatch slides left and turns a quarter so its lid faces the viewer. Four short rules are engraved on the lid one by one as they are said, each with its colour: *a fixed set of tasks, never ending* (blue), *shared data only when protected* (teal), *fixed priorities* (gold), *wait until a time, or on one signal* (slate).
- On "annotations", a single lilac line is scratched under them: `--# global in out Display.State;`, with the small note *SPARK 2005 style: annotations are `--#` comments*.
- On the title, the lid closes, and the title box sets above the watch.

**Terms introduced:** Ravenscar profile, RavenSPARK, `--#` annotation.

---

## 2. The parts list *[§4.1, pp. 36–37: TuningData]*

**From the source:** "The program comprises three main packages: a User interface, a Timer task and a Display manager. A fourth package provides a set of constants that can be used to 'tune' the behaviour of the program."
```ada
package TuningData
is
   -- priorities
   UserPriority    : constant System.Interrupt_Priority := 31;
   TimerPriority   : constant System.Priority := 15;
   DisplayPriority : constant System.Interrupt_Priority := 31;

   -- task periodicities
   TimerPeriod     : constant Ada.Real_Time.Time_Span :=
     Ada.Real_Time.Milliseconds (1000); -- 1 second counter
end TuningData;
```

**What the video says:**
- "Four packages. User holds the buttons, Timer holds the task that counts, Display holds the number. And tuning data holds the constants they share."
- "Two priorities sit at thirty-one, the top of the interrupt range, and the timer sits at fifteen, an ordinary priority. The period is a thousand milliseconds: one second."
- "Every priority is a constant, fixed before the program runs, so every priority rule can be checked."

*Animation, slide 2-1 · opening the case.*
- The stopwatch's front lifts away like a watchmaker's cutaway. As it opens, the outer case blurs and the centre stays sharp (`radialProgressiveBlur`), drawing the eye into the works, then the blur clears.
- Inside, four parts are labelled in turn as they're named: the three buttons and their linkage (*User*, orange), the toothed escapement wheel (*Timer*, blue), the display with a short wire to a terminal (*Display*, teal), and an engraved plate inside the lid (*TuningData*).
- The `TuningData` code card sets beside the plate. On "thirty-one", both `31`s light gold, and small gold tags `31` hang from the buttons and the display. On "fifteen", a gold `15` tag hangs from the escapement.
- On "one second", the escapement's wheel advances exactly one tooth.

**Terms introduced:** priority, `System.Interrupt_Priority`, period.

---

## 3. The buttons *[§4.1, pp. 36–37: package User; recap from §3.3.3.2, p. 23]*

**From the source:**
```ada
package User
--# own protected Buttons : PT -- Buttons will be declared in the package body
--#                 (Interrupt => (StartClock => StartButton,
--#                                StopClock  => StopButton,
--#                                ResetClock => ResetButton),
--#                  -- we provide interrupt stream names for the three interrupt handlers
--#                  Priority => TuningData.UserPriority);
is
private
   protected type PT is
      pragma Interrupt_Priority (TuningData.UserPriority);
      procedure StartClock;
      --# global out Timer.Operate;
      --# derives Timer.Operate from ;
      pragma Attach_Handler (StartClock, 1);
      procedure StopClock;
      --# global out Timer.Operate;
      --# derives Timer.Operate from ;
      pragma Attach_Handler (StopClock, 2);
      procedure ResetClock;
      --# global in out Display.State;
      --# derives Display.State from *;
      pragma Attach_Handler (ResetClock, 3);
   end PT;
end User;
```
"The start and stop button alter a suspension object that controls whether the timer task runs. The reset button calls the display manager to zero the second count."

**What the video says:**
- "Each button is an interrupt handler: a protected procedure with no parameters, attached to an interrupt number. Handlers run at interrupt priority, so the type says interrupt priority, thirty-one."
- "The own variable tells the checker three things up front: Buttons is protected, it holds interrupt handlers, and each handler gets a name for where its interrupts come from: start button, stop button, reset button."
- "Start and Stop each set a flag in the timer, from nothing. Reset changes the display's state."
- "The type is in the private part. Nobody outside needs it; the checker reads it anyway."

*Animation, slide 3-1 · three named wires.*
- The cutaway zooms to the buttons. Under each button a wire runs down out of the case, and on "a name for where its interrupts come from" each wire gets a small orange tag at its free end: `StartButton`, `StopButton`, `ResetButton`.
- The `package User` code card sets to the right; the `Interrupt => (…)` lines light orange as the tags appear.
- On "attached to an interrupt number", the three `pragma Attach_Handler` lines light gold in turn, and the numbers `1`, `2`, `3` fade up on the button caps.
- On "Start and Stop each set a flag", the Start and Stop linkages run inward to a small catch (not yet named); on "Reset changes the display", the Reset linkage runs to the display.
- On "private part", a translucent panel slides over the protected type in the card; its outline stays visible through the panel: *private, but read by the checker*.

**Terms introduced:** interrupt handler, `pragma Attach_Handler`, `pragma Interrupt_Priority`, interrupt stream name.

### 3, second slide: The escapement *[§4.1, p. 37: package Timer spec]*

**From the source:**
```ada
package Timer
--# own protected Operate (suspendable); -- Operate is a suspension object
--#     task TimingLoop : TT;
is
   procedure StartClock;
   --# global out Operate;
   --# derives Operate from ;
   procedure StopClock;
   --# global out Operate;
   --# derives Operate from ;
private
   task type TT
   --# global    out Operate;
   --#        in out Display.State;
   --#        in     Ada.Real_Time.ClockTime;
   --# derives Operate       from &
   --#         Display.State from * &
   --#         null          from Ada.Real_Time.ClockTime;
   --# declare suspends => Operate;
   is
      pragma Priority (TuningData.TimerPriority);
   end TT;
end Timer;
```

**What the video says:**
- "Timer owns the catch: Operate, a suspension object. It's a protected flag a task can wait on, and the own variable says so: suspendable."
- "Start clock and stop clock just set it, up or down."
- "The task, timing loop, is declared with its type, so the checker knows it exists from this spec alone. Its annotation is the whole story of one lap, repeated forever: it sets Operate, it updates the display's state, and it reads the clock but nothing it produces depends on the clock's value."
- "And it admits where it waits: suspends on Operate. That's how the checker knows only one task ever waits on this catch."

*Animation, slide 3-2 · the catch and the wheel.*
- The cutaway shows the escapement wheel (blue) and, beside it, a small spring-loaded catch resting against one tooth. On "Operate", the catch is named `Operate` in teal, with a tag *suspendable*.
- On "up or down", the catch lifts (the wheel is free) and drops (the wheel is held), once each.
- The `package Timer` card sets to the right. On "the whole story of one lap", its three `derives` lines light lilac in turn, and three small arrows draw on the mechanism: from the wheel up to the catch (*from nothing*), from the wheel to the display (*from itself*), and from a slate clock face into the wheel, ending in a small dashed stop (*null: the clock sets when, not what*).
- On "suspends on Operate", the `declare suspends => Operate;` line lights, and a single short hook draws from the wheel to the catch, tagged *one waiter*.

**Terms introduced:** suspension object, `suspendable`, `own task`, `declare suspends`, `derives null from`.

---

## 4. The display *[§4.1, pp. 37–38: package Display spec; recap from §3.3.3.5, pp. 25–26]*

**From the source:**
```ada
package Display
--# own out       Port; -- an output port ...
--#     protected State : PT (priority => TuningData.DisplayPriority,
--#                           protects => Port); -- which is protected by State
is
   procedure Initialize;
   --# global in out State;
   --# derives State from *;
   procedure AddSecond;
   --# global in out State;
   --# derives State from *;
private
   protected type PT is
      pragma Interrupt_Priority (TuningData.DisplayPriority);
      -- we need this surprisingly high priority because procedure Reset is called
      -- by interrupt handler User.ResetClock and we would have a priority ceiling violation
      -- if protected object State was lower than that of the caller.
      procedure Increment;
      --# global in out PT;
      --# derives PT from *;
      procedure Reset;
      --# global in out PT;
      --# derives PT from *;
   private
      Counter : Natural := 0; -- the second counter
   end PT;
end Display;
```

**What the video says:**
- "Display keeps the count inside a protected object, State, with one counter starting at zero."
- "It also owns an output port: the wire to the screen. The port is an ordinary variable, but protects says State is its only user. The port behaves as if it were inside State, so only State's operations can write it."
- "Outside, Display offers two plain procedures: initialize and add second. Each simply calls into State."

*Animation, slide 4-1 · the sealed wire.*
- The cutaway shows the display: a counter wheel inside a teal housing (*State*), and from it a short copper wire running to a terminal at the case edge marked *a fixed memory address*.
- On "an output port", the terminal glows slate and the label `Port (out)` appears.
- On "protects", a teal sleeve slides along the wire from the housing to the terminal, enclosing it, and the label `protects => Port` sets on the sleeve. A small rose spark tries to touch the wire from outside the sleeve and is turned away: *only State writes it*.
- On "two plain procedures", two small push-rods labelled `Initialize` and `AddSecond` appear outside the housing, each pressing a lever inside it labelled `Reset` and `Increment`.

**Terms introduced:** `protects`, virtual protected element (named once: "a variable that behaves as if it were inside the protected object").

### 4, second slide: Why thirty-one *[§4.1, p. 38; ceiling rule from §2.2.1.2, p. 9 and §3.3.3.8 rule 6, p. 28]*

**From the source:** Display's `PT` uses `pragma Interrupt_Priority (TuningData.DisplayPriority)`, with the comment: "we need this surprisingly high priority because procedure Reset is called by interrupt handler User.ResetClock and we would have a priority ceiling violation if protected object State was lower than that of the caller."

**What the video says:**
- **Pause beat 1:** "Display has no interrupt handler, yet its protected object sits at thirty-one, the very top. Why does it need a ceiling that high?"
  - *Answer:* "Because an interrupt handler calls it. Reset clock runs at thirty-one, and it calls initialize, which calls into State. The ceiling rule says a protected call may only go to an object whose ceiling is the same or higher. So State's ceiling must be at least thirty-one, and thirty-one is the top."
- "The timer calls in too, at fifteen. Going up is always fine."
- "Start and Stop are interrupt handlers as well, but they only touch the catch. A suspension object has no priority at all, so there's no ceiling to break."

*Animation, slide 4-2 · the dark corner.*
- The whole cutaway dims to a schematic: the Reset button at a gold level line marked `31` at the top, the escapement on a line marked `15`, and the display's housing.
- The pause beat: the question sets above; the countdown ring runs, and nothing moves.
- On the answer, the shadowed lower corner where Reset's linkage meets the display lifts into view (`shadowsHighlights`), showing the call path `ResetClock → Initialize → State.Reset` drawn as a rod from the `31` line down to the housing.
- A dashed ceiling line is drawn across the housing at `15`; the rod hits it and turns rose, with *ceiling violation* beside it. The line then rises to `31`; the rod passes, green, and the housing's tag reads `31`.
- On "going up is always fine", a blue rod from the escapement at `15` reaches the housing, green.
- On "no priority at all", the catch is outlined with a small slate tag *no ceiling*, and the Start and Stop rods reach it without a check.

**Terms introduced:** ceiling, priority ceiling violation.

---

## 5. The wiring on the case back *[§4.1, p. 38: the main program; recap from §3.3.5, pp. 30–31 and §3.4.2, pp. 33–34]*

**From the source:**
```ada
with User, Timer, Display; -- this clause determines what the program includes
--# inherit User, Timer, Display, Ada.Real_Time;
--# main_program; -- following annotation is the partition annotation
--# global in     User.StartButton, -- this is a user-defined, interrupt stream name
--#               User.StopButton,  -- this is a user-defined, interrupt stream name
--#               User.ResetButton, -- this is a user-defined, interrupt stream name
--#               Ada.Real_Time.ClockTime;
--#        in out Timer.Operate,
--#               Display.State;
--# derives Timer.Operate from *,
--#                            User.StartButton,
--#                            User.StopButton &
--#         Display.State from *,
--#                            Timer.Operate,
--#                            User.StartButton,
--#                            User.StopButton,
--#                            User.ResetButton &
--#         null          from Ada.Real_Time.ClockTime;
procedure Main
--# derives ; -- this is just the annotation for the environment task itself
is
   pragma Priority (10); -- the environment task must have a priority
begin
   null; -- all the real work is done by the interrupts and the task, not by the main program!
end Main;
```
"We do not, yet, need bodies of the three principal packages we have written." *(The `StopButton` comment line is mended; see correction 1.)*

**What the video says:**
- "The main program does almost nothing. Its body is null. Its with clause decides which packages are in the program, and its annotation states how information flows through the whole of it."
- "Inputs: the three buttons and the clock. What changes: the catch and the display."
- "The checker builds the same picture itself: it takes every task and every interrupt handler it finds in the specs, joins their annotations wherever one's output is another's input, and follows every chain to its end. Then it compares the result with what you wrote. Leave out a package with a task in it, and the picture won't match."
- "And none of this needs a single package body. The bodies come later."
- "No loop here: the program has a task, and the task never ends."

*Animation, slide 5-1 · the case back.*
- The stopwatch turns over. Its case back is a brass plate engraved with a wiring diagram: four source terminals on the left (`StartButton`, `StopButton`, `ResetButton` in orange, `ClockTime` in slate) and two on the right (`Timer.Operate` teal, `Display.State` teal).
- The main program's card sets beside it; on "body is null", the `null;` line lights.
- On "joins their annotations", the wires draw themselves, each source's influence carried by its own fill pattern along the wire (`pattern`: Start in diagonal hatching, Stop in dots, Reset in cross-hatching): Start and Stop run to the catch; from the catch a wire runs on to the display, carrying both hatchings with it; Reset runs straight to the display. `ClockTime` runs in and ends at a small dashed stop: `null`.
- On "compares the result", each wire's end lights green against the matching `derives` line in the card.
- On "leave out a package", the Timer section of the diagram fades out; the catch-to-display wire breaks, and the `Display.State from … Timer.Operate` line turns rose: *won't match*. It fades back in.
- On "none of this needs a single package body", three empty body outlines appear dashed under the watch: *not written yet*.

**Terms introduced:** main program, partition annotation, whole-program (partition-wide) flow.

### 5, second slide: Read the wiring *[§4.1, p. 38]*

**From the source:** "We can check that the partition flow relation is as expected noting that all three user buttons affect the state of the display but that the reset button does not affect suspension object Timer.Operate and so does not start or stop the clock."

**What the video says:**
- **Pause beat 2:** "Read the annotation. Does pressing Reset affect whether the clock is running?"
  - *Answer:* "It doesn't. Timer dot operate depends on itself, start and stop. Reset isn't there. The display depends on all three buttons, which is right: Start and Stop decide whether the count moves, Reset sets it to zero."
- "Two details the checker supplies itself. Operate depends on itself because the task waits on it: whatever a task waits on counts as an input to everything the task does. And the display depends on Start and Stop only through the catch: button, catch, task, display. The checker follows every chain to its end."

*Animation, slide 5-2 · following a wire.*
- The case back from 5-1, still; the `derives Timer.Operate from` lines are framed.
- The pause beat: the question sets; the countdown ring runs, and nothing moves.
- On the answer, a single small bead travels from `ResetButton` along its wire, reaching only `Display.State`; the catch terminal stays dark, and a green tag sets beside it: *Reset never touches Operate*.
- On "depends on itself", a short loop of wire draws from the catch back to itself, tagged *the task waits on it*.
- On "button, catch, task, display", a bead travels from `StartButton` through the catch, round the escapement and on to the display, each stop lighting in turn.

**Terms introduced:** none new.

---

## 6. The timer's body *[§4.1, pp. 39–40: package body Timer]*

**From the source:**
```ada
package body Timer
is
   Operate    : Ada.Synchronous_Task_Control.Suspension_Object;
   TimingLoop : TT;

   procedure StartClock is
   begin
      Ada.Synchronous_Task_Control.Set_True (Operate);
   end StartClock;

   procedure StopClock is
   begin
      Ada.Synchronous_Task_Control.Set_False (Operate);
   end StopClock;

   task body TT is
      Release_Time : Ada.Real_Time.Time;
      Period : constant Ada.Real_Time.Time_Span :=
        TuningData.TimerPeriod;
   begin
      Display.Initialize; -- ensure we get 0 on the screen at start up
      loop
         -- wait until user allows clock to run
         Ada.Synchronous_Task_Control.Suspend_Until_True (Operate);
         -- Keep the task running, the previous call will have set Operate to False.
         -- Note that this is rather questionable - we risk a race condition with the operation of
         -- the user's stop button.  More robust solutions are left as an exercise for the reader!
         Ada.Synchronous_Task_Control.Set_True (Operate);
         -- once running, count the seconds
         Release_Time := Ada.Real_Time.Clock; -- must be simple assignment
         Release_Time := Release_Time + Period;
         delay until Release_Time;
         -- each time round, update the display
         Display.AddSecond;
      end loop;
   end TT;
end Timer;
```

**What the video says:**
- "Start and stop set the catch up or down. The task puts zero on the screen once, then loops forever."
- "Each lap: wait on the catch. Waiting takes the catch down again as it lets the task through, so the task puts it straight back up, to keep itself running."
- "Then read the clock, add one second, wait until that time, and add a second to the display."
- "Reading the clock is a simple assignment on its own line, because a function that reads shared state may only appear directly in an assignment."
- "One thing to notice: each second is measured from when the task read the clock, so small delays add up over a long run. Here that buys a clean restart after Stop."

*Animation, slide 6-1 · one lap of the escapement.*
- The cutaway, front side again, close on the catch and the wheel. Timer's body card sets to the right.
- On "puts zero on the screen once", the display flicks to `0` and the `Display.Initialize;` line lights.
- The loop is walked once, each line lighting as its step happens on the mechanism:
  - `Suspend_Until_True`: the wheel is held by the catch until the catch is up, then the catch drops as the wheel slips through one notch;
  - `Set_True`: a small spring pushes the catch straight back up;
  - `Clock` and `+ Period`: a slate pointer reads the clock face, and a gold mark is set one second ahead on the dial;
  - `delay until`: the wheel waits, then advances exactly one tooth as the pointer reaches the mark;
  - `AddSecond`: a rod pushes the display, which ticks `0 → 1`.
- On "small delays add up", the gold marks of three past laps show on the dial, each a hair later than a whole second, with a tiny slate bracket: *each second measured from the clock read*.

**Terms introduced:** none new.

### 6, second slide: The race *[§4.1, p. 39; the `Set_False` warning from §3.1.3.2, p. 14]*

**From the source:** the timer's comment: "Note that this is rather questionable - we risk a race condition with the operation of the user's stop button. More robust solutions are left as an exercise for the reader!" The rule for suspension objects: `Set_False` "has to be used with considerable care since it is extremely easy to generate race conditions with it … We do not recommend the use of Set_False unless it is supported by suitable analysis such as model checking."

**What the video says:**
- **Pause beat 3:** "The task waits on the catch, then sets it again to keep running. What happens if Stop is pressed between those two lines?"
  - *Answer:* "Stop sets the catch down, and a moment later the task sets it back up. The press is lost, and the clock keeps running. The code's own comment admits it: this is a race with the stop button, and it's exactly the kind of race set false is warned against."
- "The checker can't see it. Every annotation here is true: the race is about timing, not about which values flow where."
- "One fix, sketched: replace the catch with a small protected object holding a running flag, with an entry that only lets the task through while running is true. Start and Stop set the flag; the task never re-arms anything, so a Stop can't be overwritten." *(Shown as a sketch, for example, not from the source.)*

*Animation, slide 6-2 · two signals at once.*
- Close on the catch, the `Suspend_Until_True` and `Set_True` lines framed in the card, with a thin gap between them marked *here*.
- The pause beat: the question sets; the countdown ring runs, and nothing moves.
- On the answer, two hands arrive at the catch at the same instant: the orange Stop linkage pushing it down, the blue re-arm spring pushing it up. For a moment the catch shows as a split double image, one copy down and one up (`chromaticAberration`), then it resolves to **up**. The Stop button's tag turns rose: *press lost*. The display keeps ticking.
- On "every annotation here is true", the case-back wiring appears small in the corner, all green: *flow is right; timing isn't checked*.
- On "one fix, sketched", a small card slides in, labelled *for example, not from the source*: a teal box `protected Run` with `Running : Boolean := False;`, `procedure Start` / `procedure Stop`, and `entry Wait_Running when Running`. In the mechanism the spring-loaded catch is replaced by a gate that only the buttons move; the re-arm spring disappears.

**Terms introduced:** race condition.

---

## 7. The other two bodies *[§4.1, pp. 39–40: package bodies User and Display]*

**From the source:** User's body declares `Buttons : PT;` and each handler is one call: `Timer.StartClock;`, `Timer.StopClock;`, `Display.Initialize;`. Display's body:
```ada
package body Display
is
   State : PT;
   Port  : Integer;
   for Port'Address use 16#FFFF_FFFF#;

   protected body PT is
      procedure Increment
      --# global in out Counter; out Port; -- refined annotation
      --# derives Port, Counter from Counter;
      is
      begin
         Counter := Counter + 1;
         Port := Counter;
      end Increment;

      procedure Reset
      --# global out Counter, Port;
      --# derives Counter, Port from ;
      is
      begin
         Counter := 0;
         Port := Counter;
      end Reset;
   end PT;

   procedure Initialize is begin State.Reset; end Initialize;
   procedure AddSecond  is begin State.Increment; end AddSecond;
end Display;
```

**What the video says:**
- "The buttons' bodies are one line each: start clock, stop clock, initialize. Interrupt handlers should be short, and these are."
- "Display's body puts the port at a fixed memory address. Inside the protected body, the port really is used like one of State's own variables: increment adds one and writes the count to the port; reset writes zero."
- "The annotations here are written in terms of the counter and the port, State's real parts. Outside, the same operations are described just as changing State."
- "One line is missing: the port should be marked volatile, as other ports are, so the compiler can't optimise its writes away."

*Animation, slide 7-1 · the count reaches the glass.*
- The cutaway turns to the display side. On the left, User's three one-line handlers sit as three small cards beside the three buttons.
- Display's body card sets to the right. On "a fixed memory address", the terminal at the end of the wire is labelled `Port` with *a fixed memory address* beneath it (the hex address appears only in the code).
- On "increment", the counter wheel turns one place and a pulse runs down the sleeved wire to the terminal; as it arrives, the display's numerals come up vivid (`vibrance`) on the new count, then settle.
- On "reset writes zero", the counter spins back to `0` and a pulse runs down the wire; the numerals settle on `0`.
- On "written in terms of the counter and the port", the refined annotation lines light lilac and map with thin lines to the counter wheel and the wire; the outer `derives State from *` in a faint spec card maps to the housing as a whole.
- On "should be marked volatile", a small card appears under the body code, labelled *for example: as the source's own port examples do*: `pragma Volatile (Port);`.

**Terms introduced:** refined annotation.

---

## 8. Outro *[recap; §4.2, p. 40 for the mine pump]*

**From the source (§4.2):** a larger example: the pump must remove water when the level is too high, must not run when the methane level is too high, can be switched on and off by the operator, keeps the operator informed, and logs every critical event. The source gives only these requirements here.

**What the video says:**
- Recap card:
  - **specs first:** every part, its priority and what it touches, in package specifications;
  - **buttons:** interrupt handlers with named sources, at interrupt priority;
  - **the catch:** a suspension object, one waiter, no ceiling;
  - **the display:** a protected object that owns its port, with a ceiling high enough for its highest caller;
  - **the whole program:** its flow stated on the main program and checked before any body exists;
  - **what's left:** timing races, which flow analysis can't see.
- "The same approach scales to bigger systems, like a mine pump that must pump out water but never run while methane is high. The pattern is the same: declare every part up front, and let the checker hold you to it."
- "A stopwatch is three buttons and a number. In Raven spark it's also a promise, written down before it runs, of exactly what can affect what."
- Title card.

*Animation, slide 8-1 · the watch closes.*
- The recap rows fill in on the left, one per beat.
- On the right the cutaway closes, front and back, into the plain stopwatch of 1-1; Start presses and the display ticks steadily.
- On "a mine pump", a second, larger sketch appears beside the stopwatch: a shaft, a pump, a water-level gauge, a methane sensor, an operator panel and a log. It resolves from coarse blocks at its far edge to sharp lines near the watch (`linearProgressivePixelate`) and stays partly coarse: *requirements only*.
- The title card fades in over the dimmed recap.

---

## Corrections and additions

1. The partition annotation's wrapped comment (`name` on its own line) is a print artefact; shown mended.
2. Display's memory-mapped `Port` lacks the `pragma Volatile` that the source's own port examples include; shown as a *for example* addition.
3. `StopClock` uses `Set_False`, which the source itself advises against without further analysis; connected to the race in 6-2.
4. *(Additions.)*
   - Re-reading the clock each lap trades drift for a clean restart.
   - A sketch of a race-free timer, labelled *for example, not from the source*.
   - Why `Timer.Operate` depends on itself, and why the display depends on Start and Stop (suspension as an input, and transitive closure).
   - Why the suspension object needs no ceiling.
5. *(Checked, correct as written.)* `derives Operate from` (from nothing); no plain loop in the main program; the loose `from *` on Display's operations (conservative, not wrong).

## Open decisions

- **The title.** Alternatives: *Three Buttons and a Number*; *Checked Before It Runs*.
- **The race-free sketch (6-2).** Whether to show it at all, since the source leaves the fix as an exercise; and whether to give it full annotations (`suspends => Run`, ceiling 31) or keep it to the four lines described.
- **The drift remark (6-1).** Whether one line is enough, or whether it distracts from the race, which is the source's own point.
- **The counter's range.** `Counter + 1` would need a bound for a run-time-error proof (a 32-bit `Natural` lasts about 68 years at one a second). Left out of the narration; could be a small-type aside in 7-1.
- **The loose `from *` annotations.** Left unmentioned on screen. Could be a one-line aside in 7-1 if the refined-versus-abstract point needs an example.
- **The mine pump.** One sentence and a sketch, since the source gives no code for it here. Could be dropped entirely if the outro runs long.
