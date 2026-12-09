# Not a Computer
### What makes a system embedded, why its software is hard to build, and the habits that make it easier
*An explainer for Chapter 1, "Introduction", of Elecia White, Making Embedded Systems, 2nd ed. (O'Reilly, 2024), PDF pp. 11–18, printed pp. 10–17 (`material/Making-Embedded-Systems-2e.pdf`). The text layer is clean; the extracted text with page markers is in `products/purpose-built/source/part1.md`. Figure 1-1 (p. 13) was read from the rendered page.*

A rendered video with ElevenLabs voiceover (Clyde; eleven_multilingual_v2 for experiments, eleven_v4 for the final).
- **It is standalone.** It assumes no other video. That includes *Made for One Job*, the first video of the *Purpose-Built* series, which covers the same chapter in the older reveal.js format. Nothing here refers to it or to any series. It needs no electronics beyond "a chip runs code" and reads only a few lines of C, each explained on screen.
- **It never points at its source.** The screen and the voiceover never say "the book", "this chapter", "the author", "Chapter 2", "Figure 1-1" or "the interview question". Page tags like *[p. 12]* are production notes only. They are PDF page numbers; the printed number is one less.
- **No people.** The source's personal opening (who it expects its readers to be, the maker movement, why each chapter ends with an interview question), the person thanked for the interview question, the typing note and Further Reading are left out. The closing quotation on optimization names a person; whether to show it is a decision (Appendix D).
- **Forward references are dropped.** The source points ahead several times: "that's for the rest of the book", "something we'll talk more about in Chapter 2", "this material is covered later in the book", "you'll need a book like this one". The video says none of it and never promises a sequel. Where the source only names something (the vector table, an RTOS), the video names it in one line and moves on.
- **It is honest about dates.** The source was written in 2023–2024. "There is a growing popularity for other languages" and its choice of maker boards (Arduino, Raspberry Pi Pico) are said as of the mid-2020s, never as claims about today (Appendix A.6).
- **Nothing is compiled or run,** as for the other videos on this source. The one code line from the source (`i++; // increment the index`) and the video's own hello-world program were checked by reading (Appendix A.8).
- **Short gaps between scenes:** about 0.6 s, no end holds. There are **three pause-and-try beats** (S4.3, S5.3 and S10.2), each with the 4-second countdown ring.
- **One animation per slide.** Each beat is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each animation shows the idea the narration is on: where the code is built, where it runs, what the debugger touches, what a trade costs, what runs before `main()`. None is decoration.
  - No device is used twice. The exceptions are the four recurring elements below, and one deliberate callback: S11-1 repeats the x-ray pass of S0-1.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every GPU effect runs for a few seconds, never a whole scene.
  - The heavier tools appear once each:
    - `duotone` x-ray (S0-1; callback in S11-1);
    - split screen (S0-2);
    - `light-leak` (S0-2);
    - CSS 3D exploded view (S1-1);
    - `mix-blend-mode: difference` (S1-2);
    - path-following with `getTangentAtLength` (S1-3);
    - `<Freeze>` (S1-3);
    - `light-trail` (S2-1);
    - `venetian-blinds` (S2-2);
    - the camera pull-out (S3-1);
    - `tear` (S3-2);
    - `interpolatePath` morph (S4-1);
    - `vignette` (S4-2);
    - `glow` (S4-3);
    - `cylinder` (S4-4);
    - `scanlines` (S4-5);
    - `posterize` stop-motion (S5-3);
    - rack focus (S6-1);
    - `pixelate` (S6-1);
    - `tile` (S6-2);
    - the camera pan across a wide landscape (S6-3);
    - `turbulent-displace` heat haze (S6-3);
    - `sphere` (S7-2);
    - `radial-wipe` (S8-1);
    - `page-turn` (S8-3);
    - count-up (S8-4);
    - `paper` (S8-4);
    - typewriter (S8-4);
    - `shine` (S8-5);
    - `rain-fall` (S9-2);
    - dolly zoom (S9-4);
    - code morph, a "magic move" (S10-1);
    - `fractal-noise` fog (S10-2);
    - `<Trail>` (S10-3);
    - `<CameraMotionBlur>` (S10-4);
    - the iris close (S11-1).
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`). Each GPU effect is imported from `@remotion/effects/<name>`; check its `.d.ts` for parameters before building.
  - Anything drawn that is not in the source is labelled on screen (*illustration*, *for example*). Appendix A.16 lists these.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | ~18 min of beats (12 sections, 36 beats), about 17–18 min once narrated at the pace of the recent videos. The cuts in Appendix D save about 2 minutes. |
| **Assumed audience** | A programmer who has written ordinary software for a desktop, a server or the web, and wonders what changes when the code runs inside a device. Or someone from the hardware side who wants to know what the software people worry about. Reading a few lines of C helps but is not required. |
| **Thesis** | An embedded system is a computerized system built for one purpose. Everything hard about its software follows from that. The hardware is cut down to the job, so memory, code space, processor cycles, power and peripherals are always short, and the software may have to be deterministic, real-time, fault-tolerant or quick to stop. The code is built on one machine and runs on another, so compiling and debugging both happen across a gap, and watching the system can change it. The device is then manufactured and sent into a field where its bugs are copied, dangerous or unreachable. And the job keeps changing, which a purpose-built system resists. The answer is ordinary software discipline, applied with the constraints in view: modules behind interfaces, tests written early, comments written for the future, optimization done last and only where measured. Then remember that the prototype on the desk is not the product, and that before the first line of `main()` runs, a great deal has already happened. |
| **One-line answer** | An embedded system is built for one job, so its resources are short, its tools work across a gap and its life goes on after it ships; good design keeps it flexible anyway. |

**Terminology (say each once, when it first appears):**
- **Embedded system:** a computerized system that is purpose-built for its application. A **general-purpose** computer is the opposite: built to run anything.
- **Deterministic:** behaving exactly the same each time. **Real-time:** always reacting to an event fast enough.
- **Fault-tolerant:** keeping going when something fails, with **graceful degradation**: doing less, but still working.
- **Cross-compiler:** a compiler that runs on your computer but produces code for a different processor. The code it produces is the **image**; the processor it runs on is the **target**.
- **Cross-debugger:** a debugger that runs on your computer and controls the target through a **debug interface** on the processor. **JTAG** (said "jay-tag") is the common name for that interface; **SWD** is another kind.
- **Debug probe:** the device between your computer and the target. It is also called a hardware debugger, a programmer, an in-circuit emulator (ICE) or a JTAG adapter.
- **Breakpoint:** a place in the code where the processor is told to stop. A **hardware breakpoint** is one held in a register inside the processor instead of written into the code.
- **Flash:** read-only (or rarely written) memory that holds the code on most small devices. **RAM:** the working memory, read and written freely.
- **Code space:** the memory the program itself occupies (ROM or flash). **Processor cycles:** the processor's time. **Peripherals:** the hardware blocks on the processor that talk to the outside world, such as a serial port or a timer. **I/O lines:** the processor's pins, which software can read or drive.
- **Board bring-up:** the first time new hardware and its software are made to work together.
- **The field:** wherever the devices go once they are manufactured and shipped.
- **Modularity:** separating the functions into subsystems and hiding each one's data. **Encapsulation:** connecting subsystems only through interfaces, so they know little about each other. **Loosely coupled:** able to change one without breaking another.
- **Development board (maker board):** an off-the-shelf board for prototyping. **Custom board:** one designed for the product.
- **Firmware update:** replacing the software on a device in the field. **Watchdog:** a timer that resets the system if the software stops responding.
- **Hardware abstraction layer (HAL):** the processor vendor's code that hides register details. **RTOS:** a real-time operating system.
- **Startup code:** the code that runs before `main()`. **Vector table:** a table of addresses the processor uses to find code to run; its **reset vector** says where to start after a reset.

### Notation on screen
- **Code is short and always explained.** Three pieces in all: the source's `i++; // increment the index` (S8.4), a `printf` line (S4.5), and the video's own hello-world program with its command-line version (S10.1). Each is read aloud in plain words, never character by character.
- **Acronyms are spoken in full first.** "In-circuit emulator" before "ICE", "hardware abstraction layer" before "H A L", "real-time operating system" before "R-toss" (Appendix B).
- **No numbers the source does not give.** No memory sizes, clock speeds or prices. The only number is "one microsecond", from the source (S10.4); "often as few as two" breakpoints is hedged (Appendix A.3).
- **Never more than ~4 lines of text** on screen besides a diagram. Lists build one item at a time.

### Visual language
- **Canvas:** dark background, rounded cards, Figtree for prose, JetBrains Mono for code, file names and signal names.
- **Colours for the whole video:**
  - **Slate with copper pins:** hardware: chips, boards, the target processor.
  - **Paper-white outline:** your computer, the desk, the development side.
  - **Blue:** software you write: source files, modules, code cards.
  - **Teal:** interfaces and wires between things: the debug interface, module boundaries, the HAL.
  - **Gold:** time and signals: timing, waveforms, the clock, power coming up.
  - **Amber:** the limited resources and their caps.
  - **Green / rose:** working and caught / failure, a bug, damage.
- **Figure 1-1 is redrawn, not copied,** with its labels and arrow directions kept (Appendix A.5).
- **Devices are flat icons** (microwave, car, satellite, whale with a tag, heart monitor, remote and TV), with no brands or logos.

### Recurring elements
1. **The device row.** Six flat devices, each with a small chip inside: a microwave, a car, a satellite, a whale with a tracking tag, a heart monitor, a remote control. It opens the video under an x-ray pass that shows the chip inside each device (S0-1), and closes it under the same pass, now with each chip's one job labelled (S11-1). The whale and the heart monitor step out of it for S1-3.
2. **Two panels and a gap.** *Your computer* on the left, *embedded processor* on the right, from Figure 1-1. The build path is drawn in S2.1 and the debug paths in S4.1. The panels come back in S9.3, when the custom board loses its built-in probe and gains an external one.
3. **The five gauges.** RAM, code space, cycles, power and peripherals, each with a cap. They are set in S5.1, traded in S5.2, charged for infrastructure in S7.1 and squeezed again when the product must get smaller, faster and cheaper (S9.4).
4. **The countdown ring.** A ring that empties over 4 s, top-right, on the three pause beats only.

### Running examples (all from the source)
- **The whale tag and the heart monitor.** One must keep going because nobody can reach it; the other must stop and say so. They carry the software constraints (S1.3).
- **The computer and the target.** Figure 1-1: source file, cross-compiler and linker, image, code space; cross-debugger, debug interface, hardware debug support; debug messages over a serial line to a terminal. It carries S2 and S4.
- **The five resources** and their trades (S5), with the missing peripheral built from pins and cycles (pause 2).
- **The prototype on the desk.** A working maker-board system that someone "just needs to ship" (S9).
- **Hello world, and what comes before it** (S10).

### Pause beats (4 s countdown ring each)
1. **S4.3, A breakpoint in flash.** On a desktop, or with code in RAM, the debugger sets a breakpoint by writing a "stop here" instruction into the code. This program runs straight from flash, which cannot be patched like that. How can the processor still stop at the right line? *(It holds the breakpoint's address in a register inside the processor, a hardware breakpoint, and compares it with the address of every instruction it runs, stopping on a match. Each one needs its own register, so there are only a few, often as few as two.)*
2. **S5.3, A missing serial port.** The product needs a serial port, and the chosen processor has no serial peripheral. What can you spend to get one anyway? *(I/O lines and processor cycles: the software drives and reads the pins itself, bit by bit. It works, but those cycles were meant for something else, and every supply is limited.)*
3. **S10.2, Before `main()`.** A hello-world program starts at `main()`. On an embedded system, what has to happen before `main()` runs? Name as many steps as you can. *(Startup code, often called `start` or `cstart`, sets up the stack, gives variables their starting values, sets the exception vectors so interrupts go somewhere, initializes critical peripherals and runs the constructors of any C++ objects. Before that, the processor found the startup code through the reset vector in its vector table. And before that, the power had to come up and the clock had to settle.)*

---

## S0. Cold open (~0.8 min) *[p. 11, paragraphs 1–2]*

**S0.1: Software that isn't a computer**
- A microwave runs software. So does a car, a satellite, a tracking tag on a whale and a heart monitor. Most people would not call any of them a computer: a computer is the general-purpose box on a desk.
- So what are they?

*Animation, slide S0-1 · Software that isn't a computer*
- **The device row** (recurring element 1): six flat devices on a shelf, drawn in plain outline with no brands: a microwave, a car, a satellite, a whale with a small tag on its back, a heart monitor, a remote control.
- An x-ray bar slides across the shelf from left to right. Inside the bar the devices are seen through `duotone` (deep blue and bone white), the video's only x-ray. The casings turn translucent, and a small slate chip with copper pins shows inside each device, its status light blinking. Outside the bar they look ordinary again.
- On *most people would not call any of them a computer*, a desktop tower rolls onto the end of the shelf, tagged *computer: general-purpose*. The x-ray bar passes over it too and shows a crowded motherboard, far more than any one job needs.
- A question mark settles over the shelf: *so what are these?*

**S0.2: It depends who you ask**
- To someone who builds servers, an app on a phone is embedded. To someone who writes code for tiny 8-bit processors, anything with an operating system hardly counts.
- A definition that does not argue about technology: **an embedded system is a computerized system that is purpose-built for its application.** It is quoted on screen word for word.
- Title card: *Not a Computer*.

*Animation, slide S0-2 · It depends who you ask*
- A split screen, the video's only one: two worlds side by side, each with its own camera.
  - **Left:** a server rack with rows of blinking lights, labelled *server developer*.
  - **Right:** a tiny 8-bit chip on a bare board with three LEDs, labelled *8-bit developer*.
- A phone sits on the seam. The left world's tag reads *embedded*, and the phone drifts left into it. The right world's tag reads *has an operating system: hardly embedded*, and it drifts back right. It comes to rest exactly on the seam: no agreement.
- The seam opens and the definition sets in the gap, word for word, with *purpose-built* in blue. The two worlds slide off.
- Title card: *Not a Computer*. A `light-leak` sweeps across it once and is gone, the video's only light leak.

## S1. Built for one job (~1.6 min) *[p. 11, paragraphs 3–5]*

**S1.1: Less of everything the job doesn't need**
- Its mission is narrower than a general-purpose computer's, so it has less support for anything that does not serve the job.
- **The hardware shows it.** A processor runs more slowly to save battery. Less memory makes the device cheaper to manufacture. Processors come only in certain speeds, or with only some peripherals.

*Animation, slide S1-1 · Less of everything the job doesn't need*
- The desktop's motherboard from S0-1 lifts into CSS 3D, the video's only 3D. It becomes an exploded view: board, processor, memory sticks, expansion cards and ports separate along `translateZ`, and the camera orbits 25° around them.
- A job card drops in from above: *heat food for a set time* (illustration). Every part the job does not need turns grey and falls out of the stack. What is left collapses flat into a small board with one chip.
- Three tags grow from that chip as the narration names them:
  - a clock dial whose needle is turned down, with a battery beside it: *slower, to save battery*;
  - a memory bar drawn short, with a coin beside it: *less memory, cheaper to make*;
  - a row of pins with gaps where peripherals are missing: *only some speeds, only some peripherals*.

**S1.2: The software has limits too**
- Some systems need software that is **deterministic**: exactly the same each time.
- Some need it **real-time**: always reacting to an event fast enough. Fast enough, not fast: the point is never to be late.

*Animation, slide S1-2 · The software has limits too*
- **Deterministic.** The same gold pulse train runs three times, stacked and labelled *run 1*, *run 2*, *run 3*.
  - The three slide together onto one line, blended with `mix-blend-mode: difference`, the video's only blend trick. Where the runs agree the result is black, and the whole line goes black: *no difference: the same each time*.
  - For contrast, one pulse in run 2 is stretched (labelled *for comparison*), and a gold sliver lights exactly where it differs. The stretch is undone and the line goes black again.
- **Real-time.** A rose event arrow lands on a timeline and a gold window opens after it, labelled *deadline*.
  - A response block slides in and lands inside the window: ✓.
  - A faster response lands earlier in the window: also just ✓, no extra credit, labelled *fast enough, not fastest*.
  - A third lands past the window's edge and turns rose: *late is wrong*.

**S1.3: When something breaks**
- Some systems must be **fault-tolerant**, degrading gracefully when something goes wrong, because nobody can come and fix them: a satellite, a tag on a whale.
- Others must do the opposite: stop at the first sign of trouble and say clearly what went wrong. A heart monitor should not fail quietly.
- Which one is right depends on the job. The rest of the video is about what that does to the way the software is built. The field is not backward; it solves different problems.

*Animation, slide S1-3 · When something breaks*
- **The whale.** It swims along a long curved path, moved with `getPointAtLength` and turned to its heading with `getTangentAtLength`, the video's only path-following.
  - Its tag carries four small module lights. One goes rose ✗, *sensor failed*.
  - The other three keep blinking at lower brightness, and the swim continues: *graceful degradation: less, but still working*.
  - A satellite icon in the corner does the same, with one solar panel dark.
- **The heart monitor, done wrong.** Its trace stops mid-beat, and the screen is held with `<Freeze>`, the video's only freeze. Nothing moves and nothing is said. A label slides in: *failed quietly*.
- **Done right.** The frame unfreezes into a clear rose banner across the monitor's screen, *LEAD FAULT: CHECK SENSOR* (illustration), and an alarm light pulses twice: *stop, and say so*.
- A two-column tag under both: *nobody can reach it → keep going* · *someone must know → stop loudly*.

## S2. Built here, runs there (~1.2 min) *[p. 12, "Compilers and Languages" paragraph 1; p. 13, Figure 1-1, top half]*

**S2.1: The cross-compiler**
- On a desktop, the compiler and the program run on the same machine. Embedded systems use a **cross-compiler**: it runs on your computer but produces code that your computer cannot run.
- The path, as Figure 1-1 draws it: a source file → *cross-compiler and linker* → an *image file for the processor* → *load code to processor* → the target's *code space*.
- The processor's vendor usually sells a cross-compiler or lists the ones available. Many larger processors use the GNU tools, such as GCC.

*Animation, slide S2-1 · The cross-compiler*
- **Two panels and a gap** (recurring element 2): a paper-white panel, *Your computer*, on the left and a slate panel, *Embedded processor*, on the right, as in Figure 1-1.
- The build path draws box by box, its arrows drawing on with `evolvePath`: `Source.c` → *Cross-compiler and linker* → *Image file for processor*.
- The laptop tries to run the image. Its run button gets a grey ✗, and the image's contents flash as unreadable glyphs, labelled *not for this processor*.
- On *load code to processor*, the image leaves as a small packet along the copper arrow with a `light-trail` behind it, the video's only light trail. It enters *Code space*, which fills from the bottom: *built here, runs there*.
- A small tag drops beside the compiler box: *from the chip's vendor, or the GNU tools, such as GCC*.

**S2.2: Which languages**
- Embedded compilers often support only C, or C and C++.
- Some embedded C++ compilers implement only part of the language. Multiple inheritance, exceptions and templates are the parts commonly missing.
- By the mid-2020s other languages were growing in popularity, but C and C++ were still the most common.

*Animation, slide S2-2 · Which languages*
- Three tabs stand on a code card: `C` at full height, `C++` slightly shorter, and *others* small, with a short upward arrow on it, labelled *growing, by the mid-2020s*.
- The `C++` tab opens into a cabinet of feature drawers. Three of them, *multiple inheritance*, *exceptions* and *templates*, close slat by slat behind `venetian-blinds`, the video's only blinds: *commonly missing in embedded C++ compilers*. The other drawers stay open.
- A final tag over the tabs: *still the most common: C and C++*.

## S3. Design ideas travel (~1.0 min) *[p. 12, paragraphs 3–6]*

**S3.1: Object-oriented design in any language**
- Whatever the language, the principles of object-oriented design apply: **encapsulation**, **modularity** and **data abstraction**. The aim is a design that is robust, maintainable and flexible.
- Seen from outside, a whole embedded system behaves like an object inside a larger system: a remote control talking to a smart TV, a distributed control system in a factory, an airbag sensor in a car.

*Animation, slide S3-1 · Object-oriented design in any language*
- Three blue stamps, *encapsulation*, *modularity* and *data abstraction*, press onto a plain C code card one at a time, each leaving its mark. A ribbon under them reads *robust · maintainable · flexible*.
- **The pull-out**, the video's only long camera move outward:
  - The camera starts inside a chip, on its module boxes. It pulls back (`perceptual-scale`) through the chip, the board and a remote control's casing, out to a living room where the remote talks to a TV over a teal line.
  - At that distance the remote reads as one blue object box with a single interface.
- Two cuts to the same idea, with no further camera move: a factory floor with a row of controllers on one bus, and a car with an airbag sensor wired to the rest. Each gets the same thin object outline: *from outside, a whole device is one object*.

**S3.2: But not by the rulebook**
- Do not follow every object-oriented principle strictly. Embedded systems are pulled in too many directions for one rule to hold everywhere.
- Recognize the trade-offs, then balance the software's design goals against the system's.
- The language matters less than the concepts: good design carries across languages.

*Animation, slide S3-2 · But not by the rulebook*
- A rulebook opens to one rule: *always follow every object-oriented principle* (illustration).
- The design, a blue node in the middle of the screen, is tied by springy lines to six weights pulling in different directions: *cost*, *power*, *timing*, *memory*, *size*, *schedule*. Each pull is a lightly damped `spring`. The node wobbles and settles off-centre.
- The rule card is pulled too far and splits in two with `tear`, the video's only tear.
- A balance settles under the node, *software design goals* on one pan and *system design goals* on the other, and comes to level: *recognize the trade-offs, then balance*.
- Last line: *concepts over language*.

## S4. Debugging across a wire (~2.8 min) *[pp. 12–14, "Debugging"; Figure 1-1, bottom half]*

**S4.1: The debugger lives on the other machine**
- On a desktop, you debug on the machine the program runs on. It has the resources to run the program and the debugger at once, and the hardware does not even know it is being debugged.
- An embedded system also needs a **cross-debugger**. It runs on your computer and talks to the target through a special interface on the processor, built to let something outside watch the processor work. That interface is often called **JTAG**, whether or not it follows that standard; Figure 1-1 labels it *JTAG or SWD*.
- The rest of Figure 1-1: the *cross-debugger* (stop and step through code, look at variables, reset the processor) ↔ *debug interface* ↔ *hardware support for debugging (limited resources)* on the processor.
- That support costs the processor resources, and money, so to keep costs down some processors support only part of what a debugger can do. Processors support debugging, but not always as much as someone from desktop software expects.

*Animation, slide S4-1 · The debugger lives on the other machine*
- **One box, then two.** A single paper-white outline labelled *desktop* holds the compiler, the program and the debugger side by side, with a small tag: *the hardware doesn't know*.
  - Its outline then divides into the two panels with `interpolatePath`, the video's only path morph. The rounded rectangle pinches at the middle and splits, like a cell dividing. The gap between the halves is the gap of Figure 1-1.
- The debug rows build on the two panels: *Cross-debugger* (*stop and step through code · look at variables · reset processor*) ↔ a thick teal two-way arrow, *Debug interface (JTAG or SWD)* ↔ *Hardware support for debugging (limited resources)*.
- A small stethoscope icon settles where the teal arrow meets the chip: the interface lets something outside listen in.
- Inside the hardware-support box, a short row of debug features, two of them greyed out, with a small price tag: *debug support costs; some chips support only some of it*.

**S4.2: A breakpoint in RAM**
- To stop at a line, the debugger changes the code loaded in memory: it writes a "stop here" instruction where that line was. When the processor reaches it, it stops.
- That works when the code runs from RAM, which can be written.

*Animation, slide S4-2 · A breakpoint in RAM*
- A short code card sits inside a block labelled *RAM* on the chip. A gold cursor, the program counter, steps down its lines.
- The debugger reaches across the teal arrow with a pair of tweezers, lifts one instruction tile out, and drops a rose *STOP* tile in its place.
- The cursor reaches *STOP* and halts. A `vignette`, the video's only one, closes around the halted line, and the clock waveform along the bottom of the chip draws flat: *stopped exactly here*.
- Tag: *RAM can be written, so the debugger just edits the code*.

**S4.3: Pause beat 1, a breakpoint in flash** (see Pause beats)

*Animation, slide S4-3 · A breakpoint in flash* *(pause beat 1)*
- **During the countdown:** the same code card, now in a slate block labelled *flash (read-only)*, with a small padlock. The rose *STOP* tile hovers above it with a *?*. Countdown ring top-right (recurring element 4).
- **Answer:**
  - The *STOP* tile drops, bounces off the padlock and fades: ✗.
  - A lilac register slides out of the hardware-support box, labelled *hardware breakpoint*. It holds an address, `0x0800_01A4` (*for example*).
  - The cursor steps again. Beside each line its address ticks in a second readout, and the two readouts are compared at every step. On the match the register flares with `glow`, the video's only glow, and the chip halts.
  - A second breakpoint takes a second register. A third red dot dropped on the card turns grey: *no register left*. Tag: *only a few, often as few as two*.

**S4.4: The probe and its names**
- The device between your computer and the processor has many names: hardware debugger, programmer, debug probe, in-circuit emulator, JTAG adapter. Sometimes they mean the same thing, loosely; sometimes they are separate devices.
- It is specific to a processor, or a family of processors, so the one bought for the last project may not work on the next. With several of them, or a large team, the costs add up.

*Animation, slide S4-4 · The probe and its names*
- A small slate probe sits in the middle of the teal arrow. Above it, a drum of names turns with the `cylinder` effect, the video's only drum: *hardware debugger*, *programmer*, *debug probe*, *in-circuit emulator*, *JTAG adapter*. It pauses on each as it is said.
- **Processor-specific:** the probe's connector is shaped like a puzzle tab. It clicks into this project's chip. The next project's chip slides in with a differently shaped socket, and the tab will not fit: *one processor family, one probe*.
- **Costs add up:** a drawer opens on a row of probes from past projects, and two more slide in for a growing team.

**S4.5: printf, and the timing it changes**
- To avoid buying a probe, or to get around the processor's limits, many systems are debugged mostly with `printf`, or lighter logging, sent out of a communication port nobody else is using. Figure 1-1's last line: *running software outputs debug messages* → *serial* → *serial port terminal*.
- It is extremely useful, and it changes the timing. So does a debugger. Some bugs appear only while you are debugging, and some only after the debug output is turned off.
- One more item for the list: make the software debuggable, in a somewhat hostile environment, on purpose.

*Animation, slide S4-5 · printf, and the timing it changes*
- A *serial port terminal* opens on the computer side, rendered with `scanlines`, the video's only scanlines. Gold text scrolls into it over the *Serial* arrow from *Running software outputs debug messages*.
- On a small scope panel under the chip, a task's timing shows as a gold pulse train. A blue `printf(...)` line is inserted into the code card, and every pulse stretches a little: *logging takes time*.
- The `printf` line is deleted. The pulses snap back to their real widths. Where two of them now overlap, a small rose bug appears that was not there before: *some bugs only show up when you stop watching*.
- A to-do card adds one line with an empty box: *make it debuggable*.

## S5. Five things you will run short of (~1.6 min) *[p. 14, "Resource Constraints" paragraphs 1–2]*

**S5.1: The five resources**
- A system built for one task cuts out what the task does not need. The resources in question:
  1. memory (RAM);
  2. code space (ROM or flash);
  3. processor cycles, or speed;
  4. power consumption, which means battery life;
  5. the processor's peripherals.

*Animation, slide S5-1 · The five resources*
- **The five gauges** (recurring element 3): five glass tanks of amber fluid in a row, their outlines drawn on with `evolvePath`, each with an icon on its front:
  - *RAM*;
  - *code space (flash)*;
  - *cycles*, with a clock dial;
  - *power*, with a battery;
  - *peripherals*, with a row of small pin blocks such as *timer*, *serial*, *ADC*.
- Each tank fills in turn, its surface sloshing on a damped spring. Then a cap line snaps down low on each one: *cut to the job*.
- No numbers appear anywhere: the caps are only *low*.

**S5.2: Trading one for another**
- To some extent they can be exchanged. Code space for cycles: write code that takes more room but runs faster. Speed for power: run the processor more slowly to use less.
- Even with trades, each supply is limited. Resource constraints are among the most pressing problems an embedded system has.

*Animation, slide S5-2 · Trading one for another*
- **Communicating vessels.** A pipe opens between *code space* and *cycles*. Fluid flows into the code-space tank while the cycles tank's level falls back, tagged *bigger code, faster code*: the code takes more room, and the processor gets time back.
- A second pipe opens between *cycles* and *power*. The clock dial turns down, the cycles tank drains, and the battery tank fills: *slower, but the battery lasts*.
- The pipes close. Each cap line flashes in turn: *trade them, but every supply is limited*.

**S5.3: Pause beat 2, a missing serial port** (see Pause beats)

*Animation, slide S5-3 · A missing serial port* *(pause beat 2)*
- **During the countdown:** the peripherals tank's pin row has an empty slot with a dashed rose outline, labelled *serial*. Countdown ring top-right.
- **Answer:**
  - Two copper pins light up, and the cycles tank drops a notch.
  - A blue module, *serial, in software*, sits over the pins, with a small crank on its side that turns once per bit. Each turn draws one bit of a gold waveform on the scope, with `posterize: 3`, the video's only stop-motion: hand-made, one bit at a time.
  - The waveform is a real serial frame for the letter `A` (Appendix A.17): idle high, a start bit, eight data bits least significant first, a stop bit. Labels: *start · 1 0 0 0 0 0 1 0 · stop*.
  - Tag: *pins and processor time*.

## S6. The hardware, the factory and the field (~1.4 min) *[p. 14, "Resource Constraints" paragraphs 3–5]*

**S6.1: Working with hardware**
- Cross-debugging adds friction.
- During **board bring-up**, when a bug appears, it may not be clear whether it is in the hardware or the software.
- Unlike on a desktop, software can do actual damage to the hardware.
- You must know what the hardware can do, and that knowledge may not carry over to the next system. You learn quickly.

*Animation, slide S6-1 · Working with hardware*
- **Hardware or software?** A board in two layers: the slate circuit behind, a blue code card in front. A rose bug icon sits where they overlap.
  - Focus racks between the layers with `filter: blur()`, the video's only rack focus: first the code sharp and the board soft, then the reverse. The bug stays exactly where it was: *during bring-up, it could be either*.
- **Damage:** a blue line of code drives a pin the wrong way. The pin glows from copper to red with `interpolateColors`, and a thin curl of smoke draws itself above it (illustration): *software can break the hardware*.
- **Learn fast:** a knowledge card fills with details about this board. A different board slides in, and most of the card's text breaks up with `pixelate`, the video's only pixelation: *may not carry over*.

**S6.2: The factory**
- After development and testing, the system is manufactured, something most software engineers never consider.
- It must be made at a reasonable cost, and every copy must be the same. Supporting manufacturing is part of the software's job: it is how the system you built gets reproduced faithfully.

*Animation, slide S6-2 · The factory*
- One finished board sits on a bench. `tile`, the video's only tile effect, repeats it into a grid of identical boards that fills the screen: *made many times*.
- A scanner bar passes down the grid. Every board ticks green except one with a slightly different label, which is pulled out and replaced: *made cheaply, made the same*.
- Tag: *supporting manufacturing is part of the software's job*.

**S6.3: The field**
- Consumer products go into millions of homes, and so do their bugs.
- In medical, aviation and other critical products, a bug may be catastrophic, which is why there is so much paperwork.
- Scientific and monitoring equipment may go where it can never be retrieved, or only at great risk and expense, like devices placed in volcano calderas. It had better work.
- The life the device leads after it leaves you is part of the software's design.

*Animation, slide S6-3 · The field*
- A landscape three times the screen's width, travelled by the video's only camera pan, in three stops:
  - **Homes:** a town whose windows light one by one. A small rose bug is copied into every window: *millions of homes, every bug included*.
  - **Critical products:** a hospital and an aircraft, beside a stack of paper that grows taller than the hospital door: *catastrophic, hence the paperwork*.
  - **Unreachable:** a volcano with a small monitoring device set inside its caldera. The air above the lava shimmers with `turbulent-displace`, the video's only heat haze. Caption: *no one is coming back for it* (illustration).
- The camera rests on the volcano. One line: *its life after it leaves you is part of the design*.

## S7. The hardest constraint is change (~1.0 min) *[pp. 14–15, "Resource Constraints" paragraphs 6–8]*

**S7.1: The job keeps moving**
- The biggest challenge is the one every branch of engineering has: change. The product's goals change, and so do the project's needs over its life.
- At the start you hack something together to try it out. As the goals and the hardware become clear, you build infrastructure that makes the software debuggable, robust and flexible, and you must decide how much of it you can afford in development time, RAM, code space and cycles.
- What you start with is not what you finish with. And development is rarely ever finished.

*Animation, slide S7-1 · The job keeps moving*
- A road map with a destination flag, *product goals*. The route draws toward it, and the flag hops somewhere new. The route redraws, and the flag hops again.
- Over the bench, infrastructure blocks stack up as they are named: *debug support*, *robustness*, *flexibility*. As each one lands, the five gauges, small in a corner, each lose a little level: *it costs development time, RAM, code space and cycles*.
- A progress bar labelled *development* fills to 99 %. Its 100 % mark slides further right, then again: *rarely ever finished*.

**S7.2: Purpose-built, and stuck with it**
- Building a system for exactly one application has a side effect: it may not bend when the application changes.
- The real work is predicting which constraints will become a problem later, and designing software flexible enough for the paths the product is likely to take. In the source's words: get out your crystal ball.

*Animation, slide S7-2 · Purpose-built, and stuck with it*
- A key cut for exactly one lock turns smoothly: *built for one application*. The lock is swapped for one with a slightly different keyway, and the key stops halfway: *the application changed*.
- A crystal ball on a small stand. Inside it, a map of possible futures, with forks labelled *new sensor*, *lower price*, *more features* (illustration), is seen through the `sphere` effect, the video's only sphere, so it bulges as if seen through glass. Two of the forks brighten: *the likely ones*.
- Caption under the ball, in the source's words: *Get out your crystal ball.*

## S8. Principles for a moving target (~2.4 min) *[pp. 15–16, "Principles to Confront Those Challenges"]*

**S8.1: A jigsaw with a time dimension**
- An embedded system is like a jigsaw puzzle whose pieces fit together only one way. Force them and the picture will not match the box.
- But there is no single final picture shipped at the end. The puzzle changes over its whole life: conception, prototyping, board bring-up, debugging, testing, release, maintenance, and round again.
- Flexibility means coping with that whole life, not just doing the job today, while living within the constraints.

*Animation, slide S8-1 · A jigsaw with a time dimension*
- A small jigsaw lies under its box lid. One piece is forced into the wrong place, and fine cracks spread across the picture until it no longer matches the lid: *forced pieces*.
- **The loop of stages.** The lid is set aside, and eight stage labels arrange themselves around a circle: *conception*, *prototyping*, *board bring-up*, *debugging*, *testing*, *release*, *maintenance*, *repeat*.
  - A `radial-wipe`, the video's only one, sweeps around the circle like a clock hand and reveals each stage in turn.
  - At each stage, the puzzle in the centre redraws itself a little differently.
- Tag: *no single final picture: flexible over the whole life*.

**S8.2: Modules behind interfaces**
- **Modularity:** separate the functions into subsystems and hide the data each one uses. **Encapsulation:** connect the subsystems through interfaces so they know little about each other.
- Once they are **loosely coupled**, you can change one area with confidence that another will not break, and take the system apart and reassemble it differently when you need to.
- Where to cut: ask which parts can change independently. In embedded systems physical things help. A sensor X that talks over a communication channel Y: two things, so two modules.

*Animation, slide S8-2 · Modules behind interfaces*
- Two slate hardware objects sit at the bottom, *sensor X* and *communication channel Y*, each with its copper pins.
- Above each, a blue module box with its data drawn inside. A lid slides over each box: *data hidden*. Teal interface bars appear between the modules and the hardware, and between the two modules.
- *Sensor X* is swapped for a different sensor. A ring of change spreads out from the swap like a ripple on water, drawn in SVG.
  - The module directly above recolours while it updates.
  - The ring reaches the teal interface bar and is absorbed there. Everything beyond the bar stays still, with a green ✓: *changed here, nowhere else*.
- Tag: *cut where parts can change independently*.

**S8.3: Bugs caught early are gifts**
- Separate modules can be tested separately.
- A bug caught before release is like a present: the earlier it is caught, the cheaper it is to fix.
- You need not wait for someone else to find them. While deciding how to write a piece of code, decide how you will test it. Test code improves the system and documents it, too.

*Animation, slide S8-3 · Bugs caught early are gifts*
- A gift box with a ribbon. The ribbon unties itself (an `evolvePath` run backwards), the lid lifts, and inside sits a small bug: *caught before release*.
- A timeline runs from *writing* to *in the field*, with a price tag sliding along it. The further right it slides, the more it swells: *the later, the costlier* (no amounts). The gift sits at the cheap end.
- A test file beside the code turns its page with `page-turn`, the video's only page turn. The back of the page reads as documentation, what the code should do in plain words: *tests document the code too*.

**S8.4: Comments for future-you**
- Documentation also prevents bugs. Not like this: `i++; // increment the index`. A line like that rarely needs a comment at all.
- Write for someone like you, reading the code a year from now, who has forgotten the clever solution and may not remember writing it. Assume the reader has your brains and background: say what the code does, not how.

*Animation, slide S8-4 · Comments for future-you*
- A code card shows `i++; // increment the index`. The comment is struck through: *says nothing the code doesn't*.
- **A year passes.**
  - A day counter in the corner counts up from 0 to 365, the video's only count-up.
  - Meanwhile the card yellows and grains with the `paper` effect, the video's only paper texture.
  - A stick figure labelled *future-you* stands in front of it, with a question mark.
- A blue comment types itself above a block of code, letter by letter, the video's only typewriter: `// …what this does, and why` (placeholder text, labelled *illustration*). The question mark becomes a tick.

**S8.5: Optimize last**
- On a system short of resources, the temptation is to optimize early and often. Resist it.
- Make the features work, test them, then make them smaller or faster as needed.
- First find the big consumers. Speeding up a rarely run function does nothing if another one, run constantly, takes the time. The constraints will force some optimization; just know where the resources go before tuning.

*Animation, slide S8-5 · Optimize last*
- A gold bar chart, *time spent per function*: one tall bar (*runs constantly*) and several short ones, one of them tiny (*runs rarely*).
- The tiny bar gets polished: a `shine` sweeps across it, the video's only shine, and it gets a little shorter. The total above the chart barely moves: *polished the wrong one*.
- Four steps light in sequence: *make it work → test it → measure → shrink or speed up the big one*. On *measure*, the tall bar gets an outline. On the last step it shrinks, and the total drops visibly.

## S9. The prototype is not the product (~1.8 min) *[p. 16, "Prototypes and Maker Boards"]*

**S9.1: "It already works"**
- A familiar situation: a working system on a maker board, an Arduino or a Raspberry Pi Pico, and the feeling that all that is left is to ship it. It does nearly everything; it seems almost done. Maker boards make prototyping easier. **But the prototype is not the product.**
- What is often forgotten at this stage:
  - How will the firmware be updated?
  - Does the system need to sleep, to save power?
  - Is there a watchdog in case of a catastrophic error?
  - How much space and how many cycles are kept for future fixes and features?
  - How do you manufacture many, instead of one built by hand?
  - How will you test for safety, nonsensical user commands, corner cases and broken hardware?

*Animation, slide S9-1 · "It already works"*
- A maker board on a desk, wired to an LED and a button with loose jumper wires. The LED blinks and a green ✓ appears. A sticky note on the desk: *just need to ship it*.
- A receipt printer at the edge of the desk starts printing. The checklist comes out line by line on a paper strip, each line with an empty box:
  - *firmware updates?*
  - *sleep to save power?*
  - *watchdog?*
  - *room for future fixes?*
  - *build many, not one?*
  - *safety, odd commands, corner cases, broken hardware?*

  The strip keeps coming, curls over the edge of the desk and piles up on the floor.
- A banner across the receipt: *the prototype is not the product*.

**S9.2: Why a custom board**
- Off-the-shelf boards may not fit the product. They may be too delicate, joined by fragile wires; too expensive for the market; too power-hungry; the wrong size or shape; or not able to survive where the product goes: the temperature swings in a car, water, space.

*Animation, slide S9-2 · Why a custom board*
- The maker board takes the reasons one by one:
  - a jumper wire snaps, with a small spring wobble: *too delicate*;
  - a price tag swells: *too expensive*;
  - a battery icon drains: *too power-hungry*;
  - the board's outline drops into a product's enclosure and does not fit: *wrong size or shape*;
  - `rain-fall`, the video's only weather, falls on it for two seconds, beside a thermometer swinging from hot to cold and a small rocket: *the environment*.
- A smaller custom slate board slides in, neatly routed: *a board made for the product*.

**S9.3: What a custom board changes**
- **Lost:** usually the programming and debugging hardware built onto development boards, and the simplified development environments and frameworks.
- **Gained:**
  - the processor vendor's hardware abstraction layer with a traditional compiler, for smaller and often faster code;
  - nothing between you and the processor, so handling can be deterministic and real-time;
  - the option of a real-time operating system, an RTOS, configured for the job;
  - libraries whose licensing is easier to understand;
  - an external programmer and debugger, so you can look inside the running code instead of relying on `printf`.

*Animation, slide S9-3 · What a custom board changes*
- **Lost:** the maker board's built-in programmer section, at one end of the board, cracks off along a perforated line and drops away (illustration; some development boards are built this way). The *simplified environment* box above it fades out.
- **Two panels and a gap** return. On the computer side, an external probe sits on the teal arrow, now reaching *inside the code*: variables, steps, breakpoints, *beyond `printf`*.
- **Gained,** as layers under the blue code:
  - a tall stack of framework layers squashes like an accordion into one thin teal bar, *vendor HAL + traditional compiler*, and a code-size bar beside it shortens: *smaller, often faster*;
  - then *nothing in between: deterministic, real-time*; an optional teal *RTOS* box; and a library card whose licence text is readable.

**S9.4: The chasm**
- One unit on your desk is not a thousand, or a million, in the field. All the features working once, in perfect conditions, does not mean the project is done.
- Development boards are good for prototypes and for choosing a processor. But a time comes when the device must be smaller, faster or cheaper, and that is when the resource constraints begin.

*Animation, slide S9-4 · The chasm*
- One board on a desk at the edge of a cliff, on the left. Across a gap, on the far side, a plain of a million small dots: *in the field*.
- A dolly zoom on the gap, the video's only one: the desk keeps its size while the far side recedes, so the chasm seems to deepen.
- A small banner on the desk side: *worked once, in perfect conditions*.
- The five gauges, small, appear over the far side and squeeze as a tag reads *smaller · faster · cheaper*: *now the constraints begin*.

## S10. Before `main()` (~2.0 min) *[p. 18, the closing question and its discussion]*

**S10.1: Hello world, twice**
- A question worth being able to answer: write "hello world". Then make it greet a name given on the command line.
- The first part tests filling a blank slate in any language you claim: knowing which header to include, using command-line arguments in C, fixing syntax errors from the compiler's messages.
- The video's own program (the source gives the question, not the code):
  ```c
  #include <stdio.h>

  int main(int argc, char *argv[]) {
      if (argc > 1) {
          printf("Hello, %s!\n", argv[1]);
      } else {
          printf("Hello, world!\n");
      }
      return 0;
  }
  ```
  Run with no argument, it prints `Hello, world!`; run with `there`, it prints `Hello, there!`. *(Reading check in Appendix A.8; not compiled.)*

*Animation, slide S10-1 · Hello world, twice*
- The bare program sets on a code card: `#include <stdio.h>`, `int main(...)` and one `printf("Hello, world!\n");`. A terminal below runs `./hello` and prints `Hello, world!`.
- **The second version arrives as a code morph** (a "magic move", the video's only one). Unchanged lines stay where they are, the `printf` line slides down, the `if (argc > 1)` branch opens around it, and `argc` and `argv` slot into `main`'s brackets.
- The terminal runs `./hello` → `Hello, world!`, and `./hello there` → `Hello, there!`.
- Three small checks tick beside the card: *the right header*, *command-line arguments*, *fix what the compiler reports*.

**S10.2: Pause beat 3, before `main()`** (see Pause beats)

*Animation, slide S10-2 · Before `main()`* *(pause beat 3)*
- **During the countdown:** the code card shrinks to its first line, `int main(...) {`. Above it, a wide band labelled *before main* fills with drifting fog from `fractal-noise`, the video's only fog: unknown territory. Countdown ring top-right, and the question: *what has to happen first?*
- **Answer:** the fog thins from right to left, starting at `main`, and S10.3 and S10.4 build inside the cleared band.

**S10.3: What runs first**
- "The program just runs" is the answer of someone who sees the computer as an ideal box for running algorithms. A program needs setting up beyond what is in its source, on any platform.
- **Startup code**, often named `start` or `cstart`, does it:
  - initializes the stack;
  - initializes variables;
  - sets the exception vectors, so interrupts are handled;
  - initializes critical peripherals;
  - calls constructors for any C++ objects.
- Some of this happens implicitly, put there by the compiler; some explicitly, in initialization code. A good answer can say which.
- An experienced embedded engineer often starts further back: at the **vector table**, with the **reset vector** that tells the processor where to begin, and from there to what the system does at power-on.

*Animation, slide S10-3 · What runs first*
- A gold execution dot starts at `main` and runs backwards, right to left, leaving `<Trail>` ghosts behind it, the video's only trail, like a tape rewinding. It stops at each stage as it is named:
  1. a blue box, *startup code (`start` / `cstart`)*, with five chips stacked inside it, unnumbered: *stack · variables · exception vectors (interrupts) · critical peripherals · C++ constructors*. Each chip carries a small tag in one of two shades: *by the compiler* or *in your init code*;
  2. further back, a table of address rows labelled *vector table*. Its top row, *reset vector*, lights up, and an arrow from it points forward to the startup code.
- A tag over the whole band: *set-up beyond the source, on any platform*.

**S10.4: Not running one microsecond after the switch**
- Why can't a device be up and running one microsecond after the switch is flipped?
- Because of **power sequencing** and the time the power takes to ramp up, the time the **clock** takes to stabilize, and the processor's own **reset and initialization delay**.
- Every embedded program starts long before its first line.

*Animation, slide S10-4 · Not running one microsecond after the switch*
- A power switch at the far left of the band flips. The lever's snap is shot under `<CameraMotionBlur>`, the video's only motion blur. A stopwatch above it reads *1 µs*, with a *?*: *running yet?*
- Three gold stretches appear between the switch and the vector table, each on a small scope trace:
  - *power sequencing and ramp-up*: supply rails rise one after another;
  - *clock stabilization*: a clock waveform starts ragged (seeded jitter, *illustration*) and settles into a clean square wave;
  - *reset delay*: a flat stretch before the processor begins.
- The stopwatch's *1 µs* mark sits right by the switch, before all three stretches: *not yet*. Closing line: *every embedded program starts long before its first line*.

## S11. Close (~0.6 min) *[S0 callback; p. 11 definition]*

**S11.1: The device row, again**
- The six devices from S0 return. Each runs software built for one job, which is why its hardware is cut down, its tools work across a gap, and its life continues after it ships.
- Recap in four lines:
  1. purpose-built: limited hardware, and software that may have to be deterministic, real-time, fault-tolerant or quick to stop;
  2. built on one machine, run and debugged on another, where watching changes the timing;
  3. five resources always short, a factory and a field, and change as the hardest constraint;
  4. modules behind interfaces, tested early, commented for the future, optimized last; and the prototype is not the product.
- One line: **built for one job, it has to be designed to survive the next one.**

*Animation, slide S11-1 · The device row, again*
- The device row from S0-1 returns, and the x-ray bar passes over it again in `duotone`, a deliberate callback. This time each chip is labelled with its one job: *heat food*, *run the engine*, *hold orbit*, *track the whale*, *watch the heart*, *change the channel* (illustration).
- The four recap lines set one by one above the shelf, each with a small icon from its part of the video: the device row, the two panels, the five gauges, a module behind its teal bar.
- The one-line answer sets under them. The frame closes with an iris (`clip-path: circle()`) on the whale's tag, the video's only iris.

---

## Appendix A: Facts to confirm or decide before building

1. **Who writes the breakpoint (correction).** The source says adding a breakpoint "causes the processor to modify the memory-loaded code". The processor does not rewrite its own code: the debugger writes the "stop here" instruction into RAM through the debug interface. The voiceover says "the debugger" (S4.2).
2. **What changes the timing (unclear in the source).** The source puts "this can change the timing of the code" right after the hardware-breakpoint comparison, as if the comparison itself slowed the code. The video keeps only the general claim the source makes twice: debugging, by debugger or by `printf`, can change the timing, so some bugs appear only with it, or only without it (S4.5). It does not say the comparator causes it.
3. **"Frequently there are only two" hardware breakpoints.** A typical count, not a rule, and it varies by processor; before stating any count, check it against the processor families the video might picture (for example, Arm's reference manuals for its small Cortex-M cores give a handful of breakpoint comparators). The voiceover says "only a few, often as few as two" and pictures no particular chip.
4. **JTAG and SWD.** The source's point is that the interface is *called* JTAG whether or not it implements that standard. JTAG is the IEEE 1149.1 test standard; SWD is Arm's two-wire Serial Wire Debug. The video says "JTAG or SWD" only where Figure 1-1 does, and expands neither acronym unless Appendix D says so.
5. **Figure 1-1, redrawn.** Labels and arrows, read from the rendered page:
   - *Your computer*: Source.c → Cross-compiler and linker → Image file for processor; Cross-debugger (Stop and step through code · Look at variables · Reset processor); Serial port terminal.
   - *Embedded processor*: Code space; Hardware support for debugging (limited resources); Running software outputs debug messages.
   - Arrows: *Load code to processor* (one-way, to code space); *Debug interface (JTAG or SWD)* (two-way); *Serial* (one-way, from the target to the terminal).

   The redraw keeps all of these. The source file is shown as `source.c` (or as the source has it, `Source.c`; Appendix D).
6. **Dated claims,** said as of the time of writing:
   - "There is a growing popularity for other languages, but C and C++ remain the most prevalent": said as "by the mid-2020s". No language is named, because the source names none.
   - Arduino and Raspberry Pi Pico as the example maker boards: product names, not people; spoken once, drawn as generic boards (Appendix D).
7. **C++ subsets.** "Commonly missing" stays a hedge: multiple inheritance, exceptions and templates. The video claims no particular compiler lacks them.
8. **The hello-world program** (S10.1) is the video's own; the source asks the question without code. Checked by reading, as for all code on this source: `printf` is declared in `<stdio.h>`; `argv[1]` is read only when `argc > 1`, so it exists; `argv[0]` is the program's name; the format has one `%s` and one argument; `main` returns 0. Not compiled. The example argument is `there`, so no name appears on screen.
9. **The order before `main()`.** The source lists the startup jobs without an order, and the power-on items separately. The video presents three stages, which follow the source's own description: power-on (sequencing, ramp-up, clock stabilization, reset delay) → the reset vector in the vector table → startup code, then `main()`. Within the startup code the jobs stay unnumbered. No vendor's startup sequence is claimed.
10. **"One microsecond"** is the source's number. It is a figure of speech for "instantly", not a measured value, and is said that way.
11. **The interview framing** is dropped: the question is asked plainly as one worth being able to answer. What the source says it "looks for" becomes the answer itself (S10.1, S10.3). The electrical engineer's bonus question becomes S10.4 without the person.
12. **The optimization quotation** (p. 16) is a well-known line attributed to a named computer scientist. Its principle is the source's own text and stays (S8.5). Whether the quotation appears is a decision (Appendix D).
13. **People named:** none on screen or in the voice. The author, the person thanked for the question, and the authors in Further Reading are not mentioned.
14. **No arithmetic** in the source itself. The one number it gives is A.10's. The few exact things the animations need are in A.18.
15. **Source wording kept, not shown as quotations:** only the definition (S0.2) and "get out your crystal ball" (S7.2) are given as the source's words; everything else is paraphrased.
16. **Illustrations in the animations, not from the source.** Each is labelled on screen:
    - the x-ray view of the devices and the desktop's motherboard (S0-1, S11-1); the server rack and the 8-bit board (S0-2);
    - the job card *heat food for a set time* and the exploded motherboard (S1-1); the pulse trains, the stretched comparison pulse and the deadline window (S1-2);
    - the whale's path, its four module lights, the satellite panel and the *LEAD FAULT: CHECK SENSOR* banner (S1-3);
    - the unreadable image on the laptop and the packet (S2-1); the C++ feature cabinet (S2-2); the living room, the factory floor and the car (S3-1); the rule card and the six pulling weights (S3-2);
    - the stethoscope and the greyed debug features (S4-1); the code card, the tweezers and the flattening clock (S4-2); the address `0x0800_01A4` (S4-3, A.19); the puzzle-tab connector and the drawer of probes (S4-4); the pulse widths and the bug that appears when logging is removed (S4-5);
    - the tanks and their levels (S5-1, S5-2); the crank and the serial frame (S5-3, A.17);
    - the two-layer board, the smoke and the knowledge card (S6-1); the factory grid and the odd board (S6-2); the town, the paper stack and the device in the caldera (S6-3);
    - the moving flag and the 99 % bar (S7-1); the key and lock, and the futures in the crystal ball (S7-2); the jigsaw and its cracks (S8-1); the ripple (S8-2); the gift, the swelling price tag and the test page (S8-3); the day counter, the aged card and the placeholder comment (S8-4); the function bar chart (S8-5);
    - the desk, the receipt printer and its strip (S9-1); the five hits and the enclosure (S9-2); the snap-off programmer section and the accordion of layers (S9-3); the cliff, the dot plain and the dolly zoom (S9-4);
    - the fog (S10-2); the compiler/init-code tags (S10-3); the scope traces and the jitter (S10-4); the chips' job labels (S11-1).
17. **The serial frame for `A` (S5-3).** `A` is `0x41`, binary `0100 0001`. Sent least significant bit first, the data bits are `1 0 0 0 0 0 1 0`. With the common 8-data-bit, no-parity, one-stop-bit framing, the line idles high, the start bit is low and the stop bit is high. The frame on screen is: idle high, start 0, data `1 0 0 0 0 0 1 0`, stop 1, idle high. The source does not describe serial framing; this is the video's own example, labelled *for example*, and the voiceover says only "one bit at a time".
18. **Exact things to produce by script before building:**
    - the three identical pulse trains and the one stretched pulse, so that the `difference` blend is exactly black where they agree (S1-2);
    - the serial frame of A.17 as a step waveform, one equal-width step per bit (S5-3);
    - the cursor's address sequence, one address per instruction, reaching the breakpoint's address on the right line (S4-3);
    - the seeded jitter that decays to a clean square wave (S10-4), with `random()` seeds so that every render is the same.
19. **The example address.** `0x0800_01A4` is invented, in the style of an address in a small chip's flash. It is labelled *for example* and is not claimed for any particular processor. The underscore is only for readability on screen.
20. **The snap-off programmer (S9-3).** Some development boards carry their programmer on a section that can be broken off; others do not. The label says *some development boards*, and the voiceover says only what the source says: a custom board usually removes the programming and debugging hardware.

## Appendix B: Pronunciation lexicon (ElevenLabs)

| Written | Say | Narration spelling |
|---|---|---|
| JTAG | JAY-tag | "jay-tag" |
| SWD | S-W-D | "S W D" |
| GCC | G-C-C | "G C C" |
| GNU | g'NOO | "the GNU tools" (pretest; must not be read "G N U") |
| ICE | in-circuit emulator | "in-circuit emulator" (never "ice") |
| HAL | hardware abstraction layer | "hardware abstraction layer" first, then "H A L" |
| RTOS | AR-toss | "real-time operating system" first, then "R-toss" (pretest) |
| `printf` | print-eff | "print F" |
| `cstart` | see-start | "C start" |
| `main()` | main | "main" |
| `argc`, `argv` | arg-see, arg-vee | "arg C", "arg V" |
| `i++` | i plus plus | "i plus plus" |
| RAM, ROM | ram, rom | "ram", "rom" |
| I/O | I-O | "I O" |
| 8-bit | eight-bit | "eight-bit" |
| µs | microsecond | "one microsecond" |
| Raspberry Pi Pico | PEE-koh | "Raspberry Pi Pico" (pretest) |
| caldera | kal-DAIR-uh | "caldera" |

## Appendix C: Build plan

The Remotion pipeline of *The Easy Part*:
- the project in `products/not-a-computer/video/`, copied from `products/the-easy-part/video/`, with the kit's `useS` fix (fixed `fps = 30`) carried over;
- the GPU effects (`@remotion/effects`, through `<HtmlInCanvas>`) and `<CameraMotionBlur>` tested once each in this project before the storyboard, since they cost the most to render (`REMOTION_GUIDE.md` §10); try `chromiumOptions: {gl: 'angle'}` if software WebGL is too slow;
- the script as data with `{cue}` marks and `<gap 4>` at the three pause beats;
- timing, then storyboard stills, then narration (v2 experiments, v4 final), STT check, render, meta and thumbnail;
- a deck page, a viewer entry in `viewer/catalog.py` (beside the *Purpose-Built* entry for the same book, or as its own chapter entry; Appendix D), and a `VIDEO_INDEX.md` row.

**Storyboard built (2026-12-08):** `video/src/script.mjs` (+ `script/p1–p3.mjs`), scenes in `video/src/scenes/a–f.tsx`, shared pieces in `video/src/motifs.tsx`; 36 scenes, 204 stills, estimated 19:00 with bumpers, at `storyboard/index.html`. Changes from the animation notes made while building:
- S0102: the difference blend leaves thin antialiased outlines where the runs overlap;
- S0201: the vendor tag became a footer line under the diagram;
- S0202: the C++ compiler's feature drawers are placeholder bars, with only the missing features named;
- S0405: the `printf` line is in the code from the start, highlighted when it is added;
- S0502: the fluid is "what's left", so it flows code space → cycles → power;
- S0602: the tiled board becomes a plain grid once it settles (`tile` mirrors its content);
- S0702: the key's "turn" is shown by the key flattening;
- S1002: the fog edge is a gradient overlay, not a mask (a mask around `HtmlInCanvas` fails to paint);
- S1003: which startup jobs belong to the compiler and which to init code is labelled "for example";
- S1101: the on-screen recap lines are shortened from the voice.

**Video built (2026-12-08):** narrated in Clyde's voice (v2 test, then `eleven_v4` final; the Scribe check, `video/tools/stt.mjs`, found only spelling differences such as JTAG and C++), and rendered to `out/not-a-computer.mp4` (16:56, 1920×1080, 199 MB), with `out/chapters.txt`, `out/not-a-computer.srt` and `out/thumbnail.png`. The deck page is `deck/index.html`; the viewer lists it in Purpose-Built, Chapter 1, beside *Made for One Job*.

## Appendix D: Decisions

- **Title.** *Not a Computer* is a working title, from the source's "things like microwaves and automobiles that run software but aren't computers". Alternatives: *Before Main*; *The Prototype Is Not the Product*; *Get Out Your Crystal Ball*. (*Made for One Job* is taken by the older video on this chapter.)
- **Relation to *Made for One Job*.** Both cover the same chapter. This one is standalone and does not say "video 1 of 11". Keep both in the viewer, or let this one replace the older one there? Recommended: keep both, with this one listed as the newer version.
- **The optimization quotation.** Leave it out (recommended: it names a person, and the principle is already in the voice), or show its short famous line, attributed, as a card in S8.5.
- **Maker-board names.** Say "an Arduino or a Raspberry Pi Pico" once (recommended: they are products, and they make the scene concrete), or say only "a maker board".
- **`Source.c` or `source.c`.** The figure has `Source.c`. Recommended: keep it as drawn, since it is a label in a diagram, not code.
- **Pause beat 3** has a list for an answer. If a countdown feels wrong for "name as many as you can", it becomes a plain question in S10.3, and a pause could move to S1.3 instead: *a tag on a whale and a heart monitor each detect a fault; which should keep going, and which should stop?*
- **Length.** About 17–18 minutes. If time is short, cut in this order:
  1. S3.2 merged into S3.1 (~20 s);
  2. S4.4's list of names cut to two (~15 s);
  3. S6.2 cut to one line (~15 s);
  4. S8.1's list of stages cut (~15 s);
  5. S9.2 cut to one line (~20 s);
  6. S10.4 folded into S10.3 (~25 s).

## Appendix E: Coverage of the source

| Source part | Outline beats |
|---|---|
| p. 11 what "embedded" means to different people; microwaves and cars; the definition | S0.1–S0.2 |
| p. 11 narrower mission; hardware constraints (slower CPU, less memory, certain speeds, some peripherals) | S1.1 |
| p. 11 deterministic, real-time | S1.2 |
| p. 11 fault-tolerant, graceful degradation (satellite, whale tag); fail clearly (heart monitor) | S1.3 |
| p. 11 the field is not backward, different problems | S1.3 |
| p. 11 the personal opening, maker movement, why interview questions | not used (no people) |
| p. 12 cross-compilers, vendors, GCC | S2.1 |
| p. 12 C and C++; C++ subsets; other languages | S2.2 |
| p. 12 object-oriented design in any language; the system as an object; not strictly; language less important | S3.1–S3.2 |
| pp. 12–13 cross-debugger, debug interface, JTAG, cost of debug support, subsets; Figure 1-1 | S2.1, S4.1 |
| p. 12 breakpoints in loaded code; hardware breakpoints in flash; only a few | S4.2, pause 1 |
| p. 12 timing changes while debugging | S4.5 (Appendix A.2) |
| p. 13 the probe's names; processor-specific; costs | S4.4 |
| p. 14 `printf` debugging, timing; make it debuggable | S4.5 |
| p. 14 the five resources; trades; limited supply | S5.1–S5.2, pause 2 |
| p. 14 cross-debugging, bring-up, damage, learning the hardware | S6.1 |
| p. 14 manufacturing | S6.2 |
| p. 14 the field: homes, critical products, calderas | S6.3 |
| pp. 14–15 change; infrastructure; development rarely complete; purpose-built resists change; crystal ball | S7.1–S7.2 |
| p. 15 jigsaw with a time dimension | S8.1 |
| p. 15 modularity, encapsulation, loose coupling; where to cut; sensor X and channel Y | S8.2 |
| p. 15 testing; bugs as gifts | S8.3 |
| p. 15 comments; `i++`; future-you | S8.4 |
| p. 16 optimize last; measure; the quotation | S8.5 (quotation: Appendix D) |
| p. 16 prototype is not the product; forgotten tasks | S9.1 |
| p. 16 why custom boards | S9.2 |
| p. 16 what a custom board loses and gains | S9.3 |
| p. 16 the chasm; smaller, faster, cheaper | S9.4 |
| p. 17 Further Reading | not used |
| p. 18 hello world; command-line argument; header, arguments, compiler errors | S10.1 |
| p. 18 before `main()`: startup code and its jobs; implicit and explicit; vector table, reset vector | S10.2–S10.3, pause 3 |
| p. 18 power sequencing, ramp-up, clock stabilization, reset delay | S10.4 |
| p. 18 the typing note; the person thanked | not used |
