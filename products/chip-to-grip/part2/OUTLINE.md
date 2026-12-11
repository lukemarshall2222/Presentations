# Senses and Muscles
### How a robot reads the world and moves in it: sensors that turn the world into voltages, actuators that turn voltages back into motion, and the small circuits in between
*An explainer for the sensors, actuators and circuits pages of N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024), book pp. 19–33 (`material/emb-sys-robots.pdf`, PDF pp. 26–40). Facts and numbers on screen are the checked values from the old outline's Check notes, never the source's slips (Appendix A).*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "video 2 of 6", no *From Chip to Grip*, no "as we saw". The robot loop it needs (sensor, controller, actuator) is built in its own first slide from the hot-plate reflex. The screen never says "the book", "the chapter", "the authors", a chapter or section number, or a figure; page tags like *[pp. 26–31]* are production notes only. The recorded voice refers only to "this video" (F02), never outside it (Appendix D).
- **No people.** The recorded voice names none; "a person walking past" (F06) and "a different … person" (F12) are roles. The body drawn in this video (a hand, an arm, an eye, an ear, a nerve cell, muscles) is a generic grey line drawing, never a real person. Product names stay off screen; no logos, no product photos, no part numbers.
- **Forward references are dropped** on screen. The voice is fixed and promises nothing beyond the video.
- **Numbers are checked.** Every number and worked example is the old outline's checked value, never the source's slip (Appendix A): the echo (5.8 ms ⇒ about 0.99 m), the encoder (20 slots, 5 pulses = 90°), the pressure readings (precise within 0.1 kPa, about 0.8 kPa off), the servo pulses (≈ 1 to 2 ms every 20 ms), the stepper (200 steps, 1.8°), the PWM averages (3, 6, 9 V from 12 V). Anything drawn that is not from the source is labelled on screen: the body pictures (*illustration*), the 101.0 kPa true value, the 12 V battery and its rails, the 30° tilt and the 3-D printer (*for example*).
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (9.16 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "wobble" (15.28 s)*). Nothing is scheduled past a scene's recorded end. This series has no pause beats.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a reflex does, what a sensor turns into a voltage, which way a sensor faces, how an echo becomes a distance, what a spec-sheet word measures, how a muscle, a motor, a screw or a piston makes motion, which way current runs through an H, what a motor feels of a switched voltage. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below and the callbacks named as callbacks (S4-4 draws the Loop inside the servo; S6-1 recalls S1-2, S4-2, S4-3, S4-4, S4-6, S5-1, S5-3 and S5-4; S6-2 recalls S0-1's arm).
  - The metaphor world of this video is **the human body**: nerves for signals, eyes and ears for sensors, muscles and tendons for actuators and transmissions. The hot-plate reflex builds the loop; a nerve cell is the road map; a pupil and an eyelid tell analog from digital; an arm known with the eyes shut is proprioception; a mouth and an ear stand over the ultrasonic cans; each sensor is matched to its nearest human sense; the biceps and a tendon are an actuator and its transmission; a left hand shows the push on a wire; the servo is drawn as an anatomy plate; two opposing muscles stand beside the H-bridge. Plain diagram motion (a circuit lighting, a curve drawing, a rotor clicking) needs no metaphor. Nothing is borrowed from the other worlds of this series (a household, a city from above, surveying, a helmsman, a competition pit) or of earlier videos (railway, control tower, workshop, theatre, weather, post office, bank, garden, harbour).
  - Nothing repeats the signature devices of earlier videos: no conveyor, no shelf of lidded boxes or hinged lid, no claim tickets, no *VERIFIED* stamp or rows of status chips, no x-ray, no exploded view, no card flip, no `interpolatePath` morph, no odometer or count-up, no heat haze, no sonar sweep, no rack focus. Counters in S2-3 and S4-3 are ticks lit by the mechanism itself, one per event.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `region-blur` (`regionBlur`, S1-3): the room blurred and the arm kept sharp while the eyes are shut: you still know where your own arm is;
    - `waves` (S2-2): the ultrasonic ping rippling through the air between the sensor and the wall;
    - `speckle` (S2-4): droplets scattered over a rain sensor's tracks until one bridges them;
    - `noise-displacement` (`noiseDisplacement`, S3-2): the ideal straight line shaken into a real sensor's wobble, whose biggest gap is the linearity;
    - `turbulent-displace` (`turbulentDisplace`, S4-6): compressed air churning and squashing under a load, so the pneumatic rod bounces past its mark;
    - `outline` (S6-2): the hand and arm stripped to their contour, a line that reads as a body or as a robot arm.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2 or ÷ 2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 12:41.7 of recorded speech (761.68 s over 24 frames), about **12:57** with ~0.65 s per scene for tails and gaps. 7 sections, 24 slides. |
| **Assumed audience** | A technically curious viewer, a first-year engineering or CS student or a maker, who has seen a circuit but not built a robot. No maths beyond arithmetic. |
| **Thesis** | A robot, like a body, closes a loop: a sensor reads the world, a controller decides, an actuator moves. Sensors mostly work by letting the world change a resistance, a capacitance or an inductance, and a spec sheet says how well they do it. Actuators turn power back into force or torque: motors turn, steppers click, screws and pistons push, servos hold. Small circuits in between give each part its voltage, set a motor's direction and speed, and make weak signals readable. |
| **One-line answer** | Sensors turn the world into voltages, and actuators turn them back into motion. |

