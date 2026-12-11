# Built for Real
### A rover that sniffs dangerous air, a hand that reads a muscle, fingers that steer their own grip, joints copied from the body, and the workbench that builds them
*An explainer for the student-project and tools pages of N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024), book pp. 101–118 (`material/emb-sys-robots.pdf`, PDF pp. 106–123). Facts and numbers follow the checked notes of the series outline (`products/chip-to-grip/OUTLINE.md`, part 8 and its **Check**), not the source where the two differ (Appendix A).*

A rendered video (Remotion, 1920×1080) of 20 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 20 files `F01.mp3` … `F20.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "video 6 of 6", no "From Chip to Grip", no "as we saw", and no reference to earlier parts (the old outline's part-to-part tags on the rover's boxes are dropped). The screen never says "the book", "the chapter", "the authors", a chapter, section, figure or table number; page tags like *[pp. 104–106]* are production notes only. The recorded voice refers only to "this video" (F02) and to its own earlier frames ("Look at the rover one more time", F19); nothing to leave as an exception (Appendix D).
- **No people beyond the recorded voice.** The robots are real people's published student work: the screen names no one, shows no photo of a project or a person, never says "our lab", and shows no video link. The voice says only "student teams", "the team", "another team", "someone" and "the person waiting safely outside"; those are roles, drawn at most as an object (a handheld unit), never as a figure. The arm, hand, finger and forearm muscles are the subject (grey, as body parts), not people. The warm body the infrared sensor notices is an amber blob.
- **Forward references are dropped** on screen. Nothing promises another video; the source's closing encouragement to readers is not shown.
- **Numbers are the checked ones.** The wheel formula is said and shown as *six wheels, all driven, four steerable*, never "144"; the muscle is *biceps brachii*; every team result is marked *reported* with its sample size; the video's own worked numbers (410 samples, 1,024 levels, the Nyquist check, 0.25 s against 0.3 s) are the old outline's. Anything drawn that is not from the source is labelled: *illustration* (traces, the hum, the haze, the halftone map, the safe band), *for example* (the CO₂ reading, the bit pattern, the G-code arc line), *sketch* (the neural network, the simulator screen, the PIR zones), *illustrative timing* (the Gantt bars).
- **The voiceover is fixed.** Same 20 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (11.36 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "rocker" (8.72 s)*). Nothing is scheduled past a scene's recorded end. This series has no pause beats.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a rocker-bogie keeps on the ground, what each sensor actually measures, what a difference amplifier cancels, what a sample and a 10-bit level are, what a window squeezes to, what moves a state machine, what a force loop holds, where an underactuated finger's pull goes, what a G-code line makes a tool do. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and one callback named as a callback (S6-1 rebuilds S1-4's block diagram).
  - The metaphor world of this video is **a robotics competition pit**: the five stops are five pit bays down an aisle, a hazard line is pit tape, the Gantt bars are strips of tape on the pit whiteboard, the motors go on a weigh-in scale, the timing result is a two-lane timed heat, the tools live in a pit toolbox's foam drawers, and every team result goes up on the scoreboard. Plain diagram motion (a linkage tilting, a waveform drawing, a loop pulsing, a tool path) needs no metaphor. Nothing is borrowed from the other parts' worlds (a household, the human body as a metaphor, a city seen from above, surveying, a helmsman), or from earlier videos' worlds (railway, lab bench, library, hotel, museum, border crossing, control tower, workshop, theatre, weather, post office, bank, garden, harbour).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, plate dispenser or *VERIFIED* stamp; no glow on outliers, no line-to-curve morph; and none of the devices of the two embedded-systems explainers on close topics (no CSS 3D exploded view, no x-ray bar, no onion skinning, no slot reel, no odometer, no nesting dolls, no hinged lid, no Droste zoom, no rack focus, no dolly zoom). Quantization is drawn as bands in a graded bar, never as steps.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `halftone-linear-gradient` (`halftoneLinearGradient`, S1-3): the gas readings on a floor plan, dots largest where the reading was strongest and thinning along the rover's path: the gas, put on a map;
    - `page-turn` (`pageTurn`, S1-5): the Gantt sheet turning over to show the rover's build drawing on the next page: the project comes before the machine;
    - `vibrance` (S2-1): the muscle and its trace coming alive in colour while the muscle is tense, and going muted again when it relaxes;
    - `blur` (S2-2): the band-pass filter's top edge as smoothing, the fine hiss melting off the trace while the burst stays sharp;
    - `lut` (S2-3): a smooth voltage bar graded through a lookup table into flat bands: each measurement mapped to one of a fixed number of levels;
    - `long-shadows` (`longShadows`, S6-1): the flat block diagram's boxes standing up as real parts on the pit table, each casting a long shadow: every box is something you can buy, wire and program.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins and one camera pan). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 11:13.7 of recorded speech (673.68 s over 20 frames), about **11:27** with ~0.65 s per scene for tails and gaps. 7 sections, 20 slides. |
| **Assumed audience** | A technically curious viewer, a first- or second-year engineering or CS student or a maker, who has written a little code and seen a circuit but has not built a robot. No earlier video is assumed: a microcontroller, an H-bridge and a PID loop are each named in one plain line where they appear. |
| **Thesis** | Real robots are every idea of robotics at once. A gas-sensing rover is a body, four kinds of sensors, a microcontroller, motor drivers and motors, a radio and two kinds of control, planned on a chart before it is built. A prosthetic hand turns a millivolt muscle signal into a grip through a chain you can follow block by block: electrodes, a difference amplifier, a band-pass filter, an ADC, an RMS window and a small state machine. Fingers can steer their own grip force with a loop each, and can copy the body: fewer motors than joints, tendons in pairs. The machines that build robots are robots too. |
| **One-line answer** | Every box is something you can buy, wire and program; the rest is deciding what to build. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Rocker-bogie:** a six-wheeled chassis with two linked, freely pivoting frames per side (a rocker for the back wheel, a bogie for the middle and front), so every wheel stays on rough ground without springs.
- **Ultrasonic sensor** (echo timing → distance), **passive infrared (PIR)** sensor (the warmth of a moving body), **gas sensors**, **GPS** (position).
- **Microcontroller:** a whole computer on one chip. **H-bridge:** a motor-driver chip that can spin a DC motor either way. **ZigBee:** a low-power radio link.
- **Reflex:** a fixed rule from a sensor to the motors. **Neural network:** a classifier that learned the gases from examples.
- **Gantt chart:** tasks as bars across a time line.
- **EMG (electromyogram):** the electrical activity of a muscle, recorded from the skin. **Biceps brachii.** **Reference electrode.**
- **Instrumentation amplifier:** takes the difference between two inputs and multiplies it; what is common to both (the mains hum) cancels. **Band-pass filter:** keeps only a band of frequencies (here 10–500 Hz).
- **ADC (analogue-to-digital converter):** measures a voltage at a fixed rate (**sampling rate**) as a number of fixed size (**10-bit**: 1,024 levels).
- **RMS (root mean square):** √(mean of x²) over a window; one number for how hard the muscle works. **Envelope:** the line through those numbers.
- **State machine:** a system that is always in one of a few states, with simple rules to move between them.
- **PID loop:** a loop that compares the force it feels with the force it wants and adjusts, over and over. **Set point:** the target.
- **Underactuation:** fewer motors than joints, on purpose. **Antagonistic tendons:** a pair that pull against each other, like the **flexor** and **extensor** muscles. **Biomimetics:** copying nature.
- **G-code:** a list of moves for a machine tool (`G01` straight line, `G02` clockwise arc, `G03` counter-clockwise). **CNC:** a computer-controlled machine tool. **Encoder:** a sensor that reports where an axis actually is.

### Notation on screen
- **Numbers** with commas: 8,200; 1,024; 300,000. Units with a space: 50 ms, 10–500 Hz, 0.25 s, 3 N, 1 mV.
- **Formulas in captions** are plain and short: `0.05 s × 8,200 = 410 samples`, `RMS = √(mean of x²)`, `2 × 500 = 1,000`, `8,200 ÷ 500 ≈ 16`, `want − feel`, `3 motors < 6 joints`.
- **Bits** in mono, as ten lamps and a line: `1001101100 = 620` (*for example*).
- **G-code** in JetBrains Mono, no ligatures: `G01 X10 Y5`, `G02 X20 Y5 I5 J0`. Coordinates in captions as (10, 5).
- **Team results** always carry *reported* and the sample size, in the same small line.
- **Never more than ~3 lines of prose** on a slide. Lists build one item at a time.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, ink #ebe7e0, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono (ligatures off) for code, bits and formulas. Flat pastel shapes, rounded cards.
- **Colour roles, fixed for the series** (old outline §10, hex values from the deck):
  - **blue** #6aa9ff: the controller and embedded electronics (chip, code, radio, signals in the chip);
  - **amber** #ffbf5e: sensing (sensors, measurements, the EMG trace, the world being read);
  - **lilac** #b39dff: actuation and the body of the robot (motors, links, joints, tendons, the rover's chassis);
  - **teal** #5fd3e0: geometry (the XY grid and tool path, coordinates);
  - **red** #ff6b6b: error, disturbance, failure, things to avoid (mains hum, slip and crack zones, reject tags, the hazard line);
  - **green** #5fd99a: the reference or target (set point, the passband), the checked answer, the takeaway banner;
  - **grey / paper** #c9ced6: natural body parts (arm, hand, finger, muscles), objects (egg, ball, cup, rock) and handheld units; slate #9aa3b5 for cards, the pit furniture and the scoreboard's frame.
- **Machines are flat generic icons,** never logos or product photos. No product names are drawn.
- **The pit is drawn flat:** stalls as simple open boxes with a hanging tag, tape as a coloured strip with a torn end, the toolbox as a slate box with three drawers and foam liners, the scoreboard as a dark panel with a dot-matrix figure. No people, no team names, no logos.
- **The ground stays calm.** The camera moves only where a slide's animation says so.

### Recurring elements
1. **The rover.** One flat six-wheeled rocker-bogie rover, side on (lilac chassis; amber sensors, a blue chip and a blue radio added as they appear). First drawn small in S1-1; full size in S1-2, S1-3; as a block diagram in S1-4; as a build drawing in S1-5; as a block diagram again in S6-1 (callback S1-4); faint behind the title in S6-2.
2. **The chain strip.** Seven small boxes along the top of every slide in S2 (S2-1 to S2-6): *electrodes* (amber) → *amplifier* → *filter* → *ADC* → *RMS window* → *state machine* (blue) → *motors* (lilac). The box the slide is about is lit, the rest dim; in S2-6 all seven light left to right.
3. **The scoreboard.** A small dark panel at the lower right that shows one team result at a time, with *reported* and its sample size on a second line. It appears for three results only: S1-4 (98 % gas named correctly, on average), S2-6 (about 96 % of grasps succeeded; 5 people, 4 sessions × 20 grasps) and S3-1 (16 of 16 grasp types; 4 able-bodied volunteers).
4. **The stop tags.** The five pit-bay tags of S0-2, shrunk to a strip in the top-right corner: *1 a rover for dangerous air*, *2 reading a muscle*, *3 smarter fingers*, *4 copying the body*, *5 the workbench*. The current one lights at the start of each section (S1-1, S2-1, S3-1, S4-1, S5-1); the strip clears in S6-1.

### Running examples (all from the source, numbers as checked)
- **The gas-sensing rover:** a six-wheeled rocker-bogie (all six driven, four steerable); an ultrasonic sensor, a PIR sensor, gas sensors (CO₂, LPG, alcohol vapour), GPS; a microcontroller driving six DC motors through H-bridge drivers; a ZigBee link to a handheld unit; a reflex for obstacles and a small neural network that names the gas (98 % average accuracy, reported); planned over six months in four tasks.
- **The EMG hand's chain:** electrodes on the biceps brachii and a reference electrode; an instrumentation amplifier (gain 100, common-mode hum rejected about 300,000 times, i.e. 110 dB); a band-pass filter, 10–500 Hz; a 10-bit ADC at 8,200 samples a second (1,024 levels; above the 1,000 a second the 500 Hz edge needs); 50 ms windows of 410 samples, each reduced to its RMS; a four-state machine (open, intent detected, closing, holding); grip in about 0.25 s against about 0.3 s for a human hand; stable grip = 3 N or more on at least two of six glove sensors; about 96 % of grasps succeeded (5 people, 4 sessions of 20, reported).
- **The egg:** gripped too gently it slips, too hard it cracks (S3-1); one of the shapes the underactuated hand wraps (S4-1).
- **Two G-code lines:** `G01 X10 Y5`, a straight line from (0, 0) to (10, 5); `G02 X20 Y5 I5 J0` (*for example*), a clockwise arc from (10, 5) to (20, 5) about (15, 5), over the top through (15, 10).

---

## S0. Cold open (~0.9 min) *[pp. 101, 106–108]*

**S0.1: A hand you think closed**
- A grey upper arm, and beside it a lilac artificial hand, joined by a thin wire through a small blue box.
- Before a muscle moves, it fires: a tiny electrical signal, strong enough to be read through the skin.
- Read the signal, decide what it means, drive a motor: the hand closes around a cup.
- That takes nearly every idea in robotics at once: sensing, a small computer, motors and feedback.

*Voiceover (recorded, F01, 31.36 s; cues s1 4.08 · s2 11.36 · s3 18.48):*
> Picture a hand that closes when you think about closing it. {s1} Before a muscle moves, it fires: a tiny electrical signal, strong enough to be read through the skin. {s2} Read that signal, decide what it means, drive a motor, and an artificial hand closes around a cup. {s3} Building something like that takes nearly every idea in robotics at once: sensing, a small computer, motors and feedback. So here are some real robots, taken apart piece by piece.

*Animation, slide S0-1 · A hand you think closed*
- On "Picture" (0.00 s) the grey upper arm sets in from the left; on "hand" (0.48 s) the open lilac hand on the right, with the thin wire and the small blue box between them. Nothing else moves.
- **The device: the twitch that leads the move.** s1 (4.08 s): a short time strip under the arm (*illustration*) with two rows, *electrical* (amber) and *movement* (grey). On "fires:" (5.92 s) an amber burst draws on the electrical row while the movement row stays flat; on "signal," (8.16 s) the movement row only now begins to rise, and a bracket between the two onsets reads *first*. On "skin." (10.32 s) two amber electrode dots sit on the biceps.
- s2 (11.36 s): the burst leaves the electrodes as a pulse along the wire. On "Read" (11.36 s) it reaches the blue box, which lights; on "decide" (12.68 s) a small tick inside the box; on "motor," (14.60 s) the pulse runs on to the wrist; on "closes" (16.56 s) the fingers curl round a grey cup, settled by "cup." (17.60 s).
- **A pit parts tray.** s3 (18.48 s): on "Building" (18.48 s) a four-compartment parts tray slides in under the drawing. Each part lifts off the drawing into its compartment as it is said, with its label: on "sensing," (23.04 s) the electrode dots (amber); on "computer," (24.16 s) the blue box; on "motors" (25.12 s) a lilac motor from the wrist; on "feedback." (25.92 s) a small blue arrow from fingertip back to the box. On "piece" (30.24 s) the tray's edge label reads *taken apart, piece by piece*.

**S0.2: Title and road map**
- The title, *Built for Real*, and the subtitle *student-built robots, taken apart*.
- Five stops: a rover for dangerous air; reading a muscle; smarter fingers; copying the body; the workbench.

*Voiceover (recorded, F02, 22.88 s; cues s1 3.60 · s2 7.76 · s3 12.08 · s4 14.88 · s5 17.92):*
> Student teams have built every robot in this video. {s1} First, a rover that goes where the air might be poisonous. {s2} Then, the hand: how a muscle's signal becomes a grip. {s3} Fingers that control their own squeeze. {s4} Hands and fingers that copy the human body. {s5} And finally, the workbench: the tools and machines that robots are built with.

*Animation, slide S0-2 · Title and road map*
- On "Student" (0.00 s) the title sets in, centred; on "built" (1.20 s) the subtitle under it; on "video." (2.48 s) both lift to the top third.
- **The device: a walk down the pit aisle.** s1 (3.60 s): a row of five pit bays (flat open stalls, each with a hanging tag, no people, *illustration*) stretches wider than the screen, and the camera pans along it one bay per stop, each bay's icon and tag lighting as it is named: on "rover" (4.48 s) bay 1, a rover, *a rover for dangerous air* (blue); s2 on "hand:" (8.56 s) bay 2, an arm and hand, *reading a muscle* (amber); s3 on "Fingers" (12.08 s) bay 3, a fingertip on an egg, *smarter fingers* (blue); s4 on "Hands" (14.88 s) bay 4, a finger with two tendons, *copying the body* (lilac); s5 on "workbench:" (19.04 s) bay 5, a toolbox, *the workbench* (blue).
- On "machines" (20.72 s) the camera pulls back until all five bays are in view; on "built" (22.08 s) their five tags lift off and shrink into the strip of stop tags in the top-right corner (recurring 4).

---

## S1. A rover for dangerous air (~2.7 min) *[pp. 104–106]*

**S1.1: The job**
- Someone needs to know whether a building or tunnel is full of dangerous gas, and which gas, without walking in.
- A small rover goes in instead: it drives on its own, sniffs the air, and radios back what it found and exactly where, to a handheld unit outside.

*Voiceover (recorded, F03, 24.40 s; cues s1 3.40 · s2 11.52 · s3 14.40):*
> The first robot has a job nobody wants. {s1} Someone needs to know whether a building or a tunnel is full of dangerous gas, and which gas it is, without walking in to find out. {s2} So a small rover goes in instead. {s3} It drives around on its own, sniffs the air, and radios back what it found, and exactly where, to a handheld unit carried by the person waiting safely outside.

*Animation, slide S1-1 · The job*
- On "first" (0.32 s) stop tag 1 lights (recurring 4). On "job" (1.44 s) a side cutaway of a building with a tunnel mouth (*illustration*); a grey handheld unit on a post outside it.
- s1 (3.40 s): on "dangerous" (6.64 s) a faint amber haze fills the interior; on "which" (8.00 s) three small grey "?" tags drift in it.
- **The device: the hazard line only the robot crosses.** On "without" (9.36 s) a strip of red-and-black pit tape draws across the doorway, *people stop here*. s2 (11.52 s): on "rover" (12.40 s) the rover (recurring 1, small) rolls up to the tape; on "instead." (13.48 s) it passes under it, the tape lifting and springing back.
- s3 (14.40 s): on "drives" (14.52 s) its path draws behind it as a dotted line through the haze; on "sniffs" (16.08 s) it stops and a small amber reading chip pops above it; on "radios" (17.28 s) a dashed radio link draws from the rover out to the handheld; on "where," (19.76 s) the handheld's screen shows a pin and *CO₂ · here* (*for example*).

**S1.2: A body for rough ground**
- A rocker-bogie, the kind of chassis planetary rovers use. Each side has two linked frames that pivot freely: a rocker carrying the back wheel, a bogie carrying the middle and front wheels.
- Over a rock the frames tilt and that wheel climbs, while the other wheels stay pressed to the ground. No springs.
- Six wheels, every one driven by its own motor, four of them steerable, so it can turn on the spot. (The source's wheel formula 6×6×4 is notation, not a product: Appendix A.)

*Voiceover (recorded, F04, 30.72 s; cues s1 6.00 · s2 15.28 · s3 23.76):*
> Start with the body. It's a rocker-bogie, the same kind of chassis planetary rovers use. {s1} Each side has two linked frames: a rocker carrying the back wheel, and a bogie carrying the middle and front wheels. Both pivot freely. {s2} When a wheel meets a rock, the frames tilt and that wheel climbs, while the other wheels stay pressed to the ground. No springs needed. {s3} Six wheels, every one driven by its own motor, and four of them steerable, so it can even turn on the spot.

*Animation, slide S1-2 · A body for rough ground*
- On "body." (0.72 s) the rover's lilac chassis grows to full size, side on, on a flat strip of taped test field; on "rocker-bogie," (1.92 s) its name; on "planetary" (4.16 s) a small caption *the layout planetary rovers use*.
- s1 (6.00 s): on "rocker" (8.72 s) the rocker frame lights with the back wheel; on "bogie" (10.72 s) the bogie lights with the middle and front wheels; on "pivot" (13.84 s) small turning arrows show at both pivot pins.
- **The device: six contact lamps.** s2 (15.28 s): a small green lamp sits where each wheel touches the ground. On "rock," (16.24 s) a grey rock slides in before the front wheel; on "tilt" (17.44 s) the bogie tips about its pin; on "climbs," (18.72 s) the front wheel rides up onto the rock, the rocker easing too (the linkage solved, not swapped); on "stay" (20.52 s) all six lamps are still green, and they never blink; on "springs" (22.32 s) a struck-through spring, *no springs*.
- s3 (23.76 s): the camera tilts up to a top view. On "wheels," (24.08 s) the six wheels; on "driven" (25.44 s) a lilac motor dot on each; on "four" (27.36 s) steering arcs on the four corner wheels; on "turn" (29.64 s) the corner wheels angle and the rover turns a quarter turn on the spot. Caption: *six wheels, all driven, four steerable*.

**S1.3: Its senses**
- An ultrasonic sensor sends a click and times the echo: how far the nearest obstacle is.
- A passive infrared (PIR) sensor notices the warmth of a moving body: a person trapped inside.
- Gas sensors, each sensitive to different gases: carbon dioxide, cooking gas (LPG), alcohol vapour.
- A GPS receiver: every reading comes with a position, so the gas can be put on a map.

*Voiceover (recorded, F05, 29.84 s; cues s1 2.00 · s2 9.44 · s3 16.64 · s4 24.00):*
> Next, its senses. {s1} An ultrasonic sensor sends out a click and times the echo, so the rover knows how far away the nearest obstacle is. {s2} A passive infrared sensor notices the warmth of a moving body, so it can report if a person is trapped inside. {s3} A set of gas sensors, each sensitive to different gases, like carbon dioxide, cooking gas and alcohol vapour. {s4} And a GPS receiver, so every reading comes with a position, and the gas can be put on a map.

*Animation, slide S1-3 · Its senses*
- On "senses." (0.92 s) the rover (recurring 1) in the centre, with four empty amber sockets on its deck.
- **The device: each sensor's physics, drawn as it works.** s1 (2.00 s): on "ultrasonic" (2.16 s) a two-can module clips into the first socket; on "click" (4.00 s) an arc runs out to a grey wall; on "echo," (5.20 s) it comes back, and the out-and-back trip draws as a time bar, *time there and back → distance*; on "obstacle" (8.24 s) the wall gets a distance bracket. s2 (9.44 s): on "passive" (9.72 s) a small dome clips in and its view fans into alternating zones (*sketch*); on "warmth" (11.92 s) a warm amber blob drifts across them and each zone edge it crosses flickers; on "person" (14.72 s) a small *person?* flag goes up.
- s3 (16.64 s): on "gas" (17.12 s) three small sensor cans clip in; each lights as its gas is named: "carbon" (20.48 s) *CO₂*, "cooking" (21.64 s) *LPG*, "alcohol" (22.64 s) *alcohol vapour*.
- **`halftoneLinearGradient`, the video's only one: the gas on a map.** s4 (24.00 s): on "GPS" (24.24 s) a receiver clips into the last socket and the view lifts to a floor plan seen from above (*illustration*), with the rover's dotted path from S1-1; on "every" (25.92 s) each reading along the path gets a coordinate pin; on "position," (27.20 s) the halftone gradient spreads over the plan from the pins, its dots largest where the reading was strongest and thinning along the path; on "map." (29.36 s) a caption *where the gas is*, and the effect settles.

**S1.4: Brain, muscles and a voice**
- The sensors feed a microcontroller, a whole computer on one chip. It drives six DC motors, one per wheel, through motor-driver chips: H-bridges that spin each motor either way.
- A low-power radio link, ZigBee, carries the readings and the position to the handheld unit.
- Two pieces of control on top: obstacle avoidance as a simple reflex (something close ahead, steer away), and a small neural network that learned to name the gases from examples, 98 % accurate on average (reported).

*Voiceover (recorded, F06, 39.36 s; cues s1 2.32 · s2 15.20 · s3 21.44):*
> Now the brain and muscles. {s1} The sensors feed a microcontroller, a whole computer on one chip. It drives six DC motors, one per wheel, through motor-driver chips: H-bridges that can spin each motor either way. {s2} A low-power radio link, called ZigBee, carries the readings and the position out to the handheld unit. {s3} And two pieces of control on top. Avoiding obstacles is a simple reflex: something close ahead, steer away. And naming the gas is a job for a small neural network, which learned to tell the gases apart from examples. The team reported 98 per cent accuracy, on average.

*Animation, slide S1-4 · Brain, muscles and a voice*
- On "brain" (0.56 s) the rover's outline (recurring 1) fades back to a faint ghost on a slate pit board.
- **The device: the wiring harness plugged up.** s1 (2.32 s): the block diagram builds on the board, each block joined by a cable whose connector pushes home with a small click-flash: on "sensors" (2.48 s) the amber sensor block; on "microcontroller," (3.36 s) the blue chip, the sensors' cable plugging into it; on "motors," (8.48 s) six lilac motor blocks; on "motor-driver" (10.32 s) two lilac driver blocks plugged in between chip and motors; on "either" (13.92 s) each motor's rotation arrow flips direction once, and back.
- s2 (15.20 s): on "radio" (15.92 s) a blue radio block plugs into the chip; on "ZigBee," (17.12 s) its name; on "carries" (17.92 s) small packets marked *reading* and *position* hop along a dashed link to a grey handheld at the right edge.
- s3 (21.44 s): on "Avoiding" (24.16 s) the shortest path through the diagram lights red, from the ultrasonic block through the chip straight to the steering motors, *reflex: something close ahead, steer away*; on "steer" (28.16 s) it pulses once. On "neural" (31.84 s) a small three-layer network (*sketch*) sits beside the chip, gas-sensor readings in, a gas name out; on "examples." (34.72 s) its grey connections settle into fixed weights.
- On "reported" (36.44 s) the scoreboard (recurring 3) slides in at the lower right: *98 %* and, under it, *gas named correctly, on average · reported*.

**S1.5: Six months on a chart**
- The team planned the build on a chart six months wide, in four tasks: design and build (the computer model, body, motors, sensors, GPS, radio); test each part on its own; navigation (flowchart, code, trials somewhere new); communications (readings and position to the handheld).
- A robot is a project before it is a machine. The plan, with time for things going wrong, matters as much as the parts.

*Voiceover (recorded, F07, 36.48 s; cues s1 5.96 · s2 13.60 · s3 18.24 · s4 24.40 · s5 28.80):*
> None of this was built in one go. The team planned it on a chart, six months wide. {s1} First, design and build: the computer model, the body, the motors, the sensors, GPS and the radio. {s2} Then test each part on its own, before trusting it inside the whole. {s3} Then navigation: a flowchart, the code, and trials somewhere the robot had never seen. {s4} And finally, getting the readings and the position out to the handheld. {s5} A robot is a project before it's a machine. The plan, with time for things going wrong, matters as much as the parts.

*Animation, slide S1-5 · Six months on a chart*
- On "chart," (3.72 s) a pit whiteboard with a ruled grid; on "six" (4.36 s) six column heads, *month 1* … *month 6*.
- **The device: bars laid as strips of tape.** Each task's bar is pulled across the board like a strip of coloured tape, torn off at its end (*illustrative timing*). s1 (5.96 s): on "design" (6.64 s) bar 1 (months 1–3), and its sub-tasks pin along it as they are said: on "model," (8.56 s) *CAD model*, on "body," (9.20 s) *body*, on "motors," (9.92 s) *motors*, on "sensors," (10.64 s) *sensors*, on "GPS" (11.60 s) *GPS*, on "radio." (12.72 s) *radio*. s2 (13.60 s): on "test" (14.16 s) bar 2 (months 2–4), overlapping bar 1. s3 (18.24 s): on "navigation:" (18.72 s) bar 3 (months 3–5), *flowchart · code · trials somewhere new*. s4 (24.40 s): on "readings" (25.88 s) bar 4 (months 5–6), *readings and position → handheld*.
- **`pageTurn`, the video's only one: the plan is the page before the machine.** s5 (28.80 s): on "project" (29.76 s) the whiteboard sheet's corner lifts and the page turns over to the left, like a pad on a spiral binding; under it, on the right-hand page, the rover's build drawing (recurring 1, as a blueprint). The turn is done by "machine." (31.17 s).
- On "wrong," (33.92 s) a red-hatched block of spare time sets at the end of the plan on the left-hand page, *time for things going wrong*; on "parts." (35.76 s) the two pages settle level, the plan and the machine the same size.

---

## S2. Reading a muscle (~3.6 min) *[pp. 106–111]*

**S2.1: A whisper from the muscle**
- Every time a muscle tightens, its fibres fire electrically, and a little of that reaches the skin.
- Two small electrodes on the skin over the biceps (biceps brachii, the big muscle at the front of the upper arm), and a reference electrode nearby.
- Tense the muscle and the signal bursts into life; relax, and it goes quiet. The recording is an electromyogram, EMG.
- It is tiny, around a millivolt, and buried in hum picked up from the mains wiring.

*Voiceover (recorded, F08, 34.48 s; cues s1 8.24 · s2 16.80 · s3 27.20):*
> Now the hand. Every time a muscle tightens, its fibres fire electrically, and a little of that reaches the skin. {s1} So: two small electrodes on the skin over the biceps, the big muscle at the front of the upper arm, and a reference electrode nearby. {s2} Tense the muscle and the signal bursts into life. Relax, and it goes quiet. This recording is called an electromyogram, or EMG. {s3} The trouble is that it's tiny, around a millivolt, and it's buried in the hum picked up from the mains wiring all around us.

*Animation, slide S2-1 · A whisper from the muscle*
- On "hand." (0.56 s) stop tag 2 lights, and the chain strip (recurring 2) draws along the top, seven dim boxes; the first, *electrodes*, lights amber. On "muscle" (2.24 s) a grey upper arm, side on; on "fire" (4.32 s) faint amber sparks run along the muscle's fibres; on "skin." (7.20 s) they reach the skin line and fade.
- s1 (8.24 s): on "electrodes" (9.60 s) two amber electrode discs on the biceps; on "biceps," (11.20 s) the label *biceps brachii*; on "reference" (14.72 s) a third disc nearer the elbow, *reference*.
- **`vibrance`, the video's only one: the muscle comes alive.** s2 (16.80 s): a long amber trace runs right from the electrodes, nearly flat, the whole picture muted. On "bursts" (18.64 s) the trace bursts, and vibrance lifts the muscle and the trace to full colour for as long as the burst lasts; on "Relax," (20.16 s) the vibrance drains back and the trace is quiet by "quiet." (21.52 s). On "electromyogram," (24.00 s) the label *electromyogram (EMG)*.
- **The device: a whisper under the hum.** s3 (27.20 s): on "tiny," (28.56 s) the camera pushes into a quiet stretch of the trace, with a small scale tag *about 1 mV*; on "buried" (31.04 s) a red wave (*hum from the mains*, *illustration*) rises over it until the amber trace shows only through the red; on "wiring" (33.04 s) a small mains plug at the red wave's end.

**S2.2: Amplify, then filter**
- Two jobs: make the signal bigger, and cleaner.
- Both electrodes pick up almost the same hum, but only one sits over the busiest part of the muscle. An instrumentation amplifier takes the difference and multiplies it by 100; what is common to both cancels. This one rejects the hum about 300,000 times over (110 dB).
- A band-pass filter keeps 10–500 Hz, where muscle signals live: below is slow drift from the electrodes moving, above is hiss.

*Voiceover (recorded, F09, 39.60 s; cues s1 4.96 · s2 13.68 · s3 27.44):*
> Two jobs come next: make the signal bigger, and make it cleaner. {s1} Here's the trick. Both electrodes pick up almost exactly the same hum, but only one sits right over the busiest part of the muscle. {s2} So an instrumentation amplifier takes the difference between them and multiplies it by 100. Anything common to both, like the hum, cancels. This one rejects it by a factor of about 300,000. {s3} Then a band-pass filter keeps only frequencies between 10 and 500 hertz, where muscle signals live. Below that is slow drift from the electrodes moving. Above it is hiss.

*Animation, slide S2-2 · Amplify, then filter*
- On "Two" (0.00 s) the chain strip lights *amplifier* and *filter*; on "bigger," (2.64 s) a small tag *bigger*; on "cleaner." (3.92 s) a second tag *cleaner*.
- **The device: subtraction made visible.** s1 (4.96 s): two traces, stacked (*illustration*): on "Both" (6.24 s) each carries the same red hum; on "only" (10.16 s) the upper one also carries the amber burst, *over the muscle*. s2 (13.68 s): on "difference" (16.32 s) the lower trace flips upside down, *minus*, and slides up onto the upper; on "100." (18.64 s) the combined trace stretches tall, *× 100*; on "cancels." (22.28 s) the red hum on the two meets and fades out, leaving only the amber burst.
- On "300,000." (25.60 s) a ratio tag: a red hairline for the hum beside the tall burst, *common hum rejected about 300,000 times over*.
- **`blur`, the video's only one: the top of the band as smoothing.** s3 (27.44 s): a frequency strip under the trace, 1 Hz to 10 kHz on a log scale; on "10" (30.80 s) and "500" (31.56 s) the passband's two edges drop in and the band between them fills green; the trace above now shows (*illustration*) a slow wander and a fine fuzz. On "Below" (34.48 s) the strip's low zone lights *slow drift* and the trace's wander levels to a flat baseline; on "Above" (37.84 s) the high zone lights *hiss* and a blur, masked to the fuzz, melts it away by "hiss." (38.88 s), while the burst stays sharp.

**S2.3: Into numbers**
- A microcontroller needs numbers, so an analogue-to-digital converter measures the signal 8,200 times a second.
- Each measurement is a 10-bit number: ten on-off bits, 1,024 levels from the lowest voltage to the highest.
- Fast enough? Sample at more than twice the highest frequency kept: the filter stops at 500 Hz, so more than 1,000 a second; 8,200 is comfortably above.

*Voiceover (recorded, F10, 36.64 s; cues s1 4.96 · s2 11.68 · s3 21.04):*
> A microcontroller can't work with a wavy voltage. It needs numbers. {s1} So an analogue-to-digital converter measures the signal 8,200 times every second. {s2} Each measurement becomes a 10-bit number: ten on-off bits, which gives 1,024 possible levels from the lowest voltage to the highest. {s3} Is that fast enough? The rule of thumb says you must sample at more than twice the highest frequency you want to keep. The filter stops at 500 hertz, so you need more than 1,000 samples a second. 8,200 is comfortably above that.

*Animation, slide S2-3 · Into numbers*
- On "microcontroller" (0.24 s) the chain strip lights *ADC*; on "wavy" (2.16 s) a smooth stretch of the amber signal; on "numbers." (3.84 s) a blue chip beside it with an empty column of number slots.
- **The device: a strobe.** s1 (4.96 s): on "measures" (7.36 s) the screen dims and a strobe flashes at regular ticks (slowed, *illustration*); each flash leaves a blue dot on the curve while the curve fades between flashes. On "8,200" (8.40 s) the tag *8,200 samples a second*; on "second." (10.72 s) only the dots remain, and their values drop into the chip's slots.
- **`lut`, the video's only one: a lookup from voltage to level.** s2 (11.68 s): on "measurement" (11.92 s) one dot is picked out; on "10-bit" (13.00 s) ten lamps line up under it; on "on-off" (14.64 s) they light as `1001101100` and read `= 620` (*for example*). On "1,024" (16.16 s) a smooth amber bar beside the curve, lowest voltage at the bottom and highest at the top, is graded through a lookup table and breaks into flat bands (*16 bands shown; the converter has 1,024*); on "levels" (18.08 s) the dot's height snaps to its band, *level 620 of 0 … 1023*; on "highest." (20.00 s) the grade lifts and the bar is smooth again.
- s3 (21.04 s): on "rule" (22.80 s) a 500 Hz wave, *the fastest wiggle the filter keeps*, on a short time axis; on "twice" (25.20 s) two dots per wiggle, *more than this*; on "1,000" (31.36 s) the tag *more than 1,000 a second*; on "8,200" (33.60 s) the dots fill in to about 16 per wiggle (`8,200 ÷ 500 ≈ 16`) and the wave is traced cleanly; on "comfortably" (35.28 s) a green ✓.

**S2.4: Squeeze a window to one number**
- 8,200 numbers a second are hard to use; the question is simpler: how hard is the muscle working now?
- Take 50 milliseconds at a time: 0.05 s × 8,200 = 410 samples.
- Square each one (so negatives count), average, take the square root: the root mean square, RMS, one number per window.
- One bar per window: the wiggle becomes a smooth envelope, low while relaxed, tall while tense.

*Voiceover (recorded, F11, 38.16 s; cues s1 9.36 · s2 19.20 · s3 30.56):*
> 8,200 wiggly numbers a second are still hard to use. The question is simpler: how hard is the muscle working right now? {s1} So the hand takes the samples 50 milliseconds at a time. That's 0.05 times 8,200: 410 samples. {s2} It squares each one, so negatives count too, takes the average, and then the square root. That's the root mean square, or RMS: one number for the whole window. {s3} One bar per window, and the wiggle turns into a smooth envelope: low while relaxed, tall while the muscle is tense.

*Animation, slide S2-4 · Squeeze a window to one number*
- On "8,200" (0.00 s) the chain strip lights *RMS window*; on "wiggly" (0.24 s) a dense amber sample trace scrolls by; on "how" (6.16 s) a question tag, *how hard is the muscle working?*
- s1 (9.36 s): on "50" (10.88 s) a blue bracket clamps one stretch, *50 ms*; on "0.05" (13.52 s) the sum `0.05 s × 8,200 = 410 samples` builds term by term; on "410" (17.20 s) the bracketed stretch redraws as 410 thin bars, one per sample.
- **The device: fold, pour, root.** s2 (19.20 s): on "squares" (19.40 s) the bars below the axis fold up over it like hinged flaps and every bar stretches to its square (*sketch*); on "negatives" (20.88 s) the folded ones flash once. On "average," (22.88 s) the bars melt and pour into one level, like water finding its level in a trough; on "root." (24.32 s) the level shrinks to one blue bar. On "RMS:" (27.20 s) the label `RMS = √(mean of x²)`; on "window." (29.52 s) the single bar stands under the bracket.
- s3 (30.56 s): on "bar" (30.80 s) the bracket steps along the trace, leaving one blue bar per window; on "envelope:" (33.68 s) a smooth line joins their tops; on "low" (34.72 s) the relaxed stretch is marked *relaxed*; on "tall" (36.20 s) the tense stretch *tense*.

**S2.5: Deciding: a state machine**
- The hand is always in one of a few states: open, intent detected, closing, holding.
- Simple rules move it: RMS above a threshold → possible intent; stays above for a moment → real, the motors start closing; fingers feel contact → holding; muscle relaxes → open again.
- Not machine learning: this little state machine is cheap, predictable and fast enough to run in real time on a small chip inside the hand.

*Voiceover (recorded, F12, 36.64 s; cues s1 1.84 · s2 9.20 · s3 26.96):*
> Now the decision. {s1} The hand is always in one of a few states: open, intent detected, closing, or holding. {s2} Simple rules move it between them. When the RMS jumps above a threshold, that's a possible intent. If it stays above for a moment, it's real, and the motors start closing. When the fingers' sensors feel contact, it holds. When the muscle relaxes, it opens again. {s3} Why not a machine-learning model? Because this little state machine is cheap, predictable, and fast enough to run in real time on a small chip inside the hand.

*Animation, slide S2-5 · Deciding: a state machine*
- On "decision." (0.64 s) the chain strip lights *state machine*.
- s1 (1.84 s): four state circles set in a ring as they are named: on "open," (4.80 s) *open*; on "intent" (5.76 s) *intent detected*; on "closing," (7.04 s) *closing*; on "holding." (8.08 s) *holding*. A blue token sits on *open*.
- **The device: a token driven by a live trace.** s2 (9.20 s): under the ring, the RMS envelope with a dashed threshold line, and a playhead moving along it; on "rules" (9.60 s) the four arrows draw round the ring, unlabelled. On "jumps" (12.40 s) the playhead meets the envelope crossing the threshold: the arrow takes its label *RMS above threshold* and the token hops to *intent detected*. On "stays" (16.16 s) a small timer arc fills while the envelope stays above; on "closing." (19.52 s) the token hops to *closing* (*stays above*) and a small hand icon begins to curl. On "contact," (21.92 s) a contact tick at the icon's fingertip and the token hops to *holding* (*fingers touch*). On "relaxes," (24.48 s) the envelope drops below the line; on "opens" (25.52 s) the token returns to *open* (*muscle relaxes*).
- s3 (26.96 s): on "machine-learning" (27.44 s) a large grey model card (many layers, *illustration*) tries a small chip outline and doesn't fit; on "cheap," (30.96 s) the four-state ring shrinks and drops into the chip with room to spare; tags as said: on "predictable," (31.72 s) *predictable*, on "real" (33.76 s) *real time*.

**S2.6: Faster than a hand**
- From the muscle firing to a stable grip: about a quarter of a second (0.25 s); a human hand takes about 0.3 s.
- "Stable" was measured: a glove with six force sensors, and a grip counted once at least two felt 3 newtons or more.
- Five people, four sessions of 20 grasps each, sitting and standing: about 96 % succeeded, as reported.

*Voiceover (recorded, F13, 33.12 s; cues s1 2.08 · s2 13.60 · s3 23.52):*
> So how fast is it? {s1} From the muscle firing to a stable grip: about a quarter of a second. A human hand takes about 0.3. The prosthetic is slightly quicker than the real thing. {s2} Stable was measured, not guessed: the hand wore a glove with six force sensors, and a grip counted once at least two of them felt three newtons or more. {s3} Five people tried it, over four sessions of 20 grasps each, sitting and standing. About 96 per cent of grasps succeeded, as the team reported.

*Animation, slide S2-6 · Faster than a hand*
- On "fast" (0.80 s) the chain strip's seven boxes light left to right, and an arrow under them reads *muscle → grip*.
- **The device: a two-lane timed heat.** s1 (2.08 s): two lanes on a 0–0.4 s scale, competition start lights at the left; on "firing" (2.80 s) the lights go green and two markers run: lilac *prosthetic hand*, grey *human hand*. On "quarter" (5.28 s) the lilac marker stops at 0.25 s, its time printing beside it; on "0.3." (8.40 s) the grey stops at 0.3 s. On "quicker" (11.52 s) the gap between them is bracketed, *about 0.05 s*.
- s2 (13.60 s): on "glove" (16.88 s) a grey glove outline with six amber dots on the fingertips and palm; on "two" (20.64 s) two dots fill and rise past a line marked *3 N*; on "newtons" (21.92 s) the label *stable: 3 N or more on at least two sensors*, and the lilac lane's finish line flashes once.
- s3 (23.52 s): on "Five" (23.52 s) the scoreboard (recurring 3) slides in with its second line, *5 people · 4 sessions × 20 grasps · sitting and standing*; on "96" (29.44 s) its figure reads *about 96 %*, *grasps succeeded*; on "reported." (32.80 s) the tag *reported*.

---

## S3. Smarter fingers (~0.7 min) *[pp. 112–114]*

**S3.1: A loop in every finger**
- Another team asked how hard to close. An egg gripped too gently slips; too hard, it cracks.
- Each fingertip has a force sensor; a PID loop in every finger compares the force it feels with the force it wants and adjusts the finger's joint angle, over and over.
- One EMG channel says when to grip; a phone app chooses which of 16 grasp types (a pinch for a pen, a wrap for a ball). All 16 worked, in tests with four able-bodied volunteers (reported).

*Voiceover (recorded, F14, 42.56 s; cues s1 5.84 · s2 16.88 · s3 26.72):*
> Another team asked a different question: not when to close, but how hard. {s1} Grip an egg too gently and it slips. Too hard and it cracks. So each fingertip has a force sensor, and the force is steered up to a target and held there. {s2} That's a PID loop in every finger. It compares the force it feels with the force it wants, and adjusts the finger's joint angle, over and over. {s3} One EMG channel on the arm says when to grip. A phone app chooses which of 16 grasp types to use: a pinch for a pen, a wrap for a ball. The team reported all 16 working, in tests with four able-bodied volunteers.

*Animation, slide S3-1 · A loop in every finger*
- On "Another" (0.00 s) stop tag 3 lights; on "hard." (4.72 s) a lilac fingertip over a grey egg.
- **The device: the egg's safe band.** s1 (5.84 s): a force-over-time plot beside it (*illustration*). On "gently" (6.72 s) a red zone at the bottom, *slips*, and the egg slides out from under the fingertip; on "cracks." (9.84 s) a red zone at the top, *cracks*, and a hairline crack draws on the egg; both reset. On "sensor," (12.64 s) an amber pad at the fingertip; on "steered" (14.24 s) the force curve rises from zero, overshoots a little and settles on a green set-point line between the zones; on "held" (15.88 s) it runs flat.
- s2 (16.88 s): on "PID" (17.36 s) a compact loop draws round the finger: *want* (green) → compare → *joint angle* (lilac) → finger → *feel* (amber) → back to compare; on "every" (18.56 s) the loop copies onto each finger of a small hand icon. On "compares" (19.96 s) the compare node shows `want − feel`; on "adjusts" (23.24 s) the finger's joint nudges; on "over" (25.04 s) a pulse runs round the loop, lap after lap.
- s3 (26.72 s): on "EMG" (26.96 s) an amber EMG trace from the arm with a *when* flag on its burst; on "phone" (30.36 s) a phone with a 4 × 4 grid of grasp icons (*sketch*); on "pinch" (34.16 s) one tile lights, a pinch round a pen; on "wrap" (35.44 s) another, a wrap round a ball.
- On "reported" (37.68 s) the scoreboard (recurring 3): *16 of 16 grasp types working* and *4 able-bodied volunteers · reported*.

---

## S4. Copying the body (~1.3 min) *[pp. 101–104]*

**S4.1: Six joints, three motors**
- Hands have many joints, and motors are heavy.
- A three-fingered hand with six joints but only three motors, one per finger: each motor pulls one joint directly, and the other follows.
- When the first segment touches the object and stops, the pull carries on into the second, which curls until it touches too. The fingers wrap an egg, a ball or a cup without the controller knowing the shape: underactuation, fewer motors than joints, on purpose.

*Voiceover (recorded, F15, 37.44 s; cues s1 6.08 · s2 16.08 · s3 24.16):*
> Hands have a lot of joints, and motors are heavy. Here's a trick that saves a lot of them. {s1} This three-fingered hand has six joints but only three motors, one per finger. Each motor pulls one joint directly, and the other follows along. {s2} When the first segment touches the object and stops, the pull carries on into the second, which keeps curling until it touches too. {s3} So the fingers wrap around the shape of whatever they meet, an egg, a ball or a cup, without the controller knowing the shape at all. That's called underactuation: fewer motors than joints, on purpose.

*Animation, slide S4-1 · Six joints, three motors*
- On "Hands" (0.00 s) stop tag 4 lights. On "heavy." (2.80 s) a pit weigh-in scale: motor icons stack on its pan and the needle swings towards a red limit; on "saves" (4.64 s) half of them lift off and the needle falls back.
- s1 (6.08 s): on "three-fingered" (6.40 s) a lilac three-fingered hand, two segments per finger; on "six" (7.76 s) six joint dots light; on "three" (9.20 s) three motors at the base. On "directly," (13.36 s) one finger's tendon tightens and its first joint turns; on "follows" (14.80 s) the second joint turns with it.
- **The device: the pull that carries on.** s2 (16.08 s): a grey ball in front of that finger. On "touches" (17.32 s) the first segment meets the ball with a small contact tick, and stops; on "carries" (19.60 s) a bright pulse travels along the tendon past the stopped joint; on "curling" (21.80 s) the second segment keeps curling; on "touches" (22.80 s) it meets the ball too.
- s3 (24.16 s): on "wrap" (24.88 s) all three fingers close round the ball. The object swaps and the fingers re-settle round each new shape: on "egg," (27.36 s) an egg, on "ball" (28.08 s) a ball, on "cup," (28.72 s) a cup. On "controller" (30.12 s) a blue controller box shows a field *shape:* that stays empty. On "underactuation:" (32.96 s) the word; on "fewer" (34.56 s) `3 motors < 6 joints`.

**S4.2: Tendons in pairs**
- Finger prostheses are often rejected because they don't move like fingers: too few joints, too little range, no sideways spread.
- This finger has tendons in pairs: pull the palm-side one and it curls; pull the back one and it straightens. Two motors working against each other, like the flexor and extensor muscles in the forearm.
- It also spreads sideways, on command from muscle signals.
- The method: study the anatomy, work out what each part does, imitate it. Copying nature is biomimetics.

*Voiceover (recorded, F16, 40.88 s; cues s1 12.00 · s2 18.16 · s3 26.40 · s4 30.80):*
> Another team copied the human finger itself. Finger prostheses are often rejected because they don't move like fingers: too few joints, too little range, and no sideways spread. {s1} This finger has tendons in pairs, like yours. Pull the one on the palm side, and it curls. {s2} Pull the one on the back, and it straightens. Two motors working against each other, just like the flexor and extensor muscles in your forearm. {s3} And it can spread sideways too, on command from muscle signals. {s4} The method has three steps: study the anatomy, work out what each part does, then imitate it. Copying nature like this is called biomimetics.

*Animation, slide S4-2 · Tendons in pairs*
- On "finger" (1.68 s) a plain prosthetic finger, a stiff lilac rod with one joint. On "rejected" (4.96 s) red reject tags clip to it as each fault is said: on "few" (7.84 s) *too few joints*, on "little" (8.96 s) *too little range*, on "sideways" (10.32 s) *no sideways spread*.
- **The device: a tug-of-war on two pulleys.** s1 (12.00 s): the rod gives way to a three-segment lilac finger with two tendons running back to two pulley motors at the left, palm side solid, back side dashed. On "Pull" (15.28 s) the palm-side pulley reels in, its tendon taut with an arrow, while the back one pays out; on "curls." (17.20 s) the finger curls. s2 (18.16 s): on "back," (18.88 s) the roles reverse; on "straightens." (19.76 s) the finger is straight. On "against" (22.04 s) the two tension arrows meet head-on; on "flexor" (23.52 s) a grey forearm muscle fades in behind the palm-side pulley, *flexor*; on "extensor" (24.16 s) another behind the back one, *extensor*.
- s3 (26.40 s): on "spread" (26.96 s) a top-view inset: the finger swings side to side; on "muscle" (29.36 s) a small amber EMG trace feeds the inset, *on command*.
- **From anatomy to part.** s4 (30.80 s): on "anatomy," (33.36 s) a grey finger drawing, *study*; on "work" (34.24 s) function tags clip to its parts: *hinge*, *pulley*, *cable*; on "imitate" (36.64 s) each grey part is replaced in turn, under its tag, by a lilac machine part; on "biomimetics." (39.60 s) the word.

---

## S5. The workbench (~1.4 min) *[pp. 113–117]*

**S5.1: The workbench**
- Every one of these robots was built on an ordinary workbench.
- Mechanical tools: vice, screwdrivers, wrenches, saw, files, drill press, a vernier caliper (measuring to a fraction of a millimetre), hot-glue gun, safety goggles.
- Electrical tools: soldering iron, anti-static wrist strap, bench power supply.
- Software: free simulators and robotics toolboxes that build the joint tables, kinematics and dynamics, so an arm can be tested before any metal is cut.

*Voiceover (recorded, F17, 36.00 s; cues s1 4.16 · s2 17.52 · s3 25.20):*
> Every one of these robots was built on an ordinary workbench. {s1} Mechanical tools: a vice, screwdrivers, wrenches, a saw, files, a drill press, a vernier caliper for measuring to a fraction of a millimetre, a hot-glue gun, and safety goggles. {s2} Electrical tools: a soldering iron, an anti-static wrist strap so you don't zap the chips, and a bench power supply. {s3} And software: free simulators and robotics toolboxes that build the joint tables, the kinematics and the dynamics for you, so you can test an arm before you cut any metal.

*Animation, slide S5-1 · The workbench*
- On "Every" (0.00 s) stop tag 5 lights; on "workbench." (2.80 s) a pit toolbox with three closed drawers stands on a bench.
- **The device: a pit toolbox, drawer by drawer.** s1 (4.16 s): on "Mechanical" (4.16 s) drawer 1 (lilac) slides open on a foam liner with empty cut-outs; each tool drops into its cut-out as it is said: "vice," (5.76 s), "screwdrivers," (6.52 s), "wrenches," (7.56 s), "saw," (8.56 s), "files," (9.36 s), "drill" (10.24 s), "vernier" (11.36 s), "hot-glue" (14.92 s), "safety" (16.08 s). On "fraction" (13.32 s) the caliper lifts out large for a moment: its jaws close on a part and the two scales line up, *typically 0.02–0.05 mm*; then it drops back.
- s2 (17.52 s): drawer 1 closes and drawer 2 (amber) opens: on "soldering" (19.12 s) the iron; on "anti-static" (20.32 s) the strap; on "zap" (22.16 s) a small red spark jumps at a chip's pin and is crossed out; on "bench" (23.60 s) the power supply.
- s3 (25.20 s): drawer 2 closes and drawer 3 (blue) opens on a laptop. On "simulators" (26.80 s) its screen shows a two-link arm (*simulator, sketch*); on "joint" (29.60 s) a small table of joint values fills in; on "kinematics" (30.72 s) the arm's tip traces a path; on "dynamics" (31.76 s) torque arrows at its joints; on "test" (33.80 s) the arm swings through its move; on "metal." (35.44 s) a hacksaw on the bench beside it, untouched, *not yet*.

**S5.2: Machines that build robots**
- The 3-D printer and the CNC mill: a part drawn on a computer becomes a list of moves, G-code.
- Each line is one move: `G01 X10 Y5` goes in a straight line to x 10, y 5; `G02` goes along a clockwise arc instead, `G03` counter-clockwise.
- An embedded controller reads the list line by line and drives a motor on each axis; on many machines encoders report where each axis is and the controller corrects.
- Code in, motion out, sensors closing the loop: the machines that build robots are robots too.

*Voiceover (recorded, F18, 48.64 s; cues s1 5.60 · s2 12.08 · s3 29.28 · s4 41.36):*
> Two machines deserve a closer look: the 3-D printer and the CNC mill. {s1} You draw the part on a computer, and software turns the drawing into a list of moves called G-code. {s2} Each line is one move. G-zero-one, X ten, Y five, means: go in a straight line to x 10, y 5. G-zero-two means: go there along a clockwise arc instead, and G-zero-three counter-clockwise. {s3} An embedded controller reads the list, line by line, and drives a motor on each axis. On many machines, encoders report where each axis actually is, and the controller corrects. {s4} Code in, motion out, sensors closing the loop. The machines that build robots are robots too.

*Animation, slide S5-2 · Machines that build robots*
- On "3-D" (2.56 s) a flat 3-D printer icon; on "CNC" (4.00 s) a CNC mill icon beside it.
- s1 (5.60 s): on "draw" (5.76 s) a teal outline of a part (a bracket, *for example*); on "software" (7.68 s) it passes through a thin software slot; on "G-code." (10.88 s) a code card of moves prints out line by line.
- **The device: the tool head writes its own path.** s2 (12.08 s): a teal XY grid, 0–20 across and 0–10 up. On "G-zero-one," (14.32 s) the card's line `G01 X10 Y5` lights; on "straight" (18.80 s) a tool head draws a straight line from (0, 0) to (10, 5). On "G-zero-two" (21.92 s) the line `G02 X20 Y5 I5 J0` (*for example*) lights and the arc's centre (15, 5) is marked; on "clockwise" (24.48 s) the head sweeps clockwise over the top through (15, 10) to (20, 5). On "G-zero-three" (26.48 s) a dashed ghost of the counter-clockwise arc sweeps underneath, through (15, 0).
- s3 (29.28 s): on "controller" (29.84 s) a blue controller chip; on "line" (31.52 s) a read cursor steps down the code card one line at a time; on "motor" (33.20 s) two lilac axis motors, *X* and *Y*, turn in time with the head. On "encoders" (36.32 s) amber encoder discs on both motors, with an arrow back to the controller; on "corrects." (40.24 s) the head drifts a hair off its line (red) and is pulled back onto it.
- s4 (41.36 s): tags set along the picture as said: on "Code" (41.36 s) *code in*; on "motion" (42.32 s) *motion out*; on "sensors" (43.36 s) *sensors closing the loop*, the encoder arrow lighting. On "robots" (46.48 s) the printer and mill icons take three small tags each, *sense*, *decide*, *act*, and a green caption: *the machines that build robots are robots too*.

---

## S6. Outro (~0.6 min) *[pp. 104–106, 118]*

**S6.1: Every box, one idea**
- The rover once more, as boxes: a body designed for how it needs to move; sensors, each answering one question; a computer on a chip; motors and their drivers; loops on top (reflexes, feedback, a little learning).
- Takeaway: a real robot is every idea at once, planned and built one box at a time. Every box is something you can buy, wire and program; the rest is deciding what to build.

*Voiceover (recorded, F19, 31.52 s; cues s1 2.32 · s2 5.68 · s3 9.52 · s4 12.48 · s5 14.96 · s6 19.52):*
> Look at the rover one more time. {s1} A body, designed for how it needs to move. {s2} Sensors, each answering one question about the world. {s3} A computer on a chip, running the program. {s4} Motors and the drivers that power them. {s5} And loops on top: reflexes, feedback, and a little learning. {s6} A real robot is every idea at once, planned and built one box at a time. And every box is something you can buy, wire and program. The rest is deciding what to build.

*Animation, slide S6-1 · Every box, one idea*
- On "rover" (0.48 s) the stop-tag strip clears and the rover's block diagram from S1-4 returns (callback S1-4), every box dim.
- The boxes light in groups, each with a green tag: s1 on "body," (2.48 s) the rocker-bogie body, *a body* (lilac); s2 on "Sensors," (5.68 s) the four sensors, *sensing* (amber); s3 on "computer" (9.60 s) the chip, *a computer on a chip* (blue); s4 on "Motors" (12.48 s) the drivers and motors, *muscles* (lilac); s5 on "loops" (15.12 s) the reflex path and the classifier, *loops: reflexes, feedback, learning* (blue).
- s6 (19.52 s): on "real" (19.68 s) the green takeaway banner: *A real robot is every idea at once, planned and built one box at a time.*
- **`longShadows`, the video's only one: from diagram to parts.** On "buy," (27.04 s) the flat boxes stand up off the board as objects on a pit table, each casting a long shadow; on "wire" (27.52 s) cables draw between them; by "program." (28.36 s) the effect has settled. On "deciding" (30.00 s) one empty dashed box sets at the end of the row, *what to build?*

**S6.2: Title card**
- The rover, faint, across the frame; the title *Built for Real*.
- The last words, as recorded: plan it, build it, close the loop.

*Voiceover (recorded, F20, 2.96 s; cues s1 1.92):*
> Plan it, build it, {s1} close the loop.

*Animation, slide S6-2 · Title card*
- On "Plan" (0.00 s) the rover (recurring 1) fades in faint across the frame, and the words *Plan it,* set at the top left.
- On "build" (0.96 s) *build it,* sets beside them.
- **The device: the loop closes round the title.** s1 (1.92 s): on "close" (1.92 s) an arrow starts round the centre of the frame; on "loop." (2.40 s) it closes into a ring, and *Built for Real* sets inside it.

---

## Appendix A: Facts and corrections

From the series outline's **Check** notes for this material, and the video's own checked arithmetic. Those that bear on what is shown:
1. **The wheel formula.** The source multiplies the rocker-bogie's wheel formula out to "6 × 6 × 4 = 144". The formula (total × driven × steerable) is notation; the product means nothing. Voice and screen say *six wheels, all driven, four steerable* (S1-2).
2. **Biceps brachii.** The source writes "biceps branchii"; the screen writes *biceps brachii* (S2-1).
3. **Results are reported, with sample sizes.** 98 % average gas-classification accuracy (S1-4); about 96 % grasp success, 5 subjects, 4 sessions of 20 trials, sitting and standing (S2-6; the source gives 96.2 ± 2.6 %); 16 grasp types at 100 % accuracy with 4 able-bodied subjects (S3-1). Each is on the scoreboard with *reported* and its sample size, never as a general result.
4. **Dropped research detail.** The "success to EMG intensity" ratio, its IEMG formula (which normalizes by 1/N sessions but sums over T trials) and the two-way ANOVA are not shown: they are a research detail, not a concept the video teaches.
5. **The video's worked numbers:**
   - 50 ms at 8,200 samples a second is `0.05 × 8,200 = 410` samples (S2-4);
   - 10 bits give 2¹⁰ = 1,024 levels, 0 … 1023; the example pattern `1001101100` is 512 + 64 + 32 + 8 + 4 = 620 (S2-3);
   - a 10–500 Hz band needs sampling above 2 × 500 = 1,000 a second; 8,200 is comfortably above, about 16 samples per cycle of the 500 Hz edge (8,200 ÷ 500 = 16.4) (S2-3);
   - the hand grips in about 0.25 s (the source: 250.8 ± 1.1 ms) against about 0.3 s for a human hand, so about 0.05 s quicker (S2-6);
   - the common-mode rejection of 110 dB is a factor of 10^(110/20) ≈ 316,000, said "about 300,000" (S2-2); the amplifier's gain is 100.
6. **The G-code arc.** `G02 X20 Y5 I5 J0` from (10, 5): I and J give the centre relative to the start, (15, 5); both ends are 5 from it; clockwise (y up) from (10, 5) to (20, 5) passes over the top through (15, 10), counter-clockwise (`G03`) under it through (15, 0) (S5-2). `G01` is a straight line, `G02`/`G03` arcs, as in the source; the specific lines are the video's own examples.
7. **Tools.** A vernier caliper typically reads to 0.02–0.05 mm (the source's 0.01 mm is a digital or micrometer reading): the caption says *typically 0.02–0.05 mm* (S5-1). The software drawer shows a generic simulator: no tool is named on screen (the source's "licensed" RoboAnalyzer is free to download; its jmeSim is little used today; it spells "Denavit-Hertenberg"). Not needed in the video: solder makes an electrical joint rather than a strong mechanical one; the source calls actuators "electrical → mechanical" and then lists pneumatic and hydraulic ones.
8. **Attribution.** The five projects are real, published student work: the screen names no one, shows no photo of a project or a person, never says "our lab" and shows no video link. Each robot is a flat icon.
9. **Not used:** the hand's 6-DoF / 3-actuator design details beyond what the voice says, the 2011 amputee estimate for India, the three-finger hand's fuzzy classifier and its object list beyond egg, ball and cup, the dates of the projects, the patent application number, the "Graspy" app name (the screen says *a phone app*), the PCB printer.
10. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the time strip of electrical and movement onsets (S0-1); the pit bays (S0-2); the building cutaway, haze and CO₂ reading (S1-1); the PIR zones and the halftone gas map (S1-3); the neural network (S1-4); the Gantt bars' months (S1-5, *illustrative timing*); the hum, the two input traces, the drift and the hiss (S2-1, S2-2); the strobe's rate, the bit pattern and the 16 bands (S2-3); the squared bars (S2-4); the oversized model card (S2-5); the race lanes (S2-6); the force curve and its zones, the grasp grid (S3-1); the weigh-in scale (S4-1); the simulator screen (S5-1); the bracket and the arc line (S5-2).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the G-code forms; the rest were written that way in the script (`narration/main/F*.txt`) and read by the model as written. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `G01 X10 Y5` | "G-zero-one, X ten, Y five," | F18 |
| `G02`, `G03` | "G-zero-two", "G-zero-three" | F18 |
| 3D | "3-D" | F18 |
| CNC, EMG, RMS, PID, GPS, DC | as written (letters) | F18; F08, F14; F11, F12; F14; F05, F07; F06 |
| ZigBee | "ZigBee" | F06 |
| H-bridge | "H-bridges" | F06 |
| rocker-bogie | "rocker-bogie" | F04 |
| electromyogram | "electromyogram" | F08 |
| LPG | "cooking gas" | F05 |
| % | "per cent" | F06, F13 |
| 8,200; 1,024; 300,000 | read as numbers | F09–F11 |
| 0.05; 0.3 | read as numbers | F11, F13 |
| 0.25 s | "a quarter of a second" | F13 |
| biceps brachii | "biceps" (only) | F08 |

## Appendix C: Build plan

A Remotion project in `products/chip-to-grip/part6/video/`, copied from the current kit in `products/every-time-round/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** `package.json` and its lock file, `src/kit.tsx` (palette `C`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, `src/Board.tsx` (contact sheets), `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). **Leave out `src/creusot.tsx`** (the Creusot code card and prover box) and the Creusot scenes; write a fresh `src/motifs.tsx` (the old one imports from `creusot.tsx`).
2. **Palette.** Recolour `C` to this series' roles: ground #16181d, ink #ebe7e0, dim #8b919c, hairline #343a46; blue #6aa9ff controller and electronics, amber #ffbf5e sensing, lilac #b39dff actuation and body, teal #5fd3e0 geometry, red #ff6b6b error and disturbance, green #5fd99a target and takeaway, paper grey #c9ced6 body parts and objects, slate #9aa3b5 cards and pit furniture.
3. **Recurring elements** in `motifs.tsx`: `Rover` (side and top views, chassis linkage with two pivots solved for a wheel height, optional sensors, chip and radio; a `blueprint` style), `ChainStrip` (seven boxes, `lit` set and a left-to-right sweep), `Scoreboard` (figure, second line with *reported* and sample size, slide-in time), `StopTags` (five tags, `current`). Shared pieces for this video: the block diagram of S1-4 as one component, reused by S6-1; the finger (segments, joints, tendons) for S3-1, S4-1 and S4-2; the EMG trace generator (seeded, deterministic) for S0-1 and S2-1 to S2-6.
4. **Audio.** Copy `deck/audio/F01.mp3 … F20.mp3` unchanged into `video/public/audio/`.
5. **Timing.** Build `video/src/timing.json` from the 20 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty here) and `words` (`{w, s}`). **No TTS is run.** `src/script.mjs` is generated from this outline (sections as chapters, slide titles) and `narration/main`. Scene ids are `F01 … F20`; scene length is the audio duration plus the kit's lead and tail (about 0.65 s per scene, no end holds except the last). Each animation step is keyed by a cue name (`'s2'`) or a recorded time key (`'18.72s'`, the word's start as written in this outline); a helper `at('climbs', 18.72)` finds the nearest matching word in the scene's `words` and checks the outline's time. If the kit's chapter bumpers are kept, they add 1.4 s for each of the six section changes (about 8 s).
6. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={…} height={…} effects={[…]}>`), each gated to its window and to its region:
   - `halftone-linear-gradient` (S1-3, the floor plan only, 27.20 s to the scene's end);
   - `page-turn` (S1-5, the whiteboard sheet only, 29.76–31.17 s);
   - `vibrance` (S2-1, the arm and trace, ramping up from 18.64 s and back down by 21.52 s);
   - `blur` (S2-2, masked to the hiss layer of the trace, 37.84–39.40 s; the burst is a separate, unblurred layer);
   - `lut` (S2-3, the voltage bar only, 16.16–20.40 s; the table is a 16-step ramp in the amber hue);
   - `long-shadows` (S6-1, the boxes of the block diagram, 27.04–29.00 s, the shadow length growing from zero).
   **Their parameters are unchecked;** read each `.d.ts` before building and test each on a full-size still. Expected handling: `page-turn` needs the sheet and the page under it as two layers (front and back), the turn driven by its progress parameter; `lut` needs a lookup image or table, built in code; `long-shadows` needs the boxes on a transparent layer so the shadows fall only from their edges; `blur` must not touch the burst, so the trace is split into burst and hiss layers.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, the stop tags and scoreboard only where listed, no series line, no names, photos or links); then render to `out/built-for-real.mp4` (1920×1080) with chapters and captions from `tools/meta.mjs`. Expected length about 11:27 (plus bumpers if kept).
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

