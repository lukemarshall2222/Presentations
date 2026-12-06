# Where the Spec Ends
### How to specify what an autonomous system must do, without designing how it does it
*An explainer for Chapter 4, "Specification of Autonomous Behavior", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026). The chapter is by S. Redfield and J. Lennon (U.S. Naval Research Laboratory), book pp. 81–119 (PDF pp. 101–140).*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It assumes no other video in the series.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the editors", "this article", "Chapter 2", "Section 4.x" or "Figure 4.x". Section tags like *[§4.3.4]* are production notes only.
- **Handling the source's own voice.** The source writes as "we". The video does not adopt that voice; it presents the ideas as "one approach", "this approach" or simply states them.
- **Handling the editorial note.** The source opens with an editorial note that maps it to numbered challenges in another part of the book. We drop it entirely.
- **Handling "future work".** The source says comparing capabilities by distance, and judging adequacy, are left for later. The video says so once, plainly ("that part is still open"), and never promises a sequel.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:21 as voiced (8 sections, 30 frames; storyboard plan 21:32). Target was ~18–19 min. |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what requirements, testing and a robot behavior are. No formal-methods or robotics background is needed. |
| **Thesis** | You cannot verify a system without a specification of what it should do, and autonomous systems make that specification unusually hard to write: their whole point is that nobody can say in advance which action is right in which situation, so specification writers keep sliding into designing the behavior themselves. One approach draws the line explicitly. (1) The **task/behavior duality**: a task (a desired capability) and a behavior (a provided capability) need exactly the same information to specify, so describe both in one language. (2) The **Capability Representation**: four facets (Context, Action, Platform, Environment), where stopping a facet early marks **abstraction** (every option must work) or **uncertainty** (any option is allowed: the autonomy decides), and a **success tag** says how much testing it takes. (3) **Capability Analysis Tables**: a readable grid of inputs, outputs, conditions and states that records the design, exposes gaps (a missing failure row, a missing exit), nests into a hierarchy, and lets equal capabilities be verified once. If it's in the representation, it's specification; if the representation fills the table's cells, it has become design. |
| **One-line answer** | Say what the autonomy must achieve, where it must work and how it will be judged, and stop exactly where the robot is supposed to decide; everything past that line is design, and a table makes the line, and the gaps in the design, visible. |

**Terminology (say each once, when it first appears):**
- **Specification**: the required properties and abilities of a system: what it must do, not how. (Not the computer-science sense of a formal spec in a mathematical language.)
- **Verification vs validation**: verification compares the system with the specification; validation checks the finished system against what the customer actually needs.
- **Autonomous**: chooses its actions at run time from locally sensed information rather than from commands.
- **Capability**: "the power or ability to do something". A **provided capability** is the power (a behavior); a **desired capability** is the something (a task).
- **Task/behavior duality**: every capability is both a task and the behavior that does it; change either and you have a new capability.
- **Capability Representation (CR)**: four facets: **Context (T)**, **Action (A)**, **Platform (P)**, **Environment (E)**.
- **Abstraction**: a region where *all* options must be supported. **Uncertainty**: a region where *any* option is allowed; in the Action facet it marks where the autonomy decides.
- **Success tag (S-tag)**: how success is judged: *any* (one working case is enough), *accuracy* (hit a specific target within a tolerance), *range* (respond correctly across every input), *all* (work everywhere in the range).
- **Capability Analysis Table (CAT)**: rows are outputs, columns are inputs; each cell holds a **condition** and the **behavior** that runs; conditions are **T** (trigger), **P** (precondition), **O** (ongoing). **Old State / New State** columns track transitions.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Text is set in Figtree; capability formulas and table cells use JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - 🟪 **Lilac:** the task, the specification, the desired capability; the Context facet
  - 🟦 **Blue:** the robot, the behavior, the design, the provided capability; the Action facet
  - ⬜ **Slate:** the Platform facet (motors, sensors)
  - 🟧 **Amber:** the environment and uncertainty; the Environment facet; the countdown ring
  - 🩵 **Teal:** verification and testing; success tags
  - 🟨 **Gold:** the capability itself, where task and behavior meet
  - 🟥 **Red:** gaps, missing rows, failures
  - ✅ **Green:** matches, checked answers, the takeaway banner
- **Motion rules:**
  - One new idea per beat.
  - Every abstract claim is followed at once by a concrete picture.
  - Never more than ~4 lines of text on screen at once; lists build one item at a time.
  - Tables are drawn small (≤ 4 columns, ≤ 4 rows visible), never the source's full grids.

