# The Datasheet Is the API
### From an idea to a board on your desk, bring-up in tiny steps, how to read a datasheet like an API manual, how to choose a part, and how to get to know the processor your code runs on
*An explainer for pages 51–67 of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed., PDF pp. 51–67, printed pp. 50–66), the part on hardware/software integration, reading a datasheet and your processor. Facts, figures and corrections are the series outline's (`products/purpose-built/OUTLINE.md`, Part 4 and its Check notes), never the source's slips (Appendix A).*

A rendered video (Remotion, 1920×1080) of 32 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 32 files `F01.mp3` … `F32.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title card's "Purpose-Built · video 4 of 11" is dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page number; page tags like *[pp. 57–59]* are production notes only. The recorded voice refers only to "this video" (F01, F02), never outside it (Appendix D).
- **No people beyond what is already recorded.** The voice speaks of roles only: the software engineer, the hardware engineer, your electrical engineer, someone who thinks differently, purchasing, a customer, the vendor or a distributor. On screen they are plain flat icons, faceless, or nothing at all; "you" is a small blue cursor. The source's characters appear only as plain flat icons: the triceratops (and the Torosaurus it may become), the teddy bear, the tortoise and the hare. Software packages and chips the voice names (Qt, TensorFlow, Arm Cortex-M4F, Arm Cortex-M3, STM32F103) appear as plain text labels; chip outlines carry no vendor names or logos.
- **Forward references are dropped** on screen. The voice makes none outside the video.
- **Numbers and facts exactly as the series outline has them,** with its corrections applied: the Triceratops's normal-mode highs at a quarter of the cycle (not the third the source's figure draws), /FT2 and /HND1 rising together in the boot sequence, *Clarifications/corrections* on the errata sheet, temperatures in °C, the Cortex-M4F as one example of a shared core. Anything drawn that is not from the source is labelled: *example* or *for example* for invented values (the two I/O-map rows and their header lines, the 12 + 4 = 16 weeks, the urgent marks, the quantity prices, the revision codes, the must-have card), *sketch* for shapes without data (the performance graph, the three-line pin toggle), *illustration* for the pharmacy objects (Appendix A.14).
- **The voiceover is fixed.** Same 32 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (8.56 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "datasheet," (22.64 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S1.3, F05; S5.3, F19; S6.3, F23), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which step waits for which, where the software bar has to break, what the schematic gives a programmer, why one blinking LED proves so much, which sections of a datasheet to read now and which to keep for bad days, what a bar over a pin name does to a voltage, how a timing diagram's marks become requirements, what an erratum overrides, how a part is thrown out, what a shared core does and doesn't share. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-2, S1-3 and S1-4 reuse S1-1's schedule; S7-3 stands on S7-1's counter; S9-1 recalls S1-3, S3-2, S5-1, S6-5, S7-2 and S8-1).
  - **The metaphor world of this video is a pharmacy.** A datasheet is the leaflet that comes with a medicine, written for the professional; its absolute maximum ratings are a maximum dose, and its operating range a dose window inside it; an erratum is a new warning, *store away from light*; matching revisions is matching the batch number on a box to its leaflet. Bring-up starts low and goes slow, one graduation of a dosing syringe at a time; the bring-up tests are written on a prescription pad, and their directions printed on a label whose refills are the next board and the factory; reading order is marked with auxiliary stickers (*READ LAST*, *START HERE*); a missing long-lead part is an *owing* slip; a part needing the wrong supply is contraindicated and refused at the counter; a family's bigger sibling is the same tablet in a higher strength; a shared processor core is one active ingredient pressed into different makers' tablets. Plain diagram motion (the schedule, the scope traces, the pin table, the timing diagrams, a register row) needs no metaphor. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra, plumbing, an archaeological dig, a cockpit, a pipe organ, a pinball machine, a watermill, a switchboard, a ferris wheel) or from the taken worlds of earlier videos (the household, the human body, a city, surveying, a helmsman, a competition pit, a submersible, a fire station, a wind tunnel, a map room, control tower, search parties, workshop, studio, theatre, weather, sport, optics, post office, bank, garden, harbour, lab bench, railway, library, hotel, museum, border or notary, kitchen, carpenter, shipping port, print shop, translation bureau, dry cleaner, mountain trail, camp, market stall, piano tuner, classroom, canal locks, moving house, bike-share, film cutting room, architect's office, driving school, lost-property office, coin sorting, restaurant, greenhouse, ship at sea, building site, tailoring, orrery, watchmaker's cutaway, betting and dice, board-game rulebooks, lighthouses, photography). The library box of S4-1 is the voice's own comparison (a software library), not a library metaphor.
  - Nothing repeats the signature devices of earlier videos: no conveyor (the old deck's belt from schematic to PCBA becomes one drawing changed in place, S2-3), no staircase, lidded boxes, claim tickets, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen (the old deck's two lanes become a braid, S2-1), card flip, onion skin, crumpling, label maker, torn-off calendar (the six-month lead time is a marker on a month ruler, S7-1) or sorting bins; no Gantt bars laid as tape and no bit-and-LED swap (both earlier videos' devices). Pass and fail marks are the main idea of no slide; the one refusal (S7-1) is a contraindication, not a stamp.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text smaller than 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lensBlur` (S2-2): the schematic falls out of focus around the processor symbol: what matters most to a programmer is the processor's view of the world;
    - `bevelAlpha` (S2-3): the flat drawing rises into a solid board as it becomes a PCBA: the board you'll actually hold;
    - `contrast` (S4-1): the pages of a datasheet wash out to grey as they riffle past: turning every page and having nothing stick;
    - `levels` (S5-4): beyond the edge of its specified range, every input reads the same shade: accuracy falling off outside the range;
    - `lightLeak` (S6-5): light spilling through the new holes in the triceratops's frill: the erratum, light and temperature cycles putting holes in it;
    - `colorCorrection` (S6-6): the greyed feature list warmed back to full colour once the driver works: now it makes sense.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `interpolateColors`, CSS 3D for one tilt, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2, 1/4 and 3/4, never ½, ¼ or ¾.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:44.0 of recorded speech (1,184.04 s over 32 frames, including the three 4 s pauses), about **20:05** with ~0.65 s per scene for tails and gaps. 10 sections, 32 slides. |
| **Assumed audience** | A programmer who can read C and wants to write software that runs on a microcontroller: an application or server programmer new to hardware, or a hardware person new to software design. No electronics beyond "a voltage is high or low" and "an LED lights when current flows". |
| **Thesis** | Getting a new board to work is mostly reading, and the rest is taking tiny steps. A schedule's real job is to show the dependencies: some software can't be finished without the board, so start early on dev kits and write the bring-up tests while the boards are made. Bring a board up from the lowest level: one pin and one LED before the motor, with tests that run without you. Read a datasheet as the API manual of a library you didn't write: the description first, the theory of operation and timing diagrams as the driver's author, the errata for your revision, and the pinout, pin table, performance graphs and sample schematics when things go wrong. Choose parts by elimination, ratings first. And learn your processor like a new language, a few registers at a time. |
| **One-line answer** | The datasheet is the API: read it like one, and bring the board up in tiny steps. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Schedule** as a **Gantt chart**: one bar per activity, coloured by owner; **milestone** (◆); **dependency**; **waterfall**.
- **Development kit (dev kit)**, **reference design**, **schematic**, **CAD package**, **I/O map**, **header file**.
- **Bill of materials (BOM)**, **layout**, **fab**, **printed circuit board (PCB)**, **kitting**, **lead time**, **assembly**, **printed circuit board assembly (PCBA)**.
- **Bring-up**, **hardware tests**, **reproduce** a failure, **manufacturing tests**.
- **Datasheet** as an **API manual**; **feature list**, **block diagram**, **description**.
- **Absolute maximum ratings**, **(recommended) operating conditions**, **electrical characteristics**, **packaging**, **layout**, **mechanical**; **pinout**, **pin descriptions**, **performance characteristics**, **sample schematics**.
- **Active low** (a bar over the name, or `/`, `n`, `#`, `_`, `*`, `_N`); **asserted**.
- **Theory of Operation** / **Application Information**; **timing diagram**; **synchronized**; **normal mode**, **charge mode**, **boot sequence**; **ramp** (in transition); a signal drawn **both high and low** (unknown, or not watched); **dashed line** (order); **Te**, **Tu**, **TWAKE**, **TWALK** (named intervals, values in a table); **footnotes**.
- **Errata**; **revision** (of a datasheet, of a chip).
- **Must-haves** and **wants**; **price**, **lead time**, **vendor**, **distributor**; **typical characteristics**; **finalists**; **pin-for-pin compatible**; **headroom**; **family**.
- **Core**, **peripherals**, **8-bit**, **64-bit**, **registers**; **user manual** / **reference manual**, **family manual**, **getting started guide**, **slides**.

### Notation on screen
- **Words in Figtree; code, pin names, register cells and numbers in JetBrains Mono** (ligatures off).
- **Pin names:** with an overbar on the pinout (FT1, FT2, HND1, HND2 barred), with a slash in the pin table (`/FT1`), exactly as the source's two figures.
- **Voltages and temperatures** with spaces and signs: *2.7 V to 5 V*, *−0.3 to +6 V*, *−40 to +105 °C*, *120 V AC*, *5 V DC*. The source's "C" for temperatures is written °C.
- **Timing names** as the source writes them: *Te*, *Tu*, *TWAKE*, *TWALK*; no values are given for them, because the source gives none.
- **Fractions** as *1/4*, *3/4*; **arithmetic** as *12 + 4 = 16*.
- **Code:** one line of the video's own (`motor_run(FULL_SPEED);`, S0-2, *for example*), two header lines (S2-2, *for example*), C keywords (S8-1). The pin toggle of S3-2 is three plain-word lines on a card, marked *sketch*, not C.
- **No chip carries a vendor name or logo.** Package and chip names the voice says appear as plain text tags.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- *Qt* is said "cute"; *STM32F103* "S-T-M thirty-two F one-oh-three"; *Cortex-M4F* "Cortex M-four-F", *Cortex-M3* "Cortex M-three"; *fenestrae* "fe-ness-tree"; *120 V AC* "120 volts A-C", *5 V DC* "5 volts D-C". On screen they are written as on the left.
- LED, API, BOM, PCB, PCBA and I/O are spelled out ("L-E-D", "I-O"); VIN is "V-in", GND is "ground"; *Te*, *Tu*, *TWAKE*, *TWALK* are "T-e", "T-u", "T-wake", "T-walk". See Appendix B.

### Visual language
- **Ground and type,** the series' (`products/purpose-built/OUTLINE.md` §11): near-black ground #16181d, warm paper-white text, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for code and numbers.
- **Roles have colours, everywhere,** fixed through the video:
  - **blue** #6aa9ff: software you write: code cards, the application, the software team, its schedule bars, the *you* cursor;
  - **teal** #5ec4b6: interfaces and abstraction layers: drivers, the API-manual tabs, `io_map.h`, the family tab;
  - **slate** #9aa3b5: hardware: the microcontroller, boards, chips, the hardware team and its bars, with **copper** #e08a5b pins, wires and traces;
  - **lilac** #b39dff: registers and bits: register cells, active-low bars and slashes, the core square;
  - **gold** #ffbf5e: signals and time: scope traces, the time arrow, the gold chain, the time cursor, voltage markers, underlines;
  - **rose** #ee8fd8: interrupts and events; barely used in this video (none occur);
  - **green** #5fd99a with ✓ and **red** #ff6b6b with ✗: results, never colour alone; red also marks the "when things go wrong" tabs and the never-exceed zone.
- **One colour added for the pharmacy:** **label paper** #efe9dc for the pharmacy's paper things: leaflets and datasheet pages, the prescription pad and label, the auxiliary stickers' backing, the owing slip, the storage label, the key card. Sticker faces use the role colours (gold *READ LAST*, green *START HERE*).
- **Drawing:** flat, thin-outlined icons; no textures, no logos, no faces. The triceratops is a plain flat silhouette, never the source's artwork.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with copper pins down each side, an LED, a button, a sensor and a motor hanging off them. Built in S0-1; then S0-2, S2-4, S3-2, S3-3 and S9-1.
2. **The schedule.** The redrawn Gantt chart, no dates, bars coloured by owner (blue SW, slate HW, slate-and-blue striped HW + SW, grey hatched MFG, paper outline All), milestones as ◆. Built in S1-1; then S1-2, S1-3 (as two bars on a week ruler) and S1-4.
3. **The Triceratops datasheet.** The flat triceratops icon (also drawn as a chip outline with seven copper pins) and its datasheet front page: *Dino Industries*, *T. HORRIDUS · T. PRORSUS*, the title *Analog Triceratops*, the Features and Description columns, an empty block-diagram frame. First in S4-2; then S4-3, S5-2, S5-3, S6-1, S6-5, S6-6, S7-2 and S9-1.
4. **The scope panel.** A dark panel with a faint grid, gold traces, signal names on the left. In S3-2, S3-3, S5-3, S6-2, S6-3 and S6-4.
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source, as the series outline has them)
- **The board** with its LED and motor: `motor_run` fails on day one; one LED blink proves the board, the tools and the code; then the motor twitches.
- **The schedule:** requirements to production release; boards take 12 weeks and software 14.
- **The Analog Triceratops** from Dino Industries, "a prehistoric gait controller for leg actuators": its front page, seven-pin pinout and pin table, its normal, charge and boot timing, its errata (it may mature into a Torosaurus), and its absolute maximum ratings.
- **STM32F103** on an **Arm Cortex-M3** core, and its family manual: 88% / 10% / a few percent.

