# Every Arrow Crossed
### How autonomy breaks the testers' double-V, and the twenty-seven questions left open
*An explainer for Chapter 2, "Verification Challenges", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026): chapter by M. Seto, J. Sustersic, S. Redfield and D. Sofge, book pp. 25–49 (PDF pp. 47–71).*

An animated reveal.js explainer with ElevenLabs voiceover, in the same simplified Polylog style as the earlier explainers.
- **It is standalone.** It assumes no other video in the series.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "the editors", "the next chapter", "Part II", "Chapter 3" or "Figure 2.x". Section tags like *[§2.2.4]* are production notes only.
- **Handling the source's book-guide material.** Each challenge in §2.3 names the chapters that work on it, and Table 2.1 cross-references them. We drop every chapter mapping. Where the source says a challenge is unsolved or has no existing solution, we say so.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | 19:50 as voiced (14 sections, 36 frames; storyboard plan 21:34). |
| **Assumed audience** | A technically literate viewer: an engineer or a CS student who knows roughly what testing and requirements are. No robotics background is needed. |
| **Thesis** | The usual worries of verification (requirements, structure, evidence, upkeep) are not special to autonomy. What is special is that autonomy breaks the assumptions under the process testers rely on. The double-V diagram makes that visible. Eight assumptions fail: specification, analysis tools, emergent behavior, the unknown unknowns and state space explosion, reproducibility, ground truth, communication latency and learning. Mark each failure on the diagram and almost every arrow is crossed out. So the open problems can't be organized around the V. They regroup into twenty-seven research challenges in four areas: models, abstraction, testing and tools. Underneath many of them sits one fundamental question: how to produce test sets that reveal the boundaries and faults in a vast state space. It's hard, but not unsolvable. |
| **One-line answer** | Autonomy breaks the assumptions under the testers' double-V, so verification has to be rebuilt around twenty-seven open questions, starting with how to choose tests that reveal where a system's boundaries and faults are. |

**Terminology (say each once, when it first appears):**
- **Double-V**: a testers' version of the V model. The downward stroke holds the design-phase models, the upward stroke the built system, and every item on both strokes has its own tests.
- **Verification** (did we build it right?) vs **validation** (did we build the right thing?).
- **Specification** / **requirements**.
- **Emergent behavior**: an unexpected interaction between the platform, the environment and the designed behavior that changes what the system does in a way nobody planned.
- **Unknown unknowns**: the factors in the environment we assumed don't matter, and abstracted away.
- **State space explosion**: too many combinations of situations to test an adequate fraction.
- **Race condition**: the outcome depends on which piece of information arrives first.
- **Ground truth**: what actually happened, as opposed to what the system reports happened.
- **Fidelity** / **level of abstraction**.
- **Behavior oracle**: a definition of the correct behavior for each situation, checked during design.
- **Design reference mission**.
- **Formal methods**.

### Visual language
- **Canvas:** near-black background (`#16181d`), flat pastel shapes, rounded cards. Text is set in Figtree; the few formula-like labels use JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - 🟪 **Lilac:** the design-phase models and specifications (left stroke of the V)
  - 🟦 **Blue:** the built system: units, components, subsystems, the robot itself (right stroke)
  - 🩵 **Teal:** tests and evidence
  - 🟧 **Amber:** the environment and its uncertainty; the countdown ring
  - 🟥 **Red:** failures and bugs
  - ✅ **Green:** checked answers and the takeaway banner
  - ⬜ **Paper grey:** people
  - **The eight X colours**, one per broken assumption, kept wherever that assumption is mentioned: ① specification red · ② analysis tools orange · ③ emergent behavior yellow · ④ unknown unknowns and state space lime · ⑤ reproducibility sky · ⑥ ground truth deep blue · ⑦ communication latency violet · ⑧ learning magenta.