### Recurring motifs
1. **The line.** A dashed vertical line splits the screen: *specification* (lilac, left) and *design* (blue, right), labelled like an old map: "here be specification" / "here be design". It appears in S0, is blurred in S2, and is drawn exactly in S6.
2. **The two halves of a capability.** A gold coin with a lilac face (task) and a blue face (behavior). It flips in S3 and returns whenever a behavior is swapped for a capability.
3. **The four-facet card.** T / A / P / E as four stacked tabs (lilac, blue, slate, amber), reused for every capability.

### Running examples (all from the source)
- **"Avoid obstacles":** what counts as an obstacle? If the goal is "don't damage the robot", it drives through drywall and dodges raindrops; if it is "don't damage the surroundings", it avoids drywall and ignores raindrops. And handedness: always turn the same way.
- **The word processor:** type "k", and the document and screen must show "k"; same input, same output. An autonomous system may need different actions in situations that look identical, or even are identical.
- **Half an inch:** changing a measurement by half an inch has predictable effects on the structure and unpredictable effects on the autonomy.
- **grasp cup:** the task (start not touching a cup, end with the gripper constraining it on every axis) and its dual behavior; narrow it to cups with handles and it is a different capability.
- **move-motor on a spacecraft arm:** used in three ways: a system checkout after launch (does each motor move at all?), a calibration routine (does it reach a set angle accurately?), and autonomous avoidance (does it follow commanded speed and direction?). Same core capability, three Context facets, three success tags.
- **The Braitenberg vehicle 2B:** two light sensors, two motors, crossed: the left sensor drives the right motor. A two-row table.
- **A generic behavior table:** behaviors B1–B5, where B5 can hand back to B1 when it succeeds, but nothing says what happens when it fails. *(Pause beat, S5.4.)*
- **System checkout:** move the arm motor, then the gripper motor, then the camera's pan-tilt motor, take a picture, send it as a test message, exit; any failure triggers a fault response.

### Pause beats (4 s countdown ring each)
1. **S1.4 Spec or design?** Four statements; which describe what, and which describe how?
2. **S4.3 Delete three words.** A flat floor "perpendicular to gravity" must work in a garage, an office and a kitchen. Remove "perpendicular to gravity": what must the robot handle now?
3. **S5.4 What's missing?** A small table where B5 returns to B1 when it succeeds.

---

## S0. Cold open (~1.4 min) *[§4.2.1, abstract]*

**S0.1: Avoid obstacles**
- A rover, a drywall panel, raindrops. A lilac note: "avoid obstacles".
- Goal A, "don't damage the robot": raindrops are obstacles (red outline), the drywall isn't; the rover drives through the panel.
- Goal B, "don't damage the surroundings": the drywall is an obstacle, the raindrops aren't.
- Same two words, opposite robots.

**S0.2: No spec, no verification**
- Three boxes: specify → design → verify; the verify arrow loops back to "specify".
- The specification must be specific enough to verify, but not so detailed that it forces a design.
- The dashed line appears between spec and design, with a "?" on it. Title question: *where does the specification end and the design begin?*

## S1. Why it's hard (~4 min) *[§4.2.3]*

**S1.1: Same input, same output**
- A word processor: "k" typed → "k" stored → "k" shown. Predictability is the requirement.
- A rover at two identical-looking doorways takes different actions. "Unpredictable by design."

**S1.2: The lookup table you can't write**
- A two-column table "situation → action" starts filling: temperature, visibility, earthquake, downpour, bystander, battery level, tire tread, worn sensor… it runs off the screen.
- If you could fill it, you wouldn't need autonomy.
- What you *can* state: the inputs (what it senses) and the outputs (how it can move). What you can't: which output for which input.

**S1.3: Said in the negative**
- "The system shall not hit things." But what should it do? Stop, turn left, turn right, back up: it depends on goals, its state and the world at that moment.
- So the specification must carry deliberate uncertainty and abstraction: defined, but not decided.

**S1.4: Half an inch** — *ends in pause beat 1*
- A bracket changes by half an inch: the structural consequences are predictable; the autonomy's are not.
- Systems engineers rarely train in autonomy, so they drift into design: weeks, months or years scripting exact action sequences.
- **Pause:** four statement cards: (a) "The arm shall not damage the spacecraft." (b) "When blocked, always turn left." (c) "The motor shall reach the commanded angle within half a degree." (d) "Run avoidance as the lowest layer of a subsumption architecture." Spec or design?
- **Answer:** (a) and (c) are specification; (b) and (d) are design.