**As built (storyboard, 2026-12-10).** Scenes are in `video/src/scenes/s0.tsx … s6.tsx` (one file per section), shared pieces in `video/src/motifs.tsx`; 88 stills, storyboard runtime 11:37. Each heavy effect was checked at the first, middle and last frame of its window. Differences from the plan above:
- `halftoneLinearGradient`: solid amber dots, `maskToSourceAlpha`, with a wide dark stroke along the rover's path as the source. Window as planned (27.20 s to the end).
- `pageTurn`: a diagonal fold (`foldPosition` running from 1.25 to −0.45 on both axes, `foldRadius` 80), 29.76–31.17 s as planned.
- `vibrance`: muted, then full, then muted, then plain, from s2 to 21.52 s + 12 frames. The arm inside the effect is drawn in neutral greys, because vibrance turned the bluish greys blue.
- `blur`: applied only to a separate hiss ("fuzz") layer from 37.84 s to 38.88 s + 12 frames, which then fades. The burst is never blurred.
- `lut`: a 65³ `.cube` built in code. It reads only the red channel and maps it to 16 bands, with every other band darkened (×0.78) so the steps show. A 17³ or 49³ table looked smooth.
- `longShadows`: from 27.04 s to the scene's end, not stopping at 29.00 s, so the boxes stay "real" under the closing banner.
- The rover linkage (`solveRB`) is drawn in side view with three wheels; S1-2's six contact lamps sit on a separate panel.
- S1-4: the reflex path runs to the drivers and all six motors. S6-1's "loops" group is shown as the blue loop paths plus the neural network.
- Each scene has a short headline. Within a section the stop tags stay on every scene, not only on its first.
- A few small captions were added: S1-5 "the plan matters as much as the parts" and "time for things going wrong", and S2-2 "10–500 Hz kept". The F10 sine starts drawing at "Is that fast enough?" (21.28 s), and the F16 anatomy drawing comes in at "The method" (31.04 s), so neither frame stands empty.