### Pause beats (4 s countdown ring each)
1. **S1.3, 12 weeks and 14 weeks.** *Boards take 12 weeks. Software takes 14. Both start on day one. When is the project done?* *(Not 14 weeks: some of the software can't be finished without the real board. Hopefully not 26, 12 + 14, because most of it can be written in parallel, on dev kits. Say 4 of the 14 weeks need the board: then it lands at 12 + 4 = 16. Where it really lands depends on the dependencies.)*
2. **S5.3, a pin reads 0 V.** *The probe is on pin 1, foot one. The scope shows a flat 0 V. Is the foot-one signal on or off?* *(On. The bar, or the slash in the pin table, says the pin is active low: low voltage means asserted. Read 0 V as off and you'll chase a bug that isn't there.)*
3. **S6.3, which is charge mode?** *HORN is pulled low at the dashed line. A: the normal pattern unchanged. B: all four together, high most of the time, with short low dips coming closer and closer. C: all four together, low most of the time, with short high pulses getting faster. Which is charge mode?* *(B. All four in step, in the ground state only a quarter of each cycle, and faster and faster. C has the rhythm but the wrong level: it forgot the bars.)*

---

## S0. Cold open (~1.1 min) *[pp. 51, 54]*

**S0.1: An embedded system**
- An embedded system: a microcontroller with copper pins down each side, and on those pins its peripherals: an LED, a button, a sensor and a motor.
- Above the hardware, a layer of drivers: code whose job is to talk to those parts. Above that, your code, the application.
- This video is about the bottom of that picture, and how a software person gets to know it.

*Voiceover (recorded, F01, 27.36 s; cues s1 12.80 · s2 18.40 · s3 21.84):*
> Here's an embedded system. In the middle, a microcontroller, with copper pins down each side. Hanging off those pins are its peripherals: an L-E-D, a button, a sensor and a motor. {s1} Above the hardware sits a layer of drivers: code whose job is to talk to those parts. {s2} And above that, your code, the application. {s3} Everything in this video is about the bottom of this picture, and how a software person gets to know it.

*Animation, slide S0-1 · An embedded system*
- On "embedded" (0.64 s) the slate microcontroller (recurring 1) sets low in the centre of the frame; on "copper" (4.16 s) its copper pins draw down each side. The peripherals hang on as named, each wire drawing from its pin: the LED on "L-E-D," (9.12 s), the button on "button," (10.08 s), the sensor on "sensor" (10.88 s), the motor on "motor." (11.76 s).
- **The device: the picture built from the ground up, then the top dimmed away.** s1 (12.80 s): on "drivers:" (14.56 s) a teal bar lowers onto the board, *drivers*; on "talk" (16.88 s) short teal ticks run down from it into each peripheral's pin.
- s2 (18.40 s): on "code," (19.68 s) a blue block lowers onto the teal bar, *your code (the application)*.
- s3 (21.84 s): on "bottom" (23.84 s) the blue block and the teal bar fade to outlines and a gold bracket closes round the board and the drivers' lower edge, *this video*. On "software" (25.64 s) the small blue *you* cursor slides down from the blue block to the board's edge and stops there.

**S0.2: The board arrives**
- Your code is ready (`motor_run(FULL_SPEED);`, *for example*). The new board lands on your desk; you flash it, and nothing moves.
- Two opinions within the hour: the software engineer says the hardware's broken, the hardware engineer says the software's broken. Neither knows; both are guessing.
- The better move is quieter: read the datasheet, and start with one LED. One blink proves the board, the tools and your code, at least that far.
- Title: *The Datasheet Is the API*. Making a new board work is mostly reading, and the rest is tiny steps.

*Voiceover (recorded, F02, 38.96 s; cues s1 3.76 · s2 8.56 · s3 17.04 · s4 20.16 · s5 25.84 · s6 37.12):*
> Your code is ready: motor run, full speed. {s1} The new board lands on your desk. You flash it, and nothing moves. {s2} Within the hour, there are two opinions. The software engineer says the hardware's broken. The hardware engineer says the software's broken. {s3} Neither of them knows. Both are guessing. {s4} The better move is quieter: read the datasheet, and start with one L-E-D. {s5} One blink, and you know the board, the tools and your code all work, at least that far. Most of making a new board work is reading, and the rest is taking tiny steps. {s6} This video is about both.

*Animation, slide S0-2 · The board arrives*
- On "ready:" (0.72 s) a blue code card sets at the left, `motor_run(FULL_SPEED);` (*for example*).
- s1 (3.76 s): on "lands" (4.48 s) the board (recurring 1) drops onto a desk line at the right. On "flash" (6.24 s) a thin blue progress bar runs from the card to the chip and fills; on "nothing" (7.12 s) the motor's shaft marker stays dead still where a spin arc should be.
- **The device: two blame arrows that meet and cancel.** s2 (8.56 s): on "software" (11.20 s) a flat icon at the left sends a blue arrow at the board, *the hardware's broken*; on "hardware" (14.08 s) a flat icon at the right sends a slate arrow at the code card, *the software's broken*. s3 (17.04 s): on "Neither" (17.04 s) both arrows swing to the middle and meet nose to nose; on "guessing." (19.24 s) they melt into one grey *?*.
- s4 (20.16 s): on "datasheet," (22.64 s) a paper datasheet slides in under the board, stapled to it like the leaflet on a prescription bag (*illustration*); on "one" (24.32 s) a gold ring circles the LED.
- s5 (25.84 s): on "blink," (26.08 s) the LED blinks green ✓ once, and ticks run back along its wire as named: to the board on "board," (27.36 s), to a tools icon on "tools" (28.16 s), to the code card on "code" (29.04 s); on "far." (31.00 s) a short gold limit line marks how far the ticks reached. On "reading," (33.60 s) a chip *reading* sets under the datasheet; on "tiny" (35.68 s) a chip *tiny steps* under the LED.
- s6 (37.12 s): on "both." (38.52 s) the two chips slide together under the title, which sets large: *The Datasheet Is the API*.

---

## S1. The project flow (~2.8 min) *[pp. 51–53]*

**S1.1: The ideal project flow**
- A product starts as an idea or a need. Features, cost and time to market become a design, and then a schedule: a Gantt chart, one bar per activity, coloured by who does it.
- First requirements, system design, choosing parts, early prototypes on dev kits. Then the hardware path: capture the schematic, review it, gather the parts, lay out the boards, fabricate and assemble them.
- The boards come back, get powered up, and bring-up begins; software runs on through an alpha, a beta and a release. Last, manufacturing software and production.
- Three moments to remember: the schematic review, the day the boards come back, and bring-up.

*Voiceover (recorded, F03, 49.36 s; cues s1 15.04 · s2 21.44 · s3 29.60 · s4 40.08 · s5 43.52):*
> A product starts as an idea, or a need. Someone turns features, cost and time to market into a design, and then a schedule. Here's one, as a Gantt chart: one bar per activity, coloured by who does it. {s1} First, requirements, system design, choosing parts, and early prototypes on development kits. {s2} Then the hardware path: capture the schematic, review it, gather the parts, lay out the boards, fabricate and assemble them. {s3} The boards come back, get powered up, and bring-up begins: making each peripheral work. Software development runs on through an alpha, a beta and a release. {s4} Last, manufacturing software and production. {s5} Three moments to remember: the schematic review, the day the boards come back, and bring-up.

*Animation, slide S1-1 · The ideal project flow*
- On "idea," (1.36 s) a small paper note, *idea*; on "design," (7.04 s) it becomes a slate-outlined block, *design*; on "schedule." (8.72 s) the schedule (recurring 2) opens across the frame: an empty grid with a time axis and no dates (*about ten months*), and an owner legend. On "coloured" (13.36 s) the legend's swatches pulse once: blue *SW*, slate *HW*, striped *HW + SW*, grey hatched *MFG*, paper outline *All*.
- **The device: each bar written in in its owner's colour as it is named, then three moments lifted onto a ribbon.** s1 (15.04 s): bars draw from the left, row by row: *requirements gathering* on "requirements," (15.68 s) and *system design* on "design," (17.04 s), both paper outline; *component selection* on "parts," (18.16 s), slate; *dev kit prototypes built* and *bring up* on "prototypes" (19.28 s), slate then striped; the long blue *dev kit prototesting* bar starts on "kits." (20.56 s).
- s2 (21.44 s): *schematic capture* on "schematic," (23.68 s), slate; the *schematic review* ◆ on "review" (24.64 s); hatched *kitting of components* on "gather" (25.40 s), overlapping slate *boards in layout* on "lay" (26.48 s); *fab and assembly* on "fabricate" (27.68 s).
- s3 (29.60 s): the *engineering prototype boards back* ◆ on "back," (30.32 s); slate *board power testing* on "powered" (31.20 s); striped *board bring up, peripherals working* on "bring-up" (32.08 s); a long blue *software development* bar on "Software" (35.60 s), its diamonds landing on "alpha," (37.72 s), "beta" (38.32 s) and "release." (39.04 s). s4 (40.08 s): blue *manufacturing software* on "manufacturing" (40.80 s) with its ◆; hatched *production start* on "production." (42.32 s), with *production kick off*, *production prototype* and *production release* ◆.
- s5 (43.52 s): the chart dims to 40%, and three items lift out onto a gold ribbon above it as named: the review diamond on "schematic" (45.40 s), the boards-back diamond on "day" (46.96 s), the bring-up bar on "bring-up." (48.64 s).

**S1.2: Each step waits**
- This is the ideal flow, a chain: requirements, design, parts, schematic, boards, bring-up, software, production. Each step waits for the one before it.
- A plan shaped like this is called waterfall. With hardware much of it is forced on you: you can't bring up a board that hasn't been made.
- And this is only part of the project: a real product also has mechanical engineering, server-side software, a marketing launch. This is the slice with hardware and embedded software in it: your slice.

*Voiceover (recorded, F04, 36.00 s; cues s1 2.32 · s2 14.16 · s3 22.96 · s4 31.28):*
> This is the ideal flow. {s1} Follow the gold chain: requirements, design, parts, schematic, boards, bring-up, software, production. Each step waits for the one before it. {s2} A plan shaped like this is called waterfall. With hardware, much of it is forced on you: you can't bring up a board that hasn't been made. {s3} And this is only part of the project. A real product also has mechanical engineering, server-side software, a marketing launch. {s4} This is the slice with hardware and embedded software in it. Your slice.

*Animation, slide S1-2 · Each step waits*
- On "ideal" (0.72 s) the schedule from S1-1 (recurring 2) sits full width, dimmed.
- **The device: a gold chain linked bar to bar.** s1 (2.32 s): on "gold" (2.88 s) a gold link appears on the first bar, and links snap closed from bar to bar as each step is named: "requirements," (4.56 s), "design," (5.48 s), "parts," (6.16 s), "schematic," (6.92 s), "boards," (7.92 s), "bring-up," (8.84 s), "software," (9.60 s), "production." (10.80 s). On "waits" (12.32 s) the chain draws taut.
- s2 (14.16 s): on "waterfall." (16.24 s) a thin trickle of gold runs down the chain from each bar's end onto the next bar's start, top left to bottom right: the shape that gives the plan its name. On "can't" (20.48 s) the bring-up bar tries to slide left and jolts to a stop against the end of the fab bar; the link between them glints.
- s3 (22.96 s): on "only" (23.44 s) the chart shrinks into the right half; three faint ghost rows set in beside it as named: "mechanical" (26.80 s), "server-side" (28.24 s), "marketing" (29.76 s).
- s4 (31.28 s): on "slice" (31.92 s) a round outline gathers the ghost rows and the chart as wedges of one disc, the chart's wedge edged in gold; on "Your" (34.96 s) that wedge lifts a little out of the disc, *your slice*.

**S1.3: Pause: 12 weeks and 14 weeks**
- Boards take 12 weeks to make, the embedded software 14, both starting on day one. When is the project done?
- Pause (4 s countdown).
- Not 14: some of the software can't be finished without the real board. Hopefully not 26 (12 + 14): most of it can be written in parallel, on dev kits. Say 4 of the 14 weeks need the board: then 12 + 4 = 16 (*for example*).
- Where it really lands depends on the dependencies. Finding them is the point of planning.

*Voiceover (recorded, F05, 39.32 s; cues s1 14.84 · s2 14.84 · s3 33.59; gap 10.84–14.84 s):*
> Here's why you plan. Say the boards take twelve weeks to make, and the embedded software takes fourteen. Both start on day one. When is the project done? {s1} `<gap 4>` {s2} Not fourteen weeks: some of the software can't be finished without the real board. Hopefully not twenty-six, twelve plus fourteen, because most of it can be written in parallel, on dev kits. Say four of the fourteen weeks need the board. Then it lands at twelve plus four: sixteen. {s3} Where it really lands depends on the dependencies. Finding them is the point of planning.

*Animation, slide S1-3 · Pause: 12 weeks and 14 weeks*
- On "twelve" (2.96 s) a slate bar, *boards: 12 weeks*, draws along a week ruler from 0 (recurring 2, cut down to two bars); on "fourteen." (5.92 s) a blue bar under it, *software: 14 weeks*. On "day" (8.16 s) both left ends pin to week 0. On "done?" (10.40 s) the question sets at the upper left, *Boards take 12 weeks. Software takes 14. When is the project done?*, and two tick marks wait on the ruler at 14 and 26.
- The countdown ring (recurring 5) runs from 10.84 s to 14.84 s in the top-right corner; nothing else moves.
- **The device: the software bar snapped like a scored tablet.** s2 (14.84 s): on "fourteen" (15.16 s) the 14 tick dims with a small ✗; on "twenty-six," (21.00 s) the 26 tick dims with a ✗. On "parallel," (25.08 s) most of the blue bar glows, *dev kits, toolchain, tests: in parallel*. On "four" (27.64 s) a score line cuts across the blue bar at week 10, like the groove on a tablet; on "board." (29.68 s) the bar snaps there and the 4-week piece slides right until it starts where the slate bar ends; on "sixteen." (32.28 s) the project's end flag lands at 16, between the two ticks, *12 + 4 = 16* (*for example*).
- s3 (33.59 s): on "dependencies." (36.04 s) a gold arrow draws from the slate bar's end to the 4-week piece, *dependency*; on "planning." (38.44 s) its head pulses once.

**S1.4: What a schedule tells you**
- A schedule tells you more than a ship date: what can run in parallel (dev-kit testing, the schematic, kitting and layout), who you need and when (around bring-up, hardware and software both), and when the money goes out (parts, and making boards).
- Then reality: bars slip, a board needs a fix, and the embedded software, last in line, is squeezed by every delay before it.
- So start early, on dev kits, and have bring-up tests ready before the boards arrive. Agile is fine too; the hardware still has its own schedule.

*Voiceover (recorded, F06, 40.24 s; cues s1 2.88 · s2 9.76 · s3 15.96 · s4 21.04 · s5 36.28):*
> A schedule tells you more than a ship date. {s1} It shows what can run in parallel: dev-kit testing, the schematic, kitting and layout all overlap. {s2} It shows who you need, and when: around bring-up, hardware and software are both on the hook. {s3} And it shows when the money goes out: on parts, and on making boards. {s4} Then reality. Bars slip, a board needs a fix, and the embedded software, last in line, gets squeezed by every delay before it. So start early, on dev kits, and have your bring-up tests ready before the boards arrive. {s5} Agile is fine too. The hardware still has its own schedule.

*Animation, slide S1-4 · What a schedule tells you*
- On "ship" (1.76 s) the schedule (recurring 2) returns with one flag at its far right, *ship date*.
- **The device: a time cursor swept across the chart, with three live readouts.** s1 (2.88 s): on "parallel:" (4.28 s) a gold vertical cursor sets at the chart's left edge and slides right, a readout over it counting the bars it crosses. It holds where four bars overlap, each lighting as named: "dev-kit" (5.16 s), "schematic," (6.28 s), "kitting" (7.20 s), "layout" (7.76 s); on "overlap." (8.64 s) the readout reads *4 at once*.
- s2 (9.76 s): on "who" (10.24 s) a second readout opens under the first, for owners; on "bring-up," (12.48 s) the cursor slides on to bring-up and the readout shows slate *HW* and blue *SW* together, *both on the hook*.
- s3 (15.96 s): on "money" (17.00 s) a third readout, a spend line, starts drawing along the bottom of the chart as the cursor sweeps back; it steps up at kitting on "parts," (18.32 s) and again at fab on "boards." (19.84 s).
- s4 (21.04 s): the readouts fold away. On "slip," (23.04 s) the hardware bars slide right; on "fix," (24.60 s) a red patch, *fix*, sets on the fab bar and it lengthens; on "squeezed" (27.84 s) the last blue software bar is pressed between the slipped bars and the fixed *ship date* flag, and shortens. On "early," (31.04 s) a blue sliver peels off it and slides left into the dev-kit rows; on "ready" (34.16 s) a small blue tag, *bring-up tests*, sets just before the boards-back diamond.
- s5 (36.28 s): on "Agile" (36.28 s) a grey note in the lower left, *Agile? Fine: the hardware still has its own schedule*; on "own" (39.28 s) the slate bars outline once.

---

## S2. From datasheets to a board (~2.2 min) *[pp. 53–54]*

**S2.1: Two teams, one timeline**
- Two teams work side by side. The hardware team reads datasheets and reference designs to choose the parts, ideally with you there. Dev kits get bought for the riskiest parts: usually the processor and the least understood peripherals.
- Then the schematic: it looks like weeks on one drawing, but most of the time is hunting for parts with the right function, price, size and temperature range.
- The software team isn't idle: on the dev kits it sets up a compiler and debugger, builds a way to get debug output, tries out the peripherals, and maybe builds a sandbox for algorithms.

*Voiceover (recorded, F07, 38.08 s; cues s1 3.28 · s2 16.20 · s3 20.36 · s4 26.44 · s5 30.00 · s6 32.20 · s7 34.40 · s8 35.80):*
> Meanwhile, two teams work side by side. {s1} The hardware team reads datasheets and reference designs to choose the parts, ideally with you in the room. Dev kits get bought for the riskiest parts: usually the processor, and the least understood peripherals. {s2} Then they draw the schematic. It looks like weeks on one drawing, {s3} but most of that time is hunting for parts with the right function, price, size and temperature range. {s4} You're not idle either. On the dev kits, the software team {s5} sets up a compiler and debugger, {s6} builds a way to get debug output, {s7} tries out the peripherals, {s8} and maybe a sandbox for algorithms.

*Animation, slide S2-1 · Two teams, one timeline*
- **The device: two strands braided into one rope.** On "two" (0.88 s) a slate strand and a blue strand start at the left edge and twist round each other as they draw rightward across the middle of the frame: one timeline, two teams. On "side." (2.52 s) small tags at their ends, *hardware team* and *software team*.
- s1 (3.28 s): on "datasheets" (4.60 s) a fan of paper sheets opens above the slate strand; on "reference" (5.28 s) a second fan, *reference designs*; on "choose" (6.52 s) three slate part icons drop out of the fans and hook onto the strand. On "you" (8.48 s) a short blue thread loops up from the blue strand to the parts. On "Dev" (9.88 s) a dev-kit board with its own copper pins hooks onto the blue strand; on "processor," (13.24 s) and "least" (14.08 s) two of the three parts glow gold, *riskiest*, and thin lines tie them to the dev kit.
- s2 (16.20 s): on "schematic." (16.96 s) a schematic draws above the slate strand; on "weeks" (18.72 s) the strand under it stretches long. s3 (20.36 s): on "hunting" (21.63 s) a cursor flicks across a grid of part icons, and four filter words pass over it as said: "function," (22.96 s), "price," (23.88 s), "size" (24.52 s), "temperature" (25.16 s).
- s4 (26.44 s): on "idle" (26.88 s) the blue strand thickens. Four blue beads thread onto it at the cues, each with a tiny icon: s5 (30.00 s) *compiler + debugger*, s6 (32.20 s) *debug output*, s7 (34.40 s) *try the peripherals*, s8 (35.80 s) *algorithm sandbox*.

**S2.2: What you take from the schematic**
- The schematic lives in an expensive CAD package, so you'll usually get a PDF at checkpoints. Review it all.
- What matters most to you is the processor's view of the world: what's on every pin. Many hardware engineers hand that over as an I/O map, one line per pin (two rows shown, *example*).
- Turn the I/O map into a header file: the pin assignments live in one place, and when the next board moves a pin, you change one line.

*Voiceover (recorded, F08, 30.00 s; cues s1 7.68 · s2 13.60 · s3 21.28 · s4 24.00):*
> The schematic lives in an expensive CAD package, so you'll usually get a PDF at checkpoints. Review it all. {s1} But what matters most to you is the processor's view of the world: what's on every pin. {s2} Many hardware engineers hand that over as an I-O map, one line per pin. These two rows are just an example. {s3} Turn the I-O map into a header file. {s4} Then the pin assignments live in one place, and when the next board moves a pin, you change one line.

*Animation, slide S2-2 · What you take from the schematic*
- On "CAD" (1.92 s) a schematic sheet fills the left two-thirds of the frame, many parts and nets; on "PDF" (4.24 s) a small *PDF* corner folds onto it; on "all." (6.92 s) a thin gold scan line passes over the whole sheet, top to bottom.
- **The device: a focus pull onto the processor.** s1 (7.68 s): on "processor's" (9.60 s) the processor symbol stays sharp while the rest of the sheet falls out of focus (`lensBlur` on the sheet layer, ramped in over half a second and held until "pin." (12.64 s)); on "every" (12.24 s) the processor's pins tick in turn.
- s2 (13.60 s): on "Many" (13.60 s) the blur eases off. On "I-O" (16.00 s) a two-column table slides out from the processor's pins to the right, *pin · what's connected*; on "line" (17.28 s) its rows write on, `PA5 · status LED` and `PB6 · sensor clock`; on "example." (20.08 s) a grey tag, *example*, sets beside them.
- s3 (21.28 s): on "header" (22.80 s) the rows re-type as two lines on a teal code card, `io_map.h` (*for example*):
  ```c
  #define STATUS_LED  PA5
  #define SENSOR_CLK  PB6
  ```
- s4 (24.00 s): on "place," (25.84 s) four small blue code cards below each point a thin line at the name `STATUS_LED`; on "moves" (27.60 s) the LED's pin on the processor symbol slides one place along; on "one" (29.12 s) only `PA5` in the header changes, to `PA6`, and the four lines stay where they are.

**S2.3: From drawing to desk**
- The drawing becomes a board, one station at a time. The schematic says how things connect, not exactly which parts. The bill of materials (BOM) says exactly which parts, usually with a datasheet link for each.
- Layout, often a different specialist, turns the schematic into copper traces. Fab makes the printed circuit board (PCB).
- Kitting gathers every part on the BOM; one part with a long lead time, and everything waits. Assembly puts the parts on the board, and you get a printed circuit board assembly (PCBA): the board you'll actually hold.

*Voiceover (recorded, F09, 40.00 s; cues s1 4.08 · s2 8.40 · s3 16.24 · s4 21.44 · s5 24.96 · s6 32.16 · s7 33.92):*
> Then the drawing becomes a board, one station at a time. {s1} The schematic says how things connect, not exactly which parts. {s2} The bill of materials, the B-O-M, says exactly which parts, usually with a datasheet link for each. {s3} Layout, often a different specialist, turns the schematic into copper traces. {s4} Fab makes the printed circuit board, the P-C-B. {s5} Kitting gathers every part on the B-O-M. One part with a long lead time, and everything waits. {s6} Assembly puts the parts on the board, {s7} and you get a P-C-B-A, a printed circuit board assembly: the board you'll actually hold.

*Animation, slide S2-3 · From drawing to desk*
- **The device: one drawing turned into a board in place.** On "drawing" (0.40 s) a small schematic sits in the centre of the frame, a single picture that every step below changes where it stands; a row of step names along the bottom, *schematic · BOM · layout · fab · kitting · assembly · PCBA*, lights one at a time.
- s1 (4.08 s): on "connect," (5.60 s) its nets glow, *connections*; on "which" (7.04 s) its part symbols show as empty outlines with a *?* in each.
- s2 (8.40 s): on "materials," (8.80 s) a paper list unrolls to the right, *bill of materials (BOM)*, one line per part; on "exactly" (11.44 s) each outline's *?* gives way to a part-number tag tied to its BOM line; on "datasheet" (13.84 s) a tiny datasheet icon sets at the end of each line.
- s3 (16.24 s): on "copper" (19.72 s) the nets straighten into copper traces at right angles and the symbols shrink to pads. s4 (21.44 s): on "printed" (22.24 s) a green board outline fills in under the traces: the bare PCB.
- s5 (24.96 s): on "gathers" (25.52 s) the BOM's lines tick and parts gather in a tray beside the board; on "lead" (29.12 s) one slot stays empty with a paper slip on it, *owing: long lead time*, like the slip a pharmacy hands over when one item is out of stock (*illustration*); on "waits." (30.72 s) the step row freezes for a beat, then the missing part drops in.
- s6 (32.16 s): on "board," (33.52 s) the parts fly from the tray onto their pads. s7 (33.92 s): on "P-C-B-A," (34.56 s) the flat drawing gains depth: `bevelAlpha` raises the board's edges and each part's body, ramping in until "hold." (39.76 s), so the drawing reads as a solid thing; on "actually" (39.28 s) the board tilts a few degrees towards the viewer.

**S2.4: Your job while the belt runs**
- While the boards are being made, write the tests that will bring them up: one per part, LED, button, flash, sensor, motor.
- Ask your electrical engineer which parts are riskiest, and write those tests first, on a dev kit if you can.
- When boards come back, the hardware engineer powers one up first, to check for power problems. Then you get a board, and bring-up starts.

*Voiceover (recorded, F10, 26.32 s; cues s1 4.72 · s2 11.44 · s3 14.68 · s4 18.16 · s5 23.72):*
> Your job while the belt runs: write the tests that will bring the boards up. {s1} One per part: L-E-D, button, flash, sensor, motor. {s2} Ask your electrical engineer which parts are riskiest. {s3} Write those tests first, on a dev kit if you can. {s4} When boards come back, the hardware engineer powers one up first, to check for power problems. {s5} Then you get a board, and bring-up starts.

*Animation, slide S2-4 · Your job while the belt runs*
- On "tests" (2.48 s) a paper prescription pad sets centre left, headed *Rx: bring-up tests* (*illustration*).
- **The device: the test list written on a prescription pad, the riskiest lines marked urgent and moved to the top.** s1 (4.72 s): lines write onto the pad as named: "L-E-D," (6.08 s), "button," (8.00 s), "flash," (8.72 s), "sensor," (9.52 s), "motor." (10.40 s).
- s2 (11.44 s): on "riskiest." (13.68 s) a red *urgent* mark sets beside *sensor* and *motor* (*for example*). s3 (14.68 s): on "first," (15.60 s) the two marked lines lift and slide to the top of the pad while the others move down; on "kit" (16.80 s) a small dev kit sets beside the pad and the top line ticks green.
- s4 (18.16 s): on "boards" (18.40 s) the board (recurring 1) arrives at the right; on "powers" (20.56 s) a slate meter needle beside it swings up; on "problems." (22.64 s) it settles in a green band, *power OK (hardware engineer)*.
- s5 (23.72 s): on "board," (24.48 s) the board slides across to the pad's side; on "bring-up" (25.20 s) the pad's top line lights, *bring-up starts*.

---

## S3. Board bring-up (~1.8 min) *[pp. 54–55]*

**S3.1: Two ways bring-up goes**
- Bring-up can go two ways: a good week of learning from someone who thinks differently, or a shouting match. Same board, same bugs; that part is up to you.
- The board will have bugs. You recompile a hundred times a day; a board gets made a few times per project, weeks per try. The sillier the mistake, the longer it takes to find: think of the longest you ever spent on a typo.
- So ask for help finding your problem, exactly that way. A bug found now is a gift: no customer ever sees it. And if the hardware engineer sits far away, lunches help.

*Voiceover (recorded, F11, 39.12 s; cues s1 2.16 · s2 5.44 · s3 11.44 · s4 26.56 · s5 31.04):*
> Bring-up can go two ways. {s1} A good week of learning from someone who thinks differently. {s2} Or a shouting match. Same board, same bugs. That part is up to you. {s3} And the board will have bugs. You recompile a hundred times a day; a board gets made a few times per project, weeks per try. The sillier the mistake, the longer it takes to find. Think of the longest you ever spent on a typo. {s4} So ask for help finding your problem. Put it exactly that way. {s5} A bug found now is a gift: no customer ever sees it. And if your hardware engineer sits far away, lunches help.

*Animation, slide S3-1 · Two ways bring-up goes*
- On "two" (1.04 s) a board sits in the centre with a flat icon on each side.
- s1 (2.16 s): on "learning" (2.80 s) a dotted line of small *?* marks travels between the two icons, and each turns into a green ✓ as it arrives. s2 (5.44 s): on "shouting" (6.08 s) the same line becomes red zigzags; on "Same" (7.28 s) a caption under the board, *same board, same bugs*; on "you." (10.64 s) the red zigzags fade and the dotted line returns.
- **The device: two loops at two speeds.** s3 (11.44 s): the icons step back. On "recompile" (13.76 s) a small blue loop, *edit · compile · run*, spins fast at the left, its counter racing to *100 a day* by "day;" (15.28 s); on "board" (16.08 s) a big slate loop, *design · fab · wait*, at the right starts creeping round; on "weeks" (18.72 s) its counter reads *weeks per try*, and it has not finished one lap. On "sillier" (20.40 s) a single line of code appears under the loops with one wrong character in it; on "longest" (24.00 s) a gold search beam sweeps the line from end to end, and stops on the typo on "typo." (25.52 s).
- s4 (26.56 s): on "help" (27.28 s) a paper note sets on the board, *ask for help finding **your** problem*; on "exactly" (29.52 s) the word *your* underlines.
- s5 (31.04 s): on "bug" (31.20 s) a red bug icon on the board; on "gift:" (32.72 s) it is wrapped in a paper parcel with a bow, *found early*; on "customer" (33.68 s) a grey shop-door outline at the far right stays shut. On "lunches" (38.16 s) a paper lunch bag slides across to the far icon.

**S3.2: The smallest step**
- The first rule of bring-up is size. Don't start with the fancy motor controller: if the motor doesn't move, you've learned almost nothing.
- Start with the smallest thing the board can do: turn one pin on, wait, turn it off. If the LED blinks, the power, the clock, the toolchain, the debugger and that pin all work: a lot of proof from three lines.
- Then do the least you can to make the motor move. Not run; just twitch.

*Voiceover (recorded, F12, 30.08 s; cues s1 2.96 · s2 9.28 · s3 15.44 · s4 24.72):*
> The first rule of bring-up is size. {s1} Don't start with the fancy motor controller. If the motor doesn't move, you've learned almost nothing. {s2} Start with the smallest thing the board can do: turn one pin on, wait, turn it off. {s3} If the L-E-D blinks, the power, the clock, the toolchain, the debugger and that pin all work. A lot of proof from three lines. {s4} Then do the least you can to make the motor move. Not run. Just twitch.

*Animation, slide S3-2 · The smallest step*
- On "size." (1.84 s) the board (recurring 1), its motor on one pin and its LED on another, and beside it a graduated oral dosing syringe (*illustration*), its marks running from small to large.
- **The device: start low, go slow: the dose drawn one mark at a time.** s1 (2.96 s): on "fancy" (3.92 s) the plunger pulls to the top mark, and a big blue card hangs on it, *motor controller*; on "move," (6.56 s) the motor stays still; on "nothing." (8.24 s) the card strikes through and the plunger slides back to empty.
- s2 (9.28 s): on "smallest" (9.92 s) the plunger draws to the first, smallest mark. Three plain lines type onto a lilac card (*sketch*): *LED pin on* on "on," (12.88 s), *wait* on "wait," (13.52 s), *LED pin off* on "off." (14.64 s); a gold pulse draws on a small scope panel (recurring 4) in step with them.
- s3 (15.44 s): on "blinks," (16.32 s) the LED blinks green ✓, and five links light back from it to labelled points on the board as named: "power," (17.28 s), "clock," (17.92 s), "toolchain," (18.56 s), "debugger" (19.36 s), "pin" (20.48 s). On "three" (23.28 s) the three lines on the card pulse together.
- s4 (24.72 s): on "least" (25.60 s) the plunger draws to the second mark; on "move." (27.20 s) the motor's shaft ticks a few degrees and back, a tiny gold blip on its line; on "run." (28.16 s) the top mark greys out; on "twitch." (29.36 s) the second mark lights green.

**S3.3: Three rules for bring-up**
- One: make each part testable on its own, even if that means a separate test project sharing the same modules.
- Two: start with the lowest level, and the smallest steps. Three: make the tests run without you; a failure someone else can reproduce can be fixed, sometimes before anyone's sure of the cause.
- The tests stick around: for the next board revision, and often on the factory line as manufacturing tests. Which tests to write depends on knowing the parts in depth: reading datasheets.

*Voiceover (recorded, F13, 36.00 s; cues s1 2.16 · s2 9.52 · s3 14.04 · s4 23.20 · s5 30.24):*
> Bring-up has three rules. {s1} One: make each part testable on its own, even if that means a separate test project sharing the same modules. {s2} Two: start with the lowest level, and the smallest steps. {s3} Three: make the tests run without you. If someone else can reproduce a failure, it can be fixed, sometimes before anyone's sure of the cause. {s4} And these tests stick around: for the next board revision, and often on the factory line, as manufacturing tests. {s5} Which tests to write depends on knowing the parts in depth. Which means reading datasheets.

*Animation, slide S3-3 · Three rules for bring-up*
- **The device: the three rules printed as the directions on a prescription label, with refills for the reuses.** On "three" (0.80 s) a paper label sets in the centre (*illustration*), headed *Bring-up · directions*, three numbered lines empty.
- s1 (2.16 s): on "testable" (3.92 s) line 1 prints, *each part testable alone*; on "separate" (6.48 s) a small side panel, *test project*, sets beside the label with the same blue module blocks as the main project, and on "same" (8.20 s) thin lines join the matching blocks.
- s2 (9.52 s): on "lowest" (11.04 s) line 2 prints, *lowest level, smallest steps*.
- s3 (14.04 s): on "without" (16.12 s) line 3 prints, *tests that run without you*. On "reproduce" (17.92 s) the test runs twice on the board (recurring 1) with no cursor in sight, and the two red failure traces on a small scope panel (recurring 4) lie exactly on top of each other, *reproducible*; on "fixed," (19.68 s) the trace turns green.
- s4 (23.20 s): on "around:" (24.72 s) a line prints at the label's foot, *Refills: 2*; on "revision," (26.08 s) the first refill ticks, *next board revision*; on "factory" (27.44 s) the second, *factory line*, and on "manufacturing" (28.40 s) a short row of boards each takes a green ✓.
- s5 (30.24 s): on "depth." (33.20 s) a folded paper datasheet slides out from behind the label; on "datasheets." (35.12 s) it comes to the front.

---

## S4. A datasheet is an API manual (~1.5 min) *[pp. 55–57]*

**S4.1: A chip is a library**
- Datasheets are hard to read: it's easy to turn every page and have nothing stick.
- A way in, if you write software: think of each chip as a library. Learning your processor and peripherals takes about as long as learning a big package (Qt, TensorFlow), and the datasheet is its API manual. You only need part of it, if you know which part.
- The catch: datasheets are written for an electrical engineer who already knows this part, or its cousin. Opening one is like walking into the middle of someone else's conversation.

*Voiceover (recorded, F14, 34.72 s; cues s1 8.56 · s2 23.84 · s3 30.24 · s4 31.44):*
> Datasheets are hard to read. It's easy to turn every page and have nothing stick. Here's a way in, if you write software. {s1} Think of each chip as a library. Learning your processor and peripherals takes about as long as learning a big package, like cute or TensorFlow, and the datasheet is its A-P-I manual. You only need part of it, if you know which part. {s2} The catch: datasheets are written for an electrical engineer who already knows this part, or its cousin. {s3} So when you open one, {s4} it's like walking into the middle of someone else's conversation.

*Animation, slide S4-1 · A chip is a library*
- **The device: pages that wash out as they turn.** On "Datasheets" (0.00 s) a thick paper datasheet sets in the centre. On "turn" (2.88 s) its pages riffle past, and `contrast` eases the datasheet layer down towards flat grey, so each page's text fades before it is gone; on "stick." (4.80 s) the last page is almost blank. On "way" (6.16 s) the contrast comes back to normal over half a second and the riffling stops.
- s1 (8.56 s): on "chip" (9.20 s) a slate chip sits on the left; on "library." (9.92 s) a blue library box of the same size on the right. On "package," (14.96 s) two name tags set behind the box, *Qt* on "cute" (16.00 s) and *TensorFlow* on "TensorFlow," (16.64 s). On "A-P-I" (19.16 s) a teal tab of the same shape slides under each, *datasheet* under the chip, *API docs* under the box. On "part" (21.28 s) a few of the datasheet's pages light and the rest dim; on "which" (22.56 s) the lit pages take small teal tabs.
- s2 (23.84 s): on "electrical" (26.24 s) the datasheet's top page slides away to show a dense two-column page headed *for the expert*, like a medicine's prescriber sheet rather than its patient leaflet (*illustration*); on "cousin." (29.36 s) a second, similar chip outline sets faintly behind the slate chip.
- s3 (30.24 s): on "open" (30.64 s) the dense page turns into a strip of jargon running right to left across the lower half of the frame. s4 (31.44 s): on "middle" (32.48 s) a frame sets on the strip mid-sentence, both ends of the sentence already cut off, *…as you'd expect from the last part…*; on "conversation." (34.00 s) the strip keeps running past the frame.

**S4.2: Start with the description**
- A part you won't meet at work: the Analog Triceratops, a prehistoric gait controller for leg actuators.
- The top of its datasheet looks like any other: the maker (Dino Industries), the part numbers (T. HORRIDUS, T. PRORSUS), the title; then two columns, features and a description.
- Skip the feature list on the first pass: it's a summary for people who've used three or four parts like this. The block diagram is the same. Come back to both at the end.
- Start with the description: short, about half a page, and dense.

*Voiceover (recorded, F15, 32.88 s; cues s1 8.00 · s2 13.52 · s3 17.76 · s4 28.08):*
> Here's a part you won't meet at work: the Analog Triceratops, a prehistoric gait controller for leg actuators. {s1} The top of its datasheet looks like any other: the maker, the part numbers, the title. {s2} Then two columns: features, and a description. {s3} Skip the feature list on your first pass. It's a summary for people who've used three or four parts like this. The block diagram is the same. Come back to both at the end. {s4} Start with the description. It's short, about half a page, and dense.

*Animation, slide S4-2 · Start with the description*
- On "Analog" (2.48 s) the flat triceratops icon (recurring 3) sets on the left; on "gait" (5.36 s) its legs step once in place; on "actuators." (6.64 s) copper leads grow from its feet.
- s1 (8.00 s): the datasheet front page (recurring 3) builds on the right: *Dino Industries* on "maker," (10.80 s); *T. HORRIDUS · T. PRORSUS* on "numbers," (12.00 s); the title bar *Analog Triceratops* on "title." (12.56 s).
- s2 (13.52 s): on "features," (15.48 s) the left column writes in, *Features: Ceratopsidae genus · Three-hoofed hands · No fenestrae frills · Ultrasmall brain · Supply range: 2.7 V to 5 V*; on "description." (16.32 s) the right column, *Description*, its paragraph as grey lines, with an empty block-diagram frame below.
- **The device: pharmacy auxiliary stickers stuck on the page.** s3 (17.76 s): on "Skip" (17.76 s) a round gold sticker presses onto the features column, *READ LAST*, and the column fades to 40% grey; on "block" (24.12 s) a second *READ LAST* sticker presses onto the block-diagram frame; on "end." (27.04 s) a small arrow on each sticker points to the page's foot.
- s4 (28.08 s): on "description." (28.96 s) a green sticker, *START HERE*, presses onto the description and its paragraph brightens; on "half" (30.88 s) a bracket marks its height, *about half a page*; on "dense." (32.16 s) its lines draw a little closer together.

**S4.3: Read it aloud**
- Read the description thoroughly, not a few words per paragraph. Underline what matters, which may be most of it. Read it aloud.
- Better still, explain it to someone. A real part's description says what it measures, drives or stores, and under what conditions; everything else hangs off that.
- If nobody's around, a teddy bear works. So does your electrical engineer.

*Voiceover (recorded, F16, 25.04 s; cues s1 4.40 · s2 7.92 · s3 9.28 · s4 20.48):*
> Read the description thoroughly, not a few words per paragraph. {s1} Underline what matters, which may be most of it. {s2} Read it aloud. {s3} Better still, explain it to someone. A real part's description says what it measures, drives or stores, and under what conditions. Everything else hangs off that. {s4} If nobody's around, a teddy bear works. So does your electrical engineer.

*Animation, slide S4-3 · Read it aloud*
- On "description" (0.36 s) the description from S4-2 enlarges to fill the left half: *Triceratops is a genus of herbivorous ceratopsid dinosaur that lived during the late Maastrichtian stage of the Late Cretaceous Period, around 68 to 65 million years ago in what is now North America.* On "few" (2.40 s) a faint skimming cursor hops a few words per line, then stops.
- s1 (4.40 s): on "Underline" (4.40 s) gold underlines draw phrase by phrase; by "most" (6.80 s) nearly the whole paragraph is underlined.
- s2 (7.92 s): on "aloud." (8.36 s) the underlines pulse word by word, as if read out.
- **The device: a hanging mobile: everything else hangs off the description.** s3 (9.28 s): on "explain" (10.24 s) the paragraph shrinks to a bar at the top centre; three tags drop from it on threads as named, "measures," (14.24 s), "drives" (14.96 s), "stores," (15.68 s), and a fourth on "conditions." (17.12 s). On "Everything" (18.32 s) the datasheet's other sections (*pinout*, *timing*, *ratings*, *registers*) hang from those tags on further threads, and the mobile settles with one slow sway.
- s4 (20.48 s): on "teddy" (21.84 s) a flat teddy-bear icon sits under the mobile; on "electrical" (23.80 s) a flat icon sits down beside it.

---

## S5. When things go wrong (~2.5 min) *[pp. 57–59]*

**S5.1: Skip now, come back later**
- After page one, the order varies, and not every datasheet has every section.
- The hardware team has already read some of it: absolute maximum ratings, operating conditions, electrical characteristics, packaging, layout, mechanical. Trust them, and skip those for now.
- Four more you can skip today but should remember: the pinout, the pin descriptions, performance characteristics and sample schematics. You'll be back for them when things go wrong (usually with an oscilloscope in your hand), or when the part works, just not as advertised.

*Voiceover (recorded, F17, 35.76 s; cues s1 5.52 · s2 18.40 · s3 27.52):*
> After page one, the order varies, and not every datasheet has every section. {s1} Some of it, the hardware team has already read: absolute maximum ratings, operating conditions, electrical characteristics, packaging, layout, mechanical. Trust them, and skip those for now. {s2} Four more you can skip today, but remember where they are: the pinout, the pin descriptions, performance characteristics and sample schematics. {s3} You'll be back for them when things go wrong, usually with an oscilloscope in your hand, or when the part works, just not as advertised.

*Animation, slide S5-1 · Skip now, come back later*
- On "order" (1.52 s) ten section tabs of the datasheet hang in a column; on "varies," (1.84 s) they reshuffle once; on "every" (4.16 s) two of them blink out and back in.
- **The device: six sections put on the back shelf, four given red emergency tabs.** s1 (5.52 s): on "hardware" (6.32 s) a slate back shelf appears along the top of the frame, like the pharmacist-only shelf behind the counter, *hardware team: already read*. Six tabs slide up onto it as named: "absolute" (8.64 s), "operating" (10.24 s), "electrical" (11.60 s), "packaging," (13.48 s), "layout," (14.40 s), "mechanical." (14.88 s). On "Trust" (15.92 s) a slate ✓ sets on the shelf; on "skip" (16.88 s) the shelf dims.
- s2 (18.40 s): the four left in front each take a red tab as named, like the "if things go wrong" panel of a medicine leaflet: "pinout," (22.00 s), "pin" (22.96 s), "performance" (24.48 s), "sample" (26.00 s).
- s3 (27.52 s): on "wrong," (29.04 s) the red tabs light; on "oscilloscope" (30.48 s) a gold scope probe sets beside them; on "advertised." (34.88 s) a small gold trace beside the probe drifts just off its target line.

**S5.2: The pinout**
- The pinout first: you need it when you probe the chip. The Triceratops has seven pins: feet and hands are pins 1 to 4, the front is pin 5 (VIN, the supply), the horn is 6, and the tail, 7, is ground.
- Four names have a bar over them: FT1, FT2, HND1, HND2. A bar means active low: the signal is on when the voltage is low.
- Other datasheets write it as a slash, a little n, a hash, an underscore, a star, or _N on the end. They all say the same thing: check whether this pin is active low.

*Voiceover (recorded, F18, 37.52 s; cues s1 17.28 · s2 19.44 · s3 24.32):*
> The pinout first: you need it when you probe the chip. The Triceratops has seven pins. Feet and hands are pins one to four. The front is pin five, V-in, the supply. The horn is six, and the tail, seven, is ground. {s1} Four names have a bar over them. {s2} A bar means active low: the signal is on when the voltage is low. {s3} Other datasheets write it differently: a slash, a little n, a hash, an underscore, a star, or underscore N on the end. They all say the same thing: check whether this pin is active low.

*Animation, slide S5-2 · The pinout*
- On "pinout" (0.16 s) the triceratops icon (recurring 3) becomes a chip outline in the centre. On "seven" (5.20 s) seven copper pins grow, and their names set as said: pins 1 and 2 at the feet on "Feet" (6.48 s), *FT1*, *FT2*; pins 3 and 4 at the hands on "hands" (6.88 s), *HND1*, *HND2*; pin 5 at the front on "front" (9.36 s), *VIN*; pin 6 at the horn on "horn" (13.44 s), *HORN*; pin 7 at the tail on "tail," (14.80 s), *GND*.
- s1 (17.28 s): on "bar" (18.24 s) bars draw themselves over FT1, FT2, HND1 and HND2.
- **The device: a test strip on which no line means yes.** s2 (19.44 s): on "active" (20.40 s) a pharmacy test strip sets beside pin 1 (*illustration*), its window showing a *control* line and a *test* line; on "on" (22.24 s) the test line fades out and the strip reads *positive*; on "low." (23.44 s) a gold voltage bar beside pin 1 drops to the bottom at the same moment: *bar over the name: on when the voltage is low*, as on a strip where no line means yes.
- s3 (24.32 s): pin 1's name is rewritten in place as each spelling is said: `/FT1` on "slash," (26.64 s), `nFT1` on "little" (27.44 s), `#FT1` on "hash," (28.48 s), `_FT1` on "underscore," (29.28 s), `FT1*` on "star," (30.32 s), `FT1_N` on "underscore" (31.28 s). On "same" (34.04 s) all six stack under the pin as one list with the barred name on top; on "active" (36.60 s) a bracket beside the list reads *check: active low?*

**S5.3: Pause: a pin reads 0 V**
- The probe is on pin 1, foot one, and the scope shows a flat 0 V. Is the foot-one signal on, or off?
- Pause (4 s countdown).
- On. The bar, or the slash in the pin table, says this pin is active low: low voltage means asserted. Read 0 V as off, and you'll chase a bug that isn't there.
- The pin descriptions table confirms it (symbol, pin, type, description): all four limbs are outputs, and each has a slash. In your code, when the software reads this pin, on reads as 0.

*Voiceover (recorded, F19, 39.96 s; cues s1 12.12 · s2 12.12 · s3 25.03 · s4 34.36; gap 8.12–12.12 s):*
> Your probe is on pin one, foot one. The scope shows a flat zero volts. Is the foot-one signal on, or off? {s1} `<gap 4>` {s2} On. The bar, or the slash in the pin table, says this pin is active low: low voltage means asserted. Read zero volts as off, and you'll chase a bug that isn't there. {s3} The pin descriptions table confirms it: symbol, pin, type, and what it does. All four limbs are outputs, and each has a slash. {s4} Carry it into your code: when your software reads this pin, on reads as zero.

*Animation, slide S5-3 · Pause: a pin reads 0 V*
- On "probe" (0.40 s) a gold probe touches pin 1 of the triceratops chip (recurring 3); on "scope" (3.20 s) the scope panel (recurring 4) opens at the right; on "flat" (4.00 s) its trace draws flat along the bottom of the grid, *0 V*. On "on," (6.88 s) the question sets: *Pin /FT1 reads 0 V. Is the foot-1 signal on or off?*
- The countdown ring (recurring 5) runs from 8.12 s to 12.12 s in the top-right corner; nothing else moves.
- s2 (12.12 s): on "On." (12.12 s) a green ✓, *on (asserted)*, sets beside the trace. On "bar," (13.24 s) the bar over FT1 glows lilac; on "slash" (14.28 s) a slashed `/FT1` echoes it beside the chip. On "asserted." (19.56 s) the flat trace tints green; on "off," (22.12 s) a ghost red tag, *off?*, appears over it, and on "there." (24.48 s) it is crossed out.
- **The device: the pin table matched row by row against the chip, as a pharmacist checks a label against the prescription.** s3 (25.03 s): on "table" (26.04 s) the seven-row pin table slides up under the chip: `/FT1 · 1 · O · Four-hoofed foot channel 1`, `/FT2 · 2 · O · Four-hoofed foot channel 2`, `/HND1 · 3 · O · Three-hoofed hand channel 1`, `/HND2 · 4 · O · Three-hoofed hand channel 2`, `VIN · 5 · I · Power supply`, `HORN · 6 · I · Mode setting`, `GND · 7 · I · Ground`. Its column heads light as named: "symbol," (27.40 s), "pin," (28.12 s), "type," (28.76 s), "does." (30.24 s). On "outputs," (31.72 s) a thin line ties each of the four `O` rows to its pin on the chip, ✓ by ✓; on "slash." (33.32 s) the four slashes light lilac.
- s4 (34.36 s): on "code:" (35.16 s) a small blue card sets under the scope; on "reads" (36.76 s) a value box on it fills with `0`; on "zero." (39.48 s) a gold caption, *on reads as 0*.

**S5.4: Performance and sample schematics**
- Two more sections for bad days. Performance characteristics: graphs of exactly what the part does. When it talks to you but still misbehaves, look here.
- Maybe accuracy falls off when the input drifts outside the specified range. Or it's rated to 70 degrees and sits next to a very warm processor (*for example*).
- Sample schematics are the electrical engineer's version of vendor driver code. If yours differs and the part misbehaves, ask your electrical engineer why: it might be nothing, or it might be important.

*Voiceover (recorded, F20, 34.24 s; cues s1 2.64 · s2 16.32 · s3 22.00 · s4 26.56):*
> Two more sections for bad days. {s1} Performance characteristics: graphs of exactly what the part does. When it talks to you but still misbehaves, look here. Maybe accuracy falls off when the input drifts outside the specified range. {s2} Or it's rated to seventy degrees and sits next to a very warm processor. {s3} Sample schematics are the electrical engineer's version of vendor driver code. {s4} If yours differs and the part misbehaves, ask your electrical engineer why. It might be nothing. It might be important.

*Animation, slide S5-4 · Performance and sample schematics*
- On "bad" (1.20 s) the two red-tabbed sections from S5-1, *performance characteristics* and *sample schematics*, set at the top.
- s1 (2.64 s): on "graphs" (4.72 s) a performance graph opens on the left: a gold trace across a shaded green band, *specified range* (*sketch*), and under the input axis a strip whose shade follows the input, dark to light. On "misbehaves," (9.28 s) a small red ✗ by a chip icon.
- **The device: an input drifting out of its window, where every reading turns the same.** On "input" (13.44 s) a gold marker on the input axis starts sliding right; on "drifts" (13.84 s) it crosses the band's edge, and `levels` sets the graph layer's input black and white points to the band's two edges, so beyond the edge the strip and the trace's fill flatten to one shade: the part can no longer tell inputs apart, held until "range." (15.44 s), *accuracy falls off*.
- s2 (16.32 s): on "rated" (17.04 s) a pharmacy-style storage label sets beside the part, *rated 0 °C to 70 °C* (*for example*); on "warm" (19.92 s) a slate processor icon slides up beside it and glows; on "processor." (20.24 s) a thermometer between them climbs past 70.
- s3 (22.00 s): on "schematics" (22.08 s) a small schematic sets at the right, *sample*; on "driver" (25.44 s) a teal tag beside it, *the hardware's vendor driver code*. s4 (26.56 s): on "yours" (26.64 s) a second schematic, *yours*, slides over it as a transparent overlay; the matching lines merge, and on "differs" (27.12 s) the one connection that doesn't shows doubled and takes a ring; on "why." (30.96 s) a *?* sets on the ring; on "nothing." (32.32 s) it turns grey, and on "important." (33.92 s) red.

---

## S6. Sections for software (~3.9 min) *[pp. 59–63]*

**S6.1: Theory of operation**
- Somewhere in the middle, the datasheet switches from tables to sentences: Theory of Operation, or Application Information. That's your section.
- Skim it, then read it start to end as the person writing the driver: How does it talk? How is it initialised? What must my code do? How strict is the timing? Mark whatever touches your code.
- The Triceratops has two modes. Normal mode: opposite limbs synchronized, foot one with hand two and foot two with hand one, each signal high for about a quarter of the cycle. Charge mode, with the horn pin pulled low: all four together, low for only about a quarter of each cycle, faster and faster. One pin picks the mode.

*Voiceover (recorded, F21, 47.52 s; cues s1 9.84 · s2 24.16 · s3 33.52 · s4 36.96):*
> Somewhere in the middle, the datasheet switches from tables to sentences: Theory of Operation, or Application Information. That's your section. {s1} Skim it, then read it start to end, as the person writing the driver. How does it talk? How is it initialised? What must my code do? How strict is the timing? Mark whatever touches your code. {s2} The Triceratops has two modes. In normal mode, opposite limbs are synchronized: foot one with hand two, foot two with hand one. {s3} Each signal is high for about a quarter of the cycle. {s4} Pull the horn pin low for charge mode: all four move together, low for only about a quarter of each cycle, and faster and faster. One pin picks the mode.

*Animation, slide S6-1 · Theory of operation*
- On "middle," (0.72 s) the datasheet's pages scroll upward fast, tables and graphs; on "sentences:" (3.52 s) the scroll slows to a page of prose, titled *Theory of Operation* on "Theory" (4.80 s), with *Application Information* written under it as its other name on "Application" (6.64 s). On "your" (8.72 s) a blue edge marks the page.
- s1 (9.84 s): on "Skim" (9.84 s) a quick cursor skims the page; on "start" (11.28 s) it goes back to the top and reads down. Four blue question cards stack at the right as asked: "talk?" (15.24 s), "initialised?" (16.40 s), "code" (18.44 s), "timing?" (20.40 s). On "Mark" (21.44 s) blue margin marks set beside three lines of the page.
- **The device: the triceratops walks its two gaits.** s2 (24.16 s): the triceratops icon (recurring 3) sets in the lower half; on "normal" (26.80 s) it starts a slow walk; on "opposite" (27.76 s) its diagonal legs light gold in pairs: foot one on "foot" (29.80 s) with hand two on "hand" (30.56 s), then foot two on "foot" (31.64 s) with hand one on "hand" (32.44 s).
- s3 (33.52 s): on "quarter" (35.36 s) a small cycle dial beside it shades one quarter, *each signal high about 1/4 of the cycle*.
- s4 (36.96 s): on "horn" (37.28 s) the horn pin lights and its level drops, *HORN low*; on "together," (40.56 s) all four legs lift and land together; on "quarter" (42.72 s) the dial re-shades, *low about 1/4*; on "faster" (44.08 s) the gait quickens, and again on "faster." (44.80 s). On "picks" (46.48 s) a lilac ring circles the horn pin.

**S6.2: Reading a timing diagram**
- Timing diagrams turn the text into something you can check on a scope. Normal mode: start on the left, with the names, and remember the bars: all four are active low.
- Time runs left to right. Hand 1 and foot 2 go high together for a quarter of the cycle; a quarter later, hand 2 and foot 1. So one hand goes down, and a little later the other comes up.
- Low is the ground state, a hoof planted: each limb is down three quarters of the time. (Drawn at a quarter; Appendix A.1.)

*Voiceover (recorded, F22, 32.24 s; cues s1 8.40 · s2 12.16 · s3 14.32 · s4 18.80 · s5 22.16 · s6 26.40):*
> Timing diagrams turn the text into something you can check on a scope. Here's normal mode. Start on the left, with the names. {s1} Remember the bars: all four are active low. {s2} Time runs left to right. {s3} Hand one and foot two go high together, for a quarter of the cycle. {s4} A quarter later, hand two and foot one. {s5} So one hand goes down, and a little later the other comes up. {s6} Low is the ground state, a hoof planted: each limb is down three quarters of the time.

*Animation, slide S6-2 · Reading a timing diagram*
- On "scope." (3.36 s) the scope panel (recurring 4) opens full width with its faint grid; on "normal" (4.80 s) a tag, *normal mode*. On "names." (7.36 s) four names set down the left, each with its bar: HND1, FT2, HND2, FT1.
- s1 (8.40 s): on "bars:" (8.88 s) the four bars glow lilac; on "low." (11.28 s) a bracket beside them reads *active low*.
- s2 (12.16 s): on "Time" (12.16 s) a gold arrow draws along the bottom, *time →*.
- s3 (14.32 s): on "Hand" (14.32 s) the HND1 and FT2 traces draw together, going high on "high" (16.08 s) for the first quarter of the cycle, then low. s4 (18.80 s): on "later," (19.28 s) the HND2 and FT1 traces draw high through the third quarter. The pattern repeats twice more across the panel.
- s5 (22.16 s): on "down," (23.20 s) a ring sets on HND1's falling edge; on "up." (25.52 s) it stretches along to HND2's rising edge, *one hand down, then the other up*.
- **The device: hoofprints pressed under the low stretches.** s6 (26.40 s): on "ground" (27.12 s) each trace's low stretches fill with a faint ground band; on "hoof" (28.32 s) a small hoofprint presses into the band under every low run; on "three" (30.72 s) a bracket across one cycle reads *down 3/4 of the time*.

**S6.3: Pause: which is charge mode?**
- Charge mode: the horn line is pulled low at the dashed line. Three guesses at what the limbs do next. Which one is charge mode?
- Pause (4 s countdown).
- B: all four in step, in the ground state only a quarter of each cycle, and faster and faster. C has the rhythm but the wrong level: it forgot the bars.
- The full picture: after the horn falls, an interval, Te. Then all four dip low together, closer and closer, until a crash. The horn is drawn both high and low, and after Tu the limbs ramp down into the boot sequence.

*Voiceover (recorded, F23, 42.04 s; cues s1 13.48 · s2 13.48 · s3 25.27; gap 9.48–13.48 s):*
> Now charge mode. The horn line is pulled low at the dashed line. Here are three guesses at what the limbs do next. Which one is charge mode? {s1} `<gap 4>` {s2} B. All four in step, in the ground state only a quarter of each cycle, and faster and faster. C has the rhythm but the wrong level: it forgot the bars. {s3} Here's the full picture. After the horn falls, an interval, T-e. Then all four dip low together, closer and closer, until a crash. The horn is drawn both high and low, and after T-u, the limbs ramp down into the boot sequence.

*Animation, slide S6-3 · Pause: which is charge mode?*
- On "charge" (0.32 s) a HORN trace runs across the top of the scope panel (recurring 4); on "pulled" (2.72 s) it drops low at a dashed line. On "three" (5.24 s) three candidate strips set below it, labelled A, B and C: **A**, the normal pattern unchanged; **B**, all four lines together, high most of the time, with short low dips coming closer and closer; **C**, all four together, low most of the time, with short high pulses getting faster. On "mode?" (8.96 s) the question sets: *HORN is pulled low. Which panel is charge mode?*
- The countdown ring (recurring 5) runs from 9.48 s to 13.48 s in the top-right corner; nothing else moves.
- s2 (13.48 s): on "B." (13.48 s) B's label rings green ✓ and A dims. On "step," (15.24 s) B's four lines pulse together; on "quarter" (17.32 s) one dip's width takes a bracket, *low 1/4*; on "faster." (19.64 s) the spacing between the dips is marked, shrinking. On "C" (20.84 s) C lights; on "bars." (24.60 s) its lines flip upside down and land exactly on B's, *C forgot the bars*, and C dims.
- **The device: the chosen strip unrolls into the full diagram.** s3 (25.27 s): on "full" (25.68 s) B widens to fill the panel under the HORN trace. On "interval," (28.44 s) an arrow spans from HORN's fall to the first dip, labelled *Te* on "T-e." (29.16 s). On "dip" (31.20 s) the four lines dip together; on "closer," (33.36 s) the dips crowd together; on "crash." (34.44 s) a break mark cuts the panel, *CRASH*. On "both" (36.40 s) the HORN line becomes a band drawn high and low at once; on "T-u," (38.44 s) a second arrow, *Tu*; on "ramp" (39.92 s) the four lines ramp down; on "boot" (41.04 s) a tag, *boot sequence*.

**S6.4: The rest of the notation**
- The boot sequence uses the rest of the notation. The supply steps up; an arrow with a name, TWAKE, marks an interval whose value belongs in a table, so look it up.
- Until then the horn is drawn both high and low: an input nobody's watching yet. The limbs ramp down: a ramp means a signal in transition. A dashed line shows order: this before that.
- After TWALK, normal mode begins. Read the footnotes: every mark on a timing diagram is a requirement your code may have to meet.

*Voiceover (recorded, F24, 34.32 s; cues s1 3.04 · s2 11.68 · s3 17.52 · s4 21.92 · s5 25.60):*
> The boot sequence uses the rest of the notation. {s1} The supply steps up. An arrow with a name, T-wake, marks an interval: its value belongs in a table, so look it up. {s2} Until then, the horn is drawn both high and low: an input nobody's watching yet. {s3} The limbs ramp down: a ramp means a signal in transition. {s4} A dashed line shows order: this before that. {s5} After T-walk, normal mode begins. And read the footnotes. Every mark on a timing diagram is a requirement your code may have to meet.

*Animation, slide S6-4 · The rest of the notation*
- On "boot" (0.28 s) the scope panel (recurring 4) shows the boot-sequence panel, VIN, HORN and the four limb lines, still empty; a paper key card sets at its right, ruled like a list of prescription abbreviations, *mark · means*.
- **The device: each mark lifted off the diagram into a key, like prescription shorthand.** s1 (3.04 s): on "supply" (3.12 s) VIN steps up. On "arrow" (5.04 s) an interval arrow draws, labelled *TWAKE* on "T-wake," (6.44 s); on "table," (9.88 s) a copy of it lifts into the key's first row, *arrow with a name: look up its value in the table*, and on "look" (10.64 s) a blank cell beside it, *TWAKE = ?*.
- s2 (11.68 s): on "both" (13.52 s) the HORN line draws as a band, high and low at once, until TWAKE ends, then high; on "nobody's" (15.84 s) a copy lifts into row 2, *both levels: unknown, or not watched*.
- s3 (17.52 s): on "ramp" (18.08 s) the four limb lines ramp down to low; on "transition." (20.80 s) row 3, *ramp: changing*.
- s4 (21.92 s): on "dashed" (22.08 s) a dashed vertical line draws at TWAKE's end; on "before" (24.40 s) row 4, *dashed line: this before that*.
- s5 (25.60 s): on "T-walk," (25.92 s) a second arrow, *TWALK*, and on "normal" (26.80 s) the first pulses: HND1 and FT2 high together, then HND2 and FT1. On "footnotes." (28.96 s) a tiny asterisk on the panel grows into a fifth row, gold, *read the footnotes*; on "requirement" (32.24 s) every row of the key takes a small blue box beside it, *my code must meet this*.

**S6.5: Errata**
- One more thing to read: the errata, corrections to the datasheet or to the part itself.
- The Triceratops's errata: it may mature into a Torosaurus, as light and temperature cycles put holes in its frill, so the frill isn't recommended for use. A table says which devices each datasheet covers.
- The front page's promise, *No fenestrae frills*, is no longer true: errata win. Most parts have some: search for the part number and the word errata. And match versions: datasheets have revisions, and so do chips.

*Voiceover (recorded, F25, 40.16 s; cues s1 3.04 · s2 18.16 · s3 19.92 · s4 23.60 · s5 35.36):*
> One more thing to read: the errata. {s1} Errata are corrections to the datasheet, or to the part itself. The Triceratops sheet says it may mature into a Torosaurus, as light and temperature cycles put holes in its frill. So the frill isn't recommended for use. {s2} So much for the frill. {s3} A table says which devices each datasheet covers. {s4} And the front page's promise, no fe-ness-tree frills, is no longer true. Errata win. Most parts have some: search for the part number and the word errata. {s5} And match versions. Datasheets have revisions, and so do chips.

*Animation, slide S6-5 · Errata*
- On "errata." (1.88 s) a red-edged paper sheet sets beside the front page (recurring 3), *Analog Triceratops Datasheet Errata*, with its subhead *Clarifications/corrections to the datasheet*.
- s1 (3.04 s): on "datasheet," (4.88 s) a thin line runs from the sheet to the datasheet; on "part" (6.24 s) another to the triceratops icon. On "Torosaurus," (10.52 s) a faint second silhouette, a Torosaurus, sets behind the icon.
- **The device: light leaking through the frill.** On "light" (11.76 s) a warm light rises behind the icon, and on "holes" (13.52 s) two holes open in its frill; `lightLeak`, on a copy layer at reduced opacity behind a soft mask, spills warm light through them onto the errata sheet until "frill." (14.24 s), and has faded by "use." (17.20 s). On "recommended" (16.68 s) the sheet's line reads *the frill is not recommended for use*, with a pharmacy warning label beside it, *store away from light*.
- s2 (18.16 s): on "frill." (18.88 s) the frill dims to an outline. s3 (19.92 s): on "table" (20.08 s) a small table writes on: *T. horridus, T. prorsus → Analog Triceratops* · *T. latus, T. utahensis → Analog Torosaurus*.
- s4 (23.60 s): on "promise," (24.56 s) the front page's feature line, *No fenestrae frills*, lifts and pins beside the errata; on "longer" (27.68 s) a red strike runs through it; on "win." (29.68 s) the errata sheet slides over it. On "search" (32.32 s) a small search field types *part number + errata*.
- s5 (35.36 s): on "versions." (36.16 s) two tags slide towards each other, *datasheet rev.* on "revisions," (38.08 s) and *chip rev.* on "chips." (39.44 s), and meet with matching codes (*for example*), like the batch number on a box and the one on its leaflet.

**S6.6: The tortoise wins**
- If you're very lucky, after all that reading you can just use the chip. Usually you write the driver and reread as you go: read, write the interface, reread; get it talking, reread; then use the chip.
- The tortoise wins this race. The hare skims, writes it all in one go, and debugs it all week.
- Once the driver works, go back and read the feature list: now it makes sense. And look around before diving in: the user manual, application notes with vendor example code, and other people's code for the same part.

*Voiceover (recorded, F26, 35.84 s; cues s1 8.32 · s2 15.12 · s3 22.24 · s4 27.52):*
> If you're very lucky, after all that reading you can just use the chip. Usually, you write the driver and reread as you go. {s1} Read, write the interface, reread. Get it talking, reread. Then use the chip. {s2} The tortoise wins this race. The hare skims, writes it all in one go, and debugs it all week. {s3} Once the driver works, go back and read the feature list. Now it makes sense. {s4} And look around before diving in: the user manual, application notes with vendor example code, and other people's code for the same part.

*Animation, slide S6-6 · The tortoise wins*
- On "lucky," (0.80 s) a direct arrow from the datasheet to a chip icon draws and fades, *rare*. On "driver" (5.92 s) a blue code card sets beside the datasheet; on "reread" (6.64 s) a thin loop joins them.
- **The device: a tortoise walking a read–write–reread track.** s1 (8.32 s): the loop opens into a track with five stations, which light as a flat tortoise icon reaches them: "Read," (8.32 s), "interface," (9.36 s), "reread." (10.32 s), "talking," (11.64 s), "reread." (12.56 s); on "chip." (14.24 s) it reaches *use the chip* and the code card fills.
- s2 (15.12 s): on "wins" (15.84 s) the tortoise's track glows green. On "hare" (17.52 s) a flat hare icon dashes straight across, missing every station; on "one" (19.28 s) it drops a full code card in one go; on "week." (21.20 s) a strip of five day cells beside it fills red, one per day.
- s3 (22.24 s): on "feature" (24.72 s) the greyed features column from S4-2 slides in, and `colorCorrection` lifts its saturation and warms it from grey back to full colour, until "sense." (26.64 s); each feature line takes a small tick.
- s4 (27.52 s): on "around" (28.08 s) three items set on a shelf below as named: *user manual* on "user" (30.00 s), *application notes + vendor example code* on "application" (31.04 s), *other people's code for this part* on "other" (33.84 s).

---

## S7. Evaluating parts (~1.9 min) *[pp. 64–66]*

**S7.1: Throw parts out fast**
- Sometimes you choose the part: a more advanced skill, usually learned after implementing other people's choices.
- The goal is to throw parts out fast: write down your must-haves and wants first. If your system runs on 5 V DC, a part that needs 120 V AC is out; don't study its features.
- Two things no datasheet has: price, which depends on how many you buy, and lead time: the perfect part may be six months away. For those, talk to the vendor or a distributor, and ask for example code and app notes while you're at it.

*Voiceover (recorded, F27, 38.56 s; cues s1 7.76 · s2 13.84 · s3 22.80 · s4 28.08 · s5 32.32):*
> Sometimes you choose the part. That's a more advanced skill, usually learned after implementing other people's choices. {s1} The goal is to throw parts out fast. Write down your must-haves and wants first. {s2} If your system runs on 5 volts D-C, a part that needs 120 volts A-C is out. Don't study its features. {s3} Two things no datasheet has: price, which depends on how many you buy, {s4} and lead time. The perfect part may be six months away. {s5} For those, talk to the vendor or a distributor, and ask for example code and app notes while you're at it.

*Animation, slide S7-1 · Throw parts out fast*
- On "choose" (1.04 s) a pile of datasheets sets at the left; on "implementing" (5.52 s) a small row of finished boards appears behind it, *other people's choices*, then dims.
- **The device: candidates checked against a contraindication card and refused at the counter.** s1 (7.76 s): on "throw" (8.80 s) a dispensing counter's edge draws across the middle of the frame; on "must-haves" (11.52 s) a paper card pins on it, *must-have: 5 V DC supply · works at our temperature*; on "wants" (12.48 s) a second, *want: low noise · small* (*for example*).
- s2 (13.84 s): on "5" (15.12 s) the first sheet slides up to the counter; on "120" (17.60 s) its tag reads *needs 120 V AC*, and the must-have card prints the match beneath its supply line, *contraindicated*; on "out." (19.92 s) the sheet is pushed straight back off the counter, ✗. On "features." (21.60 s) its features column stays folded shut.
- s3 (22.80 s): on "datasheet" (23.76 s) the next sheet shows two empty slots, *price* and *lead time*; on "price," (25.28 s) a price tag hangs in the first; on "many" (26.88 s) a quantity dial beside it turns from 10 to 10,000 and the unit price on the tag falls (*for example*).
- s4 (28.08 s): on "lead" (28.32 s) a delivery marker in the second slot starts sliding along a month ruler; on "six" (30.92 s) it stops at *6 months*.
- s5 (32.32 s): on "vendor" (33.60 s) a phone icon and a small tag, *vendor or distributor*; two extras slide in beside the slots as named, *example code* on "code" (36.24 s) and *app notes* on "notes" (37.36 s).

**S7.2: First filter: the ratings**
- The first filter is the sections you skipped as a driver writer: absolute maximum ratings and electrical characteristics.
- The Triceratops takes up to 6 V on VIN, so a 5 V supply is fine, and its 2.7 V to 5 V range sits inside that limit. When a part fails, write down why, or you'll reject it again next week.
- Next, typical characteristics: fast enough? Enough output? Acceptable noise? Keep two to four candidates: more than four, ask purchasing; one or none, your criteria may be too strict, so keep the best two anyway.

*Voiceover (recorded, F28, 38.56 s; cues s1 7.76 · s2 17.68 · s3 22.88 · s4 29.20):*
> The first filter is the sections you skipped as a driver writer: absolute maximum ratings and electrical characteristics. {s1} The Triceratops takes up to six volts on V-in, so a five-volt supply is fine, and its two point seven to five volt range sits inside that limit. {s2} When a part fails, write down why, or you'll reject it again next week. {s3} Next, typical characteristics: fast enough? Enough output? Acceptable noise? {s4} Keep two to four candidates. More than four, ask purchasing. One or none, your criteria may be too strict: keep the best two anyway.

*Animation, slide S7-2 · First filter: the ratings*
- On "absolute" (4.12 s) the redrawn absolute maximum ratings table sets on the left, headed *over operating free-air temperature range*: *VIN to GND −0.3 to +6 V · Output current 100 mA, momentary · Input current 10 mA, continuous · Maximum junction temperature 150 °C · Operating temperature range −40 to +105 °C · Storage temperature range −60 to +150 °C*.
- **The device: the supply range nested inside the never-exceed band on one voltage scale, like a dose window under a maximum dose.** s1 (7.76 s): on "six" (9.36 s) the VIN row lifts out into a vertical voltage scale at the right, its band from −0.3 to +6 V outlined, with a red *never exceed* zone above 6 V; on "five-volt" (11.52 s) a gold marker sets at 5 V; on "fine," (12.64 s) it takes a green ✓; on "two" (13.76 s) a narrower green band, *supply range 2.7 V to 5 V* (from the front page, recurring 3), draws from 2.7 to 5 inside the outline; on "inside" (16.00 s) the edges of both bands pulse, the inner band well clear of the red.
- s2 (17.68 s): on "fails," (18.24 s) a rejected sheet from the pile slides in at the bottom; on "why," (19.60 s) a paper note clips onto it, *why: needs 120 V AC*; on "again" (21.20 s) a faint ghost of the same sheet drifts back towards the pile and turns away at the note.
- s3 (22.88 s): on "typical" (23.68 s) three small gold gauges set in a row, their needles moving as asked: "fast" (25.56 s), "output?" (26.80 s), "noise?" (28.24 s).
- s4 (29.20 s): on "two" (29.52 s) a bracket, *2 to 4*, opens under the surviving sheets; on "four," (31.52 s) a fifth sheet tries to fit in and a tag sets, *ask purchasing*; on "none," (34.08 s) the bracket shrinks round a single sheet, *criteria too strict?*; on "best" (37.44 s) a second sheet slides back in beside it.

**S7.3: The deep round**
- With a few finalists, dig in. Are the applications like yours? If a part is only sold for underwater sensor networks, find out why before you put it in a toaster.
- The performance graphs will show requirements you didn't know you had (temperature, supply, noise): add them, in priority order.
- Find the tricky part of each driver and prototype a little: you're probably about to write it. Check the family: a pin-for-pin compatible part with more room is headroom, and headroom is worth a lot.
- And now the feature list at the top is written for you: you've become the reader it expected.

*Voiceover (recorded, F29, 38.56 s; cues s1 2.72 · s2 11.36 · s3 20.00 · s4 26.08 · s5 32.64):*
> With a few finalists, dig in. {s1} Are the applications like yours? If a part is only sold for underwater sensor networks, find out why before you put it in a toaster. {s2} The performance graphs will show requirements you didn't know you had: temperature, supply, noise. Add them, in priority order. {s3} Find the tricky part of each driver, and prototype a little. You probably are about to write it. {s4} Check the family: is there a pin-for-pin compatible part with more room? Headroom is worth a lot. {s5} And now the feature list at the top is written for you. You've become the reader it expected.

*Animation, slide S7-3 · The deep round*
- On "finalists," (0.48 s) three datasheets stand on the counter from S7-1 (callback).
- s1 (2.72 s): on "applications" (2.96 s) each sheet shows its application line; on "underwater" (6.32 s) one shows a buoy-and-sensor icon; on "toaster." (10.32 s) a flat toaster icon sets beside it with a *?*.
- s2 (11.36 s): on "graphs" (12.00 s) a small gold graph rises from each sheet; one curve from each lifts into a criteria card as a new line as named: "temperature," (15.40 s), "supply," (16.12 s), "noise." (16.88 s); on "priority" (18.48 s) the three new lines reorder themselves by importance.
- s3 (20.00 s): on "tricky" (20.40 s) a blue code card half types beside each sheet, one hard line highlighted; on "prototype" (22.48 s) a small board under one card blinks once.
- **The device: a bigger sibling slid under the chip, every pin landing on its partner.** s4 (26.08 s): on "family:" (26.40 s) a chip sits on its footprint; on "pin-for-pin" (27.84 s) a larger sibling slides in beneath it, and its copper pins line up one by one under the first chip's pins, all matching; on "room?" (29.84 s) the sibling's inside shows more memory blocks; on "Headroom" (30.64 s) a gap opens above the first chip's usage bar, *headroom*, like the same tablet made in a higher strength.
- s5 (32.64 s): on "feature" (33.52 s) the three finalists' feature lists sit side by side and matching lines connect across them; on "reader" (37.04 s) a blue tag sets over them, *written for you now*.

---

## S8. Your processor (~1.4 min) *[pp. 66–67]*

**S8.1: Your processor is a language**
- The most important part is the one your software runs on.
- Several vendors build chips around the same core (for example an Arm Cortex-M4F), but each surrounds it with different peripherals, and those are where your code talks. Moving between chips with the same core is easier than going from 8-bit to 64-bit, but expect differences.
- Learning a processor is nearly as much work as learning a language. More exactly, it's a big library with an odd interface: registers. You learn them the way you learned keywords: a few to start, more as you need them, the strange ones last.

*Voiceover (recorded, F30, 38.72 s; cues s1 3.92 · s2 10.16 · s3 15.52 · s4 22.88 · s5 32.24):*
> The most important part is the one your software runs on. {s1} Several vendors build chips around the same core, for example an Arm Cortex M-four-F. {s2} But each surrounds it with different peripherals, and those are where your code talks. {s3} Moving between chips with the same core is easier than going from eight-bit to sixty-four-bit. But expect differences. {s4} Learning a processor is nearly as much work as learning a language. More exactly, it's a big library with an odd interface: registers. {s5} You learn them the way you learned keywords: a few to start, more as you need them, the strange ones last.

*Animation, slide S8-1 · Your processor is a language*
- On "important" (0.64 s) a large slate chip outline sets in the centre; on "software" (2.40 s) a blue line runs from it up to a code card.
- **The device: one active ingredient pressed into four different tablets.** s1 (3.92 s): on "core," (6.16 s) a lilac core square drops into four unlabelled slate chip outlines in turn, like one active ingredient pressed into four makers' tablets (*illustration*); on "Cortex" (8.16 s) the core's label reads *Arm Cortex-M4F* (*for example*).
- s2 (10.16 s): on "different" (11.60 s) each chip grows its own ring of peripheral blocks, *timers*, *UART*, *SPI*, *ADC*, in different counts and places, the fillers of each tablet; on "talks." (14.48 s) blue lines from the code card land on the peripherals, not on the core.
- s3 (15.52 s): on "easier" (18.08 s) a short arrow hops between two of the four chips; on "eight-bit" (19.24 s) a tiny *8-bit* chip sets at the left, and on "sixty-four-bit." (19.84 s) a large *64-bit* chip at the right, a long arrow between them; on "differences." (21.72 s) small red dots mark where the two neighbours' rings differ.
- s4 (22.88 s): on "language." (25.84 s) a blue *language* tag sets beside the chip; on "library" (28.84 s) the chip's face opens into a box whose front is a row of lilac register cells; on "registers." (30.96 s) the row is labelled *the interface*.
- s5 (32.24 s): on "keywords:" (33.68 s) a strip of C keywords sets beside the row; on "few" (34.72 s) `if` `else` `while` light with a few register cells; on "more" (35.76 s) `enum` `do` `sizeof` with more cells; on "strange" (37.20 s) `static` `volatile` `union` with the last, obscure cells.

**S8.2: What to read about your processor**
- Pick what gets your time. Start with the vendor's user manual, or reference manual: its introduction says what the chip can do, how many timers, how memory is laid out.
- Get the vendor's manual, not the core's. For an STM32F103, built on an Arm Cortex-M3, about 88% of the Arm manual isn't for you; about 10% is in the vendor's family manual (STM32F10x); the last few percent you'll likely never need.
- Read the notes that tell the family apart, then the chapters for your board. The dev kit's getting started guide sets up your compiler and debugger before your board exists. The slides are good for choosing a processor, not for writing code.

*Voiceover (recorded, F31, 43.92 s; cues s1 1.92 · s2 10.96 · s3 29.44 · s4 33.92 · s5 39.60):*
> Pick what gets your time. {s1} Start with the vendor's user manual, or reference manual. Its introduction says what the chip can do: how many timers, how memory is laid out. {s2} Get the vendor's manual, not the core's. For an S-T-M thirty-two F one-oh-three, built on an Arm Cortex M-three, about eighty-eight percent of the Arm manual isn't for you. About ten percent is in the vendor's family manual, and the last few percent you'll likely never need. {s3} Read the notes that tell the family apart, then the chapters for your board. {s4} The dev kit's getting started guide sets up your compiler and debugger before your board exists. {s5} And the slides: good for choosing a processor, not for writing code.

*Animation, slide S8-2 · What to read about your processor*
- On "time." (1.08 s) three paper documents stand in a row, by thickness: a fat manual, a thinner guide, a slim slide deck.
- s1 (1.92 s): on "user" (2.96 s) the fat manual comes forward, *user manual*, with *reference manual* under it on "reference" (4.08 s); on "introduction" (5.68 s) it opens at its first page; on "timers," (8.40 s) a line, *timers: how many?*; on "memory" (9.36 s) *memory: how laid out?*
- **The device: a manual's page stack split by thickness.** s2 (10.96 s): on "core's." (12.80 s) a second, thicker stack sets beside it, *Arm core manual*; on "S-T-M" (14.32 s) a chip tag, *STM32F103*, and on "M-three," (18.40 s) *Arm Cortex-M3 core*. On "eighty-eight" (19.76 s) the bottom 88% of the core stack's pages slide away to the side and grey, *not for you*; on "ten" (23.52 s) the next 10% slide over into the vendor manual, *in the STM32F10x family manual*; on "few" (26.56 s) the thin top slice stays where it is, faint, *a few %: rarely needed*.
- s3 (29.44 s): on "family" (30.72 s) a teal tab, *STM32F10x*, spans the manual's spine with *F103* and its sibling names under it; on "board." (33.28 s) a few chapters in the manual light.
- s4 (33.92 s): on "getting" (34.72 s) the guide comes forward, showing a dev kit with a cable to a laptop; two icons tick green as named, "compiler" (36.72 s), "debugger" (37.28 s); on "exists." (38.96 s) a dashed outline, *your board*, sits beside the dev kit, still empty.
- s5 (39.60 s): on "slides:" (40.24 s) the slim deck fans out three pages; on "choosing" (41.20 s) a green ✓, *choosing a processor*; on "writing" (43.20 s) a grey ✗, *writing code*.

---

## S9. Outro (~0.7 min)

**S9.1: Recap**
- The datasheet is the API.
- Plan for dependencies, and write bring-up tests while the boards are made. Bring up in small steps: one LED before the motor, and tests that run without you.
- Read a datasheet like an API manual: the description first, the theory of operation and timing as the driver's author, and the errata. Know where to look when things go wrong: pinout, pin table, performance, sample schematics. Evaluate by elimination: ratings first, then two to four finalists.
- Your processor is the biggest datasheet of all: treat it like a new language, a few registers at a time.

*Voiceover (recorded, F32, 42.64 s; cues s1 3.76 · s2 8.32 · s3 15.12 · s4 24.24 · s5 31.12 · s6 36.16):*
> So: the datasheet is the A-P-I. {s1} Plan for dependencies, and write bring-up tests while the boards are made. {s2} Bring up in small steps: one L-E-D before the motor, and tests that run without you. {s3} Read a datasheet like an A-P-I manual: the description first, the theory of operation and timing as the driver's author, and the errata. {s4} Know where to look when things go wrong: pinout, pin table, performance, sample schematics. {s5} Evaluate by elimination: ratings first, then two to four finalists. {s6} Your processor is the biggest datasheet of all. Treat it like a new language: a few registers at a time.

*Animation, slide S9-1 · Recap*
- On "datasheet" (0.84 s) the Triceratops front page (recurring 3) returns with its features column empty; on "A-P-I." (2.08 s) a teal tab under it, *API manual*.
- **The device: the recap written in as the video's own feature list.** Each line writes into the empty features column with its role colour and a small callback icon:
  - s1 (3.76 s): on "dependencies," (4.56 s) *Plan for dependencies*, with the snapped software bar (callback S1-3); on "bring-up" (5.68 s) *write bring-up tests while the boards are made*.
  - s2 (8.32 s): on "small" (9.04 s) *Bring up in small steps*, with the syringe at its first mark (callback S3-2); on "L-E-D" (10.80 s) the board's LED (recurring 1) blinks once; on "without" (13.92 s) *tests that run without you*.
  - s3 (15.12 s): on "datasheet" (15.44 s) *Read a datasheet like an API manual*; sub-lines write on at "description" (17.92 s), "theory" (19.36 s) and "errata." (22.92 s), the last with the holed frill (callback S6-5).
  - s4 (24.24 s): on "wrong:" (26.00 s) *Know where to look when things go wrong*, with the red tabs (callback S5-1), which light as named: "pinout," (26.64 s), "pin" (27.36 s), "performance," (28.64 s), "sample" (29.20 s).
  - s5 (31.12 s): on "elimination:" (31.60 s) *Evaluate by elimination*; on "ratings" (32.96 s) the nested bands (callback S7-2); on "two" (34.16 s) *2 to 4 finalists*.
- s6 (36.16 s): on "processor" (36.88 s) the page slides aside for the slate processor chip with its lilac register row (callback S8-1); on "biggest" (37.44 s) a datasheet stack behind it grows taller than the Triceratops page; on "language:" (40.48 s) the blue *language* tag sets beside it; on "few" (41.12 s) a few register cells light, and on "time." (42.32 s) one more.

---

## Appendix A: Facts and corrections

From the series outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 4, and its *Corrections to the source*) and the rendered source pages. These bear on what is shown or said:
1. **Normal-mode highs last a quarter of the cycle.** The source's normal-mode timing diagram (p. 61) draws the highs at about a third of each period (≈ 80 px of a ≈ 232 px period, ≈ 34%), while its theory of operation says "about one quarter". The video redraws at a quarter: pair A (HND1, FT2) high for the first quarter, all low for the next, pair B (HND2, FT1) high for the third, all low for the last (S6-2; also the dial in S6-1). The voice says "a quarter" (F21, F22). The charge-mode lows in the source measure roughly 17–30% of their cycles, consistent with "about one quarter" (S6-3).
2. **Boot sequence: /FT2 and /HND1 rise together.** In the source's boot-sequence panel /FT2 rises a hair before /HND1, though they are a synchronized pair. S6-4 draws them together.
3. **Errata heading.** The source's errata sheet (p. 63) is headed "Classifications/corrections"; its text means clarifications and corrections. S6-5 writes *Clarifications/corrections to the datasheet*. The rest is the source's: the Triceratops may mature into the Torosaurus as light and temperature cycles cause the frill to develop fenestrae (holes), so the frill is not recommended for use; *T. horridus, T. prorsus → Analog Triceratops*, *T. latus, T. utahensis → Analog Torosaurus*. It contradicts the front page's *No fenestrae frills*; that is the point (errata override the datasheet).
4. **Temperatures in °C.** The ratings table (p. 65) writes "C"; S7-2 writes °C.
5. **"For example", not "i.e.".** The source's "a common core (i.e., Arm Cortex-M4F)" means one example of a shared core. The voice says "for example" (F30) and the screen marks the label *for example* (S8-1).
6. **The pin table, kept as the source has it** (p. 59): `/FT1 1 O`, `/FT2 2 O`, `/HND1 3 O`, `/HND2 4 O`, `VIN 5 I Power supply`, `HORN 6 I Mode setting`, `GND 7 I Ground`. The pinout (p. 58) agrees: pins 1–4 are the feet and hands, each barred; 5 VIN at the front; 6 HORN; 7 GND at the tail. The table types VIN and GND as `I`; real datasheets usually mark power pins separately, but the video keeps the source's table (S5-3).
7. **Pause beat 2's answer:** /FT1 is active low, so 0 V means asserted, on (S5-3). The theory of operation agrees: low is the hoof's ground state (S6-2).
8. **The ratings check** (S7-2): the front page's supply range 2.7 V to 5 V sits inside the absolute maximum VIN to GND −0.3 to +6 V, as it should; a 5 V supply passes. A part needing 120 V AC fails a 5 V DC system at once (S7-1). The table rows shown are the source's: −0.3 to +6 V; 100 mA momentary output; 10 mA continuous input; 150 °C junction; −40 to +105 °C operating; −60 to +150 °C storage.
9. **The schedule** (p. 52), redrawn with its rows and owners and no dates (the source's 15 date columns, three weeks apart, span about ten months). Kitting starts once the schematic review is done and overlaps layout in the chart; the voice lists it after fab. Not a contradiction (kitting needs only the BOM); S1-1 draws it as the chart has it.
10. **12 + 14 = 26.** The source says only "more than 14, hopefully less than 26". The 4 weeks that need the board, and 12 + 4 = 16, are the video's own illustration, labelled *for example* (S1-3), as the series outline decided.
11. **0 °C to 70 °C** is the source's generic rating example, not the Triceratops's (whose ratings say −40 to +105 °C operating). S5-4 shows only the generic one, labelled *for example*; the two never share a slide.
12. **No timing values.** The source says interval values are usually given in a table; the Triceratops has none. Te, Tu, TWAKE and TWALK appear only as names; the key's *TWAKE = ?* cell stays blank (S6-4).
13. **STM32F103 on an Arm Cortex-M3**, consistent with the source; 88% + 10% = 98%, leaving "the last few percent", shown as *a few %* rather than a computed 2% (S8-2).
14. **Illustrations, not from the source,** each labelled where it could be mistaken for data: `motor_run(FULL_SPEED);` (S0-2, *for example*); the stapled leaflet (S0-2); the two I/O-map rows and their `#define` lines, and `PA6` (S2-2, *example* / *for example*); the owing slip (S2-3); the prescription pad and its urgent marks on sensor and motor (S2-4); the dosing syringe and the three-line pin toggle (S3-2, *sketch*); the prescription label (S3-3); the jargon strip and the *for the expert* page (S4-1); the stickers (S4-2); the test strip (S5-2); the performance graph and the storage label (S5-4, *sketch*, *for example*); the key card (S6-4); the warning label and the revision codes (S6-5); the must-have card and the quantity prices (S7-1); the gauges (S7-2); the buoy and toaster icons (S7-3); the four tablets (S8-1).
15. **The datasheet front page** (p. 56), redrawn with the source's words: *Dino Industries*, *T. HORRIDUS, T. PRORSUS*, *Analog Triceratops*; Features *Ceratopsidae genus · Three-hoofed hands · No fenestrae frills · Ultrasmall brain · Supply range: 2.7 V to 5 V* (spaces added); the description as in S4-3.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the Part 4 entries (Qt, STM32F103, Cortex-M4F, Cortex-M3, V AC / V DC, fenestrae) and the general acronym rules; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| LED | "L-E-D" | F01, F02, F10, F12, F32 |
| API | "A-P-I" | F14, F32 |
| I/O map | "I-O map" | F08 |
| BOM | "B-O-M" | F09 |
| PCB, PCBA | "P-C-B", "P-C-B-A" | F09 |
| Qt | "cute" | F14 |
| VIN | "V-in" | F18, F28 |
| GND | "ground" | F18 |
| Te, Tu | "T-e", "T-u" | F23 |
| TWAKE, TWALK | "T-wake", "T-walk" | F24 |
| fenestrae | "fe-ness-tree" | F25 |
| 5 V DC, 120 V AC | "5 volts D-C", "120 volts A-C" | F27 |
| 6 V, 5 V, 2.7 V to 5 V | "six volts", "five-volt", "two point seven to five volt" | F28 |
| Cortex-M4F | "Cortex M-four-F" | F30 |
| 8-bit, 64-bit | "eight-bit", "sixty-four-bit" | F30 |
| STM32F103 | "S-T-M thirty-two F one-oh-three" | F31 |
| Cortex-M3 | "Cortex M-three" | F31 |
| 88%, 10% | "eighty-eight percent", "ten percent" | F31 |
| 12, 14, 26, 16 (weeks) | "twelve", "fourteen", "twenty-six", "sixteen" | F05 |
| 0 V | "zero volts" | F19 |
| 70 °C | "seventy degrees" | F20 |
| STM32F10x | not spoken; the voice says "the vendor's family manual" | F31 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part4/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 10 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to the series palette:** bg #16181d, ink paper-white, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b, and `paper` #efe9dc for the pharmacy's paper; the ring is gold.
2. **Write `src/motifs.tsx`** for this video: the board (microcontroller, copper pins, LED with a `lit` prop, button, sensor, motor with a shaft angle); the schedule (rows with owner styles, ◆ milestones, per-bar `grow` and `offset`, so S1-2 to S1-4 can chain, snap and slip the same bars); the Triceratops (silhouette with leg, frill and horn sub-parts, a `gait` phase, a `holes` prop; a chip-outline variant with seven pins and barred names) and its front page (columns, sticker slots, a `grey` amount for the features column); the scope panel (grid, named rows, traces from duty/phase/level arrays, ramps, both-level bands, dashed markers, interval arrows); and the pharmacy props as flat paper outlines (pad, label, sticker, syringe with marks, test strip, slip, storage and warning labels, key card).
3. **Audio.** Copy `deck/audio/F01.mp3 … F32.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 32 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F32`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'22.64s'`, the word's start as written in this outline); a helper `at('datasheet,', 22.64)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F05 has one 4.0 s gap, 10.841–14.838 s; F19 one, 8.124–12.121 s; F23 one, 9.482–13.479 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up. In F05, F19 and F23 the cue `s2` falls at the gap's end (the answer's first word); `s1` sits there too and starts nothing.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8: fade with an overlay, never with wrapper opacity):
   - `lensBlur` (S2-2, F08): on the schematic layer only, with the processor symbol drawn on a separate sharp layer above it; radius 0 → ~12 px over 9.60–10.1 s, held, back to 0 over 13.60–14.1 s.
   - `bevelAlpha` (S2-3, F09): on the board layer, drawn on a transparent background so the bevel follows the board's and the parts' outlines; depth 0 → full over 34.56–35.6 s, held to the scene's end (39.76 s and the tail). Light from the upper left.
   - `contrast` (S4-1, F14): on the datasheet layer only, eased down from 1 to about 0.2 over 2.88–4.80 s, back to 1 over 6.16–6.7 s. `contrast` pushes values away from mid-grey (§8), so check on a still that values below 1 really flatten towards grey. If the effect only raises contrast, run it the other way: draw the riffling pages in pre-washed, near-mid-grey tones and raise `contrast` on "way" (6.16 s) to snap them crisp.
   - `levels` (S5-4, F20): on the graph layer only (the trace's fill and the shaded input strip), input black and white points moving from 0 / 1 to the band's two edges over 13.84–14.6 s, held until 15.44 s, released by 16.32 s. Output range unchanged.
   - `lightLeak` (S6-5, F25): at full strength it fills its rectangle with opaque colour (§8), so run it on a copy layer at reduced opacity (~0.3), behind a soft radial mask centred on the frill's holes, warm colours only (gold and paper), 11.76 s to 14.24 s, fading out by 17.20 s.
   - `colorCorrection` (S6-6, F26): on the features column only, saturation 0 → 1 with a slight warm shift, 24.72–26.64 s; it has no lift or gain controls (§8), so use its saturation and temperature controls (or their nearest equivalents).

   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no face or drawn person beyond the flat role icons, no vendor name or logo on a chip, every illustration labelled, no text under 24 px); then render to `out/the-datasheet-is-the-api.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 20:05.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *The Datasheet Is the API*, the old deck's title, kept. The recorded voice opens the outro on "So: the datasheet is the A-P-I." (F32). The title card drops the old series line.
- **Recorded lines that break a rule:** none.
  - F01 ("Everything in this video") and F02 ("This video is about both") refer only to this video.
  - F10 opens "Your job while the belt runs". The belt was the old deck's conveyor picture, which the remake drops (S2-3 changes one drawing in place). The line still reads as a figure of speech, the boards moving through production, so it is left as recorded and the slide keeps its recorded title.
  - The voice names roles only (engineers, someone, purchasing, a customer, the vendor or a distributor) and no person. The software packages (Qt, said "cute", and TensorFlow) and chips (Arm Cortex-M4F, STM32F103, Arm Cortex-M3) are named as the source names them; they appear as text labels only.
- **Series decisions for this video** (`products/purpose-built/OUTLINE.md` §10), all kept: the vendor chip outlines are unlabelled (S8-1); the two I/O-map rows are kept and captioned *example* (S2-2); the 16-week illustration is kept (S1-3); the joke rows of the ratings table (*Animation period 68 to 65 Mya*, *Top charge speed 24 km/h*) are dropped (S7-2).
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old F02 title card's *video 4 of 11* is gone.
  - The old refresher (F01) keeps its picture, now built from the ground up and dimmed from the top.
  - The old cold open's two speech bubbles turning red (F02) become two blame arrows that meet and cancel into a *?*.
  - The old Gantt chart (F03–F06) is kept as the schedule (recurring 2). Its gold highlighters (F06) become a time cursor with three live readouts, and the ideal flow (F04) a gold chain. The pause beat's split bar (F05) snaps at a score line like a tablet.
  - The old two horizontal lanes (F07) become a braid: split screens are an earlier video's device.
  - The old magnifier on the processor (F08) becomes a focus pull (`lensBlur`), and the `io_map.h` tab gets two `#define` lines (*for example*) and a moved pin.
  - The old conveyor belt from schematic to PCBA (F09) becomes one drawing changed in place: conveyors are an earlier video's device. Its stalled red bin becomes an *owing* slip.
  - The old list of hardware tests (F10) becomes a prescription pad, and the EE's pointing becomes urgent marks.
  - The old bring-up scenes (F11–F13) keep the fast and slow loops (F11) as the main device, with the bug as a wrapped parcel and the lunch as a paper bag; the old one-liner card (F12) gets the dosing syringe; the old three stacked rule cards (F13) become a prescription label with refills.
  - The old chip-and-library pair (F14) keeps the pair and adds the washed-out pages (`contrast`); the old EE icons in conversation become a running jargon strip, so no figures talk.
  - The old grey *skip for now* tags (F15) become auxiliary stickers; the old teddy bear (F16) stays, under a new mobile.
  - The old scroll with a shelf and bookmarks (F17) becomes a back shelf and red emergency tabs.
  - The old cycling notations (F18) are kept as rewrites of one name, and a test strip carries the meaning of active low (not a bit-and-LED swap, an earlier video's device).
  - The old two-panel performance frame (F20) gets the clipping window (`levels`) and the overlaid schematics.
  - The old theory-of-operation typing (F21) becomes the triceratops walking its two gaits.
  - The old normal-mode panel (F22) is redrawn at a quarter duty, with hoofprints for the ground state.
  - The old boot-sequence labels (F24) become a key card of marks.
  - The old errata scene (F25) gets light through the frill (`lightLeak`) and matching revision tags.
  - The old tortoise loop (F26) keeps the tortoise and hare; the un-greying of the feature list gets `colorCorrection`.
  - The old funnel (F27) becomes the counter and the contraindication card; the old calendar flipping six months becomes a marker on a month ruler (torn-off calendars are an earlier video's device).
  - The old ratings comparison (F28) becomes nested bands on one voltage scale.
  - The old balance between a book and a chip (F30) is dropped; the core goes into four tablets.
  - The old pie chart (F31) becomes a page stack split by thickness.
  - The old five recap lines (F32) become the video's own feature list on the Triceratops front page.
- **Pharmacy world.** Every metaphor is from the pharmacy (header). The software library of S4-1 and the toaster and underwater sensor network of S7-3 are the voice's own examples, drawn as plain icons, not metaphors. The tortoise, hare and teddy bear are the source's.
- **Heavy effects.** All six were allotted to this video, and none is swapped. Each sits where its meaning is the slide's idea: `lensBlur`, what matters most to a programmer; `bevelAlpha`, a drawing becoming a board you hold; `contrast`, pages that don't stick; `levels`, a reading that stops following outside its range; `lightLeak`, the light that puts holes in the frill; `colorCorrection`, a feature list that finally makes sense.
- **Build deviations (Remotion scenes, 2026-12-12).** Built as outlined, with these changes:
  - F02: the bring-up step is shown as *blink ✓*.
  - F03: the schedule carries no production-milestone labels, only ◆ marks.
  - F08: the schematic also has a labelled LED net on the processor, so the moved pin has something to move.
  - F09: the board's part tags show reference designators (U1, R1, …), not part numbers.
  - F11–F13: a few short captions were added (the typo card `motor_run(FULL_SPEDD);` is marked *for example*, and the three-line card is marked *sketch*).
  - F23: the HORN both-levels band sits after the crash, labelled *HORN drawn both high and low*.
  - F25: the `lightLeak` copy layer (opacity 0.45, radial mask) spills only weakly onto the errata sheet.
  - F27: the must-have card shows *contraindicated* as a line of its own; the price dial is marked *for example*.
  - F29: the finalist cards show short application lines (the underwater sensor network, the toaster).
  - F31: the family tab reads *STM32F10x* with *F103 · …* under it, not a list of sibling names. When the getting started guide arrives, the core manual's stack and its labels fade out fully.
  - F32: the recap page shrinks to a small, dimmed thumbnail at the left (its text falls below 24 px there) while the processor and its manual take the stage.
- **Page tags** are PDF page numbers from `source/part4.md`: the cold open from pp. 51 and 54; the project flow pp. 51–53 (schedule p. 52); hardware design pp. 53–54; bring-up pp. 54–55; datasheets as API manuals pp. 55–57 (front page p. 56); the sections for when things go wrong pp. 57–59 (pinout p. 58, pin table p. 59); the sections for software pp. 59–63 (timing diagrams p. 61, errata p. 63); evaluating parts pp. 64–66 (ratings p. 65); your processor pp. 66–67.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 4.1 (refresher) | p. 51 |
| F02 | S0.2 | 4.1 (board arrives, title) | pp. 51, 54 |
| F03 | S1.1 | 4.2 | pp. 51–52 |
| F04 | S1.2 | 4.2 | pp. 52–53 |
| F05 | S1.3 | 4.2 (pause beat 1) | p. 53 |
| F06 | S1.4 | 4.2 | p. 53 |
| F07 | S2.1 | 4.3 | p. 53 |
| F08 | S2.2 | 4.3 | pp. 53–54 |
| F09 | S2.3 | 4.3 | p. 54 |
| F10 | S2.4 | 4.3 | p. 54 |
| F11 | S3.1 | 4.4 | pp. 54–55 |
| F12 | S3.2 | 4.4 | p. 55 |
| F13 | S3.3 | 4.4 | p. 55 |
| F14 | S4.1 | 4.5 | pp. 55–56 |
| F15 | S4.2 | 4.5 | pp. 56–57 |
| F16 | S4.3 | 4.5 | p. 57 |
| F17 | S5.1 | 4.6 | p. 57 |
| F18 | S5.2 | 4.6 | pp. 57–58 |
| F19 | S5.3 | 4.6 (pause beat 2) | pp. 58–59 |
| F20 | S5.4 | 4.6 | p. 59 |
| F21 | S6.1 | 4.7 | pp. 59–60 |
| F22 | S6.2 | 4.7 | pp. 60–61 |
| F23 | S6.3 | 4.7 (pause beat 3) | p. 61 |
| F24 | S6.4 | 4.7 | pp. 61–62 |
| F25 | S6.5 | 4.7 | pp. 60, 63 |
| F26 | S6.6 | 4.7 | pp. 62–63 |
| F27 | S7.1 | 4.8 | p. 64 |
| F28 | S7.2 | 4.8 | pp. 64–65 |
| F29 | S7.3 | 4.8 | pp. 65–66 |
| F30 | S8.1 | 4.9 | p. 66 |
| F31 | S8.2 | 4.9 | pp. 66–67 |
| F32 | S9.1 | 4.10 (recap) | — |

Not used, as in the series outline: the opening list of skills (forward-looking); the further-reading pointers; the NDA tip; the named online distributor; the joke rows of the ratings table; the source's documents after the getting started slides (application notes, wikis and forums, vendor visits, the processor datasheet, processor errata), which fall outside this range.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the schedule, the Triceratops datasheet, the scope panel, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the system built from the ground up, the top layers dimmed away; the *you* cursor at the board's edge | — |
| S0-2 | two blame arrows that meet nose to nose and melt into a *?*; the leaflet stapled to the board | — |
| S1-1 | bars written in by owner colour as named; three moments lifted onto a gold ribbon | — |
| S1-2 | a gold chain linked bar to bar, a trickle down it (waterfall); the project as a disc, your wedge lifted | — |
| S1-3 | the software bar scored and snapped like a tablet; the dependency arrow | — |
| S1-4 | a time cursor swept across the chart with three live readouts; the last bar squeezed against the ship date | — |
| S2-1 | two strands braided into one rope, parts and beads threaded on | — |
| S2-2 | a focus pull onto the processor; the I/O map re-typed as a header; one pin moved, one line changed | `lensBlur` |
| S2-3 | one drawing turned into a board in place; an owing slip for the long-lead part; the board rising solid | `bevelAlpha` |
| S2-4 | the test list on a prescription pad, urgent lines moved to the top | — |
| S3-1 | two loops at two speeds, a hundred laps against one; the typo found by a sweeping beam; the bug wrapped as a gift | — |
| S3-2 | a dosing syringe drawn one mark at a time: start low, go slow | — |
| S3-3 | the three rules as directions on a prescription label, refills for the next board and the factory; two failure traces lying on top of each other | — |
| S4-1 | pages washing out to grey as they riffle; the chip and the library given the same tab; a conversation entered mid-sentence | `contrast` |
| S4-2 | auxiliary stickers on the datasheet: *READ LAST*, *START HERE* | — |
| S4-3 | underlines read out; a hanging mobile with everything hanging off the description | — |
| S5-1 | six sections put on the back shelf; four red emergency tabs | — |
| S5-2 | a test strip on which no line means yes; one pin name rewritten six ways | — |
| S5-3 | the pin table matched row by row against the chip, like a label checked against a prescription | — |
| S5-4 | an input drifting out of its window, where every reading turns the same shade; two schematics overlaid | `levels` |
| S6-1 | the triceratops walking its two gaits, diagonal pairs then all four, faster and faster | — |
| S6-2 | hoofprints pressed under each low stretch of the traces | — |
| S6-3 | three candidate strips; C flipped onto B; the chosen strip unrolled into the full diagram | — |
| S6-4 | each mark lifted off the diagram into a key, like prescription shorthand | — |
| S6-5 | light leaking through the frill's new holes; revision tags meeting like a batch number and its leaflet | `lightLeak` |
| S6-6 | a tortoise walking a read–write–reread track while the hare dashes past into a red week; the feature list warmed back to colour | `colorCorrection` |
| S7-1 | candidates checked against a contraindication card and refused at the counter; a quantity dial; a marker on a month ruler | — |
| S7-2 | the supply range nested inside the never-exceed band on one voltage scale; a why-note that turns a ghost away | — |
| S7-3 | a bigger sibling slid under the chip, every pin landing on its partner: the same tablet in a higher strength (callback S7-1's counter) | — |
| S8-1 | one active ingredient pressed into four different tablets, each with its own ring of peripherals; keywords and registers lit in three waves | — |
| S8-2 | a manual's page stack split by thickness: 88 · 10 · a few | — |
| S9-1 | the recap written in as the video's own feature list on the front page (callbacks S1-3, S3-2, S5-1, S6-5, S7-2, S8-1) | — |
