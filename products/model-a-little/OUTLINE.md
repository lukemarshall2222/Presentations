# Model a Little
### How to assure autonomous systems: formal models, runtime monitors, and the best of agile
*An explainer for Chapter 3, "Assuring Autonomy Using MBSE, Formal Methods, and the Best Agile/DevOps Practices", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026). The chapter is by C. L. Heitmeyer and E. I. Leonard (U.S. Naval Research Laboratory), book pp. 53–76 (PDF pp. 73–96).*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It assumes no other video in the series.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the editors", "this article", "Part II", "Chapter 2", "Section 3.x" or "Figure 3.1". Section tags like *[§3.4.2]* are production notes only.
- **Handling the source's own voice.** The source is written in the first person ("our group", "our recommended process"). The video does not adopt that voice. It says "researchers at the U.S. Naval Research Laboratory" for the SCR work, and "the process" or "this process" for the recommendation.
- **Handling the editorial note.** The source opens with an editorial note that maps it to stakeholder questions and to numbered challenges in another part of the book. We drop it entirely.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | 21:40 as voiced (8 sections, 34 frames; storyboard plan 23:11). Storyboard cuts: S2.6 and S2.7 dropped (the SCR toolset survives as one clause in S6.5); S1.5 shortened. |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what testing, requirements and machine learning are. No formal-methods background is needed. |
| **Thesis** | Autonomous systems are critical systems whose intelligence lives in software, and assuring them raises four challenges. (1) Writing down precisely what the system must do. (2) Staying safe when the environment changes after deployment. (3) Trusting parts built by machine learning. (4) Choosing a development process. The answers are: formal requirements models that tools can check and simulate; runtime verification, a monitor that watches the running system and steps in; formal verification of frozen networks, with shields and Simplex-style fallbacks at runtime; and a process that puts formal methods inside model-based systems engineering and borrows agile's best habits. Its motto: "model a little, simulate a little, formally verify a little — learn a lot." The barriers left are tools, foundations, training and cost. |
| **One-line answer** | Build small, checkable models of what the system must do, verify and simulate them a little at a time, and keep a proven monitor watching the system once it is running. |

**Terminology (say each once, when it first appears):**
- **Tele-operated / automated / autonomous**: a person drives it; it runs a preprogrammed job in a controlled place; it adapts on its own to change. After S1, "autonomous" is used broadly: anything that runs largely without people.
- **Critical system**: one whose malfunction could injure or kill people, or destroy costly equipment.
- **Requirements**: the set of all acceptable implementations. They should be neither overspecified (ruling out good ones) nor underspecified (letting bad ones in).
- **Property**: a statement that must hold on every run of the system.
- **Assurance**: confidence that the system meets its requirements.
- **Formal model / formal verification / validation**: verification shows the model has the right properties; validation shows the model is right.
- **Consistency checking**: coverage (no missing cases) and disjointness (no two answers for one case).
- **Runtime verification**: runtime monitoring (report a coming violation) vs runtime enforcement (act to prevent it).
- **Model-based systems engineering (MBSE)**: models at every phase, from sketches to formal models.
- **Supervised / unsupervised / reinforcement learning**; **policy**; **deep neural network**.
- **Shield**; **Simplex** (advanced and baseline modules).
- **Waterfall, V model, spiral, agile, DevOps**.
- **Feature interaction**: emergent behavior when separately verified operations are combined.
- **Product line**.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Text is set in Figtree; formulas and "shall" statements use JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - 🟪 **Lilac:** requirements, specifications and formal models (documents, tables, state diagrams)
  - 🟦 **Blue:** the running system: robots, vehicles, code
  - 🩵 **Teal:** testing and simulation
  - 🟧 **Amber:** the environment and its change; the countdown ring
  - 🟥 **Red:** defects, violations and hazards
  - ✅ **Green:** the monitor and the shield (high-assurance pieces); checked answers; the takeaway banner
  - 🟨 **Gold:** machine-learned parts (networks, trained policies)
  - ⬜ **Paper grey:** people (engineers, customers, operators)
