# Built for the Unknown
### Why autonomous systems are so hard to verify, who needs them verified, and what verification buys
*An explainer for Chapter 1, "Introduction", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026): chapter by M. Seto, J. Sustersic, S. Redfield and D. Sofge, book pp. 3–23 (PDF pp. 26–46).*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It assumes no other video in the series.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the editors", "the next chapter", "Part II", "Chapter 2" or "Figure 1.x". Section tags like *[§1.3.2]* are production notes only.
- **Handling the source's book-guide material.** §1.5 ("How to Use This Book") maps reader questions to the book's chapters. We keep the stakeholder and question material, because it stands on its own, and drop every chapter mapping.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | 18:17 as voiced (13 sections, 36 frames; storyboard plan 20:23). |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what testing and formal verification are. No robotics background is needed. |
| **Thesis** | Verification means gaining confidence that a design meets its requirements. It rests on three assumptions: an adequate specification exists, results generalize from the tests to the field, and the work fits in a budget. Autonomous systems break all three, because they exist to act in situations their designers could not list in advance. Everyone needs them verified anyway: industry to sell them, science to reproduce them, governments to buy, regulate and certify them. Every domain fails differently: a stopped car is usually safe, a stopped drone falls. What verification really buys is justified trust: a map of where the system can be trusted, where it can't, and where that depends on something else. There is no single recipe, only a toolbox. |
| **One-line answer** | Verification is the shortcut to trust: evidence gathered once, so every user knows when to rely on the system and when not to. |

**Terminology (say each once, when it first appears):**
- **Verification**: gaining confidence that a design is correct, or that it has certain properties (safety, security, ethical ones). **Validation**: checking that the right thing is being built, at both ends of the process. **Assurance case**: the evidence that results.
- **Specification** / **requirements**; **underspecified**.
- **Autonomous system**: any system that makes decisions based on local information about its environment *and* has an intractably complex interaction with that environment.
- **Robot**: maneuvers through its world. **Immobot**: stays put but changes its internal or external environment. Both can be physical or virtual.
- **System**: hardware, software, perception, actuation, communications and decision-making, abstracted as one unit that acts in the world.
- **User**: controls the system without understanding how it works. **Operator**: understands the complexity and uses it.
- **Behavior it exhibits**: the actions it chooses. **Designed behavior**: the algorithm that says which action to take in which situation.
- **OODA loop**: observe, orient, decide, act.
- **Rules of Engagement**, **doctrine**, **COLREGs**: the international rules of the road at sea.
- **AUV**: autonomous underwater vehicle. **ASV**: autonomous surface vehicle. **SNR**: signal-to-noise ratio.
- **Fault management**: detecting, identifying and recovering from faults.
- **Trustworthy** vs **trusted**; **justified trust** / **justified distrust**.
- **Digital twin**.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Text is set in Figtree; the few formula-like labels use JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - 🟦 **Blue:** the autonomous system: robots, immobots, and the dashed system boundary
  - 🟧 **Amber:** the environment and its uncertainty: the world, situations, the cloud of possible cases
  - 🟪 **Lilac:** specifications and requirements (paper cards), and rules imposed from outside
  - 🩵 **Teal:** verification evidence: observations, tests, proofs, simulations
  - 🟥 **Red:** hazards, failures, harm
  - ✅ **Green:** justified trust, checked answers, and the takeaway banner
  - ⬜ **Paper white/grey:** people: users, operators, bystanders, stakeholders
- **Motion rules:**
  - One new idea per beat.
  - Every abstract claim is followed at once by a concrete machine or incident.
  - Never more than ~4 lines of text on screen at once; lists build one item at a time.
  - Machines are simple flat icons (car, drone, AUV, satellite, arm, vacuum, legged robot). Never logos or real product artwork; product names are said, not drawn.