## Appendix D: Decisions

- **Title.** *Built for Real*, the old deck's title, kept; the subtitle on screen is *student-built robots, taken apart*, from the recorded voice ("real robots, taken apart piece by piece", F01; "Student teams have built every robot", F02).
- **Recorded lines that break a rule:** none. F02 ("every robot in this video") and F19 ("Look at the rover one more time") refer only to this video. The voice names no person, no source, no lab and no other video; "student teams", "the team", "another team", "someone" and "the person waiting safely outside" are roles. The recorded voice does not repeat any of the source's slips (it says "six wheels, every one driven by its own motor, and four of them steerable", "biceps", "the team reported", "about 300,000").
- **Order kept as recorded.** The video runs rover → EMG hand → 16-grasp hand → three-finger hand and biomimetic finger → tools, not the source's order (three-finger hand, finger, rover, EMG hand, 16-grasp hand, tools). The page tags follow the source's pages, so S4's come before S1's.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; the old road map's five numbered rows become the pit aisle of five bays (S0-2), then the stop tags.
  - The old cold open swapped the open hand for a closed one; here the electrical burst is shown to lead the movement, and the four parts land in a parts tray.
  - The old "rocker-bogie beside a rock" swap becomes a solved linkage over the rock, with six contact lamps that never go out, and a top view for steering.
  - The old four sensor cards become each sensor's physics drawn as it works, and the GPS readings become a halftone gas map.
  - The old block diagram is built as a wiring harness, plugged block by block; its 98 % card becomes the scoreboard.
  - The old Gantt chart's bars become strips of tape on a pit whiteboard; the closing caption becomes the page turn to the build drawing, and the contingency time (the source's "contingency plan") is shown as a red-hatched block.
  - The old common-mode drawing (two inputs into a triangle) becomes the flipped trace laid on the other; the frequency strip stays, with the hiss blurred away.
  - The old dots on the signal become a strobe; the old ten lamps stay, and the 1,024 levels become a graded bar; the Nyquist note becomes dots per wiggle.
  - The old RMS icon (square, average, root) becomes folding, pouring and shrinking bars.
  - The old state ring with labelled arrows is driven by a live envelope and threshold.
  - The old two time bars become a two-lane timed heat; the result card becomes the scoreboard.
  - The old force plot stays, with slip and crack shown happening to the egg; the PID loop is drawn round the finger.
  - The old three-fingered hand's swap becomes a pulse travelling along the tendon past the stopped joint, and a weigh-in scale for "motors are heavy".
  - The old flexor/extensor swap becomes a tug-of-war on two pulleys; the three boxes of the method become an anatomy drawing replaced part by part.
  - The old montage of tool tiles becomes a toolbox's three foam drawers.
  - The old XY plot, controller and encoder arrow stay as the tool head writing its own path.
  - The old recap stays as the rover's boxes lighting in groups; the "buy, wire and program" line becomes the boxes standing up as parts.