- **Motion rules:**
  - One new idea per beat.
  - Every abstract claim is followed at once by a concrete picture.
  - Never more than ~4 lines of text on screen at once; lists build one item at a time.
  - Challenge numbers ①–④ are drawn as small coloured chips.

### Recurring motifs
1. **The four challenges.** Four chips seen in S0: ① requirements (lilac), ② change (amber), ③ machine learning (gold), ④ process (blue). Each challenge section opens with its chip.
2. **The green monitor.** A green shield badge stands for a high-assurance component. It appears whenever runtime verification does: the runtime monitor (S3), the shield (S4) and the loop (S6).
3. **The loop.** The recommended process drawn as a loop. It is teased faintly in S0, built up in S6 and shown again in the recap.

### Running examples (all from the source)
- **The "shall" statement:** "The system shall not maneuver if its remaining battery power is below an operator-specified threshold."
- **The A-7 requirements:** a tabular requirements document for the U.S. Navy A-7 aircraft's flight program. Maintainers trusted it over the prose documents, and it was reused for the A-6. In 1995 the tables were given a state-machine meaning, and a consistency checker found 17 missing cases and 57 instances of non-determinism, even though two independent review teams had inspected it by hand. *(Pause beat, S2.4.)*
- **SysML vs the user manual:** a SysML description of an autonomous ground vehicle lacked the detail needed for a formal model; the user manual had it.
- **Driver assistance:** the system can steer and keep its distance, but the driver must keep their hands on the wheel, e.g. for sunlight that blinds a sensor. People are poor monitors; fatal crashes have happened. One carmaker watches the driver with a camera and switches the system off.
- **The taxiing aircraft:** a deep network estimates the aircraft's distance from the runway centerline using camera images; runtime monitors step in when it becomes unreliable.
- **Cruise control and automatic parking:** each operation is modeled and verified alone, then they are composed and checked for feature interactions. A 2009 analysis of a semiautonomous car found eleven critical design defects this way. *(Pause beat, S6.3.)*
- **The user interface:** in agile, nobody can tell whether the demo's interface is required or just one possibility.

---

## S0. Cold open (~1.2 min) *[§3.1, abstract]*

**S0.1: Out of harm's way**
- Icons build: a delivery drone, a mine-detecting rover, a satellite being repaired in geosynchronous orbit. Autonomy is faster, cheaper and keeps people out of danger.
- A red quote card: *"No good can come from autonomy without proper assurance."* (a 2020 U.S. research report)

**S0.2: Four challenges**
- Four chips build: ① write down what it must do, ② stay safe when the world changes, ③ trust what it learned, ④ choose how to build it.
- The faint loop fades in behind: *a process that combines all of it*.

---

## S1. Words first (~2.6 min) *[§3.2]*

**S1.1: Three kinds of system** — a joystick and a vehicle (tele-operated); a factory arm in a cage (automated: preprogrammed, controlled surroundings); a rover in a changing landscape (autonomous: it adapts on its own). A 2019 Rand forecast: systems that handle surprises safely may be a decade or more away.

**S1.2: Hands on the wheel** — a car on a driver-assistance system keeps its lane and its distance. Sunlight blinds a sensor; the driver must take over. People are poor monitors; fatal crashes have happened. Another carmaker watches the driver with a camera and switches the system off. From here on, "autonomous" means anything that runs largely without people, even an airliner for most of a flight.

**S1.3: Critical, required, assured** — a critical system: malfunction means injury, death or lost equipment (a robot ✓; a payroll program ✗). Requirements: the set of all acceptable implementations (a region of dots; too tight cuts good ones out, too loose lets bad ones in). A property holds on every run. Assurance is confidence that the requirements are met.

**S1.4: Verify vs validate** — a formal model in the middle. Formal verification: does the model have the right properties? (a proof ✓). Validation: is it the right model? (a customer watching a simulation). A consistency checker: coverage (no missing cases), disjointness (no two answers). Other tools: model checkers, theorem provers, SMT solvers.