### Recurring motifs
1. **The Apprentice.** A small blue robot given a lilac instruction card ("Fill the tank"), doing exactly what it was told until the water overflows in red. It opens the video (S0) and returns at the end (S12).
2. **The V&V Line.** A track with three stations: *validate* the requirements against the purpose, *verify* the design against the requirements, *validate* the finished system against the users' needs. Verification is the middle station, lit teal (S1). It returns in S3, where each of its assumptions cracks.
3. **The Spec and the World.** A small lilac spec card beside a huge amber cloud of situations. The system was built *for* the cloud, but can only be checked against the card. Teal dots are the situations actually tested (S3, S9).
4. **The System Boundary.** A dashed blue outline that decides what belongs to the system and what is environment (S2).
5. **The Off Switch.** Four machines (ground, air, sea, space), each with a power switch. Flip it and watch what happens (S6).
6. **The Trust Map.** A two-dimensional "performance space" (conditions × task). Verification paints it: green where the system can be trusted, red where it can't, amber where trust depends on outside factors such as the user (S9).
7. **The Stakeholder Grid.** Four people (consumer/end user, regulator, developer, researcher) × four goals (Understanding, Use, Commercialization, Public Interest), with filled dots (S11).

### Running examples (all from the source)
- **The 2014 working group**: roboticists, computer scientists, electrical and mechanical engineers, mathematicians, verification specialists and at least one translator. They hoped the mathematicians would find a mathematical space that tamed the complexity, or prove that none could. What came out was a list of **27 open research challenges in four categories**: models, abstraction, testing, tools. *(The four category names come from the source's challenges taxonomy.)*
- **System boundary:** a robot that picks up a cup: the cup is environment. A robot with a tool changer: the compatible tool is part of the system *whether or not it is attached*. *(Pause beat, S2.)*
- **Industry:** Roomba (3.9 million robots shipped in the first nine months of 2021), the DeLaval VMS milking machine, KUKA robot arms. Venture capital wants a return, and the return needs reduced risk.
- **Ground:** an autonomous car stopped by the roadside (safe); a vacuum stopped mid-floor (more obvious than a stray Lego brick); a security robot face down in a mall fountain ("more tourist attraction than danger"). But a car that shuts down in the fast lane, or a walking robot that stops mid-stride, is not safe.
- **Space:** can't be retrieved or repaired; failures hit GPS and cellular service, or come down to Earth. Small satellites (microsatellites, Starlink, the "Humanity Star") are lower-risk, but still bother astronomers and raise debris risk for larger missions.
- **Sea (AUV):** (1) almost no communication with the operator, e.g. under ice; (2) a poor, low-SNR sensing environment, e.g. deciding whether a contact is friendly; (3) persistence: days to weeks, up to years on the seabed; biofouled, pushed around by storms, landmarks changed.
- **Air:** the safe state needs a landing maneuver: when to land, where to land, how to land. Turning the motors off means falling. A jet full of passengers is not a crop sprayer over empty fields.
- **People:**
  - A convoy scout whose bouncing video feed, watched in a bouncing vehicle, makes the operators sick.
  - DART's final approach: once control was handed to the spacecraft, it was never handed back.
  - A hitchhiking robot helped along by kind strangers, then destroyed by malicious ones.
  - A robot actor: how do you specify "projecting the right emotion"?
  - Delivery robots among drunk patrons.
- **The chess robot (2022):** it grabbed and broke a seven-year-old opponent's finger. It was designed and tested with factory assumptions (people get out of the way) when the task needed home-care assumptions (people keep interacting). A precise robot would have used the minimum force needed to lift a piece. *(Pause beat, S8.)*
- **Trust:** the airline and space industries track lessons learned from every flaw and incident. A wrench, a word processor, and a robot let loose to deliver a pizza in 30 minutes or less each need very different levels of trust.

---

## S0. Cold open (~1 min)

**S0.1: The apprentice**
- A small blue robot gets a lilac card: *Fill the tank.* It fills the tank, then keeps filling. The water overflows in red.
  - VO: "Give a machine a set of instructions and let it loose. It does exactly what you asked. Then you notice the instructions were incomplete, and you scramble to stop it. The writer Brian Christian calls this the sorcerer's apprentice problem."

**S0.2: Twenty-seven open problems**
- 2014: a table of people from many fields, a "?" handed to the mathematicians. The hoped-for answer box stays empty; instead a list grows to **27**, sorted into four bins: models, abstraction, testing, tools.
  - VO: "In 2014, a working group of roboticists, computer scientists, engineers and mathematicians met to solve the problem of verifying autonomous systems. They didn't solve it. They came out with twenty-seven open research challenges. Today: what verification is, why autonomy breaks it, and why we need it anyway."

---

## S1. What verification is (~1.3 min) *[§1.1]*

**S1.1: The V&V Line**
- Three stations build left to right:
  1. **Validate:** does the list of requirements match what the system is for?
  2. **Verify:** does the design meet the requirements?
  3. **Validate:** does the finished system meet the users' needs?
- The middle station lights teal.

**S1.2: What comes out**
- Definition card: *Verification: gaining confidence that a design is correct, or that it has certain properties.* Property chips: safety, security, ethics.
- Teal evidence sheets stack into an **assurance case**.
  - VO: "Validation asks whether we're building the right thing. Verification asks whether we built the thing right."

---

## S2. What counts as autonomous (~2.4 min) *[§1.1]*

**S2.1: Two conditions**
- Definition, built in two clauses: makes decisions from **local information about its environment**, *and* has an **intractably complex interaction** with that environment. The second clause lights up as the one that matters.
- A row of icons: robots that move (rover, drone, AUV); immobots that stay put but change things (a smart thermostat-like box, a factory cell); a team of both with a human in it; centralized vs decentralized (a hub vs a mesh).

**S2.2: Where does the system end?**
- **System Boundary:** a dashed blue outline around an arm: hardware, software, perception, actuation, communications, decision-making.
- Pause beat: *A robot picks up a cup. Is the cup part of the system? Its tool changer has a spare gripper on the rack. Is that part of the system?* A 4 s countdown ring.
- Answer: the cup is environment. The gripper is system, attached or not.

**S2.3: Users, operators, behavior**
- **User** (pushes buttons, doesn't know how it works) vs **operator** (understands the complexity and uses it). A user who gives the system a task its designers never imagined becomes an operator for that task.
- **Behavior it exhibits** (the actions it chooses) vs **designed behavior** (the algorithm that picks actions). For autonomy, the environment is unstructured and the right action is uncertain.

---

## S3. Why the usual recipe breaks (~1.6 min) *[§1.1]*

**S3.1: Three assumptions**
- The V&V Line's middle station rests on three pillars:
  1. An adequate specification exists to check against.
  2. Results from the evaluation generalize to operation.
  3. The evaluation fits within limited time and cost and still reduces risk enough.
- One by one, each pillar cracks red.

**S3.2: Underspecified by design**
- **The Spec and the World:** a small lilac card, a vast amber cloud, a handful of teal test dots.
  - VO: "An autonomous system exists to choose a sensible action in circumstances nobody could list in advance. That's its whole reason for being. So it can't come with a complete specification; if we could write one, we wouldn't need autonomy. And our tools can't yet tell us which part of the cloud we have to check."
- Banner: *Autonomy exists for the cases nobody wrote down, so it can't be checked against a complete list.*

---

## S4. Who needs it (~1.6 min) *[§1.2]*

**S4.1: Industry**
- A product box between a factory and a customer. Verification is what makes the product meet expectations, without lawsuits. Icons: robot vacuum (3.9 million shipped in nine months of 2021), milking robot, robot arm.
- A venture capital coin needs a return, and the return needs reduced risk.

**S4.2: Science**
- One lucky demo (a single teal dot) vs a reproducible result across many contexts (a cloud of dots).
  - VO: "To show a system meets its requirements, its performance has to be reproducible and has to generalize. That's also what it takes for robotics to be a science."

**S4.3: The public interest**
- A government building with five arrows out: design, test and certify, deploy, regulate, set policy.
- Result card: *How far we can verify these systems is how far we can deploy and regulate them.*

---

## S5. Governments as users (~2 min) *[§1.2.3]*

**S5.1: The OODA loop**
- A four-arc wheel: observe, orient, decide, act. Autonomy helps you close your loop faster than an adversary. It helps most with *observe* and *orient*, and sometimes with *decide*.
- Lilac layers stack on top: Rules of Engagement (vary by nation), doctrine (vary by alliance), regulations such as COLREGs (vary by whether a nation observes them). Each layer is another set of requirements.

**S5.2: A thinking adversary, a human in the loop**
- The adversary's intent enters the environment as a red figure. Above an uncertainty threshold, the autonomy is "taken offline", deferring to the operator. The operator becomes part of the autonomy.
- Other agencies (dams, power plants, reactor inspection): the environment is hostile but not intelligent.

**S5.3: Consumers, the public good, standards**
- Transport and commerce regulators (cars, transit, cargo ships, truck convoys, factory arms), and standards bodies such as NIST.
- Public good: the ethical and moral demands rise.
- Three public-safety questions, one at a time:
  - Each robot avoids people, but is a crowd of them safe?
  - Is it safe in low-power mode?
  - Can its interaction with the environment trigger a cascade?

---

## S6. Every domain fails differently (~3 min) *[§1.3.1–1.3.4]*

**S6.1: The Off Switch (pause beat)**
- Four machines, each with a power switch: a ground robot, a quadcopter, an AUV, a satellite.
- Pause beat: *Cut the power. Which one is safe?* A 4 s countdown ring.
- Answer:
  - Ground: it stops. Usually safe ✓.
  - Air: it falls ✗.
  - Sea: it can rise to the surface (and an underwater vehicle need only surface to make its passengers safe) ✓, but it may be weeks from help.
  - Space: it keeps going, on an unpredictable path ✗.

**S6.2: Ground**
- Three stops that are fine: a car by the roadside, a vacuum mid-floor, a security robot face down in a fountain.
- Two that aren't: a car dead in the fast lane, a walking robot stopping mid-stride.
- Ground robots share space with people: nursing robots, delivery robots, surgical robots, vacuums. Being stuck is less likely to hurt anyone; hitting a person is more likely.

**S6.3: Space**
- A satellite far from anyone, yet tied to everyone: GPS, cell service, debris, re-entry.
- Fault management keeps contact during communication windows and keeps behavior predictable out of contact.
- Small satellites are cheaper and riskier, but still trouble astronomers and threaten larger missions with debris.

**S6.4: Sea**
- The AUV's three problems, one at a time: almost no communication (under ice, it has to "figure it out"); low-SNR sensing (is that contact friendly?); persistence (days, weeks, even years on the seabed: biofouled, moved by storms, landmarks changed).
- It has to be verified for the day it's deployed *and* for the day after the storm.

**S6.5: Air**
- Safe means landing: when, where, how. A crop sprayer over empty fields vs a jet full of passengers.
- The hardest cases are the rare ones that pilots have always judged.

---

## S7. People in the loop (~2.3 min) *[§1.3.5]*

**S7.1: Keep them apart**
- Factories fence robots off while they run. Where fences are impossible, robots are built harmless: a vacuum is slow and round.

**S7.2: Harm isn't only injury**
- The convoy scout: the bouncing video feed, watched in a bouncing vehicle, makes the operators sick.
- The interface: wrong information; right information shown the wrong way; right information at the wrong time.
- DART's final approach: control is handed over and never handed back.

**S7.3: Bystanders and stages**
- A hitchhiking robot: carried along by kind strangers, then destroyed by malicious ones.
- A robot actor: how do you specify "projecting the right emotion"? And the safety of the crew, the cast and the audience if it misjudges the edge of the stage.
- Delivery robots must obey traffic laws, steer around drunk patrons, act predictably, protect themselves from theft and harm no one.

---

## S8. The chess robot (~1.6 min) *[§1.3.5]*

**S8.1: What happened**
- 2022: a chess-playing robot arm grabs a seven-year-old opponent's finger and breaks it.
- Pause beat: *Which assumption was wrong?* A 4 s countdown ring.

**S8.2: Factory assumptions, living-room task**
- Two columns: **factory** (people step away when the robot runs; precision matters) vs **home care** (people keep interacting; few assumptions hold).
- The robot was designed and tested for the first column when its task lived in the second. And a precise robot would have used the minimum force needed to lift a piece, too little to break a finger even by mistake.

**S8.3: What each domain prizes**
- A small grid, rows = domains, columns = functionality / safety:
  - Entertainment: safety is paramount.
  - Delivery: both.
  - Military: function is critical; safety depends on the situation.
  - Agriculture and factories: precision is essential; safety comes from controlling the environment.

---

## S9. What verification buys: trust (~2.4 min) *[§1.3.6]*

**S9.1: Trust grows from watching**
- A user watches a robot over time; observation dots accumulate; a trust meter rises for the jobs it is good at and stays low for the others.
- Key line: *The system doesn't need to be perfect. The user needs to know its imperfections.* Justified trust and justified distrust.

**S9.2: The shortcut**
- Instead of every user gathering their own observations, verification gathers one sufficient set, once. The system inherits trustworthiness from that evidence.

**S9.3: The Trust Map**
- The performance space paints itself: green (trust it), red (don't), amber (depends on outside factors, such as the user's willingness to trust it).
- Airlines and space agencies fold lessons learned from every flaw and incident back into design. That is why their systems are trusted.

**S9.4: How much trust?**
- A scale of icons: a wrench, a word processor, a robot sent to deliver a pizza in 30 minutes or less.
- Verification is about proof, not trust or risk itself. But "proved enough" is set by how much trust is needed.

---

## S10. The goal, and no single recipe (~1.8 min) *[§1.4]*

**S10.1: Three ways to say the goal**
1. Express the **boundaries** of what the system will predictably do, even when the environment decides its exact actions.
2. Verify that it has **implicit understanding**: it can work out the unstated sub-goals a task needs.
3. Verify **at run time** that it won't step outside safe operation.

**S10.2: A toolbox, not a pipeline**
- The constraints: verification can't take years; developers won't accept design rules that exist only to make verification easier; they will verify "as much as necessary, but no further."
- Different teams, different tools: a digital twin and few hardware tests, vs many testbeds and little simulation. Formal analysis used to bound which scenarios must be tested, or to rule out specific failure modes. Simulation used to connect physical tests to formal results, or to choose the physical tests.
- Banner: *There is no single process, only a set of tools put together as needed.*

---

## S11. Who asks what (~1.6 min) *[§1.5]*

**S11.1: The Stakeholder Grid**
- Columns: consumers/end users, regulators/certifiers, developers, researchers. Rows: Understanding, Use, Commercialization, Public Interest. The dots fill column by column:
  - Consumers: Use, Commercialization, Public Interest.
  - Regulators: Understanding, Commercialization, Public Interest.
  - Developers: Understanding, Use, Commercialization.
  - Researchers: Understanding, Use, Public Interest.

**S11.2: The questions**
- Two root questions sit at the centre: **why** do people verify, and **what** needs verifying?
- Questions fan out by goal:
  - Commercialization: certifiable? reliable? right price? capabilities and limitations known?
  - Use: useful? safe? secure? effective? trusted and trustworthy?
  - Public Interest: legally, ethically, morally acceptable?
  - Understanding: how to verify?
- For autonomous systems, security is often important, but **safety and functionality are critical**. Capabilities must be known so the product is useful; limitations must be known so liability is understood.

---

## S12. Outro (~45 s)

**S12.1: Recap**
- Three cards: *underspecified by design* (the Spec and the World), *every domain fails differently* (the Off Switch), *verification is the shortcut to trust* (the Trust Map).
- The Apprentice returns, now with a teal checklist and a green boundary: it stops before the overflow.
  - VO: "Twenty-seven open challenges, in models, abstraction, testing and tools. That's where the work is."

**S12.2: Title card**
- *Built for the Unknown.*

---

## Appendix A: Accuracy notes and production flags
- [ ] **The Brian Christian quotation** is paraphrased in the VO, not read in full. Attribute it to "the writer Brian Christian" and name his book only if wanted (*The Alignment Problem*).
- [ ] **The four challenge categories** (models, abstraction, testing, tools) are named in the source's challenges taxonomy, not in this introduction. They are correct; say "four categories" and name them on one card.
- [ ] **The Off Switch answers (S6.1)** are our framing of the source's domain comparisons. The source says terrestrial robots default to a safe "stopped" state, aerial systems "must execute more or less complex landing maneuvers", underwater systems "need only rise to the surface to provide a safe environment for passengers", and a malfunctioning space system can follow "an unpredictable trajectory". The underwater "✓" is qualified on screen: *surfacing is safe, but help may be weeks away*.
- [ ] **The stakeholder × goal dots (S11.1)** follow the source's prose, which matches its stakeholder diagram.
- [ ] **The question list (S11.2)** is a subset of the 25 questions in the source's interest-area diagram, grouped by goal for readability. Several questions belong to more than one goal; we show each once.
- [ ] **Real incidents** (the fountain security robot, the hitchhiking robot, the chess robot, DART) are described as the source describes them. No names of people; no product logos.
- [ ] **"Immobot"** is the source's term. Say it once with its meaning.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| OODA | "OO-dah" |
| COLREGs | "COLL-regs" |
| AUV, ASV | "A U V", "A S V" |
| SNR | "signal-to-noise ratio" (never the letters) |
| immobot | "IM-oh-bot" |
| NIST | "nist" |
| DART | "dart" |
| KUKA | "KOO-kah" |
| DeLaval | "deh-lah-VAHL" |
| Roomba | "ROOM-bah" |

**Narration rules:**
- Never say "the book", "the chapter", "the authors", "the editors", "the next video", "chapter two", "part two" or "figure".
- Write numbers as they should be spoken ("twenty-seven", "three point nine million").
- Audio tags stay mild: no `[whispers]`.

## Appendix C: Build plan
```
built-for-the-unknown/
  OUTLINE.md
  storyboard/            # frames.js + draw.js (vector kit + machine icons), app.js, index.html
  narration/main/        # one FNN.txt per frame, {sK} cues, <gap 4> for pause beats
  deck/                  # scenes/fNN.js (generated), lib/, sfx/, audio/, index.html
  tools/                 # tts.mjs, check-tags.mjs, gen-scenes.mjs, build-index.mjs
```
- **Reuse:** the vector kit and generated-scene pipeline from Close Enough (`gen-scenes.mjs` + `G.ANIM.auto`), the player, the TTS and tag-check tools, the SFX set, and the 4 s countdown ring (three pause beats: S2.2, S6.1, S8.1).
- **New draw-kit pieces:** flat machine icons (ground rover, car, quadcopter, AUV, satellite, robot arm, vacuum, legged robot, immobot box), a person figure, a power switch, the V&V Line, the OODA wheel, the Trust Map, the Stakeholder Grid.
- **Voice:** Clyde on `eleven_v4`. Keep frame gaps at ~0.6 s.

## Appendix D: Open decisions
- **Title.** "Built for the Unknown" is the working title. Alternatives: "Nobody Wrote It Down", "The Shortcut to Trust", "Twenty-Seven Open Problems".
- **Government material (S5).** The source spends a lot of space on military and agency users. Here it is cut to ~2 min. It could shrink to one frame if the video should stay closer to 15 min.
- **Stakeholder section (S11).** This comes from the source's reader guide. It could be dropped (−1.6 min) for a tighter video that ends on trust.
