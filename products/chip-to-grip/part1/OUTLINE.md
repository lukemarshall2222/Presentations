# Sense, Decide, Act
### What an embedded system is, what is inside one and what sets it apart from a laptop; what turns one into a robot, with a little history; and the handful of words used to describe a robot's body
*An explainer for the first two chapters of N. M. Kakoty, R. Goswami and R. Vinjamuri, Introduction to Embedded Systems and Robotics: A Practical Guide (Springer, 2024), `material/emb-sys-robots.pdf`, book pp. 1–17 (PDF pp. 9–25). Facts, dates and numbers are the old outline's checked values (`products/chip-to-grip/OUTLINE.md`, §§ 1–2 and their Check notes), never the source's slips (Appendix A).*

A rendered video (Remotion, 1920×1080) of 24 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 24 files `F01.mp3` … `F24.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line, no "video 1 of 6", no "From Chip to Grip" and no series wording. The screen never says "the book", "the chapter", "the authors", a chapter number, a figure, a table or a page; page tags like *[pp. 3–4]* are production notes only. The recorded voice refers only to "this video" (F02), never outside it (Appendix D).
- **No people beyond the ones the recorded voice names.** The voice names Isaac Asimov, Karel Čapek and his brother Josef. They appear only as text credits, never drawn. Roles the voice mentions ("older people", "students", "people", "your elbow") are never drawn as figures. Anything drawn is a machine, an object, a token or a diagram. Products and companies the voice names (Unimate, Shakey, ASIMO, Roomba, BigDog, Curiosity, Honda, General Motors) are drawn as flat generic icons, with generic captions and no logos (Appendix D).
- **Forward references are dropped** on screen. The voice has none beyond F02's road map of this video, and F15's "which is exactly why sensing and control matter so much", which points at nothing outside the video. The screen promises nothing further.
- **Numbers and facts are the checked ones.** They are: "since the 1960s" (Apollo), firmware that can be updated, SRAM as a latch and DRAM as a leaking capacitor, Unimate "patented in the 1950s, at work at General Motors by 1961", and the word "robot" suggested by Josef Čapek. Word sizes are a rough timeline, not a taxonomy. Anything drawn that is not from the source is labelled on screen: *illustration* for the household pictures, *for example* for invented values (the C lines, the bit patterns, the tile counts), *schematic* for the 1985 surgery frame. Appendix A.9 lists them.
- **The voiceover is fixed.** Same 24 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (11.76 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "Open" (5.36 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds). This video has no pause beats.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S1-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment, such as what the chip does with the program, what the power cut erases, which slat holds which bit, what the robot's own wheels change, or which way the plug faces. None is decoration.
  - No device is used twice. The exceptions are the three recurring elements below and the callbacks named as callbacks: S1-5 uses the microwave of S1-2, a running example; S2-4 ends on the Loop; S3-2 opens on S3-1's playbill; S6-1 recalls S0-2's programme dial and S1-2's gold band.
  - **The metaphor world of this video is the household:** the washing machine, the kettle, the microwave and its clock, the thermostat, the kitchen window, the measuring cups, the kitchen scale, the electricity meter, the desk lamp, the drawer, the tiled kitchen corner, the plug and socket, the shopping bag, the wall switch plate, gift tags. These are the chips hidden in everyday things. Nothing is borrowed from the other worlds of this series (the human body, a city from above, surveying, a helmsman, a competition pit). Plain diagram motion (the Loop, a waveform, a link rotating) needs no metaphor.
  - Nothing repeats the signature devices of earlier videos. That rules out conveyors, staircases, lidded boxes, claim tickets, a *VERIFIED* stamp, rows of status chips, x-ray passes over a shelf of devices, exploded 3D views, split screens, card flips, onion skins, crumpling, label makers, calendars torn off and sorting bins.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `glow` (S1-3): the Loop's token, running thousands of laps a second, blurs into a ring that glows: the loop alive;
    - `shrinkwrap` (S1-6): the firmware layer arrives sealed in plastic, as it ships with the hardware, until the wrap is cut for an update;
    - `venetian-blinds` (`venetianBlinds`, S2-1): a window blind whose slats are the bits of a word, all turned open in one go: the word size;
    - `scale` (S2-4): one street of chips scaled out until it is a speck among thousands of streets: billions of sensors;
    - `paper` (S3-1): the 1921 playbill aged onto old paper, where the word was born;
    - `thermal-vision` (`thermalVision`, S3-3): the kitchen as a robot's camera sees it, all temperatures and no "harm".
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `interpolateColors`, camera push-ins and one camera walk). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ for steps, never ⟹; 1/2, never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 13:24.3 of recorded speech (804.32 s over 24 frames), about **13:40** with ~0.65 s per scene for tails and gaps. 7 sections, 24 slides. |
| **Assumed audience** | A technically curious viewer, such as a first-year engineering or CS student or a maker, who has written a little code and seen a circuit but has never built a robot. No maths beyond counting. |
| **Thesis** | An embedded system is a small computer built into a machine for one job: hardware plus a program, running the same read, decide, act loop forever, on time. Put that loop inside a body that moves and you have a robot. Its outputs now move the machine itself, which changes what its sensors read next. Its body is described with a few words: links and joints, the end-effector and its workspace, its pose, and its degrees of freedom. |
| **One-line answer** | Sense, decide, act, and do it all again. |

### Terminology (each said once, when it first appears; all are already in the recorded voiceover)
- **Embedded system:** a computer built into a machine to do one specific job; hardware plus software. **General-purpose computer:** one built for anything (a laptop).
- **Processor (CPU):** a microcontroller, a microprocessor or a digital signal processor; it runs the instructions. **Memory:** holds the program and the data. **Input and output ports:** to other devices (USB, a radio link) and to people (keys, lights, displays). **Power supply; timers** driven by a **crystal clock**.
- **Volatile memory (RAM):** forgets when the power goes off. **SRAM** holds a bit in a little loop of transistors (fast, bulky). **DRAM** holds a bit as charge on a tiny capacitor that leaks and must be refreshed (slower, cheaper, denser). **Non-volatile memory:** ROM (fixed at the factory), EPROM (erased with ultraviolet light), EEPROM (erased with electricity), flash.
- **Firmware:** the low-level software that ships with the hardware and gets it running; usually updatable. **Real-time operating system (RTOS):** a small operating system whose job is to make every task finish before its deadline. **IDE:** editor, compiler, debugger.
- **Word size:** how many bits the processor handles in one go: 4, 8, 16, 32, 64. **System on a chip:** a whole system, with several cores, on one chip.
- **Four kinds:** stand-alone, real-time, networked, mobile. **Four traits for robots:** real time, power, size and weight, reliability.
- **Internet of things; cyber-physical systems; context-aware systems.**
- **Robot** (Robot Institute of America, 1979): "a reprogrammable, multi-functional manipulator designed to move material, parts, tools or specialised devices through variable programmed motions for a variety of tasks". Its four parts: **sensors, controller, actuators, power supply**.
- **Link, joint** (**revolute** rotates, **prismatic** slides), **end-effector, workspace, position, orientation, pose, degrees of freedom, kinematics, dynamics, actuator, sensor, co-robot.**

### Notation on screen
- **Words in Figtree, code and bit patterns in JetBrains Mono** (ligatures off). The one C fragment (S1-1) is four lines, labelled *for example*.
- **Years** as digits (1921, 1961); **decades** as *1960s*. **Bit patterns** grouped in fours (`0100 0001 …`).
- **Coordinates** as `(4, 3, 2)`; angles as α, β, γ. **Pose** = position + orientation, written *position (3) + orientation (3) = pose (6)*.
- **Product names are not drawn.** Captions are generic: *first industrial robot*, *a walking humanoid*, *a robot vacuum*, *a rover lands on Mars*. People's names appear only as plain text credits, and only where the voice says them.
- **Never more than ~3 lines of prose** on screen at once. Lists build one item at a time.

### Spoken forms (as recorded)
- *R.U.R.* is said "R-U-R"; *Čapek* is said "Chapek". On screen they are written *R.U.R.* and *Čapek*.
- Abbreviations (CPU, USB, RAM, ROM) were written as such in the script and read by the voice. *IDE* is never said; the voice says "integrated development environment".
- Years and word sizes are said as numbers ("nineteen twenty-one", "thirty-two"). See Appendix B.

### Visual language
- **Ground and type,** as in the old deck: near-black ground #16181d, warm ink #ebe7e0, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for code and bits.
- **Roles have colours, everywhere,** as in the series' old outline (§ 10):
  - **blue** #6aa9ff: the controller and the embedded electronics (chip, code, bits, the *decide* box);
  - **amber** #ffbf5e: sensing (inputs, sensors, readings, the *read* box);
  - **lilac** #b39dff: actuation and the body (outputs, motors, links, the *act* box);
  - **teal** #5fd3e0: geometry (axes, joint rings, the workspace, coordinates);
  - **red** #ff6b6b: error and what can't be done (a late answer, a wrong-facing plug);
  - **green** #5fd99a: the target, the checked answer, the takeaway caption;
  - **paper grey** #c9ced6 and slate #9aa3b5: the household (appliances, rooms, the illustrations) and cards;
  - **gold** #e8c35a for the one gold band (S1-2, recalled in S6-1).
- **The household is drawn flat:** appliances as rounded paper-grey outlines with a few details, rooms as simple line interiors, no brands, no logos, no faces, no figures.
- **The ground stays calm.** Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The Loop.** Three boxes in a ring: amber *read*, blue *decide* (with a thin memory strip), lilac *act*, a return arrow from *act* to *read*, and a small clock under *decide*. A token can run its laps. Born in S1-3; appears in S2-4, S3-4 (as *sensors · controller · actuators*, with a grey power bar), S6-1 and S6-2.
2. **The chip.** A small blue chip with pins: the embedded computer, wherever "a small computer" is meant. In S0-1, S1-1, S1-3, S1-4, S2-4, S3-3 and S6-1.
3. **The two-link arm.** A lilac arm of two links on a base, with teal joint rings. In S2-4 and S3-4 (as the body), S4-1 to S4-5, and S6-1.

### Running examples
- **The washing machine** (S0-1, S0-2, S1-4, S6-1): one machine, one job; its board is the "box" of S1-4.
- **The microwave** (S1-2, S1-5): one program, read, heat, count down, beep; then its clock after a power cut.
- **The thermostat** (S1-3, S2-4): the Loop's household example, reading 19.0 °C against 20.0 °C (*for example*).
- **The two-link arm** (S4): the vocabulary, built on one arm.

---

## S0. Cold open (~0.8 min) *[p. 1]*

**S0.1: Three machines, one idea**
- A washing machine, a pacemaker, a robot arm on a factory line.
- Open any of them up: the same thing inside, a small computer built right into the machine.
- Each does a single job, over and over, on time. That kind of computer is an embedded system; a robot is one with a body that moves.

*Voiceover (recorded, F01, 23.92 s; cues s1 5.36 · s2 11.76):*
> A washing machine. A pacemaker. A robot arm on a factory line. {s1} Open any of them up and you'll find the same thing: a small computer, built right into the machine. {s2} Each one does a single job, over and over, and does it on time. That kind of computer is called an embedded system. And a robot is what you get when you give one a body that moves.

*Animation, slide S0-1 · Three machines, one idea*
- On "washing" (0.16 s) a flat paper-grey washing machine sets in on the left; on "pacemaker." (1.60 s) a pacemaker with its lead in the middle; on "robot" (2.96 s) a robot arm on the right, and on "factory" (4.00 s) a short strip of factory line under it.
- **The device: three service panels opened.** s1 (5.36 s): on "Open" (5.36 s) each machine shows a small service panel, and its screws turn and back out, one machine after another (the pacemaker's sealed can splits along its seam instead). On "up" (6.24 s) the panels swing down. On "same" (7.44 s) the same blue chip (recurring 2) sits inside all three. On "small" (8.72 s) a dashed line joins the three chips: *a small computer inside*. On "built" (9.96 s) each chip's pins sink into its machine's wiring (*illustration*).
- s2 (11.76 s): on "single" (12.72 s) each chip takes one job tag: *wash* · *pace the heart* · *weld* (*for example*). On "over" (13.88 s) each machine does its job once: the drum turns, a pulse spikes, the arm dips. On "over," (14.48 s) they do it again. On "time." (15.92 s) the three actions land together on one tick of a shared beat line. On "embedded" (18.92 s) the term *embedded system* sets under the chips.
- On "robot" (20.48 s) the washing machine and the pacemaker dim. On "body" (22.72 s) the arm lifts off its line and swings; on "moves." (23.36 s) a caption: *a robot: an embedded system with a body that moves*.

**S0.2: Title and road map**
- The title, *Sense, Decide, Act*, and the subtitle *what embedded systems and robots are*.
- A road map of three stops: what an embedded system is, what's inside it and how it differs from a laptop; what turns one into a robot, with a little history; the words for a robot's body.

*Voiceover (recorded, F02, 23.76 s; cues s1 3.44 · s2 10.16 · s3 15.20):*
> This video is about both halves of that sentence. {s1} First, what an embedded system is, what's inside one, and what makes it different from a laptop. {s2} Then, what turns one into a robot, with a little history along the way. {s3} And finally, the handful of words roboticists use to describe a robot's body. Almost everything in robotics is built on them.

*Animation, slide S0-2 · Title and road map*
- On "halves" (1.68 s) the closing caption of S0-1 splits at "with" into two halves, *an embedded system* and *with a body that moves*, which drift apart. On "sentence." (2.60 s) both slide into the display of a washing machine's front panel, which resolves into the title *Sense, Decide, Act* with the subtitle under it.
- **The device: a programme dial.** Beside the display, the panel's round programme dial has three stops (*illustration*). s1 (3.44 s): on "First," (3.44 s) the dial clicks to stop 1 and a label unrolls beside it, *what an embedded system is*. On "inside" (6.72 s) a second line appears under it, *what's inside one*, and on "laptop." (9.12 s) a third, *how it differs from a laptop*.
- s2 (10.16 s): on "Then," (10.16 s) the dial clicks to stop 2, *what turns one into a robot*; on "history" (13.80 s) *a little history*.
- s3 (15.20 s): on "finally," (15.60 s) the dial clicks to stop 3; on "words" (16.96 s) *the words for a robot's body*. On "built" (22.88 s) the dial clicks back to stop 1, ready to start; nothing moves after.

---

## S1. What an embedded system is (~3.5 min) *[pp. 1–5]*

**S1.1: Hardware plus software, for one job**
- An embedded system is a computer built into a machine to do one specific job.
- It has two halves. The hardware is a processor, memory and connections to the outside world. The software is a program, usually written in a language like C, compiled into machine code and loaded onto the chip.
- Together they are built and programmed for one task, and nothing else.

*Voiceover (recorded, F03, 25.52 s; cues s1 5.52 · s2 12.72 · s3 20.96):*
> An embedded system is a computer built into a machine to do one specific job. {s1} It has two halves. The hardware: a processor, with memory, and connections to the outside world. {s2} And the software: a program, usually written in a language like C, compiled into machine code and loaded onto the chip. {s3} Together, they're built and programmed for one task, and nothing else.

*Animation, slide S1-1 · Hardware plus software, for one job*
- On "embedded" (0.36 s) a heading, *embedded system*. On "machine" (2.92 s) a kettle outline (*illustration*) with the chip (recurring 2) in its base. On "specific" (4.00 s) a caption: *a computer built into a machine, for one specific job*.
- s1 (5.52 s): on "two" (6.04 s) the kettle lifts off its base: the base takes the label *hardware*, the jug *software*. On "processor," (8.80 s) the base's board shows the processor; on "memory," (9.52 s) a memory strip beside it; on "connections" (10.40 s) pins reach out to the kettle's switch and its heating element.
- **The device: C re-coded into bits and poured into the chip.** s2 (12.72 s): on "program," (14.60 s) four lines of C set into the jug (*for example*):
  ```c
  while (1) {
    if (button_pressed()) heater_on();
    if (temp_c() >= 100)  heater_off();
  }
  ```
  On "compiled" (17.76 s) the characters re-code left to right into rows of 0s and 1s (*machine code, illustration*). On "loaded" (19.36 s) the rows of bits pour down through the jug's base contact into the chip's memory strip, which fills.
- s3 (20.96 s): on "Together," (20.96 s) the jug drops back onto its base with a click. On "one" (23.28 s) a single green job tag sets on it: *boil water*. On "nothing" (24.56 s) three other job tags (*toast*, *wash*, *play music*) drift towards it and bounce off.

**S1.2: A laptop versus a microwave**
- A laptop is general-purpose: a video, a document and a browser at once, and tomorrow something new is installed.
- A microwave runs one program, read the keypad, heat, count down, beep, for its whole life.
- A general-purpose computer is for anything; an embedded one is married to its job.

*Voiceover (recorded, F04, 29.28 s; cues s1 2.24 · s2 13.12 · s3 22.56):*
> Compare that with a laptop. {s1} A laptop is general-purpose. Right now it might be playing a video, holding a document open and running a browser, all at once, and tomorrow you'll install something new. {s2} A microwave runs one program. Read the keypad, heat, count down, beep. It will run that same program for its whole life. {s3} That's the difference. A general-purpose computer is for anything. An embedded one is married to its job.

*Animation, slide S1-2 · A laptop versus a microwave*
- On "laptop." (1.20 s) one kitchen, drawn flat: a window at the back, a laptop on the table on the left, a microwave on the counter on the right (*illustration*).
- s1 (2.24 s): on "general-purpose." (3.20 s) a grey tag on the laptop, *general-purpose*. Windows open on its screen as named: on "video," (6.00 s) a video, on "document" (7.12 s) a document, on "browser," (8.56 s) a browser. On "once," (9.60 s) all three jostle for the front.
- **The device: seasons through the kitchen window.** On "tomorrow" (10.60 s) the window goes from day to night to day: one day passes. On "new." (12.16 s) a fourth window, *+ new app*, installs on the laptop.
- s2 (13.12 s): on "microwave" (13.28 s) the microwave's display lights, *one program*. Its steps chain under it as said: on "Read" (15.68 s) *read the keypad*; on "heat," (16.96 s) *heat*, and the interior lights lilac; on "count" (17.56 s) the display counts down `0:03` to `0:00`; on "beep." (18.48 s) *beep*. The four steps close into a loop.
- On "whole" (21.36 s) the window runs through the seasons for years, fast: the tree outside leafs, yellows, goes bare and leafs again, many times. The laptop's screen changes every season (apps come and go; once, a newer laptop replaces it); the microwave's loop runs the same four steps every time.
- s3 (22.56 s): on "difference." (23.28 s) the seasons stop. On "anything." (25.76 s) the laptop's tag reads *general-purpose: for anything*; on "married" (28.00 s) a thin gold band closes round the microwave and its loop: *embedded: married to its job*.

**S1.3: The embedded loop**
- Every embedded system runs the same loop. It reads the inputs: a button press, a temperature, a sensor value. It decides: the processor runs its program, with memory for the code and the data. It acts: it drives the outputs, a motor, a light, a display.
- Then it does it again, thousands of times a second, paced by a clock: read, decide, act, repeat.
- A robot is built around exactly this loop.

*Voiceover (recorded, F05, 29.68 s; cues s1 3.52 · s2 8.16 · s3 13.92 · s4 18.64):*
> Every embedded system runs the same basic loop. {s1} Read the inputs: a button press, a temperature, a sensor value. {s2} Decide: the processor runs its program, with memory to hold the code and the data. {s3} Act: drive the outputs, a motor, a light, a display. {s4} Then do it again, thousands of times a second, paced by a clock. Read, decide, act, repeat. A robot is built around exactly this loop.

*Animation, slide S1-3 · The embedded loop*
- On "loop." (2.64 s) the Loop (recurring 1) draws its three boxes, dim. Beside it, its household example: a thermostat on a wall and a radiator under it (*illustration*).
- s1 (3.52 s): on "Read" (3.52 s) the amber box lights, *read the inputs*. Icons drop in as named: on "button" (4.96 s) a button; on "temperature," (5.92 s) the thermostat's reading, `19.0 °C` (*for example*); on "sensor" (6.88 s) a sensor.
- s2 (8.16 s): on "Decide:" (8.16 s) the blue box lights, *decide*. On "processor" (9.56 s) the chip sits in it; on "program," (10.40 s) one line inside it, `if (t < 20.0) heat();` (*for example*). On "memory" (11.36 s) its memory strip divides in two, *code* on "code" (12.24 s) and *data: 19.0* on "data." (12.88 s).
- s3 (13.92 s): on "Act:" (13.92 s) the lilac box lights, *act*; on "motor," (16.24 s), "light," (16.96 s) and "display." (17.80 s) three icons, and the radiator warms (lilac waves rise off it).
- **The device: one lap, then thousands: the loop runs until it glows. `glow`, the video's only one.** s4 (18.64 s): on "Then" (18.64 s) the return arrow draws from *act* to *read*, and a small token makes one slow lap, each box flashing as it passes; the clock under *decide* ticks once. On "thousands" (20.16 s) the token speeds up lap after lap until it blurs into a continuous ring. On "clock." (22.72 s) the ring takes the `glow`, on the ring only, and the clock's tick becomes a fine pulse train. Then the four words set round the ring: *read* on "Read," (23.60 s), *decide* on "decide," (24.28 s), *act* on "act," (25.28 s) and *repeat* on "repeat." (26.00 s), as the glow fades away. On "robot" (27.16 s) a caption: *a robot is built around this loop*.

**S1.4: Inside the box**
- The processor (CPU): usually a microcontroller or a microprocessor, sometimes a digital signal processor. It runs the instructions.
- Memory, to hold the program and its data.
- Input and output ports: some talk to other devices (USB, a radio link), others to people (keys, lights, displays).
- The support crew: a power supply that keeps the voltage steady, and timers driven by a crystal clock, so the system can measure time and wait exactly as long as it needs.

*Voiceover (recorded, F06, 38.72 s; cues s1 3.28 · s2 14.08 · s3 17.84 · s4 28.08):*
> Open the box and you'll find a handful of parts. {s1} The processor, or CPU. Usually it's a microcontroller or a microprocessor, sometimes a digital signal processor. It runs the instructions. {s2} Memory, to hold the program and the data it's working on. {s3} Input and output ports. Some talk to other devices, like USB or a radio link. Others talk to people, through keys, lights and displays. {s4} And the support crew: a power supply to keep the voltage steady, and timers driven by a crystal clock, so the system can measure time and wait exactly as long as it needs to.

*Animation, slide S1-4 · Inside the box*
- On "box" (0.48 s) the washing machine's control board slides out of the machine on its tray and fills the centre; the machine stays behind it as a faint outline. On "parts." (2.48 s) the board's parts sit unlabelled.
- s1 (3.28 s): on "processor," (3.36 s) the central chip (recurring 2) takes the label *CPU*. Its name plate cycles as said: *microcontroller* on "microcontroller" (6.84 s), *microprocessor* on "microprocessor," (8.00 s), *digital signal processor* on "digital" (10.16 s). On "instructions." (12.64 s) a stream of instruction ticks passes through it.
- s2 (14.08 s): on "Memory," (14.08 s) a memory chip beside it lights; it divides into *program* on "program" (15.36 s) and *data* on "data" (16.16 s).
- **The device: wires traced from the board to what they serve.** s3 (17.84 s): on "Input" (17.84 s) the board's edge connectors light. On "devices," (20.72 s) wires draw out from them to the outside world: to a service port on "USB" (21.84 s), and to a small antenna on "radio" (22.80 s). On "people," (24.84 s) wires draw to the front panel: to its buttons on "keys," (25.60 s), its lamps on "lights" (26.36 s) and its display on "displays." (26.84 s), each lighting as its wire arrives.
- s4 (28.08 s): on "crew:" (29.04 s) the last two blocks. On "power" (30.04 s) the mains wire runs into a power-supply block: a wobbly line goes in, and on "steady," (31.60 s) a flat line comes out. On "timers" (32.48 s) a timer block; on "crystal" (33.68 s) a small quartz crystal beside it, with its fine, even wave. On "measure" (35.64 s) the timer counts the crystal's pulses; on "wait" (36.48 s) the drum motor's wire holds; on "needs" (38.00 s) the count reaches its mark and the drum turns once.

**S1.5: Memory and the off switch**
- Two kinds of memory, told apart when the power goes off: volatile memory (RAM) forgets everything; non-volatile memory (ROM, flash) keeps it. That is why the program lives in flash.
- RAM comes in two flavours. Static RAM holds each bit in a little loop of transistors: fast, but bulky. Dynamic RAM holds it as charge on a tiny capacitor that leaks, so it must be refreshed constantly: slower, but cheaper and denser.
- The non-volatile family grew over the decades: memory fixed at the factory (ROM), chips erased with ultraviolet light (EPROM) or with electricity (EEPROM), and flash.

*Voiceover (recorded, F07, 49.92 s; cues s1 5.60 · s2 19.36 · s3 38.08):*
> Memory comes in two kinds, and you can tell them apart the moment the power goes off. {s1} Volatile memory, RAM, forgets everything. Non-volatile memory, like ROM or flash, keeps it. That's why the program lives in flash: switch the machine back on and it's still there. {s2} RAM comes in two flavours. Static RAM holds each bit in a little loop of transistors: fast, but bulky. Dynamic RAM stores each bit as charge on a tiny capacitor that slowly leaks, so it has to be refreshed constantly. It's slower, but cheaper and denser. {s3} The non-volatile family grew up over the decades, from memory fixed at the factory, through chips you could erase with ultraviolet light or with electricity, to the flash in almost every device today.

*Animation, slide S1-5 · Memory and the off switch*
- On "two" (1.12 s) two blocks of bit squares, each with a pattern: blue *flash* and paper-white *RAM*. Beside them stands the microwave from S1-2 (running example), its clock reading `7:42` (*for example*).
- **The device: the microwave's clock after a power cut.** On "power" (4.00 s) the kitchen light goes out and the microwave's display goes dark; on "off." (4.64 s) everything holds, dark.
- s1 (5.60 s): on "Volatile" (5.60 s) the RAM squares go blank, a few at a time, until on "forgets" (7.76 s) the grid is empty: *volatile: forgets*. On "Non-volatile" (9.36 s) the flash pattern is still there, and on "keeps" (12.60 s) it brightens a little: *non-volatile: keeps*. On "program" (14.40 s) the flash grid is labelled *program*. On "switch" (16.24 s) the light comes back on. The microwave's clock blinks `12:00`, because RAM forgot the time, but its keypad works, because the program survived. On "still" (18.00 s) a tag appears: *program: still there*.
- s2 (19.36 s): on "Static" (21.52 s) an SRAM cell, drawn as two inverters in a ring (*simplified*); on "loop" (23.84 s) a bit runs round the ring and holds itself there. On "fast," (25.36 s) it flips in an instant; on "bulky." (26.24 s) its footprint outline shows six transistors. On "Dynamic" (27.48 s) a DRAM cell: one transistor and a capacitor. On "charge" (29.36 s) the capacitor fills; on "leaks," (31.84 s) its level sags; on "refreshed" (33.28 s) a refresh pulse tops it up, again and again, a sawtooth. On "cheaper" (36.16 s) four DRAM cells fit into the SRAM cell's footprint (*illustration*), and on "denser." (36.92 s) they settle.
- s3 (38.08 s): a door frame stands on the right, with height marks pencilled up it like a growing family's (*illustration*). On "decades," (40.24 s) the first mark goes in, *ROM: fixed at the factory*, completed on "factory," (42.32 s). On "ultraviolet" (44.64 s) a mark *EPROM: erased with UV light*, with a small quartz window glowing violet. On "electricity," (46.24 s) *EEPROM: erased electrically*. On "flash" (47.44 s) the top mark, *flash*, dated *today* on "today." (49.20 s).

**S1.6: The software layers**
- Firmware: the low-level software that ships with the hardware and gets it running; on modern devices it can usually be updated.
- Some systems add a real-time operating system, whose whole job is to make every task finish before its deadline.
- On top sits the program for this one machine, written for its exact hardware. Developers write it in an IDE: an editor, a compiler, a debugger to step through it while it runs.

*Voiceover (recorded, F08, 35.92 s; cues s1 2.64 · s2 10.88 · s3 20.16 · s4 25.28):*
> The software side has layers too. {s1} Firmware is the low-level software that ships with the hardware and gets it running. On modern devices it can usually be updated. {s2} Some systems add a real-time operating system: a small operating system whose whole job is to make sure every task finishes before its deadline. {s3} On top sits the program for this one machine, written for its exact hardware. {s4} Developers write it in an integrated development environment: an editor to write the code, a compiler to turn it into machine code, and a debugger to step through it while it runs.

*Animation, slide S1-6 · The software layers*
- On "layers" (1.28 s) a grey *hardware* slab sets at the bottom of a stack on the left.
- **The device: the firmware in shrink-wrap. `shrinkwrap`, the video's only one.** s1 (2.64 s): on "Firmware" (2.64 s) a blue *firmware* layer settles onto the hardware. On "ships" (4.88 s) it is sealed in clear plastic, crinkled and shining, the way it leaves the factory. On "running." (6.84 s) the hardware's power lamp comes on. On "modern" (7.84 s) a cut runs along the wrap and it falls away, and the effect ends. On "updated." (9.96 s) a new firmware layer slides in and replaces the old one, its tag changing from `v1.0` to `v1.1` (*for example*).
- s2 (10.88 s): on "real-time" (12.00 s) a dashed blue layer, *RTOS* (*optional*), settles on the firmware. On "task" (17.60 s) three task bars appear on a small timeline beside it, each with a deadline flag; on "finishes" (18.08 s) the RTOS slots them so each ends before its flag; on "deadline." (19.12 s) three green ticks.
- s3 (20.16 s): on "program" (21.20 s) the top layer sets in bright blue, *the program*, with the washing machine's outline on it on "one" (22.08 s). On "exact" (23.76 s) its underside takes the hardware's outline notch for notch (*illustration*); on "hardware." (24.24 s) it seats.
- s4 (25.28 s): on "environment:" (27.84 s) an IDE window opens on the right. On "editor" (28.96 s) its editor tab shows a line of code; on "compiler" (30.72 s) the compiler tab turns the line into bytes; on "debugger" (33.44 s) the debugger tab opens. On "step" (34.24 s) a step marker moves down the program one line at a time while a variable's value changes beside it; on "runs." (35.28 s) the program layer in the stack pulses once.

---

## S2. Kinds, traits and where they live (~2.5 min) *[pp. 1–3, 6–10]*

**S2.1: Word size grows**
- Embedded systems go back to the 1960s, when a computer helped guide the Apollo spacecraft to the Moon.
- The first microprocessor-based ones, in the 1970s, handled 4 bits at a time; then 8, 16 and 32, where most of the controllers inside robots sit today; and 64 in phones, where a whole system with several cores sits on one chip.
- The word size is how much data the processor handles in one go.

*Voiceover (recorded, F09, 33.44 s; cues s1 13.76 · s2 14.72 · s3 15.96 · s4 20.88):*
> Embedded systems go back to the 1960s, when a computer helped guide the Apollo spacecraft to the Moon. The first ones built on microprocessors, in the 1970s, handled just 4 bits at a time. {s1} Then 8, {s2} then 16, {s3} then 32, which is where most of the controllers inside robots sit today. {s4} And 64 bits in phones, where a whole system, with several processor cores, sits on a single chip. That number, the word size, is how much data the processor handles in one go.

*Animation, slide S2-1 · Word size grows*
- On "1960s," (1.76 s) a year line runs along the bottom with a marker at the 1960s. On "Apollo" (4.68 s) a flat capsule icon leaves a small Earth along a dashed arc, and on "Moon." (6.00 s) reaches the Moon (*illustration*).
- **The device: a window blind whose slats are bits. `venetian-blinds`, the video's only one.** On "1970s," (9.84 s) the marker moves to the 1970s. On "4" (11.92 s) a small window blind drops with 4 slats; on "bits" (12.24 s) each slat shows one bit, `1011` (*for example*).
- The blind lengthens as the words are said: to 8 slats on "8," (14.00 s), 16 on "16," (14.88 s) and 32 on "32," (16.16 s). On "robots" (19.12 s) the 32-slat blind takes a blue tag: *most controllers in robots today*.
- s4 (20.88 s): on "64" (21.12 s) a blind of 64 slats (two columns of 32). On "phones," (22.32 s) a phone outline; on "whole" (23.36 s) one chip inside it; on "several" (24.48 s) four core squares tile onto that chip; on "single" (26.48 s) a tag, *system on a chip*.
- On "number," (28.08 s) the 32-slat blind returns to the centre. On "word" (28.96 s) `venetianBlinds` (horizontal, 32 slats) turns every slat open at once, over about two seconds, until "processor" (31.36 s). Behind the blind is a 32-bit word (*for example*): `0100 0001 1001 1000 0000 0000 0000 0000`. On "one" (32.64 s) all 32 bits light together: *one word, in one go*.

**S2.2: Four kinds**
- By what they need to do, embedded systems are stand-alone (a digital camera), real-time (a flight controller: a late answer is a wrong answer), networked (a home security system) or mobile (a phone on its battery).
- A robot is usually all four at once: it works on its own, reacts in time, often talks to a network, and carries its own power.

*Voiceover (recorded, F10, 36.80 s; cues s1 4.08 · s2 8.48 · s3 17.36 · s4 22.56 · s5 26.72):*
> Embedded systems are also sorted by what they need to do. {s1} Stand-alone systems work by themselves, like a digital camera. {s2} Real-time systems must finish each task within a deadline. For a flight controller, an answer that comes late is a wrong answer. {s3} Networked systems share data over a network, like a home security system. {s4} Mobile systems run on batteries, like the phone in your pocket. {s5} A robot is usually all four at once. It works on its own, it must react in time, it often talks to a network, and it carries its own power.

*Animation, slide S2-2 · Four kinds*
- On "sorted" (1.60 s) four empty measuring cups stand on a kitchen counter, with a rover-shaped baking tin beside them (*illustration*).
- **The device: four measuring cups poured into one tin.** s1 (4.08 s): on "Stand-alone" (4.08 s) cup 1 is labelled *stand-alone*; on "themselves," (5.68 s) an unplugged cable end falls away from it; on "camera." (7.36 s) a camera icon sits in it.
- s2 (8.48 s): on "Real-time" (8.48 s) cup 2, *real-time*; on "deadline." (11.44 s) a deadline line is ruled across it; on "flight" (12.80 s) a flight-controller board icon sits in it. On "late" (14.88 s) an answer token drops in after the line and turns red; on "wrong" (15.76 s) a red ✗.
- s3 (17.36 s): on "Networked" (17.36 s) cup 3; on "network," (19.60 s) signal arcs rise from it; on "home" (20.72 s) a house with a camera on its wall. s4 (22.56 s): on "Mobile" (22.56 s) cup 4; on "batteries," (24.00 s) a battery; on "phone" (25.04 s) a phone.
- s5 (26.72 s): on "four" (28.56 s) the tin slides to the centre. Each cup pours into it as its trait is said: cup 1 on "works" (30.00 s), cup 2 on "react" (31.60 s), cup 3 on "talks" (33.44 s), cup 4 on "carries" (35.36 s). On "power." (36.16 s) the tin's contents set into a rover carrying four small marks (no cable, a stopwatch, an antenna, a battery): *a robot: all four at once*.

**S2.3: Four traits that matter in a robot**
- Real time: a pacemaker fires each beat on schedule, not roughly on schedule.
- Power: years on one small battery, so every bit of current counts. Size and weight: whatever goes on a drone, it has to lift. Reliability: a pump that delivers medicine can't crash.
- Add being specialised, working as part of a larger system, and coping with heat, cold and wind: the designer's checklist.

*Voiceover (recorded, F11, 36.08 s; cues s1 4.56 · s2 10.96 · s3 18.00 · s4 22.48 · s5 26.96):*
> Four traits matter most when the embedded system is inside a robot. {s1} Real time: a pacemaker has to fire each beat on schedule, not roughly on schedule. {s2} Power: it also has to last for years on one small battery, so every bit of current counts. {s3} Size and weight: whatever you put on a drone, it has to lift. {s4} Reliability: a pump that delivers medicine can't crash. {s5} Add a few more, being specialised, working as part of a larger system, and coping with heat, cold and wind, and you have the designer's checklist.

*Animation, slide S2-3 · Four traits that matter in a robot*
- On "Four" (0.00 s) four empty gauge faces hang in a 2 × 2 on a kitchen wall (*illustration*); on "robot." (3.44 s) the rover from S2-2 parks under them.
- **The device: four household gauges, each reading one trait.** s1 (4.56 s): on "Real" (4.56 s) gauge 1 becomes a kitchen timer's face, *real time*; on "pacemaker" (6.04 s) a pacemaker icon under it. On "beat" (7.60 s) pulses fall exactly on the timer's tick marks. On "roughly" (9.28 s) a faint red copy lands jittered off the marks, and on "schedule." (9.84 s) it is struck through.
- s2 (10.96 s): on "Power:" (10.96 s) gauge 2 becomes an electricity meter with a counter wheel. On "years" (13.20 s) a small battery beside it drains slowly as a year counter steps 1, 2, 3 …. On "current" (16.24 s) the meter's last digit ticks with each small drop of current, and on "counts." (16.64 s) a tag: *every bit of current counts*.
- s3 (18.00 s): on "Size" (18.00 s) gauge 3 becomes a kitchen scale; on "drone," (20.16 s) a drone's parts drop onto it one by one and the needle climbs; on "lift." (21.68 s) a green mark on the dial, *what it can lift*, with the needle stopping under it. s4 (22.48 s): on "Reliability:" (22.48 s) gauge 4 becomes a drip counter; on "medicine" (25.28 s) an infusion pump icon sends steady drops through it. On "crash." (25.84 s) a red ghost copy of the pump freezes and its drops stop, marked ✗ *not allowed*, while the real drops keep falling in time.
- s5 (26.96 s): on "Add" (26.96 s) the four gauges shrink into the first four lines of a checklist card. Three more lines write in: *specialised* on "specialised," (28.80 s), *part of a larger system* on "system," (31.04 s), *heat, cold, wind* on "heat," (32.32 s). On "checklist." (35.44 s) the card takes its title, *the designer's checklist*.

**S2.4: Everywhere, and where next**
- Embedded systems are everywhere: at home, at work, in sports watches and hospitals, in cars, cash machines and security cameras.
- Three trends push further. The internet of things connects them: billions of sensors produce big data, and better algorithms and faster chips turn it into decisions on the device itself. Cyber-physical systems tie computing to the physical world (remote surgery, space exploration). Context-aware systems sense their surroundings and adapt (a smart speaker that knows who's talking).
- The biggest step is a simple one: put the loop inside a body that moves, and you have a robot.

*Voiceover (recorded, F12, 44.56 s; cues s1 9.68 · s2 38.00):*
> Embedded systems are everywhere: at home, at work, in sports watches and hospitals, in cars, cash machines and security cameras. {s1} Three trends are pushing them further. The internet of things connects them, so billions of sensors produce big data, and better algorithms and faster chips turn that data into decisions on the device itself. Cyber-physical systems tie computing tightly to the physical world, as in remote surgery or space exploration. And context-aware systems sense their surroundings and adapt, like a smart speaker that knows who's talking. {s2} But the biggest step is a simple one. Put the loop inside a body that moves, and you have a robot.

*Animation, slide S2-4 · Everywhere, and where next*
- **The device: one street of chips, scaled out to billions. `scale`, the video's only one.** On "everywhere:" (1.44 s) a street of flat buildings and objects sets in (*illustration*). A small blue chip dot lights in each as it is named: a house on "home," (2.64 s), an office on "work," (3.44 s), a watch on "sports" (4.32 s), a hospital on "hospitals," (5.24 s), a car on "cars," (6.56 s), a cash machine on "cash" (6.96 s), a wall camera on "security" (8.20 s).
- s1 (9.68 s): on "Three" (9.68 s) three empty trend slots open along the top. On "internet" (12.40 s) the first fills, *Internet of Things*; on "connects" (13.52 s) the chip dots join with thin lines. On "billions" (14.72 s) `scale` pulls the street out, over about two seconds, until it is one speck among a field of thousands of identical streets. On "big" (16.32 s) the specks send thin streams up into a pile, *big data*. The pile passes through two gates, *better algorithms* on "algorithms" (18.08 s) and *faster chips* on "chips" (19.44 s). On "decisions" (21.16 s) the view comes back in (plain motion) to one house, and a decision token drops straight onto its thermostat chip, not into the pile: *decided on the device itself*, on "device" (21.92 s).
- On "Cyber-physical" (23.60 s) the second slot fills: a chip and a mechanical hand joined by a short, tight double line. On "surgery" (28.80 s) a surgical-instrument icon joins it, and on "space" (29.60 s) a probe icon. On "context-aware" (31.52 s) the third slot: a smart speaker on a kitchen shelf. On "surroundings" (33.52 s) its ring of microphones lights. On "who's" (36.76 s) two differently shaped voice waves reach it, and its ring lights a different colour for each (no figures).
- s2 (38.00 s): on "simple" (39.44 s) everything clears. On "loop" (40.88 s) the Loop (recurring 1) slides in; on "body" (41.84 s) the two-link arm (recurring 3) attaches to its *act* box; on "moves," (42.40 s) the arm swings; on "robot." (43.76 s) a green caption: *the loop, in a body that moves: a robot*.

---

## S3. What a robot is (~2.8 min) *[pp. 11–13]*

**S3.1: Where the word comes from**
- "Robot" is about a century old. It comes from *R.U.R.*, a 1921 play by the Czech writer Karel Čapek, about factory-made workers who rebel.
- The Czech *robota* means forced labour; it was Čapek's brother Josef who suggested the word.
- Today it means something more precise: a machine that senses its surroundings, decides what to do, and moves to do it.

*Voiceover (recorded, F13, 27.36 s; cues s1 12.64 · s2 19.68):*
> The word robot is about a century old. It comes from a 1921 play by the Czech writer Karel Chapek, called R-U-R, about factory-made workers who eventually rebel. {s1} The word came from the Czech robota, meaning forced labour, and it was Chapek's brother Josef who suggested it. {s2} Today the word means something more precise: a machine that senses its surroundings, decides what to do, and moves to do it.

*Animation, slide S3-1 · Where the word comes from*
- On "word" (0.28 s) the word *robot* stands alone at the centre. On "century" (1.76 s) it shrinks to the head of a playbill whose title, *R.U.R.*, sets in large type.
- **The device: a playbill aged onto old paper. `paper`, the video's only one.** On "1921" (3.68 s) the date sets in; on "play" (4.16 s) `paper` ages the playbill over about a second (fibres, foxing, soft folds) and holds. On "Karel" (6.16 s) a credit line, *by Karel Čapek*. On "factory-made" (9.60 s) a row of identical grey blocks is stamped out in a line under the title (*illustration*, no figures). On "rebel." (11.44 s) the whole row turns to face the other way, and the paper effect fades out by s1.
- s1 (12.64 s): on "robota," (14.00 s) the word *robota* lifts off the playbill; on "meaning" (14.88 s) its gloss sets under it, *forced labour* (Czech). On "brother" (17.44 s) a small credit: *suggested by his brother, Josef*.
- s2 (19.68 s): on "Today" (19.68 s) the playbill slides away to the left. On "precise:" (21.28 s) the word *robot* again, now in a clean blue box. Three words set under it: amber *senses* on "senses" (23.20 s), blue *decides* on "decides" (24.76 s), lilac *moves* on "moves" (26.24 s).

**S3.2: A century of milestones**
- 1942: Isaac Asimov's Three Laws of Robotics. Unimate, the first industrial robot: patented in the 1950s, at work on a General Motors line in 1961, lifting hot metal out of die-casting machines.
- From 1966, Shakey (Stanford Research Institute), the first mobile robot that could reason about its own actions. 1985: a robot arm helps guide a needle in brain surgery.
- 2000: Honda's walking humanoid ASIMO. 2002: the Roomba vacuum. 2005: BigDog, a four-legged robot that kept its balance on rough ground. 2012: the Curiosity rover lands on Mars.

*Voiceover (recorded, F14, 51.60 s; cues s1 2.96 · s2 20.32 · s3 34.40 · s4 41.44):*
> From there, the milestones come quickly. {s1} In 1942 the writer Isaac Asimov set out his Three Laws of Robotics. The first industrial robot, Unimate, was patented in the 1950s and went to work on a General Motors line in 1961, lifting hot metal out of die-casting machines. {s2} From 1966, Shakey, at the Stanford Research Institute, was the first mobile robot that could reason about its own actions. In 1985 a robot arm helped guide a needle during brain surgery. {s3} Honda's walking humanoid, ASIMO, arrived in 2000, and the Roomba vacuum in 2002. {s4} BigDog, a four-legged robot that kept its balance on rough ground, came in 2005. And in 2012 the Curiosity rover landed on Mars.

*Animation, slide S3-2 · A century of milestones*
- **The device: a hallway of framed pictures, walked past.** On "there," (0.24 s) a long hallway wall, much wider than the screen, hung with frames in a row. The first is S3-1's playbill (callback), *1921*. On "milestones" (0.88 s) the camera begins to walk right along the wall.
- s1 (2.96 s): on "1942" (3.12 s) the camera reaches frame *1942*: three numbered lines, *Three Laws*. On "Asimov" (5.36 s) a caption, *Isaac Asimov*. On "industrial" (9.12 s) it reaches frame *1961*: a flat arm icon, *first industrial robot*. On "1950s" (12.04 s) a small slip is pinned to the frame's corner, *patented in the 1950s*; on "1961," (15.48 s) *at work on a car line, 1961*. On "lifting" (17.04 s) the arm lifts a hot casting out of a die-casting block, with heat lines rising off it.
- s2 (20.32 s): on "1966," (20.56 s) frame *1966*: a wheeled box with a camera mast, *first mobile robot that reasons about its actions*. On "reason" (26.88 s) a small plan appears in a balloon above it: box, push, goal (*illustration*). On "1985" (29.24 s) frame *1985*: on "needle" (32.16 s) an arm guides a needle along a dashed line to a target dot inside a circle, *robot-guided needle, brain surgery* (*schematic*).
- s3 (34.40 s): on "walking" (35.08 s) frame *2000*: a walking humanoid icon takes two steps, *a walking humanoid*. On "Roomba" (38.80 s) frame *2002*: a round vacuum crosses the frame, *a robot vacuum*.
- s4 (41.44 s): on "BigDog," (41.44 s) frame *2005*: a four-legged robot icon on bumpy ground. On "balance" (44.20 s) it is nudged, wobbles and rights itself, *a four-legged robot keeps its balance*. On "2012" (47.88 s) the last frame; on "rover" (49.76 s) a rover icon touches down, and on "Mars." (50.84 s) the frame's ground turns ochre, *a rover lands on Mars*. The walk stops.

**S3.3: The Three Laws, and why they stay fiction**
- Asimov's laws: (1) a robot may not injure a human being or, through inaction, allow a human being to come to harm; (2) it must obey orders given by human beings, unless they conflict with the first law; (3) it must protect its own existence, unless that conflicts with the first two.
- But they are fiction, and nobody knows how to build them in: no sensor measures harm.
- A real robot knows only what its sensors tell it and what its program decides, which is why sensing and control matter so much.

*Voiceover (recorded, F15, 38.96 s; cues s1 4.64 · s2 12.24 · s3 18.40 · s4 24.48):*
> Asimov's laws are the most famous rules ever written for robots. {s1} One: a robot may not injure a human being or, through inaction, allow a human being to come to harm. {s2} Two: it must obey orders given by human beings, unless they conflict with the first law. {s3} Three: it must protect its own existence, unless that conflicts with the first two. {s4} But they're fiction, and nobody knows how to build them in. No sensor measures harm. A real robot only knows what its sensors tell it and what its program decides, which is exactly why sensing and control matter so much.

*Animation, slide S3-3 · The Three Laws, and why they stay fiction*
- **The device: the safety page of an owner's manual, with no wire to the chip.** On "laws" (0.64 s) an appliance owner's manual (*illustration*) lies open on a kitchen counter at a page headed *Safety*. On "robots." (3.64 s) a small home robot stands beside it, its chip (recurring 2) showing on its chest panel.
- s1 (4.64 s): on "One:" (4.64 s) rule ① writes onto the page beside a warning triangle, finishing on "harm." (11.20 s). s2 (12.24 s): on "Two:" (12.24 s) rule ② writes in under it; on "unless" (15.96 s) a small arrow runs from ② up to ①, *gives way to 1*. s3 (18.40 s): on "Three:" (18.40 s) rule ③; on "unless" (21.64 s) arrows run from ③ up to ① and ②.
- s4 (24.48 s): on "fiction," (25.12 s) the page fades to a pale grey, *fiction*. On "build" (26.92 s) a dashed wire leaves the page and searches the robot chip's pins; on "in." (27.32 s) it finds no pin to join and droops.
- **`thermal-vision`, the video's only one.** On "sensor" (28.40 s) the screen cuts to what the robot's camera sees: the kitchen in `thermalVision`. The kettle burns white, the hob orange, the counter cold blue, with readouts *98 °C*, *180 °C*, *21 °C* (*for example*). On "harm." (29.28 s) one more readout line sets under them: *harm: —*, with no value. The thermal view holds until "decides," (34.20 s), shrinking on "sensors" (32.12 s) into an amber sensor box beside the chip, and on "program" (33.84 s) the chip lights; then the effect fades. Two chips remain, amber *sensing* on "sensing" (36.40 s) and blue *control* on "control" (37.32 s).

**S3.4: A robot: the loop with a body**
- The Robot Institute of America's definition (1979): a reprogrammable, multi-functional manipulator, designed to move material, parts, tools or specialised devices through variable programmed motions, for a variety of tasks.
- Stripped down, a robot has four parts: sensors, a controller, actuators and a power supply. Sensors feed the controller, the controller drives the actuators, and power runs all three.
- It is the same read, decide, act loop, with a body: the outputs move the machine itself, which changes what the sensors see next. Today we expect more: a robot that learns and reacts, even in places it was never programmed for.

*Voiceover (recorded, F16, 50.56 s; cues s1 17.44 · s2 31.28 · s3 43.52):*
> In 1979 the Robot Institute of America wrote a formal definition: a reprogrammable, multi-functional manipulator, designed to move material, parts, tools or specialised devices through variable programmed motions, for a variety of tasks. {s1} Strip that down and a robot has four parts: sensors, a controller, actuators and a power supply. Sensors feed the controller, the controller drives the actuators, and power runs all three. {s2} It's the same read, decide, act loop as any embedded system. The difference is the body. Here the outputs move the machine itself, and that changes what the sensors see next. {s3} And today we expect more: a robot that learns and reacts, even in places it was never programmed for.

*Animation, slide S3-4 · A robot: the loop with a body*
- On "1979" (0.24 s) a quote card, *Robot Institute of America, 1979*. The definition writes in phrase by phrase with the voice, from "reprogrammable," (5.72 s) to "tasks." (16.16 s), with *reprogrammable*, *multi-functional* (on "multi-functional" (6.88 s)) and *manipulator* (on "manipulator," (7.68 s)) underlined.
- s1 (17.44 s): on "Strip" (17.44 s) the quote card folds down to one line at the top. On "four" (19.44 s) the Loop (recurring 1) builds with a robot's labels: amber *sensors* on "sensors," (20.68 s), blue *controller* on "controller," (21.60 s), lilac *actuators* on "actuators" (22.60 s), and a grey *power supply* bar under all three on "power" (23.68 s). The arrows light as said: *sensors → controller* on "feed" (25.68 s), *controller → actuators* on "drives" (27.68 s), and on "runs" (29.84 s) the power bar sends three lines up into all three boxes.
- **The device: the loop given wheels, so that moving changes what it senses.** s2 (31.28 s): on "same" (31.68 s) the return arrow closes the ring. On "body." (36.72 s) the Loop drops into a round robot vacuum on a living-room floor seen from above (*illustration*): its amber sensor cone at the front, its blue board inside, its lilac wheels. On "outputs" (38.40 s) the wheels turn; on "move" (38.96 s) the vacuum drives across the room. On "changes" (41.04 s) its sensor cone sweeps over a chair leg it could not see before; on "next." (42.68 s) the cone's readout changes from *clear* to *obstacle*, and the return arrow pulses once.
- s3 (43.52 s): on "more:" (44.96 s) a dashed, unmapped room appears beyond the door. On "learns" (46.56 s) the vacuum goes in and its map grows into the new room, line by line; on "reacts," (47.20 s) it turns away from a new obstacle; on "never" (49.20 s) a small tag, *not in its program*.

---

## S4. The words for a robot body (~2.4 min) *[pp. 13–16]*

**S4.1: Links and joints**
- A simple arm: the rigid pieces are links; the connections between them are joints. A joint lets one link move relative to the one before it.
- Two basic kinds: a revolute joint rotates (like an elbow); a prismatic joint slides (like a drawer, or a telescope).

*Voiceover (recorded, F17, 22.64 s; cues s1 4.24 · s2 6.88 · s3 13.44 · s4 18.64):*
> Now the words for a robot's body. Take a simple arm. {s1} The rigid pieces are called links. {s2} The connections between them are joints. A joint lets one link move relative to the one before it. {s3} There are two basic kinds. A revolute joint rotates, like your elbow. {s4} A prismatic joint slides, like a drawer, or a telescope.

*Animation, slide S4-1 · Links and joints*
- **The device: a desk lamp read as an arm.** On "body." (1.76 s) an anglepoise desk lamp stands on a desk (*illustration*); on "arm." (3.28 s) its outline turns lilac.
- s1 (4.24 s): on "links." (5.92 s) the lamp's two rigid arms glow, labelled *link*, and its outline morphs (`interpolatePath`) into the two-link arm (recurring 3).
- s2 (6.88 s): on "joints." (8.56 s) the arm's two hinges take teal rings, *joint*. On "relative" (11.44 s) link 2 swings about its joint while link 1 holds still; on "before" (12.40 s) link 1 swings, carrying link 2 with it.
- s3 (13.44 s): on "revolute" (15.60 s) an inset at the top right: a hinge with a curved arrow, *revolute: rotates*, which turns on "rotates," (16.56 s).
- s4 (18.64 s): on "prismatic" (18.80 s) a second inset below it: a kitchen drawer on its runners with a straight arrow, *prismatic: slides*. On "slides," (19.92 s) the drawer slides out; on "telescope." (21.76 s) a telescoping curtain rod beside it extends.

**S4.2: End-effector and workspace**
- The tool at the end of the arm is the end-effector: a gripper, a welding torch, a paint nozzle, whatever does the actual work.
- Swing the joints through all their positions and the end-effector sweeps out a region: the workspace, every place the robot can reach. Outside it, the robot cannot touch anything.

*Voiceover (recorded, F18, 23.36 s; cues s1 2.56 · s2 10.40 · s3 12.68):*
> Now look at the very end of the arm. {s1} The tool there is the end-effector: a gripper, a welding torch, a paint nozzle, whatever does the actual work. {s2} Swing the joints through all their positions, {s3} and the end-effector sweeps out a region. That region is the workspace: every place the robot can reach. Anything outside it, the robot simply cannot touch.

*Animation, slide S4-2 · End-effector and workspace*
- On "end" (1.12 s) the camera pushes in to the arm's tip.
- s1 (2.56 s): on "end-effector:" (3.92 s) the tip glows, *end-effector*. Tools click on and off it like a hand mixer's attachments: a gripper on "gripper," (5.20 s), a welding torch on "welding" (6.00 s), a paint nozzle on "paint" (7.12 s); on "work." (9.44 s) the nozzle stays.
- **The device: the arm paints its own workspace.** s2 (10.40 s): on "Swing" (10.40 s) the camera pulls back and the joints begin to swing. s3 (12.68 s): on "sweeps" (13.76 s) the nozzle sprays as it sweeps, painting the reachable region teal: an annulus sector, from |L1 − L2| to L1 + L2, above the floor (*illustration*). On "workspace:" (16.56 s) the label *workspace*; on "every" (17.68 s) the paint is complete: *every place it can reach*.
- On "Anything" (19.92 s) a cup sits just outside the painted edge. On "cannot" (22.44 s) the arm stretches to its full reach and stops a hand's width short; on "touch." (22.72 s) the cup stays where it is.

**S4.3: Position, orientation, pose, degrees of freedom**
- Position: three numbers, x, y and z, measured along three axes. Orientation: three more, the angles it's turned about each axis. Together they are its pose.
- Degrees of freedom: the number of independent ways something can move. A point floating in space has three (slide along x, y, z). A solid object has six: three slides and three turns.

*Voiceover (recorded, F19, 35.28 s; cues s1 8.56 · s2 16.24 · s3 20.32):*
> To say where something is, you need its position: three numbers, x, y and z, measured along three axes. {s1} To say which way it's facing, you need its orientation: three more numbers, the angles it's turned about each axis. {s2} Position and orientation together are called its pose. {s3} And the number of independent ways something can move is its degrees of freedom. A point floating in space has three: it can slide along x, y and z. A solid object has six: three slides, and three turns.

*Animation, slide S4-3 · Position, orientation, pose, degrees of freedom*
- **The device: the tiled corner of a kitchen as three axes.** On "where" (0.48 s) a kitchen corner where two tiled walls meet a tiled floor (*illustration*), with a mug floating above the floor. On "position:" (2.40 s) the three edges where the walls and floor meet are drawn over in teal: axes x, y, z.
- On "three" (3.48 s) dashed drop lines run from the mug to the floor and to both walls. The tiles are counted along each axis: 4 on "x," (4.64 s), 3 on "y" (5.04 s), 2 on "z," (5.60 s) (*for example*). On "measured" (6.32 s) a readout: *position: (4, 3, 2)*.
- s1 (8.56 s): on "facing," (9.52 s) the mug's handle is marked. On "orientation:" (10.80 s) three curved arrows circle three axes through the mug; on "angles" (13.52 s) the mug turns about each in turn, and a readout appears: *orientation: three angles α, β, γ*.
- s2 (16.24 s): on "Position" (16.24 s) the two readouts slide together under a brace; on "pose." (19.28 s) *pose*.
- s3 (20.32 s): on "degrees" (23.76 s) a tally opens, *degrees of freedom*. On "point" (25.36 s) a soap bubble drifts in, a point: it slides along x on "x," (28.96 s), y on "y" (29.52 s) and z on "z." (30.08 s), and the tally reads 3. On "solid" (31.12 s) the mug: three slides on "slides," (33.28 s) and three turns on "turns." (34.48 s); the tally reads 6.

**S4.4: Why arms have six joints**
- A robot's degrees of freedom usually equal its number of joints.
- A two-joint arm moving in a flat plane has two degrees of freedom: it can put its hand on a point, but can't also choose which way the hand points.
- A full pose takes six numbers, so with six joints the hand can reach a point and face any direction there, anywhere inside its workspace.

*Voiceover (recorded, F20, 27.92 s; cues s1 4.24 · s2 15.52):*
> A robot's degrees of freedom usually equal its number of joints. {s1} This arm has two joints, moving in a flat plane, so it has two degrees of freedom. It can put its hand on a point, but then it can't also choose which way the hand points. {s2} That's why so many industrial arms have six joints. A full pose takes six numbers, so with six joints the hand can reach a point and face any direction there, anywhere inside its workspace.

*Animation, slide S4-4 · Why arms have six joints*
- On "joints." (3.20 s) a caption: *degrees of freedom: usually the number of joints*.
- **The device: a plug that reaches the socket but can't face it.** s1 (4.24 s): on "arm" (4.56 s) the two-link arm lies flat on a plane, holding a plug (*illustration*). On "plane," (6.88 s) the plane's grid shades under it; on "two" (8.24 s) a tally reads 2. On "point," (11.12 s) the arm brings the plug to a wall socket within its reach. On "can't" (12.24 s) the plug faces sideways; the arm tries its other elbow pose (dashed) and the plug faces another wrong way. On "points." (14.40 s) a red ✗: *can't choose which way it faces*.
- s2 (15.52 s): on "six" (17.60 s) a six-joint arm silhouette replaces it, its joints numbered 1 to 6 and lighting one by one up to "joints." (17.92 s). On "six" (20.12 s) six slots fill under it: *x, y, z, α, β, γ*. On "reach" (23.36 s) its plug reaches the socket; on "face" (24.40 s) the three wrist joints turn the plug to face the socket, and it slides in, green. On "workspace." (27.04 s) a faint teal workspace shades in behind the arm.

**S4.5: Kinematics, dynamics, and three more words**
- Kinematics: motion without forces, meaning where the joints are, where the hand goes, and how fast.
- Dynamics adds forces and torques: how hard each motor must push to make that motion happen, against gravity and the arm's own weight.
- Actuator: whatever makes a part move (electric, hydraulic or pneumatic). Sensor: turns a physical quantity into an electrical signal. Co-robot (collaborative robot): one designed to work right next to people.

*Voiceover (recorded, F21, 36.56 s; cues s1 2.96 · s2 9.84 · s3 18.96):*
> Two words describe how a robot moves. {s1} Kinematics is motion without forces: where the joints are, where the hand goes, and how fast. {s2} Dynamics adds the forces and torques: how hard each motor has to push to make that motion happen, against gravity and the arm's own weight. {s3} And three more words to finish. An actuator is whatever makes a part move: electric, hydraulic or pneumatic. A sensor turns a physical quantity into an electrical signal. And a co-robot, or collaborative robot, is one designed to work right next to people.

*Animation, slide S4-5 · Kinematics, dynamics, and three more words*
- On "moves." (2.00 s) the two-link arm stands at the centre.
- **The device: the same motion, first as wire, then with weight.** s1 (2.96 s): on "Kinematics" (2.96 s) the arm turns to thin teal wire, weightless. On "motion" (4.16 s) it moves from one pose to another; on "joints" (6.40 s) its joint-angle readouts change; on "hand" (7.52 s) the hand leaves a dotted path; on "fast." (8.88 s) the dots spread apart where it moves fast, with speed arrows.
- s2 (9.84 s): on "Dynamics" (9.84 s) the arm fills back in, solid lilac, with mass. On "forces" (11.20 s) a full shopping bag hangs from its hand. On "motor" (13.44 s) a torque bar stands at each joint; on "push" (14.16 s) the same motion replays and the bars rise. On "gravity" (16.48 s) grey arrows point down from the bag and from each link's middle; on "weight." (18.16 s) the shoulder's bar stands highest.
- s3 (18.96 s): on "three" (19.12 s) three word cards set along the bottom. On "actuator" (21.36 s) card 1, *actuator*: a motor spins on "electric," (24.32 s), a piston is pushed by oil on "hydraulic" (25.04 s), and by air on "pneumatic." (25.87 s). On "sensor" (27.12 s) card 2, *sensor*: a thermometer's level rises on "physical" (28.16 s), and a voltage trace follows it on "electrical" (29.68 s). On "co-robot," (31.36 s) card 3, *co-robot*: an arm at a kitchen counter with its reach shaded; on "next" (35.60 s) a grey dashed zone, *a person's reach* (no figure), overlaps it, and the arm's speed gauge drops to *slow*.

---

## S5. Robots at work (~0.8 min) *[pp. 16–17]*

**S5.1: Where robots work**
- Industrial robots came first: articulated arms in factories weld, paint, assemble and pick and place in carefully controlled surroundings; in warehouses, mobile robots carry the goods, more of them every year.
- Service robots help people more directly: at home (cleaning floors, helping older people live independently), in hospitals (surgical robots, prosthetic limbs), in the military (defusing bombs, flying drones).
- Others entertain (robot pets), explore (rovers on Mars) or teach (kits that let students watch their code move something).

*Voiceover (recorded, F22, 48.96 s; cues s1 2.56 · s2 21.68 · s3 36.96):*
> So where do robots work? {s1} Industrial robots came first. In factories, articulated arms weld, paint, assemble, and pick and place, over and over, in carefully controlled surroundings. In warehouses, mobile robots carry the goods, and there are more of them every year as online shopping grows. {s2} Service robots help people more directly: at home, cleaning floors or helping older people live independently; in hospitals, as surgical robots and prosthetic limbs; and in the military, defusing bombs and flying drones. {s3} Others entertain, like robot pets. Others explore, like the rovers on Mars. And some teach: kits that let students watch their code move something in the real world.

*Animation, slide S5-1 · Where robots work*
- **The device: a wall switch plate, one switch per place robots work.** On "robots" (1.12 s) a long wall plate of eight switches, all off; above it, a dark strip of eight small scenes (*illustration*).
- s1 (2.56 s): on "Industrial" (2.56 s) a bracket over the first two switches, *industrial*. On "factories," (5.12 s) switch 1 flips and a factory scene lights: an articulated arm. It welds (a spark) on "weld," (7.20 s), paints on "paint," (8.00 s), fits a part on "assemble," (8.68 s) and picks and places on "pick" (9.44 s). On "controlled" (12.64 s) a fence and an even light frame it. On "warehouses," (14.56 s) switch 2: a warehouse aisle; on "carry" (16.56 s) a mobile robot carries a crate under the shelves; on "more" (18.16 s) more robots join, one by one.
- s2 (21.68 s): on "Service" (21.68 s) a bracket over the next six switches, *service*. On "home," (24.72 s) switch 3: a living room, a floor cleaner crossing it; on "older" (26.72 s) a helper robot carrying a tray. On "hospitals," (29.04 s) switch 4: a surgical arm over a table; on "prosthetic" (31.20 s) a prosthetic hand. On "military," (33.20 s) switch 5: a tracked robot reaching for a box, *bomb disposal*; on "drones." (35.84 s) a drone.
- s3 (36.96 s): on "entertain," (37.44 s) switch 6: a robot pet wags its tail. On "explore," (40.32 s) switch 7: a rover on Mars. On "teach:" (43.84 s) switch 8: a kit robot beside a code card; on "code" (46.56 s) a line of the code lights, and on "move" (47.04 s) the kit's wheel turns. On "world." (48.32 s) all eight scenes are lit.

---

## S6. Outro (~0.6 min)

**S6.1: Recap**
- An embedded system is a small computer married to one job: read, decide, act, on time, for as long as the machine runs.
- A robot is that loop with a body: sensors in, a controller deciding, actuators moving.
- A robot's body is described with a short list of words: links and joints, the end-effector and its workspace, its pose, and its degrees of freedom.

*Voiceover (recorded, F23, 28.80 s; cues s1 1.48 · s2 11.76 · s3 18.72):*
> So, in short. {s1} An embedded system is a small computer married to one job: read, decide, act, on time, for as long as the machine runs. {s2} A robot is that loop with a body: sensors in, a controller deciding, actuators moving. {s3} And a robot's body is described with a short list of words: links and joints, the end-effector and its workspace, its pose, and its degrees of freedom.

*Animation, slide S6-1 · Recap*
- On "short." (0.80 s) the washing machine's programme dial from S0-2 returns (callback), its three stops empty.
- s1 (1.48 s): on "An" (1.48 s) the dial sits at stop 1 and the chip (recurring 2) appears beside it. On "married" (4.36 s) the gold band from S1-2 closes round it (callback). The Loop's three boxes light in turn on "read," (6.08 s), "decide," (6.88 s) and "act," (7.88 s); on "time," (8.72 s) its clock ticks; on "runs." (10.72 s) the Loop keeps turning quietly.
- s2 (11.76 s): on "robot" (11.92 s) the dial clicks to stop 2; on "body:" (13.68 s) the two-link arm attaches to the Loop. Its boxes light as named: amber on "sensors" (14.40 s), blue on "controller" (15.52 s), lilac on "actuators" (17.12 s), and the arm moves.
- **The device: gift tags tied on.** s3 (18.72 s): on "body" (19.56 s) the dial clicks to stop 3: the two-link arm stands bare. Small paper tags on strings tie onto it as the words are said: on its links on "links" (22.48 s), its joints on "joints," (23.12 s), its tip on "end-effector" (24.08 s), the edge of a faint workspace on "workspace," (25.12 s), its hand on "pose," (26.40 s), and its base on "degrees" (27.68 s), where the tag reads *2*.

**S6.2: Title card**
- The title, *Sense, Decide, Act*, and the loop it names, run once more.

*Voiceover (recorded, F24, 4.72 s; cues s1 2.96):*
> Sense. Decide. Act. {s1} And then do it all again.

*Animation, slide S6-2 · Title card*
- **The device: the title written into the Loop.** On "Sense." (0.00 s) the Loop's amber box lights with the word *Sense*; on "Decide." (1.04 s) the blue box, *Decide*; on "Act." (2.08 s) the lilac box, *Act*. Together they read as the title.
- s1 (2.96 s): on "again." (4.20 s) a token sets off from *Act* back towards *Sense* on one more lap, and the frame holds.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/chip-to-grip/OUTLINE.md`, §§ 1–2) and the source pages. These are the ones that bear on what is shown or said:
1. **Since the 1960s, not "introduced in 1970".** The source dates embedded systems to 1970 on p. 1 and says the field has developed "since 1960" on p. 2. The usual first example is the Apollo Guidance Computer of the 1960s. The voice (F09) and the screen (S2-1) say the 1960s and Apollo.
2. **Firmware can be updated.** The source calls firmware not reprogrammable (p. 5). The voice (F08) and the screen (S1-6) treat it as the low-level software that ships with the hardware and can usually be updated.
3. **SRAM and DRAM.** The source says SRAM stores a bit as voltage and DRAM as charge (p. 4). The video says SRAM holds a bit in a latch, a little loop of transistors, and DRAM holds it as charge on a capacitor that leaks and must be refreshed. The source's conclusion (DRAM is slower and cheaper) stands (F07, S1-5).
4. **Word size is a rough timeline, not a taxonomy.** The source's four "generations" (p. 2) mix processor examples, including a desktop Pentium. The video keeps only the word sizes, 4, 8, 16, 32 and 64 bits, and drops the generation labels (F09, S2-1).
5. **RTOS gets one sentence.** The source names it as a component but never explains it. The video says it is a small operating system that makes every task finish before its deadline (F08, S1-6).
6. **Unimate.** The source gives 1950 (preface), 1954 ("designed and patented") with a company started in 1958 (p. 11), and 1956 on its timeline. In fact the patent was filed in 1954 and granted in 1961, Unimation was founded in 1956, and the first Unimate went to work at General Motors in 1961. Voice and screen: *patented in the 1950s, at work on a car line by 1961* (F14, S3-2).
7. **Josef Čapek** suggested the word "robot" to his brother Karel. The play premiered in 1921 (F13, S3-1).
8. **Dropped from the timeline,** as the old outline advised and the voice does: Robonaut 2 (the source's 2014 should be 2011), the 2017 citizenship of a humanoid, the "nanorobots at Penn, 2019", Global Hawk, i-SOBOT, Leonardo's knight and Canadarm2. Kept, all correct: Asimov's laws (1942), Unimate (1961), Shakey at the Stanford Research Institute (from 1966), the robot-guided brain biopsy (1985), ASIMO (2000), Roomba (2002), BigDog (2005), and Curiosity (2012, from the source's applications list).
9. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data. They are: the service panels and job tags (S0-1); the programme dial (S0-2, S6-1); the kettle and its C lines and bits (S1-1); the kitchen, the windows and the seasons (S1-2); the thermostat, its `19.0 °C` and its rule (S1-3); the washing machine's board and wires (S1-4); the `7:42`/`12:00` clock, the cell drawings and the door-frame marks (S1-5); the shrink-wrap, `v1.0`/`v1.1`, the task bars and the IDE (S1-6); the capsule arc, the blinds and their bit patterns (S2-1); the cups and tin (S2-2); the gauges (S2-3); the street and the field of streets (S2-4); the stamped blocks (S3-1); the hallway and the frame pictures (S3-2; the 1985 frame is *schematic*); the manual page and the thermal readouts (S3-3); the vacuum and its room (S3-4); the lamp, drawer and curtain rod (S4-1); the tool changes and the cup (S4-2); the tiled corner, the `(4, 3, 2)` and the bubble and mug (S4-3); the plug and socket (S4-4); the shopping bag and the shared counter (S4-5); the switch plate and its scenes (S5-1); the gift tags (S6-1).
10. **The workspace shape.** For a planar two-link arm whose joints turn freely, the reachable region is the ring between radii |L1 − L2| and L1 + L2. S4-2 draws the part of it above the floor as an annulus sector, as the old storyboard did.
11. **Orientation.** The source defines orientation by the angles α, β, γ an object makes with the axes (p. 13). The voice says "the angles it's turned about each axis". The screen shows three turns and names them α, β, γ, which fits both readings.
12. **Six joints for a full pose** is the video's reasoning, not the source's. A pose is six numbers (three of position, three of orientation), so a general arm needs at least six joints to choose both. The source gives only the definitions of pose and degrees of freedom.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied "R-U-R" and "Chapek" for this video. Its other entries (8051, RB0, G01, IDE …) belong to other parts of the series and do not occur here; the voice says "integrated development environment" in full. The rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| *R.U.R.* | "R-U-R" | F13 |
| Čapek, Čapek's | "Chapek", "Chapek's" | F13 |
| robota | "robota" | F13 |
| CPU, USB, RAM, ROM | written as abbreviations in the script; read by the voice | F06, F07 |
| 1921, 1942, 1961, 1966, 1979, 1985, 2000, 2002, 2005, 2012 | as years | F13, F14, F16 |
| 1960s, 1970s, 1950s | written as digits; read as decades | F09, F14 |
| 4, 8, 16, 32, 64 (bits) | as numbers | F09 |
| ASIMO, BigDog, Roomba, Unimate, Shakey | as written | F14 |
| end-effector | "end-effector" | F18, F23 |
| co-robot | "co-robot" | F21 |

