# Model a Little
### How to assure autonomous systems: formal models, runtime monitors, and the best of agile
*An explainer for Chapter 3, "Assuring Autonomy Using MBSE, Formal Methods, and the Best Agile/DevOps Practices", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026). The chapter is by C. L. Heitmeyer and E. I. Leonard (U.S. Naval Research Laboratory), book pp. 53–76 (PDF pp. 73–96), in `material/verif-auto-sys.pdf`. This source line is production metadata only: the screen and the voice never cite it.*

A rendered video (Remotion, 1920×1080) of 34 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 34 files `F01.mp3` … `F34.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the authors", "the editors", "this article", "this section", "Part II", a chapter, section or figure number; tags like *[§3.4.2; PDF p. 86]* are production notes only. The source's first person ("our group", "our recommended process") is not adopted: the screen says "researchers at the U.S. Naval Research Laboratory" and "the process". The source's editorial note (its map to stakeholder questions and numbered challenges elsewhere) is dropped. The recorded voice stays inside the video: its "we'll take them in order" (F02) and "the process we'll look at" (F26) point only within it (Appendix D).
- **No people beyond the ones the recorded voice names:** Fred Brooks (F08) and Admiral Michael Gilday (F08). Everyone else stays a role, as the voice has it: "one researcher" (2016, 2018), "a U.S. Navy rear admiral", "the head of the U.S. Air Force's DevOps efforts", reviewers, maintainers, experts, engineers, customers, the driver. Roles are drawn as plain slate badges (a circle and a shoulder line, no face, no name). The Rand Corporation, the U.S. Naval Research Laboratory and the U.S. Navy are organizations; the tools Esterel, the B-Method, Lustre and SCR are named as the voice names them, and Verisig and VerifAI appear on screen only, as in the old outline. No carmaker or brand is named (Appendix A.1).
- **Forward references are dropped** on screen. The source's pointers to other chapters and to future work beyond what the voice says are not shown; the outro says only what the recorded voice says (people and security need new research).
- **Figures, numbers, dates and quotes are exactly the old outline's,** with its corrections applied (Appendix A): 2020 for the assurance report, 1987 Brooks, 2016, 2020 and 2021 for the echoes, 1995 and 17 + 57 = 74 for the A-7 tables, 1988 and 2000 on the process timeline, 2018 and 89 % for model-based methods, 2009 and eleven critical defects. Anything drawn that is not a real record is labelled: the three hazard bands, vehicles and badges (*illustration*), the attention trace (*illustration*), the wing-section gauge (*illustration*), the A-7 and A-6 silhouettes (*illustration*), the A-7 table grid (*illustration: not the real table's layout*), the example readings of a "shall" statement and the formula, table and state diagram made from it (*for example*), the behaviour field, the state space, the output set and its hull, the hysteresis band, the taxiway and its camera image, the closed-circuit loop drawing, the product family, the medical-device panel (*illustration*), and every wind-tunnel picture (*illustration*).
- **The voiceover is fixed.** Same 34 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (12.08 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "satisfies" (27.60 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.4, F11; S4.3, F19; S6.3, F29), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what makes a system autonomous, where a requirement draws its line, why a test passes in the tunnel and fails in the open air, what a model checker finds that two reviews missed, what a monitor watches and when it steps in, what a shield refuses, why two verified operations can still clash. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-6 recalls S2-3's A-7 silhouette; S2-4 and S6-5 recall S2-3's tables; S4-3 recalls S4-2's network and data sheet; S6-1 and S7-2 recall S0-2's loop; S6-4 recalls S6-1's stations).
  - The metaphor world of this video is **a wind tunnel**: a formal model is a scale model on its sting in the test section; validation is laying the scale model against the full-size aircraft; the tunnel's steady flow is the fixed environment that testing assumes, and the open air after deployment is the changing one; smoke lines show the flow; the balance readings say whether forces are in range; two models tested alone and then together show interference, as features do; the process loop is drawn as a closed-circuit tunnel in plan; a family of aircraft variants shares one verified model. Plain diagram motion (timelines, state machines, tables, traces, a state space) needs no metaphor. Nothing is borrowed from the other worlds of this series (a submersible's dive, sonar and tether; a fire station's drill yard, inspection tags and logbook; a map room's legend, scale bar and unsurveyed edge) or of earlier videos (control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail, camp, market stall, piano tuner, classroom, canal locks, moving house, bike-share, film cutting room, architect's office, driving school, lost-property office, coin sorting, restaurant, greenhouse, ship at sea, building site, tailoring, orrery, watchmaker's cutaway).
  - Nothing repeats the signature devices of earlier videos or of *No Better Than Its Parts*: no conveyor, staircase (the waterfall is a row of phases, not steps), lidded boxes, claim tickets, plate dispenser, *VERIFIED* stamp or rows of status chips; no capability card, interval bar, cloud of candidate systems, product of probabilities, distance meter or light-seeking cart; no cage round the factory arm. "Passed" or "found defects" is the main idea of two slides only (S2-4, the checker's count; S6-3, the composed models).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Annotations sit outside cards; moving things never cross text; the whole frame is used, lower half included.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `whiteBalance` (S3-1, F14): the light itself changes as the aircraft leaves the tunnel for the open air: the environment after deployment is not the one the tests assumed;
    - `levels` (S3-2, F15): the input black point raised over the field of behaviours, so every rare behaviour sinks to black: what ad hoc testing actually sees;
    - `emboss` (S3-3, F16): the monitor's formal model pressed into a blank plate like a die, its code standing in relief: code synthesized from the model;
    - `halftone` (S4-2, F18): a smoke-line photograph of a model in the tunnel broken into dots: the world collected as data;
    - `outline` (S4-6, F22): the safe area's edge traced in the state space: the line the shield never lets the system cross;
    - `pixelate` (S4-8, F24): the taxiing aircraft's camera image breaking into blocks: the moment the network's input, and so its estimate, stops being reliable.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D once, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. Mono is used for the "shall" statements, the formula and table cells.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 21:23.3 of recorded speech (1283.3 s over 34 frames, including the three 4 s pauses), about **21:45** with ~0.65 s per scene for tails and gaps. 8 sections, 34 slides. |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what testing, requirements and machine learning are. No formal-methods background is needed. |
| **Thesis** | Autonomous systems are critical systems whose intelligence lives in software, and assuring them raises four challenges: writing down precisely what the system must do; staying safe when its world changes after deployment; trusting parts that learned from data; and choosing a development process. The answers: formal requirements models that tools can check and customers can simulate; runtime verification, a small proven monitor that watches the running system and steps in; formal verification of frozen networks, with shields and Simplex-style fallbacks at runtime; and a process that puts formal methods inside model-based systems engineering and borrows agile's best habits. Its motto: model a little, simulate a little, formally verify a little, learn a lot. What stands in the way is tools, foundations, training and cost. |
| **One-line answer** | Build small, checkable models of what the system must do, verify and simulate them a little at a time, and keep a proven monitor watching the system once it runs. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Tele-operated / automated / autonomous**: a person drives it; it runs a preprogrammed job in controlled surroundings; it adapts on its own when conditions change. After S1-2, "autonomous" is used broadly: anything that does its job largely without people.
- **Critical system**: one whose malfunction could injure or kill someone, or destroy costly equipment.
- **Requirements**: the set of all acceptable implementations; neither overspecified (ruling out good ones) nor underspecified (letting bad ones in).
- **Property**: a statement that must hold on every run. **Assurance**: confidence that the system meets its requirements.
- **Formal model / formal verification / validation**: verification proves the model has the right properties; validation asks whether it is the right model.
- **Consistency checking**: coverage (no missing cases) and disjointness (no case with two answers). Also **model checkers, theorem provers, SMT solvers**.
- **Runtime verification**: runtime monitoring (report a potential violation) vs runtime enforcement (fix it).
- **Model-based systems engineering (MBSE)**: increasingly detailed models attached to each phase. "MBSE" is written on screen only; the voice says the words.
- **Supervised / unsupervised / reinforcement learning**; **policy**; **neural network**, **deep network**.
- **Over-approximation**; **hybrid automaton**; **counterexample**.
- **Shield**; **Simplex** (an advanced module and a baseline module).
- **Waterfall, V model, spiral, agile, DevOps**; document-driven, model-driven, test-driven.
- **Feature interaction**: emergent behaviour when separately verified operations are combined.
- **Product line**: a family of related systems built from shared parts.

### Notation on screen
- **Words in Figtree; "shall" statements, the example formula and table cells in JetBrains Mono** (ligatures off).
- **Quotes are set in curly quotation marks with their speaker or year beneath,** exactly as Appendix A gives them; paraphrases are never set in quotation marks.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.
- **Numbers** as digits on screen (17, 57, 74, 89 %, 11), as words in the voice.

### Visual language
- **The series palette** of *No Better Than Its Parts* (`products/no-better-than-its-parts/video/src/kit.tsx`, `C`): ground #0a0f1f, panels #151c36 and #1b2444, rules #33406b, text #f1f4ff, dim #9eabd0. Each colour has one role, fixed for the whole video:
  - **violet #b08cff**: requirements, specifications and formal models (shall cards, tables, state machines, properties, the scale model under test);
  - **blue #5b9dff**: the running system (vehicles, aircraft, robots, code);
  - **teal #3fd6c6**: testing and simulation (test sweeps, simulator windows, the tunnel's smoke lines);
  - **amber #ff9d4d**: the environment and its change; the countdown ring;
  - **red #ff6b7a**: defects, violations and hazards, always with a word or ✗, never colour alone;
  - **green #5fe08a**: the monitor, the shield and the baseline (high-assurance pieces); checked answers; the takeaway;
  - **gold #ffcf5c**: machine-learned parts (networks, trained policies, the learned controller);
  - **slate #b3bdd8**: people as roles (plain badges), prose documents, hardware.
- **Challenge chips** take their challenge's role colour: ① violet (requirements), ② amber (change), ③ gold (learning), ④ blue (building the system).
- **The wind-tunnel pictures are drawn flat,** in thin outlines of the same palette: the test section as a rounded glass box, smoke lines as thin teal streamlines, a sting holding the model, the balance readout as a small three-bar panel. No photographs, no logos.
- **Type:** Figtree for words, JetBrains Mono for statements and cells. Rounded cards with a thin bright top edge; the ground stays calm; the camera moves only where a slide's animation says so.
- **Chrome:** the kit's chapter pill top-left and segmented progress bar (8 segments, one per section), with a 1.4 s bumper at each section change, as in *No Better Than Its Parts*.

### Recurring elements
1. **The four challenge chips** ①–④. Built in S0-2; each challenge section opens with its chip moving to the top-left (S2-1, S3-1, S4-1, S5-1); all four return in S7-1 and S7-2.
2. **The green monitor probe.** A small green ring on a short stem, like a probe set into the flow: a high-assurance component watching. First small in S0-2; in full in S3-2, then S3-3, S4-6 (as the shield), S4-8, S6-1, S6-4 and S7-2.
3. **The loop.** The process drawn as a closed circuit, rounded corners with turning vanes as in a closed-return tunnel seen in plan, four stations on it. Faint in S0-2, built in S6-1, small in S6-4, and the recap's frame in S7-2.
4. **The test section.** A rounded glass box with flow from the left and teal smoke lines, where a model is tried. In S1-4 (the formal model on its sting), S3-1 (steady flow, then the open air) and S6-3 (each operation alone, then both together).
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s, on the three pause beats only (F11, F19, F29). Nothing else is in the top-right while it is up.

### Running examples (all from the source)
- **The "shall" statements:** "The system shall not maneuver if its remaining battery power is below an operator-specified threshold." "The system shall not begin a maneuver unless a specified time has passed since its last one."
- **The A-7 requirements:** a tabular requirements model for the flight program of the U.S. Navy's A-7 aircraft. Maintainers used it rather than the prose documents; it helped build the flight software of the A-6. In 1995, researchers at the U.S. Naval Research Laboratory gave the tables a state-machine meaning and a consistency checker found 17 missing cases and 57 places with two answers, after two independent teams had reviewed them by hand.
- **Driver assistance:** keeps the lane and the distance, can't handle surprises such as sunlight hiding an obstacle; people are poor monitors; fatal crashes have happened; one carmaker watches drivers with a camera and switches the system off.
- **The taxiing aircraft:** a deep network estimates the distance from the runway centerline from camera images; monitors, a monitor selector and a contingency manager step in when it becomes unreliable.
- **Cruise control and automatic parking:** each modeled and verified alone, then composed; a 2009 analysis of a semiautonomous car found eleven critical design defects.
- **The user interface in a demo:** required, or one option among many?

### Pause beats (4 s countdown ring each)
1. **S2.4, what the checker found.** *How many defects do you think it found?* *(Seventeen missing cases, and fifty-seven places where the tables gave two different answers. Seventy-four defects, in a document that two teams had already reviewed. Even the researchers were surprised.)*
2. **S4.3, why it's hard to trust.** A trained network passes every test on data it has never seen. *Why could it still fail once it's deployed?* *(First, nobody can see why it decides what it decides; deep networks are too complex for people to follow. Second, it's only as good as its training data, which can be incomplete, inconsistent, or mislabelled. Third, the world it works in will likely differ from the one it trained in. And fourth, if it keeps learning, you can't verify it once and be done: assurance has to continue for as long as it runs.)*
3. **S6.3, one operation at a time.** Cruise control is modeled, verified and validated; so is automatic parking. Both pass. *Is the car safe?* *(Not necessarily. Operations interact, and those feature interactions, a kind of emergent behavior, can break critical properties. So compose the models and check the combination. A 2009 analysis of a semiautonomous car did just that, and found eleven critical defects in its design.)*

---

## S0. Cold open (~1.0 min) *[§3.1, abstract; PDF p. 74]*

**S0.1: Out of harm's way**
- Autonomous systems are arriving everywhere: drones that deliver packages, ground vehicles that steer themselves and hunt for mines, spacecraft that repair satellites in geosynchronous orbit, where no person could go.
- They work faster and cheaper than people, and keep people out of harm's way.
- The catch, from a 2020 report on autonomy: “No good can come from autonomy without proper assurance.”

*Voiceover (recorded, F01, 27.68 s; cues s1 3.04 · s2 5.04 · s3 8.56 · s4 19.68):*
> Autonomous systems are arriving everywhere. {s1} Drones that deliver packages. {s2} Ground vehicles that steer themselves and hunt for mines. {s3} Even spacecraft that repair satellites in geosynchronous orbit, where no person could go. They can work faster and cheaper than people, and they keep people out of harm's way. {s4} But a 2020 report on autonomy put the catch in one line: no good can come from autonomy without proper assurance.

*Animation, slide S0-1 · Out of harm's way*
- On "Autonomous" (0.00 s) the frame divides into three wide bands, sky, ground and orbit, each a dim panel with a thin amber edge (*illustration*); at the left end of each band stands a small slate role badge, the person who used to do the job.
- s1 (3.04 s): in the sky band a blue drone draws in; on "deliver" (3.68 s) it flies a dotted route; on "packages." (4.00 s) a parcel drops at its end. s2 (5.04 s): in the ground band a blue tracked vehicle rolls in; on "steer" (6.16 s) its path bends round a rock by itself; on "hunt" (7.28 s) a detector arc sweeps ahead of it, and on "mines." (7.68 s) two small red markers ping in the soil, *mine*.
- s3 (8.56 s): in the orbit band Earth's limb curves along the bottom; on "repair" (9.96 s) a blue servicer docks with a satellite and swaps a panel; on "geosynchronous" (11.04 s) the arc is labelled *geosynchronous orbit*; on "person" (12.80 s) the orbit band's badge turns to a dashed outline, *no person could go*. On "faster" (14.88 s) and "cheaper" (15.68 s) two small tags set under the bands.
- **The device: the people lifted out of the bands.** On "keep" (17.72 s) the remaining two badges rise out of the sky and ground bands and settle, with the dashed third, on a calm strip under the bands, *out of harm's way*.
- s4 (19.68 s): the bands dim to a third; a red-edged quote card sets in the centre; on "2020" (20.08 s) its source line, *a 2020 U.S. research report*; on "no" (24.00 s) the quote writes word by word, “No good can come from autonomy without proper assurance.”; on "assurance." (26.72 s) the last word takes a green underline.

**S0.2: Four challenges**
- Four challenges: ① writing down precisely what it must do; ② keeping it safe when its world changes after deployment; ③ trusting the parts it learned from data; ④ choosing a development process.
- They come in order, and end in one process: small formal models, checked a little at a time, and a proven monitor watching the system once it runs.

*Voiceover (recorded, F02, 31.36 s; cues s1 4.24 · s2 7.92 · s3 12.64 · s4 15.92 · s5 19.60):*
> Assuring an autonomous system raises four big challenges. {s1} First, writing down precisely what it must do. {s2} Second, keeping it safe when its world changes after deployment. {s3} Third, trusting the parts it learned from data. {s4} And fourth, choosing a development process at all. {s5} We'll take them in order, and finish with one process that puts the answers together: small formal models, checked a little at a time, and a proven monitor watching the system once it runs.

*Animation, slide S0-2 · Four challenges*
- On "Assuring" (0.00 s) the title *Model a Little* sets small at the top; on "four" (2.32 s) four empty round sockets set in a row across the middle.
- s1 (4.24 s): chip ① (violet, recurring 1) drops into the first socket; on "writing" (5.04 s) its label writes under it, *write down what it must do*. s2 (7.92 s): chip ② (amber); on "keeping" (8.88 s) *stay safe when the world changes*. s3 (12.64 s): chip ③ (gold); on "trusting" (13.52 s) *trust what it learned*. s4 (15.92 s): chip ④ (blue); on "choosing" (17.04 s) *choose how to build it*.
- **The device: four chips gathered onto one loop.** s5 (19.60 s): on "finish" (21.12 s) a faint closed circuit (recurring 3, the loop) draws behind the row; on "together:" (23.60 s) the four chips leave their sockets and glide onto the loop, one to each station.
- On "small" (24.64 s) a small violet model card sets beside chip ①'s station; on "checked" (26.40 s) a small violet tick beside it; on "monitor" (28.80 s) the green monitor probe (recurring 2) clips onto the loop beside chip ②'s station, and on "watching" (29.36 s) its ring pulses once.

---

## S1. Words first (~2.9 min) *[§3.2; PDF pp. 75–79]*

**S1.1: Three kinds of system**
- Three quite different kinds of system get called autonomous.
- Tele-operated: driven directly by a person (a surgical robot, a remote-controlled vehicle). Automated: works largely unsupervised but preprogrammed, in controlled surroundings (an industrial robot packaging products). Truly autonomous: adapts on its own when conditions change.
- Those are still rare: a 2019 Rand Corporation forecast said systems that handle unexpected events safely may be a decade or more away.

*Voiceover (recorded, F03, 38.96 s; cues s1 6.00 · s2 13.60 · s3 23.20 · s4 29.36):*
> First, some words. Three quite different kinds of system get called autonomous. {s1} A tele-operated system is driven directly by a person, like a surgical robot or a remote-controlled vehicle. {s2} An automated system works largely unsupervised, but it's preprogrammed, like an industrial robot packaging products in controlled surroundings. {s3} A truly autonomous system goes further. It adapts on its own when its conditions change. {s4} Those are still rare. A 2019 Rand Corporation forecast said systems that handle unexpected events safely may be a decade or more away.

*Animation, slide S1-1 · Three kinds of system*
- On "Three" (2.00 s) three tall columns set side by side; on "autonomous." (4.64 s) a dim heading, *autonomous?*, spans all three.
- **The device: a tether that thins to nothing.** s1 (6.00 s): in the left column, on "tele-operated" (6.28 s) a blue vehicle and a slate operator console are joined by a thick solid tether; on "person," (8.96 s) a pulse runs down the tether and the vehicle moves with it; on "surgical" (10.20 s) and "remote-controlled" (11.60 s) two small captions set, *a surgical robot*, *a remote-controlled vehicle*.
- s2 (13.60 s): in the middle column, on "automated" (13.84 s) a blue industrial arm; its tether thins to a dotted line that ends in a program card clipped to it; on "preprogrammed," (17.68 s) the card's punched rows light once, in order; on "controlled" (21.52 s) boxes set on fixed marks round the arm, everything in its place, *controlled surroundings*.
- s3 (23.20 s): in the right column a blue rover with no tether at all; on "adapts" (26.24 s) the ground under it shifts (an amber contour moves, a boulder rolls in) and its path redraws round it; on "change." (28.56 s) the heading turns solid, *autonomous*, over this column only.
- s4 (29.36 s): on "rare." (30.32 s) the right column thins to a ghost; on "2019" (31.48 s) a time line starts under the columns at 2019, *Rand Corporation forecast*; on "decade" (37.52 s) it runs on to a bracket, *a decade or more away*, its far end dashed.

**S1.2: Hands on the wheel**
- Most of what's on the road today is automated, not autonomous. A driver-assistance system keeps a car in its lane and a safe distance from the car ahead, but can't handle surprises, like sunlight that hides an obstacle from its sensors; so the driver must keep their hands on the wheel.
- People are poor monitors, and fatal crashes have happened. One carmaker watches its drivers with a camera and switches the system off if they stop watching the road.
- From here on, "autonomous" means a system that does its job largely without people: even an airliner, for most of a flight.

*Voiceover (recorded, F04, 39.76 s; cues s1 4.64 · s2 10.56 · s3 19.12 · s4 31.12):*
> Most of what's on the road today is automated, not autonomous. {s1} A driver-assistance system can keep a car in its lane, and a safe distance from the car ahead. {s2} But it can't handle surprises, like sunlight that hides an obstacle from its sensors. So the driver must keep their hands on the wheel. {s3} The trouble is, people are poor monitors, and fatal crashes have happened. One carmaker now watches its drivers with a camera, and switches the system off if they stop watching the road. {s4} From here on, autonomous just means a system that does its job largely without people. Even an airliner counts, for most of a flight.

*Animation, slide S1-2 · Hands on the wheel*
- On "automated," (1.92 s) a top-down road strip runs across the lower half with a blue car in its lane (*illustration*). s1 (4.64 s): on "lane," (7.36 s) the two lane edges glow faint blue as the car's guides; on "distance" (8.64 s) a gap bracket to a car ahead sets and holds steady.
- s2 (10.56 s): on "surprises," (11.56 s) an amber glare from a low sun at the right edge washes over the car's sensor cone; on "obstacle" (14.00 s) a box on the road ahead turns to a dashed outline inside the glare, *hidden from the sensors*; on "hands" (17.68 s) a small steering-wheel icon by the car lights slate, *the driver must take over*.
- **The device: an attention trace that sags.** s3 (19.12 s): on "poor" (20.80 s) a slate trace starts along the bottom of the frame, *driver attention (illustration)*, drifting slowly down towards a dashed line, *watching*; on "fatal" (22.16 s) a small red label sets beside it, *fatal crashes have happened*, words only. On "camera," (26.96 s) a camera icon sets above the trace with a sight line to it; on "stop" (29.36 s) the trace dips under the dashed line and a switch by the car flips to *off*.
- s4 (31.12 s): the road dims; on "autonomous" (32.20 s) a definition card sets above it, *autonomous, from here on: does its job largely without people*; on "airliner" (37.28 s) a blue airliner silhouette with a flight bar beneath, most of its length shaded *runs itself*.

**S1.3: Critical, required, assured**
- A critical system: a malfunction could injure or kill someone, or destroy costly equipment. Many robots qualify; a payroll program doesn't.
- Requirements are the set of all acceptable implementations: not overspecified (ruling out good ones), not underspecified (letting in bad ones).
- A property must hold on every run; assurance is confidence that the system meets its requirements.

*Voiceover (recorded, F05, 34.88 s; cues s1 2.40 · s2 14.00 · s3 18.96 · s4 26.64):*
> Next, a few definitions. {s1} A critical system is one where a malfunction could injure or kill someone, or destroy costly equipment. Many robots qualify. A payroll program doesn't. {s2} A system's requirements are the set of all its acceptable implementations. {s3} So they shouldn't be overspecified, ruling out good implementations, or underspecified, letting in bad ones. {s4} A property is a statement that must hold on every run. And assurance is confidence that the system meets its requirements.

*Animation, slide S1-3 · Critical, required, assured*
- s1 (2.40 s): on "critical" (2.76 s) a blue robot card sets on the left with a red hazard triangle; on "destroy" (7.60 s) the triangle's label, *injure, kill, or destroy costly equipment*; on "robots" (9.76 s) a green ✓ *critical*; on "payroll" (11.56 s) a slate payroll card sets beside it and dims, *not critical*.
- **The device: a profile gauge for wing sections.** s2 (14.00 s): the cards slide away; on "requirements" (14.96 s) a violet gauge sets in the centre, a band shaped like a wing section with an inner and an outer edge (*illustration*); on "acceptable" (16.96 s) three blue wing-section profiles, each a little different, slide through the band one after another without touching it, *acceptable implementations*.
- s3 (18.96 s): on "overspecified," (19.76 s) the band narrows; on "good" (21.52 s) the next good profile catches an edge, which turns red, *a good one ruled out*. On "underspecified," (23.36 s) the band loosens past its first width; on "bad" (25.20 s) a bent profile (red) slides straight through, *a bad one let in*; the band settles back to its first width.
- s4 (26.64 s): on "property" (26.80 s) a violet line sets above the gauge, *property: holds on every run*; on "every" (29.44 s) five thin run traces draw beneath it, each staying above its level line; on "assurance" (31.00 s) a green needle gauge, *confidence*, sets on the right and on "meets" (33.36 s) rises to its mark, *requirements met*.

**S1.4: Verify, and validate**
- Formal methods are mathematics-based ways to describe systems and reason about them; a formal model has a precise meaning.
- Formal verification proves the model has the right properties (consistent, complete, safe). Validation asks a different question: is it the right model, the one the customer actually intends?
- A consistency checker checks coverage (no missing cases) and disjointness (no case with two answers). Other tools: model checkers, theorem provers, SMT solvers.

*Voiceover (recorded, F06, 39.92 s; cues s1 8.48 · s2 15.84 · s3 24.00 · s4 35.12):*
> Formal methods are mathematics-based ways to describe systems and reason about them. A formal model has a precise meaning. {s1} Formal verification proves that the model has the right properties: that it's consistent, complete and safe. {s2} Validation asks a different question. Is it the right model? Does it describe what the customer actually intends? {s3} One simple, automatic tool is a consistency checker. It checks for coverage, meaning no missing cases, and disjointness, meaning no case with two answers. {s4} Others include model checkers, theorem provers, and S-M-T solvers.

*Animation, slide S1-4 · Verify, and validate*
- On "Formal" (0.00 s) a heading sets top-left, *formal methods: mathematics-based description and reasoning*; on "formal" (5.68 s) the test section (recurring 4) draws across the left half and a violet scale-model aircraft, *a formal model*, sets on its sting; on "precise" (6.80 s) its outline sharpens from soft to crisp.
- s1 (8.48 s): on "proves" (9.84 s) a violet bracket under the test section, *verification: does the model have the right properties?*; on "consistent," (12.96 s), "complete" (14.00 s) and "safe." (14.72 s) three violet ticks set beside the model, one per word.
- **The device: the scale model against the full-size aircraft.** s2 (15.84 s): on "Validation" (15.84 s) the right half opens on a full-size aircraft silhouette in slate, far larger than the tunnel (*illustration*); on "right" (19.20 s) the scale model's outline lifts out of the tunnel and grows until it lies over the full-size one; on "customer" (21.44 s) a slate customer badge sets under it; on "intends?" (22.52 s) the two outlines part at the tail by a small red gap, *validation: is it the right model?*
- s3 (24.00 s): the silhouettes shrink away; on "consistency" (26.16 s) a strip of input cases lays along the bottom, segments tiling a line; on "coverage," (28.56 s) a gap between two segments flashes red, *missing case*; on "disjointness," (31.44 s) two segments slide into overlap and the overlap flashes red, and on "two" (33.76 s) it is labelled *two answers*.
- s4 (35.12 s): on "model" (36.00 s), "theorem" (37.20 s) and "S-M-T" (38.48 s) three tool labels set left to right above the strip: *model checkers*, *theorem provers*, *SMT solvers*.

**S1.5: It lives in the software**
- What needs assuring most is the software: it runs the sensors, the processing and the communications, and makes the critical decisions.
- Unmanned programs have traditionally focused on hardware, with the autonomy software added late, as an afterthought.
- So that's where assurance has to concentrate.

*Voiceover (recorded, F07, 19.68 s; cues s1 3.28 · s2 9.60 · s3 17.04):*
> And what needs assuring most is the software. {s1} It runs the sensors, the processing and the communications, and it makes the critical decisions. {s2} Yet unmanned programs have traditionally focused on hardware, with the autonomy software added late, as an afterthought. {s3} So that's where assurance has to concentrate.

*Animation, slide S1-5 · It lives in the software*
- On "software." (2.16 s) a blue vehicle cutaway outline sets on the upper half (*illustration*), with a small blue box in its middle, *software*.
- **The device: every lead runs into one box.** s1 (3.28 s): on "sensors," (3.84 s) a lead draws from a sensor pod to the box; on "processing" (4.64 s) a second from a processor; on "communications," (5.68 s) a third from an antenna; on "decisions." (8.40 s) the box's outline thickens and one arrow leaves it for the wheels, *makes the critical decisions*.
- s2 (9.60 s): a program time bar draws across the lower half; on "hardware," (12.40 s) a long slate segment fills most of it, *hardware*; on "late," (14.96 s) a short blue stub, *autonomy software*, is tacked onto its far end; on "afterthought." (15.92 s) the stub tips slightly askew.
- s3 (17.04 s): on "assurance" (17.84 s) green rays start in from the frame's edges; on "concentrate." (18.80 s) they meet in a ring round the software box.

---

## S2. ① Writing down what it must do (~4.0 min) *[§3.3.1, §3.4.1; PDF pp. 79–80, 84–86]*

**S2.1: The hardest part**
- Challenge one: writing down what the system must do.
- Fred Brooks, 1987: “The hardest single part of building a software system is deciding precisely what to build.” And nothing cripples a system more if it's done wrong.
- The autonomy community agrees: one researcher in 2016 called requirements “the biggest bottleneck” in autonomy; a 2020 report pointed to the “lack of actionable and unambiguous requirements”; in 2021 Admiral Michael Gilday told Congress the Navy must “get its requirements and systems right” before investing big in unmanned vessels.

*Voiceover (recorded, F08, 40.08 s; cues s1 4.40 · s2 17.36 · s3 25.48 · s4 30.72):*
> Challenge one: writing down what the system must do. {s1} In 1987, Fred Brooks put it bluntly: the hardest single part of building a software system is deciding precisely what to build. And nothing cripples a system more if it's done wrong. {s2} The autonomy community agrees. In 2016, one researcher called requirements the biggest bottleneck in autonomy. {s3} A 2020 report pointed to the lack of actionable, unambiguous requirements. {s4} And in 2021, Admiral Michael Gilday told Congress the Navy must get its requirements and systems right before investing big in unmanned vessels.

*Animation, slide S2-1 · The hardest part*
- On "Challenge" (0.00 s) chip ① (recurring 1) slides to the top-left; on "writing" (1.36 s) its caption, *writing down what the system must do*.
- **The device: one sentence echoed down thirty-four years.** s1 (4.40 s): on "1987," (4.56 s) a time axis draws along the bottom from 1987 to 2021; on "Brooks" (6.08 s) a quote card stands above 1987, *Fred Brooks, 1987*; on "hardest" (8.00 s) the quote writes, “The hardest single part of building a software system is deciding precisely what to build.”; on "precisely" (11.72 s) *precisely what to build* takes a violet underline; on "cripples" (14.36 s) a plain caption under the card, *nothing cripples a system more, if done wrong*.
- s2 (17.36 s): on "2016," (20.00 s) a smaller card stands above 2016 and a violet thread runs to it from the 1987 underline; on "bottleneck" (23.65 s) it reads “the biggest bottleneck”, *one researcher, on autonomy*.
- s3 (25.48 s): on "2020" (25.60 s) a card above 2020, *a 2020 report*; on "actionable," (28.04 s) it reads “lack of actionable and unambiguous requirements”, and the thread runs on to it.
- s4 (30.72 s): on "2021," (31.08 s) a card above 2021, *Admiral Michael Gilday, to Congress*; on "right" (36.96 s) it reads “get its requirements and systems right”; on "unmanned" (38.92 s) a caption under it, *before investing big in unmanned vessels*. The thread now runs through all four.

**S2.2: "Shall" statements**
- In practice, requirements are mostly written in natural language, often as "shall" statements (the two below).
- They're intuitive, but natural language is inherently imprecise and ambiguous.
- Alternatives: tables and finite state diagrams. With a precise mathematical meaning they become formal requirements models, which can be checked, by hand or by machine, for completeness and consistency; and engineers find them easy to read.

*Voiceover (recorded, F09, 42.00 s; cues s1 4.08 · s2 18.32 · s3 23.84 · s4 29.68):*
> In practice, requirements are mostly written in natural language. {s1} Often as shall statements. The system shall not maneuver if its remaining battery power is below an operator-specified threshold. The system shall not begin a maneuver unless a specified time has passed since its last one. {s2} They're intuitive. But natural language is inherently imprecise and ambiguous. {s3} So researchers proposed alternatives: tables, and finite state diagrams. {s4} Give them a precise mathematical meaning, and they become formal requirements models, which can be checked, by hand or by machine, for completeness and consistency. And engineers find them easy to read.

*Animation, slide S2-2 · "Shall" statements*
- s1 (4.08 s): on "shall" (4.88 s) a violet-edged paper card sets in the upper half; on "The" (6.40 s) the first statement types in mono, `The system shall not maneuver if its remaining battery power is below an operator-specified threshold.`; on "The" (12.72 s) the second, `The system shall not begin a maneuver unless a specified time has passed since its last one.`
- **The device: one word, two readings.** s2 (18.32 s): on "intuitive." (18.60 s) both lines brighten; on "imprecise" (21.60 s) the word `below` forks into two readings hanging under it, `<` and `≤` (*for example*); on "ambiguous." (22.84 s) `a maneuver` forks too, *any motion?* and *a planned turn?* (*for example*).
- s3 (23.84 s): on "tables," (26.56 s) the first statement's parts slide down into a small two-column table in the lower left (*for example*): `battery power` against `maneuver allowed?`, rows `below threshold | no` and `otherwise | yes`, and the fork under `below` closes into one reading; on "diagrams." (28.40 s) the second statement folds into a two-state diagram in the lower right, *ready* ⇄ *waiting*, with a timer edge back to *ready*.
- s4 (29.68 s): on "precise" (30.08 s) table and diagram take solid violet frames, *formal requirements models*; on "completeness" (37.44 s) a scan line passes down the table's rows, every case covered; on "consistency." (38.32 s) each of the diagram's edges lights once, one answer each; on "read." (41.52 s) a slate engineer badge sets between them.

**S2.3: The A-7 tables**
- The first notable requirements model was written for the flight program of the A-7, a U.S. Navy aircraft: tables, each defining a mathematical function, so reviewers could check that every function was complete and consistent.
- Its maintainers used it, rather than the older prose documents, whenever the flight software had to change; it even helped build the flight software of a similar aircraft, the A-6.
- The lesson: requirements are far easier to work out when the system already exists and you can study its documents and ask its maintainers.

*Voiceover (recorded, F10, 39.84 s; cues s1 7.12 · s2 16.56 · s3 25.52 · s4 30.00):*
> The first notable requirements model was written for the flight program of the A-seven, a U.S. Navy aircraft. {s1} Instead of prose, it used tables, each defining a mathematical function, so reviewers could check that every function was complete and consistent. {s2} Working engineers trusted it. The A-seven's maintainers used it, rather than the older prose documents, whenever the flight software had to change. {s3} It even helped build the flight software for a similar aircraft, the A-six. {s4} And it shows a general lesson: requirements are far easier to work out when the system already exists, and you can study its documents and ask its maintainers.

*Animation, slide S2-3 · The A-7 tables*
- On "requirements" (1.04 s) a violet document card sets in the centre, *requirements model*; on "A-seven," (4.16 s) a slate aircraft silhouette sets to its left, *A-7 (illustration)*; on "Navy" (5.68 s) its caption, *U.S. Navy aircraft: the flight program*.
- s1 (7.12 s): on "prose," (7.76 s) a stack of slate prose pages sets to the right; on "tables," (8.96 s) the violet card opens to a page of small tables; on "function," (11.36 s) one table lifts forward, conditions in its rows and one value per row (*illustration: the shape, not the content*); on "complete" (14.84 s) and "consistent." (15.60 s) two violet ticks set on its corner.
- **The device: the copy that gets thumbed.** s2 (16.56 s): on "trusted" (17.68 s) small paper tabs start to sprout from the table page's edge, one after another, as if in daily use; on "documents," (22.16 s) the prose stack greys and dulls, untouched; on "change." (24.80 s) one more tab.
- s3 (25.52 s): on "A-six." (28.96 s) a second, similar silhouette sets at the far right, *A-6 (illustration)*, and a copy of the table page slides across to it.
- s4 (30.00 s): on "lesson:" (31.20 s) a caption across the bottom, *far easier when the system already exists*; on "study" (37.04 s) a line runs from the A-7 to its documents; on "ask" (38.40 s) a slate maintainer badge sets beside the A-7.

**S2.4: What the checker found** *(pause beat)*
- Two independent review teams had inspected the A-7 tables by hand. In 1995, researchers at the U.S. Naval Research Laboratory gave the tables a precise meaning, as a state machine, and built a consistency checker for them.
- *How many defects do you think it found?* A 4 s countdown ring.
- Seventeen missing cases, and fifty-seven places where the tables gave two different answers: seventy-four defects in a document two teams had already reviewed.

*Voiceover (recorded, F11, 41.56 s; cues s1 6.32 · s2 18.00 · s3 23.04 · s4 27.64; pause 23.64–27.64):*
> Two independent review teams had inspected the A-seven tables by hand, looking for defects. {s1} Then, in 1995, researchers at the U.S. Naval Research Laboratory gave the tables a precise meaning, as a state machine, and built a consistency checker for them. {s2} They ran it over the tables. How many defects do you think it found? {s3} Your turn. `<gap 4>` {s4} Seventeen missing cases, and fifty-seven places where the tables gave two different answers. Seventy-four defects, in a document that two teams had already reviewed. Even the researchers were surprised.

*Animation, slide S2-4 · Pause: what the checker found*
- On "Two" (0.00 s) S2-3's table page (callback) opens to fill the frame as a grid of 24 × 12 cells (*illustration: not the real table's layout*); on "independent" (0.40 s) two slate reviewer badges set at the top-left; on "hand," (3.92 s) two slate magnifier sweeps cross the grid one after the other, each leaving a slate ✓ by its badge.
- s1 (6.32 s): on "1995," (7.04 s) the date sets at the bottom-left; on "state" (14.16 s) thin violet transitions link the cells, *a precise meaning, as a state machine*; on "checker" (16.64 s) a violet checker bar docks at the grid's left edge.
- s2 (18.00 s): on "ran" (18.24 s) the bar sweeps across the grid, leaving every cell it passes faintly marked but uncoloured, and comes to rest at the right edge by "found?" (21.88 s), when the question sets under the grid, *How many defects did it find?*
- s3 (23.04 s): on "Your" (23.04 s) *Your turn.* Pause, 23.64–27.64 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: holes and splits counted on the grid.** s4 (27.64 s): on "Seventeen" (27.64 s) seventeen cells empty into red-edged holes and a counter sets under the grid, *17 missing cases*; on "fifty-seven" (29.92 s) fifty-seven cells split diagonally, each half a different value, and a second counter, *57 with two answers*; on "Seventy-four" (34.12 s) the two counters slide together into *74 defects*; on "reviewed." (38.52 s) the reviewers' two ✓ fade to outlines.

**S2.5: Properties, and a model**
- Two complementary ways to write requirements formally: a set of properties P, each a mathematical formula (perhaps derived from the "shall" statements); and a requirements model S, say a state machine.
- A model can be checked for completeness; a set of properties, for any but the simplest system, is inherently incomplete. Ideally have both, and verify that the model satisfies every property.
- A state machine can be run: as a simulator, it lets a customer step through inputs and check the behavior is what they meant.

*Voiceover (recorded, F12, 37.92 s; cues s1 3.92 · s2 12.08 · s3 17.04 · s4 29.76):*
> There are two complementary ways to write requirements formally. {s1} One is a set of properties, call it P, each a mathematical formula, perhaps derived from those shall statements. {s2} The other is a requirements model, S: say, a state machine. {s3} A model can be checked for completeness. A set of properties, for any but the simplest system, is inherently incomplete. Ideally you have both, and verify that the model satisfies every property. {s4} And a state machine can be run. Turned into a simulator, it lets a customer step through inputs and check that the behavior is what they meant.

*Animation, slide S2-5 · Properties, and a model*
- On "two" (0.40 s) the frame splits into two halves, headed *P* on the left and *S* on the right.
- s1 (3.92 s): on "properties," (4.96 s) violet formula strips stack in the left half; on "P," (6.32 s) a bracket, *P: a set of properties*; on "formula," (8.32 s) the top strip shows its formula, `battery < threshold ⇒ ¬maneuver` (*for example*); on "shall" (10.56 s) a faint line runs from it to a ghost of S2-2's first statement.
- s2 (12.08 s): on "model," (13.60 s) a violet state machine of four states draws in the right half; on "S:" (14.24 s) its label, *S: a requirements model*.
- **The device: properties docked onto the model.** s3 (17.04 s): on "completeness." (18.32 s) every state of S shows an edge for every input and a closing ring draws round it, *can be checked complete*; on "incomplete." (23.52 s) gaps open between P's strips and a dashed space hangs below them, *never complete*; on "satisfies" (27.60 s) the strips lift and dock onto S one by one, the paths each one governs lighting green as it docks; the last docks on "property." (28.72 s).
- s4 (29.76 s): on "run." (31.04 s) a token sets on S's start state; on "simulator," (32.48 s) three slate input buttons set under S; on "step" (34.48 s) a customer badge presses them in turn and the token steps from state to state; on "meant." (37.36 s) a green ✓ by the badge.

**S2.6: Getting the requirements**
- Much easier if the system already exists, as the A-7 showed.
- For a brand-new system, agile development helps: short implement-and-test cycles with early customer feedback sharpen everyone's picture of what's required.
- Another approach, even for autonomous systems: interview experts and draw finite state diagrams from what they say; engineers find them easy to read and check, and they translate easily into a formal model that tools can check.

*Voiceover (recorded, F13, 35.84 s; cues s1 3.36 · s2 8.32 · s3 19.12 · s4 29.04):*
> So how do you get the requirements in the first place? {s1} As the A-seven showed, it's much easier if the system already exists. {s2} For a brand-new system, agile development helps: short implement-and-test cycles, with early customer feedback, sharpen everyone's picture of what's required. {s3} Another approach works well, even for autonomous systems: interview experts, and draw finite state diagrams of the required behavior from what they say. {s4} Engineers find those easy to read and check, and they translate easily into a formal model that tools can check.

*Animation, slide S2-6 · Getting the requirements*
- On "requirements" (1.48 s) an empty violet card sets in the centre, *requirements model*, with three routes leading into it from the left, the lower left and the right.
- s1 (3.36 s): on "A-seven" (3.68 s) S2-3's A-7 silhouette (callback) sets at the end of the left route; on "exists." (7.44 s) the route fills solid, *from an existing system*.
- **The device: a blurred picture that sharpens each cycle.** s2 (8.32 s): on "brand-new" (8.72 s) a frame sets on the lower-left route with a blurred blue shape inside, *the system, as pictured*; on "short" (12.16 s) a small loop arrow beside it, *implement · test*, turns once and the blur drops a step; on "feedback," (15.28 s) it turns again and the blur drops again; on "sharpen" (16.16 s) a third turn, and by "required." (18.16 s) the picture is sharp.
- s3 (19.12 s): on "interview" (22.88 s) two slate expert badges with speech bubbles set on the right route; on "draw" (24.48 s) words from the bubbles drop into pencil-grey states and arrows; on "say." (28.16 s) they make a rough finite state diagram.
- s4 (29.04 s): on "read" (30.80 s) a slate engineer badge with a ✓ sets beside it; on "translate" (32.44 s) the pencil lines straighten into crisp violet ones as the diagram flies into the central card; on "check." (35.28 s) the card's frame closes.

---

## S3. ② When the world changes (~1.9 min) *[§3.3.2, §3.4.2; PDF pp. 81, 86–87]*

**S3.1: The world won't sit still**
- Challenge two: change. For most traditional systems the environment is known in advance and stays put, so testing and other analysis quietly assume a fixed environment.
- For an autonomous system that assumption often fails: its environment is dynamic and changes after deployment, and its required behavior has to change with it.
- Less often, but just as hard: the requirements themselves change after deployment.

*Voiceover (recorded, F14, 34.80 s; cues s1 2.80 · s2 8.16 · s3 13.12 · s4 25.52):*
> Challenge two: change. {s1} For most traditional systems, the environment is known in advance and stays put. {s2} So testing and other analysis quietly assume a fixed environment. {s3} For an autonomous system, that assumption often fails. Its environment is dynamic, and it changes after the system is deployed. The system's required behavior has to change with it. {s4} Less often, but just as hard: the requirements themselves change after deployment. How do you keep assuring a system whose target keeps moving?

*Animation, slide S3-1 · The world won't sit still*
- On "Challenge" (0.00 s) chip ② (recurring 1) slides to the top-left; on "change." (1.52 s) its caption, *change*.
- s1 (2.80 s): the test section (recurring 4) spans the middle of the frame, a blue aircraft model on its sting and teal smoke lines streaming past in even parallels (*illustration*); on "known" (5.52 s) a tag on the tunnel wall, *flow: set in advance*; on "stays" (6.88 s) the lines hold their places, unchanging.
- s2 (8.16 s): on "testing" (8.48 s) a slate test-plan card clips to the tunnel's lower wall, *test plan*; on "fixed" (11.60 s) a line on it underlines amber, *assumes: steady flow*.
- **The device: out of the tunnel, into the open air. `whiteBalance`, the video's only one.** s3 (13.12 s): on "fails." (15.92 s) the tunnel walls slide away above and below and a light-grey open-air panel opens behind the aircraft, now drawn full-size; on "dynamic," (17.92 s) the white balance swings the panel's light from the tunnel's cool cast through to a warm one until "deployed." (20.64 s), and the smoke lines bend into gusts; on "required" (22.40 s) the aircraft's control surfaces deflect to follow the change.
- s4 (25.52 s): on "requirements" (28.00 s) a violet target ring sets ahead of the aircraft, *required behavior*; on "change" (29.44 s) it slides to a new place and the aircraft's heading line swings after it; on "moving?" (34.08 s) it slides once more.

**S3.2: Testing, proof, and a monitor**
- Today most defects are found by testing. It scales to huge systems, but it's largely ad hoc, so critical behaviors can go untested.
- Formal verification closes those gaps but is rarely used, partly because building the formal model takes so much manual effort.
- A promising middle way: runtime verification. A monitor watches the running system and its environment; when it spots a potential safety violation it reports the hazard or acts to remove it, handling hazards nobody predicted during development.

*Voiceover (recorded, F15, 38.72 s; cues s1 3.28 · s2 10.72 · s3 19.60 · s4 26.80):*
> Today, most defects are found by testing. {s1} Testing scales to huge systems, but it's largely ad hoc, so critical behaviors can go untested. {s2} Formal verification closes those gaps, but it's rarely used, partly because building the formal model takes so much manual effort. {s3} A promising middle way is runtime verification. A monitor watches the running system and its environment. {s4} When it spots a potential safety violation, it reports the hazard, or acts to remove it. That handles something neither testing nor proof can: hazards nobody predicted during development.

*Animation, slide S3-2 · Testing, proof, and a monitor*
- On "testing." (2.44 s) a wide field of the system's behaviours fills the middle band: many thin vertical bars, each as bright as the behaviour is common, a few bright, most faint (*illustration*).
- s1 (3.28 s): on "scales" (3.76 s) a teal test sweep runs the whole width of the field in one pass. **The device: what testing sees. `levels`, the video's only one.** On "ad" (6.84 s) the input black point rises over the field and every faint bar sinks to black, leaving only the common ones; on "untested." (9.56 s) the vanished bars' places outline in red dashes, *untested*.
- s2 (10.72 s): on "closes" (12.00 s) the black point drops back, every bar returns, and a violet frame closes round the whole field, *formal verification*; on "rarely" (14.00 s) the frame dims; on "manual" (18.20 s) a slate bar grows long beside it, *building the model: manual effort*.
- s3 (19.60 s): on "runtime" (21.20 s) the field folds into one live trace running left to right, the running system (blue); on "monitor" (23.48 s) the green monitor probe (recurring 2) sets above it; on "environment." (25.60 s) an amber trace, the environment, runs beneath, and the probe's two sight lines reach both.
- s4 (26.80 s): on "violation," (28.40 s) the system's trace bends towards a red marker; on "reports" (29.68 s) the probe flashes a small signal; on "acts" (30.96 s) it presses the trace back away from the marker; on "nobody" (36.56 s) a red shape enters from beyond the panel's edge, from outside anything the field held, and the probe meets it at the edge, *a hazard nobody predicted*.

**S3.3: Building a monitor**
- Three steps: write a formal model of what the monitor must do, and validate and verify it; synthesize executable code from it, automatically; build that code into the system.
- In operation, on a potential violation, the monitor can report it and let the system work out a fix (runtime monitoring), or fix the problem itself (runtime enforcement).
- The system does the everyday job; a small, high-assurance monitor guarantees safety. It's useful in testing, too.

*Voiceover (recorded, F16, 38.32 s; cues s1 3.20 · s2 9.04 · s3 14.08 · s4 17.76):*
> Building a runtime monitor takes three steps. {s1} First, write a formal model of what the monitor must do, and validate and verify it. {s2} Second, synthesize executable code from that model, automatically. {s3} Third, build that code into the autonomous system. {s4} In operation, if the monitor detects a potential violation, it can report it, and let the system work out a fix. That's runtime monitoring. Or it can fix the problem itself: runtime enforcement. The system does the everyday job, and a small, high-assurance monitor guarantees safety. It's useful in testing, too.

*Animation, slide S3-3 · Building a monitor*
- On "three" (1.92 s) three numbered stations set across the upper half, 1, 2, 3.
- s1 (3.20 s): on "formal" (4.40 s) a violet card sets at station 1, *the monitor: a formal model*; on "validate" (7.04 s) and "verify" (7.84 s) two violet ticks set on it.
- **The device: code pressed from the model. `emboss`, the video's only one.** s2 (9.04 s): on "synthesize" (9.84 s) the model card turns face down over a blank blue plate at station 2 and presses; on "code" (11.36 s) it lifts and the plate carries the code in relief, its lines raised in the shape of the model's states, for about 3 s; on "automatically." (12.80 s) the relief begins to settle into flat code lines.
- s3 (14.08 s): on "build" (14.88 s) the plate slides into a blue system outline at station 3; on "system." (16.72 s) it folds into the green monitor probe (recurring 2), now mounted on the system.
- s4 (17.76 s): on "violation," (20.40 s) a red mark on the system's path; on "report" (21.80 s) a two-position selector under the probe points to *monitoring: report it*, and an arrow runs to the system, *work out a fix*; on "itself:" (28.08 s) the selector flips to *enforcement: fix it*, and the probe nudges the path clear itself. On "everyday" (31.76 s) the system outline swells to show its size against the small probe, *the everyday job*; on "guarantees" (34.96 s) the probe's ring brightens, *guarantees safety*; on "testing," (37.44 s) a teal tag on the probe, *in testing, too*.

---

## S4. ③ Trusting what it learned (~5.1 min) *[§3.3.3, §3.4.3; PDF pp. 81–82, 87–89]*

**S4.1: Three ways to learn**
- Challenge three: machine learning, a key technology for autonomy (obstacle avoidance, navigation, recognizing images), used when a task can't be written as an algorithm, so data teaches the module what correct behavior looks like.
- Supervised: every training example comes with its answer (features like weight and colour, and the right object). Unsupervised: no answers; it finds patterns on its own.
- Reinforcement: the module acts in a model of its environment and collects rewards; training produces a policy, a map from states to actions that maximizes the total reward.

*Voiceover (recorded, F17, 41.92 s; cues s1 16.88 · s2 25.04 · s3 29.76):*
> Challenge three: machine learning, a key technology for autonomy, from obstacle avoidance and navigation to recognizing images. It's used when a task can't be written as an algorithm, so data teaches the module what correct behavior looks like. {s1} In supervised learning, every training example comes with its answer: features like weight and colour, and the right object. {s2} Unsupervised learning gets no answers, and finds patterns on its own. {s3} In reinforcement learning, the module acts in a model of its environment and collects rewards. Training produces a policy: a map from states to actions that maximizes the total reward.

*Animation, slide S4-1 · Three ways to learn*
- On "Challenge" (0.00 s) chip ③ (recurring 1) slides to the top-left; on "learning," (2.00 s) its caption, *machine learning*. On "obstacle" (5.28 s), "navigation" (6.76 s) and "images." (8.32 s) three small icons line up under it.
- On "algorithm," (11.92 s) a dashed code card sets centre, *no algorithm to write*; on "data" (13.20 s) gold example cards stream into a gold box beside it, *a learned module*.
- **The device: the same examples, with answers and then without.** s1 (16.88 s): on "supervised" (17.12 s) the example cards spread across the lower half, each showing *weight* and *colour* and a tag with its answer; on "answer:" (20.48 s) the tags brighten; on "object." (24.00 s) a gold boundary draws between the labelled groups.
- s2 (25.04 s): on "Unsupervised" (25.04 s) the tags peel off and fall away; on "patterns" (28.00 s) the untagged cards drift into clusters by themselves.
- s3 (29.76 s): the cards clear and a 5 × 5 grid of states sets in their place; on "acts" (31.92 s) a gold agent moves from cell to cell; on "rewards." (34.48 s) small reward marks gather in a tally at the side; on "policy:" (36.72 s) every cell takes an arrow, *a policy: states to actions*; on "maximizes" (39.92 s) the arrows turn to point along the richest path.

**S4.2: Four phases**
- Collect the data and prepare it: standardize it, fill gaps, and for supervised learning, label it.
- Train a model: decision rules, decision trees, or neural networks (nodes joined by weighted edges, in layers; a deep network has many layers).
- Evaluate it on data it hasn't seen, usually by testing, only rarely by formal verification. Then deploy it: today learning usually stops before deployment, but a module can keep learning as it runs, and then the model keeps changing in operation.

*Voiceover (recorded, F18, 39.76 s; cues s1 3.36 · s2 10.56 · s3 21.68 · s4 28.88):*
> Building a learned module takes four phases. {s1} Collect the data and prepare it: standardize it, fill gaps, and for supervised learning, label it. {s2} Train a model from it: decision rules, decision trees, or neural networks, nodes joined by weighted edges, in layers. A deep network has many layers. {s3} Evaluate the model on data it hasn't seen, usually by testing, only rarely by formal verification. {s4} Then deploy it. Today, learning usually stops before deployment. But a module can keep learning as it runs, and then the model keeps changing in operation.

*Animation, slide S4-2 · Four phases*
- On "four" (1.92 s) four column heads set across the top: *1 collect and prepare*, *2 train*, *3 evaluate*, *4 deploy*.
- **The device: a smoke-line picture becomes data. `halftone`, the video's only one.** s1 (3.36 s): under column 1, a teal smoke-line picture of a model in the tunnel (*illustration*); on "Collect" (3.36 s) the halftone breaks it into dots over about 3 s; on "standardize" (5.60 s) the dots snap to an even grid; on "fill" (6.76 s) the gaps fill with dimmer dots; on "label" (9.36 s) small tags set on a few dots, and a handful of dots slide aside, *held back*.
- s2 (10.56 s): under column 2, on "neural" (14.48 s) a gold network of three layers of nodes; on "weighted" (16.80 s) its edges take different widths; on "deep" (19.12 s) more layers slot in between until it runs long, *a deep network*.
- s3 (21.68 s): on "Evaluate" (21.68 s) the held-back dots move into column 3 and pass through the network; on "testing," (25.36 s) a teal tag, *tested*; on "formal" (26.96 s) a tiny violet tag beneath it, *rarely: formal verification*.
- s4 (28.88 s): on "deploy" (29.44 s) the network slides into a blue aircraft outline under column 4; on "stops" (32.32 s) its edge widths hold still; on "keep" (35.12 s) they start to shift again, and on "changing" (38.48 s) a caption sets, *keeps changing in operation*.

**S4.3: Why it's hard to trust** *(pause beat)*
- A trained network passes every test on data it has never seen. *Why could it still fail once it's deployed?* A 4 s countdown ring.
- Nobody can see why it decides what it decides; it's only as good as its training data (incomplete, inconsistent, mislabelled); the world it works in will likely differ from the one it trained in; and if it keeps learning, you can't verify it once and be done.

*Voiceover (recorded, F19, 43.16 s; cues s1 5.04 · s2 10.16 · s3 14.92 · s4 23.00; pause 10.92–14.92):*
> Say a trained network passes every test on data it has never seen. {s1} Why could it still fail once it's deployed? Try to name a few reasons. {s2} Your turn. `<gap 4>` {s3} First, nobody can see why it decides what it decides. Deep networks are too complex for people to follow. {s4} Second, it's only as good as its training data, which can be incomplete, inconsistent, or mislabelled. Third, the world it works in will likely differ from the one it trained in. And fourth, if it keeps learning, you can't verify it once and be done. Assurance has to continue for as long as it runs.

*Animation, slide S4-3 · Pause: why it's hard to trust*
- On "network" (0.72 s) S4-2's gold network (callback) sets in the centre; on "passes" (1.44 s) a teal bar under it fills to full, *unseen test data: every test passed*.
- s1 (5.04 s): on "fail" (6.08 s) the question sets above it, *Why could it still fail once deployed?*; on "reasons." (8.96 s) four blank answer lines set beneath.
- s2 (10.16 s): on "Your" (10.16 s) *Your turn.* Pause, 10.92–14.92 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: the network's knot.** s3 (14.92 s): on "nobody" (15.80 s) a thin "why?" line goes into the network and its edges multiply into a dense knot; on "decides" (17.16 s) the line comes back out empty, and the first answer line fills, *1 · nobody can see why it decides*; on "complex" (20.60 s) the knot tightens.
- s4 (23.00 s): on "training" (25.20 s) S4-2's data sheet (callback) slides in beside the network; on "incomplete," (26.76 s) holes open in it; on "inconsistent," (27.72 s) two dots take clashing tags; on "mislabelled." (29.04 s) one tag swaps, and the second line fills, *2 · bad data*. On "world" (31.24 s) two frames set side by side, *trained in* (teal) and *works in* (amber), their horizons at different heights, and the third line fills, *3 · a different world*. On "learning," (36.88 s) the network's edges start to shift; on "once" (38.44 s) a one-off violet tick fades; on "continue" (41.00 s) a green line runs on under everything to the right edge, and the fourth line fills, *4 · still learning: assurance must continue*.

**S4.4: Verifying a frozen network**
- One way to assure a learned module is formal verification, and it only works if learning stops before deployment.
- The approaches are similar: represent the network in a verification tool, either exactly or as an over-approximation that covers everything it could do, then check the properties you care about against that.
- Many techniques have been tried (SMT solvers, linear programming, abstract interpretation, reachability analysis); sometimes the results guide further training, to produce a better policy.

*Voiceover (recorded, F20, 36.00 s; cues s1 5.92 · s2 9.52 · s3 19.68 · s4 22.88):*
> So how do you assure a learned module? One way is formal verification. {s1} It only works if learning stops before deployment. {s2} The approaches are all similar. Represent the network in a verification tool, either exactly, or as an over-approximation that covers everything it could do. {s3} Then check the properties you care about against that. {s4} Many techniques have been tried, from S-M-T solvers and linear programming to abstract interpretation and reachability analysis. And sometimes the results guide further training, to produce a better policy.

*Animation, slide S4-4 · Verifying a frozen network*
- On "assure" (1.04 s) the gold network sets on the left; on "formal" (4.08 s) a violet frame draws round it, *formal verification*.
- s1 (5.92 s): on "stops" (7.44 s) its edges stop shifting and a pale frost rim forms round every node, *learning stopped*.
- **The device: the exact shape and its hull.** s2 (9.52 s): on "Represent" (11.68 s) the network collapses into the set of all its outputs, a jagged gold region on a plane in the right half (*illustration*); on "exactly," (14.72 s) its exact border draws; on "over-approximation" (16.36 s) a looser violet polygon draws round it; on "everything" (18.00 s) the space between the two shades faint violet, *covers everything it could do*.
- s3 (19.68 s): on "properties" (20.40 s) a red region sets close by, *unsafe outputs*; on "against" (21.80 s) a bracket measures the clear gap between the polygon and the red region, and a green ✓ sets on it, *the property holds*.
- s4 (22.88 s): on "S-M-T" (25.04 s), "linear" (26.40 s), "abstract" (27.84 s) and "reachability" (29.52 s) four technique labels set along the bottom; on "guide" (32.88 s) an arrow curves from the check back into the network, *results can guide retraining*.

**S4.5: Three tools**
- One tool turns a trained network controller into a formal model called a hybrid automaton, combines it with a hand-built model of the environment, and checks the combination (Verisig, on screen).
- Another works by simulation: when a property fails, the counterexample becomes new data for retraining (VerifAI, on screen).
- In reinforcement learning a safety shield can sit inside training: at every step it checks that the chosen action is safe; if it isn't, the policy isn't updated. The same idea could keep assuring a module that goes on learning after deployment.

*Voiceover (recorded, F21, 37.52 s; cues s1 2.40 · s2 13.12 · s3 20.56):*
> Three examples show the range. {s1} One tool turns a trained network controller into a formal model called a hybrid automaton, combines it with a hand-built model of the environment, and checks the combination. {s2} Another works by simulation. When a property fails, the counterexample becomes new data for retraining. {s3} And in reinforcement learning, a safety shield can sit inside training itself. At every step, it checks that the chosen action is safe. If it isn't, the policy isn't updated. The same idea could keep assuring a module that goes on learning after deployment.

*Animation, slide S4-5 · Three tools*
- On "Three" (0.00 s) three panels set side by side, numbered 1 to 3.
- s1 (2.40 s): panel 1, headed *Verisig*: on "controller" (4.40 s) a small gold network controller; on "automaton," (7.20 s) it morphs into a violet hybrid automaton, modes with flow arrows; on "environment," (10.24 s) an amber environment model plugs in beside it; on "combination." (11.76 s) one frame closes round the pair, and a violet tick sets on it.
- s2 (13.12 s): panel 2, headed *VerifAI*: on "simulation." (14.16 s) a teal strip of simulated frames plays; on "fails," (16.24 s) one frame turns red; on "counterexample" (17.20 s) it clips out and drops into a tray below, *new training data*.
- **The device: a gate inside the training loop.** s3 (20.56 s): panel 3: a gold training loop arrow; on "shield" (23.04 s) a green gate sets on it; on "step," (26.48 s) action dots travel round and through the gate; on "isn't," (30.16 s) a red action stops at the gate; on "updated." (31.96 s) the policy's update arrow stays grey for that step; on "after" (36.32 s) the gate is copied onto a small deployed-module icon beside the panel.

**S4.6: A shield at runtime**
- Runtime verification handles learned modules too, and is especially good for modules that keep learning while they run.
- Picture the system's state space with a safe area inside it. At each step the learned policy proposes an action; if it keeps the system where it can always stay safe, it goes ahead.
- If the next step could eventually lead into an unsafe area, an online shield steps in: a second, mathematically based policy chooses an action guaranteed to keep the system in the safe area.

*Voiceover (recorded, F22, 33.52 s; cues s1 8.00 · s2 12.00 · s3 19.84):*
> Runtime verification handles learned modules too, and it's especially good for modules that keep learning while they run. {s1} Picture the system's state space, with a safe area inside it. {s2} At each step, the learned policy proposes an action. If it keeps the system where it can always stay safe, it goes ahead. {s3} But if the next step could eventually lead the system into an unsafe area, an online shield steps in. A second policy, a mathematically based one, chooses an action that's guaranteed to keep the system in the safe area.

*Animation, slide S4-6 · A shield at runtime*
- On "Runtime" (0.00 s) a gold module and the green monitor probe (recurring 2) set side by side in the upper left; on "learning" (5.76 s) the module's edges shift.
- s1 (8.00 s): on "state" (8.96 s) a wide panel fills the frame below, the system's state space (*illustration*). **`outline`, the video's only one.** On "safe" (10.32 s) a green-tinted safe area fills inside the panel and the outline effect traces its edge over about 1.5 s; outside it the margin takes a faint red tint, *unsafe*.
- s2 (12.00 s): a blue point marks the system's state; on "proposes" (14.00 s) a gold arrow leaves it, the proposed step; on "always" (17.44 s) a fan of dashed continuations spreads from the arrow's tip, all inside; on "ahead." (19.20 s) the point moves along the arrow.
- **The device: the fan of futures.** s3 (19.84 s): on "next" (20.40 s) a new gold arrow; on "eventually" (21.20 s) its fan spreads and some of its tips reach the red margin, turning red; on "shield" (25.20 s) the probe drops onto the point as a green shield; on "second" (26.88 s) a green arrow replaces the gold one, its fan entirely inside; on "guaranteed" (30.72 s) the point moves along the green arrow.

**S4.7: Simplex**
- An advanced module (say, a learned one) is paired with a baseline module that does a similar job more simply, but with guaranteed behavior.
- When the advanced module violates the requirements, control switches to the baseline. In the original Simplex the baseline kept control from then on.
- Better: hand control back once the problem has been dealt with, with switching logic designed carefully so the system doesn't thrash back and forth.

*Voiceover (recorded, F23, 35.04 s; cues s1 3.36 · s2 12.64 · s3 18.08):*
> Another runtime approach is called Simplex. {s1} An advanced module, say a learned one, is paired with a baseline module that does a similar job more simply, but with guaranteed behavior. {s2} When the advanced module violates the requirements, control switches to the baseline. {s3} In the original Simplex, the baseline kept control from then on. But to get the benefits of the advanced module, it's better to hand control back once the problem has been dealt with. That switching logic has to be designed carefully, so the system doesn't thrash back and forth between the two.

*Animation, slide S4-7 · Simplex*
- On "Simplex." (2.00 s) the word sets as the heading.
- s1 (3.36 s): on "advanced" (3.52 s) a detailed gold module sets on the upper left; on "baseline" (7.36 s) a plain green module below it; on "guaranteed" (10.72 s) a ✓ on the green one. A control lever between them connects, through a single blue line, to the system on the right; it points at the gold module.
- s2 (12.64 s): on "violates" (13.92 s) the gold module's output line flashes red; on "switches" (16.08 s) the lever swings down to the baseline.
- s3 (18.08 s): on "original" (18.48 s) a small lock closes on the lever, *original Simplex: the baseline keeps control*; on "back" (26.32 s) the lock opens and the lever swings back to the gold module, *hand control back*.
- **The device: one threshold that chatters, split into two.** On "logic" (29.76 s) a trace of the advanced module's error runs along the bottom, wobbling about a single dashed threshold, and a ghost of the lever flickers each time it crosses; on "carefully," (31.16 s) the threshold splits into two lines, a band between them, *switch out at the upper, back at the lower (one way to do it, illustration)*; on "thrash" (32.88 s) the ghost stops: one clean switch.

**S4.8: A taxiing aircraft**
- Some architectures use several runtime monitors at once. In one demonstration, a deep network estimates how far a taxiing aircraft is from the runway centerline, from an on-board camera's images.
- Around it: several monitors, a monitor selector that picks which monitor applies at each step, and a contingency manager that decides whether the selected monitor has been violated and what to do. The selector and the manager were themselves formally specified, verified and synthesized.
- Together they detect when the network is no longer reliable or safety is threatened, and intervene.

*Voiceover (recorded, F24, 39.60 s; cues s1 4.96 · s2 14.40 · s3 33.52):*
> Some architectures go further, with several runtime monitors at once. {s1} In one demonstration, a deep network estimates how far a taxiing aircraft is from the runway centerline, using images from a camera on board. {s2} Around it sit several monitors, a monitor selector that picks which monitor applies at each step, and a contingency manager that decides whether the selected monitor has been violated, and if so, what to do. The selector and the manager were themselves formally specified, verified and synthesized. {s3} Together they detect when the network is no longer reliable, or safety is threatened, and intervene.

*Animation, slide S4-8 · A taxiing aircraft*
- On "several" (2.32 s) three green monitor probes (recurring 2) set in a row at the top.
- s1 (4.96 s): on "taxiing" (8.80 s) a taxiway seen from above fills the lower half, a slate dashed centerline down it and a blue aircraft taxiing (*illustration*); on "centerline," (10.72 s) a bracket from the aircraft's nose wheel to the centerline, *distance, estimated by a deep network*; on "camera" (13.00 s) an inset image sets at the right, the centerline as the nose camera sees it (*illustration*), feeding a gold network box whose output drives the bracket.
- s2 (14.40 s): on "monitors," (15.76 s) the three probes clip onto the estimate line; on "selector" (17.20 s) a selector box sets above them, and on "each" (19.76 s) its highlight hops from one probe to the next; on "contingency" (20.88 s) a manager box sets beside it; on "violated," (24.56 s) a pointer from the selected probe to the manager; on "do." (26.72 s) the manager's output arrow; on "formally" (29.92 s) selector and manager take violet frames, *formally specified, verified, synthesized*.
- **The device: the camera image falls apart. `pixelate`, the video's only one.** s3 (33.52 s): on "detect" (34.52 s) the inset image breaks into blocks over about 2 s, and the estimate bracket drifts off the aircraft's true distance; on "reliable," (36.24 s) the selected probe turns amber; on "intervene." (38.72 s) the manager's arrow lights and the aircraft eases to a stop on the centerline.

---

## S5. ④ Choosing a process (~1.8 min) *[§3.3.4, §3.5 intro, §3.5.1; PDF pp. 83, 89–90]*

**S5.1: A short history of process**
- Challenge four: what process should you use, and should formal methods be part of it?
- Until the late 1980s the waterfall dominated: finish and document each phase before the next (document-driven). In 1988 the V model added verification and validation to every phase; model-based systems engineering attached increasingly detailed models to each phase (model-driven); the spiral model added incremental development and risk management.
- Critics said waterfall delivered working code too late, resisted change and drowned in documents. In 2000 came agile: small releases, fast cycles with customer feedback, little documentation (test-driven). Most recently, DevOps folds the running system itself into an agile framework.

*Voiceover (recorded, F25, 56.24 s; cues s1 6.24 · s2 15.92 · s3 34.24 · s4 50.80):*
> Challenge four: what process should you use, and should formal methods be part of it? {s1} Until the late nineteen-eighties, the waterfall model dominated: finish and document each phase before starting the next. It's document-driven. {s2} In 1988, the V model added verification and validation to every phase, and model-based systems engineering attached increasingly detailed models to each phase. That's model-driven. The spiral model, the same year, added incremental development and risk management. {s3} Critics said waterfall delivered working code too late, resisted change, and drowned in documents. In 2000 came agile: small releases, fast cycles with customer feedback, and little documentation. Agile is test-driven. {s4} And most recently, DevOps folds the running system itself into an agile framework.

*Animation, slide S5-1 · A short history of process*
- On "Challenge" (0.00 s) chip ④ (recurring 1) slides to the top-left; on "formal" (3.92 s) its caption, *which process? with formal methods?*; a time axis draws along the bottom, *to the late 1980s*, *1988*, *2000*, *now*.
- **The device: one process shape morphing into the next.** s1 (6.24 s): on "waterfall" (8.16 s) a row of five phase boxes sets above the axis's left end, linked one way; on "document" (10.96 s) each box in turn drops a page beneath it as it finishes; on "document-driven." (14.32 s) a label, *document-driven*.
- s2 (15.92 s): on "V" (17.36 s) the row bends into a V over *1988*, verification arrows crossing between its arms; on "model-based" (21.84 s) each phase takes a violet model card, the cards growing more detailed from left to right; on "model-driven." (27.52 s) a label, *model-driven*; on "spiral" (28.96 s) a small spiral sets beside the V, its loops widening; on "risk" (32.80 s) an amber risk marker sets on each loop.
- s3 (34.24 s): on "late," (37.04 s) a red clock sets at the V's far end; on "drowned" (39.04 s) the pages pile up under it; on "agile:" (42.32 s) the shape collapses into a run of small, fast loops over *2000*; on "releases," (43.68 s) each loop drops a small blue release; on "test-driven." (49.52 s) a label, *test-driven*.
- s4 (50.80 s): on "DevOps" (52.00 s) the small loops stretch into one figure-eight over *now*, the running system (blue) in its right lobe; on "framework." (55.44 s) a label, *DevOps*.

**S5.2: Formal methods, inside models**
- Agile brought great practices (incremental development, short cycles, early customer feedback), but it almost eliminates requirements documents, specifications and models, the things that matter most for a safety-critical system.
- Even its champions admit it: in 2021 the head of the U.S. Air Force's DevOps efforts said software supporting nuclear vehicles should be developed separately. In 2018 one researcher proposed a marriage of formal methods and agile, with formal methods inside an agile process.
- The process here flips that: formal methods inside model-based systems engineering (89 % of embedded systems under development, in one 2018 study), then agile's best practices. Formal methods give assurance; agile shortens development time.

*Voiceover (recorded, F26, 54.56 s; cues s1 6.72 · s2 15.04 · s3 25.68 · s4 34.40):*
> Agile brought great practices: incremental development, short cycles, early customer feedback. {s1} But it almost eliminates requirements documents, specifications and models, the things that matter most for a safety-critical system. {s2} Even its champions admit it. In 2021, the head of the U.S. Air Force's DevOps efforts said software supporting nuclear vehicles should be developed separately. {s3} In 2018, one researcher proposed a marriage of formal methods and agile, with formal methods inside an agile process. {s4} The process we'll look at flips that. It puts formal methods inside model-based systems engineering, which is spreading fast: eighty-nine percent of embedded systems in one 2018 study. Then it borrows agile's best practices. Formal methods give assurance. Agile shortens development time.

*Animation, slide S5-2 · Formal methods, inside models*
- On "practices:" (1.20 s) an agile ring sets in the centre with three tags round it, *incremental*, *short cycles*, *early feedback*.
- s1 (6.72 s): on "eliminates" (7.44 s) three violet documents inside the ring, *requirements*, *specifications*, *models*, fade to dashed outlines; on "safety-critical" (13.31 s) a red caption beside them, *what matters most for safety*.
- s2 (15.04 s): on "champions" (15.60 s) a slate card sets at the right; on "2021," (17.36 s) its source, *head of the U.S. Air Force's DevOps efforts, 2021*; on "nuclear" (22.40 s) its line, *software supporting nuclear vehicles*; on "separately." (24.48 s) a small box splits away from the agile ring, *developed separately*.
- s3 (25.68 s): on "2018," (25.84 s) a violet *formal methods* box nests inside the agile ring; on "marriage" (28.32 s) a caption, *2018: formal methods inside agile*.
- **The device: the container turns over.** s4 (34.40 s): on "flips" (35.84 s) the ring and its contents turn over in 3D (the video's one CSS 3D flip) and land as a blue frame, *model-based systems engineering (MBSE)*, with the violet *formal methods* box inside; on "eighty-nine" (42.56 s) a bar beside it counts up to *89 % of embedded systems under development (one 2018 study)*; on "borrows" (47.36 s) the three agile tags clip onto the frame's edge; on "assurance." (51.20 s) a green label under the formal methods box, *assurance*; on "shortens" (53.04 s) a time bar under the agile tags shrinks, *shorter development*.

---

## S6. Model a little (~3.6 min) *[§3.5.2–3.5.5; PDF pp. 90–95]*

**S6.1: The loop**
- Engineers build small models of the required safety-critical behavior, including the environment. Each is formally verified and validated by the customer through simulation: loop one (model, analyze, repeat, composing small models into larger ones).
- With high confidence in the model, the code is produced, some synthesized straight from the model. Loop two is testing, including runtime verification; defects found fix the models or the code.
- The deployed system is watched by runtime verification for environmental behavior nobody foresaw: loop three. Loop four: data the running system collects about its environment updates the original assumptions, and through them the system itself.

*Voiceover (recorded, F27, 51.60 s; cues s1 2.40 · s2 9.28 · s3 20.88 · s4 34.16 · s5 43.28):*
> Here's the whole process as a loop. {s1} It starts with engineers building small models of the required safety-critical behavior, including the environment. {s2} Each model is formally verified, and validated by the customer through simulation. That's loop one: model, analyze, repeat, composing small models into larger ones. {s3} With high confidence in the model, the code is produced, some of it synthesized straight from the model. Loop two is testing, including runtime verification, and defects found there fix the models or the code. {s4} Then the system is deployed, and runtime verification keeps watching it, to handle environmental behavior nobody foresaw. That's loop three. {s5} And loop four: data the running system collects about its environment updates the original assumptions, and through them, the system itself.

*Animation, slide S6-1 · The loop*
- **The device: the loop drawn as a closed-circuit tunnel.** On "loop." (1.60 s) S0-2's faint loop (recurring 3, callback) returns and turns solid, a closed circuit with rounded corners and turning vanes, four stations on it (*illustration*).
- s1 (2.40 s): on "engineers" (3.24 s) a slate engineer badge sets at the first station; on "small" (4.16 s) small violet model cards set beside it; on "environment." (8.08 s) one amber card among them, *environment*.
- s2 (9.28 s): on "verified," (10.56 s) a violet tick on the cards; on "customer" (12.32 s) a slate customer badge with a small teal simulator window; on "one:" (14.88 s) a short arc ① closes round the first station and a teal tracer runs round it once; on "composing" (18.00 s) the small cards snap together into one larger card.
- s3 (20.88 s): on "code" (22.88 s) a blue code block sets at the second station; on "synthesized" (24.56 s) an arrow runs from the model straight into part of it; on "two" (27.20 s) arc ② closes round the third station, *testing*, with the green monitor probe (recurring 2) on it; on "fix" (32.08 s) two return arrows run back to the models and the code.
- s4 (34.16 s): on "deployed," (35.12 s) a blue operational system sets at the fourth station; on "watching" (37.68 s) a green probe on it; on "three." (42.32 s) arc ③ closes round it.
- s5 (43.28 s): on "four:" (43.68 s) the long return leg of the circuit lights amber from the operational system back to the environment card; on "assumptions," (48.40 s) the environment card rewrites its text; on "itself." (50.84 s) a single pulse sets off round the whole circuit.

**S6.2: Model a little**
- Three parts of the process come from agile. The first is the rhythm: a U.S. Navy rear admiral's summary of agile, "build a little, test a little, experiment a little, learn a lot", becomes "model a little, simulate a little, formally verify a little; learn a lot."
- The second is the customer: because the formal model is executable, a simulation comes almost for free; with a front end that looks like the real system, customers can check the behavior is what they intended.

*Voiceover (recorded, F28, 35.92 s; cues s1 3.04 · s2 14.28 · s3 22.32):*
> Three parts of the process come from agile. {s1} The first is the rhythm. A U.S. Navy rear admiral summed up agile like this: build a little, test a little, experiment a little, learn a lot. {s2} Here, it becomes: model a little, simulate a little, formally verify a little. Learn a lot. {s3} The second is the customer. Because the formal model is executable, a simulation comes almost for free. Give it a front end that looks like the real system, and customers can check whether the behavior is what they intended.

*Animation, slide S6-2 · Model a little*
- On "agile." (2.04 s) three slots set along the top, *from agile*. s1 (3.04 s): on "rhythm." (4.00 s) slot 1 fills, *the rhythm*; on "admiral" (6.24 s) a caption under the middle of the frame, *a U.S. Navy rear admiral, on agile*; on "build" (8.96 s) his line writes across the middle, *build a little, test a little, experiment a little — learn a lot.*
- **The device: three verbs swapped, one ending kept.** s2 (14.28 s): on "model" (15.84 s) *build* lifts out and *model* drops into its place in violet; on "simulate" (17.04 s) *test* gives way to *simulate*, in teal; on "formally" (18.48 s) *experiment* gives way to *formally verify*, in violet; on "Learn" (20.64 s) *learn a lot*, untouched, turns green.
- s3 (22.32 s): on "customer." (23.36 s) slot 2 fills, *the customer*; on "executable," (26.28 s) a violet model card sets in the lower half; on "simulation" (27.44 s) a teal simulator window opens out of it; on "front" (30.20 s) the window takes on a front panel shaped like the real system's (*illustration*); on "customers" (32.64 s) a slate customer badge sets in front of it, and on "intended." (35.12 s) a green ✓ by the badge.

**S6.3: One operation at a time** *(pause beat)*
- The third part is incremental development, producing small models instead of code. Model, verify and validate one safety-critical operation, like cruise control; then a second, like automatic parking. Both pass.
- *Is the car safe?* A 4 s countdown ring.
- Not necessarily: operations interact, and feature interactions, a kind of emergent behavior, can break critical properties. So compose the models and check the combination. A 2009 analysis of a semiautonomous car found eleven critical defects in its design.

*Voiceover (recorded, F29, 45.78 s; cues s1 5.68 · s2 12.80 · s3 17.04 · s4 19.76 · s5 24.50; pause 20.51–24.50):*
> The third is incremental development, producing small models instead of code. {s1} Start with one safety-critical operation, like cruise control. Model it, verify it, validate it. {s2} Then a second, like automatic parking. Verify that too. {s3} Both pass. Is the car safe? {s4} Your turn. `<gap 4>` {s5} Not necessarily. Operations interact, and those feature interactions, a kind of emergent behavior, can break critical properties. So compose the models, and check the combination. A 2009 analysis of a semiautonomous car did just that, and found eleven critical defects in its design.

*Animation, slide S6-3 · Pause: one operation at a time*
- On "incremental" (1.04 s) a caption sets at the top, *one operation at a time*; on "models" (3.68 s) a small violet model card beside it.
- s1 (5.68 s): the test section (recurring 4) sets in the lower left; on "cruise" (8.48 s) a violet model, *cruise control*, sets on its sting, teal smoke lines run clean past it, and a balance readout under it shows three bars in range; on "Model" (9.76 s), "verify" (10.56 s) and "validate" (11.60 s) three small ticks set by it.
- s2 (12.80 s): on "automatic" (14.08 s) a second test section in the lower right, *automatic parking*, its smoke clean and its readout in range; on "Verify" (15.52 s) its ticks.
- s3 (17.04 s): on "Both" (17.04 s) both readouts glow green; on "safe?" (18.80 s) the question sets above them, centred, *Is the car safe?*; the top-right corner stays empty for the ring
- s4 (19.76 s): on "Your" (19.76 s) *Your turn.* Pause, 20.51–24.50 s: the countdown ring (recurring 5) empties in the top-right corner. Nothing else moves.
- **The device: two models in one tunnel.** s5 (24.50 s): on "Not" (24.50 s) *Not necessarily.* replaces the question; on "interact," (26.90 s) the two models slide into one test section, one behind the other, and the first one's wake curls into the second; on "feature" (28.34 s) the curl turns red, *feature interaction*; on "break" (32.18 s) the shared balance readout jumps out of range, red; on "compose" (34.94 s) the two model cards snap into one, and on "combination." (37.18 s) a violet check runs over it; on "2009" (38.02 s) a caption, *a 2009 analysis of a semiautonomous car*; on "eleven" (42.90 s) a counter, *11 critical design defects*.

**S6.4: Three more pieces**
- Runtime verification, in testing and in operation, monitoring or enforcing.
- A precise requirements document built from the formal model and kept up to date: variables, data types, operations, properties and environmental assumptions. It fixes a weakness of agile: in a running demo you can't tell what's required from what just happened to be built. Is that user interface required, or one option among many?
- Product lines: families of related systems built from shared parts. From the second product on, a verified model pays for itself.

*Voiceover (recorded, F30, 40.32 s; cues s1 2.72 · s2 8.72 · s3 31.28):*
> Three more pieces complete the process. {s1} Runtime verification, in testing and in operation, monitoring or enforcing. {s2} A precise requirements document, built from the formal model and kept up to date: variables, data types, operations, properties, and environmental assumptions. It fixes a weakness of agile, too. In a running demo, you can't tell what's required from what just happened to be built. Is that user interface required, or one option among many? {s3} And product lines: families of related systems built from shared parts. From the second product on, a verified model pays for itself.

*Animation, slide S6-4 · Three more pieces*
- On "Three" (0.00 s) the loop (recurring 3) sets small on the left, three slots on the right. s1 (2.72 s): on "testing" (4.64 s) and "operation," (5.84 s) green probes (recurring 2) light at the loop's testing and operating stations (callback to S6-1); on "enforcing." (7.44 s) slot 1 fills, *runtime verification: monitor or enforce*.
- **The device: a document lifted out of the model.** s2 (8.72 s): on "document," (10.16 s) a ruled document card sets in the centre beside a violet model card; on "variables," (14.00 s), "types," (15.12 s), "operations," (15.68 s), "properties," (16.64 s) and "assumptions." (18.24 s) each word lifts out of the model and lands in the document as a section heading; on "demo," (22.80 s) a small running demo panel sets below with a few buttons; on "interface" (27.84 s) its button row outlines in dashes with a “?” beside it, *required, or one option among many?*
- s3 (31.28 s): on "product" (31.44 s) three aircraft variants, short, standard and stretched (*illustration*), set in a row on the lower right under one violet model card; on "shared" (35.04 s) their common parts light; on "second" (36.72 s) a cost bar for the model splits across the products; on "pays" (39.04 s) the second product's share drops below a dashed line, *pays for itself*.

**S6.5: What stands in the way**
- Formal methods have already worked on real systems: Esterel, the B-Method, Lustre, and the SCR toolset that grew up around the A-7 tables.
- For this process to become routine, barriers have to fall: the tools (quality, usability, robustness, professional maintenance); the foundations (a solid mathematical basis for the models engineers already build); training (most developers have none in formal methods).
- Fix those, and the biggest barrier should start to fall too: today's high cost of formal methods.

*Voiceover (recorded, F31, 40.24 s; cues s1 11.28 · s2 22.48 · s3 29.20 · s4 34.00):*
> Formal methods have already worked on real systems: Esterel, the B-Method, Lustre, and the S-C-R toolset that grew up around those A-seven tables, to name a few. {s1} But for this process to become routine, some barriers have to fall. First, the tools: their quality, usability and robustness, and their professional maintenance. {s2} Second, the foundations: the models engineers already build need a solid mathematical basis. {s3} Third, training: most developers have none in formal methods. {s4} Fix those, and the biggest barrier should start to fall too: today's high cost of formal methods.

*Animation, slide S6-5 · What stands in the way*
- On "worked" (1.68 s) a row of name labels starts along the top; on "Esterel," (3.52 s), "B-Method," (4.56 s), "Lustre," (5.52 s) and "S-C-R" (6.56 s) each sets in turn; on "A-seven" (8.80 s) a thread runs from *SCR* back to a thumbnail of the A-7 tables (callback to S2-3).
- **The device: barrier arms across one path.** s1 (11.28 s): a path draws across the middle, *routine use*; on "tools:" (16.48 s) a first barrier arm drops across it, *tools*; on "quality," (17.52 s) its sub-labels list one by one, *quality, usability, robustness, maintenance*, the last by "maintenance." (21.28 s).
- s2 (22.48 s): on "foundations:" (23.28 s) a second arm drops, *foundations: a solid mathematical basis for engineers' models*.
- s3 (29.20 s): on "training:" (30.00 s) a third arm drops, *training*.
- s4 (34.00 s): on "Fix" (34.00 s) the three arms lift one after another; on "biggest" (35.20 s) a fourth, larger arm comes into view further down the path; on "fall" (36.56 s) it begins to tilt up, only part way; on "cost" (38.48 s) its label, *today's high cost*.

---

## S7. Outro (~1.2 min) *[§3.6; PDF pp. 95–96]*

**S7.1: Two more challenges**
- Two more: people (how autonomous systems and humans interact), where formal methods have already cut defects in the interfaces of safety-critical medical devices; and security, where for decades formal methods have verified that critical systems keep sensitive information from leaking or being changed, and keep intruders out.
- Verifying the safety and security of autonomous systems, including how they interact with people, is extremely hard; it will take new research.

*Voiceover (recorded, F32, 34.32 s; cues s1 2.88 · s2 13.76 · s3 24.88):*
> Four challenges aren't the whole story. {s1} There's also people: how autonomous systems and humans interact. Formal methods have already cut defects in the interfaces of safety-critical medical devices. {s2} And security. For decades, formal methods have verified that critical systems keep sensitive information from leaking or being changed, and keep intruders out. {s3} But verifying the safety and security of autonomous systems, including how they interact with people, is extremely hard. It will take new research.

*Animation, slide S7-1 · Two more challenges*
- On "Four" (0.00 s) the four chips (recurring 1) set in a row along the top; on "story." (1.84 s) two dashed sockets open after them.
- s1 (2.88 s): on "people:" (3.52 s) a slate chip, *people*, fills the fifth socket; on "interfaces" (10.32 s) a medical-device front panel sets below it (*illustration*), and red defect marks on its controls fall away one by one.
- **The device: a sealed boundary.** s2 (13.76 s): on "security." (14.08 s) a slate chip, *security*, fills the sixth socket and a ring draws round a small store of data below it; on "leaking" (20.80 s) amber arrows from inside try to leave the ring and bounce back; on "changed," (21.84 s) a red edit arrow bounces off; on "intruders" (23.28 s) an arrow from outside bounces off.
- s3 (24.88 s): on "autonomous" (27.08 s) a bracket joins the two new chips to the four; on "hard." (31.68 s) the bracket turns dashed; on "research." (33.44 s) its label, *open: new research*.

**S7.2: Recap**
- ① Write requirements as formal models that tools can check and customers can simulate. ② Keep a small, proven monitor watching the running system, because its world will change.
- ③ Verify learned modules where you can, and shield them where you can't. ④ Build it all with formal methods inside model-based engineering, borrowing agile's best habits.
- The pieces exist; putting them together will take researchers and practitioners working on it together.

*Voiceover (recorded, F33, 30.16 s; cues s1 1.20 · s2 6.72 · s3 12.64 · s4 17.20):*
> In short. {s1} Write requirements as formal models that tools can check and customers can simulate. {s2} Keep a small, proven monitor watching the running system, because its world will change. {s3} Verify learned modules where you can, and shield them where you can't. {s4} And build it all with formal methods inside model-based engineering, borrowing agile's best habits. The pieces exist. Putting them together will take researchers and practitioners working on it together.

*Animation, slide S7-2 · Recap*
- **The device: each chip comes home to its station.** On "short." (0.24 s) the loop (recurring 3, callback to S6-1) sets in the centre with the four chips (recurring 1) waiting beside it.
- s1 (1.20 s): on "Write" (1.20 s) chip ① moves to the models station and a card opens, *checkable requirements models*; on "simulate." (5.60 s) a small teal simulator window beside it.
- s2 (6.72 s): on "Keep" (6.72 s) chip ② moves to the operating station beside the green probe (recurring 2), *a monitor at runtime*; on "change." (11.60 s) the probe's ring pulses once.
- s3 (12.64 s): on "Verify" (12.64 s) chip ③ moves to the code station, *verify learned parts*; on "shield" (15.36 s) a small green shield sets by it, *or shield them*.
- s4 (17.20 s): on "build" (17.36 s) chip ④ moves to the loop's centre, *formal methods inside MBSE, with agile habits*; on "pieces" (24.24 s) all four chips brighten together; on "researchers" (27.28 s) two slate badges set on either side, *researchers* and *practitioners*, and on "together." (29.36 s) lines from both reach the loop.

**S7.3: Title card**
- The motto, and the title: *Model a Little*.

*Voiceover (recorded, F34, 6.32 s; cues s1 4.96):*
> Model a little. Simulate a little. Formally verify a little. {s1} Learn a lot.

*Animation, slide S7-3 · Title card*
- On "Model" (0.00 s) *Model a little.* writes; on "Simulate" (1.36 s) *Simulate a little.* under it; on "Formally" (2.80 s) *Formally verify a little.*
- **The device: one smoke line.** s1 (4.96 s): on "Learn" (4.96 s) the three lines fade and the title *Model a Little* sets large; a single teal smoke line streams under it from left to right and lies smooth by "lot." (5.68 s).

---

## Appendix A: Facts and corrections

From the old outline's accuracy notes and check notes; every item that bears on the screen.
1. **Driver assistance (S1-2).** The source names Tesla's Autopilot and dates two fatal crashes to 2020; press reports place both on 29 December 2019. Neither the voice nor the screen names the brand or a date. What is kept is what the argument needs: the system can't handle surprises, people are poor monitors, fatal crashes have happened, and another maker (GM in the source) watches drivers with a camera. No brand appears on screen.
2. **The 2020 quote (S0-1)** is from the Computing Community Consortium report for the U.S. NITRD program; on screen: *a 2020 U.S. research report*.
3. **Quotes (S2-1).** Brooks 1987, on screen *Fred Brooks, 1987*, quoted exactly; "nothing cripples a system more if done wrong" is a paraphrase and is set without quotation marks. The 2016 phrase "the biggest bottleneck" (Rozier; not named) and the 2020 report's "lack of actionable and unambiguous requirements" are set with their quoted words only; the voice's "actionable, unambiguous" is its own spoken form. Admiral Michael Gilday's 2021 congressional testimony: "get its requirements and systems right".
4. **The A-7 numbers (S2-4):** 17 missing cases and 57 instances of non-determinism ("two different answers"), after two independent manual reviews; 1995. The total 74 is our sum. The grid of cells is an illustration, not the table's layout.
5. **SCR (S2-4, S6-5):** "researchers at the U.S. Naval Research Laboratory" is the source's own group, named as the voice names it; the screen never calls them the authors.
6. **The example readings and models (S2-2, S2-5)** (`<` or `≤`; *any motion?* or *a planned turn?*; the two-row table; *ready* ⇄ *waiting*; `battery < threshold ⇒ ¬maneuver`) are ours, labelled *for example*; the source gives only the two "shall" statements.
7. **Verisig and VerifAI (S4-5)** appear on screen; the voice describes them without naming them.
8. **The pause in S4-3** is our framing; the four answers are the source's reasons.
9. **The hysteresis band (S4-7)** is one common way to avoid thrashing, labelled *one way to do it, illustration*; the source says only that the switching logic must be designed carefully.
10. **The taxiing aircraft (S4-8):** the source's demonstration; the taxiway, the camera image and its breakup are illustrations of "no longer reliable".
11. **The 89 % figure (S5-2):** a 2018 survey of embedded systems under development; the source's typo "MSBE" is written MBSE.
12. **"Nuclear vehicles" (S5-2)** is the source's phrase for the Air Force DevOps lead's 2021 remark; kept as is.
13. **The rear admiral (S6-2)** is Rear Admiral James Kilby in the source; the voice doesn't name him, so the screen doesn't either.
14. **Eleven critical defects (S6-3):** a 2009 Carnegie Mellon thesis on a semiautonomous automotive system; on screen *a 2009 analysis of a semiautonomous car*.
15. **The process timeline (S5-1):** waterfall dominant until the late 1980s; 1988 the V model, MBSE and the spiral model; 2000 agile; then DevOps; as the source has it. The waterfall is drawn as a row, never as steps.
16. **Wind-tunnel pictures** (the test section, smoke lines, balance readouts, the scale model, the closed-circuit loop, the aircraft variants) are illustrations of the ideas, not records of any test, and are labelled so.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used in `narration/main/F*.txt`. Nothing here is to be re-recorded. No audio tags were used.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| A-7, A-6 | "A-seven", "A-six" | F10, F11, F13, F31 |
| SMT | "S-M-T" | F06, F20 |
| SCR | "S-C-R" | F31 |
| U.S. | "U.S." | F10, F11, F26, F28 |
| 17, 57, 74 | "Seventeen", "fifty-seven", "Seventy-four" | F11 |
| 89 % | "eighty-nine percent" | F26 |
| the late 1980s | "the late nineteen-eighties" | F25 |
| 11 | "eleven" | F29 |
| MBSE | not spoken; "model-based systems engineering" (F26), "model-based engineering" (F33) | F25, F26, F33 |
| DevOps | "DevOps" | F25, F26 |
| Simplex | "Simplex" | F23 |
| Esterel, B-Method, Lustre | as written | F31 |
| Verisig, VerifAI | not spoken (on screen only) | — |
| years (1987, 1995, 2009, 2016, 2018, 2019, 2020, 2021, 1988, 2000) | as numerals in the script, read as years | F01, F03, F08, F11, F25, F26, F29 |

## Appendix C: Build plan

A Remotion project in `products/model-a-little/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/who-owns-this/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Ring`), `src/chrome.tsx` (chapter pill, bumpers, segmented progress bar), `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out the Rust-only `src/rustkit.tsx` and that project's `scenes/`, `motifs.tsx` and `script.mjs`. **Swap `C` to the series palette** of `products/no-better-than-its-parts/video/src/kit.tsx`: bg #0a0f1f, panel #151c36, panel2 #1b2444, line #33406b, text #f1f4ff, dim #9eabd0, blue #5b9dff, slate #b3bdd8, teal #3fd6c6, gold #ffcf5c, amber #ff9d4d, violet #b08cff, red #ff6b7a, green #5fe08a. Chapter labels are the eight section names.
2. **Write `src/motifs.tsx`** for this video: the challenge chips (recurring 1), the monitor probe and its shield form (recurring 2), the loop as a closed circuit with stations and arcs ①–④ (recurring 3), the test section with sting, smoke lines and balance readout (recurring 4), the role badge (a circle and a shoulder line), and the gold network (layers, edge widths, the frost rim and the knot of S4-3). The countdown ring is the kit's `Ring` (recurring 5).
3. **Audio.** Copy `deck/audio/F01.mp3 … F34.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 34 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F34`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'27.60s'`, the word's start as written in this outline); a helper `at('satisfies', 27.60)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F11 has one 4.0 s gap, 23.641–27.638 s; F19 one, 10.919–14.916 s; F29 one, 20.506–24.503 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `whiteBalance` (S3-1, F14): on the open-air panel only, which must be light grey for the shift to show, temperature swung from about −0.6 to +0.6 over 17.92–20.64 s, then held as plain colour;
   - `levels` (S3-2, F15): on the behaviour field only, input black point raised from 0 to about 0.45 over 6.84–7.60 s, held to 10.40 s, then lowered back on "closes" (12.00 s) over 0.5 s; afterwards plain DOM;
   - `emboss` (S3-3, F16): on the plate layer only, 11.36–13.40 s, `amount` and `depth` ramped up and down over 8 frames at each end; its schema (`size`, `lineWidth`, `angle`, `lightAngle`) suggests it may draw its own ridges rather than raise the source, so check whether the code lines read in relief; if not, use it on a plate whose code is drawn as thick strokes;
   - `halftone` (S4-2, F18): on the smoke-line picture only, `dotSize` and `dotSpacing` ramped in over 3.36–6.30 s, then replaced by plain SVG dots;
   - `outline` (S4-6, F22): on the safe-area layer alone (it colours the whole alpha silhouette, so render the area opaque on its own layer and keep only the rim), `width` 0 → 6 over 10.32–11.80 s, then a plain SVG green stroke;
   - `pixelate` (S4-8, F24): on the camera inset only, `blockSize` ramped 1 → about 40 over 34.52–36.50 s and held to the end.
   **Their parameters are unchecked;** read each `.d.ts` before building and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line, no brand, no person named beyond the voice's two, every illustration labelled); then render to `out/model-a-little.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 21:45.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

