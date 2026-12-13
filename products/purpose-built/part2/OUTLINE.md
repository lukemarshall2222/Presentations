# Draw It Four Ways
### Four sketches of one small device with a screen, and how to design its software so the next change lands in one box: encapsulation, a common driver shape, and drivers as adapters
*Source: a book on embedded software design, `material/Making-Embedded-Systems-2e.pdf` (2nd ed.), the chapter "Creating a System Architecture", PDF pp. 19–36 (printed pp. 18–35). Beats, Check notes, code and pause beats are those of Part 2 of the series' old outline (`products/purpose-built/OUTLINE.md`, lines 409–817), with its corrections applied (Appendix A). Production metadata only: the screen and the voice never cite it.*

A rendered video (Remotion, 1920×1080) of 32 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 32 files `F01.mp3` … `F32.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title card's and end card's *Purpose-Built · video 2 of 11* are dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; page tags like *[pp. 26–29]* are production notes only. The recorded voice refers only to "this video" (F03, F31), meaning this one, never outside it (Appendix D).
- **No people on screen or in the voice beyond what is already recorded.** The voice mentions roles only: a child and an adult (F06), a local scientist and the emergency services (F07), the hardware designer (F08), "good people" (F23), a helper (F24). The child, the adult, the scientist, the responders and the helper appear only as plain flat icons, never with faces; the toy is a flat icon; the hardware designer and "good people" are never drawn. Chips and boards are generic icons with no logos and no vendor part numbers (Appendix D).
- **Forward references are dropped** on screen. The voice makes none beyond this video.
- **Code, numbers and diagrams exactly as the old outline has them,** with its corrections: `open` takes a path and returns the file descriptor; *Generated graphics* sits in the row under *Rendering* in the layering diagram; *Backlight* → *PWM out* is in the organigram; *Text and fonts* is the name in every diagram; the device path is a generic `/dev/…`; the five embedded driver forms are shown as written, without semicolons; the flash is *1M × 8 = 8 Mbit = 1 MB*. Anything drawn that is not from the source is labelled: *illustration* (the scope's duty change, the rendering web, the new-platform base, the chip in the chair), *for example* (the folder tree, the call stack, the serial-number bytes, the moved box in S8-2, the ioctl junk, the crossing lines' sentences), *simplified schematic* (S4-1). Appendix A.12 lists them.
- **The voiceover is fixed.** Same 32 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (20.00 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "flash" (11.04 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S5.3, F14; S6.3, F18; S10.4, F31), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up (the question cards sit lower right).
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which files a change touches, what traffic each wire carries, where four wires become one line, who answers to whom, where a read is cut in half, why a box many things touch must be big, what folds into what, what a module hides, where a cut through the chart crosses, what a driver's five calls are, how an awkward hardware shape becomes a standard one. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S6-4 recalls S5-3's boss traces; S8-2 recalls S5-4's owner flag; S10-4 recalls S7-2's stand and chairs; S11-1 recalls S0-1's slips, S0-2's glyphs and S6-3's folds).
  - **The metaphor world of this video is an orchestra and its score:** a player's part beside the full score, a condensed score that folds staves together, the instrument list down a score's left margin, the conductor's podium, rests that let one part play at a time, the part on the music stand that stays while the player in the chair changes, the double barline, the small cue notes printed in another player's part, melodies that run down and up, the five-line staff, ledger lines, staggered entries, a chord broken into an arpeggio. Nothing is borrowed from the other worlds of this series (a beehive, plumbing, a pharmacy, an archaeological dig, a cockpit, a pipe organ, pinball, a watermill, a switchboard, a ferris wheel) or from the taken worlds of earlier videos (including the recording studio and its mixing desk). There is **no baton** anywhere: a baton handed between users is an earlier video's device. Plain diagram motion (a timeline, a code card, a memory map, a tree) needs no metaphor.
  - Nothing repeats the signature devices of earlier videos: no conveyors, staircases, lidded boxes, claim tickets, *VERIFIED* stamps, x-ray passes, exploded 3D views, split screens (S2-1's two ways in are shown one after the other on one page), card flips, onion skins, crumpling, label makers, torn-off calendars or sorting bins. None of the devices of *Not a Computer* or *Sketches Are Cheap*, the two standalone videos on the same source, is reused: no pencil pad with a rough-to-clean settle, no box morph between diagrams, no card flip or onion skin, no wobbling slab, no archetype shadows, no rings for the seismic network, no lens over the box, no embossed board, no halftone schematic dissolving to blobs, no falling boxes, no cube, no top-down reveal of the tree, no tie on *Main*, no thermal flash, no baton, no pixel-dissolved image, no two-managers figure, no footprints or fisheye, no bevelled bricks, no rubber-band stretch, no cell division, no outline round the pairs, no camera-flash snapshot, no burnt-away part labels, no lid swinging shut, no helper's desk, no lightning at the wall, no meter, no spring yo-yo, no dealt cards or joker, no ticket at a kernel gate, no slot-machine reel, no round peg, no puzzle pieces or checkerboard swap, no nesting dolls. Pass and fail marks are never the main idea of a slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; text is at least 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `scale` (S2-1, F04): the blank page scaled out around a small gold goal until it feels huge;
    - `paper` (S2-2, F05): the sketch takes the grain of plain paper on "Pencil and paper are fine": a sheet, not a document;
    - `longShadows` (S5-2, F13): *Rendering* raised on a conductor's podium, its long shadow falling over exactly the two users it can keep in turn;
    - `halftoneLinearGradient` (S7-1, F20): each part that is likely to change is reprinted in coarse halftone dots, as if only pencilled in, while the safe bets stay solid;
    - `venetianBlinds` (S7-3, F22): slats close over the parallel interface inside the *LCD* box: information hiding;
    - `cornerPin` (S10-1, F28): each hardware interface, a skewed and awkward quadrilateral, is pinned corner by corner into the same clean rectangle: the adapter.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D for S5-2's podium lift and S6-3's folds). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½. `I2C` is written `I2C` in mono, never with a superscript.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 17:56.3 of recorded speech (1,076.35 s over 32 frames, including the three 4 s pauses), about **18:17** with ~0.65 s per scene for tails and gaps. 12 sections, 32 slides. |
| **Assumed audience** | A programmer who can read C and wants to write software for a microcontroller: either an application programmer new to hardware or a hardware person new to software design. No electronics beyond "a voltage is high or low". |
| **Thesis** | Before writing the software for a device, sketch it four times, each from a different side. A context diagram shows how it fits into the world; a block diagram shows the chips, the wires and the code from the wires up; an organigram shows who gives orders to whom, and so where a shared resource answers to two bosses; a layering diagram shows, by size and touch, which boxes are complex, which are shared and which belong together. Then ask what will change, and design so each change stays inside one box: draw each box as the idea of the thing, give every driver the same shape (open, close, read, write, ioctl), and let each driver adapt its awkward hardware to that shape. Layers cost a little; they buy code that is nearly immune to change. |
| **One-line answer** | Sketch it four ways, ask what will change, and hide each change behind one box. |

### Terminology (each already in the recorded voiceover; on screen each is named once, when it first appears)
- **Flash:** cheap memory that stores the pictures and fonts; not where code runs. **SPI** (Serial Peripheral Interface): a few wires, one bit at a time. **Parallel interface:** many wires switching at once. **PWM:** a pin switched on and off quickly; more on-time, more light. **Driver:** the code that talks to one piece of hardware.
- **Composition** (from a blank page and a goal) and **decomposition** (taking an existing product apart).
- **Context diagram, block diagram, organigram, layering diagram.**
- **Bus** (the shared wires) versus the **chip** on it; **shared resource**, **contention**, **collision**; the **flag** that marks who owns a resource; **semaphore** (named only).
- **Encapsulation:** interfaces that don't depend on what's behind them. **Hardware abstraction layer.**
- **Top-down, bottom-up, yo-yo design.** **POSIX device interface:** `open`, `close`, `read`, `write`, `ioctl`; **file descriptor**; `select`/`poll`, `mmap` (named only).
- **Adapter** (or wrapper), **adaptee**, **client**; **stacked drivers**; **I2C**, **EEPROM**.

### Notation on screen
- **Words in Figtree; code, signal names and register-like labels in JetBrains Mono** (ligatures off).
- **Box names are fixed** across every diagram (recurring 2): hardware *Flash* (stripes *Version · Image data · Font data*), *LCD*, *Backlight*; drivers *SPI*, *Flash driver* (*Flash* in the organigram and layering diagram), *Parallel LCD driver* (*Parallel interface* in the organigram, *Parallel I/O* in the layering diagram, as the voice names them), *PWM out*; modules *Text and fonts*, *Images*, *Generated graphics*, *Rendering*, *Screen buffer*, *Display*, *Sensor* (with "…"), *Logging* (with "…"), *Print serial number*, *Serial number*, *Main*.
- **Signals** on the simplified schematic: `CS#`, `SCLK`, `MOSI`, `MISO`; on the board: `CS`, `SCK`, `MOSI`, `MISO`; I2C: `SDA`, `SCL`.
- **Code** exactly as Appendix A.3–A.4 gives it; `/dev/…` for the device path.
- **Never more than ~3 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- SPI is said "S-P-I" (never "spy"), LCD "L-C-D", PWM "P-W-M", parallel I/O "parallel I-O", API "A-P-I".
- POSIX "POZZ-ix"; `init` "in-it"; `ioctl` "I-O-control" (the recording never says "eye-octal"); `mmap` "M-map"; CamelCase "camel case".
- I2C "I-squared-C"; EEPROM "E-E-prom". See Appendix B.

### Visual language
- **The series palette and roles** (old outline §11), fixed throughout:
  - **ground** #16181d, warm paper-white text, dim grey for captions and hairlines;
  - **blue** #6aa9ff: software you write (modules, the application, *Main*, *Rendering*, the client);
  - **teal** #5ec4b6: interfaces and abstraction layers (drivers, the five-line staff, the adapter frames, the *LCD interface* bar, the owner flag, the hardware abstraction layer);
  - **slate** #9aa3b5 hardware bodies (processor, flash, LCD, backlight, the chips in the chairs), with **copper** #e08a5b pins, wires and traces;
  - **lilac** #b39dff: registers, bits and data (data chips, the serial-number bytes, the memory map's *SN* block, the memory bar);
  - **gold** #ffbf5e: signals and time (bits on a wire, the PWM wave, bus timelines, the *likely to change* pills, the call travelling down the stack, the rendering boss trace);
  - **rose** #ee8fd8: interrupts and events (the interrupt bolt, the toy's button presses);
  - **green** #5fd99a with ✓ and **red** #ff6b6b with ✗: results; red also marks a shared resource's flag, a collision, the first change's pencil rings.
