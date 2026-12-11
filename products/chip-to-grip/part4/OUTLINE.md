# Where Is the Hand?
### Frames, rotations and the 4 × 4 trick; forward and inverse kinematics; and the Jacobian
*An explainer for the frames, transformations and kinematics pages of N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024), `material/emb-sys-robots.pdf`, book pp. 51–74 (coordinate frames and transformations, Denavit–Hartenberg parameters, forward and inverse position analysis, the Jacobian; dynamics, from p. 75, is not covered). Worked examples are the old outline's own, numerically checked; the source's kinematics examples are wrong and are not used (Appendix A).*

A rendered video (Remotion, 1920×1080) of 25 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 25 files `F01.mp3` … `F25.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old deck's *From Chip to Grip · video 4 of 6* is dropped, and nothing says "as we saw". The screen never says "the book", "the chapter", "the authors", a chapter, section, figure, example or equation number; page tags like *[pp. 62–64]* are production notes only. The recorded voice refers only to "this video" (F01), never outside it (Appendix D).
- **No people.** The recorded voice names nobody except as the name of a convention ("the Denavit–Hartenberg convention, from 1955", F12); the screen writes that name once and draws no one. Anything drawn is an arm, a block, a book, a pen, an instrument or a diagram, never a figure.
- **Forward references are dropped** on screen. The source's pointers (to a robotics text for the derivations, to the projects and tools part for simulation) are not shown; the voice says nothing outside the video.
- **Numbers are checked, not copied.** Every worked number is the old outline's own checked value, never the source's: a two-link arm with l₁ = l₂ = 1; the tip at (1, 1) for (0°, 90°); the target (1, 1) reached by (0°, 90°) and (90°, −90°); J at (0°, 90°) = [[−1, −1], [1, 0]]. The block example (turn 90° about z, slide by (2, 0, 1): (1, 0, 0) ⇒ (2, 1, 1)) is the old outline's too. Anything drawn that is not from the source is labelled: *illustration* (the survey peg and tags, the folded map, the tracing sheet, the field book, the theodolite, the levelling staff, the miss gradient), *for example* (made-up readings, the 1 : 0.6 arm in S4-5), *sketch* (3-D arms drawn flat, the sixteen silhouettes).
- **The voiceover is fixed.** Same 25 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (11.76 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "triangle," (10.40 s)*). Nothing is scheduled past a scene's recorded end. There are no pause beats.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a frame measures from, what a slide adds, where the axes go, which hop a matrix makes, which way a link points, why a triangle fixes the elbow, why a target is out of reach, what one joint alone does to the hand. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S4-6 recalls S4-3's two arrows; S5-1 echoes S2-1's rule that columns are where things go; S6-1 reopens S0-2's folded map and recalls S1-1, S4-2, S4-4 and S5-1).
  - The metaphor world of this video is **surveying and map-making**: a frame is a pair of rulers laid out from a benchmark, a position is a grid reference, a chain of links is a traverse whose bearings add, inverse kinematics is triangulation, the arm's table is a page of a field book, a reading is taken with a theodolite or a levelling staff. Plain diagram motion (matrices filling, arrows drawing, links rotating) needs no metaphor. Nothing is borrowed from the other worlds of this series (a household, the human body, a city seen from above, a helmsman, a competition pit) or of earlier videos (railway, workshop, harbour, theatre, post office and the rest).
  - Nothing repeats the signature devices of earlier videos (`REMOTION_GUIDE.md` §11, the Appendix F ledgers of *Every Time Round* and *Verified Rust*, and the embedded-systems outlines *Not a Computer* and *Sketches Are Cheap*): no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, x-ray pass, exploded view, odometer, station line, timetable, loading gauge or perforated tear-off strip.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `xyTranslate` (S1-1): a translation, literally: the block's layer is shifted by the pixel vector the narrator calls "add a vector";
    - `sphere` (S1-2): spherical coordinates: a flat graticule wrapped into a globe of radius ρ, on which θ and φ are read;
    - `uvTranslate` (S4-3): adding arrows head to tail: the (0, 1) arrow's tile shifted by exactly its own width, one unit, onto the tip of (1, 0);
    - `tear` (S4-5): no triangle: the shoulder–elbow–target sheet rips when the target passes the arm's full reach;
    - `linearGradient` (S4-7): the numerical search's miss, painted as a slope from large to small that the guesses walk down;
    - `zoomBlur` (S5-3): enormous joint speeds near a singularity, a burst radiating from the elbow.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:10.2 of recorded speech (910.16 s over 25 frames), about **15:26** with ~0.65 s per scene for tails and gaps. 7 sections, 25 slides. |
| **Assumed audience** | A technically curious viewer, a first- or second-year engineering or CS student, or a maker, who has seen sines, cosines and a matrix times a vector, but has not built a robot arm. Rotation matrices are derived on screen (S2-1); nothing else is assumed. |
| **Thesis** | To command an arm, a robot must say in numbers where each part is and which way it faces. Every part carries its own frame; a 4 × 4 homogeneous matrix turns and slides from one frame to the next, and four Denavit–Hartenberg numbers per joint build each one. Multiplying them from base to hand is forward kinematics, which always has one answer. Working back from where the hand should be is inverse kinematics: for a flat two-link arm, the law of cosines on one triangle, with two answers, one or none. The Jacobian, one column per joint, says how fast the hand moves when the joints do, and where it cannot move at all. |
| **One-line answer** | Kinematics says where the hand goes; the Jacobian says how fast. |

**Terminology (all already in the recorded voiceover; on screen each once, where it first appears):**
- **Frame** (coordinate system glued to a part): **fixed frame** (on the floor), **moving frame** (on a body). **Pose:** the position and the direction of a body's frame, measured in another frame; six numbers in 3-D.
- **Translation** (a slide: add a vector) and **rotation** (a turn: multiply by a rotation matrix).
- **Cartesian** coordinates (x, y, z) and **spherical** coordinates (ρ, θ, φ): distance, angle down from straight up, angle round from the x axis.
- **Rotation matrix** (3 × 3; its columns are where the axes go); **roll, pitch, yaw**.
- **Homogeneous transformation:** the 4 × 4 matrix H = [[R, t], [0 0 0, 1]] acting on [x, y, z, 1].
- **Denavit–Hartenberg convention:** four numbers per joint, in order: **joint angle θ**, **joint offset b**, **link length a**, **twist angle α**.
- **Forward kinematics** (joints ⇒ hand), **inverse kinematics** (hand ⇒ joints), **closure equation** (T = T₁ T₂ ⋯ Tₙ), **law of cosines**, **reachable workspace**.
- **Jacobian:** v = J θ̇, one column per joint; **singularity** (det J = 0).

### Notation on screen
- **Angles:** θ for every elementary rotation and joint angle (θ₁, θ₂, θ₃); α only for the DH twist; ρ, θ, φ for spherical coordinates (θ here is the spherical polar angle, labelled as such). Degrees on the arm (0°, 90°, −90°), radians only for speeds (1 rad/s).
- **Matrices** in JetBrains Mono, brackets drawn, entries aligned; c = cos θ, s = sin θ where the legend says so (S2-2 only). Subscripts as Unicode (θ₁, l₂, T₁); θ̇ for joint speeds; `det J`.
- **Points and vectors** as (x, y) or (x, y, z) in captions; column vectors drawn as columns inside a matrix product.
- **atan2** written `atan2(y, x)`.
- **Never more than ~3 lines of prose** beside a figure; lists build one item at a time.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, warm paper-white text #ebe7e0, dim text #8b919c, panel lines #2c313b; Figtree for words, JetBrains Mono for maths.
- **Colour roles,** from the series' palette (old outline § 10), as the old deck drew them:
  - **teal #5fd3e0:** geometry: frames, axes, rotation blocks, the first column (x̂, the shoulder's velocity);
  - **blue #6aa9ff:** the second geometry colour, kept from the old deck: ŷ, the slide column t, the elbow's velocity column;
  - **lilac #b39dff:** the arm's body: links, joints, the block, the books' pages;
  - **amber #ffbf5e:** measured angles and readings (θ arcs, readouts, the point being located);
  - **green #5fd99a:** the target and the checked answer (the hand at (1, 1), the takeaway banner);
  - **red #ff6b6b:** out of reach, the singular direction, the minus sign that moves, "≠";
  - **gold #e8c35a:** highlights (the homogeneous 1, the crosshair);
  - **grey #c9ced6:** scenery (table, cup, camera, pen) and the surveying instruments.
- **The surveying world is drawn flat:** instruments as simple line icons (a tripod, a staff with graduations, a pin), paper as off-white sheets at low opacity, grid lines thin. No people, no hands.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The frame glyph.** Two (or three, in 3-D) teal arrows with small ruler ticks, glued to whatever they measure: the floor, a block, the camera, each joint. Born in S1-1 as "rulers glued to things"; on every slide that has a frame.
2. **The benchmark.** The fixed frame's origin is marked with the surveyor's bench-mark sign (a broad arrow under a level bar), so the screen always shows which frame everything is measured from. From S1-1; in S2-5, S3-1, S4-2 and S5-1.
3. **The map grid.** A thin square grid with 1-unit ticks and grid references, the plane the hand moves in (task space). From S4-1 to S6-2.
4. **The two-link arm.** Lilac links with ring joints (shoulder, elbow, hand); l₁ = l₂ = 1 in every worked example. From S0-1; carries frames in S3, solves in S4, moves in S5.

### Running examples
- **The block** on the floor (S1-1), turned 90° about z and slid by (2, 0, 1) in S2-5: its point (1, 0, 0) lands at (2, 1, 1) on the floor. H = [[0, −1, 0, 2], [1, 0, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1]].
- **The two-link arm,** l₁ = l₂ = 1 (S3–S5):
  - forward: (θ₁, θ₂) = (0°, 90°) puts the hand at (1, 0) + (0, 1) = (1, 1);
  - inverse: target (1, 1), r² = 2, cos θ₂ = 0, θ₂ = ±90°, θ₁ = 45° ∓ 45°: (0°, 90°) and (90°, −90°);
  - Jacobian at (0°, 90°): J = [[−1, −1], [1, 0]]; J (1, 0) = (−1, 1); J (1, −1) = (0, 1); det J = 1;
  - stretched straight (0°, 0°): columns (0, 2) and (0, 1), det J = 0.
- **The flat formulas:** x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂), y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂); cos θ₂ = (r² − l₁² − l₂²) / (2 l₁ l₂); θ₁ = atan2(py, px) − atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂); J = [[−l₁ sin θ₁ − l₂ sin(θ₁+θ₂), −l₂ sin(θ₁+θ₂)], [l₁ cos θ₁ + l₂ cos(θ₁+θ₂), l₂ cos(θ₁+θ₂)]]; det J = l₁ l₂ sin θ₂.
- **The 1 : 0.6 arm** (S4-5 only, *for example*): outer reach 1.6, inner hole 0.4.

---

## S0. Cold open (~0.9 min) *[p. 51]*

**S0.1: Pick up the cup**
- Side view: a table, a cup on it, the two-link arm standing on the table, a camera on a pole looking down.
- The cup's position measured from the camera, from the table's corner and from the gripper: three different sets of numbers for one cup (*for example*).
- Before a robot can reach for anything, it needs a way to translate between them.

*Voiceover (recorded, F01, 29.28 s; cues s1 5.60 · s2 11.76 · s3 15.52 · s4 18.88):*
> Tell a robot: pick up the cup. Simple. But where is the cup? {s1} The camera sees it at one set of coordinates, measured from the camera, along the camera's own axes. {s2} Measured from the corner of the table, it's somewhere else entirely. {s3} And from the robot's gripper, it's somewhere else again. {s4} It's one cup, with three different sets of numbers. Before a robot can reach for anything, it needs a way to translate between them. That's what this video is about.

*Animation, slide S0-1 · Pick up the cup*
- On "robot:" (0.40 s) the side view sets in: grey table, cup, the lilac arm (recurring 4) on the table, a camera on a pole. On "cup." (1.76 s) a survey peg with a blank pennant is pushed in beside the cup (*illustration*); on "where" (4.00 s) a "?" on the pennant.
- **The device: three field readings tied to one peg.** s1 (5.60 s): on "camera" (5.88 s) a frame glyph (recurring 1) at the camera's lens, x pointing down, y right; on "coordinates," (7.28 s) a dashed sight line runs from the lens to the cup and a reading tag hangs on the peg, `(0.6, 0.4)` *for example*; on "axes." (10.56 s) the camera's two arrows flash once.
- s2 (11.76 s): on "corner" (12.40 s) a frame glyph at the table's corner, a second sight line and a second tag, `(1.3, 0.2)`; s3 (15.52 s): on "gripper," (16.48 s) a frame glyph at the gripper, a third sight line and tag, `(−0.1, 0.5)`.
- s4 (18.88 s): on "one" (19.24 s) the sight lines fade and the three tags fan out round the peg, each edged in its observer's mark; on "three" (20.24 s) a small `3` beside them. On "translate" (25.88 s) curved double arrows join the tags pairwise; on "about." (28.76 s) the peg's pennant fills with the cup's outline.

**S0.2: Title and road map**
- The title, *Where Is the Hand?*, and the subtitle *Frames, rotations and the 4 × 4 trick; forward and inverse kinematics; and the Jacobian*.
- A road map of four stops: frames and the matrices between them; four numbers per joint; forward and inverse; how fast the hand moves.

*Voiceover (recorded, F02, 26.72 s; cues s1 1.36 · s2 8.32 · s3 13.60 · s4 22.88):*
> Here's the road. {s1} First, frames: coordinate systems glued to things, and the matrices that translate between them. {s2} Then a recipe that describes any robot arm with four numbers per joint. {s3} Then the two big questions: given the joint angles, where is the hand? And given where you want the hand, what should the joints be? {s4} And finally, how fast the hand moves when the joints do.

*Animation, slide S0-2 · Title and road map*
- On "road." (0.48 s) the title sets in large on the cover panel of a folded map (*illustration*), the subtitle under it.
- **The device: a folded map opening panel by panel** (CSS 3D, each panel hinged on the one before). s1 (1.36 s): on "frames:" (2.24 s) the cover swings left and panel 1 opens: a frame glyph and *frames*; on "matrices" (5.76 s) a 4 × 4 bracket draws beside it.
- s2 (8.32 s): on "recipe" (8.96 s) panel 2 unfolds: four empty slots; on "four" (11.60 s) they fill `θ b a α` one by one.
- s3 (13.60 s): on "questions:" (14.72 s) panel 3 unfolds: two arrows between a dial and a map square; on "hand?" (18.00 s) the arrow dial ⇒ map lights (*forward*); on "joints" (21.76 s) the arrow map ⇒ dial lights (*inverse*).
- s4 (22.88 s): on "fast" (24.16 s) panel 4 unfolds: a velocity arrow at a hand; on "do." (26.16 s) the whole map lies open, title along its top edge, and holds.

---

## S1. Frames: rulers glued to things (~1.7 min) *[pp. 51–52]*

**S1.1: Rulers glued to things**
- A coordinate system is a set of rulers glued to something. One painted on the floor is the fixed frame; one glued to a block is a moving frame, and goes wherever the block goes.
- Sliding the block slides its frame: a translation, adding a vector. Turning the block turns its frame: a rotation.
- The block's pose is the position and direction of its frame, measured in the floor's frame.

*Voiceover (recorded, F03, 35.36 s; cues s1 13.84 · s2 20.28 · s3 24.64):*
> The fix is to think of coordinate systems as rulers glued to things. Paint one on the floor: that's the fixed frame. Glue another to a block: that's a moving frame, and it goes wherever the block goes. {s1} Slide the block, and its frame slides with it. That's a translation: you just add a vector. {s2} Turn the block, and its frame turns too. That's a rotation. {s3} So to say where the block is, and which way it faces, you give the position and the direction of its frame, measured in the floor's frame. Together, those are called its pose.

*Animation, slide S1-1 · Rulers glued to things*
- On "rulers" (2.72 s) the frame glyph (recurring 1) is drawn as what it is: two teal rulers with ticks. On "floor:" (5.52 s) two long rulers are painted along the floor at bottom left, meeting at the benchmark sign (recurring 2), *fixed frame*. On "block:" (8.96 s) the lilac block sets down and two short rulers glue to its corner, *moving frame*; on "goes." (12.80 s) the block's rulers pulse once.
- **The device: a translation done by translating. `xyTranslate`, the video's only one.** s1 (13.84 s): on "Slide" (13.84 s) a ghost of the block stays behind and the block's layer is shifted by the effect, x 0 ⇒ 420 px, y 0 ⇒ −140 px, over 1.6 s (ending by "it." (16.16 s)), its rulers riding with it. On "translation:" (17.28 s) a teal arrow draws from the ghost's corner to the new corner; on "vector." (19.40 s) it is labelled `+ (3, 1)` in floor-ruler units (*for example*; 140 px a unit). The effect hands over to the block's plain position and the ghost fades.
- s2 (20.28 s): on "Turn" (20.28 s) the block turns 35° about its corner (spring) and its rulers turn with it; on "too." (22.24 s) an amber arc between the floor's x ruler and the block's own x ruler, `35°`; on "rotation." (23.68 s) the caption *rotation*.
- s3 (24.64 s): on "where" (25.20 s) a dashed line from the benchmark to the block's corner, its two parts dropping onto the floor's rulers as a reading `(3, 1)`; on "faces," (27.20 s) the 35° arc lights again; on "measured" (30.88 s) the floor's rulers brighten and the block's dim; on "pose." (34.56 s) a card: *pose = where its frame is + which way it points, seen from the floor*.

**S1.2: Two ways to give a point**
- One point, one frame, two ways to give it.
- Cartesian: how far along each of three perpendicular axes, x, then y, then z.
- Spherical: how far away (ρ), how far it tips down from straight up (θ), how far round from the x axis (φ). Same point, different numbers; robots mostly use Cartesian, because they are easy to add.

*Voiceover (recorded, F04, 30.56 s; cues s1 4.00 · s2 12.32):*
> Within one frame, there are two common ways to give a point. {s1} Cartesian coordinates say how far to go along each of three perpendicular axes: x, then y, then z. {s2} Spherical coordinates say how far away the point is, rho; how far it tips down from straight up, theta; and how far round it is from the x axis, phi. Same point, different numbers. Robots mostly use Cartesian, because those are easy to add.

*Animation, slide S1-2 · Two ways to give a point*
- On "point." (3.04 s) a 3-D frame glyph (CSS 3D, x, y, z) and an amber point P above the floor, the benchmark at the origin.
- s1 (4.00 s): on "x," (9.68 s) a dashed leg runs along x from the origin; on "y," (10.40 s) a second leg parallel to y; on "z." (11.28 s) a third straight up to P; the reading `P = (x, y, z)` beside it.
- **The device: the graticule wrapped into a globe. `sphere`, the video's only one.** s2 (12.32 s): on "Spherical" (12.32 s) the legs fade and a flat graticule (meridians and parallels on a map sheet, *illustration*) lies centred on the origin. On "far" (14.16 s) the sheet is wrapped by the effect into a globe whose radius grows until P sits on its surface (about 1.2 s); on "rho;" (15.84 s) a teal radius from the origin to P, `ρ`. On "tips" (17.52 s) an amber arc runs down the meridian from the north pole to P, `θ` on "theta;" (19.36 s); on "round" (21.04 s) an amber arc runs along the equator from the x meridian to P's meridian, `φ` on "phi." (23.20 s). On "Same" (24.56 s) the effect lets go and the globe thins to an outline.
- On "different" (25.60 s) two readings side by side, `(x, y, z)` and `(ρ, θ, φ)`; on "Cartesian," (28.24 s) the left one brightens; on "add." (30.32 s) two Cartesian triples add column by column under it, `(1, 2, 0) + (0, 1, 1) = (1, 3, 1)` *for example*.

**S1.3: A pose takes six numbers**
- A pose takes six numbers: three for where (x, y, z), three for which way.
- The tempting answer, the angles to the three axes, fails: spin a pen about its own length and those angles don't change, yet it faces a different way. They fix only a direction, and only two of them are independent (cos²α + cos²β + cos²γ = 1).
- A full orientation needs three independent numbers: roll, pitch and yaw, or, better for calculation, a 3 × 3 rotation matrix.

*Voiceover (recorded, F05, 38.48 s; cues s1 9.04 · s2 13.52 · s3 28.64):*
> A pose takes six numbers. Three are easy: where, x, y and z. But which way something faces is trickier. {s1} A tempting answer is the angles between the object and the three axes. {s2} But spin this pen about its own length. Its angles to the axes don't change at all, yet the clip has rolled round to the side, so it's clearly facing a different way. Those angles only fix a direction, and only two of them are even independent. {s3} A full orientation needs three independent numbers, like roll, pitch and yaw, or, better for calculation, a three-by-three rotation matrix.

*Animation, slide S1-3 · A pose takes six numbers*
- On "six" (1.08 s) a row of six empty slots; on "x," (4.24 s), "y" (4.72 s) and "z." (5.28 s) the first three fill; on "trickier." (8.04 s) the last three show "?".
- s1 (9.04 s): a grey pen with an amber clip, tilted inside a faint 3-D frame glyph. On "angles" (10.48 s) three dashed arcs from the pen to the x, y and z axes, each with a readout: `60°`, `60°`, `45°` (*for example*).
- **The device: readouts that refuse to move.** s2 (13.52 s): on "spin" (13.84 s) the pen spins half a turn about its own length over about 2.5 s, the clip rolling round to the side, while the three readouts sit inside a thin box and do not flicker. On "don't" (17.40 s) the box pulses once; on "clip" (19.12 s) a dashed ghost of the clip at its old place; on "different" (22.40 s) ghost and clip are marked *different way*. On "direction," (25.20 s) the three readouts fold into one arrow along the pen, *a direction*; on "two" (26.56 s) the third readout greys and `cos²α + cos²β + cos²γ = 1` sets under them.
- s3 (28.64 s): on "roll," (32.32 s), "pitch" (33.04 s) and "yaw," (33.52 s) slots 4–6 fill; on "three-by-three" (36.24 s) the three slots slide together into a teal 3 × 3 grid, `R`.

---

## S2. Rotations and the 4 × 4 trick (~3.4 min) *[pp. 52–55]*

**S2.1: Where the axes go**
- Rotation matrices can be built: start with a frame's two unit arrows, x̂ = (1, 0) and ŷ = (0, 1).
- Turned by θ, x̂ lands at (cos θ, sin θ) and ŷ at (−sin θ, cos θ).
- Stacked as columns, they are the rotation matrix R(θ) = [[cos θ, −sin θ], [sin θ, cos θ]]: the columns of a rotation matrix are where the axes go. Multiplying a point by it turns the point with the frame.

*Voiceover (recorded, F06, 38.00 s; cues s1 10.08 · s2 17.04 · s3 23.76 · s4 30.40):*
> Rotation matrices aren't handed down from above. You can build one. Start with a frame's two unit arrows, one along x and one along y. {s1} Turn the x arrow by an angle theta. Its tip lands at cos theta across and sin theta up. {s2} Turn the y arrow by the same angle. It lands at minus sin theta across, and cos theta up. {s3} Now stack those two results side by side, as the columns of a matrix. That's the rotation matrix. {s4} The columns of a rotation matrix are simply where the axes go. Multiply any point by it, and the point turns with the frame.

*Animation, slide S2-1 · Where the axes go*
- On "build" (3.76 s) a squared grid with a faint unit circle; on "arrows," (6.64 s) x̂ (teal) and ŷ (blue) are drawn on a sheet of tracing paper laid over the grid and pinned at the origin (*illustration*).
- **The device: a turned tracing sheet read off the grid beneath.** s1 (10.08 s): on "theta." (11.84 s) the tracing sheet turns 30° about its pin, carrying both arrows; on "tip" (12.96 s) a plumb line drops from x̂'s tip to the grid's x axis; on "cos" (13.76 s) the reading `cos θ` along the axis; on "sin" (15.52 s) the reading `sin θ` up the plumb line.
- s2 (17.04 s): on "y" (17.44 s) ŷ brightens on the turned sheet; on "minus" (20.16 s) its plumb line falls to the left of the origin, `−sin θ`; on "cos" (22.08 s) `cos θ` up.
- s3 (23.76 s): on "stack" (24.08 s) leader lines run from x̂'s two readings into the first column of an empty bracket on the right, then on "side," (25.84 s) from ŷ's into the second; on "matrix." (29.36 s) `R(θ)` under it.
- s4 (30.40 s): on "where" (32.80 s) the column heads *x̂ goes to*, *ŷ goes to*; on "Multiply" (34.40 s) the sheet turns back to 0° and an amber point is marked on it; on "turns" (36.80 s) the sheet turns to θ again, the point riding along, labelled `R p`.

**S2.2: Up to three dimensions**
- In 3-D, one basic rotation per axis; c = cos θ, s = sin θ.
- Rz(θ) = [[c, −s, 0], [s, c, 0], [0, 0, 1]]: the flat rotation, z left alone. Rx(θ) = [[1, 0, 0], [0, c, −s], [0, s, c]]: the same block, where y and z live; y turns towards z.
- Ry(θ) = [[c, 0, s], [0, 1, 0], [−s, 0, c]]: the minus sign moves to the bottom row, because the axes go round in a cycle (x ⇒ y ⇒ z ⇒ x) and for y the turning pair is z then x. Any orientation can be built by chaining the three.

*Voiceover (recorded, F07, 45.04 s; cues s1 8.64 · s2 15.12 · s3 22.56 · s4 28.00):*
> In three dimensions, there's one basic rotation for each axis. Write c for cos theta and s for sin theta. {s1} Turning about z is the flat rotation again, with z left alone: a one in the corner. {s2} Turning about x uses the same block, moved down to where y and z live. y turns towards z. {s3} Turning about y looks almost the same, but the minus sign has moved to the bottom row. {s4} That's because the axes go round in a cycle: x to y, y to z, z to x. For y, the pair that turns is z then x, in that order, so the sign lands on the other side. Any orientation at all can be built by chaining these three.

*Animation, slide S2-2 · Up to three dimensions*
- On "axis." (3.44 s) an empty 3 × 3 grid at the centre and a small 3-D frame glyph beside it; on "c" (4.88 s) the legend `c = cos θ`, on "s" (6.72 s) `s = sin θ`.
- **The device: one 2 × 2 tile travelling round the 3 × 3 grid.** s1 (8.64 s): on "flat" (10.24 s) a tile `c −s / s c` slides into the grid's top-left, and the frame glyph's x–y plane shades and turns a little; on "one" (13.52 s) a 1 drops into the bottom-right corner and zeros fill the rest: `Rz`.
- s2 (15.12 s): on "same" (16.88 s) the tile lifts; on "moved" (17.84 s) it slides diagonally to the bottom-right and the 1 moves to the top-left; on "turns" (20.72 s) the glyph's y–z plane shades and y swings towards z: `Rx`.
- s3 (22.56 s): on "y" (23.20 s) the tile splits into its four cells, which slide out to the four corners, the 1 settling in the centre; on "minus" (25.44 s) the minus sign hops from the top-right cell to the bottom-left one and turns red: `Ry`.
- s4 (28.00 s): on "cycle:" (29.84 s) a ring of three points x, y, z draws; its arrows light as said: "x" (30.80 s) to y, "y" (31.92 s) to z, "z" (33.04 s) to x. On "pair" (35.44 s) the z ⇒ x arrow stays lit; on "sign" (39.44 s) the red minus pulses once. On "chaining" (43.76 s) `Rz`, `Rx` and `Ry` shrink into a row with × between them.

**S2.3: Order matters**
- Two identical books, lying flat, cover up.
- Book one: 90° about x, then 90° about z: the cover ends up facing you. Book two: 90° about z, then 90° about x: the spine is on top and the cover faces sideways.
- Same two turns, different order, different result: rotation matrices don't commute, A B ≠ B A.

*Voiceover (recorded, F08, 38.08 s; cues s1 7.84 · s2 10.80 · s3 15.52 · s4 21.84 · s5 27.44):*
> One warning: the order of rotations matters. Take two identical books, lying flat, cover up. {s1} Turn the first one 90 degrees about x. {s2} Then 90 degrees about z. The cover ends up facing you. {s3} Now do the same two turns to the second book in the other order. 90 degrees about z first, {s4} then about x. This time the spine is on top and the cover faces sideways. {s5} Same two turns, different order, different result. In matrix language, rotation matrices don't commute: A times B is not B times A.

*Animation, slide S2-3 · Order matters*
- On "books," (5.04 s) two identical books (teal cover, amber spine, lilac pages) lie flat on two floor slabs side by side, each slab carrying a 3-D frame glyph with x pointing at the viewer and z up (turns are about these floor axes, Appendix A); on "up." (7.12 s) *cover up*.
- **The device: twin books turned in CSS 3D.** s1 (7.84 s): on "first" (8.28 s) book one turns 90° about x, a curved arrow round its x axis. s2 (10.80 s): on "z." (12.40 s) it turns 90° about z; on "you." (14.72 s) its cover faces the viewer, *x, then z*.
- s3 (15.52 s): on "second" (17.36 s) book two brightens; on "z" (20.64 s) it turns 90° about z. s4 (21.84 s): on "x." (22.48 s) it turns 90° about x; on "spine" (24.08 s) its spine is on top; on "sideways." (26.36 s) *z, then x*.
- s5 (27.44 s): on "result." (30.08 s) a red ≠ between the two books; on "commute:" (34.08 s) `A B ≠ B A` under it, and on "B" (36.88 s) the two letter cards swap places once.

**S2.4: The 4 × 4 trick**
- Turning a point multiplies (p′ = R p); sliding it adds (p′ = p + t). Chained, the brackets nest: p″ = R₂(R₁ p + t₁) + t₂, worse with every joint.
- The trick: give every point a fourth coordinate, always 1, and build a 4 × 4 matrix H = [[R, t], [0 0 0, 1]]: the rotation top-left, the slide down the last column, 0 0 0 1 along the bottom. It is called a homogeneous transformation.
- H [p; 1] = [R p + t; 1]: one multiplication turns and slides; the 1 at the end picks up the slide. A chain of moves is one product, H₁ H₂ ⋯ Hₙ, in order.

*Voiceover (recorded, F09, 44.08 s; cues s1 12.32 · s2 18.08 · s3 30.16 · s4 38.00):*
> Here's an annoyance. Turning a point is a multiplication, but sliding it is an addition. Chain two moves and you get this: messy, and it gets worse with every joint. {s1} The fix is a small trick. Give every point a fourth coordinate that's always one. {s2} Then build a four-by-four matrix: the rotation in the top-left corner, the slide down the last column, and zero, zero, zero, one along the bottom. It's called a homogeneous transformation. {s3} Multiply it by the point, and out comes the point turned and slid, in one go. The one at the end is what picks up the slide. {s4} Now a whole chain of moves is just one product of four-by-four matrices, multiplied in order.

*Animation, slide S2-4 · The 4 × 4 trick*
- On "multiplication," (2.96 s) `p′ = R p`; on "addition." (5.44 s) `p′ = p + t` under it.
- **The device: brackets nesting until they run off the screen, then one matrix.** On "Chain" (6.64 s) `p″ = R₂(R₁ p + t₁) + t₂`; on "worse" (10.48 s) two more layers of brackets wrap round it, `R₄(R₃(R₂(R₁ p + t₁) + t₂) + t₃) + t₄`, red, running off the right edge.
- s1 (12.32 s): the nest folds away. On "fourth" (15.52 s) the point column `[x, y, z]` gains a fourth cell underneath; on "one." (17.28 s) a gold 1 fills it.
- s2 (18.08 s): on "four-by-four" (18.80 s) an empty 4 × 4 grid; on "rotation" (20.76 s) the teal R block fills its top-left 3 × 3; on "slide" (22.64 s) the blue t fills its last column; the bottom row fills cell by cell on "zero," (24.72 s), "zero," (25.12 s), "zero," (25.52 s) and "one" (26.04 s). On "homogeneous" (28.08 s) the label `H`.
- s3 (30.16 s): on "Multiply" (30.16 s) H × `[p; 1]`; on "turned" (32.88 s) the result's top shows `R p`, on "slid," (33.52 s) `+ t`. On "one" (35.44 s) a thin gold line runs from the point's 1 to the t column: the 1 is what brings the slide in; on "slide." (37.04 s) the result `[R p + t; 1]` settles.
- s4 (38.00 s): on "chain" (38.96 s) a row `H₁ H₂ H₃ H₄`; on "product" (40.56 s) they merge into one `H`; on "order." (43.52 s) a left-to-right arrow under the row.

**S2.5: Worked: turn, then slide**
- A block's frame, turned 90° about z, then slid by 2 along x and 1 up:
  H = [[0, −1, 0, 2], [1, 0, 0, 0], [0, 0, 1, 1], [0, 0, 0, 1]].
- The point one unit along the block's own x axis, [1, 0, 0, 1]: row 1 gives 2, row 2 gives 1, row 3 gives 1.
- So (1, 0, 0) on the block is (2, 1, 1) on the floor: the turn swings the block's x axis round to point along y, the slide lifts it 1 and carries it over by 2.

*Voiceover (recorded, F10, 37.52 s; cues s1 18.32 · s2 20.08 · s3 21.76 · s4 23.44):*
> Let's run one. A block's frame is turned 90 degrees about z, then slid by 2 along x and 1 up. Here's its matrix: the turn in the corner, the slide down the side. Where does the point one unit along the block's own x axis end up? Multiply. {s1} The first row gives 2. {s2} The second gives 1. {s3} The third gives 1. {s4} So the point at 1, 0, 0 on the block is at 2, 1, 1 on the floor. You can see why: the turn swings the block's x axis round to point along y, and the slide lifts it and carries it over by 2.

*Animation, slide S2-5 · Worked: turn, then slide*
- On "turned" (2.48 s) the right-hand H's top-left 3 × 3 fills `0 −1 0 / 1 0 0 / 0 0 1`; on "slid" (4.96 s) its last column `2, 0, 1`; on "matrix:" (8.56 s) the bottom row `0 0 0 1`. On "corner," (10.08 s) the 3 × 3 block is outlined teal, on "side." (11.68 s) the column blue.
- On "point" (13.20 s) the column `[1, 0, 0, 1]` sets beside H; on "Multiply." (17.20 s) an empty answer column after `=`.
- **The device: a reading straightedge moving down the rows.** s1 (18.32 s): a translucent amber straightedge lies across row 1 of H and the point; under it `0·1 + (−1)·0 + 0·0 + 2·1`; on "2." (19.36 s) `2` drops into the answer. s2 (20.08 s): the straightedge slides to row 2, `1·1 + 0·0 + 0·0 + 0·1`; on "1." (21.04 s) `1`. s3 (21.76 s): row 3, `0·1 + 0·0 + 1·0 + 1·1`; on "1." (22.64 s) `1`.
- s4 (23.44 s): left, a 3-D floor frame with the benchmark (recurring 2). On "block" (25.68 s) the block's frame glyph appears at (2, 0, 1), turned 90°, its x arrow along the floor's y; on "floor." (28.08 s) a green dot at its x tip with a dashed drop to the floor, grid reference `(2, 1, 1)`.
- On "swings" (30.88 s) a ghost frame at the origin swings its x arrow from x round to y; on "lifts" (35.20 s) it rises by 1; on "carries" (36.00 s) it slides 2 along x and merges with the block's frame.

---

## S3. Four numbers per joint (~1.8 min) *[pp. 55–56, 58–61]*

**S3.1: A frame on every joint**
- Glue a frame to every link: one at the base, one at the elbow pointing along the first link, one at the hand pointing along the second.
- The hop from base to elbow is one 4 × 4 matrix, T₁; from elbow to hand, T₂.
- Base to hand: multiply the hops in order, T₁ T₂. With six joints, six matrices in a row.

*Voiceover (recorded, F11, 31.12 s; cues s1 5.36 · s2 6.56 · s3 15.92 · s4 22.00):*
> Now apply this to an arm. The idea is to glue a frame to every link. {s1} One at the base. {s2} One at the elbow, pointing along the first link. The hop from the base frame to this one is a single four-by-four matrix: call it T one. {s3} One at the hand, pointing along the second link. The hop from the elbow to the hand is T two. {s4} To get from the base to the hand, multiply the hops in order: T one times T two. With six joints, it's six matrices in a row.

*Animation, slide S3-1 · A frame on every joint*
- On "arm." (1.28 s) the lilac two-link arm (recurring 4), large; on "link." (4.56 s) three empty station rings at the base, the elbow and the hand.
- s1 (5.36 s): on "base." (5.76 s) frame 0 at the base, with the benchmark (recurring 2).
- **The device: sight lines from station to station.** s2 (6.56 s): on "elbow," (7.04 s) frame 1 at the elbow; on "pointing" (7.72 s) its x arrow swings to lie along link 1. On "hop" (9.68 s) a dashed sight line runs from frame 0's origin to frame 1's with a curved hop arrow over it; on "matrix:" (13.20 s) a small 4 × 4 bracket rides the hop; on "T" (14.72 s) it is labelled `T₁`.
- s3 (15.92 s): on "hand," (16.32 s) frame 2 at the hand, x along link 2; on "hop" (18.92 s) the second sight line and hop; on "T" (20.88 s) `T₂`.
- s4 (22.00 s): on "multiply" (23.92 s) the two hops straighten and merge into one arrow from base to hand; on "T" (25.76 s) `T₁ T₂` under it. On "six" (28.16 s) a small inset: six stations in a row, six hops, `T₁ T₂ T₃ T₄ T₅ T₆` (*sketch*).

**S3.2: Four moves per hop**
- Every hop is built from four moves, so four numbers per joint:
  1. turn about the joint's z axis: the joint angle θ;
  2. slide along z: the joint offset b;
  3. slide along the new x axis: the link length a;
  4. twist about that x axis: the twist angle α.
- Always these four, in this order, because each move happens in the frame the previous one left behind. The Denavit–Hartenberg convention (1955) describes almost every robot arm.

*Voiceover (recorded, F12, 40.00 s; cues s1 5.04 · s2 10.40 · s3 15.20 · s4 20.48 · s5 25.52):*
> There's a standard recipe for these hops, and it needs just four numbers per joint. {s1} First, turn about the joint's z axis. That's the joint angle, theta. {s2} Second, slide along z. That's the joint offset, b. {s3} Third, slide along the new x axis. That's the link length, a. {s4} Fourth, twist about that x axis. That's the twist angle, alpha. {s5} Always these four, always in this order, because each move happens in the frame the previous one left behind. It's called the Denavit–Hartenberg convention, from 1955, and it describes almost every robot arm ever built.

*Animation, slide S3-2 · Four moves per hop*
- On "recipe" (0.80 s) a 3-D frame glyph at the left; on "four" (3.20 s) four empty numbered slots along the bottom.
- **The device: one frame making four moves and leaving a ghost at each.** s1 (5.04 s): on "turn" (5.84 s) the frame turns about z (amber spin arrow) and leaves a faint ghost where it was; on "theta." (9.36 s) slot 1: `θ joint angle`.
- s2 (10.40 s): on "slide" (11.12 s) it rises along z, a second ghost left; on "b." (14.24 s) slot 2: `b joint offset`.
- s3 (15.20 s): on "slide" (16.00 s) it moves along its own x; on "new" (16.80 s) a dashed line shows where the old x pointed, from the first ghost, so the new direction is visibly different; on "a." (19.52 s) slot 3: `a link length`.
- s4 (20.48 s): on "twist" (21.28 s) it twists about its x axis (amber spin arrow round x); on "alpha." (24.48 s) slot 4: `α twist angle`.
- s5 (25.52 s): on "order," (27.76 s) the four ghosts light in turn; on "previous" (30.56 s) thin links join each ghost to the next, each move measured from where the last one left the frame. On "Denavit–Hartenberg" (33.20 s) the caption *Denavit–Hartenberg, 1955: four numbers per joint*; on "built." (39.44 s) the four slots close into one row.

**S3.3: The arm as a table**
- The arm becomes a table, one row per joint. For a flat two-link arm the offsets and twists are zero:

  | joint | b | θ | a | α |
  |---|---|---|---|---|
  | 1 | 0 | θ₁ | l₁ | 0 |
  | 2 | 0 | θ₂ | l₂ | 0 |
- Each row makes one 4 × 4 matrix: with no twist, the turn in the corner and the slide down the last column, the link length pointed along the joint angle: (lᵢ cos θᵢ, lᵢ sin θᵢ, 0).
- T₁ T₂'s last column is the hand: x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂), y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂).

*Voiceover (recorded, F13, 37.76 s; cues s1 2.96 · s2 13.44 · s3 24.80):*
> So the whole arm becomes a small table, {s1} one row per joint. For a flat two-link arm, the offsets and twists are all zero. All that's left is each joint's angle, and each link's length. {s2} Each row turns into one four-by-four matrix. With no twist, the turn sits in the corner, and the slide down the last column is the link length, pointed along the joint angle. {s3} Multiply the two, and the last column tells you exactly where the hand is: l one cos theta one, plus l two cos of theta one plus theta two, across; and the same with sines, up.

*Animation, slide S3-3 · The arm as a table*
- **The device: a field-book page whose rows fold out into matrices.** On "table," (2.08 s) a ruled page of a surveyor's field book (*illustration*) with the column heads `joint  b  θ  a  α`.
- s1 (2.96 s): on "row" (3.20 s) rows `1` and `2`; on "zero." (8.40 s) the b and α columns fill with 0s; on "angle," (10.96 s) `θ₁`, `θ₂` in amber; on "length." (12.48 s) `l₁`, `l₂` in lilac.
- s2 (13.44 s): on "matrix." (15.92 s) row 1 lifts off the page and unfolds into a 4 × 4, `T₁`; on "corner," (19.12 s) its top-left `cos θ₁ −sin θ₁ / sin θ₁ cos θ₁` lights teal; on "column" (21.12 s) its last column `l₁ cos θ₁, l₁ sin θ₁, 0` lights blue; on "pointed" (22.84 s) a small arrow of length l₁ at angle θ₁ draws beside it. On "angle." (23.84 s) row 2 unfolds into `T₂` the same way.
- s3 (24.80 s): on "Multiply" (24.80 s) T₁ and T₂ slide together; on "column" (26.56 s) the product's last column opens, green; on "cos" (30.00 s) `x = l₁ cos θ₁ + l₂ cos(θ₁ + θ₂)` writes in term by term, finishing on "across;" (34.80 s); on "sines," (36.40 s) `y = l₁ sin θ₁ + l₂ sin(θ₁ + θ₂)`.

---

## S4. Forward and inverse (~4.5 min) *[pp. 57–66]*

**S4.1: Two questions**
- On one side, the joint angles, the numbers the motors control; on the other, where the hand is in the room.
- Forward kinematics: set the joints, where is the hand? Always easy, always exactly one answer.
- Inverse kinematics: the hand should be there, how should the joints be set? Harder: two answers, one, or none.

*Voiceover (recorded, F14, 30.64 s; cues s1 11.20 · s2 20.24):*
> That formula answers the first of two big questions. On one side are the joint angles, the numbers the motors control. On the other is where the hand is in the room. {s1} Going this way is forward kinematics: I set the joints, where is the hand? It's always easy, and there's always exactly one answer. {s2} Going back is inverse kinematics: I want the hand there, how do I set the joints? That's harder. There may be two answers, or one, or none at all.

*Animation, slide S4-1 · Two questions*
- On "formula" (0.32 s) the hand's formula from S3-3 shrinks to a chip at the top. On "joint" (4.96 s) a lilac card on the left with two dials, `θ₁` and `θ₂`; on "motors" (6.72 s) a small motor icon under each dial. On "room." (10.24 s) a teal card on the right: the map grid (recurring 3) with a green hand dot.
- **The device: dials wired to a map, and a map pin wired back.** s1 (11.20 s): on "forward" (12.32 s) an arrow from the dials to the map, *forward kinematics*; on "set" (14.00 s) the two dials turn and the hand dot moves with them, one dot; on "one" (18.96 s) *one answer*.
- s2 (20.24 s): on "inverse" (21.36 s) an arrow from the map back to the dials, *inverse kinematics*; on "there," (23.76 s) a pin goes into the map. On "two" (27.76 s) each dial shows two ghost needles; on "one," (28.80 s) the pin slides to the edge of reach and the ghosts merge into one; on "none" (29.76 s) the pin slides off the reachable area and the dials grey out, *none*.

**S4.2: Forward: add the arrows**
- For a flat arm, forward kinematics can be seen without matrices: link 1 is an arrow of length l₁ at angle θ₁.
- Link 2 starts at the elbow; its joint angle θ₂ is measured from link 1, so against the floor it points at θ₁ + θ₂. Angles add along the chain.
- The hand is the sum of the arrows: l₁ (cos θ₁, sin θ₁) + l₂ (cos(θ₁ + θ₂), sin(θ₁ + θ₂)), the same answer the matrices gave. A third link adds a third arrow; the hand faces θ₁ + θ₂ + θ₃.

*Voiceover (recorded, F15, 44.16 s; cues s1 4.88 · s2 10.00 · s3 24.48 · s4 37.84):*
> For a flat arm, you can even see forward kinematics without matrices. {s1} Link one is an arrow of length l one, pointing at angle theta one. {s2} Link two is another arrow, starting at the elbow. Its joint angle, theta two, is measured from link one, so compared with the floor it points at theta one plus theta two. Angles add up along the chain. {s3} The hand is just the sum of the two arrows: l one times cos and sin of theta one, plus l two times cos and sin of theta one plus theta two. That's the same answer the matrices gave. {s4} A third link adds a third arrow, and the direction the hand faces is all three angles added together.

*Animation, slide S4-2 · Forward: add the arrows*
- On "flat" (0.48 s) the map grid with the benchmark at the shoulder; a heading readout card at the right, blank.
- **The device: a survey traverse whose bearings add leg by leg.** s1 (4.88 s): on "arrow" (6.00 s) link 1 draws as a lilac traverse leg of length l₁; on "theta" (8.64 s) an amber arc at the shoulder, `θ₁`, and the readout shows `θ₁`.
- s2 (10.00 s): on "elbow." (12.40 s) a second leg draws from the elbow; on "measured" (15.72 s) link 1's direction runs on past the elbow as a dashed extension and the arc `θ₂` opens from it; on "floor" (18.40 s) a dashed level line at the elbow and a wider arc, `θ₁ + θ₂`; on "Angles" (22.20 s) the readout becomes `θ₁ + θ₂`.
- s3 (24.48 s): on "sum" (25.64 s) each leg drops its across part onto the x axis and its up part onto the y axis, two coloured segments per leg; on "cos" (28.32 s) `l₁ (cos θ₁, sin θ₁)` writes in; on "plus" (30.40 s) `+ l₂ (cos(θ₁ + θ₂), sin(θ₁ + θ₂))`, and the segments stack end to end along each axis to the hand's x and y. On "same" (35.52 s) the formula chip from S4-1 slides in beside it with `=`.
- s4 (37.84 s): on "third" (38.00 s) a short third leg from the hand, its arc `θ₃`; on "faces" (41.12 s) the readout becomes `θ₁ + θ₂ + θ₃`; on "together." (43.44 s) a heading arrow at the end of the third leg.

**S4.3: Worked: forward**
- Both links 1 unit long.
- Shoulder at 0°: link 1 lies flat along x, ending at (1, 0). Elbow at 90°: link 2 points straight up.
- Add the arrows: (1, 0) + (0, 1) = (1, 1), the hand. For a real 3-D arm the chaining is the product of the 4 × 4 matrices, one per joint, giving position and orientation together: T = T₁ T₂ ⋯ Tₙ, sometimes called the closure equation.

*Voiceover (recorded, F16, 35.52 s; cues s1 4.16 · s2 10.80 · s3 15.04 · s4 21.28):*
> Let's put numbers in. Both links are one unit long. {s1} Set the shoulder to zero degrees: link one lies flat along x, ending at one, zero. {s2} Set the elbow to 90 degrees: link two points straight up. {s3} Add the arrows: one, zero, plus zero, one, puts the hand at one, one. {s4} For a real arm in three dimensions, the chaining is the product of the four-by-four matrices, one per joint, and the result describes the hand's position and orientation together. That product is sometimes called the closure equation.

*Animation, slide S4-3 · Worked: forward*
- On "numbers" (0.48 s) the map grid (recurring 3) with 1-unit ticks; on "one" (2.64 s) the caption `l₁ = l₂ = 1`.
- s1 (4.16 s): on "zero" (5.12 s) a small shoulder dial reads `0°`; on "flat" (7.52 s) link 1 lies along x; on "one," (9.44 s) the elbow's grid reference `(1, 0)`.
- s2 (10.80 s): on "90" (11.76 s) an elbow dial reads `90°`; on "straight" (13.92 s) link 2 points straight up.
- **The device: head to tail by one tile's width. `uvTranslate`, the video's only one.** s3 (15.04 s): on "arrows:" (15.36 s) the two links come apart into two arrows, each in its own one-unit square tile at the origin, labelled `(1, 0)` and `(0, 1)`. On "plus" (17.32 s) the `(0, 1)` tile is shifted by the effect, u 0 ⇒ 1 (exactly its own width, one unit) over about 0.8 s, so its tail sits on the head of `(1, 0)`. On "one." (20.24 s) a green dot at its head, `(1, 1)`; the effect hands over to the plain tile.
- s4 (21.28 s): on "three" (22.40 s) the flat picture tilts back into a 3-D view (CSS 3D); on "product" (24.60 s) a row of 4 × 4 chips `T₁ T₂ ⋯ Tₙ` sets above the arm; on "joint," (27.28 s) a thin thread ties each chip to its joint. On "orientation" (30.56 s) the hand takes a small frame glyph; on "closure" (34.24 s) the caption `T = T₁ T₂ ⋯ Tₙ`, *the closure equation*.

**S4.4: Inverse: find the triangle**
- A target for the hand; a line from the shoulder to it, of length r.
- Shoulder, elbow and target make a triangle with sides l₁, l₂ and r, all known, so the law of cosines gives the elbow: cos θ₂ = (r² − l₁² − l₂²) / (2 l₁ l₂).
- A triangle on a given base can flip over: two answers, elbow up and elbow down. Then the shoulder follows: θ₁ = atan2(py, px) − atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂), the direction to the target minus the triangle's angle at the shoulder.

*Voiceover (recorded, F17, 42.56 s; cues s1 4.16 · s2 7.68 · s3 28.00 · s4 35.20):*
> Now the hard direction. Here's a target for the hand. {s1} Draw a line from the shoulder to it, of length r. {s2} The shoulder, the elbow and the target make a triangle, with sides l one, l two, and r. All three lengths are known, so the law of cosines gives the angle at the elbow: cos theta two is r squared minus l one squared minus l two squared, over twice l one l two. {s3} But a triangle on a given base can flip over. So there are two answers: elbow up, and elbow down. {s4} Once you've picked one, the shoulder angle follows: the direction to the target, minus the angle the triangle makes at the shoulder.

*Animation, slide S4-4 · Inverse: find the triangle*
- On "target" (2.48 s) a green target goes into the map grid, drawn as a survey trig-point mark (a triangle round a dot).
- **The device: triangulation, then the triangle flipped over its baseline.** s1 (4.16 s): on "line" (4.56 s) a dashed baseline draws from the shoulder to the target; on "r." (6.72 s) it is labelled `r`.
- s2 (7.68 s): on "triangle," (10.40 s) the elbow appears and the triangle shoulder–elbow–target draws in lilac; its sides are labelled as said, on "l" (12.08 s) `l₁`, on "two," (13.28 s) `l₂`, on "r." (13.92 s) `r`. On "known," (15.84 s) each side takes a chain's tick marks, measured. On "cosines" (17.20 s) a small theodolite icon (*illustration*) sets up over the elbow; on "elbow:" (18.80 s) the arc θ₂ lights, measured from link 1's dashed extension. On "cos" (19.92 s) the formula writes in on the right, finishing on "two." (27.12 s).
- s3 (28.00 s): on "flip" (30.00 s) the triangle turns over its baseline (CSS 3D, about the r line), leaving the first as a ghost; on "up," (33.04 s) one is labelled *elbow up*, on "down." (34.16 s) the other *elbow down*.
- s4 (35.20 s): on "picked" (35.60 s) the ghost fades. On "direction" (38.40 s) an amber arc from the x axis to the baseline, `atan2(py, px)`; on "minus" (39.84 s) a second arc, from the baseline back to link 1, is taken away, `− atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂)`; on "shoulder." (41.84 s) the arc that is left, θ₁, lights.

**S4.5: Out of reach**
- Sometimes there is no answer: a target farther than the two links laid end to end can't be reached; the arm stretches straight and falls short.
- If the links have different lengths there is a hole in the middle: a target too close to the shoulder can't be reached either, because the elbow can't fold the hand in that far.
- The reachable workspace is a ring, |l₁ − l₂| ≤ r ≤ l₁ + l₂; inverse kinematics has an answer only inside it. (Drawn with l₁ = 1, l₂ = 0.6, *for example*: ring from 0.4 to 1.6.)

*Voiceover (recorded, F18, 31.28 s; cues s1 2.72 · s2 12.08 · s3 21.60):*
> Sometimes there's no answer at all. {s1} If the target is farther than the two links laid end to end, no triangle can reach it. The arm stretches out straight and still falls short. {s2} And if the links have different lengths, there's a hole in the middle: a target too close to the shoulder can't be reached either, because the elbow can't fold the hand in that far. {s3} So the places a flat two-link arm can reach form a ring. It's the arm's reachable workspace. Inverse kinematics has an answer only inside it.

*Animation, slide S4-5 · Out of reach*
- On "Sometimes" (0.00 s) an arm with links 1 and 0.6 (*for example*) reaches a green target, the triangle shoulder–elbow–target filled as a translucent lilac sheet.
- **The device: the triangle tears when the target leaves the arm's reach. `tear`, the video's only one.** s1 (2.72 s): on "farther" (3.60 s) the target slides outward and the triangle stretches flat; on "end," (5.68 s) a dashed circle of radius 1.6 draws round the shoulder. On "triangle" (6.64 s) the target crosses the circle and turns red, and the sheet tears along a jagged seam from the target's corner (progress 0 ⇒ 1.2 in about 1 s, done by "it." (7.60 s)). On "straight" (9.52 s) the arm points straight at the target; on "short." (11.04 s) the gap between hand and target is marked red.
- s2 (12.08 s): on "different" (13.12 s) the link labels `1` and `0.6` brighten; on "hole" (14.24 s) a dashed inner circle of radius 0.4; on "close" (16.16 s) a red target appears inside it; on "fold" (19.64 s) the elbow folds as far as it can, the hand stopping on the inner circle, short of the target.
- s3 (21.60 s): on "places" (22.04 s) the arm sweeps once round the shoulder, stretched, its hand tracing the outer circle, then folded, tracing the inner; on "ring." (24.72 s) the band between fills teal; on "workspace." (26.88 s) *reachable workspace*; on "inside" (30.40 s) `|l₁ − l₂| ≤ r ≤ l₁ + l₂`.

**S4.6: Worked: inverse**
- Same arm, both links 1, target (1, 1).
- r² = 1 + 1 = 2; cos θ₂ = (2 − 1 − 1) / 2 = 0; θ₂ = ±90°. The direction to the target is 45°, the triangle's angle at the shoulder another 45°: θ₁ = 45° ∓ 45°, so 0° or 90°.
- Answer one: (0°, 90°), the arm of the forward example. Answer two: (90°, −90°). Two arms, one hand position.

*Voiceover (recorded, F19, 43.60 s; cues s1 5.76 · s2 18.80 · s3 29.52 · s4 36.64):*
> Same arm, both links one unit, and the target is the point one, one. {s1} r squared is one plus one, so two. Then cos theta two is two minus one minus one, over two: zero. So the elbow is at plus or minus 90 degrees. {s2} The direction to the target is 45 degrees, and the triangle's angle at the shoulder is another 45. So the shoulder is at either zero or 90 degrees. {s3} Answer one: shoulder at zero, elbow at 90. That's exactly the arm from the forward example. {s4} Answer two: shoulder at 90, elbow at minus 90. Two different arms, one hand position.

*Animation, slide S4-6 · Worked: inverse*
- On "target" (3.12 s) the map grid with 1-unit ticks and a green target; on "one." (4.80 s) its grid reference `(1, 1)`.
- **The device: a computation sheet, and two arms closing a unit square.** s1 (5.76 s): a computation sheet on the right (*illustration*) fills line by line: on "squared" (5.96 s) `r² = 1² + 1² = 2`; on "cos" (9.84 s) `cos θ₂ = (2 − 1 − 1) / 2`; on "zero." (14.48 s) `= 0`; on "plus" (16.60 s) `θ₂ = ±90°`.
- s2 (18.80 s): on "direction" (19.12 s) a dashed baseline from the shoulder to the target and the arc `45°`; on "another" (24.08 s) the triangle's angle at the shoulder, `45°`; on "either" (26.68 s) `θ₁ = 45° ∓ 45° = 0° or 90°`.
- s3 (29.52 s): on "shoulder" (30.64 s) arm one's link 1 draws along x to (1, 0); on "elbow" (31.92 s) link 2 up to (1, 1); caption `(0°, 90°)`. On "forward" (35.12 s), a callback to S4-3: the two tiles `(1, 0) + (0, 1)` flash once beside it.
- s4 (36.64 s): on "shoulder" (37.84 s) arm two's link 1 draws up to (0, 1); on "elbow" (39.12 s) link 2 across to (1, 1); caption `(90°, −90°)`. On "Two" (41.12 s) the two arms are seen together as the four sides of the unit square; on "position." (43.36 s) the target pulses once.

**S4.7: Bigger arms**
- A six-joint arm has no single triangle to draw; two approaches are used.
- Peel the matrices: multiply both sides of T₁ T₂ ⋯ T₆ = target by T₁⁻¹, and the left side no longer depends on θ₁, so solve for it; repeat for θ₂ and on down the chain.
- Or search numerically: guess the joint angles, measure how far the hand misses, nudge the joints to shrink the miss, repeat until close enough. More joints mean more answers: a general six-joint arm can have up to sixteen.

*Voiceover (recorded, F20, 40.48 s; cues s1 6.24 · s2 22.16 · s3 32.00):*
> For a full six-joint arm, there's no single triangle to draw. Two approaches are used. {s1} The first peels the matrices off one at a time. Multiply both sides by the inverse of the first joint's matrix, and the left side no longer depends on theta one, so you can solve for it. Then repeat for theta two, and so on down the chain. {s2} The second is a numerical search. Guess some joint angles, see how far the hand misses, nudge the joints to shrink the miss, and repeat until it's close enough. {s3} Either way, more joints mean more answers. A general six-joint arm can have up to sixteen ways to put its hand in the same place.

*Animation, slide S4-7 · Bigger arms*
- On "six-joint" (0.72 s) a six-link arm (*sketch*); on "triangle" (2.88 s) a faint triangle tries to fit between its joints and dissolves. On "Two" (4.48 s) the screen divides into two cards.
- s1 (6.24 s), left card: `T₁ T₂ T₃ T₄ T₅ T₆ = target`. On "Multiply" (9.76 s) a `T₁⁻¹` card is laid in front of each side; on "inverse" (11.44 s) on the left `T₁⁻¹` and `T₁` meet and fade out together. On "theta" (15.84 s) on the right `θ₁` is ringed, the only unknown there; on "solve" (17.20 s) it turns green. On "repeat" (18.76 s) `T₂⁻¹` meets `T₂` the same way, and on "chain." (21.04 s) a quick cascade down to `T₆`.
- **The device: the miss painted as a slope and walked down. `linearGradient`, the video's only one.** s2 (22.16 s), right card: on "numerical" (23.04 s) a small arm and a green target over a field painted by the effect, amber at the far corner fading to dark green at the target (*illustration*: big miss to small). On "Guess" (24.64 s) a first hand position at the amber side; on "misses," (27.12 s) a red line from it to the target; on "nudge" (28.00 s) the hand steps down the slope, one step at a time, the red line shortening each step; on "enough." (31.12 s) it stops inside a small ring round the target and the gradient fades.
- s3 (32.00 s): on "more" (32.92 s) both cards shrink; on "sixteen" (37.68 s) a 4 × 4 grid of sixteen small arm silhouettes, every hand on the same point (*sketch*), and `up to 16`.

---

## S5. How fast: the Jacobian (~2.2 min) *[pp. 67–74]*

**S5.1: Wiggle one joint**
- The arm at (0°, 90°), both links 1. Freeze the elbow and turn only the shoulder at 1 rad/s: the arm swings round the shoulder, so the tip moves at right angles to the shoulder–tip line: (−1, 1).
- Freeze the shoulder and turn only the elbow: the tip swings round the elbow, at right angles to link 2: (−1, 0).
- Side by side as columns, those two velocities are the Jacobian, J = [[−1, −1], [1, 0]]: one column per joint, what that joint alone does to the hand.

*Voiceover (recorded, F21, 44.88 s; cues s1 9.60 · s2 24.48 · s3 34.64):*
> The last question: when the joints move, how fast does the hand move, and which way? Take the arm at zero and 90 degrees. {s1} Freeze the elbow and turn only the shoulder, at one radian per second. The whole arm swings round the shoulder, so the tip moves at right angles to the line from the shoulder to the tip. Here, that's minus one, one. {s2} Now freeze the shoulder and turn only the elbow. The tip swings round the elbow instead, at right angles to the second link: minus one, zero. {s3} Put those two velocities side by side as columns, and you have the Jacobian matrix. One column per joint: what that joint, alone, does to the hand.

*Animation, slide S5-1 · Wiggle one joint*
- On "fast" (3.52 s) the map grid with the benchmark at the shoulder; on "zero" (7.52 s) the arm at (0°, 90°), elbow at (1, 0), hand at (1, 1); on "degrees." (8.76 s) the tag `(0°, 90°)`.
- **The device: a survey pin through one joint while the other swings.** s1 (9.60 s): on "Freeze" (9.60 s) a pin goes through the elbow; on "shoulder," (11.68 s) the whole arm rocks a few degrees each way about the shoulder; on "radian" (12.96 s) `θ̇₁ = 1 rad/s`. On "swings" (15.44 s) a dashed arc about the shoulder through the tip; on "right" (18.24 s) a dashed shoulder–tip line and a right-angle mark at the tip; on "minus" (22.32 s) a teal arrow at the tip, `(−1, 1)`.
- s2 (24.48 s): on "freeze" (24.80 s) the pin moves to the shoulder; on "elbow." (26.88 s) link 2 rocks about the elbow; on "swings" (28.32 s) a dashed arc about the elbow; on "right" (30.48 s) a right-angle mark against link 2; on "minus" (32.56 s) a blue arrow at the tip, `(−1, 0)`.
- s3 (34.64 s), echoing S2-1's rule that a matrix's columns are where things go: on "side" (35.92 s) the two arrows lift off the tip, stand upright and slide into a bracket side by side; on "Jacobian" (38.40 s) `J = [[−1, −1], [1, 0]]`, column 1 teal, column 2 blue; on "joint:" (41.04 s) the column heads *shoulder*, *elbow*.

**S5.2: Joint speeds in, hand speed out**
- For any pose: J = [[−l₁ sin θ₁ − l₂ sin(θ₁+θ₂), −l₂ sin(θ₁+θ₂)], [l₁ cos θ₁ + l₂ cos(θ₁+θ₂), l₂ cos(θ₁+θ₂)]]; each entry is how fast the hand's x or y changes as one joint turns. Hand velocity = J × joint speeds: v = J θ̇.
- At (0°, 90°): J = [[−1, −1], [1, 0]]. Shoulder only, θ̇ = (1, 0): v = (−1, 1). Shoulder forward, elbow back, θ̇ = (1, −1): v = (0, 1), straight up.
- A controller plans a straight-line move the other way round: pick the hand velocity, solve for the joint speeds. In 3-D, J has six rows: three for how fast the hand moves, three for how fast it turns.

*Voiceover (recorded, F22, 49.44 s; cues s1 15.28 · s2 20.64 · s3 25.76 · s4 41.84):*
> Written out for any pose, the Jacobian looks like this. Each entry is how fast the hand's x or y changes as one joint turns. And the rule is simple: hand velocity equals the Jacobian times the joint speeds. {s1} At our pose, it's just minus one, minus one; one, zero. {s2} Turn only the shoulder, and the hand moves at minus one, one, as before. {s3} Now turn the shoulder forward and the elbow back at the same rate. Multiply, and you get zero, one: the hand moves straight up. That's how a controller plans a straight-line move: pick the hand velocity you want, and solve for the joint speeds. {s4} In three dimensions, the Jacobian has six rows: three for how fast the hand moves, and three for how fast it turns.

*Animation, slide S5-2 · Joint speeds in, hand speed out*
- On "Jacobian" (1.92 s) the general J writes in, mono; on "entry" (4.24 s) its entries light one at a time, the top row on "x" (6.16 s), the bottom row on "y" (6.80 s); on "joint" (8.32 s) column 1 tints teal, column 2 blue. On "rule" (9.84 s) `v = J θ̇` builds: on "velocity" (11.44 s) `v`, on "Jacobian" (12.64 s) `J`, on "speeds." (14.24 s) `θ̇`.
- **The device: two speed faders driving the hand's arrow live, then the arrow driving the faders.** s1 (15.28 s): on "pose," (15.68 s) the general J collapses to `[[−1, −1], [1, 0]]`; a small arm at (0°, 90°) on the right with two vertical faders, `θ̇₁` and `θ̇₂`, both at 0.
- s2 (20.64 s): on "shoulder," (21.44 s) fader 1 rises to 1; on "minus" (23.20 s) the tip's arrow grows to `(−1, 1)`.
- s3 (25.76 s): on "forward" (26.80 s) fader 1 stays at 1; on "back" (28.08 s) fader 2 slides down to −1; on "Multiply," (29.84 s) `J (1, −1)` writes in; on "zero," (31.44 s) `= (0, 1)` and the tip's arrow swings to point straight up, green. On "controller" (35.12 s) the faders dim; on "pick" (37.68 s) the green arrow is set first; on "solve" (39.68 s) the faders slide to `1` and `−1` to match, `θ̇ = J⁻¹ v`.
- s4 (41.84 s): on "six" (44.08 s) J grows downward to six rows; on "moves," (46.64 s) the top three are bracketed *how fast it moves*; on "turns." (48.72 s) the bottom three *how fast it turns*.

**S5.3: Singularity**
- Straighten the arm (0°, 0°): turning the shoulder moves the tip up, (0, 2); turning the elbow also moves it up, more slowly, (0, 1). Both columns point the same way.
- det J = l₁ l₂ sin θ₂ has dropped to 0 (at (0°, 90°) it was 1): there is a direction the hand can't move in at any joint speed, straight out along the arm. This is a singularity.
- Near one, even a small hand movement can demand enormous joint speeds, so controllers steer well clear.

*Voiceover (recorded, F23, 39.12 s; cues s1 2.48 · s2 11.52 · s3 22.32 · s4 31.56):*
> Now straighten the arm out completely. {s1} Turning the shoulder moves the tip up. Turning the elbow also moves the tip up, just more slowly. Both columns point the same way. {s2} The Jacobian's determinant, which for this arm is l one times l two times the sine of the elbow angle, has dropped to zero. At our earlier pose it was one. {s3} That means there's a direction the hand simply can't move in, at any joint speed: straight out along the arm. This is called a singularity. {s4} Near one, even a small hand movement can demand enormous joint speeds, so robot controllers are built to steer well clear.

*Animation, slide S5-3 · Singularity*
- On "straighten" (0.32 s) the arm unfolds to lie straight along x.
- s1 (2.48 s): on "shoulder" (2.96 s) a teal arrow at the tip, `(0, 2)`, straight up; on "elbow" (5.60 s) a blue arrow, `(0, 1)`, shorter; on "columns" (9.36 s) the two arrows slide together onto one line, parallel.
- **The device: a levelling staff that reads the determinant.** s2 (11.52 s): on "determinant," (12.28 s) a surveyor's levelling staff (*illustration*) stands at the right, graduated from 0 to 1, `det J`; on "sine" (16.64 s) `det J = l₁ l₂ sin θ₂`; on "dropped" (18.40 s) the arm replays its last straightening from 90° and the staff's reading falls with it, reaching `0` in red on "zero." (18.88 s); on "one." (21.44 s) a dashed mark at 1, *at (0°, 90°)*.
- s3 (22.32 s): on "direction" (23.28 s) a red arrow from the tip points outward along the arm; on "can't" (24.48 s) it pushes and stops dead; on "straight" (27.12 s) it is struck through; on "singularity." (30.08 s) the label *singularity*.
- **`zoomBlur`, the video's only one.** s4 (31.56 s): the arm is set just short of straight. On "small" (32.80 s) a tiny hand arrow; on "enormous" (34.56 s) two joint-speed bars race up off their scales (*illustration*) and the effect bursts from the elbow (amount 0 ⇒ 60 ⇒ 0 over about 1.6 s). On "steer" (37.84 s) a red keep-out band shades the edge of the reach, and the arm draws back from it.

---

## S6. Outro (~0.6 min)

**S6.1: Recap**
- Every part of a robot carries its own frame; a 4 × 4 matrix gets from one frame to the next.
- Multiply them along the arm, or add the arrows: where the hand is (forward kinematics). Work back from where the hand should be: the joint angles (inverse kinematics), two answers, one or none.
- The Jacobian, one column per joint: how fast the hand moves when the joints do. Takeaway: *Kinematics says where the hand goes; the Jacobian says how fast.*

*Voiceover (recorded, F24, 34.40 s; cues s1 0.48 · s2 8.24 · s3 15.28 · s4 23.92 · s5 29.84):*
> So. {s1} Every part of a robot carries its own frame, and a four-by-four matrix gets you from one frame to the next. {s2} Multiply them along the arm, or just add the arrows, and you know where the hand is: forward kinematics. {s3} Work backwards from where you want the hand, and you find the joint angles: inverse kinematics, with two answers, or one, or none. {s4} And the Jacobian, one column per joint, says how fast the hand moves when the joints do. {s5} Kinematics says where the hand goes; the Jacobian says how fast.

*Animation, slide S6-1 · Recap*
- **The device: S0-2's folded map, reopened with what each panel now holds** (callback S0-2). On "So." (0.00 s) the folded map returns, closed.
- s1 (0.48 s): on "frame," (3.28 s) panel 1 opens: the block with its rulers on the floor's rulers (callback S1-1); on "matrix" (5.12 s) a 4 × 4 bracket beside it.
- s2 (8.24 s): on "arrows," (10.96 s) panel 2: the two traverse legs and their summed arrow (callback S4-2); on "forward" (13.80 s) *forward kinematics*.
- s3 (15.28 s): on "backwards" (15.60 s) panel 3: the triangle and its flipped ghost (callback S4-4); on "two" (21.20 s), "one," (22.32 s) and "none." (23.04 s) three small tags, `2`, `1`, `0`.
- s4 (23.92 s): on "Jacobian," (24.16 s) panel 4: the two column arrows standing in their bracket (callback S5-1); on "fast" (27.28 s) *how fast*. s5 (29.84 s): on "Kinematics" (29.84 s) the green takeaway banner across the open map: *Kinematics says where the hand goes; the Jacobian says how fast.* It holds to the end.

**S6.2: Title card**
- The arm and its frames, faint; the title *Where Is the Hand?*

*Voiceover (recorded, F25, 2.08 s; cues s1 0.80):*
> Now you know {s1} where the hand is.

*Animation, slide S6-2 · Title card*
- On "Now" (0.00 s) the two-link arm and its three frame glyphs, faint, centred on the map grid.
- **The device: a crosshair fix on the hand.** s1 (0.80 s): on "where" (0.80 s) a gold crosshair closes in from the four edges onto the hand; on "hand" (1.12 s) the title *Where Is the Hand?* sets above it; on "is." (1.44 s) the crosshair settles and holds.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/chip-to-grip/OUTLINE.md`, parts 5 and 6). Those that bear on what is shown:
1. **Spherical, not "polar in 3-D".** The source calls (ρ, θ, φ) polar coordinates in 3-D; they are spherical coordinates, and the video uses that name (S1-2).
2. **Orientation is not "the angles with the three axes".** Those are direction cosines: they fix one direction, satisfy cos²α + cos²β + cos²γ = 1 (only two are free), and miss any twist about that direction. A full orientation needs three independent numbers (roll, pitch, yaw) or a 3 × 3 rotation matrix (S1-3). The example readouts 60°, 60°, 45° satisfy the identity (0.25 + 0.25 + 0.5 = 1).
3. **Angle letters.** The source writes Rx(γ), Ry(β), Rz(α), reuses α, β, γ for the angles to the axes, and α again for the DH twist. The screen uses θ for every elementary rotation and keeps α for the DH twist only (S2-2, S3-2).
4. **Denavit–Hartenberg** (the source spells it "Hertenberg"), 1955 (S3-2).
5. **H, cleanly.** The source's example prints H with a stray one-half glyph and "O 1×3"; the screen writes H = [[R, t], [0 0 0, 1]] (S2-4).
6. **Derivation and order, supplied.** The source gives the rotation matrices without derivation and never says rotations don't commute. The video derives the 2-D rotation (S2-1) and shows the two books (S2-3). The books turn about the floor's fixed axes, by +90° (right-hand rule), with the floor's x axis pointing at the viewer and each spine starting towards the viewer: x then z leaves the cover facing the viewer; z then x leaves the spine on top and the cover facing sideways, as recorded (checked by hand).
7. **The DH order** is turn θ about z, slide b along z, slide a along the new x, twist α about it (S3-2).
8. **The source's two-link forward example** gives Px = a₁c₁ + a₂c₂; the product T₁T₂ gives a₂c₁₂ (cos(θ₁ + θ₂)) and Py = a₁s₁ + a₂s₁₂. The screen shows the correct form (S3-3, S4-2).
9. **The source's Jacobian examples are not used.** Its two-link example puts the link length un-rotated in the DH matrices, its product does not follow, and its "Jacobian" has one column; its RRP example has a non-rotation matrix, s₃d₃ for s₂d₃ and a misplaced prismatic column. The video builds its Jacobian on the two-link arm: J = [[−l₁s₁ − l₂s₁₂, −l₂s₁₂], [l₁c₁ + l₂c₁₂, l₂c₁₂]] (S5-1, S5-2).
10. **θ₁ in the inverse solution.** The source takes ± twice and produces four candidate pairs, two false; once θ₂ is chosen, θ₁ = atan2(py, px) − atan2(l₂ sin θ₂, l₁ + l₂ cos θ₂) (S4-4). The source's "geometric" route is algebra; the video uses the law of cosines on the triangle. On screen θ₂ is the joint angle, measured from link 1's extension: the triangle's inside angle at the elbow is 180° − θ₂, which is why the formula has r² − l₁² − l₂² over +2 l₁ l₂.
11. **Jacobian wording.** v is the end-effector's velocity, not "the joint linear velocity"; in 3-D V stacks v and ω, so J is 6 × n (S5-2).
12. **Checked numbers on screen** (all recomputed for this outline): H [1, 0, 0, 1] = [2, 1, 1, 1] (S2-5); (0°, 90°) ⇒ (1, 1) (S4-3); (1, 1) ⇒ r² = 2, cos θ₂ = 0, θ₁ = 45° ∓ 45°, giving (0°, 90°) with elbow (1, 0) and (90°, −90°) with elbow (0, 1) (S4-6); J (0°, 90°) = [[−1, −1], [1, 0]], J (1, 0) = (−1, 1), J (1, −1) = (0, 1), J⁻¹ = [[0, 1], [−1, −1]], det J = 1 (S5-1, S5-2); at (0°, 0°) J = [[0, 0], [2, 1]], columns (0, 2) and (0, 1), det J = 0 (S5-3).
13. **Not from the source,** as recorded: the reachable-workspace ring (S4-5) follows from the triangle; "up to sixteen" (S4-7) is the standard count for a general six-revolute arm (the source says only that there are multiple solutions); the singularity (S5-3) follows from det J = l₁ l₂ sin θ₂.
14. **Illustrations, labelled where they could be mistaken for data:** the survey peg and its reading tags (S0-1, *for example* numbers); the folded map (S0-2, S6-1); the `+ (3, 1)` slide and 35° turn (S1-1); the graticule globe (S1-2); the `(1, 2, 0) + (0, 1, 1)` sum (S1-2); the pen's readouts (S1-3); the tracing sheet (S2-1); the field-book page (S3-3); the six-station inset (S3-1); the theodolite and trig-point mark (S4-4); the 1 : 0.6 arm (S4-5); the computation sheet (S4-6); the six-link arm, the miss gradient and the sixteen silhouettes (S4-7); the levelling staff and the speed bars (S5-3).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms in `narration/main/F*.txt`. None of the `SPOKEN` replacements in `tools/gen-narr.mjs` (R.U.R., Čapek, 8051, RB0, G01 and the rest) occur in this part's script; every form below was written that way in the script. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| θ, θ₁, θ₂ | "theta", "theta one", "theta two" | F06, F07, F12, F13, F15, F17, F19, F20 |
| ρ, φ | "rho", "phi" | F04 |
| α, b, a | "alpha", "b", "a" | F12 |
| cos θ, sin θ | "cos theta", "sin theta" | F06, F07 |
| sin θ₂ (in det J) | "the sine of the elbow angle" | F23 |
| l₁, l₂ | "l one", "l two" | F13, F15, F17, F23 |
| T₁, T₂ | "T one", "T two" | F11 |
| 4 × 4, 3 × 3 | "four-by-four", "three-by-three" | F05, F09, F11, F13, F16, F24 |
| 0 0 0 1 | "zero, zero, zero, one" | F09 |
| 90°, −90°, ±90°, 45° | "90 degrees", "minus 90", "plus or minus 90 degrees", "45 degrees" | F08, F10, F16, F19, F21 |
| (1, 1), (−1, 1), (0, 1) | "one, one", "minus one, one", "zero, one" | F16, F19, F21, F22 |
| r² | "r squared" | F17, F19 |
| 2 l₁ l₂ | "twice l one l two" | F17 |
| 1 rad/s | "one radian per second" | F21 |
| J θ̇ | "the Jacobian times the joint speeds" | F22 |
| [[−1, −1], [1, 0]] | "minus one, minus one; one, zero" | F22 |
| Denavit–Hartenberg, 1955 | "Denavit–Hartenberg", "1955" (numerals, read as a year) | F12 |

