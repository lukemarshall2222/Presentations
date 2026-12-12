# Owned by One *(working title)*
### Interrupts and the other shared state in RavenSPARK: interrupt handlers and named interrupt sources, a handler that calls out, state owned by one protected object, suspension objects, Atomic variables, and two input ports built from all of it

*An outline for a presentation of part of "The SPARK Ravenscar Profile", Issue 1.9 (12 October 2010), read from `material/ravenscar-guide.pdf` (a 60-page browser print):*
- *§3.3.3.2, interrupt handlers (p. 23); the `interrupt` property and named interrupt streams in §3.3.3.4 (pp. 23–25);*
- *§3.3.3.5, virtual protected elements (pp. 25–26); §3.3.3.6, suspension objects (pp. 26–27); §3.3.3.7, `pragma Atomic` types (p. 27); the access rules for protected variables in §3.3.3.9 (p. 29);*
- *Appendix A.3.2, an interrupt handler (pp. 46–47); A.3.3, a thread-safe I/O port (pp. 47–48); A.3.4, an interrupt-driven input port (pp. 48–49);*
- *the matching design-rationale notes in Appendix C (R16, R22, R24, R27–R32, R35, R37, pp. 55–58), and §3.1.4.3 and §3.1.5.2–3 on `Interrupt_Priority`, `Attach_Handler` and interrupt IDs (p. 15) for the corrections.*

