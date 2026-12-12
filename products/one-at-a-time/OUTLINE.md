# One at a Time *(working title)*
### Protected objects in RavenSPARK: declaring a protected type, private elements and the "this object" type name, entries and Boolean barriers, bodies and their second annotations, what a protected action may never do, the ceiling rule, calling from outside, release by entry, and a shared stack designed for sharing

*An outline for a presentation of part of "The SPARK Ravenscar Profile", Issue 1.9 (12 October 2010), read from `material/ravenscar-guide.pdf` (a 60-page browser print):*
- *§3.3.3, the three forms of protected state (pp. 20–21): only user-defined protected types are covered here; suspension objects and `pragma Atomic` get one line each;*
- *§3.3.3.1, protected types (pp. 21–22), with the `Store`, `Accumulator` and `Wait` examples;*
- *§3.3.3.3–4, protected subtypes and object declarations (pp. 23–24); the `interrupt` property is only named;*
- *§3.3.3.8, protected bodies (pp. 27–29); §3.3.3.9–11, using, calling and (not) renaming protected operations (pp. 29–30);*
- *Appendix A.2.2, a sporadic task released by an entry (pp. 42–44); A.3.1, the protected stack (pp. 44–46);*
- *the matching design-rationale notes in Appendix C (R1, R13, R15, R16, R19, R21–R23, R32, R33, R35, R36, pp. 54–58), and the profile summary in §2.1–2.2 (pp. 8–9) for the refresher.*

*Nothing was compiled or analysed: there is no Examiner on this machine, so the code is reviewed, not run. Page, section and rationale numbers in this outline are production notes only and never appear on screen.*

