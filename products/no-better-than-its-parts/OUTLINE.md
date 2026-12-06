# No Better Than Its Parts
### Verifying an autonomous system one capability at a time, and measuring how far apart two systems are
*An explainer for Chapter 5, "A Philosophical and Mathematical Framework for Associated Problems of Hierarchical Verification of Autonomous Systems", of S. Redfield et al. (eds.), Verification of Autonomous Systems (Springer, 2026). The chapter is by A. Bouchard, R. Tatum, B. Hartman and D. Kutzke (NSWC PCD), book pp. 121–159 (PDF pp. 141–179).*

A rendered video (MP4, 1920×1080, 30 fps) built with Remotion, with ElevenLabs voiceover. It is the first video in this folder made as a real video file instead of a reveal.js deck, and it trials a more YouTube-like layout.

- **It is standalone.** It assumes no other video in the series.
- **It never points at its source.** The screen and the voiceover never say "the book", "the chapter", "the authors", "this section" or a figure number. Section tags like *[§5.3.2]* are production notes only.
- **The source's "we".** The video does not adopt it; it says "one framework", "this approach", or states the idea.
- **The editorial note** (the map to numbered challenges) is dropped.
- **Future work** is reported once, as proposals, with no promise of a sequel.
- **No people's names.** "Tatum" is used only as the technical term.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:15 as rendered (14:39 of narration): 10 chapters, 33 scenes. |
| **Assumed audience** | A technically literate viewer: an engineer or CS student who knows what a function, a probability and a graph are. No category theory, sheaf theory or robotics background. |
| **Thesis** | Testing an autonomous system as one sealed box does not scale. One framework describes a system instead as a graph of **capabilities**, each defined only by its interface: data in, data out, the quality of that data (its **tatums**) and its constraints. Turn each capability into a function with a contract, verify it once, and compose: in sequence when ranges meet domains, in parallel when a shared snapshot of the world satisfies everyone in one consistent way. On the composed systems, define a **distance** with three parts (which capabilities, how well connected, how well they perform), bound system success by the **product of capability successes**, and show that if performance is continuous, **close systems perform alike**. Together these let you rule out most candidate designs by arithmetic and spend integrated tests on the few that remain. |
| **One-line answer** | A system is no better than its parts: verify the parts, multiply for a ceiling, measure distance to find the candidates worth testing. |

**Terminology (say each once, when it first appears):**
- **Capability**: what a part of the system does, seen from outside: a function from input data to output data.
- **Component**: the modular, replaceable hardware or software that realizes a capability. Many-to-many with capabilities.
- **Data**: what a capability consumes (input) or produces (output).
- **Tatum**: a characteristic of data that describes its quality (an accuracy, a range, an error bound). In the simple case, an interval of allowed values.
- **Constraint**: an assumption that must hold for the model to be valid (maximum operating temperature; "assumed underwater").
- **Verified capability**: the function is well defined; its tatums are tested and hold; its behavior is confirmed by test or analysis; its constraints truly describe its limits.
- **Capability graph**: capabilities as vertices, data transfers as edges.
- **Sequential / parallel composition**; **locality** and **consistency** for the parallel case.
- **Distance between systems**: capabilities (Jaccard) + connectedness + performance (Hausdorff on intervals), weighted and summed.
- **Lipschitz constant** is not named on the voice track; it is "a bound k on how fast performance can change".

### Visual language (new for this video)
- **Canvas:** 1920×1080. Deep navy background with a slow-drifting dot grid and two soft colour glows; rounded cards with a thin bright top edge; large type (Figtree 600–800), numbers and formulas in JetBrains Mono.
- **Colour code, fixed for the whole video:**
  - 🟦 **Blue:** a capability (the card, the function)
  - ⬜ **Slate:** a component
  - 🩵 **Teal:** data and arrows
  - 🟨 **Gold:** a tatum, a contract, a guarantee
  - 🟧 **Amber:** a constraint; the countdown ring
  - 🟪 **Violet:** distance, the metric
  - 🟥 **Red:** a failure, a gap, a weakness
  - ✅ **Green:** verified, an answer, the takeaway
- **YouTube-style layout:**
  - a cold-open hook before the title;
  - a chapter pill top-left and a segmented progress bar along the bottom, one segment per chapter;
  - a 1.4 s bumper card at each chapter change;
  - spring entrances timed to the spoken word, a slow push-in on every scene, drawn-on arrows, counting numbers;
  - two pause-and-try beats with a 4 s countdown ring;
  - a recap card to end. No "subscribe" plea, no music bed.
- **Restraint rules:** one new idea per beat; at most ~4 lines of text on screen; nothing moves unless the narration is talking about it; no shake, no flashing, no sound effect except a soft whoosh on bumpers and a pop on answers.

### Recurring motifs
1. **The capability card:** a blue card with a teal input on the left, a teal output on the right, a slate component tab above, gold tatum tags under the data, an amber constraint strip below. Introduced in chapter 3, reused for every capability after.
2. **The interval bar:** a tatum drawn as a gold bar on a number line. Reused for contracts, for the pause beat, and for the performance intervals in the metric.
3. **The cloud of systems:** many small dots, one per candidate design. Opens the video, returns for the 1,024 simulated systems and the final choice.

