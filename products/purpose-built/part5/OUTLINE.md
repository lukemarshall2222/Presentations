# Boxes, Beeps and Probes
### How to read a schematic from the biggest box out, the few small symbols software must read, how to keep a board safe, and the meter and scope that tell you what the hardware is doing
*An explainer for the schematic-reading and lab-tools pages of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.), PDF pp. 68–82 (printed pp. 67–81). Facts, part numbers and worked numbers are the series outline's checked values (`products/purpose-built/OUTLINE.md`, Part 5 and its Check notes), never the source's slips (Appendix A).*

A rendered video (Remotion, 1920×1080) of 31 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 31 files `F01.mp3` … `F31.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title card's "Purpose-Built · video 5 of 11" is dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; tags like *[pp. 69–71]* are production notes only. The recorded voice refers only to "this video" (F02), never outside it (Appendix D).
- **No people on screen.** The recorded voice mentions roles only: "whoever drew it" (F04), "many people" (F12), "your hardware engineer" and "you" (F17), "the software team" (F26), "someone who uses a scope every day" (F30). None is drawn. The fleece of F17 is a flat garment icon with no wearer; the lunch of F04 and F21 is a flat lunch-bag or plate icon. Products the voice names (Arduino, ATmega) are drawn as generic boards and chips with no logo; the chips' printed part numbers are the source's own.
- **Forward references are dropped** on screen. The voice makes none beyond F02's road map of this video.
- **Part numbers, nets and worked numbers exactly as the series outline has them**, with its corrections applied: `U1` `AT91R40008-66AI`, `D0`–`D15`, `J1` debug, `J3`/`J4` in *Power In*, `J5` with `RXD`/`TXD`, `R1` 100K to ground; the Arduino's `ATMEGA328P-PU`, `ATMEGA16U2-MU(R)`, `X2`, `POWER`, `ICSP`/`ICSP1`, LEDs `L`, `ON`, `TX`, `RX`; the wall adapter with **no voltage** given (the source's "5 V" is wrong); the meter's ranges 0.0–20.0 V and 0.00–2.00 V; the scope at 100 ms and 2.00 V per division, 10 × 100 ms = 1 s; the probe puzzle 3.3 ÷ 10 = 0.33 V and 3.3 ÷ 2 = 1.65 divisions. There is no code in this part. Anything drawn that is not from the source is labelled on screen: *illustration* for the dig pictures (trenches, the sieve, the strata, the tool roll, the balance beam), *for example* for invented values (pin numbers on the code card, the current reading, the code line of S8-2), *sketch* for drawn waveforms that are not a capture (the zoomed edge, the stuck line).
- **The voiceover is fixed.** Same 31 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (19.84 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "biggest" (28.16 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S3.5, F11; S4.3, F14; S9.5, F30), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which box has the most wires, where a vanished memory chip used to sit, which crossings carry a signal, what a weak resistor does to a pin, which chip a byte passes through, where current must flow to be measured, how the bits on a bus become bytes, how a probe's 10x setting shrinks a trace. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S9.2 reads the scope grid like the site grid of S0.2; S10.1 recalls S0.1's page, S2.1's survey squares and S2.3's plan).
  - **The metaphor world of this video is an archaeological dig.** A schematic page is a site to be read, not dug at random: a string grid divides it into squares; a geophysical survey shows where the activity is before anyone digs; a soil stain shows where something stood that has since gone; finds are bagged, tagged and laid in a finds tray, then drawn onto a plan; a sieve keeps what matters and lets the rest fall through; a trench section shows a document's layers in order; a soft brush clears small finds; the toolbox is unrolled like a dig's tool roll; a test pit dug in the wrong place turns up only the power circuitry. Plain diagram motion (a wire flooding with colour, a pin's level on a rail, a byte crossing a chip, bits under clock edges, a trace stretching) needs no metaphor. Nothing is borrowed from the other parts' worlds (a beehive, an orchestra, plumbing, a pharmacy, a cockpit, a pipe organ, a pinball machine, a watermill, a telephone switchboard, a ferris wheel) or from the taken worlds; in particular no museum cases, no surveying instruments or scale bars, no camera as a metaphor.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen (S8.1 re-lanes one screen instead of showing three), card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins; none of the devices of *Not a Computer* and *Sketches Are Cheap* (no device row, no seismic rings, no map pin). There is no stamp of any kind; pass and fail marks are the main idea of one slide only (S5.3).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text below 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `thermalVision` (S2.1, F04): a geophysical survey over the site page, each box glowing by its number of wires, the processor hottest: find the busiest boxes before reading anything;
    - `speckle` (S3.4, F10): the floating pin's reading dissolving into noise: with no pull-up or pull-down, a read can return either value;
    - `outline` (S4.2, F13): the three coloured-pencil regions stripped to their edges as they lift off the page: the outlines are the block diagram;
    - `lightning` (S5.1, F17): the static zap, an arc from the charged fleece to a pin: the one fault beat of the video;
    - `zoomBlur` (S9.3, F28): the plunge from a pulse train into a single edge as the time base turns: zoom far enough and digital turns analog;
    - `noiseDisplacement` (S9.4, F29): auto-set warping the scope's carefully set screen into something random.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½ (the probe puzzle is written `3.3 ÷ 10`, `3.3 ÷ 2 = 1.65`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 17:04.2 of recorded speech (1,024.25 s over 31 frames, including the three 4 s pauses), about **17:24** with ~0.65 s per scene for tails and gaps. 11 sections, 31 slides. |
| **Assumed audience** | A programmer who can read C and wants to write software for a microcontroller, coming from the software side: no electronics beyond "a voltage is high or low" and "an LED lights when current flows". Has never read a schematic or held a scope probe. |
| **Thesis** | A schematic stops being an eye chart once you read it from the biggest box out: the processor first, then the connectors and their net labels, then the names on the rest. Most small symbols can wait, but LEDs, buttons, pull-ups and pull-downs tell your code which pin and what it reads by default. Look after the board, and get two tools: a multimeter for "is it powered?" and "is it connected?", and a scope or logic analyzer for "what is it doing?". |
| **One-line answer** | When you can read the hardware and measure it, you can tell whether the bug is in your code or on the board. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Schematic:** the drawing of exactly what is wired to what. **Hardware block diagram:** the board's main parts as boxes, joined by lines. **User manual** (the software view), **datasheet** (mostly electrical), **app notes** (how to do one job), **errata** (the chip's known bugs).
- **Component ID** (`U1`; `J` for connectors), **part number** (its extra letters say how the chip is packaged and attached), **address bus** and **data bus**, **connector**, **net label** (a wire's name).
- **Junction dot**; the **small symbols**: capacitor, resistor, inductor, inverter, op-amp, diode, LED, switch, button; power, ground, connected wires, pull-up, pull-down, test point; the logic gates.
- **Pull-up** (a weak resistor to power: high by default), **pull-down** (to ground: low by default), **floating** (also hi-Z, high impedance, tri-stated), built-in (internal) pull-ups.
- **Microcontroller**, **I/O pins**, **USB to serial**, **power supply**, **passive parts**, **ICSP** connectors, **AVR core**, **memories** (flash, RAM, EEPROM), **peripheral**.
- **Static zap**, **standoffs**, **antistatic bag**, **antistatic mat**, **wrist strap**, **rework wire**, **keyed connector**, **spare board**, **jumper**.
- **Digital multimeter**: **volts**, **resistance with the beep** (continuity), **current** in milliamps.
- **Oscilloscope** (analog, two or four channels), **logic analyzer** (digital only, 16, 32 or 64 lines), **mixed-signal oscilloscope**, **protocol analyzer**, **channel**.
- **Ground lead**, **probe**, **test point**, **division**, **time base** (time per division), **volts per division**, **position knob** (each channel's zero), **time zero**, **Run**, **Stop**, **Single**, **auto-trigger** versus **auto-set**, **trigger** (channel, rising or falling edge), **AC mode**, the probe's **10x setting**.

### Notation on screen
- **Words in Figtree; part numbers, net labels, pin names, readouts and hex in JetBrains Mono** (ligatures off): `U1`, `AT91R40008-66AI`, `D0–D15`, `RXD`, `M8RXD`, `(RXD)PD0`, `3.3 V`, `0.33 V`, `0x48`.
- **Units with a space:** `100 ms`, `2.00 V`, `1 µs`, `mA`. Per-division settings as `100 ms/div`, `2 V/div`. Arithmetic as `10 × 100 ms = 1 s`, `3.3 ÷ 10 = 0.33`, `3.3 ÷ 2 = 1.65`.
- **The snippet's labels are the source's.** Labels the source doesn't give are left off the redraw rather than invented. Pin numbers on the code card of S3.3 are marked *for example*.
- **Never more than ~3 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- Designators and nets are spelled: "U-one", "J-one", "J-three", "J-four", "J-five", "R-one", "X-two", "R-X-D", "T-X-D", "T-X", "R-X", "I-C-S-P", "I-C-S-P-one". On screen: `U1`, `J1`, `J3`, `J4`, `J5`, `R1`, `X2`, `RXD`, `TXD`, `TX`, `RX`, `ICSP`, `ICSP1`.
- "Processor I-O's", "I-O pins", "L-E-D(s)", "U-S-B", "A-D-C", "A-V-R", "S-P-I", "E-E-prom", "ram", "hi-Z", "ten-X". The chips are "ATmega three-two-eight-P" and "ATmega sixteen-U-two". Bytes are "hex four-eight", "hex six-nine", "hex two-one". See Appendix B.

### Visual language
- **The series palette and roles** (`products/purpose-built/OUTLINE.md` §11), fixed throughout:
  - **ground** #16181d; warm paper-white text #ebe7e0, dim #8b919c, hairlines #343a46;
  - **blue** #6aa9ff: software you write: code, the code card, "your program", the blue pencil;
  - **teal** #5ec4b6: interfaces: connectors' roles, USB to serial, the translating chip, the teal pencil;
  - **slate** #9aa3b5: hardware bodies: chips, boards, the meter, the scope; **copper** #e08a5b: pins, wires, traces, the schematic's lines;
  - **lilac** #b39dff: registers, bits and bytes: the decoded hex, bits dropping off the bus;
  - **gold** #ffbf5e: signals and time: voltage levels, traces on the scope, current flowing, the beep, readouts; also the countdown ring;
  - **rose** #ee8fd8: events: the static zap's strike point, the trigger;
  - **green** #5fd99a with ✓ / **red** #ff6b6b with ✗: results, never colour alone.
- **Two colours for the dig world only:** **soil** #8a6f52 (earth over what is not yet read, the test pit, the trench and its strata, the stain of the vanished chip) and **string** #d9cfb8 (the site grid's strings, find tags and their ties, the pegs). Neither carries a technical role.
- **Drawing:** clean vector drawings, never hand-drawn; flat icons with thin outlines; no logos, no faces, no figures. The schematic is copper lines on the ground colour with slate boxes. Panels are rounded cards; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The site page.** The redrawn schematic snippet, copper on black and unlabelled at first: the processor box, the 20-pin debug header, the power corner, the serial chip and its 9-pin connector, three LEDs, rows of capacitors, buses leaving the page. A faint string grid (columns A–F, rows 1–4) can lie over it. Born in S0.1; the grid first in S0.2; returns in S2.1–S2.3, S3.4 (for `R1`) and S10.1.
2. **The board.** A generic slate board with copper pins: a processor, a second chip, an LED, a button, a header row, a power LED. In S1.1, S3.3, S5.1–S5.3, S6.1, S7.1–S7.3 and S9.1.
3. **The finds tray.** A shallow soil-coloured tray of compartments; each part found is laid in it with a string find-tag. First in S2.2 (the connectors); emptied onto the plan in S2.3; filled again in S4.4; called back in S10.1.
4. **The scope panel.** A slate instrument with a dark screen, a faint grid of 10 × 8 divisions, gold traces, and a row of knobs and buttons beneath. In S8.1–S8.2 (as the logic analyzer's view) and S9.1–S9.5.
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source, as the series outline has them)
- **The snippet** (the site page): `U1` `AT91R40008-66AI`; the address bus `A0`, `A1`, … and the data bus `D0–D15`; `J1` the debug header; `J3` and `J4` in *Power In*; `J5` beside a serial chip, nets `RXD` and `TXD`; three LEDs; `R1` 100K from a processor pin to ground.
- **The button with a pull-up:** a pin called *button*, a pull-up to power, a button from the pin to ground.
- **The Arduino:** three boxes (microcontroller with its I/O pins, USB to serial, power); `ATMEGA328P-PU` by the headers, `ATMEGA16U2-MU(R)` by `X2`; the `POWER` header; LEDs `L`, `ON`, `TX`, `RX`; `ICSP`, `ICSP1`; the op-amp and transistor that let USB and a wall adapter share.
- **The meter:** three dial positions, `V`, `Ω` with the beep, `mA`.
- **The scope screen:** 10 divisions across at `100 ms`, both channels at `2.00 V`; channel 1 a digital pulse train about a division tall, channel 2 a slow analog curve.

### Pause beats (4 s countdown ring each)
1. **S3.5 (F11), what does the button pin read?** *A pin called button, a pull-up to power, a button from the pin to ground. What does the pin read with the button up? And pressed?* *(Up: nothing drives the line, so the pull-up holds it high. Pressed: the button ties the pin to ground, and the weak pull-up loses. Low. So a press reads as a zero.)*
2. **S4.3 (F14), which chip runs your code?** *Two big chips: an ATmega328P beside the header pins, and an ATmega16U2 beside the USB connector. Which one runs your program, and what's the other one for?* *(The 328P runs your code; its pins go straight out to the headers. The 16U2 talks USB to the connector on one side; on the other, two serial wires run through small resistors to the 328P's receive and transmit pins. USB in, serial out: a whole second microcontroller, doing the job of a cable.)*
3. **S9.5 (F30), why is it 0.33 V?** *The schematic says this line is 3.3 V. The scope is at 2 V per division, but it reads about 0.33 V. What's wrong?* *(It's off by exactly ten: the probe's 10x setting. Flip it, and it reads 3.3 V, about one and two-thirds divisions: 3.3 ÷ 2 = 1.65.)*

---

## S0. Cold open (~0.6 min) *[pp. 68–70]*

**S0.1: An eye chart with hieroglyphics**
- If you come from software, a schematic looks like boxes, lines and little symbols packed edge to edge: an eye chart with hieroglyphics.
- Start on the first sheet and you often land in the power circuitry, the part a software person cares about least.

*Voiceover (recorded, F01, 17.60 s; cues s1 4.08 · s2 10.56):*
> If you come from software, this is what a schematic looks like. {s1} Boxes, lines and little symbols, packed edge to edge: an eye chart with hieroglyphics. {s2} And if you start on the first sheet, you'll often land in the power circuitry, the part a software person cares about least.

*Animation, slide S0-1 · An eye chart with hieroglyphics*
- On "schematic" (2.48 s) the site page (recurring 1) fills the frame edge to edge, unlabelled: copper wires, slate boxes, zig-zags and capacitor bars, too dense to read.
- s1 (4.08 s): the three kinds of mark brighten in turn as they are named, the rest dimming: every box on "Boxes," (4.08 s), every wire on "lines" (5.04 s), every small symbol on "symbols," (5.92 s). On "packed" (6.72 s) all three come back together.
- **The device: the symbols settle into an eye chart.** On "eye" (8.40 s) the small symbols lift off the page and fall into rows, the processor box alone on the top row like the big letter, each row below smaller and longer (*illustration*). On "hieroglyphics." (9.20 s) the bottom two rows shrink past legibility.
- s2 (10.56 s): on "first" (11.52 s) the rows drop back into place and the page becomes the top of a short stack of sheets, tagged *sheet 1*. On "land" (12.88 s) a soil-coloured test pit opens in its corner; on "power" (13.44 s) what lies in the pit outlines in gold: a power jack, two diodes, a regulator, ground symbols. On "least." (16.88 s) a string tag hangs beside it: *sheet 1 is often power: not where software starts*.

**S0.2: What does this schematic do?**
- The question someone hands you with a schematic: what does this schematic do?
- The plan: where to look first, and which few symbols to read; then keep the board safe, and open a toolbox: a meter that beeps, and a scope with probes.
- Title: *Boxes, Beeps and Probes*.

*Voiceover (recorded, F02, 20.64 s; cues s1 5.20 · s2 18.32):*
> Sooner or later, someone hands you one and asks: what does this schematic do? {s1} By the end of this video you'll have a way to answer: where to look first, and which few symbols to read. Then we'll keep the board safe, and open a toolbox: a meter that beeps, and a scope with probes. {s2} Boxes, beeps and probes.

*Animation, slide S0-2 · What does this schematic do?*
- On "hands" (1.60 s) the site page slides in from the lower left, tilted, and settles flat on the left half. On "what" (3.28 s) a string find-tag ties onto its corner: *What does this schematic do?*
- **The device: the dig plan, four trenches pegged out.** s1 (5.20 s): on "answer:" (7.44 s) a faint string grid (columns A–F, rows 1–4) drops over the page, and on the right a small plan of the site appears with four trench outlines, numbered 1–4 (*illustration*). Each takes its label as it is said: trench 1 on "look" (8.64 s), *where to look first*; trench 2 on "symbols" (10.24 s), *which few symbols to read*; trench 3 on "safe," (12.96 s), *keep the board safe*; trench 4 on "toolbox:" (14.16 s), *a toolbox*.
- In trench 4, on "meter" (15.28 s) a small meter icon sets, and on "beeps," (15.76 s) three short gold arcs pulse from it; on "scope" (16.64 s) a scope icon, and on "probes." (17.20 s) a probe lead uncoils from it.
- s2 (18.32 s): the plan slides down and the title sets above it word by word: *Boxes,* on "Boxes," (18.32 s), *Beeps* on "beeps" (19.12 s), *and Probes* on "probes." (19.92 s). No series line.

---

## S1. The paper and the board (~0.5 min) *[p. 68]*

**S1.1: The paper, and the board**
- A refresher on the paperwork: the processor's user manual is the software view; the datasheet is mostly the electrical view; app notes show how to do one specific job, often with code; the errata list the chip's known bugs.
- For the board, a hardware block diagram draws the main parts as boxes joined by lines.
- The schematic is the next piece of paper: the block diagram gives the big picture, the schematic gives every wire.

*Voiceover (recorded, F03, 32.96 s; cues s1 2.88 · s2 6.32 · s3 9.36 · s4 13.76 · s5 17.04 · s6 23.20):*
> First, a refresher on the paperwork. {s1} The processor's user manual is the software view. {s2} The datasheet is mostly the electrical view. {s3} App notes show how to do one specific job, often with code. {s4} And the errata list the chip's known bugs. {s5} For the board, a hardware block diagram draws the main parts as boxes, joined by lines. {s6} The schematic is the next piece of paper. The block diagram gives you the big picture; the schematic gives you every wire. Today, the schematic.

*Animation, slide S1-1 · The paper, and the board*
- On "refresher" (0.88 s) the board (recurring 2) sets in the right two-thirds of the frame, plain slate with copper pins; on "paperwork." (1.68 s) an empty column of document slots appears on the left.
- **The device: each paper lights its own layer of the same board.** s1 (2.88 s): on "user" (3.68 s) a slim card *user manual* fills slot 1, and on "software" (4.96 s) the processor's face lights blue with a short list of register names (*the software view*). s2 (6.32 s): on "datasheet" (6.40 s) the card *datasheet* fills slot 2; on "electrical" (8.08 s) the blue fades and the pins light gold with small voltage ticks (*the electrical view*).
- s3 (9.36 s): on "App" (9.36 s) the card *app notes*; on "job," (11.84 s) one path lights alone, from a pin to the LED, and on "code." (12.96 s) a three-line blue code stub hangs beside it (*how to do one job*). s4 (13.76 s): on "errata" (14.12 s) the card *errata*; on "bugs." (15.92 s) a small red bug mark pins onto one corner of the processor (*known bugs*).
- s5 (17.04 s): on "board," (17.28 s) the board's lights fade to plain; on "boxes," (20.96 s) three slate boxes draw over its main parts, and on "lines." (22.16 s) two copper lines join them: *hardware block diagram*.
- s6 (23.20 s): on "schematic" (23.32 s) a fifth card slides into the column drawn as copper lines on black, *schematic*. On "big" (27.36 s) the three boxes pulse; on "every" (29.76 s) the boxes give way to every trace on the board, drawn copper in a quick fan; on "wire." (30.16 s) a counter beside it reads *every wire*. On "Today," (31.12 s) the other four cards dim and the schematic card stays lit.

---

## S2. Find the big boxes (~2.1 min) *[pp. 69–71]*

**S2.1: Comments first, then the biggest box**
- Start in the corners: blocks of text titled something like *Processor I/Os* are comments, like a block comment in code. Read them.
- Then find the boxes with the most wires: a box grows with its number of connections, so the busiest parts are the biggest. The biggest is usually the processor, the center of the software world.
- Above it, the component ID `U1`, often printed on the board too; inside, the part number `AT91R40008-66AI`, longer than the manual's `AT91R40008`. The extra letters say how the chip is packaged and attached to the board.

*Voiceover (recorded, F04, 49.60 s; cues s1 5.04 · s2 19.84 · s3 28.00 · s4 35.92):*
> Here's one page of a real schematic, redrawn. Where do you start? {s1} In the corners. Some schematics carry blocks of text there, titled something like Processor I-O's. They're comments, like a block comment in code, so read them. If your schematic has them, take whoever drew it out to lunch. {s2} Next, find the boxes with the most wires. A box grows with its number of connections, so the busiest parts are the biggest. {s3} The biggest is usually your processor, the center of the software world. Find it, and you'll find the peripherals you care about. {s4} Above it is the component ID, U-one, often printed on the board too. Inside is the part number, which may be longer than the one in your manual. The extra letters say how the chip is packaged and attached to the board.

*Animation, slide S2-1 · Comments first, then the biggest box*
- On "redrawn." (2.48 s) the site page (recurring 1) fills the frame with its string grid; on "start?" (4.08 s) nothing is lit.
- s1 (5.04 s): on "corners." (5.36 s) the four corner squares of the grid brighten. On "Processor" (10.08 s) a small text block in one corner sharpens: `Processor I/Os` over a few lines of notes. On "comments," (12.44 s) blue `/*` and `*/` brackets fade in around it. On "lunch." (18.72 s) a flat lunch-bag icon sets beside the block.
- **The device: a geophysical survey of the page.** s2 (19.84 s): on "most" (21.76 s) the page is seen in `thermalVision`: each box's brightness has been set by its wire count, so the busiest boxes burn hottest and the bare wires stay cold. On "connections," (24.88 s) the heat ramps one notch, and on "biggest." (27.04 s) the effect fades out, leaving gold halos round the three hottest boxes (*survey, illustration*).
- s3 (28.00 s): on "processor," (29.44 s) the hottest halo resolves into the processor box, slate with copper pins down both sides; on "world." (31.60 s) the rest of the page dims. On "peripherals" (34.00 s) three copper paths run from it to the LEDs, the serial chip and the debug header, and those light.
- s4 (35.92 s): on "component" (36.80 s) the camera pushes in on the box and `U1` sets above it; on "board" (40.24 s) a small inset shows `U1` printed on a board beside the chip. On "part" (42.40 s) `AT91R40008-66AI` writes itself inside the box; on "manual." (45.04 s) the manual's `AT91R40008` sets under it, shorter. On "extra" (45.92 s) the suffix `-66AI` slides off in grey, and on "packaged" (47.60 s) it takes the tag *how it's packaged and attached*.

**S2.2: Buses, then connectors**
- Most of the processor's pins run off in two bundles: the address bus (`A0`, `A1`, …) and the data bus (`D0`–`D15`).
- Memory used to sit on these same lines, so a memory chip was almost as big. Many processors now carry their memory inside; here, the buses just leave the page.
- Connectors are labelled `J`: `J1` debug; `J3` and `J4` in *Power In* (at least power and ground); `J5` beside a small chip, with nets `RXD` and `TXD`: a serial port. Net labels are hints.

*Voiceover (recorded, F05, 52.24 s; cues s1 3.04 · s2 12.24 · s3 19.68 · s4 25.84 · s5 32.24 · s6 38.16):*
> Now the processor's long rows of pins. {s1} Most run off in two bundles: the address bus, A zero, A one and on, and the data bus, D zero to D fifteen. {s2} Memory used to sit on these same lines, so a memory chip had almost as many connections, and was almost as big. {s3} Many processors now carry their memory inside. Here, the buses just leave the page. {s4} Next, the connectors, labelled J instead of U. J-one is the debug connector. {s5} J-three and J-four are in the corner marked Power In: at least power and ground. {s6} And J-five, beside a small chip, carries wires named R-X-D and T-X-D: a serial port. Connectors are how the outside world sees the board, and their wire names, the net labels, are hints.

*Animation, slide S2-2 · Buses, then connectors*
- On "rows" (1.44 s) the processor box's two long rows of copper pins brighten.
- s1 (3.04 s): on "bundles:" (4.16 s) most of the pins' wires gather into two thick copper bundles that run right. On "address" (5.32 s) the upper bundle is named *address bus*, and its lines number themselves as said: `A0` on "zero," (6.48 s), `A1` on "one" (7.28 s), `…` on "on," (7.92 s). On "data" (8.88 s) the lower bundle, *data bus*: `D0` on "zero" (10.16 s), and on "fifteen." (10.96 s) the count runs up to `D15`: sixteen lines.
- **The device: the soil stain of a vanished memory chip.** s2 (12.24 s): on "Memory" (12.24 s) a dark soil-coloured stain appears at the bundles' far end: the footprint of a chip that is no longer there, with a row of pin marks along each side, like post-holes. On "connections," (16.96 s) the bundle lines run into the pin marks; on "big." (18.72 s) the footprint is shown nearly the processor's size (*illustration: no memory chip is on this page*).
- s3 (19.68 s): on "inside." (22.00 s) a small memory block slides into the processor box and the stain fades. On "leave" (24.08 s) the bundles extend past the right edge of the page, and on "page." (24.48 s) they run out of frame.
- s4–s6 (25.84 s): on "connectors," (26.56 s) the page dims except boxes labelled `J`; the finds tray (recurring 3) slides up along the bottom. Each connector gets a string find-tag and a copy drops into the tray as it is named: `J1` on "J-one" (29.84 s), tag *debug* on "debug" (30.80 s); `J3` on "J-three" (32.24 s) and `J4` on "J-four" (33.04 s), in the corner marked `Power In` on "Power" (34.96 s), tag *power and ground* on "ground." (37.20 s); `J5` on "J-five," (38.40 s) beside its small chip on "chip," (40.00 s), with the nets `RXD` on "R-X-D" (41.84 s) and `TXD` on "T-X-D:" (43.04 s) lit, tag *serial port* on "serial" (44.32 s).
- On "net" (50.32 s) the net labels on the page glow string-white, and on "hints." (51.68 s) the tray holds four tagged finds.

**S2.3: From the schematic to a block diagram**
- Put what you found into a picture: the processor in the middle; power coming in, a debug connector, a serial port, and buses running off the page.
- That's a hardware block diagram, built from the schematic. If nobody gave you one, now you have one.
- Then go back to the unnamed boxes and read their names: something called *sensor* or *ADC* tells you what it's for.

*Voiceover (recorded, F06, 24.80 s; cues s1 2.56 · s2 4.32 · s3 10.16 · s4 16.80):*
> Now put what you found into a picture. {s1} The processor in the middle. {s2} Power coming in, a debug connector, a serial port, and buses running off the page. {s3} That's a hardware block diagram, built from the schematic. If nobody gave you one, now you have one. {s4} Then go back to the unnamed boxes and read their names. Something called sensor or A-D-C tells you what it's for.

*Animation, slide S2-3 · From the schematic to a block diagram*
- On "found" (0.88 s) the finds tray (recurring 3) from S2.2 slides to centre, holding the processor and the four connectors with their tags; on "picture." (1.84 s) a blank plan sheet with a faint string grid unrolls beside it.
- **The device: the finds tray emptied onto the plan.** s1 (2.56 s): on "processor" (2.72 s) the processor lifts out of the tray and is set down in the middle of the plan, where it leaves a slate box outline; on "middle." (3.52 s) its tag becomes the box's label, *processor*.
- s2 (4.32 s): each find leaves the tray and is drawn onto the plan as it is said: on "Power" (4.32 s) `J3`/`J4` as *power in*, top left; on "debug" (5.60 s) `J1` as *debug*, top right; on "serial" (7.12 s) `J5` as *serial port*, right. On "buses" (8.24 s) two copper lines leave the processor box, and on "page." (9.28 s) they run off the plan's edge with arrowheads.
- s3 (10.16 s): on "hardware" (10.76 s) copper lines join every box to the processor and the plan is titled *hardware block diagram*; on "built" (12.44 s) a faint copy of the site page shows beneath it, then fades. On "nobody" (14.08 s) the empty tray slides away, and on "now" (15.44 s) the plan settles, finished.
- s4 (16.80 s): on "unnamed" (17.84 s) the site page returns small at the side with two grey boxes still unread; on "names." (19.60 s) their labels sharpen: `SENSOR` lights on "sensor" (21.36 s) and `ADC` on "A-D-C" (22.48 s), each with a one-word tag, *sensing* and *analog in* (*for example*), on "for." (24.32 s).

---

## S3. The small symbols (~2.5 min) *[pp. 71–73]*

**S3.1: Only a dot joins two wires**
- When two wires simply cross, they are not connected.
- A dot makes a connection: where one wire meets another in a T, the dot says they join.
- A dot where four wires meet is rare: printed small, it's too easy to lose. The rule: only a dot joins two wires.

*Voiceover (recorded, F07, 22.48 s; cues s1 1.76 · s2 5.60 · s3 12.56 · s4 18.56):*
> Now the lines. {s1} When two wires simply cross, they are not connected. {s2} A dot makes a connection: here a wire meets another in a T, and the dot says they join. {s3} You'll seldom see a dot where four wires meet. Printed small, it's too easy to lose. {s4} So the rule is short: only a dot joins two wires.

*Animation, slide S3-1 · Only a dot joins two wires*
- On "lines." (0.56 s) three empty tiles set in a row across the middle of the frame, copper on black.
- **The device: colour flooded into one wire spreads only through a dot.** s1 (1.76 s): on "cross," (3.20 s) tile 1 draws two wires crossing in an X, and gold colour is poured into the horizontal wire from its left end. It runs straight through the crossing and out the far side; the vertical wire stays copper. On "not" (4.24 s) the tag *not connected*.
- s2 (5.60 s): on "dot" (5.76 s) tile 2 draws a solid dot; on "T," (9.76 s) a wire meets another in a T at the dot. Gold poured into the stem reaches the dot and on "join." (11.52 s) floods both arms: *connected*.
- s3 (12.56 s): on "four" (14.16 s) tile 3 draws four wires meeting at a dot. On "Printed" (15.68 s) the tile shrinks to the size of a printed page's detail, and on "small," (16.08 s) the dot can no longer be told from the line ends. On "lose." (17.60 s) a red ✗ and the tag *rare: a dot here is easy to lose*.
- s4 (18.56 s): on "only" (20.24 s) the rule sets under the three tiles: *Only a dot joins two wires*, and on "joins" (21.04 s) tile 2's gold arms pulse once.

**S3.2: The small symbols**
- Everything that isn't a box: capacitors, resistors, inductors, an inverter, an op-amp, diodes, LEDs, switches and buttons; power, ground, connected wires, pull-ups, pull-downs and test points; and the logic gates.
- You don't need most of them yet: know them well enough to ask what a particular resistor is for.
- Three matter to software right away: LEDs, buttons, and pull-ups with their twin, pull-downs.

*Voiceover (recorded, F08, 32.64 s; cues s1 4.24 · s2 12.32 · s3 17.84 · s4 19.52):*
> Then the small symbols: everything that isn't a box. {s1} Capacitors, resistors, inductors, an inverter, an op-amp, diodes, L-E-Ds, switches and buttons. {s2} Power, ground, connected wires, pull-ups, pull-downs and test points. {s3} And the logic gates. {s4} You don't need most of these yet. Know them well enough to ask what a particular resistor is for. But three matter to software right away: L-E-Ds, buttons, and pull-ups, with their twin, pull-downs.

*Animation, slide S3-2 · The small symbols*
- On "symbols:" (0.80 s) an empty two-column symbol card sets on the left half; on "box." (3.28 s) a small slate box icon is shown greyed beside it: *not these*.
- s1 (4.24 s): the left column fills a row at a time as named, slate symbols with copper leads, each with its name: capacitor on "Capacitors," (4.24 s), resistor on "resistors," (5.12 s), inductor on "inductors," (6.04 s), inverter on "inverter," (6.96 s), op-amp on "op-amp," (8.08 s), diode on "diodes," (8.92 s), LED on "L-E-Ds," (9.68 s), switch on "switches" (10.56 s), button on "buttons." (11.28 s).
- s2 (12.32 s): the right column fills the same way: power on "Power," (12.32 s), ground on "ground," (13.04 s), connected wires on "connected" (13.92 s), pull-up on "pull-ups," (14.96 s), pull-down on "pull-downs" (15.68 s), test point on "test" (16.56 s). s3 (17.84 s): on "gates." (18.64 s) a strip below takes AND, OR, NOT, NAND and NOR.
- **The device: a sieve keeps three.** s4 (19.52 s): on "most" (20.16 s) the card tips its symbols into a round soil-framed sieve on the right (*illustration*). On "particular" (23.08 s) one resistor pauses on the mesh with a small string tag *what's this one for?*, then drops through on "resistor" (23.64 s). On "matter" (25.84 s) the sieve shakes; the rest fall through to a grey heap below, and three stay on the mesh, lifting as they are named: the LED on "L-E-Ds," (28.00 s), the button on "buttons," (29.20 s), the pull-up on "pull-ups," (29.92 s), and its twin, the pull-down, beside it on "pull-downs." (31.68 s).

**S3.3: The schematic tells you which pin**
- LEDs, switches and buttons are often wired straight to the processor: an LED on one pin, a button on another.
- The schematic tells you which processor line each one is on: the pin your code writes to light the LED, and the pin it reads for the button.
- When code and board disagree about a pin, the schematic settles it.

*Voiceover (recorded, F09, 22.08 s; cues s1 5.12 · s2 7.36 · s3 9.28 · s4 17.92):*
> L-E-Ds, switches and buttons are often wired straight to the processor. {s1} Here's an L-E-D on one pin. {s2} And a button on another. {s3} The schematic tells you which processor line each one is on: the pin your code writes to light the L-E-D, and the pin it reads for the button. {s4} When code and board disagree about a pin, the schematic settles it.

*Animation, slide S3-3 · The schematic tells you which pin*
- On "processor." (3.92 s) the board's processor (recurring 2) sets centre-left, its pins labelled small; on the right, a blue code card with two lines and two blanks: `light the LED → write pin __` and `read the button → read pin __`.
- s1 (5.12 s): on "L-E-D" (5.60 s) an LED appears off one pin; on "pin." (6.64 s) its copper trace draws from the LED to the pin. s2 (7.36 s): on "button" (7.68 s) a button appears below; on "another." (8.32 s) its trace runs to a different pin.
- **The device: the blanks in the code filled from the schematic.** s3 (9.28 s): on "which" (10.52 s) both traces glow; on "line" (11.28 s) each pin's number lifts off the processor: `13` for the LED, `2` for the button (*for example*). On "writes" (13.84 s) `13` flies into the first blank, and on "light" (14.48 s) the LED lights. On "reads" (16.52 s) `2` flies into the second blank, and on "button." (17.04 s) the button's line pulses gold once.
- s4 (17.92 s): on "disagree" (19.04 s) the first line's `13` flickers to a wrong `12` while the trace still points to 13; on "settles" (21.28 s) the trace glows, `12` is struck through in red and `13` returns.

**S3.4: Pull-up, pull-down, floating**
- A pull-up is a resistor from a processor pin to power: with nothing driving the pin, it pulls it high. It is weak on purpose (a high resistance), so when the processor drives the pin low, the processor wins; let go, and it's back to high.
- A pull-up gives a line a default; many processors have them built in. A pull-down goes to ground instead, and its default is low.
- With neither, the line is floating (hi-Z, high impedance, tri-stated): read it, and you might get either value. The snippet has one: `R1`, a 100K resistor from a processor pin to ground, a pull-down.

*Voiceover (recorded, F10, 42.72 s; cues s1 6.72 · s2 13.44 · s3 20.64 · s4 25.04 · s5 34.08):*
> Pull-ups are resistors from a processor pin to power. With nothing driving the pin, they pull it high. {s1} They're weak on purpose, a high resistance, so when the processor drives the pin low, the processor wins. {s2} Let go, and it's back to high. A pull-up gives a line a default, and many processors have them built in. {s3} A pull-down goes to ground instead, and its default is low. {s4} With neither, the line is floating, also called hi-Z, high impedance, or tri-stated. Read it, and you might get either value. {s5} And the schematic had one: R-one, a hundred-K resistor from a processor pin to ground. A pull-down, found in the wild.

*Animation, slide S3-4 · Pull-up, pull-down, floating*
- **The device: the pin as a bead on a rail, tethered by a spring.** On "Pull-ups" (0.00 s) a tall vertical rail sets in the centre, *power · high* at its top and *ground · low* at its bottom; a gold bead on it is the pin's level, with a readout window beside it. On "power." (2.72 s) a thin copper zig-zag spring (the resistor) hooks from the bead to the top. On "pull" (5.52 s) the spring draws the bead up, and on "high." (5.84 s) the readout shows `1`.
- s1 (6.72 s): on "weak" (7.00 s) the spring thins, tagged *weak: a high resistance*. On "drives" (10.48 s) a thick blue bar from the processor's side clamps the bead and drags it down, the spring stretching long; on "low," (11.28 s) the readout shows `0`; on "wins." (12.56 s) the bar holds it there.
- s2 (13.44 s): on "Let" (13.44 s) the bar lets go; on "back" (14.68 s) the spring pulls the bead up, and on "high." (14.96 s) the readout returns to `1`. On "default," (17.52 s) a tag *default: high*. On "built" (19.64 s) the spring folds inside a processor outline drawn round the top of the rail: *built in*.
- s3 (20.64 s): on "pull-down" (20.92 s) the spring unhooks and re-anchors to the bottom of the rail; on "ground" (22.00 s) the bead slides down, and on "low." (24.16 s) the readout shows `0`, tag *default: low*.
- s4 (25.04 s): on "neither," (25.28 s) the spring dissolves. On "floating," (26.48 s) the bead drifts loose on the rail and the readout window turns to `speckle`: grey noise in which `0` and `1` surface and sink. The three other names set under the rail as said: *hi-Z* on "hi-Z," (28.00 s), *high impedance* on "impedance," (29.12 s), *tri-stated* on "tri-stated." (30.24 s). On "either" (32.72 s) the speckle peaks, and on "value." (33.04 s) it fades, leaving the readout blank: *?*.
- s5 (34.08 s): on "schematic" (34.32 s) the site page (recurring 1) slides in on the right, dimmed; on "R-one," (35.92 s) one small resistor in it lights, `R1`, with `100K` on "hundred-K" (37.04 s); on "ground." (39.44 s) its lower lead is traced to a ground symbol. On "wild." (42.00 s) a string tag hangs on it: *a pull-down*.

**S3.5: Pause: what does the button pin read?**
- A pin called *button*, a pull-up to power, and a button from the pin to ground. What does the pin read with the button up? And pressed?
- Up: nothing drives the line, so the pull-up holds it high. Pressed: the button ties the pin to ground, and the weak pull-up loses: low.
- A press reads as a zero, and the schematic is where your code learns that.

*Voiceover (recorded, F11, 30.11 s; cues s1 13.87 · s2 13.87 · s3 18.67 · s4 25.07; pause 9.87–13.87):*
> Try one. A pin called button, a pull-up to power, and a button from the pin to ground. What does the pin read with the button up? And pressed? {s1} `<gap 4>` {s2} Up: nothing drives the line, so the pull-up holds it high. {s3} Pressed: the button ties the pin to ground, and the weak pull-up loses. Low. {s4} So a press reads as a zero, and the schematic is where your code learns that.

*Animation, slide S3-5 · Pause: what does the button pin read?*
- The circuit builds in the left two-thirds as it is said: a processor pin labelled `BUTTON` on "pin" (1.20 s); a pull-up from it to a power arrow on "pull-up" (2.88 s); a button from the pin down to a ground symbol on "button" (4.32 s), reaching ground on "ground." (5.44 s). On "What" (6.48 s) the question sets below: *Button up: the pin reads? Pressed?*, with two empty answer slots.
- On "pressed?" (9.28 s) everything holds; the countdown ring (recurring 5) runs from 9.87 s to 13.87 s in the top-right corner, and nothing else moves.
- **The device: the one current path, lit only when the button closes.** s2 (13.87 s): on "Up:" (13.87 s) the button is drawn open; on "nothing" (14.83 s) the wire below the pin stays dark, with no path to ground; on "holds" (17.23 s) the pin's node turns gold and slot 1 fills, `high`, on "high." (17.71 s).
- s3 (18.67 s): on "Pressed:" (18.67 s) the button closes. On "ties" (20.35 s) a path lights from the power arrow through the pull-up, the pin and the button into ground, with gold dashes moving along it; on "ground," (21.43 s) the pin's node, now joined to ground, drops dark. On "loses." (22.91 s) the pull-up is tagged *weak: loses*, and on "Low." (24.03 s) slot 2 fills, `low`.
- s4 (25.07 s): on "zero," (26.88 s) a blue caption sets under the slots: *pressed = 0*. On "learns" (28.99 s) the caption slides onto a small blue code card, *your code*.

---

## S4. Practice: an Arduino (~2.8 min) *[pp. 73–76]*

**S4.1: An Arduino, as three boxes**
- A real board, an Arduino: for many people the first hardware they ever program. Its design is open, so its schematic is public.
- Its block diagram has three boxes. Bottom right, the microcontroller you program, with its I/O pins in a box of their own, because those pins are what the board is for.
- Bottom left, USB to serial: it translates between your computer and the microcontroller, for loading new code and for printouts; drawn big because it takes that much room on the schematic. Across the top, power: USB, a DC wall adapter, or both at once, so the power section is more complicated than usual.

*Voiceover (recorded, F12, 43.12 s; cues s1 10.64 · s2 13.36 · s3 21.20 · s4 33.60):*
> Time to practise on a real board: an Arduino, for many people the first hardware they ever program. Its design is open, so its schematic is public. {s1} Its block diagram has three boxes. {s2} Bottom right, the microcontroller you program, with its I-O pins in a box of their own, because those pins are what the board is for. {s3} Bottom left, U-S-B to serial. It translates between your computer and the microcontroller, for loading new code and for printouts. It's drawn big because it takes that much room on the schematic. {s4} And across the top, power. You can plug in U-S-B, a DC wall adapter, or both at once, so the power section is more complicated than usual.

*Animation, slide S4-1 · An Arduino, as three boxes*
- On "Arduino," (2.80 s) a flat slate board sets centre: a USB socket and a round power jack on its left edge, two rows of copper header pins along its top and bottom, no logo. On "open," (7.92 s) a copper-on-black schematic sheet slides out from under it, and on "public." (9.68 s) it lies beside the board.
- **The device: three plots pegged out with string over the board.** s1 (10.64 s): on "three" (12.00 s) string pegs drop at the corners of three regions over the board, and on "boxes." (12.32 s) string runs taut round each (*illustration*).
- s2 (13.36 s): on "microcontroller" (14.40 s) the bottom-right plot fills slate and takes the label *microcontroller*; on "I-O" (16.64 s) a narrow plot is pegged along its right edge, and on "pins" (17.04 s) it fills copper: *I/O pins*. On "for." (20.48 s) the header pins under it glow.
- s3 (21.20 s): on "U-S-B" (22.24 s) the bottom-left plot fills teal: *USB to serial*. On "translates" (24.32 s) a laptop icon appears outside the board's left edge, linked to the plot; on "code" (28.00 s) a blue chip of code travels in through the plot to the microcontroller, and on "printouts." (28.72 s) a line of text travels back out to the laptop. On "big" (30.40 s) the teal plot's string stretches outward to show its size, tag *drawn as big as its share of the schematic*.
- s4 (33.60 s): on "power." (34.96 s) the top plot fills gold: *power*. On "U-S-B," (36.72 s) a USB plug enters the socket; on "adapter," (38.40 s) a barrel plug enters the jack (*a DC wall adapter*, no voltage given); on "both" (39.28 s) both stay in. On "complicated" (41.72 s) two more pegs are driven into the power plot and its string bends round them: more corners than usual.

**S4.2: Coloured pencils**
- The schematic, simplified, with the passive parts faded out: print it and get out some coloured pencils.
- Bottom right, the microcontroller, and at the far right the header pins it feeds: the blue box. To the left, a second chip and the USB connector `X2`: USB to serial.
- Find the connector marked `POWER`: everything above it is power. Lift the outlines off the page, and they're the block diagram.

*Voiceover (recorded, F13, 27.28 s; cues s1 7.04 · s2 13.24 · s3 19.60 · s4 22.00 · s5 24.00):*
> Here's the schematic, simplified, with the passive parts faded out. Print it, and get out some coloured pencils. {s1} Bottom right, the microcontroller, and at the far right the header pins it feeds: the blue box. {s2} To the left, a second chip and the U-S-B connector, X-two: U-S-B to serial. {s3} Now find the connector marked power. {s4} Everything above it is power. {s5} Lift the outlines off the page, and they're the block diagram.

*Animation, slide S4-2 · Coloured pencils*
- On "schematic," (0.40 s) a simplified redraw of the Arduino schematic fills the frame in landscape, copper on black: chip boxes slate with their real part numbers, `ATMEGA16U2-MU(R)` left of centre and `ATMEGA328P-PU` right of centre. On "passive" (2.52 s) the small parts fade to faint grey ticks. On "pencils." (6.00 s) three pencils, blue, teal and gold, lie along the bottom edge.
- **The device: pencil hatching, then only the outlines lifted off.** s1 (7.04 s): on "microcontroller," (8.00 s) the blue pencil starts hatching round `ATMEGA328P-PU`; on "header" (10.56 s) the hatching extends to the header rows `IOH`, `AD` and `IOL` at the far right; on "blue" (12.12 s) the blue region closes.
- s2 (13.24 s): on "second" (14.16 s) the teal pencil hatches round `ATMEGA16U2-MU(R)`; on "X-two:" (16.64 s) it takes in `X2` at the far left; on "serial." (18.56 s) the teal region closes.
- s3 (19.60 s): on "find" (19.84 s) the gold pencil hovers; on "power." (21.04 s) the 8-pin `POWER` header above `ATMEGA328P-PU` pulses. s4 (22.00 s): on "above" (22.48 s) the gold hatching sweeps over everything above it (the jack, the regulators, the op-amp and transistor) and closes.
- s5 (24.00 s): on "Lift" (24.00 s) the three hatched regions run through `outline` and are stripped to their edges: blue, teal and gold lines with nothing inside. On "page," (25.04 s) the three outlines lift off the schematic, which dims, and on "block" (26.16 s) they snap square into the three-box block diagram of S4.1.

**S4.3: Pause: which chip runs your code?**
- Two big chips: an ATmega328P beside the header pins, and an ATmega16U2 beside the USB connector. Which one runs your program, and what's the other one for?
- The 328P runs your code: its pins go straight out to the headers. The 16U2 talks USB to the connector on one side; on the other, two serial wires run through small resistors to the 328P's receive and transmit pins.
- USB in, serial out: a whole second microcontroller, doing the job of a cable.

*Voiceover (recorded, F14, 40.10 s; cues s1 16.74 · s2 16.74 · s3 22.05 · s4 26.42; pause 12.75–16.74):*
> Two big chips: an ATmega three-two-eight-P beside the header pins, and an ATmega sixteen-U-two beside the U-S-B connector. Which one runs your program, and what's the other one for? {s1} `<gap 4>` {s2} The three-two-eight-P runs your code. Its pins go straight out to the headers. {s3} The sixteen-U-two talks U-S-B to the connector on one side. {s4} On the other, two serial wires run through small resistors to the three-two-eight-P's receive and transmit pins. U-S-B in, serial out: a whole second microcontroller, doing the job of a cable.

*Animation, slide S4-3 · Pause: which chip runs your code?*
- On "chips:" (0.64 s) the simplified schematic returns with everything dimmed but the two big chips. On "three-two-eight-P" (2.40 s) `ATMEGA328P-PU` lights, and on "header" (4.00 s) the header rows beside it; on "sixteen-U-two" (5.92 s) `ATMEGA16U2-MU(R)` lights, and on "U-S-B" (7.76 s) `X2` beside it. On "Which" (9.52 s) the question sets along the bottom: *Which one runs your program? What is the other one for?*
- On "for?" (12.32 s) everything holds; the countdown ring (recurring 5) runs from 12.75 s to 16.74 s in the top-right corner, and nothing else moves.
- s2 (16.74 s): on "three-two-eight-P" (16.90 s) `ATMEGA328P-PU` fills blue: *your program*. On "pins" (19.62 s) its copper traces light outward, and on "headers." (21.46 s) they reach the header rows.
- **The device: one byte's journey, changing its wire form at the 16U2.** s3 (22.05 s): on "sixteen-U-two" (22.22 s) `ATMEGA16U2-MU(R)` fills teal. On "talks" (23.38 s) a small lilac byte enters at `X2` and travels in along a pair of mirrored lines, `D+` and `D−`; on "connector" (24.82 s) it reaches the 16U2.
- s4 (26.42 s): on "two" (27.30 s) the byte leaves the 16U2's other side as a single square-wave wire: the nets `M8RXD` and `M8TXD` light. On "resistors" (29.42 s) it passes the two 1K resistors `RN4B` and `RN4A`; on "receive" (31.30 s) it arrives at the 328P's `(RXD)PD0`, and on "transmit" (32.02 s) an answer leaves `(TXD)PD1` back to the 16U2. Tags set on "in," (34.26 s), *USB in*, and on "out:" (35.38 s), *serial out*. On "whole" (36.50 s) a faint USB-to-serial cable silhouette lies over the 16U2, and on "cable." (39.33 s) it settles: *a second microcontroller, doing a cable's job*.

**S4.4: What else is on the board**
- LEDs: the triangle with two arrows. Their names carry their colours: `L`, `TX` and `RX` are yellow, `ON` is green.
- Above the chips, `ICSP` and `ICSP1`: connectors for programming the chips in manufacturing.
- In the power section, an op-amp and a transistor: the circuit that lets USB and a wall adapter share. Knowing what it's for is enough.

*Voiceover (recorded, F15, 29.68 s; cues s1 1.52 · s2 12.32 · s3 20.64):*
> What else is here? {s1} L-E-Ds: the triangle with two arrows. Their names carry their colours: L, T-X and R-X are yellow, ON is green. {s2} Above the chips, I-C-S-P and I-C-S-P-one: connectors for programming the chips in manufacturing. {s3} And in the power section, an op-amp and a transistor: the circuit that lets U-S-B and a wall adapter share. Knowing what it's for is enough.

*Animation, slide S4-4 · What else is on the board*
- On "here?" (0.72 s) the simplified schematic returns under a thin soil-coloured film: still unread; the finds tray (recurring 3) waits empty along the bottom.
- **The device: a soft brush clears three small finds.** s1 (1.52 s): on "L-E-Ds:" (1.52 s) a brush sweeps a small patch clear, uncovering the four LED symbols. On "triangle" (3.52 s) one symbol's triangle brightens, and on "arrows." (4.56 s) its two small arrows. On "names" (5.76 s) the four names sharpen, and each takes its colour as said: `L` on "L," (7.60 s), `TX` on "T-X" (8.00 s), `RX` on "R-X" (9.12 s), all yellow on "yellow," (9.84 s); `ON` on "ON" (10.72 s), green on "green." (11.36 s). The four lift into the tray with the tag *LEDs: colour in the name*.
- s2 (12.32 s): on "Above" (12.32 s) the brush clears a patch above the chips; `ICSP` lights on "I-C-S-P" (13.52 s) and `ICSP1` on "I-C-S-P-one:" (15.44 s), two 6-pin blocks. On "manufacturing." (19.36 s) they go into the tray, tag *factory programming*.
- s3 (20.64 s): on "power" (20.96 s) the brush clears a patch in the power area; the op-amp triangle lights on "op-amp" (22.24 s) and the transistor on "transistor:" (23.04 s). On "share." (26.96 s) both go into the tray, tag *lets USB and the adapter share*. On "enough." (28.96 s) the brush is set down.

**S4.5: The datasheet, briefly**
- The microcontroller's datasheet is long, but it has a shape: two dense pages of summary; pin descriptions; similar processors; the AVR core, which the compiler mostly hides; the memories (flash, RAM and EEPROM); then one chapter per peripheral.
- The vendor also publishes reference manuals, errata, and app notes, like one on ADC basics. They want to sell chips: use it.

*Voiceover (recorded, F16, 28.48 s; cues s1 4.32 · s2 6.64 · s3 8.08 · s4 9.68 · s5 13.20 · s6 16.80 · s7 19.28):*
> The microcontroller's datasheet is long, but it has a shape. {s1} Two dense pages of summary. {s2} Pin descriptions. {s3} Similar processors. {s4} The A-V-R core, which the compiler mostly hides. {s5} The memories: flash, ram and E-E-prom. {s6} Then one chapter per peripheral. {s7} The vendor also publishes reference manuals, errata, and app notes, like one on A-D-C basics. They want to sell chips. Use it.

*Animation, slide S4-5 · The datasheet, briefly*
- On "datasheet" (1.24 s) a tall slate document sets at the left, *datasheet*; on "long," (1.84 s) it is shown thick.
- **The device: the datasheet as a trench section, its chapters as strata.** On "shape." (3.44 s) a deep trench section draws itself to its right, an empty soil-coloured cut with a string datum line along its top (*illustration*). The layers lay down from the top in reading order, each with its label at the side: s1 a thin, dense band on "summary." (5.68 s), *summary (2 dense pages)*; s2 on "Pin" (6.64 s), *pin descriptions*; s3 on "Similar" (8.08 s), *similar processors*.
- s4 (9.68 s): on "A-V-R" (9.84 s) a darker, hatched band, *AVR core*; on "hides." (12.32 s) it sinks a shade darker under a blue tag *the compiler mostly hides this*.
- s5 (13.20 s): on "memories:" (13.40 s) a band split in three: *flash* on "flash," (14.44 s), *RAM* on "ram" (15.04 s), *EEPROM* on "E-E-prom." (15.60 s). s6 (16.80 s): on "peripheral." (18.16 s) the deepest, thickest layer splits into many thin bands, *one chapter per peripheral*.
- s7 (19.28 s): beside the trench, three small find bags are laid out as named: *reference manuals* on "reference" (20.88 s), *errata* on "errata," (21.96 s), *app note: ADC basics* on "A-D-C" (24.40 s). On "Use" (27.76 s) a bracket spans the whole section: *use it*.

---

## S5. Keep your board safe (~1.6 min) *[pp. 76–77]*

**S5.1: The board is the only one you have**
- Once the board is on your desk, the first danger is you: take off a fleece on a dry day and you carry a charge; one touch, and a static zap can damage the board.
- Ask your hardware engineer for what keeps a board safe: standoffs lift it off the desk; the bag it came in is probably antistatic, so carry it in that; an antistatic mat is cheap and claims part of the desk for hardware, and even without the wrist strap it beats a falling book.
- Spilled coffee runs under the board, not into it.

*Voiceover (recorded, F17, 32.64 s; cues s1 4.48 · s2 8.40 · s3 11.96 · s4 17.68 · s5 21.76 · s6 29.36):*
> Now the board is on your desk, and the first danger is you. {s1} Take off a fleece on a dry day, and you're carrying a charge. {s2} One touch, and a static zap can damage the board. {s3} Ask your hardware engineer for what keeps a board safe. Standoffs lift it off the desk. {s4} The bag it came in is probably antistatic: carry it in that. {s5} An antistatic mat is cheap, and claims part of your desk for hardware. Even without the wrist strap, it beats a falling book. {s6} And spilled coffee runs under the board, not into it.

*Animation, slide S5-1 · The board is the only one you have*
- On "board" (0.48 s) the board (recurring 2) lies on a plain desk line across the lower half; on "desk," (1.36 s) the desk takes a faint wood-grey edge. On "danger" (2.64 s) a small rose marker blinks over the board's header pins, and on "you." (3.52 s) it holds.
- s1 (4.48 s): on "fleece" (4.96 s) a flat fleece-jacket icon, with no wearer, drops in at the upper left; on "dry" (5.60 s) a few small `+` marks gather on it, and by "charge." (7.36 s) it is crowded with them.
- **The device: the static zap.** s2 (8.40 s): on "touch," (8.56 s) a `lightning` arc jumps from the fleece to one header pin, white-blue with a rose strike point, and the `+` marks drain out of the fleece; on "zap" (9.84 s) the arc is gone. On "damage" (10.56 s) the pin it hit darkens with a small scorch, and on "board." (11.08 s) a red ✗ sets beside it.
- s3 (11.96 s): the scorch clears and the board is whole again; the desk scene builds round it, each item with a two-word tag. On "safe." (14.40 s) a soft outline is drawn round the board. On "Standoffs" (15.36 s) four small posts appear at its corners, and on "lift" (16.08 s) they raise it off the desk: *off the desk*.
- s4–s6 (17.68 s): on "bag" (17.84 s) a grey antistatic bag sets beside it, and on "antistatic:" (19.40 s) it takes the tag *carry it in this*. On "mat" (22.56 s) a dark mat slides under the board and its standoffs: *hardware lives here*. On "wrist" (26.72 s) a strap is draped on the mat's edge, unplugged. On "falling" (28.20 s) a book drops at the mat's edge and on "book." (28.64 s) lands flat, short of the board. On "spilled" (29.52 s) a coffee cup tips at the far side; on "under" (30.64 s) the spill runs beneath the raised board, and on "not" (31.72 s) it stops past it, the board dry.

**S5.2: Wires, connectors, an off switch**
- Small habits save hours: ask for rework wires to be glued down as well as soldered (broken ones eat days); if a connector isn't keyed, photograph the right way round.
- Power the hardware from a strip you can switch off, not the one your computer is on: one switch stops everything.
- Know where the fire extinguisher is, though usually it isn't flames: it's a little puff of smoke, and a board that no longer works.

*Voiceover (recorded, F18, 29.12 s; cues s1 2.80 · s2 9.04 · s3 13.20 · s4 20.80 · s5 23.20):*
> Small habits save hours. {s1} Ask for rework wires to be glued down as well as soldered: broken ones eat days. {s2} If a connector isn't keyed, photograph the right way round. {s3} Power the hardware from a strip you can switch off, not the one your computer is on: one switch stops everything. {s4} Know where the fire extinguisher is. {s5} Though usually it isn't flames. It's a little puff of smoke, and a board that no longer works.

*Animation, slide S5-2 · Wires, connectors, an off switch*
- On "habits" (0.48 s) the board (recurring 2) sets in the upper middle; on "hours." (1.60 s) four small empty slots line up beside it for the four habits.
- s1 (2.80 s): on "rework" (3.36 s) a thin copper rework wire arcs across the board between two pins; on "glued" (4.48 s) small blobs of glue set along it, and on "soldered:" (5.76 s) its two ends get solder dots: slot 1, *glued and soldered*. On "broken" (6.72 s) a ghost of the same wire without glue lifts and snaps at one end, and on "days." (7.84 s) the ghost fades.
- s2 (9.04 s): on "connector" (9.28 s) a plug hovers over a header; on "keyed," (10.08 s) it turns end for end and fits either way. On "photograph" (10.92 s) a small snapshot thumbnail of the plug in place pins beside the header, and on "round." (12.08 s) slot 2 fills, *note the right way round*.
- **The device: one switch darkens all the hardware.** s3 (13.20 s): on "Power" (13.20 s) two power strips set along the bottom: on "strip" (14.56 s) the left one feeds the board, a bench supply and a scope, and on "switch" (15.04 s) its big switch lights; on "computer" (16.64 s) the right one feeds a laptop. On "stops" (18.80 s) the switch flips; on "everything." (19.28 s) every light on the board, the supply and the scope goes dark together while the laptop's screen stays lit: slot 3, *one switch stops everything*. The switch flips back.
- s4 (20.80 s): on "extinguisher" (21.76 s) a flat extinguisher icon sets in the corner: slot 4. s5 (23.20 s): on "flames." (24.48 s) a small flame icon is crossed out in grey; on "puff" (25.92 s) a little grey puff of smoke rises from the board's second chip, and on "board" (27.68 s) the board's power LED goes out, and stays out on "works." (28.88 s).

**S5.3: Ask for a spare, or two**
- Early boards often have manufacturing faults, and solder joints are hard to test. If a test fails on board one, try board two. If it passes, which board is wrong?
- A third breaks the tie: if it fails too, board two is the odd one out.
- Tests should pass on more than one board, and once things work, yours is the board taken away for demos. And, unspoken: you might damage the first one.

*Voiceover (recorded, F19, 31.68 s; cues s1 2.80 · s2 10.48 · s3 15.00 · s4 20.40 · s5 27.92):*
> Ask for a spare board, or two. {s1} Early boards often have manufacturing faults, and solder joints are hard to test. So if a test fails on board one, {s2} try board two. If it passes, which board is wrong? {s3} A third breaks the tie: if it fails too, board two is the odd one out. {s4} Also, tests should pass on more than one board, and once things work, yours is the board taken away for demos. {s5} And, unspoken: you might damage the first one.

*Animation, slide S5-3 · Ask for a spare, or two*
- On "spare" (0.64 s) a second copy of the board (recurring 2) slides in beside the first, and on "two." (1.92 s) a third, numbered *1*, *2*, *3*.
- s1 (2.80 s): on "manufacturing" (4.36 s) a magnified ring over board 1 shows its rows of solder joints; on "joints" (6.24 s) one joint looks dull, and on "test." (7.20 s) a grey *?* sits on it: *hard to test*. The ring closes.
- **The device: a balance beam that only tips when the third board lands.** On "fails" (8.96 s) a plain balance beam sets on a pivot in the lower half (*illustration*); on "one," (9.84 s) board 1 lands on the left pan with a red ✗ and the beam tips left. s2 (10.48 s): on "two." (11.04 s) board 2 lands on the right pan; on "passes," (12.52 s) it takes a green ✓ and the beam swings back to level. On "wrong?" (13.92 s) a *?* hangs over the pivot.
- s3 (15.00 s): on "third" (15.28 s) board 3 lifts over the beam; on "fails" (17.04 s) it takes a red ✗ and lands on the left pan beside board 1; the beam tips left and stays. On "odd" (18.96 s) board 2, alone and high on the right, is ringed: *the odd one out*.
- s4 (20.40 s): on "more" (22.16 s) the beam fades and boards 2 and 3 move up beside board 1, all three under one test line; on "demos." (26.80 s) board 1 lifts away to a flat stand at the edge, tagged *demo*. s5 (27.92 s): on "unspoken:" (28.56 s) the demo stand fades and board 1 returns; on "damage" (30.44 s) a small faint crack draws across its corner, and on "first" (30.96 s) board 2 slides into its place: *the spare*.

---

## S6. Your own toolbox (~0.5 min) *[p. 77]*

**S6.1: Your own toolbox**
- A toolbox of your own gives you some independence, and makes small changes safer.
- Needle-nose pliers, two pairs of tweezers, a box cutter, a digital multimeter; electrical tape, a wire stripper, permanent markers, screwdrivers; a flashlight, a magnifying glass, safety glasses, cable ties.
- Not counting the jumper wires, adapters and half-dead batteries that collect at the bottom. Then you can move a jumper yourself, and pliers are kinder to a board than fingers.

*Voiceover (recorded, F20, 31.60 s; cues s1 6.00 · s2 12.08 · s3 16.72 · s4 21.76 · s5 27.04):*
> Get a toolbox of your own. It gives you some independence, and makes small changes safer. {s1} Needle-nose pliers, two pairs of tweezers, a box cutter, and a digital multimeter. {s2} Electrical tape, a wire stripper, permanent markers, and screwdrivers. {s3} A flashlight, a magnifying glass, safety glasses, and cable ties. {s4} Not counting the jumper wires, adapters and half-dead batteries that collect at the bottom. {s5} Then you can move a jumper yourself, and pliers are kinder to a board than fingers.

*Animation, slide S6-1 · Your own toolbox*
- On "toolbox" (0.32 s) a heading sets, *your own toolbox*, over a rolled-up canvas tool roll, tied with string, lying across the frame (*illustration*). On "independence," (2.48 s) the string unties; on "safer." (4.72 s) the roll's end lifts.
- **The device: the tool roll unrolled, four pockets at a time.** s1 (6.00 s): the roll unrolls one section, four pockets, and each tool slides into its pocket as named, flat slate icons with labels: pliers on "Needle-nose" (6.00 s); two tweezers on "tweezers," (8.00 s), tagged *one as pliers, one as tweezers*; a box cutter on "box" (9.20 s); a multimeter on "multimeter." (10.80 s), which glows faintly gold.
- s2 (12.08 s): the next section unrolls: tape on "Electrical" (12.08 s), a wire stripper on "stripper," (13.60 s), markers on "markers," (15.04 s), screwdrivers on "screwdrivers." (15.44 s). s3 (16.72 s): the last: a flashlight on "flashlight," (17.12 s), a magnifier on "magnifying" (17.88 s), safety glasses on "safety" (19.28 s), cable ties on "cable" (20.52 s). Twelve pockets, three rows of four.
- s4 (21.76 s): from the roll's far end a small grey heap tumbles out below it, item by item: jumper wires on "jumper" (22.44 s), an adapter on "adapters" (23.36 s), a battery on "half-dead" (24.32 s) whose gauge reads nearly empty on "batteries" (24.80 s).
- s5 (27.04 s): the board (recurring 2) slides in under the roll; on "move" (27.52 s) the pliers lift out of their pocket and on "jumper" (27.76 s) grip a tiny jumper on the board's header, and on "yourself," (28.16 s) move it one position over. On "kinder" (29.84 s) the jumper seats with a small green ✓.

---

## S7. The multimeter (~1.5 min) *[pp. 77–78]*

**S7.1: Voltage: is it even powered?**
- If you get one tool, get a digital multimeter: a cheap one costs about a good lunch. You need three positions on its dial; the first is volts.
- Black probe on ground, red on the processor's power pin: 3.3 volts, it's powered. Move to another chip: zero, so that's where to start looking.
- Most of the time that's the question: is it even powered? Zero to 20 volts in tenths, and zero to 2 volts in hundredths, covers it.

*Voiceover (recorded, F21, 30.72 s; cues s1 8.56 · s2 10.40 · s3 17.12 · s4 21.60):*
> If you get one tool, get a digital multimeter. A cheap one costs about a good lunch. You need three positions on its dial. {s1} The first is volts. {s2} Black probe on ground, red on the processor's power pin: 3.3 volts. It's powered. {s3} Move to another chip: zero. That's where to start looking. {s4} Most of the time, that's the question: is it even powered? Zero to 20 volts in tenths, and zero to 2 volts in hundredths, covers it.

*Animation, slide S7-1 · Voltage: is it even powered?*
- On "multimeter." (2.48 s) a slate meter sets on the left: a gold seven-segment readout and a round dial; the board (recurring 2) lies on the right. On "lunch." (5.20 s) a small price tag hangs from the meter with a flat lunch-plate icon on it. On "three" (6.56 s) three dial positions light, `V`, `Ω` with a beep mark, `mA`; on "dial." (7.72 s) the other markings dim.
- s1 (8.56 s): on "volts." (9.52 s) the dial clicks to `V`.
- **The device: the red probe's landings, and a marker flag where the voltage is missing.** s2 (10.40 s): on "Black" (10.40 s) the black lead swings over, and on "ground," (11.20 s) its probe lands on a ground pin, which takes a small ground symbol. On "red" (12.08 s) the red lead lifts; on "pin:" (13.52 s) it lands on the processor's power pin, and the readout rolls up from `0.0` to `3.3` on "3.3" (14.40 s). On "powered." (16.36 s) the processor takes a green ✓ *powered*.
- s3 (17.12 s): on "Move" (17.12 s) the red probe lifts and on "chip:" (17.84 s) lands on the second chip's power pin; on "zero." (18.80 s) the readout falls to `0.0`. On "start" (20.40 s) a small string-white marker flag is pushed into the board beside that chip, as a dig marks a find: *no power: start here*.
- s4 (21.60 s): on "powered?" (24.56 s) the question sets under the meter, *is it even powered?* On "Zero" (25.68 s) the readout shows its first range, `0.0–20.0 V`, on "tenths," (27.04 s); then its second, `0.00–2.00 V`, on "hundredths," (29.28 s).

**S7.2: Continuity: is it connected?**
- The second position is resistance, with the beep: are these two points connected?
- Turn the board off first: the meter pushes a small current through the probes, safe on an unpowered board, risky on a powered one.
- Probes together: a beep, so the beeper works. One end of a cable, then the matching pin at the other end: beep, connected. A cracked trace: silence. Don't slide a probe along a row of pins hunting for the beep: that touches three points, and can bend a pin. Two points only, gently.

*Voiceover (recorded, F22, 36.72 s; cues s1 7.12 · s2 16.24 · s3 20.24 · s4 25.28 · s5 27.76):*
> The second position is resistance, with the beep. You'll use it to ask: are these two points connected? {s1} Turn the board off first. The meter pushes a small current through the probes: safe on an unpowered board, risky on a powered one. {s2} Touch the probes together: a beep, so the beeper works. {s3} One end of a cable, then the matching pin at the other end. Beep: connected. {s4} A cracked trace: silence. {s5} And don't slide a probe along a row of pins hunting for the beep. That touches three points, and can bend a pin. Two points only, gently.

*Animation, slide S7-2 · Continuity: is it connected?*
- On "resistance," (1.36 s) the meter's dial clicks to `Ω`; on "beep." (2.72 s) its beep mark lights. On "points" (5.68 s) the two probe tips hover apart over the board, and on "connected?" (6.28 s) the question sets: *are these two points connected?*
- s1 (7.12 s): on "off" (7.92 s) the board's power LED goes out and a gold banner sets over it: *board OFF*. On "current" (10.48 s) a faint gold arrow runs out of one probe and back into the other. On "unpowered" (12.96 s) a green ✓ beside the banner; on "powered" (15.04 s) a ghost of the board with its LED lit takes a red ✗, *risky*, and fades.
- **The device: the beep track, a strip that records what the meter hears.** Along the bottom of the frame a gold strip runs left to right like a sound recording, flat while the meter is silent (*illustration*). s2 (16.24 s): on "Touch" (16.24 s) the probe tips meet; on "beep," (18.04 s) a short gold burst draws on the strip, tagged *the beeper works* on "works." (19.28 s).
- s3 (20.24 s): on "cable," (20.80 s) a cable lies across the frame and one probe touches one end; on "matching" (21.76 s) the other probe touches the pin at the far end. On "Beep:" (23.68 s) a second burst draws on the strip, and on "connected." (24.60 s) the cable takes a green ✓.
- s4 (25.28 s): on "cracked" (25.44 s) a trace on the board shows a hairline crack and the probes land either side of it; on "silence." (26.80 s) the strip runs on flat, and the crack takes a red ✗ *broken*.
- s5 (27.76 s): on "slide" (28.40 s) a ghost probe starts to slide along a row of header pins, and on "hunting" (30.24 s) the strip stutters with ragged bursts. On "three" (32.44 s) the slide freezes with the tip across three pins at once, red ✗; on "bend" (33.48 s) one pin leans. On "Two" (34.64 s) the ghost vanishes and the two real probes rest on exactly two points: *two points only, gently*.

**S7.3: Current: how much does it draw?**
- The third position is current, in milliamps: in the supply line, it shows how much the whole system draws.
- Meters that read nanoamps cost far more, and very low-power work needs more than a meter anyway. Milliamps is enough.
- Three positions, three questions: is it powered, is it connected, how much does it draw?

*Voiceover (recorded, F23, 22.08 s; cues s1 3.52 · s2 7.60 · s3 15.60):*
> The third position is current, in milliamps. {s1} In the supply line, it shows how much the whole system draws. {s2} Meters that read nanoamps cost far more, and very low-power work needs more than a meter anyway. Milliamps is enough. {s3} Three positions, three questions: is it powered, is it connected, how much does it draw?

*Animation, slide S7-3 · Current: how much does it draw?*
- On "current," (1.28 s) the dial clicks to `mA`; on "milliamps." (2.24 s) the readout's unit changes to `mA`.
- **The device: the meter spliced into the supply line.** s1 (3.52 s): on "supply" (3.76 s) a copper supply line runs from a power source at the left to the board (recurring 2) at the right, with gold dots of current flowing along it. On "line," (4.24 s) the line opens with a small gap and the flow stops; the meter's two leads close the gap, and the flow resumes, now passing in at one lead and out at the other. On "whole" (5.76 s) the board lights up, and on "draws." (6.48 s) the readout counts to `42 mA` (*for example*).
- s2 (7.60 s): on "nanoamps" (8.48 s) a second meter with an `nA` dial appears beside the first; on "cost" (9.20 s) its price tag grows tall, and on "far" (9.60 s) taller. On "low-power" (11.04 s) it greys out with the tag *very low power needs more than a meter anyway*. On "Milliamps" (13.84 s) the first meter brightens again, and on "enough." (14.56 s) the dearer one slides away.
- s3 (15.60 s): on "Three" (15.60 s) the meter's three dial positions light together; each takes its question as said: `V` *is it powered?* on "powered," (18.72 s), `Ω` *is it connected?* on "connected," (19.60 s), `mA` *how much does it draw?* on "draw?" (21.44 s).

---

## S8. Scopes and analyzers (~1.1 min) *[pp. 78–79]*

**S8.1: Three ways to see a signal**
- To see a signal change over time you need a scope, and there are three kinds.
- An oscilloscope shows analog signals, usually two or four. A clean digital line is boring on it, but when a line is stuck between high and low, a scope shows you.
- A logic analyzer shows only digital signals, but many: 16, 32 or 64, often set up from a computer. A mixed-signal oscilloscope does both: a couple of analog channels and 8 or 16 digital ones, side by side.

*Voiceover (recorded, F24, 33.60 s; cues s1 5.28 · s2 16.80 · s3 25.76):*
> To see a signal change over time, you need a scope, and there are three kinds. {s1} An oscilloscope shows analog signals, usually two or four. A clean digital line is boring on it. But when a line is stuck between high and low, a scope shows you. {s2} A logic analyzer shows only digital signals, but many: 16, 32 or 64, often set up from a computer. {s3} A mixed-signal oscilloscope does both: a couple of analog channels and 8 or 16 digital ones, side by side.

*Animation, slide S8-1 · Three ways to see a signal*
- On "signal" (0.48 s) the scope panel (recurring 4) sets large in the centre, its screen dark; on "time," (1.60 s) a faint time arrow draws along the screen's bottom edge. On "three" (3.96 s) three small name slots appear under the panel.
- **The device: one screen, re-laned three times.** s1 (5.28 s): on "oscilloscope" (5.44 s) slot 1 lights, *oscilloscope*, and the screen shows two broad lanes; on "analog" (6.64 s) a smooth gold curve draws in the upper lane. On "four." (8.88 s) a chip reads *2 or 4 channels*. On "clean" (9.84 s) the lower lane draws a clean square wave, and on "boring" (11.20 s) it just sits at its two levels. On "stuck" (13.20 s) part of it sags and hangs between them (*sketch*); on "shows" (15.60 s) a gold bracket marks the gap, *stuck between high and low*.
- s2 (16.80 s): on "logic" (16.96 s) slot 2 lights, *logic analyzer*: the curves fade, and on "digital" (18.72 s) the two broad lanes split into thin lanes of square waves. The lane count chip steps as said: on "16," (21.00 s) sixteen lanes, on "32" (21.72 s) thirty-two, on "64," (22.64 s) sixty-four, packed hairline-thin. On "computer." (24.84 s) a small laptop icon links to the panel.
- s3 (25.76 s): on "mixed-signal" (25.92 s) slot 3 lights, *mixed-signal oscilloscope*: the thin lanes collapse to a few; on "analog" (29.04 s) two broad analog lanes return at the top; on "8" (30.32 s) eight digital lanes sit below them, and on "16" (30.96 s) the chip shows *8 or 16*. On "side" (32.48 s) both kinds run together.

**S8.2: A protocol analyzer reads the bytes**
- Many logic analyzers include a protocol analyzer. A clock, a data line and a select line, from a bus like SPI: the analyzer reads the wiggles back into bytes, `0x48`, `0x69`, `0x21`.
- So you can check the wire carries what your code meant.
- These tools are expensive and often shared. Cheap ones that plug into a computer can be limited in ways that aren't obvious, but the debugging time they save makes them worth it.

*Voiceover (recorded, F25, 30.56 s; cues s1 3.92 · s2 9.44 · s3 16.24 · s4 19.60):*
> Many logic analyzers include a protocol analyzer. {s1} Here's a clock, a data line and a select line, from a bus like S-P-I. {s2} The analyzer reads the wiggles back into bytes: hex four-eight, hex six-nine, hex two-one. {s3} So you can check the wire carries what your code meant. {s4} These tools are expensive and often shared. Cheap ones that plug into a computer can be limited in ways that aren't obvious, but the debugging time they save makes them worth it.

*Animation, slide S8-2 · A protocol analyzer reads the bytes*
- On "logic" (0.40 s) the scope panel (recurring 4) returns in its logic-analyzer view; on "protocol" (2.16 s) a slim decode strip opens above its lanes, empty.
- s1 (3.92 s): three lanes label themselves as named: `CLK` on "clock," (4.24 s), a steady pulse train; `DATA` on "data" (5.04 s), high and low in an uneven pattern; `SELECT` on "select" (6.16 s), dropping low for the whole transfer. On "S-P-I." (8.08 s) a small chip reads *a bus like SPI*.
- **The device: bits dropped from the data line at each clock edge, eight to a byte.** s2 (9.44 s): on "reads" (10.16 s) a thin gold cursor marks each rising clock edge; on "wiggles" (10.64 s) at each edge the data line's level falls into the decode strip as a small lilac `0` or `1`. On "bytes:" (11.60 s) the bits group in eights, and each group closes into a byte box as said: `0100 1000` ⇒ `0x48` on "four-eight," (12.80 s); `0110 1001` ⇒ `0x69` on "six-nine," (13.92 s); `0010 0001` ⇒ `0x21` on "two-one." (15.20 s).
- s3 (16.24 s): on "check" (16.76 s) a blue code card slides in above the strip, `send 0x48 0x69 0x21` (*for example*); on "meant." (18.64 s) each byte box lines up under its value in the code, and the row takes one green ✓.
- s4 (19.60 s): on "expensive" (20.40 s) a price tag hangs from the panel; on "shared." (21.84 s) a sign-out card with three empty name lines clips beside it (no names). On "Cheap" (22.80 s) a small plug-in analyzer on a USB lead appears below; on "limited" (25.04 s) two of its lanes grey out, tagged *limits you may not see*. On "save" (28.80 s) a gold *time saved* bar fills, and on "worth" (29.84 s) it outweighs the price tag.

---

## S9. Setting up a scope (~3.0 min) *[pp. 79–82]*

**S9.1: Ground first, then the probes**
- Setting up a scope starts before you touch it: first decide which signals will help.
- Then clip the ground lead to ground. If the board has several grounds (AC, DC, analog) and you're not sure which, ask: the wrong one can damage the scope.
- Then the probes. A processor pin may be too tiny for a hook: that's what test points are for, loops added for the software team. Or have wires soldered on, and clip to those.

*Voiceover (recorded, F26, 29.52 s; cues s1 3.12 · s2 6.00 · s3 17.92 · s4 22.32):*
> Setting up a scope starts before you touch it. {s1} First, decide which signals will help. {s2} Then clip the ground lead to ground. If the board has several grounds, AC, DC, analog, and you're not sure which, ask: the wrong one can damage the scope. {s3} Then the probes. A processor pin may be too tiny for a hook. {s4} That's what test points are for: loops added for the software team. Or have wires soldered on, and clip to those.

*Animation, slide S9-1 · Ground first, then the probes*
- On "scope" (0.64 s) the board (recurring 2) lies on the left and the scope panel (recurring 4) stands on the right, its probe leads coiled; on "before" (1.52 s) three numbered steps are listed faintly between them, ①, ②, ③.
- s1 (3.12 s): on "decide" (3.88 s) step ① brightens; on "signals" (4.56 s) the board's traces dim except one, which lights gold, and on "help." (5.28 s) it takes the tag *the one that matters*.
- s2 (6.00 s): on "clip" (6.56 s) step ② brightens and the ground lead's clip swings toward the board; on "ground." (7.68 s) it snaps onto a ground pin. On "several" (9.44 s) three ground symbols appear along the board's edge, labelled as said: `AC` on "AC," (10.64 s), `DC` on "DC," (11.60 s), `analog` on "analog," (12.32 s). On "ask:" (14.56 s) each takes a grey *?*. On "wrong" (15.68 s) a ghost clip on the wrong one sends a red flash back up its lead, and on "damage" (16.40 s) the scope's screen shows a red ✗; the ghost fades.
- **The device: the hook too big for the pin, and the loop made for it.** s3 (17.92 s): on "probes." (18.32 s) step ③ brightens and a probe's hook reaches toward the processor. A round callout enlarges the pin row; on "tiny" (20.96 s) the pins are shown hair-thin next to the hook's jaw, and on "hook." (21.60 s) the hook closes on nothing and slips off.
- s4 (22.32 s): on "test" (22.80 s) a small copper loop standing up from the board lights, a test point; on "loops" (24.24 s) the hook catches it cleanly. On "software" (25.20 s) the loop takes the tag *added for the software team*. On "wires" (27.04 s) a second short wire is shown soldered to a pin on "soldered" (27.48 s), and on "clip" (28.48 s) a second probe clips to its end.

**S9.2: Reading the screen**
- Time runs left to right, voltage up and down. Ten divisions across, each 100 ms here: the screen spans one second.
- Each channel has its own volts per division: both at 2 volts. Channel 1 is a digital line, pulses about a division tall; channel 2 is a slow analog curve.
- A position knob sets each channel's zero: offset them so you can see each one, and switch off the ones you don't need. Together, these settings decide how much signal fits in one square.

*Voiceover (recorded, F27, 33.12 s; cues s1 4.64 · s2 10.64 · s3 14.96 · s4 22.24 · s5 29.44):*
> Now the screen: time left to right, voltage up and down. {s1} Ten divisions across, each 100 milliseconds here, so the screen spans one second. {s2} Each channel has its own volts per division: both at 2 volts. {s3} Channel one is a digital line, pulses about a division tall. Channel two is a slow analog curve. {s4} A position knob sets each channel's zero. Offset them so you can see each one, and switch off the ones you don't need. {s5} Together, they decide how much signal fits in one square.

*Animation, slide S9-2 · Reading the screen*
- On "screen:" (0.40 s) the scope panel's screen (recurring 4) fills most of the frame, its faint grid of 10 × 8 divisions empty. On "time" (1.52 s) the x axis is labelled *time* with an arrow, on "right," (2.16 s) pointing right; on "voltage" (2.80 s) the y axis *voltage*, on "down." (3.76 s) with arrows up and down.
- **The device: the grid read like a dig grid, square by square.** s1 (4.64 s): on "divisions" (4.88 s) the columns number themselves 1 to 10 along the top, one after another, in the string colour of the site grid (callback S0.2). On "100" (6.48 s) one column lifts slightly with the label `100 ms` across its width. On "second." (9.76 s) a caption builds under the screen: `10 × 100 ms = 1 s`.
- s2 (10.64 s): on "volts" (11.92 s) one square's height takes the label `2 V`; on "2" (13.92 s) the bottom labels set: `1 · 2.00 V`, `2 · 2.00 V`, `100 ms`.
- s3 (14.96 s): on "digital" (16.00 s) channel 1 draws a gold pulse train in the upper half; on "tall." (18.40 s) a small bracket shows one pulse fills about one square. On "slow" (20.40 s) channel 2 draws a slow gold curve in the lower half, finishing on "curve." (21.36 s).
- s4 (22.24 s): on "position" (22.40 s) a knob below the screen turns; on "zero." (24.24 s) each channel's small zero marker on the left edge lights. On "Offset" (25.12 s) channel 2's marker and trace slide down until the traces no longer touch. On "switch" (27.60 s) a faint third trace that had been lying across them switches off.
- s5 (29.44 s): on "fits" (31.68 s) a single square brightens with its two sides labelled `100 ms` and `2 V`, and on "square." (32.32 s) the piece of channel 1 inside it glows.

**S9.3: Start wide, then zoom**
- The time-base knob sets the time per division: turn it right, and each square holds less (50 ms, 1 ms, 1 µs).
- Zoom far enough into one edge, and digital shows its true colours: a slow, curved rise, with ringing.
- So start with the largest time base that still shows what you want, then zoom in. The volts knob works the same way. Not sure where to start? Try 100 ms and 2 V per division.

*Voiceover (recorded, F28, 30.48 s; cues s1 3.12 · s2 10.32 · s3 18.08 · s4 23.40):*
> The time-base knob sets the time per division. {s1} Turn it right, and each square holds less: 50 milliseconds, 1 millisecond, 1 microsecond. {s2} Zoom far enough into one edge, and digital shows its true colours: a slow, curved rise, with ringing. {s3} So start with the largest time base that still shows what you want, then zoom in. {s4} The volts knob works the same way. Not sure where to start? Try 100 milliseconds and 2 volts per division.

*Animation, slide S9-3 · Start wide, then zoom*
- On "time-base" (0.28 s) the scope panel (recurring 4) shows channel 1's pulse train across the screen; on "knob" (0.80 s) the time-base knob below it is ringed, its setting `100 ms`. On "division." (2.36 s) one column is bracketed.
- s1 (3.12 s): on "right," (3.52 s) the knob turns one click; on "less:" (5.28 s) the pulses widen. The setting steps as said, the pulses widening each time: `50 ms` on "50" (6.16 s), `1 ms` on "1" (7.44 s), `1 µs` on "1" (8.64 s), where only part of one pulse is left in view, its rising edge still drawn as a sharp step.
- **The device: the plunge into one edge.** s2 (10.32 s): on "Zoom" (10.32 s) the camera plunges into that edge under `zoomBlur`, the streaks radiating from the edge's midpoint; on "edge," (11.76 s) the blur clears on a single rising edge filling the screen. On "true" (13.44 s) the edge, which looked like a vertical step, is redrawn as it really is (*sketch*): on "slow," (15.04 s) a sloped rise, on "curved" (15.52 s) bending as it nears the top, and on "ringing." (17.04 s) a small decaying wobble at the top. Tag: *zoom in far enough and digital turns analog*.
- s3 (18.08 s): on "largest" (18.92 s) the knob snaps back to `100 ms` and the whole pulse train returns; on "zoom" (22.32 s) a dashed box over one pulse shows where to zoom next, and on "in." (22.56 s) the box pulses.
- s4 (23.40 s): on "volts" (23.52 s) the volts knob beside it is ringed, and on "same" (24.60 s) it turns one click, the trace growing taller, then back. On "Try" (27.20 s) a starting-point card sets beside the knobs: `100 ms/div` on "100" (27.44 s) and `2 V/div` on "2" (28.96 s).

**S9.4: Where, when, freeze, trigger**
- Time zero is the line in the middle: slide it left to see more of what comes after an event, right to see what came before.
- Run updates the screen; Stop freezes it so you can think; Single waits for one trigger, then stops. Careful with Auto: auto-trigger is useful, auto-set reconfigures the scope, often to something random; check which it is.
- Trigger on the channel that changes when the interesting thing starts, on a rising or falling edge. A long wait between triggers shows the first change, a short one the last. The picture holds still.

*Voiceover (recorded, F29, 39.84 s; cues s1 1.84 · s2 10.24 · s3 15.04 · s4 18.24 · s5 27.04):*
> A few more controls. {s1} Time zero is the line in the middle. Slide it left to see more of what comes after an event, right to see what came before. {s2} Run updates the screen. Stop freezes it, so you can think. {s3} Single waits for one trigger, then stops. {s4} Careful with Auto. Auto-trigger is useful. Auto-set reconfigures the scope, often to something random. Check which it is. {s5} Then trigger on the channel that changes when the interesting thing starts, on a rising or falling edge. A long wait between triggers shows the first change, a short one the last. The picture holds still.

*Animation, slide S9-4 · Where, when, freeze, trigger*
- On "controls." (0.56 s) the scope panel (recurring 4) shows channel 1 with a burst of pulses, and a row of buttons lights beneath it: `Run`, `Stop`, `Single`, `Auto`.
- s1 (1.84 s): on "zero" (2.24 s) a vertical gold line marks the screen's centre, and on "middle." (3.44 s) a small event marker sits on it. On "left" (4.80 s) the line slides left, and on "after" (6.56 s) the screen fills with what follows the event: *after*. On "right" (7.84 s) it slides right, and on "before." (9.12 s) the screen shows what came before: *before*. It returns to centre.
- **The device: a drifting screen that Stop freezes and the trigger locks.** s2 (10.24 s): on "Run" (10.24 s) the `Run` button lights and on "updates" (10.72 s) the traces start to drift across the screen, never in the same place twice. On "Stop" (12.24 s) `Stop` lights, and on "freezes" (12.88 s) the drift halts mid-screen; on "think." (14.08 s) a tag: *now think*. s3 (15.04 s): on "Single" (15.04 s) `Single` lights; on "trigger," (16.32 s) the screen waits empty, then one burst draws, and on "stops." (17.20 s) it holds.
- s4 (18.24 s): on "Auto." (18.88 s) `Auto` is outlined red. On "Auto-trigger" (19.76 s) a green tag *auto-trigger: useful*. On "reconfigures" (22.56 s) the whole screen, traces and labels and grid, is pushed through `noiseDisplacement`, warping and swimming, and on "random." (24.96 s) it settles on a different, useless picture: a squashed trace, wrong settings in the labels. On "Check" (25.76 s) the effect is gone, the settings snap back, and a red tag sets: *auto-set: it rewrites your settings*.
- s5 (27.04 s): on "trigger" (27.28 s) a dashed rose line sets across channel 1 at a chosen voltage; on "starts," (30.08 s) the drifting traces return. On "rising" (31.12 s) a rising-edge chip lights, and on "falling" (31.92 s) a falling-edge chip beside it dims: *choose one*. On "long" (33.36 s) a long-wait chip marks the first edge of the burst, *first change*; on "short" (36.60 s) a short-wait chip marks its last, *last change*. On "picture" (38.32 s) the drift stops, locked on the first edge, and on "still." (39.20 s) it holds.

**S9.5: Pause: why is it 0.33 V?**
- The schematic says this line is 3.3 V. The scope is at 2 V per division, but it reads about 0.33 V. What's wrong?
- It's off by exactly ten. Probes can make a signal look ten times bigger or smaller: find the 10x setting, on the probe or in the menu, and flip it. Now it's 3.3 V, about one and two-thirds divisions.
- Leave AC mode off unless you know why: it shows only the changes, not the level. If it still won't behave, ask someone who uses a scope every day; everyone finds it fiddly at first.

*Voiceover (recorded, F30, 45.47 s; cues s1 16.43 · s2 16.43 · s3 18.83 · s4 32.19 · s5 38.71; pause 12.43–16.43):*
> One last puzzle. The schematic says this line is 3.3 volts. The scope is at 2 volts per division, but it reads about 0.33 volts. What's wrong? {s1} `<gap 4>` {s2} It's off by exactly ten. {s3} Probes can make a signal look ten times bigger or smaller. Find the ten-X setting, on the probe or in the menu, and flip it. Now it's 3.3 volts, about one and two-thirds divisions. {s4} And leave AC mode off unless you know why: it shows only the changes, not the level. {s5} If it still won't behave, ask someone who uses a scope every day. Everyone finds it fiddly at first.

*Animation, slide S9-5 · Pause: why is it 0.33 V?*
- On "puzzle." (0.72 s) a small schematic fragment sets on the left with one net lit; on "3.3" (3.84 s) it takes the label `3.3 V`. On "scope" (6.00 s) the scope panel (recurring 4) fills the centre and right, kept below the top-right corner, a probe running to that net; on "division," (7.68 s) its label reads `2 V/div`. On "0.33" (9.36 s) the trace draws as a line barely above its zero marker, about a sixth of a square, and the readout shows `0.33 V`. On "wrong?" (12.04 s) the question sets below: *The line is 3.3 V. The scope shows 0.33 V. What's wrong?*
- During the pause, from 12.43 s to 16.43 s, everything holds; the countdown ring (recurring 5) runs in the top-right corner, and nothing else moves.
- s2 (16.43 s): on "exactly" (17.19 s) the arithmetic sets between the two labels: `3.3 ÷ 10 = 0.33`; on "ten." (17.71 s) the `10` glows.
- **The device: the trace stretched exactly tenfold when the 10x switch flips.** s3 (18.83 s): on "Probes" (18.83 s) a probe icon sets under the screen with a two-position switch, `1x · 10x`. On "bigger" (20.99 s) a ghost trace shoots off the top of the screen (`33 V`, off the top), and on "smaller." (21.71 s) the ghost drops back to the flat line. On "ten-X" (23.35 s) the switch is ringed; on "probe" (24.83 s) a small menu icon sets beside it, *or in the menu*. On "flip" (26.47 s) the switch flips, and on "Now" (27.47 s) the trace stretches upward, ten times taller; on "3.3" (28.23 s) the readout shows `3.3 V` with a green ✓. On "two-thirds" (30.43 s) a bracket beside the trace reads `3.3 ÷ 2 = 1.65 divisions`.
- s4 (32.19 s): on "AC" (32.83 s) a grey `AC` chip lights beside the panel; on "changes," (36.67 s) a ghost copy of the trace loses its steady level and sinks to the centre line, only its wiggles left, and on "level." (38.15 s) the ghost fades and the chip dims: *AC mode: only the changes · leave it off unless you know why*.
- s5 (38.71 s): on "ask" (40.35 s) a small card sets at the lower right, *ask someone who uses a scope every day*, and on "fiddly" (44.19 s) a second line under it: *everyone finds it fiddly at first*.

---

## S10. Outro (~0.8 min)

**S10.1: What does this schematic do?**
- Back to the page that looked like an eye chart: the biggest box is the processor; the J connectors are debug, power in, a serial port; and there's a pull-down on one pin.
- What does it do? A processor with its buses off the page, a debug port, a serial port, three LEDs and its own power input. That's the answer.
- Read a schematic from the biggest box out. Most small symbols can wait, but not LEDs, buttons and pulls: they tell your code which pin, and what it reads by default. Look after the board. Three questions, three tools: is it powered, is it connected, what is it doing? When you can measure the hardware, you can tell whether the bug is in your code or on the board.

*Voiceover (recorded, F31, 50.56 s; cues s1 2.96 · s2 12.64 · s3 24.24 · s4 27.04 · s5 35.44 · s6 37.04 · s7 43.52):*
> Back to the page that looked like an eye chart. {s1} The biggest box is the processor. The J connectors: debug, power in, a serial port. And a pull-down on one pin. {s2} So what does it do? It's a processor with its buses off the page, a debug port, a serial port, three L-E-Ds and its own power input. That's the answer. {s3} Read a schematic from the biggest box out. {s4} Most small symbols can wait, but not L-E-Ds, buttons and pulls: they tell your code which pin, and what it reads by default. {s5} Look after the board. {s6} And three questions, three tools: is it powered, is it connected, what is it doing? {s7} You don't have to fix the hardware yourself. But when you can measure it, you can tell whether the bug is in your code, or on the board.

*Animation, slide S10-1 · What does this schematic do?*
- On "page" (0.56 s) the site page (recurring 1) returns as in S0.1 (callback), unlabelled and dense, under a thin soil-coloured film; on "chart." (1.92 s) its string grid lies over it.
- **The device: the page excavated square by square.** s1 (2.96 s): the grid squares holding each find lift their film one by one as named: on "biggest" (3.12 s) the processor's squares, and the processor glows warm for a moment as in the survey of S2.1 (callback), labelled *processor* on "processor." (4.24 s); on "J" (5.76 s) the connectors' squares, tagged *debug* on "debug," (7.12 s), *power in* on "power" (8.08 s), *serial port* on "serial" (9.04 s); on "pull-down" (10.56 s) the square holding `R1`, which takes its tag on "pin." (11.68 s).
- s2 (12.64 s): on "what" (13.04 s) the find-tag from S0.2 returns on the page's corner: *What does this schematic do?* On "processor" (14.80 s) the plan of S2.3 (callback) builds beside the page as the answer is read: the processor box; *buses off the page* on "buses" (15.92 s); *debug port* on "debug" (17.60 s); *serial port* on "serial" (18.72 s); *3 LEDs* on "three" (20.00 s); *power in* on "power" (21.60 s). On "answer." (23.28 s) the find-tag turns over to show the plan's title, *the answer*.
- s3–s6 (24.24 s): the page and plan slide up and four recap lines set along the lower half, each with a colour chip: on "Read" (24.24 s), slate, *read from the biggest box out: U, then J and net labels, then the rest*; on "small" (27.36 s), copper, *small symbols can wait, but not LEDs, buttons and pulls*, its last words lighting on "pin," (33.12 s) and "default." (34.72 s), *which pin · what it reads by default*; on "Look" (35.44 s), green, *look after the board*; on "three" (37.28 s), gold, *three questions, three tools*, completed as said: *powered? (meter, volts)* on "powered," (40.00 s), *connected? (meter, beep, board off)* on "connected," (41.04 s), *doing? (scope or logic analyzer)* on "doing?" (42.56 s).
- s7 (43.52 s): the recap dims, and the board (recurring 2) sets in the centre with the meter on its left and the scope panel on its right. On "fix" (44.28 s) a soldering iron icon beside it is greyed, *not your job*. On "measure" (46.64 s) the meter's probes touch the board and a trace runs on the scope. On "bug" (48.28 s) a small red bug mark appears between a blue code card at the far left and the board, and a two-way sign sets under it: *your code* on "code," (49.12 s), *the board* on "board." (50.12 s).

---

## Appendix A: Facts and corrections

From the series outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 5) and the source pages. These are the ones that bear on what is shown or said:
1. **The snippet** (the site page) is redrawn from the source's schematic snippet (PDF p. 70, printed rotated a quarter turn). It holds: the processor box `U1`, part number `AT91R40008-66AI`; a 20-pin debug header `J1` (JTAG nets `nTRST`, `TDI`, `TMS`, `TCK`, `TDO`, `nRESET`); a *Power In* area with `J3`, `J4`, diodes, a switch and a chip; a serial transceiver beside the 9-pin connector `J5`, nets `RXD` and `TXD`; three LEDs with 110 Ω resistors; rows of capacitors; the address bus `A0`, `A1`, … and data bus `D0`–`D15` leaving the page. The video uses only these labels (S2.1–S2.3, S10.1).
2. **No memory chip is on the snippet.** The buses leave the page. S2.2 draws a soil stain where one would have sat, labelled *illustration*, and the voice says "here, the buses just leave the page" (F05).
3. **`R1` is a pull-down:** a 100K resistor from a processor pin to the ground symbol, read straight from the snippet (F10, S3.4).
4. **Pause beat 1 combines two statements** the source makes separately: buttons connect to processor lines, and a weak pull-up defines a line as high when nothing drives it. With the button wired from the pin to ground, up reads high and pressed reads low (F11, S3.5). No numbers are needed, and none are shown.
5. **The Arduino schematic** (`UNO-TH_Rev3e`, PDF p. 75): `X2` (`USB-B_TH`) far left; `U3` `ATMEGA16U2-MU(R)` left of centre; `ZU4` `ATMEGA328P-PU` right of centre; headers `IOH` (10 pins), `AD` (6), `IOL` (8) far right; the 8-pin `POWER` header above `ZU4`; above that the barrel jack `X1`, the regulators, the op-amp `U5` and the transistor `T1`; `ICSP1` above `U3` and `ICSP` above `ZU4`. The 16U2's `M8RXD` and `M8TXD` run through 1K resistors `RN4B` and `RN4A` to the 328P's `(RXD)PD0` and `(TXD)PD1` (S4.2, S4.3). LEDs `L`, `TX`, `RX` yellow and `ON` green (S4.4).
6. **Correction: no "5 V" wall adapter.** The source says the board takes "a 5 V DC wall wart". The schematic runs the jack through a diode into a 5 V regulator (`NCP1117ST50`), so the adapter must supply more than 5 V. The voice says "a DC wall adapter" (F12) and the screen gives no voltage (S4.1).
7. **The power-sharing circuit's numbers stay off screen** (the series' decision for this video): a 10K/10K divider halves `VIN`, the op-amp compares it with 3.3 V, and the transistor cuts USB power once `VIN` passes 6.6 V. S4.4 says only *lets USB and the adapter share*, as the voice does (F15).
8. **"Sharpies" → "permanent markers"; "AVRCore" → "AVR core".** Twelve tools in the list, counted (S6.1).
9. **The meter's ranges** have 200 steps each: 20 V ÷ 0.1 V = 200 and 2 V ÷ 0.01 V = 200. Shown as `0.0–20.0 V` and `0.00–2.00 V` (S7.1). The beep shares the resistance position, as the source treats it (S7.2). The `42 mA` reading in S7.3 is the video's own (*for example*).
10. **The scope screen** (PDF p. 80): 10 divisions across at `100 ms`, so 10 × 100 ms = 1 s; both channels `2.00 V`; channel 1 pulses about a division tall, channel 2 a slow curve; each zero marker on the left edge, time zero at the centre. The suggested start of 100 ms and 2 V per division is this screen's own setting (S9.2, S9.3).
11. **Pause beat 3:** 3.3 V at 2 V/div is 3.3 ÷ 2 = 1.65 divisions; the wrong 10x setting one way shows 3.3 ÷ 10 = 0.33 V, about 0.17 of a division; the other way, 33 V, 16.5 divisions, off the screen (S9.5).
12. **The decoded bytes** are the old deck's own example values, `0x48`, `0x69`, `0x21`, shown as plain hex with their bit patterns (`0100 1000`, `0110 1001`, `0010 0001`, checked by hand); no claim about SPI framing beyond clock, data and select (S8.2).
13. **The trigger's "how often"** is kept in the source's terms, a long or short wait between triggers (F29, S9.4). The AC-mode caption says only what AC coupling does in general (F30, S9.5).
14. **Forward references dropped:** "Chapter 7 will give you some other signal names" and "more on low-power programming in Chapter 13" become plain statements or are left out; the voice has neither.
15. **Illustrations, not from the source,** each labelled where it could be mistaken for data: the eye chart and the test pit (S0.1); the dig plan (S0.2); the register list, code stub and bug mark (S1.1); the survey (S2.1); the soil stain (S2.2); `SENSOR`/`ADC` tags (S2.3); the sieve (S3.2); the pin numbers `13` and `2` (S3.3, *for example*); the rail and spring (S3.4); the pegged plots (S4.1); the strata (S4.5); the desk scene (S5.1); the power strips (S5.2); the balance beam (S5.3); the tool roll (S6.1); the marker flag (S7.1); the beep track (S7.2); the stuck line (S8.1, *sketch*); the code card (S8.2, *for example*); the zoomed edge (S9.3, *sketch*); the drifting screen and the auto-set picture (S9.4).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the part-5 rules (TX and RX read as letters; `SENSOR`, `BUTTON`, `POWER` as plain words), the units after numbers (milliseconds, microsecond, volts, milliamps) and the letter-by-letter acronyms; the rest were written that way in the script (`narration/main/F*.txt`). The script has no audio tags. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| `Processor I/Os` | "Processor I-O's" | F04 |
| `U1`, `J1`, `J3`, `J4`, `J5`, `R1`, `X2` | "U-one", "J-one", "J-three", "J-four", "J-five", "R-one", "X-two" | F04, F05, F10, F13 |
| `A0`, `A1`, `D0`–`D15` | "A zero, A one and on", "D zero to D fifteen" | F05 |
| `RXD`, `TXD` | "R-X-D", "T-X-D" | F05 |
| `ADC`, `SENSOR` | "A-D-C", "sensor" | F06, F16 |
| LED, LEDs | "L-E-D", "L-E-Ds" | F08, F09, F15, F31 |
| 100K | "hundred-K" | F10 |
| hi-Z | "hi-Z" | F10 |
| I/O, USB, DC | "I-O", "U-S-B", "DC" | F12–F15 |
| `POWER` | "power" | F13 |
| ATmega328P, ATmega16U2 | "ATmega three-two-eight-P", "ATmega sixteen-U-two" | F14 |
| `L`, `TX`, `RX`, `ON` | "L", "T-X", "R-X", "ON" | F15 |
| `ICSP`, `ICSP1` | "I-C-S-P", "I-C-S-P-one" | F15 |
| AVR, RAM, EEPROM | "A-V-R", "ram", "E-E-prom" | F16 |
| 3.3 V, 0.33 V, 20 V, 2 V | "3.3 volts", "0.33 volts", "20 volts", "2 volts" | F21, F27, F28, F30 |
| mA, nA | "milliamps", "nanoamps" | F23 |
| 16, 32, 64; 8, 16 | as numbers | F24 |
| SPI | "S-P-I" | F25 |
| `0x48`, `0x69`, `0x21` | "hex four-eight", "hex six-nine", "hex two-one" | F25 |
| AC, DC | "AC", "DC" | F26, F30 |
| 100 ms, 50 ms, 1 ms, 1 µs | "100 milliseconds", "50 milliseconds", "1 millisecond", "1 microsecond" | F27, F28 |
| 10x | "ten-X" | F30 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part5/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/` and `script.mjs`. **Set `C` to the series palette:** bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b, plus soil #8a6f52 and string #d9cfb8 for the dig world. The ring is gold.
2. **Write `src/motifs.tsx`** for this video: the site page (the snippet's shapes as SVG, with props for which boxes, nets, labels and grid squares are lit, a `film` (soil) overlay per square, and a `heat` map per box for the survey); the board (processor, second chip, LED, button, header row, power LED, test-point loop, each addressable); the finds tray (compartments, find-tags); the scope panel (screen with a 10 × 8 grid, `traces` as functions of time, channel zero markers, time-zero line, trigger line, knobs and buttons, a `lanes` mode for the logic-analyzer view); the meter (readout, dial with three positions, two leads); and the flat icons (fleece, lunch bag, plate, extinguisher, power strip, laptop, tools of the roll).
3. **Audio.** Copy `deck/audio/F01.mp3 … F31.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 31 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F31`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'28.16s'`, the word's start as written in this outline); a helper `at('biggest', 28.16)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F11 has one 4.0 s gap, 9.874–13.871 s; F14 one, 12.748–16.744 s; F30 one, 12.434–16.431 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `thermalVision` (S2.1, F04): on the site-page layer only, 21.76–27.04 s. It maps luminance to its palette, so for the effect's window the page is redrawn in greys whose lightness follows each box's wire count (the processor lightest, bare wires darkest), ramped in over ~0.4 s and out over the last ~0.5 s; then the gold halos are plain SVG.
   - `speckle` (S3.4, F10): on the readout window only, not the rail, 26.48–33.04 s, `amount` rising to a peak on "either" (32.72 s) and dropping to 0 by 33.6 s. The `0`/`1` flicker under it is plain DOM, seeded by frame index so it reads as random.
   - `outline` (S4.2, F13): on the three hatched-region layer only, 24.00 to about 25.6 s; the hatching's fill is removed under the effect so only the edges survive, then the plain SVG outlines replace the effect layer for the lift.
   - `lightning` (S5.1, F17): on its own layer between the fleece and the pin, 8.56 to about 9.8 s, `start` and `end` points at the fleece and the pin; one strike, no repeats.
   - `zoomBlur` (S9.3, F28): on the screen layer only, centred on the edge's midpoint, `amount` 0 → peak → 0 over 10.32–11.76 s, while a plain CSS scale carries the zoom.
   - `noiseDisplacement` (S9.4, F29): on the scope screen layer (grid, traces, labels), 22.56–25.76 s, `amount` ramping up to "random." (24.96 s) and off by "Check" (25.76 s), with the swapped "useless" picture cross-faded underneath at ~24.9 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no person drawn, no logo, every illustration labelled, text at least 24 px); then render to `out/boxes-beeps-and-probes.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 17:24.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Boxes, Beeps and Probes*, the old deck's title, kept: the recorded voice says it in F02. The old outline's alternatives (*Find the Biggest Box*, *Is It Even Powered?*) are dropped.
- **Recorded lines that break a rule:** none.
  - F02's "By the end of this video" refers only to this video.
  - The voice mentions roles, never people by name: "whoever drew it" (F04), "many people" (F12), "your hardware engineer" (F17), "the software team" (F26), "someone who uses a scope every day" (F30). None is drawn.
  - It names products the source names, Arduino and ATmega; they are spoken, and drawn as generic boards and chips with the source's part numbers and no logo.
  - It says nothing about a source, a chapter, a figure or another video, and makes no forward reference outside the video.
- **The series outline's decisions for this video, kept:** the 6.6 V power-sharing reasoning stays out (A.7); pause beat 1 (the pull-up) and the plain cold-open question are kept.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title card's "video 5 of 11" is dropped (S0.2).
  - The old three drifting words over the schematic (F01) become the schematic's symbols settling into an eye chart, and a test pit on sheet 1 that finds only power.
  - The old question card and road map (F02) become a find-tag on the page and a dig plan of four trenches.
  - The old fanned document cards (F03) become cards that each light their own layer of one board.
  - The old halos sized by wire count (F04) become a geophysical survey in `thermalVision`.
  - The old dotted ghost memory chip (F05) becomes a soil stain where a chip once stood, and the connectors are tagged into a finds tray.
  - The old slide-out into a block diagram (F06) becomes the finds tray emptied onto a plan.
  - The old three crossing tiles with a hovering cursor (F07) become colour flooded into one wire, spreading only through a dot.
  - The old symbol card with most rows dimmed (F08) keeps the card and adds a sieve that keeps three.
  - The old pin labels flying into code lines (F09) become blanks in a code card filled from the schematic, with a disagreement settled.
  - The old gold level meter (F10) becomes a bead on a rail tethered by a spring; floating is shown with `speckle`.
  - The old circuit with a gold meter (F11) becomes the one current path that lights when the button closes.
  - The old three self-drawing boxes (F12) become plots pegged out with string over the board.
  - The old coloured strokes snapping into boxes (F13) are kept, and `outline` strips them to edges before they lift.
  - The old lit traces (F14) become one byte's journey through the 16U2, changing its wire form.
  - The old cursor rings (F15) become a brush clearing three finds into the tray.
  - The old stack of pages with chapter tabs (F16) becomes a trench section whose strata are the chapters.
  - The old sparks and desk scene (F17) keep the desk scene; the zap is the video's one `lightning` beat, from a fleece with no wearer.
  - The old row of habit vignettes (F18) is built round one switch that darkens all the hardware.
  - The old three boards with a hanging question mark (F19) become a balance beam that only tips when the third board lands.
  - The old open toolbox with a 4 × 3 grid (F20) becomes a tool roll unrolled four pockets at a time; no hand is drawn, only the pliers.
  - The old meter scenes (F21–F23) keep the meter; the voltage slide adds a marker flag, the continuity slide a beep track, the current slide the meter spliced into the supply line.
  - The old three-column scope panel (F24) becomes one screen re-laned three times, avoiding a split screen.
  - The old byte boxes sliding in (F25) become bits dropped at each clock edge, eight to a byte, matched to a code line.
  - The old numbered hook-up steps (F26) are kept, built round the hook too big for the pin.
  - The old screen redraw (F27) is kept, read square by square like the site grid.
  - The old knob turning (F28) becomes a plunge into one edge in `zoomBlur`.
  - The old button row (F29) becomes a drifting screen that Stop freezes and the trigger locks; auto-set is shown with `noiseDisplacement`.
  - The old probe-marker flip (F30) is kept as the trace stretching tenfold; no second stick figure is drawn for "ask someone", only a card.
  - The old resolving page and recap (F31) become the page excavated square by square, the plan of S2.3 as the answer, and a two-way sign for "your code or the board".
- **Dig world.** Every metaphor is from an archaeological dig: grid, survey, stain, finds tray, plan, sieve, pegs and string, brush, trench section, find bags, tool roll, marker flag. The meter, scope, board and circuits are the subject itself, drawn as they behave.
- **Heavy effects.** All six were allotted to this video; no swap was needed. None is used elsewhere in it, and each sits where its meaning is the slide's idea:
  - `thermalVision`: where the activity is, before reading anything;
  - `speckle`: a floating pin reads either value;
  - `outline`: the outlines are the block diagram;
  - `lightning`: the static zap;
  - `zoomBlur`: zooming into one edge;
  - `noiseDisplacement`: auto-set scrambling the screen.
- **Page tags** were refined from the source bundle's page markers (`source/part5.md`): the pull-up text is on p. 73 and the Arduino practice starts on p. 73, so S3 is *[pp. 71–73]* and S4 *[pp. 73–76]* (the series outline had 71–72 and 72–76). The two sentences on p. 82 (10x probe, "get help") belong to this video, as the series outline decided.
- **Pin numbers on the code card (S3.3)** are the video's own, marked *for example*: the snippet's LED pins can't be read reliably from the rotated print, and the voice names no pin.
- **Build deviations (Remotion build, 2026-12-12).** Recorded while building the 31 scenes; all local drawing lives in `video/src/motifs.tsx`, no shared kit file was edited.
  - `outline` (F13): `outlineOnly: true` fills the alpha mask solid instead of keeping edges, so it is not used. The hatched regions go under the effect as opaque dark-tinted fills (first 12 frames, with the stroke width ramping 0 → 8), then as plain dark fills, so the effect draws only the outer edges; the window ends at 25.04 s + 5 frames rather than about 25.6 s, and the plain SVG outlines take over for the lift.
  - `speckle` (F10): `density` 0 → 0.85 over 26.48 s to 33.04 s + 17 frames (`size` 14), as planned; `lightning` (F17): one strike, seed 23, in its own box between fleece and pin.
  - `zoomBlur` (F28): `amount` 0 → 120 → 0 over 10.32–11.76 s, centre `[0.5, 0.45]`, 32 samples; the zoom itself is a plain SVG scale (×6) inside the screen.
  - `noiseDisplacement` (F29): the parameter is `strength`, not `amount`: 0 → 90 by about 23.2 s, 60 until 25.36 s, 0 at 25.72 s (radius 0.9, grain 18, 2 passes). The useless picture (`5 s/div · 50 V/div`, a squashed trace, *illustration*) swaps in under the effect at 24.96 s rather than cross-fading. The settings readout sits inside the screen so it warps too.
  - F01, F04 and F05 have no slide heading: the page fills the frame there.
  - F03: the user-manual layer shows register names `CTRL`, `STATUS`, `DATA` on the processor, and the code stub is drawn as abstract bars (both *illustration*).
  - F05: the soil stain sits just beyond the page's right edge (where the buses run off), labelled *illustration*.
  - F22: the meter's readout stays blank; the beep is shown by the beep mark and the strip. The crack's ✗ and *broken* sit beside the board with a leader line; the *board OFF* banner sits on the board's lower edge, clear of the probe leads.
  - F26: the three steps are named *signals*, *ground*, *probes*; the callout adds *hair-thin pins*.
  - F27: the bottom labels (`1 · 2.00 V`, `2 · 2.00 V`, `100 ms`) sit in the panel's control strip, not on the screen; the axis words fade once the channels draw.
  - F28: the volts knob's one click shows `1 V/div` with the trace twice as tall, then back to `2 V/div`.
  - F30: the question sits under the panel until "Probes" (18.83 s), where the probe and `1x · 10x` switch replace it; the AC chip and its tag sit right of the panel below the ✓, clear of the ring corner.
  - F31: the recap fades out fully (rather than only dimming) before the last picture, so the two never overlap; the first finds' tags fade on "what" (13.04 s).

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 5.1 | pp. 68–70 |
| F02 | S0.2 | 5.1 (question, road map, title) | p. 68 |
| F03 | S1.1 | 5.2 | p. 68 |
| F04 | S2.1 | 5.3 (comments, biggest box, ID and part number) | pp. 69–71 |
| F05 | S2.2 | 5.3 (buses, connectors) | pp. 70–71 |
| F06 | S2.3 | 5.3 (block diagram, other names) | p. 71 |
| F07 | S3.1 | 5.4 (junction dots) | p. 71 |
| F08 | S3.2 | 5.4 (symbol table) | p. 72 |
| F09 | S3.3 | 5.4 (LEDs and buttons) | pp. 72–73 |
| F10 | S3.4 | 5.4 (pull-ups, pull-downs, floating, `R1`) | pp. 70, 73 |
| F11 | S3.5 | 5.4 (pause beat 1) | p. 73 |
| F12 | S4.1 | 5.5 (board, block diagram) | pp. 73–74 |
| F13 | S4.2 | 5.5 (coloured pencils) | pp. 74–75 |
| F14 | S4.3 | 5.5 (pause beat 2) | pp. 75–76 |
| F15 | S4.4 | 5.5 (LEDs, ICSP, power sharing) | pp. 75–76 |
| F16 | S4.5 | 5.5 (datasheet) | p. 76 |
| F17 | S5.1 | 5.6 (zap, safe desk) | pp. 76–77 |
| F18 | S5.2 | 5.6 (rework wires, keying, off switch, smoke) | p. 77 |
| F19 | S5.3 | 5.6 (spare boards) | p. 77 |
| F20 | S6.1 | 5.7 | p. 77 |
| F21 | S7.1 | 5.8 (voltage) | pp. 77–78 |
| F22 | S7.2 | 5.8 (continuity) | p. 78 |
| F23 | S7.3 | 5.8 (current) | p. 78 |
| F24 | S8.1 | 5.9 (three instruments) | pp. 78–79 |
| F25 | S8.2 | 5.9 (protocol analyzer, cost) | p. 79 |
| F26 | S9.1 | 5.10 (signals, ground, probes) | p. 79 |
| F27 | S9.2 | 5.10 (the screen) | pp. 79–80 |
| F28 | S9.3 | 5.10 (time base, volts) | pp. 80–81 |
| F29 | S9.4 | 5.10 (time zero, Run/Stop, Single, Auto, trigger) | p. 81 |
| F30 | S9.5 | 5.10 (pause beat 3, AC mode, get help) | pp. 81–82 |
| F31 | S10.1 | 5.11 | — |

Not used, as in the series outline: the tail of the documentation list on p. 68 (wikis and forums, vendor visits, processor datasheet versus user manual, vendor example code), the network-analyzer naming aside, pointers to other chapters and further reading, and the 6.6 V power-sharing arithmetic.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the site page, the board, the finds tray, the scope panel, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the schematic's symbols settling into the rows of an eye chart; a test pit on sheet 1 finds only power | — |
| S0-2 | a dig plan with four trenches pegged out and labelled; the title set word by word | — |
| S1-1 | each document lighting its own layer of the same board | — |
| S2-1 | a geophysical survey of the page, boxes glowing by wire count | `thermalVision` |
| S2-2 | the soil stain of a vanished memory chip; connectors tagged into the finds tray | — |
| S2-3 | the finds tray emptied onto a plan, which becomes the block diagram | — |
| S3-1 | colour flooded into one wire, spreading only through a dot | — |
| S3-2 | a sieve that keeps LEDs, buttons and pulls | — |
| S3-3 | blanks in a code card filled with pin numbers from the schematic | — |
| S3-4 | the pin as a bead on a rail, tethered by a spring resistor; the floating readout in noise | `speckle` |
| S3-5 | the one current path, lit only when the button closes (pause beat) | — |
| S4-1 | three plots pegged out with string over the board | — |
| S4-2 | coloured-pencil hatching stripped to outlines and lifted off | `outline` |
| S4-3 | one byte's journey, changing wire form at the 16U2 (pause beat) | — |
| S4-4 | a soft brush clearing three small finds into the tray | — |
| S4-5 | the datasheet as a trench section, chapters as strata | — |
| S5-1 | the static zap from a charged fleece; the safe desk built round the board | `lightning` |
| S5-2 | one switch darkening all the hardware while the computer stays on | — |
| S5-3 | a balance beam that only tips when the third board lands | — |
| S6-1 | a tool roll unrolled four pockets at a time | — |
| S7-1 | the red probe's landings and a marker flag where the voltage is missing | — |
| S7-2 | the beep track: a strip recording what the meter hears | — |
| S7-3 | the meter spliced into the supply line, current flowing through it | — |
| S8-1 | one screen re-laned three times | — |
| S8-2 | bits dropped from the data line at each clock edge, eight to a byte, matched to a code line | — |
| S9-1 | the probe hook too big for the pin, and the test-point loop made for it | — |
| S9-2 | the scope grid read square by square like a dig grid (callback S0-2) | — |
| S9-3 | the plunge from a pulse train into one edge | `zoomBlur` |
| S9-4 | a drifting screen that Stop freezes and the trigger locks; auto-set scrambling it | `noiseDisplacement` |
| S9-5 | the trace stretched exactly tenfold when the 10x switch flips (pause beat) | — |
| S10-1 | the page excavated square by square (callbacks S0-1, S2-1, S2-3); a two-way sign | — |