**S1.5: It lives in the software** — the robot's sensors, processing, communications and decisions all route through one software box. Traditional programs focus on the hardware; software arrives as an afterthought. So: assure the software.

---

## S2. ① Writing down what it must do (~4.4 min) *[§3.3.1, §3.4.1]*

**S2.1: The hardest part** — a 1987 quote: *"The hardest single part of building a software system is deciding precisely what to build."* Echoes: "biggest bottleneck" (2016), "lack of actionable and unambiguous requirements" (2020), "get its requirements and systems right" (Navy, 2021).

**S2.2: "Shall" statements** — two shall statements, in mono. They are intuitive but ambiguous. They become a table and a state diagram, which are formal requirements models when they have a precise meaning. Models can be checked for completeness and consistency.

**S2.3: The A-7 tables** — an aircraft; its flight-program requirements as tables of functions. Maintainers used it instead of the prose; it was reused for the A-6. Lesson: requirements are far easier to understand when the system already exists.

**S2.4: What the checker found** *(pause beat)* — two independent review teams inspected the tables by hand ✓✓. In 1995 they got a precise state-machine meaning, and a consistency checker ran over them. *How many defects did it find?* A 4 s countdown ring. Answer: 17 missing cases, 57 places with two answers, 74 in all.

**S2.5: Properties and a model** — a list P of properties (formulas) vs a requirements model S (a state machine). P is inherently incomplete; S can be checked complete. Best: have both, and verify S satisfies every property in P. The model also runs as a simulator: a customer steps through inputs and checks behavior.

*(Cut from the storyboard.)* **S2.6: One meaning, many tools** — the toolset grows around one semantics: consistency checker, simulator, model checkers, invariant generator, test generator, theorem prover, code generator, synthesis from scenarios, a simulator front end that looks like the real system. These are "integrated" formal methods. Aside: a SysML description of a ground vehicle couldn't be formalized; its user manual could.

*(Cut from the storyboard.)* **S2.7: Two classic frameworks** — Parnas's four-variable model: NAT (monitored and controlled quantities), SYS, REQ (the required relation). Zave and Jackson: the Machine and the World. The difference is where the sensors and actuators sit. Prefer the system view, because safety, security, fault tolerance and timing are system properties.

**S2.8: Getting the requirements** — easier when the system exists. For new ones, use agile implement-test cycles with early feedback, or interview experts and draw finite state diagrams, which engineers can read and tools can check.

---

## S3. ② When the world changes (~2.0 min) *[§3.3.2, §3.4.2]*

**S3.1: The world won't sit still** — a traditional system's environment is fixed and known, so the tests assume it. An autonomous system's environment changes after deployment, and so must its behavior. Rarer, but harder: the requirements themselves change.

**S3.2: Testing, proof, and a monitor** — testing scales but is ad hoc (gaps); formal verification is thorough but needs a model (manual effort). Runtime verification combines them: a monitor watches the running system and its environment, then reports or acts. It catches hazards no one predicted.

**S3.3: Building a monitor** — three steps: (1) model the monitor formally, then validate and verify it; (2) synthesize its code; (3) build it into the system. Runtime monitoring reports; runtime enforcement fixes. The system does the nominal job; the green monitor guarantees safety. It helps during testing, too.

---

## S4. ③ Trusting what it learned (~4.2 min) *[§3.3.3, §3.4.3]*

**S4.1: Three ways to learn** — supervised (labelled examples: weight and colour → object), unsupervised (patterns), reinforcement (an environment, a reward, a policy from states to actions).

**S4.2: Four phases** — collect and prepare the data (label it); train a model (rules, trees, neural networks with weighted edges in layers); evaluate it on unseen data (rarely formally); deploy it. Learning usually stops before deployment, but it may continue.

**S4.3: Why it's hard to trust** *(pause beat)* — a trained network passes every test on held-out data. *Why could it still fail once deployed?* A 4 s countdown ring. Answers: nobody can see why it decides; training data may be incomplete, inconsistent or mislabelled; the world differs from the training data; and if it keeps learning, you can't verify it once.