## S2. How it's done today (~2.2 min) *[§4.2.4]*

**S2.1: Formal specification**
- Set-based models (FORMS, Event-B) and temporal logic, on screen only.
- A list builds: "must be able to stop · turn left · turn right · back up · move forward" and "must choose based on the obstacle".
- The dashed line blurs: the model captures the goal *and* a design. Only designs that fit the model are acceptable.

**S2.2: Proofs, and their blind spot**
- SMT solvers and models find inconsistencies, generate missing requirements, prove coverage and consistency.
- But: safety is often assumed from lower layers; and flaws that come from the environment itself can't be caught by a model of the system. You can't tell whether the right tests were run.

**S2.3: Goals and policies**
- Goal-based requirements engineering (four levels), policy-based with probabilities (KnowLang), space missions (Remote Agent; Mars rovers): names on screen only.
- Each one ends up composing the behaviors inside the requirements: designing the autonomy again.

## S3. One description, two sides (~2.6 min) *[§4.3.1–4.3.3]*

**S3.1: Capability**
- "The power or ability to do something." The power → provided capability → a behavior (blue). The something → desired capability → a task (lilac).
- The gold coin forms: one capability, two faces.

**S3.2: grasp cup**
- Task: start not touching the cup; end with the gripper constraining it, no sliding or turning on any axis.
- Behavior: actions that take the gripper from the first state to the second.
- Narrow it to cups with handles: a new coin, grasp cup-with-handle. The duality is broken; it's no longer the dual of grasp cup.

**S3.3: Correct, and adequate**
- Design's goal: shrink the distance between what the robot does and what it's supposed to do.
- Verification asks two things: functionally correct (it takes correct actions) and adequate (close enough to the desired capability). This approach tackles correctness; adequacy is still open.

**S3.4: What a task needs, what a behavior needs**
- Two IEEE standards efforts, on screen: a task ontology (command, action, result, constraints, resources) and an autonomous behavior ontology (start state, how it decides, end state).
- Laid side by side, they ask for the same information.

## S4. The Capability Representation (~4.2 min) *[§4.3.4–4.3.5]*

**S4.1: Four facets**
- The four-facet card builds: **Context (T)**: goals, outcomes, metrics, when it may be used. **Action (A)**: how the task gets done; where autonomy is allowed. **Platform (P)**: the hardware: needs color imagery, needs a gripper. **Environment (E)**: the world it works in: flat or 3-D, simulated or real, what it must or mustn't touch.

**S4.2: Trees you stop early**
- Each facet is a branching tree. Action → gripper-centric → grasp → (specific grasps…).
- Stop at "grasp": a range of grasps. Stop at the root: anything.
- Two ways to stop: **abstraction** (all of these must work) and **uncertainty** (any of these is fine; the autonomy picks).

**S4.3: Abstraction vs uncertainty** — *ends in pause beat 2*
- Environment: "a flat surface, perpendicular to gravity". Abstraction: garage, office, kitchen all must work; rugged terrain excluded.
- If it's uncertainty instead: it's not known in advance which one; any of them is acceptable.
- **Pause:** delete "perpendicular to gravity". What must the robot handle now?
- **Answer:** walls as well as floors: any flat surface, at any angle.

**S4.4: move-motor**
- A robot arm on a spacecraft. Three jobs: checkout after launch, calibration, autonomous avoidance.
- Core representation: Context (:) open; Action: motion of the motor's own frame; Platform: a motor and *some* sensor (:); Environment: temperature between two limits, tag *all*: backed by the maker's certification, not by testing every temperature.

**S4.5: Three success tags**
- Checkout: any start, any end, as long as it moved measurably. Tag **any**: one demonstration verifies it.
- Calibration: specific start, specific end, within a tolerance. Tag **accuracy**: hit the target; maybe many trials.
- Autonomous avoidance: follow commanded speed and direction. Tag **range**: correct across every input; many tests.

**S4.6: Which can stand in?**
- Calibration's move-motor specifies everything checkout leaves vague, so it can do checkout's job; not the reverse.
- Avoidance has a different kind of goal (an action, not a waypoint), so it can't stand in for either.

## S5. Capability Analysis Tables (~4.2 min) *[§4.3.6]*

**S5.1: A table for people**
- The representation is precise but not friendly, and it deliberately stops short of the design. Something must record the design itself, in a form people can read: the Capability Analysis Table.