### Build deviations (Remotion build, 2026-12-12)

- **whiteBalance (F14):** swung from −0.6 to **+1** (at +0.6 the warm end barely showed on the light grey panel); outside the window the panel holds plain colours sampled from the effect's own output (cool `#bccce4`, warm `#d8c8c0`). On the light panel the smoke, aircraft and target ring use darker shades of teal, blue and violet for contrast.
- **levels (F15):** as planned. Faint bars that sink to black also get thin red dashed outlines, so *untested* reads after the effect window.
- **emboss (F16):** the effect draws its own relief pattern over any opaque pixel rather than raising the source, so the plate's code is drawn as thick stroked bars; `size` 10, `lineWidth` 3, `amount`/`depth` ramped over 8 frames at each end. It reads as pressed texture on the code bars.
- **halftone (F18):** applied to the smoke picture wrapped in a CSS invert, with solid teal dots (`dotSize` 2 → 22, `dotSpacing` 3 → 26); handed to the plain SVG dots at 5.60 s ("standardize") instead of 6.30 s.
- **outline (F22):** `width` starts at 1, never 0, and the safe area under it is an opaque colour mix rather than a fading translucent fill (a translucent fill made the effect paint the whole area bright green at the start of the window).
- **pixelate (F24):** as planned.
- **Headline added:** F15 has the headline *Testing, proof, and a monitor*.
- **Illustrative labels:** F17's *object A* / *object B* tags carry *for example*; F21's automaton states show `ẋ = f(x)` as an illustration.
- **F27:** each loop gets a short text label beside its arc (*loop one … loop four*); the loop-four label sits under the circuit's bottom-left, since the interior is full. The environment card's rewrite reads *updated*.
- **F29:** small added labels *both pass* and *a critical property breaks*; "the two model cards snap into one" is drawn as two violet frames round the models merging into one frame, with the violet check running along its top.
- **F30:** the cost bar starts under the first product, splits into two equal shares, then the second product's share halves below the dashed line and the third takes the rest.
- **F31:** training's sub-label is *most developers have none*.
- **F32:** labels *fewer interface defects*, *sensitive data*, *leaking*, *changed*, *intruders*.
- **F05 / F06:** the robot and payroll cards leave at 14.60 s (not 14.00 s) and F06's tunnel and aircraft fade over 1.6 s from s3, so no still lands on an empty frame.
- No shared kit file was changed; everything local is in `video/src/motifs.tsx`.