**S4.4: Verifying a frozen network** — only if learning has stopped. Represent the network exactly, or over-approximate it, in a verification tool, and check properties. There are many techniques (SMT, linear programming, abstract interpretation, reachability…). The results can steer retraining.

**S4.5: Three tools** — Verisig: a network controller becomes a hybrid automaton, combined with an environment model and checked. VerifAI: simulation-based, with the environment in a probabilistic language; counterexamples become retraining data. A shield during reinforcement training: an unsafe action doesn't update the policy.

**S4.6: A shield at runtime** — the state space with a safe area. If the learned policy's next step could eventually lead out of it, a mathematically based policy picks an action guaranteed to stay inside.

**S4.7: Simplex** — an advanced module and a simple, guaranteed baseline. On a violation, control switches. Better: hand control back once the problem is handled, with logic designed so the system doesn't thrash between them.

**S4.8: A taxiing aircraft** — several monitors, a monitor selector, a contingency manager (formally specified, verified and synthesized). A deep network estimates distance from the runway centerline using camera images. The monitors intervene when it becomes unreliable or safety is threatened.

---

## S5. ④ Choosing a process (~1.8 min) *[§3.3.4, §3.5 intro, §3.5.1]*

**S5.1: Fifty years of process** — a timeline: waterfall (document-driven); 1988: the V model, model-based systems engineering (model-driven), the spiral model; 2000: agile (test-driven: small releases, fast cycles, little documentation); then DevOps.

**S5.2: Formal methods inside models** — agile's gap: almost no requirements, specs or models, and those matter most for safety. Even the U.S. Air Force's DevOps lead said software supporting nuclear vehicles should be developed separately. 2018: a "marriage" of formal methods and agile, with formal methods inside agile. Flip it: put formal methods inside MBSE (89% of embedded systems under development use model-based methods, 2018), and borrow agile's best practices.

---

## S6. Model a little (~3.6 min) *[§3.5.2–3.5.5]*

**S6.1: The loop** — built up: engineer → requirements models (including the environment) → formal verification and customer validation by simulation, loop ① → implementation (some code synthesized) → testing with runtime verification, loop ② → the operational system, loop ③ runtime verification → loop ④ operations-to-development feedback, which updates the environmental assumptions.

**S6.2: Model a little** — "Build a little, test a little, experiment a little — learn a lot" becomes "Model a little, simulate a little, formally verify a little — learn a lot." The executable model drives a simulator with a front end that looks like the real system; customers validate behavior.

**S6.3: One operation at a time** *(pause beat)* — cruise control: modeled and verified ✓. Automatic parking: modeled and verified ✓. *Is the car safe?* A 4 s countdown ring. Not necessarily: compose them and check the feature interactions. A 2009 analysis of a semiautonomous car found eleven critical design defects.

**S6.4: Three more pieces** — runtime verification in testing and in operation; a requirements document built from the model (monitored and controlled variables, data types, functions, properties, environmental assumptions), which also tells what's required from what's incidental (the user interface); product lines, where from the second product on, the verified model pays for itself.

**S6.5: What stands in the way** — formal methods have worked in practice (Esterel, the B-Method, Lustre, SCR). Barriers: tools (quality, usability, robustness, maintenance), foundations (put MBSE models on solid mathematics), training. Fix those, and the cost comes down.

---

## S7. Outro (~1.4 min) *[§3.6]*

**S7.1: Two more challenges** — people and security. Formal methods already cut defects in the interfaces of medical devices, and have verified secure behavior for decades. Doing both for autonomy will take new research.

**S7.2: Recap** — four cards: ① checkable requirements models, ② a runtime monitor, ③ verified networks plus shields, ④ formal methods inside MBSE with agile habits. "A collective effort": researchers and practitioners together.

**S7.3: Title card** — *Model a Little.*

---

