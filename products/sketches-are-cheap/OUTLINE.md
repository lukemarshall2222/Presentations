# Sketches Are Cheap
### Four drawings of one device, interfaces that hide what will change, and a sandbox for the code that matters most
*An explainer for Chapter 2, "Creating a System Architecture", of Elecia White, Making Embedded Systems, 2nd ed. (O'Reilly, 2024), PDF pp. 19–50, printed pp. 18–49 (`material/Making-Embedded-Systems-2e.pdf`). The text layer is clean; the extracted text with page markers is in `products/purpose-built/source/part2.md` (pp. 19–36) and `part3.md` (pp. 37–50). Figures 2-1 to 2-10 (pp. 21, 23, 25, 27, 28, 30, 34, 36, 45, 47) were read from the rendered pages.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video. That includes *Not a Computer*, the standalone video on the chapter before, and *Draw It Four Ways* and *One Interface, Any Pipe*, videos 2 and 3 of the *Purpose-Built* series, which cover this same chapter in the older reveal.js format. Nothing here refers to them or to any series. It needs no electronics beyond "a chip runs code and talks to other chips over wires", and every line of C on screen is read aloud in plain words.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Figure 2-4" or "the interview question". Page tags like *[p. 27]* are production notes only. They are PDF page numbers; the printed number is one less.
- **No people.** The source's first-person asides ("I kid you not", "my personal favorite method", "the project that I took this snippet from"), its Further Reading (books and their authors, a named website and its author) and the style-guide footnote are left out or reworded without a person. The interview question is asked as a plain exercise, without the interviewer (S11.2).
- **Forward references are dropped.** The source points ahead several times: SPI "discussed in more detail in Chapter 7", schematics "in Chapter 3", tests "in Chapter 3", reusing RAM "(Chapter 8)", "we'll talk about some of them in more detail later in the book", "we'll be looking more at developing a module later". The video says none of it and never promises a sequel. Where the source only names something (a semaphore, a DAC, an RTOS-style thread), the video names it in one line and moves on.
- **It is honest about dates and products.** The source was written in 2023–2024. The diagramming alternatives it names (the C4 model, the 4+1 view model) and its drawing tool are mentioned only as the source mentions them, or not at all (Appendix D). No processor, flash chip or vendor is named on screen; the schematic's part numbers stay off screen (Appendix A.12).
- **Nothing is compiled or run,** as for the other videos on this source. Every code snippet was checked by reading, and the source's slips are corrected on screen (Appendix A).
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S4.3, S7.4 and S10.3), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: what a diagram reveals, who owns a resource, what an interface hides, what a sandbox replaces. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below: the pencil pad's sketch-to-clean settle (`roughen-edges`), the box morph between diagrams, the owner flag and the countdown ring.
  - Nothing repeats the devices of the video on the chapter before either, except the countdown ring and the plain `spring`/`evolvePath` motion.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - The heavier tools appear once each:
    - CSS 3D card flip (S0-1);
    - onion skinning (S0-2);
    - `noise-displacement` (S1-1);
    - `long-shadows` (S1-2);
    - `shrinkwrap` crumple (S1-3);
    - `rings` (S2-1);
    - `magnify` (S2-2);
    - `emboss` (S3-1);
    - `halftone` (S3-2);
    - `linear-progressive-blur` (S3-3);
    - spring-gravity drop (S3-4);
    - CSS 3D cube (S3-5);
    - `evolve` (S4-1);
    - `thermal-vision` (S4-2);
    - `pixel-dissolve` (S4-3);
    - `fisheye` (S4-4);
    - `bevel-alpha` (S5-1);
    - gooey metaball split, an SVG filter (S5-2);
    - `outline` (S5-3);
    - `film-burn` (S6-1);
    - CSS 3D hinged lid (S6-2);
    - `corner-pin` (S6-3);
    - `lightning` (S6-4);
    - the yo-yo and the card deal (S7-1);
    - `barrel-distortion` slot reel (S7-2);
    - `checkerboard` (S7-3);
    - nesting dolls (S7-4);
    - `white-noise` (S8-1);
    - `waves` (S8-2);
    - kinetic typography and the mixing desk (S8-3);
    - odometer with `zoom-blur` (S8-4);
    - `starburst` (S9-1);
    - frosted glass, `backdrop-filter` (S9-2);
    - `mirror` (S9-3);
    - `speckle` stamp (S9-4);
    - `contour-lines` (S10-1);
    - `snow-fall` as sand (S10-2);
    - Droste zoom (S10-3);
    - `linear-gradient-tint` blueprint (S10-4);
    - `skew` card spread (S11-1);
    - `shatter` (S11-2).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`). Each GPU effect is imported from `@remotion/effects/<name>`; check its `.d.ts` for parameters before building (several, such as `shatter`, `lightning`, `corner-pin`, `mirror` and `fisheye`, take parameters not yet checked).
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.21 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~24 min of beats (12 sections, 41 beats), about 22–24 min once narrated at the pace of the recent videos. The cuts in Appendix D save about 3 minutes. |
| **Assumed audience** | A programmer who can read a little C and has written ordinary software, now facing an embedded project: a blank whiteboard for a new device, or someone else's pile of firmware with no documentation and a close deadline. Knowing what a class or a module is helps; knowing what SPI is does not matter. |
| **Thesis** | Before writing the software for a device, draw it, four times, in pencil. A context diagram shows how the device fits into the world. A block diagram shows the hardware and the software boxes that will drive it. An organigram shows who tells whom what to do, and so where two bosses fight over one resource. A layering diagram shows, by size and touch, which boxes are complex, which are shared and which belong together. Then ask what will change, and draw the interfaces so the changes stay inside one box: drivers that all look the same (open, close, read, write, ioctl) and so act as adapters for whatever hardware is underneath; modules with an init function and as little state as possible, hidden behind `static`; and a model-view-controller split that lets the algorithm run in a sandbox on a computer, fed from files. Sketches are cheap; a system's worth of code is not. |
| **One-line answer** | Draw the system from four sides before you code it, then put an interface wherever something is likely to change, and keep the algorithm in a box you can test on your own computer. |

**Terminology (say each once, when it first appears):**
- **Architecture:** the boxes a system is made of and how they connect. **Composition:** designing it from a blank page. **Decomposition:** taking an existing system apart to understand it.
- **Context diagram:** the device as one box among its users and the other systems it talks to.
- **Block diagram:** the processor in the middle, the chips around it, and boxes inside the processor for the software that drives each one. **Schematic:** the electrical drawing of the board, pin by pin.
- **Organigram:** an organization chart of the software: who tells whom what to do.
- **Layering diagram:** boxes stacked on what they use, each box sized by how complex it is.
- **Flash memory:** cheap memory that keeps its contents with the power off. **SPI** (said "spy"): a serial bus, one of the common ways a processor talks to a flash chip.
- **Shared resource:** something two or more modules use. **Contention:** two of them wanting it at the same time.
- **Encapsulation:** connecting modules only through interfaces, so each knows little about the others. **Information hiding (data hiding):** keeping a module's data where no other module can touch it.
- **Hardware abstraction layer (HAL):** an interface over a group of hardware pieces that are always used together.
- **Semaphore:** here, a simple flag saying who currently owns a resource.
- **Driver:** the module that talks to one piece of hardware. **Top-down / bottom-up design:** starting from what you want / from what you have. **Yo-yo design:** going back and forth between them.
- **POSIX:** the standard interface of Unix-like systems. **File descriptor:** the number Unix hands back when a device or file is opened. **ioctl** (said "eye-octal" or "eye-oh-control"): input/output control, the catch-all call for everything open, close, read and write do not cover.
- **Adapter (wrapper):** a design pattern that turns an awkward interface into one that is easier to use.
- **EEPROM** (said "double-E prom"): another kind of memory that keeps its contents. **I²C** (said "I-squared-C"): another serial bus.
- **Init function:** the function that sets a module up before use.
- **State:** what a module remembers between calls. **`static`:** a C keyword that, outside a function, hides a name from other files, and inside a function keeps a variable's value between calls.
- **Singleton:** a design pattern for a class that must have exactly one instance.
- **Model-view-controller (MVC):** a split of an application into the model (data and logic), the view (input and output) and the controller (the glue between them). **Sandbox:** a version of the system that runs the real model on a computer, with files standing in for the hardware.
- **Regression test:** rerunning the same inputs after a change to check that nothing else broke.
- **DAC** (said "dack"): a digital-to-analog converter, the part that turns numbers into sound.

### Notation on screen
- **Code is short and always read aloud.** At most about six lines at once. The snippets, in order: the driver call samples (S7.2), the logging prototypes (S8.3), the version struct call (S8.4), the public and private variables, the private structure and `LogInit` (S9.2), the singleton (S9.3), the back door and its guard (S9.4), and the sandbox's input script and output log (S10.2). Each is corrected where the source has a slip (Appendix A).
- **One example device throughout.** Its boxes keep the same names and colours in all four diagrams (Appendix A.6).
- **Acronyms are spoken in full first:** "Serial Peripheral Interface, usually said spy", "hardware abstraction layer", "model-view-controller" (Appendix B).
- **No numbers the source does not give.** No memory sizes, bus speeds or prices. The only numbers are the source's own: the version fields' sizes (1, 1 and 2 bytes) and the times in the sandbox script.
- **Never more than ~4 lines of prose** on screen besides a diagram. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for code and function names.
- **Colours for the whole video,** the same as on the chapter before:
  - **Slate with copper pins:** hardware: the processor, the flash chip, the LCD, the backlight.
  - **Teal:** communication and interfaces: SPI, the parallel interface, PWM out, every driver's interface edge.
  - **Blue:** software modules: rendering, images, text and fonts, logging.
  - **Lilac:** state and data: private variables, data crossing a boundary, the serial number.
  - **Gold:** time: log timestamps, the sandbox's script times.
  - **Green / rose:** fine / a conflict, a bug, a red flag.
- **The four diagrams are redrawn, not copied,** with their boxes and connections kept, and made consistent with each other where the source's figures differ (Appendix A.6–A.8).
- **Sketch, then clean.** Each diagram appears first as a rough pencil sketch on a pad (`roughen-edges` at full strength, strokes drawn with `evolvePath`), then settles into clean boxes as the roughness eases to zero, to carry "keep your sketches messy" without making the video look messy (Appendix D).
- **People are flat icons** (stick figures in the context diagram), with no faces or names.

### Recurring elements
1. **The example device's boxes.** One set of about fifteen boxes: the processor, *Flash* (with *Version*, *Image data*, *Font data*), *SPI*, *Flash driver*, *Images*, *Text and fonts*, *Generated graphics*, *Rendering*, *Screen buffer*, *LCD*, *Parallel interface*, *Backlight*, *PWM out*, *Display*, *Sensor*, *Logging*, *Main*. The same boxes are laid out as a block diagram (S3), an organigram (S4), a layering diagram (S5) and an interface stack (S7.4). The point carried: four views of one system, not four systems. Between diagrams the boxes keep their identity and glide to their new places (a layout morph, FLIP-style), so the eye can follow *Flash* from one view to the next.
2. **The shared flash.** The *Flash* box with a small owner flag. The flag first rises on the shared *SPI* box in S3.3, then lives on *Flash*: rose under contention in S4.2, twitching with two bosses in S4.3, raised as *owner* to fix it, green again once a serial-number-only driver leaves the display the flash in S5.3, and planted as the *semaphore* in S6.3.
3. **The pencil pad.** A sketch pad in the corner where each diagram is first drawn roughly. It opens the video (S0.1), returns for each of the four diagrams, and closes it (S11.1).
4. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only.

### Running examples (all from the source)
- **The toy and the seismic network.** Two context diagrams, one simple and one with a server, other devices, a local scientist and an emergency service (S2).
- **The example device.** It has a display whose images and fonts are stored in an external flash chip over SPI, an LCD on a parallel interface, a backlight driven by PWM, a sensor and a logging system. What it does is never said; the source keeps it that way (S3–S7).
- **The serial number.** A new requirement that lands on the flash and gives it a second boss (S4.3, pause 1).
- **The logging module.** Its requirements, its one-line interface, its state and how to hide it (S8–S9).
- **The MP3 player.** The model-view-controller example and its sandbox, with a script of button presses as input and a log as output (S10).

### Pause beats (4 s countdown ring each)
1. **S4.3, A serial number.** Every unit now needs a serial number, programmed at the factory and reported on request. You could add a small memory chip, or store it in the flash you already have. What does each choice cost? *(A new chip adds cost, board complexity and software complexity. The existing flash has room, so only the software gets more complex. But now the flash has two bosses: rendering, and logging printing the serial number. If logging can ask while the display is reading images, from another thread or an interrupt, the two can collide and corrupt each other. A flag that says who owns the flash fixes it, here.)*
2. **S7.4, A different memory.** The SPI flash is replaced by an EEPROM on an I²C bus: a different kind of memory on a different bus. With adapters stacked display → flash → SPI, which modules have to change? *(Only the bottom of the stack: the SPI driver becomes an I²C driver, and the flash driver becomes an EEPROM driver. If each level's interface stays the same, the display code may not change at all, or only swap its flash calls for EEPROM ones.)*
3. **S10.3, A smaller sandbox.** You only want to test the code that reads a song file from memory and sends it to the DAC. In that small system, what is the model, what is the view and what is the controller? *(The view is the inputs and outputs: the file name in, and the bitstream sent to the DAC out, even though no person is involved. The model is the logic and data that convert the file. The controller is the file handler, because that is the part that changes between the computer and the device.)*

---

## S0. Cold open (~0.9 min) *[p. 19, "Getting Started"; p. 20]*

**S0.1: A blank page, or a pile of code**
- There are two ways to meet an embedded system. One is a blank page: an idea, a goal and nothing built yet. The other is somebody else's product: a close deadline, a lot of code, very little documentation and no time to write more.
- Designing from the blank page is composition. Taking the existing thing apart to see how it works is decomposition. Either way, the first thing to do is the same: draw it.

*Animation, slide S0-1 · A blank page, or a pile of code*
- The whole frame is one card, turned in CSS 3D, the video's only card flip. Its front is a blank sheet of paper with a pencil lying on it, the pencil's shadow just touching the page; a small label reads *composition*.
- On *somebody else's product*, the card flips over on a slow `spring`. The back is a leaning stack of printouts with file names on their spines, a sticky note *docs: TODO*, and a calendar page with a date circled in rose. The label reads *decomposition*.
- On *Either way, the first thing to do is the same*, the card halves and the two faces slide apart to sit side by side. The pencil rolls from the blank page across onto the pile.
- The pencil stands up and draws one box on each side, in the same rough stroke. That first rough box is the pencil pad's opening (recurring element 3).

**S0.2: An OK design, improved**
- Even a small device has so many details that it is hard to see which parts are simple and which hide dependencies. A good design starts as an OK design that is improved, ideally before any of it is built.
- A drawing of the whole system shows where the pieces are, how they depend on each other and where a new feature would go. For someone joining late, it shows how their piece fits, so they can write it well and still meet the deadline.
- Title card: *Sketches Are Cheap*.

*Animation, slide S0-2 · An OK design, improved*
- An *OK design* is sketched: five boxes and seven lines, three of the lines crossing, tagged *v1*.
- It is redrawn twice as onion skin, the video's only onion skin. Each new version is drawn over the last, and the earlier ones stay behind as fading ghosts, offset a few pixels. In *v2* one crossing is gone; in *v3* the boxes have moved so that no lines cross and one box has split in two. A gold tick sits on the *v3* tag: *improved before building*.
- On *how a new feature would go*, a dashed box slides into a gap the *v3* layout left open, as if the space had been waiting for it.
- Title card: *Sketches Are Cheap*, lettered by a pencil stroke (`evolvePath` along the outline of the letters). A small paper price tag swings on the word *Cheap* and settles.

---

## S1. Start from the hardware, in pencil (~1.6 min) *[p. 19; p. 20, top]*

**S1.1: Software rests on hardware**
- An embedded system depends on its hardware. Unstable hardware makes the software look buggy and unreliable, so the first job is to be able to tell a change in the hardware from a bug in the software.
- It is often better to go the other way, from what the product must do to the hardware it needs. This video starts from the bottom, the code that talks to the hardware, because everything above depends on that hardware being stable and reachable.
- Meanwhile the product is still being argued over, and the hardware designers are drawing their own version. Soon there is a draft software architecture and a draft schematic, and on a first few projects both are usually based on an earlier design.

*Animation, slide S1-1 · Software rests on hardware*
- A slate hardware slab with copper edges, with a stack of blue software blocks on top of it.
- On *unstable hardware*, the slab alone wobbles under `noise-displacement`, the video's only one, its surface rippling as if poorly seated. The blue tower shakes in sympathy, and rose bug marks pop up on the *software* blocks. A blame arrow swings to the software, hesitates, then swings down to the slab: *tell a hardware change from a software bug*.
- The displacement eases off and the slab settles. Two arrows appear at the side: *top-down* from a *what the product must do* card, and *bottom-up* from the slab. A small sign reads *this video: from the bottom*.
- On *the hardware designers are drawing their own version*, two drafts slide in from opposite edges and meet in the middle, a teal-outlined *draft schematic* and a blue *draft software architecture*. A faint older board shows through under both, tagged *based on an earlier design*.

**S1.2: Archetypal hardware**
- Starting from the bottom does not mean choosing parts yet. Assume that some processor exists that does everything needed, and some memory chip, and some screen. Work out the system, the software and the hardware architecture with those ideal parts, and leave the specifics for later.
- The boxes in the drawings stand for the ideal of each thing, not a particular chip.

*Animation, slide S1-2 · Archetypal hardware*
- Three ideal shapes stand on a plain floor, each a perfect rounded box with no pins or markings: *some processor*, *some memory*, *some screen*.
- A low light comes up from one side. Each shape throws a long shadow across the floor with `long-shadows`, the video's only use of it.
- As the light angle shifts slightly (`interpolate`), the far end of each shadow changes outline: the processor's shadow shows one chip outline, then another with more pins, then a third. Every particular chip is only one of the shadows the ideal could cast. Labels on the shadows read *the specific part: later*.
- On *the ideal of each thing*, the light goes flat and the shadows shrink back under the boxes. The three boxes slide into the pencil pad, where they will be drawn from now on.

**S1.3: Sketches, not documents**
- These drawings are not documentation. They are ways of thinking about the system from different sides: how it can be built, how it should be built, how it is built.
- Keep them messy enough that redrawing them all from scratch is no great loss. Pencil and paper keep the attention on the information, not on the drawing tool.
- Two scales help: one drawing of the piece you are working on, and one of the whole product, to see where your piece fits. When a drawing gets too complex, bundle some boxes into one and draw that one again on its own page.
- Four kinds of drawing, each showing something the others hide: the context diagram, the block diagram, the organigram and the layering diagram.

*Animation, slide S1-3 · Sketches, not documents*
- The pencil pad fills the frame. A rough diagram is drawn in seconds, wobbly lines and all (`roughen-edges` at full strength, recurring element 3).
- On *no great loss*, the page is torn off and crumpled with `shrinkwrap`, the video's only one, wrinkles spreading across the drawing as it shrinks to a ball. The ball arcs into a bin in the corner. A fresh page, and the same diagram is redrawn faster, the pencil barely pausing.
- On *two scales*, two pages sit side by side: *your piece* (three boxes, close up) and *the whole product* (twelve small boxes), with a rose locator square on the big page marking where the small page sits.
- On *bundle some boxes into one*, four of the twelve boxes slide together and merge into one fat box; that box lifts off and opens on a page of its own, showing the four inside.
- Four empty frames slide in across the bottom, one at a time, each with its name: *context*, *block*, *organigram*, *layering*.

---

## S2. The context diagram (~1.1 min) *[pp. 20–21, Figure 2-1]*

**S2.1: The device among its users**
- The first drawing is the device in the world. For a child's toy it is easy: a couple of stick figures and some buttons on the toy.
- For a device feeding a network of seismic sensors, it is bigger: the device talks to a server, the server talks to other people's devices, a local scientist reads the device directly, and the server sends early warnings to an emergency service. The drawing now reaches far beyond the one piece being built.

*Animation, slide S2-1 · The device among its users*
- The *context* frame opens on the pad. A pencil draws two stick figures, a small toy with *activity buttons* and its speech bubble: *Hello, my name is Toy. I mean you no harm!* The sketch settles from rough to clean (`roughen-edges` easing to zero), as every diagram will.
- The toy's page slides to a corner, and the second context diagram is drawn: *My device*, *Server*, and a stack of *someone else's devices*. A plain figure, *local scientist*, stands under the device and another, *emergency service*, under the server.
- On *a network of seismic sensors*, the ground under *My device* shudders. Concentric `rings` spread out from it, the video's only one, a seismic wave on the page. The device's box flashes as it senses the wave; a pulse runs to the server, which sends an amber arrow labelled *early warning* down to the emergency service, and outward to the other devices.
- The rings fade. Each line keeps its arrowheads exactly as in the source (Appendix A.13).

**S2.2: Inputs, outputs and the goal**
- Do not draw the inside of any box, not even your own. Draw the relationships: the device, its users, servers, other devices.
- Ask: what problem does it solve? What goes in and out of the device? What goes in and out of the users? What goes in and out of the system as a whole? Focus on how it is used and how it meets the world.
- Ideally, this drawing helps define the requirements and guess what will change. More realistically, it reminds you what the device is for once you are deep in the software.

*Animation, slide S2-2 · Inputs, outputs and the goal*
- The seismic diagram stays. Every box gets a matte lid: the insides are not drawn.
- A lens hovers over *My device* with `magnify`, the video's only one, and shows only a plain *?*: the inside is not the point here. The lens drifts off the box and onto the arrows, where the magnified labels sharpen: *in*, *out*, *to the users*, *to the system at large*.
- The four questions arrive as four sticky notes along the bottom, one per phrase: *what problem does it solve?*, *device in/out*, *users in/out*, *system in/out*.
- On *reminds you what the device is for*, a small *you are here* pin drops onto *My device* and stays there, a map pin on the page.

---

## S3. The block diagram (~2.6 min) *[pp. 21–26, Figures 2-2 and 2-3, the codebase tip]*

**S3.1: Chips are objects, wires are objects**
- At the start, design is straightforward, because the system's physical parts are in front of you. Think of them as objects, whatever language the code will be in: each chip attached to the processor is an object, and each way of talking to a chip is another object.
- Draw the processor in the middle, the communication objects inside it and each external chip attached to its communication object.

*Animation, slide S3-1 · Chips are objects, wires are objects*
- A board seen from above, its chips and traces raised in relief with `emboss`, the video's only one: a physical thing with height.
- One by one the chips lift off the board as flat object cards, and the relief drains out of each as it lifts: *Flash*, *LCD*, *Backlight*. Each card wears a small tag, *object*.
- Then the traces lift too. The four SPI lines peel off the board together and fold into a teal card, *SPI*; the parallel lines become *Parallel interface*. Their tags read *object* as well.
- The embossed board fades out. The cards arrange themselves: the processor box in the middle, the communication cards just inside its edge, each external chip attached to its card from outside. This layout is the start of the block diagram.

**S3.2: From schematic to software boxes**
- The example: a flash memory chip, for storage. Many flash chips talk over SPI, the Serial Peripheral Interface, usually said "spy". The processor cannot run code over SPI, so the flash holds data, not the program (Appendix A.11).
- The schematic shows every pin. The hardware block diagram, ideally drawn by the electrical engineer, shrinks it to two boxes and a line: *Flash*, *SPI*, *Processor*. If nobody provides one, sketch it on the way to the software diagram.
- In the software block diagram, the flash stays a box outside the processor, and a small *SPI* box appears inside it: there will be SPI code to write. Then a *Flash* box inside the processor: there will be flash-specific code too. At this stage the software diagram looks much like the hardware one. It will drift away as software boxes are added.

*Animation, slide S3-2 · From schematic to software boxes*
- A simplified schematic fills the frame, labelled *simplified illustration*: a flash chip's symbol, a processor's edge, four lines between them, pull-ups and pin numbers. It is printed in `halftone` dots, the video's only halftone, like a page from a datasheet.
- On *shrinks it to two boxes and a line*, the dot spacing and size grow (`interpolate`). Pin numbers and labels dissolve into the dots, until only three large blobs remain. The blobs firm up into *Flash*, *SPI* (a line) and *Processor*: the hardware block diagram.
- A small speaker icon by *SPI* plays once with a caption: *said "spy"*.
- On *in the software block diagram*, a small teal *SPI* box slides from the line into the processor's edge. Then a blue *Flash* box appears inside the processor next to it. The outside flash box gains a pale *memory* sublabel. Side by side, the hardware and software diagrams still look alike; a caption: *for now*.

**S3.3: Keep the wire separate from the chip**
- Keep the communication box separate from the chip it reaches. If several chips share one bus, they all connect to the same communication box, and the drawing warns you: this resource is shared. Expect contention, and think about performance.
- Keep the details out. The schematic is far more detailed than this drawing should be; keep its details in mind, or on another sheet, especially where they affect the whole system. The aim is to break the system into pieces small enough to summarize in a box.

*Animation, slide S3-3 · Keep the wire separate from the chip*
- Two more chips arrive outside the processor and attach to the same teal *SPI* box. Their lines converge on it.
- On *this resource is shared*, a small amber flag rises on the *SPI* box (the owner flag, recurring element 2, its first appearance). Small data dots queue up at the box from three directions, bunching like cars at a one-lane bridge.
- On *Keep the details out*, the schematic from the last slide slides back in behind the diagram, every pin and number visible. A `linear-progressive-blur`, the video's only one, sweeps across it from the diagram's edge outward, so the details soften and recede behind the boxes.
- The blurred schematic slides off to the side as a sheet of its own, tagged *another sheet*. The diagram is left with only boxes.

**S3.4: What each chip is for**
- Then add what each chip is used for. If the flash holds images for a screen, a *display assets* box goes inside the processor. So does a box for the screen's communication, and a box that moves the assets from flash to screen.
- The fuller drawing: inside the processor, *SPI*, *Flash driver*, *Images*, *Text*, *Generated graphics*, *Rendering*, *Screen buffer*, *Parallel LCD driver*, *Backlight* and *PWM out*. Outside, the flash, holding *Version*, *Image data* and *Font data*, and an LCD with its backlight.
- Add any other software structure you can think of: buffers, command handlers, state machines, algorithms. Too many boxes is better than too few; they can be merged later. The aim is everything from the hardware up to what the product does.
- The boxes will not fit the first time. Expect to draw it several times.

*Animation, slide S3-4 · What each chip is for*
- The processor box is drawn tall and empty except for *SPI* and *Flash driver*.
- On *a display assets box*, new boxes drop into the processor from above under spring gravity, each bouncing once as it lands, the video's only falling boxes: *Images*, *Text*, *Generated graphics*, *Rendering*, *Screen buffer*, *Parallel LCD driver*, *Backlight*, *PWM out*. Outside, an *LCD* and a *Backlight* settle on the right, and the external *Flash* gains three stripes: *Version*, *Image data*, *Font data*.
- On *Too many boxes is better than too few*, two more drop in, *Buffers* and *State machine*, and the pile overflows the top edge. The processor's border stretches upward on a `spring` to hold them.
- On *several times*, the whole diagram is redrawn twice in quick succession, each draft rearranging the boxes. The third draft is the clean one (Figure 2-3's layout). A small counter in the corner reads *draft 3*.

**S3.5: Inheriting code? Start with the file names**
- For an existing codebase, list its source files. If there are too many, list the folders and libraries. Someone decided these were modules, maybe even objects, so each becomes a box.
- Where the boxes go, and in what order, is a puzzle that takes a while.
- One drawing may feel like enough. The other three often show what this one hides: bottlenecks, misunderstood requirements, or a feature the chosen hardware cannot deliver. The weak spots are often the boxes that change the most between drawings.

*Animation, slide S3-5 · Inheriting code? Start with the file names*
- A plain folder tree unfolds line by line: `spi/`, `flash/`, `render/`, `fonts/`, `images/`, `lcd/`, `log/`, labelled *for example*. Each name lifts off the list and arcs into a blue box on the pad.
- The boxes land in a heap, and on *a puzzle that takes a while* they shuffle twice, trying positions.
- On *The other three often show what this one hides*, the finished block diagram becomes one face of a cube in CSS 3D, the video's only cube. The cube turns a quarter at a time, showing the other three faces as faint previews: an org chart, a layer stack, a context sketch.
- It stops back on the block diagram face. Two boxes that will move the most in the other views, *Flash* and *Rendering*, blink rose: *the weak spots move the most*.

---

## S4. The organigram (~2.3 min) *[pp. 26–29, Figures 2-4 and 2-5, the debugger note]*

**S4.1: An org chart for software**
- The organigram looks like a company's organization chart, and it helps to think of it as one. Upper boxes tell lower boxes what to do. The lower boxes carry out the orders as best they can, answer questions and tell their boss when something goes wrong. The traffic goes both ways.
- `main` is at the top. Under it, the features of the product: *Display*, *Sensor*, *Logging*, most complex first. Then fill in what each one uses: *Display* uses *Rendering*; *Rendering* uses *Text and fonts*, *Images*, *Generated graphics*, *LCD* and *Backlight*; *LCD* uses the *Parallel interface*, *Backlight* uses *PWM out* (Appendix A.7).
- New boxes may appear while drawing this. They probably belong on the block diagram too.

*Animation, slide S4-1 · An org chart for software*
- The boxes leave the block diagram and glide into a tree, each keeping its colour and name (the box morph, recurring element 1). The tree is drawn on the pad and revealed top-down by `evolve`, the video's only one, the edge of the reveal soft as it travels down: *Main*; *Display*, *Sensor*, *Logging*; *Rendering*; *Text and fonts*, *Images*, *Generated graphics*, *LCD*, *Backlight*; *Flash*, *SPI*, *Parallel interface*, *PWM out*.
- *Main* gets a tiny tie.
- On *The traffic goes both ways*, short dashes travel the edges: blue going down, labelled *orders*; teal going up, *answers*; and once, a rose dash going up from *SPI*, *error!*
- On *probably belong on the block diagram too*, a new box, *Screen buffer*, pops into the tree, and a small copy of it hops into a block-diagram thumbnail in the corner.

**S4.2: One flash, two users**
- *Text and fonts* and *Images* both use *Flash*, which uses *SPI*. Ideally each component would serve one function, but cost and speed often force several not-very-compatible jobs onto one part or one bus.
- Sharing is often necessary, but it is a red flag: the code must avoid contention and make sure the resource is free when it is needed.
- Here the danger is small. *Rendering* is the boss of both text and images, so it can make sure only one of them uses the flash at a time.

*Animation, slide S4-2 · One flash, two users*
- The tree stays. *Text and fonts* and *Images* both send a line down to *Flash*.
- On *a red flag*, the view switches to `thermal-vision`, the video's only one. Requests stream along both lines, and the *Flash* box heats from blue to white-hot where they meet; *SPI* under it glows orange. The owner flag on *Flash* turns rose.
- On *Rendering is the boss of both*, *Rendering* holds a single baton. It hands the baton to *Text and fonts*, whose line alone runs; then takes it back and hands it to *Images*. One user at a time, the hot spot cools to amber, then back to normal colours as the thermal view fades out.
- The flag turns green: *one at a time*.

**S4.3: Your turn: a serial number** *(pause 1)*
- Every unit now needs a serial number, programmed at the factory and reported on request. You could add a small memory chip just for it, or store it in the flash that is already there. What does each choice cost? *[countdown ring, 4 s]*
- Reveal: a new chip adds cost, board complexity and software complexity. The flash has room, so only the software gets more complex. *Logging* gets a new box, *Print serial number*, which uses *Flash*.
- Now the flash has two bosses: *Rendering* and *Logging*. If logging can ask for the serial number while the display is reading images, because the two run in different threads or one runs in an interrupt, they can collide and corrupt the data.

*Animation, slide S4-3 · Your turn: a serial number*
- Two options appear as cards with paper price tags. *A new small memory chip*: three tags, *cost*, *board complexity*, *software complexity*. *The flash you already have*: one tag, *software complexity*. Countdown ring (recurring element 4).
- Reveal: the first card's tags drop away one by one as it is set aside. Under *Logging* a new box grows, *Print serial number*, with a line down to *Flash*. *Flash* now has two lines in from two different bosses, and its owner flag twitches.
- On *they can collide*, two requests arrive at the same instant, one from *Logging* and one from *Images*. The image the display was reading breaks into scattered blocks with `pixel-dissolve`, the video's only one, and the serial number's digits scramble: *corruption*.
- A flag is raised on *Flash*, labelled *owner*. The requests take turns, and the image re-forms whole.

**S4.4: Two bosses**
- Each time a piece like this is added, where using A and B means watching out for C, the system gets a little less robust. That kind of awareness is hard to write down, and shared resources cause pain in design, in implementation and in maintenance.
- This one is easily fixed with a flag. But every shared resource deserves a moment's thought about the consequences.
- Back to the org chart: someone with two managers gets conflicting orders and priorities. It is best avoided; sometimes the module has to manage itself a little.
- For an existing codebase, build the organigram by stepping through the code in a debugger: start in `main()`, step into the interesting functions, and do not get lost in the details. It takes a few passes to see where the code goes and how it gets there.

*Animation, slide S4-4 · Two bosses*
- Small sticky notes collect along the *Flash* box, one for each "watch out for C", and a hairline crack grows across the system's outline with each note: *a little less robust*.
- On *someone with two managers*, a plain figure stands between two bosses pointing opposite ways. The figure turns to one, then the other, then holds up a small flag of its own: *manage yourself a little*.
- On *stepping through the code in a debugger*, a cursor starts at `main()` and steps into the tree, leaving a trail of small footprints along the call path. Each time it steps into an interesting function, `fisheye`, the video's only one, bulges that box large while the rest of the tree squeezes to the edges: zoom in on what matters, without losing the whole.
- After three steps the fisheye relaxes; the footprints stay as a route: *a few passes, and you know the way*.

---

## S5. The layering diagram (~1.7 min) *[pp. 29–30, Figure 2-6]*

**S5.1: Boxes sized by complexity**
- The last drawing shows layers, with each box sized by how complex it is likely to be. Start at the bottom of the page with the boxes that reach off the processor, the communication boxes. Make a box bigger if it looks harder to build; if unsure, make them all the same size.
- Then add the boxes that use the bottom layer, on top of it. Every user of a lower box must touch it, and every box must touch everything it uses.
- The result for the example device: *SPI* at the bottom, *Flash* on it, and on the flash, *SN* (the serial number), *Text and fonts* and *Images*. *Parallel interface* and *PWM out* carry *LCD* and *Backlight*. *Rendering* spans the top, touching *Text and fonts*, *Images*, *Generated graphics*, *LCD* and *Backlight*; *Logging* sits on *SN* (Appendix A.8).

*Animation, slide S5-1 · Boxes sized by complexity*
- The tree's boxes glide down to the bottom of the pad and become layers (the box morph again). They are built bottom up like bricks, each given depth by `bevel-alpha`, the video's only one, so the stack reads as a wall.
- The bottom row first: *SPI*, *Parallel interface*, *PWM out*, all the same size. Then *Flash* on *SPI*, wider. Then *SN*, *Text and fonts*, *Images* on *Flash*; *LCD* on *Parallel interface*; *Backlight* on *PWM out*.
- On *every box must touch everything it uses*, each contact edge lights green where a user rests on what it uses. *Logging* lands on *SN*. *Rendering* is lowered across the top, and *Generated graphics* is set under it as a leaf (Appendix A.8). One gap shows rose, then closes as *Rendering* settles.

**S5.2: The sneaky rule**
- Size means complexity, and a box with many users must grow to touch them all. Put together: a shared box gets bigger, because sharing adds complexity, even when the module itself looks simple.
- It is not only bottom layers. *Rendering* started small, since moving data from flash to the LCD is easy. Once it had to control everything beneath it, it had to stretch. On the project this example comes from, rendering ended up a large module, and then two.

*Animation, slide S5-2 · The sneaky rule*
- *Flash* is lit. As each of its three users settles on it, it stretches sideways to keep touching them all, like a rubber band, and a small label grows: *shared → bigger*.
- On *Rendering started small*, a ghost of the original small *Rendering* box sits over *Text and fonts*. It stretches right across *Images*, *Generated graphics*, *LCD* and *Backlight*.
- On *and then two*, *Rendering* pinches in the middle and divides like a cell, with a gooey metaball edge (an SVG blur-and-threshold filter, the video's only one). The two halves round off as separate boxes, still touching everything below.

**S5.3: Reading the layers**
- Boxes that are always used together can become one layer. *LCD* and *Parallel interface* touch only each other below *Rendering*: perhaps one module. The same for *Backlight* and *PWM out*.
- Look sideways too. *Text and fonts* and *Images* have the same box above and the same box below: perhaps one module.
- Several modules reaching for one lower box is a reason to split that box. What about a flash driver just for the serial number, which reads it once at start-up and never again, so the display keeps the flash to itself?
- The point is not the drawing but the options it shows: a good design saves time and money in building and in maintaining.

*Animation, slide S5-3 · Reading the layers*
- On *perhaps one module*, *LCD* and *Parallel interface* get one shared outline drawn around the pair with `outline`, the video's only one. Then the same for *Backlight* and *PWM out*.
- On *Look sideways too*, *Text and fonts* and *Images* get a sideways bracket: the same box above and the same box below them.
- On *a flash driver just for the serial number*, a small box splits off the left end of *Flash*, *SN driver*. At a start-up marker it takes one snapshot (a quick camera-flash white-out on that box) and then greys out, asleep. The rest of *Flash* now belongs to the display alone; its owner flag turns green.
- A bottom strip: *the drawing shows the options*.

---

## S6. Designing for change (~2.4 min) *[pp. 30–32]*

**S6.1: What is going to change?**
- With the drawings done, one question is worth more time than any other: what is going to change? At this stage everything is experimental, so almost anything could. The aim is to make the first architecture, and its code, hold up when it does.
- Some things look safe. The example needs a display; flash seems the best place for the pictures; many flash chips use SPI. But which flash chip is used will probably change. So might the LCD, the images, the fonts, and even the way the images and fonts are stored.
- That is why each box should stand for the ideal of its thing, not one particular part.

*Animation, slide S6-1 · What is going to change?*
- The block diagram returns in clean form. A large rose question fades in over it: *what is going to change?*
- Three boxes get a green *steady* badge: *display*, *flash for pictures*, *SPI*.
- On *which flash chip*, the *Flash* box shows a specific part line (*flash chip: model ????*, labelled *illustration*). The line burns away with `film-burn`, the video's only one, the edges browning and going transparent, leaving the plain box *Flash*. The same happens to the specific lines inside *LCD*, *Images*, *Text and fonts* and the storage format.
- What remains are the boxes with their plain names, each now with a soft halo: *the ideal of each thing*.

**S6.2: Encapsulate modules**
- The drawings lead to interfaces that do not depend on what is inside the boxes they connect. That is encapsulation. Each box will probably get its own interface. Some could be merged into one object; the question is whether to do that now.
- Sometimes yes: if it cuts complexity without giving up much future flexibility. Four things to look for:
  1. In the organigram, a box used by only one other box. If both are unlikely to change, or would change together, consider combining them. If they change independently, leave them apart.
  2. In the layering diagram, boxes always used together. A higher-level interface over them is a hardware abstraction layer.
  3. Boxes with many dependencies. Can they be split and simplified, or the dependencies grouped?
  4. Neighbours whose interface fits in a few sentences. That is a good place for an interface, for reuse by others or just for testing.
- In the example, the LCD's parallel interface is simple in every drawing, and nothing else needs it. So the parallel interface does not need to be exposed at all: it can hide inside the LCD module.
- Without the *Rendering* box, fonts, images, LCD and backlight would all reach for each other, and the layering diagram would be a mess. Encapsulation in the code gives a cleaner drawing, and a cleaner drawing points to better encapsulation.

*Animation, slide S6-2 · Encapsulate modules*
- The four checks build down the left side as a numbered list, each one lighting up its place on a small diagram on the right.
  1. In a mini organigram, a box used by only one other: the pair slide together and merge.
  2. In a mini layer stack, three boxes always used together: a lid swings down over them on a CSS 3D hinge, the video's only hinged lid, labelled *hardware abstraction layer*.
  3. A tangle of lines between four boxes straightens into two neat bundles.
  4. Two neighbours with a speech bubble between them: *three sentences*, a check.
- On *hide inside the LCD module*, the *LCD* box's own lid swings shut over *Parallel interface*. Only *LCD* is left showing.
- On *Without the Rendering box*, *Rendering* lifts out. Lines from *Text and fonts*, *Images*, *LCD* and *Backlight* reach for each other in a tangle; then *Rendering* drops back and the lines snap tidy.

**S6.3: Hand off whole boxes**
- The drawings also show how to divide the work. Which parts could be cut off, described and given to a helper to build?
- The temptation is to hand over the dull parts: tests, documentation, chores. That drives good helpers away and lowers the quality of the product. Hand over a whole box, or a whole subtree.
- Describing the dependencies to an imaginary helper shows how tangled they really are. Or it shows that a simple flag, a semaphore saying who owns the resource, is enough to start.
- With no helpers at all, still go through the exercise: it finds where the dependencies can be cut, and where they cannot, it says where to be careful. And when someone asks how the project could go faster, the answer is ready.

*Animation, slide S6-3 · Hand off whole boxes*
- A small helper figure stands at a desk to the right.
- On *the dull parts*, three cards slide toward the helper, *tests*, *documentation* and a laundry basket icon, and are stamped rose *no* one after another.
- On *Hand over a whole box*, a dashed line marches around the *Display* subtree (marching ants). The subtree lifts out as a card and is laid flat onto the helper's desk in perspective with `corner-pin`, the video's only one.
- On *how tangled they really are*, rubber-band lines stay stretched from the handed-off card back to the rest of the tree. Then a small flag is planted on *Flash*, now labelled *semaphore* (the owner flag), and the bands relax.
- A grey strip at the bottom: *no helpers? do the exercise anyway*.

**S6.4: Defend against the helper's bugs**
- One more use of the imaginary helper: assume their code is a little bit wrong, and protect yours from it. What walls can go between modules?
- Picture the data crossing between boxes. What is the least that has to cross? Would moving a box into the group mean much less crossing? How can the data be stored so that it stays safe and usable for everyone who needs it?
- The less that passes between boxes, or groups of boxes, the smoother the project. The better each person's code is boxed in behind a well-understood interface, the more everyone can test and build their own part.

*Animation, slide S6-4 · Defend against the helper's bugs*
- The handed-off subtree has a slightly wobbly outline: *a little bit wrong*. A teal wall rises at its border with one narrow gate.
- Lilac data chips try to cross from the helper's side. Malformed ones (jagged edges) are zapped at the wall by short arcs of `lightning`, the video's only one, and fall back. Well-formed ones pass through the gate.
- On *What is the least that has to cross?*, a meter on the wall counts the chips crossing per second. One box from the other side slides into the helper's group; the meter drops sharply.
- On *stays safe and usable*, the chips that passed settle into a small lilac store behind the gate, with one labelled door: *read through the interface*.

---

## S7. Drivers that all look alike (~2.4 min) *[pp. 32–37, Figures 2-7 and 2-8]*

**S7.1: Open, close, read, write, ioctl**
- The interfaces can also be found from the bottom up, starting with the drivers, the modules that talk to the hardware. Top-down design starts from what you want; bottom-up starts from what you have. In practice it is usually both, back and forth: yo-yo design.
- Many embedded drivers copy the way Unix talks to devices, the POSIX interface, because it works in many situations and saves reinventing it each time:
  - `open`: get the driver ready for use, much like an init function;
  - `close`: clean up after use;
  - `read`: get data from the device;
  - `write`: send data to the device;
  - `ioctl`, input/output control: everything else. Kernel programmers discourage it for its lack of structure, but it is still very popular.

*Animation, slide S7-1 · Open, close, read, write, ioctl*
- Two labels, *what you want* at the top and *what you have* at the bottom. A yo-yo drops from the top on its string, spins at the bottom and climbs back, twice, on `spring` physics, the video's only yo-yo: *yo-yo design*.
- On *copy the way Unix talks to devices*, five cards are dealt from a deck in a fan: `open`, `close`, `read`, `write`, `ioctl`. Each card turns face up as the voice names it, with its one-line meaning beneath.
- The `ioctl` card lands last and is drawn as a joker, with *everything else* on its face. A small *discouraged by kernel programmers* note stamps onto its corner, then a *still very popular* note stamps over it.

**S7.2: Without an operating system**
- In Unix the driver lives in the kernel, and `open` takes a device's name and returns a file descriptor, which the other four calls then take (Appendix A.1). Without an operating system, that is clumsy. Keep the model and drop the descriptor. The call might look like any of these:
  - `spi.open()`, `spi_open()` or `SpiOpen(WITH_LOCK)`;
  - `spi.ioctl_changeFrequency(THIRTY_MHz)` or `SpiIoctl(kChangeFrequency, THIRTY_MHz)`.
- The benefit: the quirks of each driver are straightened out, the code is less tied to one application and more reusable, and anyone reading it knows what to expect.
- Unix drivers sometimes add two more calls: `select` or `poll`, to wait for the device to change state, and `mmap`, to share memory with the caller.
- If the hardware is a round peg that does not fit this square hole, do not force it. But if it might fit, starting from the standard makes the design a little better and easier to maintain.

*Animation, slide S7-2 · Without an operating system*
- A plain gate labelled *kernel*. `open("/dev/…")` walks up and is handed a numbered ticket, *fd 3*. `read`, `write`, `ioctl` and `close` each show the ticket at the gate before going through (Appendix A.1).
- On *Without an operating system*, the gate fades out. The ticket is no longer needed.
- The sample calls spin up on a slot-machine reel, bent into a drum with `barrel-distortion`, the video's only one. The reel stops on `spi_open()`, spins again to `SpiOpen(WITH_LOCK)`, then to `SpiIoctl(kChangeFrequency, THIRTY_MHz)`. A small caption: *same model, any spelling*.
- On *round peg*, a round peg drops toward a square hole, bounces off, and sets itself aside: *don't force it*. A small footnote card names `select`/`poll` and `mmap`.

**S7.3: Every driver is an adapter**
- The adapter pattern, also called a wrapper, turns an object's interface into one that is easier for its client to use. It is usually written over software: an ugly library, or one that keeps changing.
- Hardware interfaces are often as awkward as any ugly library. So each driver is an adapter. An SPI bus and an I²C bus have different shapes underneath; their drivers can present the same shape on top: open, close, read, write, ioctl.
- With one common interface, even if it is not those five, the hardware can change while the code above stays the same. Ideally the whole platform can change, and only the bottom layer is rewritten.

*Animation, slide S7-3 · Every driver is an adapter*
- Two hardware pieces stand on the left, *SPI* and *I²C*, each with a differently notched right edge (Figure 2-7). Two adapter pieces slide in from the right. Each adapter's left edge locks into its hardware's notches; each adapter's right face is the same flat face listing `open close read write ioctl`.
- A client box on the far right connects to the top adapter's face, then to the bottom one's. The connector does not change shape: *consistent interface*.
- On *the hardware can change*, the top stack's hardware and adapter underside are replaced with a `checkerboard` transition, the video's only one, the squares flipping from the SPI pair to a new pair. The client side of the adapter does not flicker.
- On *only the bottom layer is rewritten*, the label *rewrite* appears under the swapped squares, and *unchanged* over the client.

**S7.4: Your turn: a different memory** *(pause 2)*
- Drivers stack. Opening the display runs its subsystems' set-up, which opens the flash, which opens the SPI driver: three levels of adapters.
- The SPI flash is replaced by an EEPROM on an I²C bus, a different kind of memory on a different bus. Which modules have to change? *[countdown ring, 4 s]*
- Reveal: only the bottom of the stack. The SPI driver becomes an I²C driver and the flash driver an EEPROM driver. With the same interface at each level, the display code may not change at all, or may only swap its flash calls for EEPROM ones.
- The price: layers and adapters add complexity, can use more memory and can add delay. Unless the system is very tight on resources, maintainability, testability and portability are usually worth it.
- One more thing every interface gets, from the display down to SPI: a `test` function, so each module can be checked on its own. The stack in full: *Display* and *Flash* and *SPI* with open, close, read, write, ioctl and test; *Rendering* and *Text and fonts* with init and test, the rest to be decided; *Image* with init, test and get image data.

*Animation, slide S7-4 · Your turn: a different memory*
- The display stack as three nested dolls, the video's only nesting dolls: *Display* on the outside. On *Opening the display*, its top lifts off, revealing *Flash*, whose top lifts off, revealing *SPI*: `open` → `open` → `open`.
- The question: *SPI flash → I²C EEPROM. Which modules change?* Countdown ring.
- Reveal: the two inner dolls slide out and are replaced, *Flash* by *EEPROM* and *SPI* by *I²C*. The outer *Display* doll closes back over the new ones and gets a green check, *unchanged*. A faint ghost of its calls shows *flash → EEPROM* as the only possible edit.
- On *The price*, two small meters by the stack, *memory* and *delay*, each tick up one notch, and a third, *maintainability*, fills.
- On *a `test` function*, a small file tab marked `test` pops out of each doll's side. The dolls then lay out as Figure 2-8's stack, each box listing its calls.

---

## S8. Interfaces, and a logging module (~2.8 min) *[pp. 37–39, "Creating Interfaces" to "Version Your Code"]*

**S8.1: Init, and who calls it**
- Beyond drivers, an interface depends on the system. But almost every module needs an initialization function; drivers use `open` for it.
- To keep modules encapsulated and reusable, a high-level module initializes the modules it depends on. A good init function can be called more than once, by different users, safely. A very good one also resets its subsystem, or its hardware, to a known good state after a partial failure.
- With drawings to work from, the page is no longer blank: go through each box and fill in what it is responsible for. There is no need to maintain all four drawings from here on; keep whichever is most useful, or clearest to the team.

*Animation, slide S8-1 · Init, and who calls it*
- A high-level box calls `init` on two boxes beneath it, which call `init` on theirs: a cascade of small lights going on top-down.
- On *called more than once*, two different callers press the same `init` switch. The light was already on and stays on, with no flicker: *safe to call twice*.
- On *resets its subsystem*, a box goes bad: its face fills with `white-noise` static, the video's only one. `init` is called; the static snaps off and the box comes back clean, *known good state*.
- On *keep whichever is most useful*, the four diagrams fan out across the bottom. Three fold away into the pad, and the most useful one stays.

**S8.2: What logging must do**
- The example: a logging module, robust and reusable. Requirements first, interface second.
- First, a warning: logging can slow a processor down a lot. If the code behaves differently with logging on and off, look at how the timing of the subsystems fits together.
- How logging works depends on the system. At worst, it is an LED on one I/O line, blinking messages in Morse code. Usually it is text sent somewhere. Making a system debuggable is part of making it maintainable: it helps during development, and it is invaluable to whoever adds the next feature.
- There is always more to say than the pipe can carry, and the pipe changes: a spare serial port on the development kit, gone on the custom board, leaving an LED or two; or a debug packet over the network; or a buffer in external RAM, read through the debug interface while the processor is stopped. So:
  1. the interface must work over different underlying implementations;
  2. messages must be subsystem-specific, so you can listen to one area at a time, while still hearing about disasters elsewhere;
  3. each message has a priority level, so you can see every detail of one subsystem without losing the critical messages from the others.

*Animation, slide S8-2 · What logging must do*
- A warning band slides across the top: *logging slows the processor*. A small stopwatch beside a running loop lags when a log line is written.
- On *an LED on one I/O line*, a single LED blinks a short Morse pattern, with its dots and dashes written out under it.
- On *more to say than the pipe can carry*, a wide flow of messages pours toward a narrow pipe, drawn as moving stripes with `waves`, the video's only one, bunching where the pipe narrows.
- The pipe changes shape as the voice names each one: *spare serial port* → *an LED or two* → *debug packet over the network* → *RAM buffer, read while stopped*. Each time, the stripes squeeze through the new opening.
- The three requirements arrive as three fittings on the pipe: a swappable end (*any implementation*), a row of subsystem taps (*one area at a time*), and a priority valve (*levels*).

**S8.3: The interface in one line**
- Requirements take a lot of words. The interface fits in one line of C:
  `void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);`
  It is not fixed, but it is a useful shorthand for everyone else.
- The levels run from debugging, through information, warning and error, to critical, plus "none" to turn a subsystem off (Appendix A.4). The subsystems depend on the device: communications, display, system, sensor, firmware update.
- It takes a plain string, not `printf`'s variable arguments. `printf` is one of the first things cut when code space and memory run out, so the interface asks for the bare minimum: a string, and one number at a time:
  `void LogWithNum(enum eLogSubSystem sys, enum eLogLevel level, char *msg, int number);`
- Per-subsystem levels can even be changed remotely, if the system allows it: start with everything verbose, and raise each subsystem to errors only once it is cleared.
  `void LogSetOutputLevel(enum eLogSubSystem sys, enum eLogLevel level);`
- Because logging changes the timing, a global switch proves that it is not interfering:
  `void LogGlobalOn();` and `void LogGlobalOff();`
- Every call goes through this interface; nobody else touches the pipe underneath. Ideally no other module shares that pipe; the drawings will say if one does. The log's init function initializes whatever it needs, a serial port driver or some I/O lines.

*Animation, slide S8-3 · The interface in one line*
- The three requirements, as a block of words, compress sideways like an accordion. Their key words fly into the slots of one line of code: *subsystem* → `sys`, *priority* → `level`, *message* → `msg`. Kinetic typography, the video's only one: `void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);`
- On *a plain string*, a `printf` box with a fat code-size bar sits beside it. The bar is snipped short with scissors when a memory gauge runs low. `LogWithNum` slides in under `Log`.
- On *changed remotely*, a mixing desk, the video's only one: one fader per subsystem (*comms*, *display*, *system*, *sensor*, *firmware update*), and the levels ladder on its side (*debug, info, warning, error, critical, none*). All faders start at *debug*. As each subsystem is cleared, its fader slides up to *error*. `LogSetOutputLevel` labels the desk.
- On *a global switch*, a big breaker switch beside the desk, `LogGlobalOn` / `LogGlobalOff`, flips off and on once.

**S8.4: Version your code**
- Sooner or later someone needs to know exactly which code is running. On a desktop, that is the About box. On a device, the version should go out over the main communication path: printed at boot, or else available on request, or else compiled into its own object file at a fixed address where it can be read.
- A three-part version, major, minor, build, with one byte for major, one for minor and two for the build number (Appendix A.3). If the build number does not count up automatically, bump it often: numbers are cheap. The log can print it properly:
  `void LogVersion(struct sFirmwareVersion *v);`
- Everything built or updated separately should carry a version that is part of the protocol. If an EEPROM is programmed at the factory, the code checks its version before using it. There may be no room for backward compatibility, but every moving part must be compatible with the others.
- The test of a good interface: other subsystems do not depend on how logging is done; they just call the interface. If that is true of every module, the interfaces are designed.

*Animation, slide S8-4 · Version your code*
- On a desktop, a small *About* box with a version line. On a device, the same version line scrolls out of a serial log at boot. Then *on request* (a query arrow out, an answer back), and finally a pin on a memory map at a fixed address.
- On *major, minor, build*, an odometer of three drums, sized by their bytes (1, 1, 2). The build drum spins up as builds happen and blurs with `zoom-blur`, the video's only one: *numbers are cheap*. It stops on a value labelled *for example*.
- On *If an EEPROM is programmed at the factory*, a version badge on an EEPROM and one in the code meet. They match and click together green; a mismatched pair (labelled *for example*) refuses to click.
- The bottom line: *others just call the interface* stamps under the logging box.

---

## S9. Hiding the state (~2.5 min) *[pp. 39–43, "State of logging" to "Sharing private globals"]*

**S9.1: As little state as possible**
- Some interfaces come easily, and the urge is to start building right away. Hold back, and keep every module at the same level. A module gold-plated before its neighbour's interface is defined may not fit with it.
- Then look at the state each module keeps. The less, the better, so that a function does the same thing every time it is called. But you usually cannot remove it all.
- Logging's state is small: one on/off flag for the global switch, and one level per subsystem.
- One option is no hidden state at all: put the variables in a structure and pass it to every function that might log, and to every function that calls one of those. For logging, that is too much. But it is exactly what an open file is: the handle carries the read and write positions, a buffer and where the file sits on the drive.

*Animation, slide S9-1 · As little state as possible*
- Two neighbour modules side by side. On *gold-plated*, one is polished to gold, rays of `starburst` turning slowly behind it, the video's only one. The other is still a pencil sketch. They try to join, and the gold one's shape does not fit its neighbour's edge: a rose gap.
- On *the state each module keeps*, the logging box shows a small lilac pocket holding two things: an on/off flag, and a row of level markers, one per subsystem.
- On *pass it to every function that might log*, a lilac structure is handed from function to function along a growing call chain, each hand passing it on, until the chain runs off the screen: *too much, for logging*.
- On *exactly what an open file is*, a file icon opens to show what it carries: *read position*, *write position*, *buffer*, *where it is on the drive*.

**S9.2: Objects in C**
- C has no classes, but it can still hide data. A variable declared at the top of a file, outside any function, is public: any file can reach it with `extern`. Spaghetti code is built on these.
  `tBoolean gLogOnPublic;`
- Add `static`, and no other file can see it: a private variable.
  `static tBoolean gLogOnPrivate;`
- `static` means two different things. Outside a function: hide this from other files. Inside a function: keep this variable's value between calls, a global that only that function can see.
- Loose variables are hard to track, so gather a module's private variables into one structure, and keep one private copy of it (corrected from the source; Appendix A.5):
  ```c
  struct sLogStruct {
    tBoolean logOn;
    enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];
  };
  static struct sLogStruct gLogData;
  ```
- To be more like an object, the structure is not kept in the module at all: `LogInit` allocates it with `malloc`, sets logging off and every subsystem to "no logging", and hands it back to the caller, who passes it around. A function to free it joins the interface.

*Animation, slide S9-2 · Objects in C*
- `tBoolean gLogOnPublic;` sits on a notice board. Strands of spaghetti grow to it from every file icon around: *public*.
- On *Add `static`*, the variable moves behind a pane of frosted glass (CSS `backdrop-filter` blur, the video's only frosted glass). The strands from the other files hit the glass and fall away. One file, its own, still sees it clearly: *private*.
- On *two different things*, a label splits in two: *outside a function: hide from other files* (a padlock) and *inside a function: keep the value between calls* (a knot in a string).
- On *gather a module's private variables*, loose lilac marbles roll into one tray, labelled `struct sLogStruct`, which slides behind the glass as `gLogData` (Appendix A.5).
- On *`LogInit` allocates it*, the tray is lifted out by `malloc`, its flag set off and its levels set to *no logging*, and handed to a caller's hand.

**S9.3: The singleton**
- Another way to give the whole system the same log: the singleton, a pattern for a class that must have exactly one instance. Anyone can use it, but every use goes through that one instance, and there is no public constructor.
- In C++ (cleaned up from the source; Appendix A.9):
  ```cpp
  class Singleton {
  public:
    static Singleton* GetInstance() {
      if (instance_ == nullptr) { instance_ = new Singleton; }
      return instance_;
    }
  protected:
    Singleton() {}  // no one can create this except itself
  private:
    static Singleton* instance_;  // the one single instance
  };
  Singleton* Singleton::instance_ = nullptr;
  ```
- For logging, it gives the whole system access with a single instance. Any single resource many parts need, a serial port for instance, can use one to avoid conflicts. In an object-oriented language it also allows lazy allocation: a module never used never takes up memory.

*Animation, slide S9-3 · The singleton*
- On *exactly one instance*, the singleton object stands in the middle, inside a hall of mirrors made with `mirror`, the video's only one. It seems to be many copies, receding.
- Callers arrive from all sides. Those who try `new Singleton` bump into a closed door, *no public constructor*. Those who call `GetInstance()` are all handed a line to the same object. The mirrors fold away one by one, and a small counter settles: *instances: 1*.
- The code card (Appendix A.9) slides in beside it, its three parts lighting in turn as the voice reaches them: *the check*, *the hidden constructor*, *the one pointer*.
- On *lazy allocation*, rewind to the start: before the first call, the object is only a dashed outline. It fills in at the first call.

**S9.4: A back door, guarded**
- Even in C the idea applies: keep the module's variables private, and the whole system more robust.
- But sometimes something outside needs a way in: a test, or a part of the system that must reuse the module's RAM for something else. In C++ that is a friend class. In C, instead of dropping `static`, cheat a little and hand out a pointer to the private data:
  ```c
  static struct sLogStruct gLogData;
  struct sLogStruct* LogInternalState() {
  #if PRODUCTION
  #error "Internal state of logging protected!"
  #else
    return &gLogData;
  #endif
  }
  ```
- It breaks encapsulation, so use it sparingly, and guard it so a production build refuses to compile it.
- Whatever state a module keeps, the design needs a way to check that it is right.

*Animation, slide S9-4 · A back door, guarded*
- The logging module as a small building: a front door, *the interface*, and its variables in a back room.
- On *a test, or a part of the system that must reuse the module's RAM*, two figures walk round the back. A small back door opens for them, its handle shaped like a pointer arrow: `LogInternalState()`.
- On *guard it*, a rubber stamp comes down on the back door, `#error`, its ink patchy with `speckle`, the video's only one. The door is sealed: *PRODUCTION*. A build switch next to the building flips *development* / *production*, and the seal appears and disappears with it.
- On *a way to check that it is right*, a small checklist tab pins itself to the building.

