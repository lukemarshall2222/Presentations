# Closing the Loop
### What it costs to move an arm, how feedback and PID correct it, and how a robot's loops are organised
*An explainer for the dynamics end of "Kinematics and Dynamics" and the whole of "Control Systems in Robotics" in N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024), `material/emb-sys-robots.pdf`, book pp. 75–83 and 85–100 (PDF pp. 81–89 and 90–105; Appendix D on the page numbers). The source never writes PID out and its LQR paragraph is garbled; the voice supplies both, and the PID curves are simulated (Appendix A).*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "video 5 of 6", no "From Chip to Grip", no "as we saw". The screen never says "the book", "the chapter", "the authors", a chapter or section number, a figure or a page; page tags like *[pp. 90–91]* are production notes only. One recorded line leans outside the video ("Like kinematics", F06); it is left as recorded and listed in Appendix D.
- **No people beyond the voice's.** The recorded voice names Shakey (a robot), SRI and Rodney Brooks. Brooks is spoken only: the screen shows *1986* and *subsumption*, never his name or a likeness. Shakey is a flat generic robot icon. The toast watcher of F01 ("someone standing by") is an eye glyph and a lever, never a figure; the helmsman of this video's metaphor is only ever a wheel, a rudder and a compass.
- **Forward references are dropped** on screen. The deck's closing pointer to prosthetic hands is not shown; F22's muscle-signal line is drawn as a plain example, not as a promise.
- **Numbers are the old outline's checked values,** never the source's slips: m g l = 2.94 N·m for 1 kg at 0.3 m; the PID curves are the storyboard's simulation of that joint (P alone droops to 76°), kept exactly; correct example pairs for the classifications; Shakey at SRI. Anything drawn that is not from the source is labelled: *illustration* (the boat, the toasters, the rover lanes, the spring, capstan and damper, the sorting flap, the compass card), *for example* (the fuzzy membership numbers, the triangulation numbers, the load values), *sketch* (the servo sag, the muscle trace, the membrane bend), *typical rating* (the hobby servo's torque).
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (28.32 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "droops." (23.60 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.2 s lead, 0.45 s tail, no end holds). This video has no pause beats.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a torque has to pay for, where energy goes in a swing, what the error does in the loop, why P droops and I doesn't, what a damper does with speed, what a planner misses while it thinks, where a higher reflex cuts in. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S1-2 fits its result onto S1-1's equation; S2-2's open-loop rover carries S0-1's timer dial; S3-4 lays the loop ring over the servo; S4-1 starts from S3-3's gain chips; S5-2 strikes S5-1's tracing; S7-1 returns to S0-2's compass card; S7-2 redraws S3-3's PID curve as a wake).
  - The metaphor world of this video is **a helmsman steering a boat**: the loop is a helm (course to steer, heading error, wheel, rudder, true heading, compass), disturbances are wind and current, the integral is a capstan winding in, LQR's trade-off is a wake against a rudder trace, predictive control is a horizon of tracks ahead of the bow, the three-layer mind is the hand on the wheel, the watch's orders and the chart. Plain diagram motion (equations, plots, a link swinging, a neuron) needs no metaphor. Nothing is borrowed from the other worlds of this series' videos (a household, the human body, a city from above, surveying, a competition pit), and nothing repeats a harbour device of earlier videos (harbour mouth, breakwater, buoys, moorings).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets or stamp; no split-flap board, odometer, typewriter, count-up as a main device, x-ray, exploded view, hinged lid, mixing desk or sliders; no countdown ring (this video has no pauses).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `color-correction` (`colorCorrection`, S0-1): a toast slice corrected towards a golden swatch while it is watched: feedback on a colour;
    - `white-noise` (`whiteNoise`, S2-1): the sensor's estimate `y` seen through noise: a measurement never quite exact;
    - `snow-fall` (`snowFall`, S4-3): snow blown in gusts across the drone: random disturbance, the stochastic case;
    - `linear-gradient-tint` (`linearGradientTint`, S5-3): the three-layer stack washed from cool (slow, top) to warm (fast, bottom): thinking speed as a gradient;
    - `radial-progressive-blur` (`radialProgressiveBlur`, S6-2): the hard edge of "near" round a robot softening with distance: degrees of truth;
    - `brightness` (`brightness`, S6-3): a neuron's output lamp brightening along its activation curve.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** 1/2, never ½; ⇒, never ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 14:38.6 of recorded speech (878.64 s over 24 frames), about **14:54** with ~0.65 s per scene for lead, tail and gaps (14:56 with the 2 s end hold on the last scene). 8 sections, 24 slides. |
| **Assumed audience** | A technically curious viewer, a first- or second-year engineering or CS student or a maker, who has seen a derivative and an integral but has never tuned a controller. Each symbol is said in words when it first appears. |
| **Thesis** | Moving costs torque, and even holding still has a price (m g l). A robot meets that price with feedback: measure where it is, compare with where it should be, correct. PID does it with three terms, the present error, its past total and how fast it is changing, and each term fixes what the one before left behind. Bigger robots tune gains systematically (LQR), look ahead (predictive) or relearn (adaptive), and organise many loops into layers: fast reflexes at the bottom, slow plans at the top. |
| **One-line answer** | Measure, compare, correct, and again: the loop turns where I am and where I want to be into what to do next. |

**Terminology (all are already in the recorded voiceover; each is set on screen once, when it first appears):**
- **Torque** τ, in newton-metres (N·m). **Inertia** (M), **Coriolis and centripetal terms** (C), **gravity term** (G).
- **Forward dynamics** (torques ⇒ motion: simulation), **inverse dynamics** (wanted motion ⇒ torques: control, sizing motors).
- **Lagrangian** L = T − U (energy of motion minus energy of height); **Newton–Euler** (forces and torques link by link).
- **Reference** r, **error** e = r − y, **command** (control signal) u, **true state** x, **estimate** y, **disturbances**.
- **Open loop**, **closed loop**, **feedback**.
- **Proportional, integral, derivative** (P, I, D); **gain**; **droop** (a steady error left over); **overshoot**; **ringing**.
- **Linear quadratic regulator** (LQR), **model predictive control**, **adaptive control**.
- The pairs: linear / non-linear, time-invariant / time-varying, continuous / discrete, single-input single-output / many in and many out, deterministic / stochastic.
- **Sense, plan, act**; **subsumption architecture**; **hybrid architecture** (controller, sequencer, planner).
- **Tactile**, **slip** and **force** sensors; **triangulation**.
- **Fuzzy logic** (degree of truth, membership); **artificial neuron** (weights, threshold, activation function).

### Notation on screen
- **Equations in JetBrains Mono** (ligatures off), each term coloured by role when it is named: `τ = m l² θ̈ + m g l sin θ`; `T = 1/2 m l² θ̇²`, `U = −m g l cos θ`, `L = T − U`; `d/dt (∂L/∂θ̇) − ∂L/∂θ = τ`; `M(q) q̈ + C(q, q̇) q̇ + G(q) = τ`; `q̈ = M⁻¹ (τ − C q̇ − G)`; `u = Kp · e + Ki ∫ e dt + Kd de/dt`; `u = −K x`; `J = ∫ (xᵀ Q x + uᵀ R u) dt`; `d = b tan θ`; `Σ wᵢ xᵢ`.
- **θ is measured from hanging straight down,** so straight out is 90°. Dots are time derivatives (θ̇ speed, θ̈ acceleration). `q` is the column of joint angles.
- **Units** with a thin space: `2.94 N·m`, `1 kg`, `0.3 m`, `90°`, `1.1 m`.
- **Plots:** angle (°) against time (s), 0–2 s, with the 90° target as a green dashed line; captions say which simulation each curve is.
- **Never more than ~3 lines of prose** beside a diagram. Lists build one item at a time.

### Spoken forms
The voice says the symbols in words: "m g l", "m l squared theta double-dot", "a half m l squared", "minus m g l cos theta", "tau", "the reference, r", "the error, e", "a command, u", "its true state, x", "an estimate, y", "weighted by Q", "weighted by R", "LQR", "PID", "nine point eight one" written 9.81, "two point nine four newton-metres", "b times the tangent of that angle", "the late 1960s", "1986". Appendix B records them; none needs re-recording.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, ink #ebe7e0, dim #8b919c, rules #2c313b; Figtree for words, JetBrains Mono for equations.
- **Roles have colours, everywhere** (the series' code, from the old outline's § 10):
  - **blue #6aa9ff:** the controller and the electronics (controller box, gains, driver board, planner, the helm's wheel);
  - **amber #ffbf5e:** sensing (sensors, measurements, encoder ticks, the compass, tactile pads, the membership curve, neuron inputs);
  - **lilac #b39dff:** actuation and the body (links, motors, torques, the rover, the boat's hull and rudder);
  - **teal #5fd3e0:** geometry and motion (angle curves, energy of height, the world-model tracing, the triangulation triangle);
  - **red #ff6b6b:** error, disturbance, failure (e, droop, wind and current, the moved box);
  - **green #5fd99a:** the reference or target, the checked answer, the takeaway (the 90° line, the course line, 2.94 N·m, the PID curve);
  - **grey #c9ced6:** the everyday and the natural (toasters, toast, the eye glyph, the hand, gravity arrows); slate #9aa3b5 for neutral machinery.
- **The sea is a panel, not a backdrop:** the boat sits on a dark blue-grey water card #1b2330, seen from straight above, flat: a hull, a rudder at the stern, a heading line from the bow, a green course line. No figures, no faces, no waves animating in silence.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The loop ring.** The feedback loop drawn as a ring: `r` into a summing circle with a minus, `e`, a blue controller box, `u`, a lilac robot box, `x`, an amber sensor box, `y` back to the minus. Built letter by letter in S2-1; laid over the servo in S3-4; small in S5-3 and S7-1.
2. **The test joint.** One lilac link on a pivot, a 1 kg weight at 0.3 m, hanging straight down at rest, with a dashed green line at 90° when it has a target. S1-1, S1-2, S3-1 to S3-3, S7-1.
3. **The response plot.** Angle against time, 0–2 s, the green 90° line, curves from the simulation in their colours (P amber, P with high gain red, PI blue, PID green). S3-1 to S3-3, S7-1, and redrawn as a wake in S7-2.
4. **The boat.** The helm seen from above on its water card: hull and rudder lilac, wheel glyph blue, compass amber, course line green, wind and current arrows red. S2-1 (the loop on a helm), S4-1 (wake against rudder), S4-2 (a horizon of tracks), S7-2 (the closing wake). Each time it carries a different idea.