## Appendix D: Decisions

- **Title.** *Model a Little*, the old deck's title, kept: the recorded voice ends on its motto (F34). The old outline's alternatives (*Assured by Design*, *A Monitor That Never Blinks*) are dropped.
- **Recorded lines that break a rule:** none. F02's "We'll take them in order" and F26's "The process we'll look at flips that" point only within this video. F08 names Fred Brooks and Admiral Michael Gilday; both stay, and no one else is named. F11's "researchers at the U.S. Naval Research Laboratory" names an organization, not the authors as authors.
- **The old outline's open decisions, settled:**
  - The title is *Model a Little* (above).
  - The driver-assistance system stays unnamed, as recorded (F04); no brand on screen (Appendix A.1).
  - Length: S2.6 (one meaning, many tools) and S2.7 (two classic frameworks) were cut before recording and stay cut; the SCR toolset survives as one clause in S6-5; the names Parnas, Zave and Jackson never appear.
- **On screen versus the old reveal.js deck.** The old deck was the storyboard's sketches (`storyboard/frames.js` `svg`) revealed step by step on its cues, in the older palette (#16181d ground, pastel shapes). The remake redraws everything in the series palette, with one device per slide:
  - The old lilac/blue/teal/amber/red/green/gold/paper-grey code is kept in meaning but mapped onto the series colours (violet, blue, teal, amber, red, green, gold, slate).
  - The old "person" icons become plain role badges with no faces.
  - The old factory arm "in a cage" (S1-1) becomes an arm among fixed marks, to avoid *No Better Than Its Parts*' cage.
  - The old regions of acceptable implementations (dots) become a wing-section gauge (S1-3), to avoid the cloud of candidate systems.
  - The old tables-of-functions sketch becomes a grid of 24 × 12 cells for the checker's count (S2-4), labelled as not the real layout.
  - The old green shield badge becomes the monitor probe (recurring 2), with its shield form only in S4-6 and S7-2.
  - The old loop diagram becomes a closed-circuit drawing with turning vanes, the one place the wind tunnel shapes a diagram.
  - The old Kilby attribution on screen is dropped: the voice says only "a U.S. Navy rear admiral".
  - The waterfall is a row of phases, never a staircase.
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `whiteBalance` the light of a different world after deployment, `levels` the rare behaviours testing never sees, `emboss` code pressed from a model, `halftone` the world turned into data, `outline` the safe area's border, `pixelate` an input going unreliable. The one CSS 3D flip is S5-2's container turning over.
- **Pause beats.** All three are recorded with `<gap 4>`; the questions and answers are the recorded ones. S2-4's answer counts the defects on the grid; S6-3's answer is the one slide where two models meet in one tunnel.

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | Source (PDF pages of `material/verif-auto-sys.pdf`) |
|---|---|---|---|
| F01 | S0.1 | S0.1 Out of harm's way | §3.1, abstract; p. 74 |
| F02 | S0.2 | S0.2 Four challenges | §3.1; p. 74 (process: pp. 89–90) |
| F03 | S1.1 | S1.1 Three kinds of system | §3.2.1.1; pp. 75–76 |
| F04 | S1.2 | S1.2 Hands on the wheel | §3.2.1.1; p. 76 (corrected, A.1) |
| F05 | S1.3 | S1.3 Critical, required, assured | §3.2.1.1–3.2.1.2; pp. 75, 77 |
| F06 | S1.4 | S1.4 Verify vs validate | §3.2.1.2; pp. 77–78 |
| F07 | S1.5 | S1.5 It lives in the software | §3.2.3; p. 79 |
| F08 | S2.1 | S2.1 The hardest part | §3.3.1; pp. 79–80 |
| F09 | S2.2 | S2.2 "Shall" statements | §3.3.1; p. 80 |
| F10 | S2.3 | S2.3 The A-7 tables | §3.3.1; p. 80 |
| F11 | S2.4 | S2.4 What the checker found (pause 1) | §3.4.1.1; p. 84 |
| F12 | S2.5 | S2.5 Properties and a model | §3.4.1.1; pp. 84–85 |
| F13 | S2.6 | S2.8 Getting the requirements | §3.4.1.3; p. 86 |
| F14 | S3.1 | S3.1 The world won't sit still | §3.3.2; p. 81 |
| F15 | S3.2 | S3.2 Testing, proof, and a monitor | §3.4.2; p. 86 |
| F16 | S3.3 | S3.3 Building a monitor | §3.4.2; pp. 86–87 |
| F17 | S4.1 | S4.1 Three ways to learn | §3.3.3; p. 81 |
| F18 | S4.2 | S4.2 Four phases | §3.3.3; pp. 81–82 |
| F19 | S4.3 | S4.3 Why it's hard to trust (pause 2) | §3.3.3; p. 82 |
| F20 | S4.4 | S4.4 Verifying a frozen network | §3.4.3.1; p. 87 |
| F21 | S4.5 | S4.5 Three tools | §3.4.3.1–3.4.3.2; pp. 87–88 |
| F22 | S4.6 | S4.6 A shield at runtime | §3.4.3.2; p. 88 |
| F23 | S4.7 | S4.7 Simplex | §3.4.3.2; pp. 88–89 |
| F24 | S4.8 | S4.8 A taxiing aircraft | §3.4.3.2; p. 89 |
| F25 | S5.1 | S5.1 Fifty years of process | §3.3.4; p. 83 |
| F26 | S5.2 | S5.2 Formal methods inside models | §3.3.4, §3.5, §3.5.1; pp. 83, 89–90 |
| F27 | S6.1 | S6.1 The loop | §3.5.2; pp. 90–91 |
| F28 | S6.2 | S6.2 Model a little | §3.5.3.1–3.5.3.2; p. 92 |
| F29 | S6.3 | S6.3 One operation at a time (pause 3) | §3.5.3.3; pp. 92–93 |
| F30 | S6.4 | S6.4 Three more pieces | §3.5.4; pp. 93–94 |
| F31 | S6.5 | S6.5 What stands in the way | §3.5.5; pp. 94–95 |
| F32 | S7.1 | S7.1 Two more challenges | §3.6; pp. 95–96 |
| F33 | S7.2 | S7.2 Recap | §3.6; p. 96 |
| F34 | S7.3 | S7.3 Title card | §3.5.3.1 (the motto); p. 92 |