---

## S10. A sandbox for the algorithm (~2.6 min) *[pp. 43–48, Figures 2-9 and 2-10]*

**S10.1: Model, view, controller**
- That covers the low and middle boxes. The algorithm boxes are left, and a good architecture keeps the algorithm as separate as possible. A common pattern for it: model-view-controller.
- The **model** holds the data, the state and the logic: for a weather station, the temperature monitoring and the forecasting; for an MP3 player, the music database and the codec that plays it. The **view** is what the user sees and does: a picture of a sun, or a table of statistics, both views of the same data. On a device the "user" may be sensors in and a screen out, or, with no screen at all, a network. The **controller** sits between them, so each can change without the other: it turns a button press into an event for the model.
- Almost everyone agrees there are three parts, and that may be all they agree on. The arrows vary: the model may get data only from the controller, the controller may be a pure translator, or the controller may vanish into a model-view pair. "MVC" is like "sanguine", which can mean bloodthirsty or cheerfully hopeful: you need context, but either way it is about a mood.

*Animation, slide S10-1 · Model, view, controller*
- Three boxes in a triangle, *Model*, *View*, *Controller*, with Figure 2-9's six arrows drawn one by one (Appendix A.14).
- On *for a weather station*, the model's box fills with a forecast map drawn in isobars with `contour-lines`, the video's only one. Two views of the same data flip in turn on the *View* box: a sun icon, then a small table of statistics.
- On *turns a button press into an event*, a button press arrives at the *Controller* as a wavy line, and leaves as a neat *play* event for the model.
- On *may be all they agree on*, the four variant mini-diagrams deal out along the bottom. On *sanguine*, a small dictionary card shows two senses side by side, *bloodthirsty* and *cheerfully hopeful*, each with a face.