### Running example (from the source)
- **The sweeping robot:** four capabilities: path planner (lawnmower pattern from room dimensions and sweeper width), translation (d = 0.9284·d_d − 3.5583 cm), rotation (θ = 0.91689·θ_d), sweep (soil removed, by floor type).
- **Braitenberg vehicle:** two light sensors cross-wired to two wheels; it follows light without being told to.

### Illustrations that are ours, not the source's (kept small and labelled as examples)
- Jaccard: sharing 3 of 5 capabilities → distance 0.4.
- Contract intervals [2, 6] and [4, 10] in the first pause beat.
- 0.9 × 0.8 × 0.7 = 0.504 in the second pause beat.
- Tolerance 0.05 and k = 2 → radius 0.025.
- Interval gap: [0.50, 0.60] vs [0.55, 0.75] → 0.15.

---

## 1. Chapters and scenes

| # | Chapter (progress-bar label) | Scenes | Source |
|---|---|---|---|
| 1 | Hook | S01 a thousand designs, three tests · S02 title | ours, from §5.5.4 |
| 2 | The problem | S03 out of the cage; one sealed box does not scale · S04 split it up; "similar" is the hard word · S05 five weaknesses, five fixes | §5.1, §5.2.1 |
| 3 | The capability card | S06 capability, data, component, constraint · S07 tatum; what "better" means · S08 the sweep card · S09 linking and opening cards | §5.2.2 |
| 4 | Functions and contracts | S10 f : D → R with constraints N · S11 tatum as contract · S12 the four conditions for "verified" | §5.3.1 |
| 5 | Composing | S13 in sequence · S14 **pause 1**: do [2, 6] and [4, 10] compose? chain? · S15 in parallel: locality, consistency · S16 collapse and equivalence · S17 emergent behavior | §5.3.2, §5.3.3 |
| 6 | Distance | S18 three parts · S19 capabilities · S20 connectedness · S21 performance, the weighted sum, and the fixed-environment caution | §5.4.1 |
| 7 | Parts bound the whole | S22 p(S) ≤ ∏ p(Cᵢ) · S23 **pause 2**: 0.9 × 0.8 × 0.7 · S24 close ⇒ similar, if continuous; radius t / k | §5.4.2, §5.4.3 |
| 8 | The sweeping robot | S25 four capabilities · S26 the measured error models · S27 composing to one function, two ways · S28 one robot, many rooms · S29 1,024 systems: product vs system · S30 choosing for a target that does not exist yet | §5.5 |
| 9 | Limits and open work | S31 four limits · S32 catalog by clustering, modularity, cost | §5.5.3, §5.6 |
| 10 | Recap | S33 five steps and the title line | §5.7 |

## 2. Fidelity notes (checked by reading; decisions taken)

1. **Theorem 5.3.1 as printed says the composition is verified "if R_A ∩ D_B = ∅".** The proof uses the non-empty case ("f_C is nontrivial"). We state it as: the range of A must overlap the domain of B.
2. **The capability-graph definition as printed** has the range of the *sink* meeting the domain of the *source*. We use the sensible direction: source's range, sink's domain.
3. **Contract chaining.** The source writes t(D_B) ⊆ t(R_A). We say "if A's guarantee is enough to meet B's assumptions", and the pause example ([2, 6] into [4, 10]) fails under either reading of the inclusion.
4. **Connectedness formula.** The printed formula compares f(D_k) with R_{k+1}; the surrounding text compares it with D_{k+1}. We say "what one capability sends with what the next one needs".
5. **β = 0** is described in print as "missing all of its outputs"; we say a capability is missing an input or producing an unused output.
6. **Equation 5.13** prints p(C₁) inside the product; it is p(Cᵢ), as the proof shows.
7. **Room-size test.** The caption gives 80,000 cm² for the trial point but the plotted axis puts it near 8 × 10⁵. We give no area on screen or in voice; we give only the predicted band, 0.30 to 0.35, and that the run landed inside it.
8. **"Standard deviations"** σ of the uniform distributions are really half-widths. We say "movement error".
9. **1,024 systems** = 4 values each of σ_d, σ_θ, p₁, p₂, p₃ = 4⁵. Stated as "one thousand and twenty-four distinct systems".
10. **The bound vs the estimate.** The source claims the conservative bound holds in general and warns that the close agreement in its plot is not guaranteed, because the simulation has no integration or latency problems. Both points are voiced.
11. **Target system:** sweep 0.8, move in [0.5, 0.6], estimated system 0.45; candidates within 0.01 fall short; about 0.04 away is where candidates meet it. As in the source.
12. **Sheaf and category theory** are named on screen once ("the formal tool: a sheaf") and not taught.
13. **No C or simulation code was run.** The scatter plots in the video are schematic redraws with generated points that follow the described shape; they are labelled "schematic".
