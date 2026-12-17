# Same Clock, Fewer Rules *(working title)*
### The Jorvik tasking profile: the Ravenscar rules it lifts, the one it adds, and everything it keeps

*An outline for a presentation of "4. Predefined Profiles", a chapter of the GNAT User's Guide Supplement for Cross Platforms (28.0w documentation), read from `material/Jorvik-guide.pdf` (a 4-page browser print, about 1,100 words):*
- *4.1, the Ravenscar profile (p. 1): what it is for, its four application domains, where it is defined;*
- *4.2, the Jorvik profile (pp. 1–2): where it comes from, who it is for, what it costs;*
- *4.2.1–4.2.4, the tasking rules it lifts (pp. 2–3): entries per protected object, callers per entry queue, entry barriers, relative delays;*
- *4.2.5, two rules it lifts that were never about tasking (p. 4): implicit heap allocation, and Ada.Calendar.*

*Checked against the Ada 2022 Reference Manual, D.4 (entry queuing), D.7 (tasking restrictions) and D.13 (the Ravenscar and Jorvik profiles), read from the adaic.org copy on 2026-12-15. The source is short, so the standard supplies the precise rules where the source says "see the Reference Manual". Everything taken from the standard is marked **[RM]** below. Nothing was compiled: there is no Ada compiler in this workflow, and the code is reviewed, not run. Page and section numbers in this outline are production notes only and never appear on screen.*

The format is the current one: a Remotion video with an ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final), built from this outline, then a storyboard, then the video. Each slide's animation sits directly under its beat (see **Animation** below).
- **Standalone.** The video never says "the guide", "the chapter", "the supplement", "this section" or "this page". It names no people and no publications, except that the profiles are part of "the Ada standard" and that GNAT is the compiler that ships them. It doesn't mention other videos. It opens with a short refresher of Ravenscar, so it needs nothing before it.
- **No source references on screen.** No page numbers, section numbers (4.2.3, D.13) or paragraph numbers. Panels are titled by what they show: *a protected type with two entries*, *what a barrier may contain*.
- **Reviewed, not run.** Code from the source keeps a plain descriptive title. Code invented for the video carries *for example*. Code fixed against the standard carries *corrected*.
- **Ada 2022, not "Ada 202x".** The source was written before the standard was published and says "Ada 202x". The video says "Ada 2022" throughout.
- **Voicing:**
  - Jorvik is "YOUR-vick" (the source gives the pronunciation as "yourvick"). Ravenscar is "Ravens-car". GNAT is "G-nat". Ada 2022 is "Ada twenty twenty-two".
  - `Max_Protected_Entries` is "max protected entries"; `Max_Entry_Queue_Length` is "max entry queue length"; `Simple_Barriers` is "simple barriers"; `Pure_Barriers` is "pure barriers"; `No_Relative_Delay` is "no relative delay"; `No_Implicit_Heap_Allocations` is "no implicit heap allocations"; `GNAT_Extended_Ravenscar` is "G-nat extended Ravenscar".
  - `'Count` is "count" ("the count attribute"); `Program_Error` is "program error"; `Ada.Calendar` is "Ada dot calendar"; `Ada.Real_Time` is "Ada dot real time"; `delay until` is "delay until".
  - Identifiers in the examples: `Mailbox` "mailbox", `Put` "put", `Get` "get", `Count` "count", `Closed` "closed", `Get_Urgent` "get urgent", `Get_Routine` "get routine", `Actuate` "actuate", `Max_Per_Second` "max per second".
  - No underscores or hyphens in spoken identifiers. WCET is "worst-case execution time" (spoken in full every time; WCET only on screen).
- **Mono rules carry over:** ⇒ never ⟹ in prose; 1/2 never ½.
- **Palette** (shared with the earlier Ravenscar videos, so the two sets look related without being a series): tasks blue, protected objects teal, priorities and pragmas gold, errors rose, legal green, clock slate. Added for this video: **Ravenscar rules** slate-blue rope, **lifted rules** sand (the colour of the sail), the **added rule** (`Pure_Barriers`) copper.

**Animation.** Ten sections, 14 slides: §2, §5, §6 and §8 have two each. Each slide's animation is directly under its beat as *Animation, slide x-y · …*.
- **One animation per slide,** each pointing at what the narration is on. No device is used twice in this video. Restraint follows `REMOTION_GUIDE.md` §11: one moving idea at a time, only while it's being talked about, and nothing moves during a countdown.
- **Devices already used elsewhere were checked and avoided** (grep of every outline on 2026-12-15):
  - the earlier Ravenscar videos' bell tower, apothecary jars, orrery, kiosk with one serving window, dovecote, irrigated valley and stopwatch;
  - *Never Late*'s "feature lifted out of a band, guarantee dropped into its gap", which is the obvious way to draw a profile and is exactly what this video must not repeat;
  - the dinghy whose sail is the provers (Why3 guide part 16).
  - "Reef", "reef tie", "longship", "jetty" and "rune" appear in no earlier outline. "Sail" appears only as the Why3 dinghy and a race boat; a sail that is *reefed* and *let out* is new.
- **Recurring element** (deliberate): **the reefed sail.**
  - A Viking-style longship, drawn flat in profile, with one square sail. Jorvik was the Viking name for York, so the ship belongs to the subject, but the video never makes a history lesson of it.
  - **The sail is the program's room to express itself.** Reefing a sail ties part of it up, so the ship carries less canvas: slower, but safe in the worst weather. Ravenscar is the sail with every reef tied, ready for the storm of certification.
  - **Each reef tie is one restriction,** a short slate-blue rope with its name on a small tag. **The mast and rigging** are the three policies both profiles share (dispatching, locking, blocking detection): they never move.
  - Each time a section lifts a rule, its tie is undone and one band of sand-coloured sail drops open. This is plain motion, the same each time, and it is the video's progress bar. The one rule Jorvik *adds* is a copper lashing, tied in 6-1.
  - Built in 2-1 (fully reefed). Ties come off in 4-1, 5-1, 6-1, 7-1, 8-1 and 8-2. The outro (10-1) shows both ships side by side.