**S10.2: The sandbox**
- The same split gives a way to build and check algorithms off the device: a sandbox, or virtual box. The more complex the algorithm, the more it is needed.
- If every input to the algorithm's box comes through one interface, a file on a computer can stand in for the device. If its output can go to a file too, the algorithm runs on a computer, where the debugger is far better, on the same data again and again until the odd behaviour is found and fixed. It also makes regression tests: rerun the data after a change and compare.
- In the sandbox, the files and the code that reads them are the view. The algorithm is the model, and it must not change. The controller is what gets swapped between computer and device, so the view and the controller need strict interfaces.
- For the MP3 player: a *UI view* reads a file of button presses and writes a virtual display file; a *DAC view* writes everything that would be sent to the DAC to another file. The *Controller* sends actions to the model and keeps a virtual system time. The *Model*, a player class with `SetAudioID` and `Play`, is kept exactly as it is; everything else is sandbox-only.
- The input file reads like a movie script: a time, then an action, then its arguments. Power on clean at 0 seconds; press Play at 1 second, which does nothing, since no song is loaded; search for a song title at 2; press Play again at 2.5, and the song plays. The output is a log in whatever format helps: at each time, a subsystem and a message. If the player plays the wrong song, add the song's ID to every line.

*Animation, slide S10-2 · The sandbox*
- A shallow tray is drawn. Sand pours into it from above, falling grains made with `snow-fall` in sand colour, the video's only one, then settles flat: *sandbox*.
- The *Model* box (`SetAudioID`, `Play`) is set down in the tray, exactly as it was. Around it, the device-side parts are replaced by files: a sheet *button presses* feeding the *UI view*, a sheet *virtual display* coming out, and the *DAC view* writing a sheet *bitstream sent to DAC*. A dashed line runs between *keep* and *replace* (Figure 2-10).
- On *reads like a movie script*, the script (Appendix A.15) is shown with a gold playhead running down its times. At 0:00 *PowerOnClean*; at 1:00 *PlayPressed*, and the controller flashes *no song loaded*; at 2:00 *Search*; at 2:50 *PlayPressed*, and a small speaker icon plays. The output log fills line by line in sync.
- On *add the song's ID to every line*, every log line grows the same *ID* column.