*User-defined protected types themselves are another subject and get a one-line recap here. Nothing was compiled or analysed: there is no Examiner on this machine, so the code is reviewed, not run.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "this section" or "this page". It names no people or publications, and doesn't mention other videos. It opens with a short refresher of what Ravenscar and RavenSPARK are, so it needs nothing before it.
- **Nothing points back to the source on screen.** No page numbers, section numbers (§…, A.x) or rationale numbers (R…) appear in any frame. Panels are titled by what they show (*package InterruptPort*, *the handler's protected type*). The page and section tags in this outline are production notes only.
- **The annotation style is dated.** The code uses the SPARK 2005 `--#` comment annotations, checked by the SPARK Examiner. The video says so once, in 1-1, and then presents the rules as they are written.
- **Reviewed, not run.** Code on screen is real code from the source, with its slips corrected and labelled *corrected*. Examples invented for the video are labelled *for example*.
- **Voicing:**
  - Ravenscar is "Ravens-car"; RavenSPARK is "Raven spark"; SPARK is "spark".
  - `Attach_Handler` is "attach handler"; `Interrupt_Priority` is "interrupt priority"; `Interrupt_ID` is "interrupt I D"; `pragma Atomic` is "pragma atomic".
  - `FirstFloorFire` is "first floor fire"; `TypeOneInterrupt` is "type one interrupt"; `RawPort` is "raw port"; `SafePort` is "safe port"; `DataReady` is "data ready"; `DataIsReady` is "data is ready"; `TheData` is "the data"; `PRead` is "P read"; `CallCount` is "call count"; `TheStoredData` is "the stored data"; `MyInt` is "my int"; `'Valid` is "valid".
  - `protected in` is said as words; `--#` is never spoken.
  - Numbers: "priority thirty-one", "interrupt seven", "ceiling one".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.

**Animation.** Nine sections, 11 slides: §5 and §8 have two each. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided** (grep of every outline):
  - pigeonhole racks and mail sorting (several earlier videos), pegboards, trapdoors and feathers;
  - control towers, railways, airlocks, stamps, doorways, switchboards, the piano roll, the potter's wheel and kiln;
  - the bell tower, the apothecary jars and their reading lamp, the orrery and its tethered flag (the three earlier Ravenscar videos), and the kiosk window and the irrigation channels (kept for the two neighbouring ones).
  - "Dovecote", "loft", "nest box", "message tube" and "leg ring" appear in no earlier outline.
- **Recurring element** (deliberate): **the dovecote.**
  - A wooden pigeon loft on a post, seen from the side. Along its front runs a row of **landing boards**, each with a painted number: an interrupt ID. Birds fly in from outside the frame and land on a board; each landing is an interrupt.
  - The **loft keeper** works inside: the protected body. Only one keeper is ever inside, and only the keeper handles what lands.
  - Behind the loft, fixed into the wall, is a **locked store** with one hatch that opens only from inside the loft: a variable owned by one protected object.
  - A row of **nest boxes** on a side post, each big enough for exactly one bird: an Atomic value, put in or taken out whole.
  - A **ribbon on the gatepost**, tied or untied: a suspension object, True or False.
  - At the gate stands a **reader** (a task), who may be told to wait there until a bird comes in: a task suspended on an entry.
  - The dovecote appears in 1-1 and gains a part per section; the outro shows every part at once.
- The countdown ring is used for the three pause beats. Colours (the series palette):
  - code in syntax colours, `--#` annotations in lilac;
  - tasks blue, protected objects teal, interrupts orange, priorities and pragmas gold, the clock slate;
  - wrong in rose, legal in green.
- **Heavy effects,** each used once and for one meaning, all six from this video's pool:
  - `shine` (3-1): a named interrupt source, its brass name plate catching the light as the name is given;
  - `filmBurn` (4-1): the call that goes down from ceiling 31 to ceiling 1, burning the frame's edge where it breaks the rule;
  - `regionBlur` (5-1): the owned store as seen from outside the loft, unreadable to everyone but the keeper;
  - `tear` (5-2): two lofts each claiming the same store, the claim tearing in two;
  - `noise` (8-1): a raw port reading that arrives corrupt, before `'Valid` replaces it with a safe value;
  - `grayscale` (8-2): the reader at the gate, drained of colour while suspended on the entry, colour returning when the bird lands.
- Code from the source carries a small caption naming what it is (*package SharedPort*, *the handler's body*); corrected code carries *corrected*; invented code carries *for example*. No page, section or rationale numbers.


**Storyboard (2026-12-11).** The Remotion project is in `video/` (motifs in `video/src/dovecote.tsx`, scenes `video/src/scenes/a.tsx` to `f.tsx`), and the storyboard page is `storyboard/index.html` with 80 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 11, one per slide. Chapters: Cold open, Handlers, Owned by one, Flags and Atomics, Two ports, Close.
- **Runtime:** about 8:56, estimated from the script with no audio yet, including the three 4 s countdowns. That is under the ≈ 10 min target: the narration is tighter than the outline's estimate, and the final audio will set the true length.
- **Effects:** all six, once each, on the slides above: `shine` (3-1), `filmBurn` (4-1), `regionBlur` (5-1), `tear` (5-2), `noise` (8-1), `grayscale` (8-2). Each was checked at full size; the `tear` box is padded so the pieces aren't clipped.
- **On screen:** no page, section or rationale numbers; panels are titled by what they show. Everything in the dovecote is drawn with solid fills.
- **Deviations from the animation text:**
  - **1-1:** the `--#` line is too long for the lintel, so it types along the ground at the loft's foot. The store slides in from behind the loft. On the four kinds, a coloured tag appears where each one lives (*interrupt handlers*, *owned by one*, *suspension object*, *Atomic*).
  - **2-1:** the requirement tags sit at the ends of their lines (*no parameters*, *attach handler, right after it*, *interrupt priority*). A note under the card says the first annotation's comment is trimmed. The priority scale stands at the right edge; the second, dashed loft is small at lower left, with a dashed orange line to board 7.
  - **3-1:** the brass plate is there, blank, from the start. The inputs list is at lower left, with `TheButton` struck as `FirstFloorFire` slides in; a closing caption was added.
  - **4-1:** the three code cards are a left column and the side view is at the right. The burn is on the stack box itself, then cools to a dark rim; *ceiling 31* is in green, with a closing caption.
  - **5-1:** the opening question is shown as text before the code card. The blur lifts on "a register at a fixed address", and the *fixed address* plate replaces the *protects* tag.
  - **5-2:** the two lofts flank the store, the ownership card sits above it, and the moded aside (`protected in ThePort`) appears at upper right with a tag.
  - **6-1:** the falling tags are struck as they drop; the record is a dashed rose box; the waiting task's body is at upper right; the reader walks left through the gate, and captions mark *False at start*, *True: the task runs* and *back to False as it goes*.
  - **7-1:** the allowed and refused types sit under the code card; the refused one is written as real Ada, `type Pair is record F, G : Integer; end record;`, labelled *for example*. `X < X` is a large expression whose two reads become `3` and `7`, with a value badge beside the nest box changing as a second bird replaces the first.
  - **8-1:** three readers queue and each gets a slip (`412`, `415`, `409`). The body card replaces the specification card; the corrupt slip (`?#%7`) carries the static and is rewritten `0` in green. The *placeholder address* plate sits under the store.
  - **8-2:** the object's own two elements are two small boxes on the loft front. The question card shows the own-variable line with a dashed box round `in`, struck on the answer, with the source's comment in small mono under it.
  - **9-1:** the recap rows are coloured by kind; the closing line sits below the ground line.


**Video (2026-12-11).** `out/owned-by-one.mp4`, 8:06, 1920×1080, six chapters. It was voiced by Clyde on eleven_v4, about 6,700 characters, with no redos.
- **Speech-to-text check:** only spellings ("initialized", "safe port", "too" heard as "two").
- **Captions:** "thirty one" is joined into one token before captions are split, so it can't break across two cues.
- **Full-size frame check:** every cue and scene end at the voiced timing; nothing needed fixing.
- **Player and viewer:** it plays from `deck/` and is in the viewer's SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10 min, 11 slides, in 9 sections. |
| **Assumed audience** | A programmer who knows some Ada and has seen SPARK's `--#` annotations (`global`, `derives`, `own`), but not its concurrency rules. |
| **Thesis** | Besides tasks and ordinary protected objects, a Ravenscar program shares state in four more ways: interrupt handlers, which are protected procedures the hardware calls; ordinary variables that exactly one protected object owns; suspension objects; and Atomic variables. RavenSPARK lets each one be shared only on terms it can check from package specifications: handlers declared and named, owned variables tied to a single protected object in their own package, suspension objects as bare flags, Atomic values read once per statement. |
| **One-line answer** | Every piece of shared state is either locked, owned by exactly one protected object, a flag, or a single atomic value, and its annotation says which. |

**Pause beats (3):**
- §5: a protected type protects a memory-mapped variable. Why may only one object of that type ever be declared?
- §7: `X` is an Atomic variable shared by two tasks. Can the expression `X < X` ever be True?
- §8: the interrupt-driven port's `SafePort` only ever reads an input port. Can it be declared `protected in`, like the polled port's?

---

## Where the source needs correcting

1. **It contradicts itself on checking interrupt IDs.**
   - The configuration-file section (p. 15) says the Examiner "does not currently check whether the second argument to pragma Attach_Handler is in the range of Interrupt_ID".
   - The pragma's own description (p. 15) says the Examiner checks the ID is present but "does not process it further".
   - The interrupt-handler section (p. 23) says that if a range is configured, "the Examiner will also check that the value lies in that range".

   The video claims only what all three agree on: the interrupt ID must be present. It says nothing about range checks.
2. **The `Buttons` comment says "toggle" (p. 23).** The handler's annotation is `--# derives P.SO from ;`: it sets the suspension object without reading it. That matches `Set_True` and `Set_False`, which set unconditionally; a toggle would have to read the object first, and RavenSPARK provides no way to read one (`Current_State` is left out). The video shows the code with that trailing comment trimmed, labelled *comment trimmed*.
3. **The handler that calls the stack fails its own ceiling check (A.3.2, pp. 46–47).** The source admits it: the handler runs at priority 31 and calls a stack whose ceiling is 1. The video shows it as written, says it is rejected, and shows the fix the source gives (raise the stack's ceiling to at least 31).
4. **The owned-state example sits in the visible part (p. 25).** Rule 3 for owned state recommends declaring such a protected type "in the private part of its package so that it is not visible externally", but the `Accumulator` example on the page before declares it straight after `is`. It is legal either way. The video shows the example as written and states the recommendation as a recommendation.
5. **Cosmetic, not shown on screen.**
   - The suspension-object example writes `(Suspendable)` with a capital S (p. 26); everywhere else it is `suspendable`. The video uses lower case.
   - Both port examples, and the stopwatch elsewhere, map their ports to the same address, `16#FFFF_FFFF#`. It is clearly a placeholder; the video labels it *placeholder address*.

**Additions** (not spelled out in the source):
- **What an unnamed interrupt source is called.** `InterruptPort` declares `interrupt` with no stream name ("we choose not to provide a name"). By the rule on p. 24, its source is then named after the object, `SafePort`, in the whole-program flow analysis. The video says so in 8-2.
- **Why `X < X` can be True.** The source gives `X < X` as the reason Atomic variables can't appear in general expressions (R32). The video spells it out: each `X` is a separate read, and another task may change `X` between them.
- **The safe value is a choice.** Both ports replace an invalid reading with `0` and put "safe" in quotation marks. The video keeps the quotation marks and adds one line: a real reading of zero and a corrupt one now look the same, so callers must be able to live with that.

---

## 1. Cold open: what else gets shared *[§2.1, pp. 8–9; §1, p. 7; recap of §3.3.3.1]*

**From the source:**
- A Ravenscar program has "a fixed set of non-terminating, library-level tasks" and "a fixed set of shareable global variables which are either: protected objects; or objects of a pragma Atomic type", plus synchronisation objects: "protected objects with a single entry; or predefined suspension objects" (p. 8).
- "Interrupts may arrive and influence the execution of tasks via handlers implemented as protected subprograms" (p. 8).
- RavenSPARK adds annotations so that the profile's errors can be shown absent "statically, without requiring a complete program closure" (p. 10).

**What the video says:**
- "A Ravenscar program is a fixed set of tasks that never end. When they share data, the usual way is a protected object: data behind a lock, one caller at a time."
- "But that isn't the whole story. The outside world arrives as interrupts. Hardware sits at fixed addresses. Some tasks only need a flag, or a single number."
- "RavenSPARK is SPARK's concurrent subset. It lets each of these be shared too, on terms a checker can verify from the package specifications alone. This is the older SPARK style, with annotations written as `--#` comments."
- "Four kinds: interrupt handlers, state owned by one protected object, suspension objects, and Atomic variables."
- Title: *Owned by One*, subtitle *Interrupts and shared state in RavenSPARK*.

*Animation, slide 1-1 · the loft fills in.*
- A dusk field with a single post. A wooden loft assembles on top of it, plank by plank: roof, front, then a row of empty landing boards along the front edge, each painted with a number.
- On "one caller at a time", a keeper's silhouette appears in the loft's lit window, alone. A small teal plate on the post reads *protected object*.
- On "the outside world arrives", the first bird flies in from the right edge and lands on board 7 (orange); the board glows briefly.
- On "hardware sits at fixed addresses", a locked store slides into place on the wall behind the loft, bolted to the wall. On "a flag", a ribbon appears on the gatepost. On "a single number", a nest box with room for one bird appears on a side post.
- On "annotations", a lilac `--#` line paints itself along the loft's lintel: `--# own protected TheButton : Buttons (priority => 31, interrupt);`.
- The title sets above the loft; one more bird lands, quietly, under it.

**Terms introduced:** protected object (recap), interrupt, RavenSPARK.

---

## 2. A protected procedure the hardware calls *[§3.3.3.2, p. 23; §3.1.5.2–3, p. 15; R24, R1]*

**From the source:**
```ada
protected type Buttons
is
   pragma Interrupt_Priority (31);

   procedure Pressed;
   --# global out P.SO;
   --# derives P.SO from ;
   pragma Attach_Handler (Pressed, -- procedure name
                          7); -- interrupt ID of type Ada.Interrupts.Interrupt_ID
end Buttons;
```
*(The first annotation's trailing comment, "-- when pressed, toggle suspension object in package P", is trimmed: see correction 2.)*
- Interrupt handlers are "parameterless procedures", "not, in RavenSPARK, callable in the normal sense but are instead activated by processor interrupt instructions" (p. 23).
- Static rules (p. 23):
  1. a protected type with an `Attach_Handler` must have `pragma Interrupt_Priority` with an argument in `System.Interrupt_Priority`;
  2. handlers are parameterless protected procedures;
  3. they may not be called as normal procedures (R24);
  4. `Attach_Handler` must immediately follow the procedure it names.
- Only static attachment is allowed; `Ada.Interrupts` is reduced to the `Interrupt_ID` type (p. 14).
- "Clearly more than one interrupt handler should not be attached to a single interrupt identifier. As a reminder of this, the Examiner issues a warning at the point of declaration of each protected object that contains an interrupt handler" (p. 15).
- R24: calling a handler as an ordinary subprogram is implementation-defined, and a handler runs at a high priority level.

**What the video says:**
- "An interrupt handler is a procedure in a protected type, with no parameters. Your code never calls it. The hardware does, when interrupt seven arrives."
- "Three things are required. The procedure takes no parameters. Attach handler comes straight after it, naming the procedure and the interrupt. And the type has an interrupt priority, above every ordinary task's priority, because the handler must be able to run whenever the hardware fires."
- "Calling it yourself is ruled out: what that would do is up to the compiler."
- "One thing is left to you: never attach two handlers to the same interrupt. The checker can't see that across the whole program, so it warns you at every object that holds a handler."

*Animation, slide 2-1 · board seven.*
- The `Buttons` code card at the left. At the right, the loft, its board 7 now carrying a small brass hook.
- On "your code never calls it", a blue task figure walks up to the loft door with a letter for the keeper; a rose bar drops across the door, and the figure stops: *not callable*.
- On "the hardware does", a bird flies in from outside and lands on board 7. The `procedure Pressed;` line lights orange, and a thin orange thread runs from the board to that line.
- On "three things are required", three lines of the card light in turn, each with a short tag at the right edge: *no parameters*, *attach handler, right after it* (on the `pragma Attach_Handler` line), *interrupt priority* (gold, on `pragma Interrupt_Priority (31);`).
- On "above every ordinary task's priority", a slim gold priority scale appears beside the loft: 0–30 for tasks, a separate band at 31 for interrupts, the loft's marker at 31.
- On "never attach two handlers", a second loft, faint and dashed, tries to hang its own hook on board 7; an amber *warning* tag appears on the first loft's post and stays.

**Terms introduced:** interrupt handler, `Attach_Handler`, `Interrupt_Priority`, interrupt ID.

---

## 3. Naming where it comes from *[§3.3.3.4, pp. 23–25; §3.4.2, pp. 33–34; R27]*

**From the source:**
- An own variable of a protected type that includes an interrupt handler "must include the interrupt property" (R27).
- The priority property is always introduced by the word `priority`, "even if the priority is set by pragma Interrupt_Priority" (p. 24).
- Minimal form: `--# own protected TheButton : Buttons (priority => 31, interrupt);`.
- Named form: `--# own protected TheButton : Buttons (priority => 31, interrupt => (Pressed => FirstFloorFire));`. The aggregate "binds operation names to their external source", which is "particularly useful if a protected type declares more than one interrupt handler"; by default the source is named after the protected object.
- R27: from the main program, with only package specifications, the checker can find every protected object containing handlers (via the `interrupt` property) and their annotations, which it needs to build the whole-program flow relation.

**What the video says:**
- "Every object that holds a handler says so, on its own variable: the word interrupt in its property list. Its priority is still written as priority, even though the type used interrupt priority."
- "You can go further and name where each interrupt comes from. Pressed comes from first floor fire."
- "That name matters to the whole-program flow check: it becomes an input to the program. Without a name, the input is just called after the object, the button. With one, the check can say: the first floor fire button changes this, and nothing else does."

*Animation, slide 3-1 · a name plate.*
- The loft, with board 7 and its hook. Under board 7, a blank brass plate.
- The minimal own variable line types onto the lintel: `--# own protected TheButton : Buttons (priority => 31, interrupt);`. On "the word interrupt", that word lights orange; on "still written as priority", `priority => 31` lights gold.
- On "name where each interrupt comes from", the line extends to the named form, `interrupt => (Pressed => FirstFloorFire)`, and the brass plate under board 7 fills with the engraved words *FirstFloorFire*; a sheen sweeps across it as the name is given (`shine`).
- On "an input to the program", the plate's name slides down the post into a small slate list at the bottom of the frame, *inputs to the whole program*, beside a greyed *TheButton*, which it replaces.

**Terms introduced:** `interrupt` property, interrupt stream name.

---

## 4. A handler that calls out *[Appendix A.3.2, pp. 46–47; §3.3.3.8 rule 6, p. 28]*

**From the source:**
```ada
--# inherit Stack;
package Interrupts
--# own protected Handler : PT
--#   (priority => 31,
--#    interrupt => (Event => TypeOneInterrupt));
is
private
   protected type PT is
      pragma Interrupt_Priority (31);

      procedure Event;
      --# global in out Stack.State;
      --# derives Stack.State from Stack.State;
      pragma Attach_Handler (Event, 42);
   end PT;
end Interrupts;
```
and the handler's body calls `Stack.Push (1);`. The stack is declared `--# own protected State : StackType (priority => 1, suspendable);`.
- "This example will not actually work … because the interrupt handler has a priority of 31 and the stack a ceiling priority of 1. The rules of the Ravenscar Profile prohibit protected calls to have a decreasing priority value. To enable the code to work, we would need to raise the ceiling priority of the stack to at least 31" (p. 47).
- Rule 6 (p. 28): a protected operation may call another only if the callee has "the same or greater ceiling priority".

**What the video says:**
- "A handler can do real work: this one pushes a one onto a shared stack, which might wake a task that was waiting to pop."
- "But look at the numbers. The handler runs at thirty-one. The stack's ceiling is one. A protected call must never go down in priority, so as written this is rejected."
- "The fix is to raise the stack's ceiling to at least thirty-one. Anything a handler touches has to live at interrupt priority too."

*Animation, slide 4-1 · the long drop.*
- Two code cards at the top: *the handler's protected type* (left) and *the stack's own variable* (right), with `priority => 1` lit gold.
- Below, a side view: the loft at the top of its post, marked *31*; far down at ground level, a small teal stack box marked *ceiling 1*.
- On "pushes a one", a bird lands on board 42; the keeper leans out and lowers a cord towards the stack box.
- On "never go down in priority", the cord reaches the box and the frame's edge around that point scorches and curls (`filmBurn`), with a rose label: *ceiling violation · 31 → 1*. The burn holds for a second, then cools to a dark rim.
- On "raise the stack's ceiling", the stack box rises up the post to the 31 mark, the burnt edge fades, and the cord now runs level: green *ceiling 31*.

**Terms introduced:** ceiling priority (recap).

---

## 5. Owned by one *[§3.3.3.5, pp. 25–26; R22, R29, R30]*

### Slide 5-1 · state a protected object owns

**From the source:**
- Protected elements "cannot be connected to the external environment with address clauses or import pragmas", which makes shareable protected ports hard to build, and protected objects may not reference unprotected state (p. 25).
- So "SPARK allows a protected object to make sole use of otherwise unprotected state and to provide protection for it … We call such a variable a virtual protected element of the type." Such variables are "visible only in the protected body of the type that protects them" and appear only in its refined annotations.
- They are introduced with the `protects` property:
```ada
package P
--# own CallCount, TheStoredData;
--# protected TheAccumulator : Accumulator
--#              (priority => 10,
--#               protects => (CallCount, TheStoredData));
--# initializes CallCount, TheStoredData;
```
- The source calls moving the data out of the type "rather a foolish thing to do" in general, except when it can't be helped, "for example, we may wish to send each newly-written value to some external device".
- R22: the model is (1) a task may make sole use of unprotected state, (2) protected state can be shared, (3) a protected type may use unprotected state via `protects`, which guarantees access only through one protected object.

**What the video says:**
- "A protected object's own data can't be pinned to a hardware address. So how do you share a device register safely?"
- "You declare it as an ordinary variable, outside the protected type, and give one protected object sole ownership of it, with the protects property."
- "From then on it behaves exactly as if it were inside: only that object's body can see it, and only through its lock. Everyone else sees the object, never the variable."
- "Keep data inside the type when you can. Use protects when you can't, as with a register at a fixed address."

*Animation, slide 5-1 · the store behind the loft.*
- The `package P` own-variable lines on a card at the left, `protects => (CallCount, TheStoredData)` lit teal.
- At the right, the loft with the locked store bolted to the wall behind it. Two boxes inside the store, labelled `CallCount` and `TheStoredData`, in slate.
- On "sole ownership", a teal hatch opens between the store and the inside of the loft, and the two boxes turn teal.
- On "everyone else sees the object", the camera pulls back to show two blue task figures outside. From where they stand, the store is unreadable: the region of the frame over the store blurs (`regionBlur`) while the loft itself stays sharp. Inside, the keeper reads the boxes through the hatch, in focus.
- On "a register at a fixed address", a small brass plate appears on the store's wall: *fixed address*.

**Terms introduced:** virtual protected element, `protects`.

### Slide 5-2 · the rules, and why only one

**From the source (rules, p. 26):**
1. Owned variables must be concrete own variables in the same package as the type that protects them (R30).
2. They must either appear in an `initializes` clause, and be initialised at declaration, or be external variables with a mode (R30).
3. "Only one instance of a protected object of a type which protects a virtual element may be declared and this declaration must be in the same package as the type and the element." The recommended style is to declare the type in the private part (see correction 4).
4. They are visible only inside the protected body of that type.
5. If every element is an owned external variable with the same mode, the protected object itself may have that mode: `--# own protected in ThePort : PT (priority => 12, protects => InPort);` (R29).
- R30: "Only one instance … is allowed because otherwise the two objects would be sharing unprotected state (while at the same time claiming sole ownership of it)."

**What the video says:**
- "The rules keep the ownership honest. The variable lives in the same package as its owner. It's initialised where it's declared, or it's an external port that the outside world fills. And it's visible only in the owner's body."
- **Pause beat 1:** "One more rule: only one object of that protected type may ever be declared. Why?"
  - *Answer:* "Two objects of the type would each claim sole ownership of the same variable, each with its own lock. Two locks on one store is no lock at all: the variable would be shared without protection."
- "And if everything an object owns is an input port, the object itself can be declared protected in."

*Animation, slide 5-2 · two claims, one store.*
- A short rules list appears top left, one line per beat, each with a small green tick: *same package*, *initialised, or an external port*, *visible only in the owner's body*.
- The pause beat: below the list, the loft with its store, and a dashed outline of a second, identical loft beside it, labelled *a second object of the same type*. The countdown ring runs, and nothing moves.
- On the answer, the second loft becomes solid and opens its own hatch onto the same store. Two teal ownership tags hang from the store, one per loft, and the store's ownership card rips down the middle (`tear`), the two halves pulling apart, each still claiming *sole owner*. Rose caption: *two locks, one store: unprotected*.
- The second loft fades out; the card mends.
- On "protected in", a small aside at bottom right: the one-line `--# own protected in ThePort : PT (priority => 12, protects => InPort);`, with `in` lit, and a store marked *input port*.

**Terms introduced:** moded protected object (`protected in`).

---

## 6. A ribbon on the gatepost *[§3.3.3.6, pp. 26–27; §3.1.3.2, p. 13; R28, R35, R1]*

**From the source:**
- A suspension object is an own variable of the predefined type `Ada.Synchronous_Task_Control.Suspension_Object`, with the `protected` modifier (R28) and the `suspendable` property.
- It "cannot have the priority, protects or interrupt properties" (R1).
- It must be declared directly in a library-level package, so the type "cannot be used as part of a composite type, as a formal parameter type in a user-defined subprogram or as a function return type" (R35).
- It "cannot be initialized at declaration since suspension objects have a default initialization to False" (R1).
- Example: `--# own protected DataReady (suspendable);` and the task body:
```ada
task body ProcessWhenReady
is
begin
   loop
      -- wait until there is something to do
      Ada.Synchronous_Task_Control.Suspend_Until_True (DataReady);
      -- do it
      P.ProcessTheState;
   end loop;
end ProcessWhenReady;
```
- R35: the Ravenscar model is "a fixed set of tasks co-ordinated via a fixed set of protected objects"; aggregating them or passing them around "runs counter to this simple model".

**What the video says:**
- "The simplest shared thing is a suspension object: a flag, True or False, that a task can wait on."
- "It's declared protected, and suspendable, and nothing else: no priority, no owner, no interrupt. It starts False, always, so you can't initialise it."
- "And it lives directly in a library package: never inside a record, never passed as a parameter. A fixed program has a fixed set of flags, each with a name."
- "A task waits with suspend until true. When the flag goes up, the task runs, and the flag drops back to False as it goes."

*Animation, slide 6-1 · tied, untied.*
- The gatepost of the dovecote, a ribbon hanging untied from it, labelled `DataReady` in teal, with the own-variable line beside it: `--# own protected DataReady (suspendable);`.
- On "nothing else", three small property tags try to clip onto the ribbon, *priority*, *protects*, *interrupt*, and each falls away, struck rose.
- On "it starts False, always", the ribbon hangs loose, and a small slate label reads *False at start*.
- On "never inside a record", a dashed record box drifts towards the post with a ribbon inside it and is waved off: *library level only*.
- On "a task waits", the `ProcessWhenReady` body appears at the right, its `Suspend_Until_True` line lit. A blue reader figure stands at the gate, motionless.
- On "when the flag goes up", a hand ties the ribbon in a bow (True); the reader walks through the gate, and the ribbon unties itself behind them (False).

**Terms introduced:** suspension object, `suspendable`.

---

## 7. One value, whole *[§3.3.3.7, p. 27; §3.3.3.9, p. 29; §3.1.5.4, p. 15; R31, R32, R37, R16]*

**From the source:**
```ada
package P
--# own protected State;
is
   type MyInt is range Integer'First .. Integer'Last;
   pragma Atomic (MyInt);

   State : MyInt := 0;
end P;
```
- Atomic variables are shareable without a lock: "accesses to it are intrinsically safe because they are atomic at the machine code level" (p. 21).
- `pragma Atomic` may only go on user-defined scalar types (R31) or on a non-tagged record type with a single field of a predefined type (R37). Using it is a claim about the hardware: "care should be taken to only use it where it is clear from the compiler's documentation that the type really is atomic".
- An Atomic variable is protected only if declared with the `protected` modifier; then it must be initialised at declaration and must not appear in `initializes` (R16).
- It may be used only "directly in an assignment or return statement" and not "in general expressions or … as parameters" (R32).
- R31: "RavenSPARK envisages the use of pragma Atomic variables for simple items such as flags and counters; more complex data should be handled by a user-defined protected type."
- R32: "if X is a shared variable of a pragma Atomic type then the expression 'X < X' can return True or False depending on the order of evaluation and whether the value of X is changed by some other program thread during the evaluation of the expression."

**What the video says:**
- "The last kind needs no lock at all: an Atomic variable. The hardware reads and writes it in one step, so no task ever sees half a value."
- "It's for small things: a counter, a flag. The type must be one you declare, a scalar, or a record with a single field of a predefined type. And you're vouching for the hardware: the compiler must really do it in one step."
- "To share it, declare it protected, and initialise it where it's declared."
- **Pause beat 2:** "X is Atomic, shared by two tasks. Can X less than X ever be True?"
  - *Answer:* "It can. Each X is a separate read, and another task may change X in between. So an Atomic variable may only appear on its own: assigned in one statement, or returned. One read per statement, never two in one expression."

*Animation, slide 7-1 · the nest box.*
- The `package P` code card at the left, `pragma Atomic (MyInt);` lit gold.
- At the right, a single nest box on a side post, room for exactly one bird, labelled `State`. A bird flies in and settles; another takes its place only after the first has gone, never both at once: *one step, whole*.
- On "a scalar, or a record with a single field", two small cards appear under the box: `type MyInt is range …` (green tick) and a two-field record (*for example*) struck rose: *two fields: use a protected object*.
- On "declare it protected", the code card's `--# own protected State;` and `State : MyInt := 0;` light together.
- The pause beat: a line appears under the box, `X < X` (*for example*), with two small reading hands, one for each `X`. The countdown ring runs, and nothing moves.
- On the answer, the first hand reads the bird in the box (*3*); between the two reads, a second bird replaces it (*7*); the second hand reads *7*. The expression resolves `3 < 7`, *True*, in rose. Then the line is replaced by two legal statements, `Y := X;` and `return X;` (*for example*), in green: *one read per statement*.

**Terms introduced:** `pragma Atomic`.

---

## 8. Two ports *[Appendix A.3.3, pp. 47–48; A.3.4, pp. 48–49; §3.3.3.5 rule 5, p. 26; R29]*

### Slide 8-1 · a port anyone can poll

**From the source (abridged on screen):**
```ada
package SharedPort
--# own           in RawPort; -- unprotected memory-mapped port
--#     protected in SafePort : PortType
--#        (priority => 10,
--#         protects => RawPort); -- guarantees sole ownership of RawPort
is
   function Read return Natural;
   --# global SafePort;
   ...
```
and in the body:
```ada
   RawPort : Natural;
   for RawPort'Address use 16#FFFF_FFFF#;
   pragma Volatile (RawPort); -- stop the compiler optimising the port away!
   ...
      function PRead return Natural
      --# global RawPort;
      is
         ReadLocal : Natural;
      begin
         ReadLocal := RawPort;
         if not ReadLocal'Valid then
            ReadLocal := 0; -- "safe" value
         end if;
         return ReadLocal;
      end PRead;
```
- "A memory-mapped input port that can be safely shared between several program threads. Each caller who polls the port is guaranteed uninterrupted access to it." SafePort can be `protected in` "because all its elements (RawPort) are mode in".

**What the video says:**
- "Here's everything at work. A hardware input port at a fixed address. Volatile, so the compiler reads it every time."
- "One protected object owns it, and since all it owns is an input, the object itself is declared protected in."
- "Every caller polls through Read, one at a time. And because hardware can hand you garbage, the body checks that the value is valid before passing it on. If it isn't, it substitutes a 'safe' value, zero. Callers should know a zero might mean either."

*Animation, slide 8-1 · checking what arrives.*
- The `SharedPort` specification card at the left. At the right, the loft with its store, the store now marked `RawPort` and carrying a brass plate *placeholder address · 16#FFFF_FFFF#*. `protected in SafePort` lights teal on the lintel.
- On "every caller polls", three blue reader figures queue at the loft door and are served one at a time, each handed a slip with a number.
- On "hand you garbage", the body card slides in over the specification. The next value comes out of the store crawling with static (`noise`); the `'Valid` line lights, the static stops, and the slip is rewritten `0` with *"safe" value* in quotation marks.
- A small slate note settles under the card: *a real 0 and a bad reading now look the same*.

**Terms introduced:** memory-mapped port, `pragma Volatile`, `'Valid`.

### Slide 8-2 · a port that wakes you

**From the source (abridged on screen):**
```ada
package InterruptPort
--# own           in RawPort;
--#     protected    SafePort : PortType
--#        (priority => 31,
--#         protects => RawPort,
--#         interrupt,
--#         suspendable);
-- Note that we cannot make SafePort "protected in" because not all of its elements are of mode in
is
   procedure Read (X : out Natural);
   --# global in out SafePort;
   --# derives X, SafePort from SafePort;
   --# declare suspends => SafePort;
   ...
```
and in the body:
```ada
      procedure DataReady
      --# global out DataIsReady, TheData; in RawPort;
      --# derives DataIsReady from &
      --#         TheData     from RawPort;
      ...
         TheData := ReadLocal;
         DataIsReady := True; -- open the barrier to allow data to be read
      end DataReady;

      entry PRead (X : out Natural) when DataIsReady
      --# global out DataIsReady; in TheData;
      --# derives DataIsReady from &
      --#         X           from TheData;
      is
      begin
         X := TheData;
         DataIsReady := False; -- don't let data get read more than once
      end PRead;
```
- "Polling can be wasteful of resources and it is often better for a consuming task to suspend until data becomes available." The type's elements are `DataIsReady : Boolean := False;` and `TheData : Natural := 0;`; `DataReady` is attached to interrupt 5.

**What the video says:**
- "Polling wastes time. This version lets a task wait instead. The object now holds an interrupt handler, an entry, and its own two elements."
- "A reader calls Read and waits at the entry. When the hardware fires, the handler reads the port, checks it, stores the value, and opens the barrier. The reader takes the value, and the barrier closes again, so nothing is read twice."
- "No name was given for the interrupt, so the whole-program check will call its source after the object, safe port."
- **Pause beat 3:** "This object only ever reads an input port. Can it be declared protected in, like the polled one?"
  - *Answer:* "No. An object can take a mode only if everything inside it is an owned port with that mode. This one also holds its own data, the flag and the stored value, which it writes. So it stays plain protected."

*Animation, slide 8-2 · waiting at the gate.*
- The `InterruptPort` specification card at the left, its property list lit one property per beat: `protects` teal, `interrupt` orange, `suspendable` teal.
- At the right, the loft: board 5 at the front, the store behind, and inside the loft two small boxes of its own, `DataIsReady` and `TheData`.
- On "waits at the entry", a blue reader stands at the gate and drains of colour to grey as it suspends (`grayscale`).
- On "when the hardware fires", a bird lands on board 5; the keeper takes a reading through the store's hatch, drops it into `TheData`, and flips `DataIsReady` to green. The barrier lifts, colour flows back into the reader, and it walks off with the value. `DataIsReady` flips back.
- On "call its source after the object", a small slate input tag *SafePort* appears under board 5, with no brass plate.
- The pause beat: the own-variable line with the word `in` inserted, dashed, after `protected`. The countdown ring runs, and nothing moves.
- On the answer, the two inner boxes light rose: *its own elements, written*. The dashed `in` is struck, and the source's own comment, *we cannot make SafePort "protected in"*, appears in small type.

**Terms introduced:** interrupt-driven port.

---

## 9. Outro *[recap]*

**What the video says:**
- Recap card:
  - **handlers:** a parameterless protected procedure, attach handler right after it, interrupt priority, never called by you;
  - **sources:** the `interrupt` property on the object, a name if you want precise flow;
  - **calls out:** never down in priority: anything a handler touches lives at its priority;
  - **owned by one:** `protects`, same package, one object, visible only in its body;
  - **flags:** suspension objects, `suspendable` only, False at start, library level;
  - **Atomic:** small values, declared protected, one read per statement;
  - **ports:** owned, checked with `'Valid`, polled or interrupt-driven.
- "Everything shared is either locked, owned by one, a flag, or a single value, and its annotation says which, where the checker can see it."
- Title card.

*Animation, slide 9-1 · the whole loft.*
- The recap rows fill in at the left, one per beat.
- At the right, the complete dovecote at dusk: the loft with its keeper, numbered boards, the brass name plate, the store behind, the nest box, the ribbon on the gate and the reader beside it. As each row appears, its part lights in its colour.
- On the closing line, one bird comes in, lands on board 7, and the window glows.
- The title card fades in.

---

## Corrections and additions

1. The source contradicts itself on whether the interrupt ID is range-checked; the video claims only that it must be present.
2. The `Buttons` comment says "toggle", but the annotation sets the suspension object without reading it; the comment is trimmed on screen.
3. The handler-calls-the-stack example fails the ceiling check, as the source admits; shown with its fix.
4. The owned-state example declares its type in the visible part, against the style the next page recommends; shown as written.
5. *(Additions.)*
   - An unnamed interrupt source is named after its object in the whole-program flow.
   - Why `X < X` can be True.
   - The "safe" value can't be told apart from a real zero.
   - The shared placeholder address is labelled as such.

## Open decisions

- **The title.** Alternatives: *Locked, Owned, Flagged, Atomic*; *One Keeper*.
- **Overlap with neighbouring material.** Interrupt-handler placement, the `Buttons` example, `pragma Atomic`'s allowed types and suspension objects also come up where the RavenSPARK environment is introduced, and the handler-to-stack ceiling violation is the obvious example for the error it illustrates. Here they are told from the shared-state angle, with this video's own devices; the ceiling example is a plain statement, not a pause beat.
- **The `function PRead` reading a volatile input inside the polled port.** Whether SPARK 2005 treats that read as a side effect in a function is not settled from the source alone, so the video makes no comment on it.
- **How much of the two port bodies to show.** Both are abridged on screen (the `...` in the code above); the full bodies could be shown at a smaller size if the storyboard has room.
- **Whether 8-2 is too full.** It carries an entry, a handler, the unnamed source and a pause beat. If the storyboard runs long, the unnamed-source line can move to the outro.