## Appendix A: Accuracy notes and production flags
- [ ] **Driver assistance (S1.2).** The source names Tesla's Autopilot and two fatal crashes it dates to 2020. Press reports place both crashes on 29 December 2019. The VO names neither the brand nor a date. It keeps what the source's argument needs: the system can't handle surprises, people are poor monitors, fatal crashes have occurred, and another maker (GM in the source) watches drivers with a camera.
- [ ] **The 2020 quote (S0.1)** is from the Computing Community Consortium report for the U.S. NITRD program; on screen: "a 2020 U.S. research report".
- [ ] **Quotes (S2.1)**: Brooks 1987 (on screen: "Fred Brooks, 1987"); Rozier 2016 and the 2020 report are paraphrased with their quoted words; Admiral Gilday 2021 congressional testimony. The VO doesn't speak Rozier's name.
- [ ] **A-7 numbers (S2.4)**: 17 missing cases and 57 instances of non-determinism, after two independent manual reviews; 1995. The total 74 is our sum.
- [ ] **SCR (S2.6)**: "researchers at the U.S. Naval Research Laboratory" (the source's own group). The tool list follows the source.
- [ ] **Zave–Jackson mapping (S2.7)**: their "requirements" ≈ properties; their "specifications" ≈ requirements model. Names on screen only.
- [ ] **Verisig, VerifAI (S4.5)** appear on screen; the VO describes them without spelling the names.
- [ ] **The pause in S4.3** is our framing; the four answers are the source's reasons.
- [ ] **The 89% figure (S5.2)**: a 2018 survey of embedded systems under development. The source also has a typo ("MSBE"); we use MBSE.
- [ ] **"Nuclear vehicles" (S5.2)** is the source's phrase for the Air Force DevOps lead's 2021 remark; kept as is on screen.
- [ ] **Eleven critical defects (S6.3)**: a 2009 Carnegie Mellon thesis on a semiautonomous automotive system.
- [ ] **Kilby quote (S6.2)**: Rear Admiral James Kilby.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| A-7, A-6 | "A-seven", "A-six" |
| SMT | "S-M-T" |
| SysML | "sis-M-L" |
| DevOps | "dev-ops" |
| MBSE | not spoken; "model-based systems engineering" |
| Verisig, VerifAI, Zave, Rozier, Ghezzi | not spoken (on screen only) |

**Narration rules:**
- Never say "the book", "the chapter", "the authors", "this article", "our group", "the next chapter" or "figure".
- Write numbers as they should be spoken ("seventeen", "fifty-seven").
- No audio tags; if any are added, mild only, never `[whispers]`.

## Appendix C: Build plan
```
model-a-little/
  OUTLINE.md
  storyboard/            # frames.js (with the loop kit), draw.js, app.js, index.html
  narration/main/        # one FNN.txt per frame, generated from frames.js vo
  deck/                  # scenes/fNN.js (generated), lib/, sfx/, audio/, index.html
  tools/                 # tts.mjs, check-tags.mjs, gen-scenes.mjs, build-index.mjs
```
- **Reuse:** the whole Every Arrow Crossed pipeline: vector kit, generated scenes (`G.ANIM.auto`), player, TTS and tag-check tools, SFX, the 4 s countdown ring (three pause beats: S2.4, S4.3, S6.3).
- **New pieces:** the loop diagram, the green shield, a state-diagram helper, a tabular-requirements grid, a small neural network.
- **Voice:** Clyde on `eleven_v4`. Keep frame gaps at ~0.6 s.

## Appendix D: Open decisions
- **Title.** "Model a Little" is the working title. Alternatives: "Assured by Design", "A Monitor That Never Blinks".
- **Naming the driver-assistance system.** The VO currently says "a driver-assistance system". It could name Tesla's Autopilot as the source does, with the crash dates corrected.
- **Length.** S2 (requirements) and S4 (machine learning) are the longest sections. S2.6–S2.7 (toolset, classic frameworks) were cut in the storyboard, and 27 voice-overs were tightened.