**S10.3: Your turn: a smaller sandbox** *(pause 3)*
- The split works at any size. You only want to test the code that reads a song file from memory and sends it to the DAC. In that small system, what is the model, what is the view and what is the controller? *[countdown ring, 4 s]*
- Reveal: the view is the inputs and outputs, the file name in and the bitstream to the DAC out, even with no person involved. The model is the logic and data that convert the file. The controller is the file handler, because that is what changes between the computer and the device.

*Animation, slide S10-3 · Your turn: a smaller sandbox*
- On *The split works at any size*, the camera zooms into one corner of the MVC diagram, the path from the model to the DAC, and finds the same three-box triangle inside it, small. A recursive zoom (the Droste effect, nested scaling), the video's only one: the triangle contains a triangle.
- The small triangle's boxes are blank, with three labels waiting: *model?*, *view?*, *controller?*. Countdown ring.
- Reveal: *View* fills with *file name in · bitstream to the DAC out*, and a note *no person involved*. *Model* fills with *the logic and data that convert the file*. *Controller* fills with *the file handler*, with a two-way swap icon: *changes between computer and device*.

**S10.4: Worth planning, maybe not building yet**
- Go back to the drawings: how many inputs does the algorithm have? More than one may call for a special interface object, or one file per input. Could the sandbox sit lower than the product's algorithms? A bigger model means more of the code tested under control.
- A sandbox can be expensive. Its variables may be different sizes, and its compiler may behave differently from the device's. So hold off building it unless the algorithms are complex or the hardware is a long way off.
- But knowing where the sandbox would go, and keeping that path open in the design, leaves room for when things go wrong.