The format is the newer one: a Remotion video with an ElevenLabs voiceover (Clyde, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation is under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the document", "this section" or "this page". It names no people or publications and doesn't mention other videos. It opens with a short refresher of Ravenscar and RavenSPARK, so it needs nothing before it.
- **No source references on screen.** No page numbers, no section numbers (§…, A.x), no rationale numbers (R1…R37). Panels are titled by what they show: *the protected stack*, *a protected type with an entry*.
- **The annotation style is dated.** The code uses SPARK 2005's `--#` comment annotations, checked by the SPARK Examiner. The video says so once, in 1-1.
- **Reviewed, not run.** Code on screen is real code from the source, with its slips corrected and labelled *corrected*. Examples invented for the video are labelled *for example*.
- **Voicing:**
  - Ravenscar is "Ravens-car"; RavenSPARK is "Raven spark"; SPARK is "spark".
  - `ClearAndPush` is "clear and push"; `SClearAndPush` is "S clear and push"; `GetDataWhenReady` is "get data when ready"; `TheGuard` is "the guard"; `TheStoredData` is "the stored data"; `CallCount` is "call count"; `IncBy` is "inc by"; `InitVal` is "init val"; `NotEmpty` is "not empty"; `SPop` is "S pop"; `SPush` is "S push"; `MaxDepth` is "max depth".
  - `PO` is "P O"; `PT` is "P T"; `--#` is never spoken; "a derives annotation", "a global annotation".
  - `Suspend_Until_True` is "suspend until true". Priorities: "priority ten", "priority one".
  - No underscores or hyphens in spoken identifiers.
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.
- **Series palette:** tasks blue, protected objects teal, `--#` annotations lilac, priorities and pragmas gold, interrupts orange, errors rose, legal green, clock slate.

**Animation.** Ten sections, 13 slides: §2, §6 and §9 have two each. Each slide's animation sits directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each showing what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided** (grep of every outline):
  - control towers, railways and points, airlocks, stamps, doorways, turnstiles;
  - the piano roll, the potter's wheel and kiln, asterisk footnotes, staircases, meshed gears;
  - the bell tower, the apothecary jars and the orrery of the three neighbouring Ravenscar videos.
  - "Kiosk", "serving hatch" and "queue rail" appear in no earlier outline. "Shutter" appears only as camera shutters and blinds, never as a kiosk's.
- **Recurring element** (deliberate): **the kiosk.**
  - A small street kiosk, drawn flat in teal, with **one serving window**. Only one customer stands at the window at a time: that is mutual exclusion. Customers are tasks (blue figures) or other kiosks' clerks.
  - **The stock** behind the counter is the protected elements. Customers never reach it; only the clerk inside (the protected body) handles it.
  - **A roller shutter with an OPEN sign** is the entry barrier. When the sign reads CLOSED, a customer who asked for the entry waits.
  - **A single queue rail** in front of the window holds at most one waiter.
  - **The roof height** is the kiosk's ceiling priority, marked on a gold height post beside it. Floors behind the kiosk are priority levels.
  - The kiosk is built in 1-1, gets its stock in 2-1, its shutter in 4-1, and the outro shows a street of three kiosks at different heights.
- The countdown ring is used for the three pause beats.
- **Heavy effects,** each used once and for one meaning, all from the allotted pool, avoiding the five the guide marks as overused and every effect of the three neighbouring Ravenscar videos:
  - `flannel` (2-1): the cloth curtain drawn over the stock, the private part only the body may see;
  - `pixelDissolve` (9-2): a value pushed onto a full stack, dissolving because it is simply dropped;
  - `snowFall` (6-1): a delay inside a protected action, snow settling on a frozen queue while nobody moves;
  - `invert` (6-2): the ceiling violation, the frame flipping to negative as a call goes down to a lower roof;
  - `sphere` (7-1): the type name bulging into the object's name, as `PT` in an annotation becomes `PO` at a call;
  - `tint` (9-1): the pause answer, the gap between `Clear` and `Push` tinted rose while another customer cuts in.
- Code invented for the video carries *for example*; corrected code carries *corrected*; source code carries a plain descriptive title.


**Storyboard (2026-12-11).** The Remotion project is in `video/`, and the storyboard page is `storyboard/index.html`, with 82 stills in `storyboard/stills/` (every cue and each scene's end).
- **Scenes:** 13, one per slide. Chapters: Cold open, Declaring, Entries, Inside, From outside, Sharing, Close.
- **Runtime:** about 10:51, estimated from the script with no audio yet, including the three 4 s countdowns, against the ≈ 11 min target.
- **Effects:** all six, once each, on the slides allotted, each checked at full size: `flannel` (2-1, the cloth curtain over the stock), `snowFall` (6-1, masked to a soft ellipse over the kiosk and queue), `invert` (6-2, the street drawing flips to negative for a beat), `sphere` (7-1), `tint` (9-1, the kiosk in rose during the gap), `pixelDissolve` (9-2, the dropped 9).
- **Motif and code:** the kiosk, figures, rail, height post and the real code are in `video/src/kiosk.tsx`; the shared Ada/SPARK highlighter is `video/src/pat.tsx`. No page, section or rationale numbers appear on screen; panels are titled by what they show.
- **Deviations from the animation text:**
  - **1-1:** "dash dash hash" is a small lilac note at the top right; Ravenscar and RavenSPARK get a two-line explanation at the top left that fades before the three chips. The cold open adds a rose caption, *two writes at once: one can be lost*.
  - **2-1:** the `Get` and `Put` signs hang from the awning, above the window, so the curtain doesn't cover them. The curtain is a flat cloth with a flannel weave and a slate rod.
  - **2-2:** the `Accumulator` declaration (end-of-line comments omitted) gives way to three stacked panels (subtypes, object, own annotation) instead of sharing the column. "marked protected", the struck `SmallLowAccumulator` and "the type, not the subtype" are a label row under the own annotation; the struck kiosk-in-a-box icon sits beside the rule chip.
  - **3-1:** the clash shows a dashed *package P* outline with a `Get` sign on its wall, and the window sign is renamed `SGet` (*for example*). The single-sweep clock sits above the rail.
  - **4-1:** the `Wait` declaration and body are shown with their comments shortened, in turn, in one panel position. The waiting caller walks back to the rail after taking the data (a task goes round again), and the `suspends` chip sits under the code panel with dashed lines to the caller and to the own annotation.
  - **5-1:** the view is a framed panel: the kiosk front slides out left, and the clerk's side, with `CallCount` and `TheStoredData` on a shelf, slides in from the right.
  - **6-1:** the `delay until T;` card appears on "because" rather than on "no delay"; the clerk's small clock is drawn in the window. The pause card is a code panel, `Peek` (*for example*).
  - **6-2:** the floors are dashed gold lines labelled 10, 15 and 20; the taller kiosk carries a *ceiling 20* board. The invert applies to the street drawing (its background stays dark).
  - **7-1:** the bead is a crossfade: the flat word fades into a sphere-mapped bead on a faint lilac disc, swaps from `PT` to `PO` at the midpoint, and fades back to flat. A *PO2* kiosk and the line `PO2.Modify; → --# derives PO2 from PO2;` (*for example*) show two objects.
  - **8-1:** the task's body (with `Q.Data`, *corrected*) is on the left, the kiosk in the middle, the protected object's spec on the right; the wrong annotation lines are struck through in place and the corrected pair sits under the spec. The signaller is a slate figure from the right.
  - **9-1:** the cut-in story is staged inside the gap: Clear empties the stack, the first customer steps back, a second pushes 3, the first returns and pushes 7. The two slips become one card, `ClearAndPush (7)`.
  - **9-2:** `Pop`'s wait plays out with the shutter labelled by a `NotEmpty = …` caption; the full stack is a block marked *100*; the dropped 9 travels from the pusher to the window and dissolves there. The protected names (`SPush`, `SClearAndPush`, `SPop`) hang on the kiosk's front wall, joined by dashed lines to the exported names on the package wall.
  - **10-1:** the street's roof heights are 1, 10 and 20, with the numbers above the awnings; the middle kiosk's shutter lifts and a customer takes a parcel `D`.


**Video (2026-12-11).** `out/one-at-a-time.mp4`, 9:59, 1920×1080, seven chapters. It was voiced by Clyde on eleven_v4, about 8,800 characters with one redo.
- **Speech-to-text check:** "are tracked separately" (7-1) came back as "attract separately". The line now reads "So two objects of one type count as two different things.", and that scene was voiced again. Everything else was spellings ("raven's car", "initialized").
- **Captions:** the caption pass turns spoken identifiers back into their written forms. The `ClearAndPush` rule is case-sensitive, so the plain "Clear and Push" in 9-1 stays as two words.
- **Full-size frame check:** every cue and scene end at the voiced timing. Fix: the kiosk's OPEN/CLOSED sign hangs left of centre, because the customer standing at the window covered it (4-1, 8-1).
- **Player and viewer:** it plays from `deck/` and is in the viewer's SPARK Ravenscar category.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 11 min, 13 slides, in 10 sections. |
| **Assumed audience** | A programmer who knows some Ada and has seen SPARK's `--#` annotations (`global`, `derives`), but not its concurrency rules. |
| **Thesis** | A protected object is the one sanctioned way for tasks to share data that needs more than a single word. RavenSPARK pins it down: a fixed object in a library package, a priority first, private elements initialised where they are declared, at most one entry whose barrier is a Boolean element, and a body that may never block. Annotations name the type to mean "this object", and every check can be made from specifications. |
| **One-line answer** | One window, one waiter, one entry, a Boolean barrier, a fixed ceiling, and nothing inside that ever waits. |

**Pause beats (3):**
- §3: a protected type may declare only one entry. Why not two?
- §6: a protected function's body calls a protected procedure of the same object (*for example*). Allowed?
- §9: a shared stack offers `Clear` and `Push` separately. A task calls `Clear` then `Push (7)`. Does the stack now hold exactly one value?

---

## Where the source needs correcting

1. **The release-by-entry template mixes two package names (A.2.2.2, pp. 43–44).** The protected object is declared in package `Q`, and the release call is `Q.PO.Signal`, but the text says "we declare the object PO in the specification of package P", and the task body declares `My_Data : P.Data;`. Both should be `Q`. Shown corrected (`Q.Data`), labelled *corrected*.
2. **The entry's annotation in the same template says it only reads (p. 44).** `entry Wait (D : out Data); --# global in PT; --# derives D from PT;`, yet the text says "the last action of Wait will be to close the barrier again", which writes `TheBarrier`, an element of `PT`. The annotation should be `--# global in out PT; --# derives D, PT from PT;`, the same shape as the stack's `SPop` (`derives X, StackType from StackType`). Shown corrected.
3. **Cosmetic slips, not shown on screen.**
   - The stack body ends `end Spop;` for an entry declared `SPop`. Ada is case-insensitive, so it is legal; the video shows `end SPop;`.
   - "can be found in section A.3.4)" has a stray parenthesis.
   - A footnote marker "[3]" sits inside the code listing of `SPop`, just after the comment "since the call is guarded by NotEmpty we know that Ptr > 0" (see Additions).

**Additions** (not spelled out in the source, or drawn from elsewhere in it):
- **The guard comment is weaker than it looks.** The footnote attached to `SPop` says that the Examiner release of the time did not use the guard expression in the run-time checks it generated. So "we know that Ptr > 0" is true at run time, but the tool of the day couldn't use it. The video keeps the comment and adds nothing on screen about tool releases; this is kept for the open decisions.
- **Why one entry and one waiter** (the source only says "a Ravenscar profile rule"): with a single entry and at most one queued caller, the run-time never chooses between queues or orders waiters, and the waiting time of each task can be bounded in timing analysis. Phrased as the reason the profile keeps waiting simple, not as a quotation.
- **The ceiling rule applies to tasks too.** The source states it for protected-to-protected calls (rule 6 of the bodies) and, via the task's visible globals, checks a task's priority against the ceilings it reaches when the task object is declared. The video states both in one line: whoever calls in must be at or below the roof.
- **The stack's low ceiling has a cost.** The stack is declared with priority 1, so only callers at priority 1 or below may use it. The video notes this in the outro line of §9; the clash it causes with an interrupt handler is not shown.

---

## 1. Cold open: data that needs a lock *[§2.1, pp. 8–9; §3.3.3, pp. 20–21]*

**From the source:**
- Ravenscar programs are a fixed set of never-ending tasks that communicate through shared, protected data: protected objects, suspension objects, or variables of a `pragma Atomic` type.
- Protected objects are "locked during access preventing concurrent access", with ceiling locking.
- A protected own variable may be a protected object of a user-defined type, a suspension object, or an atomic variable. A protected object "provides an encapsulation of data and operations which ensures that mutual exclusion is enforced whenever the data is accessed".

**What the video says:**
- Refresher: "Ravenscar is a subset of Ada's tasking: a fixed set of tasks that never end, fixed priorities, and shared data only through protected state. RavenSPARK is SPARK's concurrent subset of that subset, with annotations that let a checker rule out concurrency errors before the program runs."
- "This is SPARK's 2005 style: the annotations are comments that start with dash dash hash."
- "Three kinds of shared state are allowed. A suspension object is a flag a task waits on. An atomic variable is one small value read and written in a single step. Everything bigger needs a protected object: data with its own lock and its own operations."
- Title: *One at a Time*, subtitle *Protected objects in RavenSPARK*.

*Animation, slide 1-1 · the kiosk opens.*
- Two blue task figures walk in from either side toward a shared number in the middle of the frame, a bare counter reading `41`. They reach for it at once, and it jitters between two values (plain motion, no effect).
- On "three kinds", three small chips appear above, left to right: a flag on a pole (*suspension object*, teal), a single brass token (*Atomic*, teal), and a kiosk outline (*protected object*, teal). The first two dim on "everything bigger"; the kiosk chip grows.
- The kiosk draws itself around the counter, line by line: walls, a counter, one serving window, a roof. The counter value slides behind the window. The two figures now stand in line: one at the window, one behind.
- A small lilac note on "two thousand and five style": *SPARK 2005: annotations written as `--#` comments*.
- The title card sets above the kiosk.

**Terms introduced:** protected object, mutual exclusion, protected state.

---

## 2. Declaring a protected type *[§3.3.3.1, pp. 21–22; R13, R15, R16, R21, R36]*

**From the source:**
- Protected type declarations go in library-level package specifications, visible or private part (R21).
- Rules: a priority pragma is mandatory and comes first (R13); only one entry per type (R1); elements follow `private` and must all be statically initialised at declaration (R16); in the operations' annotations, the type name stands for the abstract state of "the particular object that is an instance of this type" (R36); the global annotations may not mention unprotected variables (R22); no overloading of names visible in the package (R23); at least one operation (R15).
- `Store`:
  ```ada
  protected type Store
  is
     pragma Priority (10);

     function Get return Integer;
     --# global Store;

     procedure Put (X : in Integer);
     --# global out Store;
     --# derives Store from X;

  private
     TheStoredData : Integer := 0;
  end Store;
  ```

**What the video says:**
- "A protected type is declared in a package specification. Its priority comes first, then its operations, then, after `private`, its data."
- "Each piece of data is initialised right where it's declared. Protected data is how tasks talk, so it must be ready before any task starts. Leaving it to start-up code would be a race."
- "Look at the annotations: `global Store`. Store is the type's own name. Here it means *the particular object* this operation is called on. One word instead of a new keyword for *this*."
- "And there must be at least one operation: a protected type you can't call would be useless."

*Animation, slide 2-1 · stock behind a curtain.*
- The `Store` code panel types in on the left. The kiosk stands on the right, empty.
- On "its priority comes first", the `pragma Priority (10);` line lights gold, and a gold height post rises beside the kiosk to a mark labelled `10`; the roof settles at that height.
- On "its operations", two small signs hang in the window, `Get` and `Put`.
- On "its data", a single box of stock, `TheStoredData = 0`, slides onto the shelf behind the counter, already filled (the `:= 0` lights green: *initialised here*). Then a cloth curtain draws across the shelf (`flannel`, the curtain's weave), labelled *private: only the body sees this*.
- On "Store is the type's own name", the two `--# global Store` lines light lilac, and a dotted lilac line runs from the word `Store` to the kiosk itself, tagged *this object*.
- A small row of rule chips settles under the panel: *in a package spec*, *priority first*, *data initialised at declaration*, *at least one operation*.


**Slide 2-2: subtypes and objects** *[§3.3.3.3–4, pp. 23–24; R17, R25, R26, R27, R35]*

**From the source:**
- With discriminants, a named subtype supplies the values before objects can be declared; actual discriminants must be static.
- Protected objects are declared directly in library-level packages: never in a composite type, as a parameter or as a function result.
- The own variable must be qualified `protected`, announced with its base type, and carry a `priority` property. A type with an entry needs `suspendable`; a type with an interrupt handler needs `interrupt`.
- Example: `--# own protected TheAccumulator : Accumulator (priority => 10);`.

**What the video says:**
- "Discriminants let one protected type make different objects, here a priority and a starting value. In RavenSPARK you fix those values in a named subtype, statically, and declare the object from that."
- "The object is a package-level variable, so its package's own annotation lists it: protected, announced with the type, not the subtype, and with its priority stated."
- "Why say the priority twice? Because the check that callers stay under the roof is made from specifications alone. The checker never needs to open the package body."
- "And a protected object stays a single, fixed thing: it can't be put in an array, passed as a parameter or returned."

*Animation, slide 2-2 · one design, two kiosks.*
- The `Accumulator` declaration replaces `Store` on the panel, its discriminants `(Pr : System.Any_Priority; InitVal : Integer)` highlighted gold.
- On "subtype", two subtype lines set below: `subtype SmallLowAccumulator is Accumulator (10, 0);` and `subtype LargeHighAccumulator is Accumulator (Pr => 20, InitVal => 100);`. Beside them, two kiosks pop up from one blueprint: one with its roof at 10 and stock `0`, one taller, roof at 20, stock `100`.
- On "the object", `TheAccumulator : SmallLowAccumulator;` sets, and the shorter kiosk gets a name board, `TheAccumulator`; the taller one fades (only declared as a subtype).
- On "own variable", the own annotation types under it: `--# own protected TheAccumulator : Accumulator (priority => 10);`. Two words light in turn: `protected` (teal) and `Accumulator` (base type, not the subtype; a struck-through `SmallLowAccumulator` drifts away beside it). The `priority => 10` property lights gold and its value lines up with the kiosk's roof mark.
- A rose-bordered chip at the side: *not inside a record, not a parameter, not a function result* (*for example* icon of a kiosk inside a dashed box, struck through).

**Terms introduced:** protected type, protected element, discriminant, protected subtype, own protected, priority property.

---

## 3. One entry, no strangers *[§3.3.3.1 rules 2, 5, 6, pp. 21–22; R1, R22, R23]*

**From the source:**
- "Only one entry may be declared per protected type" (R1, a Ravenscar rule).
- The global annotation may not reference unprotected variables (R22): "(1) A task may make sole use of unprotected state. (2) Protected state can be safely shared. (3) A protected type may make use of unprotected state via the protects mechanism…"
- Protected operations may not overload names directly visible in the package (R23).

**What the video says:**
- "Two more rules. A protected object may not touch unprotected variables. If it could, you could no longer tell which unprotected data two tasks might reach through it. Shared data goes inside; a task's private data stays with the task." (One line: "There's one sanctioned exception, a variable a single protected object claims as its own, and that's a story of its own.")
- "And an operation's name may not clash with a name already visible in the package. SPARK avoids overloading everywhere."
- **Pause beat 1:** "A protected type may declare at most one entry. Why not two?"
  - *Answer:* "With one entry, and at most one task waiting on it, the run-time never has to choose between queues or order a line of callers. Every wait is simple, so every task's waiting time can be bounded before the program runs. Ravenscar keeps waiting that simple on purpose."

*Animation, slide 3-1 · the queue rail.*
- The kiosk from 2-1. Behind it, a grey box labelled `Count : Integer` (*unprotected*, outside the kiosk, *for example*). A dashed teal arm reaches from the clerk toward it; on "may not touch", the arm stops at a rose line and a small `✗` appears. A grey footnote chip: *one exception: a variable the object claims as its own*.
- On "may not clash", two signs, `Get` in the window and `Get` on the package wall beside it, flash rose together; the window sign is renamed `SGet` (*for example*).
- The pause beat: in front of the window, a single brass queue rail with room for one person. Beside the kiosk, a second window outline in dashed rose, with its own rail, and a `?`. The countdown ring runs, and nothing moves.
- On the answer, the dashed second window fades. One task figure steps onto the single rail; a second figure approaching the same rail is turned away with a rose bar, *one waiter*. A slate clock face beside the rail shows a single bounded sweep: *every wait can be bounded*.

**Terms introduced:** entry, entry queue, unprotected variable.

---

## 4. Entries and barriers *[§3.3.3.1 `Wait`, p. 22; §3.3.3.8 rule 2 and `Wait` body, pp. 28–29; §3.3.3.4 rule 2, p. 24; R28]*

**From the source:**
```ada
protected type Wait
is
   pragma Priority (10);

   entry GetDataWhenReady (X : out Integer);
   --# global in out Wait;
   --# derives X, Wait from Wait;

   procedure Release; -- this procedure lifts the barrier allowing access to the entry
   --# global in out Wait;
   --# derives Wait from Wait;
   ...                -- other operations
private
   TheGuard : Boolean := False; -- simple Boolean barrier used by entry
   State    : Integer := 0;     -- other data
end Wait;
```
- Body: `entry GetDataWhenReady (X : out Integer) when TheGuard` sets `X := State;` then `TheGuard := False;`; `Release` sets `TheGuard := True;`.
- The barrier must be a Boolean element of the protected type (R1).
- An object of a type with an entry needs the `suspendable` property: `--# own protected WaitFor : Wait (priority => 10, suspendable);` (R28, for cross-checking against tasks' `suspends`).

**What the video says:**
- "An entry is a call that can wait. Its body runs only when its barrier is open."
- "In RavenSPARK the barrier is just a Boolean element of the object: here, the guard. No expressions, no conditions over parameters: one stored truth value."
- "Release opens the barrier. The waiting caller then gets in, takes the data, and closes the barrier behind it, so nobody reads the same value twice."
- "And because a task might wait here, the object is declared suspendable, and every task that calls the entry says so, with a suspends annotation naming this object. That's how the checker sees that at most one task ever waits."

*Animation, slide 4-1 · the shutter.*
- The `Wait` declaration sets on the left; the kiosk on the right gets a roller shutter over its window, with a small sign reading CLOSED. The `TheGuard : Boolean := False;` line lights, and the sign is tagged `TheGuard = False`.
- On "an entry is a call that can wait", a blue task figure steps onto the queue rail and stops: *waiting on `GetDataWhenReady`*.
- On "Release opens the barrier", the body's `Release` lines set in a second panel; a different figure (or a hand from the side) pulls the cord: the shutter rolls up and the sign flips to OPEN, `TheGuard = True`.
- On "takes the data", the waiting figure steps to the window and receives a small card `State`; the shutter rolls down and the sign flips back to CLOSED as `TheGuard := False;` lights in the body: *closed again: read once*.
- On "suspendable", the own annotation `--# own protected WaitFor : Wait (priority => 10, suspendable);` types under the kiosk, `suspendable` lit teal; beside the blue figure, a small lilac tag `suspends => WaitFor` appears, and a thin line joins tag and property: *checked against each other*.

**Terms introduced:** barrier, `suspendable`, `suspends`.

---

## 5. The body, and its second annotation *[§3.3.3.8, pp. 27–29, rule 1; R19, R33]*

**From the source:**
```ada
protected body Accumulator
is
   function Get return Integer
   --# global TheStoredData; -- second, refined annotation
   is
   begin
      return TheStoredData;
   end Get;

   procedure Clear
   --# global out CallCount, TheStoredData;
   --# derives CallCount, TheStoredData from ;
   is
   begin
     CallCount := 0;
     TheStoredData := InitVal;
   end Clear;

   procedure IncBy (X : in Integer)
   --# global in out CallCount, TheStoredData;
   --# derives CallCount     from * &
   --#         TheStoredData from *, X;
   is
   begin
     CallCount := CallCount + 1;
     TheStoredData := TheStoredData + X;
   end IncBy;
end Accumulator;
```
- Where an operation's annotation mentions the type name, the body repeats it in terms of the elements, exactly like refinement of an abstract own variable (R19).
- Inside a protected body, its elements behave like ordinary SPARK variables; no special rules (R33).

**What the video says:**
- "Outside, an operation's annotation speaks of the whole object: Accumulator. Inside, the body says which elements it really uses. Increment-by derives the call count from itself, and the stored data from itself and X."
- "That's the same move SPARK makes for any abstract state: one view for callers, a precise view for the implementation, and the checker holds the two together."
- "Inside the body, nothing else can run on this object. So the elements are plain variables here, and all of sequential SPARK applies, including proof."

*Animation, slide 5-1 · two views of the stock.*
- Split view. Left, the type's operation `IncBy` with `--# derives Accumulator from Accumulator, X;`, shown from the customer's side of the kiosk: one closed box labelled `Accumulator`.
- On "inside", the view turns to the clerk's side of the counter (a flat slide-across, the kiosk's back wall becoming the front): the box opens into two labelled boxes, `CallCount` and `TheStoredData`, and the body's annotation sets beside them.
- On "derives the call count from itself", a lilac arrow loops from `CallCount` back to itself; on "the stored data from itself and X", two lilac arrows run into `TheStoredData`, one looping, one from an `X` card handed through the window.
- A bracket joins the outer annotation and the inner one: *one view for callers, a precise one inside*.
- On "plain variables", the stock boxes lose their teal outline and become ordinary grey variable boxes, *as in sequential SPARK*.

**Terms introduced:** second (refined) annotation.

---

## 6. What a protected action may never do *[§3.3.3.8 rules 3–6, p. 28; §3.3.4, p. 30; R1, R9, R10]*

**From the source:**
- A protected operation may not contain a delay statement, an entry call, or a call to `Suspend_Until_True` (R1); nor call a procedure that delays or suspends, as shown by its declare annotation.
- "A protected function body may not make a call to a protected procedure; this is an Ada rule designed to prevent side effects in protected functions. With the protection provided by SPARK, it would be possible safely to allow such procedure calls provided no side effect resulted; unfortunately, the resulting programs would no longer be legal Ada!"
- "If a protected operation calls another protected operation, then the callee protected object must have the same or greater ceiling priority." Ceiling locking: calls from a task to protected operations must follow a non-decreasing priority chain (§2.2.1.2).

**What the video says:**
- "While a task is inside a protected object, the object is locked. So nothing inside may wait: no delay, no entry call, no suspending, and no call to a procedure that admits it delays or suspends."
- "If the clerk stopped to wait, everyone in the line would wait with them, and every timing guarantee would be gone."
- **Pause beat 2:** "*For example:* a protected function's body calls a protected procedure of the same object. Allowed?"
  - *Answer:* "It isn't. That's Ada's own rule: a protected function may only read, never change the object. The source admits SPARK could prove some such calls harmless, but then the program would no longer be legal Ada."
- 6-2: "One more rule, about heights. A protected object runs at its ceiling: the priority on its roof. Whoever calls in, a task or another protected object, must be at or below that roof. Call from higher up, and the locking that keeps everyone out no longer works."

*Animation, slide 6-1 · nobody moves.*
- The kiosk with a customer at the window and a second one on the rail. Inside, the clerk (a teal figure) holds a small slate clock: on "no delay", a line `delay until T;` (*for example*) appears in a rose-bordered card above the clerk.
- On "everyone in the line would wait", snow begins to fall over the kiosk and the queue (`snowFall`, masked to the kiosk and rail), settling on the motionless figures; a frozen slate clock face hangs over them: *no one moves*.
- On "no entry call, no suspending", three rose chips stack beside the card: `entry call`, `Suspend_Until_True`, `a procedure with declare delay or suspends`, each with a `✗`. The snow stops and clears when the last chip is placed.
- The pause beat: a protected body panel (*for example*) shows `function Peek return Integer` whose body calls `Clear;`. The countdown ring runs, and nothing moves.
- On the answer, the call line turns rose, and a small card reads *protected functions only read: an Ada rule*; beside it, a grey note: *provably harmless would still not be legal Ada*.

*Animation, slide 6-2 · under the roof.*
- A street of two kiosks, side by side on priority floors: one with its roof at 20, one at 10, each with its gold height post.
- A blue task figure at priority 15 (floor line at 15) walks to the taller kiosk: a green line, *15 ≤ 20*. Inside it, the clerk reaches over to call the shorter kiosk.
- On "call from higher up", the reach crosses down from roof 20 to roof 10, and the frame flips to negative for a beat (`invert`), then back: *ceiling violation: 20 → 10*. The reach turns rose and retracts.
- A small gold rule card settles: *callee's roof ≥ caller's priority*, with a note *checked from specifications: priorities are fixed and stated up front*.

**Terms introduced:** potentially blocking operation, ceiling priority, ceiling violation.

---

## 7. Calling from outside *[§3.3.3.9–11, pp. 29–30; R32, R35, R36]*

**From the source:**
- Calls from outside take the form `{package_prefix.}protected_variable_name.operation [(actual_parameter)];`. For flow analysis, the object's name is substituted for the type name in the operation's annotation:
  ```ada
  protected type PT
  ...
     procedure Modify;
     --# global in out PT; -- PT is a placeholder for the actual object being used
     --# derives PT from PT;
  ...
  PO : PT;
  ...
  PO.Modify; -- treated as having the flow relation --# derives PO from PO;
  ```
- A protected function call may appear only directly in an assignment or return statement, not in a general expression (R32; the same rule as external variables, so that `X < X` cannot depend on evaluation order).
- Protected operations cannot be renamed, because part of the call's prefix is an object, not a package.

**What the video says:**
- "From outside, you call through the object: P O dot modify."
- "The annotation said P T, the type's name. At the call, the checker reads it as P O, this particular object. So two objects of one type count as two different things."
- "A protected function's result goes straight into a variable or a return, never into the middle of an expression. If you could write X less than X with a shared X, the answer could change between the two reads."
- "And you can't rename a protected operation: SPARK only lets you drop a package prefix, and here part of the prefix is an object."

*Animation, slide 7-1 · the type name becomes the object.*
- The `PT` / `PO` code sets on the left. On the right, a kiosk with the name board `PO` and a blueprint card behind it labelled `PT`.
- On "P O dot modify", the call line lights; a blue figure walks to the window.
- On "the checker reads it as P O", the annotation `--# derives PT from PT;` is copied below the call, and its two `PT`s swell like a glass bead and settle as `PO` (`sphere`, centred on each word in turn): `--# derives PO from PO;`, tagged *this object*.
- On "two objects of one type", a second kiosk `PO2` (*for example*) appears beside the first with its own separate stock; a lilac line runs from each call to its own kiosk only.
- On "never into the middle of an expression", a card `if Store.Get < Store.Get then` (*for example*) appears with a rose `✗`; under it, the green form `V := Store.Get;`.
- A small grey chip at the end: *no renaming: the prefix is an object*.

**Terms introduced:** protected operation call.

---

## 8. Waiting at an entry *[A.2.2, pp. 42–44]*

**From the source:**
- A task may suspend on an entry call instead of a suspension object. "Suspending on an entry provides a richer set of options than using a suspension object because it allows data transfer to take place."
- The template (package `Q`, object `PO : PT` with `Signal` and entry `Wait`, elements `TheData` and `TheBarrier : Boolean := False`), declared `--# own protected PO : PT (priority => 10, suspendable);`.
- The task body: `loop Q.PO.Wait (My_Data); Operate_On (My_Data); end loop;`, released when another thread calls `Q.PO.Signal (SomeDataValue);`. "Typically the last action of Wait will be to close the barrier again."

**What the video says:**
- "A task can wait at a protected entry instead of on a flag. The difference: the entry hands it data as it wakes."
- "One task loops on P O dot wait. Another calls signal with a value: the value goes into the object, the barrier opens, the waiting task takes the value, and the entry closes the barrier behind it."
- "Two corrections to the template as written. The task's data type lives in package Q, not P. And because the entry closes the barrier, it changes the object, so its annotation must say so: global in out, with the object derived from itself."

*Animation, slide 8-1 · a parcel through the window.*
- The template's spec sets as a code card on the right, with `entry Wait` and its annotation. The kiosk stands centre with its shutter down; a blue task figure stands on the rail. Under the figure, its loop: `Q.PO.Wait (My_Data); Operate_On (My_Data);` (`Q.Data`, labelled *corrected*).
- On "another calls signal", a second figure from the left hands a small parcel `D` through a side slot; the parcel lands on the shelf as `TheData`, and the shutter rolls up: OPEN.
- On "the waiting task takes the value", the waiting figure receives the parcel and walks a short loop off and back to the rail; the shutter rolls down behind it.
- On "two corrections", the entry's annotation is struck through in place, `--# global in PT; --# derives D from PT;`, and the corrected lines set beneath it, `--# global in out PT; --# derives D, PT from PT;`, labelled *corrected*: *closing the barrier writes the object*. A second small *corrected* tag sits on `Q.Data`.

**Terms introduced:** release by entry.

---

## 9. A stack built for sharing *[A.3.1, pp. 44–46; R23]*

**From the source:**
- A shared LIFO stack. Sharing changes the design: "clearing the stack followed immediately by pushing a value on to it does not guarantee that we have a stack with a single value in it because another task might gain control and push (or, more dangerously, pop) between the clear and the push statements."
- Choices: initialised at declaration; `ClearAndPush` instead of separate `Clear` and `Push`; `Pop` is an entry, so popping an empty stack waits; pushing onto a full stack is ignored and the value is lost.
- Package `Stack` with `--# own protected State : StackType (priority => 1, suspendable);`, exported `Push`, `ClearAndPush`, `Pop` (`--# declare suspends => State; -- needed because body calls an entry in State`), and the protected type `StackType (Pr : System.Priority)` with `SPush`, `SClearAndPush`, entry `SPop`, elements `Ptr`, `Vector`, `NotEmpty`.
- `SPop (X : out Integer) when NotEmpty`: `X := Vector (Ptr); Ptr := Ptr - 1; NotEmpty := Ptr > 0;`. `SPush`: `if Ptr < MaxDepth then … end if; NotEmpty := True;`.
- "because SPARK strictly prohibits overloading and the generation of 'holes in scope', we cannot use the same name for the protected operations and the subprograms that export them."

**What the video says:**
- "A shared stack can't be designed like a private one."
- **Pause beat 3:** "*For example:* a shared stack offers clear and push as two operations. A task calls clear, then push seven. Does the stack now hold exactly one value?"
  - *Answer:* "Not necessarily. Between the two calls the lock is released, and another task can push, or worse, pop. So the shared stack offers one operation, clear and push, done in a single locked step."
- 9-2: "Pop is an entry. Its barrier is not empty: popping an empty stack simply waits until someone pushes."
- "Push onto a full stack does nothing: the value is dropped. That's a choice, stated up front."
- "The package exports push, clear and push, and pop as ordinary procedures that call the object. They can't share names with the protected operations, so those are S push, S clear and push, S pop. And pop declares that it suspends, because it calls an entry."
- "One more choice: the stack's roof is priority one, so only callers at priority one or below may use it."

*Animation, slide 9-1 · two steps, one gap.*
- The pause beat: a small stack of three cards behind the kiosk window. A blue figure at the window holds two slips, `Clear` and `Push (7)` (*for example*). The countdown ring runs, and nothing moves.
- On the answer: the figure hands in `Clear`; the stack empties; the figure steps back from the window, and the gap between the two calls is tinted rose (`tint`, over the window area), while a second figure slips in and pushes `3`. The first figure returns and pushes `7`: the stack holds `3, 7`. *Two values, not one.*
- The tint lifts. The two slips are clipped together into one, `ClearAndPush (7)`: one visit to the window, and the stack holds exactly `7`, green.

*Animation, slide 9-2 · the stack itself.*
- The real `Stack` package spec scrolls into a code card (left), lines lit in turn: the own annotation with `priority => 1, suspendable`; `Push`, `ClearAndPush`, `Pop` with `--# declare suspends => State;`.
- On "Pop is an entry", the kiosk's shutter is labelled `NotEmpty`; with the stack empty it is down, and a figure waits on the rail. Another figure pushes `5`; `NotEmpty` becomes True, the shutter rolls up, and the waiter leaves with `5`; with `Ptr = 0` again the shutter drops.
- On "push onto a full stack", the stack is shown full, a hundred cards high (drawn as a tall stack with *100* on it); a figure pushes `9`, and the `9` card breaks into pixels and vanishes (`pixelDissolve`): *ignored: the value is lost*.
- On "can't share names", the exported names on the package wall (`Push`, `ClearAndPush`, `Pop`) are joined by thin lines to the window signs (`SPush`, `SClearAndPush`, `SPop`): *no overloading*.
- On "roof is priority one", the gold height post beside the kiosk drops to `1`; a figure standing at floor 5 is stopped with a small rose chip, *above the roof*.

**Terms introduced:** atomic operation (in the design sense), exported wrapper.

---

## 10. Outro *[recap]*

**What the video says:**
- Recap card:
  - **declare:** in a package spec, priority first, data private and initialised where declared, at least one operation;
  - **one object:** a fixed package-level variable, announced `protected` with its type and priority; never in a record or a parameter;
  - **one entry:** its barrier a Boolean element; `suspendable` on the object, `suspends` on the caller;
  - **inside:** a second annotation over the elements; no waiting of any kind; functions only read;
  - **heights:** callers at or below the ceiling;
  - **design:** one locked step per meaning, like clear and push.
- "A protected object is a kiosk with one window: one customer at a time, one place to wait, and a clerk who never stops to wait."
- Title card.

*Animation, slide 10-1 · the street.*
- The recap rows fill in on the left, one per beat.
- On the right, a short street of three kiosks at different roof heights (1, 10, 20), each with one window, one queue rail and its stock behind a curtain. Blue figures queue one per rail; at the middle kiosk the shutter lifts and a figure takes a parcel.
- The title card fades in over the dimmed street.

---

## Corrections and additions

1. The release-by-entry template's task uses `P.Data` and the text says "package P"; the package is `Q`. Shown as `Q.Data`, *corrected*.
2. The template's entry `Wait` is annotated as only reading the object, though it closes the barrier. Corrected to `--# global in out PT; --# derives D, PT from PT;`.
3. *(Cosmetic, not shown.)* `end Spop;` for `SPop`; a stray parenthesis; a footnote marker inside the stack listing.
4. *(Additions.)*
   - Why one entry and one waiter: no choosing between queues, bounded waiting.
   - The ceiling rule stated for tasks as well as for protected-to-protected calls.
   - The stack's priority-1 roof limits its callers.
   - `X < X` as the reason function calls stay out of expressions.

## Open decisions

- **The title.** Alternatives: *One Window*, *Nobody Waits Inside*.
- **The guard footnote.** The source notes that the Examiner release of the time didn't use the entry guard in its run-time checks, so `Ptr > 0` in `SPop` wasn't automatically available to it. The video keeps the source's comment and says nothing about tool releases. Add one small-type line, or leave it out?
- **Virtual protected elements.** §3 names the one exception to "no unprotected state" in a single line, without the `protects` property. Show the keyword, or leave it entirely to a later explanation?
- **Pause beat 2's example** (`Peek` calling `Clear`) is invented. An alternative is the source's sentence alone, with no code.
- **The `Store` and `Wait` examples** both appear; `Store` could be dropped to save time, leaving `Accumulator` to carry §2.