- **The orchestra world needs no new colours.** The score's staves and barlines are drawn in the dim hairline grey; the podium, the music stand and the chairs are flat slate outlines. The second change's pencil (S0-1, S11-1) uses the blue of software.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so; diagrams are clean vector drawings (the series' decision), never hand-drawn, except where a slide's device says a line goes wobbly (S2-2).

### Recurring elements
1. **The board.** A slate processor with copper pins down both sides; flash on the left over SPI, LCD on the right over a parallel ribbon, backlight below on one PWM line. Built in S1-1; its parts become the boxes of S4-1 and S4-3.
2. **The box set.** One set of boxes with fixed names, colours and shapes (Notation above), drawn as the block diagram (S4-1 to S4-3, S7-1), the organigram (S5-1 to S5-4, S8-1, S8-2), the layering diagram (S6-1 to S6-4, S7-3, S11-1) and the stack (S10-2 to S10-4). The diagrams are drawn fresh in each view; boxes never glide from one view to the next.
3. **The owner flag.** A small teal flag that clips onto a shared box and names who owns it now. Born in S5-4 (*owner: rendering | logging*); planted again in S8-1 and S8-2, where it is named a *semaphore*.
4. **The five-line staff.** Five thin teal lines over a driver, like a musical staff, one call per line from the bottom: `open`, `close`, `read`, `write`, `ioctl`. Born in S9-2; used in S9-3, S10-1, S10-2, S10-3 and S10-4.
5. **The countdown ring.** Top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples
- **The device with a screen** (the source's own): it keeps bitmaps and fonts in an external flash chip on SPI, drives an LCD over a parallel interface and dims the backlight with PWM. Every diagram draws this one device.
- **The two changes** (S0-1, back in S11-1): the flash chip is replaced; every unit needs its own serial number.
- **The toy** and **the seismic sensor network** (S3): the two context diagrams, with the source's boxes and arrow directions.
- **The serial number** (S5-3 to S6-4, S8-1, S8-2): written at the factory, stored in the flash's spare room, printed by *Logging*; it makes the flash answer to two bosses, until its own small flash driver reads it once at start-up.
- **SPI flash → I2C EEPROM** (S10-4): the change that only the bottom two layers feel.

### Pause beats (4 s countdown ring each)
1. **S5.3 (F14), two bosses.** *The serial number lives in the flash, and Logging's new Print serial number box needs it. Which box now answers to two bosses?* *(The flash, and the SPI under it. Rendering keeps text and images in line, but it doesn't manage logging. Two bosses, and nobody in charge of both.)*
2. **S6.3 (F18), what can fold?** *Which low-level boxes have exactly one user, and could fold into the box above?* *(The parallel I/O only touches the LCD, and PWM out only touches the backlight: each pair can become one module. SPI has one user too, but keep it: the flash chip is the part most likely to change, and other chips on the same bus would share SPI.)*
3. **S10.4 (F31), a new memory chip.** *The SPI flash is replaced by an I2C EEPROM: a different bus, and a different memory. Which layers have to change?* *(Only the bottom two: SPI becomes I2C, and the flash driver becomes an EEPROM driver, with the same five calls on top. The display talks to open, read and write, and those didn't change. At most, its flash calls get renamed.)*

---

## S0. Cold open (~1.1 min) *[pp. 19–20]*

**S0.1: Two small changes**
- A small device with a screen, showing a picture and a line of text; behind it, its code, a pile of source files.
- Change one: the flash chip that stores the pictures is replaced. It touches this file, this one, and a few over there.
- Change two: every unit needs its own serial number. More files, some the same ones.
- Which code do they touch? If you can't answer that before typing, the code will answer it for you.

*Voiceover (recorded, F01, 34.16 s; cues s1 9.36 · s2 20.00 · s3 27.76):*
> Here's a small device with a screen. It shows a picture and a line of text, and behind it sits its code: a pile of source files. {s1} A change arrives. The flash chip that stores the pictures is being replaced. Which files does that touch? This one, this one, and a few over there. {s2} Then a second change: every unit needs its own serial number. More files light up, some of them the same ones. {s3} Which code do they touch? If you can't answer that before you start typing, the code will answer it for you.

*Animation, slide S0-1 · Two small changes*
- On "device" (0.80 s) a flat slate device icon sets at the left; its screen shows a small blue picture on "picture" (3.28 s) and a line of text on "line" (3.84 s). On "code:" (6.48 s) a grid of 18 grey file icons fills the right two thirds, each with a few grey code lines; on "files." (8.48 s) the grid settles.
- **The device: errata pencilled into scattered files.** s1 (9.36 s): on "flash" (11.04 s) a slip in red pencil, *The flash chip is changing.*, pins above the grid. On "This" (16.40 s) a red pencil ring circles one line in one file; on "this" (17.28 s) a second ring lands in a file far from the first; on "few" (18.40 s) three more land in a cluster at the far right (*illustration*).
- s2 (20.00 s): on "serial" (23.12 s) a second slip in blue pencil, *Every unit needs a serial number.*, pins below the grid. On "More" (24.40 s) blue rings land in five files; on "same" (26.56 s) two of them land in files that already carry a red ring, and those two files tint rose.
- s3 (27.76 s): on "Which" (27.76 s) the question sets across the foot, *Which code do they touch?*. On "answer" (33.20 s) thin red and blue threads run from each slip to each of its rings, crossing one another through the grid: the code has answered. Nothing moves after.

**S0.2: Four sketches first**
- A better place to start: four quick sketches of the same system, each from a different side.
- Context: the device and the world around it. Block: the chips, the wires, and the code from the wires up. Organigram: who gives orders to whom. Layering: what sits on what, and how big each piece is.
- Then each change can land in one box, instead of everywhere. Title: *Draw It Four Ways*: sketch the system, then design it for change.

*Voiceover (recorded, F02, 32.00 s; cues s1 6.64 · s2 10.72 · s3 15.76 · s4 19.04 · s5 28.88):*
> There's a better place to start: four quick sketches of the same system, each from a different side. {s1} A context diagram: the device and the world around it. {s2} A block diagram: the chips, the wires, and the code from the wires up. {s3} An organigram: who gives orders to whom. {s4} And a layering diagram: what sits on what, and how big each piece is. Then you can make each change land in one box, instead of everywhere. {s5} Sketch the system, then design it for change.

*Animation, slide S0-2 · Four sketches first*
- On "better" (0.40 s) the file grid and its threads slide off to the left. On "four" (2.16 s) four empty frames set in a row across the upper half, with the device icon small beneath them; on "different" (5.28 s) a faint sight line runs from each frame to the device from a different side: above, left, right, below.
- **The device: each sketch drawn in one stroke.** s1 (6.64 s): on "context" (6.80 s) frame 1 draws a single continuous line (`evolvePath`): a box with four short arrows leaving it, *context*. s2 (10.72 s): on "block" (10.88 s) frame 2's stroke draws a box inside a box, two stubs leaving the outer one, *block*. s3 (15.76 s): on "organigram:" (16.04 s) frame 3's stroke draws a small tree, *organigram*. s4 (19.04 s): on "layering" (19.60 s) frame 4's stroke draws three stacked bars of different widths, *layering*.
- On "change" (25.52 s) the red and blue slips of S0-1 shrink to two small marks and drop into frame 4; on "one" (26.48 s) each settles into a single bar, the red into one, the blue into another; on "everywhere." (27.76 s) nothing else in the frame lights.
- s5 (28.88 s): on "Sketch" (28.88 s) the title band sets across the lower half, **Draw It Four Ways**; on "design" (30.48 s) the subtitle under it, *sketch the system, then design it for change*. No series line.

---

## S1. The board and its parts (~0.8 min) *[pp. 21–22]*

**S1.1: The device, and what hangs off it**
- In the middle, a processor (recurring 1).
- On the left, a flash chip: cheap memory for the pictures and fonts, over SPI, the Serial Peripheral Interface: a few wires, one bit at a time. Most processors can't run code from it, so it's just storage.
- On the right, the LCD, through a parallel interface: many wires switching at once. Below it, the backlight on one wire carrying PWM: a pin switched on and off quickly; the more of the time it's on, the brighter the light.
- Your code lives inside the processor; the code that talks to one piece of hardware is a driver. The video is about arranging that code so the chips around it can change.

*Voiceover (recorded, F03, 48.16 s; cues s1 3.84 · s2 20.88 · s3 27.68 · s4 37.36):*
> First, the device. In the middle, a processor. {s1} On the left, a flash chip: cheap memory that stores the pictures and fonts. It talks over S-P-I, the Serial Peripheral Interface: a few wires, one bit at a time. Most processors can't run code from a chip like this, so it's just storage. {s2} On the right, the L-C-D screen, wired through a parallel interface: many wires switching at once. {s3} Below it, the backlight, on one wire carrying P-W-M: a pin switched on and off quickly. The more of the time it's on, the brighter the light. {s4} Your code lives inside the processor, and the code that talks to one piece of hardware is called a driver. This video is about arranging that code so the chips around it can change.

*Animation, slide S1-1 · The device, and what hangs off it*
- On "device." (0.76 s) the board (recurring 1) sets in the centre: a slate processor with copper pins down both sides; on "processor." (2.72 s) its label.
- **The device: every wire shows its own traffic.** s1 (3.84 s): on "flash" (4.96 s) a slate flash chip sets at the left, four copper lines to the processor labelled `CS`, `SCK`, `MOSI`, `MISO`, a teal *SPI* tag over the bundle; on "pictures" (7.48 s) the chip's face shows two tiny icons, a picture and a letter. On "one" (14.40 s) gold bits run along `MOSI` one after another, each with one tick on `SCK`: *one bit at a time*. On "storage." (19.96 s) a grey caption under the chip: *storage, not where code runs*.
- s2 (20.88 s): on "L-C-D" (21.92 s) a slate LCD sets at the right; on "parallel" (24.20 s) a ribbon of eight copper lines joins it to the processor. On "many" (25.56 s) all eight lines flip together, a whole row of gold bits at once, three times: *many wires at once*.
- s3 (27.68 s): on "backlight," (28.56 s) a backlight strip sets under the LCD on one copper line from a pin marked *PWM*. On "P-W-M:" (30.80 s) a small scope panel under the processor draws a gold square wave for that line, its high share shaded; on "switched" (32.72 s) the wave runs. On "more" (34.56 s) the high share widens from about a third to about two thirds, and on "brighter" (36.00 s) the backlight's glow rises with it (*illustration*).
- s4 (37.36 s): on "code" (37.60 s) a faint blue label inside the processor, *your code lives here*. On "driver." (42.88 s) a thin teal sliver forms on the inside edge of each of the three ports: *driver: the code that talks to one piece of hardware*. On "change." (47.44 s) the three chips outside dim a little while the code inside stays lit.

---

## S2. Build it, or take it apart (~1.2 min) *[pp. 19–20]*

**S2.1: Two ways in**
- There are two ways into a system.
- Composition: start from a blank page, with a goal and nothing in place; work outward from the goal, box by box; the blank page can feel huge.
- Decomposition: start from a product that already exists, and break it into parts to see how it works inside.
- That's the usual case when you join a team: a close deadline, lots of code, little documentation. Either way, you end up with the same sketches.

*Voiceover (recorded, F04, 33.28 s; cues s1 2.40 · s2 9.04 · s3 15.04 · s4 20.32 · s5 23.68):*
> There are two ways into a system. {s1} The first is composition. You start from a blank page, with a goal and nothing in place. {s2} You work outward from the goal, box by box, and the blank page can feel huge. {s3} The second is decomposition. You start from a product that already exists, {s4} and break it into parts to see how it works inside. {s5} That's the usual case when you join a team: a close deadline, lots of code, and little documentation. Either way, you end up with the same sketches.

*Animation, slide S2-1 · Two ways in*
- On "two" (0.48 s) a single wide sheet of manuscript paper fills the frame, empty, its faint staff lines running across it.
- s1 (2.40 s): on "composition." (3.36 s) the label *composition* sets in its corner. On "goal" (6.72 s) a small gold star, *goal*, sets near the centre.
- **The device: the blank page that feels huge (`scale`, the video's only one).** s2 (9.04 s): on "outward" (9.52 s) thin lines grow out of the star, and blue boxes form at their ends, one on "box" (10.80 s) and another on "box," (11.44 s). On "blank" (12.48 s) the sheet scales out around them with `scale` while the star and its two boxes keep their size, so the empty paper grows and grows around the goal; on "huge." (13.68 s) it holds, the star a speck in empty paper. The effect ends by 14.6 s and the sheet eases back to the left third of the frame.
- s3 (15.04 s): on "decomposition." (16.16 s) a finished device icon sets at the right, *decomposition*. s4 (20.32 s): on "break" (20.48 s) it opens like a chord broken into its notes: five blue boxes stacked in a column, as the notes of a chord are; on "parts" (21.04 s) they spread out sideways one after another, low to high, an arpeggio, and on "inside." (22.48 s) settle as a rough diagram with lines between them.
- s5 (23.68 s): three grey tags set under the diagram as named, on "deadline," (26.72 s), "code," (27.92 s) and "documentation." (29.32 s). On "same" (32.20 s) the goal's boxes and the broken-out boxes slide towards each other and outline the same rough shape (*illustration*).

**S2.2: Sketches, not documents**
- These drawings are sketches, not documentation: each looks at the system from one side. Keep them rough so redrawing is easy; pencil and paper are fine; if a box is wrong, cross it out and draw it again.
- You may want two: a local one for your piece, and a global one for the whole product, to see where your piece fits.
- When a drawing gets too busy, bundle some boxes into one and expand it on its own sheet.
- Start from the hardware and work up (top-down works too, and is often better). The exact part can wait: assume some processor exists that does what you need.

*Voiceover (recorded, F05, 41.12 s; cues s1 6.40 · s2 14.64 · s3 21.84 · s4 27.52):*
> These drawings are sketches, not documentation. Each one looks at the system from one side. {s1} Keep them rough enough that redrawing one is easy. Pencil and paper are fine. If a box is wrong, cross it out and draw it again. {s2} You may want two: a local one for your piece, and a global one for the whole product, to see where your piece fits. {s3} When a drawing gets too busy, bundle some boxes into one, and expand it on its own sheet. {s4} We'll start from the hardware and work up, because everything above depends on it. Top-down works too, and is often better. Either way, the exact part can wait. Assume some processor exists that does what you need.

*Animation, slide S2-2 · Sketches, not documents*
- On "sketches," (0.96 s) a small three-box diagram draws itself at the upper left in a light grey line; on "side." (5.44 s) a small eye-line marks the one side it is drawn from.
- s1 (6.40 s): on "rough" (6.80 s) the box edges go a little wobbly. On "Pencil" (9.36 s) the sketch's sheet takes the `paper` effect, the video's only one: grain and a faint tooth come up under the lines, a plain sheet and not a printed document. On "wrong," (12.00 s) one box takes a red pencil ✗; on "again." (13.68 s) it is redrawn larger beside the old one. The paper eases off by 14.4 s.
- **The device: a player's part beside the full score.** s2 (14.64 s): on "local" (16.16 s) a single long strip sets at the right, like one instrument's part: one line of boxes, *local: your piece*. On "global" (18.00 s) a tall full-score page sets beside it, many rows of boxes stacked like staves, *global: the whole product*. On "fits." (20.88 s) a gold outline finds the part's row inside the full score.
- s3 (21.84 s): on "bundle" (23.60 s) three rows of the full score fold together into one row with a "+" badge, as a condensed score folds staves; on "expand" (25.44 s) the "+" opens and the three rows unfold onto a sheet of their own beside it.
- s4 (27.52 s): on "hardware" (28.32 s) everything clears to a dashed slate chip outline near the foot with a gold "?" inside; on "up," (29.36 s) an arrow climbs from it, *work up*. On "Top-down" (32.24 s) a fainter arrow points down from the top, *top-down works too*. On "Assume" (37.84 s) the chip outline takes its label: *some processor that does what you need*.

---

## S3. The context diagram (~1.1 min) *[pp. 20–21]*

**S3.1: A toy and its world**
- The context diagram: how the system fits into the world.
- For a children's toy, the world is small: a child, and an adult nearby. The toy talks to them; they talk to it through activity buttons on its paws.
- That's the whole context diagram, and it's still worth drawing. Don't worry about what's inside the toy; focus on who uses it, and what goes in and out.

*Voiceover (recorded, F06, 26.24 s; cues s1 5.52 · s2 10.96 · s3 12.56 · s4 16.40):*
> The first sketch is the context diagram: how the system fits into the world. {s1} For a children's toy, the world is small: a child, and an adult nearby. {s2} The toy talks to them. {s3} And they talk to it through some activity buttons on its paws. {s4} That's the whole context diagram, and it's still worth drawing. Don't worry about what's inside the toy. Focus on who uses it, and what goes in and out.

*Animation, slide S3-1 · A toy and its world*
- On "context" (1.36 s) a heading, *context diagram*; on "world." (4.56 s) a flat blue toy icon sets in the centre.
- s1 (5.52 s): on "child," (8.56 s) a small plain stick figure sets at the left; on "adult" (9.52 s) a taller one beside it.
- **The device: only what crosses the toy's outline.** s2 (10.96 s): on "talks" (11.52 s) a speech bubble from the toy, *Hello, my name is Toy. I mean you no harm!*, and gold sound arcs travel out across the toy's outline towards the figures, *out*. s3 (12.56 s): on "activity" (14.08 s) rose dots appear on its paws, *activity buttons*; on "paws." (15.44 s) a rose press travels in across the outline, *in*.
- s4 (16.40 s): on "whole" (16.92 s) a dashed line traces the toy's outline. On "inside" (21.36 s) the toy fills flat, no detail inside it at all. On "in" (25.12 s) the *in* arrow lights, and on "out." (25.68 s) the *out* arrow: only the crossings are drawn.

**S3.2: A sensor in a network**
- For a bigger system, the diagram reaches past the piece you're building: a device in a network of seismic sensors.
- *My device* ↔ *Server* ↔ *Someone else's devices*; *My device* ↔ *Local scientist* (an extra output who can talk back); *Server* → *Emergency service*, one way only, *Early warning*.
- Nothing inside the boxes, not even yours; just who talks to whom.
- Ask what problem it solves, and what goes in and out. It's the sketch you come back to when you've lost track of what the device is for.

*Voiceover (recorded, F07, 39.44 s; cues s1 7.68 · s2 9.28 · s3 14.32 · s4 19.84 · s5 25.20 · s6 30.56):*
> For a bigger system, the diagram reaches past the piece you're building. Take a device in a network of seismic sensors. {s1} Draw it as a box. {s2} It talks both ways with a server, and the server with other people's devices. {s3} Down from the device, an extra output: a local scientist, who can talk back. {s4} And from the server, one way only, an early warning to the emergency services. {s5} Nothing inside the boxes, not even yours. Just who talks to whom. {s6} Ask what problem it solves, and what goes in and out. In practice, it's the sketch you come back to when you've lost track of what the device is for.

*Animation, slide S3-2 · A sensor in a network*
- On "bigger" (0.32 s) the toy diagram shrinks to a small thumbnail at the top left. On "seismic" (6.16 s) a caption, *a seismic sensor network*.
- s1 (7.68 s): on "box." (8.24 s) a blue box, *My device*, sets left of centre, a faint "?" inside it.
- **The device: traffic that obeys each arrow.** s2 (9.28 s): on "both" (9.96 s) a two-way arrow draws to a slate *Server* box, and small packets cross it, one each way. On "other" (12.56 s) a second two-way arrow draws to a stack of three slate boxes, *Someone else's devices*, packets both ways.
- s3 (14.32 s): on "Down" (14.32 s) an arrow draws down from *My device* to a flat icon, *Local scientist*; on "output:" (16.16 s) a packet runs down it, and on "back." (19.04 s) one runs back up: two-way.
- s4 (19.84 s): on "server," (20.24 s) an arrow draws down from *Server* to a flat icon, *Emergency service*, and on "one" (21.04 s) it takes a single head. On "early" (22.56 s) a gold packet runs down it, *Early warning*; on "services." (23.92 s) a packet starts back up, meets the blunt tail and stops: one way only.
- s5 (25.20 s): on "Nothing" (25.20 s) the "?" in *My device* fades out; on "yours." (27.56 s) every box flattens to an empty fill. On "whom." (29.56 s) all the arrows pulse once together. s6 (30.56 s): on "problem" (31.20 s) a question types at the right, *What problem does it solve?*; on "in" (32.96 s) a second, *What goes in, and what comes out?*. On "back" (36.48 s) the sheet's top corner folds down in a dog-ear: *come back to this one*.

---

## S4. The block diagram (~2.3 min) *[pp. 21–25]*

**S4.1: From schematic to block diagram**
- The block diagram starts with the physical parts. Think in objects: each chip is one, each set of wires another.
- The hardware designer's drawing: a flash chip on the processor, with four signals, chip select, a clock, and data each way (`CS#`, `SCLK`, `MOSI`, `MISO`; the part a *1M × 8 flash*, 8 Mbit = 1 MB).
- The hardware block diagram simplifies it to *Flash* — *SPI* — *Processor*. The software block diagram makes one change: SPI moves inside the processor, because that's code you'll write.
- For now it mirrors the hardware. It won't for long.

*Voiceover (recorded, F08, 37.36 s; cues s1 8.80 · s2 18.32 · s3 25.68 · s4 33.84):*
> The block diagram starts with the physical parts. Think in objects: each chip is one, and each set of wires is another. {s1} Here's what the hardware designer draws: a flash chip on the processor, with four signals: chip select, a clock, and data each way. {s2} A hardware block diagram simplifies that: flash, a line labelled S-P-I, and the processor. {s3} The software block diagram makes one change. S-P-I moves inside the processor, because that's code you'll write. {s4} For now it mirrors the hardware. It won't for long.

*Animation, slide S4-1 · From schematic to block diagram*
- On "objects:" (3.60 s) two small tags appear: on "chip" (4.96 s) *object* clips onto a slate chip silhouette, and on "wires" (7.04 s) another onto a short bundle of copper wires.
- s1 (8.80 s): on "designer" (9.84 s) row 1 builds across the top, *simplified schematic*: a slate flash chip (grey label *1M × 8 flash · 8 Mbit = 1 MB*) and the slate processor's edge. On "four" (13.36 s) four copper lines draw between them; their labels set as said: `CS#` on "chip" (14.76 s), `SCLK` on "clock," (15.76 s), `MOSI` and `MISO` on "data" (16.64 s), with small arrowheads showing one each way on "way." (17.44 s).
- **The device: four wires gathered into one line.** s2 (18.32 s): on "simplifies" (19.92 s) the four lines copy down to row 2 and draw together, pinched in the middle by a copper band, until they lie as one line. On "flash," (21.36 s) the chip becomes a slate box, *Flash*; on "S-P-I," (23.04 s) the band becomes the label *SPI* on the single line; on "processor." (24.48 s) the processor edge becomes a slate box.
- s3 (25.68 s): on "software" (25.76 s) row 2 copies down to row 3. On "S-P-I" (28.72 s) the *SPI* label lifts off the line and walks along it to the processor's wall; on "inside" (30.16 s) it passes through and becomes a small teal box inside the processor, still wired to the flash. On "write." (33.12 s) a blue code-line glyph appears in it.
- s4 (33.84 s): on "mirrors" (34.64 s) rows 2 and 3 light together, box for box. On "long." (36.72 s) a dashed space opens inside row 3's processor: room for more.

**S4.2: Keep the bus apart from the chip**
- Start with the flash chip and its SPI box; add a flash driver, for the code that knows this particular chip. SPI is the bus; the flash driver is the chip; keep them apart.
- Why: a bus can be shared. A second chip on the same lines runs into the same SPI box. The diagram warns you: one resource, two users. Who goes first, and is it fast enough?
- Here only the flash is on SPI, so the second chip goes away. Keep details out: each box gets a summary short enough to fit inside it.

*Voiceover (recorded, F09, 39.28 s; cues s1 3.60 · s2 13.68 · s3 28.96):*
> Start with the flash chip and its S-P-I box. {s1} Then add a flash driver, for the code that knows this particular chip. S-P-I is the bus. The flash driver is the chip. Keep them apart. {s2} Why? Because a bus can be shared. Put a second chip on the same lines, and it runs into the same S-P-I box. The diagram warns you: one resource, two users. Who goes first, and is it fast enough? {s3} Here, only the flash is on S-P-I, so the second chip goes away. And keep details out: each box gets a summary short enough to fit inside it.

*Animation, slide S4-2 · Keep the bus apart from the chip*
- On "S-P-I" (1.92 s) the software block diagram of S4-1 sits large: the processor with teal *SPI* inside, slate *Flash* outside.
- s1 (3.60 s): on "driver," (4.64 s) a teal *Flash driver* box sets beside *SPI*; on "particular" (6.64 s) a grey note on it, *this chip's commands*. On "bus." (9.28 s) *SPI* takes the tag *the bus*; on "chip." (11.44 s) *Flash driver* takes *the chip*. On "apart." (12.68 s) a clear gap opens between the two boxes.
- **The device: two chip-select lines on one bus.** s2 (13.68 s): on "shared." (15.68 s) a gold bus timeline opens under the diagram: the clock, and one chip-select line, *flash*, dropping low for each transfer. On "second" (17.04 s) a grey dashed chip, *another SPI chip*, attaches below the flash, its wire running into the same *SPI* box; on "same" (19.60 s) a second chip-select line, *other chip*, joins the timeline. On "two" (24.40 s) both select lines try to drop low in the same slot, and the slot outlines red: *one resource, two users*. On "first," (26.16 s) a red flag rises on *SPI*, *who goes first?*; on "fast" (27.68 s) the transfers pack shoulder to shoulder until the timeline has no free space: *fast enough?*
- s3 (28.96 s): on "away." (33.12 s) the grey chip, its select line and the flag fade out, and the timeline closes. On "details" (34.64 s) a grey cloud of detail text (*pin numbers · timings · pull-ups*) gathers at *Flash driver* and is pushed outside its edge; on "summary" (37.28 s) the box keeps one line: *knows this chip*.

**S4.3: Up to what the product does**
- Add what the product does: the flash holds pictures for the screen.
- Inside: *Images*, *Text and fonts*; *Generated graphics*; a tall *Rendering* pulls them together into a *Screen buffer*; a *Parallel LCD driver*; a *Backlight* box over *PWM out*.
- Outside: the LCD and backlight hang off their drivers; the flash holds a version, image data and font data.
- Too many boxes is better than too few; merge them later. Aim for everything from the wires up to what the product does.

*Voiceover (recorded, F10, 39.44 s; cues s1 5.04 · s2 9.68 · s3 16.00 · s4 22.56):*
> Now add what the product does. The flash holds pictures for the screen. {s1} So inside go boxes for images, and for text and fonts. {s2} Some graphics are generated on the fly. A tall rendering box pulls them together into a screen buffer. {s3} The screen needs a parallel L-C-D driver, and the backlight a box of its own, over P-W-M out. {s4} Outside, the L-C-D and backlight hang off their drivers, and the flash shows what it holds: a version, image data and font data. Too many boxes is better than too few. You can merge them later. Aim for everything from the wires up to what the product does.

*Animation, slide S4-3 · Up to what the product does*
- On "pictures" (3.36 s) the processor widens to fill most of the frame, *SPI* and *Flash driver* at its left edge, *Flash* outside.
- s1 (5.04 s): blue boxes set as named, *Images* on "images," (7.04 s) and *Text and fonts* on "text" (8.16 s). s2 (9.68 s): *Generated graphics* on "generated" (10.72 s), a tall *Rendering* on "tall" (12.36 s), *Screen buffer* on "screen" (15.00 s).
- s3 (16.00 s): teal *Parallel LCD driver* on "parallel" (17.12 s), blue *Backlight* on "backlight" (19.04 s), teal *PWM out* under it on "P-W-M" (21.04 s).
- s4 (22.56 s): on "Outside," (22.56 s) a slate *LCD* and a slate *Backlight* set outside on the right, and wire to their drivers on "drivers," (25.64 s). The outside *Flash* gains its three stripes as said: *Version* on "version," (28.48 s), *Image data* on "image" (29.36 s), *Font data* on "font" (30.24 s). On "Too" (31.44 s) a dashed spare box appears in an empty corner, *too many is fine*; on "merge" (34.40 s) it nudges against *Screen buffer* without merging, *merge later*.
- **The device: one picture's trip from the wires up.** On "Aim" (35.68 s) a small picture lifts off the *Image data* stripe, crosses the copper into *SPI*, then *Flash driver*, *Images*, *Rendering*, *Screen buffer* and *Parallel LCD driver*, each lighting as it passes; on "does." (38.72 s) it appears on the *LCD*'s screen outside.

**S4.4: Inheriting code**
- If the code already exists: list the source files, or the directories if there are too many. Someone decided these were modules, so each becomes a box.
- Placing them, and working out what touches what, is the puzzle.
- The file and directory names are someone's idea of the modules. Start there.

*Voiceover (recorded, F11, 19.60 s; cues s1 2.72 · s2 10.96 · s3 14.96):*
> What if the code already exists? {s1} List the source files, or the directories if there are too many. Someone decided these were modules, so each becomes a box. {s2} Placing them, and working out what touches what, is the puzzle. {s3} The file and directory names are someone's idea of the modules. Start there.

*Animation, slide S4-4 · Inheriting code*
- On "exists?" (1.72 s) a mono folder tree sets at the left, labelled *for example*: `src/` with `spi/`, `flash/`, `images/`, `fonts/`, `render/`, `lcd/`, `backlight/`, `pwm/`, `main.c`.
- **The device: file names become a score's instrument list.** s1 (2.72 s): on "List" (2.72 s) the tree's indent lines straighten and the names line up down a left margin, the way instrument names run down the side of a full score. On "box." (9.92 s) each name grows a long empty row to its right, a blue or teal box at its start.
- s2 (10.96 s): on "Placing" (10.96 s) two rows swap places, `render/` sliding above `images/`, as a score's staves are reordered; on "touches" (12.72 s) dim brackets join rows that call each other, two of them with a gold "?".
- s3 (14.96 s): on "names" (16.08 s) the names in the margin glow; on "Start" (18.72 s) a takeaway: *start from the names*.

---

## S5. The organigram (~2.4 min) *[pp. 26–29]*

**S5.1: The organigram**
- The organigram looks like an organisation chart, so read it as one.
- *Main* sits at the top, the boss, with the features under it: *Display*, *Sensor* and *Logging* (*Sensor* and *Logging* with "…"). *Display* hands its work to *Rendering*, which runs *Text and fonts*, *Images*, *Generated graphics*, *LCD* and *Backlight*.
- Under them, the pieces they use: text and images both use the *Flash* (one line per user), which uses *SPI*; the *LCD* uses the *Parallel interface*; the *Backlight* uses *PWM out*.
- Orders go down. Answers come back up, and so do errors, especially when something goes wrong.

*Voiceover (recorded, F12, 41.92 s; cues s1 6.80 · s2 13.60 · s3 16.24 · s4 22.40 · s5 35.36):*
> The third sketch is the organigram. It looks like an organisation chart, so read it as one. {s1} Main sits at the top, the boss, with the features under it: display, sensor and logging. {s2} The display hands its work to rendering. {s3} Rendering runs text and fonts, images, generated graphics, the L-C-D and the backlight. {s4} Under them, the pieces they use. Text and images both use the flash, which uses S-P-I. The L-C-D uses the parallel interface, the backlight P-W-M out. {s5} Orders go down. Answers come back up, and so do errors, especially when something goes wrong.

*Animation, slide S5-1 · The organigram*
- On "organisation" (3.52 s) a faint chart frame sets across the frame.
- s1 (6.80 s): on "Main" (6.80 s) a blue *Main* box sets at the top centre on a small slate podium base; on "boss," (8.48 s) the base widens a step. Lines drop to three boxes as named, *Display* on "display," (10.88 s), *Sensor* on "sensor" (11.76 s), *Logging* on "logging." (12.56 s); *Sensor* and *Logging* each grow a "…" child.
- s2 (13.60 s): on "rendering." (15.20 s) *Rendering* sets under *Display*. s3 (16.24 s): its row sets as named, *Text and fonts* on "text" (17.12 s), *Images* on "images," (18.52 s), *Generated graphics* on "generated" (19.20 s), *LCD* on "L-C-D" (20.32 s), *Backlight* on "backlight." (21.28 s).
- s4 (22.40 s): on "flash," (26.40 s) a teal *Flash* sets under the text and image boxes, reached by two separate lines, one from each; on "S-P-I." (27.68 s) a teal *SPI* under it, both lines continuing, one per user. *Parallel interface* sets under *LCD* on "parallel" (30.96 s), and *PWM out* under *Backlight* on "P-W-M" (33.20 s).
- **The device: an error climbs the whole chain.** s5 (35.36 s): on "Orders" (35.36 s) a small blue chevron runs down every edge at once, top to bottom; on "Answers" (36.88 s) teal chevrons come back up the same edges. On "errors," (39.20 s) one red chevron leaves *SPI* and climbs alone; on "especially" (39.92 s) it lights *Flash*, then *Text and fonts*, *Rendering* and *Display* in turn, and on "wrong." (41.28 s) reaches *Main*, which takes a red rim.

**S5.2: One boss, two workers**
- Look at the flash: two lines come into it, from text and fonts, and from images.
- Sharing is often necessary, but it's a red flag: two users can contend for one resource, so you must make sure it's free when each one asks.
- Here both users have the same boss, rendering, which can make sure only one of them asks at a time. One boss decides who goes first.

*Voiceover (recorded, F13, 26.24 s; cues s1 1.52 · s2 16.24 · s3 20.40):*
> Look at the flash. {s1} Two lines come into it, from text and fonts, and from images. Sharing is often necessary, but it's a red flag. Two users can contend for one resource, so you must make sure it's free when each one asks. {s2} Here, though, both users have the same boss: rendering. {s3} Rendering can make sure only one of them asks at a time. One boss decides who goes first.

*Animation, slide S5-2 · One boss, two workers*
- On "flash." (0.48 s) the organigram dims except *Flash*.
- s1 (1.52 s): on "Two" (1.52 s) the two lines into *Flash* light gold; the left one traces up to *Text and fonts* on "text" (3.28 s), the right one to *Images* on "images." (4.96 s). On "red" (8.88 s) a red flag rises on *Flash*. On "contend" (10.96 s) a request dot leaves each user and both reach *Flash* at the same instant, jostling at its top edge; on "free" (14.16 s) a grey tag on *Flash*, *free?*.
- **The device: the conductor's podium and its long shadow (`longShadows`, the video's only one).** s2 (16.24 s): on "boss:" (18.48 s) *Rendering* rises onto a slate podium (a lift in CSS 3D), and a light from the upper right casts its long shadow down and across with `longShadows`; on "rendering." (19.36 s) the shadow covers *Text and fonts*, *Images* and *Flash*, and nothing outside its branch.
- s3 (20.40 s): on "only" (21.52 s) the shadow fades out by 22.4 s. A rest sign appears on the images line while the text line plays one dot down to *Flash*; on "time." (23.16 s) they swap, the rest on the text line and a dot down the images line. On "decides" (24.48 s) the red flag turns green ✓: *one boss decides who goes first*.

**S5.3: Pause: two bosses**
- A new requirement: every unit gets a serial number, written at the factory and reported on request.
- A new memory chip would add cost, board space and code; the flash has room, so the number goes there. Logging gets a new box, *Print serial number*, which needs the flash.
- Pause beat: which box now answers to two bosses?
- The flash, and the SPI under it. Rendering keeps text and images in line, but it doesn't manage logging: two bosses, and nobody in charge of both.

*Voiceover (recorded, F14, 38.20 s; cues s1 2.16 · s2 7.44 · s3 14.72 · s4 26.36 · s5 26.36; gap 22.36–26.36 s):*
> Now a new requirement. {s1} Every unit gets a serial number, written at the factory and reported on request. {s2} A new memory chip would add cost, board space and code. The flash has room, so the number goes there. {s3} Logging gets a new box: print serial number. It needs the flash. Which box now answers to two bosses? {s4} `<gap 4>` {s5} The flash, and the S-P-I under it. Rendering keeps text and images in line, but it doesn't manage logging. Two bosses, and nobody in charge of both.

*Animation, slide S5-3 · Pause: two bosses*
- On "requirement." (0.88 s) a card drops into the right column, mid-height. s1 (2.16 s): its lines set as said: *Every unit: a serial number* on "serial" (3.20 s), *written at the factory* on "factory" (4.80 s), *reported on request* on "request." (6.52 s).
- **The device: the flash's memory map, with room to spare.** s2 (7.44 s): on "chip" (8.16 s) a small slate chip outline appears beside the card; three grey tags hang on it, on "cost," (8.80 s), "board" (9.64 s) and "code." (10.48 s), and it greys out. On "flash" (11.60 s) the external flash opens into a horizontal memory map: *Version · Image data · Font data* and an empty dashed segment, *free*; on "room," (12.16 s) the free segment brightens; on "number" (13.12 s) a lilac *SN* block slides into it and fits.
- s3 (14.72 s): on "Logging" (14.72 s) *Logging* lights; on "print" (16.56 s) a blue *Print serial number* box grows under it; on "flash." (18.64 s) a dashed line hangs from it, pointing at nothing yet. On "Which" (19.76 s) the question sets in the lower right: *Which box now answers to two bosses?*
- From 22.36 s to 26.36 s the countdown ring (recurring 5) runs in the top-right corner; nothing else moves.
- s5 (26.36 s): on "flash," (26.60 s) the dashed line routes round the *LCD* branch and lands on *Flash*, which rings red; on "S-P-I" (27.80 s) a third line appears between *Flash* and *SPI*, which rings red too. On "Rendering" (30.04 s) a gold trace climbs from *Flash* up the text and image lines to *Rendering*; on "logging." (33.96 s) a blue trace climbs from *Flash* through *Print serial number* to *Logging*. On "bosses," (35.32 s) the two traces pulse together where they meet, at *Flash*: *two bosses*.

**S5.4: A collision, and a flag**
- How it goes wrong: images used in an interrupt, or the two in separate threads. Print serial number is halfway through a read when images grabs the flash: the reads collide, and one gets corrupted data.
- A simple flag fixes it: a marker for who owns the flash right now.
- But every rule like "A and B, but watch out for C" makes the system less robust, and it's hard to write down. Every shared box deserves a second thought.
- Inheriting code? Step through it from `main` in a debugger, and draw who calls whom.

*Voiceover (recorded, F15, 36.24 s; cues s1 6.88 · s2 14.96 · s3 20.24 · s4 30.88):*
> Here's how it goes wrong. Say images are used in an interrupt, or the two run in separate threads. {s1} Print serial number is halfway through a read when images grabs the flash. The reads collide, and one gets corrupted data. {s2} Here a simple flag fixes it: a marker for who owns the flash right now. {s3} But every rule like 'A and B, but watch out for C' makes the system less robust, and it's hard to write down. Every shared box deserves a second thought. {s4} Inheriting code? Step through it from main in a debugger, and draw who calls whom.

*Animation, slide S5-4 · A collision, and a flag*
- On "interrupt," (3.52 s) a rose bolt sets beside *Images*, *used in an interrupt*; on "threads." (5.84 s) a second tag, *or a separate thread*.
- **The device: a read cut in half, then taken in turns.** s1 (6.88 s): under the chart a timeline opens with *Print serial number*'s read as a blue bar, its bytes filling a row of lilac cells as it runs (`S N 0 0 4 2`, *for example*). On "halfway" (8.08 s) the bar is half done; on "grabs" (10.16 s) the rose bolt strikes and an *Images* bar cuts in on the same row; on "collide," (12.12 s) the next cells fill with image bytes instead; on "corrupted" (13.44 s) those cells turn red ✗, *corrupted*.
- s2 (14.96 s): on "flag" (15.92 s) the owner flag (recurring 3) clips onto *Flash*, *owner: rendering | logging*, set to *logging*. On "owns" (18.32 s) the timeline replays: the *Images* bar waits at the flag until the read ends, then runs; on "now." (19.36 s) the cells fill clean ✓ and the flag flips to *rendering*.
- s3 (20.24 s): on "watch" (22.72 s) a grey note pins in the right column, *A and B, but watch out for C*; on "write" (26.64 s) the note's text spills over its small box: *hard to write down*. On "shared" (28.24 s) each box with more than one user line takes a grey ring: *Flash* and *SPI*.
- s4 (30.88 s): on "Inheriting" (30.88 s) an aside strip opens at the bottom right: a mono call stack (*for example*) grows as said, `main()` on "Step" (32.32 s), then `display_draw()` and `render_text()` on "debugger," (33.76 s); on "calls" (35.28 s) each frame draws a short line into a tiny org chart beside it: *who calls whom*.

---

## S6. The layering diagram (~2.2 min) *[pp. 29–30]*

**S6.1: Layers, built from the bottom**
- The layering diagram: each box drawn at its estimated size, and size means how hard it is to build.
- Start at the bottom with what goes off the processor: *SPI*, *Parallel I/O*, *PWM out*.
- *Flash* sits on *SPI*; its users land on it (*Serial number*, *Text and fonts*, *Images*); each box should touch everything it uses, so *Flash* stretches under all three.
- *LCD* on *Parallel I/O*, *Backlight* on *PWM out*; *Generated graphics* joins the row with nothing below it; *Logging* lands on *Serial number*.

*Voiceover (recorded, F16, 41.36 s; cues s1 8.96 · s2 17.12 · s3 29.76 · s4 35.44 · s5 38.96):*
> The last sketch is the layering diagram. Each box is drawn at its estimated size, and size means how hard it is to build. {s1} Start at the bottom, with what goes off the processor: S-P-I, the parallel I-O, and P-W-M out. {s2} The flash sits on S-P-I, and its users land on it: the serial number, text and fonts, and images. Each box should touch everything it uses, so the flash stretches under all three. {s3} The L-C-D sits on the parallel I-O, the backlight on P-W-M out. {s4} Generated graphics joins the row, with nothing below it. {s5} And logging lands on the serial number.

*Animation, slide S6-1 · Layers, built from the bottom*
- On "layering" (1.44 s) a sheet with a faint ruler down its left edge, *size = how hard*; on "hard" (7.28 s) the ruler's marks light from short to tall.
- s1 (8.96 s): on "bottom," (9.52 s) a dashed floor across the lower third, *off the processor*, with copper stubs running down off the frame. Teal boxes set on it as named: a small *SPI* on "S-P-I," (12.24 s), *Parallel I/O* on "parallel" (13.76 s), *PWM out* on "P-W-M" (15.20 s).
- **The device: a box too short for its users, stretched to catch them.** s2 (17.12 s): on "flash" (17.20 s) a teal *Flash* box, only as wide as *SPI*, sets on it. On "serial" (21.28 s) *Serial number* lands on *Flash*; on "text" (22.40 s) *Text and fonts* lands beside it, half off the edge and tilting; on "images." (23.44 s) *Images* lands with nothing under it and hangs, tilting further. On "stretches" (27.84 s) *Flash* stretches sideways under all three on a `spring`, and on "three." (28.88 s) they level and settle.
- s3 (29.76 s): on "L-C-D" (30.00 s) *LCD* sits on *Parallel I/O*; on "backlight" (32.80 s) *Backlight* on *PWM out*.
- s4 (35.44 s): on "Generated" (35.44 s) *Generated graphics* sets in the same row; on "nothing" (37.76 s) a short dashed drop line under it finds nothing: *uses nothing below*. s5 (38.96 s): on "logging" (39.20 s) *Logging* lands on *Serial number*.

**S6.2: The sneaky part**
- Rendering starts small: moving pixels from the flash to the screen is easy.
- But it has to reach text and fonts, images, generated graphics, the LCD and the backlight, so it stretches across.
- The sneaky part: a box that many things touch has to be big, and big means complicated. Each job is simple; coordinating them isn't.
- On a real project, rendering became a large module, and then two.

*Voiceover (recorded, F17, 30.88 s; cues s1 1.60 · s2 6.80 · s3 26.24):*
> Now rendering. {s1} It starts small. Moving pixels from the flash to the screen is easy. {s2} But it has to reach text and fonts, images, generated graphics, the L-C-D and the backlight, so it stretches across. That's the sneaky part. A box that many things touch has to be big, and big means complicated. Each job is simple. Coordinating them isn't. {s3} On a real project, rendering became a large module, and then two.

*Animation, slide S6-2 · The sneaky part*
- On "rendering." (0.48 s) a small blue *Rendering* box hovers above the row.
- s1 (1.60 s): on "small." (2.40 s) it sets on *Images* alone; on "easy." (5.84 s) one straight stroke inside it, *flash → screen*.
- s2 (6.80 s): it stretches to reach each box as named, *Text and fonts* on "text" (7.68 s), *Images* on "images," (9.40 s), *Generated graphics* on "generated" (10.08 s), *LCD* on "L-C-D" (11.44 s), *Backlight* on "backlight," (12.32 s); on "across." (14.24 s) it spans all five.
- **The device: the wiring inside a stretched box.** On "big," (19.60 s) the box's outline thickens. On "simple." (23.60 s) five short straight strokes stand inside it, one down to each box it touches; on "Coordinating" (24.24 s) links start to join stroke to stroke inside the box, until on "isn't." (25.28 s) all ten pairs are linked in a dense web (*illustration*).
- s3 (26.24 s): on "large" (28.56 s) the box grows a little taller; on "two." (30.24 s) a dashed seam runs down its middle and the two halves part by a few pixels, each keeping its strokes.

**S6.3: Pause: what can fold?**
- The finished layering diagram. Which low-level boxes have exactly one user, and could fold into the box above?
- *Parallel I/O* only touches the *LCD*, and *PWM out* only touches the *Backlight*: each pair can become one module.
- *SPI* has one user too, but keep it: the flash chip is the part most likely to change, and other chips on the same bus would share SPI.

*Voiceover (recorded, F18, 30.90 s; cues s1 11.62 · s2 11.62 · s3 21.30; gap 7.63–11.63 s):*
> Here's the finished layering diagram. Which low-level boxes have exactly one user, and could fold into the box above? {s1} `<gap 4>` {s2} The parallel I-O only touches the L-C-D, and P-W-M out only touches the backlight. Each pair can become one module. {s3} S-P-I has one user too, but keep it. The flash chip is the part most likely to change, and other chips on the same bus would share S-P-I.

*Animation, slide S6-3 · Pause: what can fold?*
- On "finished" (0.56 s) the full layering diagram, *Rendering* spanning the top. On "Which" (2.56 s) the question sets in the lower right: *Which low-level boxes have exactly one user, and could fold into the box above?*
- From 7.63 s to 11.62 s the countdown ring runs in the top-right corner; nothing else moves.
- **The device: a box folds up into the one above.** s2 (11.62 s): on "parallel" (12.02 s) a tag *1 user* sets on *Parallel I/O*; on "L-C-D," (14.10 s) it hinges up in CSS 3D, like a flap folding, and lies flat inside *LCD*'s lower edge. On "P-W-M" (15.38 s) *PWM out* takes *1 user*, and on "backlight." (17.62 s) folds up into *Backlight* the same way. On "module." (20.62 s) each pair is redrawn as one tall box, blue with a teal lower band, ✓.
- s3 (21.30 s): on "S-P-I" (21.30 s) *SPI* takes *1 user* too and starts to hinge up; on "keep" (23.78 s) it swings back down and settles. On "change," (27.10 s) a note beside it, *the flash chip may change*; on "share" (29.54 s) a second, *other chips on the same bus would share it*.

**S6.4: Sideways, and splitting**
- Read the diagram sideways too: text and fonts and images touch the same things, rendering above and the flash below. Maybe they're one module.
- When several modules reach for one lower box, think about splitting it: the flash has three users and two bosses.
- Give the serial number its own small flash driver: it reads the number once at start-up, and the display keeps the flash to itself.
- A good design saves time and money, in building and in maintenance.

*Voiceover (recorded, F19, 30.80 s; cues s1 2.56 · s2 10.56 · s3 18.08):*
> Read the diagram sideways, too. {s1} Text and fonts and images touch the same things: rendering above, the flash below. Maybe they're one module. {s2} And when several modules reach for one lower box, think about splitting it. The flash has three users and two bosses. {s3} So give the serial number its own small flash driver. It reads the number once at start-up, and the display keeps the flash to itself. A good design saves time and money, in building and in maintenance.

*Animation, slide S6-4 · Sideways, and splitting*
- On "sideways," (1.04 s) the layering diagram of S6-1 and S6-2 (the folds of S6-3 not applied) sits large, and a faint level line slides across its middle row.
- **The device: two contact prints that match.** s1 (2.56 s): on "Text" (2.56 s) and "images" (3.68 s) the two boxes lift a little; on "same" (4.72 s) each leaves a print of where it touches, a strip of ticks along its top edge and along its bottom edge. The top prints light on "rendering" (6.08 s), the bottom prints on "flash" (7.36 s); on "Maybe" (8.72 s) the two prints slide over each other and match tick for tick: *same above, same below: one module?*
- s2 (10.56 s): on "several" (11.04 s) *Flash* and its three users light; on "splitting" (14.08 s) a dashed cut line appears across *Flash* near its left end. On "three" (15.84 s) three contact marks pulse on its top edge; on "bosses." (17.12 s) the gold and blue boss traces of S5-3 (callback) reappear for a moment, meeting on *Flash*.
- s3 (18.08 s): on "own" (19.52 s) a slim teal sliver splits off at the cut, under *Serial number*: *SN flash driver*. On "once" (22.16 s) one lilac copy of the number rises from the sliver into *Logging* and stays there; on "start-up," (22.56 s) a tag, *read once, at start-up*, and the sliver dims. On "itself." (24.96 s) the blue trace fades and *Flash* is left serving only the display's boxes. On "maintenance." (29.92 s) a takeaway: *a good design saves time and money*.

---

## S7. Designing for change (~1.8 min) *[pp. 30–31]*

**S7.1: What will change?**
- With the drawings done, ask one question before designing any interface: what is going to change?
- The flash chip probably will; so might the LCD; so might the image data, the font data, and how they're stored.
- Safe bets: the device needs a display, flash is the best way to feed it pictures, and many flash chips speak SPI. The exact chip isn't a safe bet.
- Harden the design against the changes you can see coming.

*Voiceover (recorded, F20, 29.92 s; cues s1 7.20 · s2 9.12 · s3 10.88 · s4 15.04):*
> With the drawings done, ask one question before designing any interface: what is going to change? {s1} The flash chip probably will. {s2} So might the L-C-D. {s3} So might the image data, the font data, and how they're stored. {s4} Some things are safe bets. The device needs a display, flash is the best way to feed it pictures, and many flash chips speak S-P-I. The exact chip isn't a safe bet. Harden the design against the changes you can see coming.

*Animation, slide S7-1 · What will change?*
- On "drawings" (0.36 s) the full block diagram of S4-3 returns (recurring 2). On "change?" (6.00 s) a gold question bar sets across the top, *What is going to change?*
- **The device: what might change is reprinted in dots (`halftoneLinearGradient`, the video's only one).** s1 (7.20 s): on "flash" (7.28 s) the outside *Flash* chip passes under a halftone gradient from its left edge: solid at one end, coarse dots at the other, as if only pencilled in; a gold pill, *likely to change*. s2 (9.12 s): on "L-C-D." (9.68 s) the *LCD* goes the same way. s3 (10.88 s): on "image" (11.36 s) the *Image data* stripe, on "font" (12.48 s) *Font data*, and on "stored." (14.16 s) the borders between the stripes. The effect runs on the layer of changeable parts only, from 7.28 s to about 14.9 s; after that they keep a plain dotted fill.
- s4 (15.04 s): on "safe" (15.84 s) blue *safe bet* pills: on "display," (17.84 s) *a display*, set on the outline of the screen rather than on this LCD; on "flash" (18.72 s) *flash for pictures*, on the flash's outline; on "S-P-I." (22.56 s) *SPI*, on the *SPI* box. On "exact" (24.08 s) the dotted chip's grey label, *this exact chip*, flickers: not a safe bet.
- On "Harden" (26.64 s) a teal rim forms between each dotted part and the code that uses it, and on "coming." (29.40 s) the rims close.

**S7.2: The idea of a flash chip**
- Draw each box as the idea of the thing, not one particular part: the flash box is a flash chip, which stores bytes and gives them back.
- Then a different chip is a swap, not a rewrite. That's encapsulation: interfaces that don't depend on what's behind them.
- Four places to look: a box used by only one other box (combine them if they change together, not if they don't); boxes always used together (one interface over them, a hardware abstraction layer); boxes tangled up with each other (break apart or group); neighbours whose interface fits in a few sentences (a good place for an interface, for reuse and testing).

*Voiceover (recorded, F21, 47.20 s; cues s1 4.96 · s2 11.76 · s3 22.56 · s4 29.60 · s5 35.84 · s6 40.24):*
> Draw each box as the idea of the thing, not one particular part. {s1} The flash box isn't this exact chip. It's a flash chip: it stores bytes and gives them back. {s2} Then a different chip is a swap, not a rewrite. That's encapsulation: interfaces that don't depend on what's behind them. Four places to look. {s3} A box used by only one other box. If they change together, combine them. If not, don't. {s4} Boxes always used together. Put one interface over them: a hardware abstraction layer. {s5} Boxes tangled up with each other: break them apart, or group them. {s6} And neighbours whose interface fits in a few sentences. That's a good place for an interface, for reuse and testing.

*Animation, slide S7-2 · The idea of a flash chip*
- **The device: the part on the stand stays; the player in the chair changes.** On "idea" (1.44 s) a flat music stand sets at the left with a part on it, and an empty chair beside it. On "particular" (3.44 s) a slate chip silhouette sits in the chair, its grey label *this exact part* (*illustration*).
- s1 (4.96 s): on "flash" (5.12 s) the part on the stand takes its title, *flash*; on "stores" (9.48 s) its first line, *stores bytes*; on "back." (10.80 s) its second, *gives them back*.
- s2 (11.76 s): on "different" (12.32 s) the chip slides out of the chair and a different silhouette, taller and narrower, slides in; on "swap," (13.36 s) the part on the stand does not change, and on "rewrite." (14.40 s) a small green ✓, *no rewrite*. On "encapsulation:" (15.80 s) the stand's edge turns teal, *encapsulation*; on "behind" (19.20 s) a dashed teal screen slides between the stand and the chair. On "Four" (20.80 s) a checklist card sets at the right, each item to come with a small thumbnail of the diagram to look at.
- s3 (22.56 s): item 1 on "box" (22.80 s): *used by only one other box*, with an organigram thumbnail; on "combine" (26.80 s) *change together? combine*; on "don't." (28.64 s) *change apart? don't*.
- s4 (29.60 s): item 2 on "Boxes" (29.60 s), *always used together*, with a layering-diagram thumbnail (Appendix A.6); on "hardware" (33.84 s) the term **hardware abstraction layer** sets in teal. s5 (35.84 s): item 3 on "tangled" (36.40 s), *tangled: break apart or group*. s6 (40.24 s): item 4 on "neighbours" (40.56 s), *fits in a few sentences: draw an interface*; on "reuse" (45.68 s) and "testing." (46.40 s) two small tags, *reuse* and *testing*.

**S7.3: Hide it, or make a mess**
- In this device the LCD uses the parallel interface, and nothing else does. So hide the parallel interface inside the LCD module; everything else sees one LCD interface.
- Take rendering away: fonts, images, the LCD and the backlight reach for each other, and you get a tangle.
- Put rendering back, and the tangle becomes four clean lines. A cleaner drawing and cleaner code are the same thing.

*Voiceover (recorded, F22, 28.08 s; cues s1 5.60 · s2 9.52 · s3 12.80 · s4 20.48):*
> In this device, the L-C-D uses the parallel interface, and nothing else does. {s1} So hide the parallel interface inside the L-C-D module. {s2} Everything else sees one L-C-D interface. {s3} Now take rendering away. Fonts, images, the L-C-D and the backlight reach for each other, and you get a tangle. {s4} Put rendering back, and the tangle becomes four clean lines. A cleaner drawing and cleaner code are the same thing.

*Animation, slide S7-3 · Hide it, or make a mess*
- On "L-C-D" (1.28 s) a blue *LCD* sits on a teal *Parallel I/O* at the left, its eight copper lines showing; on "nothing" (4.08 s) nearby boxes send dim feelers towards *Parallel I/O*, and none connects.
- **The device: blinds close over what the module hides (`venetianBlinds`, the video's only one).** s1 (5.60 s): on "hide" (5.76 s) *Parallel I/O* slides up inside the *LCD* box; on "inside" (7.28 s) horizontal slats turn shut across the box with `venetianBlinds`, from the top down, until on "module." (8.56 s) the eight lines are hidden. s2 (9.52 s): on "sees" (10.24 s) the closed slats become a teal bar across the box's top, *LCD interface*; on "interface." (11.52 s) the feelers now meet that bar only.
- s3 (12.80 s): at the right, blue *Rendering* over four boxes (*Text and fonts*, *Images*, *LCD*, *Backlight*), four lines down. On "away." (13.76 s) *Rendering* lifts out. On "reach" (17.76 s) the four boxes send lines to one another; on "tangle." (19.44 s) all six pairs are joined in red, crossing, and a tag counts *6 connections*.
- s4 (20.48 s): on "back," (21.28 s) *Rendering* drops back in; on "becomes" (22.40 s) the six red lines are drawn up into it like strings gathered into one hand, and on "four" (22.96 s) four clean blue lines remain; the tag reads *4*. On "same" (27.20 s) a caption: *cleaner drawing, cleaner code*.

---

## S8. Delegation (~1.0 min) *[pp. 31–32]*

**S8.1: Hand off a whole branch**
- The diagrams also help you split the work.
- Don't hand off just the chores ("write my test code, do my documentation, fold my laundry"): that drives good people away.
- Hand off a whole box or a whole branch, like the display and everything under it. Then try describing where it connects to the rest; if you can't in a few sentences, you've learned something about your design.
- Sometimes a simple flag for who owns a resource, a semaphore, is enough to start.

*Voiceover (recorded, F23, 29.36 s; cues s1 3.04 · s2 9.36 · s3 11.52):*
> The diagrams also help you split the work. {s1} Don't hand off just the chores: write my test code, do my documentation, fold my laundry. {s2} That drives good people away. {s3} Hand off a whole box, or a whole branch, like the display and everything under it. Then try describing where it connects to the rest. If you can't in a few sentences, you've learned something about your design. Sometimes a simple flag for who owns a resource, a semaphore, is enough to start.

*Animation, slide S8-1 · Hand off a whole branch*
- On "split" (1.68 s) the organigram with *Print serial number* sets at the left, and a plain flat helper icon at the right.
- s1 (3.04 s): the chores type out along the foot as said: *write my test code* on "write" (5.20 s), *do my documentation* on "do" (6.48 s), *fold my laundry* on "fold" (7.96 s). s2 (9.36 s): on "drives" (9.60 s) a red line strikes through all three.
- **The device: count the lines a cut crosses.** s3 (11.52 s): on "branch," (13.52 s) a teal dashed loop closes round *Display* and everything under it. On "connects" (18.16 s) every edge the loop crosses lights gold: the edge up to *Main*, and the line from *Print serial number* into *Flash*; on "rest." (18.80 s) a counter sets beside the loop, *crossings: 2*. On "sentences," (20.72 s) one short line types under the counter for each crossing: *Main tells it to draw* · *Logging reads the flash* (*for example*). On "design." (23.04 s) the loop and its branch slide across to the helper, ✓.
- On "semaphore," (27.28 s) the owner flag (recurring 3) plants on the crossing at *Flash*, labelled *semaphore*.

**S8.2: Build a wall, with one gate**
- Assume your helper's code is a little bit wrong, and protect yours from it.
- Picture a wall between the modules, with one narrow gate. What's the least data that has to cross? Would moving a box to one side cut it down? How can it be stored so it stays safe?
- The flash sits at the border, so it carries its owner flag: a semaphore.
- No helpers? Do the thought experiment anyway: it finds the places where a simple interface fits.

*Voiceover (recorded, F24, 29.28 s; cues s1 5.28 · s2 9.36 · s3 17.68 · s4 22.80):*
> Now assume your helper's code is a little bit wrong, and protect yours from it. {s1} Picture a wall between the modules, with one narrow gate. {s2} What's the least data that has to cross? Would moving a box to one side cut it down? And how can it be stored so it stays safe? {s3} The flash sits at the border, so it carries its owner flag: a semaphore. {s4} No helpers? Do the thought experiment anyway. It finds the places where a simple interface fits.

*Animation, slide S8-2 · Build a wall, with one gate*
- On "wrong," (2.48 s) the helper's branch at the left takes a faintly wobbly outline; your boxes (*Main*, *Logging*, *Print serial number*) sit at the right.
- **The device: a double barline with one gap, and only cue notes through it.** s1 (5.28 s): on "wall" (5.84 s) a tall double barline draws down between the two sides; on "gate." (8.40 s) a narrow gap opens in it at one height.
- s2 (9.36 s): on "least" (9.84 s) your side's data appears as eight lilac chips along a faint staff line, all heading for the barline; on "cross?" (11.28 s) six stop at the bars and stay home, and two pass through the gap and print small on the helper's side, like the cue notes in another player's part: *the minimum that must cross*. On "moving" (12.32 s) a grey box (*for example*) slides from your side to the helper's; on "down?" (14.16 s) the chips that must cross drop from two to one. On "stored" (15.76 s) the crossing chip lands in a small lilac buffer just past the gap; on "safe?" (16.72 s) a teal rim closes round it.
- s3 (17.68 s): on "border," (18.72 s) *Flash* sits astride the barline; on "owner" (20.32 s) the owner flag (recurring 3, callback of S5-4) clips onto it, and on "semaphore." (21.60 s) its label reads *semaphore*.
- s4 (22.80 s): on "helpers?" (22.96 s) the helper icon fades out; the barline stays. On "simple" (27.52 s) the gap in the barline becomes a short teal interface bar: *a simple interface fits here*.

---

## S9. The driver interface (~1.5 min) *[pp. 32–33]*

**S9.1: Down, up, yo-yo**
- So far the design went top-down: thinking about what you want, and digging into what you need.
- Bottom-up: building what you can from what you have.
- Real designs go both ways: yo-yo design. Now up from the bottom, from the modules that talk to hardware: the drivers.

*Voiceover (recorded, F25, 20.32 s; cues s1 2.96 · s2 7.52 · s3 11.20 · s4 14.88):*
> So far, the design went top-down. {s1} Top-down means thinking about what you want, and digging into what you need. {s2} Bottom-up means building what you can from what you have. {s3} Real designs go both ways: yo-yo design. {s4} Now let's come up from the bottom, from the modules that talk to hardware: the drivers.

*Animation, slide S9-1 · Down, up, yo-yo*
- On "top-down." (1.68 s) a single wide stave fills the frame, *what you want* at its top, *what you have* at its foot (*illustration*).
- **The device: three melodies: down, up, and both.** s1 (2.96 s): on "want," (4.88 s) a blue run of notes steps down the stave from *what you want*; on "need." (6.64 s) it lands on *what you need*, *top-down*.
- s2 (7.52 s): on "building" (8.64 s) a run of slate notes climbs from three slate chips at the stave's foot; on "have." (10.40 s) it reaches *what you can build*, *bottom-up*.
- s3 (11.20 s): on "both" (12.24 s) a third melody runs down, up, down and up again across the stave; on "yo-yo" (13.36 s) its label, *yo-yo design*.
- s4 (14.88 s): on "bottom," (16.24 s) the stave fades, leaving the three chips; on "drivers." (19.36 s) a teal bar sets over them, *drivers: the modules that talk to hardware*.

**S9.2: Five calls**
- Many embedded drivers copy one shape, the POSIX device interface from Unix; it fits almost any device.
- `open` gets the driver ready (often called `init`); `close` cleans up; `read` takes data in; `write` sends data out.
- `ioctl` (I/O control) covers everything else: popular, but with little structure; the junk drawer, useful and easy to abuse.

*Voiceover (recorded, F26, 28.16 s; cues s1 8.48 · s2 12.48 · s3 14.24 · s4 16.24 · s5 18.16):*
> Many embedded drivers copy one shape: the POZZ-ix device interface from Unix. It fits almost any device. {s1} Open gets the driver ready. It's often called in-it. {s2} Close cleans up. {s3} Read takes data in. {s4} Write sends data out. {s5} And I-O-control covers everything else. It's popular, but it has little structure. Think of it as the junk drawer: useful, and easy to abuse.

*Animation, slide S9-2 · Five calls*
- On "shape:" (2.00 s) a slate *device* block sets low in the frame with a teal *driver* bar over it. On "POZZ-ix" (3.04 s) a caption at the top: *modelled on the POSIX / Unix device interface*.
- **The device: the five-line staff (recurring 4, born here).** On "device." (7.36 s) five thin teal lines draw across the driver bar, evenly spaced like a musical staff, still unnamed. s1 (8.48 s): on "Open" (8.48 s) the bottom line takes its name, `open`, with *get it ready* beside it; on "in-it." (11.52 s) *(often `init`)*. s2 (12.48 s): line 2 on "Close" (12.48 s), `close`, *clean up*. s3 (14.24 s): line 3 on "Read" (14.24 s), `read`, *data in*, a small arrow up from the device. s4 (16.24 s): line 4 on "Write" (16.24 s), `write`, *data out*, an arrow down.
- s5 (18.16 s): line 5 on "I-O-control" (18.40 s), `ioctl`, *everything else*. On "structure." (22.80 s) a grey tag, *catch-all; little structure*. On "junk" (24.64 s) odd items pile onto ledger lines above the staff, one after another: *speed*, *mode*, *reset*, *lock* (*for example*); on "abuse." (27.28 s) the pile leans over.

**S9.3: Unix shape, no Unix**
- In Unix a driver lives in the kernel. `open` takes the device's path and returns a file descriptor, a number that stands for the device; `read`, `write`, `ioctl` and `close` all take that number.
- With no operating system, keep the shape and drop the descriptor. The spelling varies (an object, a prefix, or CamelCase); a control can be its own function, or a code passed to one ioctl function. Either way, readers know what to expect.
- Unix drivers sometimes add `select` or `poll` (wait for the device to change) and `mmap` (share memory with the caller). If your device doesn't fit the shape, don't force it.

*Voiceover (recorded, F27, 42.32 s; cues s1 3.04 · s2 13.76 · s3 17.92 · s4 30.72):*
> In Unix, a driver lives in the kernel. {s1} Open takes the device's path and returns a file descriptor: a number that stands for the device. Read, write, I-O-control and close all take that number. {s2} With no operating system, keep the shape and drop the descriptor. {s3} The spelling varies: an object, a prefix, or camel case. A control can be its own function, or a code passed to one I-O-control function. Either way, readers know what to expect. {s4} Unix drivers sometimes add select or poll, to wait for the device to change, and M-map, to share memory with the caller. And if your device doesn't fit the shape, don't force it.

*Animation, slide S9-3 · Unix shape, no Unix*
- On "kernel." (2.08 s) an empty C code card with teal gutters sets at the upper left, inside a grey band labelled *kernel*.
- s1 (3.04 s): on "Open" (3.04 s) its first line types, `int fd = open("/dev/…", …);`; on "path" (4.52 s) the path argument lights; on "returns" (5.08 s) `fd` lights gold. On "number" (7.04 s) a note, *fd: a number that stands for the device*. The other four lines type in as named, each with `fd` gold: `read(fd, …);` on "Read," (9.12 s), `write(fd, …);` on "write," (9.76 s), `ioctl(fd, …);` on "I-O-control" (10.40 s), `close(fd);` on "close" (11.44 s); on "number." (12.88 s) the five gold `fd`s pulse together.
- **The device: the descriptor drops out, and the shape stays on the staff.** s2 (13.76 s): on "drop" (16.52 s) the five `fd`s fall out of their lines and the gaps close up; the five call names slide onto the five-line staff (recurring 4) beside the card, one per line.
- s3 (17.92 s): on "spelling" (18.08 s) a second card types the five embedded forms, as written: `spi.open()` · `spi_open()` · `SpiOpen(WITH_LOCK)` · `spi.ioctl_changeFrequency(THIRTY_MHz)` · `SpiIoctl(kChangeFrequency, THIRTY_MHz)`. Grey tags set as named: *object* on "object," (19.72 s), *prefix* on "prefix," (20.60 s), *CamelCase* on "camel" (21.20 s); *its own function* on the fourth line on "function," (23.84 s); *a code passed to one ioctl* on the fifth on "code" (24.88 s). On "expect." (29.80 s) the first three forms slide onto the staff's `open` line and the last two onto its `ioctl` line: different spellings, the same line.
- s4 (30.72 s): on "select" (32.40 s) a dashed sixth line draws faintly above the staff, `select` / `poll`, *wait for a change*; on "M-map," (36.24 s) a dashed seventh, `mmap`, *share memory*. On "fit" (40.16 s) an odd-shaped device block hovers beside the staff without settling onto it; on "force" (41.68 s) it stays beside it: *if it doesn't fit, don't force it*.

---

## S10. Adapters and stacked drivers (~1.9 min) *[pp. 33–35]*

**S10.1: Every driver is an adapter**
- Why does a common driver shape matter?
- Hardware hands you an awkward shape: SPI looks like this, I2C like that. They're the adaptees.
- A driver fits that shape on one side and offers a clean, standard one on the other: open, close, read, write, ioctl. The client can't tell them apart.
- The adapter pattern, or wrapper: it turns an interface into one that's easier to use, and often hides an ugly API or one that keeps changing. Every driver is an adapter.

*Voiceover (recorded, F28, 35.76 s; cues s1 2.80 · s2 11.68 · s3 20.88):*
> Why does a common driver shape matter? {s1} Hardware hands you an awkward shape. S-P-I looks like this, and I-squared-C like that. They're the adaptees. {s2} A driver fits that shape on one side, and offers a clean, standard one on the other: open, close, read, write, I-O-control. {s3} The client can't tell them apart. That's the adapter pattern, or wrapper: it turns an interface into one that's easier to use, and it often hides an ugly A-P-I, or one that keeps changing. Every driver is an adapter.

*Animation, slide S10-1 · Every driver is an adapter*
- On "shape" (1.60 s) a blue *client* box sets at the far right.
- s1 (2.80 s): on "awkward" (4.04 s) two slate panels set at the left, each a skewed, uneven quadrilateral. On "S-P-I" (5.36 s) the upper one fills with its own signals, four copper traces `CS`, `SCK`, `MOSI`, `MISO`; on "I-squared-C" (7.92 s) the lower one, skewed another way, fills with two, `SDA` and `SCL`. On "adaptees." (10.32 s) a label, *adaptee: what the hardware offers*.
- **The device: an awkward shape pinned square (`cornerPin`, the video's only one).** s2 (11.68 s): on "driver" (11.84 s) a teal frame sets beside each panel. On "fits" (12.32 s) the upper panel's four corners are pinned to its frame's corners with `cornerPin`, the skewed traces warping into a clean rectangle; on "standard" (15.28 s) the lower panel is pinned the same way. Then the five-line staff (recurring 4) draws along the right edge of both frames, one line per word, on "open," (17.04 s), "close," (17.84 s), "read," (18.48 s), "write," (19.04 s) and "I-O-control." (19.60 s): the same five lines on each. Label: *adapter: what your code sees*.
- s3 (20.88 s): on "client" (21.24 s) the client sends a line to the upper staff, then on "apart." (22.24 s) to the lower one: the same five lines both times, ✓. On "wrapper:" (25.12 s) the frames read *adapter (wrapper)*. On "ugly" (30.40 s) the upper panel's traces briefly re-skew behind its frame while its staff doesn't move: *hidden*. On "adapter." (34.88 s) both frames pulse once.

**S10.2: Drivers stack**
- Drivers stack: the display uses the flash, the flash uses SPI, and each joint is the same five calls.
- Open the display, and it starts its own pieces, like rendering; they open the flash, and the flash opens SPI.
- Three adapters deep. Ideally, you could move to a new platform and rework only the bottom.

*Voiceover (recorded, F29, 23.20 s; cues s1 9.20 · s2 10.28 · s3 13.28 · s4 14.44 · s5 17.28):*
> Drivers stack. The display uses the flash, the flash uses S-P-I, and each joint is the same five calls. {s1} Open the display, {s2} and it starts its own pieces, like rendering. {s3} They open the flash, {s4} and the flash opens S-P-I. {s5} Three adapters deep. Ideally, you could move to a new platform and rework only the bottom.

*Animation, slide S10-2 · Drivers stack*
- On "stack." (0.64 s) a vertical stack builds as named: blue *Display* on "display" (1.68 s), teal *Flash* on "flash," (2.72 s), teal *SPI* on "S-P-I," (4.56 s), the slate flash chip at the foot on copper lines. On "joint" (6.72 s) a short five-line staff (recurring 4) forms at each joint; on "five" (7.84 s) the three staffs light together.
- **The device: staggered entries down the stack, like voices coming in one after another.** s1 (9.20 s): on "Open" (9.20 s) a gold `display_open()` sounds on the top staff, and *Display* lights. s2 (10.28 s): on "pieces," (11.36 s) faint dashed blue boxes light to its side, *Rendering · Text and fonts · Images: init*, the last on "rendering." (12.32 s). s3 (13.28 s): on "open" (13.44 s) the gold entry passes down to the second staff, `flash_open()`, and *Flash* lights. s4 (14.44 s): on "opens" (15.20 s) it passes down to the third, `spi_open()`, and *SPI* lights; on "S-P-I." (15.68 s) the chip's copper lines go gold.
- s5 (17.28 s): on "Three" (17.28 s) a bracket spans the three layers, *three adapters deep*. On "platform" (20.80 s) the bottom layer and its chip slide out onto a new slate base, *new platform* (*illustration*); on "bottom." (22.48 s) they slide back in, re-tinted, while *Display* and *Flash* above stay still.

**S10.3: The price of layers**
- Layers aren't free: each adapter is more code, and may cost memory and a little delay.
- In return, the code is simpler, and easier to maintain, test, and move.
- Unless you're very short on resources, that's a good trade. With a consistent interface at each level, the code above is nearly immune to change.

*Voiceover (recorded, F30, 21.44 s; cues s1 1.84 · s2 6.80 · s3 12.16):*
> Layers aren't free. {s1} Each adapter is more code, and may cost memory and a little delay. {s2} In return, the code is simpler, and easier to maintain, test, and move. {s3} Unless you're very short on resources, that's a good trade. With a consistent interface at each level, the code above is nearly immune to change.

*Animation, slide S10-3 · The price of layers*
- On "free." (0.80 s) the stack of S10-2 shifts left; a gold time strip draws along the bottom, with a call travelling from *Display* down to the chip.
- **The device: costs as slivers, and a change that stops at the first staff.** s1 (1.84 s): on "code," (3.28 s) each adapter layer thickens by a thin sliver, *more code*. On "memory" (4.56 s) a small lilac memory bar at the right grows by three segments, one per layer (*illustration*); on "delay." (5.68 s) the call's arrival on the time strip slides a hair later, three small gold slivers, *a little delay*.
- s2 (6.80 s): four green ticks set at the right, one per word, on "simpler," (8.20 s), "maintain," (9.60 s), "test," (10.56 s) and "move." (11.12 s).
- s3 (12.16 s): on "resources," (13.76 s) a grey footnote, *unless you're very short on resources*; on "trade." (14.96 s) the four ticks brighten and the slivers dim. On "level," (17.76 s) the staffs at the joints brighten teal. On "immune" (19.92 s) a red ripple starts at the chip, climbs through *SPI*, and stops dead at the first staff above it; *Display* never lights.

**S10.4: Pause: a new memory chip**
- A test: the SPI flash is replaced by an I2C EEPROM, a different bus and a different memory. Which layers have to change?
- Only the bottom two: SPI becomes I2C, and the flash driver becomes an EEPROM driver, with the same five calls on top.
- The display talks to open, read and write, and those didn't change; at most, its flash calls get renamed. That's the payoff.

*Voiceover (recorded, F31, 36.13 s; cues s1 14.45 · s2 14.45 · s3 25.65; gap 10.45–14.45 s):*
> Let's test that. The S-P-I flash is replaced by an I-squared-C E-E-prom: a different bus, and a different memory. Which layers have to change? {s1} `<gap 4>` {s2} Only the bottom two. S-P-I becomes I-squared-C, and the flash driver becomes an E-E-prom driver, with the same five calls on top. {s3} The display talks to open, read and write, and those didn't change. At most, its flash calls get renamed. That's the payoff of everything in this video.

*Animation, slide S10-4 · Pause: a new memory chip*
- On "test" (0.40 s) the stack (*Display*, *Flash*, *SPI*, the chip) sets at the left. On "replaced" (3.04 s) a card sets in the lower right, *The SPI flash is replaced by an I2C EEPROM.*; two grey tags under it, *different bus* on "bus," (6.80 s) and *different memory* on "memory." (7.92 s). On "Which" (8.88 s) the question: *Which layers have to change?*
- From 10.45 s to 14.45 s the countdown ring runs in the top-right corner; nothing else moves.
- **The device: new players in the bottom two chairs, the same part on the stand (callback S7-2).** s2 (14.45 s): on "bottom" (15.01 s) the bottom two layers each show a small chair beneath their staff. On "S-P-I" (16.37 s) *SPI* slides out of its chair, its struck name marked ✗, and on "I-squared-C," (18.53 s) a teal `I2C` box slides in. On "flash" (20.29 s) *Flash* slides out the same way, ✗, and on "E-E-prom" (21.73 s) a teal *EEPROM* driver slides in; the chip below redraws as an *EEPROM chip*. On "five" (23.89 s) the staffs above both new boxes are the same five lines, and they don't move.
- s3 (25.65 s): on "display" (25.73 s) *Display* takes a green outline; the three staff lines above *Flash* light one by one as named, `open` on "open," (26.77 s), `read` on "read" (27.33 s), `write` on "write," (28.21 s): unchanged. On "renamed." (32.05 s) a grey note: *at most: flash calls renamed to EEPROM calls*. On "payoff" (33.81 s) a green ✓ on *Display*.

---

## S11. Outro (~0.6 min)

**S11.1: Four sketches, two changes**
- Four sketches: context (who and what the device talks to); block (the chips, the wires, and the code from the wires up); organigram (who tells whom what to do; watch for two bosses); layering (size is complexity, and boxes that only touch each other can merge).
- Ask what will change, and hide it in one box. Every driver is an adapter.
- Back to the two changes: the new flash chip stops at the flash drivers; the serial number stops at its own small boxes. This time, you know exactly where they land.

*Voiceover (recorded, F32, 38.56 s; cues s1 2.08 · s2 5.84 · s3 10.16 · s4 15.28 · s5 20.96 · s6 26.64 · s7 34.56):*
> So, four sketches. {s1} Context: who and what the device talks to. {s2} Block: the chips, the wires, and the code from the wires up. {s3} Organigram: who tells whom what to do. Watch for two bosses. {s4} Layering: size is complexity, and boxes that only touch each other can merge. {s5} Ask what will change, and hide it in one box. Every driver is an adapter. {s6} Back to the two changes. The new flash chip stops at the flash drivers. The serial number stops at its own small boxes. {s7} Same two changes. This time, you know exactly where they land.

*Animation, slide S11-1 · Four sketches, two changes*
- On "four" (0.72 s) the four one-stroke glyphs of S0-2 (callback) set in a 2 × 2 grid at the left.
- s1–s4: each glyph opens into a small box-only thumbnail of its diagram and takes its line as named: s1 (2.08 s) on "Context:" (2.08 s), *who and what the device talks to*; s2 (5.84 s) on "Block:" (5.84 s), *chips, wires, code from the wires up*; s3 (10.16 s) on "Organigram:" (10.16 s), *who tells whom; watch for two bosses*, and on "two" (13.92 s) its *Flash* takes a tiny red ring; s4 (15.28 s) on "Layering:" (15.28 s), *size is complexity; boxes that only touch each other can merge*, and on "merge." (20.00 s) its two single-user pairs fold up (callback S6-3).
- s5 (20.96 s): on "hide" (22.48 s) a teal bar across the foot, *Ask what will change, and hide it in one box.*; on "adapter." (25.64 s) a second line, *Every driver is an adapter.*
- **The device: the two slips of S0-1 land in one place each (callback).** s6 (26.64 s): a compact layering diagram, with the *SN flash driver* split off, sets at the right. On "changes." (27.28 s) the red and blue slips of S0-1 drop in above it. On "flash" (28.64 s) the red slip's ring falls, and on "drivers." (30.32 s) it lands on the two flash drivers only, *Flash* and *SN flash driver*, which light gold. On "serial" (31.36 s) the blue slip's ring falls, and on "boxes." (33.44 s) it lands on *Serial number* and *SN flash driver* only. Nothing else lights.
- s7 (34.56 s): on "exactly" (36.96 s) the two lit groups pulse once; on "land." (37.92 s) the frame holds. No series line and no end card.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 2) and the source pages. These are the ones that bear on what is shown or said:
1. **`open` takes a path and returns the descriptor (correction).** The source says each of the five Unix functions "takes an argument with a file descriptor". In Unix, `open` takes a path (such as a `/dev/…` name) and returns the descriptor; `read`, `write`, `ioctl` and `close` take it. The voice says so (F27), and the code card shows `int fd = open("/dev/…", …);` then `read(fd, …);`, `write(fd, …);`, `ioctl(fd, …);`, `close(fd);` (S9-3).
2. **`/dev/tty01`** is shown as a generic `/dev/…`, because device names vary between Unix systems; the video doesn't say which terminal.
3. **The Unix shape on the card** (S9-3), with arguments cut as "…":
   ```c
   int fd = open("/dev/…", …);
   read(fd, …);
   write(fd, …);
   ioctl(fd, …);
   close(fd);
   ```
4. **The five embedded forms** are shown as the source writes them, without semicolons, as a list of forms and not a compilable file: `spi.open()`, `spi_open()`, `SpiOpen(WITH_LOCK)`, `spi.ioctl_changeFrequency(THIRTY_MHz)`, `SpiIoctl(kChangeFrequency, THIRTY_MHz)`. Every name repeats consistently (`spi`/`Spi`, `THIRTY_MHz` twice); no typos. The object style needs `spi` to be a struct of function pointers in C (a method in C++); `spi.ioctl_changeFrequency` makes one control its own function, while `SpiIoctl(kChangeFrequency, …)` passes it as a code (the voice's "its own function, or a code passed to one I-O-control function", F27).
5. **Generated graphics belongs under Rendering (correction).** The source's layering diagram leaves *Generated graphics* beside *Rendering*, touching nothing, though its own organigram has *Rendering* using it. By its own rule ("each object that uses something below it should touch all of the things it uses"), it sits in the row under *Rendering*, as a leaf with nothing below it (S6-1, S6-2). The voice agrees: "Generated graphics joins the row, with nothing below it" (F16).
6. **The layering diagram, not the organigram (correction).** The source cites the organigram-with-shared-resource figure for "the layering diagram might show this best"; the layering diagram is meant. S7-2's item 2 (*always used together*) carries a layering-diagram thumbnail.
7. **Consistency, not corrections:** *Text and fonts* is used in every diagram (the layering figure says *Fonts*, the block diagram *Text*; the voice says "fonts" once, F22, which the screen keeps as the box name *Text and fonts*). *Backlight* → *PWM out* is added to the organigram (the voice says it, F12), so every diagram has the same boxes.
8. **One line per user through the flash.** The source's organigrams draw *Flash* → *SPI* as two parallel lines (one per user), then three once *Print serial number* is added, its line routed round the *LCD* branch. S5-1 and S5-3 keep this; it makes pause 1's answer visible.
9. **"LCD and parallel I/O touch only each other"** is read as: *Parallel I/O*'s only user is *LCD*, and *LCD*'s only lower box is *Parallel I/O* (*LCD* also touches *Rendering* above). *SPI* also has a single user; the source doesn't suggest merging it, and says elsewhere to keep the bus separate from the chip and that "exactly which flash chip is used will likely change". Pause 2's answer uses both points (F18, S6-3), as the series decided.
10. **The schematic** (S4-1) is simplified: a flash chip, the processor's edge and four labelled copper lines, `CS#`, `SCLK`, `MOSI`, `MISO`; the flash's serial out is the processor's input (MISO). Its grey part label is *1M × 8 flash · 8 Mbit = 1 MB*: 1M × 8 bits = 1,048,576 × 8 = 8,388,608 bits = 8 Mbit = 1 MB, consistent with the "80" (8 Mbit) in the source's part name. The source's part numbers, the pin numbers, the pull-ups and the label *P102_11/SCK* (almost certainly *PIO2_11/SCK*) are not on screen.
11. **The context diagrams** keep the source's boxes and arrow directions: the toy with two plain figures (an adult and a child), its speech bubble *Hello, my name is Toy. I mean you no harm!* and its *activity buttons*; *My device* ↔ *Server* ↔ *Someone else's devices* (a stack), *My device* ↔ *Local scientist* (two-way), *Server* → *Emergency service*, one way, *Early warning* (S3-1, S3-2).
12. **Illustrations and examples, not from the source.** Each is labelled where it could be mistaken for data: the pencil rings in the files (S0-1); the duty-cycle change and brighter glow (S1-1); the converging boxes (S2-1); the folder tree (S4-4); the bus timeline's slots (S4-2); the serial-number bytes `S N 0 0 4 2` and the call stack `main()`, `display_draw()`, `render_text()` (S5-4); the web of ten links inside *Rendering* (S6-2); the chip in the chair and its *this exact part* label (S7-2); the two crossing sentences (S8-1); the moved grey box and the chip counts (S8-2); the stave of S9-1; the ioctl junk *speed · mode · reset · lock* (S9-2); the memory bar and delay slivers (S10-3); the new-platform base (S10-2).
13. **EEPROM** is electrically erasable programmable read-only memory, as the source says; I2C is written `I2C` in mono. The open chain is display → its subsystems' `init` (*Rendering*, *Text and fonts*, *Images*) → flash → SPI: three driver-level `open`s, "three levels of adapters" (S10-2).
14. **The `test` tabs are cut,** as the series decided: the source's interface figure (with `test` on every box) opens the next pages, and this video ends §2.11 on pause beat 3. Nothing on screen shows `test`.
15. **Semaphore** is named only, with no API and no code (S8-1, S8-2).
16. **The serial number scenario.** Another memory chip would add cost, board complexity and software complexity; the existing flash has room, so only software complexity grows (F14). The fix the source suggests is a flash driver just for the serial number that reads it once at initialisation (F19, S6-4).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the letter-by-letter acronyms (`SPI`, `LCD`, `PWM`, `API`), its "part 2" entries (`ioctl` → "I-O-control", `mmap` → "M-map", `POSIX` → "POZZ-ix", `I/O` → "I-O", `init` → "in-it", `CamelCase` → "camel case"), `I2C` → "I-squared-C" and `EEPROM` → "E-E-prom". Its other entries (registers, hex, units, preprocessor words) belong to other parts and do not occur here. The rest was written as said in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| SPI | "S-P-I" (never "spy") | F03, F08, F09, F12, F14, F16, F18, F20, F28, F29, F31 |
| Serial Peripheral Interface | as written | F03 |
| LCD | "L-C-D" | F03, F10, F12, F16–F18, F20, F22 |
| PWM, PWM out | "P-W-M", "P-W-M out" | F03, F10, F12, F16, F18 |
| parallel I/O | "parallel I-O" | F16, F18 |
| POSIX | "POZZ-ix" | F26 |
| `init` | "in-it" | F26 |
| `ioctl` | "I-O-control" | F26, F27, F28 |
| `mmap` | "M-map" | F27 |
| CamelCase | "camel case" | F27 |
| `select`, `poll`, `open`, `close`, `read`, `write` | as words | F26, F27, F28, F31 |
| I2C | "I-squared-C" | F28, F31 |
| EEPROM | "E-E-prom" | F31 |
| API | "A-P-I" | F28 |
| `main` | "main" | F15 |
| organigram, organisation chart | as written (British spelling in the script) | F02, F12, F32 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part2/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 12 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/` and `script.mjs`. **Set `C` to the series palette:** ground #16181d, text warm paper-white, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b; the ring in gold.
2. **Write `src/motifs.tsx`** for this video: the board (processor, three ports, copper lines, an animatable bit stream, a scope panel with a `duty` prop); the box set (one component per named box, colour by role, plus layouts for the block diagram, the organigram with one line per user through *Flash*, the layering diagram with stretchable widths and a `fold` prop, and the stack); the owner flag (`owner`, `label`); the five-line staff (`labels`, `lit`, ledger lines, extra dashed lines); and the orchestra props (music stand with a part, chair, podium, double barline with a `gap`, a stave for melodies), all flat outlines in the palette.
3. **Audio.** Copy `deck/audio/F01.mp3 … F32.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 32 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F32`. Scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'11.04s'`, the word's start as written in this outline); a helper `at('flash', 11.04)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F14 has one 4.0 s gap, 22.361–26.358 s; F18 one, 7.628–11.625 s; F31 one, 10.449–14.446 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up (the question cards sit lower right).
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, each layer kept fully inside the viewport, and faded with an overlay, never with wrapper opacity (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8):
   - `scale` (S2-1, F04): on the manuscript-sheet layer only (the star and its boxes on a layer above it, unscaled), 12.48 to about 14.6 s. Its range is limited (0.1 to 10 in another video), so it carries the growth to its limit and a plain CSS scale of the sheet carries any rest; the sheet then eases back to the left third with plain CSS.
   - `paper` (S2-2, F05): on the sketch's sheet only, its amount ramping in over about 0.5 s from 9.36 s and out by 14.4 s.
   - `longShadows` (S5-2, F13): on the *Rendering* podium layer only, drawn over a transparent backing so only the box and podium cast, angle from the upper right, length growing 18.48–19.36 s and fading out by 22.4 s. Check that the shadow's reach can be set to end at the branch; if not, mask the shadow layer to the branch's bounds.
   - `halftoneLinearGradient` (S7-1, F20): on a copy layer holding only the changeable parts (the outside *Flash*, the *LCD*, the stripes), its gradient travelling left to right across each part as it is named, 7.28 to about 14.9 s; then the parts keep a plain SVG dot pattern.
   - `venetianBlinds` (S7-3, F22): it is a reveal, so the closed state (the teal bar) is drawn first and the open *LCD* with its eight lines is the layer that the blinds take away; `direction` horizontal, about 8 slats, `progress` 0 to 1 over 7.28–8.56 s.
   - `cornerPin` (S10-1, F28): one pass per panel, its four source corners at the skewed panel's corners and its target corners at the frame's, animated 12.32–13.6 s (upper) and 15.28–16.4 s (lower); afterwards each panel is drawn as a plain rectangle.

   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline. Then a review pass for the restraint rules: one moving idea at a time; nothing moving in silence or during a gap; the top-right corner clear while the ring is up; no series line anywhere; no person drawn beyond the flat icons listed; no logo or part number; every illustration labelled; text at least 24 px. Then render to `out/draw-it-four-ways.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 18:17.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **As built (scene pass, 2026-12-12).** All six heavy effects carry their beats as planned; each was checked at the first, middle and last frame of its window. Deviations from the slide notes, all layout-driven:
   - `paper` (F05) uses dark paper colours (front #4a515f, back #2c313b) so the textured sheet stays on the dark ground.
   - `longShadows` (F13) is cast from the podium layer at 130°, length up to 540 px; its reach is not masked, so at full length it also brushes *Generated graphics* and the top of *SPI* (still inside *Rendering*'s branch).
   - `cornerPin` (F28): before each window the skewed panel is drawn in plain SVG (a bilinear skew), and the "ugly" re-skew is plain SVG too; the effect runs only inside its two windows.
   - F15: the owner flag hangs below *Flash* on a short connector, right of *SPI*, so it clears row 3.
   - F18: the question card sits lower right and fades after the gap; the "1 user" notes sit in a right-hand column, not beside *SPI*.
   - F20: the *likely to change* / *image, font data* / *safe bet* labels are stacked top-left of the processor, not under the outside flash.
   - F23: as the branch slides toward the helper, *Sensor* and the two "…" boxes fade so the moved branch overlaps nothing; the *semaphore* flag plants on the crossing line just right of *Flash*.
   - F24: *stored so it stays safe* sits left of the buffer, on the gate's line.
   - F26: the read/write arrows sit at the far right, past the descriptions; *driver* labels the box from above.
   - F27: the two `ioctl` spellings sit one above and one below the `ioctl` line; the embedded-forms card fades as its forms land on the staff.
   - F32: the two rings meeting on *SN flash driver* are drawn at different sizes (blue outside red) so both show.
   - Several scenes carry short on-screen captions that paraphrase the recorded line (F08, F09, F15, F19, F23, F24, F30), each set when it is said.

## Appendix D: Decisions

- **Title.** *Draw It Four Ways*, the old deck's title, kept (the series' decision: each part keeps its first-listed title).
- **Recorded lines that break a rule: none.**
  - F03 ("This video is about arranging that code …") and F31 ("That's the payoff of everything in this video") refer only to this video.
  - F17 ("On a real project, rendering became a large module, and then two") is the source's own experience, said without a person; nothing on screen names a project.
  - F23 ("That drives good people away") and F24 ("your helper's code") name roles only; no one is drawn except the plain helper icon.
  - F08 ("what the hardware designer draws") names a role; the designer is never drawn.
  - The recording says "I-O-control" for `ioctl` and never "eye-octal", and "S-P-I" for SPI, never "spy"; the old outline's voice notes are superseded by the series' decisions and the recording (Appendix B).
- **On screen versus the old reveal.js deck:**
  - The series line is dropped from the title band (F02) and the end card (F32); there is no end card.
  - The old file grid with red ripples (F01) becomes errata pencilled into scattered files, red for the first change and blue for the second, with threads back to each slip.
  - The old four empty dashed frames (F02) each draw their diagram in a single stroke, and the two changes drop into the layering glyph.
  - The old static board with captions (F03) keeps the board but makes each wire show its traffic: bits one at a time, a whole row at once, a duty cycle that sets the brightness.
  - The old side-by-side composition and decomposition (F04) are shown one after the other on one page (no split screen); the blank page scales out around the goal; the device breaks like a chord into an arpeggio.
  - The old four-corner layout (F05) becomes a sketch on paper, then a player's part beside the full score and a condensed score.
  - The old toy with captions (F06) shows only what crosses the toy's outline.
  - The old seismic network (F07) keeps the boxes and arrow directions; packets obey each arrow, and the one-way warning can't come back. No seismic rings (an earlier video's device on this source).
  - The old three-row schematic-to-block frame (F08) gathers the four wires into one line and walks the *SPI* label inside.
  - The old grey second chip with a red flag (F09) becomes two chip-select lines on one bus timeline.
  - The old boxes appearing one by one (F10) end with one picture's trip from the flash to the screen.
  - The old folder tree popping into boxes (F11) becomes a score's instrument list.
  - The old org chart with a tie on *Main* (F12) has a podium base instead, and an error climbs the chain.
  - The old glowing lines and ✓ (F13) become the podium and its long shadow, with rests letting one user play at a time.
  - The old options card (F14) becomes the flash's memory map with spare room.
  - The old collision flicker (F15) becomes a read cut in half on a timeline and replayed in turns.
  - The old layering build (F16) shows *Flash* too short for its users and stretched to catch them.
  - The old *Rendering* stretch (F17) shows the web of links inside the stretched box.
  - The old merge of the pairs (F18) becomes boxes folding up into the box above.
  - The old gold outlines and sliver (F19) become matching contact prints, and the number copied up once into *Logging*.
  - The old gold pills (F20) become parts reprinted in halftone dots.
  - The old label lifting off a part number (F21) becomes the part on the music stand and the chip in the chair. The source's flash part number (M25P80 in the old deck) is not shown; the chip's label reads *this exact part*.
  - The old merge-and-bar (F22) becomes blinds closing over the parallel interface; the tangle is counted (6) and gathered into *Rendering* (4).
  - The old speech bubble and red ✗ stamp (F23) become a strike-through and a count of the lines the cut crosses. No stamp anywhere in the video.
  - The old teal wall with one gate (F24) becomes a double barline with a gap and cue notes; nothing is zapped, and no meter counts.
  - The old down/up arrows and yo-yo icon (F25) become three melodies on a stave.
  - The old five tabs (F26) become the five-line staff, with ioctl's junk piled on ledger lines.
  - The old code-card wipe (F27) drops the `fd`s out of the lines and sets the spellings on the staff's lines; no round peg.
  - The old puzzle pieces (F28) become skewed hardware panels pinned square, with the staff on the adapter side.
  - The old gold pulse down the stack (F29) becomes staggered entries, staff to staff.
  - The old balance (F30) becomes slivers of cost and a change that stops at the first staff.
  - The old swap with red ✗ (F31) becomes new players in the bottom two chairs (callback S7-2).
  - The old recap cells (F32) keep their four lines; the two slips of S0-1 land in one place each.
- **The two consistency fixes** (Backlight → PWM out in the organigram; Generated graphics under Rendering) and the SPI "why not" in pause 2's answer are kept, and the `test`-tab beat is cut, as the series decided.
- **Heavy effects.** The six allotted to this video, each once, where its meaning is the slide's idea, and none used as *Sketches Are Cheap* used it: `longShadows` there cast archetype shadows, here it is a boss's reach; its halftone printed a schematic, here `halftoneLinearGradient` marks what is uncertain; its `cornerPin` laid a card on a desk, here it pins an awkward interface square. No swap was needed.
- **Page tags** are PDF pages from `source/part2.md`'s page markers (printed page = PDF page − 1).

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 2.1 | p. 19 |
| F02 | S0.2 | 2.1 (four diagrams, title) | p. 20 |
| F03 | S1.1 | 2.2 | pp. 21–22 |
| F04 | S2.1 | 2.3 | p. 19 |
| F05 | S2.2 | 2.3 | pp. 19–20 |
| F06 | S3.1 | 2.4 | pp. 20–21 |
| F07 | S3.2 | 2.4 | pp. 20–21 |
| F08 | S4.1 | 2.5 | pp. 21–24 |
| F09 | S4.2 | 2.5 | p. 24 |
| F10 | S4.3 | 2.5 | pp. 24–25 |
| F11 | S4.4 | 2.5 (tip) | p. 25 |
| F12 | S5.1 | 2.6 | pp. 26–27 |
| F13 | S5.2 | 2.6 | p. 27 |
| F14 | S5.3 | 2.6 (pause 1) | pp. 27–28 |
| F15 | S5.4 | 2.6 (collision, debugger note) | pp. 28–29 |
| F16 | S6.1 | 2.7 | pp. 29–30 |
| F17 | S6.2 | 2.7 | p. 29 |
| F18 | S6.3 | 2.7 (pause 2) | pp. 29–30 |
| F19 | S6.4 | 2.7 | p. 29 |
| F20 | S7.1 | 2.8 | p. 30 |
| F21 | S7.2 | 2.8 | pp. 30–31 |
| F22 | S7.3 | 2.8 | p. 31 |
| F23 | S8.1 | 2.9 | p. 31 |
| F24 | S8.2 | 2.9 | pp. 31–32 |
| F25 | S9.1 | 2.10 | p. 32 |
| F26 | S9.2 | 2.10 | p. 32 |
| F27 | S9.3 | 2.10 | pp. 32–33 |
| F28 | S10.1 | 2.11 | pp. 33–35 |
| F29 | S10.2 | 2.11 | p. 35 |
| F30 | S10.3 | 2.11 | p. 35 |
| F31 | S10.4 | 2.11 (pause 3) | p. 35 |
| F32 | S11.1 | 2.12 | — |

Not used, as in the old outline and the series' decisions: the pin-level schematic and its part numbers; the forward references to serial communication, schematics and tests; the footnote marker after the driver samples (no text in range); the `test` function and its interface figure (p. 36); the "(Sigh.)" aside, which the voice doesn't say.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the box set, the owner flag, the five-line staff, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | errata pencilled into scattered files, red and blue rings, threads back to each slip | — |
| S0-2 | each of the four sketches drawn in one stroke; the two changes drop into one bar each | — |
| S1-1 | every wire shows its own traffic: bits one at a time, a row at once, a duty cycle setting the glow | — |
| S2-1 | the blank page scaled out around a small goal; a device broken like a chord into an arpeggio | `scale` |
| S2-2 | a sketch on plain paper; a player's part beside the full score; a condensed score unfolding | `paper` |
| S3-1 | only what crosses the toy's outline: sound out, presses in | — |
| S3-2 | packets that obey each arrow; the one-way warning that can't come back; a dog-ear | — |
| S4-1 | four wires gathered into one line; the *SPI* label walking inside the processor | — |
| S4-2 | two chip-select lines contending on one bus timeline | — |
| S4-3 | one picture's trip from the flash stripe to the LCD's screen | — |
| S4-4 | file names lined up as a score's instrument list, staves reordered | — |
| S5-1 | orders and answers along every edge; an error climbing the whole chain to *Main* | — |
| S5-2 | *Rendering* on a conductor's podium, its long shadow over its two users; rests taking turns | `longShadows` |
| S5-3 | the flash's memory map with spare room for the serial number; two boss traces meeting (pause 1) | — |
| S5-4 | a read cut in half on a timeline, then replayed in turns at the owner flag; a call stack aside | — |
| S6-1 | a box too short for its users, stretched to catch them | — |
| S6-2 | the web of links inside a stretched box | — |
| S6-3 | boxes folding up into the box above; *SPI* starting to fold and swinging back (pause 2) | — |
| S6-4 | two contact prints that match; the number copied up once (callback S5-3's traces) | — |
| S7-1 | likely changes reprinted in halftone dots; safe bets solid | `halftoneLinearGradient` |
| S7-2 | the part on the music stand stays while the chip in the chair changes; the four-place checklist | — |
| S7-3 | blinds closing over the parallel interface; a tangle of six counted and gathered into four | `venetianBlinds` |
| S8-1 | a cut round the display branch, its crossings counted and described | — |
| S8-2 | a double barline with one gap; only cue notes cross (callback S5-4's flag) | — |
| S9-1 | three melodies on a stave: down, up, and both | — |
| S9-2 | the five-line staff named call by call; ioctl's junk piled on ledger lines | — |
| S9-3 | the `fd`s dropping out of the code; five spellings landing on the same staff lines | — |
| S10-1 | skewed hardware panels pinned square, the same staff on each adapter | `cornerPin` |
| S10-2 | staggered entries down the stack, staff to staff | — |
| S10-3 | cost slivers on each layer; a change that stops at the first staff | — |
| S10-4 | new players in the bottom two chairs, the same staff above (callback S7-2; pause 3) | — |
| S11-1 | the four glyphs again (callback S0-2); the two slips land in one place each (callback S0-1) | — |