- **The harbour** is the setting for the protected-object slides: a protected object is a **harbour store** on the quay, an entry is a **jetty** where callers' boats tie up and wait, and a barrier is the **boom** across the jetty's mouth (raised: boats come in; lowered: they wait). Introduced in 4-1, extended in 5-1, 5-2, 6-1 and 6-2.
- The countdown ring is used for the three pause beats.
- **Heavy effects,** each used once and for one meaning. None is in any of the seven earlier Ravenscar videos, and none is on the guide's overused list:
  - `cornerPin` (1-1): the map of the two places laid down on the chart table in perspective, then lifted flat to face the viewer;
  - `mirror` (2-2): the old name, `GNAT_Extended_Ravenscar`, as the ship's reflection in the water: the same profile under an older name;
  - `levels` (5-2): the worst-case bar tightening, its washed-out pessimistic range crushed down to a sharp short bar once the queue is capped;
  - `emboss` (6-1): the new rule, `Pure_Barriers`, carved into the copper lashing's tag, the only rule Jorvik adds;
  - `speckle` (6-2): side effects in a barrier, specks spattering the harbour log every time the barrier is evaluated, a number of times nobody can predict;
  - `whiteBalance` (8-2): the cold steel light of `Ada.Real_Time` warming to daylight for `Ada.Calendar`, the clock people read.
- Code invented for the video carries *for example*; corrected code carries *corrected*; source code carries a plain descriptive title.


**Video (2026-12-16).** `out/same-clock-fewer-rules.mp4`, 11:02, 1920×1080, with captions (`.srt`), chapters and a thumbnail. `deck/` holds the viewer page.
- **Voice:** ElevenLabs `eleven_v4`, Clyde. A transcript of the recording was compared with the script: the only differences were spellings and split words, so nothing was re-recorded.
- **Timing:** the animations were laid out on estimated timing. `warp()` in `video/src/kit.tsx` moves each one to the same spoken word in the recording, using `src/est.json` (estimate) and `src/timing.json` (recording). If a scene's script changes, regenerate its `est.json` entry too.
- **Changes from the storyboard:** the small ship now always sits bottom-right (4-1 to 6-2 had it top-left), and the panels in those scenes moved up or narrowed to make room. In 6-1 the *Pure_Barriers* carving starts earlier, so the finished word can be read before the ship shrinks.