**S5.2: Braitenberg vehicle 2B**
- A tiny vehicle: two light sensors, two motors, wired crossed.
- The table: rows are outputs (right motor, left motor); columns are inputs (left sensor, right sensor) plus fixed parameters a and b. In each cell: a condition and a behavior. BR: right motor = a × left sensor + b.
- It steers toward the light.

**S5.3: Conditions and states**
- Condition letters: **T** trigger (must hold to start; not passed in), **P** precondition (passed in at the start), **O** ongoing (kept updated). Every condition in a row must hold for that row to fire.
- Old State → New State columns: who can follow whom. A state that never appears as an old state is a dead end; a behavior that can only hand back on success must exit on its own.

**S5.4: Reading the gaps** — *ends in pause beat 3*
- A three-row table: Start → B1; B1 → B5 when a variable updates; B5 → B1 when B5 succeeds.
- **Pause:** what's missing?
- **Answer:** a row for when B5 fails. Also no Exit state: if it must end cleanly, it can't. And an ongoing range condition needs a row for when the value leaves the range.

**S5.5: System checkout**
- The chain: move-arm-motor → move-gripper-motor → pan-tilt-move (camera) → camera-data → comms-out-check (sends the picture as a test message) → Exit. Any failure → fault-response, a graceful shutdown.
- One variable, Active Motor ID, passes along: Arm → Gripper → Camera.

**S5.6: Tables inside tables**
- Zoom into move-arm-motor: its own table, whose cells are now plain math: the motor command depends on the tolerance and the change in pose remaining.
- Inputs map one-to-one between the levels; the bottom row of the inner table is the exit the outer table needs.

## S6. Drawing the line (~2.6 min) *[§4.4]*

**S6.1: Verify it once**
- Swap each behavior for its capability (the gold coin). The arm and gripper motors are the same model, so move-arm-motor and move-gripper-motor become one parameterized capability: move-X-motor.
- Two things to verify become one. The camera's motor has different inputs, so it keeps its own.

**S6.2: Here be specification**
- The map returns. If it's in the Capability Representation, it's specification. If the representation starts filling in the table's cells, it has become design.
- The line sits exactly where uncertainty and abstraction are declared.

**S6.3: What verification gets**
- Testable specs: each tag says how it will be judged.
- Quick structural checks: does the platform provide every input and output the table needs?
- Formal tools can scan columns for missing ranges. The redundancy is on purpose: people can check it without trusting software.
- And it gives formal tools a structured bridge to the physical system.

## S7. Outro (~0.8 min)

**S7.1: Recap**
- Three cards: the duality (one description, two sides); the representation (four facets; stop early on purpose; tags say how it's judged); the table (inputs, outputs, conditions, states; gaps show).
- Banner: *Specify what it must achieve, and stop where the robot decides.*

**S7.2: Title card**
- "Where the Spec Ends."

---

## Appendix A: accuracy notes
- [ ] **No source pointers.** No "chapter", "authors", "Fig. 4.x", "P1872" in the VO (the standard numbers appear on screen only).
- [ ] **Remote Agent / Mars rovers / FORMS / Event-B / KnowLang / subsumption**: names on screen only, no claims beyond the source.
- [ ] **Braitenberg 2B steers toward the light**: true of Braitenberg's crossed excitatory vehicle; the source says only that each motor runs faster when the opposite sensor reads higher.
- [ ] **move-motor temperature tag** *all*: the source says certification from the manufacturer supports it instead of testing every temperature.
- [ ] **Which can stand in**: the source's sentence has a typo ("cannot be satisfied by the desired capability C_mmSC"); the meaning is that checkout's provided capability can't satisfy calibration's desired one.
- [ ] **Adequacy and distance** are future work in the source; say "still open".
- [ ] **Pause 1 statements** are constructed for the video from the source's examples (handedness, subsumption, the spacecraft arm, motor accuracy).

## Appendix B: lexicon
Say "spec" and "specification" interchangeably after S0. Say "Capability Representation" in full the first time, then "the representation". Say "Capability Analysis Table" in full the first time, then "the table". Say "Braitenberg" as BRYE-ten-berg. Say "S-tag" only on screen; in the VO say "success tag".

## Appendix C: build plan
Same pipeline as the previous explainers: storyboard (frames.js) → scenes generated with `tools/gen-scenes.mjs` → narration from `vo` → TTS (Clyde, eleven_v4) → build-index → check-tags → cue review → publish.

## Appendix D: open decisions
- **Title.** "Where the Spec Ends". Alternatives: "Here Be Design", "Grasp Cup".
- **Length.** S4 and S5 are the densest; S2.3 (goals and policies) could be cut.