## Appendix C: Build plan

A Remotion project in `products/chip-to-grip/part1/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit.** Copy `products/every-time-round/video/` (the current Remotion kit): `package.json`, the Remotion config, `src/kit.tsx` (palette `C`, `secF`, `useS`, `In`, `Card`, `Chip`, `Arrow`, `Num`), `src/chrome.tsx`, `src/lib.tsx`, `src/fx.tsx` (`Fx`, `Illus`), `src/Main.tsx`/`Root.tsx`/`index.ts` and `tools/` (timing, `stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out the Creusot-specific code helper (its `CodeCard` with Rust/contract gutter roles); the one C fragment (S1-1), the one-line rule (S1-3) and the bit patterns (S2-1) are plain mono cards. Recolour the palette to this series' roles: blue #6aa9ff controller, amber #ffbf5e sensing, lilac #b39dff actuation and body, teal #5fd3e0 geometry, red #ff6b6b error, green #5fd99a target and takeaway, paper #c9ced6 and slate #9aa3b5 household and cards, gold #e8c35a for the band; ground #16181d, ink #ebe7e0. Write `motifs.tsx` for the recurring elements: the Loop (three boxes, return arrow, clock, a token with a `laps` speed curve, optional robot labels and power bar), the chip (pins, optional label), and the two-link arm (`theta1`, `theta2`, link lengths, joint rings, an end-effector slot, wire/solid style), plus `household.tsx` for the flat appliances.
2. **Audio.** Copy `deck/audio/F01.mp3 … F24.mp3` unchanged into `video/public/audio/`.
3. **Timing.** Build `video/src/timing.json` from the 24 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` (all empty in this video) and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F24`. Scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'22.72s'`, the word's start as written in this outline). A helper `at('clock.', 22.72)` finds the nearest matching word in the scene's `words`, which keeps the code readable and checks the outline's time.
4. **Heavy effects** (`@remotion/effects/<name>`, applied through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window:
   - `glow` (S1-3): on the Loop's ring only, 22.72 to 26.00 s;
   - `shrinkwrap` (S1-6): on the firmware layer only, 4.88 to 7.84 s;
   - `venetianBlinds` (S2-1): on the blind over the 32-bit word, `direction: 'horizontal'`, `slats: 32`, `progress` 0 to 1 over 28.96 to 31.36 s;
   - `scale` (S2-4): on the street layer, 14.72 to about 16.6 s;
   - `paper` (S3-1): on the playbill card only, 4.16 to 12.64 s, ramping in over about a second and out over the last;
   - `thermalVision` (S3-3): on the kitchen view only, 28.40 to 34.20 s.

   **Their parameters are unchecked;** read each `.d.ts` before building. Expected handling:
   - `scale` has a limited range (it was 0.1 to 10 in another video), so it carries the first factor of the pull-out, and a plain CSS scale carries the rest. The field of streets is drawn as plain SVG and replaces the effect layer when its window ends.
   - `venetianBlinds` is a reveal, so the word behind it is drawn first and the blind layer is the effect's input.
   - `thermalVision` maps luminance to its palette, so the kitchen layer is drawn in greys whose lightness follows the intended temperature (kettle lightest, counter darkest).

   Test each on a full-size still before building the scene round it.
5. **Stills, review, render.** Make stills at every cue and quoted time (`tools/stills.mjs`) and check them against this outline. Then do a review pass for the restraint rules: one moving idea at a time; nothing moving in silence; no series line, product logo or drawn person; *illustration* / *for example* labels present. Then render to `out/sense-decide-act.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 13:40.
6. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
7. **As built (2026-12-10): deviations from the plan above.**
   - **Kit.** The kit is used as copied, with no `household.tsx`. The appliances, Loop, chip and arm all live in `video/src/motifs.tsx`. Colours come from the kit's `C`, with only gold `#e8c35a` and paper `#c9ced6` set locally; teal is the kit's `C.teal`.
   - **Effect parameters.**
     - `glow` (S1-3) is applied to a separate ring layer drawn under the Loop's opaque boxes, so only the ring glows.
     - `shrinkwrap` (S1-6) is applied as planned, to the firmware layer only.
     - `scale` (S2-4) goes from 1 to 0.1 over 56 frames from 14.72 s. A plain CSS scale then carries the pull-out on to 0.022, over an SVG field of streets.
     - `paper` (S3-1) ramps its amount in over about a second from 4.16 s and out over 11.64–12.64 s.
     - `thermalVision` (S3-3) runs over 28.40–34.20 s.
   - **S2-1 blinds.** `venetianBlinds` uses `direction: 'vertical'` with 32 slats, one bit per slat, because 32 horizontal slats would be too thin to hold a legible bit. The slats are uniform. The grouping into fours shows as alternating shading, plus a grouped mono string under the word.
   - **S3-3 thermal colours.** The kitchen greys follow the readouts: the hob (180 °C) is lightest, the kettle (98 °C) next, and the counter darkest. The kettle therefore shows orange and the hob white, not the reverse.
   - **S3-1 playbill.** Its head reads *Rossum's Universal Robots*, the name R.U.R. stands for.
   - **S3-4 Loop.** The Loop does not drop into the vacuum. It shrinks to a legend in the top-right corner, and its return arrow pulses when the vacuum's cone finds the obstacle.
   - **S2-3 rover.** The rover parks to the right of the gauges, not under them.
   - **S2-4 slots.** After 23.60 s the three slots grow taller and each gains a one-line caption, keyed to its spoken phrase.
   - **S5-1 bracket.** No third bracket is drawn over switches 6–8; the *service* bracket spans switches 3–8, as the outline says.
   - **S6-1 tags.** The DOF tag reads *2*, with *degrees of freedom* written beside it.
   - **S6-1 transitions.** The stage changes cross-fade with the dial's clicks, and the Loop slides left to make room for the arm.