**Storyboard (2026-12-15).** The Remotion project is in `video/` (scaffolded from the Ravenscar series' setup, with its Ada highlighter `src/pat.tsx`). The storyboard page is `storyboard/index.html`, with stills in `storyboard/stills/` (one per cue plus each scene's end).
- **Scenes:** 14, one per slide (the outline first said 15; it is 14). Chapters: Cold open, Profiles, Who it is for, Entries and queues, Barriers, Delays, Beyond tasking, What stays, Close.
- **Runtime:** 12:02 before recording (the voiced video is 11:02; the stills were redrawn on the recorded timing), estimated from the script with no audio yet (narration 11:40 at the estimator's rate, plus bumpers and the three 4 s countdowns), against the ≈ 10.5 min target. The estimator ran about a minute long on the Ravenscar videos.
- **Narration:** `video/src/script.mjs`, from *What the video says*. One added line in 2-1, cue `{sail}`: "Picture them as reefs tied into a sail: less canvas, but safe in any weather." It introduces the ship, which the outro's "same ship" refers back to. Voicing is in `video/src/spoken.mjs` (Jorvik "Your-vick", GNAT "G-nat"); `video/tools/meta.mjs` reverses it for captions.
- **Motifs:** the ship, reef ties, rigging and copper lashing are in `video/src/ship.tsx`; the store, jetties, booms and boats in `video/src/harbour.tsx`. Thumbnail: `out/thumb.png`, the two ships under the title.
- **Effects:** all six, once each, on their slides: `cornerPin` (1-1, the chart pinned to the table, then lifted flat), `mirror` (2-2, the reflection whose bow board reads `GNAT_Extended_Ravenscar`), `levels` (5-2, the grey WCET bar crushed to a sharp edge at the two-post jetty), `emboss` (6-1, *Pure_Barriers* carved letter by letter in a push-in on the tag), `speckle` (6-2, rose specks on the harbour log per barrier evaluation), `whiteBalance` (8-2, a cabin panel warming from steel to daylight).
- **Deviations from the animation text** (the main ones):
  - **1-1:** the keyword cloud has 16 entries (`task type Pump`, `requeue Retry` are invented names); the chart is dark navy with a compass rose; chips *first, and strict* and *newer, and looser* added on `{strict}`.
  - **2-1:** each gold line flies out as its policy is named; 14 restriction names in the column, six of them staying in the *and more* stack; the tags drop onto their ties on `{sail}`, with the caption *Every reef tied: less canvas, safe in any weather*.
  - **2-2:** reef and rigging tags hidden for a clean reflection; the reflected board reads upright; a dim label *the name it had in GNAT*; the *Ada 2022* chip pops in on `{std}`.
  - **3-1:** the Jorvik ship faces left and stops right of centre; the dashed lines to its two beacons dim when the Ravenscar ship arrives; closing line *anything not lifted: exactly as Ravenscar*.
  - **4-1 to 6-2:** each untie has a caption (*First rule lifted* and the rule's name). 4-1 adds captions *entry: a caller may wait* / *plain procedure: no waiting*; the entry family is a small code card with two tiny jetties. 5-1's rejected boat becomes boat 2 of the queue. 5-2 starts with six boats (*how many ahead of you?*), the jetty shrinks to two posts, and the answer adds *at the call*. 6-1 uses a lamp, switch and hand for the hand-kept Boolean; three tiles fly together into `when Count > 0`; the urgent example adds a `Get_Urgent` jetty. 6-2 shows the barrier first as `when Count > 0`, then `when Next_Ready`; three side-by-side log pages read *after 2 / 5 / 11 checks*.
  - **7-1:** both rows show work and preemption bars; the ruler runs to 2.25 s; the relay's switching is shown on the same ruler as copper ticks with a 0.2 s cool-down, and a burst of commands waits at the cursor.
  - **8-1:** the hold is its own cutaway drawing; manifest names and sizes are invented (*for example*); no hand: the slate rope draws itself across the hatch.
  - **8-2:** the effect covers a cabin panel with a porthole that brightens; two extra log lines (`09:41:08 relay: 5 actuations`, `09:41:10 relay: idle`) are invented.
  - **9-1:** a gentle push-in instead of a camera move; the pause cards show a small Ravenscar program (`protected Box` with one entry, *for example*) beside the same program with the Jorvik pragma; the answer is a circle inside a circle.
  - **10-1:** the recap fades on `{line}` and the two ships glide to the centre under the title card; the flicker is slate ghost wraps on the six open bands.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ≈ 10.5 min, 14 slides, in 10 sections (about 1,400 spoken words at 150 a minute, plus three 4 s pauses and the title cards). |
| **Assumed audience** | A programmer who knows some Ada, including tasks, protected objects, entries and barriers, and has heard of Ravenscar, but hasn't used Jorvik. |
| **Thesis** | Ravenscar was built to serve four kinds of program at once, and two of them, certification and formal verification, need the strictest rules. Jorvik keeps Ravenscar's shape for the other two, hard real-time and small embedded systems, and lifts only the rules those two don't need: more entries and more waiters per protected object, richer but still pure barriers, relative delays, implicit heap use, and the calendar. The run-time grows a little, timing analysis still works, and every Ravenscar program is already a Jorvik program. |
| **One-line answer** | The same ship with some reefs let out: more sail for real-time and embedded work, while certification keeps every reef tied. |

**Pause beats (3):**
- §5: an entry allows at most two queued callers. Two are waiting, and a third task calls it. What happens?
- §6: three barriers. Which are allowed under Jorvik?
- §9: a working Ravenscar program is rebuilt with the Jorvik profile. Must any of its code change?

---

## Where the source needs correcting

1. **The queue-length aspect has the wrong name for the standard (p. 2).** The source calls `Max_Queue_Length` "the language standard aspect or pragma". The Ada 2022 standard's aspect is **`Max_Entry_Queue_Length`** [RM D.4]; there is no aspect called `Max_Queue_Length` in it. The shorter spelling appears to be GNAT's own (kept for compatibility; not checked here, see Open decisions). The video shows the standard name, labelled *corrected*.
2. **The example has a pragma whose argument is undefined (p. 2).** `pragma Max_Queue_Length (X);` uses an `X` declared nowhere, and the text says the value must be static. The video's version uses the aspect on both entries with literal values (`=> 2` and `=> 4`), labelled *corrected*. It doesn't show the pragma form.
3. **What happens when the cap is exceeded isn't said.** The source says the maximum "is checked at runtime". The standard says a call that would make the queue longer than the cap raises **`Program_Error`** at the point of the call [RM D.4]. The video says so (pause beat 1).
4. **"Ada 202x" (pp. 1, 3).** The standard was published as Ada 2022. Shown as Ada 2022.
5. **The two replacement restrictions are GNAT's, not the standard's (p. 4).** The source says `No_Implicit_Heap_Allocations` "has been replaced by `No_Implicit_Task_Allocations` and `No_Implicit_Protected_Object_Allocations`". The standard's Jorvik list simply drops `No_Implicit_Heap_Allocations` and has neither of the two others [RM D.7, D.13]. So they are what GNAT's Jorvik puts in its place. The video says "GNAT's Jorvik", not "Jorvik".
6. **"References to components" is wider than the rule (p. 3).** A pure barrier may name only **scalar** components of its own protected object, named statically (no array element picked by a variable index) [RM D.7]. The video's list says "a simple value of the object's own data".
7. **One lifted rule is missing (p. 4).** The standard's Jorvik list also drops Ravenscar's ban on `Ada.Synchronous_Barriers` [RM D.13]. The source doesn't mention it. The video adds it as a single line in 9-1, marked *also lifted*.

**Additions** (not in the source, or drawn from the standard):
- **What Ravenscar is, as a list** [RM D.13]: three policies (`FIFO_Within_Priorities` dispatching, `Ceiling_Locking`, `Detect_Blocking`), and a set of restrictions. The video shows the policies as the rigging and about a dozen restrictions as reef ties (2-1). It doesn't read the whole list aloud.
- **Every Ravenscar unit is also a Jorvik unit** [RM D.13, a note]. This is the answer to pause beat 3.
- **What Jorvik keeps** [RM D.13, by comparing the two lists]: no task entries (`Max_Task_Entries => 0`), no `select`, no `requeue`, no `abort`, no dynamic priorities, no task hierarchy or task allocators, no local protected objects, no task termination handlers, and the same three policies. Shown in 9-1.
- **Callers wait in order of arrival.** The default entry queuing policy is first in, first out [RM D.4]. The video says "in order" in 5-1.
- **Why a relative delay is wrong for a cycle** (the source only says it is "not appropriate"): a loop that delays a fixed amount after its work drifts by however long the work and any preemption took. `delay until` a computed next instant doesn't drift. Shown in 7-1.

---

## 1. Cold open: two places, one family *[4, p. 1; 4.2, p. 1]*

**From the source:**
- GNAT supports two language-defined profiles, Ravenscar and Jorvik, "subsets of Ada's tasking capabilities suitable for embedded or certification applications".
- Jorvik is pronounced "yourvick".

**What the video says:**
- "Ada's tasking is big: tasks created on the fly, select statements, requeue, abort, priorities that change at run time. Powerful, and very hard to analyse."
- "So the Ada standard defines two small subsets of it, called profiles, both named after places in the north of England. Ravenscar, a village on the coast. And Jorvik, said *your-vick*: the old Viking name for York."
- "Ravenscar came first and is the strict one. Jorvik is newer and looser. This is what Jorvik lets go of, why it's safe to, and when you still want Ravenscar."
- Title: *Same Clock, Fewer Rules*, subtitle *The Jorvik tasking profile*.

*Animation, slide 1-1 · two pins on one map.*
- Opening: a crowded cloud of Ada tasking keywords in blue mono (`select`, `requeue`, `abort`, `new Task_Type`, `Set_Priority`, `delay`, `entry`, `accept`) drifts loosely in the frame. On "very hard to analyse" they stop and dim.
- On "two small subsets", a chart-paper map slides onto a dark table, drawn in thin lines: a stretch of coastline and a river running inland, *for example* (simplified, not to scale). It lands tilted in perspective on the table (`cornerPin`, corners pinned to a trapezoid), as a chart lies on a table.
- On "Ravenscar", a slate pin drops on the coast with its label. On "Jorvik", a sand-coloured pin drops inland on the river, labelled *Jorvik* with a small phonetic line beneath: *"your-vick"*. On "York", a faint second label *(York)* fades in under it.
- On "this is what Jorvik lets go of", the map's corners un-pin and it rises flat to face the viewer (the same `cornerPin`, animated back to a rectangle), and the title card sets over its top edge.

**Terms introduced:** profile, Ravenscar, Jorvik.

---

## 2. A profile is a bundle of rules *[4.1, p. 1; RM D.13]*

**From the source:**
- The Ravenscar profile "defines a subset of tasking features suitable for use in applications having extremely demanding requirements"; it is part of the Ada language, defined in the Real-Time Systems annex.
- The subset is "small enough to allow efficient and analyzable run-time libraries, but large enough to permit programming styles needed in practice".

**From the standard [RM D.13]:** `pragma Profile (Ravenscar)` is equivalent to three policy pragmas (`Task_Dispatching_Policy (FIFO_Within_Priorities)`, `Locking_Policy (Ceiling_Locking)`, `Detect_Blocking`) plus a list of restrictions, including `Max_Protected_Entries => 1`, `Max_Entry_Queue_Length => 1`, `Max_Task_Entries => 0`, `Simple_Barriers`, `No_Relative_Delay`, `No_Implicit_Heap_Allocations`, `No_Select_Statements`, `No_Requeue_Statements`, `No_Abort_Statements`, `No_Task_Hierarchy`, `No_Task_Allocators`, `No_Dynamic_Priorities`, `No_Local_Protected_Objects`, and `No_Dependence` on `Ada.Calendar` and a few other packages.

**What the video says:**
- "A profile is one line at the top of a program: pragma Profile, Ravenscar. That one line stands for a whole set of rules."
- "Three are policies. Tasks run by fixed priority, first come first served within a priority. Protected objects are locked with ceiling priorities. And if a task would block inside a protected action, that's detected, not left to chance."
- "The rest are restrictions: things you may not write. No select. No requeue. No abort. No tasks created at run time. A protected object gets one entry, and that entry holds one waiting caller."
- "Every restriction is there so the run-time can stay small, and so a tool can work out, before the program ever runs, how long each task can take."

*Animation, slide 2-1 · the reefed sail.*
- The longship draws itself on the right, on a calm band of slate water: hull, mast, a square sail furled tight with eight reef ties across it. The sail shows only a thin top band of sand canvas.
- On "one line", `pragma Profile (Ravenscar);` types in on the left in gold.
- On "three are policies", three short gold lines slide out from the pragma and become the ship's rigging: the forestay, backstay and halyard, each with a small tag: *fixed priorities, first come first served*, *ceiling locking*, *blocking detected*. They stay for the rest of the video.
- On "the rest are restrictions", the pragma line unfolds downward into a column of restriction names in slate-blue mono. Eight of them, the ones the video will talk about, slide across to the reef ties and hang as their tags, top to bottom: `Max_Protected_Entries => 1`, `Max_Entry_Queue_Length => 1`, `Simple_Barriers`, `No_Relative_Delay`, `No_Implicit_Heap_Allocations`, `No_Dependence => Ada.Calendar`, and two more, `No_Select_Statements` and `No_Requeue_Statements`, which will stay tied. The rest of the column stays in a dim stack at the left, labelled *and more*.
- On "before the program ever runs", a thin slate timeline draws under the ship with a bracket over it, *worst case known in advance*, and the ship gives one small bob on the water.


**Slide 2-2: where Jorvik comes from** *[4.2, p. 1]*

**From the source:**
- Jorvik is "a new tasking profile in the Ada 202x language standard" (Ada 2022).
- It "is the standardization of the older GNAT_Extended_Ravenscar profile. The latter profile name remains in GNAT as an alias to the Jorvik profile for compatibility with existing applications."

**What the video says:**
- "Jorvik began life inside one compiler. GNAT, the Ada compiler from the GCC family, shipped a looser Ravenscar under the name GNAT extended Ravenscar."
- "Ada twenty twenty-two made it standard and gave it a proper name: Jorvik."
- "The old name still works in GNAT. It's an alias, so programs written for the extended profile build unchanged. Same profile, two names."

*Animation, slide 2-2 · the reflection.*
- The ship sits still. A name board on its bow reads `Jorvik` in sand, with a small gold chip above it, *Ada 2022*.
- On "inside one compiler", the water under the ship smooths and the reflection appears: the whole ship, upside down in the water (`mirror`, reflected about the waterline with a soft fall-off). In the reflection, the bow board reads `GNAT_Extended_Ravenscar`, as if the water remembered an older name.
- On "made it standard", the reflected board's text dims while the real `Jorvik` board brightens.
- On "the old name still works", a thin dashed line joins the two boards, tagged *alias*; a small `pragma Profile (GNAT_Extended_Ravenscar);` line types beside the reflection and a green ✓ ticks it, *still accepted*. The reflection holds.

**Terms introduced:** policy, restriction, alias.

---

## 3. Four kinds of program, two kept *[4.1, p. 1; 4.2, pp. 1–2]*

**From the source:**
- Ravenscar is meant for four domains: hard real-time applications requiring predictability; safety-critical applications requiring formal certification; high-integrity applications requiring formal verification; embedded applications requiring small memory footprint and low execution overhead.
- Jorvik "relaxes certain Ravenscar profile restrictions in order to increase expressive power for applications in the hard real-time and embedded system domains". Those "typically do not require the formal certification and verification analyses imposed by the other Ravenscar domains".
- So Jorvik allows a run-time library that is "somewhat more complex" but "remains small and efficient". "For those applications requiring the most rigorous forms of analysis, i.e., those required for certification, the Ravenscar profile remains the best choice."
- GNAT provides several run-time libraries with the Jorvik tasking subset, differing in how much of the rest of the language they support. Anything the source doesn't name as removed or changed is the same as in Ravenscar.

**What the video says:**
- "Ravenscar serves four kinds of program. Hard real-time, where every deadline matters. Safety-critical, where the program must be certified. High-integrity, where it's formally verified. And small embedded systems, where memory and time are tight."
- "The rules that certification and formal verification need are the strictest of all. A hard real-time controller on a small board often doesn't go through either, and yet it pays for those rules in what it can say."
- "Jorvik is for those two: real-time and embedded. It lifts the rules they don't need. The price is a run-time that's a little bigger and a little more complex, but still small, still fast, and still analysable."
- "If your program has to be certified, Ravenscar is still the right choice. Jorvik doesn't replace it. It sits beside it."
- "GNAT ships Jorvik in several run-time libraries, which differ in how much of the rest of Ada they include. And anything not lifted stays exactly as Ravenscar has it."

*Animation, slide 3-1 · four beacons on the shore.*
- The ship sails left, out of frame, and a shoreline slides in along the bottom with four beacon posts, each a slate post with an unlit brazier and a label: *hard real-time*, *safety-critical: certified*, *high-integrity: verified*, *small embedded*. On each "where…" clause its beacon lights, in turn (warm sand flame, plain fill and flicker, no effect).
- On "the strictest of all", the two middle beacons (*certified*, *verified*) get a heavy slate-blue rope coil drawn round their posts, labelled *strictest rules*.
- On "Jorvik is for those two", the ship sails back in from the right and stops off the first and fourth beacons; dashed sand lines run from its bow to each. The two middle beacons stay lit but dim a little: not abandoned, just not this ship's port.
- On "the price", two crates sit on the quay, labelled *run-time: Ravenscar* and *run-time: Jorvik*; the Jorvik crate is drawn one notch taller, and a green tag hangs from it: *still small, still analysable*.
- On "Ravenscar is still the right choice", a second, fully reefed ship (slate sail) moors by the two middle beacons. The two ships sit side by side for a beat.
- On "several run-time libraries", three small crates of different heights stack beside the Jorvik crate, each with the same sand stripe: *same tasking rules, more or less of the rest of Ada*.

**Terms introduced:** hard real-time, certification, run-time library.

---

## 4. More than one entry *[4.2.1, p. 2]*

**From the source:**
- Jorvik doesn't specify `Max_Protected_Entries`, so a protected object may have several entries.
- This also lets an entry family have more than one member.

**What the video says:**
- "First rule lifted: one entry per protected object."
- "Under Ravenscar, a protected object may have one entry, one operation that can make a caller wait. Think of a mailbox shared by two tasks. Get can wait until there's mail. But Put can't also wait for space: it has to be a plain procedure that, when the box is full, drops the letter or overwrites one."
- "Under Jorvik, both can be entries. Put waits while the box is full; Get waits while it's empty. Each has its own barrier."
- "That also means an entry family, one entry declared once for a range of indexes, can have more than one member."

*Animation, slide 4-1 · the store with two jetties.*
- The ship's first reef tie, `Max_Protected_Entries => 1`, unties: the rope slackens and falls away, its tag drifts down and fades, and one band of sand sail drops open. (This is the recurring tie motion; it isn't described again.)
- The view pans down to the quay. A small harbour store (teal walls, a slate roof, a gold height mark for its priority) stands on the quay with a single jetty sticking out into the water, labelled `Get`. At the jetty's mouth is a boom, a floating log on a pivot, lowered (closed).
- On "Put can't also wait", a second, stubby ramp appears on the other side labelled `Put` with no jetty: a blue boat arrives with a letter, the store is shown full (eight slots, all filled), and the letter drops into the water with a small splash (plain), captioned *dropped*.
- On "under Jorvik", the ramp extends into a full second jetty with its own boom. The code panel slides in on the left, *a protected type with two entries* (*for example*):
  ```ada
  protected type Mailbox
    with Priority => 10
  is
     entry Put (Item : in  Integer);
     entry Get (Item : out Integer);
  private
     Box   : Integer_Array (1 .. 8);
     Count : Natural := 0;
  end Mailbox;

  protected body Mailbox is
     entry Put (Item : in Integer)
       when Count < 8 is ...
     entry Get (Item : out Integer)
       when Count > 0 is ...
  end Mailbox;
  ```
- On "Put waits while the box is full", the boat at the `Put` jetty waits behind a lowered boom; on "Get" a second boat empties a slot, the `Put` boom lifts, and the waiting boat ties up.
- On "an entry family", a small side card: `entry Wait (Channel);` with `type Channel is (Left, Right);` (*for example*), and two tiny jetties labelled `Wait (Left)`, `Wait (Right)` pop out from one dock.

**Terms introduced:** entry, barrier, entry family.

---

## 5. More than one waiter *[4.2.2, p. 2]*

**From the source:**
- Jorvik doesn't specify `Max_Entry_Queue_Length`, so many callers can be queued on one protected entry, not just one at a time.
- Task entries remain disallowed.

**From the standard [RM D.4]:** under the default queuing policy, callers are served first in, first out.

**What the video says:**
- "Second rule lifted: one waiting caller per entry."
- "In Ravenscar, if a task is already waiting on an entry and a second one calls it, that's an error. So every entry has to belong, in practice, to a single task."
- "In Jorvik, the callers queue up. Five tasks can all wait for the mailbox to have mail, and they're served in the order they arrived."
- "One thing doesn't change. Tasks still can't have entries of their own: no rendezvous. All waiting happens at protected objects."

*Animation, slide 5-1 · the long jetty.*
- The second reef tie, `Max_Entry_Queue_Length => 1`, unties, and another band of sail drops.
- Back on the quay, the `Get` jetty is short, with a single mooring post. A blue boat is tied there. On "a second one calls it", another blue boat approaches, finds no post, and a rose ✗ flares over it, *error: a second caller*.
- On "the callers queue up", the jetty extends outward plank by plank to five mooring posts. Five blue boats glide in and tie up in a line, each with a small number on its bow, 1 to 5, in arrival order. On "in the order they arrived", the boom lifts, boat 1 takes a parcel and leaves, and the rest move up one post.
- On "tasks still can't have entries", one of the blue boats grows a tiny jetty of its own; it's struck through in rose and fades, captioned *task entries: still not allowed*.


**Slide 5-2: capping a queue** *[4.2.2, p. 2; RM D.4]*

**From the source:**
- Any protected entry can be given a maximum number of queued callers. The maximum is checked at run time if specified, and "can be used to compute a less pessimistic WCET off-line". Specifying it is optional.
- It is set with an aspect (or pragma), with a static positive integer value. Example:
  ```ada
  protected type P is
     entry A (Item : Integer)
        with Max_Queue_Length => 2;
     entry B (Item : Integer);
     pragma Max_Queue_Length (X);
  private
     ...
  end P;
  ```

**From the standard [RM D.4]:** the aspect is `Max_Entry_Queue_Length`, a static value; if a call would make the queue longer than it, `Program_Error` is raised at the point of the call.

**What the video says:**
- "An unbounded queue is hard to analyse. If any number of tasks might be ahead of you, how long might you wait? A timing tool has to assume the worst."
- "So Jorvik lets you say how long each queue may get, with the aspect max entry queue length. It's optional, it's checked at run time, and it lets the worst-case execution time be worked out much less pessimistically."
- "The value is a static number, written next to the entry."
- Pause card: *An entry allows at most two queued callers. Two are waiting, and a third task calls it. What happens?*
- After the countdown: "The third call doesn't wait. It raises program error, right at the call. The cap isn't a hint: it's enforced."

*Animation, slide 5-2 · the bar comes into focus.*
- The code panel, *capping each entry's queue* (*corrected*: the standard's aspect name and literal values):
  ```ada
  protected type P is
     entry A (Item : Integer)
        with Max_Entry_Queue_Length => 2;
     entry B (Item : Integer)
        with Max_Entry_Queue_Length => 4;
  private
     ...
  end P;
  ```
  On "the aspect", both `Max_Entry_Queue_Length` lines light gold, and two small rose-struck ghosts of the source's spellings fade beside them: `Max_Queue_Length`, `pragma … (X)`.