**Terminology (say each once, when it first appears; all are already in the recorded voiceover):**
- **Sensor**, **measurand** (the quantity measured), **analog** (any value in a range) and **digital** (fixed levels) signals.
- **Resistance, capacitance, inductance** as what a sensor lets the world change; **light-dependent resistor**; **MEMS** (micro-electro-mechanical systems).
- **Proprioceptive** (reads the robot itself; Latin *proprius*, one's own) and **exteroceptive** (reads the world).
- **Active infrared**; **passive infrared** with a **pyroelectric** crystal; **ultrasonic**; **rotary encoder**; **accelerometer**.
- **Accuracy**, **precision**, **error**; **sensitivity**, **linearity**, **resolution**, **saturation**, **range**; **response time** (95%); **repeatability**, **reproducibility**.
- **Actuator**, **torque**, **rotary** and **linear** actuators, **stroke**, transmission (gears, chains, belts, cables, screws).
- **Lorentz force**, **DC motor**, **AC induction motor**, **stepper motor**, **servo**, **potentiometer**, pulse width, **linear actuator**, **solenoid**, **muscle wire**, **pneumatic**, **hydraulic**.
- **Power supply**, **regulator**, rail; **H-bridge**, **shoot-through**; **pulse-width modulation (PWM)**; **amplifier**, **buffer**.

### Notation on screen
- **Words in Figtree, numbers and formulas in JetBrains Mono** (ligatures off): `343 m/s × 0.0058 s ÷ 2 ≈ 0.99 m`, `Δ output / Δ input`, `steps sent × 1.8° = angle`, `output = A − B`.
- **Units with a space:** `5.8 ms`, `101.0 kPa`, `10 mV per °C`, `12 V`, `3.3 V`, `1 g`, `≈ 1 ms`.
- **Switch names** in the H: `S1` top-left, `S2` bottom-left, `S3` top-right, `S4` bottom-right.
- **Never more than ~3 short lines of prose** on screen at once; lists build one item at a time, as said.

### Spoken forms
The voice says "zero point zero zero five eight" and "zero point nine nine" (F07), "3-D printers" (F15), "one g" (F08) and "PWM" as letters (F21, F23); the screen writes `0.0058`, `0.99`, *3-D printer*, `1 g` and *PWM*. Appendix B has the full list.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, warm paper-white text #ebe7e0, dim text #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for numbers and formulas.
- **Roles have colours, everywhere** (the series' palette, `C2G/OUTLINE.md` §10):
  - **blue** #6aa9ff: the controller and the electronics (chips, regulators, the amplifier, the driver board, current in a wire);
  - **amber** #ffbf5e: sensing (sensors, readings, traces, the nerve pulse);
  - **lilac** #b39dff: actuation (motors, pistons, the servo case, forces and torques, the motor fibre);
  - **red** #ff6b6b: error, fault and danger (the error bracket, saturation, `+V`, shoot-through);
  - **green** #5fd99a: the true value, the target, the checked answer, the takeaway banner;
  - **grey and white** #c9ced6 / #9aa3b5: the body and the natural world (hand, arm, eye, ear, nerve cell, magnets, walls, loads);
  - **gold** #e8c35a for oil and light rays; slate #9aa3b5 for air;
  - teal (geometry) is not used in this video.
- **The body is drawn as a fine grey line drawing,** like an anatomy plate: no faces, no skin tones, no named person. Muscles that act are tinted lilac, nerves that carry a reading amber.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Loop.** Three boxes in a row: *sensor* (amber), *controller* (blue), *actuator* (lilac), joined by arrows, with grey body captions under them (*skin · nervous system · muscles*). Born from the reflex arc in S0-1; appears in S0-2, S4-4 (small, inside the servo), S6-1 and S6-2.
2. **The Rover.** One small four-wheeled robot, flat and blue-grey, with a deck, a mast and a front face. S1-3 (fitted with sensors), S2-3 (its wheel's encoder), S5-1 (fed by three rails).
3. **The nerve pulse.** A bead of amber light running along a thin line into a blue controller chip: a reading arriving. S0-1, S0-2, S1-1, S1-2, S5-4.
4. **The H.** The four-switch bridge: `+V` rail on top, ground below, `S1`–`S4`, the motor across the middle. S5-2, S5-3 (one switch), S6-1.

### Running examples
- **The hot-plate reflex:** skin → spinal cord → arm muscles, without waiting for the brain (S0-1; callback S6-2).
- **The Rover** and its sensors: wheel encoders, battery monitor, accelerometer inside; ultrasound, infrared cliff sensor, gas, GPS, compass outside (S1-3).
- **The echo:** 5.8 ms ⇒ `343 m/s × 0.0058 s ÷ 2 ≈ 0.99 m`, about a metre (S2-2).
- **The encoder:** 20 slots; 5 pulses = a quarter turn = 90° (S2-3).
- **The pressure readings:** true 101.0 kPa (*for example*); readings 100.2, 100.3, 100.2 kPa; precise within 0.1, about 0.8 kPa off: the error (S3-1).
- **The servo:** a pulse every 20 ms; ≈ 1 ms one end, 1.5 ms the middle, ≈ 2 ms the other end (S4-4).
- **The stepper:** 200 steps a turn, 1.8° each (S4-3).
- **The rails:** a 12 V battery (*for example*): 12 V for the motors, 5 V for the controller, 3.3 V for the sensors (S5-1).
- **PWM** from 12 V: on a quarter of the time ⇒ 3 V; half ⇒ 6 V; three quarters ⇒ 9 V (S5-3).

---

## S0. Cold open (~0.7 min) *[p. 19]*

**S0.1: The hot plate**
- Touch a hot plate and the hand is back before any thought: nerves in the skin send a signal to the spinal cord, which fires straight back to the arm muscles without waiting for the brain.
- That is a robot's loop, made of a body: a sensor (the skin), a controller (the nervous system), an actuator (the muscles).

*Voiceover (recorded, F01, 25.28 s; cues s1 4.24 · s2 9.16 · s3 15.80):*
> Touch a hot plate, and your hand is back before you've even thought about it. {s1} Nerves in your skin turn the heat into a signal that races to your spinal cord. {s2} The spinal cord doesn't wait for the brain. It fires straight back to your arm muscles, and they pull your hand away. {s3} That's a robot's loop, made of you. A sensor, the skin. A controller, the nervous system. An actuator, the muscles.

*Animation, slide S0-1 · The hot plate*
- On "Touch" (0.00 s) a grey line drawing of a hand and forearm lowers onto a hot plate; on "hot" (0.40 s) the plate's top glows red and a few still red heat lines rise from it (drawn lines, no shimmer). On "thought" (3.08 s) a small grey brain outline sets top-right, joined to the arm by a dotted line; it stays unlit for the whole slide.
- **The device: the reflex arc traced, then straightened into a loop.** s1 (4.24 s): on "Nerves" (4.24 s) a fine amber sensory fibre draws from the fingertip up the arm to a cross-section of the spinal cord, right of centre (a pale oval with its grey butterfly inside, *illustration*); on "signal" (6.60 s) the nerve pulse (recurring 3) leaves the fingertip and reaches the cord on "cord." (8.32 s).
- s2 (9.16 s): on "wait" (10.32 s) the dotted path up to the brain flickers once and stays dark; on "brain." (11.00 s) a small caption by it: *not in this loop*. On "fires" (11.92 s) a lilac motor fibre draws from the cord back to the upper-arm muscle and a lilac pulse runs down it; on "muscles," (13.28 s) the biceps shortens and thickens; on "away." (14.80 s) the forearm swings up about the elbow, the hand clear of the plate.
- s3 (15.80 s): on "loop," (16.88 s) the arc's whole path (fingertip → cord → muscle → hand) is traced again as one bright closed line and the anatomy fades to 30%. The line pulls straight into a row of three boxes under the picture, the Loop (recurring 1): on "sensor," (18.96 s) the amber *sensor* box, its caption *skin* setting on "skin." (19.84 s); on "controller," (20.80 s) the blue *controller* box, *nervous system* on "nervous" (21.84 s); on "actuator," (23.28 s) the lilac *actuator* box, *muscles* on "muscles." (24.40 s).

**S0.2: Title and road map**
- A robot needs the same three things; this video opens two of the boxes.
- Road map: **sensors** (how a machine turns the world into electrical signals, and how to read a sensor's spec sheet); **actuators** (the motors and pistons that turn power back into motion); **the small circuits in between**.

*Voiceover (recorded, F02, 19.44 s; cues s1 5.36 · s2 12.24 · s3 17.12):*
> A robot needs the same three things, and this video opens two of the boxes. {s1} Sensors: how a machine turns the world into electrical signals, and how to read a sensor's spec sheet. {s2} Actuators: the motors and pistons that turn power back into motion. {s3} And the small circuits in between.

*Animation, slide S0-2 · Title and road map*
- On "robot" (0.08 s) the Loop (recurring 1) sits low in the frame; on "three" (1.36 s) its boxes pulse once each, left to right. On "opens" (3.28 s) the title *Senses and Muscles* sets in large above it; on "two" (3.76 s) the sensor and actuator boxes brighten and the controller box dims to 40%.
- **The device: the road map laid along one nerve cell.** On "boxes." (4.16 s) the title lifts to the upper third, the Loop fades, and a single nerve cell draws across the middle in grey (*illustration*): branching endings on the left, a long fibre, and a terminal resting on a strip of muscle on the right.
- s1 (5.36 s): on "Sensors:" (5.36 s) the branching endings light amber and *1 · sensors* sets above them; on "world" (7.68 s) three small grey icons (a sun, a sound arc, a thermometer) drift into the endings; on "electrical" (8.32 s) the nerve pulse (recurring 3) starts along the fibre and stops a third of the way; on "spec" (11.12 s) a small spec-sheet card tucks under the label.
- s2 (12.24 s): on "Actuators:" (12.24 s) the muscle strip at the right lights lilac, *2 · actuators*; on "motors" (13.52 s) a motor icon, and on "pistons" (14.16 s) a piston icon, set beside it; on "motion." (16.24 s) the muscle strip contracts once.
- s3 (17.12 s): on "circuits" (18.00 s) the long fibre between lights blue, *3 · the circuits in between*, and the pulse runs on to the muscle, which twitches; on "between." (18.64 s) everything holds.

---

## S1. What a sensor does (~1.7 min) *[pp. 19–20]*

**S1.1: From the world to a signal**
- A sensor turns something physical into an electrical signal, a voltage or a current. The thing it measures is the **measurand**: a temperature, a light level, a pressure, a sound, a touch.
- The signal is **analog** (any value in its range) or **digital** (only fixed levels, like on and off).
- Either way, it ends up in the controller.

*Voiceover (recorded, F03, 25.76 s; cues s1 11.76 · s2 15.00 · s3 23.24):*
> A sensor turns something physical into an electrical signal. The thing it measures is called the measurand: a temperature, a light level, a pressure, a sound, a touch. {s1} The sensor turns it into a voltage or a current. {s2} That signal is either analog, able to take any value in its range, or digital, with only fixed levels, like on and off. {s3} Either way, it ends up in the controller.

*Animation, slide S1-1 · From the world to a signal*
- On "sensor" (0.16 s) an amber sensor box sits left of centre, an empty input port on its left and a wire leaving on its right; on "electrical" (2.48 s) the wire lights.
- On "measurand:" (5.76 s) the word sets above the input port. The measurands arrive at the port one by one as small grey icons, each absorbed as it lands: on "temperature," (7.24 s) a thermometer, on "light" (7.92 s) a sun, on "pressure," (9.12 s) a weight, on "sound," (10.00 s) a sound arc, on "touch." (10.92 s) a fingertip.
- s1 (11.76 s): on "voltage" (13.12 s) a small meter on the wire shows `V` and its needle lifts; on "current." (14.20 s) a second scale, `A`, under it.
- **The device: a pupil for analog, an eyelid for digital.** s2 (15.00 s): the wire forks in two. On "analog," (16.08 s) the upper branch ends at a grey eye whose pupil widens and narrows smoothly through every size, beside an amber trace that glides through every level with it; on "range," (18.40 s) two dashed lines mark the bottom and top of the trace's range. On "digital," (19.36 s) the lower branch ends at a second eye whose lid only snaps fully open or fully shut, beside a trace that jumps between two levels: on "on" (21.76 s) the lid opens, `1`; on "off." (22.32 s) it shuts, `0` (*illustration*).
- s3 (23.24 s): on "Either" (23.24 s) both traces bend into a blue controller chip on the right; on "controller." (25.12 s) a nerve pulse (recurring 3) runs along each branch into the chip, which lights.

**S1.2: Resistance, capacitance, inductance**
- Most sensors work the same way: something inside changes when the world does, a resistance, a capacitance or an inductance.
- A light-dependent resistor conducts better in light, so its resistance drops. Two tiny plates, one on a spring, move closer when shaken, so the capacitance rises; etched into silicon this is **MEMS**, inside almost every motion sensor. Metal near a coil changes its inductance.
- A small circuit turns each change into a voltage the controller can read.

*Voiceover (recorded, F04, 37.04 s; cues s1 9.20 · s2 14.16 · s3 29.20 · s4 32.72):*
> Most sensors work the same way. Something inside changes when the world does: a resistance, a capacitance or an inductance. {s1} A light-dependent resistor conducts better in light, so its resistance drops. {s2} Two tiny plates, one on a spring: shake them and they move closer, and the capacitance rises. Etched into silicon, this is MEMS, micro-electro-mechanical systems, the inside of almost every motion sensor. {s3} Bring metal near a coil and its inductance changes. {s4} A small circuit turns each change into a voltage the controller can read.

*Animation, slide S1-2 · Resistance, capacitance, inductance*
- On "sensors" (0.40 s) three empty panels set side by side; the letters set in them, amber, as said: on "resistance," (5.68 s) `R`, on "capacitance" (6.76 s) `C`, on "inductance." (7.84 s) `L`.
- **The device: the world's hand on each component, moving its insides as they really behave.** s1 (9.20 s): on "light-dependent" (9.28 s) the left panel becomes a light-dependent resistor, a squiggle of track with a few charge dots barely drifting through it; on "light," (11.68 s) gold rays fall on it, more dots break free and the drift quickens; on "drops." (13.20 s) a readout beside it falls, `R ↓`.
- s2 (14.16 s): on "plates," (14.80 s) two plates in the middle panel, the right one on a spring; on "shake" (17.04 s) the panel is jolted sideways and the sprung plate swings; on "closer," (18.24 s) the gap narrows and the field lines between the plates crowd together; on "rises." (19.84 s) `C ↑`. On "Etched" (20.96 s) the camera pushes into the panel until the plates become rows of comb fingers in a grey silicon chip; on "MEMS," (23.04 s) the label *MEMS*, its expansion setting under it on "micro-electro-mechanical" (23.92 s); the camera pulls back by "sensor." (28.24 s).
- s3 (29.20 s): on "metal" (29.52 s) a grey metal block slides towards a coil in the right panel; on "inductance" (31.16 s) the coil's field lines bend into the block; on "changes." (31.76 s) `L` takes a small change mark.
- s4 (32.72 s): on "circuit" (33.20 s) the three panels' outputs drop into one small blue circuit box along the bottom; on "voltage" (35.12 s) a voltage trace leaves it; on "read." (36.48 s) a nerve pulse (recurring 3) runs into a controller chip at the right.

**S1.3: Inside and outside**
- Fit sensors to a small wheeled robot. Some read the robot itself: encoders count how far the wheels have turned, a monitor watches the battery, an accelerometer feels tilt and jolts. These are **proprioceptive** (Latin, "one's own").
- Others read the world: ultrasound in front finds obstacles, infrared underneath spots a table edge, a gas sensor sniffs the air, GPS gives position and a compass heading. These are **exteroceptive**.
- A body has both: you know where your arm is with your eyes shut, and you can see the room.

*Voiceover (recorded, F05, 40.48 s; cues s1 4.16 · s2 18.88 · s3 34.96):*
> Take a small wheeled robot and start fitting sensors. {s1} Some read the robot itself: encoders count how far the wheels have turned, a monitor watches the battery, an accelerometer feels tilt and jolts. These are proprioceptive, from the Latin for 'one's own'. {s2} Others read the world. Ultrasound on the front finds obstacles. Infrared underneath spots a table edge. A gas sensor sniffs the air. GPS says where it is, and a compass which way it faces. These are exteroceptive. {s3} You have both kinds: you know where your arm is with your eyes shut, and you can see the room.

*Animation, slide S1-3 · Inside and outside*
- On "robot" (1.28 s) the Rover (recurring 2) rolls in to the centre, large; on "fitting" (2.56 s) a few empty mounting dots appear on its body.
- **The device: sensing arrows that point inward or outward.** s1 (4.16 s): on "itself:" (5.24 s) a thin lilac line traces the Rover's own outline. On "encoders" (6.44 s) an amber encoder disc sets on the near wheel with a small arrow pointing *into* the robot, and on "wheels" (7.92 s) the wheel turns a quarter; on "battery," (10.48 s) a monitor on the battery, inward arrow; on "accelerometer" (11.28 s) a chip on the deck, inward arrow, and on "tilt" (12.64 s) the Rover rocks once. On "proprioceptive," (14.96 s) the label sets on the left; on "Latin" (16.48 s) under it, small: *proprius: one's own*.
- s2 (18.88 s): on "world." (19.76 s) the frame widens to show a wall ahead and a table edge under the front wheels. Each outside sensor sets with an arrow pointing *out*: on "Ultrasound" (20.72 s) at the front, its arrow reaching the wall; on "Infrared" (23.52 s) underneath, its arrow down to the table edge, which lights on "edge." (25.60 s); on "gas" (26.48 s) on top, a wisp drawn in on "sniffs" (27.28 s); on "GPS" (28.72 s) on the mast, an arrow to the sky; on "compass" (30.72 s) a small needle that swings to north. On "exteroceptive." (33.44 s) the label sets on the right. Inward arrows are lilac-tipped, outward ones amber.
- **`regionBlur`, the video's only one.** s3 (34.96 s): on "You" (34.96 s) the Rover slides left and a grey arm with an open eye above it sets on the right (*illustration*), small inward arrows at the shoulder, elbow and wrist. On "eyes" (37.92 s) the eye closes and the region blur takes the whole frame except a sharp region round the arm, whose inward arrows stay crisp; on "see" (39.60 s) the eye opens, the blur lifts, and an outward arrow reaches from the eye into the room.

---

## S2. A tour of sensors (~2.7 min) *[pp. 20–25]*

**S2.1: Infrared, two ways**
- **Active** infrared shines an invisible beam and watches for the reflection; more light back means something is close.
- **Passive** infrared (the kind on a porch light) has no beam. A **pyroelectric** crystal makes a tiny charge when its temperature *changes*. Two crystals are wired so their signals subtract.
- A person walking past warms one, then the other: the output jumps one way, then the other. A room that's simply warm warms both equally, and they cancel. So it notices people moving and ignores a heater that's been on all day.

*Voiceover (recorded, F06, 38.80 s; cues s1 3.60 · s2 12.00 · s3 24.40 · s4 34.64):*
> Infrared sensors come in two quite different kinds. {s1} An active one shines an invisible infrared beam and watches for the reflection. More light coming back means something is close. {s2} A passive one, the kind on a porch light, has no beam. It holds a pyroelectric crystal, which makes a tiny charge when its temperature changes. There are two, wired so their signals subtract. {s3} A person walking past warms one, then the other, so the output jumps one way, then the other. A room that's simply warm warms both equally, and they cancel. {s4} So it notices people moving, and ignores a heater that's been on all day.

*Animation, slide S2-1 · Infrared, two ways*
- On "two" (1.52 s) the frame divides into two empty panels, *active* left and *passive* right.
- s1 (3.60 s): on "active" (3.76 s) an amber board with an emitter and a receiver sits in the left panel; on "invisible" (5.04 s) a beam leaves the emitter as a barely visible dashed line; on "infrared" (5.68 s) it is redrawn in a soft false-colour red, labelled *infrared, drawn visible*; on "reflection." (7.92 s) it bounces off a grey block and returns to the receiver. On "More" (8.80 s) the block slides closer and, on "close." (10.96 s), the returning beam thickens and a bar by the receiver rises.
- s2 (12.00 s): on "passive" (12.16 s) a sensor with a faceted dome sets in the right panel, a small porch-lamp icon beside it on "porch" (13.68 s); on "no" (14.80 s) a beam sketched over it is struck out. On "pyroelectric" (16.40 s) the dome lifts away to show a crystal with a temperature bar beside it; the bar rises, and on "charge" (18.88 s) `+` signs gather on the crystal's faces; on "changes." (20.16 s) the bar holds steady and the `+` signs drain away: charge only while the temperature is changing. On "two," (21.44 s) a second crystal sets beside the first, *A* and *B*; on "subtract." (23.36 s) a `−` joins them: `output = A − B`.
- **The device: the output trace written by a moving warm body.** s3 (24.40 s): on "person" (24.56 s) a plain grey figure with a soft warm halo walks left to right across the panel; on "warms" (25.76 s) crystal A glows and the trace under the crystals jumps up; on "other," (27.04 s) B glows and the trace swings down; on "other." (29.76 s) it settles flat. On "room" (30.64 s) a warm wash fills the whole panel; on "both" (32.48 s) A and B glow equally; on "cancel." (33.68 s) the trace stays flat.
- s4 (34.64 s): on "people" (35.36 s) the up-and-down blip is ringed, *moving*; on "heater" (37.16 s) a heater icon glows steadily in the corner, its stretch of trace flat, labelled *ignored* on "day." (38.24 s).

**S2.2: Ultrasonic: timing an echo**
- An ultrasonic sensor works like a bat: a tiny speaker and a microphone. It sends a ping too high to hear; the ping bounces off whatever is in front, and the echo comes back.
- Say the echo arrives after 5.8 ms. Sound travels about 343 m/s, and the time covers the trip there and back, so halve it: `343 m/s × 0.0058 s ÷ 2 ≈ 0.99 m`. The wall is about a metre away.
- It works just as well in the dark.

*Voiceover (recorded, F07, 35.52 s; cues s1 5.36 · s2 8.40 · s3 12.88 · s4 16.56):*
> An ultrasonic sensor works like a bat: a tiny speaker and a microphone. {s1} It sends a ping, too high for you to hear. {s2} The ping bounces off whatever is in front, and the echo comes back. {s3} Say the echo arrives after 5.8 milliseconds. {s4} Sound travels about 343 metres a second, and the time covers the trip there and back, so halve it. 343 times zero point zero zero five eight, halved, is zero point nine nine. The wall is about a metre away, and the sensor works just as well in the dark.

*Animation, slide S2-2 · Ultrasonic: timing an echo*
- On "ultrasonic" (0.24 s) an amber module with two round cans sets on the left, a grey wall on the right. On "speaker" (3.36 s) the left can is labelled *speaker*, with a small grey mouth icon over it; on "microphone." (4.24 s) the right can, *microphone*, a small grey ear icon over it (*illustration*).
- **`waves`, the video's only one.** s1 (5.36 s): on "ping," (6.12 s) amber arcs leave the speaker and the `waves` effect ripples the band of air between module and wall as the ping crosses it, for about two seconds; on "hear." (7.60 s) a small hearing scale under the ear icon, its bar ending well short of where the ping sits: *above hearing*.
- s2 (8.40 s): on "bounces" (8.96 s) the arcs meet the wall and turn back; on "echo" (11.20 s) the returning arcs reach the microphone, which flashes once.
- s3 (12.88 s): on "arrives" (13.52 s) a time strip runs under the picture from *ping* to *echo*; on "5.8" (14.48 s) its bracket reads `5.8 ms`.
- **The device: the there-and-back path folded in half.** s4 (16.56 s): on "343" (17.68 s) `343 m/s` sets above the strip; on "trip" (21.32 s) the path is drawn as one long line out to the wall and back; on "halve" (23.04 s) it folds at the wall, the return leg laying itself over the outgoing one and dimming. On "343" (24.00 s) the working sets in mono, `343 m/s × 0.0058 s ÷ 2`; on "nine." (30.24 s) `≈ 0.99 m` in green. On "metre" (32.08 s) a tape runs from module to wall, `1 m`; on "dark." (35.08 s) the scene dims to near black and one last ping and echo still come back.

**S2.3: Encoders and accelerometers**
- A **rotary encoder** is a slotted disc on a motor shaft with a beam of light shining through. As it turns, the slots chop the light into pulses. With 20 slots, 5 pulses is a quarter turn, 90°; pulses per second give the speed.
- An **accelerometer** is a tiny mass on springs inside a chip. Speed up and the mass lags behind.
- It also feels gravity: sitting still it reads 1 g straight down; tilt it and that pull moves to another axis. That is how a robot, or a phone, knows which way is up.

*Voiceover (recorded, F08, 40.56 s; cues s1 3.28 · s2 9.12 · s3 20.80 · s4 28.08):*
> Two sensors a robot uses on itself. {s1} A rotary encoder is a slotted disc on a motor shaft, with a beam of light shining through. {s2} As it turns, the slots chop the light into pulses. With 20 slots, 5 pulses is a quarter turn, 90 degrees, and pulses per second give the speed. {s3} An accelerometer is a tiny mass on springs inside a chip. Speed up, and the mass lags behind. {s4} It also feels gravity. Sitting still, it reads one g, straight down. Tilt it, and that pull moves to another axis, which is how a robot, or a phone, knows which way is up.

*Animation, slide S2-3 · Encoders and accelerometers*
- On "robot" (1.12 s) the Rover (recurring 2) sits small on the left; on "itself." (2.08 s) the camera pushes in to its rear wheel.
- **The device: light chopped into pulses by a turning disc.** s1 (3.28 s): on "slotted" (4.80 s) a lilac disc with 20 slots sits on the motor shaft; on "light" (7.44 s) an amber beam crosses the disc's rim from a small emitter to a receiver, through one slot.
- s2 (9.12 s): on "turns," (9.44 s) the disc turns; on "chop" (10.88 s) each slot that passes lets the beam through and the receiver writes one square pulse on a trace to its right. On "20" (13.28 s) the disc is labelled `20 slots`; on "5" (14.40 s) five pulses are bracketed, a small tick lit under each; on "quarter" (15.68 s) the quarter of the disc that turned is shaded, and on "90" (16.60 s) it reads `90°`. On "per" (18.48 s) a one-second window slides along the trace; on "speed." (19.52 s) `pulses per second ⇒ speed`.
- s3 (20.80 s): the camera pulls back and a chip cut-away sets on the right: on "mass" (22.88 s) a block, on "springs" (23.36 s) two springs holding it. On "Speed" (25.44 s) the chip slides sharply right; on "lags" (26.80 s) the block stays behind, one spring stretched and the other squashed.
- s4 (28.08 s): on "gravity." (29.36 s) a grey arrow points down through the block; on "g," (32.24 s) a readout `z: 1 g · x: 0`. On "Tilt" (33.84 s) the chip tilts 30° (*for example*); on "moves" (35.60 s) the block slides towards the low end and the readout shares the pull, `z: 0.87 g · x: 0.5 g`; on "phone," (38.80 s) a phone outline tilts with the chip; on "up." (40.32 s) a small green up-arrow.

**S2.4: A sensor for almost everything**
- **Touch:** a finger's capacitance. **Pressure:** resistance changes when squeezed. **Temperature chip:** its voltage rises 10 mV per degree. **Colour:** red, green and blue measured separately.
- **GPS:** timing signals from satellites. **Magnetic:** the Earth's field, so a compass. **Sound:** a microphone and amplifier. **Flow:** one pulse per turn of a little rotor.
- **Rain:** water bridging its tracks. **Gas:** a heated element whose resistance changes in certain gases. **Faces:** a camera module. **Biosensor:** a biological layer that reacts to one particular substance.

*Voiceover (recorded, F09, 46.88 s; cues s1 2.72 · s2 16.80 · s3 31.20):*
> There's a sensor for almost anything. {s1} Touch sensors feel a finger's capacitance. Pressure sensors change resistance when squeezed. A temperature chip's voltage rises ten millivolts per degree. Colour sensors measure red, green and blue separately. {s2} GPS times signals from satellites. A magnetic sensor measures the Earth's field, so it works as a compass. A microphone and amplifier pick up sound. A flow sensor counts one pulse per turn of a little rotor. {s3} A rain sensor notices water bridging its tracks. A gas sensor's heated element changes resistance in certain gases. A camera module can read faces. And a biosensor uses a biological layer that reacts to one particular substance.

*Animation, slide S2-4 · A sensor for almost everything*
- On "anything." (1.52 s) a 4 × 3 grid of empty amber tiles sets in, with a small header over the grid's right edge: *nearest human sense* (*illustration*). Each tile fills as its sensor is named, with a one-line principle and, in its corner, a small grey icon of the body's sense that does the same job, or an empty dashed circle where the body has none.
- **The device: each sensor matched to a sense of the body, or to none.** s1 (2.72 s): on "Touch" (2.72 s) *touch: a finger's capacitance*, corner a fingertip; on "Pressure" (5.60 s) *pressure: resistance when squeezed*, a palm; on "temperature" (9.04 s) *temperature chip*, skin, with `10 mV per °C` setting on "ten" (10.88 s); on "Colour" (12.88 s) *colour*, an eye, three small channels lighting on "red," (14.16 s), "green" (14.64 s) and "blue" (15.20 s).
- s2 (16.80 s): on "GPS" (16.80 s) *GPS: timing satellite signals*, an empty circle; on "magnetic" (19.88 s) *magnetic: the Earth's field*, an empty circle, a needle swinging north on "compass." (23.12 s); on "microphone" (24.24 s) *sound: microphone + amplifier*, an ear; on "flow" (27.28 s) *flow: one pulse per turn*, an empty circle, a tiny rotor turning once on "pulse" (28.80 s).
- **`speckle`, the video's only one.** s3 (31.20 s): on "rain" (31.36 s) the rain tile enlarges to show two interleaved comb tracks; on "water" (32.64 s) the speckle effect scatters droplets across it; on "bridging" (33.12 s) one drop spans two tracks and a thin current line lights through it; the speckle clears and the tile shrinks back, corner: skin. On "gas" (34.92 s) *gas: a heated element*, a nose, the element glowing on "heated" (35.64 s); on "camera" (39.36 s) *faces: a camera module*, an eye; on "biosensor" (41.92 s) *biosensor: a biological layer*, a tongue, and on "substance." (46.12 s) one small shape locks into a matching site on the layer.

---

## S3. Reading a spec sheet (~1.8 min) *[p. 26]*

**S3.1: Accurate versus precise**
- **Accuracy:** how close readings land to the truth. **Precision:** how close they land to each other.
- A tight cluster in the wrong place is precise, not accurate; scattered readings centred on the truth are accurate on average, not precise.
- In numbers: true pressure 101.0 kPa (*for example*); readings 100.2, 100.3, 100.2 kPa. They agree within 0.1, so precise; they are about 0.8 kPa off, and that gap is the **error**.

*Voiceover (recorded, F10, 41.76 s; cues s1 7.48 · s2 18.48 · s3 23.76):*
> The first two words on a spec sheet are easy to mix up. Picture a dartboard with the true value in the middle. {s1} Accuracy is how close readings land to the truth. Precision is how close they land to each other. A tight cluster in the wrong place is precise, but not accurate. {s2} Scattered readings centred on the truth are accurate on average, but not precise. {s3} In numbers: the true pressure is 101.0 kilopascals, and a sensor reads 100.2, 100.3, 100.2. They agree within a tenth, so it's precise. But they're about 0.8 off, and that gap is called the error.

*Animation, slide S3-1 · Accurate versus precise*
- On "dartboard" (4.40 s) a slate dartboard sets in, left of centre; on "true" (5.40 s) its bullseye fills green, *true value*.
- s1 (7.48 s): on "Accuracy" (7.48 s) a green line from the bull outward, *accuracy: how close to the truth*; on "Precision" (11.12 s) a dashed ring, *precision: how close to each other*. On "tight" (14.20 s) five amber darts land in a tight cluster up and right of the bull; on "precise," (16.24 s) a small ✓ *precise*; on "accurate." (17.52 s) ✗ *accurate*.
- s2 (18.48 s): on "Scattered" (18.48 s) a second board beside it takes five scattered darts; on "centred" (19.48 s) their average is marked with a small cross on the bull; on "average," (21.36 s) ✓ *accurate on average*; on "precise." (22.60 s) ✗ *precise*.
- **The device: the dartboard unrolled into a pressure scale.** s3 (23.76 s): on "numbers:" (23.92 s) the second board fades and the first unrolls along one radius into a horizontal scale in kPa, the bull becoming a green tick; on "101.0" (26.16 s) the tick reads `101.0` (*for example*). The readings land on the scale as darts: on "100.2," (30.32 s), on "100.3," (31.72 s) and on "100.2." (33.00 s). On "tenth," (35.52 s) a small bracket over the three, `0.1`; on "0.8" (38.16 s) a red bracket from the cluster to the green tick, `≈ 0.8 kPa`; on "error." (41.20 s) the bracket is labelled *error*.

**S3.2: One curve, five numbers**
- Input along the bottom, output up the side; an ideal sensor draws a straight line.
- **Sensitivity:** the slope, how much the output moves per step of input. **Linearity:** the biggest gap between the real curve and the line. **Resolution:** the smallest step it can tell apart (zoom in and the curve is a staircase).
- **Saturation:** push too far and the output stops changing, pinned at the top. **Range:** the stretch of inputs it is built to measure.

*Voiceover (recorded, F11, 34.72 s; cues s1 8.88 · s2 14.32 · s3 19.52 · s4 25.68 · s5 31.12):*
> Most of the rest fits on one curve: input along the bottom, output up the side. An ideal sensor draws a straight line. {s1} Its slope is the sensitivity: how much the output moves per step of input. {s2} Real sensors wobble around the line; the biggest gap is the linearity. {s3} Zoom in and the curve is a staircase. The smallest step it can tell apart is the resolution. {s4} Push too far and the output stops changing, pinned at the top: saturation. {s5} And the stretch of inputs it's built to measure is its range.

*Animation, slide S3-2 · One curve, five numbers*
- On "input" (2.88 s) the horizontal axis draws, *input*; on "output" (4.40 s) the vertical one, *output*; on "straight" (7.68 s) a dashed green ideal line draws corner to corner.
- s1 (8.88 s): on "slope" (9.12 s) a small rise-over-run triangle sets on the line; on "sensitivity:" (9.92 s) the label; on "per" (12.64 s) the triangle slides up the line once, keeping its shape: `Δ output / Δ input`.
- **`noiseDisplacement`, the video's only one.** s2 (14.32 s): on "Real" (14.32 s) an amber copy of the line lifts off the green one; on "wobble" (15.28 s) the noise displacement shakes it into a wavering curve for about two seconds, then lets it settle into one fixed shape, still near the line; on "biggest" (17.12 s) a red bracket marks the widest gap; on "linearity." (18.28 s) the label.
- s3 (19.52 s): on "Zoom" (19.52 s) the camera pushes in on a short stretch of the amber curve; on "staircase." (21.04 s) the smooth stroke resolves into small flat steps; on "smallest" (22.40 s) one step's height is bracketed and, on "resolution." (24.48 s), labelled; the camera pulls back.
- s4 (25.68 s): on "Push" (25.68 s) an input marker slides right along the axis, an output marker rising with it; on "stops" (27.44 s) the curve bends flat and the output marker stops while the input keeps going; on "saturation." (29.92 s) a red label on the flat top. s5 (31.12 s): on "stretch" (31.44 s) a bracket draws along the input axis from zero to the knee; on "range." (33.92 s) it is labelled *range*.

**S3.3: How fast, and how repeatable**
- Change the input all at once: the temperature jumps. The output doesn't jump with it; it creeps up and settles.
- **Response time:** the time to get 95% of the way. A slow sensor reports the world as it was a moment ago.
- **Repeatability:** same sensor, same conditions, again and again, same answer? **Reproducibility:** the same with a different instrument, person or lab.

*Voiceover (recorded, F12, 29.36 s; cues s1 4.00 · s2 5.44 · s3 9.76 · s4 17.92):*
> Two more. Suppose the input changes all at once. {s1} The temperature jumps. {s2} The output doesn't jump with it; it creeps up and settles. {s3} The time to get 95 percent of the way is the response time. A slow sensor reports the world as it was a moment ago. {s4} Repeatability asks: same sensor, same conditions, again and again, same answer? Reproducibility asks the same with a different instrument, person or lab.

*Animation, slide S3-3 · How fast, and how repeatable*
- On "input" (1.84 s) a time plot sets in on the left, *temperature* and *reading* sharing one axis.
- s1 (4.00 s): on "jumps." (4.64 s) a green step input leaps up.
- **The device: the step response drawn in real time, and its lag read back.** s2 (5.44 s): on "doesn't" (6.16 s) the amber output stays where it was for a moment; on "creeps" (7.84 s) it draws upward in real time, curving; on "settles." (8.72 s) it levels off just under the green line.
- s3 (9.76 s): on "95" (10.48 s) a dashed line at 95% of the final value; on "response" (12.68 s) a bracket along the time axis from the step to where the amber crosses the dashed line, *response time*. On "reports" (14.80 s) a playhead stops just after the step, where the green is already high and the amber still low; on "ago." (17.04 s) a ghost of the input's earlier, lower level is pinned beside the amber reading, *what it reports: a moment ago*.
- s4 (17.92 s): on "Repeatability" (17.92 s) the plot moves to the right half and a card sets on the left with one sensor icon; on "again" (21.96 s) and on "again," (22.52 s) two more amber traces draw over the first, landing right on it; on "answer?" (23.52 s) ✓ *repeatable*. On "Reproducibility" (24.48 s) a second card; three more traces lay over the first, each slightly apart, as named: on "instrument," (27.56 s) a different sensor icon's, on "person" (28.24 s) a grey hand icon's, on "lab." (28.72 s) a building icon's.

---

## S4. Actuators: the muscles (~3.3 min) *[pp. 26–31]*

**S4.1: Actuators: the muscles**
- An actuator turns energy (electrical, compressed air, oil under pressure) into a force, or a turning force, a **torque**.
- **Rotary** actuators turn, rated by torque and speed. **Linear** ones push and pull, rated by **stroke** (how far they travel), force and speed.
- They drive a joint directly, or through gears, chains, belts, cables or screws, which trade speed for force.

*Voiceover (recorded, F13, 29.60 s; cues s1 10.96 · s2 21.76):*
> Now the muscles. An actuator turns energy, electrical, compressed air or oil under pressure, into a force, or a turning force, a torque. {s1} Rotary actuators turn, and are rated by torque and speed. Linear ones push and pull, and are rated by stroke, how far they travel, plus force and speed. {s2} They drive a joint directly, or through gears, chains, belts, cables or screws, which trade speed for force.

*Animation, slide S4-1 · Actuators: the muscles*
- On "muscles." (0.56 s) a grey line drawing of an arm sets in on the left, the biceps drawn as a lilac band from shoulder to forearm (*illustration*).
- On "actuator" (2.00 s) a lilac *actuator* box sets on the right; energy arrives on its left as three pills: on "electrical," (4.00 s) a lightning bolt, on "compressed" (4.88 s) an air puff, on "oil" (5.84 s) an oil drop. On "force," (7.68 s) a straight lilac arrow leaves the box; on "torque." (9.92 s) a curved arrow beside it.
- **The device: the arm's muscle and tendon as actuator and transmission.** s1 (10.96 s): on "Rotary" (10.96 s) the forearm swings about the elbow under a curved arrow, *rotary: torque, speed*. On "Linear" (15.20 s) the biceps band shortens and the arm curls; on "stroke," (17.92 s) the length it shortened is bracketed, *stroke*; on "force" (20.32 s) and on "speed." (20.80 s) the two labels join it.
- s2 (21.76 s): on "joint" (22.32 s) a motor icon sits right on the elbow, *direct*; on "gears," (24.08 s) the motor moves back up the upper arm and a cord draws from it over the elbow to the forearm, like a tendon. The list sets as said, on "chains," (24.96 s), "belts," (25.48 s), "cables" (26.04 s) and "screws," (26.64 s), with *cables* lit. On "trade" (27.84 s) two meshing gears set under the arm, small driving large: the small one spins fast, the large one slowly, `speed ⇒ force`.

**S4.2: The electric motor**
- A wire carrying current through a magnetic field feels a push sideways to both: the **Lorentz force**. Wound into a loop on a shaft, one side is pushed up and the other down, so it turns.
- Reverse the current and the push reverses: the motor turns the other way. That's a **DC motor**, which drives most small robots' wheels.
- An **AC motor**'s fixed coils make a field that rotates; it induces currents in the rotor, which is dragged round after it. These **induction motors** are the workhorses of factories.

*Voiceover (recorded, F14, 38.00 s; cues s1 2.72 · s2 17.12 · s3 26.44):*
> The workhorse is the electric motor. {s1} A wire carrying current through a magnetic field feels a push, sideways to both: the Lorentz force. Wind the wire into a loop on a shaft, and one side is pushed up while the other is pushed down, so it turns. {s2} Reverse the current and the push reverses: the motor turns the other way. That's a DC motor, which drives most small robots' wheels. {s3} An AC motor's fixed coils make a field that rotates. It induces currents in the rotor, which gets dragged round after it. These induction motors are the tough workhorses of factories.

*Animation, slide S4-2 · The electric motor*
- On "electric" (1.20 s) two grey magnet blocks, N and S, set in on the left, dashed field lines running between them.
- s1 (2.72 s): on "wire" (3.08 s) a blue wire crosses the gap, and on "current" (3.84 s) current dots stream along it; on "push," (6.20 s) the wire bows sideways, a lilac arrow at its middle.
- **The device: a left hand with three fingers at right angles.** On "sideways" (6.80 s) a grey left hand sets beside the field (*illustration*): first finger along the field, second finger along the current, thumb along the push, each finger tinted to match. On "Lorentz" (8.40 s) the label *Lorentz force*. On "Wind" (9.84 s) the hand fades and the wire bends into a rectangular loop on a shaft; on "up" (13.44 s) one side's arrow points up, on "down," (15.24 s) the other side's down; on "turns." (16.08 s) the loop turns half a turn.
- s2 (17.12 s): on "current" (17.68 s) the dots reverse; on "reverses:" (18.72 s) both arrows flip; on "other" (20.84 s) the loop turns the other way. On "DC" (22.40 s) the loop gains a casing, *DC motor*; on "wheels." (25.28 s) a small wheel on its shaft rolls.
- s3 (26.44 s): on "AC" (26.64 s) the right half shows a lilac ring of six fixed coils with a barred rotor inside; on "rotates." (29.28 s) the coils light in turn round the ring and a blue field arrow sweeps round with them; on "induces" (30.52 s) the rotor's bars glow faintly; on "dragged" (32.72 s) the rotor turns after the field arrow, always a little behind it; on "induction" (34.64 s) *induction motor*; on "factories." (37.24 s) a small factory icon.

**S4.3: The stepper motor**
- A stepper moves in fixed clicks: switch one coil on and the magnet rotor lines up with it; switch on the next and the rotor follows, one step.
- Real steppers have many more steps, often 200 a turn, 1.8° each. Count the steps sent and you know the angle without measuring it, as long as it never slips. That's why they run 3-D printers.

*Voiceover (recorded, F15, 26.96 s; cues s1 6.88 · s2 10.72 · s3 11.76 · s4 13.12):*
> A stepper motor moves in fixed clicks. Switch one coil on and the magnet rotor lines up with it. {s1} Switch on the next, and the rotor follows: one step. {s2} And again. {s3} And again. {s4} Real steppers have many more steps, often 200 a turn, 1.8 degrees each. Count the steps you've sent and you know the angle without measuring it, as long as it never slips. That's why they run 3-D printers.

*Animation, slide S4-3 · The stepper motor*
- On "stepper" (0.24 s) a lilac end view of a stepper sets in: four coils round a magnet rotor drawn as an arrow, with a faint dial behind it.
- **The device: coils lighting in turn, the rotor clicking after them, and one step lost.** On "coil" (3.68 s) the top coil lights; on "lines" (5.60 s) the rotor snaps to point at it. s1 (6.88 s): on "next," (7.44 s) the right coil lights and the top one goes dark; on "follows:" (8.64 s) the rotor clicks a quarter turn; on "step." (9.92 s) the first tick on the dial lights.
- s2 (10.72 s): on "again." (10.88 s) the bottom coil, a click, a second tick. s3 (11.76 s): on "again." (12.12 s) the left coil, a click, a third tick.
- s4 (13.12 s): on "many" (14.08 s) the dial fills with fine ticks; on "200" (15.76 s) `200 a turn`; on "1.8" (17.20 s) one tick's gap is bracketed, `1.8°`. On "Count" (19.20 s) the lit ticks read out as `steps sent × 1.8° = angle`; on "without" (21.88 s) a small tag, *no sensor*. On "slips." (23.84 s) a grey load knocks the rotor back one tick while the count stays put: the counted angle and the real one part, in red. On "printers." (26.28 s) a small print head on a belt, *for example*.

**S4.4: The servo: a loop in a box**
- A servo is a small box with three wires: power, ground and signal. Inside: a DC motor, gears, a driver circuit, and a **potentiometer** on the output that measures its angle.
- It is commanded by **pulse width**: a pulse every 20 ms; about 1 ms sends it to one end, 1.5 ms to the middle, about 2 ms to the other end.
- The driver compares the angle asked for with the angle read and runs the motor until they match: push it and it pushes back. A sensor, a controller and an actuator in one box: a robot loop in miniature.

*Voiceover (recorded, F16, 36.96 s; cues s1 5.52 · s2 13.12 · s3 22.80):*
> A servo is a small box with three wires: power, ground and signal. {s1} Inside: a DC motor, gears, a driver circuit, and a potentiometer on the output that measures its angle. {s2} You command it with a pulse every 20 milliseconds. About one millisecond sends it to one end, one and a half to the middle, about two to the other end. {s3} The driver compares the angle you asked for with the angle it reads, and runs the motor until they match. Push it, and it pushes back. A sensor, a controller and an actuator in one box: a robot loop in miniature.

*Animation, slide S4-4 · The servo: a loop in a box*
- On "servo" (0.08 s) a lilac servo box with its output horn sets in, left of centre; on "wires:" (2.24 s) three wires draw out of it, each coloured as named: on "power," (3.32 s) red, on "ground" (4.00 s) grey, on "signal." (4.56 s) blue.
- **The device: the servo drawn as an anatomy plate.** s1 (5.52 s): on "Inside:" (5.52 s) the box becomes a fine-line section drawing, like a plate in an anatomy atlas (*illustration*), and labels pin to each part on leader lines as named: on "motor," (6.96 s) the motor, on "gears," (7.68 s) the gear train, on "driver" (8.56 s) the blue driver board, on "potentiometer" (9.76 s) the amber potentiometer on the output shaft; on "angle." (12.16 s) the horn turns a little and the pot's wiper turns with it.
- s2 (13.12 s): on "pulse" (14.08 s) a pulse train runs along the signal wire; on "20" (14.80 s) the gap between pulses is bracketed, `20 ms`. Each pulse's width sets the horn: on "one" (16.80 s) the pulse narrows to `≈ 1 ms` and the horn swings to one end; on "half" (19.52 s) `1.5 ms`, the middle; on "two" (21.12 s) `≈ 2 ms`, the other end.
- s3 (22.80 s): on "compares" (23.40 s) two needles appear on the driver board, *asked* (green) and *read* (amber); on "match." (28.16 s) the motor runs until they meet. On "Push" (28.92 s) a grey fingertip pushes the horn aside and *read* parts from *asked*; on "pushes" (29.92 s) the motor drives the horn back and the needles meet again.
- On "sensor," (31.44 s) the Loop (recurring 1) draws small inside the section, pot amber, driver blue, motor lilac, with a green arrow from the horn back to the pot; on "miniature." (36.16 s) the leader labels fade and only the little loop stays lit.

**S4.5: Straight-line motion**
- For straight-line motion the common trick is a screw: a ramp wrapped round a rod. Turn it, and a nut on the thread slides along.
- A **linear actuator** is a motor, gears and a long screw; the nut and its rod travel in and out, and how far is the stroke. A **linear potentiometer** tells the controller where the rod is.
- Two smaller options: a **solenoid** (a coil that yanks a plunger in) and **muscle wire** (an alloy that shrinks when a current heats it).

*Voiceover (recorded, F17, 33.68 s; cues s1 3.76 · s2 10.00 · s3 19.20 · s4 24.96):*
> For straight-line motion, the common trick is a screw. {s1} A screw is a ramp wrapped round a rod. Turn it, and a nut on the thread slides along. {s2} So a linear actuator is a motor, gears and a long screw. The nut and its rod travel in and out, and how far is the stroke. {s3} A sliding sensor, a linear potentiometer, tells the controller where the rod is. {s4} Two smaller options: a solenoid, a coil that yanks a plunger in, and muscle wire, an alloy that shrinks when a current heats it.

*Animation, slide S4-5 · Straight-line motion*
- On "straight-line" (0.24 s) a straight lilac arrow runs across the top; on "screw." (2.72 s) a screw icon sits under it.
- **The device: a paper ramp rolled into a thread.** s1 (3.76 s): on "ramp" (4.72 s) a right triangle of paper lies flat, its sloping edge drawn amber; on "wrapped" (5.20 s) it rolls round a grey rod in CSS 3D, the sloping edge winding into a helix: the thread. On "Turn" (6.72 s) the rod turns; on "nut" (7.60 s) a nut sits on the thread, and on "slides" (8.56 s) it travels along without turning.
- s2 (10.00 s): the parts of a linear actuator assemble in a row as named, on "motor," (11.76 s), "gears" (12.48 s) and "screw." (13.68 s); on "in" (16.24 s) the nut's rod moves in, on "out," (16.56 s) out; on "stroke." (18.32 s) a bracket marks how far it can travel.
- s3 (19.20 s): on "sliding" (19.44 s) an amber strip lies along the screw with a wiper riding on the nut; on "potentiometer," (21.12 s) a readout sets beside it; on "rod" (23.76 s) the rod moves out once more and the readout follows it.
- s4 (24.96 s): two small cards on the right. On "solenoid," (26.64 s) a coil and a plunger; on "yanks" (28.24 s) the plunger snaps in. On "muscle" (30.08 s) a thin wire holding a small weight; on "shrinks" (31.92 s) a current runs through it, and on "heats" (33.00 s) it glows warm and shortens, lifting the weight.

**S4.6: Air and oil**
- **Pneumatic** actuators use compressed air: light, clean and fast. But air squashes, so they're springy and hard to stop at an exact spot; perfect for grippers that are just open or closed.
- **Hydraulic** actuators use oil under high pressure. Oil hardly squashes, so they're stiff and precise, with the biggest forces of any actuator: excavators, presses, the largest robots.
- Both push in a straight line; add a crank and they turn.

*Voiceover (recorded, F18, 33.28 s; cues s1 2.88 · s2 16.24 · s3 29.44):*
> The same cylinder can run on two fluids. {s1} Pneumatic actuators use compressed air: light, clean and fast. But air squashes, so they're springy and hard to stop at an exact spot. Perfect for grippers that are just open or closed. {s2} Hydraulic actuators use oil under high pressure. Oil hardly squashes, so they're stiff and precise, with the biggest forces of any actuator: excavators, presses, the largest robots. {s3} Both push in a straight line; add a crank and they turn.

*Animation, slide S4-6 · Air and oil*
- On "cylinder" (0.56 s) one cylinder with piston and rod draws, then a copy under it; on "fluids." (1.92 s) the labels *air* (top) and *oil* (bottom).
- **The device: the same piston on a springy fluid and on a stiff one.** s1 (2.88 s): on "compressed" (4.40 s) the upper cylinder fills with slate air drawn as loose particles; on "fast." (7.20 s) the rod shoots out.
- **`turbulentDisplace`, the video's only one.** On "squashes," (8.72 s) a grey load presses on the rod: the air volume shrinks, the turbulent displacement churns the particles, and the rod bounces back and forth on the trapped air; on "exact" (11.88 s) a target mark appears on the rod's path and the rod overshoots it, comes back, overshoots less; the effect fades by "Perfect" (12.96 s). On "grippers" (13.56 s) the rod's end becomes a two-finger gripper that snaps on "open" (14.64 s) and on "closed." (15.20 s).
- s2 (16.24 s): on "oil" (17.92 s) the lower cylinder fills with gold oil, solid and still; on "hardly" (20.24 s) the same load presses and the rod doesn't move; on "precise," (22.48 s) the rod stops dead on its mark. On "biggest" (23.68 s) a force bar beside it climbs past the height of the air's bar and keeps going; icons set as named: on "excavators," (26.12 s) an excavator arm, on "presses," (27.08 s) a press, on "robots." (28.40 s) a large robot arm.
- s3 (29.44 s): on "straight" (30.32 s) both rods push out once together; on "crank" (31.76 s) the lower rod is pinned to a crank, which turns a full circle on "turn." (32.64 s).

---

## S5. The circuits between (~1.8 min) *[pp. 32–33]*

**S5.1: One battery, many voltages**
- The power supply turns one source (the mains, a battery, a fuel cell or the sun) into the voltages each part needs.
- From a 12 V battery (*for example*): the motors take the full 12 V; a regulator makes a steady 5 V for the controller, another 3.3 V for the sensors.
- Each rail must hold steady even when a motor suddenly gulps current, or the controller can reset mid-move.

*Voiceover (recorded, F19, 26.16 s; cues s1 10.32 · s2 12.80 · s3 16.16):*
> The power supply turns one source, the mains, a battery, a fuel cell or the sun, into the voltages each part needs. Take a 12-volt battery. {s1} The motors might take the full 12. {s2} A regulator makes a steady 5 volts for the controller, {s3} and another makes 3.3 for the sensors. Each rail must hold steady even when a motor suddenly gulps current, or the controller can reset mid-move.

*Animation, slide S5-1 · One battery, many voltages*
- On "supply" (0.48 s) a grey *power supply* box sets on the left, and its sources arrive as named: on "mains," (2.48 s) a plug, on "battery," (3.28 s) a cell, on "fuel" (4.00 s) a fuel cell, on "sun," (5.04 s) a solar panel. On "voltages" (6.16 s) the Rover (recurring 2) sits on the right with three of its parts outlined: wheel motors, controller chip, sensor module.
- **The device: voltages as levels, tested by a gulp.** On "12-volt" (8.80 s) the sources fold into one green battery, and a tall column beside it fills to a level marked `12 V` (*for example*).
- s1 (10.32 s): on "motors" (10.52 s) a rail runs from the 12 V column to the Rover's wheel motors; on "12." (11.76 s) the wheels turn once.
- s2 (12.80 s): on "regulator" (13.00 s) a blue regulator box takes the 12 V, and on "5" (14.40 s) a second column stands at `5 V`, its rail running to the blue chip on "controller," (15.20 s). s3 (16.16 s): on "another" (16.44 s) a second regulator; on "3.3" (17.04 s) a column at `3.3 V`, its rail running to the amber sensor on "sensors." (18.16 s).
- On "rail" (19.52 s) each column's level gets a thin line across it. On "gulps" (22.48 s) the wheels lurch and the 12 V level dips and recovers, while the 5 V and 3.3 V levels hold flat. On "reset" (24.64 s) a ghost of the 5 V level drops below a red dashed line and the chip blinks off and on, labelled *if it didn't hold*; the ghost fades by "mid-move." (25.20 s).

**S5.2: The H-bridge**
- To drive a motor both ways: an **H-bridge**, four switches in an H with the motor across the middle.
- Close top-left and bottom-right: current flows through the motor left to right, and it turns one way. Close the other diagonal: the current reverses, and so does the motor.
- Never close both switches on one side: that connects the supply straight to ground, a short circuit called **shoot-through**, which can destroy the switches instantly.

*Voiceover (recorded, F20, 29.12 s; cues s1 7.20 · s2 14.08 · s3 19.52):*
> To drive a motor both ways, you need an H-bridge: four switches in an H, with the motor across the middle. {s1} Close top-left and bottom-right, and current flows through the motor from left to right. It turns one way. {s2} Close the other diagonal instead, and the current reverses, and so does the motor. {s3} Never close both switches on one side. That connects the supply straight to ground: a short circuit called shoot-through, which can destroy the switches instantly.

*Animation, slide S5-2 · The H-bridge*
- On "both" (0.96 s) a small grey inset sets top-right: an elbow with two muscles, one in front and one behind (*illustration*: a body moves a joint both ways with two muscles).
- On "H-bridge:" (2.40 s) the H (recurring 4) draws: a red `+V` rail across the top, a grey ground rail across the bottom, two legs; on "four" (3.60 s) four open switches, `S1` top-left, `S2` bottom-left, `S3` top-right, `S4` bottom-right; on "motor" (5.52 s) a lilac motor across the middle.
- **The device: the current's path through the H, shown as moving charge.** s1 (7.20 s): on "top-left" (7.60 s) `S1` swings closed; on "bottom-right," (8.40 s) `S4` closes; on "flows" (9.92 s) amber current dots run from `+V` through `S1`, through the motor left to right, through `S4` to ground; on "turns" (12.68 s) the motor turns clockwise, and in the inset the front muscle pulls.
- s2 (14.08 s): on "diagonal" (14.80 s) `S1` and `S4` swing open and `S3` and `S2` close; on "reverses," (16.64 s) the dots run right to left through the motor; on "motor." (18.24 s) it turns anticlockwise, and in the inset the back muscle pulls; the inset then fades: one motor, both ways.
- s3 (19.52 s): on "Never" (19.52 s) `S1` and `S2` appear as red ghosts, closing; on "side." (21.68 s) they close; on "ground:" (24.32 s) red dots rush straight down the left leg from `+V` to ground, past the motor, which stays dark; on "shoot-through," (26.16 s) a red label; on "destroy" (27.52 s) the two switches scorch from red to black.

**S5.3: Speed by switching: PWM**
- For speed, the same switches flick on and off, very fast. On a quarter of the time, a 12 V supply averages 3 V and the motor turns slowly; half the time, 6 V; three quarters, 9 V: fast.
- The switching is far too quick for the motor to follow, so it feels the average: **pulse-width modulation (PWM)**.
- It wastes very little power, because each switch is always fully on or fully off.

*Voiceover (recorded, F21, 30.24 s; cues s1 4.80 · s2 10.88 · s3 13.04 · s4 16.16):*
> For speed, the same switches flick on and off, very fast. {s1} On a quarter of the time, a 12-volt supply averages 3 volts, and the motor turns slowly. {s2} Half the time, 6 volts. {s3} Three quarters, 9 volts: fast. {s4} The switching is far too quick for the motor to follow, so it feels the average. This is pulse-width modulation, PWM. It wastes very little power, because each switch is always fully on or fully off.

*Animation, slide S5-3 · Speed by switching: PWM*
- On "switches" (1.36 s) one switch from the H (recurring 4) stands alone with a lilac motor on its right; on "flick" (1.92 s) it flicks on and off, and on "fast." (3.76 s) a blue square wave between `0 V` and `12 V` writes beside it.
- **The device: the pulses melting into their average.** s1 (4.80 s): on "quarter" (5.20 s) the wave is on for one part in four; on "averages" (7.36 s) the pulses' tops slump and spread sideways like warm wax, filling the gaps until they lie as one flat band of the same area, which on "3" (7.92 s) reads `3 V`; on "slowly." (9.84 s) the motor turns slowly.
- s2 (10.88 s): on "Half" (10.88 s) a fresh wave, on half the time, melts on "6" (11.84 s) into a band at `6 V`. s3 (13.04 s): on "Three" (13.04 s) three parts in four, melting on "9" (14.08 s) into `9 V`; on "fast." (15.12 s) the motor spins fast.
- s4 (16.16 s): on "switching" (16.24 s) the wave squeezes sideways until its pulses are too fine to see; on "follow," (18.52 s) the motor's speed needle stays steady; on "average." (19.84 s) the band's line lights. On "pulse-width" (21.60 s) the caption *pulse-width modulation*, and on "PWM." (23.36 s) its letters. On "wastes" (25.08 s) a small heat meter on the switch stays near zero; the switch reads *fully on* on "fully" (28.40 s) and *fully off* on "off." (29.68 s).

**S5.4: Small into big: the amplifier**
- A microphone's signal is a wiggle of a few thousandths of a volt. An **amplifier** makes a copy, the same shape but much bigger, big enough for the controller to read.
- Its cousin, the **buffer**, keeps the voltage the same but supplies more current, so a weak source can drive a hungry load.

*Voiceover (recorded, F22, 21.20 s; cues s1 6.72 · s2 7.64 · s3 13.48):*
> Last, the amplifier. A microphone's signal is a wiggle of a few thousandths of a volt. {s1} An amplifier {s2} makes a copy, the same shape but much bigger, big enough for the controller to read. {s3} Its cousin, the buffer, keeps the voltage the same but supplies more current, so a weak source can drive a hungry load.

*Animation, slide S5-4 · Small into big: the amplifier*
- On "amplifier." (0.88 s) a blue amplifier triangle sets in the middle. On "microphone's" (2.48 s) a grey microphone on the left; on "wiggle" (4.00 s) a tiny amber wiggle leaves it, hair-thin, on a scale marked in `mV`; on "thousandths" (4.96 s) the scale's unit lights.
- **The device: the signal traced and scaled up as it passes through.** s1 (6.72 s), s2 (7.64 s): on "copy," (8.12 s) the wiggle enters the triangle and, on its far side, a pen draws a copy point by point as the copy grows; on "shape" (9.12 s) the small original is laid over the copy, scaled up, and matches it; on "bigger," (10.16 s) the copy stands full size on a scale in `V`; on "read." (12.64 s) a nerve pulse (recurring 3) carries it to a blue controller chip on the right.
- s3 (13.48 s): on "buffer," (14.40 s) a second, smaller triangle sets under the first, marked `×1`; on "voltage" (15.60 s) its input and output are drawn at the same height; on "current," (17.76 s) the output line thickens into a broad band while the input stays thin; on "hungry" (20.28 s) the band reaches a lilac load, a small motor, which turns on "load." (20.76 s).

---

## S6. Outro (~0.7 min)

**S6.1: Recap**
- The robot loop, with two boxes opened.
- **Sensors** turn the world into voltages, mostly by letting it change a resistance, a capacitance or an inductance. **Actuators** turn power back into motion: motors spin, steppers click, pistons push, servos hold.
- **In between:** the power supply makes the voltages, the H-bridge sets direction, PWM sets speed, amplifiers make small signals readable.
- Takeaway: *Sensors turn the world into voltages, and actuators turn them back into motion.*

*Voiceover (recorded, F23, 35.20 s; cues s1 4.32 · s2 11.68 · s3 19.52 · s4 30.08):*
> So: the robot loop, with two boxes opened. {s1} Sensors turn the world into voltages, mostly by letting it change a resistance, a capacitance or an inductance. {s2} Actuators turn power back into motion: motors spin, steppers click, pistons push, servos hold. {s3} In between, the power supply makes the voltages, the H-bridge sets direction, PWM sets speed, and amplifiers make small signals readable. {s4} Sensors turn the world into voltages, and actuators turn them back into motion.

*Animation, slide S6-1 · Recap*
- On "robot" (0.92 s) the Loop (recurring 1) draws across the top, wide; on "two" (2.32 s) the sensor and actuator boxes brighten; on "opened." (3.04 s) a thin empty column opens under each of them, and a third under the arrows between.
- **The device: the loop unpacked into columns of callbacks.** s1 (4.32 s): on "voltages," (5.84 s) a voltage trace leaves the sensor box; small callbacks of S1-2's three components drop into its column as named: on "resistance," (8.32 s) the light-dependent resistor, on "capacitance" (9.28 s) the sprung plates, on "inductance." (10.40 s) the coil.
- s2 (11.68 s): the actuator column fills with callbacks, each moving once as said: on "motors" (14.68 s) the DC motor spins (S4-2), on "steppers" (15.68 s) the stepper clicks (S4-3), on "pistons" (16.76 s) the oil piston pushes (S4-6), on "servos" (18.08 s) the servo horn holds against a push (S4-4).
- s3 (19.52 s): the middle column fills: on "supply" (20.80 s) the voltage levels (S5-1), on "H-bridge" (22.88 s) the H (recurring 4) with one diagonal lit, on "PWM" (24.72 s) a melted average band (S5-3), on "amplifiers" (26.96 s) the amplifier triangle with its big copy (S5-4).
- s4 (30.08 s): on "Sensors" (30.08 s) the green takeaway banner sets under the columns, its first half lit: *Sensors turn the world into voltages,*; on "actuators" (32.96 s) its second half: *and actuators turn them back into motion.*

**S6.2: Title card**
- Skin and muscle, or sensor and motor: the same loop, either way.
- The title, *Senses and Muscles*.

*Voiceover (recorded, F24, 5.68 s; cues s1 1.60):*
> Skin and muscle, {s1} or sensor and motor. The same loop, either way.

*Animation, slide S6-2 · Title card*
- On "Skin" (0.00 s) the hand and arm from the hot plate (callback S0-1) set in, grey and faint, left of centre.
- **`outline`, the video's only one.** On "muscle," (0.72 s) the outline effect strips the arm to its contour, one bright line. s1 (1.60 s): on "sensor" (2.08 s) the fingertip's stretch of the contour turns amber; on "motor." (2.80 s) the upper arm's stretch turns lilac, and two straight links and a gripper draw along the same line, so the contour reads as a body or as a robot arm.
- On "loop," (4.16 s) a small Loop (recurring 1) closes under it; on "either" (4.92 s) the title *Senses and Muscles* sets in large on the right and holds to the end.

---

## Appendix A: Facts and corrections

From the old outline's Check notes for this part (`C2G/OUTLINE.md` § 3), and the source pages read for this outline. Those that bear on what is shown or said:
1. **The reflex.** The source says the *brain* tells you the plate is hot and acts as the controller. A withdrawal reflex is closed in the spinal cord before the brain is involved; the recorded voice says so (F01), and S0-1 draws the brain unlit and outside the loop. The voice's "controller, the nervous system" covers both.
2. **PIR physics.** The source pairs the right pyroelectric description with a paragraph and figure about electron–hole recombination in a P–N junction, which describes a photodiode. The video uses only the pyroelectric account: a crystal that makes a small charge when its temperature changes, two elements wired against each other so steady warmth cancels and motion shows (S2-1).
3. **The motor effect.** The source calls the DC motor's principle "electromagnetic induction" and spells the force "Lorenz". What turns a DC motor is the force on a current in a field, the **Lorentz force** (S4-2). Induction is the generator principle, and is how an AC induction motor's rotor gets its current (S4-2, s3).
4. **The servo.** A hobby servo measures its angle with a **potentiometer**, not an encoder that "stores the last position", and is commanded by **pulse width** (≈ 1–2 ms every 20 ms), not by a voltage level. It is a closed loop in a box (S4-4).
5. **The temperature chip.** The source calls IC sensors such as the LM35 and TMP36 resistive. They are silicon chips whose output voltage is proportional to temperature (LM35: 10 mV/°C); thermistors and RTDs are the resistive kind. The voice and S2-4 say *10 mV per degree*; no part number is shown.
6. **The gas sensor.** The source's "MQ5 CO2 sensor" is wrong twice: the MQ-5 detects LPG and natural gas, and the MQ series does not sense CO₂. The video says only "certain gases" and shows no part number (S2-4).
7. **The magnetic sensor** measures the magnetic *field* (the source's KMZ51 is magnetoresistive), not "the magnetization of a material"; S2-4 says *the Earth's field*.
8. **The accelerometer** measures acceleration, gravity included, which is how tilt is read, not "the change in acceleration" (S2-3).
9. **The H-bridge.** Speed is set by **PWM**, the duty cycle setting the average voltage (S5-3); both switches on one side must never close (**shoot-through**, S5-2).
10. **Definitions tightened** (S3-1 to S3-3):
    - the source defines **accuracy** as "the difference between measured value and true value", which is the definition of **error**; accuracy is closeness to the true value, and the gap is the error (S3-1);
    - the source gives **range** as the difference between minimum and maximum *output*; range is normally stated on the input side, and S3-2 brackets it on the input axis;
    - the source's **reproducibility** ("the same output when the same input is applied") does not say what changes; the video says *a different instrument, person or lab* (S3-3).
11. **Checked numbers on screen:**
    - echo: `343 × 0.0058 ÷ 2 = 0.9947`, so `≈ 0.99 m`, about a metre (S2-2);
    - encoder: 5 of 20 slots is 1/4 turn, `360° ÷ 4 = 90°` (S2-3);
    - tilt at 30°: `cos 30° ≈ 0.87`, `sin 30° = 0.5`, so `z: 0.87 g · x: 0.5 g` (S2-3, *for example*);
    - pressure: readings 100.2, 100.3, 100.2 kPa agree within 0.1; their mean is 100.23, which is 0.77 ≈ 0.8 kPa below the 101.0 kPa true value (S3-1; the source gives the readings, the true value is *for example*);
    - stepper: `360° ÷ 200 = 1.8°` (S4-3);
    - PWM: `12 V × 1/4 = 3 V`, `× 1/2 = 6 V`, `× 3/4 = 9 V` (S5-3; the average a motor sees, ignoring losses).
12. **Illustrations, not from the source,** each labelled on screen: the reflex arc and spinal cord (S0-1), the nerve cell road map (S0-2), the pupil and eyelid (S1-1), the arm and eye (S1-3), the false-colour infrared beam (S2-1), the mouth and ear icons and the hearing scale (S2-2), the nearest-human-sense icons (S2-4), the arm, biceps and tendon (S4-1), the left hand (S4-2), the anatomy-plate servo (S4-4), the opposing-muscles inset (S5-2). *For example*: the 30° tilt (S2-3), the 101.0 kPa true value (S3-1), the 3-D printer (S4-3), the 12 V battery and its rails (S5-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the two marked †; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `343 × 0.0058 ÷ 2 = 0.99` | "343 times zero point zero zero five eight, halved, is zero point nine nine" † | F07 |
| 3-D printers | "3-D printers" † | F15 |
| 5.8 ms | "5.8 milliseconds" | F07 |
| 101.0 kPa; 100.2, 100.3, 100.2 | "101.0 kilopascals"; "100.2, 100.3, 100.2" | F10 |
| 10 mV per °C | "ten millivolts per degree" | F09 |
| 1 g | "one g" | F08 |
| 90° · 1.8° | "90 degrees" · "1.8 degrees" | F08, F15 |
| 12 V · 5 V · 3.3 V | "12-volt", "the full 12", "5 volts", "3.3" | F19, F21 |
| ≈ 1 ms, 1.5 ms, ≈ 2 ms | "about one millisecond", "one and a half", "about two" | F16 |
| MEMS | "MEMS", then "micro-electro-mechanical systems" | F04 |
| proprioceptive / exteroceptive | "proprioceptive", "exteroceptive" | F05 |
| pyroelectric | "pyroelectric" | F06 |
| GPS · DC · AC | "GPS" · "DC" · "AC" (letters) | F05, F09, F14, F16 |
| H-bridge | "H-bridge" | F20, F23 |
| PWM | "pulse-width modulation, PWM" (letters) | F21, F23 |
| Lorentz | "Lorentz" | F14 |

## Appendix C: Build plan

A Remotion project in `products/chip-to-grip/part2/video/`, copied from the current kit, with the recorded audio instead of new TTS:
1. **Copy the kit** from `products/every-time-round/video/`: `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Ring`), `src/lib.tsx`, `src/chrome.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`, `src/Root.tsx`, `src/index.ts`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). **Leave out `src/creusot.tsx`** (the Creusot code panel) and the old `motifs.tsx`; no code panel is needed here.
   - **Palette:** this series' roles (Production frame, Visual language): controller blue #6aa9ff, sensing amber #ffbf5e, actuation lilac #b39dff, error red #ff6b6b, target and takeaway green #5fd99a, body grey #c9ced6 / slate #9aa3b5, oil gold #e8c35a; ground #16181d, text #ebe7e0. Teal and orange are unused.
   - **`src/motifs.tsx`** for the recurring elements: `Loop` (three boxes, captions, `lit` subset, `scale`), `Rover` (body, wheels, deck, mast, mount points, per-part highlight and tilt), `NervePulse` (a bead along any SVG path, start and arrival times), `HBridge` (rails, `S1`–`S4` states keyed to times, motor spin direction, current dots along a path).
   - **`src/body.tsx`** for the line-drawn anatomy reused within single slides: arm (shoulder, elbow, wrist angles, biceps length), hand, eye (pupil size, lid), ear, spinal-cord section, nerve cell. Each is one parameterised SVG, drawn grey.
2. **Audio.** Copy `deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty) and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F24`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'15.28s'`, the word's start as written in this outline); a helper `at('wobble', 15.28)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks the outline's time.
4. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window:
   - `region-blur` (S1-3, F05): whole frame except a region round the arm, 37.92–39.60 s;
   - `waves` (S2-2, F07): the band of air between module and wall only, 6.12–8.40 s;
   - `speckle` (S2-4, F09): the enlarged rain tile only, 32.64–34.92 s;
   - `noise-displacement` (S3-2, F11): the amber copy of the line only, 15.28–17.12 s, its amount easing to zero so the curve settles into a fixed shape (draw that shape as plain SVG from 17.12 s);
   - `turbulent-displace` (S4-6, F18): the air inside the upper cylinder only, 8.72–12.96 s;
   - `outline` (S6-2, F24): the arm layer, 0.72 s to the scene's end (5.68 s).
   
   **Their parameters are unchecked;** read each `.d.ts` before building and test each on a full-size still first. Expected handling: `region-blur` needs its sharp region as a rectangle or mask around the arm, so check which it takes; `waves` and `turbulent-displace` displace their input, so apply them to the air layer alone, with the module, wall and cylinder walls drawn above; `speckle` may only texture its input, in which case the droplets are its output masked to the tile, with the bridging drop drawn as plain SVG; `outline` may need a solid fill to trace, so render the arm as a filled silhouette on its own layer.
5. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence, no series line, no part numbers or logos, body pictures labelled *illustration*, *for example* labels in place); then render to `out/senses-and-muscles.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 12:57.
6. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

### As built (deviations from the plan above)

- **Files.** No `src/body.tsx`: the anatomy (arm, eye, figure, spinal-cord section, nerve cell) and the recurring elements (`Loop`, `Rover`, `Pulse`, `HBridge`) all live in `src/motifs.tsx`. No kit file was changed.
- **Headlines.** F03–F22 each carry a plain scene headline (for example *From the world to a signal*, *The H-bridge*); F01, F02, F23 and F24 have none.
- **Heavy effects, as applied:**
  - `region-blur` (F05): the blurred rectangle covers the room and rover side (UV −0.05…0.66 × −0.05…1.05, feather 160, radius up to 26). The arm and eye are drawn outside the Fx layer, so they stay sharp.
  - `waves` (F07): generated as a pattern (amber on dark), masked to the source alpha of a band that trails the ping front between the module and the wall.
  - `speckle` (F09): it punches holes rather than adding dots, so a pale-blue water layer sits beneath the enlarged rain tile and shows through as droplets. The bridging drop is plain SVG.
  - `noise-displacement` (F11): on the amber curve layer only. Its strength eases in and back to zero by 17.12 s, when the plain-SVG wobble takes over.
  - `turbulent-displace` (F18): on the air particles inside the upper cylinder only, 8.72–12.96 s. The cylinder walls and piston are drawn above it.
  - `outline` (F24): applied to a dark filled arm silhouette, with `outlineOnly: false`, width 5 and the text colour. The result reads as a contour line on the background, which is then recoloured by the amber, lilac and blue overlays.
- **Per-scene changes:**
  - F07: an extra label, "one way = half the time", sits on the folded path.
  - F08: the rover pushes in to the wheel encoder.
  - F14: the wire and the current loop are pseudo-3D in SVG, not CSS 3D.
  - F15: the slipped step is shown in a magnified inset of the dial ("real" against "counted").
  - F17:
    - The paper ramp rolls into the thread as a 2-D squash, not CSS 3D.
    - The rod-position readout is a bar gauge with no numbers, so no millimetre values are invented.
    - A "linear actuator" label lands on the spoken words.
  - F19: the rover is drawn mirrored, facing left towards the supply, and the 12 V rail is routed round its right side.
  - F12: the "instrument" icon under reproducibility is a sound or microphone icon.
- **Render.** The storyboard shows 13:08 as voiced. Rendering, chapters and captions were not done in this pass.

## Appendix D: Decisions

- **Title.** *Senses and Muscles*, the old deck's title and the old outline's working title for this video, kept: the voice's first frame builds the body analogy, and its last says "Skin and muscle, or sensor and motor".
- **Recorded lines that break a rule:** none. F02 ("this video opens two of the boxes") refers only to this video. The voice names no person, no source, no section and no other video; "a person walking past" (F06) and "a different instrument, person or lab" (F12) are roles. F01's "spinal cord" corrects the source (Appendix A.1), and is kept as recorded.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title card's series wording is dropped; the subtitle is the plain topic.
  - The old hot plate with a "spinal cord" box (F01) becomes a traced reflex arc with a spinal-cord section and an unlit brain, straightened into the Loop.
  - The old road map of three numbered rows (F02) becomes a nerve cell with its endings, fibre and muscle terminal lit in turn.
  - The old analog/digital cards (F03) become a pupil (any size) and an eyelid (open or shut) beside their traces.
  - The old three static panels (F04) keep their three causes, but each moves as it really behaves (freed charges, a sprung plate, bending field lines), with a push-in to the etched comb for MEMS.
  - The old inside/outside colour sort on the rover (F05) becomes inward- and outward-pointing sensing arrows, closed by the arm known with the eyes shut (`region-blur`).
  - The old echo slide's arithmetic (F07) is unchanged; the ping is carried by `waves` and the halving is shown by folding the path at the wall.
  - The old 4 × 3 grid of sensor tiles (F09) keeps its twelve sensors, each now matched to its nearest human sense or to none; the rain sensor gets `speckle`.
  - The old four dartboards (F10) become two, and the first unrolls into the kPa scale where the voice's numbers land.
  - The old curve with five marks (F11) keeps the five terms; linearity is shown by `noise-displacement` and resolution by a push-in to the steps. "Staircase" is the voice's own word for a quantised curve, not the staircase device of an earlier video.
  - The old energy-to-actuator flow (F13) is acted out by an arm: the elbow for rotary, the biceps for linear and stroke, a tendon-like cord for a cable transmission.
  - The old ⊙/⊗ wire (F14) keeps the flip of the current, with a left hand added for "sideways to both". The hand is unnamed: the rule's usual name is a person's.
  - The old four stepper views in a row (F15) become one stepper whose rotor clicks on a dial, plus a slipped step for "as long as it never slips".
  - The old servo cut-away (F16) becomes an anatomy plate with leader-line labels; the voice's "push it, and it pushes back" is shown with two needles.
  - The old paper-ramp-to-rod picture (F17) is animated: the triangle rolls into the thread in CSS 3D.
  - The old two piston rows (F18) are kept; the air's springiness is shown with `turbulent-displace` and an overshoot round a mark.
  - The old fan of rails (F19) becomes columns at each voltage, with the 12 V level dipping under a motor's gulp while the regulated levels hold.
  - The old H-bridge (F20) is unchanged in its three states, with moving charge and a small two-muscle inset.
  - The old three PWM rows (F21) become one wave at a time whose pulses melt into their average.
  - The old title card (F24) becomes the arm's contour (`outline`), recoloured as sensor and motor.
- **Body pictures.** Anatomy is drawn as a generic fine-line plate in grey: no face, no skin tone, no named person. The PIR walker (S2-1) is a plain grey figure, as the voice speaks of "a person walking past". The faces tile (S2-4) shows an eye icon, not a face.
- **Product names and part numbers.** None on screen: no LM35, TMP36, MQ, KMZ51, Neo-6M, YF-S201 or Omron B5T; no logos.
- **Heavy effects.** All six were allotted to this video, and each sits where its meaning is the slide's idea. `turbulent-displace` is used for air churning in a cylinder, not as heat haze over the hot plate, because an earlier embedded-systems video already used it as heat haze.
- **Page tags.** They are the PDF's printed page labels. In this chapter the PDF page is the book page plus 7 (book p. 19 is PDF p. 26), not plus 8.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source pages (book) |
|---|---|---|---|
| F01 | S0.1 | 3.hook | p. 19 (chapter opening) |
| F02 | S0.2 | 3.hook | p. 19 |
| F03 | S1.1 | 3.1 | p. 19 |
| F04 | S1.2 | 3.3 (how sensors work) | p. 20 |
| F05 | S1.3 | 3.2 | p. 20 |
| F06 | S2.1 | 3.3.1 | pp. 20–21 |
| F07 | S2.2 | 3.3.2 | p. 21 |
| F08 | S2.3 | 3.3.5 (and 3.3.6) | pp. 22–23 |
| F09 | S2.4 | 3.3.x (3.3.3–3.3.4, 3.3.7–3.3.16) | pp. 22–25 |
| F10 | S3.1 | 3.4 (accuracy, precision) | p. 26 |
| F11 | S3.2 | 3.4 (sensitivity, linearity, resolution, saturation, range) | p. 26 |
| F12 | S3.3 | 3.4 (response time, repeatability, reproducibility) | p. 26 |
| F13 | S4.1 | 3.5 (and 3.6) | pp. 26–27 |
| F14 | S4.2 | 3.7.2 (and 3.7.1) | pp. 27–28 |
| F15 | S4.3 | 3.7.4 | p. 29 |
| F16 | S4.4 | 3.7.3 | p. 28 |
| F17 | S4.5 | 3.7.5 (solenoid and muscle wire from 3.6.2) | pp. 27, 29–30 |
| F18 | S4.6 | 3.7.6 (and 3.7.7) | pp. 30–31 |
| F19 | S5.1 | 3.8.1 | p. 32 |
| F20 | S5.2 | 3.8.2 | p. 32 |
| F21 | S5.3 | 3.8.2 (PWM) | p. 32 |
| F22 | S5.4 | 3.8.3 | pp. 32–33 |
| F23 | S6.1 | recap | — |
| F24 | S6.2 | end | — |

Not used, as in the old deck: the chapter's learning objectives; the P–N junction account of PIR; the source's part numbers and module names; the AC motor's three-phase detail beyond "a field that rotates"; the source's figures (all redrawn).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the Loop, the Rover, the nerve pulse, the H) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the reflex arc traced through a spinal-cord section, the brain left unlit, straightened into three boxes | — |
| S0-2 | the road map laid along one nerve cell: endings, fibre, muscle terminal | — |
| S1-1 | measurand icons absorbed at a port; a pupil (analog) and an eyelid (digital) | — |
| S1-2 | three components moved from inside by the world: freed charges, a sprung plate, bending field lines; a push-in to etched comb fingers | — |
| S1-3 | inward and outward sensing arrows on the Rover; the arm known with the eyes shut | `regionBlur` |
| S2-1 | a false-colour beam; charge only on change; the A − B trace written by a warm walker | — |
| S2-2 | the ping rippling the air; a mouth and an ear over the cans; the there-and-back path folded at the wall | `waves` |
| S2-3 | light chopped into pulses by a slotted disc; a lagging mass; gravity moving to another axis | — |
| S2-4 | twelve sensor tiles, each matched to its nearest human sense or to none; droplets bridging rain tracks | `speckle` |
| S3-1 | darts on two boards; the first board unrolled into a kPa scale | — |
| S3-2 | the ideal line shaken into a real curve; a push-in to the steps; an input marker driven into saturation | `noiseDisplacement` |
| S3-3 | a step response drawn in real time with a ghost of the earlier level; overlaid repeat traces | — |
| S4-1 | an arm's biceps and tendon acting out rotary, linear, stroke and a cable drive; meshing gears | — |
| S4-2 | a left hand with three fingers at right angles; a loop on a shaft; a rotating stator field dragging a rotor | — |
| S4-3 | coils lighting in turn, the rotor clicking on a 200-tick dial; one step lost to a knock | — |
| S4-4 | the servo as an anatomy plate with leader labels; pulse width setting the horn; *asked* and *read* needles (callback: the Loop inside) | — |
| S4-5 | a paper ramp rolled into a thread in CSS 3D; a solenoid's snap; muscle wire lifting a weight | — |
| S4-6 | the same piston on churning air and on still oil; an overshoot round a mark; a crank | `turbulentDisplace` |
| S5-1 | voltages as columns, tested by a motor's gulp | — |
| S5-2 | moving charge through the H's diagonals; a two-muscle inset; scorched switches | — |
| S5-3 | PWM pulses melting into a band of equal area | — |
| S5-4 | the signal traced and scaled up through the triangle; a buffer's thickening current band | — |
| S6-1 | the Loop unpacked into three columns of callbacks (S1-2, S4-2, S4-3, S4-4, S4-6, S5-1, S5-3, S5-4); the takeaway banner | — |
| S6-2 | the arm stripped to its contour, recoloured as sensor and motor (callback S0-1) | `outline` |
