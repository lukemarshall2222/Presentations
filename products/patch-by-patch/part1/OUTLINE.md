# Winner Takes All
### Learning clusters one point at a time: online k-means, the learning-rate dilemma, dead units, units that grow on demand, and self-organizing maps
*An explainer for sections 13.1–13.2 ("Introduction" and "Competitive Learning": online k-means, adaptive resonance theory, self-organizing maps) of Chapter 13, "Local Models", of Ethem Alpaydın, Introduction to Machine Learning, 4th ed. (MIT Press, 2020), `material/intro-ML.pdf`, PDF pp. 471–483. Every plot is computed (the storyboard's DATA block, from `p1data.py`, numpy, fixed seeds); the corrections are those of the chapter outline (Appendix A).*

A rendered video (Remotion, 1920×1080) of 18 scenes that reuses the recorded voiceover in `part1/deck/audio` (Clyde, `eleven_v4`, 18 files `F01.mp3` … `F18.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It never mentions the book, a chapter, a section, a figure or an exercise, on screen or in the voice, and it assumes no other video. Section tags like *[§13.2.1]* are production notes only.
- **No people.** The recorded voice names nobody. "Hebbian" is said as the name of a rule; the screen shows *Hebbian learning* and never a person's name, portrait or date. No researchers' names and no citations.
- **Forward references are dropped on screen.** The voice is fixed, so its one look past the video (F18: bells and fitting a function) stays as said; the screen draws what that sentence describes and promises nothing (no "next" banner). Appendix D.
- **Every number and plot is computed,** as the chapter outline says: the three groups, the online and batch runs, the learning-rate chases, the dead unit's tally, the two vigilance runs, the neighbourhood values and both maps. Runs are labelled *one run* (they are random draws with a fixed seed). Anything drawn that is not in the source is labelled *illustration* or *for example* (Appendix A.9).
- **The voiceover is fixed.** Same 18 frames, same order, same words, same durations, same cue times. Every animation step below is timed by a cue (`s1 (10.80 s)`) or by a word the narrator actually says, quoted as it appears in the recording's word list with its start time (*on "store" (9.68 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.3, S3.2, S4.2), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner. Nothing moves during a gap except the ring, and nothing else sits in the top-right corner while it is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S1-2 · …*). The rules:
  - Each animation shows the idea the narration is on at that moment: which center wins a point, how far it moves, which unit is born, how far the neighbours are dragged. None is decoration.
  - One moving idea at a time, and it moves only while the narration is on it.
  - No device is used twice in this video. The exceptions are the five recurring elements below and three callbacks named as callbacks (S3-2 reuses S3-1's founding ring; S4-4 shows S4-3's ring chain small; S5-1 brings back S1-1's territories).
  - Metaphors, where a slide uses one, come from **a sports tournament**: players taking the field, a bracket, a result sheet, laps, heats, knockout rounds, a league table, new clubs founded, a high-jump crossbar, a podium, a relay baton, a goal net, a trophy plaque.
  - Devices of the earlier videos from this source are ruled out: the conveyor, glow on outliers and the line-to-curve morph; the leashes, lassos, planted flags, rolling marbles and gears of the clustering video; the compass, see-saw, callipers, snapshot panels and residual squares of the multivariate video; the rain-as-weather and map devices of the neighbours video. Green and red stamps are never a slide's main idea.
- **Heavy effects** (`@remotion/effects/<name>`), each used once, for one meaning, for a few seconds:
  - `rain-fall`: the stream of points that never stops and is never stored (S0-1);
  - `color-correction`: a learning rate that has cooled to nothing, so the center can no longer follow (S1-5);
  - `speckle`: the unit that never wins, wasting away into a dead unit (S2-1);
  - `checkerboard`: the 64 equal squares the finished map shares out, one per unit (S4-4);
  - `emboss`: the one rule of the video, pressed into a trophy plaque (S5-1).
  - No other heavy effect is used. Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`). Effect parameters are unchecked (Appendix C).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 10:54 of recorded speech (654.2 s over 18 frames), about **11:06** with ~0.65 s per scene for tails and gaps. 6 sections, 18 slides. |
| **Assumed audience** | Someone who knows what clustering is, has seen gradient descent, and has met a neural network with weights. Vectors are lists of numbers; ‖x − m‖ is ordinary distance. |
| **Thesis** | When points arrive one at a time and can't be stored, k centers can still find the groups: for each point, the nearest center wins it and moves a fraction η of the way toward it, and nothing else moves. That one rule, Δmᵢ = η bᵢ (x − mᵢ), is a gradient step on the reconstruction error, a winner-take-all network, and a Hebbian rule with a decay. Change how big the step is and you trade stability against adaptability; a unit that never wins is dead. Change who gets to exist, with a vigilance radius ρ, and units are born where nothing is close enough (adaptive resonance). Change who gets to move, with a neighbourhood over the units' index, and the centers line up into an ordered map (the self-organizing map). |
| **One-line answer** | Let the nearest center win each point and step toward it; then choose the step, who may exist, and who moves too. |

**Terminology (all already in the recorded voiceover):**
- **Online learning:** each point is seen once, used, and forgotten; nothing is stored.
- **Center / unit:** a representative mᵢ of one group; in the network view, an output unit whose incoming weights are mᵢ.
- **Reconstruction error E:** replace every point by its nearest center and add up the squared distances.
- **Indicator bᵢ:** 1 for the nearest center, 0 for the others.
- **Batch k-means:** with all the data, alternate *assign* and *average* until nothing changes. **Online k-means:** the one-point rule.
- **Learning rate η:** the fraction of the way the winner moves. **Stability–plasticity dilemma:** stable means unable to adapt; adaptable means never quite settled.
- **Lateral inhibition / winner-take-all:** each output excites itself and inhibits the others until only the strongest is on.
- **Hebbian learning:** a connection strengthens when the activity on both sides is high together.
- **Dead unit:** a center that never wins and so never moves. **Conscience:** a unit that has been winning a lot holds back.
- **Adaptive resonance theory (ART), vigilance ρ:** a new unit is created when the nearest center is farther than ρ.
- **Self-organizing map (SOM):** units with an index; the winner's neighbours in index move too. **Neighbourhood function e(l, i)**, width σ.

### Notation on screen
- Bold-free, as in the deck: `x` a point, `mᵢ` center i, `bᵢ` its indicator, `η` the learning rate, `ρ` the vigilance, `σ` the neighbourhood width, `e(l, i)` the neighbourhood function. Subscripts are real subscripts (the kit's subscript helper; never a printed `_`).
- **Reconstruction error:** `E = Σₜ Σᵢ bᵢᵗ ‖xᵗ − mᵢ‖²`, with `bᵢᵗ = 1` if mᵢ is the nearest center to xᵗ, `0` otherwise.
- **One point:** `Eᵗ = 1/2 Σᵢ bᵢ ‖x − mᵢ‖²`; **the rule:** `Δmᵢ = η bᵢ (x − mᵢ)`.
- **One weight at a time:** `Δmᵢⱼ = η bᵢ xⱼ − η bᵢ mᵢⱼ`.
- **Network:** unit i computes `mᵢᵀx`; `‖m − x‖² = ‖m‖² − 2mᵀx + ‖x‖²`.
- **ART:** nearest center within ρ ⇒ update as before; farther ⇒ a new unit at x. Error cap `Eᵗ ≤ ρ²/2`.
- **SOM:** `Δmₗ = η e(l, i) (x − mₗ)`, with `e(l, i) = exp(−(l − i)² / (2σ²))`, which is 1 at the winner.
- **Mono rules:** 1/2, never ½; ⇒, never ⟹; no combining marks.
- **Never more than ~4 lines of prose** beside a plot or a formula. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the series' deck: near-black ground (#16181d), warm paper-white ink (#ebe7e0), dim ink (#8b919c), Figtree for words, JetBrains Mono (no ligatures) for formulas and numbers. Rounded slate (#9aa3b5) cards; hairlines #343a46.
- **The series' colour code, kept from the deck:**
  - **Gold #ffbf5e:** the centers (units, competitors), their paths and the countdown ring.
  - **Blue #6aa9ff, violet #b39dff, cyan #5fd3e0:** the three groups of points, when coloured by group; uncoloured points are dim ink.
  - **Green #5fd99a:** the winner of a point, the update rule, checked answers and the takeaway.
  - **Rose #ff6b6b:** the dead unit, corrections of a slip, inhibition, anything that fails.
  - **Violet #b39dff** also draws the self-organizing map's net (S4-4). Groups and the net are never on screen together.
- **The camera stays calm.** Panels are rounded cards on the dark ground; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The pitch: three groups of points.** 150 points in three groups of 50 (computed), on a faintly gridded plane. Built in S0-1; used in S1-1, S1-4, S2-1 and S3-1.
2. **The competitors: gold centers.** Gold discs with a small jersey number (1, 2, 3, and 4 for the dead unit). They take the field in S0-1 and play through S1 to S3. The winner of a point is outlined green while it moves.
3. **The rule card.** A green mono card, `Δmᵢ = η bᵢ (x − mᵢ)`. Set in S1-2, rewritten weight by weight in S1-7, generalised to `Δmₗ = η e(l, i) (x − mₗ)` in S4-1, pressed into the plaque in S5-1.
4. **The league table.** A small slate table, one row per unit, with a wins column (S2-1: 150, 150, 150, 0) and a units count (S3-1: 3, then 13). It returns, small, in S5-1.
5. **The countdown ring.** Gold, 4 s, top-right, on the three pause beats only. It empties exactly over the recorded gap.

### Running examples and data (all computed unless marked)
- **Three groups.** 150 2-D points, 50 per group (storyboard `DATA.X`, labels `DATA.lab`). Centers start at (−0.5, 0.4), (0.6, 0.3), (0, −0.4) (`M0`).
- **Online run:** three passes, η = 0.1, one run (`DATA.traj`, 76 samples over 450 updates): ends at (−2.39, 1.19), (2.08, 1.89), (0.32, −1.83). **Batch k-means** from the same start: (−2.32, 1.33), (1.96, 1.74), (0.14, −1.98). Error **83 online vs 77 batch**.
- **One center chasing one group** of 120 points from (−2.5, 2), three runs: η = 0.6 (lurches), η = 0.005 (covers 46 % of the distance after 120 points: "about half"), η shrinking as 0.5 / (1 + t/10) (settles) (`chaseBig`, `chaseSmall`, `chaseDecay`).
- **The dead unit:** a fourth center started at (4.2, −3.0); wins 150, 150, 150 and **0 of 450** (`winsd`).
- **ART, one pass, η = 0.1:** ρ = 2 gives **3 units**, ρ = 1 gives **13** (`artBig`, `artSmall`).
- **Neighbourhood, σ = 1:** e = 1.00, 0.61, 0.14, 0.01 at 0, 1, 2, 3 steps; the normalised density would peak at 1/(√(2π)·1) ≈ **0.40** (`nb`, `bookPeak`).
- **A chain on a ring:** 16 units, 600 points on a ring (300 shown), snapshots after 0, 150, 1,000 and 6,000 updates, σ from 4 to 0.3; and the same 16 units trained winner-only (`som1`, `noNb`).
- **A map of the square:** 8 × 8 = 64 units, uniform points in the unit square (400 shown), snapshots after 0, 300, 2,000 and 8,000 updates (`som2`).
- **Illustrations** (labelled): the result sheet's three distances (S1-2), the inhibition rounds (S1-6), the two center lengths (S1-6), the weight bar (S1-7), the drift (S1-5), the crossbar plot (S3-3).

### Pause beats (4 s countdown ring each)
1. **S1.3, one step.** m = (2, 2), x = (4, 0), η = 0.25: where does m go? *(2.5, 1.5).*
2. **S3.2, update or grow?** Centers at distance 1.5 and 2.3 from x, ρ = 1: update or new unit? *New unit: even the nearest is farther than ρ.*
3. **S4.2, how far does the neighbour go?** σ = 1, the winner moves 0.5 of the way: how far does its next-door neighbour move? *e = exp(−1/2) ≈ 0.61, so 0.61 × 0.5 ≈ 0.30 of the way.*

---

## S0. Cold open (~0.8 min) *[§13.1–13.2, PDF pp. 471–473]*

**S0.1: One point at a time**
- Points arrive one at a time: a sensor reading, a click, a frame of video. The whole data set is never seen at once, and it can't be stored.
- More keep coming, and they bunch into groups.
- Three centers, one per group, start near the middle. How should they move, using each point once, as it arrives, and then forgetting it?

*Voiceover (recorded, F01, 25.9 s; cues s1 10.80 · s2 14.40):*
> Points arrive one at a time. A sensor reading, a click, a frame of video. You never get to see the whole data set at once, and you can't afford to store it. {s1} More keep coming, and they seem to bunch into groups. {s2} Suppose we want three representatives, three centers, one for each group. They start out near the middle. How should they move, using each point once, as it arrives, and then forgetting it?

*Animation, slide S0-1 · One point at a time*
- **The pitch** (recurring element 1) is an empty, faintly gridded plane. On "Points" (0.00 s) a single point drops in and lands. On "sensor" (2.48 s), "click" (3.68 s) and "frame" (4.48 s) one more lands each time, with a small tag (*a sensor reading*, *a click*, *a frame of video*, *for example*) that fades as it lands.
- On "store" (9.68 s) a caption column sets on the right: *each point seen once · nothing stored*. The landed points dim to ghosts, captioned *shown for you; the learner keeps none*.
- **`rain-fall`, the video's only one.** s1 (10.80 s): rain falls over the plane for about 2.5 s. Every drop that lands leaves a point, in the computed arrival order, until all 150 are down by "groups" (13.28 s). The groups show by eye, still uncoloured. The rain stops, and the caption gains *150 points, computed*.
- s2 (14.40 s): **the competitors** (recurring element 2). On "three" (15.32 s) three gold discs, numbered 1, 2, 3, run on from the touchline like players taking the field. On "middle" (20.32 s) they stand on their starting spots near the middle.
- On "forgetting" (25.20 s) the last point to land fades to nothing: *used once, then forgotten*.

**S0.2: Title: Winner Takes All**
- *Winner Takes All*: learning clusters one point at a time.
- The road map: online k-means, where only the nearest center learns; units that never win; growing new units when nothing is close enough; letting the winner's neighbours learn too, which turns the centers into a map.

*Voiceover (recorded, F02, 22.4 s; cue s1 2.08):*
> Winner Takes All. {s1} We'll start with the simplest rule, online k-means, where only the nearest center learns. Then a problem with it: units that never win. Then a fix that grows new units when nothing is close enough. And finally a rule that lets the neighbours of the winner learn too, and turns a set of centers into a map.

*Animation, slide S0-2 · Title: Winner Takes All*
- On "Winner" (0.00 s) the title sets, *Winner Takes All*, with the subtitle *learning clusters one point at a time*.
- **The device: a tournament bracket, the video's only one.** s1 (2.08 s): the title rises and a four-round bracket draws from left to right, its rounds empty.
- Each round fills as it is named. On "online" (4.16 s) round 1 reads *online k-means*; on "problem" (8.88 s) round 2 reads *dead units*, in rose; on "grows" (13.36 s) the semi-final reads *growing units*; on "neighbours" (18.08 s) the final reads *maps*.
- On "map" (21.84 s) a small 3 × 3 grid of linked dots sets in the final's box.

## S1. Online k-means (~4.3 min) *[§13.2.1, PDF pp. 473–477]*

**S1.1: What a center costs**
- What makes a set of centers good? Replace every point by its nearest center and add up the squared distances: the **reconstruction error** `E = Σₜ Σᵢ bᵢᵗ ‖xᵗ − mᵢ‖²`.
- `bᵢᵗ = 1` for the center nearest to xᵗ and 0 for the others, so each point pays only for the distance to its own center. The centers compete for every point; the nearest one wins it.
- With all the data, **batch k-means** minimises E by alternating two steps: assign every point to its nearest center, then move every center to the average of its points. Repeat until nothing changes.

*Voiceover (recorded, F03, 39.7 s; cue s1 26.32):*
> First, what makes a set of centers good? Replace every point by its nearest center, and add up the squared distances. That's the reconstruction error, E. The indicator b i is one for the center that's nearest to a point and zero for all the others, so each point only pays for the distance to its own center. It's as if the centers compete for every point, and the nearest one wins it. {s1} If you have all the data, k-means minimises this by alternating two steps: assign every point to its nearest center, then move every center to the average of its points. Repeat until nothing changes.

*Animation, slide S1-1 · What a center costs*
- The pitch with all 150 points, and the three centers at their batch k-means positions (computed). On "Replace" (3.44 s) a ghost copy of every point slides onto its nearest center, leaving three dense dots, then fades back.
- On "squared" (6.80 s) a thin segment runs from each point to its center. On "error" (9.76 s) the segments drain into a single gold column at the right, which stops at `E = 77` (computed), and the formula for E sets above it.
- On "indicator" (11.28 s) the `bᵢᵗ` in the formula brightens. One sample point gets a three-row tag beside it: on "one" (13.20 s) `1` against its own center, and on "zero" (15.76 s) `0`, `0` against the others.
- **The device: home territories, the video's only ones.** On "compete" (22.64 s) the plane divides along the borders between the centers, each territory washed faintly in its team's colour (blue, violet, cyan). On "wins" (25.20 s) every point takes the colour of the territory it stands in.
- s1 (26.32 s): the centers return to their shared starting spots. On "assign" (32.00 s) the borders redraw for those centers and the points recolour; on "average" (36.12 s) each center hops to the average of its points. The two steps repeat, faster each time (the batch iterations, computed from the same start), under a small label `assign ⇄ average`. On "nothing" (38.56 s) the borders stop where they began the slide.

**S1.2: Only the winner moves**
- Online, take the error of a single point, with a factor 1/2 in front so the derivative comes out clean: `Eᵗ = 1/2 Σᵢ bᵢ ‖x − mᵢ‖²`.
- A small step downhill on it gives the rule `Δmᵢ = η bᵢ (x − mᵢ)`. For every center that didn't win, b = 0 and nothing happens.
- The winner moves toward the point, a fraction η of the way. η is the **learning rate**. Each point nudges its nearest center and is then forgotten.

*Voiceover (recorded, F04, 32.8 s; cue s1 8.00):*
> Online, we take the error of a single point. With a factor of one half in front, so the derivative comes out clean. {s1} Take a small step downhill on it, and you get a very short rule. Delta m i equals eta, times b i, times x minus m i. For every center that didn't win, b is zero, and nothing happens. The winner moves toward the point, a fraction eta of the way. Eta is the learning rate. Each point nudges its nearest center, and is then forgotten.

*Animation, slide S1-2 · Only the winner moves*
- A close-up of three centers (*illustration*). On "single" (2.08 s) one hollow point x lands among them, and `Eᵗ = 1/2 Σᵢ bᵢ ‖x − mᵢ‖²` sets at the top right. On "half" (4.48 s) the `1/2` brightens.
- s1 (8.00 s): on "rule" (11.28 s) **the rule card** (recurring element 3, its first appearance) sets: `Δmᵢ = η bᵢ (x − mᵢ)`.
- **The device: a heat's result sheet, the video's only one.** On "didn't" (19.20 s) a three-row sheet slides in beside the plot, one row per center: distance to x (`3.00`, `1.75`, `1.53`), `b`, `Δm`. The `b` column fills `0`, `0`, `1`. On "zero" (20.72 s) the two losing rows' `Δm` cells read `0`.
- On "winner" (23.12 s) the winner is outlined green and glides along its segment toward x. On "way" (26.16 s) it stops at a tick marked `η = 0.4` of the way (*for example*). On "rate" (28.32 s) the η in the rule card is labelled *learning rate*.
- On "forgotten" (32.00 s) x fades out; the moved center stays where it stopped.

**S1.3: Pause: one step** *(pause 1)*
- A center at (2, 2). A point arrives at (4, 0). The learning rate is 1/4. Where does the center end up? *[countdown ring, 4 s]*
- Answer: at (2.5, 1.5). The difference `x − m = (2, −2)`; a quarter of it is `(0.5, −0.5)`; add it on.

*Voiceover (recorded, F05, 25.5 s; cue s1 13.95; gap 4.0 s at 9.95):*
> Try one. A center at two, two. A point arrives at four, zero. The learning rate is a quarter. Where does the center end up? <gap 4> {s1} At two and a half, one and a half. The difference x minus m is two, minus two. A quarter of that is a half, minus a half. Add it on.

*Animation, slide S1-3 · Pause: one step*
- A small grid from 0 to 4. On "center" (1.28 s) a gold `m = (2, 2)` sets; on "point" (3.68 s) a hollow `x = (4, 0)`; on "quarter" (7.36 s) a chip `η = 0.25`. On "Where" (8.40 s) the question sets, centred under the grid: *where does m go?*
- **During the countdown** (9.95 s to 13.95 s): the ring (recurring element 5) empties in the top-right corner, and nothing else moves.
- s1 (13.95 s): on "two" (14.27 s) the answer `(2.5, 1.5)` sets in green.
- **The device: an arrow cut into quarters, the video's only one.** On "difference" (17.11 s) an arrow draws from m to x, labelled `x − m = (2, −2)`. On "quarter" (21.39 s) three tick marks cut it into four equal pieces and the last three fade, leaving `(0.5, −0.5)`.
- On "Add" (24.43 s) m slides along the remaining piece and stops at (2.5, 1.5).

**S1.4: Three passes**
- The rule at work: three passes over the 150 points, η = 0.1 (computed, one run). Each gold trail is one center's path: they start together near the middle, are pulled back and forth by the points they win, and walk out to the three groups.
- Batch k-means from the same start ends almost in the same places. The online centers are slightly worse, **error 83 against 77**, because with a constant η they keep jittering: every new point still tugs at them.

*Voiceover (recorded, F06, 32.1 s; cue s1 16.88):*
> Here is the rule at work. Three passes over the hundred and fifty points, with eta at one tenth. Each gold trail is one center's path. They start together near the middle, get pulled back and forth by whichever points they win, and walk out to the three groups. {s1} Batch k-means from the same start ends up almost in the same places. The online centers are slightly worse, an error of eighty-three against seventy-seven, because with a constant eta they keep jittering: every new point still tugs at them.

*Animation, slide S1-4 · Three passes*
- The pitch, dimmed, with the three centers on their starting spots. **The device: a lap counter, the video's only one.** On "Three" (1.44 s) a counter sets at the top left, *pass 1 of 3*. On "tenth" (5.68 s) a chip `η = 0.1` sets beside it, with *one run*.
- On "trail" (7.28 s) the three gold trails draw from the computed run (76 samples over 450 updates); the counter ticks to *pass 2* and *pass 3* as the trails reach a third and two thirds of their length. The trails are done by "groups" (15.84 s), with the end points as solid gold discs.
- s1 (16.88 s): on "Batch" (16.88 s) hollow green rings set at the batch k-means centers from the same start, almost on top of the gold discs.
- On "eighty-three" (24.32 s) a score line sets under the counter: `online 83 · batch 77`, with *error: lower is better*.
- On "jittering" (28.64 s) each gold disc replays its last five computed positions as a small tremor, and settles again by "tugs" (31.12 s).

**S1.5: How big a step?**
- One center chases one group of 120 points, three times, from the same start (computed). η = 0.6: it lurches toward every new point and never settles. η = 0.005: steady, but after 120 points it has covered only about half the distance. The usual answer: start large and let η shrink over time (here 0.5 / (1 + t/10)); then it gets there and stays.
- The price: once η has shrunk to almost nothing, the center can't follow anything new. If the source drifts, it's stuck.
- The **stability–plasticity dilemma**: stable means unable to adapt; adaptable means never quite settled.

*Voiceover (recorded, F07, 45.8 s; cue s1 27.92):*
> So how big should eta be? Here one center chases one group of points, three times, from the same start. With eta at point six, it lurches toward every new point, and never settles. With eta at point oh oh five, it's steady, but after a hundred and twenty points it has covered only about half the distance. The usual answer is to start large and let eta shrink over time, and then it gets there and stays. {s1} But that has a price. Once eta has shrunk to almost nothing, the center can no longer follow anything new. If the source drifts, it's stuck. That's the stability plasticity dilemma: stable means unable to adapt, adaptable means never quite settled.

*Animation, slide S1-5 · How big a step?*
- **The device: three heats, the video's only ones.** On "chases" (3.76 s) three panels set side by side, *heat 1*, *heat 2*, *heat 3*, each with the same group of 120 points and the same gold start, captioned *one center, one group, same start; computed*. Each heat runs only while it is named.
- On "six" (9.04 s) heat 1 (`η = 0.6`, rose) runs: from "lurches" (9.84 s) its path zig-zags across the group and ends off center. On "five" (15.04 s) heat 2 (`η = 0.005`, blue) crawls. On "half" (19.60 s) a bracket under its path reads *46 % of the way*. On "shrink" (24.24 s) heat 3 (`η` shrinking, green) closes in and settles by "stays" (26.80 s).
- s1 (27.92 s): heats 1 and 2 dim, and heat 3 enlarges to the centre. **`color-correction`, the video's only one.** On "shrunk" (30.56 s), over about 3 s, the panel cools: its temperature slides toward blue and its saturation drops. The rate chip reads `η ≈ 0`.
- On "drifts" (35.68 s) the group slides to the right (*illustration*). The cooled center stays put, and on "stuck" (36.72 s) a dashed line marks the growing gap.
- On "dilemma" (39.60 s) a two-sided banner sets: *stable ⇄ adaptable*. On "stable" (40.64 s) its left half lights, and on "adaptable" (43.12 s) its right half.

**S1.6: As a network**
- The same thing as a network: the inputs connect to k output units, and the weights into unit i are its center mᵢ. Each unit computes a dot product with the input, `mᵢᵀx`.
- The outputs fight it out: each excites itself and inhibits the others, and after a few rounds only the strongest is still on. That's **lateral inhibition**, and where the name **winner take all** comes from.
- Two caveats. The largest dot product is the nearest center only if all centers have the same length (`‖m − x‖² = ‖m‖² − 2mᵀx + ‖x‖²`). And Euclidean distance assumes inputs with similar variances that aren't correlated: otherwise normalise them first, or use a distance that accounts for it.

*Voiceover (recorded, F08, 44.2 s; cue s1 27.12):*
> The same thing can be built as a network. The inputs connect to k output units, and the weights into unit i are its center, m i. Each unit computes a dot product with the input. Then the outputs fight it out: each one excites itself and inhibits all the others, and after a few rounds only the strongest is still on. That's lateral inhibition, and it's where the name winner take all comes from. {s1} Two caveats. The largest dot product is the nearest center only if all the centers have the same length. And Euclidean distance quietly assumes the inputs have similar variances and aren't correlated. If they aren't, normalise them first, or use a distance that accounts for it.

*Animation, slide S1-6 · As a network*
- On "network" (1.68 s) inputs x₁ … x with subscript d (a real subscript) sit along the bottom and three output units along the top, every input wired to every unit (no bias). On "center" (7.52 s) the wires into one unit turn gold and gather into a label `mᵢ`.
- On "dot" (10.64 s) each output unit shows a bar of its dot product: `0.6`, `0.9`, `0.4` (*illustration*). On "excites" (15.20 s) a green self-loop draws on each unit; on "inhibits" (16.40 s) rose links with round ends draw between them.
- **The device: knockout rounds, the video's only ones.** On "rounds" (18.72 s) three rounds play, about half a second each: the bars go (0.6, 0.9, 0.4) → (0.20, 0.68, 0) → (0, 0.74, 0) → (0, 0.88, 0). A unit knocked to zero dims and drops out of the bracket. By "on" (20.88 s) only the middle unit is lit. A caption reads *illustration: each round, own activity × 1.2, minus 0.4 × each other's*.
- s1 (27.12 s): on "largest" (28.60 s) a small plane sets with `x = (1, 0)` and two centers, `m₁ = (0.9, 0.1)` and `m₂ = (2, 1)` (*for example*). The dot products read `0.9` and `2.0`, the distances `0.14` and `1.41`: the dot product picks m₂, the farther one. On "length" (32.88 s) both arrows scale to length 1, the dot products become `0.99` and `0.89`, and the pick flips to m₁.
- On "Euclidean" (34.16 s) a cloud stretched along one axis replaces the plane (*illustration*). On "normalise" (40.80 s) its axes rescale until the cloud is round.

**S1.7: Fire together, wire together**
- Written one weight at a time: `Δmᵢⱼ = η bᵢ xⱼ − η bᵢ mᵢⱼ`.
- The first term is a product, the input's activity times the activity of the unit it feeds: **Hebbian learning**, the old idea that a connection strengthens when the cells on both sides fire together.
- On its own, with inputs that are never negative, it only makes weights bigger. The second term is the brake: it shrinks the winner's weights in proportion to their size, so they settle instead of growing without bound.

*Voiceover (recorded, F09, 37.4 s; cues s1 10.00 · s2 23.20):*
> Write the update one weight at a time. Delta m i j equals eta b i x j, minus eta b i m i j. {s1} The first term is a product: the activity of the input, times the activity of the unit it feeds. That's Hebbian learning, the old idea that a connection strengthens when the cells on both sides fire together. {s2} On its own, with inputs that are never negative, Hebbian learning only ever makes weights bigger. The second term is the brake. It shrinks the winner's weights in proportion to their size, so they settle instead of growing without bound.

*Animation, slide S1-7 · Fire together, wire together*
- The rule card is rewritten weight by weight: on "Delta" (3.04 s) `Δmᵢⱼ = η bᵢ xⱼ` sets, and on "minus" (7.16 s) `− η bᵢ mᵢⱼ` joins it.
- s1 (10.00 s): the first term is boxed blue. Below, one input node `xⱼ` and one unit `bᵢ` are joined by a single wire labelled `mᵢⱼ`. On "input" (12.88 s) the input node flashes; on "feeds" (15.28 s) the unit flashes.
- **The device: a wire that thickens on paired flashes, the video's only one.** On "together" (22.16 s) both ends flash at the same instant, three times in quick succession, and the wire thickens one notch each time.
- s2 (23.20 s): a vertical weight bar sets beside the wire, *for example xⱼ = 0.8, η = 0.2, the unit winning every time*. On "bigger" (28.24 s) it climbs without the brake, 0.16, 0.32, 0.48 …, and runs off the top of its scale.
- On "brake" (30.48 s) the second term is boxed gold, and the bar resets. On "settle" (34.88 s) it replays with the brake, 0.16, 0.29, 0.39 …, and levels against a dashed line at `0.8`, labelled *settles at xⱼ*, by "bound" (36.72 s).

## S2. Dead units (~0.7 min) *[§13.2.1, PDF pp. 477–479]*

**S2.1: A unit that never wins**
- Add a fourth center, started in a corner with no data, at (4.2, −3.0). Run the same three passes: the other three walk to their groups; the fourth never moves. It is never the nearest center, so it never gets an update: **0 wins out of 450**. A **dead unit**.
- Four standard fixes: start every center at a real data point; add units one at a time, only where needed; update more than the winner, so a unit can be dragged into the data by its neighbours; or give units a **conscience**: a unit that has been winning a lot holds back and lets others win.

*Voiceover (recorded, F10, 44.4 s; cue s1 22.16):*
> Now a problem. Add a fourth center, but start it out in a corner where there's no data. Run the same three passes. The other three walk to their groups, as before. The fourth never moves. It never once is the nearest center, so it never gets an update. Zero wins out of four hundred and fifty. A dead unit. {s1} There are four standard fixes. Start every center at a real data point, so it begins where the data is. Add units one at a time, only where they're needed. Update more than just the winner, so a unit can be dragged into the data by its neighbours. Or give units a conscience: a unit that has been winning a lot holds back, and lets others win.

*Animation, slide S2-1 · A unit that never wins*
- The pitch with the three centers on their starting spots. On "fourth" (2.08 s) a fourth gold disc, number 4, runs on and stops far out, and on "corner" (4.16 s) it lands at (4.2, −3.0), in the empty corner.
- On "three" (6.88 s) the three passes replay at speed (computed, one run): centers 1–3 walk to their groups by "before" (10.24 s), and 4 doesn't move.
- On "never" (13.52 s) **the league table** (recurring element 4, its first appearance) slides in: one row per unit, wins `150`, `150`, `150`, `0`. On "Zero" (17.68 s) row 4 turns rose and reads `0 of 450`.
- **`speckle`, the video's only one.** On "dead" (20.72 s), for about 2 s, small holes eat into disc 4 until only a speckled outline is left, labelled *dead unit*.
- s1 (22.16 s): four fix cards set one by one, each with one small move, played only while named:
  - on "real" (25.92 s) *start at a data point*: a ghost of disc 4 snaps onto a nearby point;
  - on "Add" (29.20 s) *add units where needed*: a new disc appears inside a group;
  - on "dragged" (35.64 s) *update more than the winner*: a neighbour's tether pulls the ghost into the data;
  - on "conscience" (39.52 s) *a conscience*: a handicap weight (*illustration*) drops onto the row of the unit that has been winning most. On "lets" (43.20 s) that unit steps aside, and row 4 scores its first win.

## S3. Growing units (~1.7 min) *[§13.2.2, PDF pp. 479–480]*

**S3.1: Grow when nothing is close**
- One way to add units as you go, the idea behind **adaptive resonance theory**: pick a radius ρ, the **vigilance**. When a point arrives, find the nearest center. Within ρ: update it, exactly as before. Farther than ρ: nothing covers the point, so create a new unit right there, at the point.
- One pass over the same data with ρ = 2: the first point founds a unit, and only two more are ever needed: **3 units**, one per group (computed).
- With ρ = 1 the circles are smaller, more points fall outside every circle, and **13 units** are created. ρ, not k, now sets how fine the clustering is.

*Voiceover (recorded, F11, 44.2 s; cues s1 22.56 · s2 32.40):*
> Here is one way to add units as you go. It's the idea behind adaptive resonance theory. Pick a radius, rho, called the vigilance. When a point arrives, find the nearest center. If it's within rho, update it, exactly as before. If it's farther than rho, nothing covers this point, so create a new unit, right there, at the point. {s1} One pass over the same data with rho equal to two. The first point founds a unit, and only two more are ever needed: three units, one per group. {s2} With rho equal to one, the circles are smaller, so more points fall outside every circle, and thirteen units get created. Rho, not k, now sets how fine the clustering is.

*Animation, slide S3-1 · Grow when nothing is close*
- On "resonance" (4.64 s) the name sets: *adaptive resonance theory (ART)*. On "radius" (6.60 s) a gold radius arm swings out from a center, and on "vigilance" (8.24 s) it is labelled `ρ: the vigilance`.
- The rule as a two-way turnstile. On "within" (12.56 s) its upper exit lights: *within ρ ⇒ update as before*. On "farther" (16.24 s) its lower exit lights: *farther ⇒ a new unit at x*.
- **The device: founding rings, the video's only ones.** On "create" (19.28 s) a ring expands from the point outward to radius ρ, and a new gold disc stands at its centre: a club founded.
- s1 (22.56 s): the pitch, one pass with `ρ = 2` (computed). On "first" (26.36 s) the first point founds unit 1 with its ring. Points that land inside a ring make it flash once. On "two" (28.40 s) units 2 and 3 are founded as their founding points arrive, and on "three" (30.20 s) the league table's units count reads `3`.
- s2 (32.40 s): a second panel with `ρ = 1`. On "smaller" (34.80 s) the pass replays faster with radius-1 rings, each new disc numbered in founding order. On "thirteen" (38.20 s) the units count reads `13`. On "Rho," (40.32 s) the caption sets: *ρ, not k, sets how fine*.

**S3.2: Pause: update or grow?** *(pause 2)*
- Vigilance ρ = 1. A point arrives; the nearest center is 1.5 away, the next 2.3. Update a center, or a new unit? *[countdown ring, 4 s]*
- Answer: a new unit, at the point itself. Only the nearest center matters, and even that one is farther than ρ.

*Voiceover (recorded, F12, 23.9 s; cue s1 15.73; gap 4.0 s at 11.73):*
> Vigilance is one. A point arrives. The nearest center is one and a half away, the next is two point three. Does a center get updated, or is a new unit born? <gap 4> {s1} A new unit, at the point itself. What matters is only the nearest center, and even that one is farther than rho.

*Animation, slide S3-2 · Pause: update or grow?*
- On "Vigilance" (0.00 s) a chip `ρ = 1` sets. On "arrives" (2.32 s) a hollow point x lands, with a dashed circle of radius 1 around it. On "half" (4.96 s) the nearest center sets at distance `1.5`, and on "three" (7.44 s) the next at `2.3`. On "born" (11.20 s) the question sets, centred under the sketch: *update, or a new unit?*
- **During the countdown** (11.73 s to 15.73 s): the ring empties in the top-right corner, and nothing else moves.
- **The device: a radius arm that falls short, the video's only one.** s1 (15.73 s): on "new" (15.89 s) an arm of length ρ swings from x toward the nearest center and stops short of it; the gap is labelled `1.5 > 1`.
- On "itself" (17.41 s) S3-1's founding ring (a callback) expands at x, and a new disc stands there. On "nearest" (20.33 s) the `2.3` center dims: only the nearest matters. On "farther" (22.61 s) the gap label pulses once.

**S3.3: What the radius caps**
- A radius on distance is a cap on error. Every covered point is within ρ of its center, so its reconstruction error is at most `ρ²/2`: over two, because the per-point error carries the factor 1/2.
- It is sometimes stated as ρ². That is the cap on the squared distance, not on the error as defined here.
- Either way, choosing the vigilance is choosing how badly any single point may be represented.

*Voiceover (recorded, F13, 30.9 s; cue s1 17.12):*
> A radius on distance is the same thing as a cap on error. Every point that's covered by a unit is within rho of its center, so its reconstruction error is at most rho squared over two. Over two, because the per point error carries that factor of one half. {s1} It's sometimes stated as rho squared. That's the cap on the squared distance, not on the error as we defined it. The point stands either way: choosing the vigilance is choosing how badly any single point is allowed to be represented.

*Animation, slide S3-3 · What the radius caps*
- Left: one unit with its vigilance circle (`ρ = 1`, *for example*). Right: a chart with distance d along the bottom and the curve `Eᵗ = 1/2 d²` drawn above it. On "covered" (5.36 s) five covered points appear inside the circle, and each raises a thin bar on the chart at its own error.
- **The device: a high-jump crossbar, the video's only one.** On "most" (10.24 s) a line rises from `d = ρ` on the axis to the curve and turns across, and a crossbar sets at `ρ²/2 = 0.5`. Every covered point's bar stays under it.
- On "half" (16.16 s) the `1/2` in `Eᵗ = 1/2 d²` brightens.
- s1 (17.12 s): on "squared" (18.64 s) a second, dashed rose bar sets higher, at `ρ² = 1`, labelled *a cap on squared distance, not on Eᵗ*.
- On "choosing" (25.76 s) the solid crossbar rides up and then down with ρ (*illustration*), the circle on the left growing and shrinking with it. Both settle back at `ρ = 1` by "represented" (30.32 s).

## S4. Maps (~2.8 min) *[§13.2.3, PDF pp. 480–483]*

**S4.1: Bring the neighbours**
- The third fix, moving more than the winner, gives the **self-organizing map**. The units get an order, an index, like beads on a string. When unit i wins, every unit l moves toward the point too, by an amount set by how far its index is from the winner's: `Δmₗ = η e(l, i) (x − mₗ)`.
- The neighbourhood function is a bell over the index, `e(l, i) = exp(−(l − i)² / (2σ²))`: 1 for the winner; with σ = 1, about 0.61 next door, 0.14 two steps away, almost nothing beyond.
- It must be the bell without the normalising constant: with `1/(√(2π)σ)` in front it would peak at 0.40, not 1, and even the winner would take only 40 % of its step. *(Correction to the source.)*
- Over time σ shrinks: fewer neighbours move, and at the end only the winner learns, just like k-means.

*Voiceover (recorded, F14, 55.2 s; cues s1 36.48 · s2 47.44):*
> The third fix, moving more than the winner, gives the self organizing map. Give the units an order, an index, like beads on a string. When unit i wins, every unit l moves toward the point too, by an amount set by how far its index is from the winner's. Delta m l equals eta, times e of l and i, times x minus m l. The neighbourhood function e is a bell over the index: one for the winner, about point six for its next door neighbours when sigma is one, point one four two steps away, almost nothing beyond. {s1} It has to be the bell without the normalising constant in front. With the constant, the bell would peak at point four, not one, and even the winner would only take forty percent of its step. {s2} Over time, sigma shrinks, so fewer neighbours move, and at the end only the winner learns, just like k-means.

*Animation, slide S4-1 · Bring the neighbours*
- On "map" (4.40 s) the name sets: *self-organizing map (SOM)*. On "beads" (7.84 s) seven gold beads thread onto a string, indexed `i − 3 … i + 3`.
- On "wins" (10.24 s) a hollow point x lands above the string and bead i is outlined green. On "every" (11.08 s) bead i moves toward x, and the string drags its neighbours after it, each less than the last, settling by "winner's" (16.72 s). On "Delta" (17.76 s) the rule card generalises to `Δmₗ = η e(l, i) (x − mₗ)`.
- **The device: a podium shaped by the bell, the video's only one.** On "bell" (26.00 s) podium blocks rise under the beads, one per index, to the computed heights of `e(l, i)` with σ = 1. The winner's block is `1.00`; on "six" (29.60 s) the next-door blocks reach `0.61`; on "four" (33.28 s) the blocks two away reach `0.14`; on "beyond" (35.60 s) the outer blocks barely rise, to `0.01`.
- s1 (36.48 s): on "constant" (38.72 s) a rose `1/(√(2π)σ)` slides in front of the formula. On "four" (42.56 s) the whole podium sinks, and the winner's block reads `0.40`. On "forty" (45.60 s) a rose caption sets, *the winner would take only 40 % of its step*. The constant slides away again, and the podium springs back.
- s2 (47.44 s): on "shrinks" (48.72 s) a σ slider runs from `1` toward `0.3`, and the side blocks sink to the floor. On "winner" (52.64 s) only the winner's block stands, captioned *just like k-means*.

**S4.2: Pause: how far does the neighbour go?** *(pause 3)*
- σ = 1 and η = 1/2, so the winner moves half of the way to the point. How far does the unit right next to it move, as a fraction of its own distance to the point? *[countdown ring, 4 s]*
- Answer: about 0.30. One step away in index, the bell is `e^(−1/2) ≈ 0.61`; times η = 0.5 gives about 0.30.

*Voiceover (recorded, F15, 27.5 s; cue s1 15.54; gap 4.0 s at 11.55):*
> Sigma is one, and eta is a half, so the winner moves half of the way to the point. How far does the unit right next to it move, as a fraction of its own distance to the point? <gap 4> {s1} About three tenths. One step away in index, the bell is e to the minus a half, about point six one. Times eta, a half, gives about point three.

*Animation, slide S4-2 · Pause: how far does the neighbour go?*
- On "Sigma" (0.00 s) a chip `σ = 1` sets, and on "eta" (1.68 s) a chip `η = 0.5`. On "winner" (3.80 s) two neighbouring units on an index line, each with its own track to the point x. On "half" (4.40 s) the winner's track fills to `0.5`.
- On "unit" (7.28 s) the neighbour is outlined. On "fraction" (9.36 s) the question sets, centred under the tracks: *how far along its own track?*
- **During the countdown** (11.55 s to 15.54 s): the ring empties in the top-right corner, and nothing else moves.
- **The device: area as a product, the video's only one.** s1 (15.54 s): on "three" (16.02 s) the answer `≈ 0.30` sets in green. On "bell" (19.38 s) a unit square sets beside the tracks; on "six" (22.58 s) its height marks `e = 0.61`. On "Times" (23.78 s) its width marks `η = 0.5`, and the rectangle between them fills, labelled with its area, `0.30`.
- On "three" (26.74 s) the neighbour's track fills to `0.30`.

**S4.3: A chain on a ring**
- Sixteen units, joined in index order, learn points that lie on a ring (computed, one run). They start as a random tangle in the middle. After 150 updates the neighbourhood is still wide, the whole chain moves together, and it is already stretched out. After 1,000 it has opened into a loop. After 6,000 the units sit evenly around the ring, in order: neighbours in index are neighbours on the ring.
- The same units trained winner-only still cover the ring, but the order means nothing: joined by index, the chain jumps back and forth across the circle. Sharing the update is what puts the units in order.

*Voiceover (recorded, F16, 41.8 s; cue s1 28.40):*
> Watch sixteen units, joined in index order, learning points that lie on a ring. They start as a random tangle in the middle. After a hundred and fifty updates, the neighbourhood is still wide, so the whole chain moves together, and it's already stretched out. After a thousand, it has opened into a loop. After six thousand, the units sit evenly around the ring, and they're in order: neighbours in index are neighbours on the ring. {s1} Train the same units winner only, and they still cover the ring, but the order means nothing. Join them by index and the chain jumps back and forth across the circle. Sharing the update is what puts the units in order.

*Animation, slide S4-3 · A chain on a ring*
- On "ring" (4.88 s) the ring's points appear (300 of 600 shown, computed). On "tangle" (7.12 s) the 16 units appear, joined in index order: the tangle at 0 updates. A match clock at the bottom left reads *updates: 0*, with *σ: 4 → 0.3, one run* under it.
- The chain cuts to each computed state as the voice names it, and the clock jumps with it. On "hundred" (9.16 s) it shows 150, stretched out; on "thousand" (17.28 s) 1,000, an open loop; on "six" (20.48 s) 6,000, even around the ring.
- **The device: a relay baton, the video's only one.** On "order" (24.48 s) a gold baton runs along the chain from unit 1 to unit 16 in index order: one smooth lap around the ring, finished by "ring" (27.36 s).
- s1 (28.40 s): a second panel sets with the same 16 units trained winner-only (computed), as loose dots on the ring. On "Join" (34.24 s) the index-order line draws through them. On "jumps" (36.24 s) the baton runs the same relay and zig-zags back and forth across the circle.
- On "Sharing" (39.00 s) the two panels sit side by side, captioned *neighbours share the update: in order* and *winner only: out of order*.

**S4.4: A map of the square**
- In most uses the units sit on a two-dimensional grid, and the neighbourhood is measured on the grid. Here 64 units on an 8 × 8 grid learn points spread evenly over a square (computed, one run). They start crumpled in a ball at the center; the neighbourhood pulls the grid open, and by the end it is an even net over the square.
- Nearby inputs land on nearby units. The map is a picture of the data: a nonlinear way to lay out high-dimensional inputs on a two-dimensional sheet, with many units where the data is dense and none where there is nothing.
- A one-dimensional map does the same along a curve, and settles along the ridge where the data is densest.

*Voiceover (recorded, F17, 43.0 s; cue s1 21.44):*
> In most uses, the units sit on a two dimensional grid, and the neighbourhood is measured on the grid. Here, sixty four units on an eight by eight grid learn points spread evenly over a square. They start crumpled in a ball at the center. The neighbourhood pulls the grid open, and by the end it's an even net over the square. {s1} Now nearby inputs land on nearby units. That makes the map a picture of the data: a nonlinear way to lay out high dimensional inputs on a two dimensional sheet, with many units where the data is dense and none where there's nothing. A one dimensional map does the same along a curve, and settles along the ridge where the data is densest.

*Animation, slide S4-4 · A map of the square*
- On "grid" (3.04 s) a small 8 × 8 lattice of violet nodes, neighbours joined, sets at the left: *the units' own grid*. On "square" (11.84 s) a square frame sets at the centre, like a goal frame, with its uniform points (400 shown, computed).
- **The device: a net pulled open on its frame, the video's only one.** On "crumpled" (13.28 s) the lattice's nodes fly into the frame at their positions after 0 updates: a crumpled ball in the middle. On "pulls" (16.32 s) the net cuts to its state after 300 updates; on "open" (17.12 s) to 2,000; on "even" (19.28 s) to 8,000. A small clock follows: *updates: 0 · 300 · 2,000 · 8,000, one run*.
- **`checkerboard`, the video's only one.** On "net" (19.52 s) an 8 × 8 board, each cell 1/8 of the square on a side, lays itself faintly under the net for about 3 s: 64 equal squares for 64 units, an even share each. It fades by about 22.5 s.
- s1 (21.44 s): on "nearby" (22.00 s) two points close together are marked inside the square. On "units" (24.00 s) a line runs from each to its winning node, and the two nodes are next to each other on the net. On "sheet" (31.92 s) the net lifts out of the frame and lays flat as the tidy 8 × 8 grid at the left, the two lit nodes still side by side.
- On "curve" (39.36 s) S4-3's ring chain (a callback) appears small in the corner, captioned *a one-dimensional map settles along the densest curve*.

## S5. Outro (~0.6 min) *[§13.2, summary]*

**S5.1: One rule, three changes**
- That's competitive learning. One rule: the nearest center moves a little toward each point.
- Change how big the step is, and you trade stability against adaptability. Change who gets to exist, with a vigilance radius, and the number of clusters takes care of itself. Change who gets to move, with a neighbourhood, and the centers line up into a map.
- Each unit owns a patch of the input space, but all it says is "this point is mine". A smooth bell instead of a yes or no, with an output on top, lets the same patches fit a function.

*Voiceover (recorded, F18, 37.4 s; cue s1 23.12):*
> So that's competitive learning. One rule: the nearest center moves a little toward each point. Change how big the step is, and you trade stability against adaptability. Change who gets to exist, with a vigilance radius, and the number of clusters takes care of itself. Change who gets to move, with a neighbourhood, and the centers line up into a map. {s1} Each unit here owns a patch of the input space, but all it says is: this point is mine. Give each unit a smooth bell instead of a yes or no, put an output on top, and those same patches can be used to fit a function.

*Animation, slide S5-1 · One rule, three changes*
- **`emboss`, the video's only one.** On "rule" (2.72 s) the rule card `Δmᵢ = η bᵢ (x − mᵢ)` is pressed into a bronze trophy plaque, standing in relief for about 3 s before it settles flat in the metal. The plaque is the slide's device, the video's only trophy.
- Three amendments are engraved under the rule, one at a time, and each lights its symbol in the rule. On "step" (7.84 s) *how big the step: η shrinks · stable ⇄ adaptable* lights η. On "exist" (12.80 s) *who gets to exist: vigilance ρ* sets, with the league table's `13` beside it, small. On "move" (18.96 s) *who gets to move: neighbourhood e(l, i)* lights bᵢ, which turns to `e(l, i)` for a moment.
- s1 (23.12 s): S1-1's territories return (a callback). On "patch" (24.48 s) the plaque shrinks to a corner and the three washed patches fill the screen. On "mine" (28.40 s) a 1-D slice through them shows each unit's answer as a flat yes/no plateau, 1 inside its patch and 0 outside.
- On "bell" (30.72 s) a smooth bell draws over each patch beside its plateau (*illustration*), and the plateaus fade. On "output" (33.28 s) a single output node sets above, wired to the three bells. Nothing more is drawn, and no "next" is shown.

---

## Appendix A: Facts and corrections

1. **SOM neighbourhood function** (chapter outline correction 1). The source defines e(l, i) as the Gaussian density N(i, σ), with the factor 1/(√(2π)σ), but also says e(i, i) = 1. The two disagree: the density peaks at 1/√(2π) ≈ 0.399 at σ = 1. The video uses `e(l, i) = exp(−(l − i)²/(2σ²))`, which is 1 at the winner, as in the computed SOMs. S4-1 shows the 0.40 podium as the slip; the voice says "point four" and "forty percent".
2. **ART vigilance as an error cap** (chapter outline correction 2). With the per-instance error defined with a factor 1/2, a distance cap ρ is an error cap of ρ²/2, not ρ². S3-3 shows both bars, and the dashed ρ² bar is labelled as the cap on squared distance.
3. **Checked and correct:** the online k-means update Δmᵢ = η bᵢ (x − mᵢ) as the gradient step on Eᵗ; the Hebbian rewrite Δmᵢⱼ = η bᵢ xⱼ − η bᵢ mᵢⱼ; the SOM update Δmₗ = η e(l, i)(x − mₗ); ‖m − x‖² = ‖m‖² − 2mᵀx + ‖x‖².
4. **Recorded values that differ from the chapter outline.** The chapter outline's beat 7 says η = 0.02 and η₀ / (1 + t/10); the storyboard, the computed run and the recorded voice use **η = 0.005** ("point oh oh five") and **0.5 / (1 + t/10)**. The screen follows the recording and the computed data. η = 0.005 covers 46 % of the distance after 120 points ("about half").
5. **Computed numbers** (storyboard `DATA`, from `p1data.py`, fixed seeds): batch centers (−2.32, 1.33), (1.96, 1.74), (0.14, −1.98); online centers after three passes at η = 0.1, (−2.39, 1.19), (2.08, 1.89), (0.32, −1.83); errors 83 and 77; dead-unit wins 150, 150, 150, 0 of 450; ART units 3 (ρ = 2) and 13 (ρ = 1); e at 0–3 steps for σ = 1: 1.00, 0.61, 0.14, 0.01; normalised peak 0.399. Group sizes are 50, 50 and 50.
6. **Computed at build time, not yet in DATA:** the batch k-means iterations from the shared start (S1-1; Lloyd's algorithm is deterministic, from `M0` on `X`, and ends at `Mb`), and the territory borders for each set of centers (Voronoi cells). Both are computed in the video project from the stored data, never drawn by hand.
7. **Pause answers, checked.**
   - Pause 1: (2, 2) + 0.25 × (2, −2) = (2.5, 1.5).
   - Pause 2: 1.5 > 1 ⇒ a new unit.
   - Pause 3: exp(−0.5) = 0.6065; × 0.5 = 0.303 ≈ 0.30.
8. **Illustration numbers, checked.**
   - S1-2: centers (−1.6, 1.2), (1.4, 1.4), (0.2, −1.6), x = (1.0, −0.3), from the deck's sketch. The distances are 3.00, 1.75 and 1.53, so the third center wins; η = 0.4 moves it to (0.52, −1.08).
   - S1-6, the rounds: (0.6, 0.9, 0.4), each round aᵢ ← max(0, 1.2 aᵢ − 0.4 × the sum of the other two), gives (0.20, 0.68, 0), then (0, 0.74, 0), then (0, 0.88, 0).
   - S1-6, the dot products: x = (1, 0), m₁ = (0.9, 0.1), m₂ = (2, 1). The dot products are 0.9 and 2.0 and the distances 0.14 and 1.41; normalised to length 1, the dot products are 0.994 and 0.894.
   - S1-7: without the brake, 0.16 per win; with it, m ← m + 0.2(0.8 − m): 0.16, 0.288, 0.390, … → 0.8.
   - S3-3: ρ = 1 ⇒ cap 0.5; ρ² = 1.
9. **Drawn but not in the source,** labelled on screen:
   - the point tags (S0-1), the bracket (S0-2), the ghost copies and the E column (S1-1);
   - the result sheet and its distances (S1-2), the quartered arrow (S1-3), the lap counter and score line (S1-4);
   - the heats, the cooling and the drift (S1-5), the knockout rounds and the two-center example (S1-6), the flashing wire and the weight bar (S1-7);
   - the fix demos and the handicap (S2-1), the turnstile and founding rings (S3-1), the radius arm (S3-2), the crossbar chart (S3-3);
   - the beads and podium (S4-1), the area rectangle (S4-2), the match clock and baton (S4-3), the goal frame and the checkerboard (S4-4);
   - the plaque, the plateaus and the bells (S5-1).
10. **Data sources.** `part1/storyboard/frames.js` DATA block (generated by the scratch script `p1data.py`; the script itself is not kept in the repo). The chapter outline's "Corrections and precisions" list, items 1–2.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used, from `part1/tools/gen-narr.mjs` (`SPOKEN`: η ⇒ "eta", ρ ⇒ "rho", σ ⇒ "sigma"; the RBF and LVQ entries are unused here) and `part1/narration/main/F*.txt`. Nothing here is to be re-recorded. No audio tags were used.

| Written | Spoken | Where |
|---|---|---|
| η | "eta" | F04, F06, F07, F09, F14, F15 |
| ρ | "rho" | F11, F12, F13 |
| σ | "sigma" | F14, F15 |
| bᵢ, mᵢ | "b i", "m i" | F03, F04, F08 |
| Δmᵢ = η bᵢ (x − mᵢ) | "Delta m i equals eta, times b i, times x minus m i" | F04 |
| Δmᵢⱼ = η bᵢ xⱼ − η bᵢ mᵢⱼ | "Delta m i j equals eta b i x j, minus eta b i m i j" | F09 |
| Δmₗ = η e(l, i)(x − mₗ) | "Delta m l equals eta, times e of l and i, times x minus m l" | F14 |
| ρ²/2 | "rho squared over two" | F13 |
| e^(−1/2) | "e to the minus a half" | F15 |
| 0.6, 0.005, 1/10, 1/4, 1/2 | "point six", "point oh oh five", "one tenth", "a quarter", "a half" | F07, F06, F05, F15 |
| 0.61, 0.14, 0.40, 40 % | "point six one", "point one four", "point four", "forty percent" | F14, F15 |
| 150, 450, 83, 77 | "a hundred and fifty", "four hundred and fifty", "eighty-three", "seventy-seven" | F06, F10 |
| 8 × 8, 64 | "eight by eight", "sixty four" | F17 |
| (2, 2), (4, 0) | "two, two", "four, zero" | F05 |
| SOM | "self organizing map" (never the letters) | F14 |
| ART | "adaptive resonance theory" (never the letters) | F11 |
| k-means, Hebbian, Euclidean | as written | F02, F09, F08 |
| winner-take-all | "winner take all" (the title is "Winner Takes All") | F08, F02 |

## Appendix C: Build plan

A Remotion project in `products/patch-by-patch/part1/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** From `products/verified-rust/kit/remotion/`: `package.json`, `package-lock.json`, `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`), `public/sfx`, and `src/` except `scenes/` (kit, chrome with the countdown ring, `fx.tsx`, `lib.tsx`, `Board.tsx`, `Main.tsx`, `Root.tsx`, `timeline.mjs`). `new-video.mjs` is hard-wired to `verified-rust/partN`, so either run an adapted copy pointed at this part or copy by hand. Leave out `verus.tsx` (Verus code panels).
2. **Palette.** Swap the kit's palette (`src/kit.tsx`) to this series': ground #16181d, ink #ebe7e0, dim #8b919c, gold #ffbf5e (centers, ring), blue #6aa9ff, violet #b39dff, cyan #5fd3e0 (the three groups), green #5fd99a (winner, rule), rose #ff6b6b (dead unit, corrections), slate #9aa3b5, hairline #343a46. Add a subscript text helper (no printed `_`).
3. **Motifs.** Write a `motifs.tsx` for the five recurring elements: the pitch (plane plus the 150 points), the numbered gold center, the rule card, the league table, and the countdown ring (from the kit's chrome).
4. **Audio.** Copy `part1/deck/audio/F01.mp3 … F18.mp3` unchanged into `video/public/audio/`.
5. **Timing.** Build `video/src/timing.json` from the 18 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words`. **No TTS is run.**
   - Scene ids are `F01 … F18`. Each scene lasts its audio duration plus a 0.3 s tail, with about 0.6 s between one voice ending and the next starting (no end holds).
   - Animation steps are keyed by cue name (`s1`) or by a recorded time key such as `'9.68s'` (the word and time quoted in this outline). An `at('store')` helper finds a word's start within a scene.
6. **Data.** Copy the storyboard's DATA block into `video/src/data.json`. Compute in the project, from it:
   - the batch k-means iterations from `M0` and the Voronoi borders (S1-1, S5-1);
   - the e(l, i) heights (S4-1);
   - the ART founding order: one pass, the same order as the stored data (S3-1). Check that the result matches `artBig` and `artSmall`, 3 and 13 units.
7. **Pauses.** F05, F12 and F15 each have one 4.0 s gap (at 9.95, 11.73 and 11.55 s). The countdown ring runs exactly over the gap, and every other element in those scenes is frozen for its duration. Nothing else is drawn in the top-right corner while the ring is up.
8. **Heavy effects** (`@remotion/effects/<name>`, applied to our DOM/SVG through `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`): `rain-fall` (S0-1), `color-correction` (S1-5), `speckle` (S2-1), `checkerboard` (S4-4), `emboss` (S5-1). **Parameters are unchecked.** A glance at the `.d.ts` files found:
   - `rain-fall`: `time`, `size`, `sceneDepth`, `speed`, `drops` (default 100,000; use far fewer, so each drop reads as one point) and `appearance` (`'refracting'` or `'soft-solid'`);
   - `color-correction`: `temperature`, `saturation`, `exposure`, `contrast`, `tint`, among others;
   - `speckle`: `density`, `size`, `randomness`; it cuts alpha holes, so apply it to disc 4's layer only;
   - `checkerboard`: `colors`, `cellSize`, `gap`, `angle`, `offsetX`. `cellSize` must equal 1/8 of the square's on-screen side, with the offset aligned to the frame;
   - `emboss`: `amount`, `size`, `lineWidth`, `depth`, `angle`.

   Each effect runs for a few seconds only.

   **As built (2026-12-09, storyboard in `storyboard/remotion/`):**
   - `rain-fall` (F01): 220 soft-solid drops over the pitch from s1 for about 2.7 s; the landing points are drawn in SVG in the stored order (the drops themselves cannot leave points).
   - `color-correction` (F07): temperature to −0.85, saturation to 0.25 over 3 s from "shrunk"; it stays on, fully cooled, while the drift and the gap play, and is switched off at "dilemma" (39.6 s), where the panel dims behind a plain CSS desaturation. About 9 s in all.
   - `speckle` (F10): on disc 4's layer only, density 0.08 → 0.92 over 2 s from "dead"; the fill fades with it, and afterwards the unit is drawn as a dashed rose outline.
   - `checkerboard` (F17): cell size 80 px = 1/8 of the 640 px frame, aligned to it, at 20 % opacity, from "net" for 3 s.
   - `emboss` (F18): the effect is a repeated raised-dash relief, not a relief of the source, so it is applied to the rule's lettering only (size 14, line width 4), its amount rising and falling over 3 s from "rule": the letters stand in relief, then settle flat in the bronze.
   - Data (`video/tools/mkdata.cjs` → `src/data.json`): the online run, Mk, Mb, errors 83/77 and the dead unit's 150/150/150/0 all re-check against DATA. Batch k-means from M0 reaches Mb in one assign/average round; the second round changes nothing, which is what S1-1 shows. The ART founding order is recomputed in the project (ρ = 2 founds at points 0, 1, 5; ρ = 1 founds 13 units); the ρ = 1 end positions differ slightly from the stored `artSmall` (founding order and rounding), the count matches. η = 0.005 covers 46 % of the distance to the group mean (checked). S4-4's two nearby points are (0.44, 0.50) and (0.51, 0.51); their winners are grid neighbours (checked).
   - Small additions on screen, all from the voice: captions *lateral inhibition* / *⇒ winner take all* (F08), *the first term: Hebbian learning* / *the second term: the brake* (F09), *four standard fixes* (F10). In S1-1 the E column fades when the territories arrive, to keep the right column clear.
   - S3-1 (F11), after review: both vigilance panels are zoomed out to 63 px per unit over x −4.7…4.4, y −4.45…4.2. Every ring keeps its true radius, ρ = 2 or ρ = 1, and stays fully inside the plot at every moment of both runs; over the two runs the rings reach x −4.39…4.11 and y −4.16…3.89. The panel titles now sit above the panels, so no ring can cross them. The units table is aligned with the panel tops.
   - S1-6 (F08), after review: from s1 until "The" (28.4 s), the network stays on screen dimmed to 30 %, and a caption *two caveats* sets on the right. The knockout table and the network's labels still fade at s1. On "largest" (28.6 s) the plane replaces the network, and *caveat 1* now sets on "largest" too, not at s1. This removes the near-empty 1.5 s.
9. **Stills, review, render.**
   - Stills at every cue and every quoted word (`tools/stills.mjs`), checked against this outline.
   - A review pass for the restraint rules: one moving idea at a time, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, every illustration labelled.
   - Render to `video/out/winner-takes-all.mp4` (1920×1080), with chapters from `tools/meta.mjs`. Expected length about 11:06.
10. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Winner Takes All*, the old deck's title, kept: the recorded voice says it in F02.
- **Recorded lines that lean against the rules,** left as recorded (the voice is fixed):
  - **F18 (S5.1):** "Give each unit a smooth bell instead of a yes or no, put an output on top, and those same patches can be used to fit a function." This looks past the video, though it names no other video. The screen draws only what the sentence says (plateaus, bells, one output node) and drops the old deck's banner *next, put a bell on each patch*.
  - **F13 (S3.3):** "It's sometimes stated as rho squared." An unnamed nod at the source's slip. It names nothing, so it is harmless; the screen labels the ρ² bar by what it caps, not by who said it.
  - **F06 (S1.4):** "Each gold trail is one center's path." Trails were an earlier video's signature device. They are kept because the voice names them, but the slide's own device is the lap counter.
  - **F08 (S1.6):** "winner take all" against the title's "Winner Takes All". Both are standard forms; left.
- **On screen versus the old reveal.js deck:**
  - The old four-snapshot panels (F16, F17) become one panel that cuts to each computed state on the word that names it, with a clock. This avoids the snapshot panels of an earlier video and keeps one moving idea at a time. The states are not interpolated: only computed positions are shown.
  - Several pictures are new: the rain stream, the bracket, the territories and the batch iterations, the result sheet, the quartered arrow, the heats and the cooling, the knockout rounds, the flashing wire and the weight bar, the speckled dead unit and the fix demos, the founding rings, the radius arm, the crossbar, the podium, the area rectangle, the relay baton, the goal frame and the checkerboard, and the plaque.
  - Old headings such as "Your turn" become the question line under each pause sketch, so the top-right corner stays clear for the ring.
  - The η = 0.005 run (Appendix A.4) is labelled exactly as recorded.
- **Violet twice.** Violet is one of the three groups and also the SOM net. The two never share a screen, so the deck's choice is kept.
- **The rain.** `rain-fall` has been used for weather and for new assumptions in other videos. Here it means the data stream itself, and each drop becomes a point. If the effect's drops cannot be made to land as points, keep the effect for the falling motion and draw the landing points in DOM.
- **The dead unit's "first win"** in S2-1's conscience demo, and the handicap, are an illustration, not a run; they are labelled.

## Appendix E: Coverage

| Frame | Slide | Old beat (chapter outline, Part 1) | Book section | PDF pages |
|---|---|---|---|---|
| F01 | S0.1 | 1.1 Cold open | 13.1–13.2 | 471–473 |
| F02 | S0.2 | 1.2 Title and road map | 13.2 | 472 |
| F03 | S1.1 | 1.3 The reconstruction error | 13.2.1 | 473 |
| F04 | S1.2 | 1.4 One point at a time | 13.2.1 | 473–474 |
| F05 | S1.3 | 1.5 Pause 1 | 13.2.1 | 474 |
| F06 | S1.4 | 1.6 A run | 13.2.1 | 474 |
| F07 | S1.5 | 1.7 The η dilemma | 13.2.1 | 474 |
| F08 | S1.6 | 1.8 As a network | 13.2.1 | 475–476 |
| F09 | S1.7 | 1.9 Hebb | 13.2.1 | 476–477 |
| F10 | S2.1 | 1.10 Dead units | 13.2.1 | 477–479 |
| F11 | S3.1 | 1.11 ART | 13.2.2 | 479–480 |
| F12 | S3.2 | 1.12 Pause 2 | 13.2.2 | 479–480 |
| F13 | S3.3 | 1.13 What ρ means | 13.2.2 | 480 |
| F14 | S4.1 | 1.14 SOM | 13.2.3 | 480–482 |
| F15 | S4.2 | 1.15 Pause 3 | 13.2.3 | 481 |
| F16 | S4.3 | 1.16 A chain on a ring | 13.2.3 | 481–482 |
| F17 | S4.4 | 1.17 A 2-D map | 13.2.3 | 482–483 |
| F18 | S5.1 | 1.18 Outro | 13.2 | — |

Not used, as in the old outline: the source's references and exercises, the leader-clustering name (the voice says "add units one at a time"), the principal-curve name (the voice says "the ridge where the data is densest"), and the source's figures as drawn.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the pitch, the gold competitors, the rule card, the league table, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | rain whose drops land as the data stream; centers take the field | `rain-fall` |
| S0-2 | a four-round tournament bracket as road map | — |
| S1-1 | home territories washed in team colours; ghost copies collapse onto centers; assign ⇄ average | — |
| S1-2 | a heat's result sheet: distance, b, Δm; the winner glides η of the way | — |
| S1-3 | the difference arrow cut into quarters | — |
| S1-4 | a lap counter over the gold trails; a score line 83 · 77 | — |
| S1-5 | three heats; the third cools until its center can't follow a drift | `color-correction` |
| S1-6 | knockout rounds of activation bars; two centers of different length flip the pick | — |
| S1-7 | a wire that thickens on paired flashes; a weight bar with and without the brake | — |
| S2-1 | the league table's 0 of 450; a dead unit eaten away; four fix demos | `speckle` |
| S3-1 | a two-way turnstile; founding rings expanding to radius ρ | — |
| S3-2 | a radius arm that falls short of the nearest center | — |
| S3-3 | a high-jump crossbar set at ρ²/2 from the error curve | — |
| S4-1 | beads on a string; a podium shaped by the bell, sinking to 0.40 | — |
| S4-2 | a rectangle whose area is η × e | — |
| S4-3 | a relay baton run in index order: a lap versus a zig-zag | — |
| S4-4 | a net pulled open on a goal frame; 64 equal squares | `checkerboard` |
| S5-1 | the rule pressed into a trophy plaque with three engraved amendments; plateaus become bells | `emboss` |