- On "has to assume the worst", a horizontal worst-case bar draws under the jetty, labelled *WCET, for example*. It is long and washed out: its far end fades into a grey haze with no clear edge.
- On "much less pessimistically", the jetty's posts are cut back to two, and the bar's tones snap into a tight range (`levels`: the input black and white points close in, so the haze crushes to solid and the bar's end becomes a sharp edge). The bar is now short and crisp, captioned *bounded: two ahead of you at most*.
- Pause: the jetty with two boats tied, a third approaching; the countdown ring at top right; nothing moves.
- On "raises program error", the third boat stops at the jetty's end and a rose `Program_Error` tag drops onto its bow, *at the call*.

**Terms introduced:** queue length, worst-case execution time, `Program_Error`.

---

## 6. Barriers: pure, not just simple *[4.2.3, p. 3; RM D.7]*

**From the source:**
- Jorvik doesn't specify `Simple_Barriers`. Instead the restriction `Pure_Barriers` is applied, so barriers may be more complex Boolean expressions than a single Boolean variable.
- They may contain: references to components and discriminants of the protected object; numeric, enumeration and character literals; named numbers; predefined relational and logical operators (`and`, `or`, `xor`, `not`); short-circuit forms (`and then`, `or else`); membership tests; conditional expressions; the `Count` attribute. Several have restrictions; see the standard.
- `'Count` is allowed in the barriers of protected entries and families, "not just within entry bodies as in Ravenscar".

**From the standard [RM D.7]:** a pure barrier may name only *scalar* components of the immediately enclosing protected object, statically; `'Count` only of an entry of that same object; no function calls except the predefined operators.

**What the video says:**
- "Third: barriers."
- "Under Ravenscar, a barrier must be simple: one Boolean component of the object, or a constant. If you wanted *count greater than zero*, you kept a separate Boolean up to date by hand."
- "Jorvik replaces that rule with a new one, pure barriers. A barrier may now be a real Boolean expression: the object's own simple values, its discriminants, literals and named numbers, comparisons, and, or, not, the short-circuit forms, membership tests, if-expressions, and the count of callers waiting on the object's own entries."
- "So *count greater than zero* is a legal barrier. And so is: serve routine requests only while no urgent one is waiting."

*Animation, slide 6-1 · the carved lashing.*
- The third reef tie, `Simple_Barriers`, unties and its band of sail drops. Then, in the gap, a new lashing is tied in copper, the first rope that goes *on* rather than off. Its tag is blank wood.
- On "pure barriers", the words `Pure_Barriers` are carved into the tag (`emboss`, the letters raised from the wood with a low raking light), the only rule Jorvik adds.
- The view drops to the jetty's boom. A Ravenscar-style lever beside it is wired to a single Boolean lamp, `Not_Empty`, captioned *one Boolean, kept by hand*; a small hand icon flips the lamp on each change (plain).
- On "a real Boolean expression", the lever's wire is replaced by a small wooden panel of carved tiles, which set in rows as each is named: *own scalar data*, *discriminants*, *literals, named numbers*, *= /= < <= > >=*, *and or xor not*, *and then, or else*, *in*, *if … then … else*, *'Count*. Each tile is a copper outline; the panel is titled *what a barrier may contain*.
- On "count greater than zero", the panel's tiles combine into `when Count > 0` above the boom, and the boom lifts when the store's count goes from 0 to 1.
- On "serve routine requests", a side card (*for example*):
  ```ada
  entry Get_Routine (R : out Request)
    when Stored > 0
         and Get_Urgent'Count = 0 is ...
  ```
  `Stored` is the store's own count of requests (*for example*). Two jetties: `Get_Urgent` with one boat waiting, `Get_Routine` with three. The routine boom stays down until the urgent boat leaves; then it lifts.


**Slide 6-2: why pure** *[4.2.3, p. 3]*

**From the source:**
- Barrier expressions stay limited "so that side effects, exceptions, and recursion are impossible".
- No side effects matters because "the language does not specify the number of times a given barrier is evaluated".
- Allowing exceptions "would complicate the implementation, whereas the goal is an efficient and predictable run-time library implementation that minimizes barrier evaluation cost".

**What the video says:**
- "Why not let a barrier call any function?"
- "Because the language doesn't say how often a barrier is evaluated. It could be once, or every time any protected action on the object ends. If evaluating a barrier changed something, the program's behaviour would depend on a count nobody can predict."
- "And no exceptions, and no recursion: a barrier must always be cheap, always finish, and always give an answer. That's what keeps the run-time small and its timing predictable."
- Pause card: *Which of these barriers are allowed under Jorvik?* (a) `when Count > 0 and then not Closed` (b) `when Is_Empty (Box) = False` (c) `when Count in 1 .. 8`.
- After the countdown: "A and C are allowed: own simple values, a short-circuit form, a membership test against a static range. B calls a function, and only the predefined operators are allowed. Write it as count greater than zero instead."

*Animation, slide 6-2 · the stained harbour log.*
- A harbour log book lies open on the quay beside the boom: a clean ruled page.
- On "any function", the boom's barrier text becomes `when Next_Ready` (*for example*), with a callout: *a function that also writes to the log*.
- On "how often a barrier is evaluated", protected actions on the store run in a quick, irregular rhythm (small teal flashes at the store's door); after each, the barrier is re-checked, and each check flicks a spatter of rose specks across the log page (`speckle`, a fresh scatter per evaluation, seeded by the evaluation number). The specks pile up unevenly: the page after five checks, after eleven, after two, side by side, captioned *the same program, three different logs*.
- On "no exceptions, and no recursion", the specks fade, the page is clean again, and three green tags hang from the boom: *no side effects*, *no exceptions*, *no recursion*.
- Pause: the three barriers on cards (a), (b), (c) under the boom; the countdown ring at top right; nothing moves.
- Answer: (a) and (c) get green ✓; (b) gets a rose ✗ with its function call underlined, and a ghost line beneath, `when Count > 0`.

**Terms introduced:** pure barrier, side effect, `'Count`.

---

## 7. Relative delays are back *[4.2.4, p. 3]*

**From the source:**
- Jorvik doesn't specify `No_Relative_Delay`, so both relative (`delay`) and absolute (`delay until`) delay statements are allowed.
- Relative delays "are not appropriate for expressing cyclic behavior", but sometimes have exactly the required meaning. Example: a relay must not be actuated more than N times per second; a relative delay after each actuation implements that directly.

**What the video says:**
- "Fourth: relative delays."
- "Ravenscar allows only delay until: wait until this exact moment. That's what a periodic task needs. Compute the next release time, wait until then, add the period, repeat. The cycle never drifts."
- "A relative delay, delay this long from now, would drift: each round adds whatever time the work took, and any time the task was preempted. That's why Ravenscar bans it."
- "But some rules really are relative. Take a relay that must never switch more than five times a second. *At least a fifth of a second after the last switch* is exactly a relative delay. Jorvik allows it."

*Animation, slide 7-1 · two rows of ticks.*
- The fourth reef tie, `No_Relative_Delay`, unties and its band of sail drops.
- A slate time ruler, 0 to 2 seconds, draws across the frame. Above it, the periodic row: a blue task card `delay until Next; Next := Next + Period;` (*for example*), and its release marks fall on the ruler exactly every 0.5 s, each one landing on a faint gridline.
- On "would drift", a second row below: `loop Work; delay 0.5; end loop;` (*for example*). Its marks land a little late each round: a short orange bar of work time, sometimes a slate bar of preemption, then the 0.5 s; by 2 s its fourth mark is visibly off its gridline, and a rose bracket labels the gap, *drift*.
- On "a relay", the rows clear and a relay draws in: a coil, an armature and a contact, in slate and copper. A code card (*for example*):
  ```ada
  Max_Per_Second : constant := 5;
  ...
  loop
     Commands.Get (C);      --  wait for a command
     Actuate (C);
     delay 1.0 / Max_Per_Second;
  end loop;
  ```
- Commands arrive as blue dots, sometimes in a burst. On each actuation the armature snaps shut with a click mark, then a copper cool-down bar fills for 0.2 s; dots that arrive during it wait. On the ruler, the click marks are never closer than 0.2 s, and a green caption sets: *at most five a second*.

**Terms introduced:** relative delay, absolute delay, drift.

---

## 8. Rules that were never about tasking *[4.2.5, p. 4]*

**From the source:**
- Some Ravenscar restrictions are not about tasking and can be relaxed "without affecting timing analysis and space/speed performance".
- Jorvik doesn't specify `No_Implicit_Heap_Allocations`. That restriction is in Ravenscar "for the sake of the other domains". Users can still specify it themselves.
- GNAT's Jorvik replaces it with `No_Implicit_Task_Allocations` and `No_Implicit_Protected_Object_Allocations`.

**What the video says:**
- "The last two lifted rules have nothing to do with tasks."
- "Ravenscar forbids implicit heap allocation: anything the compiler would put on the heap without a visible new. That serves certification and verification, which want every byte accounted for. Real-time and embedded code doesn't always need it, so Jorvik lifts it."
- "GNAT keeps two narrower rules in its place: tasks and protected objects themselves must never be allocated implicitly. The concurrent structure of the program stays fixed and visible."
- "And if your project still wants the old rule, you can add it back yourself, with one pragma Restrictions."

*Animation, slide 8-1 · the sealed crates.*
- The fifth reef tie, `No_Implicit_Heap_Allocations`, unties and its band of sail drops.
- The ship's hold opens in cutaway: a deck of numbered cargo slots, all marked on a manifest pinned to the mast, *every byte accounted for*.
- On "without a visible new", a few unmarked sand crates slide into empty slots from below, with no manifest line: *implicit allocation*. Under Ravenscar (a slate label), they're refused and slide back out; on "Jorvik lifts it", they stay.
- On "two narrower rules", two crates on the deck are strapped down in copper: one stencilled *task*, one *protected object*. Their tags read `No_Implicit_Task_Allocations` and `No_Implicit_Protected_Object_Allocations`, with a small chip, *GNAT's Jorvik*.
- On "add it back yourself", a hand re-ties a slate rope round the hold's hatch, and a line types below: `pragma Restrictions (No_Implicit_Heap_Allocations);` with a green ✓.


**Slide 8-2: the calendar** *[4.2.5.2, p. 4]*

**From the source:**
- Jorvik removes the restriction against using `Ada.Calendar`.
- Ravenscar has it because `Ada.Real_Time` has more appropriate semantics for real-time and embedded applications. But not every use of `Ada.Calendar` is unreasonable: for example, time-stamping log messages.

**What the video says:**
- "And Ada dot calendar."
- "For timing, Ada dot real time is the right clock: it's monotonic, it never jumps, and it's what delay until uses. That's why Ravenscar shuts the calendar out completely."
- "But the calendar is the clock people read: the date and the time of day. Stamping a log line with when it happened is a perfectly reasonable thing to do. Jorvik allows it."
- "Real time still runs the schedule. The calendar only tells people what time it was."

*Animation, slide 8-2 · from steel to daylight.*
- The sixth reef tie, `No_Dependence => Ada.Calendar`, unties and its band of sail drops: six bands now open.
- A ship's log on a desk under cold light: a slate clock face labelled `Ada.Real_Time`, its hand sweeping smoothly, tick marks evenly spaced, *monotonic, never jumps*. The whole scene has a cool, blue-steel cast.
- On "the clock people read", a second clock face (sand, with a date window) appears beside it, labelled `Ada.Calendar`. The scene's light warms from steel to daylight (`whiteBalance`, temperature sliding from cold to warm), as if a porthole had opened.
- On "stamping a log line", three log lines type into the book, each prefixed with a date and time from the calendar clock: *for example* `2026-12-15 09:41:07  relay: 4 actuations`.
- On "real time still runs the schedule", a thin slate line runs from the `Ada.Real_Time` face down to a `delay until` card; a thin sand line runs from the calendar face only to the log. The two lines never cross.

**Terms introduced:** monotonic clock, `Ada.Calendar`, `Ada.Real_Time`.

---

## 9. What stays, and which to pick *[4.2, p. 2; RM D.13]*

**From the source:**
- Anything not specified as removed or altered from the Ravenscar profile is unchanged in Jorvik.
- For applications needing the most rigorous analysis, those required for certification, Ravenscar remains the best choice.

**From the standard [RM D.13]:** Jorvik keeps the three policies and every other Ravenscar restriction, including no task entries, no `select`, no `requeue`, no `abort`, no task hierarchy, no task allocators, no dynamic priorities, no local protected objects, no task termination handlers. It also lifts the ban on `Ada.Synchronous_Barriers`. Any unit that meets Ravenscar also meets Jorvik.

**What the video says:**
- "So much for what's gone. Look at what's still tied."
- "The same three policies: fixed priorities, ceiling locking, blocking detected. Tasks are still all declared up front, never created on the fly, never aborted. No select, no requeue, no task entries. Protected objects still live at library level. The shape of the program is still fixed when it starts, and that's what keeps it analysable."
- "The Ada standard's list also lifts one more ban, on synchronous barriers, the package that releases a group of tasks together."
- Pause card: *A working Ravenscar program is rebuilt with the Jorvik profile. Must any of its code change?*
- After the countdown: "No. Jorvik only lifts rules, and the one it adds, pure barriers, accepts every simple barrier. So every Ravenscar program is already a Jorvik program. Going back the other way is where you'd have to look."
- "Which to pick? If the program must be certified or formally verified, Ravenscar. If it's real-time or embedded and doesn't, Jorvik gives you more to work with for very little."

*Animation, slide 9-1 · what's still tied.*
- The ship fills the frame, six bands of sand sail open. On "what's still tied", the camera eases up to the two ties that remain, `No_Select_Statements` and `No_Requeue_Statements`, and the dim *and more* stack from 2-1 slides back in beside them, now reading in full in slate-blue: `Max_Task_Entries => 0`, `No_Abort_Statements`, `No_Task_Hierarchy`, `No_Task_Allocators`, `No_Dynamic_Priorities`, `No_Local_Protected_Objects`, `No_Task_Termination`, and more. Each name gets a small tied-rope icon.
- On "the same three policies", the three gold rigging lines pulse once.
- On "also lifts one more ban", a single sand tag slips off a small rope in the stack: `No_Dependence => Ada.Synchronous_Barriers`, chip *also lifted*.
- Pause: two code cards side by side, `pragma Profile (Ravenscar);` crossed out to `pragma Profile (Jorvik);` above an unchanged program body; the countdown ring at top right; nothing moves.
- Answer: a green ✓ and an arrow from a small slate circle (*Ravenscar programs*) into a larger sand circle around it (*Jorvik programs*). A thin rose arrow pointing back out of the big circle, *the other way: check each lifted rule*.
- On "which to pick", a two-row card: *must be certified or verified* ⇒ *Ravenscar*; *real-time or embedded, neither* ⇒ *Jorvik*.

**Terms introduced:** superset, `Ada.Synchronous_Barriers`.

---

## 10. Outro *[recap]*

**What the video says:**
- Recap card:
  - **entries:** more than one per protected object, and entry families with many members;
  - **queues:** many callers per entry, in order, each queue optionally capped (and enforced);
  - **barriers:** pure: real Boolean expressions over the object's own data and counts, with no calls, side effects or exceptions;
  - **delays:** relative delays allowed, for rules that are really relative; delay until for cycles;
  - **non-tasking:** implicit heap use and the calendar allowed; tasks and protected objects still never allocated implicitly (GNAT);
  - **kept:** the three policies and every other Ravenscar rule. Every Ravenscar program is a Jorvik program.
- "Same ship, same clock, fewer rules. Jorvik lets out the reefs that only certification needed. When a storm of certification is coming, tie them back in: that's Ravenscar."
- Title card.

*Animation, slide 10-1 · two ships.*
- The recap rows fill in on the left, one per beat, each with a small sand rope-end icon (copper for barriers).
- On the right, the two ships sail side by side: Ravenscar's sail reefed tight (slate ties), Jorvik's with six bands open and the copper lashing. Both share the same gold rigging. The water under them is calm, and their wakes run parallel.
- On "tie them back in", the Jorvik ship's ties flicker as if they could be re-tied, and stay open.
- The title card fades in over the two ships.

---

## Corrections and additions

1. `Max_Queue_Length` ⇒ the standard's `Max_Entry_Queue_Length` (5-2, *corrected*).
2. The undefined `pragma Max_Queue_Length (X)` replaced by the aspect with literal values (5-2, *corrected*).
3. What happens when a queue cap is exceeded: `Program_Error` at the call [RM D.4] (5-2, pause beat 1).
4. "Ada 202x" ⇒ Ada 2022.
5. `No_Implicit_Task_Allocations` and `No_Implicit_Protected_Object_Allocations` are attributed to GNAT's Jorvik, not the standard's (8-1).
6. Pure barriers name only scalar components of the object, statically (6-1, "simple values").
7. *(Addition.)* The standard's Jorvik also lifts the ban on `Ada.Synchronous_Barriers` (9-1).
8. *(Additions.)* Ravenscar as a list of policies and restrictions (2-1); every Ravenscar unit is a Jorvik unit (9-1, pause beat 3); what Jorvik keeps (9-1); FIFO order of queued callers (5-1); why a relative delay drifts in a cycle (7-1).

## Open decisions

- **The title.** Alternatives: *Some Reefs Let Out*, *Room in the Queue*, *Ravenscar, Loosened*.
- **GNAT's spelling.** Does GNAT still accept `Max_Queue_Length` as its own pragma and aspect? It isn't checked here (no GNAT documentation for it on this machine). If it does, 5-2 could add a small line, *GNAT also accepts `Max_Queue_Length`*; if not, the struck-through ghost is enough.
- **The place names.** 1-1 says Ravenscar is "a village on the coast" and Jorvik "the old Viking name for York". Both are general knowledge, not from the source. The outline doesn't say *why* the profiles were named after them; keep it that way, or add "Ravenscar, where the first profile was agreed" (true of the 1997 workshop, also not from the source)?
- **The map** in 1-1 is a simplified *for example* coast and river, not a real map. A real outline of the Yorkshire coast would need checking; the stylised version avoids that.
- **Entry families** get one side card (4-1). They could be cut to save about 10 s.
- **`Ada.Synchronous_Barriers`** (9-1) comes from the standard, not the source. Keep the one line, or leave it out to stay closer to the source?
- **The pause 2 option (b)** says "only the predefined operators are allowed". Strictly, the rule allows calls to predefined relational and logical operators only; a call to a user-defined `"="` would also be refused. The narration's wording is accurate as it stands.