- **Part-to-part tags dropped.** The old outline tagged each rover box with the part of the series it came from; being standalone, S6-1 tags each box with its idea only.
- **People.** The old storyboard drew "a grey person holding a small handheld unit" (F03); here only the handheld unit is drawn, and the PIR's "body" is a warm blob.
- **Page numbers.** In `material/emb-sys-robots.pdf` these pages are book pp. 101–118 = PDF pp. 106–123 (the printed page is the PDF page minus 5 here). Page tags were placed from the section headings found on each page.
- **Heavy effects.** All six were allotted to this video; each sits where its meaning is the slide's idea: `halftoneLinearGradient` the gas mapped by position, `pageTurn` the plan before the machine, `vibrance` the muscle coming alive, `blur` the filter's top edge as smoothing, `lut` a lookup from voltage to level, `longShadows` boxes becoming real parts. `pageTurn` is among the most-used effects in the ledger; it was allotted, and the turned page here means "the page before", not a document being read.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source pages (book) |
|---|---|---|---|
| F01 | S0.1 | 8.hook | pp. 106–108 |
| F02 | S0.2 | 8.hook | pp. 101–118 |
| F03 | S1.1 | 8.3 | pp. 104–105 |
| F04 | S1.2 | 8.3.rb | p. 105 |
| F05 | S1.3 | 8.3.sens | p. 105 |
| F06 | S1.4 | 8.3.blk | pp. 105–106 |
| F07 | S1.5 | 8.3.gantt | pp. 104–106 |
| F08 | S2.1 | 8.4.emg | p. 107 |
| F09 | S2.2 | 8.4.amp | p. 107 |
| F10 | S2.3 | 8.4.adc | p. 107 |
| F11 | S2.4 | 8.4.rms | pp. 107–108 |
| F12 | S2.5 | 8.4.fsm | pp. 107–108 |
| F13 | S2.6 | 8.4.time | pp. 108–111 |
| F14 | S3.1 | 8.5 | pp. 112–114 |
| F15 | S4.1 | 8.1 | pp. 101–102 |
| F16 | S4.2 | 8.2 | pp. 103–104 |
| F17 | S5.1 | 8.6 | pp. 113–116 |
| F18 | S5.2 | 8.6.cnc | p. 117 |
| F19 | S6.1 | recap | pp. 104–106, 118 |
| F20 | S6.2 | end | — |