## Appendix C: Build plan

A Remotion project in `products/chip-to-grip/part4/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/every-time-round/video` (the current Remotion kit): `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, `src/Board.tsx`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out `src/creusot.tsx` (the Creusot-specific code helper) and replace `src/motifs.tsx`. Recolour `C` to this series' roles (teal #5fd3e0 geometry, blue #6aa9ff second geometry colour, lilac #b39dff body, amber #ffbf5e readings, green #5fd99a target and answer, red #ff6b6b out of reach and singular, gold #e8c35a highlights, grey #c9ced6 scenery and instruments; ground #16181d, text #ebe7e0, dim #8b919c, lines #2c313b). The countdown ring is not needed (no pause beats).
2. **Motifs** (`src/motifs.tsx`) for the recurring elements: `FrameGlyph` (2-D or 3-D, ruler ticks, origin, rotation, label), `Benchmark`, `MapGrid` (extent, unit ticks, grid references), `Arm` (l₁, l₂, θ₁, θ₂ in degrees keyed to time, joint rings, optional ghost and pin). A small `Mat` component for bracketed matrices with per-cell colour and per-cell entry time.
3. **Audio.** Copy `deck/audio/F01.mp3 … F25.mp3` unchanged into `video/public/audio/`. The old deck's sound-effect layer (`deck/sfx`) is not part of the voiceover and is not copied unless asked for.
4. **Timing.** Build `video/src/timing.json` from the 25 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty here) and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F25`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between one voice's end and the next's start (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'10.40s'`, the word's start as written in this outline); a helper `at('triangle,', 10.40)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and to its own layer:
   - `xyTranslate` (S1-1, F03, the block's layer only, 13.84–16.16 s): x 0 ⇒ 420, y 0 ⇒ −140 px, then hand over to the block's plain position;
   - `sphere` (S1-2, F04, the graticule layer only, 14.16–24.56 s): radius grows to ρ in px, `position` at the origin's screen point, slight `rotationX` so the pole tips towards the viewer;
   - `uvTranslate` (S4-3, F16, the `(0, 1)` tile only, 17.32–18.12 s): u 0 ⇒ 1, then hand over to the plain tile;
   - `tear` (S4-5, F18, the triangle sheet only, 6.64–7.60 s): `progress` 0 ⇒ 1.2, `angle` along the seam from the target's corner, moderate `jaggedness`;
   - `linearGradient` (S4-7, F20, the right card's field only, 23.04–31.12 s): `start` at the far corner, `end` at the target, amber ⇒ dark green, under the arm and the path;
   - `zoomBlur` (S5-3, F23, whole frame, about 34.56–36.16 s): `center` at the elbow's UV, `amount` 0 ⇒ 60 ⇒ 0.
   **Their parameters are unchecked;** read each `.d.ts` before building (`xyTranslate` and `uvTranslate` live together in `@remotion/effects/translate`). Test each on a full-size still before building the scene round it.
6. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, no series line, no source pointers, the *for example* / *illustration* / *sketch* labels present); then render to `out/where-is-the-hand.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 15:26.
7. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**As built (storyboard pass, 2026-12-10).** All 25 scenes are in `video/src/scenes/s0.tsx … s6.tsx` on `video/src/motifs.tsx`; `tools/stills.mjs` gives 115 stills and a storyboard runtime of 15:37. The heavy-effect parameters, checked against the `.d.ts` files and on first, middle and last frames of each window:
- `xyTranslate` (F03): as planned, on a 760 × 360 box at (260, 560); the block is drawn at the origin and the effect carries it by (420·p, −140·p) px.
- `sphere` (F04): on a 2 : 1 graticule box centred on the origin; `radius` grows from 0.35 of the full radius to the full radius (never below 1), `position` [0.5, 0.5], `rotationX` −20, `shading` 0.35.
- `uvTranslate` (F16): on a box (2U + 60) wide over the tile row, so u = shift·U / (2U + 60), not 0 ⇒ 1.
- `tear` (F18): `progress` 0 ⇒ 1.2, `angle` 270, `rotation` 18, `jaggedness` 16, on the sheet's box; the sheet fades over the last quarter of the tear.
- `linearGradient` (F20): it replaces its content, so it draws a plain field under the SVG arm and path; it is mounted only inside its window, and its fade is done by mixing both colours towards the card colour (an opacity on the `Fx` breaks HtmlInCanvas).
- `zoomBlur` (F23): as planned, whole frame, `center` at the elbow, `amount` 0 ⇒ 60 ⇒ 0, `samples` 32.

## Appendix D: Decisions

- **Title.** *Where Is the Hand?*, the old deck's title, kept: the recorded voice ends on "where the hand is" (F25). The subtitle is the old deck's own; its series line (*From Chip to Grip · video 4 of 6*) is dropped.
- **Recorded lines that break a rule:** none. F01 ("That's what this video is about") refers only to this video. "The Denavit–Hartenberg convention, from 1955" (F12) names a convention, not people on screen. "The arm from the forward example" (F19) and "as before" (F22) point inside the video. The voice never says "the book", a chapter or another video.
- **Page tags** use the book's printed page numbers, read from the running heads of `material/emb-sys-robots.pdf` with PDFKit: in this range the PDF page is the book page + 6 (e.g. "6.1 Introduction" is on PDF p. 63, book p. 57), not + 8. The section-level tags are exact; slide-level tags in Appendix E are approximate.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere.
  - F01's three pills become reading tags on one survey peg; F02's numbered rows become a folded map opening panel by panel, which S6-1 reopens for the recap.
  - F03's slide uses `xyTranslate`; the frames are drawn as rulers, which is what the voice calls them.
  - F04's two side-by-side 3-D frames become one frame read two ways, the spherical reading on a graticule globe (`sphere`).
  - F05's cards become six slots and three readouts that don't move while the pen spins.
  - F06's rotated arrows sit on a tracing sheet over a grid and are read off it with plumb lines.
  - F07's three matrix cards become one 3 × 3 grid with a 2 × 2 tile travelling round it, so the minus sign's move is seen, not described.
  - F10's row-lighting becomes a straightedge moving down the rows.
  - F11's hops become station-to-station sight lines; F12's four cards become one frame leaving a ghost at each move; F13's table is a field-book page whose rows fold out into matrices.
  - F14 becomes dials wired to a map; F15 a traverse with a heading readout; F16 adds its arrows with `uvTranslate`; F17 is triangulation with a theodolite, the triangle flipped over its baseline.
  - F18 draws the hole with links 1 and 0.6 (*for example*): with equal links, as in the worked arm, the inner radius is 0 and there is no hole to show. The voice says "if the links have different lengths", so the slide uses different lengths throughout.
  - F19 adds a computation sheet and shows the two answers as two sides each of the unit square.
  - F20's peel uses T⁻¹ cards meeting their twins (no perforated tear-off, used in an earlier video); its search walks down a `linearGradient` slope; "sixteen" becomes sixteen silhouettes.
  - F21–F23: a pin through the frozen joint; faders for joint speeds; a levelling staff reading det J; `zoomBlur` for the enormous speeds.
- **Colour.** The series palette (old outline § 10) is kept. Blue there means the controller; this video has no controller on screen, and blue is used, as in the old deck, for the second geometry colour (ŷ, t, the elbow's column).
- **Heavy effects.** All six were allotted to this video and each appears once, where its meaning is the slide's idea: `xyTranslate` a translation, `sphere` spherical coordinates, `uvTranslate` adding arrows head to tail in unit steps, `tear` the triangle that cannot exist, `linearGradient` the miss a numerical search walks down, `zoomBlur` enormous joint speeds.

- **Build deviations (storyboard pass).**
  - The 3-D frames (F04, F10, F12, F16 tilt) are SVG orthographic projections, not CSS 3D; the books (F08) and the folded map (F02, F24) are CSS 3D.
  - F05's pen spins 90° about its own axis while the six slots and the 60°, 60°, 45° readouts stay still.
  - F09's nested expression is revealed through a mask; the arrow from the point's 1 to the t column is straight.
  - F14's reach is a quarter arc on the map, not a full circle; once the target is out of reach the dials show ghost needles only.
  - F17 drops the label on the atan2 arc (it crowded the arm); the formulas are at 36 px.
  - F20's peel shows T₁⁻¹ and T₂⁻¹ in mono with subscripts; the search arm takes the other elbow sign so it stays inside its card, and "guess, measure the miss, nudge, repeat" sits at the card's top right; the sixteen silhouettes are clipped to their cells.
  - F22's general J fades out before the numeric J fades in (no cross-fade).
  - F25's gold crosshair stops below the title.
- **Arm geometry is computed** (`fk`, `ik`, `jac` in `motifs.tsx`), not drawn by eye: l = 1 at (0°, 90°) puts the elbow at (1, 0) and the hand at (1, 1); J there is [[−1, −1], [1, 0]]; inverse kinematics for (1, 1) gives (0°, 90°) and (90°, −90°).

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Book pages (approx.) |
|---|---|---|---|
| F01 | S0.1 | 5.hook | p. 51 |
| F02 | S0.2 | 5.hook (title, road map) | — |
| F03 | S1.1 | 5.1.1 fixed and moving frames | pp. 51–52 |
| F04 | S1.2 | 5.1 Cartesian and "polar" (spherical) | p. 51 |
| F05 | S1.3 | 5.1 orientation (with Check) | p. 51 |
| F06 | S2.1 | 5.2 rotation (derivation is the video's own) | pp. 52–53 |
| F07 | S2.2 | 5.2 Rx, Ry, Rz | pp. 53–54 |
| F08 | S2.3 | 5.2.order (the video's own, from Check) | — |
| F09 | S2.4 | 5.3 homogeneous transformation | p. 55 |
| F10 | S2.5 | 5.3 worked example (the video's own numbers) | p. 55 |
| F11 | S3.1 | 5.4 a frame on every link | pp. 55–56 |
| F12 | S3.2 | 5.4 DH parameters | pp. 55–56 |
| F13 | S3.3 | 5.4 DH table; 6.2 two-link example, corrected | pp. 56, 58–61 |
| F14 | S4.1 | 6.1 forward and inverse | p. 57 |
| F15 | S4.2 | 6.2 planar forward position | p. 58 |
| F16 | S4.3 | 6.2 worked forward; closure equation | pp. 58–61 |
| F17 | S4.4 | 6.3 inverse; 6.3.1 two-link solution, corrected | pp. 62–64 |
| F18 | S4.5 | 6.3 no solution | p. 62 |
| F19 | S4.6 | 6.3 worked inverse (the video's own numbers) | pp. 63–64 |
| F20 | S4.7 | 6.3.2 algebraic method; numerical methods | pp. 62, 65–66 |
| F21 | S5.1 | 6.4 Jacobian (two-link, the video's own) | pp. 67–68 |
| F22 | S5.2 | 6.4 v = J θ̇ | pp. 67–70 |
| F23 | S5.3 | 6.4 singularity (the video's own) | pp. 67–74 |
| F24 | S6.1 | recap | — |
| F25 | S6.2 | end | — |

Not used: Table 6.2's atan2 forms; the source's three kinematics examples as printed (replaced by checked numbers); velocity propagation and the RRP example; the frame-2 Jacobian (²J = ²₀R ⁰J); dynamics (pp. 75–83).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (frame glyph, benchmark, map grid, two-link arm) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | three field readings hung on one survey peg, joined by translation arrows | — |
| S0-2 | a folded map opening panel by panel | — |
| S1-1 | frames as rulers; the block's layer translated by the pixel vector; a bearing from the benchmark | `xyTranslate` |
| S1-2 | three legs to a point; a graticule wrapped into a globe of radius ρ | `sphere` |
| S1-3 | six slots; angle readouts frozen while the pen spins | — |
| S2-1 | a turned tracing sheet read off the grid with plumb lines; leader lines into columns | — |
| S2-2 | one 2 × 2 tile travelling round a 3 × 3 grid; the minus sign hopping; the x–y–z ring | — |
| S2-3 | twin books turned in CSS 3D in opposite orders | — |
| S2-4 | brackets nesting off the screen; the gold 1 bringing the slide column in | — |
| S2-5 | a reading straightedge moving down the rows; the frame replayed: swing, lift, carry | — |
| S3-1 | station-to-station sight lines; hops merging into one | — |
| S3-2 | one frame making four moves, leaving a ghost at each | — |
| S3-3 | a field-book page whose rows fold out into 4 × 4 matrices | — |
| S4-1 | dials wired to a map; a map pin wired back to two, one or no settings | — |
| S4-2 | a traverse whose bearings add leg by leg; parts stacked along the axes | — |
| S4-3 | two unit tiles added head to tail by one tile's width | `uvTranslate` |
| S4-4 | triangulation with a theodolite; the triangle flipped over its baseline; arcs subtracted | — |
| S4-5 | the triangle sheet tearing past full reach; the ring swept out | `tear` |
| S4-6 | a computation sheet; two arms closing a unit square (callback S4-3) | — |
| S4-7 | T⁻¹ cards meeting their twins; a search walking down the miss; sixteen silhouettes | `linearGradient` |
| S5-1 | a pin through one joint while the other swings; arrows standing into a bracket (echo of S2-1) | — |
| S5-2 | speed faders driving the hand's arrow, then the arrow driving the faders | — |
| S5-3 | parallel column arrows; a levelling staff reading det J; a speed burst | `zoomBlur` |
| S6-1 | the folded map reopened with callback pictures (S0-2, S1-1, S4-2, S4-4, S5-1); the banner | — |
| S6-2 | a crosshair fix on the hand | — |