## Appendix D: Decisions

- **Title.** *Sense, Decide, Act*, the old deck's title, kept. The recorded voice ends on "Sense. Decide. Act." (F24).
- **Recorded lines that break a rule:** none.
  - F02 ("This video is about both halves of that sentence") refers only to this video.
  - The voice names Isaac Asimov, Karel Čapek and Josef Čapek, and the Robot Institute of America, Honda, General Motors and the Stanford Research Institute. It says nothing about a source, a chapter or another video.
  - Two recorded claims go beyond the source but are sound, so they are left as recorded: "32 … is where most of the controllers inside robots sit today" (F09) and "thousands of times a second" (F05).
- **On screen versus the old reveal.js deck:**
  - No series line anywhere; the old title card had none, and none is added.
  - The old three machines with chips popping out (F01) become three service panels opened on the same chip. A pass that sees through the casings is avoided, because an x-ray over a row of devices is an earlier video's device.
  - The old road-map rows (F02) become a washing machine's programme dial with three stops, recalled in the recap (S6-1).
  - The old hardware and software cards (F03) become a kettle and its base, with the C re-coded into bits. The old "one specific task" stamp becomes a job tag.
  - The old split frame, laptop against microwave (F04), becomes one kitchen with the seasons passing outside the window. Split screens are an earlier video's device.
  - The old static loop diagram (F05) is kept as the Loop (recurring 1); its "again" arrow becomes a token whose laps blur into a glowing ring.
  - The old chip with four callouts (F06) becomes the washing machine's board, with each port's wire traced to what it serves.
  - The old memory grids and family pills (F07) keep the grids but add the microwave clock blinking `12:00`. The family becomes height marks on a door frame. PROM, which the voice does not mention, is left off the marks.
  - The old bar chart of word sizes (F09) becomes a window blind whose slats are the bits.
  - The old four bins with ticks (F10) become four measuring cups poured into a rover-shaped tin. Sorting bins are avoided.
  - The old 2 × 2 trait cards (F11) become four household gauges, and the old strip becomes a checklist card.
  - The old montage pills and trend cards (F12) become a street of chips, scaled out to a field of streets.
  - The old winding road of milestones (F14) becomes a hallway of framed pictures, walked past.
  - The old three stacked law cards (F15) become the safety page of an owner's manual, followed by the thermal view.
  - The old robot block diagram with an arm (F16) becomes the Loop dropped into a robot vacuum, whose sensor cone sees new things as its own wheels move it.
  - The old arm insets (F17) start from a desk lamp, and a drawer and a curtain rod stand in for the prismatic joint. No elbow is drawn, though the voice says "like your elbow".
  - The old ghost poses and shaded workspace (F18) become the arm spray-painting its own workspace.
  - The old 3-D axes (F19) become a tiled kitchen corner.
  - The old two-joint arm with ghost poses (F20) becomes a plug that reaches its socket but can't face it.
  - The old split frame for kinematics and dynamics (F21) becomes one arm, first as wire, then weighted with a shopping bag. The co-robot's shared space is shown as two overlapping reach zones, with no person drawn.
  - The old sorting tree of applications (F22) becomes a wall switch plate. A tree is avoided because sorting trees appear in earlier videos.
  - The old three recap cards (F23) become the programme dial's three stops (callback) and gift tags tied to the arm. A label maker is avoided because it is an earlier video's device.