Not used, as in the old outline: the project-planning list of the three-finger hand (requirements, review, timeline, contingency, documentation) beyond the rover's chart; the success-to-EMG-intensity ratio and the ANOVA; the PCB printer and the other equipment beyond the 3-D printer and CNC; the individual sensors, ICs and actuators listed as "electrical tools"; the project links and the closing encouragement.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the rover, the chain strip, the scoreboard, the stop tags) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the electrical burst leading the movement on a time strip; the hand's four parts dropped into a pit parts tray | — |
| S0-2 | a camera walk down a pit aisle of five bays, their tags shrinking into the stop tags | — |
| S1-1 | a strip of hazard tape at the doorway that only the robot crosses | — |
| S1-2 | a solved rocker-bogie linkage over a rock, six contact lamps that never go out; top view turning on the spot | — |
| S1-3 | each sensor's physics drawn as it works; the readings as a halftone gas map | `halftoneLinearGradient` |
| S1-4 | the block diagram plugged up as a wiring harness; the reflex as the shortest lit path | — |
| S1-5 | Gantt bars laid as strips of tape; the sheet turned to the build drawing; a hatched contingency block | `pageTurn` |
| S2-1 | the muscle and trace saturating while tense; a whisper sinking under a red hum | `vibrance` |
| S2-2 | one trace flipped and laid on the other so the hum cancels; the hiss blurred off above the passband | `blur` |
| S2-3 | a strobe leaving sample dots; a voltage bar graded into bands; dots per wiggle at 500 Hz | `lut` |
| S2-4 | bars folded up, poured to one level and shrunk to the root; one bar per window into an envelope | — |
| S2-5 | a state token driven by a live envelope crossing a threshold; a model card too big for the chip | — |
| S2-6 | a two-lane timed heat with start lights; a glove's sensors rising past 3 N | — |
| S3-1 | the egg's safe band between slip and crack; a force loop drawn round each finger | — |
| S4-1 | a weigh-in scale for motors; a pulse carrying along the tendon past the stopped joint | — |
| S4-2 | a tug-of-war on two pulleys; an anatomy drawing replaced part by part | — |
| S5-1 | a pit toolbox's three foam drawers filling as tools are named | — |
| S5-2 | the tool head drawing `G01` and `G02` on an XY grid; encoders pulling a drift back | — |
| S6-1 | the rover's boxes lit by idea (callback S1-4), then standing up as real parts | `longShadows` |
| S6-2 | an arrow closing into a ring round the title | — |
