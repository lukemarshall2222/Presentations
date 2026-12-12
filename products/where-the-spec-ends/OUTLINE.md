# Where the Spec Ends
### How to specify what an autonomous system must do, without designing how it does it
*An explainer for Chapter 4, "Specification of Autonomous Behavior", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026). The chapter is by S. Redfield and J. Lennon (U.S. Naval Research Laboratory), book pp. 81–119 (PDF pp. 101–140, `material/verif-auto-sys.pdf`). Facts, figures and corrections are the old outline's, with page references re-checked against the PDF text (Appendix A).*

A rendered video (Remotion, 1920×1080) of 30 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 30 files `F01.mp3` … `F30.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no chapter number and nothing that says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the authors", "the editors", "this section", "Section 4.x", "Figure 4.x" or "Eq. 4.x"; tags like *[§4.3.4; PDF pp. 114–116]* are production notes only. The recorded voice refers only to "this video" (F02), never outside it (Appendix D).
- **The source's own voice.** The source writes as "we"; the video doesn't adopt it. The screen says "one approach", "this approach" or states the idea. The source's editorial note (its map to numbered challenges elsewhere) is dropped. Future work is said once, plainly, as "still an open problem" (F12), with no promise of a sequel.
- **No people.** The recorded voice names none. "Braitenberg" (F21) is the name of the vehicle, a technical term; IEEE (F13) is an organisation; "the user", "systems engineers", "experts" and "whoever writes the specification" are roles. Nothing drawn is a figure: the robots are a rover, a gripper, a spacecraft arm and a small vehicle, all flat slate sketches.
- **Forward references are dropped** on screen. The recorded voice makes none outside the video.
- **Facts exactly as the old outline has them,** with its corrections applied (Appendix A): the "which can stand in" typo in the source is read for its meaning (F19); "turns toward the light" is the known behavior of the crossed vehicle (F21); adequacy is "still open" (F12). The pause-1 statements are constructed for the video from the source's own examples. Anything drawn that is not a real record is labelled: the rover, drywall and raindrops, the doorways, the floors, the gripper and cup, the spacecraft arm, the vehicle, the protractor, the dividers, the atlas and every other map-room prop (*illustration*), the formal-model lines and the sketch map of states (*sketch*), and the action chips, instruction strip and grasp names (*for example*).
- **The voiceover is fixed.** Same 30 frames, same order, same words, same durations, same cue times, same three pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (8.16 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "raindrops," (15.16 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.4, F06; S4.3, F16; S5.4, F23), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what counts as an obstacle, why a table of situations can't be finished, where a formal model turns into a design, what a task and a behavior share, where a description stops on purpose, what a success tag costs in testing, which spec can stand in for which, what a table's rows and columns record, where a table has a gap, where the specification ends. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-4's answer and S6-2 use the line; S2-2 recalls S2-1's model sheet; S5-5 and S6-3 recall S4-4's spacecraft arm; S6-3 recalls S4-5's evidence trays; S7-1 recalls S3-1, S4-1 and S5-4; S7-2 recalls S6-2's rover mark).
  - The metaphor world of this video is **a cartographer's map room**: a requirement is a legend entry that says what a symbol means (S0-1); level of detail is a map's scale (S0-2); what the spec can state is a map frame whose margins are surveyed and whose interior is not (S1-2); deliberate openness is the unsurveyed edge of the map (S1-3, S7-1, S7-2); a model's reach is its neatline (S2-2); approaches pile tracing overlays onto one base sheet (S2-3); distance is measured with dividers (S3-3); the two standards are two sheets mounted on one cloth backing (S3-4); the Capability Representation is a map legend (recurring 3); stopping a description is driving a surveyor's stake (S4-2); comparing specifications is registering one sheet over another (S4-6); the table is a new sheet in the atlas (S5-1); a chain of behaviors is a survey traverse (S5-5); a lower-level table is an inset map (S5-6); the boundary is lettered like an old map, *here be specification* (S6-2); the gains are survey notes pinned in a margin (S6-3); the title sits in a cartouche (S7-2). Plain diagram motion (trees, tables, chains, state sketches) needs no metaphor. Nothing is borrowed from the other worlds of this book's videos (a submersible dive, a fire station's drill yard, a wind tunnel) or from earlier series (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail, camp, market stall, piano tuner, classroom, canal locks, moving house, bike-share, film cutting room, architect's office, driving school, lost-property office, coin sorting, restaurant, greenhouse, ship at sea, building site, tailoring, orrery, watchmaker's cutaway).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, rows of status chips or line-to-curve morph; and nothing from *No Better Than Its Parts*, the video on the next chapter of the same book: no capability card with input and output tabs, no interval bar on a number line, no cloud of candidate systems, no cart driving in a curve toward a lamp (S5-2 shows the Braitenberg vehicle through its table and a compass heading instead). Pass or fail is the main idea of no slide; the green rings of S4-6 and S6-1 mark matches, not verdicts.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `linearGradientTint` (S1-3): the room the robot decides in, tinted from violet where the specification draws its limits to amber across the open space toward the map's unsurveyed edge: defined, not decided;
    - `lensBlur` (S2-1): the line between specification and design thrown out of focus once a formal model starts saying how: "it blurs the line";
    - `flannel` (S3-4): the cloth backing that the task sheet and the behavior sheet are mounted on together: the shared core;
    - `pageTurn` (S5-1): the atlas page turning from the specification's legend to a new sheet for the design's own record, the Capability Analysis Table;
    - `irisWipe` (S5-6): an inset map opened from one cell: the table inside the table;
    - `glow` (S6-2): the line lit along its whole length where the specification stops: from here on, the robot decides.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½ (so *+1/2 in*, S1-4). Capability formulas use `−` and `×` as the source does, with plain-text subscripts (`T_L`, `t_x`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:04.4 of recorded speech (1204.4 s over 30 frames, including the three 4 s pauses), about **20:24** with ~0.65 s per scene for tails and gaps. 8 sections, 30 slides. |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what requirements, testing and a robot behavior are. No formal-methods or robotics background is needed. |
| **Thesis** | You cannot verify a system without a specification of what it should do, and autonomous systems make that specification unusually hard to write: their whole point is that nobody can say in advance which action is right in which situation, so specification writers keep sliding into designing the behavior themselves. One approach draws the line explicitly. (1) The **task/behavior duality**: a task (a desired capability) and a behavior (a provided capability) need exactly the same information to specify, so describe both in one language. (2) The **Capability Representation**: four facets (Context, Action, Platform, Environment), where stopping a facet early marks **abstraction** (every option must work) or **uncertainty** (any option is allowed: the autonomy decides), and a **success tag** says how much testing it takes. (3) **Capability Analysis Tables**: a readable grid of inputs, outputs, conditions and states that records the design, exposes gaps (a missing failure row, a missing exit), nests into a hierarchy, and lets equal capabilities be verified once. If it's in the representation, it's specification; if the representation fills the table's cells, it has become design. |
| **One-line answer** | Say what the autonomy must achieve, where it must work and how it will be judged, and stop exactly where the robot is supposed to decide; everything past that line is design, and a table makes the line, and the gaps in the design, visible. |

**Terminology on screen (all already in the recorded voiceover; each is named once, when it first appears):**
- **Specification**: the required properties and abilities of a system: what it must do, not how. (Not the narrow sense of a formal spec in a mathematical language.)
- **Verify**: compare the design, or the system, with the specification.
- **Autonomous**: chooses its actions at run time from what it senses, rather than from commands.
- **Capability**: "the power or ability to do something". A **provided capability** is the power (a behavior); a **desired capability** is the something (a task).
- **Task/behavior duality**: every capability is both a task and the behavior that does it; change either and you have a new capability.
- **Capability Representation**: four facets: **T · Context**, **A · Action**, **P · Platform**, **E · Environment**.
- **Abstraction**: a region where *all* options must be supported. **Uncertainty**: a region where *any* option is allowed; in the Action facet it marks where the autonomy decides. Written `(:)` in a formula when a facet is left open.
- **S-tag** (on screen only; the voice says "success tag"): how success is judged: `any` (one working case is enough), `accuracy` (hit a specific target within a tolerance), `range` (respond correctly across every input), `all` (work everywhere in the range).
- **Capability Analysis Table**: rows are outputs, columns are inputs (with an *a priori* column for fixed parameters); each intersection holds a **Cond** cell and a **Beh** cell; conditions are **T** (trigger), **P** (precondition), **O** (ongoing). **Old State / New State** columns track who may follow whom.
- **Correct** and **adequate**: the two questions verification asks.

### Notation on screen
- **Capability formulas in JetBrains Mono, simplified from the source's** and never longer than one line per facet: e.g. `E: temperature (T_L < temperature < T_H)` with a teal chip `S-tag = all`; `(:)` for a facet left open.
- **Tables are drawn small:** at most 4 rows and 5 input columns visible at once, never the source's full grids. Cells hold the source's own markers (`O: avail.`, `T: B5 success`) or short behavior names in mono (`move-arm-motor`, `B_R`).
- **Standards and method names appear on screen only,** as name chips: IEEE P1872.1, IEEE P1872.2, Event-B, FORMS, temporal logic, KnowLang, Remote Agent, SMT solvers. No claims beyond the source's.
- **Never more than ~4 lines of prose** on screen at once. Lists build one item at a time, as they are named.

### Visual language
- **The series palette** of *No Better Than Its Parts* (`products/no-better-than-its-parts/video/src/kit.tsx`, `C`):
  - ground #0a0f1f; panels #151c36 and #1b2444; rules and neatlines #33406b; text #f1f4ff; dim #9eabd0.
- **Each colour has one role for the whole video:**
  - **violet #b08cff:** the task, the specification, the desired capability; the Context facet (T); the left side of the line;
  - **blue #5b9dff:** the robot's behavior, the design, the provided capability; the Action facet (A); the right side of the line;
  - **slate #b3bdd8:** the Platform facet (P) and every hardware sketch (rover, gripper, arm, motors, vehicle);
  - **amber #ff9d4d:** the environment and uncertainty; the Environment facet (E); the unsurveyed stipple; the countdown ring;
  - **teal #3fd6c6:** verification and testing; S-tags; checks and check rings;
  - **gold #ffcf5c:** the capability itself (the coin), and the line between specification and design;
  - **red #ff6b7a:** gaps, missing rows, failures, the thing marked as an obstacle; always with a word or a dashed outline, never colour alone;
  - **green #5fe08a:** matches, worked answers, the closing banner.
- **Two fixed fills:** **abstraction** is a violet cross-hatch, *all must work*; **uncertainty** is an amber stipple, *any will do: the robot decides*. They never swap meaning.
- **Map-room props** (sheets, legend box, stake, dividers, protractor, atlas, cartouche) are flat: a #1b2444 sheet with a thin #33406b neatline and dim lettering, labelled *illustration* where they could be mistaken for data. Only S3-4's cloth backing has a texture, and only for its few seconds of `flannel`.
- **Type:** Figtree for words (the *here be* lettering of S6-2 in Figtree italic, letter-spaced, not a new font); JetBrains Mono for formulas, table cells and names.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The line.** A gold dashed vertical line, violet *specification* to its left, blue *design* to its right. First drawn with a "?" on it in S0-2; the pause cards of S1-4 land on either side of it; blurred in S2-1; down the atlas gutter in S5-1; drawn exactly, lettered *here be specification* / *here be design* and lit in S6-2; at the edge of the finished map in S7-1 and S7-2.
2. **The capability coin.** A gold-rimmed coin with a violet face (the task) and a blue face (the behavior), its name on the rim; it flips in CSS 3D. Minted in S3-1; re-struck in S3-2; measured in S3-3; set on the seam in S3-4; in a table cell in S5-1; two coins fused into one in S6-1; recap in S7-1.
3. **The legend.** The Capability Representation drawn as a map legend: a framed box with four swatches, **T · Context** (violet), **A · Action** (blue), **P · Platform** (slate), **E · Environment** (amber), each with one or two entry lines in mono; an entry left open is amber stipple with `(:)`; a teal S-tag chip can sit at an entry's end. Built in S4-1; used in S4-2, S4-3, S4-4, S4-5, S4-6, S5-1, S6-2, S7-1.
4. **The table.** The Capability Analysis Table, drawn plain: an output header column at the left, input columns across the top, a narrower *a priori* column, each intersection split *Cond | Beh*, and *Old State / New State* at the right; condition letters T, P, O as small chips. First (empty) in S5-1; S5-2 to S6-3 and S7-1.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s, on the three pause beats only (F06, F16, F23). Nothing else is in the top-right corner while it is up.

### Running examples (all from the source)
- **"Avoid obstacles":** if the goal is "don't damage the robot", it dodges raindrops and drives through drywall; if it is "don't damage the surroundings", it avoids the drywall and ignores the rain (S0-1).
- **The word processor:** type a k, and the document stores a k and the screen shows a k; same input, same output (S1-1). An autonomous system may need different actions in situations that look the same, or even are the same.
- **Half an inch:** a measurement changed by half an inch has predictable effects on the structure and unpredictable effects on the autonomy (S1-4).
- **grasp cup:** the task (start not touching a cup; end with the gripper holding it on every axis) and its dual behavior; narrowed to cups with handles, a different capability (S3-2, S3-3).
- **move-motor on a spacecraft arm,** in three jobs: system checkout after launch, calibration, autonomous avoidance; one core representation, three Contexts, three S-tags (S4-4 to S4-6).
- **The Braitenberg vehicle 2B:** two light sensors, two motors, wired crossed; a two-row table (S5-2).
- **A generic behavior table:** B1, B4, B5, where B5 hands back to B1 when it succeeds but nothing says what happens when it fails (S5-3, S5-4).
- **System checkout:** move-arm-motor → move-gripper-motor → pan-tilt-move → camera-data → comms-out-check → Exit, with fault-response on any failure and the Active Motor ID passed along (S5-5 to S6-1).

### Pause beats (4 s countdown ring each)
1. **S1.4 (F06), spec or design?** Four statement cards: (a) *The arm shall not damage the spacecraft.* (b) *When blocked, always turn left.* (c) *The motor shall reach the commanded angle within half a degree.* (d) *Run avoidance as the lowest layer of a subsumption architecture.* *Which say what the system must achieve, and which say how?* *(The first and third are specification: a goal, and a measurable accuracy. The second and fourth are design: they choose how the robot behaves, and how it's built.)*
2. **S4.3 (F16), delete three words.** The Environment facet reads *a flat surface, perpendicular to gravity*; as an abstraction it must work in a garage, an office and a kitchen. *Delete "perpendicular to gravity". As an abstraction, what must the robot handle now?* *(Walls, as well as floors. Any flat surface, at any angle. Three words widened the job enormously.)*
3. **S5.4 (F23), what's missing?** Three rows: at the start, B1 runs; B1 hands over to B5 when a certain variable updates; B5 hands back to B1 when B5 succeeds. *Something's missing. What?* *(A row for when B5 fails. If success has a row, failure needs one too; without it the table is incomplete, and you can see that without running anything. The same reading catches more: no exit state when the behavior must end cleanly; or a value that must stay in a range, with no row for when it leaves.)*

---

## S0. Cold open (~1.1 min) *[§4.2.1, abstract; PDF pp. 101–104]*

**S0.1: Avoid obstacles**
- A simple order for a robot: *avoid obstacles*. Simple, until you ask what counts as an obstacle.
- If the goal is to keep the robot from damaging itself, an obstacle is anything that could hurt it: it dodges raindrops and drives straight through a drywall panel.
- If the goal is to keep it from damaging its surroundings, the other way round: it steers around the drywall and ignores the rain.
- The same two words describe two opposite robots; which one you wanted has to be written down.

*Voiceover (recorded, F01, 33.04 s; cues s1 4.56 · s2 8.16 · s3 18.64 · s4 26.48):*
> Here's a simple order for a robot: avoid obstacles. {s1} Simple, until you ask what counts as an obstacle. {s2} If the real goal is to keep the robot from damaging itself, an obstacle is anything that could hurt it. So it dodges raindrops, and drives straight through a drywall panel. {s3} If the goal is to keep it from damaging its surroundings, it's the other way round: it steers around the drywall, and ignores the rain. {s4} The same two words describe two opposite robots. And which one you wanted has to be written down somewhere.

*Animation, slide S0-1 · Avoid obstacles*
- On "order" (0.88 s) a survey sheet (*illustration*) sets across the lower two-thirds of the frame: a slate rover in top view at its left, a drywall panel in the middle, a scatter of raindrops over the right half. On "avoid" (2.48 s) a violet order slip pins to the sheet's top edge: *avoid obstacles*.
- **The device: one sheet, two legends.** s1 (4.56 s): a small legend box sets in the sheet's lower-right corner with a single entry, a red hatched swatch and *obstacle = …*; on "counts" (6.44 s) the blank pulses once.
- s2 (8.16 s): on "damaging" (10.24 s) the blank fills: *anything that could hurt the robot*. On "raindrops," (15.16 s) every raindrop takes a red hatched outline; on "drives" (16.00 s) a blue dashed route draws from the rover, weaving between the drops and straight through the unmarked drywall by "panel." (17.60 s).
- s3 (18.64 s): the route wipes back to the rover; on "surroundings," (20.56 s) the legend entry rewrites, *anything the robot could damage*, and the red hatching jumps from the drops to the drywall. On "steers" (23.12 s) a new route bends round the panel, and on "ignores" (24.80 s) it runs on through the rain.
- s4 (26.48 s): on "opposite" (28.56 s) the sheet splits into two half-size copies side by side, each with its own legend and route, the one order slip spanning both. On "written" (31.68 s) both legend entries light violet and a caption sets between them: *say which one*.

**S0.2: No spec, no verification**
- On paper, three steps: specify what's required, design something that meets it, verify the design against the specification. Without a specification, nothing to verify against.
- The specification must be specific enough to check, but not so detailed that it dictates one particular design.
- For autonomous systems, that balance is the hardest part. The question of the video: where does the specification end, and the design begin? (The title, *Where the Spec Ends*.)

*Voiceover (recorded, F02, 33.36 s; cues s1 3.44 · s2 14.16 · s3 17.76 · s4 21.84):*
> On paper, engineering goes in three steps. {s1} Specify what's required, design something that meets it, then verify the design against the specification. Without a specification, there's nothing to verify against. {s2} So the specification has to be specific enough to check. {s3} But not so detailed that it dictates one particular design. {s4} For autonomous systems, striking that balance turns out to be the hardest part. So this video is about one question: where does the specification end, and the design begin?

*Animation, slide S0-2 · No spec, no verification*
- On "three" (2.20 s) three blank cards set in a row across the top. s1 (3.44 s): the first writes *specify* (violet); on "design" (5.44 s) the second, *design* (blue); on "verify" (7.36 s) the third, *verify* (teal), and on "against" (8.56 s) a teal arrow arcs back from *verify* to *specify*. On "Without" (10.40 s) the *specify* card empties to a dashed outline and the arrow, with nothing to land on, fades: *nothing to verify against*.
- **The device: a map's scale, slid from too coarse to 1:1.** s2 (14.16 s): under the cards a survey sheet of the robot's working area (*illustration*) shows only a blur of ground, with a scale bar on its edge reading *coarse*. On "specific" (15.84 s) the scale slides finer and a few checkable features come up as small teal rings (a doorway, an obstacle, a goal); on "check." (16.96 s) the caption *enough to check*.
- s3 (17.76 s): on "detailed" (18.56 s) the scale keeps sliding; detail floods the sheet until, on "dictates" (19.36 s), the bar reads *1 : 1* and the sheet turns blue, a route drawn on it turn by turn: the map has become the design. On "design." (21.00 s) the scale eases back to the middle: *enough to check, and no more*.
- s4 (21.84 s): on "balance" (24.08 s) the cards and the sheet dim. On "question:" (28.48 s) the gold dashed line (recurring 1) draws down the centre, *specification* in violet to its left, *design* in blue to its right, a gold "?" on the line. On "end," (31.04 s) the title *Where the Spec Ends* sets above it; on "begin?" (32.56 s) the "?" pulses once. Nothing moves after.

---

## S1. Why it's hard (~2.7 min) *[§4.2.3; PDF pp. 106–108]*

**S1.1: Same input, same output**
- Ordinary software: in a word processor, type a k, and the document must store a k and the screen must show a k, never an m. Same input, same output, every time; that predictability is what makes it checkable.
- An autonomous system may need different actions in situations that look the same on the surface, and sometimes in situations that really are the same.
- Unpredictable by design: that's the whole point of it, and it's the problem.

*Voiceover (recorded, F03, 34.32 s; cues s1 2.32 · s2 18.24 · s3 28.80):*
> Compare ordinary software. {s1} In a word processor, if you type a k, the document must store a k, and the screen must show a k. Never an m. Same input, same output, every time. That predictability is exactly what makes it checkable. {s2} An autonomous system is different. It may need to take different actions in situations that look the same on the surface, and sometimes even in situations that really are the same. {s3} It's unpredictable by design. That's the whole point of it, and it's the problem.

*Animation, slide S1-1 · Same input, same output*
- s1 (2.32 s): three small panels set left to right, *keyboard*, *document*, *screen* (*illustration*). On "type" (4.04 s) a `k` key presses; on "store" (6.00 s) a `k` lands in the document; on "show" (8.16 s) a `k` appears on the screen. On "Never" (9.44 s) a ghost `m` sets off along the same path and is struck out in red at the document.
- On "Same" (11.04 s) the three `k`s join with one straight teal line, *same input ⇒ same output*; on "checkable." (16.88 s) a teal check ring closes at its end.
- **The device: two identical map squares, two different routes.** s2 (18.24 s): the panels clear; two map squares (*sketch*) set side by side, the same doorway in plan view in each, the rover at each threshold. On "different" (21.52 s) a blue route draws in each square: straight through the doorway in the left one, a turn back in the right one. On "look" (23.36 s) a drawn pair of ditto marks sets between the squares, *looks the same*; on "really" (27.44 s) the right square slides onto the left and registers exactly, one doorway, both routes still showing: *is the same*.
- s3 (28.80 s): on "unpredictable" (29.20 s) the caption *unpredictable by design*; on "point" (31.84 s) *by design* lights gold. On "problem." (34.00 s) an empty teal check ring sets beside the doorway with a "?" inside: *check it against what?*

**S1.2: The lookup table you can't write**
- Try to write down in advance the right action for every situation: a lookup table.
- Temperature, visibility, an earthquake, a downpour, a bystander, battery level, tire tread, a worn or blocked sensor, and every combination: you'd never finish. And if you could, you wouldn't need autonomy.
- What you can state in advance: the inputs and outputs (what it can sense, how it can move). What you can't: which output goes with which input; that choice is handed to the system.

*Voiceover (recorded, F04, 41.04 s; cues s1 6.88 · s2 18.96 · s3 24.96 · s4 31.76):*
> Suppose you tried to write down, in advance, the right action for every situation. A lookup table. {s1} Temperature, visibility, an earthquake, a torrential downpour, a bystander. Battery level, tire tread, a worn or blocked sensor. And every combination of them. {s2} You'd never finish. And if you could, you wouldn't need autonomy at all: the table would do. {s3} What you can state in advance is the inputs and outputs: what the system can sense, and how it can move. {s4} What you can't state is which output goes with which input. That choice is handed to the system, so it's unknown to whoever writes the specification.

*Animation, slide S1-2 · The lookup table you can't write*
- On "lookup" (5.60 s) a two-column index sheet (*illustration*) sets on the left, headed *situation* and *action*.
- s1 (6.88 s): rows write in as named, each *action* cell left blank: *temperature*, on "visibility," (7.76 s) *visibility*, "earthquake," (8.88 s), "downpour," (10.32 s), "bystander." (11.36 s), "Battery" (12.56 s), "tire" (13.68 s), "sensor." (15.84 s). On "combination" (17.44 s) the rows split into pairs and triples and the sheet starts scrolling faster than they can be written, running off the bottom of the frame.
- s2 (18.96 s): on "finish." (19.52 s) the scroll stops mid-row. On "table" (23.68 s) every *action* cell briefly fills with a blue *do this* and a small rover sketch beside the sheet dims, *the table would do*; on "do." (24.08 s) the cells clear again.
- **The device: a map frame surveyed only at its margins.** s3 (24.96 s): the index sheet slides away; a large empty map frame sets on the right. On "inputs" (27.12 s) its top margin takes violet ticks, *what it can sense*; on "outputs:" (27.68 s) its left margin takes violet ticks, *how it can move* (*stop · left · right · back · forward*). On "sense," (29.60 s) and "move." (30.88 s) each margin lights in turn: *stated in advance*.
- s4 (31.76 s): on "which" (33.20 s) the frame's interior stays blank paper, and an amber stipple creeps in from its edges; on "handed" (36.56 s) a small blue rover mark settles inside it, *the system chooses*; on "unknown" (38.32 s) the caption *unknown to whoever writes the specification*.

**S1.3: Said in the negative**
- Requirements for autonomy tend to be written in the negative: "The system shall not hit things."
- But what should it do instead? Stop, turn left, turn right, back up: it depends on its goals, the robot's state and the world's state at that moment.
- So a good specification carries uncertainty and abstraction on purpose: it defines the room the robot has to decide in, without deciding for it.

*Voiceover (recorded, F05, 32.32 s; cues s1 6.64 · s2 12.96 · s3 22.48):*
> So requirements for autonomy tend to be written in the negative. The system shall not hit things. {s1} Fine. But what should it do instead? Stop? Turn left? Turn right? Back up? {s2} It depends on its goals, on the state of the robot, and on the state of the world at that exact moment. Until you know the situation, you can't pick. {s3} So a good specification has to carry uncertainty and abstraction on purpose. It defines the room the robot has to decide in, without deciding for it.

*Animation, slide S1-3 · Said in the negative*
- **The device: a chart that marks only the hazard, then the room left open.** On "negative." (2.96 s) a chart sheet (*illustration*) sets with nothing on it but one red hazard symbol, *obstacle*; on "shall" (4.72 s) the requirement writes under it in violet: *The system shall not hit things.*
- s1 (6.64 s): the rover mark sets just short of the hazard. On "Stop?" (9.36 s) a short blue bar, *stop*; on "left?" (10.40 s) a blue arrow left; on "right?" (11.20 s) one right; on "Back" (11.84 s) one back.
- s2 (12.96 s): three thin overlay strips slide over the chart from the right as named: on "goals," (13.84 s) *its goals*; on "robot," (15.36 s) *the robot's state*; on "world" (17.12 s) *the world, right now*. On "pick." (21.68 s) the four arrows flicker in turn and none settles.
- s3 (22.48 s): on "uncertainty" (24.72 s) the overlay strips slide off. On "room" (28.64 s) a violet boundary draws round the space around the hazard, and **`linearGradientTint`** runs on the sheet from 28.64 to 31.92 s: a tint graded from violet at the boundary's left edge, where the limits are drawn, to amber across the open space toward the sheet's unsurveyed right edge. On "without" (30.84 s) the four arrows fade; the tinted room stays, captioned *defined, not decided*.

**S1.4: Half an inch**
- Change one measurement on a robot by half an inch: the effect on its structure is predictable; the effect on its autonomous behavior isn't, even for experts.
- The systems engineers who write specifications are rarely trained in autonomy; wanting something testable, they slide into design, spending weeks, months, even years scripting the exact sequence of actions.
- **Pause:** four statements. Which say what the system must achieve, and which say how?
- **Answer:** the first and third are specification (a goal, a measurable accuracy); the second and fourth are design (how it behaves, how it's built).

*Voiceover (recorded, F06, 53.49 s; cues s1 6.00 · s2 14.56 · s3 30.08 · s4 41.33; pause 37.33–41.33 s):*
> Here's why it's hard in practice. Change one measurement on a robot by half an inch. {s1} The effect on its structure is predictable; you can work it out. The effect on its autonomous behavior isn't, even for experts. {s2} And the systems engineers who write specifications are rarely trained in autonomy. So, wanting something testable, they slide into design, spending weeks, months, even years scripting the exact sequence of actions the robot should take. {s3} Try telling them apart. Four statements. Which say what the system must achieve, and which say how? <gap 4> {s4} The first and third are specification: a goal, and a measurable accuracy. The second and fourth are design: they choose how the robot behaves, and how it's built.

*Animation, slide S1-4 · Half an inch*
- **The device: a dimension line that changes by half an inch.** On "measurement" (3.20 s) a slate side view of the rover (*illustration*) sets on the left with a dimension line along its sensor mast; on "half" (4.80 s) the dimension's figure rolls to *+1/2 in* and the mast grows by that much.
- s1 (6.00 s): on "structure" (6.80 s) a neat slate box beside the drawing works out the consequence in three ticked lines (*load, balance, clearance*, *illustration*); on "behavior" (11.28 s) a single blue route line under the drawing frays into many diverging tracks; on "experts." (13.52 s) a "?" settles on the fray.
- s2 (14.56 s): on "rarely" (17.60 s) both clear. On "design," (23.08 s) a numbered strip of blue instructions (*forward · turn left · stop · …*, *for example*) starts to unroll down the right; along its edge *weeks* sets on "weeks," (24.16 s), *months* on "months," (25.00 s), *years* on "years" (25.68 s), and the strip stops unrolling on "take." (29.20 s).
- s3 (30.08 s): the strip clears and the gold line (recurring 1) draws faintly down the centre; four statement cards deal onto it, (a) to (d), the last landing by "statements." (32.48 s). On "how?" (36.64 s) everything holds still; the ring (recurring 5) runs in the top-right corner through the pause, 37.33–41.33 s.
- s4 (41.33 s), callback to recurring 1: on "first" (41.57 s) card (a) and on "third" (42.37 s) card (c) slide left of the line, edged violet, captioned on "goal," (44.89 s) *a goal* and on "accuracy." (46.05 s) *a measurable accuracy*. On "second" (47.49 s) card (b) and on "fourth" (48.17 s) card (d) slide right, edged blue, captioned on "behaves," (51.45 s) *how it behaves* and on "built." (52.69 s) *how it's built*.

---

## S2. How it's done today (~2.0 min) *[§4.2.4; PDF pp. 109–111]*

**S2.1: Formal specification**
- One family is formal: set-based models and temporal logics that describe the system mathematically (on screen: Event-B, FORMS, temporal logic).
- A formal model of avoidance: the system must be able to stop, turn left, turn right, back up, and move forward when nothing's in the way; then, it must choose which motion based on the obstacle, with more rules for when.
- That isn't just the goal any more; it's a design. Only designs that fit the model are acceptable. Instead of marking where the specification ends, it blurs the line.

*Voiceover (recorded, F07, 38.64 s; cues s1 9.84 · s2 19.36 · s3 26.48):*
> How do people specify autonomy today? One family is formal: set-based models and temporal logics that describe the system mathematically. {s1} A formal model of avoidance might say: the system must be able to stop, turn left, turn right, back up, and move forward when nothing's in the way. {s2} And then: it must choose which motion to make based on the obstacle, with more rules for when to choose which. {s3} But look at what's happened. That isn't just the goal any more; it's a design. Only designs that fit the model are acceptable. Instead of marking where the specification ends, it blurs the line.

*Animation, slide S2-1 · Formal specification*
- On "formal:" (4.08 s) a slate heading, *formal specification*; on "set-based" (5.08 s) name chips set under it, *set-based models · Event-B · FORMS*, and on "temporal" (6.24 s) a fourth, *temporal logic*.
- s1 (9.84 s): a violet model sheet (*sketch*) writes on the left, *must be able to:*, then one line per motion as named: "stop," (13.76 s), "left," (14.80 s), "right," (15.52 s), "back" (16.16 s), and on "forward" (17.40 s) *move forward (when nothing's in the way)*.
- s2 (19.36 s): on "choose" (20.88 s) a second block, *must choose the motion based on the obstacle*; on "rules" (24.08 s) three short rule lines stack under it, *if … then …* (*sketch*).
- **The device: the model as a stencil.** s3 (26.48 s): on "design." (30.80 s) the sheet's lines turn blue and the sheet becomes a stencil with one route-shaped cut-out. On "Only" (31.68 s) three candidate design tokens (*illustration*) slide toward it from the right; on "fit" (32.64 s) one passes through and two stop against the sheet, red-edged, *not acceptable*.
- On "Instead" (34.72 s) the gold line (recurring 1) shows behind the stencil, the stencil straddling it. **`lensBlur`** runs on the line's layer from "marking" (35.20 s) to the end of the scene, ramping up to full on "line." (38.40 s): the line goes out of focus and its two labels smear into each other.

**S2.2: Proofs, and their blind spot**
- Formal models pay off: solvers comb a model for contradictions, turn up missing requirements and, if the design matches the model, prove coverage and consistency, with no endless loops.
- But an autonomous behavior often assumes its safety comes from a layer below: a path planner counting on a separate obstacle-avoidance behavior underneath.
- Some flaws live in the environment itself; a model of the system can't catch them. At best it flags when the world isn't behaving as assumed, if the sensors can tell. You can't even be sure the right tests were run.

*Voiceover (recorded, F08, 40.32 s; cues s1 2.40 · s2 13.60 · s3 23.44):*
> Formal models do pay off. {s1} Solvers can comb a model for contradictions, turn up missing requirements, and, if the design matches the model, prove coverage and consistency, with no endless loops. {s2} But an autonomous behavior often assumes its safety comes from a layer below it: a path planner that counts on a separate obstacle-avoidance behavior underneath. {s3} And some flaws live in the environment itself, not in the system's assumptions about it. A model of the system can't catch those. At best it can flag when the world isn't behaving as assumed, and only if the sensors can tell. You can't even be sure the right tests were run.

*Animation, slide S2-2 · Proofs, and their blind spot*
- s1 (2.40 s): S2-1's model sheet returns small on the left (callback), lined. On "comb" (3.20 s) a teal comb (*illustration*) draws down through its lines, chip *SMT solvers*; its teeth catch as named: on "contradictions," (4.00 s) two lines flare red where they clash; on "missing" (5.52 s) a gold *+* opens a gap between two lines; on "prove" (9.36 s) a teal bracket spans every line, *coverage · consistency*; on "endless" (12.16 s) a small loop symbol is struck through.
- s2 (13.60 s): on "layer" (17.28 s) the sheet splits into two stacked strata (*illustration*), *path planner* on top; on "obstacle-avoidance" (20.80 s) the lower one is named *obstacle avoidance*; on "underneath." (22.32 s) a dashed arrow, *safety?*, points down from the planner into it: *assumed, not shown*.
- **The device: the model's neatline, and a flaw outside it.** s3 (23.44 s): the strata pull back to the centre and a thin neatline draws round them, the frame of a map. On "environment" (25.00 s) a red crack symbol (*illustration*) opens in the ground beyond the neatline; on "can't" (29.92 s) the comb sweeps the inside of the frame once more and passes nowhere near it.
- On "flag" (32.48 s) a sensor cone from a small rover mark reaches the neatline and a small amber flag rises on it, *the world isn't as assumed*; on "sensors" (36.08 s) the cone flickers, *only if it can tell*. On "tests" (39.20 s) a short teal test list sets bottom-left with a "?" beside its last line.

**S2.3: Goals and policies**
- Goal-based requirements engineering stacks four levels: the goals, how to compose them, the adaptation mechanisms, which mechanisms exist.
- Policy-based approaches attach rules to situations, with probabilities saying which rule fits where (on screen: KnowLang).
- Space missions, from the first autonomous spacecraft experiments (on screen: Remote Agent) to the Mars rovers, specify high-level planning and low-level control separately and test the environment assumptions in the field.
- Each helps; but each, sooner or later, spells out how the behaviors fit together inside the requirements: designing the autonomy again.

*Voiceover (recorded, F09, 42.32 s; cues s1 2.80 · s2 12.64 · s3 19.28 · s4 31.44):*
> The other family starts from goals. {s1} Goal-based requirements engineering stacks four levels: the goals, how to compose them, the adaptation mechanisms, and which mechanisms exist. {s2} Policy-based approaches attach rules to situations, with probabilities saying which rule fits where. {s3} And space missions, from the first autonomous spacecraft experiments to the Mars rovers, specify high-level planning and low-level control separately, and test the environment assumptions in the field. {s4} Each of these helps. But each one, sooner or later, spells out how the behaviors fit together inside the requirements. Which means it's designing the autonomy again.

*Animation, slide S2-3 · Goals and policies*
- **The device: tracing overlays piled on one requirements sheet, until design ink lands on it.** s1 (2.80 s): a violet base sheet sets, *requirements*, with a chip *goal-based requirements engineering*. On "four" (5.12 s) four tracing overlays (*illustration*) drop onto it one at a time, each labelled in the margin: on "goals," (6.40 s) *goals*, on "compose" (7.52 s) *how to compose them*, on "adaptation" (8.80 s) *adaptation mechanisms*, on "exist." (11.80 s) *which mechanisms exist*.
- s2 (12.64 s): the four overlays slide into a thin stack at the left edge; chip *policy-based (e.g. KnowLang)*. On "rules" (14.40 s) a policy overlay drops, pinning three rules onto three regions of the sheet; on "probabilities" (16.24 s) each pin takes a small bar of how well it fits (*illustration*, no figures).
- s3 (19.28 s): on "first" (20.88 s) a short timeline sets along the bottom with *Remote Agent* at its left, and on "Mars" (23.28 s) *Mars rovers* at its right. On "high-level" (25.20 s) an overlay *planning* and on "low-level" (26.56 s) an overlay *control* lie apart on the sheet, not stacked; on "field." (30.56 s) a small teal tick sets on the timeline, *tested in the field*.
- s4 (31.44 s): on "spells" (35.12 s) blue lines begin drawing on the violet base sheet itself, wiring small behavior boxes together, *how the behaviors fit together*; on "requirements." (38.36 s) the wiring reaches under every overlay. On "designing" (40.40 s) the sheet's label rewrites from *requirements* to *requirements + design*.

---

## S3. One description, two sides (~2.8 min) *[§4.3, §4.3.1–4.3.3; PDF pp. 111–114]*

**S3.1: Capability**
- One approach starts from one word: capability, "the power or ability to do something".
- The power: what a robot provides, a behavior ready to run: a provided capability. The something: what the user needs done, a task, a change in the world: a desired capability.
- To specify a task and the behavior that does it, you need exactly the same information: the same level of detail, uncertainty, constraints and measures. So treat them as two faces of one thing: the task/behavior duality.

*Voiceover (recorded, F10, 49.92 s; cues s1 8.64 · s2 18.40 · s3 26.72):*
> One approach starts from a single word: capability. The dictionary calls it the power or ability to do something. {s1} Split that sentence. The power is what a robot provides: a behavior, sitting ready to run. Call it a provided capability. {s2} The something is what the user needs done: a task, a change that has to happen in the world. A desired capability. {s3} Here's the key idea. To specify a task and to specify the behavior that does it, you need exactly the same information: the same level of detail, the same uncertainty, the same constraints, the same measures. So treat them as two faces of one thing. Every capability is both a task and a behavior. That's the task-behavior duality.

*Animation, slide S3-1 · Capability*
- On "capability." (2.88 s) the word sets large in gold; on "dictionary" (4.68 s) its definition writes under it: *the power or ability to do something*.
- **The device: the definition split in two, then struck into a coin.** s1 (8.64 s): the line parts between *ability* and *to*. On "power" (10.56 s) *the power or ability* slides right and turns blue; on "behavior," (13.40 s) a blue card sets under it, *a behavior, ready to run*; on "provided" (16.40 s) its label, *provided capability*.
- s2 (18.40 s): on "something" (18.56 s) *to do something* slides left and turns violet; on "task," (21.44 s) a violet card, *a task: a change in the world*; on "desired" (24.96 s) its label, *desired capability*.
- s3 (26.72 s): on "same" (33.60 s) a ruled column opens between the two cards, and four rows tick as named, each tick landing on both cards at once: "detail," (35.68 s), "uncertainty," (36.92 s), "constraints," (38.24 s), "measures." (39.68 s).
- On "faces" (42.00 s) the two cards press together into a gold coin (recurring 2), violet face up; on "both" (45.20 s) it flips once to its blue face and back; on "duality." (49.04 s) its rim reads *task / behavior*.

**S3.2: grasp cup**
- grasp cup as a task: the gripper starts not touching a cup and ends holding it so it can't slide along, or turn around, any axis.
- As a behavior: a sequence of actions, or rules that generate them, taking the gripper from the first state to the second. Same information, two readings.
- Change the behavior so it only works on cups with handles: no longer grasp cup but a new capability, grasp cup-with-handle, with its own task. Change either side, and it's a different capability.

*Voiceover (recorded, F11, 38.72 s; cues s1 2.96 · s2 13.60 · s3 24.48):*
> Take a capability called grasp cup. {s1} As a task: the robot starts with its gripper not touching a cup, and ends with the gripper holding it so that it can't slide along, or turn around, any axis. {s2} As a behavior: a sequence of actions, or rules that generate them, that takes the gripper from the first state to the second. Same information, two readings. {s3} Now change the behavior so it only works on cups with handles. That's no longer grasp cup. It's a new capability, grasp cup-with-handle, with its own task. Change either side, and you have a different capability.

*Animation, slide S3-2 · grasp cup*
- On "grasp" (1.52 s) the coin (recurring 2) sets top-left, its rim `grasp cup`.
- **The device: the six ways to move, locked one by one.** s1 (2.96 s): on "starts" (4.80 s) a slate gripper and cup (*illustration*) set apart, *start: not touching*. On "ends" (7.80 s) the gripper closes round the cup and three axes draw through it; on "slide" (10.08 s) a straight arrow along each axis appears and is capped with a short bar, one after another; on "turn" (11.20 s) a curved arrow round each axis, capped the same way; by "axis." (12.40 s) all six are capped: *end: held on every axis*.
- s2 (13.60 s): on "sequence" (15.12 s) a row of small blue action chips (*approach · open · close*, *for example*) draws between the start and end pictures; on "rules" (16.64 s) the row folds into one blue box, *rules that generate them*. On "readings." (23.20 s) the coin flips once, violet face to blue.
- s3 (24.48 s): on "handles." (27.44 s) the cup grows a handle and the action chips change; on "longer" (29.04 s) a crack runs across the old coin's rim; on "new" (30.88 s) a second coin is struck beside it, rim `grasp cup-with-handle`, its violet face showing a cup with a handle. On "either" (35.92 s) both faces of the new coin light at once.

**S3.3: Correct, and adequate**
- With tasks and behaviors in one language, they can be compared.
- Designing a behavior means shrinking the distance between what the robot does and what it's supposed to do, say between grasp cup-with-handle and grasp cup.
- Verifying asks two questions: is it correct (will it take the right actions)? Is it adequate (close enough to the desired capability to meet its performance needs)? This approach takes on correctness; measuring the distance, adequacy, is still an open problem.

*Voiceover (recorded, F12, 37.28 s; cues s1 4.48 · s2 15.60 · s3 22.88):*
> Once tasks and behaviors share one language, you can compare them. {s1} Designing a behavior means shrinking the distance between what the robot does and what it's supposed to do: say, between grasp cup-with-handle and grasp cup. {s2} Verifying it means asking two questions. Is it correct? Will it make the system take the right actions? {s3} And is it adequate? Is it close enough to the desired capability to meet its performance needs? The approach here takes on the first question, correctness. Measuring that distance, adequacy, is still an open problem.

*Animation, slide S3-3 · Correct, and adequate*
- On "compare" (3.20 s) the two coins of S3-2 (recurring 2) set apart on a plain sheet: `grasp cup`, violet face up, on the left; `grasp cup-with-handle`, blue face up, on the right.
- **The device: a cartographer's dividers.** s1 (4.48 s): a pair of dividers (*illustration*) sets above them; on "distance" (6.72 s) they open, one point on each coin. On "between" (11.36 s) the blue coin nudges toward the violet one and the dividers close with it: *design shrinks this*.
- s2 (15.60 s): two question cards set along the bottom; on "correct?" (19.04 s) the left one, teal, *correct? does it take the right actions?* s3 (22.88 s): on "adequate?" (23.80 s) the right one, *adequate? close enough for its performance needs?*
- On "first" (31.00 s) the *correct?* card lights teal, *this approach*. On "Measuring" (33.32 s) the dividers' scale is held up to the gap and shows no reading at all; on "open" (36.24 s) the *adequate?* card takes a dashed amber edge, *still open*.

**S3.4: What a task needs, what a behavior needs**
- Two IEEE standards efforts worked out what each side needs (on screen: IEEE P1872.1 for robot tasks, IEEE P1872.2 for autonomous behavior).
- A task: the command that starts it, how the job should be done, the result wanted and how it'll be judged, the constraints, the resources (environment, platform, objects, anything used up).
- A behavior: the starting state of the system and the world, how it works, what it can do, how it decides, what it senses, the end state it's after.
- Side by side they ask for the same things; that shared core is what a capability has to capture.

*Voiceover (recorded, F13, 40.08 s; cues s1 5.20 · s2 20.80 · s3 32.88):*
> Two IEEE standards efforts have worked out what each side needs. {s1} To define a robot's task: the command that starts it, how the job should be done, the result wanted and how it'll be judged, the constraints, and the resources: the environment, the platform, the objects, anything that gets used up. {s2} To define an autonomous behavior: the starting state of the system and the world, how the behavior works, what it can do, how it decides, what it senses, and the end state it's after. {s3} Put them side by side and they're asking for the same things. That shared core is what a capability has to capture.

*Animation, slide S3-4 · What a task needs, what a behavior needs*
- On "IEEE" (0.48 s) two blank sheets set, a violet tab *IEEE P1872.1 · a task* on the left and a blue tab *IEEE P1872.2 · an autonomous behavior* on the right.
- s1 (5.20 s): the left sheet's items write as named: on "command" (7.60 s) *the command that starts it*; on "how" (9.20 s) *how it's done*; on "result" (10.96 s) *the result, and how it's judged*; on "constraints," (13.68 s) *constraints*; on "resources:" (15.16 s) *resources*, its sub-items following from "environment," (16.00 s) to "used" (19.68 s): *environment · platform · objects · used up*.
- s2 (20.80 s): the right sheet's items: on "starting" (23.36 s) *start state (system + world)*; on "works," (26.64 s) *how it works*; on "do," (27.92 s) *what it can do*; on "decides," (28.84 s) *how it decides*; on "senses," (29.92 s) *what it senses*; on "end" (31.12 s) *end state*.
- **The device: two sheets mounted on one cloth backing.** s3 (32.88 s): on "side" (33.28 s) the sheets slide together until their edges meet; on "same" (35.40 s) matching items join across the seam with thin gold threads: the command with the start state, how it's done with how it works and decides, the result with the end state, the resources with what it senses and can do (Appendix D). On "shared" (36.88 s) both sheets settle onto one cloth backing, and **`flannel`** shows the cloth's weave in the seam and the margins round them, 36.88–39.52 s, before it fades to a plain gold border, *the shared core*. On "capture." (39.52 s) a small coin (recurring 2) sets on the seam.

---

## S4. The Capability Representation (~4.6 min) *[§4.3.4–4.3.5; PDF pp. 114–121]*

**S4.1: Four facets**
- From that shared core: a Capability Representation, four facets that together describe any capability.
- **T · Context:** the task as the user understands it: goals, the outcome wanted when things go right and when they fail, the measures that judge it, when it may be used. **A · Action:** how the task gets done; for autonomy, where you mark the boundary of what the robot decides for itself.
- **P · Platform:** the hardware: color images, a gripper. **E · Environment:** the world it works in: flat ground or deep water, simulation or the real thing, what it must touch and mustn't, what gets used up.

*Voiceover (recorded, F14, 46.24 s; cues s1 8.16 · s2 20.80 · s3 29.04 · s4 34.72):*
> From that shared core comes a Capability Representation: four facets that together describe any capability. {s1} Context: the task as the user understands it. The goals, the outcome wanted when things go right and when they fail, the measures that judge it, and when it may be used. {s2} Action: how the task gets done. For autonomy, this is where you mark the boundary of what the robot decides for itself. {s3} Platform: the hardware. Some behaviors need color images; others need a gripper. {s4} And Environment: the world it works in. Flat ground or deep water, a simulation or the real thing, what it must touch, what it mustn't, and what gets used up along the way.

*Animation, slide S4-1 · Four facets*
- **The device: a map legend built swatch by swatch** (recurring 3, first drawn). On "Representation:" (2.56 s) an empty legend box sets centre-left, titled *Capability Representation*; on "four" (4.16 s) four empty swatch slots rule themselves inside it.
- s1 (8.16 s): the violet swatch fills, *T · Context*, with a small flag symbol; its entry lines write as named: on "goals," (11.92 s) *goals*; on "right" (14.64 s) *outcome when it goes right*, and on "fail," (15.84 s) *… and when it fails*; on "measures" (16.68 s) *measures*; on "used." (19.20 s) *when it may be used*.
- s2 (20.80 s): the blue swatch, *A · Action*, with an arrow symbol; on "done." (22.72 s) *how the task gets done*; on "boundary" (25.76 s) a short amber stippled edge appears along the swatch's right side, *where the robot decides*.
- s3 (29.04 s): the slate swatch, *P · Platform*, with a gear symbol; on "color" (31.92 s) a small camera icon, *color images*; on "gripper." (33.52 s) a gripper icon.
- s4 (34.72 s): the amber swatch, *E · Environment*, with a terrain symbol; on "Flat" (37.92 s) *flat ground*, on "deep" (38.96 s) *deep water*; on "simulation" (40.56 s) *simulated / real*; on "touch," (42.80 s) *must touch*, on "mustn't," (43.60 s) *mustn't*; on "used" (44.96 s) *used up along the way*.

**S4.2: Trees you stop early**
- Each facet is a branching tree of options.
- In Action, a grasp is a gripper-centred action (not moving the arm or the whole body), with many particular grasps below it. Stop the description at grasp: a range, some grasp, without saying which. Stop at the root: anything.
- Stopping early is how a specification leaves room. Two different reasons to stop: abstraction and uncertainty. They look alike on the page but mean opposite things for verification.

*Voiceover (recorded, F15, 35.76 s; cues s1 3.36 · s2 19.36 · s3 22.80):*
> Each facet is a branching tree of options. {s1} In Action, a grasp is a gripper-centred action, as opposed to moving the arm or the whole body, and below grasp sit many particular grasps. Stop the description at grasp, and you've specified a range: some grasp, without saying which. {s2} Stop at the root, and you've said: anything. {s3} Stopping early is how a specification leaves room. And there are two different reasons to stop: abstraction, and uncertainty. They look alike on the page, but they mean opposite things for verification.

*Animation, slide S4-2 · Trees you stop early*
- On "tree" (1.76 s) the legend (recurring 3) shrinks to the top-left and its blue *A · Action* swatch sends a tree down the frame (plain diagram), root *action*.
- s1 (3.36 s): on "gripper-centred" (5.32 s) three branches, *arm · gripper-centred · whole body*, the middle one lit; on "arm" (7.84 s) and "body," (8.72 s) the other two dim. On "below" (9.76 s) *grasp* hangs under *gripper-centred*; on "many" (10.96 s) a fan of eight small leaves opens under it (*pinch · wrap · …*, *for example*).
- **The device: a surveyor's stake that ends the description.** On "Stop" (13.12 s) a gold survey stake drives into *grasp*; on "range:" (15.92 s) everything below it gathers under one bracket, *some grasp*; on "which." (18.40 s) the leaves merge into one undivided band.
- s2 (19.36 s): on "root," (19.84 s) the stake pulls up and drives into the root; on "anything." (21.52 s) the bracket widens over the whole tree, *anything*.
- s3 (22.80 s): on "room." (25.52 s) the stake returns to *grasp*. On "abstraction," (29.08 s) the band below it fills with violet cross-hatch, *abstraction: all must work*; on "uncertainty." (30.16 s) it flips to amber stipple, *uncertainty: any will do*. On "opposite" (33.68 s) the two fills set side by side as two chips under the tree; they keep these meanings for the rest of the video.

**S4.3: Abstraction vs uncertainty**
- Environment: *a flat surface, perpendicular to gravity*; rugged outdoor terrain is out.
- As an abstraction: every flat floor is in (a concrete parking garage, a carpeted office, a tiled kitchen); the robot must work on all of them, and verification has to show it.
- As uncertainty: nobody knows in advance which it'll be, and any is acceptable. In the Action facet, uncertainty is exactly where the autonomy chooses.
- **Pause:** delete "perpendicular to gravity". As an abstraction, what must the robot handle now? **Answer:** walls as well as floors: any flat surface, at any angle.

*Voiceover (recorded, F16, 55.16 s; cues s1 9.92 · s2 23.04 · s3 35.28 · s4 46.52; pause 42.53–46.52 s):*
> Here's the difference. Say the Environment facet reads: a flat surface, perpendicular to gravity. Rugged outdoor terrain is out. {s1} As an abstraction, it means every flat floor is in: a concrete parking garage, a carpeted office, a tiled kitchen. The robot must work on all of them, and verification has to show it. {s2} As uncertainty, it means nobody knows in advance which one it'll be, and any of them is acceptable. In the Action facet, uncertainty is exactly where the autonomy gets to choose. {s3} Now delete three words: perpendicular to gravity. As an abstraction, what must the robot handle now? <gap 4> {s4} Walls, as well as floors. Any flat surface, at any angle. Three words widened the job enormously.

*Animation, slide S4-3 · Abstraction vs uncertainty*
- On "Environment" (2.00 s) the amber *E* swatch of the legend (recurring 3) sets top-left; on "flat" (4.00 s) its entry writes, *a flat surface, perpendicular to gravity*. On "Rugged" (7.12 s) a rugged-terrain tile (*illustration*) sets beside it and is struck out by "out." (8.96 s).
- s1 (9.92 s): on "abstraction," (10.24 s) the entry takes violet cross-hatch. Three floor tiles (*illustration*) set in a row as named: "garage," (15.04 s), "office," (16.32 s), "kitchen." (17.52 s). On "all" (20.00 s) a teal check ring sits on each tile; on "verification" (21.24 s) the three rings light one after another, *each must be shown*.
- s2 (23.04 s): on "uncertainty," (23.36 s) the cross-hatch flips to amber stipple and the three tiles turn face down; on "nobody" (24.96 s) one of them lifts, *which one? not known in advance*; on "any" (27.80 s) a single teal ring closes round the whole row, *any is fine*. On "Action" (30.00 s) the blue *A* swatch takes the same stipple, *where the autonomy chooses*.
- **The device: a plane tilted through every angle.** s3 (35.28 s): the tiles turn face up again, cross-hatched. On "delete" (35.64 s) the words *perpendicular to gravity* are struck through, gone by "gravity." (38.24 s). On "now?" (41.92 s) everything holds still; the ring (recurring 5) runs in the top-right corner through the pause, 42.53–46.52 s.
- s4 (46.52 s): on "Walls," (46.52 s) a flat plane (CSS 3D) lifts off the floor tiles and stands up as a wall; on "Any" (49.04 s) it sweeps on through angle after angle, leaving a fan of a dozen ghost planes, *any angle*; on "enormously." (53.96 s) the cross-hatch spreads over every plane in the fan.

**S4.4: move-motor**
- About the simplest behavior there is: move-motor, on a robot arm mounted on a spacecraft.
- Three jobs: a system checkout after launch (each motor gets power and commands); calibration (each motor still accurate enough); an avoidance routine calling it over and over during autonomous work, to reach goals without hitting the spacecraft.
- The core representation: Action, the motor moves itself relative to its own frame; Platform, a motor and some sensor, left open; Context, left open until the job is known.
- Environment: a temperature between two limits, tagged *all*: it must work at every temperature in the range; the evidence can be the manufacturer's certification, not a test at every degree.

*Voiceover (recorded, F17, 54.96 s; cues s1 8.16 · s2 26.88 · s3 42.88):*
> Now a concrete case: about the simplest behavior there is, move-motor, on a robot arm mounted on a spacecraft. {s1} It does three different jobs. After launch, a system checkout confirms each motor gets power and commands. Then calibration checks that each motor is still accurate enough. And during autonomous work, an avoidance routine calls it over and over, to reach goals without hitting the spacecraft. {s2} The core representation is short. Action: the motor moves itself, relative to its own frame. Platform: a motor, and some sensor, any kind, deliberately left open. Context: left open too, until we know the job. {s3} Environment: a temperature between two limits, tagged all: it must work at every temperature in that range. The evidence can be the manufacturer's certification, rather than a test at every degree.

*Animation, slide S4-4 · move-motor*
- On "move-motor," (4.32 s) a mono chip `move-motor` sets top-left; on "arm" (6.00 s) a slate sketch of a spacecraft with a jointed arm (*illustration*) sets on the right, one joint's motor marked.
- s1 (8.16 s): three job tags hang from the marked motor as named: on "launch," (10.64 s) *checkout*; on "calibration" (15.76 s) *calibration*; on "avoidance" (21.12 s) *avoidance*. On "over" (22.72 s) the arm makes small back-and-forth moves, clear of the hull.
- s2 (26.88 s): the legend (recurring 3) sets on the left, titled `move-motor`. On "Action:" (29.28 s) the blue entry writes `motion (self, rel. to own frame)`; on "Platform:" (33.76 s) the slate entry `motor, sensor (:)`, and on "deliberately" (37.36 s) the `(:)` takes amber stipple; on "Context:" (39.12 s) the violet entry `(:)`, stippled, *open until the job is known*.
- **The device: one certificate laid over a temperature band.** s3 (42.88 s): the amber entry writes `temperature (T_L < temperature < T_H)`; on "limits," (45.36 s) a horizontal temperature band draws under the legend between two marks, *T_L* and *T_H*; on "all:" (46.56 s) a teal chip `S-tag = all` sets at the entry's end. On "every" (48.08 s) a row of tiny test ticks starts filling the band from the left, one degree at a time, slowly; on "certification," (51.92 s) a slate certificate card (*illustration*) lays over the whole band and the ticking stops: *the manufacturer's certification*.

**S4.5: Three success tags**
- What changes between the jobs is the Context, and with it the success tag: how success will be judged.
- Checkout: any start, any end, as long as the motor moved far enough for the sensor to notice. Tag *any*: one working case is enough; a single demonstration verifies it.
- Calibration: a specific start, a specific end, within a tolerance. Tag *accuracy*: it must hit the target, which may take many trials to show.
- Avoidance: the goal isn't a position: follow whatever speed and direction is commanded. Tag *range*: correct across every input, a lot of testing. Same motor, three specifications, three very different amounts of verification.

*Voiceover (recorded, F18, 52.96 s; cues s1 8.48 · s2 20.88 · s3 33.28):*
> What changes between the three jobs is the Context, and with it, the success tag: how success will be judged. {s1} Checkout: any start, any end, as long as the motor moved far enough for the sensor to notice. The tag is any. One working case is enough, so a single demonstration verifies it. {s2} Calibration: a specific start, a specific end, reached within a tolerance. The tag is accuracy. Now it has to hit the target, which may take many trials to show. {s3} Avoidance: the goal isn't a position at all. It's to follow whatever speed and direction it's commanded. The tag is range: it must respond correctly across every input it could get, which means a lot of testing. Same motor. Three specifications. Three very different amounts of verification.

*Animation, slide S4-5 · Three success tags*
- On "Context," (2.32 s) the legend's violet *T* entry lights; on "tag:" (4.80 s) an empty teal chip `S-tag =` sets at its end.
- **The device: a protractor read three ways.** s1 (8.48 s): a protractor (*illustration*) sets centre-left with a needle at its pivot and an evidence tray under it. On "any" (9.12 s) the needle starts at an arbitrary angle, and on "end," (10.48 s) swings to another; on "notice." (13.76 s) a small teal arc marks the swing, *far enough to notice*. On "any." (15.60 s) the chip reads `S-tag = any`; on "single" (18.48 s) one teal mark drops into the tray.
- s2 (20.88 s): the tray slides aside, a second one under the protractor. On "specific" (22.56 s) a start tick, and on "specific" (23.84 s) a narrow target wedge, appear on the protractor; on "tolerance." (25.44 s) the wedge's width is labelled *tolerance*. On "accuracy." (27.92 s) the chip reads `S-tag = accuracy`; on "trials" (31.44 s) needle after needle lands inside the wedge and the tray fills with several marks.
- s3 (33.28 s): on "position" (35.52 s) the protractor gives way to a trace plot (*illustration*): on "follow" (37.12 s) a teal command line wiggles and a blue line follows it. On "range:" (41.20 s) the chip reads `S-tag = range`; on "every" (43.76 s) the plot tiles into many small copies across a band of commands, and a third tray heaps up with marks by "testing." (46.56 s).
- On "Same" (47.60 s) the three trays sit side by side, *one · several · a heap*; on "verification." (52.64 s) a caption above them: *same motor · three specifications*.

**S4.6: Which can stand in?**
- All three are written the same way, so they can be compared directly.
- Calibration's move-motor pins down everything checkout leaves vague, so a motor that meets calibration's specification can do the checkout job. Not the other way round: a motor that merely moves is no proof it can hit an exact angle.
- Avoidance has a different kind of goal altogether, an action to follow, not a position to reach, so it can't stand in for either. Same hardware, but not the same capability.

*Voiceover (recorded, F19, 32.00 s; cues s1 4.64 · s2 14.16 · s3 20.24):*
> Because all three are written the same way, you can compare them directly. {s1} Calibration's move-motor pins down everything that checkout leaves vague. So a motor that meets calibration's specification can do the checkout job. {s2} Not the other way round: a motor that merely moves is no proof it can hit an exact angle. {s3} And avoidance has a different kind of goal altogether: an action to follow, not a position to reach. So it can't stand in for either one. Same hardware, but not the same capability.

*Animation, slide S4-6 · Which can stand in?*
- On "compare" (3.00 s) three small legends (recurring 3) set in a row on tracing sheets (*illustration*), *checkout*, *calibration*, *avoidance*, each showing its violet Context line: `start = any · end = any` (stippled where open), `start, end · within tolerance`, `follow speed + direction`.
- **The device: registering one survey sheet over another.** s1 (4.64 s): on "pins" (6.24 s) calibration's sheet lifts; on "vague." (8.72 s) it lays over checkout's, every stippled blank on checkout's sheet covered by a filled line on calibration's, and the register marks at the four corners line up, each taking a green ring. On "job." (13.36 s) the caption *calibration can do checkout's job*.
- s2 (14.16 s): on "round:" (14.80 s) the order swaps, checkout's sheet over calibration's; on "exact" (18.92 s) calibration's *within tolerance* line shows through a blank in checkout's sheet and that corner's register mark turns red: *moving proves nothing about the angle*.
- s3 (20.24 s): on "different" (21.52 s) avoidance's sheet lifts; on "follow," (24.16 s) its grid is seen to be ruled along time, not angle, and on "reach." (25.68 s) as it lays over the other two, none of its register marks meets theirs. On "either" (27.84 s) it slides back on its own.
- On "hardware," (29.56 s) one slate motor chip sets under all three sheets; on "capability." (30.96 s) the three stay apart above it: *same hardware, not the same capability*.

---

## S5. Capability Analysis Tables (~4.2 min) *[§4.3.6; PDF pp. 121–129]*

**S5.1: A table for people**
- The representation is precise but not friendly to read, and it deliberately stops where the design begins: what's wanted and how it'll be judged, not how the behavior works.
- So the design needs its own record, one people can read and check: the Capability Analysis Table. One table per behavior, at one level of detail.
- It records the design meant to meet the specification, and the specification each smaller behavior inside it must meet.

*Voiceover (recorded, F20, 31.12 s; cues s1 4.64 · s2 13.20):*
> The representation is precise, but it's not friendly to read. {s1} And it deliberately stops where the design begins: it says what's wanted and how it'll be judged, not how the behavior works. {s2} So the design needs its own record, one that people can read and check: the Capability Analysis Table. One table per behavior, at one level of detail. It records the design that's meant to meet the specification, and the specification each smaller behavior inside it must meet.

*Animation, slide S5-1 · A table for people*
- On "representation" (0.52 s) an open atlas (*illustration*) sets across the frame, the `move-motor` legend (recurring 3) filling its left page; on "friendly" (3.12 s) the legend's mono lines tighten into small, dense print.
- s1 (4.64 s): on "stops" (5.60 s) the gold line (recurring 1) draws down the atlas's gutter; on "wanted" (8.88 s) the T entry and on "judged," (10.08 s) the S-tag chip light violet and teal; on "works." (12.32 s) the right-hand page, beyond the gutter, is seen to be blank.
- **The device: the atlas page turned to a new sheet.** s2 (13.20 s): on "record," (14.80 s) **`pageTurn`** turns the page, 14.80–17.04 s, and the next spread opens on a ruled grid. On "Capability" (18.08 s) the grid's title writes in, *Capability Analysis Table*, and its parts set (recurring 4): rows *outputs*, columns *inputs*, cells *Cond | Beh*, *Old State / New State* at the right.
- On "behavior," (21.36 s) the table's top-left corner names it, `move-motor`; on "detail." (23.04 s) the caption *one table per behavior, at one level of detail*. On "design" (24.88 s) the Beh cells take blue placeholders; on "smaller" (28.80 s) one Beh cell shows a small coin (recurring 2): *each smaller behavior's own specification*.

**S5.2: Braitenberg vehicle**
- The smallest example: a Braitenberg vehicle (2B): two light sensors at the front, two motors at the back, wired crossed.
- Its table has one row per output (right motor, left motor) and one column per input (left sensor, right sensor), plus two fixed parameters, a and b.
- Where a row meets a column there are two cells, a condition and the behavior that runs: whenever the left sensor has a reading, the right motor runs at a × that reading + b.
- So the brighter side drives the far wheel faster, and it turns toward the light.

*Voiceover (recorded, F21, 44.08 s; cues s1 3.84 · s2 13.20 · s3 27.36 · s4 39.28):*
> Here's the smallest example: a Braitenberg vehicle. {s1} Two light sensors at the front, two motors at the back, wired crossed: the left sensor drives the right motor, and the right sensor drives the left. {s2} Its table has one row per output, the things it can affect: the right motor and the left motor. And one column per input: the left sensor, the right sensor, and two fixed parameters, a and b. {s3} Where a row meets a column there are two cells: a condition, and the behavior that runs. Whenever the left sensor has a reading, the right motor runs at a times that reading, plus b. {s4} So the brighter side drives the far wheel faster, and it turns toward the light.

*Animation, slide S5-2 · Braitenberg vehicle*
- On "Braitenberg" (2.16 s) a top-view sketch of a small vehicle (*illustration*) sets on the left, labelled *Braitenberg vehicle 2B*.
- s1 (3.84 s): on "sensors" (4.32 s) two gold sensor dots at its front; on "motors" (5.92 s) two slate motors at its back; on "crossed:" (7.60 s) two teal wires draw front to back, crossing in the middle: on "left" (8.76 s) the left sensor's to the right motor, on "right" (11.04 s) the right sensor's to the left motor.
- **The device: the crossed wires lifted off the vehicle into the table.** s2 (13.20 s): the table (recurring 4) sets on the right, empty. On "right" (17.44 s) the row *right motor*, on "left" (18.48 s) *left motor*; on "column" (20.08 s) the column *left sensor*, on "right" (22.88 s) *right sensor*; on "parameters," (24.80 s) a narrower *a priori* column, with `a` on "a" (25.76 s) and `b` on "b." (26.40 s).
- s3 (27.36 s): on "cells:" (29.60 s) the first wire lifts off the vehicle and settles into the table where *right motor* meets *left sensor*, splitting into two cells; on "condition," (30.56 s) the Cond cell writes `O: avail.`; on "behavior" (31.84 s) the Beh cell writes `B_R`. On "Whenever" (33.36 s) the second wire lifts into *left motor* × *right sensor* (`O: avail.` | `B_L`): the crossing is now a diagonal in the table. On "times" (37.08 s) a formula line sets under the table: `B_R: right motor = a × left sensor + b`.
- s4 (39.28 s): a small compass rose (*illustration*) sets by the vehicle, and a light symbol off its left front. On "brighter" (39.68 s) a reading bar on the left sensor rises; on "far" (40.88 s) a speed bar on the right motor grows longer than the left's; on "turns" (42.64 s) the compass needle swings round to the light's bearing.

**S5.3: Conditions and states**
- Three kinds of condition: **T**, a trigger: must be true to start, but isn't passed into the behavior; **P**, a precondition: handed over at the start, no updating; **O**, ongoing: keeps arriving while the behavior runs. Every condition in a row must hold for the row's behavior to fire.
- Two more columns, the old state and the new: who may follow whom. A state that never appears as an old state is a dead end: once there, you stay.
- Every row gets an entry, even when the answer is *any* or *none*, so you can see someone thought about it.

*Voiceover (recorded, F22, 44.72 s; cues s1 2.36 · s2 8.96 · s3 15.04 · s4 25.20):*
> Conditions come in three kinds. {s1} T, a trigger: something that must be true to start, but isn't passed into the behavior. {s2} P, a precondition: information handed over at the start, that doesn't need updating. {s3} O, ongoing: information that keeps arriving while the behavior runs. Every condition in a row must hold for that row's behavior to fire. {s4} Two more columns track states: the old state and the new one. They say who may follow whom. A state that never appears as an old state is a dead end: once you're there, you stay. And every row gets an entry, even when the answer is any or none, so you can see that someone actually thought about it.

*Animation, slide S5-3 · Conditions and states*
- **The device: three ways into a behavior, and states as towns on one-way roads.** A blue behavior box *B* sets mid-left. s1 (2.36 s): on "trigger:" (3.44 s) a *T* line runs up to the box with a gate on it; on "true" (5.44 s) the gate opens, and on "isn't" (6.72 s) nothing crosses it: *T: must hold, not passed in*.
- s2 (8.96 s): on "precondition:" (9.84 s) a *P* line; on "handed" (11.60 s) one parcel travels along it into the box, and the line goes still by "updating." (14.04 s): *P: once, at the start*.
- s3 (15.04 s): on "ongoing:" (15.84 s) an *O* line; on "keeps" (17.76 s) a steady stream of dots runs along it into the box until "runs." (19.44 s): *O: keeps arriving*. On "Every" (20.64 s) the three letters stack into one table row (recurring 4); on "fire." (24.08 s) the row's Beh cell lights blue, which it does only once all three are lit.
- s4 (25.20 s): on "columns" (25.60 s) *Old State* and *New State* columns join the row. On "follow" (30.48 s) a sketch map (*sketch*) sets beside the table, states as towns joined by one-way roads: *Start → B1*, *B1 → B5*, *B5 → B1*, *B1 → B4*. On "dead" (34.48 s) the road into *B4* lights and no road leaves it; on "stay." (36.48 s) a red ring closes round it, *never an old state: a dead end*.
- On "entry," (38.72 s) the empty Old State cells of the table fill in pen: on "any" (40.64 s) `any`, on "none," (41.36 s) `none`; on "thought" (43.76 s) the caption *considered, even when empty*.

**S5.4: Reading the gaps**
- Tables like this make gaps visible, even before you know what the behaviors do.
- Three rows: at the start, B1 runs; B1 hands over to B5 when a certain variable updates; B5 hands back to B1 when B5 succeeds.
- **Pause:** something's missing. What?
- **Answer:** a row for when B5 fails; if success has a row, failure needs one too, and the gap shows without running anything. The same reading catches more: no exit state when the behavior must end cleanly; a value that must stay in a range, with no row for when it leaves.

*Voiceover (recorded, F23, 48.05 s; cues s1 5.52 · s2 18.56 · s3 24.61; pause 20.61–24.61 s):*
> Tables like this make gaps visible, even before you know what the behaviors do. {s1} Here are three rows. At the start, B1 runs. B1 hands over to B5 when a certain variable updates. And B5 hands back to B1, when B5 succeeds. {s2} Something's missing. What? <gap 4> {s3} A row for when B5 fails. If success has a row, failure needs one too. Without it the table is incomplete, and you can see that without running anything. The same kind of reading catches more: no exit state, when the behavior must end cleanly; or a value that must stay in a range, with no row saying what happens when it leaves.

*Animation, slide S5-4 · Reading the gaps*
- On "gaps" (1.44 s) the table (recurring 4) sets mid-frame, cut to three columns, *Old State · condition · New State*, empty.
- s1 (5.52 s): rows write as named: on "start," (7.44 s) `Start → B1`; on "B1" (9.92 s) `B1 → B5`, with `T: variable updates` on "updates." (13.12 s); on "B5" (14.40 s) `B5 → B1`, with `T: B5 success` on "succeeds." (17.12 s).
- s2 (18.56 s): on "missing." (19.04 s) a pencil runs once down the Old State column and back up. On "What?" (20.08 s) everything holds still; the ring (recurring 5) runs in the top-right corner through the pause, 20.61–24.61 s.
- **The device: a ghost row ruled in red where the failure row belongs.** s3 (24.61 s): on "row" (24.77 s) a dashed red row outline opens under `B5 → B1`; on "fails." (26.29 s) it reads `B5 → ?` with `T: B5 fails`. On "success" (27.57 s) the success condition and on "failure" (29.01 s) the empty one pulse in turn; on "incomplete," (32.37 s) the caption *incomplete: found without running anything*.
- On "exit" (39.09 s) a second dashed red slot opens in the New State column, *Exit?*; on "range," (44.65 s) a small range bar sets beside the table, teal in its middle, *O: in range*, and on "leaves." (47.17 s) its two outer ends turn red, *no row for outside*.

**S5.5: System checkout**
- A real design: the system checkout for the spacecraft arm. Its table chains five behaviors: move the arm motor, the gripper motor, the camera's pan-tilt motor, take a picture and send it home as a test message, then exit.
- If any fails, a fault response shuts the system down gracefully.
- One variable runs through the chain, the active motor's ID: arm, then gripper, then camera; if it's ever wrong, that's a failure.
- Every motor behavior needs the same inputs: which motor, where it is, how far to move it, where it started, how close counts.

*Voiceover (recorded, F24, 46.16 s; cues s1 4.80 · s2 18.08 · s3 23.04):*
> Now a real design: the system checkout for the spacecraft arm. {s1} Its table chains five behaviors. Move the arm motor. Then the gripper motor. Then the camera's pan-tilt motor. Then take a picture, and send it home as a test message. Then exit. {s2} If any of them fails, a fault response shuts the system down gracefully. {s3} One variable runs through the chain: the active motor's ID. The arm behavior sets it to arm, the gripper behavior changes it to gripper, and the camera behavior to camera. If it's ever wrong, that's a failure. And every motor behavior needs the same inputs: which motor, where it is, how far to move it, where it started, and how close counts.

*Animation, slide S5-5 · System checkout*
- **The device: a survey traverse of stations, with one tag carried along it.** On "checkout" (2.56 s) S4-4's spacecraft arm returns small in the top-left corner (callback). s1 (4.80 s): on "chains" (5.44 s) a traverse line draws left to right with six station marks, and the stations are named as the voice reaches them: on "arm" (7.92 s) `move-arm-motor`, on "gripper" (9.52 s) `move-gripper-motor`, on "pan-tilt" (11.68 s) `pan-tilt-move`, on "picture," (13.76 s) `camera-data`, on "message." (15.68 s) `comms-out-check`, on "exit." (17.04 s) `Exit`.
- s2 (18.08 s): on "fails," (18.88 s) a red side road drops from each of the five behavior stations to one red station below; on "fault" (19.76 s) it is named `fault-response`; on "gracefully." (21.76 s) its label, *graceful shutdown*.
- s3 (23.04 s): on "ID." (26.40 s) a gold tag, *Active Motor ID*, sets at the first station; on "arm," (28.96 s) it reads *Arm*; on "gripper," (31.36 s) it travels to the second station and reads *Gripper*; on "camera." (33.52 s) to the third, *Camera*. On "wrong," (35.12 s) a ghost of the tag still reading *Arm* at the second station takes a red edge, and that station's red side road lights.
- On "inputs:" (39.36 s) the three motor stations each take the same five-line field note, writing as named: on "which" (40.36 s) *which motor*, on "where" (41.28 s) *where it is*, on "far" (42.48 s) *how far to move*, on "started," (43.84 s) *where it started*, on "close" (44.96 s) *how close counts*.

**S5.6: Tables inside tables**
- Each behavior in the chain can have a table of its own: zoom into move-arm-motor.
- At this level the cells are plain math: the motor command depends on the tolerance and on the change in pose remaining (the goal change minus how far it has already moved). Here the hierarchy bottoms out.
- The inputs line up one-to-one with the level above (current pose, goal change, starting pose, tolerance), and the inner table's last row is the exit the outer table counted on.

*Voiceover (recorded, F25, 36.96 s; cues s1 3.68 · s2 6.32 · s3 22.48):*
> Each behavior in that chain can have a table of its own. {s1} Zoom into move-arm-motor. {s2} At this level the cells aren't behaviors any more; they're plain math. The motor command depends on the tolerance, and on how much change in pose remains: the goal change, minus how far it has already moved. This is where the hierarchy bottoms out. {s3} The inputs line up one-to-one with the level above: current pose with current pose, goal change with goal change, starting pose and tolerance with theirs. And the inner table's last row is the exit the outer table was counting on.

*Animation, slide S5-6 · Tables inside tables*
- On "table" (2.00 s) S5-5's stations close up into the rows of a compact table (recurring 4), one row per behavior: the system checkout table.
- **The device: an inset map opened from one row.** s1 (3.68 s): the `move-arm-motor` row takes a gold frame. s2 (6.32 s): **`irisWipe`** opens a circle from that row's centre, 6.32–8.00 s, revealing the inner table, which fills the frame as an inset with its own neatline; the outer table shrinks to a key in the bottom-left corner with a leader line to the inset.
- On "math." (10.00 s) the inner cells turn to mono: on "tolerance," (12.48 s) `command = f(tolerance, remaining)`; on "remains:" (15.12 s) `remaining = goal change`, with `− moved so far` writing on "minus" (17.28 s). On "bottoms" (21.20 s) a gold base line rules under the inset, *no smaller table below*.
- s3 (22.48 s): leader lines draw between inner and outer inputs, one pair at a time: on "current" (25.76 s) *current pose*, on "goal" (27.92 s) *goal change*, on "starting" (29.92 s) *starting pose*, on "tolerance" (30.88 s) *tolerance*.
- On "last" (33.60 s) the inset's bottom row lights green; on "exit" (34.72 s) a green leader runs from it to the outer table's `Exit`, *the exit the outer table counts on*.

---

## S6. Drawing the line (~2.0 min) *[§4.4–4.4.2; PDF pp. 129–137]*

**S6.1: Verify it once**
- Every behavior is the dual of a task, so each one in the table can be swapped for its capability.
- The arm and gripper behaviors use the same model of motor, the same inputs and the same control equation; only the motor's ID, its starting pose and its tolerance differ.
- Turn those into parameters: one capability, move-X-motor, does both jobs, its table the same structure as the arm's. Two things to verify become one, verified once and reused. The camera's motor takes different inputs and keeps its own capability. Matching specifications finds the parts you can reuse.

*Voiceover (recorded, F26, 43.20 s; cues s1 6.72 · s2 19.36 · s3 29.20):*
> Because every behavior is the dual of a task, you can swap each one in the table for its capability. {s1} Look at the arm and gripper behaviors. They're the same model of motor, using the same inputs and the same control equation. Only the motor's ID, its starting pose and its tolerance differ. {s2} So turn those into parameters, and you get one capability, move-X-motor, that does both jobs. Its table has the same structure as the arm's. {s3} Two things to verify become one, verified once and reused. The camera's motor takes different inputs, so it keeps a capability of its own. Matching specifications is how you find the parts you can reuse.

*Animation, slide S6-1 · Verify it once*
- On "swap" (3.60 s) the checkout table (recurring 4) sets full-width; on "capability." (5.72 s) each blue behavior name flips over into a coin (recurring 2) bearing the same name, row by row.
- s1 (6.72 s): on "arm" (7.20 s) and "gripper" (7.68 s) their two coins lift out of the table side by side. On "model" (9.92 s), "inputs" (11.84 s) and "equation." (13.36 s) three matching lines draw between the coins, each with a green ring. On "ID," (15.44 s), "starting" (16.72 s) and "tolerance" (17.76 s) three slots on the coins stay different, outlined amber: *Arm / Gripper*, `Start-Pose_a / Start-Pose_g`, `t_a / t_g`.
- **The device: two coins struck into one, with three blanks.** s2 (19.36 s): on "parameters," (20.68 s) the three amber slots empty to blanks, `X`, `Start-Pose_x`, `t_x`; on "move-X-motor," (23.04 s) the coins slide together and fuse into one, rim `move-X-motor`. On "structure" (27.44 s) the arm's table outline ghosts over the new coin's table and matches it line for line.
- s3 (29.20 s): on "one," (30.88 s) a small count under the coin rolls `2 → 1`, *to verify*; on "reused." (32.96 s) the one coin drops back into both rows. On "camera's" (34.56 s) the `pan-tilt-move` coin stays apart, its input slots a different shape; on "reuse." (42.24 s) the caption *matching specifications finds the parts to reuse*.

**S6.2: Here be specification**
- Where does the specification end? With these two tools, a clean rule: if it's in the Capability Representation, it's specification (what's wanted, where it must work, how it'll be judged).
- The table holds the design. If the representation starts filling in the table's cells, saying which behavior runs when, it has stopped specifying and started designing.
- The line sits exactly where the specification declares its abstraction and its uncertainty: from here on, the robot decides.

*Voiceover (recorded, F27, 34.48 s; cues s1 2.96 · s2 13.60 · s3 24.48):*
> So where does the specification end? {s1} With these two tools, there's a clean rule. If it's in the Capability Representation, it's specification: what's wanted, where it must work, and how it'll be judged. {s2} The table holds the design. If the representation starts filling in the table's cells, saying which behavior runs when, it has stopped specifying and started designing. {s3} And the line itself sits exactly where the specification declares its abstraction and its uncertainty: the point where it says, from here on, the robot decides.

*Animation, slide S6-2 · Here be specification*
- On "end?" (1.92 s) the gold dashed line (recurring 1) draws down the centre, now sharp and exact.
- **The device: old-map lettering either side of the line, then the line lit where the survey stops.** s1 (2.96 s): the legend (recurring 3) sets left of the line; on "Representation," (6.96 s) lettering curves above it in violet italic, *here be specification*; on "wanted," (10.28 s) its T entry, on "work," (11.44 s) its E entry and on "judged." (12.72 s) its S-tag chip light in turn.
- s2 (13.60 s): the table (recurring 4) sets right of the line; on "design." (14.72 s) blue lettering above it, *here be design*. On "filling" (17.28 s) a violet line of ink reaches from the legend across the gold line into one Beh cell and writes `B1 runs when …`; on "designing." (23.44 s) that ink turns blue, *the representation has started designing*, and retracts.
- s3 (24.48 s): on "abstraction" (28.16 s) the legend's violet cross-hatched entries and on "uncertainty:" (29.28 s) its amber stippled ones slide to the line and align along it: their edge is the line. **`glow`** runs on the line from "here" (32.08 s) to the end of the scene: it lights gold along its whole length; on "decides." (33.60 s) a small blue rover mark sets just right of it, *from here on, the robot decides*.

**S6.3: What verification gets**
- Specifications it can test: each success tag says how a capability will be judged, and how much evidence that takes.
- Quick structural checks: does the platform provide every input and output the table asks for? A glance along the rows and columns.
- Gaps a tool can find, like a range with no row for what happens outside it; and tables deliberately redundant, so people can check them by hand without trusting software to interpret them.
- A structured bridge between the physical system and formal verification tools: specification and design both written in a form those tools can take.

*Voiceover (recorded, F28, 42.96 s; cues s1 3.20 · s2 11.28 · s3 20.96 · s4 32.96):*
> So verification gets four things out of it. {s1} Specifications it can test: each success tag says how a capability will be judged, and how much evidence that takes. {s2} Quick structural checks: does the platform actually provide every input and output the table asks for? A glance along the rows and columns tells you. {s3} Gaps a tool can find, like a range with no row for what happens outside it. And the tables are deliberately redundant, so people can check them by hand without having to trust software to interpret them. {s4} And a structured bridge between the physical system and formal verification tools, because the specification and the design are both written down in a form those tools can take.

*Animation, slide S6-3 · What verification gets*
- **The device: four survey notes pinned in the table's margins, each pointing at what it reads.** On "four" (1.52 s) the table (recurring 4) sets small in the centre, with four empty note pins round its margins.
- s1 (3.20 s): note 1, top-left: on "test:" (4.48 s) *testable*; on "tag" (6.24 s) three teal chips, `any · accuracy · range`, and on "evidence" (9.52 s) beside them the three trays of S4-5, *one · several · a heap* (callback).
- s2 (11.28 s): note 2, bottom: on "platform" (13.68 s) a slate platform strip with ports sets under the table; on "glance" (18.20 s) a ruler runs along the column headers and then the row headers, each meeting its port, a green ring at each match.
- s3 (20.96 s): note 3, right: on "tool" (21.56 s) a teal scan line runs down one column and on "outside" (24.88 s) stops at a range with no row for outside it, which takes a red dashed slot. On "redundant," (27.44 s) entries that repeat across rows underline in dim; on "hand" (29.72 s) a pencil tick sets by each, *checked by hand*; on "software" (31.04 s) a small *interpreting software* box beside it dims, not needed.
- s4 (32.96 s): note 4, top-right: on "bridge" (33.76 s) an arc draws from S4-4's spacecraft arm (callback) on the left to a box *formal verification tools* on the right, passing over the table; on "written" (40.48 s) the legend and the table ride the arc into the box.

---

## S7. Outro (~0.7 min)

**S7.1: Recap**
- To specify an autonomous system without designing it: treat every task and every behavior as two sides of one capability, in one language.
- Describe it in four facets; stop each on purpose, abstraction where every option must work, uncertainty where the robot decides; tag how success will be judged.
- Record the design in a table of inputs, outputs, conditions and states, where the gaps show.
- Say what it must achieve, and stop exactly where the robot is meant to decide.

*Voiceover (recorded, F29, 36.32 s; cues s1 4.28 · s2 11.36 · s3 25.04 · s4 31.44):*
> So, to specify an autonomous system without designing it: {s1} Treat every task and every behavior as two sides of one capability, described in one language. {s2} Describe that capability in four facets. Stop each one on purpose: abstraction where every option must work, uncertainty where the robot decides. And tag how success will be judged. {s3} Then record the design in a table of inputs, outputs, conditions and states, where the gaps show. {s4} Say what it must achieve, and stop exactly where the robot is meant to decide.

*Animation, slide S7-1 · Recap*
- **The device: the atlas's three plates, laid out on one map up to its unsurveyed edge.** On "specify" (0.88 s) a closed atlas (*illustration*) sets centre.
- s1 (4.28 s): it opens to plate 1, the coin of S3-1 (recurring 2, callback); on "sides" (7.28 s) it flips once; on "language." (10.08 s) the caption *one capability, two sides*.
- s2 (11.36 s): plate 2, the legend of S4-1 (recurring 3, callback); on "four" (12.88 s) its four swatches light in turn; on "abstraction" (16.68 s) one entry takes violet cross-hatch and on "uncertainty" (19.60 s) another amber stipple; on "tag" (22.56 s) a teal `S-tag` chip.
- s3 (25.04 s): plate 3, the table of S5-4 (recurring 4, callback), its headers writing as named: "inputs," (27.04 s), "outputs," (28.04 s), "conditions" (28.48 s), "states," (29.28 s); on "gaps" (30.24 s) its dashed red ghost row.
- s4 (31.44 s): the three plates lie side by side on one map sheet with the gold line (recurring 1) down its right side. On "achieve," (32.32 s) a green banner sets, *Say what it must achieve,*; on "stop" (33.28 s) it completes, *and stop where the robot decides*; on "decide." (35.52 s) the sheet beyond the line is left blank, amber stipple, unsurveyed.

**S7.2: Title card**
- Where does the specification end? Right where the robot decides.
- The title, *Where the Spec Ends*.

*Voiceover (recorded, F30, 4.40 s; cues s1 2.56):*
> Where does the specification end? {s1} Right where the robot decides.

*Animation, slide S7-2 · Title card*
- **The device: a cartouche at the map's unsurveyed edge.** On "specification" (0.56 s) a title cartouche (*illustration*: a plain framed panel with a thin double rule) sets left of centre, *Where the Spec Ends*.
- On "Right" (2.56 s) the gold line (recurring 1) draws down just right of the cartouche, and the sheet beyond it stays blank under amber stipple; on "decides." (3.52 s) the small blue rover mark of S6-2 (callback) sets just past the line. Nothing moves after.

---

## Appendix A: Facts and corrections

From the old outline's accuracy notes, with page references re-checked in the PDF's text layer (`material/verif-auto-sys.pdf`; book page = PDF page − 20). Those that bear on what is shown:
1. **No source pointers.** No "chapter", "authors", "Fig. 4.x" or "Eq. 4.x" on screen or in the voice. The standard numbers IEEE P1872.1 and P1872.2 (PDF pp. 113–114) appear on screen only; the voice says "Two IEEE standards efforts" (F13).
2. **Names on screen only, no claims beyond the source:** Event-B, FORMS, temporal logic, SMT solvers (p. 109), goal-based requirements engineering in four levels (p. 110), KnowLang and the Remote Agent Experiment, "often called the first autonomous" spacecraft experiment (p. 111), the Mars rovers.
3. **Avoid obstacles** (p. 103): the source's own example, goal "don't damage the robot" ⇒ through drywall, around raindrops; "don't damage what the robot could damage" ⇒ around drywall, not raindrops (S0-1).
4. **Half an inch** (p. 106): predictable for the structure, "unpredictable and counterintuitive" for the autonomy design; systems engineers rarely trained in autonomy (S1-4).
5. **Pause 1's four statements** (S1-4) are constructed for the video from the source's examples (handedness, subsumption layers, the spacecraft arm, motor accuracy); they are not quoted from it.
6. **Adequacy and distance** are future work in the source; the voice and screen say "still open" once (S3-3).
7. **The move-motor representation** (pp. 117–118) is simplified on screen: Action `motion (self, rel. to own frame)`; Platform `motor, sensor (:)`; Context `(:)`; Environment `temperature (T_L < temperature < T_H)` with `S-tag = all`, supported by the manufacturer's certification rather than a test at every temperature. In the source `(:)` "denotes uncertainty (any option supported) rather than abstraction".
8. **The three S-tags** (pp. 119–121): checkout `goal (waypoint (start-value = any, end-value = [(any − start-value) > threshold]), S-tag = any)`, one demonstration; calibration `S-tag = accuracy`, possibly many tests; avoidance `S-tag = range`, "multiple tests … across the full range of potential inputs" (S4-5).
9. **Which can stand in** (p. 121): the source's sentence has a typo ("The desired capability C_mmCC cannot be satisfied by the desired capability C_mmSC"); the meaning, shown in S4-6, is that checkout's provided capability can't satisfy calibration's desired one, while calibration's can satisfy checkout's; avoidance's can satisfy neither.
10. **The table's parts** (pp. 122–123): rows are outputs, columns inputs, with an A Priori column for fixed values (a and b for the Braitenberg vehicle), a Notes column and a None Req. column; each intersection has a Cond and a Beh sub-column. The Notes and None Req. columns are not drawn (S5-2, S5-3).
11. **Braitenberg vehicle 2B** (pp. 122–123): the source says the left sensor sets the right motor's output and the right sensor the left's, with behaviors B_R and B_L, and that "whenever a sensor value is available, the relevant motor command is updated"; the Cond cells are shown as `O: avail.`, checked against the rendered Fig. 4.1 (PDF p. 122): Right Motor row: A Priori `O: a, b`, LS Cond `O: avail.`, Beh `BR: RM = a*LS + b`; Left Motor row: A Priori `O: a, b`, RS Cond `O: avail.`, Beh `BL: LM = a*RS + b`. "It turns toward the light" is the known behavior of the crossed excitatory vehicle; the source doesn't say it (S5-2).
12. **T, P, O** (p. 123): T a condition of entry whose information is not passed in; P passed in at the start, not updated; O updated while the behavior is active. All conditions in a row must be true for that row's output (S5-3).
13. **States** (pp. 123–126): every row has a New State entry, and the Old State is filled even when it is any or none. B4 "does not show up in the Old State column, it is a terminating state" (the dead end of S5-3); the transitions drawn in S5-3's sketch map (Start → B1, B1 → B5, B5 → B1 on B5 success, B1 → B4) are the source's generic example.
14. **The gaps** (p. 126): "Because we have defined a row where B5 transitions only if it succeeds, there must also be a row defining what should happen if B5 fails. Because this row does not exist, we know that this table is incomplete." Also the missing Exit state and the ongoing range condition (S5-4). The source's table has more rows (B2, B3, B4); S5-4 shows only the three the voice names.
15. **System checkout** (pp. 126–129): move-arm-motor, move-gripper-motor, pan-tilt-move, camera-data, comms-out-check, then Exit; any failure triggers fault-response, which issues a Fault Command that shuts the system down gracefully. Active Motor ID: move-arm-motor sets it to "Arm", move-gripper-motor changes it to "Gripper", pan-tilt-move to "Camera"; it ceasing to be the right value is a failure. The motor behaviors all need the motor ID, its current pose, the desired change in pose, its starting pose and the accuracy threshold (S5-5).
16. **move-arm-motor's own table** (p. 129): "instead of capabilities or behaviors, the underlying mathematics … is used to define what happens in the cells"; the command is MC = f(t_a, CIPR), with Change In Pose Remaining computed from the goal change and how far the motor has moved (the source writes `CIPR = Y − (Start-Pose − current pose)`, p. 133). Shown in words: `command = f(tolerance, remaining)`, `remaining = goal change − moved so far`. The inputs map one-to-one (current pose, goal change, Start-Pose_a ↔ SP_a, t_a ↔ t_a), and "the bottom row … defines the exit criteria required by System Checkout" (S5-6).
17. **move-X-motor** (pp. 133–135): Start-Pose_x replaces Start-Pose_a and Start-Pose_g, t_x replaces t_a and t_g, motor-id becomes X; its table has "almost exactly the same structure"; the camera's pan-tilt-move has a different set of inputs and outputs and keeps its own representation (S6-1).
18. **The rule** (p. 137): "If information is in the CR, it is by definition part of the specification and not part of the design. If the CR defines the contents of the cells of its corresponding CAT, it has devolved into behavior design rather than autonomy specification" (S6-2).
19. **What verification gets** (pp. 135–137): testable specifications with clearly defined evaluation; a simple check of platform properties against the table's rows and columns; formal tools scanning a column for missing out-of-range rows; intentional redundancy so users need not trust interpretation software; structured representations easily translated to formal modeling tools (S6-3).
20. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the survey sheet, rover, drywall, raindrops and legend (S0-1); the cards and the scale sheet (S0-2); the word-processor panels and the doorway squares (S1-1); the index sheet and the map frame (S1-2); the hazard chart (S1-3); the rover side view, its consequence box and the instruction strip (S1-4); the model lines and the design tokens (S2-1); the comb, strata, crack and test list (S2-2); the overlays, pins and timeline (S2-3); the coin (S3-1 on); the gripper, cup and action chips (S3-2); the dividers (S3-3); the two sheets and their pairings (S3-4); the swatch symbols (S4-1); the grasp names (S4-2); the floor tiles and planes (S4-3); the spacecraft arm, temperature band and certificate (S4-4); the protractor, trays and trace plot (S4-5); the tracing sheets (S4-6); the atlas (S5-1, S7-1); the vehicle, compass rose and bars (S5-2); the gate, parcel, dots and sketch map (S5-3); the range bar (S5-4); the traverse and field notes (S5-5); the platform strip and arc (S6-3); the cartouche (S7-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. Every one was written that way in the script (`narration/main/F*.txt`); no substitution table was applied by `tools/tts.mjs`. Clyde on `eleven_v4`, no audio tags. Nothing here is to be re-recorded.

| On screen | Spoken (narration spelling) | Where |
|---|---|---|
| IEEE P1872.1, IEEE P1872.2 | "IEEE" ("Two IEEE standards efforts"); the numbers are not spoken | F13 |
| S-tag `any`, `accuracy`, `range`, `all` | "success tag"; "The tag is any", "accuracy", "range"; "tagged all" | F17, F18, F28, F29 |
| Capability Representation | "Capability Representation", then "the representation" | F14, F20, F27 |
| Capability Analysis Table | "Capability Analysis Table", then "the table" | F20 onward |
| T, P, O | "T, a trigger", "P, a precondition", "O, ongoing" | F22 |
| B1, B5 | "B1", "B5" (as written) | F23 |
| `move-motor`, `move-arm-motor`, `move-X-motor` | "move-motor", "move-arm-motor", "move-X-motor" | F17, F19, F25, F26 |
| `grasp cup`, `grasp cup-with-handle` | "grasp cup", "grasp cup-with-handle" | F11, F12 |
| `pan-tilt-move`, `camera-data`, `comms-out-check` | "the camera's pan-tilt motor", "take a picture, and send it home as a test message" | F24 |
| `fault-response` | "a fault response" | F24 |
| Braitenberg | "Braitenberg" (as written; the old lexicon's BRYE-ten-berg was not respelled) | F21 |
| `a × left sensor + b` | "a times that reading, plus b" | F21 |
| *+1/2 in* | "half an inch" | F06 |
| `T_L`, `T_H` | "a temperature between two limits" | F17 |
| `(:)` | "left open" | F17 |
| gripper-centred | "gripper-centred" | F15 |

## Appendix C: Build plan

A Remotion project in `products/where-the-spec-ends/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/who-owns-this/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `secF`, `useS`, `In`, `Card`, `Chip`, `T`, `H`, `Svg`, `Arrow`, `Ring`), `src/chrome.tsx` (background, chapter pill, chapter bumpers, segmented progress bar, captions), `src/lib.tsx` (`Tbl`, `Flow`), `src/fx.tsx` (`Fx`, `Illus`), `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out the Rust-only `src/rustkit.tsx` and `src/palette.ts`, and that project's scenes and `motifs.tsx`.
2. **Swap `C` to the series palette** of *No Better Than Its Parts* (`products/no-better-than-its-parts/video/src/kit.tsx`): bg #0a0f1f, panel #151c36, panel2 #1b2444, line #33406b, text #f1f4ff, dim #9eabd0, blue #5b9dff, slate #b3bdd8, teal #3fd6c6, gold #ffcf5c, amber #ff9d4d, violet #b08cff, red #ff6b7a, green #5fe08a. Write `src/motifs.tsx` for this video: the line (recurring 1, with a `lit` window for S6-2 and a blur layer for S2-1), the coin (recurring 2: two faces, rim text, a CSS 3D flip keyed to a time, a crack, a fuse), the legend (recurring 3: four swatches, entry lines, `(:)` stipple, S-tag chip), the table (recurring 4: output rows, input columns, a priori column, `Cond | Beh` pairs, Old/New State, T/P/O chips, a dashed ghost row), the two fills (violet cross-hatch, amber stipple, as SVG patterns), and the map-room props (sheet with neatline, stake, dividers, protractor, atlas, cartouche). The countdown ring is the kit's `Ring` (recurring 5).
3. **Script.** Generate `src/script.mjs` from this outline (section names, slide order, titles) and `narration/main` (the recorded `vo`, for chapters and captions only), as the source kit does.
4. **Audio.** Copy `deck/audio/F01.mp3 … F30.mp3` unchanged into `video/public/audio/`.
5. **Timing.** Build `video/src/timing.json` from the 30 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F30`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'15.16s'`, the word's start as written in this outline); a helper `at('raindrops,', 15.16)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
6. **Pauses.** F06 has one 4.0 s gap, 37.329–41.326 s; F16 one, 42.527–46.524 s; F23 one, 20.611–24.608 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
7. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `linearGradientTint` (S1-3, F05): on the chart sheet only, the gradient running from violet at the room's left boundary to amber toward the sheet's right edge, 28.64–31.92 s, easing in over ~0.3 s; afterwards a plain SVG gradient fill holds the tinted room;
   - `lensBlur` (S2-1, F07): on the line's layer only (the line and its two labels, not the stencil), radius ramping from 0 at 35.20 s to full at 38.40 s and held to the end;
   - `flannel` (S3-4, F13): on the cloth-backing layer under the two sheets, visible only in the seam and margins, 36.88–39.52 s, then fading to a plain gold border; it generates a texture, so check whether it textures its input or replaces it, and mask it to the backing's shape;
   - `pageTurn` (S5-1, F20): on the atlas spread only, 14.80–17.04 s; render the front (legend page) and the next spread (the table) as separate layers and check which side the effect reveals;
   - `irisWipe` (S5-6, F25): from the `move-arm-motor` row's centre, 6.32–8.00 s, revealing the inset layer over the outer table; check whether its progress runs open or closed;
   - `glow` (S6-2, F27): on the line's layer only, 32.08 s to the scene's end, radius and intensity rising over ~0.4 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. Mind the `HtmlInCanvas` limits (`REMOTION_GUIDE.md` §8): keep each wrapped element inside the viewport, and fade with an overlay, not with opacity on a rounded, overflow-hidden wrapper.
8. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no figure drawn, the two fills never swapping meaning, every illustration labelled); then render to `out/where-the-spec-ends.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 20:24.
9. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**As built (2026-12-12): changes from the plan above.**
- **Effects, as tested.**
  - `irisWipe` hides what is *inside* its polygon, so it can't reveal anything by itself. F25 draws the inset, puts a cover in the background colour over it, and runs the iris on the cover: `outerRadius` grows from the row's centre between 6.32 and 8.00 s and cuts the cover away. The meaning is unchanged.
  - `flannel` textures its input rather than replacing it. F13 gives it an opaque gold-brown backing, so the plaid shows only in the seam and margins.
  - `pageTurn` needs `foldPosition` 1.25 → −0.45 with radius 90.
  - `lensBlur`, `linearGradientTint` and `glow` ran as planned. `glow` has radius 6 → 28 and intensity 0 → 1.8, over 12 frames from 32.08 s.
- **Small-text exceptions.** Three thumbnails fall below the 24 px floor; each is a callback, not something to read:
  - F25's outer table shrunk to a key (about 15 px).
  - F26's checkout table, shrunk and dimmed while the coins are out.
  - F29's three plates at 0.48 scale. Each plate has a 30 px caption taken from the voice: *two sides of one capability*, *four facets*, *where the gaps show*.
- **Content filled in where the outline gave only a shape.** Anything drawn this way carries an *illustration* or *for example* label.
  - F04's index rows are pairs and triples of the outline's factors.
  - F11 adds a *· changed* note to the *rules that generate them* box rather than redrawing the action chips.
  - F19 sets each tracing sheet's formula line at a different height, so the stacked sheets stay readable.
  - F25's inset cells are written in words: `command = f(tolerance, remaining)`, `remaining = goal change − moved so far`, `exit criteria`.
  - F26: after the fuse, the arm's table ghosts over a four-row outline labelled *move-X-motor's table*, placed beside the coin.
  - F27's legend reads *what's wanted*, `(:)` *the robot decides*, *motor, sensor* and *where it must work*. The abstraction and uncertainty entries slide to the line as two filled chips.
  - F28's small table is a *for example* table: B1–B3 with a `range` column (low / mid / high) and an `outside?` ghost slot. The platform ports carry the table's column names, and each match is shown as a green outline round its port. The legend is four T/A/P/E swatches beside the table.
  - F29's closed atlas is a plain cover with a compass rose (*illustration*). Plate 3 uses S5-4's rows under the headers *inputs*, *outputs*, *Cond*/*Beh* and *states*.
- **No headline.** F02, F10, F11, F15, F17, F24 and F30 have no `H` headline: each scene's own title or prop uses the top-left.

## Appendix D: Decisions

- **Title.** *Where the Spec Ends*, the old deck's title, kept: the recorded voice asks its question in F02 and F27 and ends on it in F30. The old outline's alternatives (*Here Be Design*; *Grasp Cup*) are dropped; *here be specification* / *here be design* survive as S6-2's lettering.
- **Recorded lines that break a rule:** none.
  - F02 "So this video is about one question" refers only to this video.
  - F17 "until we know the job" is a plain, generic "we" (narrator and viewer), not the source's authorial voice; left as recorded.
  - F13 names IEEE, an organisation, and gives no standard number; F21's "Braitenberg" is the vehicle's name. Neither names a person in the sense of the rule.
  - The voice names no source, section, figure or other video, and makes no forward reference outside the video.
- **The old outline's open decisions, settled:**
  - The title is *Where the Spec Ends* (above).
  - The length question (S4 and S5 densest; whether to cut S2.3, goals and policies) is closed: F09 is recorded and the voiceover is fixed, so S2.3 stays, as one slide.
- **On screen versus the old reveal.js deck:**
  - The series palette of *No Better Than Its Parts* replaces the old pastel palette; the old lilac roles become violet, and every other role keeps its meaning.
  - The old three motifs (the dashed line, the two-faced coin, the T/A/P/E facet chips) are kept as recurring elements 1–3; the facet chips become a map legend, the video's world. The table becomes recurring element 4.
  - The line is introduced with a "?" in S0-2 and gets its old-map *here be* lettering only in S6-2, where the rule that draws it is stated.
  - The old S1-2 table that runs off the screen is kept as an index sheet, then answered by the margin-only map frame.
  - S3-4's pairings between the task items and the behavior items are the video's reading of "they're asking for the same things"; the source lays the two lists side by side but doesn't pair them item by item. They are drawn as threads, not as a claimed mapping.
  - S4-5's evidence trays (one mark, several, a heap) show "one demonstration", "many trials" and "a lot of testing" without inventing numbers of tests.
  - S5-2 avoids *No Better Than Its Parts*' cart curving toward a lamp: the vehicle's wiring is lifted into the table, and "turns toward the light" is shown as a compass needle, the vehicle itself staying put.
  - S5-3's sketch map uses the source's generic example (B1, B4, B5) so that the dead end is the source's own B4.
  - S5-4 shows only the three rows the voice names; the source's full grid is not drawn.
  - S6-1 shows the source's parameter names (`Start-Pose_x`, `t_x`, `X`) on the coin's blanks, since the voice says only "the motor's ID, its starting pose and its tolerance".
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `linearGradientTint` the room defined but not decided, graded toward the unsurveyed edge; `lensBlur` the line blurred by a formal model; `flannel` the shared cloth backing of task and behavior; `pageTurn` the new sheet for the design's own record; `irisWipe` the inset table opened from its row; `glow` the line lit where the robot starts to decide.
- **Fills.** Abstraction (violet cross-hatch) and uncertainty (amber stipple) are set in S4-2 and never swap; the stipple's earlier uses (S1-2, S1-3's tint, S4-1's Action edge) already mean "left to the robot", so they stay consistent.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | Source (PDF pages of `material/verif-auto-sys.pdf`) |
|---|---|---|---|
| F01 | S0.1 | S0.1 Avoid obstacles | §4.2.1, p. 103 |
| F02 | S0.2 | S0.2 No spec, no verification | §4.2.1–4.2.2, pp. 103–105; abstract, p. 101 |
| F03 | S1.1 | S1.1 Same input, same output | §4.2.3, p. 107 |
| F04 | S1.2 | S1.2 The lookup table you can't write | §4.2.3, p. 107 |
| F05 | S1.3 | S1.3 Said in the negative | §4.2.3, p. 108 |
| F06 | S1.4 | S1.4 Half an inch (pause beat 1) | §4.2.3, p. 106; statements constructed (A.5) |
| F07 | S2.1 | S2.1 Formal specification | §4.2.4.1, p. 109 |
| F08 | S2.2 | S2.2 Proofs, and their blind spot | §4.2.4.1, pp. 109–110 |
| F09 | S2.3 | S2.3 Goals and policies | §4.2.4.2, pp. 110–111 |
| F10 | S3.1 | S3.1 Capability | §4.3, §4.3.1, pp. 111–112 |
| F11 | S3.2 | S3.2 grasp cup | §4.3.1.1, p. 113 |
| F12 | S3.3 | S3.3 Correct, and adequate | §4.3.1, p. 113 |
| F13 | S3.4 | S3.4 What a task needs, what a behavior needs | §4.3.2–4.3.3, pp. 113–114 |
| F14 | S4.1 | S4.1 Four facets | §4.3.4, pp. 114–116 |
| F15 | S4.2 | S4.2 Trees you stop early | §4.3.4, p. 116 |
| F16 | S4.3 | S4.3 Abstraction vs uncertainty (pause beat 2) | §4.3.4, pp. 116–117 |
| F17 | S4.4 | S4.4 move-motor | §4.3.4.3, pp. 117–118 |
| F18 | S4.5 | S4.5 Three success tags | §4.3.4.3, pp. 119–121 |
| F19 | S4.6 | S4.6 Which can stand in? | §4.3.5, p. 121 (typo, A.9) |
| F20 | S5.1 | S5.1 A table for people | §4.3.6, pp. 121–122 |
| F21 | S5.2 | S5.2 Braitenberg vehicle | §4.3.6.1, pp. 122–123 |
| F22 | S5.3 | S5.3 Conditions and states | §4.3.6.1, pp. 123–126 |
| F23 | S5.4 | S5.4 Reading the gaps (pause beat 3) | §4.3.6.1, p. 126 |
| F24 | S5.5 | S5.5 System checkout | §4.3.6.2, pp. 126–129 |
| F25 | S5.6 | S5.6 Tables inside tables | §4.3.6.2, p. 129 |
| F26 | S6.1 | S6.1 Verify it once | §4.4.1, pp. 131–135 |
| F27 | S6.2 | S6.2 Here be specification | §4.4, p. 129; §4.4.2, p. 137 |
| F28 | S6.3 | S6.3 What verification gets | §4.4.2, pp. 135–137 |
| F29 | S7.1 | S7.1 Recap | §4.5, p. 137 |
| F30 | S7.2 | S7.2 Title card | — |

Not used, as in the old outline: the editorial note; the definitions section's long discussion of verification versus validation (§4.2.2); the source's full CAT grids (Figs. 4.2–4.6) beyond the rows the voice names; the Notes and None Req. columns; the Update Motor ID behavior of the parameterized table; the conclusion's future work beyond "still open".

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the line, the coin, the legend, the table, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | one survey sheet, two legends: the *obstacle* entry rewritten, the route redrawn | — |
| S0-2 | a map's scale slid from too coarse to 1:1, where the map becomes the design | — |
| S1-1 | two identical map squares with ditto marks, registered exactly, two routes | — |
| S1-2 | an index sheet that scrolls off the frame; a map frame surveyed only at its margins | — |
| S1-3 | a chart marking only the hazard; four candidate arrows; the room tinted toward the open edge | `linearGradientTint` |
| S1-4 | a dimension line rolled to +1/2 in; a route that frays; an instruction strip unrolling (pause ring; cards sorted either side of the line) | — |
| S2-1 | the formal model as a stencil only one design fits; the line thrown out of focus | `lensBlur` |
| S2-2 | a comb through the model's lines; stacked strata; a flaw outside the model's neatline | — |
| S2-3 | tracing overlays piled on one requirements sheet until design ink lands on it | — |
| S3-1 | the definition split into power and something, then struck into a coin | — |
| S3-2 | six ways to move, capped one by one; a coin cracked and re-struck | — |
| S3-3 | a cartographer's dividers spanning two coins, with no reading for adequacy | — |
| S3-4 | two standards' sheets joined by threads and mounted on one cloth backing | `flannel` |
| S4-1 | a map legend built swatch by swatch | — |
| S4-2 | a surveyor's stake driven into the tree, bracketing everything below | — |
| S4-3 | floor tiles checked one by one, then face down; a plane tilted through every angle (pause ring) | — |
| S4-4 | job tags on one motor; a certificate laid over a temperature band instead of a tick per degree | — |
| S4-5 | a protractor read three ways, with evidence trays filling: one, several, a heap | — |
| S4-6 | tracing sheets registered over each other: corner marks meet, miss, or never align | — |
| S5-1 | an atlas page turned from the legend to a new, ruled sheet | `pageTurn` |
| S5-2 | the vehicle's crossed wires lifted into the table as a diagonal; a compass needle swinging to the light | — |
| S5-3 | a gate, a parcel and a stream into a behavior; states as towns on one-way roads, a dead end | — |
| S5-4 | a ghost row ruled in red where the failure row belongs; an exit slot; a range bar's red ends (pause ring) | — |
| S5-5 | a survey traverse of stations with red side roads; the ID tag relabelled at each station | — |
| S5-6 | an inset map opened from one row, with leader lines between the levels | `irisWipe` |
| S6-1 | two coins with matching lines, fused into one coin with three blanks; 2 → 1 | — |
| S6-2 | old-map lettering either side of the line; ink reaching across and turning blue; the line lit | `glow` |
| S6-3 | four survey notes pinned in the table's margins: chips, a ruler, a scan line, an arc to the tools | — |
| S7-1 | the atlas's three plates laid on one map up to its unsurveyed edge (callbacks S3-1, S4-1, S5-4) | — |
| S7-2 | a cartouche at the map's unsurveyed edge (callback S6-2's rover mark) | — |