*Animation, slide S10-4 · Worth planning, maybe not building yet*
- The algorithm's box from the layering diagram. Its input ports light one by one; with more than one, a small interface box appears in front of them, or one file per input.
- On *Could the sandbox sit lower*, the sandbox tray's edge lowers down the layer stack to take in two more layers: *a bigger model*.
- On *Its variables may be different sizes*, two rulers labelled `int` sit side by side, one shorter than the other: *computer* and *device*. The rulers are an illustration of the idea, with no sizes written on them.
- On *keeping that path open*, the planned sandbox is drawn as a blueprint with `linear-gradient-tint`, the video's only one: white lines on deep blue. It rolls up and is put on a shelf, labelled *for when things go wrong*.

---

## S11. Back to the drawing board (~1.4 min) *[pp. 48–50, "Back to the Drawing Board"; the interview question]*

**S11.1: Four sketches**
- Sketches are cheap. Ideas and options are easy to try on paper, and a sketch is much easier to change than a system's worth of code.
- Looked at with encapsulation, data hiding, interfaces and patterns in mind, the four drawings ask questions early, during design instead of during development:
  - the **context diagram** is a you-are-here map, most useful when talking about requirements;
  - the **block diagram** shows the hardware, the software and what each resource is for. Start it with generic parts, since the chips will change. It is the most common drawing, and the one colleagues will use;
  - the **organigram** shows where control flows and where subsystems will fight over a resource: who is bossing this module around? It is most useful for the details, and for weird bugs;
  - the **layering diagram** shows what can be grouped behind an interface, what can be hidden, and what is too big and needs splitting, including the deep layers a vendor provides.
