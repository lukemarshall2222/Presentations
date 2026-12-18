# Stop on the Mark *(working title)*
### Solenoids, steppers and D C motors; homes and encoders; P W M, transistors and current; P-I-D and motion profiles: how software makes a thing move, smoothly, and stop where it should

*An outline for one video on Chapter 14, "Motors and Movement", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 399–415. The printed page number is one less. Figures 14-1 to 14-5 were read from the rendered pages. Bracketed page tags (PDF pages) are for the builder only. `check/check.py` models the locomotive, the P-I-D loop and the three motion profiles, and checks every number shown (65 checks pass); `check/values.json` holds the curves the scenes draw.*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-18).** Rendered: 39 scenes, 17:20, voiced by Clyde on eleven_v4. The MP4 is `out/stop-on-the-mark.mp4`, with `chapters.txt` and captions (`stop-on-the-mark.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one. P W M is explained in one line where it's first used (S3.1).
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author", "further reading" or "interview question". No forward references outside this video.
- **No people**, no named products, vendors, websites or competitions. Anecdotes are told without their owners ("one team"). The tuning method with two people's names is described, not named.
- **Nothing is compiled or run.** The P-I-D lines on screen are the source's own, with the two lines it leaves out added and labelled (Appendix A). One minimal C sketch (S6.1) is labelled *sketch*. Every curve and number comes from the Python models in `check/check.py`.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S2.3, S3.5, S4.3, S5.2), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is a model railway layout** on a big table under one work lamp: track on green baize, a little maroon tank engine, a platform with a white mark, points, a turntable, an engine shed, a gradient up to the station. The locomotive is the motor (and, in S5, its own driver: no driver is ever drawn). Circuits, code and curves stay plain. Everything from the railway is tagged *illustration*; the locomotive's motor, its slope and its gains are made up and say so.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The locomotive** | The motor and what it moves. Side-on, maroon with a brass dome, no crew |
| R2 | **The controller** | A black box with one big knob and a % readout, bottom right: the duty cycle the software is sending right now |
| R3 | **The platform mark** | A white line with a small flag: the set point. The gap between it and the buffer beam of R1 is the error, always labelled in mm |
| R4 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `longShadows` | S2-1 | The locomotive breaks the home sensor's beam: its shadow falls across the sensor |
| `evolve` | S3-2 | Power from the big supply reaches the motor only once the small signal opens the gate |
| `hue` | S3-3 | Polarity reversed: the two rail colours trade places (they are 180° apart, so a half turn of hue swaps them exactly) |
| `roughenEdges` | S5-3 | Wear: a gear's teeth go ragged under jerk |
| `cornerPin` | S5-6 | The speed profile becomes the station's timetable board |
| `starburst` | S7-1 | Arrived, exactly on the mark |

None is used by the outlines for chapters 6, 7 or 8.

**From the JS animation libraries, each once:** three.js (`@remotion/three`) for the exploded motor (S1-3, after T01); D3 shapes and scales for the P-I-D terms (S4-6) and the profile curves (S5-3 to S5-5); Rough.js for the tuning logbook (S4-8, the untried "cross it out" idea); Matter.js for the crash at the end of the table (S6-1). Physics is for looks only: the narration's numbers come from `check.py`.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 19½ min: 8 parts, 39 beats, four 4 s pauses. Narration is 14,650 characters, about 18 min at 13.5 a second; pauses, scene gaps and animation tails add about 1½ min |
| **Audience** | Someone who can blink a light and read a sensor, and now has to make something move |
| **Thesis** | Making something move is easy; making it move well is four separate problems. Choose the motor for the job. Know where it is, from a home and an encoder. Drive it through a transistor, with its own supply and a path for the current it gives back. Then close the loop with P-I-D, and plan the trip as a smooth shape of speed |
| **One-line answer** | Know where it is, push it through something stronger than a pin, correct it with P-I-D, and never change its acceleration suddenly |

**Terms, each explained once where it first appears**
- **Actuator**, **solenoid**. **Stepper motor**, **open loop**, **holding torque**, **commutation**. **Brushed D C motor**, **brushless motor**, **linear motor**, **servo**, **torque**.
- **Home sensor**, **absolute** and **relative position**, **encoder** (optical, rotary, linear), **counter**.
- **P W M**, **duty cycle**, **FET**, **aitch bridge**. **Inrush current**, **brownout**, **decoupling**. **Sink** and **source**, **snubber** (flyback) **diode**. **Stall**.
- **Feed-forward** and **feedback** control. **Set point**, **error**. **Proportional**, **integral**, **derivative** terms, **steady-state error**, **tuning**. **Limit switch**.
- **Jerk** (and snap, crackle, pop). **Motion profile**: **triangular**, **trapezoidal**, **S-curve**. **Crowbar**.

**Palette.** Baize `#2e4a3b` on lamp-lit dark `#15181c`; rail steel `#a9b0b8`; sleepers `#6b4a33`; locomotive maroon `#8a2c2c` with brass `#c9a24a`; the mark `#f3efe4`; trouble `#d9485f`. Polarity: positive rail `#e8833a`, negative `#3a9de8` (hues 25° and 206°). P-I-D terms: proportional coral `#e07a5f`, integral coal-gold `#d9a441`, derivative violet `#8e7cc3`, output teal `#3fa7a0`.

**On screen.** One number at a time, always with units. Position in mm in S4, in cm in S5; duty in %; current in A or mA. Gains are shown once, small, as *for example*. Every simulated curve carries *illustration: a made-up locomotive*.

---

## S0. Cold open (~0.8 min) *[p. 399]*

**S0.1: The first move**
- *On screen:* title, *Stop on the Mark*; the layout at night; R2 at 0%.

> There's a moment you don't forget: the first time your code makes something move. Not a light, not a number on a screen. A real thing, in the real world. Turn the knob, and a locomotive pulls away. It also lurches, races past the platform, and bumps into the buffers at the end. Moving something is easy. Moving it well is the hard part.

*Animation, slide S0-1 · First turn of the knob*
- The work lamp clicks on over a dark table, and the layout appears in its pool of light. R2's knob is turned to 100% in one twist.
- R1 lurches (its body pitches back on its springs), shoots past the white mark and the platform, and stops with a soft clack against the buffer stop. The title settles on the baize behind it.

**S0.2: Four questions**
- *On screen:* *What makes it move? · Where is it? · How hard do we push? · How should it move?*

> Here's a model railway to work it out on, and four questions. What makes it move? How do you know where it is? How hard should you push it? And how should it get from one place to the next? By the end, the same locomotive will pull away gently, hold its speed up a slope, and stop exactly on the mark.

*Animation, slide S0-2 · The track plan*
- The camera rises until the layout is a flat **track plan**, drawn in thin steel lines. Four places on it light as their question is read: the points and turntable (*what moves it*), the engine shed (*where is it*), the controller and its transformer (*how hard*), the gradient and the station (*how should it move*).

---

## S1. Things that move (~3.1 min) *[pp. 399–400]*

**S1.1: A button in reverse**
- *On screen:* *solenoid: pin high → one position · pin low → the other*; *buzzer: on, off, or a tune*.

> Start with the simplest things that move. A solenoid is an electromagnet that pulls a piece of metal. Set the pin high, and it's in one position; set it low, and it's in the other. A button in reverse. On a layout, that's what throws the points. Buzzers and vibration motors are mostly on or off too, though drive a buzzer at different frequencies and it plays a tune. For anything in between, you need a motor.

*Animation, slide S1-1 · Points and a bell*
- A **set of points** from above, with a coil beside it. A pin label flips *1*; the coil's plunger snaps across and the blades follow: the route lamp shows the branch. *0*: they snap back. Only two places, nothing between.
- At a level crossing, a small buzzer is switched on and off (one flat note), then fed three frequencies in turn: three notes rise from it as small staff marks.

**S1.2: The turntable**
- *On screen:* *stepper: one known step at a time, and it holds*; *for example: 200 steps a turn, 8 roads → 25 steps from road to road*; four lines: `1000 0100 0010 0001`.

> A stepper motor moves in steps of a known size. Energise its wires in the right order, and the shaft steps to the next position and holds there firmly. That's why it's the easiest motor to use: you can run it open loop, just counting steps, with no sensor at all. The price is several output lines, a pattern from the datasheet that you have to follow, called commutation, and a small jerk at every step.

*Animation, slide S1-2 · The turntable*
- A **locomotive turntable** with eight roads around it. Under the deck, four coil lamps light one at a time, in order, and the deck clicks round one notch per lamp: the clicks are visible as tiny jolts.
- A counter runs to 25 and the deck stops dead in line with the next road. A small weight is hung on the deck's edge; it doesn't budge (*holding*).

**S1.3: The can motor**
- *On screen:* *brushed D C: cheap · 1 line (2 to reverse) · speed follows voltage · hard to stop in a precise place*.

> At the other end is the brushed D C motor. It's cheap, and it needs just one line, or two if it has to go backwards. Its speed follows the voltage. Jerked between off and full speed, it wears out sooner, so you use P W M to give it speeds in between. Its weak spot is stopping. It won't stop at a precise place by itself. For that, it needs feedback.

*Animation, slide S1-3 · The motor opened up* (three.js, after T01)
- R1 turns transparent and its small **can motor** floats out and up, solid and lit. It turns once, slowly, then comes apart along its axis: can and magnets, the wound armature, the copper commutator, and two carbon brushes pressed against it. Sharp HTML labels are placed by `project`.
- The pieces close up again; a brush is left ringed, ready for the next slide.

**S1.4: No brushes**
- *On screen:* *brushless: no rubbing parts · longer life · quiet, efficient · several lines · speed easier than position*; *linear motor: the same, in a straight line*.

> A brushless motor has nothing rubbing on the spinning part, so it lasts longer. It's quiet and efficient, and usually priced between the other two. Like a stepper, it needs several lines working together. Like a brushed motor, its speed is easier to control than its position. Unroll one into a straight line, and you have a linear motor. The coil that pushes a loudspeaker cone is one of those.

*Animation, slide S1-4 · Unrolled*
- The ringed brush from S1-3 lifts away, and the small worn groove it rubbed in the commutator fades out. Three coil segments around a ring light in turn and the rotor follows them, smoothly.
- The ring is **cut and unrolled** flat along the edge of the table into a straight row of coils, and a slider rides along it. At the end of the row, the slider becomes the coil at the back of a speaker cone, which pulses once.

**S1.5: The signal arm**
- *On screen:* *servo = motor + sensor + controller*; *hobby servo: 2 power wires + 1 control wire; a potentiometer inside*.

> A servo isn't really a kind of motor. It's a motor, a sensor and a controller, sold as one small system that goes where it's told. There's no standard for what's inside. The exception is the hobby servo: two wires for power, one for the command, and a potentiometer inside that reports where the arm is. You can buy a servo. Often, you're building one.

*Animation, slide S1-5 · The signal arm*
- A **semaphore signal** at the end of the platform. Its post has a small box at the foot, with three wires, two red and black, one yellow.
- The box opens like a cutaway: a motor, a few gears, and a potentiometer on the output shaft. A command of *45°* arrives on the yellow wire; the arm swings, the potentiometer's needle follows, and when the two agree the motor stops. The box closes, and the label above it reads *a small system*.

**S1.6: Which one?**
- *On screen:* a four-column card: *stepper: precise, holds, no sensor, a bit rough* · *brushed D C: cheap, simple, needs feedback to stop* · *brushless: long life, quiet, several lines* · *servo: the loop is already built*; below: *or buy it with its controller chip*.

> So which one? It depends on how long it has to last, how much torque, which is turning force, you need, and how much power you can spare. Steppers are precise and hold their place, without a sensor, but they're a little rough. Brushed motors are cheap and simple, but they need feedback to stop in the right place. Brushless ones are long-lived and smooth. And some motors come with their own controller chip and a simple interface. When you can take that path, take it.

*Animation, slide S1-6 · The engine shed roll call*
- An **engine shed with four doors**. Each opens in turn on its motor from S1-2 to S1-5, and the card for it slides out onto the apron.
- A fifth, narrow door at the end opens on a motor already wired to a small chip: *with its controller*. It's the only one that rolls out under its own power.

---

## S2. Where is it? (~2.4 min) *[pp. 400–401, Figure 14-1]*

**S2.1: Breaking the beam**
- *On screen:* *absolute: read it · relative: count from somewhere*; *home: move slowly until the sensor trips → zero*.

> Second question: how do you know where it is? With a stepper, you count steps. But counting from where? Some sensors give an absolute position. Cheaper ones only tell you how far you've moved, so first you have to find the start. Most motor systems have a home sensor at one spot, often at one end. Move slowly towards it until it trips. That's zero. Count from there.

*Animation, slide S2-1 · Breaking the beam*
- The **engine shed** at the end of a siding, with a small lamp on one side of the doorway and a sensor on the other, and a thin line of light between them. R1 backs towards it at a crawl, R2 showing 8% (*for example*).
- As its buffer beam crosses the light, `longShadows` throws R1's long shadow across the doorway onto the sensor; the sensor's dot turns from light to dark, R2 drops to 0, and a counter beside the shed snaps to **0**. Every later count on the siding is measured from that line.

**S2.2: Counting stripes**
- *On screen:* *optical encoder: stripes → 1s and 0s → a counter*; *for example: 16 stripes, a wheel 10 mm across → about 2 mm a count*.

> For a motor that doesn't step, you count with an encoder. Often it's optical: alternating stripes, black and white, that a sensor sees as ones and zeros. Put sixteen stripes around a wheel ten millimetres across, and each change is about two millimetres of travel. Your processor probably has a counter that will tally them for you. A strip of marks along the track does the same in a straight line.

*Animation, slide S2-2 · The striped wheel*
- R1's rear wheel, close up, painted in **16 black and white sectors**. A small sensor eye sits under it. As the wheel turns, a clean square wave is drawn out to the right, one level per stripe.
- Each edge of the wave drops a tick into a box labelled *counter*, which counts up on its own while a processor chip beside it does something else. The camera pulls back along the track to a printed strip of marks beside the rail: the same ticks, in a straight line.

**S2.3: Pause: how many positions?**
- *On screen:* *3 rings · 3 sensors · 3 input pins*; *1 mm of travel per turn*; the ring.

> A rotary encoder can also give you the angle outright. Give it several rings of stripes, each with its own sensor and its own input pin. This one has three rings. How many positions can it tell apart? And if the motor moves one millimetre for each full turn, how fine is that? <gap 4>

*Animation, slide S2-3 · The code beneath the turntable*
- The turntable from S1-2, with its deck made transparent: under it is a **disc with three rings** of black and white, and three sensor eyes in a row along one radius, each wired to a pin. Then it's still.

**S2.4: Answer: eight, an eighth of a millimetre**
- *On screen:* 2 × 2 × 2 = **8 positions** · 360° ÷ 8 = 45° · 1 mm ÷ 8 = **0.125 mm**; the eight codes `000 001 011 010 110 111 101 100`.

> Eight. Three rings give three bits, and three bits make eight values: eighths of a turn. That's not much. But at one millimetre a turn, it's an eighth of a millimetre, and that may be plenty. Real discs are usually arranged so that only one ring changes at each border. Then a reading taken right on an edge is never more than one position out.

*Animation, slide S2-4 · Eight roads, eight codes*
- The disc turns one eighth at a time. As each sector passes the three eyes, its three bits are read out as dots and written on the road it points to, until all eight roads carry a code.
- Two neighbouring codes are lifted out and laid one above the other: one dot differs. A wrongly ordered disc flashes up beside it for a moment, with `011` next to `100`: three dots differ, struck through in red.

**S2.5: Under the baize**
- *On screen:* *processor: P W M outputs → drive circuitry → motor → gears → encoder → optical sensor → counter input · home sensor → home input*.

> Here's the whole system. The processor's P W M outputs go to some drive circuitry, and then to the motor. Through some gears, the motor turns the encoder, and an optical sensor watches its stripes and feeds a counter input. A home sensor feeds one more input. At power-up, the motor creeps towards home until it sees the edge. From then on, the counter knows where it is.

*Animation, slide S2-5 · Under the baize*
- The **table top tilts up on a hinge** (CSS 3D) like a lid, and underneath is the wiring: a processor board on the left with three labelled pins, a drive board, the motor, a gear train, the striped disc with its eye, and the home sensor, laid out like the source's diagram.
- A pulse train runs from *P W M outputs* to the motor, the gears turn, and the eye's ticks run back along their wire to *counter input*. The home wire lights once, at the start. The lid comes down.

---

## S3. How hard to push (~3.5 min) *[pp. 401–402, 412–413]*

**S3.1: The dashed rail**
- *On screen:* *duty cycle = time on ÷ period*; *12 V × 25% = 3 V · 50% → 6 V · 75% → 9 V*; *for example: 50, 100, 150 mm a second*.

> Third question: how hard should you push? A D C motor's speed follows the voltage. P W M switches the full voltage on and off, very fast, and the fraction of the time it's on is called the duty cycle. The motor feels the average. From twelve volts, on a quarter of the time gives three. Half gives six. Three quarters gives nine. Turn the knob, and the locomotive speeds up in step.

*Animation, slide S3-1 · The dashed rail*
- The live rail is drawn as a **moving dash pattern**: bright for *on*, dark for *off*, sliding towards R1. R2's knob turns 25 → 50 → 75%, and the bright dashes lengthen to match while the period stays the same.
- A voltmeter on the controller can't follow the dashes and sits on the average: 3, 6, 9 V. R1's speed label follows it: 50, 100, 150 mm a second.

**S3.2: Never straight from the pin**
- *On screen:* *pin: milliamps · motor: amps*; *pin → FET → motor, powered from its own supply*.

> But never wire the pin straight to the motor. A processor's pin gives a few milliamps. A motor wants amps. In between goes a transistor, usually a FET. Think of it as an automatic door. Your pin only presses the button, and the door opens a path from a much bigger supply to the motor. Leave it out, and the pin, or the whole processor, may let out its magic smoke.

*Animation, slide S3-2 · The crossing gate*
- A thin wire from a processor pin ends at a **level-crossing gate**; on the far side, a heavy cable from a big transformer waits. The pin's wire lights (a few milliamps); the gate swings open.
- `evolve` reveals the heavy cable's colour from the transformer, through the open gate, along to R1's motor, with a soft feathered front; R1 moves off. In a small inset, the same thin wire is joined straight to the motor and a single grey puff rises from the pin.

**S3.3: Changing ends**
- *On screen:* *aitch bridge: four switches around the motor*; *one diagonal → forwards · the other → backwards*.

> To go backwards, the motor needs the voltage the other way round. That takes an aitch bridge: four switches around the motor, in the shape of the letter H. Close one diagonal pair, and current flows through the motor one way. Close the other pair, and it flows the other way. The direction switch on a train controller does the same job.

*Animation, slide S3-3 · Changing ends*
- The motor sits in the crossbar of an **H**, with four switches on the uprights. The top-left and bottom-right close; current flows left to right; the rails beside it are orange (positive) on the near side, blue (negative) on the far side, and R1 runs forwards.
- R2 stops at 0. The first pair opens, the other diagonal closes, and `hue` turns the rail layer by 180°: orange becomes blue and blue becomes orange. R1 runs backwards. (`hue` is on the rail layer only.)

**S3.4: Couch potatoes**
- *On screen:* *voltage → speed · current → torque*; *for example: 12 V, 4 Ω: 3 A to start, 0.5 A running*; *inrush → supply dips → processor resets*; *separate supplies + decoupling*.

> Voltage sets the speed. Current sets the torque. And a motor at rest is a couch potato. Getting it going takes a rush of current. In a simple model, twelve volts across four ohms is three amps at the start, and only half an amp once it's turning. That inrush can pull the supply down far enough to reset your processor. So give the motor its own supply, and keep the processor's separate, with plenty of capacitors between them. That's called decoupling. Batteries suffer most, especially when they're low.

*Animation, slide S3-4 · The station lights dip*
- Station lamps, a signal-box clock reading *08:14* (*illustration*), and R1 at rest, all on one transformer. R1 starts; its feed wire swells thick (*3 A*), then slims (*0.5 A*) as it gets going. At the swell, every lamp dims together and the signal-box clock blanks and restarts at *00:00*.
- A second transformer is set down beside the first, the clock and lamps are moved onto it, and a short row of capacitors is clipped between them. R1 starts again; its wire swells just the same, and the lamps don't flicker.

**S3.5: Pause: how big a supply?**
- *On screen:* *processor 3 mA + motor 2 A = 2.003 A*; *rule of thumb: 3 × the normal full load*; *size? and what else?*; the ring.

> Current adds up. A processor using three milliamps and a motor using two amps need at least two point zero zero three amps. A common rule of thumb says the supply should handle three times the normal full load. So how big a supply do you need? And what else must it be able to do? <gap 4>

*Animation, slide S3-5 · The blank rating plate*
- A new transformer stands on the table with its **brass rating plate** blank, and an empty line under it: *also must…*. Then it's still.

**S3.6: Answer: about six amps, in both directions**
- *On screen:* 3 × 2.003 A = 6.009 A ≈ **6 A**; *source and sink*; *snubber (flyback) diode*.

> About six amps. And it must be able to sink current as well as source it, because a motor gives some back. When it stops, the current in its coils has to go somewhere. Many supplies, like a simple regulator, can't take current in, so the voltage spikes. A snubber diode, also called a flyback diode, gives that current a safe way round. An aitch bridge usually has them built in.

*Animation, slide S3-6 · Nowhere to go*
- The plate is engraved: *6 A, source and sink*. R1 is switched off mid-run; small current arrows in its motor keep going, run back up the feed wire and **pile up against the regulator**, which only has an outward arrow. A small spark jumps across its terminals.
- A diode is clipped across the motor. The arrows turn into it and run round the little loop, fading, and no spark comes.

**S3.7: Two hundred windows**
- *On screen:* 200 × 5 mA = **1 A** ≈ *one small motor*; *lost power → heat (motor and driver)*; *measure: datasheet · bench supply · stall, briefly*.

> Motors are hungry. Two hundred lamps at five milliamps each is one amp. So is a single small motor. In a system with motors, they usually take most of the power, and much of it turns into heat, in the motor and in its driver chip. To find out what yours draws, read the datasheet, or measure it on your bench supply. Stall it, holding it still, to see its maximum. But only briefly. Stalling is hard on a motor.

*Animation, slide S3-7 · Two hundred windows*
- A small town at the back of the layout lights its **windows** one by one while an ammeter counts up: 50, 100, 150, 200 windows, 1.00 A.
- All the windows go dark. R1 alone sets off, and the same needle swings to the same place. Its driver chip, under the table, warms from grey to a dull orange as it runs (a plain colour fade).

---

## S4. Stopping on the mark (~4.3 min) *[pp. 403–406, Figure 14-2]*

**S4.1: Rocking at the platform**
- *On screen:* *feed-forward (open loop): trust the model · feedback (closed loop): measure and correct*; *go, stop at the mark: 84 mm past · back: 80 mm past* (*illustration*).

> Fourth question: how do you get it to stop on the mark? A stepper can run open loop. Tell it to take a hundred steps, and you trust that it did. A D C motor needs feedback: measure what it's doing, and correct. But not just "go until you're there, then stop". By then it's moving. In this model, the locomotive coasts eighty-four millimetres past. Send it back, and it overshoots by eighty the other way. Unless you're rocking a cradle, that's no good.

*Animation, slide S4-1 · Rocking at the platform*
- On the left, the turntable takes 100 steps with its deck lamp shut (*feed-forward*) and lands where it should. On the right, R1 sits 100 mm from R3.
- R1 runs at full power; the moment its buffer beam reaches the mark, R2 drops to 0 and R1 **coasts on**, 84 mm, drawing a position trace below like a pen on a drum. Reverse: it coasts 80 mm past the other way. The trace is left as a long zigzag that isn't getting smaller.

**S4.2: The elastic**
- *On screen:* *error = set point − position*; the source's two lines: `error = goalPosition - currentPosition;` `PID.proportionalTerm = PID.proportionalConstant * error;`; *for example: 2% per mm, 100 mm away → full power*; *overshoot 18.3 mm* (*illustration*).

> The usual answer is P-I-D control. Start with the error: where you want to be, the set point, minus where you are. The proportional term multiplies the error by a constant. Far away, lots of power. Close, very little. Here the locomotive starts a hundred millimetres off, at full power. It gets there, overshoots by eighteen millimetres, and then does something odd.

*Animation, slide S4-2 · The elastic*
- An **elastic band** is hooked from R3's flag to R1's coupling. Stretched over 100 mm, it's thick and taut, and R2 reads 100%.
- As R1 closes in, the band thins and R2 falls with it. R1 passes the mark by 18.3 mm, the band flips round and tugs it back, and R1 comes to rest *short* of the mark, with the band still slightly stretched, and R2 stuck on 10%.

**S4.3: Pause: held on the slope**
- *On screen:* *on this slope: 10% just to stand still* · *proportional: 2% per mm of error* · *where does it stop?*; the ring.

> Here's the odd thing. The platform is on a slope. Just to stand still, the locomotive needs ten percent power. The proportional term gives two percent for every millimetre of error. So where does it come to rest? <gap 4>

*Animation, slide S4-3 · Held on the slope*
- The scene tilts to show the **gradient**: a small gradient post reads *uphill*. R1 stands on it, a little before R3, with the elastic slack-looking and the gap's label reading *? mm*. Then it's still.

**S4.4: Answer: five short, and the integral**
- *On screen:* 2% × **5 mm** = 10%: *steady-state error*; `PID.integralSum += error;` `PID.integralTerm = PID.integralConstant * PID.integralSum;`; *P + I: reaches the mark, overshoot 23.3 mm* (*illustration*).

> Five millimetres short. That's the only place where the error asks for exactly the ten percent the slope needs. It's called steady-state error. Friction does the same: close to the mark, the push is too small to get it moving. The integral term fixes this by adding up the error over time. The longer an error lingers, the harder it pushes. Now it reaches the mark, but it overshoots by twenty-three. The integral term has momentum.

*Animation, slide S4-4 · Coal in the tender*
- The gap reads **5 mm**, and the run restarts from 100 mm away with the integral switched on. Beside R1, a **coal hopper** drops one lump into its bunker for every sample the error lasts; the bunker's level is the integral term.
- The bunker fills high during the long approach, and the full bunker carries R1 23.3 mm past the mark. Only then do lumps start coming out again (the error is negative), and R1 creeps back onto the mark.

**S4.5: The brake shoe**
- *On screen:* `PID.derivativeTerm = PID.derivativeConstant * (error - previousError);` `previousError = error;` *(added)*; *P + I + D: overshoot 0.7 mm · within 1 mm in 1.9 s* (*illustration*).

> The derivative term looks at how the error is changing: this error minus the last one. When the error is shrinking fast, it takes power away, like a brake that presses harder the faster you approach. It balances the other two. And remember to save this error for next time. With all three, our locomotive overshoots by less than a millimetre, and it's within a millimetre of the mark in under two seconds.

*Animation, slide S4-5 · The brake shoe*
- A **brake shoe** hangs over R1's wheel on a little arm. Its pressure is drawn from the D curve: as R1 rushes in, the shoe presses hard and sparks faintly; as it slows, the shoe lifts.
- R1 stops on R3 with a 0.7 mm nudge past and back. A stopwatch beside the platform reads *1.9 s* when the gap first stays under 1 mm.

**S4.6: Three streams**
- *On screen:* *output = P + I + D* · *duty = output ÷ 2*; four curves against time: P, I, D and output (*illustration*); *at rest: P ≈ 0, D ≈ 0, I ≈ 20 → 10%*.

> Add the three terms, and that's the output. Here the driver halves it and uses it as the duty cycle. Watch them trade places. At first the proportional term does nearly all the work, and the output is clipped at full power. The derivative term pulls back as the locomotive closes in. And at the end, the proportional term has almost nothing left. The integral term alone holds the ten percent that keeps it on the slope.

*Animation, slide S4-6 · Three streams* (D3 lines and area)
- The PID run from `values.json` is drawn on one time axis as **three coloured streams** (coral P, gold I, violet D, drawn with `d3.line`) that flow into a teal output line, and the teal line pours into R2's knob, which turns with it.
- A thin vertical cursor sweeps left to right. At the end it stops: coral and violet have shrunk to threads at zero, and the gold stream is the whole output, labelled *20 → 10%*.

**S4.7: Three trial runs**
- *On screen:* *too much proportional: crosses the mark 8 times* · *too much integral: 49.4 mm past, 0.6 mm from the buffers* · *noise ±0.5 mm: derivative swings 140% → averaged over 4: 37%* · *limit switches*; all *illustration*.

> Because the output feeds back into the input, a P-I-D loop can go unstable. Too much proportional, and it rings: here it crosses the mark eight times. Too much integral, and it overshoots by half the trip and stops just short of the buffers. Noise is a problem too. A little jitter in the measurement makes the derivative term leap about. Averaging over a few samples calms it, at the cost of reacting later. And fit limit switches where things could break.

*Animation, slide S4-7 · Three trial runs*
- **Three short tracks stacked** like test lanes, each with its own R1 and mark, all started together from the same values. Top lane: R1 swings back and forth across the mark, a tally counting 8 crossings. Middle lane: R1 surges past and stops with a hair's gap to the buffer stop; a limit switch on the buffer is drawn, ready.
- Bottom lane: the same good loop, with a fine jitter added to the position readout; the violet D needle beside it twitches across most of its scale. A small *average of 4* box is slotted in, and the needle's twitch shrinks to about a quarter.

**S4.8: The tuning logbook**
- *On screen:* *1. proportional until it's nearly right · 2. derivative, to calm the overshoot · 3. integral, if you need it, for the last small error*; *methods on paper: need a deep model of the system*.

> The code is short. Choosing the three constants is called tuning, and that's the painful part. The usual advice: get it working with the proportional term alone, then add derivative to calm the overshoot, then, only if you need it, integral to remove the last small error. There are methods worked out on paper as well, but they need a deep understanding of your system. Use them alongside trial and error. And expect it to take longer than you planned.

*Animation, slide S4-8 · The tuning logbook* (Rough.js)
- A **hand-drawn logbook** lies open on the edge of the table. Entries sketch themselves line by line: three gains, a tiny wobbly curve, a verdict. *Kp 20: rings.* (crossed out with a scribble) *Kp 4: 5 mm short.* *Kp 4, Kd 150: still 5 mm short.* *Kp 4, Ki 0.003, Kd 150: on the mark.* (ticked) All *for example*.
- The page's date line flips through three weeks of dates at the corner while the last entry is underlined twice.

---

## S5. How it should move (~2.9 min) *[pp. 403, 406–412, Figures 14-3 to 14-5]*

**S5.1: A goods train of derivatives**
- *On screen:* *position → velocity → acceleration → jerk → snap → crackle → pop*; *each one: how fast the one before it changes*.

> Last question: how should it move? First, some words. Velocity is how fast position changes. Acceleration is how fast velocity changes. And how fast acceleration changes is called jerk. It's well named. Sudden changes in acceleration make a jerky ride, shake things, and wear out motors and gears. After jerk come snap, crackle and pop. You don't need those. But they're good to know.

*Animation, slide S5-1 · A goods train of derivatives*
- A **goods train of seven open wagons** rolls in behind R1. Each wagon carries a small chart, and each chart is the slope of the one in the wagon before: a smooth S of position, a hump of velocity, a two-step of acceleration, and two thin spikes of jerk.
- The last three wagons, *snap*, *crackle*, *pop*, carry only their names, painted with a flourish, and are uncoupled at the points to roll off onto a siding.

**S5.2: Pause: the heavy foot**
- *On screen:* *81 cm to the next platform* · *most acceleration: 1 cm per second, every second* · *full acceleration to halfway, then full braking* · *how long? how fast at the top?*; the ring.

> Imagine the locomotive drives with a heavy foot. Full acceleration until halfway, then full braking. It's eighty-one centimetres to the next platform, and the most it can accelerate is one centimetre per second, every second. How long does the trip take? And how fast is it going at the top? <gap 4>

*Animation, slide S5-2 · Two platforms apart*
- A straight run between two platforms, with a measured chain laid along the four-foot reading *81 cm*, and a small mark at the halfway point. R1 stands at the first platform. Then it's still.

**S5.3: Answer: eighteen seconds, and the flip**
- *On screen:* 40.5 cm = ½ × 1 × t² → t = **9 s**; *top speed* **9 cm/s**; *whole trip* **18 s**; *triangular profile*: velocity, acceleration and position from `values.json` (*illustration*).

> Eighteen seconds, and nine centimetres a second at the top. Halfway is forty and a half centimetres, which takes nine seconds from a standstill. No trip is faster at that acceleration. It's called a triangular profile, after the shape of its speed. But look at the middle. Acceleration flips from full forward to full back in an instant. That's a big jerk, and the motor and its gears pay for it.

*Animation, slide S5-3 · The flip* (D3 lines)
- The **velocity triangle** is drawn as R1 runs the trip at a matching pace; under it, the acceleration line is a flat +1 that drops in one vertical stroke to −1 at 9 s.
- At that stroke, the view cuts in on the gearbox of R1: a small pinion and spur gear. Each time the clip replays the flip, `roughenEdges` raises its `amount` a little on the teeth, until their clean outlines are visibly ragged.

**S5.4: The speed limit**
- *On screen:* *trapezoid, capped at 4 cm/s: 4 s up · 16.25 s cruising · 4 s down = **24.25 s***; *acceleration changes in steps of 1, never from +1 straight to −1*.

> Gentler is the trapezoid. Accelerate to a sensible speed, cruise, then brake. Cap it at four centimetres a second: four seconds up, sixteen and a quarter cruising, and four down. Twenty-four and a quarter seconds, six slower than the triangle. But now acceleration changes in four smaller steps, and it never jumps straight from full forward to full back.

*Animation, slide S5-4 · The speed limit*
- A lineside **speed-limit board** reading *4* is planted beside the track. The velocity triangle from S5-3 rises as before, meets the board's height, and is **sliced flat**: the cut-off tip is lifted off and its area is laid out along the cruise, stretching the trip to 24.25 s.
- Below, the acceleration line redraws as four small steps.

**S5.5: The water glass**
- *On screen:* *S-curve: acceleration rises and falls gradually; jerk ≤ 0.16 cm/s³*; *25.46 s, top 6.36 cm/s*; *vs triangle 18 s · trapezoid at 4 cm/s 24.25 s · trapezoid at 3 cm/s 30 s*.

> Smoother still is the S-curve. Acceleration rises and falls gradually, so it never jumps at all. Ours takes about twenty-five and a half seconds, with a top speed of six point four. That's slower than the triangle. Against the trapezoid, it depends on the speed you allow. This one loses to the trapezoid capped at four, but beats one capped at three, which takes thirty seconds.

*Animation, slide S5-5 · The water glass*
- **Three locomotives on three parallel tracks**, each pulling one flat wagon with a glass of water on it: triangle, trapezoid, S-curve, all leaving together. The water's surface tilts in proportion to each train's acceleration from `values.json` (tilt exaggerated, labelled so).
- The triangle's water slops over the rim at the 9 s flip; the trapezoid's jumps at each of its four steps; the S-curve's leans and levels slowly. Arrival times appear on each platform as the trains stop: 18, 24.25, 25.46 s. A fourth, faint ghost track (trapezoid at 3 cm/s) arrives last at 30 s.

**S5.6: The timetable board**
- *On screen:* *profiles describe speed, not position: speed follows voltage*; *motor control libraries: go from here to there*.

> Notice that each profile is a shape of speed, not of position. That's because speed follows voltage, so it's what you can control most directly, even when what you're measuring is position. Your plan becomes a timetable: what speed, at what time. And look at your chip maker's motor control libraries. Many of them do this arithmetic for you, so you can simply say: go from here to there.

*Animation, slide S5-6 · The timetable board*
- The S-curve's velocity chart, flat on screen, is lifted and `cornerPin` maps its four corners onto the **departure board** hanging over the platform, in perspective, so the curve becomes the board's timetable.
- R1 leaves, and a small bright dot runs along the curve on the board in time with it, reading off the speed it should have at each moment.

---

## S6. What goes wrong (~1.9 min) *[pp. 412–413]*

**S6.1: Off the end of the table**
- *On screen:* *sketch:* `int16_t out = -20;` `pwm_set((uint16_t)out); // 65,516 → clipped to 100%`; *no emergency stop unless you build one*.

> Now, the things that go wrong. Motors break things. Send one a command you shouldn't, say a negative number that nobody checked, which the driver reads as a huge one, and suddenly parts are flying across the room. A motor doesn't know it's about to hit something. And it has no emergency stop, unless you build one in.

*Animation, slide S6-1 · Off the end of the table* (Matter.js)
- The sketch types out above the layout. *−20* becomes *65,516* and R2 jumps to 100%. R1, with three loaded wagons, races down the siding.
- It hits the buffer stop. A baked **Matter.js** run takes over: the buffer stop and the wagons' loads (crates, a barrel, coal) burst over the end of the table and tumble off the edge of the frame; R1 ends on its side. Physics for looks only; nothing is measured.

**S6.2: A late edge**
- *On screen:* *one team: a FET blown, because a debug interrupt was still on during motor control*; *build from the bottom up*.

> Motors catch fire. Hardware costs money and takes time to build, and a small slip in the code can be expensive, or dangerous. One team blew up a FET because a debug interrupt was still switched on while they controlled the motor. So build from the bottom. Get the lowest layer solid before you try fancy motion profiles.

*Animation, slide S6-2 · A late edge*
- A timeline of the processor: neat P W M pulses with their edges on time. A grey block marked *debug interrupt* drops into the timeline, and one pulse's falling edge is pushed late (*illustration*); the FET under the table turns orange, then black, with a thin curl of smoke.
- The camera pulls down to the bottom of a **stack of three blocks**: *drive and protection*, *P-I-D*, *motion profile*. The bottom one is rebuilt and checked first; the other two are lowered onto it.

**S6.3: Nothing is instant**
- *On screen:* *a FET takes time to switch* · *top and bottom on one side both on → supply shorted to ground: crowbar* · *brushes make and break contact, all the time*.

> Electronics is never as instant or as clean as we pretend. A FET takes time to turn off. In an aitch bridge, if the top switch on one side hasn't quite let go when the bottom one turns on, the supply is shorted straight to ground. That's called crowbarring, and it can end your device. And a brushed motor switches itself on and off many times a second as its brushes bounce, so the noise never stops.

*Animation, slide S6-3 · Slow motion at the bridge*
- The H from S3-3, replayed at a hundredth of speed, with a clock reading in microseconds (*illustration*). The top-left switch is still swinging open when the bottom-left swings shut; for a moment both are closed and a straight red path runs from supply to ground, thick and bright.
- Replayed with a short pause between the two: the red path never forms. Beside it, a brush on a commutator bounces, and every bounce throws off a tiny crackle mark into the air around the motor; they never stop coming.

**S6.4: The ladder of points**
- *On screen:* *torque · speed · accuracy · precision · cost · lifespan · control*; *many options (good news) · many options (bad news)*.

> And the word motor is like the word sensor. It covers so many kinds that saying motor tells you very little. Decide what you need: torque, speed, accuracy, precision, cost, lifespan, and how you'll control it. The good news is that you have many options. The bad news is that you have many options. If you can afford a good servo that simply goes where it's told, buy one.

*Animation, slide S6-4 · The ladder of points*
- A **ladder of seven points** fans out from one line into eight sidings. Each goal is read and its point flicks, one after another, and R1 rolls through them into one siding.
- On the next line over, a servo-driven signal arm (from S1-5) simply drops to *clear*, and a ready-made motor rolls straight through without a single point being set.

---

## S7. Close (~0.5 min) *[p. 399, all]*

**S7.1: On the mark**
- *On screen:* *Pick the motor for the job. · Find home, count the stripes. · Push through a transistor, with its own supply. · Close the loop, and tune it patiently. · Plan a smooth shape of speed.*

> So: choose the motor for the job. Give it a home and an encoder, so it knows where it is. Push it through a transistor, from its own supply, with somewhere for the current to go. Close the loop with P-I-D, and tune it patiently. And plan the trip as a smooth shape of speed. Now press go. It pulls away gently, holds its speed up the slope, and stops right on the mark.

*Animation, slide S7-1 · On the mark*
- The layout of S0-1, with R2 now driven by the loop. R1 eases off on the S-curve, climbs the gradient at steady speed, and slows onto R3.
- As its buffer beam stops on the white line, `starburst` opens soft rays from the mark behind the platform, once, and fades as the title returns. The dent in the buffer stop from the cold open is still there.

---

## Appendix A: Corrections and checks

1. **Figure titles (correction).** The charts for the trapezoidal and S-curve profiles (Figures 14-4 and 14-5) are both titled *Triangular motion*, copied from Figure 14-3. The video labels them *trapezoidal* and *S-curve*.
2. **Position units in the motion charts (correction).** The legend says *Position (0.1 m)* with velocity in m/s and 1 s steps. The plotted positions are running sums of velocity ÷ 10 (4.5 at 9 s, 8.0 at 16 s), so with m/s they are in units of 10 m (80 m in all), not 0.1 m. Either the unit or the velocity's unit is wrong. The video works in centimetres and cm/s throughout (*illustration*), which suits a model railway.
3. **Triangle chart ends early (correction).** The triangle's position line flattens at 8.0 from 16 s, while its velocity is still 2 and then 1 m/s at 16 and 17 s. The velocities sum to 81, so position reaches 8.1 at 17 s. Hence S5's 81 cm, for which the continuous triangle takes exactly 18 s at 1 cm/s².
4. **"An S-curve … can be faster than a trapezoidal profile" (clarified).** In the source's own charts the S-curve arrives at 25 s, a second after the trapezoid (24 s), even though it peaks higher (5.8 against 4). Under the same speed *and* acceleration limits a trapezoid is never slower (`check.py`: an S-curve held to 4 cm/s takes 28.25 s). An S-curve beats a trapezoid only when the trapezoid was given a lower speed cap. S5.5 shows both comparisons (24.25 s and 30 s against 25.46 s).
5. **The P-I-D snippets leave out two lines.** They never save `previousError`, so the derivative term would always use a stale value, and the output sum isn't shown. S4.5 adds `previousError = error;` (marked *added*) and S4.6 shows *output = P + I + D*. The source's minus signs are typeset as en dashes; the code on screen uses `-`.
6. **The P-I-D figure (Figure 14-2)** shows a proportional constant of 2 (an error of 100 gives a P term of 200, halved to 100% duty), and its run ends with the error still about 5–10 and the integral still rising. The text's "sans … constant error" is where it ends up, after the plotted window. Not a mistake, but the video's own run (S4.6) is shown to rest.
7. **Equations of motion.** *distance = velocity × time* and *velocity = acceleration × time* hold only for constant speed, and constant acceleration from rest. The video uses the derivative wording only, and S5.3 shows ½ a t² for the half-trip.
8. **"Speed is proportional to voltage"** is true for a D C motor at a given load. S3.4 uses the simplest model that explains inrush: current = (supply − back voltage) ÷ resistance (12 V, 4 Ω, 10 V at speed: 3 A, then 0.5 A). The back voltage is an addition, tagged *for example*.
9. **Additions, each correct and flagged here:** the one-ring-at-a-time layout of absolute encoders (S2.4; `check.py` shows plain binary changes all three rings at two borders); the back-voltage model (S3.4); the pause between the two switches of a bridge (S6.3); and the way a negative number becomes full power (S6.1: −20 as an unsigned 16-bit value is 65,516). The source names the negative-command mistake but not its mechanism; S6.1's code is labelled *sketch*.
10. **The blown FET (S6.2).** The source says only that a FET was blown because the debug serial interrupt was left on during motor control. The late edge in S6-2's timeline is one way that can happen, tagged *illustration*.
11. **The made-up locomotive (S4).** Top speed 200 mm/s at 100% duty, a slope that needs 10% to hold, 100 samples a second, duty = output ÷ 2 (as in the source's figure). Gains: P alone Kp = 4; P + I adds Ki = 0.003 a sample; P + I + D adds Kd = 150; too much P is Kp = 20; too much I is Ki = 0.02. All results quoted (18.3, 5, 23.3, 0.7 mm; 1.9 s; 8 crossings; 49.4 mm; 84 and 80 mm; 140% and 37%) come from `check.py`.
12. **Ten things.** The source's list of ten does have ten; the last is a joke about the list. S6 keeps five of them (breaks things, catches fire, nothing is instant, not one kind of thing, easy or impossibly hard) and moved the power items to S3.
13. **The supply rule of thumb (S3.5)** is the source's: three times the normal full load, sourced and sunk. 3 × 2.003 A = 6.009 A.

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| DC | "D C" |
| PWM | "P W M" |
| PID | "P-I-D" |
| FET | "FET" (one word, "fet"); check it in the first take |
| H-bridge | "aitch bridge" |
| mA, A | "milliamps", "amps" |
| 2.003 A | "two point zero zero three amps" |
| 0.125 mm | "an eighth of a millimetre" |
| 1 cm/s² | "one centimetre per second, every second" |
| 24.25 s, 16.25 s | "twenty-four and a quarter seconds", "sixteen and a quarter" |
| 40.5 cm | "forty and a half centimetres" |
| 6.36 cm/s | "six point four" |
| 25.46 s | "about twenty-five and a half seconds" |
| S-curve | "S-curve" (check it isn't read as "south curve") |
| set point | "set point" (two words) |
| Kp, Ki, Kd | never spoken: "the proportional term", "the integral term", "the derivative term" |
| `previousError` | not spoken: "save the error for next time" |
| 65,516 | not spoken |

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses (S2.3, S3.5, S4.3, S5.2). Hold every simulation frozen during a countdown.
- **Build the layout once,** as one wide SVG scene at about 2× screen width (table, track, platform with R3, gradient, engine shed, turntable, points, station, town), and travel across it. S0-1, S2-1, S3-4, S3-7, S4-1 to S4-5, S5-2, S6-1 and S7-1 are views of it.
- **Every curve and number from `check/values.json`**: the P-I-D runs (`pid.curves`, sampled every 50 ms), the profile samples (`profiles.curves`, every 0.25 s), and all the small values. Nothing drawn by eye; R1's position on the track in S4 and S5 is the model's position.
- **Libraries.** three.js once (S1-3, `Stage3D` + `project` from the gallery's `lib.tsx`, `--gl=angle`); D3 shape and scale functions for S4-6 and S5-3 to S5-5 (compute with D3, draw with React); Rough.js once (S4-8, fixed seeds, draw-on with `strokeDashoffset`); Matter.js once (S6-1, baked, 8 steps a frame, created dynamic and pinned with `setStatic(true)`). Check `node_modules` is not the shared link before installing anything.
- **Effects.** `hue` on the rail layer only (S3-3). `cornerPin` on the chart layer (S5-6). `roughenEdges` on the gear layer only, `amount` stepped once per replay (S5-3). `longShadows` on R1's layer, angle set so the shadow points at the sensor (S2-1). `evolve` with direction `angle` along the cable (S3-2). `starburst` on a copy layer behind the platform at reduced opacity, behind a soft mask (S7-1). Keep each `HtmlInCanvas` inside the viewport.
- **Layout notes:** nothing under the top-left chapter pill (y < 100) or the progress bar (y ≥ 1030). R2 sits bottom right, above y = 1030. Body text ≥ 26 px, labels ≥ 20 px, code ≥ 26 px. A dark backing behind any text over the baize, the track or the town.
- Look at every `@end` frame with real timing before the full render. Delete `node_modules/.cache` and the storyboard stills when the video is done.

## Appendix D: Decisions

- **Title.** *Stop on the Mark* is a working title. Alternatives: *Smooth Start, Exact Stop*; *Right on the Mark*.
- **Gradient, not friction, for steady-state error.** The source's example is friction ("never enough power to move"). A constant slope gives the same effect with one clean number (5 mm) for the pause, and the world needs a slope anyway. S4.4 names friction as the other cause.
- **The S-curve shape.** Four equal phases of constant jerk with no cruise, like the source's chart (which peaks at 0.85 m/s² and arrives at 25 s). Ours peaks at the same 1 cm/s² as the others, so the comparison is fair.
- **Cuts if time is short,** in order: S1.4's linear motor and speaker (~10 s); S4.7's noise half (~15 s); S5.6's libraries line (~8 s); S6.3's brushes (~8 s); S1.6 entire (~33 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| p. 399 the first moving motor | S0.1 |
| p. 399 actuators, solenoids, haptics | S1.1 |
| p. 399 the motor controller chip note; choosing by life, torque, efficiency, power | S1.6 |
| p. 399 steppers | S1.2 |
| pp. 399–400 brushed D C, the current tip | S1.3, S3.2 |
| p. 400 brushless, linear, voice coil | S1.4 |
| p. 400 servos | S1.5 (and p. 412's first "thing I hate") |
| p. 400 position encoding, home | S2.1 |
| pp. 400–401 encoders, absolute and incremental; Figure 14-1 | S2.2–S2.5 |
| p. 401 driving with P W M, the transistor as a door | S3.1, S3.2 |
| pp. 401–402 aitch bridge | S3.3 |
| p. 402 torque and current, inrush, current adds up, separate supplies | S3.4, S3.5 |
| p. 402 measuring current, stalling | S3.7 |
| p. 403 sidebar on jerk | S5.1 |
| p. 403 feed-forward and feedback | S4.1 |
| pp. 404–405 P-I-D, Figure 14-2, noise, limit switches, tuning | S4.2–S4.8 |
| p. 406 averaging the derivative | S4.7 |
| pp. 406–412 motion profiles, Figures 14-3 to 14-5, libraries | S5.2–S5.6 |
| pp. 412–413 ten things: resets, efficiency, heat | S3.4, S3.7 |
| p. 413 excess current, the three-times rule, sinking, snubbers | S3.5, S3.6 |
| p. 413 breaks things, catches fire, easy or impossibly hard, nothing is instant, "motor" like "sensor" | S6.1–S6.4 |
| p. 414 further reading | left out (names websites, a competition and a book) |
| p. 415 the hiring story | left out (an anecdote about a person); its question, how an aitch bridge works, is S3.3 |

**Also left out, to keep to time:** batteries in series and parallel (one line, and loosely put); the spare-speaker experiment (a hazard tip); the torque and Newton's-law aside (torque is defined once in S1.6, "oomph" survives as "couch potato"); the averaging trade-off's "dozens of little tweaks"; heat that desolders driver chips; the pretty oscilloscope traces of bad commutation; the footnote on transistor families; the "only five of these" joke.