- **Product and people rules** (from the series' old outline, § 10):
  - Machines are flat generic icons. Product names are spoken, not drawn: S3-2's captions are generic, and the 1961 slip says *a car line* rather than the company.
  - People's names appear only as text credits where the voice says them (*Isaac Asimov*, *by Karel Čapek*, *suggested by his brother, Josef*); no one is drawn.
- **Household world.** Every metaphor is from the household. The pacemaker, the drone, the flight controller and the infusion pump are the voice's own examples and are drawn as plain icons, not as metaphors.
- **Heavy effects.** All six were allotted to this video. None is used elsewhere in it, and each sits where its meaning is the slide's idea:
  - `glow`: the loop alive;
  - `shrinkwrap`: firmware as it ships;
  - `venetianBlinds`: a word's bits handled in one go;
  - `scale`: billions of devices;
  - `paper`: the century-old playbill;
  - `thermalVision`: what a sensor can and cannot measure.
- **Page tags** are from the source's text layer, extracted per page: §1.1 p. 1, §1.2 pp. 2–3, §1.3 pp. 3–5, §1.4 pp. 6–7, §1.5–1.7 pp. 7–10, §2.1 p. 11, §2.2 p. 12, §2.3 pp. 13–16, §2.4 pp. 16–17.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Book pages |
|---|---|---|---|
| F01 | S0.1 | 1.hook | p. 1 |
| F02 | S0.2 | 1.hook (title, road map) | — |
| F03 | S1.1 | 1.1 | p. 1 |
| F04 | S1.2 | 1.1 (one task versus many) | p. 1 |
| F05 | S1.3 | 1.loop | p. 3 |
| F06 | S1.4 | 1.3 | pp. 3–4 |
| F07 | S1.5 | 1.3.mem | p. 4 |
| F08 | S1.6 | 1.3.sw | p. 5 |
| F09 | S2.1 | 1.2.1 | pp. 1–2 |
| F10 | S2.2 | 1.2.2 | pp. 2–3 |
| F11 | S2.3 | 1.4 | pp. 6–7 |
| F12 | S2.4 | 1.5–1.7 | pp. 7–10 |
| F13 | S3.1 | 2.1 | p. 11 |
| F14 | S3.2 | 2.1.timeline | pp. 11–12 |
| F15 | S3.3 | 2.2 | p. 12 |
| F16 | S3.4 | 2.3.robot | p. 13 |
| F17 | S4.1 | 2.3.vocab (links, joints) | pp. 13, 15 |
| F18 | S4.2 | 2.3.vocab (end-effector, workspace) | pp. 13–14 |
| F19 | S4.3 | 2.3.pose | pp. 13–15 |
| F20 | S4.4 | 2.3.dof | p. 13 |
| F21 | S4.5 | 2.3.kd | pp. 15–16 |
| F22 | S5.1 | 2.4 | pp. 16–17 |
| F23 | S6.1 | recap | — |
| F24 | S6.2 | end | — |

Not used, as in the old outline: the full list of eight characteristics (four shown, three more named in the checklist; "built on a microcontroller" left out); the robotics disciplines figure; the full 18-item timeline; the named educational kits, simulators and teaching robots; the IoT "ABC" label; the industrial and service robot product names, which are not drawn.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the Loop, the chip, the two-link arm) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | three service panels unscrewed on the same chip; one shared beat | — |
| S0-2 | a washing machine's programme dial clicking to three stops | — |
| S1-1 | C re-coded into bits and poured into the chip; the kettle clicked onto its base | — |
| S1-2 | seasons through the kitchen window: the laptop changes, the microwave's loop doesn't; a gold band | — |
| S1-3 | the Loop's token running faster until its laps blur into a glowing ring | `glow` |
| S1-4 | wires traced from the washing machine's board to the parts they serve | — |
| S1-5 | the microwave clock blinking `12:00` after a power cut; a leaking capacitor's sawtooth; door-frame height marks | — |
| S1-6 | the firmware layer in shrink-wrap, cut open and replaced; the program seated notch for notch | `shrinkwrap` |
| S2-1 | a window blind whose slats are bits, opened in one go | `venetianBlinds` |
| S2-2 | four measuring cups poured into a rover-shaped tin | — |
| S2-3 | four household gauges: timer, electricity meter, kitchen scale, drip counter | — |
| S2-4 | one street of chips scaled out to a field of streets; a decision dropped back on the device | `scale` |
| S3-1 | a playbill aged onto old paper; *robota* lifting off it | `paper` |
| S3-2 | a hallway of framed pictures, walked past (callback S3-1) | — |
| S3-3 | an owner's manual safety page with no wire to the chip; the kitchen in thermal view | `thermalVision` |
| S3-4 | the Loop dropped into a robot vacuum; its sensor cone sees new things as its wheels move it | — |
| S4-1 | a desk lamp read as links and joints, morphed into the arm; a drawer and a curtain rod | — |
| S4-2 | tools clicked on like mixer attachments; the arm spray-painting its own workspace | — |
| S4-3 | a tiled kitchen corner as three axes; a soap bubble and a mug | — |
| S4-4 | a plug that reaches the socket but can't face it, until six joints turn it in | — |
| S4-5 | one motion as weightless wire, then weighted with a shopping bag; overlapping reach zones | — |
| S5-1 | a wall switch plate lighting one scene per place robots work | — |
| S6-1 | the programme dial again (callback S0-2) with the gold band (callback S1-2); gift tags tied to the arm | — |
| S6-2 | the title written into the Loop's three boxes; one more lap | — |