- No design stays still, and the drawings do not need updating with every change. Some may become documentation; most are for understanding the system and talking about it. Systems are made of subsystems, made of subsystems: when a box gets too detailed, give it its own page.

*Animation, slide S11-1 · Four sketches*
- The pencil pad returns. A price tag on a sketch reads a few cents; beside it, a towering stack of source files carries a tag too long to read: *sketches are cheap*.
- The four diagrams stand in a row like a spread of cards, each sheared sideways with `skew`, the video's only one. As each is named, it straightens to face forward and its role appears under it: *you are here*, *the pieces and what they are for*, *who is bossing whom*, *what to group, hide or split*; the one before leans back into the spread.
- On *give it its own page*, one big box in the block diagram opens onto a fresh page of its own.
- On *No design stays still*, all four diagrams settle back onto the pad, a little rough at the edges again.

**S11.2: Try it on what is in front of you**
- A good exercise, and a common question: pick an object in the room, a conference phone or a projector, and describe its architecture.
- Start with inputs and outputs, as boxes on paper: the speaker and the display out, the buttons and the microphone in, and every connector on the back. Then ask how each one works, and what it implies: how does the power button reach the software? A microphone means an analog-to-digital converter somewhere.
- Call the lowest boxes drivers and the next ones objects. Say which parts might be reused in the next model, and how to keep them encapsulated. Ask about features and cost, or make them up. Go deep in one area if you like. What matters is not perfect detail but breaking the thing into pieces, and drawing something.
- End card: *Built for one job, drawn from four sides.* (Working line; Appendix D.)