### Running examples
- **The test joint** (S1, S3): m = 1 kg at l = 0.3 m, so m l² = 0.09 kg·m² and m g l = 2.94 N·m; viscous friction 1.0 N·m·s/rad in the simulation.
- **The PID simulation** (the storyboard's, `storyboard/frames.js`; target 90° from hanging, 2 s shown):

  | Controller | Gains (Kp, Ki, Kd) | Peak | Settles at |
  |---|---|---|---|
  | P | 12, 0, 0 | about 92° | about 76° (droop) |
  | P, gain turned up | 60, 0, 0 | about 132° | about 87°, after ringing |
  | PI | 12, 30, 0 | about 116° | 90° |
  | PID | 12, 30, 0.8 | about 104° | 90° |
- **The two-link arm** (S1-3 to S1-5, S1-4's film strip): a lilac shoulder and elbow, no numbers.
- **The rover** (S2-2): drive 1 m, a rug halfway; open loop stops at about 0.8 m (*illustration*).
- **The wall** (S6-2): "near" falls from 1 at 0.5 m to 0 at 2 m; at 1.1 m it is 0.6 (*for example*).

---

## S0. Cold open (~1.0 min) *[the video's own example; open and closed loop, pp. 86, 88–89]*

**S0.1: Two ways to make toast**
- Two toasters. The first runs a timer: two minutes, whatever the bread; thin bread is fine, a thick slice comes out pale.
- The second is watched: someone stands by and pops it up when it's golden, whatever the bread.
- Only the second measures the result and uses it to decide what to do. That idea, feedback, is how robots move precisely.
- Before it comes the question of how hard a robot has to push at all.

*Voiceover (recorded, F01, 33.92 s; cues s1 2.08 · s2 11.92 · s3 18.96):*
> Two ways to make toast. {s1} The first uses a timer: two minutes, no matter what. Put in thin bread and it's fine. Put in a thick slice and it comes out pale. {s2} The second has someone standing by, watching the colour, and popping it up when it's golden, whatever the bread. {s3} The difference is that the second one measures the result, and uses that to decide what to do. That idea, called feedback, is how robots move precisely. And before it, there's the question of how hard a robot has to push at all.

*Animation, slide S0-1 · Two ways to make toast*
- On "toast." (1.28 s) two plain grey toasters set in, left and right (*illustration*).
- s1 (2.08 s): on "timer:" (3.44 s) a dial on the left toaster sets to *2:00* and its hand sweeps one turn by "what." (5.60 s). On "thin" (6.80 s) a thin slice pops up golden; on "thick" (9.12 s) a thick slice goes in, the dial sweeps again, and on "pale." (10.72 s) it pops up pale, with a red tag *thick bread: still pale*.
- **The device: a slice corrected towards a colour swatch. `colorCorrection`, the video's only one.** s2 (11.92 s): a thick slice goes into the right toaster; a golden swatch chip with a green border, *target*, hangs beside it, and a grey eye glyph sits between the two. On "watching" (14.40 s) the effect starts on the slice alone: its correction is driven from pale grey towards the swatch's gold, and a thin red bar between slice and swatch (the difference) shrinks with it. On "golden," (16.72 s) the bar reaches zero, the effect hands over to the slice's own golden fill, and the lever snaps up.
- s3 (18.96 s): on "measures" (20.88 s) a dashed amber arrow draws from the slice to the eye; on "decide" (23.28 s) a blue arrow from the eye to the lever, closing a small loop. On "feedback," (26.40 s) the word *feedback* sets in green inside that loop, and the left toaster dims under *open loop: no measuring*.
- On "push" (33.08 s) a lilac curved torque arrow sweeps in at the bottom right and holds, the hand-off to the next slide.

**S0.2: Title and road map**
- The title, *Closing the Loop*, and the subtitle *How a robot pays for motion, and how feedback keeps it on course*.
- Four stops: what it takes to move an arm (forces and torques); feedback and PID; how to organise a robot's whole mind, from one loop to many; the senses a robot hand needs, and two ideas for smarter control.

*Voiceover (recorded, F02, 23.36 s; cues s1 1.36 · s2 6.24 · s3 12.48 · s4 17.68):*
> Here's the plan. {s1} First, what it takes to move an arm: the forces and torques. {s2} Then feedback, and the controller that runs most of the world's machines, called PID. {s3} Then, how to organise a robot's whole mind, from one loop to many. {s4} And finally, the senses a robot hand needs, and two ideas for smarter control.

*Animation, slide S0-2 · Title and road map*
- On "plan." (0.40 s) a compass card (*illustration*) sets in centred, the title across its middle and the subtitle under it.
- **The device: a compass needle swinging to each stop.** s1 (1.36 s): the title lifts above the card; on "move" (2.96 s) the needle swings to north, where *what it takes to move* sets in lilac, and on "torques." (5.12 s) a small torque arc beside it.
- s2 (6.24 s): on "feedback," (6.88 s) the needle swings east, *feedback, and PID* in blue; on "PID." (11.12 s) the letters P · I · D set under it.
- s3 (12.48 s): on "organise" (13.52 s) the needle swings south, *how to organise a robot's mind*; on "many." (16.80 s) a small loop icon there becomes three.
- s4 (17.68 s): on "senses" (18.88 s) the needle swings west, *senses and smarter control* in amber; on "control." (22.56 s) it swings back to north and holds.

---

## S1. What it takes to move (~3.2 min) *[pp. 75–83]*

**S1.1: One link: the pendulum**
- One link driven by a motor at the pivot: `τ = m l² θ̈ + m g l sin θ`, with θ measured from hanging straight down. One part speeds the link up; the other fights gravity.
- Hold it still, straight out: no acceleration, and sin 90° = 1, so `τ = m g l`.
- For 1 kg at 0.3 m: `1 × 9.81 × 0.3 ≈ 2.94 N·m`.
- That is more than a small hobby servo can hold (about 1 N·m at most, *typical rating*): just keeping an arm still takes real torque.

*Voiceover (recorded, F03, 46.40 s; cues s1 21.12 · s2 28.32 · s3 40.56):*
> Start with one link: a weight on a stick, driven by a motor at the pivot. The torque the motor needs has two parts. One part speeds the link up: mass times length squared times the angular acceleration. The other part fights gravity: m g l times the sine of the angle from hanging straight down. {s1} Say you just want to hold it still, sticking straight out. No acceleration, and the sine of 90 degrees is one. {s2} So the torque is m g l. For one kilogram at 30 centimetres, that's one times 9.81 times 0.3: about 2.94 newton-metres. {s3} That's more than a small hobby servo can hold. Just keeping an arm still takes real torque.

*Animation, slide S1-1 · One link: the pendulum*
- On "link:" (0.96 s) the test joint (recurring 2) sets in hanging; on "motor" (3.76 s) a lilac motor disc at the pivot.
- On "speeds" (9.04 s) the link swings up a little, an acceleration arc at the pivot, and `m l² θ̈` writes in at the right; on "gravity:" (15.68 s) a grey `m g` arrow drops from the weight and `+ m g l sin θ` joins it, with θ drawn from the hanging line on "angle" (18.72 s).
- s1 (21.12 s): on "straight" (23.36 s) the link rises to horizontal and stops; on "acceleration," (24.64 s) the first term fades to `0`; on "one." (27.52 s) `sin 90° = 1` sets under the second.
- s2 (28.32 s): `τ = m g l` on "torque" (28.64 s); the numbers drop in as said, `1` on "one" (33.84 s), `9.81` on "9.81" (34.64 s), `0.3` on "0.3:" (36.24 s), and `≈ 2.94 N·m` in green on "2.94" (38.08 s).
- **The device: a motor too weak to hold the link.** s3 (40.56 s): on "hobby" (41.68 s) the pivot motor shrinks to a small servo labelled *about 1 N·m at most (typical rating)*; on "hold." (42.72 s) the link sags from horizontal and settles about 20° from hanging, where `m g l sin θ` falls to 1 N·m (*sketch*); on "real" (45.36 s) the green 2.94 pulses once.

**S1.2: From energy, in one line**
- Energy of motion: `T = 1/2 m l² θ̇²`. Energy of height, measured from the pivot: `U = −m g l cos θ`.
- Their difference is the Lagrangian, `L = T − U`. One rule: `d/dt (∂L/∂θ̇) − ∂L/∂θ = τ`.
- The two derivatives give `m l² θ̈ + m g l sin θ = τ`: exactly the torque equation. The same bookkeeping works for a whole arm.

*Voiceover (recorded, F04, 40.96 s; cues s1 4.72 · s2 16.56 · s3 20.64 · s4 29.60):*
> Where does that equation come from? One neat route goes through energy. {s1} The link's energy of motion is a half m l squared times its angular speed squared. Its energy of height, measured from the pivot, is minus m g l cos theta. {s2} Take the first minus the second: that's called the Lagrangian. {s3} There's one rule to apply to it: the rate of change of its slope with respect to speed, minus its slope with respect to angle, equals the torque. {s4} Do the two derivatives, and out comes exactly the torque equation: m l squared theta double-dot, plus m g l sin theta. The same bookkeeping works for a whole arm.

*Animation, slide S1-2 · From energy, in one line*
- On "energy." (3.68 s) the test joint (recurring 2) sets in swinging freely, no motor, with two bars beside it: lilac *motion* and teal *height*, and a zero line through them.
- **The device: two energy bars trading level as the link swings.** s1 (4.72 s): on "motion" (5.76 s) the motion bar rises and falls with the swing, full at the bottom, empty at each end, and `T = 1/2 m l² θ̇²` sets over it; on "height," (11.44 s) the height bar, hanging below the zero line (the pivot), moves the other way, and `U = −m g l cos θ` sets on "minus" (13.60 s). A dashed line marks their sum, which never moves.
- s2 (16.56 s): the swing stops; on "minus" (17.28 s) the height bar flips up across the zero line and stacks on the motion bar; `L = T − U` on "Lagrangian." (19.32 s).
- s3 (20.64 s): the rule fades in piece by piece, `d/dt (∂L/∂θ̇)` on "speed," (24.96 s), `− ∂L/∂θ` on "angle," (27.28 s), `= τ` on "torque." (28.56 s).
- s4 (29.6 s): on "derivatives," (30.08 s) the two pieces work out in place to `m l² θ̈` and `+ m g l sin θ`; on "exactly" (31.60 s) the result slides onto a faint copy of S1-1's equation (callback) and fits it, green; on "whole" (40.00 s) a second link joins the first.

**S1.3: The whole arm**
- For a whole arm: `M(q) q̈ + C(q, q̇) q̇ + G(q) = τ`, the same ingredients.
- M, the inertia, is not fixed: a stretched-out arm is much harder to swing at the shoulder than a folded one.
- C collects the Coriolis and centripetal terms, forces that appear because things are already moving: swing the elbow fast and it yanks the upper arm sideways. Even a simple two-joint arm has them.
- G is gravity on every link; τ is the column of motor torques that pays for all three at once.

*Voiceover (recorded, F05, 35.36 s; cues s1 5.52 · s2 13.28 · s3 27.52 · s4 30.88):*
> For a whole arm, the equation looks like this, and it has the same ingredients. {s1} M is the inertia. It's not fixed: a stretched-out arm is much harder to swing at the shoulder than a folded one. {s2} C collects the forces that appear because things are already moving. Swing the elbow fast and it yanks the upper arm sideways. These are called the Coriolis and centripetal terms, and even a simple two-joint arm has them. {s3} G is gravity, pulling on every link. {s4} And tau is the column of motor torques that have to pay for all three at once.

*Animation, slide S1-3 · The whole arm*
- On "equation" (1.60 s) the equation sets across the top; a lilac two-link arm stands under it on "ingredients." (4.44 s).
- **The device: a flywheel at the shoulder that swells and shrinks with reach.** s1 (5.52 s): on "inertia." (6.32 s) `M(q)` underlines lilac and a translucent disc appears at the shoulder, its radius standing for the inertia felt there (*illustration*); on "stretched-out" (8.64 s) the arm straightens and the disc swells; on "folded" (11.76 s) the arm folds and the disc shrinks to a third.
- s2 (13.28 s): `C(q, q̇) q̇` underlines amber; on "elbow" (17.84 s) the forearm whips round, and on "yanks" (19.12 s) the upper arm is dragged sideways a few degrees, a red reaction arrow at the shoulder; *Coriolis and centripetal* sets on "Coriolis" (22.08 s).
- s3 (27.52 s): `G(q)` underlines grey; on "pulling" (29.16 s) a grey weight arrow hangs from the middle of each link.
- s4 (30.88 s): on "tau" (31.28 s) `τ` underlines green and a two-row column `[τ₁, τ₂]` sets at the right; on "three" (34.24 s) each row fills as a bar of three stacked segments in the three terms' colours.

**S1.4: Two directions**
- Forward dynamics: given the motor torques, how will the arm move? Solve for the acceleration, `q̈ = M⁻¹ (τ − C q̇ − G)`, and step forward in time: simulation, trying a robot out before it exists.
- Inverse dynamics: given the motion you want, what torques does it take? Plug in the wanted angles, speeds and accelerations; controllers do this many times a second.
- Designers do it once, at the start, to choose motors, gears and bearings strong enough for the job.

*Voiceover (recorded, F06, 35.36 s; cues s1 3.84 · s2 17.28 · s3 28.96):*
> Like kinematics, dynamics runs two ways. {s1} Forward dynamics: given the motor torques, how will the arm move? Solve the equation for the acceleration and step it forward in time. That's simulation: trying a robot out before it exists. {s2} Inverse dynamics: given the motion you want, what torques does it take? Plug the wanted angles, speeds and accelerations straight in. Controllers do this many times a second. {s3} And designers do it once, at the start, to choose motors, gears and bearings strong enough for the job.

*Animation, slide S1-4 · Two directions*
- On "dynamics" (1.40 s) two cards set in, lilac *torques* on the left and teal *motion* on the right, an empty film strip between them (*illustration*).
- **The device: one film strip, run forwards and then backwards.** s1 (3.84 s): on "torques," (6.08 s) a torque trace slides into the left card; on "Solve" (8.64 s) `q̈ = M⁻¹ (τ − C q̇ − G)` sets over the strip; on "step" (10.88 s) the strip advances frame by frame, each frame a pose of the two-link arm, while the motion card's angle curve grows with it; on "simulation:" (13.40 s) the caption *forward: simulate*.
- s2 (17.28 s): on "want," (19.76 s) a dotted wanted path is drawn through the motion card; on "Plug" (22.32 s) the strip runs backwards, right to left, and a torque trace prints out into the torques card; on "second." (28.16 s) the caption *inverse: control, many times a second*.
- s3 (28.96 s): on "motors," (32.08 s) three motor cards of rising size line up under the torque trace's peak; on "strong" (33.92 s) the smallest falls short of the peak line (red), the next clears it (green ✓), the largest stays grey.

**S1.5: Two kinds of bookkeeping**
- Two classic ways to get the equations for a real arm.
- Lagrange: keep the energy books for the whole arm at once. Forces inside the joints never appear; tidy formulas, suited to analysis and designing controllers.
- Newton–Euler: each link separately, balancing its forces and torques, working out from the base and back again. It keeps the internal forces, and it is very fast for a computer.
- Both give the same answer: two routes up the same hill.

*Voiceover (recorded, F07, 32.08 s; cues s1 4.16 · s2 15.60 · s3 28.16):*
> There are two classic ways to get those equations for a real arm. {s1} The Lagrange way keeps the energy books for the whole arm at once. Forces inside the joints never appear, and you get tidy formulas, which suits analysis and designing controllers. {s2} The Newton–Euler way treats each link separately, balancing the forces and torques on it, working out from the base and back again. It keeps the internal forces, and it's very fast for a computer to run. {s3} Both give the same answer. They're two routes up the same hill.

*Animation, slide S1-5 · Two kinds of bookkeeping*
- On "arm." (3.28 s) a lilac two-link arm sits mid-frame on a faint hillside contour (*illustration*).
- s1 (4.16 s): on "energy" (5.60 s) a dashed envelope wraps the whole arm and one ledger card, *T total · U total*, clips to it; on "joints" (9.28 s) the elbow is ringed and stays empty, no force arrow there; on "tidy" (11.48 s) one compact formula line writes into the ledger.
- **The device: a sweep out from the base and back again.** s2 (15.6 s): on "separately," (18.00 s) the envelope lifts off and the two links part by a hair; on "working" (21.20 s) a blue wave runs from the base out to the tip (motion going out), and on "back" (22.64 s) runs back to the base (forces coming in), leaving a pair of force arrows at the elbow; on "fast" (26.16 s) the wave goes out and back twice more, quickly.
- s3 (28.16 s): on "same" (28.80 s) the two methods' cards slide to the two sides of the hill; on "routes" (30.40 s) two paths draw up it, a smooth switchback (Lagrange) and a trail of short steps (Newton–Euler); on "hill." (31.44 s) they meet at one flag holding `M q̈ + C q̇ + G = τ`.

---

## S2. The feedback loop (~1.3 min) *[pp. 87–89]*

**S2.1: The loop, letter by letter**
- The reference r is where you want to be; subtract where the sensors say you are, y, to get the error e = r − y. The controller turns the error into a command u.
- The robot moves; its true state x is its real position, speed and force. Disturbances it didn't plan for (friction, a heavier load, a bump) push it around. The sensors measure x, never quite exactly, and report an estimate y, which goes back to the start.
- The job of control: choose u so that e shrinks to zero and x follows r, despite everything.
- The same loop on a helm (*illustration*): the course to steer (r), the heading error (e), the wheel (controller), the rudder angle (u), the boat's true heading (x), wind and current (disturbances), the compass reading (y).

*Voiceover (recorded, F08, 45.52 s; cues s1 3.12 · s2 11.68 · s3 15.60 · s4 28.32 · s5 37.44):*
> Feedback, drawn properly, is a loop. {s1} It starts with where you want to be: the reference, r. Subtract where the sensors say you are, and you get the error, e. {s2} The controller turns that error into a command, u. {s3} The robot moves. Its true state, x, is its real position, speed and force. Things the controller didn't plan for, like friction, a heavier load or a bump, push it around. {s4} The sensors measure x, never quite exactly, and report an estimate, y. That goes back to the start, and the loop runs again. {s5} The whole job of control is to choose u so that the error shrinks to zero, and x follows r, despite everything.

*Animation, slide S2-1 · The loop, letter by letter*
- On "loop." (2.24 s) an empty ring (recurring 1) draws clockwise; below right, the boat (recurring 4) sets in on its water card, a green course line ahead of it.
- **The device: each letter of the loop lit together with its place on the helm.** s1 (3.12 s): on "reference," (5.36 s) `r` lights green and the course line brightens; on "Subtract" (7.12 s) the summing circle with its minus; on "error," (10.08 s) `e = r − y` in red, and the angle between the bow and the course fills red. s2 (11.68 s): on "controller" (12.04 s) the blue box, the wheel glyph beside the boat; on "command," (13.76 s) `u`, and the rudder turns a few degrees.
- s3 (15.6 s): on "robot" (15.76 s) the lilac box; on "state," (17.84 s) `x`, and the boat's heading line lights lilac; on "friction," (24.48 s) a red disturbance arrow strikes the robot box from above, and on the water a wind arrow and a current arrow push the bow off the course.
- s4 (28.32 s): on "sensors" (28.44 s) the amber box, a compass glyph on the boat. **`whiteNoise`, the video's only one:** on "never" (30.12 s) the `y` readout coming out of the sensor box is seen through white noise, its value jittering about the true `x`; on "estimate," (32.16 s) the noise thins to a fine grain; on "back" (34.40 s) `y` runs back to the minus sign; on "again." (36.52 s) the noise is gone.
- s5 (37.44 s): on "error" (40.48 s) the red `e` readout falls to 0 while the bow swings onto the course line; on "despite" (44.16 s) one last gust leans the bow off, and it comes back.

**S2.2: Open loop meets a rug**
- A small rover told to drive one metre, with a rug in the way.
- Open loop: run the motors for 4 seconds, because 4 seconds was a metre on the bare floor. The rug slows it; it stops short (about 0.8 m, *illustration*) and has no idea.
- Closed loop: count wheel-encoder ticks until they add up to one metre, however long that takes. It arrives.
- Feedback corrects for anything it can measure; open loop is only ever as good as its last calibration.

*Voiceover (recorded, F09, 33.60 s; cues s1 6.24 · s2 17.76 · s3 27.20):*
> Here's the difference on a robot. Tell a small rover to drive one metre, with a rug in the way. {s1} An open-loop rover runs its motors for four seconds, because four seconds was a metre on the bare floor. The rug slows it down, and it stops short. It has no idea. {s2} A closed-loop rover counts the ticks from its wheel encoders, and keeps driving until they add up to one metre, however long that takes. It arrives. {s3} Feedback corrects for anything it can measure. Open loop is only ever as good as its last calibration.

*Animation, slide S2-2 · Open loop meets a rug*
- On "rover" (2.96 s) two lanes set in, each with a start line, a lilac rover with an amber encoder disc on its wheel, and a green flag at 1 m (*illustration*); on "rug" (5.04 s) a brown rug lays down across both lanes, halfway.
- s1 (6.24 s): on "four" (8.72 s) S0-1's timer dial (callback) appears over the top rover, set to *4 s*, and starts its sweep as the rover rolls; on "rug" (13.36 s) the rover drags on the rug; on "short." (15.20 s) the sweep ends, the rover stops at about 0.8 m, and a red bracket spans the gap to the flag.
- **The device: encoder ticks laid on the floor like a measuring chain.** s2 (17.76 s): on "ticks" (19.52 s) the bottom rover starts, and every turn of its encoder disc drops an amber tick on the floor behind it, evenly spaced on bare floor and rug alike; on "until" (22.40 s) a row of ten empty slots above the lane starts filling, one per tick; on "however" (24.32 s) the rug slows the rover but not the spacing.
- On "arrives." (26.12 s) the tenth tick lands at the flag, with a green ✓.
- s3 (27.2 s): on "measure." (29.12 s) the row of ticks glows amber once; on "calibration." (32.56 s) the top rover's dial takes a small grey tag, *set on bare floor*.

---

## S3. PID, one term at a time (~2.5 min) *[p. 89; the formula and the simulation are the video's own]*

**S3.1: P: push in proportion to the error**
- One joint, hanging, told to swing out to 90°. The simplest controller is proportional, `u = Kp · e`: far from the target, push hard; close, push gently.
- Simulated (1 kg at 0.3 m, Kp = 12): it swings up, overshoots a little (about 92°) and settles at about 76°. It droops.
- Holding the arm out takes a steady torque, and P only pushes when there is an error, so it settles where the leftover error (about 14°) makes just enough torque to hold the weight.
- Gain turned up (Kp = 60): the droop shrinks (it settles near 87°), but it overshoots wildly (about 132°) and rings first. More feedback isn't automatically better; too much makes a system shake.

*Voiceover (recorded, F10, 50.24 s; cues s1 16.56 · s2 24.72 · s3 38.24):*
> Now the controller itself. Here's one joint, hanging down, told to swing out to 90 degrees. The simplest controller is proportional: push in proportion to the error. Far from the target, push hard. Close, push gently. {s1} It swings up, overshoots a little, and settles: at about 76 degrees. Not 90. It droops. {s2} The reason is gravity. Holding the arm out takes a steady torque, and a proportional controller only pushes when there's an error. So it settles exactly where the leftover error makes just enough torque to hold the weight. {s3} Turn the gain up, and the droop shrinks, but now the arm overshoots wildly and rings before settling. More feedback isn't automatically better. Too much makes a system shake.

*Animation, slide S3-1 · P: push in proportion to the error*
- On "joint," (2.80 s) the test joint (recurring 2) sets in hanging on the left, with the dashed green target line at 90°; on "degrees." (6.04 s) the response plot (recurring 3) sets in on the right; `u = Kp · e` sets above on "proportional:" (8.40 s).
- **The device: proportional control drawn as a spring to the target.** On "error." (11.12 s) a blue coil spring stretches from the target line to the link's tip (*illustration*); on "hard." (13.52 s) it is long and taut, with a thick push arrow; on "gently." (15.44 s) it shows a short stretch and a thin arrow.
- s1 (16.56 s): on "swings" (16.72 s) the link swings up and the amber P curve draws on the plot in step with it, the simulated 2 s compressed to the narration, peaking at about 92° on "overshoots" (17.68 s) and settling at 76° on "76" (20.48 s); on "droops." (23.60 s) a red bracket, *droop*, spans 76° to 90° on the plot, and the spring stays visibly stretched.
- s2 (24.72 s): on "gravity." (25.68 s) a grey `m g` arrow on the weight; on "steady" (28.08 s) a lilac torque arc at the pivot; on "leftover" (34.64 s) the spring's stretch is labelled `e ≈ 14°` and its arrow `Kp · e`, and on "weight." (37.36 s) a gravity-torque arrow of the same length sets beside it: balanced.
- s3 (38.24 s): on "gain" (38.56 s) the spring thickens to a stiffer coil, *Kp × 5*; on "overshoots" (41.96 s) a red curve shoots to about 132° and the link flies past the target; on "rings" (43.36 s) it swings back and forth and settles near 87° by "settling." (44.16 s); on "shake." (49.60 s) the red curve's wiggles are traced over once.

**S3.2: I: add up the past**
- Add a second term, the integral: a running total of the error over time, `u = Kp · e + Ki ∫ e dt`.
- While the arm is even slightly short, the total keeps growing, so the push keeps growing; it only stops growing when the error is exactly zero.
- Simulated (Kp = 12, Ki = 30): the arm climbs the last few degrees and settles right on 90°. The droop is gone.
- The price is a little more overshoot (about 116°): the total built up on the way takes a moment to unwind.

*Voiceover (recorded, F11, 30.64 s; cues s1 8.56 · s2 14.40 · s3 22.72):*
> So add a second term: the integral. Keep a running total of the error over time, and push in proportion to that too. {s1} As long as the arm is even slightly short, the total keeps growing, so the push keeps growing. {s2} And it only stops growing when the error is exactly zero. The arm climbs the last few degrees and settles right on 90. {s3} The droop is gone. The price is a little more overshoot: the total built up on the way, and takes a moment to unwind.

*Animation, slide S3-2 · I: add up the past*
- On "integral." (2.16 s) the formula grows `+ Ki ∫ e dt` in green; the P curve stays faint on the plot, and the link hangs at its droop, 76°.
- **The device: a capstan that winds in the past error.** On "running" (3.60 s) a small ratchet capstan (*illustration*) sets beside the pivot, a line from it to the link's tip; on "total" (4.00 s) the strip between the faint P curve and the 90° line shades green and feeds onto the capstan's drum.
- s1 (8.56 s): on "short," (10.32 s) the capstan winds a notch at a time, its line tightening; on "push" (12.88 s) the pull arrow on the line thickens and the link creeps up from 76°.
- s2 (14.4 s): on "zero." (17.44 s) the link reaches 90°, the capstan stops, and its pawl clicks in, holding; on "climbs" (18.80 s) the blue PI curve, the full simulated run from hanging, draws on the plot and settles on 90° on "90." (21.76 s); the spring now hangs slack, the capstan line holding the weight.
- s3 (22.72 s): on "gone." (23.52 s) the red droop bracket wipes away; on "overshoot:" (25.84 s) the PI curve's peak, about 116°, is ringed; on "unwind." (29.88 s) the capstan runs back two notches and the pawl catches again.

**S3.3: D: watch the speed**
- The third term, the derivative: how fast the error is changing, `u = Kp · e + Ki ∫ e dt + Kd de/dt`.
- Rushing towards the target, the error shrinks fast, and this term eases off the push before the arm arrives, like braking before a junction rather than at it.
- Simulated (12, 30, 0.8): the overshoot shrinks (about 104°), the swinging dies away, and it settles smoothly on 90°.
- PID: proportional, integral, derivative; the present error, the past error added up, a guess at the future. Three numbers to tune.

*Voiceover (recorded, F12, 37.04 s; cues s1 4.88 · s2 15.68 · s3 22.48):*
> The third term is the derivative: how fast the error is changing. {s1} If the arm is rushing towards the target, the error is shrinking fast, and this term eases off the push before it arrives, like braking before a junction rather than at it. {s2} The overshoot shrinks, the swinging dies away, and the arm settles smoothly on 90 degrees. {s3} That's PID: proportional, integral, derivative. The present error, the past error added up, and a guess at the future from how fast it's changing. Three numbers to tune, and it runs most of the world's machines.

*Animation, slide S3-3 · D: watch the speed*
- On "derivative:" (1.20 s) the formula completes with `+ Kd de/dt` in amber; the PI curve stays faint.
- **The device: a damper that pushes back by speed.** On "changing." (3.84 s) a dashpot (*illustration*), a piston in an amber cylinder, joins the link beside the spring and the capstan line. s1 (4.88 s): on "rushing" (5.60 s) the link swings up fast, the piston slides fast, and an amber counter-arrow grows with its speed; on "eases" (9.96 s) the net push arrow at the pivot shrinks before the link reaches the 90° line; on "braking" (12.72 s) a small amber tick, *ease off here*, marks the plot just before the 90° crossing.
- s2 (15.68 s): on "overshoot" (15.84 s) the bold green PID curve draws, peaking at only about 104°; on "smoothly" (20.04 s) the link settles on 90°, the piston still.
- s3 (22.48 s): on "proportional," (24.00 s), "integral," (25.36 s) and "derivative." (25.76 s) the spring, the capstan and the damper each take their letter, P, I, D. On "present" (27.28 s) the gap to 90° at one instant lights (spring), on "past" (28.48 s) the shaded area behind it (capstan), on "future" (30.96 s) a short tangent ahead along the curve's slope (damper).
- On "Three" (33.28 s) three gain chips, `Kp 12 · Ki 30 · Kd 0.8` (*the simulation's*), set under the plot.

**S3.4: A PID loop in a box**
- A hobby servo, the small motor box in model planes and robot kits: a motor, gears, a potentiometer on the output shaft, a small driver circuit.
- The command pulse is the reference, the potentiometer is the sensor, and the driver compares the two and runs the motor.
- Reference in, error, command, motion, measurement, and back again: a complete feedback loop, sealed in a plastic box. Push on its arm and the loop pushes back.

*Voiceover (recorded, F13, 31.28 s; cues s1 2.56 · s2 17.84 · s3 23.52):*
> You may already own one of these loops. {s1} Open a hobby servo, the small motor box used in model planes and robot kits. The command pulse you send it is the reference. The potentiometer on the output shaft is the sensor. And the little driver circuit compares the two, and runs the motor. {s2} Reference in, error, command, motion, measurement, and back again. {s3} A hobby servo is a complete feedback loop, sealed in a plastic box. Push on its arm and you can feel the loop push back.

*Animation, slide S3-4 · A PID loop in a box*
- On "loops." (1.60 s) a lilac hobby servo sets in, closed, with a horn on its shaft.
- s1 (2.56 s): on "Open" (2.56 s) the case's front face fades to an outline and the parts show inside: motor (lilac), gear train, potentiometer (amber) under the output shaft, driver board (blue); on "pulse" (8.40 s) a green pulse train enters on the signal wire; on "potentiometer" (10.72 s) the pot glows amber; on "compares" (15.28 s) the driver glows blue.
- **The device: the loop ring laid over the servo, its letters snapping onto the parts.** s2 (17.84 s): the ring (recurring 1, callback to S2-1) drops over the servo at small size, and each node snaps onto its part as it is named: `r` to the signal wire on "Reference" (17.84 s), `e` to the driver's comparator on "error," (19.04 s), `u` to the motor leads on "command," (19.96 s), `x` to the output shaft on "motion," (20.80 s), `y` to the pot on "measurement," (21.60 s); on "back" (22.32 s) a token runs once round.
- s3 (23.52 s): on "sealed" (26.24 s) the case face returns, the ring showing faintly through it.
- On "Push" (28.16 s) a red arrow pushes the horn a few degrees off; on "back." (30.64 s) a lilac arrow pushes back and the horn returns.

---

## S4. Beyond PID (~2.2 min) *[pp. 85–86, 89–90]*

**S4.1: Optimal gains: LQR**
- Tuning three numbers by hand is fine for one joint; for a whole robot, with many motors and sensors affecting each other, there is a more systematic way.
- Decide two things: how much error you can live with, and how much effort (motor power) you are willing to spend.
- The maths works out the best feedback gains for that trade-off, `u = −K x`, by minimising one total cost: error weighted by Q plus effort weighted by R, added up over time, `J = ∫ (xᵀ Q x + uᵀ R u) dt`. This is the linear quadratic regulator, LQR.
- Its strength: many inputs and outputs at once, in one recipe.

*Voiceover (recorded, F14, 40.00 s; cues s1 10.24 · s2 17.92 · s3 22.00 · s4 35.12):*
> Tuning three numbers by hand is fine for one joint. For a whole robot, with many motors and sensors all affecting each other, there's a more systematic way. {s1} You decide two things: how much error you can live with, and how much effort, meaning motor power, you're willing to spend. {s2} Then the maths works out the best feedback gains for that trade-off. {s3} It does it by minimising one total cost: error, weighted by Q, plus effort, weighted by R, added up over time. That's the linear quadratic regulator, or LQR. {s4} Its strength is that it handles many inputs and outputs at once, in one recipe.

*Animation, slide S4-1 · Optimal gains: LQR*
- On "hand" (1.36 s) S3-3's three gain chips (callback) set at the top left; on "robot," (4.24 s) they multiply into a dozen chips, and on "affecting" (6.80 s) thin lines join them every which way.
- **The device: one boat, a wake against a rudder trace.** s1 (10.24 s): the boat (recurring 4) holds a green course line, with a strip below for its rudder angle; on "error" (12.48 s) its wake draws behind it, shaded red where it strays from the course; on "effort," (14.40 s) the rudder strip's trace is shaded blue under its curve; on "spend." (16.88 s) the leg runs twice, faint and labelled (*illustration*): heavy on error (wake tight to the line, rudder busy) and heavy on effort (rudder calm, wake wandering).
- s2 (17.92 s): on "maths" (18.40 s) a blue box sets between the two runs; on "gains" (20.24 s) a gain row `K` comes out of it with `u = −K x`, and on "trade-off." (20.88 s) a third run draws between the two extremes.
- s3 (22 s): on "cost:" (24.16 s) `J = ∫ (xᵀ Q x + uᵀ R u) dt` sets in mono; on "Q," (26.24 s) a thin line joins the wake's red shading to `xᵀ Q x`; on "R," (28.56 s) another joins the rudder's blue shading to `uᵀ R u`; on "time." (30.00 s) both shadings sweep along the leg and the ∫ lights; `LQR` sets on "LQR." (33.76 s).
- s4 (35.12 s): on "many" (36.80 s) the gain row `K` grows into a full matrix, many rows by many columns; on "recipe." (39.28 s) it settles.

**S4.2: Look ahead; learn as you go**
- Model predictive control looks ahead: a model predicts where the robot will be over the next few moments, the best moves are planned, only the first is taken, then it measures and plans again. Like driving: look down the road, but turn the wheel only for now.
- Adaptive control learns as it goes: pick up a heavy cup and the arm moves differently; the controller notices, updates its model of the arm (load 0.2 kg ⇒ 1.0 kg, *for example*), and adjusts.
- Good for slow change, like wear or a new load, but not for sudden knocks.

*Voiceover (recorded, F15, 39.36 s; cues s1 3.20 · s2 22.08 · s3 33.28):*
> Two more ideas from modern control. {s1} Model predictive control looks ahead. It uses a model to predict where the robot will be over the next few moments, plans the best moves, takes just the first one, then measures and plans again. It's like driving: you look down the road, but you only ever turn the wheel for now. {s2} Adaptive control learns as it goes. Pick up a heavy cup, and the arm moves differently. An adaptive controller notices, updates its model of the arm, and adjusts. {s3} It's good for changes that happen slowly, like wear or a new load, but not for sudden knocks.

*Animation, slide S4-2 · Look ahead; learn as you go*
- **The device, first half: a horizon of tracks ahead of the bow.** s1 (3.2 s): the boat (recurring 4) on a channel that bends ahead; on "predict" (7.36 s) a fan of five dashed tracks (*illustration*) draws from its bow a short way ahead; on "best" (11.12 s) one goes solid blue; on "first" (13.04 s) the boat moves along only its first segment.
- On "again." (15.44 s) the rest of the fan fades and a new fan draws from where the boat now is; on "road," (18.24 s) a bracket marking the horizon slides forward with it, and on "now." (20.80 s) only the rudder's current angle is lit.
- **Second half: the model's ghost, caught up by the real arm.** s2 (22.08 s): the water card slides off; a lilac arm and a blue model card, `load: 0.2 kg`, set in. On "heavy" (25.44 s) a heavy cup lands in its gripper; on "differently." (27.04 s) the real arm's swing lags a faint ghost swing the model predicted, the gap between them red.
- On "notices," (29.76 s) the gap is bracketed; on "updates" (30.56 s) the card's value slides to `load: 1.0 kg`, and on "adjusts." (32.56 s) the ghost and the arm swing together.
- s3 (33.28 s): a small plot of the load over time; on "slowly," (35.12 s) a slow ramp, which the model's dashed estimate follows closely; on "sudden" (38.56 s) a sharp step, which the estimate catches only late, in red.

**S4.3: Sorting control systems**
- Control engineers sort systems into pairs. Open loop or closed loop: a toaster's timer, or a thermostat. Linear or non-linear: a spring (double the push, double the stretch), or an on-off thermostat.
- Time-invariant or time-varying: a kitchen scale behaves the same every day; a rocket gets lighter as it burns fuel. Continuous or discrete: an analogue circuit reacts all the time; a microcontroller samples, say, a thousand times a second.
- Single-input single-output, like cruise control (throttle in, speed out), or many in and many out, like an aircraft. Deterministic or stochastic: a room heater, or a drone knocked about by random gusts.

*Voiceover (recorded, F16, 53.04 s; cues s1 5.12 · s2 19.52 · s3 37.44):*
> Control engineers sort systems into pairs, and it's worth knowing the words. {s1} Open loop or closed loop: a toaster's timer, or a thermostat. Linear or non-linear: a spring, where double the push gives double the stretch, or an on-off thermostat, which is anything but. {s2} Time-invariant or time-varying: a kitchen scale behaves the same every day, but a rocket gets lighter as it burns fuel. Continuous or discrete: an analogue circuit reacts all the time, a microcontroller samples, say, a thousand times a second. {s3} Single-input single-output, like cruise control, throttle in and speed out, or many in and many out, like an aircraft. And deterministic or stochastic: a room heater, or a drone being knocked about by random gusts.

*Animation, slide S4-3 · Sorting control systems*
- **The device: a two-way sorting flap.** On "pairs," (2.16 s) a pivoting flap sets in at the top centre over two trays, left and right (*illustration*); on "words." (3.92 s) six empty pair rows line the trays.
- s1 (5.12 s): on "Open" (5.12 s) the pair's name sets on the flap; on "toaster's" (7.44 s) a toaster-timer card drops and the flap tips it left; on "thermostat." (8.96 s) a thermostat card drops right. On "Linear" (10.72 s) the next pair: on "spring," (12.96 s) a card with a straight force-against-stretch line goes left, its stretch doubling on "double" (14.80 s); on "on-off" (16.48 s) a card with an on/off step goes right.
- s2 (19.52 s): on "kitchen" (22.32 s) a kitchen-scale card left; on "rocket" (25.60 s) a rocket card right, its fuel bar draining on "burns" (26.88 s); on "analogue" (30.56 s) a smooth-trace card left; on "microcontroller" (33.36 s) a sampled-trace card right, its dots ticking in on "samples," (34.40 s).
- s3 (37.44 s): on "cruise" (39.64 s) a card with one arrow in and one out goes left; on "aircraft." (45.04 s) a card with many arrows in and out goes right; on "heater," (49.28 s) a heater card left, its temperature line flat.
- **`snowFall`, the video's only one:** on "drone" (50.32 s) a drone card drops right and snow blows across it in sideways gusts, the drone's track jittering with each gust, until the scene ends (53.04 s).

---

## S5. How to organise a robot's mind (~2.0 min) *[pp. 90–93]*

**S5.1: Sense, plan, act**
- How should a robot's whole mind be organised? The first answer came from Shakey, a robot built at SRI, the Stanford Research Institute, in the late 1960s: sense, plan, act.
- Take in the world through a camera, build a detailed model of it, plan a path, then carry it out.
- Planning took a long time, and the world didn't wait: the box it planned around had moved.
- So it worked in bursts: look, think for a long time, take a few steps, stop to look again.

*Voiceover (recorded, F17, 40.80 s; cues s1 25.04 · s2 28.16 · s3 34.24):*
> Beyond single loops, there's a bigger question: how should a robot's whole mind be organised? The first answer came from Shakey, a robot built at SRI, the Stanford Research Institute, in the late 1960s. Sense, plan, act. Take in the world through a camera, build a detailed model of it, plan a path, and then carry it out. {s1} The trouble is that planning took a long time. {s2} And while it was thinking, the world didn't wait. The box it planned around had moved. {s3} So it worked in bursts: look, think for a long time, take a few steps, and stop to look again.

*Animation, slide S5-1 · Sense, plan, act*
- On "organised?" (5.52 s) a plain floor plan seen from above (*illustration*): a flat, generic wheeled robot, a box, a goal flag; on "SRI," (10.24 s) a corner caption, *Shakey · SRI · late 1960s*.
- On "Sense," (15.76 s), "plan," (16.48 s) and "act." (17.28 s) three chain boxes (amber, blue, lilac) set across the top, one per word; on "camera," (19.52 s) a camera cone sweeps the floor from the robot; on "model" (21.12 s) a teal tracing of the floor (robot, box and flag outlines) lifts off it and floats just above; on "path," (22.64 s) a planned path draws on the tracing, round the box's outline.
- **The device: the world model as a tracing that slips off the world.** s1 (25.04 s): on "planning" (26.00 s) the plan box starts to fill, slowly; on "long" (27.12 s) it is still under a quarter full.
- s2 (28.16 s): on "world" (30.00 s) the real box, under the tracing, slides aside while its outline on the tracing stays put; on "moved." (33.28 s) the tracing settles back over the floor, out of register, and the path's bend round the empty outline turns red: it now runs into the box's new place.
- s3 (34.24 s): on "bursts:" (35.20 s) a strip timeline sets under the floor and builds as said: a short amber block on "look," (36.32 s), a long blue block on "think" (36.96 s), three short lilac blocks on "steps," (39.12 s), and a short amber block again on "again." (40.56 s).

**S5.2: Stacked reflexes**
- In 1986 a radical idea: skip the world model entirely, and build the robot from layers of simple reflexes, each wired straight from sensors to motors.
- Bottom layer: avoid obstacles. Next: wander. Above: explore, heading for open space. Each higher layer can override the ones below when it has something to say, and otherwise leaves them alone: the subsumption architecture.
- No map, no long thinking: robots built this way reacted instantly and scurried about like insects.

*Voiceover (recorded, F18, 37.60 s; cues s1 13.20 · s2 15.68 · s3 17.84 · s4 30.48):*
> In 1986, Rodney Brooks proposed something radical: skip the world model entirely. Build the robot from layers of simple reflexes, each wired straight from sensors to motors. {s1} The bottom layer just avoids obstacles. {s2} The next one wanders about. {s3} The layer above explores, heading for open space. Each higher layer can override the ones below it when it has something to say, and otherwise leaves them alone. It's called the subsumption architecture. {s4} No map, no long thinking. Robots built this way reacted instantly and scurried about like insects.

*Animation, slide S5-2 · Stacked reflexes*
- On "1986," (0.24 s) the year sets top left (the name is spoken only); on "entirely." (5.76 s) a small copy of S5-1's tracing (callback) is struck through and drops away.
- On "reflexes," (9.04 s) amber *sensors* set on the left and lilac *motors* on the right; on "wired" (10.32 s) a single bare wire draws between them.
- **The device: pulses racing along stacked wires, a higher wire cutting into a lower one.** s1 (13.2 s): on "avoids" (14.24 s) the bottom wire is labelled *avoid obstacles* and a pulse runs along it; s2 (15.68 s): on "wanders" (16.52 s) a second wire above, *wander*, with its own pulses; s3 (17.84 s): on "explores," (18.72 s) a third, *explore*.
- On "override" (22.72 s) the explore wire drops into the wander wire at a small node marked *S*, and its pulse takes the line while wander's pulse stops at the node; on "alone." (26.88 s) explore falls quiet and wander's pulses pass again; *subsumption* sets on "subsumption" (28.48 s).
- s4 (30.48 s): on "map," (30.72 s) a small floor appears at the right, with obstacles and no map over it; on "instantly" (34.72 s) a bug-sized robot darts round an obstacle, its path a quick, jittery line; on "insects." (36.72 s) it scurries out of the frame.

**S5.3: Three layers**
- Most modern robots use a compromise: three layers that run at different speeds.
- Bottom, the controller: fast reflexes and feedback loops, every millisecond, like the PID loops on each joint, or stopping the instant something is hit. Middle, a sequencer, in seconds: pick up the cup, move to the table, put it down.
- Top, a planner, over minutes: the route through the house, the order of jobs for the day.
- Think slowly at the top, react fast at the bottom: the hybrid architecture. On a ship (*illustration*): the hand on the wheel, the watch's orders, the chart.

*Voiceover (recorded, F19, 39.44 s; cues s1 5.60 · s2 16.96 · s3 23.84 · s4 30.80):*
> Most modern robots use a compromise: three layers that run at different speeds. {s1} At the bottom, the controller: fast reflexes and feedback loops, running every millisecond, like the PID loops on each joint, or stopping the instant something is hit. {s2} In the middle, a sequencer, working in seconds: pick up the cup, move to the table, put it down. {s3} At the top, a planner, thinking over minutes: the route through the house, or the order of jobs for the day. {s4} Think slowly at the top, react fast at the bottom. It's called a hybrid architecture, and it's how most robots built today are organised.

*Animation, slide S5-3 · Three layers*
- On "layers" (3.12 s) three empty bands stack, bottom to top.
- **The device: three bands, each pulsing at its own speed.** s1 (5.6 s): on "controller:" (6.64 s) the bottom band fills, *controller*, a wheel glyph at its edge, *the hand on the wheel*; on "millisecond," (10.80 s) a pulse dot runs along its edge so fast it reads as a hum; on "PID" (12.16 s) tiny loop rings (recurring 1) sit on it; on "hit." (16.12 s) a red bump spike and an instant stop marker.
- s2 (16.96 s): on "sequencer," (17.96 s) the middle band, *sequencer*, an engine-order telegraph glyph at its edge, *the watch's orders*; on "seconds:" (19.56 s) its pulse ticks once a second; three step chips set on "pick" (20.32 s), "move" (21.36 s) and "put" (22.56 s).
- s3 (23.84 s): on "planner," (24.84 s) the top band, *planner*, a chart-and-dividers glyph, *the chart*; on "minutes:" (26.40 s) its pulse barely creeps; on "route" (27.32 s) a route draws across a small house plan; on "jobs" (29.20 s) a short list of three jobs. Arrows run both ways between the bands.
- **`linearGradientTint`, the video's only one.** s4 (30.8 s): on "Think" (30.80 s) the tint washes the stack from cool blue at the top to warm amber at the bottom, slow to fast; on "react" (32.68 s) its bottom edge brightens; on "hybrid" (35.12 s) the tint lifts and *hybrid architecture* sets over the stack.

---

## S6. Senses and smarter control (~1.9 min) *[pp. 94–100]*

**S6.1: Senses for a hand**
- Tactile sensors cover the fingers with a grid of tiny pressure points, a little like skin, so the hand knows where it is touching and how hard.
- A slip sensor is a small roller pressed against the object: if the object starts to slide, the roller turns, and the hand grips tighter. A force sensor in the wrist is a membrane that bends slightly under load, changing its resistance or capacitance.
- Range without touching, by triangulation: shine a beam straight out, watch the spot from a camera a known distance b away, measure the angle θ from the baseline: `d = b tan θ` (for example b = 10 cm, θ = 80° ⇒ d ≈ 57 cm).

*Voiceover (recorded, F20, 42.48 s; cues s1 3.68 · s2 12.72 · s3 21.52 · s4 28.72):*
> A robot that picks things up needs senses of its own. {s1} Tactile sensors cover the fingers with a grid of tiny pressure points, a little like skin, so the hand knows where it's touching and how hard. {s2} A slip sensor is a small roller pressed against the object. If the object starts to slide, the roller turns, and the hand grips tighter. {s3} A force sensor in the wrist is a membrane that bends slightly under load, changing its resistance or capacitance. {s4} And to judge distance without touching, there's triangulation. Shine a beam straight out, watch the spot from a camera a known distance b away, and measure the angle. The distance is b times the tangent of that angle.

*Animation, slide S6-1 · Senses for a hand*
- On "up" (1.36 s) a lilac two-finger gripper sets in, holding a grey block.
- **The device: a pressure map lighting on the finger pads.** s1 (3.68 s): on "grid" (5.84 s) a grid of dim amber dots appears on both inner finger faces; on "touching" (10.84 s) the dots under the block's contact patch light, brightest where it presses hardest; on "hard." (11.68 s) the grip squeezes and the bright patch spreads.
- s2 (12.72 s): on "roller" (14.32 s) a small amber roller sits against the block's side; on "slide," (17.92 s) the block slips down a few millimetres and the roller turns with it; on "tighter." (20.48 s) the fingers close a little and the block stops.
- s3 (21.52 s): on "membrane" (23.44 s) a thin amber membrane shows in the wrist; on "bends" (24.16 s) it bows under the block's weight (exaggerated, *sketch*); on "resistance" (26.56 s) a small readout beside it changes value.
- s4 (28.72 s): the gripper slides left; on "Shine" (32.64 s) an emitter sends a beam straight out to a spot; on "camera" (35.36 s) a camera sits a distance b along the baseline; on "angle." (38.40 s) an arc sweeps θ from the baseline to the camera's line of sight; on "tangent" (41.12 s) `d = b tan θ` and the example (*for example*) set beside the triangle.

**S6.2: Fairly near: fuzzy logic**
- Real decisions aren't always yes or no: fuzzy logic lets a controller reason with degrees of truth.
- Is a wall 1.1 m away near? Not completely, not at all: near to a degree of 0.6. Fairly near. (*For example*: "near" falls from 1 at 0.5 m to 0 at 2 m.)
- Rules in plain words: if near, then slow; the more near it is, the more the rule applies.
- Instead of full speed and then slamming on the brakes at a sharp cut-off, the robot eases off smoothly as the wall gets closer.

*Voiceover (recorded, F21, 34.56 s; cues s1 7.36 · s2 17.44 · s3 25.20):*
> Real decisions aren't always yes or no. Fuzzy logic lets a controller reason with degrees of truth. {s1} Is a wall 1.1 metres away near? Not completely, not at all: it's near to a degree of 0.6. Fairly near. {s2} Then you write rules in plain words: if near, then slow. The more near it is, the more the rule applies. {s3} The result: instead of driving at full speed and then slamming on the brakes at some sharp cut-off, the robot eases off smoothly as the wall gets closer.

*Animation, slide S6-2 · Fairly near: fuzzy logic*
- On "no." (2.40 s) a robot seen from above, with a crisp amber disc round it labelled *near*, its edge hard at 1 m, as a yes-or-no rule would draw it.
- **The device: the hard edge of "near" softening with distance. `radialProgressiveBlur`, the video's only one.** On "degrees" (5.68 s) the effect runs on the disc's layer, centred on the robot: sharp close in, blurring more and more outwards, so by "truth." (6.40 s) the hard edge has spread into a soft fade from 0.5 m to 2 m. When the wall arrives the effect hands over to a plain radial gradient of the same shape.
- s1 (7.36 s): on "wall" (7.68 s) a wall appears 1.1 m from the robot, inside the soft fade; on "near?" (9.76 s) a membership plot sets at the right, an amber line from 1 at 0.5 m to 0 at 2 m (*for example*); on "completely," (10.88 s) a marker rises at 1.1 m, reading `0.6` on "0.6." (14.48 s); *fairly near* sets on "Fairly" (16.08 s).
- s2 (17.44 s): on "rules" (18.16 s) a blue rule card, *if near, then slow*; on "more" (22.24 s) the 0.6 flows from the plot into the card's *near*, and its *slow* fills to 0.6.
- s3 (25.2 s): a speed-against-distance plot; on "full" (27.20 s) a red crisp curve runs flat at full speed, and on "slamming" (28.40 s) drops straight down at the cut-off; on "smoothly" (32.56 s) the green fuzzy curve eases down; on "closer." (33.84 s) the robot rolls up to the wall, easing off.

**S6.3: One artificial neuron**
- An artificial neuron takes several inputs; each is multiplied by a weight, how much this neuron cares about it.
- It adds up the weighted inputs, `Σ wᵢ xᵢ`, compares the total with a threshold, and passes it through a smooth on-off curve, the activation function. Out comes a single signal.
- Wire thousands together and adjust the weights by showing the network examples, and it learns: such networks learn patterns that are hard to write rules for, like the muscle signals that say which way a hand should move.

*Voiceover (recorded, F22, 39.68 s; cues s1 6.40 · s2 11.52 · s3 20.56 · s4 22.96):*
> The other big idea is borrowed from the brain. An artificial neuron takes several inputs. {s1} Each input is multiplied by a weight: how much this neuron cares about it. {s2} The neuron adds up the weighted inputs and compares the total with a threshold, passing it through a smooth on-off curve called the activation function. {s3} Out comes a single signal. {s4} Wire thousands of these together and adjust the weights by showing the network examples, and it learns. Networks like this can learn to recognise patterns that are very hard to write rules for, like the electrical signals in an arm's muscles that say which way its owner wants to move a hand.

*Animation, slide S6-3 · One artificial neuron*
- On "inputs." (5.36 s) three amber input nodes, `x₁ x₂ x₃`, set on the left, each with a small value.
- s1 (6.4 s): on "weight:" (8.32 s) lines run from the inputs to a blue sum node, each with a weight chip `w₁ w₂ w₃`, the line's thickness standing for its weight; on "cares" (10.24 s) the thickest line glows once.
- s2 (11.52 s): on "adds" (12.16 s) the weighted values flow down the lines into `Σ wᵢ xᵢ`; on "threshold," (15.12 s) a threshold tick sets on an axis beside it; on "curve" (18.00 s) a small S-curve rises over that axis.
- **The device: the output lamp's brightness following the activation curve. `brightness`, the video's only one.** On "activation" (18.88 s) the sum's dot slides along the axis past the threshold, and the output node's brightness follows the S-curve: dark below the threshold, rising smoothly through it, full above. s3 (20.56 s): on "signal." (21.92 s) the effect hands over to the node's plain lit fill, `y`, on an arrow out.
- s4 (22.96 s): on "thousands" (23.36 s) a faint field of many neurons spreads behind; on "weights" (25.52 s) line thicknesses across the field shift as example cards slide in on "examples," (26.88 s); on "muscles" (36.48 s) an amber muscle-signal trace (*sketch*) feeds the inputs, and on "hand." (39.04 s) a grey hand glyph at the output tilts one way.

---

## S7. Outro (~0.6 min)

**S7.1: Recap**
- Dynamics tells you what moving costs: even holding one small arm out takes real torque (2.94 N·m).
- Feedback measures where the robot is, compares it with where it should be, and corrects. PID does that with three terms: the present error, its past total, and how fast it's changing.
- A robot's whole mind is layers of loops, from fast reflexes up to slow plans.
- Takeaway: *Control is the loop that turns where I am and where I want to be into what to do next, again and again.*

*Voiceover (recorded, F23, 32.16 s; cues s1 0.96 · s2 7.36 · s3 12.72 · s4 19.52 · s5 25.52):*
> So. {s1} Dynamics tells you what moving costs: even holding one small arm out takes real torque. {s2} Feedback measures where the robot is, compares it with where it should be, and corrects. {s3} PID does that with three terms: the present error, its past total, and how fast it's changing. {s4} And a robot's whole mind is layers of loops, from fast reflexes up to slow plans. {s5} Control is the loop that turns where I am and where I want to be into what to do next, again and again.

*Animation, slide S7-1 · Recap*
- **The device: S0-2's compass card (callback), its four points now holding what was found.** On "So." (0.00 s) the card returns, the needle at north, the four points empty. s1 (0.96 s): on "Dynamics" (0.96 s) north fills with the held-out test joint (recurring 2) and `2.94 N·m` in green.
- s2 (7.36 s): on "Feedback" (7.36 s) the needle swings east, where the small loop ring (recurring 1) sets; on "corrects." (11.68 s) its token runs once round.
- s3 (12.72 s): on "PID" (12.72 s) the needle swings south, where the green PID curve (recurring 3) settles on 90°; spring, capstan and damper chips set under it on "present" (15.36 s), "past" (16.64 s) and "changing." (18.64 s).
- s4 (19.52 s): on "layers" (21.20 s) the needle swings west, where three small stacked bands set, fast at the bottom and slow at the top.
- s5 (25.52 s): on "loop" (26.40 s) the card's rim becomes a loop ring; `where I am` sets at one input on "where" (27.20 s), `where I want to be` at the other on "want" (28.48 s), and `what to do next` at its output on "next," (30.08 s), under the green takeaway banner; on "again." (31.64 s) the needle spins one full turn and stops at north.

**S7.2: Title card**
- The title, *Closing the Loop*, over the PID response drawn as a boat's wake.
- The voice's last line: measure, compare, correct, and again.

*Voiceover (recorded, F24, 3.76 s; cues s1 1.84):*
> Measure, compare, {s1} correct. And again.

*Animation, slide S7-2 · Title card*
- **The device: the boat's wake drawing the PID curve.** On "Measure," (0.00 s) the boat (recurring 4) starts below a green course line and turns onto it, its wake tracing the shape of S3-3's PID curve (callback) across the frame, time running left to right (*illustration*).
- On "compare," (1.08 s) the wake crosses the course line once, the small overshoot.
- s1 (1.84 s): on "correct." (1.84 s) the boat settles on the line and the title *Closing the Loop* sets large above it.
- On "again." (3.04 s) the course line's far end pulses once, and the frame holds.

---

## Appendix A: Facts and corrections

From the old outline's Check notes for the dynamics and control parts (`products/chip-to-grip/OUTLINE.md` § 6 and § 7), with the storyboard's simulation re-run for this outline. Those that bear on what is shown:
1. **The pendulum number.** `τ = m g l = 1 × 9.81 × 0.3 = 2.943 N·m`, shown as 2.94 N·m (S1-1, S7-1). The servo sag in S1-1 is a sketch: with 1 N·m available the link can hold only where `2.94 sin θ = 1`, θ ≈ 19.9° from hanging.
2. **The hobby servo's rating** is not from the source. A standard-size hobby servo is rated at roughly 1 N·m at most (a micro servo about 0.2 N·m); the screen says *about 1 N·m at most (typical rating)*, which is enough to show that 2.94 N·m is out of reach.
3. **The Lagrange route checks out.** `T = 1/2 m l² θ̇²`, `U = −m g l cos θ` (θ from hanging, the pivot as zero height), `L = 1/2 m l² θ̇² + m g l cos θ`; `∂L/∂θ̇ = m l² θ̇`, so `d/dt (∂L/∂θ̇) = m l² θ̈`; `∂L/∂θ = −m g l sin θ`; the rule gives `m l² θ̈ + m g l sin θ = τ` (S1-2).
4. **The source's dynamics slips, not copied:** its M(q) sentence is garbled (M depends on the arm's pose: S1-3 shows it changing); "Coriolis components appear whenever there is a sliding joint on a rotary link" is too narrow (the plain two-link arm already has them, as the voice says); its inverse dynamics "for a particular force at the end-effector" muddles the idea (S1-4: wanted motion in, torques out); its equation slips (missing double dot, index typos) are not shown.
5. **PID is never written in the source.** The voice and screen supply `u = Kp · e + Ki ∫ e dt + Kd de/dt` and what each term does (S3).
6. **The simulation** (`storyboard/frames.js`, re-run unchanged): one joint, `m l² = 0.09 kg·m²`, viscous friction 1.0 N·m·s/rad, gravity torque `2.94 sin θ`, target 90° from hanging, step 0.5 ms; the D term acts on the measured speed (`−Kd θ̇`), the same as `Kd de/dt` for a fixed target. Results: P (12) peaks at 92.3° (0.29 s) and settles at 76.4°; P (60) peaks at 131.7° (0.12 s) and settles at 87.2°; PI (12, 30) peaks at 116.5° and settles at 90.0°; PID (12, 30, 0.8) peaks at 104.0° and settles at 90.0°. The droop balances exactly: `Kp · e = 12 × 0.237 rad = 2.85 N·m` against `2.94 sin 76.4° = 2.86 N·m` (S3-1's *e ≈ 14°*). The old storyboard's caption gave the high-gain peak as "about 124°"; the simulation says 132°, which the screen uses.
7. **"Feedback improves stability"** (source) is only half true: feedback reduces the effect of disturbances and model errors, but too much gain makes a system oscillate. S3-1's high-gain curve shows it, as the voice says.
8. **The LQR paragraph is garbled** in the source. The video uses the standard idea: gains `u = −K x` that minimise `∫ (xᵀ Q x + uᵀ R u) dt`, trading error against effort (S4-1).
9. **Example pairs, corrected** (S4-3): a refrigerator is an on-off (non-linear) controller, not a linear one, so linear is a spring and non-linear an on-off thermostat; a speedometer only measures, so single-input single-output is cruise control; a random number generator is not a control system, so stochastic is a drone in gusty wind.
10. **State versus output.** The source says the state "refers to the output"; its own loop figure keeps x and y apart, and so does S2-1: x the true state, y the sensors' estimate.
11. **Shakey** was built at SRI, the Stanford Research Institute (the source says Stanford University). The voice and S5-1's caption say SRI.
12. **Brooks 1986** checks out ("A robust layered control system for a mobile robot", *IEEE Journal of Robotics and Automation*). The three layers of S5-3 (controller, sequencer, planner) are the usual three-layer form of the hybrid architecture; no further names are given.
13. **Triangulation.** `d = b tan θ` holds with the beam perpendicular to the baseline and θ measured at the camera from the baseline to its line of sight; S6-1 draws it that way. The example is the video's own: 10 cm × tan 80° = 10 × 5.671 = 56.7 cm.
14. **The fuzzy numbers** are the video's own example: "near" falls linearly from 1 at 0.5 m to 0 at 2 m, so at 1.1 m it is (2 − 1.1) / 1.5 = 0.6 (S6-2).
15. **Not shown:** the source's proximity-sensor paragraph (it describes an inductive sensor, then calls it "generally photoelectric") and its vision sensor are left out.
16. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the toasters and swatch (S0-1); the compass card (S0-2, S7-1); the servo sag (S1-1); the energy bars (S1-2); the shoulder flywheel (S1-3); the film strip and motor cards (S1-4); the hill and its two paths (S1-5); the boat on its water card (S2-1, S4-1, S4-2, S7-2); the rover lanes, the 0.8 m stop and the encoder ticks (S2-2); the spring, capstan and damper (S3-1 to S3-3); the wake and rudder runs (S4-1); the track fan and the load values (S4-2); the sorting flap (S4-3); the floor plan and the tracing (S5-1); the bug robot's path (S5-2); the ship glyphs on the three bands (S5-3); the membrane bend and the triangulation numbers (S6-1); the membership numbers (S6-2); the muscle trace (S6-3).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. They were written that way in the script (`narration/main/F*.txt`); `tools/gen-narr.mjs` (`SPOKEN`) supplied nothing to this video, since none of its entries (R.U.R., Čapek, 8051, RB0, G01 and the rest) occurs in these 24 frames. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `m l² θ̈` | "mass times length squared times the angular acceleration"; "m l squared theta double-dot" | F03, F04 |
| `m g l sin θ` | "m g l times the sine of the angle"; "m g l sin theta" | F03, F04 |
| `τ = m g l` | "the torque is m g l" | F03 |
| 9.81, 0.3, 2.94 N·m | "9.81", "0.3", "2.94 newton-metres" (as written) | F03 |
| `T = 1/2 m l² θ̇²` | "a half m l squared times its angular speed squared" | F04 |
| `U = −m g l cos θ` | "minus m g l cos theta" | F04 |
| `L` | "the Lagrangian" | F04 |
| `M`, `C`, `G`, `τ` | "M", "C", "G", "tau" | F05 |
| Coriolis | "Coriolis" | F05 |
| Newton–Euler | "Newton–Euler" | F07 |
| `r`, `e`, `u`, `x`, `y` | "the reference, r", "the error, e", "a command, u", "its true state, x", "an estimate, y" | F08 |
| 90° | "90 degrees" | F03, F10–F12 |
| PID | "PID" | F02, F12, F19, F23 |
| `Q`, `R` | "weighted by Q", "weighted by R" | F14 |
| LQR | "the linear quadratic regulator, or LQR" | F14 |
| SRI | "SRI, the Stanford Research Institute" | F17 |
| 1960s, 1986 | "the late 1960s", "1986" | F17, F18 |
| 1.1 m, 0.6 | "1.1 metres", "0.6" | F21 |
| `d = b tan θ` | "b times the tangent of that angle" | F20 |

## Appendix C: Build plan

A Remotion project in `products/chip-to-grip/part5/video/`, from the current kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/every-time-round/video/`: `package.json` (renamed `closing-the-loop`, render target `../out/closing-the-loop.mp4`; add `@remotion/effects`), the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `T`, `H`, `Svg`, `Arrow`, `Num`, `Node`, `Bar`), `src/lib.tsx` (`Flow`, `Bul`, `Box`, `Tag`, `Chips`, `Foot`, `m`, `hi`), `src/chrome.tsx` (background, chapter pill, bumpers, captions), `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`, `Root.tsx`, `Board.tsx`, `index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out `src/creusot.tsx` (the Creusot-specific code helper) and the Creusot `motifs.tsx`. Set the palette to this series' roles: controller blue #6aa9ff, sensing amber #ffbf5e, body lilac #b39dff, geometry teal #5fd3e0, error red #ff6b6b, target green #5fd99a, everyday grey #c9ced6, slate #9aa3b5, dim #8b919c, water #1b2330; ink #ebe7e0 on #16181d.
2. **`src/motifs.tsx`** for the recurring elements: `LoopRing` (nodes r, Σ with minus, e, controller, u, robot, x, sensor, y; per-node `at` keys; a `token` run; a `small` size; an `onto` mode that moves each node to a given point, for S3-4), `TestJoint` (pivot, link, weight, target line; angle driven by a time series or a value), `RespPlot` (axes 0–2 s, 0–140°, 90° line; curves from the simulation, each drawn over a given window so the 2 s run can be compressed to the narration), `Boat` (hull, rudder angle, heading line, course line, wind and current arrows, wake path, on its water card). The PID curves come from the storyboard's `sim(Kp, Ki, Kd)` copied verbatim into `src/sim.ts`, so the plotted numbers are the ones in Appendix A.
3. **Audio.** Copy `deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty here) and `words` (`{w, s}`). **No TTS is run.** `src/script.mjs` is generated from this outline's sections and slide titles and from `narration/main`. Scene ids are `F01 … F24`; scene length is the audio duration plus the kit's 0.2 s lead and 0.45 s tail (about 0.6 s between voices, no end holds). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'23.60s'`, the word's start as written here); a helper `at('droops', 23.60)` finds the nearest matching word in the scene's `words` and checks the outline's time.
5. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and to its own layer: `colorCorrection` (S0-1, the right-hand slice only, 14.40–16.72 s), `whiteNoise` (S2-1, the `y` readout only, 30.12–36.52 s, strong until 32.16 s then fine), `snowFall` (S4-3, masked to the drone card, 50.32 s to the scene's end), `linearGradientTint` (S5-3, the three-band stack, 30.80–35.12 s, angle vertical), `radialProgressiveBlur` (S6-2, the "near" disc only, centred on the robot, 5.68–7.68 s, then a plain radial gradient), `brightness` (S6-3, the output node only, 18.88–21.92 s, its amount driven by the activation curve). **Their parameters are unchecked;** read each `.d.ts` before building and test each on a full-size still. Expected handling: `colorCorrection` and `brightness` are driven from the frame like any value, and each hands over to a plain fill at its window's end so nothing jumps; `snowFall` is generated, so render it on its own layer and mask it; `whiteNoise` must stay low enough that the `y` digits remain legible.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, no series line, no person's name or likeness on screen, labels on every illustration); then render to `out/closing-the-loop.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 14:54 (14:56 with the end hold).
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Closing the Loop*, the old deck's title and the old outline's working title for this video, kept: the voice's last line ("Measure, compare, correct. And again.") is the loop it names.
- **Recorded lines that break a rule** (left as recorded):
  - F06, "Like kinematics, dynamics runs two ways": it leans on kinematics, which this video does not cover (the old deck followed a video on it). On screen the slide is titled *Two directions*, not the old *Two directions again*, and nothing else refers outside the video.
  - The voice names Rodney Brooks (F18), Shakey and SRI (F17). Allowed: they are the voice's own names. The screen shows Shakey as a generic robot icon with a caption, and Brooks not at all.
  - Nothing else: the voice never says "the book", "the chapter", "this video" or a page, and promises no sequel.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; the old storyboard's header ("video 5 of 6") is not shown.
  - The old road map of four numbered rows becomes a compass card whose needle swings to each stop (S0-2), and the recap returns to it (S7-1).
  - The old toast watcher, a grey person, becomes an eye glyph and a lever (S0-1).
  - The old servo bar ("a small hobby servo: about 1 N·m") becomes a servo too weak to hold the link, with the rating marked *typical* (S1-1, Appendix A.2).
  - The old split frame for Lagrange and Newton–Euler becomes one arm with an energy ledger, then a sweep out and back, then the voice's own two routes up a hill (S1-5).
  - The old loop diagram is kept as the loop ring and paired with the helm, letter by letter (S2-1).
  - The old PID frames keep their simulated curves exactly; the mechanism of each term is drawn on the link as a spring (P), a capstan (I) and a damper (D). The high-gain peak is the simulation's 132°, not the old caption's 124° (Appendix A.6).
  - The old open-and-closed hobby servo keeps its parts; the loop ring is laid over it (S3-4).
  - The old two sliders for LQR become one boat's wake against its rudder trace (S4-1): sliders were a device of an earlier video.
  - The old two-by-three grid of pair cards becomes a sorting flap; the spring of the linear pair is drawn as a force-against-stretch line, so it does not echo S3-1's spring.
  - The old clock by Shakey's planner becomes a slowly filling plan box and a tracing that slips off the world (S5-1); the S0-1 timer dial is the only dial in the video, recalled once in S2-2.
  - The old hybrid bands keep their clocks as pulses, and each band takes a ship glyph (*illustration*).
- **Page numbers.** The tags are the printed page numbers, read from the page headers. The brief's rule "book page N = PDF page N + 8" holds at the front of the book but not here: in this PDF printed p. 75 is PDF p. 81 (offset 6) and printed p. 85, the first page of the control part, is PDF p. 90 (offset 5). The old outline's ranges (§ 6 pp. 57–83, § 7 pp. 85–100) match the printed numbers.
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `colorCorrection` the watched toast, `whiteNoise` the estimate never quite exact, `snowFall` the random gusts, `linearGradientTint` slow-to-fast thinking, `radialProgressiveBlur` degrees of nearness, `brightness` a neuron's activation. No other heavy effect is used, and no `@remotion/transitions` are needed.
- **Build deviations (scenes built 2026-12-10).**
  - `sim(Kp, Ki, Kd)` is ported verbatim into `src/motifs.tsx` (with `CURVES`, `angAt`), not a separate `src/sim.ts`; it reproduces Appendix A.6 (P 92.2° peak, settles 76.4°; Kp 60 131.6°, 87.2°; PI 116.5°; PID 104.0°; both on 90°). The test joint, plot and loop ring are `Joint`, `PlotAxes`/`Curve` and `LoopRing` in the same file.
  - The storyboard page shows 15:06, not 14:54: each scene is its recording plus 0.65 s.
  - S3-1: the link drops back to hanging on "gain", so the Kp 60 run starts from hanging like the first (caption "run again from hanging"). The P spring is anchored 70 px past the tip on the target line, so a short relaxed spring remains at 90°.
  - S3-3: the present / past / future labels sit in a small legend inside the plot, not on the curves; the slow-motion rise runs to 0.22 s, then the curve draws on.
  - S3-4: the push on the horn and the servo's push back are drawn on the horn's right end, clear of the title.
  - S1-2: the rule fades out before the result fades in at the same place, rather than crossfading.
  - S4-2: the load values (0.2 kg, 1.0 kg) carry a *for example* tag.
  - S5-2: the subsumption robot's wandering path skirts the three obstacles and stops inside the panel.
  - S5-3: "hybrid architecture" sits below the stack rather than over it.
  - S7-1: the takeaway banner sits at the top and the heading "Recap" fades as it arrives; the findings dim on "again and again" and clear as the rim phrases arrive.
  - Small added labels: term labels under the arm equation (S1-3), part descriptions beside the servo (S3-4) and the gripper (S6-1), "the motion you want" (S1-4).

## Appendix E: Coverage

| Frame | Slide | Old outline beat (`frames.js` `b`) | Book pages (printed) |
|---|---|---|---|
| F01 | S0.1 | 7.hook (toast) | the video's own; open and closed loop pp. 86, 88–89 |
| F02 | S0.2 | 7.hook (title, road map) | — |
| F03 | S1.1 | 6.5.pend (one link) | pp. 75–76 |
| F04 | S1.2 | 6.5.lag (from energy) | pp. 77–81 |
| F05 | S1.3 | 6.5 (the equation of motion) | p. 76 |
| F06 | S1.4 | 6.5 (forward and inverse dynamics) | pp. 75–76 |
| F07 | S1.5 | 6.5.ne (Lagrange vs Newton–Euler) | pp. 76–77, 81–83 |
| F08 | S2.1 | 7.3 (state, estimate, reference, error) | p. 87 |
| F09 | S2.2 | 7.3.6 (open loop vs feedback) | pp. 88–89 |
| F10 | S3.1 | 7.3.7.p (P) | p. 89 |
| F11 | S3.2 | 7.3.7.i (I) | p. 89 |
| F12 | S3.3 | 7.3.7.d (D) | p. 89 |
| F13 | S3.4 | 7.servo (the servo as a loop) | p. 89 |
| F14 | S4.1 | 7.3.7.lqr (LQR) | p. 89 |
| F15 | S4.2 | 7.3.7.mpc (predictive, adaptive) | pp. 89–90 |
| F16 | S4.3 | 7.2 (classification) | pp. 85–86 |
| F17 | S5.1 | 7.3.8.spa (Shakey, sense–plan–act) | pp. 90–91 |
| F18 | S5.2 | 7.3.8.sub (subsumption) | pp. 92–93 |
| F19 | S5.3 | 7.3.8.hyb (hybrid) | p. 93 |
| F20 | S6.1 | 7.3.8.3 (sensors for a hand, triangulation) | pp. 94–97 |
| F21 | S6.2 | 7.3.9.fz (fuzzy logic) | pp. 97–100 |
| F22 | S6.3 | 7.3.9.nn (artificial neuron) | p. 100 |
| F23 | S7.1 | recap | — |
| F24 | S7.2 | end | — |

Not used, as in the old deck: the three-part definition of a control system (input, logic operation, output); natural, man-made and combinational systems; the model-based architecture's costs beyond what S5-1 says; the generalized-coordinate and inertia-matrix working of the Lagrange method and the Newton–Euler equations themselves; the proximity and vision sensors; the fuzzifier, inference engine and defuzzifier pipeline.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (loop ring, test joint, response plot, boat) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a watched toast slice corrected towards a golden swatch; the timer toaster beside it | `colorCorrection` |
| S0-2 | a compass card whose needle swings to each stop | — |
| S1-1 | a motor too weak to hold the link: the servo sag | — |
| S1-2 | two energy bars trading level in a free swing; the result fitted onto S1-1's equation (callback) | — |
| S1-3 | a flywheel at the shoulder swelling and shrinking with reach; the torque column built from three segments | — |
| S1-4 | one film strip run forwards (simulate) and backwards (control); motor cards against the peak | — |
| S1-5 | an energy ledger over the whole arm, then a sweep out from the base and back; two routes up one hill | — |
| S2-1 | each loop letter lit with its place on the helm | `whiteNoise` |
| S2-2 | encoder ticks laid on the floor like a measuring chain (S0-1's timer dial as callback) | — |
| S3-1 | proportional control as a spring to the target, stretched at the droop | — |
| S3-2 | a ratchet capstan winding in the past error | — |
| S3-3 | a damper pushing back by speed; present, past and future marked on the curve | — |
| S3-4 | the loop ring laid over an opened servo, its letters snapping onto the parts | — |
| S4-1 | one boat's wake against its rudder trace; a gain row growing into a matrix | — |
| S4-2 | a receding horizon of tracks ahead of the bow; a model's ghost arm caught up by the real one | — |
| S4-3 | a two-way sorting flap tipping example cards into their trays | `snowFall` |
| S5-1 | the world model as a tracing that slips off the world; a look-think-step strip | — |
| S5-2 | pulses racing along stacked wires, a higher wire cutting into a lower one at *S* | — |
| S5-3 | three bands pulsing at three speeds, with ship glyphs | `linearGradientTint` |
| S6-1 | a pressure map lighting on the finger pads; a slip roller; a bowing membrane; the triangulation arc | — |
| S6-2 | the hard edge of "near" softening with distance; a membership marker flowing into a rule | `radialProgressiveBlur` |
| S6-3 | an output lamp brightening along its activation curve | `brightness` |
| S7-1 | the compass card (callback S0-2) holding the four findings, its rim becoming the loop | — |
| S7-2 | the boat's wake drawing the PID curve under the title (callback S3-3) | — |