Not used, as in the old outline (cut before recording): S2.6 (one meaning, many tools; SysML vs the user manual) and S2.7 (the four-variable model; the Machine and the World). The source's editorial note is dropped.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (challenge chips, monitor probe, loop, test section, countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | three hazard bands filled by machines; the people lifted out to a safe strip | — |
| S0-2 | four chips gathered from sockets onto one loop | — |
| S1-1 | a tether that thins from cable to program card to nothing | — |
| S1-2 | a driver-attention trace that sags below "watching"; the switch off | — |
| S1-3 | a wing-section profile gauge, narrowed and loosened | — |
| S1-4 | the scale model in the tunnel laid against the full-size aircraft; a case strip with a gap and an overlap | — |
| S1-5 | every lead running into one software box; the afterthought stub | — |
| S2-1 | one sentence echoed down a time axis, a thread through four quote cards | — |
| S2-2 | one word forking into two readings; statements folding into a table and a diagram | — |
| S2-3 | the thumbed table copy and the dulled prose stack; a copy sent to the A-6 | — |
| S2-4 | holes and splits counted on the grid after two reviewers' sweeps (pause ring) | — |
| S2-5 | property strips docked onto the state machine; a token stepped by a customer | — |
| S2-6 | three routes in; a blurred picture sharpening each cycle; pencil states straightened | — |
| S3-1 | out of the tunnel into the open air, the light itself changing; a target that moves | `whiteBalance` |
| S3-2 | the behaviour field with its rare bars sunk to black; a hazard from beyond the field | `levels` |
| S3-3 | the model pressed into a plate as a die, code in relief; a monitoring/enforcement selector | `emboss` |
| S4-1 | the same examples with answers, then without; a policy grid of arrows | — |
| S4-2 | a smoke-line picture broken into data dots; a network grown deep | `halftone` |
| S4-3 | the network's knot that a "why?" line can't get through; four answer lines (pause ring) | — |
| S4-4 | the frozen network; its output set and the looser hull that covers it | — |
| S4-5 | automaton morph; a failing frame dropped into a training tray; a gate inside the training loop | — |
| S4-6 | the fan of futures from each proposed step, inside the traced safe area | `outline` |
| S4-7 | a control lever; one chattering threshold split into a band | — |
| S4-8 | the taxiway with selector highlight hopping; the camera inset breaking up | `pixelate` |
| S5-1 | one process shape morphing along a timeline: row, V, spiral, small loops, figure-eight | — |
| S5-2 | a container turned over in 3D: formal methods inside agile becomes formal methods inside MBSE | — |
| S6-1 | the loop drawn as a closed-circuit tunnel, its four arcs closing (callback S0-2) | — |
| S6-2 | three verbs swapped in the motto, one ending kept; a simulator taking the real system's face | — |
| S6-3 | each model alone in its tunnel, then two in one tunnel, the wake curling red (pause ring) | — |
| S6-4 | section headings lifted out of the model into a document; a product family sharing one model | — |
| S6-5 | barrier arms across one path, three lifted, the cost arm only starting to rise | — |
| S7-1 | two dashed sockets filled; arrows bouncing off a sealed boundary | — |
| S7-2 | each chip coming home to its station on the loop (callback S6-1) | — |
| S7-3 | the motto in three lines; one smoke line under the title | — |