*Animation, slide S11-2 · Try it on what is in front of you*
- A plain conference phone on a table (flat icon, no brand). On *describe its architecture*, it shatters with `shatter`, the video's only one, and the pieces drift apart slowly.
- Each piece lands on the pad as a box: *speaker* and *display* (out), *buttons* and *microphone* (in), and the connectors on its back. Lines are sketched from each to a processor box.
- On *A microphone means*, a dashed box sprouts beside *microphone*: *analog-to-digital converter?*. The lowest boxes get small *driver* tags, the next row *object*.
- The pencil sets the last box down and lies still. End card on the pad: the working line (Appendix D), and a final hand-lettered *Sketches Are Cheap*.

---

## Appendix A: Facts to confirm or decide before building

1. **`open` and the file descriptor (correction).** The source says each of the five Unix driver functions "takes an argument with a file descriptor". In Unix, `open` takes a path (such as a `/dev/…` name) and returns the descriptor; `read`, `write`, `ioctl` and `close` take it. The voiceover says so in one line (S7.2); no code with descriptors is shown. The source's example device name, `/dev/tty01`, is not shown, because device names vary between Unix systems.
2. **The layering figure is cited as Figure 2-5 (correction).** "The layering diagram might show this best (Figure 2-5)" points at the organigram with a shared resource; the layering diagram is Figure 2-6. The video uses the layering diagram (S6.2).
3. **"Semantic versioning" (correction).** The source calls the A.B.C form semantic versioning, with C a build indicator. In Semantic Versioning the third number is a patch number, and build information is separate. A major.minor.build number is a different, common scheme. The video says "a three-part version: major, minor, build" and does not name semantic versioning (S8.4). The field sizes (1, 1 and 2 bytes) are the source's.
4. **The order of the log levels.** The source lists "none, information only, debugging, warning, error, and critical". For a threshold ("raise its priority level (e.g., error)") the levels must be ordered by severity: debug, information, warning, error, critical, with "none" above them all as the off switch. The video shows them in that order (S8.3).
5. **The private structure (correction).** As printed, `struct { … } sLogStruct;` declares a public *variable* named `sLogStruct` of an unnamed type, and `static struct sLogStruct gLogData;` then uses a tag that was never defined, so it does not compile. The later snippets (`LogInit`, `LogInternalState`) use `struct sLogStruct` as a tag, which confirms the intent. The video shows `struct sLogStruct { … };` followed by `static struct sLogStruct gLogData;` (S9.2). In `LogInit`, the stray space in `logData-> outputLevel` is dropped; the missing `NULL` check after `malloc` is not shown or claimed (it is a sketch). `tBoolean`, `FALSE`, `eNoLogging` and `NUM_LOG_SUBSYSTEMS` are the source's names, assumed defined elsewhere.
6. **One set of boxes for all four diagrams.** The source's figures name the same parts differently: *Text* (block diagram), *Text and fonts* (organigram, interfaces), *Fonts* (layering). The video uses *Text and fonts* everywhere. The block diagram's *Flash Driver* and the organigram's *Flash* are the same box, shown as *Flash*; *Parallel LCD driver*, *Parallel interface* and *Parallel I/O* are shown as *Parallel interface*. The layering diagram's *SN* is the serial number, spelled out once.
7. **The organigram gains *Backlight* → *PWM out* (addition for consistency).** Figures 2-4 and 2-5 have no backlight, though the block and layering diagrams do. The video adds *Backlight* → *PWM out* under *Rendering*, since rendering "had to control all the bits and pieces below it". Whether to keep this is a decision (Appendix D).
8. **The layering diagram, redrawn (correction).** Figure 2-6, read from the page: *Logging* (top left) on *SN*; *Rendering* (wide, top) on *Fonts*, *Images*, *LCD* and *Backlight*; *Generated graphics* beside *Rendering* at the top right, touching nothing below; *SN*, *Fonts* and *Images* on *Flash*; *Flash* on *SPI*; *LCD* on *Parallel I/O*; *Backlight* on *PWM Out*. By the source's own rule (each box touches everything it uses) and its organigram (*Rendering* uses *Generated graphics*), *Generated graphics* belongs under *Rendering*, as a leaf. The video puts it there.
9. **The singleton (cosmetic corrections).** The source checks `instance_ == NULL` but defines it with `nullptr`; the video uses `nullptr` in both. `Singleton();` is declared but never defined, so a program calling `GetInstance` would not link; the video shows `Singleton() {}`. `protected` also lets subclasses construct one; the comment "no one can create this except itself" is kept as close enough. Not said: this lazy version is not thread-safe.
10. **Missing semicolons.** `LogSetOutputLevel(…)` and `LogVersion(…)` are printed without a closing `;`, unlike the other prototypes. The video shows them with one. `LogWithNum` is shown on one line.
11. **"Most processors cannot execute code over SPI."** True of the small processors the source has in mind, but some processors can run code straight from external SPI flash. The voiceover says "this processor cannot run its program from the flash, so the flash holds data" (S3.2), about the example only.
12. **The schematic (Figure 2-2, top).** Its parts are a real flash chip and a real processor, and one label reads *P102_11/SCK*, almost certainly *PIO2_11/SCK* to match the other *PIOn_m* labels. None of it is shown at pin level: the video's schematic is a simplified illustration with no part numbers, labelled as such, and the voiceover says only "the schematic shows every pin".
13. **The context diagrams (Figure 2-1), redrawn.** Simple: two stick figures and a toy with *activity buttons*, which says *Hello, my name is Toy. I mean you no harm!* More complex: *My device* ↔ *Server* ↔ *Someone else's devices* (stacked); *My device* ↔ *Local scientist*; *Server* → *Emergency service*, labelled *Early warning*. People are drawn as plain icons, without faces or uniforms that could read as a particular person.
14. **The MVC figures (2-9, 2-10), redrawn.** Figure 2-9: *Controller* (translate user input from view into model actions) → *View*: change display; *View* → *Controller*: user action (a button press); *Controller* → *Model*: change state, take action; *Model* → *Controller*: notify errors; *Model* → *View*: notify data change; *View* → *Model*: request data and state. Variants: *shown here*, *model receives data only from controller*, *controller is translator*, *model-view pattern* (no controller). Figure 2-10: files *button presses* → *UI view* → file *virtual display*; *UI view* ↔ *Controller* (button pressed / update UI, time update); *Controller* → *Model*: change state, play song; *Model* → *Controller*: notify song complete; *Model* → *UI view*: model changed, update display; *UI view* → *Model*: get current state; *Model* → *DAC view*: model changes as song plays; *DAC view* → file *bitstream sent to DAC*. A dashed line separates *Keep: sandbox should use this unmodified* (the model) from *Replace: sandbox-only code* (the views, the controller, the files).
15. **The sandbox script and log** are the source's (p. 48), shown as printed, except the song title (Appendix D). Times are `mm:ss.hh`. The log's version line, *sandbox version 1.3.45*, is a three-part version, consistent with S8.4. The ID `0x1234` is the source's.
16. **The "sanguine" line.** Dictionaries give *sanguine* both "bloodthirsty" (an older sense, shared with *sanguinary*) and "confident, optimistic". The video says "bloodthirsty or cheerfully hopeful", close to the source's "murderous or cheerfully optimistic".
17. **Morse code over an LED** is the source's example of the least a log can be; kept without the "I kid you not".
18. **People named:** none on screen or in the voice. The author, the authors in Further Reading, the named website and its author, and the style-guide company are not mentioned. The rendering anecdote is told as "on the project this example comes from" (S5.2).
19. **No arithmetic** in this source. The only exact things are the version field sizes (A.3), the script times (A.15) and the code (A.5, A.9, A.10), all checked by reading.
20. **Source wording kept as quotations:** only "sketches are cheap" (S11.1, and the title) and the `#error` message. Everything else is paraphrased.
21. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the blank page, the pile of printouts, the *docs: TODO* note and the circled date (S0-1); the *v1–v3* drafts (S0-2);
    - the wobbling slab, the blame arrow and the older board under the drafts (S1-1); the ideal shapes and their chip-outline shadows (S1-2); the crumpled page and the locator square (S1-3);
    - the seismic rings (S2-1); the lidded boxes, the lens and the *you are here* pin (S2-2);
    - the embossed board (S3-1); the simplified schematic, labelled *simplified illustration* (S3-2, A.12); the extra chips on the SPI bus and the queue (S3-3); *Buffers* and *State machine* (S3-4); the folder names (S3-5);
    - the *Screen buffer* box in the organigram (S4-1); the baton and the heat map (S4-2); the price tags and the scrambled image (S4-3); the sticky notes, the two bosses and the footprints (S4-4);
    - the *SN driver* box and its one snapshot (S5-3);
    - the specific part lines that burn away (S6-1); the mini diagrams of the four checks (S6-2); the helper, the rejected chores and the rubber bands (S6-3); the wall, the zapped data and the crossing meter (S6-4);
    - the yo-yo and the joker (S7-1); the kernel gate, the *fd 3* ticket and the slot reel (S7-2); the round peg (S7-3); the dolls and the cost meters (S7-4);
    - the init lights, the static and the fanned diagrams (S8-1); the stopwatch, the Morse pattern and the pipe shapes (S8-2); the scissors, the mixing desk and the breaker (S8-3); the About box, the odometer's value and the mismatched badges (S8-4);
    - the gold module, the call chain and the open file (S9-1); the notice board, the spaghetti, the frosted glass and the marbles (S9-2); the hall of mirrors and the counter (S9-3); the building, the back door and the stamp (S9-4);
    - the isobar map, the sun and the table (S10-1); the sand and the speaker (S10-2); the nested triangle (S10-3); the `int` rulers and the blueprint (S10-4);
    - the price tags and the card spread (S11-1); the conference phone and its pieces (S11-2).

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| SPI | spy | "Serial Peripheral Interface, usually said spy" first, then "spy" (pretest; must not be read "S P I" after the first time) |
| I²C | I-squared-C | "I squared C" |
| EEPROM | double-E prom | "double-E prom" |
| LCD | L-C-D | "L C D" |
| PWM | P-W-M | "P W M" |
| DAC | dack | "dack" |
| MVC | M-V-C | "model-view-controller" first, then "M V C" |
| HAL | hardware abstraction layer | "hardware abstraction layer" (never "Hal") |
| POSIX | POZ-icks | "pozz-icks" (pretest) |
| `ioctl` | eye-octal | "eye-octal" (pretest) |
| `mmap` | em-map | "em-map" |
| `malloc` | MAL-ock | "mal-ock" |
| `printf` | print-eff | "print F" |
| `init` | in-it | "init" (pretest; must not be read "I N I T") |
| `main()` | main | "main" |
| `static` | static | "static" |
| `extern` | ex-turn | "extern" |
| `nullptr` | null pointer | "null pointer" |
| `#if PRODUCTION` | if production | "if production" |
| `sLogStruct`, `gLogData` | log struct, log data | not read aloud; the voice says "the log structure", "the log data" |
| `0x1234` | hex one-two-three-four | "hex one two three four" |
| MP3 | M-P-three | "M P three" |
| organigram | OR-gan-i-gram | "organigram" (pretest) |
| sanguine | SANG-gwin | "sanguine" |
| I/O | I-O | "I O" |

