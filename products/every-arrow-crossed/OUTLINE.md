# Every Arrow Crossed
### How autonomy breaks the testers' double-V, and the twenty-seven questions left open
*An explainer for Chapter 2, "Verification Challenges", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026): chapter by M. Seto, J. Sustersic, S. Redfield and D. Sofge, book pp. 25–49 (PDF pp. 47–71). Production metadata only: neither the screen nor the voice cites it.*

A rendered video (Remotion, 1920×1080) of 36 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 36 files `F01.mp3` … `F36.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the authors", "the editors", "this section", "Part II", "Chapter 3", a figure or table number, or a section number; tags like *[§2.2.4; PDF p. 51]* are production notes only. The source's chapter mappings for each challenge (and its cross-reference table) are dropped; where it says a challenge is unsolved or has no existing solution, the screen says so. The recorded voice never points outside the video (Appendix D).
- **No people.** The recorded voice names none. "Users", "operators", "the designer", "developers", "the people verifying it" and "someone writing the specification" are roles. Carnegie Mellon's Software Engineering Institute (F03) is an institution, credited once in a dim caption as the diagram's origin. Anything drawn is a diagram, a vehicle, a robot, a building outline or a fire-station prop, never a figure.
- **Forward references are dropped** on screen. The voice's own signposts stay inside the video ("Here's the plan", "Let's take them one at a time", "Here they are, briefly").
- **Facts exactly as the old outline has them,** with its corrections applied (Appendix A): the diagram is credited to the *Software* Engineering Institute; the 64 / 1,048,576 / about 1.1 trillion counts are labelled *for example*; "unsolved" or "no answer yet" appears only on challenges 4, 11, 18, 19, 20 and 26; the challenge–assumption links in S12-1 are only those the source states. Anything drawn that is not a real record is labelled: the robots, vehicles, the drill yard and every fire-station prop (*illustration*); the factor dials and the counts (*for example*); the logbook entries and the console's message log (*sketch*).
- **The voiceover is fixed.** Same 36 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (9.52 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "gravel" (13.16 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S4.1, F12; S5.1, F16; S11.2, F29), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a design-phase model is checked against, what a broken assumption takes out of the diagram, why a run that passes in the yard fails on the call, why the same test gives two answers, where a vehicle really is, what a month in the field does to an acceptance test, what each open challenge asks. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S4-2 recalls S4-1's logbook; S5-2 recalls S5-1's leaning robot; S8-1 recalls S3-1's flame and S3-3's haze; S10-3 recalls S3-1's flame; S10-1 and S11-3 recall S3-2's drill yard; S11-5 recalls S5-1's drifting map; S12-1 and S13-1 recall S10-2's probes; S12-2 recalls S12-1's question card; S13-1 also recalls S6-1 and S7-1).
  - The metaphor world of this video is **a fire station and its drill yard**: the bay door that rolls up on something new; the drill yard's clean concrete against the gravel of a real call, the call that differs from every drill; the fire triangle that becomes a triangle of platform, environment and designed behavior; the hose lay with a gauge only at the pump; the station logbook; the dispatch console; the inspection tag punched on acceptance; the roll call down the status board; the drill tower that stands for a real building; standard hose couplings; the pre-incident plan; the call card; a braided rescue rope; the hose test that only says pass; the adjustable nozzle. Plain diagram motion (the double-V, tables, timelines, traces, the tornado chart) needs no world. Nothing is borrowed from the other worlds of these four videos (a deep-sea dive, a wind tunnel, a map room) or of earlier videos (control tower, search parties, workshop, recording studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail, camp, market stall, piano tuner, classroom, canal locks, moving house, bike-share, film cutting room, architect's office, driving school, lost-property office, coin sorting, restaurant, greenhouse, ship at sea, building site, tailoring, orrery, watchmaker's cutaway).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, plate dispenser, *VERIFIED* stamp or rows of status chips; nothing from *No Better Than Its Parts* (no capability cards, no interval bars, no cloud of candidate systems, no robot leaving a cage, no grid with a few tested cells lit, no scatter plots, no lawnmower path). "Pass / fail" is the main idea of one slide only (S10-3, the hose test that only says pass).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Use the whole frame, lower half included; annotations sit outside cards; moving things never cross text.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `gridlines` (S3-3, F11): the grid of situations, its cells shrinking from 64 to a haze of about a trillion: state space explosion;
    - `blur` (S4-3, F14): a vehicle's true position put out of focus beside its own sharp report: no ground truth;
    - `scanlines` (S4-4, F15): the dispatch console's screen scanning while a message that will never arrive is waited for: latency and dropouts;
    - `skew` (S5-1, F16): the robot that learned in the field leaning away from the outline of the one that was accepted: fundamentally different;
    - `dropShadow` (S8-2, F21): a black box known only by the teal shadow it throws: a model built from observations alone;
    - `zigzag` (S9-2, F23): the path between specifying and designing, winding back and forth instead of running straight: no clean line.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:31.1 of recorded speech (1171.1 s over 36 frames, including the three 4 s pauses), about **19:55** with ~0.65 s per scene for tails and gaps. 14 sections, 36 slides. |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what testing and requirements are. No robotics background is needed. |
| **Thesis** | The usual worries of verification (requirements, structure, evidence, upkeep) are not special to autonomy. What is special is that autonomy breaks the assumptions under the process testers rely on. The double-V diagram makes that visible. Eight assumptions fail: specification, analysis tools, emergent behavior, the unknown unknowns and state space explosion, reproducibility, ground truth, communication latency and learning. Mark each failure on the diagram and almost every arrow is crossed out. So the open problems can't be organized around the V. They regroup into twenty-seven research challenges in four areas: models, abstraction, testing and tools. Underneath many of them sits one fundamental question: how to produce test sets that reveal the boundaries and faults in a vast state space. It's hard, but not unsolvable. |
| **One-line answer** | Autonomy breaks the assumptions under the testers' double-V, so verification has to be rebuilt around twenty-seven open questions, starting with how to choose tests that reveal where a system's boundaries and faults are. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Double-V**: a testers' version of the V model. The downward stroke holds the design-phase models, the upward stroke the built system, and every item on both strokes has its own tests; dotted links tie each tested model to what is built from it.
- **Verification** (did we build the system right?) vs **validation** (did we build the right system?).
- **Specification** / **requirements**.
- **Emergent behavior**: an unexpected interaction between the platform, the environment and the designed behavior that changes what the system does in a way nobody planned.
- **Unknown unknowns**: the factors in the environment we assumed don't matter, and left out.
- **State space explosion**: too many combinations of situations to test an adequate fraction.
- **Race condition**: whichever message arrives first decides what happens.
- **Ground truth**: what actually happened, as opposed to what the system reports happened.
- **Fidelity** / **abstraction**.
- **Behavior oracle**: a definition of the right action for each situation, checked during design.
- **Reference mission**.
- **Formal methods** / **formal verification tools**.

### Notation on screen
- **Words in Figtree; numbers and counts in JetBrains Mono** (64; 1,048,576; about 1.1 trillion). No code.
- **Challenge numbers are gold chips** with the numeral inside, never Unicode circled digits. Assumption numbers sit on the red X tags and on the status board's slots, 1–8.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Visual language
- **The series palette** of *No Better Than Its Parts* (`products/no-better-than-its-parts/video/src/kit.tsx`, `C`), each colour with one role, fixed for the whole video:
  - **ground** #0a0f1f; **cards** #151c36; **raised cards and the status board** #1b2444; **rules, and the double-V's arrows at rest** #33406b; **text** #f1f4ff; **captions and dimmed earlier marks** #9eabd0;
  - **violet** #b08cff: the design-phase models and specifications (the V's left stroke; spec sheets; the formal tool);
  - **blue** #5b9dff: the built system (the V's right stroke; every robot and vehicle);
  - **teal** #3fd6c6: tests and evidence (test tabs, readings, observations, the shadow in S8-2);
  - **amber** #ff9d4d: the environment and its uncertainty (gravel, left-out factors, *?*); the countdown ring;
  - **red** #ff6b7a: broken assumptions (the X tags), failures and bugs, always with a number, a word or ✗, never colour alone;
  - **gold** #ffcf5c: the twenty-seven open challenges (chips) and the fundamental question;
  - **green** #5fe08a: the worked answers after each pause, what still holds, the closing line;
  - **slate** #b3bdd8: the fire-station props (the bay door, the hose lay, the logbook, the tag, the drill tower, couplings, the nozzle), drawn flat in thin outlines.
- **Type:** Figtree for words, JetBrains Mono for numbers.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The double-V.** Built in S1 (the downward violet stroke of models, the upward blue stroke of built parts, teal test tabs on every item, dotted links level by level, the dashed line between validation and verification). It returns at the end of each assumption slide (S2–S5) to take that assumption's X tags, and whole in S6-1, S12-2 (small, uncrossed), S13-1 and S13-2.
2. **The X tag.** A red X across an arrow or a test tab, with a small hanging tag carrying the assumption's number, 1–8. Earlier tags stay on the V, dimmed to the caption colour, so the damage accumulates.
3. **The status board.** A slim #1b2444 strip along the bottom, above the progress bar, with eight numbered slots. Drawn empty in S1-4; one slot fills at the end of each assumption slide with its short name (1 *specification*, 2 *analysis tools*, 3 *emergent behavior*, 4 *unknown unknowns · state space*, 5 *reproducibility*, 6 *ground truth*, 7 *communication latency*, 8 *learning*); lit as a roll call in S6-1, threaded to the chips in S12-1, turned over in S12-2.
4. **The challenge chip.** A gold disc with its number, 1–27. Born from the lifted X tags in S0-2, sorted into four columns in S7-1, lifted out by twos and threes in S8–S11; a chip the source calls unsolved takes an amber ring.
5. **The countdown ring.** Amber, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source)
- **A physical part vs a behavior:** dimensions, weight, hardness, electrical resistance and heat tolerance can each be checked against a threshold; behavior has no measurable descriptor.
- **Concrete and gravel:** a system that performs perfectly on a clean concrete floor may fail catastrophically in a gravel parking lot.
- **The bug that won't come back:** it may depend on a race condition, on timing, or on how the environment and the platform responded.
- **Ground truth:** GPS, accurate localization or a tape measure for a ground vehicle; you can't pause a drone, an underwater vehicle or a spacecraft; tracking systems for aerial robots have blind spots; at sea and in space, limited outside sensing and the vehicle's own report.
- **Latency:** underwater, messages travel as sound over long, unpredictable paths, arrive late or not at all, and mustn't overlap; in space, distance delays and blackouts are predictable, ground processing is not; from under a second to indefinitely long.
- **Learning:** turning sensor data into a model of the world, or which actions work better in which situations.
- **The colour of daylight** (by time of day and year) and **contact between spacecraft** (by material): things models leave out.
- **The obstacle-avoidance algorithm:** judged by safety on its own, by the mission in use.
- **The race in simulation:** a bad outcome only because one message arrived before another.
- **"Optimal" obstacle avoidance:** what does optimal mean, and how would you test it?
- **Colour sorting:** a robot that can't sense colour, or works in the dark with an infrared sensor, can't sort by colour.
- **Mixing a separated liquid:** stir it with a tool in the gripper, shake the container with the arm, or hold it and drive over a bumpy surface. *(Pause beat, S11.2.)*
- **The cliff:** a front wheel often goes over the edge, the back wheels never do.
- **The screwdriver:** too soft a tip wears away, too hard a tip strips the screw head; the designer's choice of hardness defines where it works.

### Pause beats (4 s countdown ring each)
1. **S4.1, is it fixed?** During a test, a robot shows a bug. You change the code, rerun the same test with the environment and the robot set up as exactly as you can, and the bug doesn't appear. *Is it fixed?* *(You can't tell. A bug like this may never show up again, even if nothing was fixed at all.)*
2. **S5.1, what do the tests tell you now?** A system passes every acceptance test and goes to work, then keeps learning in the field for a month. *What do those acceptance tests tell you now?* *(Much less than you'd like. The system in the field may be fundamentally different from the one that was accepted.)*
3. **S11.2, mix the liquid.** A robot must mix a liquid that has separated in its container. *Try to think of three ways.* *(It could stir the liquid with a tool held in its gripper. It could shake the container with its arm. Or it could hold the container and drive over a bumpy surface. All three work. But someone writing the specification might not think of them all, and end up dictating how to do the job, instead of the mixed liquid they actually want.)*

---

## S0. Cold open (~1.0 min) *[§2.1; PDF pp. 47–48]*

**S0.1: Old problems**
- Verifying any system is hard in four familiar ways: requirements that are adequate, simple and testable, got from real users; pieces that fit one coherent design; tests that gather enough evidence, slow and expensive; specification and design kept in step as constraints change.
- None of that is special to autonomy.
- So what makes verification of autonomous systems so much harder that the whole approach has to be rethought?

*Voiceover (recorded, F01, 36.56 s; cues s1 2.96 · s2 9.52 · s3 13.52 · s4 21.20 · s5 29.28):*
> Verifying any system is hard. {s1} You need requirements that are adequate, simple and testable, and you have to get them from real users. {s2} You need the pieces to fit together into one coherent design. {s3} You need tests that gather enough evidence to show the system meets its requirements, and those are slow and expensive. {s4} And you have to keep the specification and the design in step as the constraints change. None of that is special to autonomy. {s5} So what is it about autonomous systems that makes verification so much harder, that we have to rethink the whole approach?

*Animation, slide S0-1 · Old problems*
- On "hard." (1.92 s) a station check board (*illustration*: a slate board with four blank rows) sets in on the left half, headed *every system*.
- s1 (2.96 s): row 1 writes *requirements*; on "adequate," (4.36 s), "simple" (5.04 s) and "testable," (5.92 s) three small boxes tick in under it; on "users." (8.40 s) *from real users*. s2 (9.52 s): row 2, *structure*; on "fit" (10.56 s) two slate plates slide together until their edges meet flush, *one coherent design*.
- s3 (13.52 s): row 3, *evidence*; on "evidence" (15.28 s) a teal bar begins to fill, slowly, and on "slow" (19.44 s) it is captioned *slow · expensive*. s4 (21.20 s): row 4, *upkeep*; on "specification" (22.32 s) a violet *spec* strip and on "design" (23.52 s) a slate *design* strip lie side by side; on "change." (25.68 s) both shift together, in step. On "None" (26.80 s) the board's header changes to *none of this is special to autonomy*.
- **The device: the bay door.** s5 (29.28 s): on the right half, an engine-bay roller door (*illustration*) rolls up on "autonomous" (30.28 s), revealing a blue autonomous vehicle (*illustration*) in the bay with an amber *?* above it. On "rethink" (34.84 s) the four rows of the board dim behind it; nothing moves after.

**S0.2: A diagram, crossed out**
- A diagram testers use to plan verification. Each time autonomy breaks one of its assumptions, the arrows and tests that depend on it are crossed out; by the end, hardly an arrow is left standing.
- Then the damage becomes a map: twenty-seven open research questions, in four areas.

*Voiceover (recorded, F02, 21.52 s; cues s1 5.36 · s2 15.12):*
> Here's the plan. We'll take a diagram that testers use to plan verification. {s1} Every time autonomy breaks one of its assumptions, we'll cross out the arrows and tests that depend on it. By the end, hardly an arrow is left standing. {s2} Then we'll turn the damage into a map: twenty-seven open research questions, in four areas.

*Animation, slide S0-2 · A diagram, crossed out*
- On "diagram" (1.92 s) the double-V (recurring 1) draws faint across the middle of the frame, its boxes empty outlines; on "testers" (2.72 s) its small teal test tabs tick in.
- s1 (5.36 s): on "breaks" (6.48 s) a first red X tag (recurring 2) drops onto an arrow; on "assumptions," (7.28 s) a dim caption under the V: *8 broken assumptions*. On "cross" (8.60 s) more X tags follow, one at a time, onto arrows and test tabs; on "end," (12.00 s) they come faster; on "standing." (13.92 s) only a few arrows are still uncrossed.
- **The device: the damage becomes the map.** s2 (15.12 s): on "damage" (16.28 s) every X tag lifts off the V at once; on "map:" (17.12 s) they turn gold and round into challenge chips (recurring 4) as they travel to the right half; on "twenty-seven" (17.92 s) they settle into 27 places and a count reads *27 open questions*; on "four" (20.52 s) three thin rules divide them into four groups, unlabelled for now.

---

## S1. The double-V (~1.6 min) *[§2.2; PDF pp. 48–49]*

**S1.1: Going down: models**
- The double-V, a diagram for testers from Carnegie Mellon's Software Engineering Institute.
- Its downward stroke is the design phase: models of what users need, then system requirements, architecture, components and units, each step down adding detail.
- Every model gets its own tests, so the design can be checked before anything is built.

*Voiceover (recorded, F03, 26.72 s; cues s1 6.80 · s2 21.36):*
> This is the double-V, a diagram for testers from Carnegie Mellon's Software Engineering Institute. {s1} The downward stroke is the design phase. It starts from models of what the users need, then the system requirements, the architecture, the components, and finally the individual units. Each step down adds detail. {s2} And every model gets its own tests, so the design can be checked before anything is built.

*Animation, slide S1-1 · Going down: models*
- On "double-V," (0.80 s) a large empty V draws across the full width of the frame in the rule colour; on "Carnegie" (3.68 s) a dim credit sets under it: *after Carnegie Mellon's Software Engineering Institute*.
- s1 (6.80 s): on "downward" (6.96 s) the left stroke lights violet, *design phase*. Model boxes set in down it as they are named: on "users" (11.20 s) *user requirements*; on "system" (12.80 s) *system requirements*; on "architecture," (14.24 s) *architecture*; on "components," (15.36 s) *component design*; on "units." (18.00 s) *unit design*.
- **The device: detail you can see.** On "detail." (20.40 s) each box fills with fine ruled lines, one in the top box, two in the next, down to five in *unit design*: each step down adds detail.
- s2 (21.36 s): on "tests," (22.96 s) a teal test tab clips onto the outer side of each model box, top to bottom; on "built." (26.24 s) the right stroke is still a dashed, empty line.

**S1.2: Coming back up**
- The upward stroke is integration: units are built and combined into components, components into subsystems, subsystems into the integrated system, until there is the operational system.
- Every level has its tests too: unit tests, integration tests, system tests and, at the very top, acceptance tests.

*Voiceover (recorded, F04, 22.56 s; cues s1 2.80 · s2 13.76):*
> The upward stroke is integration. {s1} Units are built, then combined into components, components into subsystems, and subsystems into the integrated system, until you have the operational system. {s2} Every level has its tests too: unit tests, integration tests, system tests, and at the very top, acceptance tests.

*Animation, slide S1-2 · Coming back up*
- On "upward" (0.24 s) the right stroke brightens blue from the bottom up, *integration*.
- **The device: parts clicking together up the stroke.** s1 (2.80 s): on "Units" (2.80 s) six small blue blocks sit at the bottom of the right stroke; on "combined" (4.16 s) they click together in pairs and rise one level, *components*; on "subsystems," (6.80 s) the pairs join and rise again, *subsystems*; on "integrated" (9.36 s) one block, *integrated system*; on "operational" (11.76 s) it gains wheels and a sensor mast, a blue vehicle outline (*illustration*), at the top: *operational system*.
- s2 (13.76 s): teal test tabs clip onto the right-hand items as they are named: "unit" (16.24 s), "integration" (17.48 s), "system" (18.56 s); on "acceptance" (21.28 s) the top tab, larger: *acceptance tests*.

**S1.3: Two more pieces**
- Dotted links tie each tested model to what gets built from it, level by level.
- A line splits the diagram: below it, verification (did we build the system right?); above it, validation (did we build the right system?).

*Voiceover (recorded, F05, 19.20 s; cues s1 2.88 · s2 8.16):*
> Two more pieces make it a double-V. {s1} Dotted links tie each tested model to what gets built from it, level by level. {s2} And a line splits the diagram in two. Below it is verification: did we build the system right? Above it is validation: did we build the right system?

*Animation, slide S1-3 · Two more pieces*
- On "double-V." (1.60 s) the two strokes, with their tabs, settle together as one V.
- **The device: a dotted thread for every level.** s1 (2.88 s): on "Dotted" (2.88 s) a dotted line draws from the top model's test tab straight across to the matching level of the right stroke; on "built" (5.76 s) the next follows, and on "level." (7.36 s) the rest, top to bottom.
- s2 (8.16 s): on "line" (8.48 s) a dashed horizontal line cuts across the V. On "Below" (11.04 s) the part beneath it takes a faint teal wash and the caption *verification: did we build the system right?*; on "Above" (15.28 s) the part above takes a faint wash and *validation: did we build the right system?*. Nothing moves after "system?" (18.48 s).

**S1.4: What it takes for granted**
- The diagram assumes: each test really relates to the model or part it's attached to; we know how the models are created and how the parts relate; passing the tests is real evidence, enough to reduce the risk of putting the system to work.
- Autonomy breaks many of these. One at a time, the damage is marked on the diagram.

*Voiceover (recorded, F06, 25.04 s; cues s1 3.12 · s2 7.60 · s3 12.16 · s4 18.48):*
> The diagram quietly assumes a lot. {s1} That each test really relates to the model or the part it's attached to. {s2} That we know how the models are created, and how the parts relate to each other. {s3} And that passing the tests is real evidence, enough to reduce the risk of putting the system to work. {s4} Autonomy breaks many of these assumptions. Let's take them one at a time, and mark the damage on the diagram.

*Animation, slide S1-4 · What it takes for granted*
- On "assumes" (1.44 s) the whole double-V shrinks into the upper two-thirds, leaving room beneath it.
- **The device: the fine print under the diagram.** s1 (3.12 s): a first line of small print writes under the V, *1 · each test relates to its model or part*; on "attached" (6.40 s) a hairline runs from it up to a test tab and its dotted link.
- s2 (7.60 s): *2 · we know how models are made and how parts relate*; on "relate" (10.80 s) its hairline reaches both strokes. s3 (12.16 s): *3 · passing the tests is evidence that reduces risk*; on "risk" (16.08 s) its hairline reaches the acceptance tab at the top.
- s4 (18.48 s): on "breaks" (19.20 s) the three hairlines snap and curl away. On "mark" (23.20 s) the status board (recurring 3) draws along the bottom: eight empty numbered slots.

---

## S2. What nobody can write down (~1.2 min) *[§2.2.1–2.2.2; PDF pp. 49–50]*

**S2.1: Nobody can write the spec**
- A physical part is specified by its properties (dimensions, weight, hardness, electrical resistance, heat tolerance): set a threshold, measure, check.
- Behavior has no measurable descriptors. Autonomy picks the right action when the circumstances aren't known in advance: we use it precisely because we don't have enough information to write a clear, well-defined specification.
- So at the top of the V, no goals or metrics can be set, and no tests can prove the system does what's expected. Assumption 1, *specification*, is crossed out there.

*Voiceover (recorded, F07, 42.88 s; cues s1 2.48 · s2 14.08 · s3 18.08 · s4 32.88):*
> First: specification. {s1} A physical part is specified by its properties: its dimensions, weight, hardness, electrical resistance, heat tolerance. Set a threshold, measure, and check. {s2} But for behavior, we have no measurable descriptors at all. {s3} The whole point of an autonomous system is that it picks the right action when we don't know in advance what the circumstances will be. We use autonomy precisely because we don't have enough information to write a clear, well-defined specification. {s4} So at the top of the V, we can't set goals and metrics, and we can't write tests that prove the system does what's expected, because nobody can define what's expected.

*Animation, slide S2-1 · Nobody can write the spec*
- On "specification." (0.88 s) the heading *1 · specification*.
- **The device: a test sheet for a part, then one for a behavior.** s1 (2.48 s): a hose coupling (*illustration*, slate) sets in on the left with a test sheet beside it; its rows write in as named: "dimensions," (5.84 s), "weight," (6.88 s), "hardness," (7.52 s), "electrical" (8.40 s), "heat" (9.72 s). On "threshold," (11.56 s) each row gets a threshold mark; on "measure," (12.24 s) a teal reading slides in under each; on "check." (13.04 s) a teal ✓ ends each row.
- s2 (14.08 s): on "behavior," (14.32 s) a second sheet sets in on the right over a blue vehicle (*illustration*), headed *behavior*; on "measurable" (15.84 s) its property and threshold columns stay blank and its reading column fills with amber *?*.
- s3 (18.08 s): on "circumstances" (23.76 s) amber dashed outlines fan out round the vehicle, situations not yet known, none filled in; on "precisely" (26.80 s) the caption *We use autonomy because we don't have enough information to write a clear specification.*
- s4 (32.88 s): the double-V returns. On "goals" (35.04 s) the user- and system-requirements boxes light; on "tests" (37.28 s) X tags numbered 1 drop onto the requirements-level tests and the arrows joining user requirements, system requirements and architecture; on "nobody" (40.72 s) slot 1 of the status board fills: *specification*.

**S2.2: No tools for the parts**
- Digging into the components, you lose track of how each affects the performance of the whole; each piece relies on assumptions made at the level above.
- There are no solid analysis tools at the architecture, component and unit levels, so tests there can't say whether the pieces will do their jobs, or help write better requirements for them.
- The design-phase tests at the lower levels are crossed out: assumption 2, *analysis tools*.

*Voiceover (recorded, F08, 29.36 s; cues s1 2.88 · s2 13.84 · s3 25.84):*
> Second: analysis tools. {s1} As you dig into the components of an autonomous system, you lose track of how each one affects the performance of the whole. Each piece relies on assumptions made at the level above. {s2} And we don't have solid analysis tools at the architecture, component and unit levels, so tests there can't tell us whether the pieces will do their jobs, or help us write better requirements for them. {s3} The design-phase tests at the lower levels get crossed out.

*Animation, slide S2-2 · No tools for the parts*
- On "analysis" (0.96 s) the heading *2 · analysis tools*.
- **The device: a hose lay with a gauge only at the pump.** s1 (2.88 s): a pump panel (*illustration*) at the top with one gauge reading steady, *the whole*; on "dig" (3.28 s) a hose line runs down from it and splits at a manifold, and each branch splits again, three levels deep. On "track" (6.56 s) small empty gauges appear at every split; on "whole." (9.04 s) the pump's gauge holds while the lower gauges show amber *?*. On "relies" (10.80 s) each branch takes a dashed arrow from the level above, *assumed from above*.
- s2 (13.84 s): the three levels of gauges are labelled as named, "architecture," (16.24 s), "component" (17.36 s) and "unit" (17.92 s), and stay blank; on "jobs," (22.44 s) the unit-level nozzles show *?*; on "requirements" (24.48 s) a blank requirement card hangs at one nozzle.
- s3 (25.84 s): the double-V returns; on "crossed" (28.48 s) X tags numbered 2 drop onto the architecture, component and unit model tests, and slot 2 fills: *analysis tools*.

---

## S3. What nobody can predict (~1.5 min) *[§2.2.3–2.2.4; PDF pp. 50–52]*

**S3.1: Emergent behavior**
- An unexpected interaction between the platform, the environment and the designed behavior changes what the system does, in a way the designer never planned.
- Because we can't predict when, we can't make the leap from the design-phase tests to the parts actually built, or know when the tests on those parts will turn out wrong. Assumption 3, *emergent behavior*: the cross links and the integration tests.

*Voiceover (recorded, F09, 23.92 s; cues s1 2.80 · s2 13.04 · s3 15.60):*
> Third: emergent behavior. {s1} Some unexpected interaction between the platform, the environment and the designed behavior changes what the system does, in a way the designer never planned. {s2} And because we can't predict when that will happen, {s3} we can't make the leap from the design-phase tests to the parts we actually built, or know when the tests on those parts will turn out to be wrong.

*Animation, slide S3-1 · Emergent behavior*
- On "emergent" (0.96 s) the heading *3 · emergent behavior*.
- **The device: a fire triangle for behavior.** s1 (2.80 s): a triangle draws one side at a time: "platform," (5.04 s) a blue side; "environment" (5.92 s) an amber side; "designed" (7.16 s) a violet side, *designed behavior*. On "changes" (8.40 s) a small red flame catches in the middle, where all three meet; on "planned." (11.92 s) it is labelled *a change nobody planned*.
- s2 (13.04 s): on "predict" (14.04 s) the flame goes out and catches again at another point inside the triangle: *when? no one can say*.
- s3 (15.60 s): the double-V returns; on "leap" (16.32 s) a dotted cross link stretches from a design-phase test toward a built part and falls short; on "wrong." (23.48 s) X tags numbered 3 drop onto the cross links and the integration tests, and slot 3 fills: *emergent behavior*.

**S3.2: Concrete and gravel**
- What an autonomous system does is shaped by where it is: one that performs perfectly on a clean concrete floor may fail catastrophically in a gravel parking lot.
- To specify the behavior we'd have to specify which environment factors drive it, and there are no tools, methods or even rules of thumb for finding them.
- Every simulation and test rests on the factors assumed not to matter and quietly left out: the unknown unknowns.

*Voiceover (recorded, F10, 35.36 s; cues s1 7.52 · s2 11.28 · s3 14.92 · s4 25.60):*
> Fourth: the unknown unknowns. What an autonomous system does is shaped by where it is. {s1} A system that performs perfectly on a clean concrete floor {s2} may fail catastrophically in a gravel parking lot. {s3} So to specify the behavior, we'd have to specify which factors in the environment drive it. But we have no tools, no methods, not even rules of thumb for finding them. {s4} Every simulation and every test rests on the factors we assumed don't matter, and quietly left out of our models, designs, simulations and tests.

*Animation, slide S3-2 · Concrete and gravel*
- On "unknown" (1.20 s) the heading *4 · unknown unknowns*; on "where" (6.16 s) the frame splits into two yards side by side.
- **The device: the drill yard and the real call.** s1 (7.52 s): on the left, the drill yard, clean swept concrete (*illustration*); on "perfectly" (8.72 s) the blue rover runs a clean straight line across it and a teal ✓ sets at its end. s2 (11.28 s): on the right, the call: a gravel lot in amber speckle; on "catastrophically" (11.92 s) the same rover on the same line slews, digs in and stops short, a red ✗; on "lot." (14.04 s) the caption *same system, same line, different ground*.
- s3 (14.92 s): on "factors" (18.24 s) a dashed amber ring closes round the rover on the gravel, *which factors drive it?*; on "tools," (21.40 s), "methods," (22.08 s) and "thumb" (23.76 s) three empty slots under it are struck through, one at a time.
- s4 (25.60 s): the drill yard redraws as a model's frame, a clean rectangle; on "assumed" (29.00 s) amber shapes slide outside the frame, unlabelled, and on "quietly" (30.80 s) its edge closes against them. On "models," (32.32 s), "designs," (32.88 s), "simulations" (33.52 s) and "tests." (34.76 s) the frame's label changes in turn: the same factors are outside every one.

**S3.3: Too many cases**
- Even counting only the factors known to matter, the combinations explode (*for example*: three factors with four settings each, 64 situations; ten factors, over a million; twenty, about a trillion).
- That is the state space explosion problem: it's not tractable to test an adequate fraction.
- So design tests can't say which properties hold outside them, and acceptance tests can't predict what the system will do in the field. Assumption 4, *unknown unknowns and state space*: the cross links and every built-part test link.

*Voiceover (recorded, F11, 31.60 s; cues s1 4.80 · s2 11.60 · s3 16.56 · s4 22.80):*
> And we can't include them all. Even counting only the factors we know matter, {s1} the combinations explode. Three factors with four settings each give sixty-four situations. {s2} Ten factors give over a million. Twenty give about a trillion. {s3} That's the state space explosion problem: it's simply not tractable to test an adequate fraction. {s4} So design tests can't tell us which properties will hold outside them, and acceptance tests can't predict what the system will actually do in the field.

*Animation, slide S3-3 · Too many cases*
- On "know" (3.92 s) three factor dials (*for example*), each with four settings, set in a row.
- **The device: the grid of situations collapses into haze.** s1 (4.80 s): on "explode." (5.68 s) the dials' settings multiply out into a 4 × 4 × 4 block of cells (CSS 3D); on "sixty-four" (9.52 s) the count *3 factors × 4 settings = 64 situations* and, under it, *one test: 1 in 64*.
- s2 (11.60 s): the block flattens into a grid drawn with `gridlines`; on "million." (13.12 s) the grid size shrinks from 120 px toward 2 px while the grid tilts back in perspective, *10 factors: 1,048,576* and *one test: 1 in 1,048,576*; on "trillion." (15.28 s) the lines merge into a haze to the horizon, *20 factors: about 1.1 trillion*. The effect ends there; a plain haze holds.
- s3 (16.56 s): on "explosion" (17.68 s) the caption *state space explosion*; on "tractable" (20.08 s) *not tractable to test an adequate fraction*.
- s4 (22.80 s): the double-V returns; on "design" (23.20 s) X tags numbered 4 drop onto the cross links, and on "acceptance" (27.28 s) onto every link between a built part and its tests; on "field." (30.96 s) slot 4 fills: *unknown unknowns · state space*.

---

## S4. What nobody can measure (~2.5 min) *[§2.2.5–2.2.7; PDF pp. 52–56]*

**S4.1: The bug that won't come back** *(pause beat 1)*
- During a test, a robot shows a bug. You change the code, rerun the same test with the environment and robot set up as exactly as you can, and the bug doesn't appear. Is it fixed?
- Answer: you can't tell. A bug like this may never show up again, even if nothing was fixed at all.

*Voiceover (recorded, F12, 27.71 s; cues s1 2.80 · s2 7.36 · s3 16.80 · s4 21.55; pause 17.55–21.55):*
> Fifth: reproducibility. {s1} During a test, a robot shows a bug. You change the code. {s2} Then you rerun the same test, with the environment and the robot set up as exactly as you can, and the bug doesn't appear. Is it fixed? {s3} Your turn. `<gap 4>` {s4} You can't tell. A bug like this may never show up again, even if nothing was fixed at all.

*Animation, slide S4-1 · The bug that won't come back*
- On "reproducibility." (0.96 s) the heading *5 · reproducibility*.
- **The device: two entries in the station logbook.** s1 (2.80 s): a logbook (*illustration*, slate) opens across the lower two-thirds; on "test," (3.44 s) entry 1 writes, *Test 1 · robot · yard set up* (*sketch*); on "bug." (4.96 s) its outcome column fills red, *bug*; on "change" (6.00 s) a margin note, *code changed*.
- s2 (7.36 s): on "rerun" (7.92 s) entry 2 writes under it; on "environment" (9.96 s) and "robot" (10.64 s) its setup columns copy entry 1's word for word, thin teal lines joining the matching cells; on "appear." (14.56 s) its outcome column: *no bug*; on "fixed?" (15.76 s) a line under both, *fixed?*, with an empty box.
- s3 (16.80 s): on "turn." (17.04 s) the question holds still. Pause, 17.55–21.55 s: the countdown ring (recurring 5) empties in the top-right corner; nothing else moves.
- s4 (21.55 s): on "can't" (21.71 s) the empty box fills amber, *can't tell*; on "never" (24.27 s) a third entry's outline appears below, blank; on "nothing" (26.19 s) the *code changed* note dims: it may have fixed nothing.

**S4.2: Why it hides**
- The bug may depend on a race condition (whichever message arrives first decides what happens), on tiny differences in timing, or on how the environment and the platform happened to respond.
- Without reproducibility, we can't be sure what we saw in a test is true, or that it predicts the next identical test, let alone the field. Assumption 5, *reproducibility*: every test of the built system.

*Voiceover (recorded, F13, 31.20 s; cues s1 1.60 · s2 8.88 · s3 12.56 · s4 18.40):*
> Why can't you tell? {s1} The bug may depend on a race condition inside the system, where whichever message arrives first decides what happens. {s2} It may depend on tiny differences in the timing of events. {s3} Or on how the environment and the platform happened to respond to the actions the system chose. {s4} Without reproducibility, we can't be sure that what we saw in a test is actually true, or that it predicts the next identical test, let alone the field. That undermines every test of the built system.

*Animation, slide S4-2 · Why it hides*
- On "tell?" (0.80 s) the logbook from S4-1 (callback) shrinks to the top-left corner, open at *no bug*.
- **The device: the same run, replayed and overlaid.** s1 (1.60 s): two message dots race along two lanes toward a decision point in front of a robot (*illustration*); on "first" (6.56 s) the left one arrives first and the robot turns left; on "happens." (7.76 s) a ghost replay runs over it: the same two dots, one a hair later, the right one wins and the ghost robot turns right.
- s2 (8.88 s): on "timing" (11.12 s) a thin event timeline sets under each run; the marks of the two rows sit a few pixels apart.
- s3 (12.56 s): on "environment" (13.52 s) and "platform" (14.40 s) the two runs' wheel tracks part slightly on the same floor; on "chose." (17.36 s) the caption *how the world responded*.
- s4 (18.40 s): the double-V returns; on "true," (23.20 s) X tags numbered 5 drop onto the built system's tests; on "undermines" (28.56 s) slot 5 fills: *reproducibility*.

**S4.3: Where was it, really?**
- Ground truth: what actually happened, as opposed to what the system reports happened.
- Easy for a ground vehicle (GPS, accurate localization, a tape measure); impossible to pause a drone, an underwater vehicle or a spacecraft and measure it. Tracking systems for aerial robots have blind spots; at sea and in space there is limited outside sensing and the vehicle's own report.
- If we can't tell what it's doing from what it says it's doing, test results don't show real performance, and we can't climb from one level of the V to the next. Assumption 6, *ground truth*.

*Voiceover (recorded, F14, 44.96 s; cues s1 8.00 · s2 15.76 · s3 22.64 · s4 35.12):*
> Sixth: ground truth. That's the measurement of what actually happened, as opposed to what the system reports happened. {s1} For a ground vehicle it's easy: GPS, accurate localization, or, if all else fails, a tape measure. {s2} But you can't pause a drone, an underwater vehicle or a spacecraft, and have it sit still while you measure. {s3} Tracking systems for aerial robots exist, but even the best have blind spots. At sea and in space, the best we have is limited outside sensing, and the vehicle's own report of where it is. {s4} If we can't tell what the system is doing from what it says it's doing, the test results don't show its real performance, and we can't climb from one level of the V to the next.

*Animation, slide S4-3 · Where was it, really?*
- On "ground" (1.16 s) the heading *6 · ground truth*; on "actually" (4.08 s) a solid blue dot, *what happened*; on "reports" (6.40 s) a hollow dot beside it, *what it reports*.
- s1 (8.00 s): a ground vehicle on a concrete pad (*illustration*); on "GPS," (10.08 s) a fix ring around it; on "localization," (11.60 s) a tighter ring; on "tape" (14.56 s) a tape measure pulls out from a corner peg to its wheel and locks, a teal ✓.
- s2 (15.76 s): on "drone," (16.96 s), "underwater" (17.84 s) and "spacecraft," (19.12 s) three outlines set in a row (*illustration*); on "still" (20.88 s) the tape reaches for the drone and the drone drifts out of reach; all three keep moving.
- **The device: where it really is, out of focus.** s3 (22.64 s): on "Tracking" (22.64 s) two tracking cones cover the drone's sky; on "blind" (26.72 s) the drone passes through the gap between them. On "report" (33.36 s) the vehicle's reported position is a sharp blue dot labelled *its own report*, while its true position beside it goes out of focus with `blur` for about 2 s, *where it really is*.
- s4 (35.12 s): the double-V returns; on "results" (39.60 s) X tags numbered 6 drop onto the links between built parts and their tests; on "climb" (42.36 s) onto the arrows that climb from one test level to the next; on "next." (44.32 s) slot 6 fills: *ground truth*.

**S4.4: Messages that arrive late**
- Communication latency, between teams of robots and between a robot and its operators.
- Underwater, messages travel as sound over long, unpredictable paths: late or not at all, and they mustn't overlap. In space, distance delays and blackouts behind a planet can be predicted; processing on the ground can't. Delays run from under a second to indefinitely long.
- Race conditions and decisions made on information arriving at different times reach every level of testing on the built system. Assumption 7, *communication latency*.

*Voiceover (recorded, F15, 43.92 s; cues s1 7.60 · s2 18.00 · s3 30.32 · s4 36.56):*
> Seventh: communication latency, between teams of robots, and between a robot and its operators. {s1} Underwater, messages travel as sound, over long and unpredictable paths, so they arrive late or not at all, and they mustn't overlap. {s2} In space, the delay from distance, and the blackouts when a planet gets in the way, can be predicted. But processing on the ground, between the receiving station and the operator, adds delays that can't. {s3} Delays run from under a second to, for distant spacecraft, indefinitely long. {s4} Race conditions, and decisions made on information that arrives at different times, reach every level of testing on the built system.

*Animation, slide S4-4 · Messages that arrive late*
- On "communication" (1.04 s) the heading *7 · communication latency*; on "teams" (3.36 s) three robots (*illustration*) on the left, and on "operators." (6.00 s) an operator's console (*illustration*, no figure) on the right, its screen a message log with two columns, *sent* and *received* (*sketch*).
- **The device: the dispatch console, sent against received.** s1 (7.60 s): on "sound," (9.92 s) a message leaves an underwater robot as rings of sound that bend along a long curved path; on "late" (13.76 s) it lands, a wide gap between its sent and received times; on "all," (14.96 s) the next line's received cell stays empty and the console's screen runs `scanlines` for about 2 s, waiting; on "overlap." (16.92 s) two messages sent close together land on top of each other, red, garbled.
- s2 (18.00 s): on "distance," (19.60 s) a long dashed link from a spacecraft to a receiving dish; on "blackouts" (20.56 s) a planet slides across it and the log marks the blackout in advance, *predictable*; on "processing" (24.40 s) a box *ground processing* sets between the dish and the console and its delay jitters, *unpredictable*.
- s3 (30.32 s): a delay scale draws along the lower edge; on "second" (31.76 s) its left end, *under a second*; on "indefinitely" (34.56 s) its right end runs off the frame, *indefinitely long*.
- s4 (36.56 s): the double-V returns; on "level" (41.84 s) X tags numbered 7 drop onto the unit, integration and system tests; on "system." (43.20 s) slot 7 fills: *communication latency*.

---

## S5. It changes after you check it (~1.0 min) *[§2.2.8; PDF p. 56]*

**S5.1: It learned in the field** *(pause beat 2)*
- Some systems keep learning as they run: how to turn sensor data into a model of the world, or which actions work better in which situations.
- One passes every acceptance test, goes to work, and keeps learning in the field for a month. What do those acceptance tests tell you now?
- Answer: much less than you'd like. The system in the field may be fundamentally different from the one that was accepted.

*Voiceover (recorded, F16, 35.57 s; cues s1 12.96 · s2 16.96 · s3 20.40 · s4 28.53; pause 24.53–28.53):*
> Eighth, and last: learning. Some systems keep learning as they run: how to turn sensor data into a model of the world, or which actions work better in which situations. {s1} Say one passes every acceptance test, and goes to work. {s2} Then it keeps learning in the field, for a month. {s3} What do those acceptance tests tell you now? Your turn. `<gap 4>` {s4} Much less than you'd like. The system in the field may be fundamentally different from the one that was accepted.

*Animation, slide S5-1 · It learned in the field*
- On "learning." (1.92 s) the heading *8 · learning*. On "learning" (4.32 s) a blue robot (*illustration*) sets in; on "sensor" (6.64 s) a thin arrow runs from its sensor into a small map it carries, and the map redraws; on "actions" (9.68 s) a small table *situation → action* beside it shifts its weights.
- **The device: the inspection tag and the month since.** s1 (12.96 s): on "passes" (13.44 s) an inspection tag (*illustration*) hangs on the robot, punched teal *accepted · day 0*; on "work." (15.92 s) the robot rolls out of the bay, the tag swinging. s2 (16.96 s): on "field," (18.32 s) a strip of thirty day marks runs under it; on "month." (19.28 s) the strip fills to day 30 while the robot's map and table redraw a little each day; the tag stays as punched.
- s3 (20.40 s): on "now?" (22.68 s) the question *What do those acceptance tests tell you now?* Pause, 24.53–28.53 s: the countdown ring empties in the top-right corner; nothing else moves.
- s4 (28.53 s): on "Much" (28.53 s) the tag's punch fades to amber, *much less*; on "fundamentally" (32.41 s) a dashed ghost outline of the accepted robot stays in place while the field robot leans away from it with `skew` for about 2 s, then holds its slanted shape; on "accepted." (34.45 s) the ghost is labelled *the one accepted*.

**S5.2: Three assumptions, gone**
- The top of the V rests on three assumptions: the thing that finished verification is the thing accepted for use; system test results can justify the choice of acceptance tests; acceptance tests predict future performance.
- A system that learns after deployment breaks all three: we can prove it meets its requirements today, not whether it will keep meeting them. Assumption 8, *learning*: the top of the V.

*Voiceover (recorded, F17, 26.32 s; cues s1 3.00 · s2 8.20 · s3 12.76 · s4 20.72):*
> The top of the V rests on three assumptions. {s1} That the thing that finished verification is the thing being accepted for use. {s2} That system test results can justify the choice of acceptance tests. {s3} And that acceptance tests predict future performance. A system that learns after it's deployed breaks all three. {s4} We can prove it meets its requirements today. We can't say whether it will keep meeting them.

*Animation, slide S5-2 · Three assumptions, gone*
- On "top" (0.16 s) the double-V returns dimmed and its top level, the acceptance box with its test tab, lifts to the centre; on "three" (1.68 s) three struts draw beneath it.
- **The device: three struts under the top of the V.** s1 (3.00 s): strut 1 is labelled *the verified thing is the accepted thing*; s2 (8.20 s): strut 2, *system tests justify the acceptance tests*; s3 (12.76 s): strut 3, *acceptance tests predict future performance*.
- On "learns" (17.28 s) the leaning robot (callback S5-1) slides in under the struts; on "breaks" (19.04 s) the three struts buckle one after another and the box settles back onto the V, where X tags numbered 8 drop onto the acceptance tests and the link up to them; on "three." (19.84 s) slot 8 fills: *learning*.
- s4 (20.72 s): on "today." (22.88 s) a green ✓ dated *today* beside the box; on "keep" (25.24 s) a dashed line runs on to the right, toward *later*, and ends in an amber *?*.

---

## S6. Every arrow crossed (~0.4 min) *[§2.2; PDF pp. 56–57]*

**S6.1: Every arrow crossed**
- All eight together: what's left of the double-V. Specification, analysis tools, emergent behavior, the unknown unknowns, reproducibility, ground truth, communication and learning.
- Almost every part of the verification process has to be rethought for autonomy. The open problems can't be organized around the V: a different map is needed.

*Voiceover (recorded, F18, 24.24 s; cues s1 4.16 · s2 14.16 · s3 19.28):*
> Put all eight together, and this is what's left of the double-V. {s1} Specification, analysis tools, emergent behavior, the unknown unknowns, reproducibility, ground truth, communication, and learning. {s2} Almost every part of the verification process has to be rethought for autonomy. {s3} So we can't organize the open problems around the V. We need a different map.

*Animation, slide S6-1 · Every arrow crossed*
- On "eight" (0.56 s) every X tag on the V returns to full strength; on "double-V." (3.08 s) the camera eases back to show the whole diagram with the status board under it.
- **The device: a roll call down the status board.** s1 (4.16 s): each slot lights as it is named, and its X tags on the V pulse once together: "Specification," (4.16 s), "analysis" (5.28 s), "emergent" (6.48 s), "unknown" (8.08 s), "reproducibility," (9.52 s), "ground" (10.88 s), "communication," (12.24 s), "learning." (13.12 s).
- s2 (14.16 s): on "every" (14.64 s) the few arrows still uncrossed brighten for a moment, then dim: almost nothing is left; on "rethought" (17.28 s) the caption *almost every part has to be rethought*.
- s3 (19.28 s): on "organize" (19.92 s) the V slides into the left third; on "map." (23.68 s) an empty board with four blank columns sets in beside it.

---

## S7. A new map (~0.5 min) *[§2.3, §2.3.1; PDF p. 57]*

**S7.1: Four areas, twenty-seven questions**
- The open problems are grouped by what they have in common, into four research areas: models (how we build them, what they contain); abstraction (how much detail to keep, in models and requirements); testing (how to test, and what a test can tell us); tools (the new ones we'll need).
- Twenty-seven challenges in all; some belong to more than one area.

*Voiceover (recorded, F19, 29.12 s; cues s1 6.88 · s2 10.48 · s3 16.00 · s4 20.00):*
> So instead, the open problems are grouped by what they have in common, into four research areas. {s1} Models: how we build them, and what they need to contain. {s2} Abstraction: how much detail to keep, in models and in requirements. {s3} Testing: how to test, and what a test can actually tell us. {s4} And tools: the new ones we'll need. That's twenty-seven challenges in all, and some belong to more than one area. Here they are, briefly.

*Animation, slide S7-1 · Four areas, twenty-seven questions*
- On "grouped" (2.36 s) the 27 gold chips (recurring 4) line up as one numbered row, 1 to 27, across the middle of the frame.
- **The device: one row cut into four lengths.** s1 (6.88 s): on "Models:" (6.88 s) chips 1–4 are cut off and rise into the first column, *Models*; on "contain." (9.76 s) its sub-caption, *how we build them · what they contain*.
- s2 (10.48 s): chips 5–9 rise, *Abstraction*; on "requirements." (15.04 s) *how much detail, in models and requirements*. s3 (16.00 s): chips 10–20 rise, *Testing*, the tallest column; on "tell" (19.12 s) *what a test can tell us*.
- s4 (20.00 s): chips 21–27 rise, *Tools*; on "twenty-seven" (23.52 s) a count over the four columns, *27*; on "more" (26.24 s) the borders between columns thin to dashes: *some belong to more than one area*.

---

## S8. Models (~1.3 min) *[§2.3.1.1; PDF pp. 57–59]*

**S8.1: What makes a model adequate?**
- Challenge 1: how do you create a model adequate for what the people verifying the system need? A good model is itself an analysis tool, shows the same emergent behavior as the real system, and exists to shrink the state space. When one is adequate is still an open question.
- Challenge 2: common models and frameworks, broad enough to standardize how autonomous systems are evaluated and how we interface with them.

*Voiceover (recorded, F20, 37.84 s; cues s1 1.60 · s2 9.20 · s3 28.72):*
> Models first. {s1} Challenge one: how do you create an adequate model of the system, adequate for what the people verifying it need? {s2} A good model is itself an analysis tool. It should show the same emergent behavior as the real system, since spotting that is one of the main reasons to have a model. And it exists to shrink the state space. Models get built all the time; when one is adequate is still an open question. {s3} Challenge two: common models and frameworks, broad enough to standardize how autonomous systems are evaluated, and how we interface with them.

*Animation, slide S8-1 · What makes a model adequate?*
- On "first." (0.56 s) the *Models* column docks at the left edge; s1 (1.60 s): chip 1 lifts out of it.
- **The device: the drill tower beside the building it stands for.** On "adequate" (4.08 s) a drill tower (*illustration*, slate: a training structure) sets in beside a full building outline in blue; on "people" (6.96 s) a teal line joins them, captioned *adequate for what the verifiers need*.
- s2 (9.20 s): three checks write under the tower: on "analysis" (10.88 s) *an analysis tool*; on "emergent" (13.52 s) *the same emergent behavior*, and a small flame (callback S3-1) lights in the tower and in the building at once; on "shrink" (21.04 s) *shrinks the state space*, and a patch of haze (callback S3-3) beside it draws in to a small grid. On "adequate" (25.88 s) an amber *?* hangs between tower and building, *when is it adequate? still open*.
- s3 (28.72 s): chip 2 lifts. On "common" (30.16 s) three different systems' hose connections (*illustration*) sit in a row, each a different thread; on "standardize" (33.12 s) a standard coupling screws onto each in turn and all three fit one test line, *one way to evaluate*; on "interface" (36.72 s) *one way to interface*.

**S8.2: Black boxes and missing pieces**
- Challenge 3: when the system is a black box and its design is hidden from the verifiers, how do you build a model from observations alone, precise enough for formal analysis? The double-V assumes design and testing happen together; here they don't.
- Challenge 4: how do you find and model what hasn't been captured yet? Every model leaves things out and some turn out to matter: how the colour of daylight changes with the time of day and of year, or how contact between spacecraft depends on the materials. There's no existing solution.

*Voiceover (recorded, F21, 42.24 s; cues s1 3.68 · s2 21.92 · s3 35.88):*
> Next, black boxes and missing pieces. {s1} Challenge three: when the system is a black box, and its design is hidden from the people verifying it, how do you build a model from observations alone, one precise enough for formal analysis? The double-V assumes design and testing happen together. Here, they don't. {s2} Challenge four: how do you find and model the components you haven't captured yet? Every model leaves things out, and some of those turn out to matter, like how the colour of daylight changes with the time of day and the time of year, {s3} or how contact between spacecraft depends on the materials involved. There's no existing solution.

*Animation, slide S8-2 · Black boxes and missing pieces*
- On "black" (0.88 s) chips 3 and 4 lift from the *Models* column.
- **The device: modelling a box from its shadow.** s1 (3.68 s): on "black" (6.08 s) a black box (*illustration*) sets in, its edges barely visible against the ground; on "hidden" (8.00 s) a dark panel closes over it completely; on "observations" (11.76 s) a light from the left throws its teal shadow onto a wall panel with `dropShadow` for about 2 s, then a plain teal silhouette holds; on "formal" (14.64 s) a violet model outline traces the silhouette, *precise enough for formal analysis?*.
- On "double-V" (16.52 s) a small V in the lower-left corner, its two strokes joined at the bottom; on "don't." (20.88 s) the join opens and the strokes stand apart: design here, testing there.
- s2 (21.92 s): chip 4; on "captured" (26.04 s) a model's frame with a few items inside; outside it, on "daylight" (32.32 s) a strip of daylight colour shifts in hue from morning to evening, and on "year," (34.96 s) again from season to season.
- s3 (35.88 s): on "contact" (36.56 s) two spacecraft surfaces meet; on "materials" (38.56 s) the surfaces' material swatches swap and the contact mark changes shape; on "solution." (41.44 s) chip 4 takes an amber ring, *no existing solution*.

---

## S9. Abstraction (~1.3 min) *[§2.3.1.2; PDF pp. 59–61]*

**S9.1: How much detail?**
- Challenge 5: what level of fidelity gets the information you're after? Too abstract, and the model tells you nothing; too detailed, and it's too complex to use.
- Challenge 6, the mirror image of challenge 4: instead of adding missing pieces, prune. How many details of the environment must be specified, and which parts of the environment, the robot and its algorithms can't be abstracted away without undermining the verification?

*Voiceover (recorded, F22, 32.00 s; cues s1 1.52 · s2 10.48 · s3 14.00):*
> Abstraction. {s1} Challenge five: what level of fidelity do you need to get the information you're after? Too abstract, and the model can't tell you anything. {s2} Too detailed, and it's too complex to use. {s3} Challenge six is the mirror image of challenge four. Instead of adding missing pieces, you prune. How many details of the environment must be specified? And which parts of the environment, the robot and its algorithms can't be abstracted away without undermining the verification?

*Animation, slide S9-1 · How much detail?*
- On "Abstraction." (0.00 s) the *Abstraction* column docks at the left edge; s1 (1.52 s): chip 5 lifts.
- **The device: a pre-incident plan drawn at three fidelities.** On "fidelity" (3.76 s) a fidelity dial sets in beside a building's pre-incident plan (*illustration*). On "abstract," (7.76 s) the dial turns hard left and the plan collapses to a single rectangle; on "anything." (9.68 s) *tells you nothing*.
- s2 (10.48 s): on "detailed," (10.72 s) the dial turns hard right and the plan fills with every wall, door, pipe and joint, too dense to read; on "use." (12.88 s) *too complex to use*.
- s3 (14.00 s): on "six" (14.48 s) chip 6 lifts; on "mirror" (15.28 s) it sets opposite a small chip 4 across a vertical mirror line. On "prune." (19.76 s) an eraser sweeps the dense plan and lines vanish under it; on "specified?" (23.12 s) the sweep slows; on "can't" (28.16 s) a few amber lines refuse to erase and lock in place, *can't be abstracted away*.

**S9.2: Where requirements end**
- Challenge 7: where does specifying requirements stop and designing start? For autonomy there's no clean line from abstract to detailed: a unit's specification depends on higher-level design choices, and those depend on which units were picked.
- Challenge 8: capturing the system's implicit goals, not just the explicit ones.
- Challenge 9: integrating performance, safety and security, which autonomous behaviors blend on purpose. An obstacle-avoidance algorithm on its own is judged by safety; in use, by what it does for the mission.

*Voiceover (recorded, F23, 44.08 s; cues s1 1.64 · s2 22.00 · s3 28.32):*
> Then requirements. {s1} Challenge seven: where does specifying requirements stop, and designing the system start? For autonomy, there's no clean line from abstract to detailed. The path winds: a unit's specification depends on higher-level design choices, while those choices depend on which units you picked. {s2} Challenge eight: how do you capture the system's implicit goals, not just the explicit ones? {s3} And challenge nine: how do you integrate performance, safety and security? Autonomous behaviors blend them on purpose. An obstacle-avoidance algorithm on its own is judged by safety. In use, it's judged by what it does for the mission.

*Animation, slide S9-2 · Where requirements end*
- On "requirements." (0.32 s) chips 7, 8 and 9 lift.
- **The device: the winding path from specifying to designing.** s1 (1.64 s): two bands, *specifying requirements* (violet) across the top and *designing the system* (blue) across the bottom. On "line" (10.24 s) a straight dashed line draws from one to the other and is struck out; on "winds:" (13.44 s) a ribbon between the bands fills with `zigzag` stripes whose amplitude grows from flat to full over about 2 s; on "higher-level" (16.64 s) a marker rides the ribbon up from a unit to a design choice, and on "picked." (21.04 s) back down again.
- s2 (22.00 s): a call card (*illustration*) with one written line; on "implicit" (25.08 s) dashed blank lines appear under it, unwritten, *implicit goals*; on "explicit" (26.72 s) the written line lights, *explicit goals*.
- s3 (28.32 s): three strands: "performance," (31.36 s), "safety" (31.96 s), "security?" (32.64 s); on "blend" (35.12 s) they braid into one rescue rope (*illustration*). On "obstacle-avoidance" (37.04 s) a card *obstacle avoidance* hangs from the rope; on "safety." (40.00 s) its label reads *judged by safety*; on "mission." (43.36 s) it turns over: *judged by the mission*.

---

## S10. Testing (~2.5 min) *[§2.3.1.3; PDF pp. 61–65]*

**S10.1: How much is enough?**
- Challenge 10: when is there enough evidence to say an autonomous system has been verified? Every system faces it; state space explosion makes it far harder here.
- Challenge 11: a simulation shows a boundary case, a bad outcome only because one message arrived before another. Can you make that happen in the physical world, to check it? Often not, and then you can't tell whether the simulation was right. Still very much unsolved.

*Voiceover (recorded, F24, 34.64 s; cues s1 2.72 · s2 15.92 · s3 24.64):*
> Testing is the biggest area. {s1} Challenge ten: when is there enough evidence to say an autonomous system has been verified? Every kind of system faces that question, but state space explosion makes it far harder here. {s2} Challenge eleven: a simulation shows a boundary case, say a bad outcome that happened only because one message arrived before another. {s3} Can you make that happen in the physical world, to check it? Often you can't, and then you can't tell whether the simulation was right. It's still very much unsolved.

*Animation, slide S10-1 · How much is enough?*
- On "biggest" (0.88 s) the *Testing* column docks at the left edge, the tallest; s1 (2.72 s): chip 10 lifts.
- **The device: a finish line that keeps moving.** On "evidence" (5.20 s) teal test reports start to stack up on the left; on "verified?" (7.52 s) a dashed line hangs above the stack, *enough?*; on "explosion" (12.48 s) the stack grows and the line climbs faster than it, and on "harder" (14.08 s) runs off the top of the frame.
- s2 (15.92 s): chip 11 lifts. On "simulation" (17.84 s) a simulation screen; on "boundary" (18.72 s) two messages arrive in it, *A then B*, and the outcome turns red; on "another." (23.84 s) the order is marked.
- s3 (24.64 s): on "physical" (26.16 s) the drill yard (callback S3-2) sets beside the screen; the same two messages fly there and their order keeps flipping; on "can't," (28.80 s) no red outcome appears; on "simulation" (31.52 s) the screen takes an amber *right?*; on "unsolved." (34.00 s) chip 11 takes an amber ring, *very much unsolved*.

**S10.2: Tests that generalize**
- Challenge 12: tests designed so that passing them shows a more general capability; otherwise acceptance tests predict nothing outside their own conditions.
- Challenge 13: reference missions hard in the right way, so doing well shows the capability of the whole system, not of a few components.
- Challenge 14: test sets that give the data to build models, or find where the boundaries and faults are in the state space: testing to learn, rather than testing to assure.

*Voiceover (recorded, F25, 36.64 s; cues s1 1.36 · s2 12.96 · s3 23.84):*
> Scenarios. {s1} Challenge twelve: how do you design tests so that passing them shows a more general capability? Otherwise, acceptance tests predict nothing outside their own conditions. {s2} Challenge thirteen: how do you choose reference missions that are hard in the right way, so doing well shows the capability of the whole system, not of a few components? {s3} And challenge fourteen: how do you choose test sets that give you the data to build models, or find where the boundaries and faults are in the state space? That's testing to learn, rather than testing to assure.

*Animation, slide S10-2 · Tests that generalize*
- On "Scenarios." (0.00 s) chips 12, 13 and 14 lift.
- s1 (1.36 s): a horizontal axis of conditions; on "passing" (4.96 s) a teal pass mark sets on it; on "general" (6.24 s) a bracket opens out from the mark across a wide span, *a general capability*; on "Otherwise," (8.00 s) the bracket shrinks back to the mark, *nothing outside its own conditions*.
- s2 (12.96 s): on "missions" (15.84 s) a course laid out through the drill yard (*illustration*); on "hard" (16.64 s) it bends past obstacles; on "whole" (20.72 s) running it lights every part of a blue system outline beside it; on "few" (22.16 s) a straight, easy course lights only two parts.
- **The device: probes that find a hidden edge.** s3 (23.84 s): on "test" (26.32 s) an amber field with a boundary hidden in it; on "build" (28.28 s) a few probes land scattered; on "boundaries" (30.08 s) each next probe lands where the last ones disagree, and the probes gather along the hidden edge until it shows as a dashed red line; on "learn," (34.08 s) the caption *testing to learn*, and on "assure." (35.84 s) *rather than testing to assure*.

**S10.3: What do we measure?**
- Challenge 15: once you have a reasonable model, how do you know it captured every emergent behavior?
- Challenge 16: operators can describe the task but lack tools to measure how well a robot does it, consistently. Challenge 17: two systems solve the same task and both pass; which is better, when the metric is only success or failure?
- Challenge 18: a requirement says the robot must avoid obstacles optimally. What does optimal mean, and how would you test it? No answer yet.

*Voiceover (recorded, F26, 39.68 s; cues s1 1.20 · s2 8.56 · s3 19.20 · s4 28.64):*
> Metrics. {s1} Challenge fifteen: once you have a reasonable model, how do you know it captured every emergent behavior? {s2} Challenge sixteen: operators can describe the task, but they lack tools to measure how well a robot does it, in a way that consistently reflects what it can really do. {s3} Challenge seventeen: two systems solve the same task, and both pass. Which is better, when the metric is only success or failure? {s4} And challenge eighteen: a requirement says the robot must avoid obstacles optimally. What does optimal mean, and how would you test it? That one has no answer yet.

*Animation, slide S10-3 · What do we measure?*
- On "Metrics." (0.00 s) chips 15 to 18 lift. s1 (1.20 s): on "model," (4.16 s) a model card with three small flames (callback S3-1) listed in it, *emergent behaviors found*; on "every" (6.32 s) its count reads *3 of ?*.
- s2 (8.56 s): on "describe" (11.12 s) a task card written in words; on "measure" (13.28 s) a ruler slides up beside the robot with no marks on it, *no tool to measure how well*.
- **The device: the hose test that only says pass.** s3 (19.20 s): on "two" (20.64 s) two hoses on a test bench (*illustration*); on "both" (23.28 s) each one's readout, with only two positions, *pass* and *fail*, clicks to *pass*; on "better," (25.04 s) a third column, *how well?*, opens beside them and stays blank for both.
- s4 (28.64 s): on "optimally." (33.52 s) a requirement card with the word *optimally*; on "optimal" (35.12 s) a scale slides under the word with no units on it; on "yet." (39.44 s) chip 18 takes an amber ring, *no answer yet*.

**S10.4: From samples to the whole**
- Challenge 19: from a finite set of samples, how do you predict performance across many variables? The key is finding the few factors with an outsize effect, so predictions need as few samples as possible: state space explosion at its core, with no general approach yet.
- Challenge 20: today's autonomy frameworks capture a design's structure, not what happens when its parts interact with each other and the world, so they can't say whether every emergent behavior was found. Existing frameworks don't address this yet.

*Voiceover (recorded, F27, 39.84 s; cues s1 1.44 · s2 24.08):*
> Assurance. {s1} Challenge nineteen: from a finite set of samples, how do you predict performance across many variables? The key is finding which few factors have an outsize effect in a given situation, so predictions need as few samples as possible. That's the state space explosion problem at its core, and there's no general approach yet. {s2} Challenge twenty: today's autonomy frameworks capture the structure of a design, not what happens when its parts interact, with each other and with the world. So they can't tell you whether every emergent behavior was found. Existing frameworks don't address this yet.

*Animation, slide S10-4 · From samples to the whole*
- On "Assurance." (0.00 s) chips 19 and 20 lift.
- **The device: a tornado chart of factors.** s1 (1.44 s): on "samples," (4.40 s) a few teal sample points on a strip; on "variables?" (7.52 s) a column of twelve unnamed factors (*for example*) sets in beside it. On "few" (10.56 s) a bar grows from each factor for its effect, most of them tiny; on "outsize" (11.84 s) the bars sort by length into a tornado, two long ones at the top. On "samples" (16.24 s) the sample points regroup along those two factors only. On "approach" (22.32 s) chip 19 takes an amber ring, *no general approach yet*.
- s2 (24.08 s): on "structure" (27.84 s) a block diagram in clean lines inside a frame, *what a framework captures*; on "interact," (30.72 s) amber dashed arcs appear between the blocks and out to the world, all outside the frame's reach; on "found." (36.80 s) one arc flickers with an amber *?*; on "yet." (39.60 s) chip 20 takes an amber ring, *not addressed yet*.

---

## S11. Tools (~3.1 min) *[§2.3.1.4; PDF pp. 65–68]*

**S11.1: New tools**
- Challenge 21: what new tools and techniques are needed? It depends on the process: checking the design as you go against a behavior oracle (the right action for each situation) needs different tools from verifying the system once the design is finished.
- Challenge 22: how do you verify that a physical robot is fit for a task? Some cases are obvious: a robot that can't sense colour, or works in the dark with an infrared sensor, can't sort things by colour.

*Voiceover (recorded, F28, 34.80 s; cues s1 2.24 · s2 20.08):*
> Finally, tools. {s1} Challenge twenty-one: what new tools and techniques do we need? It depends on the process. Checking the design as you go against a behavior oracle, which defines the right action for each situation, needs different tools from verifying the system once the design is finished. {s2} Challenge twenty-two: how do you verify that a physical robot is fit for a task? Some cases are obvious. A robot that can't sense colour, or one working in the dark with an infrared sensor, can't sort things by colour.

*Animation, slide S11-1 · New tools*
- On "tools." (0.96 s) the *Tools* column docks at the left edge; s1 (2.24 s): chip 21 lifts.
- On "process." (7.68 s) a design timeline runs left to right; on "oracle," (11.36 s) a behavior oracle (*situation → right action*) rides along it, leaving a small teal check at every design step; on "verifying" (16.64 s) a second timeline below it with a single check at its far end; on "finished." (18.72 s) the two are labelled *during design* and *after it*, with two different tool icons.
- **The device: the colour sorter, through its own eyes.** s2 (20.08 s): chip 22 lifts. On "physical" (23.20 s) a blue robot arm over a tray of coloured items (*illustration*); on "colour," (29.28 s) an inset shows what its sensor sees: the items lose their colour; on "dark" (30.96 s) the light goes out, and on "infrared" (31.68 s) the inset shows the items as grey shapes, all alike; on "colour." (34.32 s) *can't sort by colour*.

**S11.2: Mix the liquid** *(pause beat 3)*
- Most cases aren't obvious. A robot must mix a liquid that has separated in its container: name three ways.
- Answer: stir it with a tool held in the gripper; shake the container with the arm; or hold the container and drive over a bumpy surface. All three work, but someone writing the specification might not think of them all, and end up dictating how to do the job instead of the mixed liquid they want.

*Voiceover (recorded, F29, 37.14 s; cues s1 2.56 · s2 10.80 · s3 15.54 · s4 26.42; pause 11.55–15.54):*
> But most cases aren't obvious. {s1} A robot must mix a liquid that has separated in its container. How could it do that? Try to think of three ways. {s2} Your turn. `<gap 4>` {s3} It could stir the liquid with a tool held in its gripper. It could shake the container with its arm. Or it could hold the container and drive over a bumpy surface. {s4} All three work. But someone writing the specification might not think of them all, and end up dictating how to do the job, instead of the mixed liquid they actually want.

*Animation, slide S11-2 · Mix the liquid*
- On "obvious." (1.44 s) a container (*illustration*) with its liquid separated into two layers sets in at the centre.
- s1 (2.56 s): on "mix" (3.52 s) a blue gripper hovers over it; on "three" (9.44 s) three empty panels open below it. s2 (10.80 s): on "turn." (11.04 s) the question *Try to think of three ways.* holds. Pause, 11.55–15.54 s: the countdown ring empties in the top-right corner; nothing else moves.
- **The device: three ways to the same mixed liquid.** s3 (15.54 s): on "stir" (15.94 s) panel 1: a tool in the gripper stirs, and the layers blend; on "shake" (19.78 s) panel 2: the arm shakes the container, and the layers blend; on "drive" (24.26 s) panel 3: the robot holds it and drives over bumps, and the layers blend.
- s4 (26.42 s): on "All" (26.42 s) a green ✓ under each panel; on "specification" (29.06 s) a spec card (*for example*): *Stir the liquid.*; on "dictating" (32.34 s) panels 2 and 3 dim, ruled out by it; on "mixed" (35.06 s) the card rewrites itself as *The liquid is mixed.* and all three panels light again.

**S11.3: Too specific, too broad**
- Challenge 23: descriptive frameworks are either too specific, tying developers to particular tools, or too broad to apply to a real case; tools must work at both levels, from the system in its environment down to individual algorithms.
- Challenge 24: a process with feedback between the physical world, where the ground truth lives, and formal verification tools. Formal methods can predict emergent behavior and tame the state space, but only if their conclusions stay connected to the real system.

*Voiceover (recorded, F30, 38.56 s; cues s1 3.12 · s2 20.64 · s3 30.40):*
> Next: frameworks and feedback. {s1} Challenge twenty-three: descriptive frameworks are either too specific, tying developers to particular tools, or too broad to apply to a real case. We need tools that work at both levels, from the system in its environment down to individual algorithms. {s2} Challenge twenty-four: how do you build a process with feedback between the physical world, where the ground truth lives, and formal verification tools? {s3} Formal methods can predict emergent behavior and tame the state space, but only if their conclusions stay connected to the real system.

*Animation, slide S11-3 · Too specific, too broad*
- On "frameworks" (0.96 s) chips 23 and 24 lift.
- **The device: an adjustable nozzle.** s1 (3.12 s): a fire nozzle (*illustration*) on the left; on "specific," (6.88 s) it throws a narrow straight stream that hits one small box, *too specific*; on "broad" (10.88 s) its collar turns and the stream opens into a wide fog that covers everything thinly, *too broad*. On "both" (15.00 s) the collar sweeps between the two settings; on "environment" (16.88 s) the fog covers a whole system in its environment; on "algorithms." (19.04 s) the straight stream lands on one algorithm box inside it.
- s2 (20.64 s): on "physical" (25.16 s) the drill yard (callback S3-2) on the left, *ground truth*; on "formal" (28.08 s) a violet panel on the right, *formal verification tools*; on "tools?" (29.28 s) a loop of arrows draws between them.
- s3 (30.40 s): on "emergent" (31.84 s) the formal panel shows a prediction; on "only" (35.04 s) the loop's lower arrow breaks to a dashed line and the panel's prediction slides out of line with the yard; on "connected" (36.88 s) the arrow rejoins and the two line up again.

**S11.4: Wrong spec, or wrong world?**
- Challenge 25: when a robot fails, was the specification wrong, or the model of the environment? And how do you find whole classes of failure, not single cases, like a robot whose front wheel often goes over the cliff edge while its back wheels never do?
- A screwdriver: too soft a tip wears away, too hard strips the screw head; the designer's choice of hardness defines where it works. An autonomous system's designer makes the same kind of assumptions, but its operating space is so vast that those limits can't usefully be stated, or checked by the robot itself.

*Voiceover (recorded, F31, 45.52 s; cues s1 2.32 · s2 19.36 · s3 30.96):*
> Then there's diagnosis. {s1} Challenge twenty-five: when a robot fails, was the specification wrong, or the model of the environment? And how do you find whole classes of failure, not single cases, like a robot whose front wheel often goes over the cliff edge while its back wheels never do? {s2} Compare a screwdriver. Too soft a tip, and it wears away. Too hard, and it strips the screw head. Its designer picks the hardness, and that defines where it works. {s3} The designer of an autonomous system makes the same kind of assumptions. But its operating space is so vast that it's effectively impossible to state those limits in a way a user can act on, or to make sure the robot can tell when they've been broken.

*Animation, slide S11-4 · Wrong spec, or wrong world?*
- On "diagnosis." (0.80 s) chip 25 lifts. s1 (2.32 s): on "fails," (4.96 s) a red ✗ beside a robot (*illustration*); on "specification" (6.08 s) a violet spec card and on "environment?" (8.68 s) an amber environment model set in on either side, with an amber *?* between them.
- **The device: many runs at a cliff edge, overlaid.** On "classes" (10.96 s) a cliff edge seen from above (*illustration*); on "front" (15.04 s) dozens of faint runs are laid over each other and their front-wheel marks often cross the edge, red; on "back" (17.44 s) the back-wheel marks all stop short of it: *a class of failure, not a single case*.
- s2 (19.36 s): on "screwdriver." (19.84 s) a screwdriver tip with a hardness slider under it; on "soft" (21.36 s) the slider goes left and the tip wears away; on "hard," (23.92 s) it goes right and the screw head strips; on "picks" (27.36 s) it settles between them and a teal band marks *where it works*.
- s3 (30.96 s): on "autonomous" (31.80 s) the slider's single axis opens into a field of many axes, with no band; on "vast" (36.72 s) the field runs off every edge of the frame; on "impossible" (38.28 s) *limits too vast to state*; on "broken." (44.80 s) a small indicator on the robot, *limits broken?*, stays dark.

**S11.5: Patch it, then prove it**
- Challenge 26: replace or patch one algorithm. Can you prove you added no new failure modes without redoing the entire verification? That's the promise of modular design, but autonomous components lean on a complex web of each other, so a change can ripple through the rest. Still unsolved.
- Challenge 27: how do we verify systems designed to learn as they operate?

*Voiceover (recorded, F32, 31.76 s; cues s1 2.40 · s2 19.92 · s3 25.68):*
> And finally, change. {s1} Challenge twenty-six: you replace an algorithm, or patch one. Can you prove you added no new failure modes, without redoing the entire verification? That's the promise of modular design. But autonomous components lean on a complex web of each other, {s2} so a change in one can ripple through the rest. This one is still unsolved. {s3} And challenge twenty-seven: how do we verify systems that are designed to learn as they operate?

*Animation, slide S11-5 · Patch it, then prove it*
- On "change." (1.28 s) chips 26 and 27 lift.
- **The device: one patched node, and the ripple.** s1 (2.40 s): a web of blue component nodes; on "patch" (6.40 s) one node is swapped for a new one; on "failure" (9.52 s) the question *no new failure modes?*; on "modular" (14.40 s) the web pulls apart into separate boxes with clean edges, *the modular promise*; on "web" (18.56 s) the boxes tangle back into the web.
- s2 (19.92 s): on "ripple" (21.52 s) a ring spreads from the patched node along its links until it has reached every node; on "unsolved." (24.24 s) chip 26 takes an amber ring, *still unsolved*.
- s3 (25.68 s): on "twenty-seven:" (26.48 s) chip 27 moves to the front; on "learn" (30.56 s) the web's links begin to redraw on their own (callback S5-1's drifting map), and keep redrawing to the end.

---

## S12. Hard, not hopeless (~1.2 min) *[§2.4; PDF pp. 68–71]*

**S12.1: Two maps, joined**
- Each open challenge runs back to one or more of the broken assumptions. Challenge 1 touches analysis tools, emergent behavior and the state space; challenge 11 touches ground truth and communication; challenge 9 cuts across all eight.
- Underneath many of them sits one fundamental question: how do you produce test sets that reveal where the boundaries and faults are in a huge state space? Answering it means building better analysis tools, and knowing which information actually matters.

*Voiceover (recorded, F33, 35.36 s; cues s1 2.40 · s2 19.20):*
> Here's how the two maps join up. {s1} Each open challenge runs back to one or more of the broken assumptions. Challenge one touches analysis tools, emergent behavior and the state space. Challenge eleven touches ground truth and communication. Challenge nine cuts across all eight. {s2} And underneath many of them sits one fundamental question: how do you produce test sets that reveal where the boundaries and faults are in a huge state space? Answering it means building better analysis tools, and knowing which information actually matters.

*Animation, slide S12-1 · Two maps, joined*
- On "maps" (0.88 s) the four columns of chips (recurring 4) sit across the top and the status board (recurring 3), now large, across the bottom.
- **The device: threads from the challenges down to the assumptions.** s1 (2.40 s): on "runs" (3.68 s) faint threads hang from the chips toward the slots; on "one" (7.60 s) chip 1's threads brighten to slots 2, 3 and 4 (*analysis tools*, *emergent behavior*, *state space*); on "eleven" (12.96 s) chip 11's to slots 6 and 7; on "nine" (16.72 s) chip 9's fan out to all eight.
- s2 (19.20 s): on "underneath" (19.36 s) the threads fade; on "fundamental" (21.44 s) a gold question card rises from beneath the board: *how do you produce test sets that reveal boundaries and faults?*; on "boundaries" (25.84 s) the probes from S10-2 (callback) play inside the card and find their hidden edge.
- On "analysis" (31.20 s) a line under the card, *better analysis tools*; on "information" (33.28 s) a second, *knowing which information matters*.

**S12.2: Hard, not hopeless**
- The double-V quietly assumes that complete specifications can be written, analysis tools exist, emergent behavior can be modeled, the relevant information can be known, experiments are reproducible, ground truth is available, communication can be modeled, and the system doesn't learn as it runs. Autonomy breaks every one.
- Answering the fundamental questions tells us when existing tools still apply, and when new ones are needed. Verifying autonomous systems is a challenge, not an unsolvable one.

*Voiceover (recorded, F34, 34.88 s; cues s1 2.80 · s2 22.72):*
> So, the double-V quietly assumes that {s1} complete specifications can be written, analysis tools exist, emergent behavior can be modeled, the relevant information can be known, experiments are reproducible, ground truth is available, communication can be modeled, and the system doesn't learn as it runs. Autonomy breaks every one. {s2} But answering the fundamental questions tells us when our existing tools still apply, and when we need new ones. Verifying autonomous systems is a challenge. It isn't an unsolvable one.

*Animation, slide S12-2 · Hard, not hopeless*
- On "double-V" (0.88 s) a small, uncrossed double-V sets in the upper left, with the status board under it.
- **The device: the board turned over to show what the V took for granted.** s1 (2.80 s): each slot turns over as the voice reads it and shows the assumption on its back: "complete" (2.80 s), "analysis" (5.56 s), "emergent" (7.12 s), "relevant" (9.48 s), "experiments" (11.60 s), "ground" (13.68 s), "communication" (15.44 s), "doesn't" (18.00 s). On "breaks" (20.96 s) all eight turn back at once to their red, numbered faces, and the small V takes its X tags.
- s2 (22.72 s): on "answering" (22.88 s) the gold question card (callback S12-1) sets centre; on "existing" (25.60 s) a fork opens under it, left arm *existing tools still apply*; on "new" (28.40 s) right arm *new tools needed*.
- On "challenge." (31.84 s) the caption *a challenge*; on "unsolvable" (33.60 s) a green line under it, *not an unsolvable one*.

---

## S13. Outro (~0.5 min)

**S13.1: Recap**
- Autonomy breaks the assumptions under the testers' double-V: eight of them, from specification to learning.
- What's left is twenty-seven open challenges, in models, abstraction, testing and tools.
- Underneath sits one question: how to choose the tests that show where a system's boundaries and faults really are.

*Voiceover (recorded, F35, 23.12 s; cues s1 0.72 · s2 8.48 · s3 15.36):*
> In short. {s1} Autonomy breaks the assumptions under the testers' double-V: eight of them, from specification to learning. {s2} What's left is twenty-seven open challenges, in models, abstraction, testing and tools. {s3} And underneath sits one question: how to choose the tests that show where a system's boundaries and faults really are.

*Animation, slide S13-1 · Recap*
- **The device: three tiles, three callbacks.** s1 (0.72 s): tile 1, the crossed double-V with its status board (callback S6-1), sets on the left; on "eight" (5.28 s) its slots light in one sweep, and on "learning." (7.52 s) its caption, *8 assumptions broken*.
- s2 (8.48 s): tile 2, the four columns of chips (callback S7-1), in the middle; on "twenty-seven" (9.44 s) the count *27*; the column heads light as named: "models," (11.84 s), "abstraction," (12.56 s), "testing" (13.64 s), "tools." (14.24 s).
- s3 (15.36 s): tile 3, the probe field (callback S10-2), on the right; on "choose" (18.32 s) the probes land; on "boundaries" (20.76 s) the hidden edge shows; nothing moves after "are." (22.56 s).

**S13.2: Title card**
- *Every Arrow Crossed.* A diagram with nearly every arrow crossed: that's where the work begins.

*Voiceover (recorded, F36, 5.28 s; cues s1 3.44):*
> A diagram with nearly every arrow crossed. {s1} That's where the work begins.

*Animation, slide S13-2 · Title card*
- On "diagram" (0.28 s) the crossed double-V fills the frame, faint; on "crossed." (2.32 s) the title *Every Arrow Crossed* sets over it.
- s1 (3.44 s): on "work" (4.08 s) one new gold arrow starts to draw upward from the bottom of the V, uncrossed; on "begins." (4.40 s) it keeps drawing to the end of the scene.

---

## Appendix A: Facts and corrections

From the old outline's accuracy notes, checked against the source (PDF pp. 47–71). Those that bear on what is shown:
1. **Source of the diagram.** The source credits the "CMU Systems Engineering Institute", but its link goes to the SEI blog (insights.sei.cmu.edu), which is Carnegie Mellon's *Software* Engineering Institute. The recorded voice says "Software Engineering Institute" (F03), and S1-1's dim credit says the same.
2. **X positions** follow the source's diagrams (Figs. 2.2–2.9) closely but not exactly; assumptions 3 and 4 share the cross links, as in the source. Each slide names where its X tags land: 1 the requirements-level tests and the links from user requirements through architecture; 2 the architecture, component and unit model tests; 3 the cross links and integration tests; 4 the cross links and every built-part test link; 5 the built system's tests; 6 the built-part test links and the climb between test levels; 7 the unit, integration and system tests; 8 the top of the V.
3. **The 64 / million / trillion counts (S3-3)** are an illustration of state space explosion, labelled *for example*: 4³ = 64; 4¹⁰ = 1,048,576 ("over a million"); 4²⁰ = 1,099,511,627,776 ("about a trillion", shown as *about 1.1 trillion*). The *one test: 1 in …* lines are the same numbers.
4. **The bug and the month of learning** (pause beats S4.1, S5.1) are the old outline's framing of the source's points about reproducibility and learning systems; the "month" and "day 0 … day 30" are illustration.
5. **The links in S12-1** are only those stated in the source's prose and recorded in the voice: 1 → analysis tools, emergent behavior, state space; 11 → ground truth, communication latency; 9 → all eight. The old outline's other rows (14, 22, 25, 27) are not shown, because the voice does not name them and the screen shows one moving idea at a time.
6. **Unsolved status** is shown (an amber ring on the chip) only where the source says it: 4 (no existing solution), 11 (very much unsolved), 18 (no answer yet), 19 (no general approach yet), 20 (not addressed yet), 26 (still unsolved). Challenge 1's "when one is adequate is still an open question" is a caption, not a ring.
7. **Challenge wording** is shortened for the screen; the meaning is kept.
8. **Illustrations, not from the source,** each labelled where it could be mistaken for data: the check board and bay door (S0-1); the hose coupling and its test sheet (S2-1); the hose lay and gauges (S2-2); the fire triangle (S3-1); the drill yard, the gravel lot and the rover's run (S3-2); the factor dials (S3-3, *for example*); the logbook entries (S4-1, *sketch*); the racing message dots and the robot's turn (S4-2); the vehicles, tape measure and tracking cones (S4-3); the console and its message log (S4-4, *sketch*); the inspection tag, map and action table (S5-1); the struts (S5-2); the drill tower, building and couplings (S8-1); the black box and its shadow, the daylight strip and the spacecraft surfaces (S8-2); the pre-incident plan and eraser (S9-1); the call card and the rope (S9-2); the report stack and its receding line (S10-1); the condition axis, the course and the probe field (S10-2); the flames counted *3 of ?*, the blank ruler and the two hoses (S10-3); the twelve unnamed factors (S10-4, *for example*); the oracle timeline and the sorter's inset (S11-1); the container, the three panels and the spec card (S11-2, *for example*); the nozzle and the feedback loop (S11-3); the cliff runs and the hardness slider (S11-4); the component web (S11-5). The cliff (front wheel often over, back wheels never), the screwdriver, the colour sorter, the liquid and its three methods, daylight and spacecraft contact are the source's own examples.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, as written in `narration/main/F*.txt`. Nothing here is to be re-recorded. No audio tags were used.

| Written on screen | Spoken (narration spelling) | Where |
|---|---|---|
| double-V | "double-V" (said "double V") | F03, F05, F18, F21, F34, F35 |
| SEI | not said; "Carnegie Mellon's Software Engineering Institute" | F03 |
| 1–8 (assumption numbers) | "First" … "Eighth, and last" | F07–F16 |
| challenge 1–27 | "Challenge one" … "challenge twenty-seven" | F20–F32 |
| 64 | "sixty-four" | F11 |
| 27 | "twenty-seven" | F02, F19, F35 |
| GPS | "GPS" (as letters) | F14 |
| V | "V" | F07, F14, F17, F18 |

## Appendix C: Build plan

A Remotion project in `products/every-arrow-crossed/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake kit, `products/who-owns-this/part1/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Ring`), `src/Board.tsx`, `src/chrome.tsx` (chapter pill, a 1.4 s bumper at each of the 14 sections, the segmented progress bar), `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/palette.ts`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out the Rust-only `rustkit.tsx`, that project's `motifs.tsx`, `script.mjs` and scenes. Swap `C` to the series palette of *No Better Than Its Parts* (ground #0a0f1f, panel #151c36, panel2 #1b2444, line #33406b, text #f1f4ff, dim #9eabd0, blue #5b9dff, slate #b3bdd8, teal #3fd6c6, gold #ffcf5c, amber #ff9d4d, violet #b08cff, red #ff6b7a, green #5fe08a).
2. **Write `src/motifs.tsx`** for the recurring elements: `DoubleV` (boxes, strokes, test tabs, dotted links, the validation/verification line, anchors for X tags, a `crossed` set keyed by assumption with a `dimBefore` time), `XTag` (red X plus numbered hanging tag), `StatusBoard` (eight slots, `filled` and `lit` keyed to times, a turn-over face for S12-2), `Chip` (gold numbered disc, optional amber ring), and the countdown ring (the kit's `Ring`). Fire-station props (bay door, hose lay, logbook, console, tag, drill tower, couplings, nozzle) are flat slate SVG in the same file, each carrying its `Illus` label.
3. **Audio.** Copy `deck/audio/F01.mp3 … F36.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 36 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F36`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'13.16s'`, the word's start as written in this outline); a helper `at('gravel', 13.16)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F12 has one 4.0 s gap, 17.554–21.551 s; F16 one, 24.529–28.526 s; F29 one, 11.546–15.543 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer:
   - `gridlines` (S3-3, F11): on the grid layer only, `gridSize` from about 120 down to 2, `rotationX` and `perspective` tilting it back, 11.60–16.40 s; afterwards a plain gradient haze;
   - `blur` (S4-3, F14): on the true-position dot only, radius 0 → ~18 → held, 33.36–35.10 s; the sharp reported dot is on a separate layer;
   - `scanlines` (S4-4, F15): on the console's screen only, `offset` scrolling, `amount` ~0.35, 14.96–16.90 s;
   - `skew` (S5-1, F16): on the field robot's layer only, `x` 0 → ~16°, origin at its base, 32.41–34.40 s, then a CSS skew holds the shape; the ghost outline is a separate layer;
   - `dropShadow` (S8-2, F21): on the black box's layer, `color` teal #3fd6c6, large `offsetX`, 11.76–13.80 s, then a plain teal silhouette; the box itself is drawn near-black so only the shadow reads;
   - `zigzag` (S9-2, F23): on the ribbon shape with `maskToSourceAlpha`, colours violet and blue, `amplitude` 0 → full, 13.44–15.50 s, then plain SVG zigzag stripes hold.
   **Built (storyboard, 2026-12-12):** all six work as planned in their windows, checked at the first, middle and last frame. `gridlines` (F11) runs `gridSize` 120 → 2 on an exponential curve with `rotationX` up to 62° and `maskToSourceAlpha`, then a gradient haze takes over. `zigzag` (F23) hands off at 15.50 s to an exact SVG copy of the shader's last frame (same stripe width, wavelength and amplitude), so the change can't be seen. `skew` (F16) is followed by a CSS `skewX(16deg)` with the same origin and lean.
   **Their parameters are unchecked;** read each `.d.ts` before building (`zigzag` and `gridlines` draw generated patterns, so they need `maskToSourceAlpha` or a dedicated layer), and test each on a full-size still before building the scene round it. Keep every effect wrapper inside the viewport and fade it with an overlay, not with opacity below 1 (§8, `HtmlInCanvas` limits).
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no figure drawn, every illustration labelled, moving things never crossing text); then render to `out/every-arrow-crossed.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 19:55.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Every Arrow Crossed*, the old deck's title, kept: the recorded voice ends on it in F36 ("A diagram with nearly every arrow crossed"). The old outline's alternatives (*Broken Assumptions*, *Twenty-Seven Questions*) are dropped.
- **Recorded lines that break a rule:** none. The voice names no source, author, chapter, figure or other video. "Carnegie Mellon's Software Engineering Institute" (F03) is an institution credited as the diagram's origin, as the old outline decided. "Users", "operators", "the designer", "developers", "the people verifying it" and "someone writing the specification" are roles. "Next" (F13, F14, F21, F30) refers to the next test, level or item inside the video. "Here they are, briefly" (F19) points inside the video.
- **The old outline's open decisions, settled:**
  - The title is *Every Arrow Crossed* (above).
  - **Challenge pace:** all twenty-seven challenges stay. They are recorded (F20–F32, about 7.6 min) and nothing may be cut.
- **On screen versus the old reveal.js deck:**
  - **One colour for every X.** The old deck gave each broken assumption its own X colour (red, orange, yellow, lime, sky, deep blue, violet, magenta). The series palette has no room for eight extra hues with fixed roles, so every X tag is red and carries its assumption's number, and the status board names each number. Earlier tags dim to the caption colour, as before.
  - **One colour for the challenges.** The old deck coloured challenge chips by area (models lilac, abstraction amber, testing teal, tools gold), which would clash with the fixed roles of violet, amber and teal here. All chips are gold; the area is carried by the column a chip sits in and by the docked column at the left edge of S8–S11.
  - **The status board** replaces the old X legend strip, and it is filled at the end of each assumption slide rather than growing beside the V; it lets S12-1 and S12-2 tie the challenges back to the assumptions.
  - **The old matrix (S12.1)** of seven challenges × eight assumptions becomes threads from the three challenges the voice names; the old outline's other four rows (14, 22, 25, 27) are left out (Appendix A.5).
  - **The old outline's challenge-area colours, "paper grey: people" and the eight X colours** are dropped with the old palette; no people are drawn.
  - **Pictures new to this remake** (all *illustration*): the bay door (S0-1), the hose coupling's test sheet (S2-1), the hose lay (S2-2), the fire triangle (S3-1), the drill yard and gravel lot (S3-2), the logbook (S4-1), the dispatch console (S4-4), the inspection tag (S5-1), the struts (S5-2), the drill tower and couplings (S8-1), the shadow box (S8-2), the pre-incident plan (S9-1), the call card and rope (S9-2), the receding line (S10-1), the probe field (S10-2), the two-position hose test (S10-3), the tornado chart (S10-4), the sorter's inset (S11-1), the nozzle (S11-3), the overlaid cliff runs (S11-4), the component web (S11-5), the threads (S12-1), the turned-over board (S12-2).
  - **The old outline's illustration numbers** (64, a million, a trillion) are kept and given exact values on screen (Appendix A.3).
  - The old outline's *[§…]* tags gain PDF page numbers.
- **Storyboard build deviations (2026-12-12):**
  - **S0-2 (F02):** 27 X tags rain in (one on every distinct target, plus one extra on a test tab) so they can fly into the 27 chips one for one.
  - **S3-3 (F11):** the 4×4×4 block is a flat isometric SVG drawing, not CSS 3D.
  - **S5-2 (F17):** the leaning robot stands beside the struts on the right, not under them, so it doesn't cover their labels. The status board appears only when the V comes back.
  - **S8–S11 docked column:** each lifted chip shows a short question in the strip (for example *A model from observations alone?*), written from that challenge's bullet. Follow-up slides in the same area start with the column already docked.
  - **S11-2 (F29):** the docked column and chip 22's question stay on screen, static, through the pause.
  - **S12-1 (F33):** at "runs" short faint threads hang from every chip without reaching a slot. Only the three named challenges' threads reach the board (A.5).
  - **S12-2 (F34):** the small V and board fade out at s2 to make room for the question card and fork.
  - **Short captions added** where a picture needed a word: *what was included* / *left out* (F10), *no clean line* (F23), *finished system*, *two different jobs, two different kinds of tool*, the sensor-inset captions and *lights out* (F28), *collar*, *observations* / *conclusions*, *connection lost* / *lined up again* (F30), *cliff*, *front wheel: often over*, *back wheels: never*, *tip wears away*, *head strips* (F31), *one change reaches every part*, *links rewiring as it learns* (F32), *what the double-V quietly assumes*, *autonomy breaks every one* (F34), and *where the boundaries are* under tile 3 (F35).
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `gridlines` the grid of situations collapsing into haze, `blur` the true position that can't be seen sharply, `scanlines` the console waiting for a message that never comes, `skew` the learned system leaning away from the accepted one, `dropShadow` a box known only by its shadow, `zigzag` the winding path between specifying and designing.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source (PDF pages of `material/verif-auto-sys.pdf`) |
|---|---|---|---|
| F01 | S0.1 | S0.1 | §2.1, p. 47 |
| F02 | S0.2 | S0.2 | §2.2, p. 48; §2.3, p. 57 |
| F03 | S1.1 | S1.1 | §2.2, pp. 48–49 |
| F04 | S1.2 | S1.2 | §2.2, pp. 48–49 |
| F05 | S1.3 | S1.3 | §2.2, pp. 48–49 |
| F06 | S1.4 | S1.4 | §2.2, p. 49 |
| F07 | S2.1 | S2.1 | §2.2.1, p. 49 |
| F08 | S2.2 | S2.2 | §2.2.2, p. 50 |
| F09 | S3.1 | S3.1 | §2.2.3, pp. 50–51 |
| F10 | S3.2 | S3.2 | §2.2.4, p. 51 |
| F11 | S3.3 | S3.3 | §2.2.4, pp. 51–52 (counts computed, A.3) |
| F12 | S4.1 | S4.1 | §2.2.5, pp. 52–53 (pause framing, A.4) |
| F13 | S4.2 | S4.2 | §2.2.5, p. 53 |
| F14 | S4.3 | S4.3 | §2.2.6, pp. 53–54 |
| F15 | S4.4 | S4.4 | §2.2.7, pp. 54–56 |
| F16 | S5.1 | S5.1 | §2.2.8, p. 56 (pause framing, A.4) |
| F17 | S5.2 | S5.2 | §2.2.8, p. 56 |
| F18 | S6.1 | S6.1 | §2.2, pp. 56–57 |
| F19 | S7.1 | S7.1 | §2.3, §2.3.1, p. 57 |
| F20 | S8.1 | S8.1 | §2.3.1.1, pp. 57–58 |
| F21 | S8.2 | S8.2 | §2.3.1.1, pp. 58–59 |
| F22 | S9.1 | S9.1 | §2.3.1.2, p. 59 |
| F23 | S9.2 | S9.2 | §2.3.1.2, pp. 60–61 |
| F24 | S10.1 | S10.1 | §2.3.1.3, pp. 61–62 |
| F25 | S10.2 | S10.2 | §2.3.1.3, p. 62 |
| F26 | S10.3 | S10.3 | §2.3.1.3, pp. 63–64 |
| F27 | S10.4 | S10.4 | §2.3.1.3, pp. 64–65 |
| F28 | S11.1 | S11.1 | §2.3.1.4, p. 65 |
| F29 | S11.2 | S11.2 | §2.3.1.4, pp. 65–66 |
| F30 | S11.3 | S11.3 | §2.3.1.4, p. 66 |
| F31 | S11.4 | S11.4 | §2.3.1.4, p. 67 |
| F32 | S11.5 | S11.5 | §2.3.1.4, pp. 67–68 |
| F33 | S12.1 | S12.1 | §2.4, pp. 68–69; Table 2.1, pp. 70–71 (links per A.5) |
| F34 | S12.2 | S12.2 | §2.4, pp. 68–69 |
| F35 | S13.1 | S13.1 | — (recap) |
| F36 | S13.2 | S13.2 | — |

Not used, as in the old outline: the source's mapping of each challenge to later chapters, its cross-reference table as a table, and its editorial notes.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the double-V, the X tag, the status board, the challenge chip, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a station check board of four old problems; the bay door rolling up on an autonomous vehicle | — |
| S0-2 | X tags raining on a faint V, then lifting off and turning into 27 gold chips | — |
| S1-1 | model boxes down the left stroke, ruled with more detail at each step | — |
| S1-2 | blue blocks clicking together up the right stroke into a vehicle | — |
| S1-3 | a dotted thread drawn across each level; a dashed line splitting validation from verification | — |
| S1-4 | three lines of fine print under the V, their hairlines snapping | — |
| S2-1 | a test sheet for a hose coupling beside a blank one for a behavior | — |
| S2-2 | a hose lay with a gauge only at the pump, blank gauges at every split | — |
| S3-1 | a fire triangle of platform, environment and designed behavior, a flame where they meet | — |
| S3-2 | the drill yard's clean run beside the same run failing in a gravel lot; a model frame shutting out amber factors | — |
| S3-3 | a 4 × 4 × 4 block flattened into a grid that collapses into haze | `gridlines` |
| S4-1 | two matching entries in the station logbook with different outcomes (pause ring) | — |
| S4-2 | the same run replayed and overlaid: a race won by the other message | — |
| S4-3 | a tape measure that locks on a car and can't reach a drone; the true position out of focus | `blur` |
| S4-4 | the dispatch console's sent and received columns; sound bending underwater; a blackout marked in advance | `scanlines` |
| S5-1 | an inspection tag punched on acceptance and thirty days since; the field robot leaning off its ghost (pause ring) | `skew` |
| S5-2 | three struts under the top of the V, buckling | — |
| S6-1 | a roll call down the status board, each slot's tags pulsing on the V | — |
| S7-1 | one numbered row of 27 chips cut into four lengths that rise into columns | — |
| S8-1 | a drill tower beside the building it stands for; standard couplings fitting one test line | — |
| S8-2 | a black box known only by its teal shadow; a daylight strip shifting hue | `dropShadow` |
| S9-1 | a pre-incident plan at three fidelities on a dial; an eraser that some lines resist | — |
| S9-2 | a winding ribbon between specifying and designing; a call card's unwritten lines; three strands braided into a rope | `zigzag` |
| S10-1 | a stack of test reports chasing a finish line that climbs faster | — |
| S10-2 | a pass mark's bracket of conditions; a drill course lighting a whole system; probes gathering on a hidden edge | — |
| S10-3 | two hoses on a test bench whose readout only says pass; a ruler with no marks | — |
| S10-4 | a tornado chart of factor effects; amber interaction arcs outside a framework's frame | — |
| S11-1 | an oracle riding the design timeline; the colour sorter's inset going grey | — |
| S11-2 | three panels, three ways to the same mixed liquid; a spec card rewritten from method to end state (pause ring) | — |
| S11-3 | an adjustable nozzle from straight stream to wide fog; a feedback loop that breaks and rejoins | — |
| S11-4 | dozens of runs overlaid at a cliff edge; a screwdriver's hardness slider opening into a vast field | — |
| S11-5 | a web of components; one patched node and the ripple through it | — |
| S12-1 | threads from three challenge chips down to the assumption slots; the question card rising | — |
| S12-2 | the status board turned over to show what the V assumed; a fork of existing and new tools | — |
| S13-1 | three recap tiles (callbacks S6-1, S7-1, S10-2) | — |
| S13-2 | the title over the crossed V; one new gold arrow drawing up | — |