- **Motion rules:**
  - One new idea per beat.
  - Every abstract claim is followed at once by a concrete picture.
  - Never more than ~4 lines of text on screen at once; lists build one item at a time.
  - Challenge numbers are drawn as small coloured chips (the area's colour), not Unicode circled digits.

### Recurring motifs
1. **The Double-V.** Built up in S1. In S2–S5, every broken assumption ends on the full diagram, where that assumption's X marks land on the arrows and tests it undermines; earlier X marks stay, dimmed. In S6 it is shown with every mark at once.
2. **The X legend.** A strip of the coloured X marks with short names, growing one entry per assumption.
3. **The challenge chip.** A numbered circle in its research area's colour: Models lilac, Abstraction amber, Testing teal, Tools gold.
4. **The matrix** (S12): challenges × broken assumptions, with dots where a challenge addresses an assumption.

### Running examples (all from the source)
- **A physical part vs a behavior:** dimensions, weight, colour, hardness, strength, smoothness, electrical resistance and heat tolerance can be measured against a threshold; good behavior has no such descriptor.
- **Concrete and gravel:** a system that performs perfectly on a clean concrete floor may fail catastrophically in a gravel parking lot.
- **The bug that won't come back:** it may depend on race conditions, timing, or how the world responded.
- **Ground truth:** GPS, localization and a tape measure for ground vehicles; you can't pause a maritime, aerial or space system; tracking systems for aerial systems have blind spots.
- **Latency:** underwater acoustics (unpredictable paths, dropouts, messages that mustn't overlap); space (predictable distance delays and occlusion, unpredictable processing on the ground); from under a second to indefinitely long.
- **Learning:** perceptual mappings, or which actions work better in which situations.
- **Ambient light** (colour by time of day and year) and **spacecraft contact dynamics** (by material): things models leave out.
- **The obstacle-avoidance algorithm:** in isolation judged by safety, in context judged by the mission.
- **The race in simulation:** whichever message arrives first decides the action.
- **"Optimal" obstacle avoidance:** how would you measure it?
- **Colour sorting:** a robot that can't sense colour, or works in the dark with an infrared sensor, is unfit.
- **Mixing a separated liquid:** stir it with a tool held in the gripper, shake it with an arm, or drive over a bumpy surface while holding it. *(Pause beat, S11.2.)*
- **The cliff:** a front wheel often goes over the edge, the back wheels never do.
- **The screwdriver:** too soft a tip erodes, too hard a tip strips the screw head; the designer's choice of hardness sets where it works.

---

## S0. Cold open (~1.1 min) *[§2.1]*

**S0.1: Old problems**
- Four cards: requirements (adequate, simple, testable), structure (pieces that fit), evidence (tests are slow and expensive), upkeep (spec and design kept in step). A stamp: *every system has these*.
- A blue robot with a "?": *So what makes autonomy special?*

**S0.2: A diagram, crossed out**
- The double-V, faint. X marks in eight colours rain down onto it. Captions: *8 broken assumptions · 27 open questions*.
  - VO: "We'll take a diagram that testers use to plan verification, and every time autonomy breaks one of its assumptions, we'll cross out the arrows that depend on it."

---

## S1. The double-V (~2.1 min) *[§2.2]*

**S1.1: Going down** — the design-phase models: user requirements, system requirements, architecture, component design, unit design. Each model gets its own tests.

**S1.2: Coming up** — the built system: units, components, subsystems, integrated system, operational system, with unit, integration, system and acceptance tests.

**S1.3: The links** — dotted links tie each tested model to what is built from it, level by level. A dashed line splits validation (above) from verification (below).

**S1.4: What it takes for granted**
1. Each test relates to the model or part it's attached to.
2. We know how models are created and how the parts relate.
3. Passing the tests is evidence that reduces the risk of using the system.
- *Autonomy breaks many of these.*

---

## S2. What nobody can write down (~1.2 min) *[§2.2.1–2.2.2]*

**S2.1: Nobody can write the spec** ①
- A physical part's properties each have a threshold and a ✓. A behavior has only a "?".
- Result: *We use autonomy because we don't have enough information to write a clear specification.*
- Red X marks: the requirements-level tests and the arrows linking user requirements, system requirements and architecture.

**S2.2: No tools for the parts** ②
- A tower of levels. How does each unit affect the whole? "?" on every link.
- Orange X marks: architecture, component and unit model tests.

---

## S3. What nobody can predict (~1.6 min) *[§2.2.3–2.2.4]*

**S3.1: Emergent behavior** ③ — a Venn of platform, environment and designed behavior; the overlap sparks red. We can't leap from design tests to built parts. Yellow X marks: the cross links and the integration tests.

**S3.2: Concrete and gravel** — the same rover: ✓ on concrete, ✗ in gravel. Which environment factors drive behavior? Most are assumed irrelevant and left out: the unknown unknowns.

**S3.3: Too many cases** ④ — combinations explode (illustration: 3 factors × 4 settings = 64; 10 factors, over a million; 20 factors, about a trillion). Lime X marks: the cross links and every built-part↔test link.

---

## S4. What nobody can measure (~2.2 min) *[§2.2.5–2.2.7]*

**S4.1: The bug that won't come back** ⑤ *(pause beat)*
- Test 1 shows a bug; the code is changed; the same test, set up as carefully as possible, shows nothing. *Is it fixed?* A 4 s countdown ring.
- Answer: you can't tell.

**S4.2: Why it hides** — race conditions, timing, how the environment and the platform responded. Sky X marks: the tests of the built system.

**S4.3: Where was it, really?** ⑥ — tape measure for a car ✓; you can't pause a drone, a boat or a spacecraft; the vehicle's own report vs where it really is. Deep-blue X marks: built-part↔test links and the climb between test levels.

**S4.4: Messages that arrive late** ⑦ — underwater acoustics; space delays and occlusion, plus unpredictable ground processing; under a second to indefinitely long. Violet X marks: unit, integration and system tests.

---

## S5. It changes after you check it (~1.1 min) *[§2.2.8]*

**S5.1: It learned in the field** ⑧ *(pause beat)*
- It passes every acceptance test, then learns in the field for a month. *What do those tests tell you now?* A 4 s countdown ring.
- Answer: much less than you'd like.

**S5.2: Three assumptions, gone** — the verified thing is the accepted thing; system tests justify the acceptance tests; acceptance tests predict the future. Each is struck. Magenta X marks at the top of the V.

---

## S6. Every arrow crossed (~0.5 min) *[§2.2]*
- The full diagram with all eight colours and the full legend. *Almost every part of the process has to be rethought.* We need a different map.

---

## S7. A new map (~0.6 min) *[§2.3, §2.3.1]*
- Four columns build: **Models** (1–4), **Abstraction** (fidelity 5–6, requirements 7–9), **Testing** (test 10–11, scenarios 12–14, metrics 15–18, assurance 19–20), **Tools** (21–27). Twenty-seven in all; some belong to more than one area.

---

## S8. Models (~1.2 min) *[§2.3.1.1]*
- **1** How is an adequate model created? A good model is an analysis tool, should show the same emergent behavior as the system, and exists to shrink the state space. When a model is adequate is still an open question.
- **2** Common models and frameworks, broad enough to standardize evaluation and interfaces.
- **3** Debug models of black boxes, built from observations, precise enough for formal analysis; the design is hidden from the verifiers.
- **4** Finding and modeling what hasn't been captured yet: the colour of daylight, spacecraft contact dynamics. No existing solution.

## S9. Abstraction (~1.2 min) *[§2.3.1.2]*
- **5** What fidelity is needed? Too abstract tells you nothing; too detailed is unusable.
- **6** The mirror of 4: prune; what can't be abstracted away?
- **7** Where do requirements end and design begin? The winding path.
- **8** Implicit and explicit goals.
- **9** Performance, safety and security, integrated: the avoidance algorithm.

## S10. Testing (~2.5 min) *[§2.3.1.3]*
- **10** When is there enough evidence? **11** Can a boundary case found in simulation be recreated physically? (the race; still very much unsolved)
- **12** Tests whose pass shows a general capability. **13** Reference missions that test the whole system. **14** Test sets that reveal boundaries and faults: testing to learn, not to assure.
- **15** Were all emergent behaviors captured? **16** Measuring what a robot can really do. **17** Comparing solutions when the metric is pass/fail. **18** What is "optimal"? No answer yet.
- **19** Generalizing from a few samples: find the factors with outsize impact. **20** Frameworks capture structure, not interactions; not yet addressed.

## S11. Tools (~2.7 min) *[§2.3.1.4]*
- **21** New tools and techniques: an oracle during design vs verification after it. **22** Is this robot fit for this task? The colour sorter in the dark.
- **Pause beat:** *Mix a separated liquid: name three ways.* Stir with a tool, shake with the arm, drive over bumps. A spec can end up dictating the method instead of the end state.
- **23** Frameworks too specific or too broad. **24** Feedback between the physical world and formal methods.
- **25** Wrong spec, or wrong world? Classes of failure (the cliff); the screwdriver.
- **26** Patch, then prove: no new failure modes without redoing everything? Still unsolved. **27** Verifying systems that learn as they operate.

---

## S12. Hard, not hopeless (~1.1 min) *[§2.4]*

**S12.1: Two maps, joined** — a matrix of seven sample challenges × eight assumptions (dots from the source's text). Row 14 lights up: the fundamental question underneath.

**S12.2: Hard, not hopeless** — the eight hidden assumptions, each struck. Banner: *Answer the fundamental questions, and you know when existing tools still work, and when to build new ones.* "A challenge, but not an unsolvable one."

## S13. Outro (~40 s)
**S13.1: Recap** — the crossed V; the four areas; the boundary-finding test set.
**S13.2: Title card** — *Every Arrow Crossed.*

---

## Appendix A: Accuracy notes and production flags
- [ ] **Source of the diagram.** The source credits the "CMU Systems Engineering Institute", but its link goes to the SEI blog (insights.sei.cmu.edu), which is Carnegie Mellon's *Software* Engineering Institute. The VO says "Software Engineering Institute".
- [ ] **X positions** follow the source's diagrams (Figs. 2.2–2.9) closely but not exactly; categories ③ and ④ share the cross links, as in the source.
- [ ] **The 64 / million / trillion numbers (S3.3)** are our illustration of the state space explosion (4³, 4¹⁰ = 1,048,576, 4²⁰ ≈ 1.1 × 10¹²), labelled as an example on screen.
- [ ] **The bug, the month of learning** (pause beats S4.1, S5.1) are our framing of the source's points about reproducibility and learning systems.
- [ ] **The matrix rows (S12.1)** use only links stated in the source's prose: 1 → analysis tools, emergent, state space; 9 → cuts across all; 11 → ground truth, latency; 14 → analysis tools, state space; 22 → specification, analysis tools, emergent; 25 → specification, unknown unknowns/state space; 27 → learning.
- [ ] **Unsolved status** is said only where the source says it: 4, 11, 18, 19 (no general approach), 20, 26.
- [ ] **Challenge wording** is shortened for the screen; meaning is kept.

## Appendix B: Pronunciation lexicon (ElevenLabs)
| Term | Say |
|---|---|
| double-V | "double V" |
| SEI | (not said; "Software Engineering Institute") |

**Narration rules:**
- Never say "the book", "the chapter", "the authors", "the editors", "the next video", "chapter three", "part two" or "figure".
- Write numbers as they should be spoken ("twenty-seven", "sixty-four").
- No audio tags; if any are added, mild only, never `[whispers]`.

## Appendix C: Build plan
```
every-arrow-crossed/
  OUTLINE.md
  storyboard/            # frames.js (with the double-V kit), draw.js, app.js, index.html
  narration/main/        # one FNN.txt per frame, generated from frames.js vo
  deck/                  # scenes/fNN.js (generated), lib/, sfx/, audio/, index.html
  tools/                 # tts.mjs, check-tags.mjs, gen-scenes.mjs, build-index.mjs
```
- **Reuse:** the whole Built for the Unknown pipeline: vector kit, generated scenes (`G.ANIM.auto`), player, TTS and tag-check tools, SFX, the 4 s countdown ring (three pause beats: S4.1, S5.1, S11.2).
- **New pieces:** the double-V kit (boxes, arrows, X anchors, legend), challenge chips, the matrix.
- **Voice:** Clyde on `eleven_v4`. Keep frame gaps at ~0.6 s.

## Appendix D: Open decisions
- **Title.** "Every Arrow Crossed" is the working title. Alternatives: "Broken Assumptions", "Twenty-Seven Questions".
- **Challenge pace.** S8–S11 cover all twenty-seven challenges in ~7.5 min. They could be cut to the dozen with the strongest pictures if the video should be closer to 15 min.