## Appendix C: Build plan

The Remotion pipeline of *Not a Computer*:
- the project in `products/sketches-are-cheap/video/`, copied from `products/not-a-computer/video/` (kit, `lib.tsx`, tools including `tools/stt.mjs`), with a new `motifs.tsx` for this video's boxes, org chart, layer stack, adapter shapes and MVC triangle;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiment, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry in `viewer/catalog.py` (Purpose-Built, chapter 2, beside *Draw It Four Ways* and *One Interface, Any Pipe*), and a `VIDEO_INDEX.md` row.

**Storyboard built (2026-12-09).** `storyboard/index.html`: 41 scenes, 278 stills (one per cue, plus each scene's end), beside the narration. Estimated length 26:36 at 14.3 characters a second, which runs about 10% long, so about 24 min spoken. Scenes are in `video/src/scenes/a.tsx`–`f.tsx`; shared pieces in `motifs.tsx`. Every effect listed in the header was tried and checked on full-size frames.

Deviations from the animation notes:
- The script was tightened from about 33 min to about 24 min (3,644 words); the cues follow the shorter text.
- S4-1: the new box that hops back into the block diagram is *Calibration*, marked *for example*, not *Screen buffer*, which is already in the block diagram.
- S7-2: the reel stops on `spi.open()`, `spi_open()` and `SpiIoctl(kChangeFrequency, THIRTY_MHz)`; `SpiOpen(WITH_LOCK)` spins past.
- S7-3: the swapped pair is labelled *new part / new driver*.
- S5-3: the flash owner flag is a small flag inside the *Flash* box, with a pill *flash: the display's alone*.
- S8-1: the box filled with static is *Flash*, labelled *garbage state* until init resets it; the four drawings in the fan are thumbnails.
- S8-2: the pipe is a funnel of `waves` stripes whose neck changes shape at each of the four pipes.
- S9-2: the frosted glass (`backdrop-filter`) frosts the notice board, not the line of code, so `static tBoolean gLogOnPrivate;` stays readable.
- S9-3: the counter reads *instances: 0* until lazy allocation fills the object.
- S10-1: Figure 2-9's arrow labels are shortened (*user action*, *change display*, *change state*, *notify errors*, *notify data change*, *request data*) and shown only while the arrows are drawn.
- S10-2: the log's ID column shows `–` on the two lines before a song is chosen.
- S10-4: the layer stack is generic (*Algorithm*, *Objects*, *Drivers*, *Hardware*), since the four drawings have no algorithm box.
- S11-1: the detail page is *Rendering*, with boxes from the block diagram, marked *for example*.
- S11-2: the object row (*Audio*, *User interface*, *Network*) is marked *for example*.

**Video built (2026-12-09):** narrated in Clyde's voice (v2 timing test, then `eleven_v4` final, 23:12 of speech). Three scene endings (S0001, S0002, S0502) got a short trailing silence so their last animation has time to land. The Scribe check (`video/tools/stt.mjs`) found only spelling differences (SPI heard as "spy", L C D as LCD, ioctl, malloc, "round" written as "around"). Storyboard stills re-rendered at the real timing and re-checked. Rendered to `out/sketches-are-cheap.mp4` (23:56, 1920×1080, 293 MB), hard-linked as `deck/video.mp4`; chapters, srt/vtt and a new thumbnail (two sketch pads and a pencil) written. Added to the viewer (Making Embedded Systems, Chapter 2) and VIDEO_INDEX. Not uploaded, not committed.

## Appendix D: Decisions

- **Title.** *Sketches Are Cheap* is a working title, from the source's "Remember, sketches are cheap!" Alternatives: *Boxes Before Code*; *Two Bosses, One Flash*; *Four Ways to Draw a Device*. (*Draw It Four Ways* and *One Interface, Any Pipe* are taken by the older videos on this chapter.)
- **Relation to the older videos.** Both older videos cover this chapter between them. This one is standalone. Recommended: keep all three in the viewer, with this one listed as the newer version, as was done for *Not a Computer*.
- **Consistency changes to the diagrams** (A.6–A.8): one set of box names, *Backlight* → *PWM out* added to the organigram, *Generated graphics* moved under *Rendering* in the layering diagram. Recommended: keep all three, since the video's point is "one system, four views"; the alternative is to draw the source's figures exactly as printed.
- **Sketch style.** Each diagram first appears as a rough pencil sketch and then settles into clean boxes (recommended), or the whole video is drawn in a rough-stroke style, or everything is clean vector boxes.
- **The song title in the sandbox script.** The source's script searches for a real song's title. Keep it as printed, or replace it with a neutral title such as "Song Title" (recommended: it is not the point, and a real song's name is a product name).
- **The diagramming alternatives.** The source names the C4 model, the 4+1 architectural view model and a text-based drawing tool. Leave them out (recommended: the video is about sketching, and these are pointers to elsewhere), or show the two model names in one line in S11.1.
- **"Helper" or "minion".** The source says "minion". The video says "helper" (recommended: plainer, and it travels better), or keeps "minion" for the joke ("write my test code, do my documentation, fold my laundry").
- **The end card line.** *Built for one job, drawn from four sides* echoes the video on the chapter before without referring to it. Alternatives: *Sketches are cheap. Code is not.*; *Draw it before you build it.*
- **The interview exercise** (S11.2) ends the video without a countdown, as a take-home exercise. It could become a fourth pause beat, but its answer is open-ended.
- **Length.** About 24 minutes. If time is short, cut in this order:
  1. S1.3's two-scales advice cut to one line (~15 s);
  2. S3.5 folded into S3.4 (~25 s);
  3. S7.2's `select`/`poll`/`mmap` note cut (~15 s);
  4. S9.3's lazy-allocation line and S9.4's friend-class line cut (~15 s);
  5. S10.1's variants and the "sanguine" line cut (~25 s);
  6. S10.4 folded into S10.3 (~30 s);
  7. S11.2 cut to its first two bullets (~35 s).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| p. 19 opening: patterns, OK design improved, diagrams for new or inherited code | S0.2 |
| p. 19 product definition, hardware folks, draft schematic, existing platforms | S1.1 |
| p. 19 hardware first, unstable hardware, bottom-up vs top-down | S1.1 |
| p. 19 archetypal hardware | S1.2 |
| p. 19 Getting Started: composition, decomposition, inherited code | S0.1 |
| p. 20 two diagrams (local, global), bundling boxes, sketches not documentation, pencil | S1.3 |
| p. 20 Creating System Diagrams: the four kinds | S1.3 |
| pp. 20–21 Context diagram, Figure 2-1, questions, requirements | S2.1–S2.2 |
| pp. 21–22 Block diagram: objects, processor in the middle, flash and SPI | S3.1–S3.2 |
| p. 22 forward reference to SPI and schematics chapters | not used |
| pp. 23–24 Figure 2-2, separate communication, shared bus, details out | S3.2–S3.3 |
| p. 24 higher-level functions, too many boxes, other structures, Figure 2-3 | S3.4 |
| p. 25 codebase tip; other drawings show hidden spots | S3.5 |
| pp. 26–27 Organigram, Figure 2-4, building it | S4.1 |
| p. 27 shared flash, red flag, rendering controls both | S4.2 |
| pp. 27–28 serial number, Figure 2-5, asynchronous access | S4.3 (pause 1) |
| p. 28 robustness, two bosses, debugger walk | S4.4 |
| pp. 29–30 Layering diagram, sizes, touching, the sneaky rule, rendering grew | S5.1–S5.2 |
| p. 29 merging boxes, horizontal groupings, serial-number-only driver | S5.3 |
| p. 30 Designing for Change, Platonic ideals | S6.1 |
| pp. 30–31 Encapsulate Modules: four checks, LCD hides parallel interface | S6.2 |
| pp. 31–32 Delegation, the faulty minion, defensive structures, minimum data | S6.3–S6.4 |
| p. 32 Driver interface, top-down / bottom-up / yo-yo, POSIX five | S7.1 |
| pp. 32–33 file descriptors, embedded samples, select/poll, mmap, round peg | S7.2 |
| p. 33 footnote on style guides | not used |
| pp. 33–35 Adapter pattern, Figure 2-7 | S7.3 |
| p. 35 stacked drivers, cost, SPI flash → I²C EEPROM | S7.4 (pause 2) |
| p. 35 Figure 2-8 and `test` (forward reference to tests dropped) | S7.4 |
| p. 37 Creating Interfaces: init functions, the tip on which drawing to keep | S8.1 |
| pp. 37–38 Logging: warning, Morse, debuggability, the changing pipe, three requirements | S8.2 |
| pp. 38–39 the prototypes, levels, subsystems, no `printf`, remote levels, global switch | S8.3 |
| p. 39 Version Your Code; interfaces designed | S8.4 |
| pp. 39–40 State of logging: gold-plating, less state, passing a structure, file handles | S9.1 |
| pp. 41–42 Object-oriented programming in C: public, `static`, structure, `LogInit` | S9.2 |
| p. 42 Singleton | S9.3 |
| pp. 42–43 Sharing private globals, `LogInternalState`, the guard | S9.4 |
| p. 43 Sandbox to play in: MVC | S10.1 |
| pp. 44–45 Different aspects of MVC, Figure 2-9, "sanguine" | S10.1 |
| pp. 45–48 virtual box, files, regression, Figure 2-10, script and log | S10.2 |
| p. 48 fractal MVC (file → DAC) | S10.3 (pause 3) |
| p. 48 more inputs, lower sandbox, cost, hold off | S10.4 |
| pp. 48–49 Back to the Drawing Board: sketches cheap, the four drawings, subsystems | S11.1 |
| p. 49 C4, 4+1, drawing tool | not used (Appendix D) |
| pp. 49–50 Further Reading | not used |
| p. 50 Interview question: architecture of an object in the room | S11.2 |
