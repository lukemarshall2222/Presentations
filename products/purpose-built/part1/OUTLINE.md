# Made for One Job
### What makes a system embedded, why its software is hard to build, and the habits that make it easier
*An explainer for the introduction of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.), PDF pp. 11–18 (printed pp. 10–17). Facts, code and corrections are the series outline's (`products/purpose-built/OUTLINE.md`, Part 1 and its Check notes); the extracted text with page markers is `products/purpose-built/source/part1.md`. Nothing was compiled or run.*

A rendered video (Remotion, 1920×1080) of 28 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 28 files `F01.mp3` … `F28.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title band *Purpose-Built · video 1 of 11* and the old end card are dropped, and nothing says "part", "series" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; tags like *[pp. 12–14]* are production notes only. The recorded voice refers only to things inside this video (Appendix D).
- **No people beyond what is already recorded.** The voice names no person. The roles it mentions (a programmer who writes server code, someone who writes code for eight-bit chips, future you) are never drawn as figures: each viewpoint is an object icon (a server rack, an 8-bit chip). The bees, the hive and the smoker are plain flat icons; there is no keeper figure, only the keeper's tools. Products the voice names (Arduino, Raspberry Pi Pico) are drawn as a generic maker board with no logo.
- **Forward references are dropped** on screen. The voice makes none outside the video ("The interesting part comes next", F25, points at F26).
- **Code and facts exactly as the series outline has them,** with its corrections applied: the debugger, not the processor, writes the stop-here instruction (F09); the timing change is not tied to the breakpoint comparator (F12); "often just two" hardware breakpoints and "commonly missing" C++ features stay hedged; no sizes are given for the five resources; the one source code line is `i++; // increment the index`; the hello-world program is the video's own, checked by reading. Anything drawn that is not from the source is labelled: the loop and its addresses (*illustration*, *example addresses*), the parts catalogue, the C++ feature samples, the function names in the time bar (*for example*), the bee pictures (*illustration*). Appendix A lists them.
- **The voiceover is fixed.** Same 28 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (14.08 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "server" (15.60 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S3.3, F10; S4.3, F15; S8.2, F26), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what the processor does at a breakpoint, why flash refuses the write, what a hardware breakpoint compares, which resource pays for which, what a module boundary leaves free to change, what has to happen before `main()`. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S6-3 lifts S6-2's frame out; S9-1 recalls S0-2, S3-1, S4-1, S6-2, S8-2 and S8-3).
  - **The metaphor world of this video is a beehive:** each bee does one job; the hive has hard walls and a fixed number of cells; memory and resources are comb, built only as far as the job needs; the processor is a worker bee walking the code cells; flash cells are capped with wax; guard bees check everyone who passes; a hive behaves differently when it is opened and smoked; frames hang with bee space between them so one can lift out alone; a swarm carries what the colony made out into the world; the forage moves with the seasons; wild comb is built to fit its hollow; a bee must warm its flight muscles before it can fly. Plain diagram motion (the build-and-debug panels, a code card, a waveform, a stack of layers) needs no metaphor. Nothing is borrowed from the other worlds of this series (an orchestra, plumbing, a pharmacy, an archaeological dig, a cockpit, a pipe organ, a pinball machine, a watermill, a switchboard, a ferris wheel) or from the taken worlds of earlier videos.
  - Nothing repeats the devices of *Not a Computer*, the standalone video on the same pages: no x-ray bar, split screen, exploded view, stethoscope, tweezers, padlock bounce, drum of names, puzzle-tab connector, glass tanks or communicating vessels, crank, letter-`A` serial frame, tile-and-scanner factory, landscape pan, road map with a hopping flag, key and lock, crystal ball, ring of stage labels, ripple, ribbon-untying gift box, page turn, typewriter, shine on a bar chart, receipt printer, perforated break-off, dolly zoom, code morph, fog, rewinding trail or motion-blurred switch. Nor the signature devices of earlier videos (conveyors, staircases, lidded boxes, claim tickets, *VERIFIED* stamps, x-ray passes, exploded 3D views, split screens, card flips, onion skins, crumpling, label makers, torn-off calendars, sorting bins). Pass and fail marks are the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text under 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `tvSignalOff` (S2-3, F07): a TV sitting on colour bars until the remote's message arrives: from outside, the whole device is an object the larger system knows only by its messages;
    - `scanlines` (S3-1, F08): the cross-debugger's view of the running chip, drawn as a scanned feed: you see inside only through the wire, never directly;
    - `magnify` (S3-4, F11): a loupe over the address comparison at the moment of the match: the one comparison that halts the chip;
    - `shrinkwrap` (S7-1, F22): the working prototype, loose wires and all, wrapped tight for shipping as it is, until "Not quite" splits the wrap;
    - `fisheye` (S7-3, F24): the view from the desk, where one unit looms and a million in the field squeeze into the rim, relaxing to show the chasm;
    - `evolve` (S8-2, F26): the shaft under `main()` uncovered one layer at a time, downward, as the answer goes further back.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `interpolateColors`, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:02.0 of recorded speech (902.05 s over 28 frames, including the three 4 s pauses), about **15:20** with ~0.65 s per scene for tails and gaps. 10 sections, 28 slides. |
| **Assumed audience** | A programmer who can read C (variables, functions, pointers, `#include`, `printf`) and wants to write software that runs on a microcontroller: an application or server programmer new to hardware, or a hardware person new to software design. No electronics beyond "a voltage is high or low". |
| **Thesis** | An embedded system is a computerized system purpose-built for its application. That one idea explains what makes its software hard: hardware cut to the job, software that may have to be deterministic, real-time, fault-tolerant or quick to stop, code built on one machine and run and debugged on another, five resources always short, a life in the factory and the field, and change as the hardest constraint. The answer is ordinary discipline (modules behind interfaces, tests early, optimisation last) plus knowing what happens long before `main()`. |
| **One-line answer** | Built for one job, it has to be designed to survive the next one, starting long before `main()`. |

**Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears):**
- **Embedded system:** a computerized system that is purpose-built for its application (word for word on screen).
- **Deterministic** (exactly the same, every time); **real-time** (always reacting to an event fast enough); **fault-tolerant** (degrading gracefully); **fail loudly** (stop at the first sign of trouble, and say so). As the source defines them in its parentheses, never stricter.
- **Cross-compiler**, **linker**, **image**, **target**, **code space**.
- **Cross-debugger**, **debug interface** (*JTAG or SWD*), **hardware support for debugging (limited resources)**, **debug probe** (also *programmer*, *in-circuit emulator (ICE)*, *JTAG adapter*), **serial port terminal**.
- **Breakpoint**, **RAM**, **flash (read-only)**, **hardware breakpoint**, **program counter**.
- The five resources: **memory (RAM)**, **code space (ROM or flash)**, **processor cycles**, **power**, **peripherals**; **I/O lines**.
- **Board bring-up**, **the field**, **infrastructure** (logging, tests, an update path).
- **Modularity**, **encapsulation**, **loose coupling**, **subsystem / module**, **interface**.
- **Maker / development board**, **custom board**, **firmware update**, **watchdog**, **hardware abstraction layer (HAL)**, **RTOS**.
- **Startup code** (`start` / `cstart`), **stack**, **exception vectors**, **vector table**, **reset vector**, **power sequencing**, **clock stabilisation**, **reset delay**.

**Notation on screen:**
- **Words in Figtree, code, addresses and register values in JetBrains Mono** (ligatures off).
- **Code** on a code card with a role gutter: blue for application code; the one source line `i++; // increment the index`; the video's own loop and hello-world program (Running examples). Addresses in hex with a `0x` prefix, captioned *example addresses*.
- **No numbers for the resources:** no sizes, speeds or prices anywhere; rows and cells show *more* or *less*, never how much.
- **Product names are not drawn.** The maker board is generic; the C++ samples are captioned *for example*; the function names in S6-4 are captioned *for example*.
- **Never more than ~4 lines of prose** on screen at once. Lists build one item at a time.

**Spoken forms (as recorded):** `source.c` is said "source dot C"; GNU and GCC "G-N-U", "G-C-C"; C++ "C plus plus"; JTAG "jay-tag"; SWD "S-W-D"; RAM and ROM "ram" and "rom"; `printf` "print-f"; LED "L-E-D"; HAL "hal"; RTOS "R-toss"; `cstart` "c-start"; `main()` "main". On screen they are written in their usual forms. Appendix B lists them.

### Visual language
- **The series palette and roles** (`products/purpose-built/OUTLINE.md` §11), fixed throughout:
  - **ground** #16181d, warm paper-white text, dim ink for captions and hairlines;
  - **blue** #6aa9ff: software you write (code, modules, the application, the one-line jobs);
  - **teal** #5ec4b6: interfaces and abstraction layers (the debug interface, the HAL, module rails, the remote's message line);
  - **slate** #9aa3b5: hardware bodies (the microcontroller, boards, chips, the probe), with **copper** #e08a5b pins, wires and traces;
  - **lilac** #b39dff: registers and bits (the hardware-breakpoint registers, addresses in hex);
  - **gold** #ffbf5e: signals and time (waveforms, the scope, the program counter's position, cycles, the supply ramp);
  - **rose** #ee8fd8: interrupts and events (the STOP tile, the exception-vectors chip, the vector table, an event mark);
  - **green** #5fd99a ✓ and **red** #ff6b6b ✗: results, faults, bugs, always with a mark or a word, never colour alone.
- **Beehive colours, used only for the hive's own parts:** **wax** #e9d8a6 (comb walls, wax caps, frames, the hive body) and **honey** #d9a441 (the fill of comb cells in the resource rows, the bees' bodies, with slate wings). Wax means "built and fixed"; honey means "in use". They never stand for a role colour.
- **Drawing:** flat, thin-outlined icons; bees are small rounded icons with two wing ovals and no face; no textures, no logos, no figures.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with labelled copper pins, the device the software lives on. In S1-1, S4-3, S5-1, S7-1, S7-2 and S7-3.
2. **The two panels.** The computer-and-target picture, redrawn fresh with the source figure's labels and arrow directions: a paper-white panel *your computer* at left, a slate panel *embedded processor* at right. The build path is born in S2-1; the debug rows in S3-1; the debug interface returns in S3-2 and S3-3; a thumbnail in S9-1.
3. **The comb.** Memory and resources drawn as hexagonal cells, ending at a hard wax wall: the hive's fixed space. Code space receives the image in S2-1; the processor bee walks code cells in S3-2 to S3-4; the five resource rows are built in S4-1 and traded in S4-2 and S4-3; small in S5-2, S7-3 and S9-1.
4. **The scope panel.** A dark panel with a faint grid where signals are drawn in gold: S1-2 (the four software constraints), S3-5 (the hive's departures), S4-3 (the serial signal made in software), S8-2 and S8-3 (power-on).
5. **The countdown ring.** Top-right, empties over exactly 4 s, on the three pause beats only (S3.3, S4.3, S8.2).

### Running examples
- **The six objects** (S0-1, S0-2): a microwave, a car, a phone, a whale with a tag on its back, a satellite, a heart monitor. The whale tag and the heart monitor carry the software constraints (S1-2).
- **The loop** (S3-2 to S3-4; the video's own illustration, as in the old deck):
  ```c
  for (;;) {
      value = read_sensor();
      update_display(value);
  }
  ```
  with example addresses `0x01A0`, `0x01A4`, `0x01AC`, `0x01B4`, one per line. The breakpoints sit at `0x01A4` and `0x01AC`; the third, refused, at `0x01A0`.
- **The five resources** (S4): memory (RAM), code space (ROM or flash), processor cycles, power, peripherals, each a row of comb.
- **The maker board on the desk** (S7): it already works; the prototype is not the product.
- **Hello world** (S8-1), the video's own program (the source asks the question but gives no code), checked by reading:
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
  Run as `./hello` (prints `Hello, world!`) and `./hello there` (prints `Hello, there!`; *there* is a placeholder word, not a name).

### Pause beats (4 s countdown ring each)
1. **S3.3, a breakpoint in flash** (F10, gap 10.61–14.60 s). *Your code runs from flash. Can the debugger set a breakpoint by writing stop-here into it?* *(No. Flash can't be patched the way RAM can, so the stop-here trick doesn't work. S3-4 shows what the chip does instead: a hardware breakpoint register, compared with every address, and only a few of them, often just two.)*
2. **S4.3, no serial port** (F15, gap 10.45–14.45 s). *This chip has timers, a converter and plain I/O pins, but no serial port, and your product needs one. What can you spend to get it anyway?* *(Pins and processor time: the source's own words, I/O lines and processor cycles. The software wiggles two I/O lines itself, bit by bit, to make the serial signal. It works, but it eats cycles meant for something else.)*
3. **S8.2, before `main()`** (F26, gap 5.72–9.72 s). *Before `main()` runs, what has to happen? Name as many steps as you can.* *(Startup code, often called `start` or `cstart`: it sets up the stack, gives variables their starting values, sets the exception vectors so interrupts have somewhere to go, initialises critical peripherals and runs any C++ constructors; some comes with the compiler, some is your own init code. Before that, the processor read its vector table, where the reset vector points to the startup code. Before any of that, the power came up, the clock settled, and the processor came out of reset. Any of these counts as a good start.)*

---

## S0. Cold open (~0.9 min) *[p. 11]*

**S0.1: Is any of these a computer?**
- A microwave, a car, a phone, a tag on the back of a whale, a satellite, a heart monitor: every one runs software on a small chip inside. Is any of them a computer?
- To a programmer who writes server code, even a phone counts as embedded. To someone who writes code for tiny eight-bit chips, a phone has an operating system, so it hardly seems embedded at all.
- Two programmers, two answers: skip the technology and look at the job.

*Voiceover (recorded, F01, 31.92 s; cues s1 7.76 · s2 14.08 · s3 18.96 · s4 26.80):*
> A microwave. A car. A phone. A tag on the back of a whale. A satellite. A heart monitor. {s1} Every one of these runs software on a small chip inside. But is any of them a computer? {s2} Ask a programmer who writes server code, and even a phone counts as embedded. {s3} Ask someone who writes code for tiny eight-bit chips, and a phone has an operating system, so it hardly seems embedded at all. {s4} Two programmers, two answers. So skip the technology, and look at the job.

*Animation, slide S0-1 · Is any of these a computer?*
- The six objects (running example) set as flat icons in a row across the upper half, one per word: on "microwave." (0.28 s), "car." (1.36 s), "phone." (2.32 s), "whale." (4.40 s) (the tag a small dot on its back), "satellite." (5.36 s) and "heart" (6.48 s).
- s1 (7.76 s): on "chip" (10.24 s) a small slate chip with copper pins appears inside each icon, its light blinking once; on "computer?" (12.80 s) a grey *?* sets over the row.
- **The device: the same phone on two yardsticks.** s2 (14.08 s): on "server" (15.60 s) a server-rack icon sets lower left beside a tall vertical yardstick ruled in server racks; a copy of the phone slides against it and measures a sliver of the first mark, and on "embedded." (17.84 s) the yardstick's reading lights, *embedded*. s3 (18.96 s): on "eight-bit" (20.96 s) an 8-bit chip icon sets lower right beside a second yardstick ruled in chips no bigger than itself; a second copy of the same phone slides against it and runs off the top of the scale. On "operating" (23.16 s) an *OS* badge lights on that phone, and on "hardly" (24.68 s) its reading, *hardly embedded*.
- s4 (26.80 s): on "two" (28.00 s) the two readings pulse once together. On "technology," (29.84 s) both yardsticks fade; on "job." (31.36 s) a single word sets under the row of six: *the job?*

**S0.2: Purpose-built**
- A definition that skips the haggling over technology: **an embedded system is a computerized system that is purpose-built for its application.**
- The microwave, the whale tag, the heart monitor: each one is built around a single job.
- That one idea explains almost everything that makes this kind of software hard to write. Title: *Made for One Job*.

*Voiceover (recorded, F02, 23.20 s; cues s1 9.12 · s2 15.44):*
> Here's a definition that skips the haggling over technology. An embedded system is a computerized system that is purpose-built for its application. {s1} The microwave, the whale tag, the heart monitor: each one is built around a single job. {s2} That one idea, purpose-built, explains almost everything that makes this kind of software hard to write. Let's see how.

*Animation, slide S0-2 · Purpose-built*
- On "An" (3.68 s) the definition writes itself in the centre, word by word as it is said, *purpose-built* in blue on "purpose-built" (6.80 s), and complete on "application." (8.20 s).
- **The device: a long list collapsing to one line.** s1 (9.12 s): under the definition, the microwave sets at left on "microwave," (9.32 s), the whale tag in the middle on "whale" (10.24 s) and the heart monitor at right on "heart" (11.32 s). Under each hangs a tall grey list of what a general-purpose computer does: *browse · edit · play · compile · chat · …* (*illustration*). On "single" (14.08 s) each list collapses upward into one line: *heat food* · *track the whale* · *watch the heart* (*for example*); on "job." (14.48 s) the three lines turn blue.
- s2 (15.44 s): on "purpose-built," (16.88 s) the blue word lifts out of the definition and grows into the title, **Made for One Job**, the three one-line jobs settling under it; on "hard" (20.96 s) a small subtitle, *what makes this software hard to write*. The title holds through "how." (22.80 s).

---

## S1. Narrow job, tight limits (~1.0 min) *[p. 11]*

**S1.1: The hardware is cut to fit**
- A purpose-built system has a narrower job than a general-purpose computer, so there's less support for anything outside that job.
- The processor might run slower, to save battery. It might have less memory, because memory costs money on every unit.
- Processors only come in certain speeds, with certain peripherals: you pick the one that fits, and live with what it leaves out.

*Voiceover (recorded, F03, 24.96 s; cues s1 9.84 · s2 12.96 · s3 17.28):*
> Start with the hardware. A purpose-built system has a narrower job than a general-purpose computer, so there's less support for anything outside that job. {s1} The processor might run slower, to save battery. {s2} It might have less memory, because memory costs money on every unit. {s3} And processors only come in certain speeds, with certain peripherals. You pick the one that fits, and live with what it leaves out.

*Animation, slide S1-1 · The hardware is cut to fit*
- On "hardware." (0.72 s) the board (recurring 1) sets centre-left. On "narrower" (3.52 s) a thin gold outline, *the job*, closes tight round it; on "general-purpose" (4.80 s) a much larger faint outline, *general-purpose computer*, appears round that, and on "outside" (8.16 s) it dims away: *less support for anything outside the job*.
- s1 (9.84 s): on "slower," (11.04 s) the chip's clock dial winds back a few notches; on "battery." (12.00 s) a battery icon beside it gains a bar.
- s2 (12.96 s): on "memory," (13.76 s) the memory strip is drawn short; on "money" (15.60 s) a coin sets on it, and on "every" (16.16 s) a column of coins stacks up behind it, one per unit built (*illustration*, no amounts).
- **The device: a parts catalogue where a chip comes whole.** s3 (17.28 s): on "processors" (17.68 s) a catalogue grid slides in at right (*illustration*): columns *slower · faster*, rows of peripheral sets, each a short row of copper-pinned blocks (*timer · ADC*, *timer · ADC · GPIO*, *timer · serial · GPIO*). On "speeds," (19.20 s) the job's needs hover over it as a gold dashed outline that matches no single cell. On "pick" (21.92 s) the nearest cell that covers most of it lights and slides into the board. On "live" (23.44 s) the blocks the job didn't ask for grey out inside it, and on "out." (24.48 s) the one block the job wanted and the chip lacks shows as a dashed gap: *live with what it leaves out*.

**S1.2: The software has limits too**
- The software may have to be deterministic, exactly the same every time; or real-time, always reacting to an event fast enough.
- It may have to be fault-tolerant: a satellite or a whale tag can't be serviced, so when one part fails the rest keeps going, degrading gracefully.
- Or the opposite: stop at the first sign of trouble and say so clearly; a heart monitor should never fail quietly. None of this makes the field backward; the most interesting work sits between the hardware and the application.

*Voiceover (recorded, F04, 37.44 s; cues s1 2.40 · s2 7.28 · s3 11.60 · s4 21.28 · s5 29.36):*
> The software has constraints too. {s1} It may have to be deterministic: exactly the same, every time. {s2} Or real-time: always reacting to an event fast enough. {s3} It may have to be fault-tolerant. A satellite or a whale tag can't be serviced, so when one part fails, the rest keeps going, degrading gracefully. {s4} Or the opposite: stop at the first sign of trouble, and say so clearly. A heart monitor should never fail quietly. {s5} None of this makes the field backward. It solves different problems, and the most interesting work sits between the hardware and the application.

*Animation, slide S1-2 · The software has limits too*
- On "constraints" (0.96 s) four lanes set across the lower half, the first two on the scope panel (recurring 4).
- s1 (2.40 s): on "deterministic:" (3.32 s) a task's gold trace draws in lane 1. On "same," (5.44 s) a second run draws in a lighter gold and lands exactly on the first; on "time." (6.40 s) a third run lands on it too: three runs, one line.
- s2 (7.28 s): on "event" (9.96 s) a rose event mark drops into lane 2 and a gold bar beside it starts to shrink: the time allowed. On "fast" (10.32 s) the response mark lands while the bar is still part full: *fast enough*.
- **The device: the comb working round a dead patch.** s3 (11.60 s): on "satellite" (13.84 s) and "whale" (14.72 s) the two icons set above lane 3, and on "serviced," (15.84 s) a grey tag, *no one can reach it*. In lane 3, a small patch of comb with three bees at work on it (*illustration*). On "fails," (17.68 s) three of its cells go dark with a red ✗; on "keeps" (18.72 s) the bees route round the dead cells and carry on; on "degrading" (19.68 s) the honey in the rest drops a shade: *degrading gracefully*.
- s4 (21.28 s): on "stop" (22.48 s) the heart monitor in lane 4 freezes its trace; on "clearly." (25.28 s) a red banner fills its screen, *STOPPED: CHECK THE LEADS* (*illustration*). On "quietly." (28.16 s) a dim copy beside it with a flat trace and no banner takes a grey strike: *never fail quietly*.
- s5 (29.36 s): on "different" (32.08 s) the four lanes compress upward. On "between" (35.28 s) a strip draws across the bottom: slate *hardware* at left, blue *application* at right, and a gold-edged gap between them, which widens a little on "application." (36.48 s): *the piece between*.

---

## S2. Built here, runs there (~1.6 min) *[p. 12]*

**S2.1: A cross-compiler**
- You write `source.c` on your computer; a cross-compiler and linker build it into an image for the target processor.
- You load that image across, into the target's code space. Your own computer can't run that image: built here, runs there.
- Vendors usually sell a cross-compiler or list the ones that work; many larger processors use GNU tools such as GCC.

*Voiceover (recorded, F05, 28.32 s; cues s1 3.04 · s2 5.88 · s3 8.04 · s4 10.80 · s5 14.96):*
> Here's the first odd thing about building one. {s1} You write source dot C on your computer, {s2} and a cross-compiler and linker build it {s3} into an image for the target processor. {s4} Then you load that image across, into the target's code space. {s5} Your own computer can't run that image: it's built here, and runs there. Vendors usually sell a cross-compiler or list the ones that work, and many larger processors use G-N-U tools such as G-C-C.

*Animation, slide S2-1 · A cross-compiler*
- On "odd" (0.96 s) the two panels (recurring 2) set: *your computer* (paper-white outline) at left, *embedded processor* (slate, copper pins) at right. Inside the chip, *code space* is an empty patch of hexagonal cells (the comb, recurring 3).
- s1 (3.04 s): on "source" (3.60 s) a blue file, `source.c`, appears in the left panel. s2 (5.88 s): on "cross-compiler" (6.20 s) an arrow draws into a box, *cross-compiler and linker*.
- s3 (8.04 s): on "image" (8.40 s) a down arrow draws to *image for the processor*. The image is drawn as a small stack of hexagonal tiles, cut to the target's cells.
- **The device: tiles cut for the target's cells.** s4 (10.80 s): on "load" (11.28 s) a thick copper arrow draws across the gap, *load code to processor*, and on "across," (12.00 s) the tiles travel along it; on "space." (14.08 s) they seat into the hex cells of code space, one by one.
- s5 (14.96 s): on "computer" (15.28 s) the laptop's own processor socket, a square, appears low in the left panel; on "run" (16.16 s) a copy of one hex tile tries to seat in it, sits crooked and takes a grey ✗. On "here," (17.84 s) the caption *built here*, on "there." (18.96 s) *runs there*. On "Vendors" (19.92 s) a small tag under the compiler box, *from the chip's vendor, or on its list*; on "G-N-U" (25.84 s) a second, *GNU tools, such as GCC*.

**S2.2: C, sometimes C++**
- Embedded compilers often support only C, or C and C++.
- Some embedded C++ compilers implement only a subset: multiple inheritance, exceptions and templates are commonly missing.
- Other languages are growing in popularity, but C and C++ remain the most common. Expect C, sometimes C++, and sometimes not all of C++.

*Voiceover (recorded, F06, 29.52 s; cues s1 5.60 · s2 7.92 · s3 17.52 · s4 20.24):*
> Next, which language. Embedded compilers often support only C. {s1} Or C and C plus plus. {s2} And some embedded C plus plus compilers implement only a subset of the language. Multiple inheritance, exceptions and templates are commonly missing. {s3} Other languages are growing in popularity, {s4} but C and C plus plus remain the most common. So expect C, sometimes C plus plus, and sometimes not all of C plus plus.

*Animation, slide S2-2 · C, sometimes C++*
- On "compilers" (2.72 s) a slate compiler box sets centre with an input slot on its left. On "C." (4.80 s) a blue `C` file feeds in and the box's lamp turns green.
- s1 (5.60 s): on "plus." (7.12 s) a `C++` file feeds in too; green again.
- **The device: three features bounced by a subset compiler.** s2 (7.92 s): on "subset" (11.28 s) the `C++` file opens into a short list of its features, all lit. Three are fed to the slot in turn, each as one line (*for example*): on "Multiple" (12.96 s) `class D : public A, public B { … };`, on "exceptions" (14.60 s) `throw`, on "templates" (15.20 s) `template <typename T>`. Each is pushed back out of the slot and dims; on "commonly" (16.24 s) a caption, *commonly missing, in some compilers*.
- s3 (17.52 s): on "Other" (17.52 s) a small third file tab, *others*, sets at the edge; on "growing" (18.56 s) it grows a little.
- s4 (20.24 s): on "remain" (21.92 s) the `C` and `C++` files settle large in front, *still the most common*. On "expect" (23.92 s) three closing tags set in a line: *C*, then *sometimes C++* on "sometimes" (25.16 s), then *not all of C++* on "not" (27.68 s).

**S2.3: The device is an object**
- The language matters less than the ideas: encapsulation, modularity and data abstraction work in nearly any language, plain C included, and give a design that's robust, maintainable and flexible.
- From outside, the whole device is itself an object in a larger system: a remote control talks to a smart TV; controllers run a factory; an airbag sensor sits inside a car.
- Design inside the device the same way, but don't follow every object-oriented rule to the letter: balance the software's goals against the system's.

*Voiceover (recorded, F07, 39.68 s; cues s1 2.88 · s2 14.32 · s3 22.00 · s4 24.00 · s5 26.96):*
> The language matters less than the ideas. {s1} Encapsulation, modularity and data abstraction work in nearly any language, plain C included, and they give you a design that's robust, maintainable and flexible. {s2} From outside, the whole device is itself an object in a larger system. A remote control talks to a smart TV. {s3} Controllers run a factory. {s4} An airbag sensor sits inside a car. {s5} So design inside the device the same way, but don't follow every object-oriented rule to the letter. Embedded systems get pulled in many directions, so balance the software's goals against the system's.

*Animation, slide S2-3 · The device is an object*
- s1 (2.88 s): a plain C module card sets at left: a file outline with its data drawn inside and three function names on its edge. On "Encapsulation," (2.88 s) the data dims behind the card's face; on "modularity" (4.00 s) the card separates cleanly from a neighbour card; on "abstraction" (5.44 s) the three function names brighten on the edge, the only way in. On "plain" (8.16 s) the tag *plain C*; on "robust," (11.24 s), "maintainable" (12.08 s) and "flexible." (13.04 s) three small words set under it.
- **The device: a TV on colour bars until the device's message arrives.** s2 (14.32 s): on "outside," (14.80 s) the module card shrinks into one blue object box, *the whole device*; on "larger" (17.68 s) a dashed frame, *a larger system*, opens round it. On "remote" (19.20 s) the box takes the shape of a remote control, and a flat TV at the right of the frame shows colour bars under `tvSignalOff`, *no signal*. On "talks" (20.08 s) a teal line draws from remote to TV with one small packet on it, and on "TV." (20.96 s) the effect's amount runs from 1 to 0 over about a second: the bars give way to a picture. The TV never sees inside the remote, only its message.
- s3 (22.00 s): on "Controllers" (22.00 s) the frame's contents change to a factory floor: a row of blue controller boxes on one teal line, which pass a packet along on "factory." (23.04 s).
- s4 (24.00 s): on "airbag" (24.16 s) a car outline with one blue box at its front, *airbag sensor*, wired to the rest of the car.
- s5 (26.96 s): on "inside" (27.60 s) the camera pushes into the sensor box: inside it sits the module card from s1. On "rule" (32.08 s) a grey card sets beside it, *every object-oriented rule, to the letter*, and on "letter." (32.64 s) a line strikes *to the letter*. On "directions," (35.44 s) three constraint tags clip to the box's edge, *power · timing · memory*; on "balance" (36.72 s) two labels settle either side of the card, *software's goals* and *system's goals*, and nothing moves after "system's." (38.88 s).

---

## S3. Debugging across a wire (~2.5 min) *[pp. 12–14]*

**S3.1: Debugged across a wire**
- A cross-debugger on your computer can stop the code, step through it, show variables and reset the processor. It talks to the target over a debug interface, often called JTAG whether or not it is that standard, or SWD. On the chip that takes hardware support, which costs resources, so some processors offer only part of it.
- The box on the wire is the debug probe, also called a programmer, an in-circuit emulator or a JTAG adapter. It's specific to a processor family, so last project's probe may not work on this one.
- Many systems also print debug messages out of a spare serial port to a terminal. On a desktop all this is one machine; here, code is built on one machine, runs on another, and is debugged across a wire.

*Voiceover (recorded, F08, 53.76 s; cues s1 2.80 · s2 25.20 · s3 38.88 · s4 45.20):*
> Debugging is split across machines too. {s1} A cross-debugger on your computer can stop the code, step through it, show variables and reset the processor. It talks to the target over a debug interface, often called jay-tag whether or not it is that standard, or S-W-D. On the chip, that takes hardware support, which costs resources, so some processors offer only part of it. {s2} The box on the wire is the debug probe, also called a programmer, an in-circuit emulator, or a jay-tag adapter. It's specific to a processor family, so last project's probe may not work on this one. {s3} Many systems also print debug messages out of a spare serial port, to a terminal on your computer. {s4} On a desktop, all this is one machine. Here, code is built on one machine, runs on another, and is debugged across a wire.

*Animation, slide S3-1 · Debugged across a wire*
- On "split" (0.80 s) the two panels (recurring 2) return, the build path of S2-1 dimmed.
- **The device: the view inside, fed down the wire.** s1 (2.80 s): on "cross-debugger" (2.96 s) a *cross-debugger* box sets in the left panel with a viewing pane in its face. The pane shows the chip's insides as a feed: one code line, two variables, the program counter, drawn with `scanlines` from "stop" (4.88 s) to just after "processor." (8.72 s). As each is named, the pane's code line halts on "stop" (4.88 s), steps to the next on "step" (5.92 s), the variables show their values on "variables" (7.20 s), and the program counter jumps back to the start on "reset" (8.16 s). The scanlines fade by about 9.4 s: the keeper only ever sees in from outside.
- On "interface," (11.92 s) a thick teal two-way arrow draws to a box in the chip, *hardware support for debugging*; on "jay-tag" (13.44 s) its label sets, *debug interface (JTAG or SWD)*, the *SWD* lighting on "S-W-D." (16.64 s). On "costs" (20.72 s) a slate tag, *limited resources*, hangs on the support box, and on "part" (24.00 s) two of its four feature rows grey out.
- s2 (25.20 s): on "probe," (27.20 s) a small slate probe sits mid-arrow, *debug probe*; its other names stack under it in grey as they are said: *programmer* on "programmer," (28.72 s), *in-circuit emulator (ICE)* on "in-circuit" (29.76 s), *JTAG adapter* on "jay-tag" (31.76 s). On "family," (34.88 s) a tag on the chip and one on the probe both read *family A*; on "last" (35.84 s) a dim second probe, *last project's, family B*, sits off the arrow and takes a grey ✗ on "work" (37.44 s).
- s3 (38.88 s): on "messages" (40.80 s) a box *running software outputs debug messages* appears in the chip; on "serial" (42.08 s) a gold one-way arrow, *serial*, draws to a *serial port terminal* box on the left, and on "terminal" (43.48 s) one line of gold text lands in it.
- s4 (45.20 s): on "desktop," (45.44 s) a small inset at the top shows one machine holding compiler, program and debugger side by side; on "machine." (47.56 s) it fades. The three paths light in turn: load on "built" (49.40 s), run on "runs" (50.80 s), debug on "debugged" (52.16 s); on "wire." (53.12 s) the teal wire stays lit.

**S3.2: A breakpoint in RAM**
- Say your code sits in RAM. You put a breakpoint on a line.
- The debugger reaches across the debug interface and writes a stop-here instruction into the code, in place of that line (the debugger, not the processor: Appendix A.1).
- When the processor gets there, it halts, and you can look around. In RAM, the debugger can simply edit the code.

*Voiceover (recorded, F09, 21.44 s; cues s1 4.24 · s2 6.48 · s3 14.16):*
> Now, breakpoints. Say your code sits in ram. {s1} You put a breakpoint on a line. {s2} The debugger reaches across the debug interface, and writes a stop-here instruction into the code, in place of that line. {s3} When the processor gets there, it halts, and you can look around. In ram, the debugger can simply edit the code.

*Animation, slide S3-2 · A breakpoint in RAM*
- On "code" (2.48 s) the loop (running example, *illustration*) sets into a row of four open hex cells inside a block labelled *RAM*, one line per cell (the comb, recurring 3). A worker bee, the processor (*illustration*), stands at cell 1. On "ram." (3.28 s) the cells' open mouths show: *open: can be written*.
- s1 (4.24 s): on "breakpoint" (4.64 s) a red dot sets beside cell 2, `value = read_sensor();`.
- **The device: the processor bee walks the cells; the debugger rewrites one.** s2 (6.48 s): on "reaches" (7.16 s) a teal arm extends from the debug interface into the RAM block, over cell 2. On "writes" (9.52 s) it lifts the line out of the open cell, and on "stop-here" (10.00 s) drops a rose *STOP* tile in its place; on "line." (13.12 s) the arm withdraws.
- s3 (14.16 s): on "processor" (14.40 s) the bee walks from cell 1 to cell 2, arriving on "there," (15.20 s), and on "halts," (15.92 s) stops dead on the STOP tile, a *halted* pill beside it. On "look" (17.04 s) the variables appear beside the cells. On "edit" (20.40 s) a caption: *in RAM, the debugger simply edits the code*.

**S3.3: Pause: a breakpoint in flash**
- Usually your code doesn't run from RAM. It runs from flash, which can't simply be rewritten.
- Pause beat: can the debugger still set a breakpoint by writing stop-here into it?
- No. Flash can't be patched the way RAM can, so the stop-here trick doesn't work.

*Voiceover (recorded, F10, 20.60 s; cues s1 14.60 · s2 14.60; gap 10.61–14.60 s):*
> But usually your code doesn't run from ram. It runs from flash, which can't simply be rewritten. Can the debugger still set a breakpoint by writing stop here into it? {s1} `<gap 4>` {s2} No. Flash can't be patched the way ram can, so the stop-here trick doesn't work.

*Animation, slide S3-3 · Pause: a breakpoint in flash*
- On "usually" (0.32 s) the four cells slide into a slate block labelled *flash (read-only)*, the bee still at cell 1. On "flash," (3.52 s) a wax cap seals each cell in turn, and on "rewritten." (5.36 s) a tag sets: *capped: can't simply be rewritten*.
- On "Can" (6.56 s) the question sets under the block, at the left: *Your code runs from flash. Can the debugger set a breakpoint by writing stop-here into it?* On "stop" (9.20 s) the teal arm hovers over cell 2 holding the STOP tile.
- Pause, 10.61 to 14.60 s: the countdown ring (recurring 5) empties in the top-right corner; nothing else moves.
- **The device: a write that reads back unchanged.** s1 and s2 (14.60 s): on "No." (14.60 s) the arm presses the STOP tile onto cell 2's wax cap; a readback line opens beside the cell and shows the cell's contents, still `value = read_sensor();`, with a red ✗ *unchanged*. On "patched" (16.28 s) the arm withdraws, still holding its tile, and a caption sets: *flash can't be patched the way RAM can*. On "trick" (19.16 s) the open RAM cells of S3-2 appear small beside the capped ones, *stop-here works only here*.

**S3.4: The hardware breakpoint**
- So the chip does it in hardware: the debugger loads the breakpoint's address into a register in the debug support, a hardware breakpoint.
- As the processor runs, it compares each address it's about to execute with that register. No match, keep going. Match, halt.
- That comparison is real hardware, so there are only a few of these registers, often just two. Set a third breakpoint in flash, and there's no register left for it.

*Voiceover (recorded, F11, 29.92 s; cues s1 2.48 · s2 8.96 · s3 18.32):*
> So the chip does it in hardware. {s1} The debugger loads the breakpoint's address into a register in the debug support: a hardware breakpoint. {s2} As the processor runs, it compares each address it's about to execute with that register. No match, keep going. Match, halt. {s3} That comparison is real hardware, and hardware costs, so there are only a few of these registers, often just two. Set a third breakpoint in flash, and there's no register left for it.

*Animation, slide S3-4 · The hardware breakpoint*
- On "hardware." (1.36 s) the capped flash cells sit at left with their example addresses beside them (`0x01A0`, `0x01A4`, `0x01AC`, `0x01B4`, captioned *example addresses*); at right, inside the chip, a *debug support* box with two empty lilac register rows, a small guard bee perched on each (*illustration*).
- s1 (2.48 s): on "address" (4.32 s) a red dot sets beside `0x01A4`, and on "register" (5.04 s) the address flies into the first register row, `bp1 = 0x01A4`, turning lilac. On "hardware" (7.60 s) the label *hardware breakpoint* sets on it.
- **The device: guards posted in the debug support, checking every step.** s2 (8.96 s): on "runs," (9.84 s) the processor bee walks the capped cells. On "compares" (10.76 s) a readout under the cells shows each address it is about to execute beside the register's: on "No" (14.64 s) `PC 0x01A0 ≠ 0x01A4 → keep going`, and the bee steps on. On "Match," (16.56 s) the readout reads `PC 0x01A4 = 0x01A4 → halt`, and `magnify` sets a loupe over that line for about two seconds, until about 18.6 s; on "halt." (17.36 s) the bee stops, *halted*.
- s3 (18.32 s): on "comparison" (18.80 s) the comparator between register and readout draws as a small slate circuit; on "few" (23.28 s) the second guard takes `0x01AC`, `bp2`, with a second red dot; on "two." (25.28 s) a caption, *only a few, often just two*. On "third" (26.48 s) a third red dot drops beside `0x01A0`; on "no" (28.44 s) it turns grey and a dashed empty slot in the debug box reads *no register left*.

**S3.5: Watching changes the timing**
- Attach a debugger, and the timing can change. Add a `printf` to send messages out of the serial port, and it changes again.
- Take the `printf` out: the timing snaps back, and a bug appears that wasn't there before. Some bugs only show up while you watch, and some only once you stop.
- So add to the list: make the software debuggable, even in a slightly hostile place, and design that in.

*Voiceover (recorded, F12, 27.20 s; cues s1 2.00 · s2 5.04 · s3 9.84 · s4 20.08):*
> There's a catch with watching. {s1} Attach a debugger, and the timing can change. {s2} Add a print-f to send messages out of the serial port, and it changes again. {s3} Take the print-f out, the timing snaps back, and a bug appears that wasn't there before. Some bugs only show up while you watch, and some only once you stop. {s4} So add to the list: make the software debuggable, even in a slightly hostile place, and design that in.

*Animation, slide S3-5 · Watching changes the timing*
- **The device: a hive that behaves differently when it is opened.** On "catch" (0.40 s) a hive body sets at left with its entrance slit facing right; foragers leave it at a steady beat, and each departure drops a gold tick on the scope panel (recurring 4) below: the task's timing (*illustration*).
- s1 (2.00 s): on "Attach" (2.00 s) the hive's lid lifts a crack and a smoker icon puffs grey smoke in; on "timing" (3.44 s) the departures slow and the ticks spread apart; on "change." (4.08 s) a dashed ghost of the first tick row stays above for comparison.
- s2 (5.04 s): on "print-f" (5.36 s) a tally board sets beside the entrance; every departure is now chalked, and each mark runs out along a gold *serial* arrow to the right. On "changes" (8.56 s) the ticks spread further.
- s3 (9.84 s): on "Take" (9.84 s) the tally board lifts away; on "snaps" (11.76 s) the lid closes, the smoke clears and the ticks snap back to the ghost's spacing. On "bug" (12.96 s) two foragers meet in the entrance at once and a red ✗ bug sets there: two ticks overlap, which never happened while the hive was open. On "watch," (17.32 s) a small caption, *some bugs only while you watch*, and on "stop." (19.40 s) a second, *some only once you stop*.
- s4 (20.08 s): on "list:" (20.80 s) a to-do card sets at right, and on "debuggable," (22.48 s) its first line writes in, *make it debuggable*. On "design" (26.16 s) a viewing panel is drawn into the hive's side wall in dashed blue, part of the plan: *designed in*.

---

## S4. Five resources (~1.4 min) *[p. 14]*

**S4.1: Five things you'll run short of**
- Purpose-built means leaving out every resource the job doesn't need, so there are five things you'll always be short of.
- Memory, the RAM your variables live in; code space, the ROM or flash that holds your program; processor cycles, how much work the chip can do; power, which on a battery means battery life; and peripherals, the hardware blocks built into the chip.
- Each one was chosen small, to make the device cheaper, smaller or longer-lasting. No sizes are given.

*Voiceover (recorded, F13, 32.16 s; cues s1 8.80 · s2 11.84 · s3 16.16 · s4 19.76 · s5 22.96):*
> Purpose-built also means leaving out every resource the job doesn't need, so there are five things you'll always be short of. {s1} Memory: the ram your variables live in. {s2} Code space: the rom or flash that holds your program. {s3} Processor cycles: how much work the chip can do. {s4} Power, which on a battery means battery life. {s5} And peripherals, the hardware blocks built into the chip. Each one was chosen small, to make the device cheaper, smaller or longer-lasting.

*Animation, slide S4-1 · Five things you'll run short of*
- On "resource" (2.72 s) a hard wax wall draws down the right third of the screen: the hive's fixed space. On "five" (5.60 s) five empty rows set across to it, an icon at the left of each.
- **The device: rows of comb built only as far as the job needs.** Each row draws out as it is named, a few hex cells and then a gap to the wall (the comb, recurring 3; no sizes). s1 (8.80 s): on "ram" (9.68 s) *memory (RAM)*, its cells taking a little honey for variables on "variables" (10.56 s). s2 (11.84 s): on "rom" (13.20 s) *code space (ROM or flash)*, its cells taking code tiles on "program." (15.12 s). s3 (16.16 s): on "cycles:" (16.72 s) *processor cycles*, its cells lighting gold one after another on "work" (17.84 s). s4 (19.76 s): on "battery" (21.04 s) *power*, its cells filled as charge. s5 (22.96 s): on "peripherals," (23.28 s) *peripherals*, its cells holding small copper-pinned blocks, *timer · ADC · GPIO*, on "blocks" (25.04 s).
- On "small," (28.32 s) the wax wall slides in until it stands close against the end of every row. On "cheaper," (29.52 s), "smaller" (30.40 s) and "longer-lasting." (31.20 s) three tags set on the wall in turn.

**S4.2: Pay for one with another**
- To some extent you can trade them.
- Spend code space to save cycles: larger code that runs faster. Or spend speed to save power: run the processor slower, and the battery lasts longer.
- To a point, you can pay for one resource with another.

*Voiceover (recorded, F14, 16.88 s; cues s1 2.48 · s2 7.36 · s3 13.52):*
> To some extent, you can trade them. {s1} Spend code space to save cycles: larger code that runs faster. {s2} Or spend speed to save power: run the processor slower, and the battery lasts longer. {s3} To a point, you can pay for one resource with another.

*Animation, slide S4-2 · Pay for one with another*
- On "trade" (1.52 s) the five rows from S4-1 sit at left, the code-space, cycles and power rows brightened.
- **The device: cells handed from one row to another.** s1 (2.48 s): on "code" (2.88 s) two more cells in the code-space row fill with code tiles, *larger code* (*for example*); on "cycles:" (4.08 s) two cells in the cycles row empty and turn green, *freed*; on "faster." (6.40 s) a curved arrow joins the two rows.
- s2 (7.36 s): on "speed" (8.08 s) the cycles row's lights slow to half their pace and its last cells grey out, *slower*; on "power:" (9.12 s) the power row's cells fill back up; on "longer." (12.64 s) a tag, *lasts longer*, and a second curved arrow joins cycles to power.
- s3 (13.52 s): on "pay" (14.80 s) both arrows pulse once; on "another." (16.16 s) a caption: *pay for one with another, to a point*.

**S4.3: Pause: no serial port**
- A chip with timers, a converter and plain input-output pins, but no serial port, and the product needs one.
- Pause beat: what can you spend to get it anyway?
- Pins and processor time: the software wiggles two I/O lines itself, bit by bit, to make the serial signal; it works, but it eats cycles meant for something else. You can trade, but every supply is still limited.

*Voiceover (recorded, F15, 34.77 s; cues s1 14.45 · s2 14.45 · s3 26.61; gap 10.45–14.45 s):*
> Here's a chip with timers, a converter and plain input-output pins, but no serial port, and your product needs one. What can you spend to get it anyway? {s1} `<gap 4>` {s2} Pins and processor time. The software wiggles two input-output lines itself, bit by bit, to make the serial signal. It works, but it eats cycles meant for something else. {s3} So you can trade, but every supply is still limited. Resource constraints are one of the most pressing challenges in embedded work.

*Animation, slide S4-3 · Pause: no serial port*
- On "chip" (0.48 s) the board (recurring 1) sets at left with its peripheral blocks as cells, named as said: *timer* on "timers," (0.96 s), *ADC* on "converter" (1.84 s), a row of plain I/O pins on "pins," (4.08 s). On "serial" (5.36 s) a dashed red empty cell, *serial?*; on "needs" (7.20 s) a product icon at the right with a cable that wants it.
- On "What" (8.48 s) the question sets centre-left: *This chip has no serial port, and your product needs one. What can you spend to get it anyway?* The pins and cycles rows from S4-1 sit beneath it.
- Pause, 10.45 to 14.45 s: the countdown ring (recurring 5) empties in the top-right corner; nothing else moves.
- **The device: a serial port made of borrowed cells.** s1 and s2 (14.45 s): on "Pins" (14.45 s) two pin cells light gold; on "processor" (15.09 s) one more cycles cell fills. On "wiggles" (17.33 s) the processor bee hops between the two pin cells, and each hop sets a line high or low; from "bit" (20.05 s) a gold square wave draws on the scope panel (recurring 4), one bit per hop (*illustration*). On "signal." (22.37 s) the dashed serial cell fills blue, *serial, in software*. On "eats" (24.17 s) a blue *update display* tile is pushed out of the cycles row and greys: *cycles meant for something else*.
- s3 (26.61 s): on "every" (28.29 s) all five rows show their wax wall, and on "limited." (29.49 s) the walls darken together. On "pressing" (32.45 s) a caption, *one of the most pressing challenges*.

---

## S5. Factory, field, change (~1.4 min) *[pp. 14–15]*

**S5.1: Bench, factory, field**
- On the bench, during board bring-up, you often can't tell whether a bug is in the hardware or the software; software can even damage the hardware, and what you learn about one board may not carry over to the next.
- In the factory, the device must be made at a reasonable cost and reproduced faithfully, and supporting that is part of the software's job.
- In the field, a consumer bug ships into millions of homes; in medical or aviation products it could be catastrophic, hence the paperwork; a monitoring unit in a volcano's caldera may never come back. Embedded software ships inside an object, and the object goes somewhere.

*Voiceover (recorded, F16, 45.20 s; cues s1 3.44 · s2 16.56 · s3 25.20 · s4 29.36 · s5 35.36):*
> Embedded software also lives a harder life. {s1} On the bench, during board bring-up, you often can't tell whether a bug is in the hardware or the software. Your software can even damage the hardware, and what you learn about one board may not carry over to the next. {s2} In the factory, the device must be made at a reasonable cost and reproduced faithfully, and supporting that is part of the software's job. {s3} In the field, a consumer bug ships into millions of homes. {s4} In medical or aviation products, a bug could be catastrophic, hence all the paperwork. {s5} And a monitoring unit in a volcano's caldera may never come back at all. Embedded software ships inside an object, and the object goes somewhere.

*Animation, slide S5-1 · Bench, factory, field*
- s1 (3.44 s): on "bench," (3.76 s) the board (recurring 1) sets on a bench line at left. On "bug" (7.12 s) a small red bug sits where a pin meets a trace; on "hardware" (7.76 s) the bug's pin-side half tints slate, and on "software." (8.72 s) its code-side half tints blue: *which one?* On "damage" (11.12 s) one pin heats from copper to red, *software can damage hardware*. On "next." (15.52 s) a second, different board slides in beside it and a notes card about the first slides off: *may not carry over*.
- **The device: a swarm that carries the bug.** s2 (16.56 s): on "factory," (16.80 s) the first board moves to the centre. On "reproduced" (20.24 s) copies peel off it one after another into a tight cluster, *made the same*, and the little red bug, never fixed, is copied onto every one. On "job." (24.28 s) a tag, *supporting this is the software's job*.
- s3 (25.20 s): on "field," (25.44 s) the cluster lifts and disperses like a swarm leaving a hive (*illustration*). On "homes." (28.32 s) most units settle into a spread of house outlines, the same bug in each: *millions of homes*.
- s4 (29.36 s): on "medical" (29.52 s) one unit settles into a hospital outline, and on "aviation" (30.24 s) one into an aircraft; on "catastrophic," (32.44 s) their bugs turn into large red ✗ marks, and on "paperwork." (34.32 s) a stack of paper grows beside them.
- s5 (35.36 s): on "volcano's" (36.72 s) a last unit settles into a volcano's caldera. On "back" (38.96 s) a dashed return path draws from it toward the bench and stops short: *it may never come back*. On "somewhere." (44.48 s) a caption: *it ships inside an object, and the object goes somewhere*.

**S5.2: The destination keeps moving**
- The hardest constraint of all is change: product goals change over a project's life, so the destination keeps moving.
- Early on you hack something together; later you build infrastructure for debugging, robustness and flexibility (logging, tests, a way to update), and each piece costs development time, RAM, code space and cycles.
- A system built for exactly one job may not bend when the job changes. Get out your crystal ball: predict which constraints will bite later, and design for the likely paths.

*Voiceover (recorded, F17, 37.04 s; cues s1 3.20 · s2 8.40 · s3 18.56 · s4 25.52):*
> The hardest constraint of all is change. {s1} Product goals change over a project's life, so the destination keeps moving. {s2} Early on, you hack something together. Later, you build infrastructure for debugging, robustness and flexibility: logging, tests, a way to update. {s3} Each piece costs development time, ram, code space and cycles, so you decide what you can afford. {s4} And a system built for exactly one job may not bend when the job changes. So get out your crystal ball: predict which constraints will bite later, and design for the likely paths.

*Animation, slide S5-2 · The destination keeps moving*
- **The device: the forage moves, and the hive grows layers.** On "change." (2.08 s) a hive sets at lower left and a field of flower patches spreads across the upper right, one patch in bloom with a flight line to it, *product goals* (*illustration*). s1 (3.20 s): on "change" (4.08 s) that patch fades and another blooms elsewhere; on "moving." (7.44 s) a third; the flight line redraws to each.
- s2 (8.40 s): on "hack" (9.36 s) a rough, uneven lump of comb is stuck inside the hive, *hacked together*. On "infrastructure" (11.92 s) neat layers begin to stack on the hive, one per word: *logging* on "logging," (15.92 s), *tests* on "tests," (16.80 s), *update path* on "update." (17.84 s).
- s3 (18.56 s): on "development" (19.68 s) a tag, *development time*, and the comb rows (recurring 3) small at lower right take one more cell each as named: on "ram," (21.00 s), "code" (21.56 s) and "cycles," (22.40 s). On "afford." (24.68 s) the top layer turns dashed: *can we afford it?*
- s4 (25.52 s): on "one" (27.20 s) the hive's entrance narrows to a single flight line; on "changes." (29.44 s) the bloom moves again and the line stretches thin. On "crystal" (31.44 s) a caption, *get out your crystal ball*. On "predict" (32.64 s) two patches that have not bloomed yet glow faintly, *likely*; on "design" (35.12 s) a dashed empty layer sets on top of the hive, and on "paths." (36.32 s) dashed flight lines run from it toward the two likely patches: *room left where change is likely*.

---

## S6. Principles (~2.0 min) *[pp. 15–16]*

**S6.1: A puzzle that keeps changing**
- Picture a jigsaw puzzle whose pieces fit only one way. Force a piece, and the picture isn't what's on the box.
- The puzzle has a time dimension: conception, prototyping, bring-up, debugging, testing, release, maintenance, and round again.
- There's no final version shipped at the end: the code has to keep fitting as the project goes round this loop, for its whole life.

*Voiceover (recorded, F18, 28.16 s; cues s1 7.28 · s2 10.72 · s3 20.60):*
> So how do you build something that holds up? Picture a jigsaw puzzle whose pieces fit only one way. {s1} Force a piece, and the picture isn't what's on the box. {s2} And this puzzle has a time dimension: conception, prototyping, bring-up, debugging, testing, release, maintenance, and round again. {s3} There's no final version shipped at the end. The code has to keep fitting as the project goes round this loop, for its whole life.

*Animation, slide S6-1 · A puzzle that keeps changing*
- On "jigsaw" (3.76 s) a 3 × 2 jigsaw in blue, teal and slate sets centre-left; on "one" (6.16 s) each tab clicks into its one matching blank.
- s1 (7.28 s): on "Force" (7.28 s) a piece is pressed into the wrong place; on "piece," (7.84 s) its tab crushes flat and the picture shears along the seam, offset. On "box." (9.92 s) a faint *picture on the box* above shows what it should be.
- **The device: tabs that reshape as the project moves.** s2 (10.72 s): on "time" (12.00 s) a straight track runs under the puzzle with the stage names along it, and a gold cursor moves to each as it is said: "conception," (13.32 s), "prototyping," (14.28 s), "bring-up," (15.28 s), "debugging," (16.04 s), "testing," (17.00 s), "release," (17.72 s), "maintenance," (18.52 s). At each stop one piece's tab reshapes slightly and its neighbour's blank re-cuts to match, so the puzzle still fits. On "round" (19.36 s) the track's end bends up and over to join its start.
- s3 (20.60 s): on "final" (21.04 s) a grey label, *final version*, drifts toward the track looking for an end and finds none. On "fitting" (24.48 s) the cursor runs on round, the tabs still reshaping; on "life." (27.52 s) a caption, *no final picture*.

**S6.2: Cut where things change**
- Modularity: split the functionality into subsystems, each with its own hidden data. Encapsulation: put interfaces between them, so they know as little about each other as possible.
- Swap the sensor: only the module directly above it changes; everything above the interface stays put. That's loose coupling.
- Cut where things can change independently. The hardware often shows you: a sensor talking over a communication channel is two physical things, so make it two modules.

*Voiceover (recorded, F19, 38.88 s; cues s1 2.72 · s2 7.84 · s3 14.32 · s4 26.96):*
> The first tool is modularity. {s1} Split the functionality into subsystems, each with its own hidden data. {s2} Then encapsulate: put interfaces between them, so they know as little about each other as possible. {s3} Now swap the sensor. Only the module directly above it changes; everything above the interface stays put. That's loose coupling: change one area, and trust the others won't break. {s4} Where should you cut? Where things can change independently. The hardware often shows you: a sensor talking over a communication channel is two physical things, so make it two modules.

*Animation, slide S6-2 · Cut where things change*
- On "modularity." (1.28 s) a hive box in cross-section sets centre, with two slate chips with copper pins on its floor, *sensor X* and *channel Y*.
- s1 (2.72 s): on "subsystems," (4.32 s) two blue frames lower into the box, one over each chip, *sensor module* and *comms module*; on "hidden" (6.48 s) each frame's cells fill with its own data, drawn dim from outside.
- **The device: frames hung with bee space between them.** s2 (7.84 s): on "interfaces" (9.84 s) the frames hang from teal rails across the box's top, *interfaces*; on "between" (10.56 s) an even gap opens between them, *bee space*; on "little" (12.08 s) the gap holds clear, so they touch only at the rails. On "possible." (13.20 s) the application sets as a blue bar across the top of the rails.
- s3 (14.32 s): on "swap" (14.80 s) *sensor X* slides out and *sensor Z* slides in. On "module" (16.64 s) the sensor frame lifts straight out and a new one drops in, outlined gold, seated by "changes;" (18.36 s). On "stays" (20.56 s) the comms frame and the application bar haven't moved: green ✓. On "loose" (22.24 s) a small comparison sets at the side: two frames hung with no gap, glued together where the bees have filled it (*tight*); on "break." (26.00 s) lifting one drags the other out with it, red ✗.
- s4 (26.96 s): on "independently." (29.44 s) a dashed cut line draws up from between the two chips through the bee space. On "physical" (35.84 s) the two chips brighten, and on "two" (37.76 s) a caption: *two physical things, two modules*.

**S6.3: Tests, and comments for future you**
- Separate modules can be tested. A bug caught before release is a gift: the earlier you find it, the cheaper the fix, so think about testing while you write the code. Tests improve it, and document it.
- A comment like `i++; // increment the index` says nothing the code doesn't.
- Write for yourself a year from now: someone with your brains who has forgotten the clever trick. Say what the code does and why, not how.

*Voiceover (recorded, F20, 29.92 s; cues s1 2.40 · s2 5.36 · s3 14.16 · s4 20.96):*
> Separate modules can be tested. {s1} A bug caught before release is a gift. {s2} The earlier you find it, the cheaper the fix, so think about testing while you write the code. Tests improve it, and document it. {s3} Comments matter for the same reason. This one, increment the index, says nothing the code doesn't. {s4} Write for yourself a year from now: someone with your brains, who has forgotten the clever trick. Say what the code does and why, not how.

*Animation, slide S6-3 · Tests, and comments for future you*
- On "modules" (0.56 s) the sensor frame from S6-2 lifts out on its own (callback) and sets on a small test stand at left.
- **The device: a mite found early, before it spreads.** s1 (2.40 s): on "bug" (2.56 s) a red mite sits on one cell of the frame; on "caught" (2.92 s) a ring closes round it; on "gift." (4.48 s) a caption, *caught before release: a gift*.
- s2 (5.36 s): on "earlier" (5.60 s) a time track sets under the frame, *writing · testing · release · field*. On "cheaper" (6.96 s) the mite is shown left alone at each stop, and the patch of spoiled cells grows from one cell at *writing* to most of the frame at *field* (*illustration*, no amounts). On "testing" (8.80 s) a test card clips to the frame; on "document" (12.88 s) its lines read as plain sentences: *tests document it too*.
- s3 (14.16 s): on "This" (16.48 s) a code card at right shows `i++; // increment the index`; on "nothing" (19.20 s) the comment greys and takes a strike.
- s4 (20.96 s): on "year" (22.00 s) a caption over the card, *a year from now*; on "forgotten" (24.80 s) the code under it dims to a blur of lines. On "why," (28.24 s) one blue comment sets above it, `// …what this does, and why` (placeholder, *illustration*), and on "how." (29.28 s) the struck comment drops away.

**S6.4: Optimise last**
- Resist the urge to optimise early.
- Where the time goes, function by function: polish a tiny function that rarely runs, and the total barely moves. The big, frequently called function is where the cost is.
- Make the features work and test them; then measure, find the big consumers, and only then make them smaller or faster, as needed.

*Voiceover (recorded, F21, 24.56 s; cues s1 3.28 · s2 11.52 · s3 15.36):*
> And resist the urge to optimise early. {s1} Here's where the time goes, function by function. Polish a tiny function that rarely runs, and the total barely moves. {s2} The big, frequently called function is where the cost is. {s3} So make the features work, and test them. Then measure, find the big consumers, and only then make them smaller or faster, as needed.

*Animation, slide S6-4 · Optimise last*
- **The device: one bar of total time, and sample dots that show where it goes.** s1 (3.28 s): on "time" (3.84 s) one long gold bar spans the screen, *total time* (*illustration*). On "function" (4.88 s) it splits into segments, one per function (*for example*): `update_display` long, `read_sensor` medium, `self_test` a sliver, *rarely runs*. On "Polish" (6.72 s) the sliver is polished down to half its width; on "barely" (10.16 s) the bar's end moves by a hair: *barely moves*.
- s2 (11.52 s): on "frequently" (12.28 s) the long segment outlines; on "cost" (14.24 s) a tag, *where the cost is*.
- s3 (15.36 s): on "work," (16.32 s) a step track sets below, *make it work → test it → measure → optimise*, its first step lit; on "test" (17.12 s) the second. On "measure," (18.48 s) the third lights, and gold sample dots drop onto the bar at random moments, piling up where the time goes; on "consumers," (19.96 s) the long segment carries the tallest pile. On "smaller" (22.16 s) the fourth step lights and that segment shrinks; the bar's end pulls in visibly by "needed." (23.92 s).

---

## S7. Prototype vs product (~1.7 min) *[p. 16]*

**S7.1: It already works**
- A familiar story: it already works on an Arduino or a Raspberry Pi Pico. Press the button, and the LED lights. So you just need to ship it?
- Not quite: how will the firmware be updated? Does it need to sleep to save power? Is there a watchdog? How much space and how many cycles are left for future fixes? How do you build a thousand, not one by hand? How do you test for safety, odd commands, corner cases and broken hardware?
- The prototype is not the product.

*Voiceover (recorded, F22, 33.28 s; cues s1 5.44 · s2 8.00 · s3 10.40 · s4 31.04):*
> A familiar story: it already works on an Arduino, or a Raspberry Pi Pico. {s1} Press the button, and the L-E-D lights. {s2} So you just need to ship it, right? {s3} Not quite. How will the firmware be updated? Does it need to sleep to save power? Is there a watchdog for a catastrophic error? How much space and how many cycles are left for future fixes? How do you build a thousand, not one by hand? And how do you test for safety, odd commands, corner cases and broken hardware? {s4} The prototype is not the product.

*Animation, slide S7-1 · It already works*
- On "works" (2.08 s) a generic maker board (no logo) sets on a desk line at left, jumper wires looping to an LED and a button. Product names are spoken, never drawn.
- s1 (5.44 s): on "button," (5.92 s) the button presses; on "lights." (7.12 s) the LED lights, and a green ✓.
- **The device: shrink-wrapped just as it is.** s2 (8.00 s): on "ship" (8.88 s) the whole desk setup, loose wires and all, is pulled tight in clear plastic under `shrinkwrap`, ready to go; on "right?" (9.48 s) a shipping tag swings on it.
- s3 (10.40 s): on "Not" (10.40 s) a seam line opens down the wrap's middle and the effect's amount drops to 0 by "quite." (10.72 s): the wrap is gone. A checklist unrolls beside the board, one empty box per question as it is asked: *firmware updates?* on "firmware" (12.16 s), *sleep to save power?* on "sleep" (14.60 s), *a watchdog?* on "watchdog" (16.56 s), *room for future fixes?* on "future" (21.36 s), *build a thousand, not one?* on "thousand," (23.44 s), *safety, odd commands, corner cases, broken hardware?* on "safety," (26.88 s).
- s4 (31.04 s): every box stays empty. On "product." (32.80 s) a caption: *the prototype is not the product*.

**S7.2: Why a custom board**
- Development boards make great prototypes, but they can be wrong for a product.
- Too delicate, with fragile wires; too expensive; too power-hungry; the wrong size or shape; or not tough enough for where it's going: temperature swings in a car, getting wet, going to space.
- So the product gets a custom board, with only what the job needs.

*Voiceover (recorded, F23, 24.32 s; cues s1 6.96 · s2 9.52 · s3 10.72 · s4 12.16 · s5 13.92 · s6 20.24):*
> Why not ship the maker board? Development boards make great prototypes, but they can be wrong for a product. {s1} Too delicate, with fragile wires. {s2} Too expensive. {s3} Too power-hungry. {s4} The wrong size or shape. {s5} Or not tough enough for where it's going: temperature swings in a car, getting wet, going to space. {s6} So the product gets a custom board, with only what the job needs.

*Animation, slide S7-2 · Why a custom board*
- **The device: a board grown to fit its cavity, the way comb is built to fit its hollow.** On "board?" (1.48 s) the product's housing in cross-section sets centre: an irregular gold outline of the space inside (*illustration*). The rectangular maker board is held up against it, and on "wrong" (5.44 s) its corners poke through the walls, outlined red.
- s1 (6.96 s): on "delicate," (7.20 s) a jumper wire snags on the housing edge and pops loose on "wires." (8.64 s). s2 (9.52 s): on "expensive." (9.68 s) a large price tag hangs on the board. s3 (10.72 s): on "power-hungry." (11.04 s) a battery beside it drains fast.
- s4 (12.16 s): on "size" (12.56 s) the board's outline flashes against the cavity's, and on "shape." (13.20 s) the overlap shades red.
- s5 (13.92 s): on "tough" (14.56 s) the housing takes three hazards, one per word: a thermometer swinging hot and cold on "temperature" (16.52 s), a drop of water on "wet," (18.32 s), a rocket outline on "space." (19.28 s).
- s6 (20.24 s): on "custom" (21.36 s) the maker board lifts away, and a slate custom board grows into the cavity from one corner, hex cell by hex cell, until it fills the outline exactly, copper traces routing inside it; on "needs." (23.60 s) a tag, *only what the job needs*.

**S7.3: Lost, gained, and the chasm**
- A custom board loses the programming and debugging hardware the dev board carried, and the simplified environments and frameworks.
- It gains the vendor's hardware abstraction layer (HAL) and a traditional compiler, for smaller, often faster code; with nothing between you and the processor, deterministic, real-time handling; an RTOS if you want one; licences that are easier to understand; and an external debug probe that sees far beyond `printf`.
- There's a chasm between one unit on your desk and a million in the field: everything working once, in perfect conditions, doesn't mean you're done. That's where the resource limits bite.

*Voiceover (recorded, F24, 43.68 s; cues s1 2.84 · s2 9.52 · s3 32.08):*
> A custom board changes how you work. {s1} You lose the programming and debugging hardware the dev board carried, and the simplified environments and frameworks. {s2} In exchange, you get the vendor's hardware abstraction layer, the hal, and a traditional compiler, for smaller, often faster code. With nothing between you and the processor, handling is deterministic and real-time. You can use an R-toss, licences are easier to understand, and an external debug probe lets you see far beyond print-f. {s3} And there's a chasm between one unit on your desk and a million in the field. Everything working once, in perfect conditions, doesn't mean you're done. That's where the resource limits bite.

*Animation, slide S7-3 · Lost, gained, and the chasm*
- On "board" (0.56 s) the custom board from S7-2 sits centre-left (recurring 1).
- s1 (2.84 s): on "programming" (3.60 s) the dev board's onboard programmer section appears as a ghost beside it, and on "carried," (5.96 s) fades out, red ✗, *lost*; on "simplified" (6.88 s) a *simplified environments* card fades the same way.
- s2 (9.52 s): the gains build as a stack under a blue code block. On "hal," (13.36 s) a teal *HAL* layer slides under the code; on "compiler," (15.56 s) a *traditional compiler* tag, and on "smaller," (16.40 s) a code-size bar beside it shortens. On "nothing" (18.88 s) the space between the code block and the processor closes up, and on "deterministic" (21.60 s) a tag, *deterministic, real-time*. On "R-toss," (24.56 s) a teal *RTOS* box, *optional*; on "licences" (25.44 s) a short, readable licence card; on "probe" (29.12 s) an external probe on a teal arrow, and on "beyond" (30.40 s) its view opens into the code past a `printf` line.
- **The device: a fisheye from the desk.** s3 (32.08 s): on "chasm" (32.56 s) the frame becomes one wide view: a single unit on a desk in the centre and a field of a million small dots beyond, seen through `fisheye`, so the desk unit bulges huge and the million crowd into a thin curved rim. On "million" (35.28 s) the lens relaxes over about two seconds: the rim flattens into a plain that stretches to the edges, the desk unit shrinks to a speck at the near edge, and the gap between them takes its label, *the chasm*. On "once," (37.76 s) a small tag on the desk unit, *worked once, in perfect conditions*. On "bite." (43.12 s) the comb rows (recurring 3) appear small over the field and their walls close in.

---

## S8. Before main() (~1.7 min) *[p. 18]*

**S8.1: Hello, world**
- A question worth being able to answer: given a computer, a compiler and an editor, write hello world.
- That part is easy: include the right header and call `printf`. Next, greet a name from the command line, or the world if there isn't one. Run it both ways (the video's own program, Running examples).
- This part tests plain programming: the right header, command-line arguments in C, and fixing errors from the compiler's messages.

*Voiceover (recorded, F25, 28.80 s; cues s1 8.00 · s2 12.48 · s3 17.12):*
> Here's a question worth being able to answer. Given a computer, a compiler and an editor, write hello world. {s1} That part is easy: include the right header, and call print-f. {s2} Next, greet a name from the command line, or the world if there isn't one. {s3} Run it both ways. This part tests plain programming: the right header, command-line arguments in C, and fixing errors from the compiler's messages. The interesting part comes next.

*Animation, slide S8-1 · Hello, world*
- On "question" (0.60 s) the question as plain text at the top, *write hello world*; on "computer," (3.36 s), "compiler" (4.08 s) and "editor," (5.28 s) three small icons set under it.
- s1 (8.00 s): a code card (blue gutter) sets at left; on "include" (9.44 s) `#include <stdio.h>` writes in, and on "print-f." (11.20 s) `main` with one `printf("Hello, world!\n");` and `return 0;`.
- **The device: a word typed on the command line travels into `argv[1]`.** s2 (12.48 s): on "greet" (13.28 s) the `printf` line opens into the `if (argc > 1) { … } else { … }` branch, its lines setting in place. On "command" (14.16 s) two slots set beside the card, `argv[0]` and `argv[1]`, with a small `argc` counter. On "world" (15.52 s) the `else` branch's line highlights.
- s3 (17.12 s): on "Run" (17.12 s) a terminal under the card types `./hello`; `argv[0]` fills with `./hello`, `argc` reads 1, the `else` branch lights and the terminal prints `Hello, world!`. On "ways." (17.76 s) it types `./hello there`: the word `there` lifts out of the command line into the `argv[1]` slot, `argc` reads 2, the `if` branch lights, and `there` drops into the `%s` of the output line, `Hello, there!`. On "header," (21.52 s), "arguments" (22.56 s) and "errors" (24.40 s) three small tags set: *the right header · command-line arguments · fixing compiler errors*. Nothing moves after "next." (28.08 s).

**S8.2: Pause: before main()**
- Pause beat: before `main()` runs, what has to happen? Name as many steps as you can.
- Saying the program just runs is not the answer. Right before `main()` is startup code, often called `start` or `cstart`: it sets up the stack, gives variables their starting values, sets the exception vectors so interrupts have somewhere to go, initialises critical peripherals and runs any C++ constructors. Some comes with the compiler, some is your own init code.
- Before that, the processor read its vector table, where the reset vector points to the startup code. Before any of that, the power came up, the clock settled, and the processor came out of reset.

*Voiceover (recorded, F26, 46.20 s; cues s1 9.72 · s2 9.72 · s3 34.60 · s4 40.44; gap 5.72–9.72 s):*
> So: before main runs, what has to happen? Name as many steps as you can. {s1} `<gap 4>` {s2} Saying the program just runs is not the answer. Right before main is startup code, often called start or c-start. It sets up the stack, gives variables their starting values, sets the exception vectors so interrupts have somewhere to go, initialises critical peripherals, and runs any C plus plus constructors. Some comes with the compiler, some is your own init code. {s3} Before that, the processor read its vector table, where the reset vector points to the startup code. {s4} And before any of that, the power came up, the clock settled, and the processor came out of reset.

*Animation, slide S8-2 · Pause: before main()*
- On "main" (1.20 s) the program, shrunk to its first line, `int main(int argc, char *argv[]) {`, sits at the top centre; below it a deep, empty dashed shaft, *before main*. On "what" (2.24 s) the question sets at the left of the shaft: *Before `main()` runs, what has to happen? Name as many steps as you can.* The top-right corner stays clear.
- Pause, 5.72 to 9.72 s: the countdown ring (recurring 5) empties in the top-right corner; nothing else moves.
- **The device: the shaft under `main()` uncovered one layer at a time.** s1 and s2 (9.72 s): on "just" (10.76 s) a grey card, *the program just runs*, sets beside the shaft, and takes a strike on "not" (12.08 s). On "startup" (14.68 s) the first layer under `main()` is uncovered by `evolve` (direction *top*, about one second): a blue box, *startup code*, labelled *`start` / `cstart`* on "c-start." (17.40 s). Its five chips set inside it as they are said, unnumbered: *set up the stack* on "stack," (19.24 s), *initialise variables* on "variables" (20.40 s), *set the exception vectors (interrupts)* in rose on "exception" (22.80 s), *initialise critical peripherals* on "critical" (26.60 s), *run C++ constructors* on "constructors." (29.72 s). On "compiler," (32.08 s) a note sets beside the box, *some comes with the compiler, some is your own init code*.
- s3 (34.60 s): on "vector" (36.60 s) the next layer down is uncovered by `evolve` (about one second): a rose table of address rows, *vector table*. On "reset" (38.00 s) its top row, *reset vector*, lights, and on "points" (38.68 s) an arrow rises from it to the startup code.
- s4 (40.44 s): on "power" (42.12 s) the bottom layer is uncovered by `evolve` (about one second): a small scope panel (recurring 4). On "up," (42.60 s) the supply ramps up from 0; on "clock" (43.20 s) a clock trace starts ragged and settles on "settled," (43.40 s); on "reset." (45.72 s) a short flat stretch, *out of reset*. The shaft now reads from the bottom up: power on → reset vector → startup code → `main()`.

**S8.3: Not running yet**
- Flip the switch: a microsecond later, why isn't the device running yet?
- The supply takes time to ramp up. The clock has to start and stabilise into a clean signal. The processor waits out its reset and initialisation delay. And the supplies have to come up in order: power sequencing.
- That's why no embedded system is running a microsecond after you flip the switch.

*Voiceover (recorded, F27, 24.64 s; cues s1 6.80 · s2 9.20 · s3 12.80 · s4 16.56):*
> One step further back. Flip the switch, and a microsecond later, why isn't the device running yet? {s1} The supply takes time to ramp up. {s2} The clock has to start and stabilise into a clean signal. {s3} The processor waits out its reset and initialisation delay. {s4} And the supplies have to come up in order: power sequencing. That's why no embedded system is running a microsecond after you flip the switch.

*Animation, slide S8-3 · Not running yet*
- On "back." (0.96 s) the bottom layer of S8-2 enlarges into the scope panel (recurring 4) across the lower two-thirds: a supply lane and a clock lane, empty, a power switch at the left end. At the right end, on the edge of a strip of comb, a worker bee sits with its wings folded (*illustration*).
- On "Flip" (1.84 s) the switch flips. On "microsecond" (3.12 s) a stopwatch reads *1 µs*, and a thin gold marker stands a hair to the right of the switch; on "yet?" (6.12 s) a *?* sets over the bee, which hasn't moved.
- **The device: a bee that can't fly until it has warmed up.** s1 (6.80 s): on "supply" (7.08 s) the supply trace ramps up from 0, and at the same pace the bee shivers its flight muscles while a small thermometer on its body rises (*a bee warms up before it can fly*); both reach their marks on "up." (8.56 s).
- s2 (9.20 s): on "clock" (9.40 s) the clock trace starts ragged, and the bee's wings start an uneven buzz; on "stabilise" (10.56 s) both settle, and by "signal." (11.92 s) the trace is a clean square wave and the wingbeat an even blur.
- s3 (12.80 s): on "waits" (13.52 s) a flat shaded stretch extends the traces, *reset delay*, and the bee holds on the comb's edge, wings beating; on "delay." (15.76 s) the stretch ends.
- s4 (16.56 s): on "supplies" (16.80 s) the supply lane splits into two rails, which rise one after the other on "order:" (18.32 s); *power sequencing* sets over them on "sequencing." (19.28 s). On "running" (22.04 s) the stopwatch's *1 µs* marker is shown where it stands, beside the switch, before every stretch; on "switch." (23.92 s) the bee stands ready at the far end, wings steady.

---

## S9. Outro (~0.8 min)

**S9.1: Recap**
- An embedded system is purpose-built for one job: narrow hardware, and software that may need to be deterministic, real-time, fault-tolerant, or quick to stop.
- You build on one machine and run and debug on another, with a cross-compiler, a debug probe, few hardware breakpoints, and `printf` that shifts the timing. Five resources are always short, and change is the hardest constraint: trade them, measure them, design for likely change.
- Modules behind interfaces, tested early, optimised last, and the prototype is not the product. Every embedded program starts long before `main()`.

*Voiceover (recorded, F28, 45.60 s; cues s1 3.04 · s2 12.64 · s3 22.56 · s4 31.12 · s5 38.24):*
> So, what makes a system embedded? {s1} It's purpose-built for one job: narrow hardware, and software that may need to be deterministic, real-time, fault-tolerant, or quick to stop. {s2} You build on one machine, and run and debug on another, with a cross-compiler, a debug probe, few hardware breakpoints, and print-f that shifts the timing. {s3} Five resources are always short, and change is the hardest constraint: trade them, measure them, design for likely change. {s4} Modules behind interfaces, tested early, optimised last, and the prototype is not the product. {s5} Every embedded program starts long before main. Knowing the hardware well enough to see that is where the craft begins.

*Animation, slide S9-1 · Recap*
- On "embedded?" (1.84 s) the title, *Made for One Job*, sets small at the top.
- **The device: four rows, each pinned with a callback, and the warmed bee taking off.** s1 (3.04 s): on "purpose-built" (3.48 s) row 1 sets with a blue chip, *purpose-built for one job*, and a thumbnail of S0-2's three one-line jobs (callback); four small words set under it on "deterministic," (8.16 s), "real-time," (9.32 s), "fault-tolerant," (10.20 s) and "quick" (11.36 s).
- s2 (12.64 s): on "build" (12.80 s) row 2 sets with a teal chip, *build on one machine, run and debug on another*, and a thumbnail of the two panels (callback S3-1); small words on "cross-compiler," (16.16 s), "probe," (17.76 s), "breakpoints," (19.12 s) and "print-f" (20.16 s).
- s3 (22.56 s): on "resources" (23.12 s) row 3 sets with a gold chip, *five resources always short; change is the hardest*, and a thumbnail of the comb rows (callback S4-1); verbs on "trade" (27.36 s), "measure" (28.16 s) and "design" (28.96 s).
- s4 (31.12 s): on "Modules" (31.12 s) row 4 sets with a green chip, *modules behind interfaces, tested early, optimised last*, and a thumbnail of the hive frames (callback S6-2); on "prototype" (35.76 s) a last line, *the prototype is not the product*.
- s5 (38.24 s): on "starts" (39.52 s) a dark band sets along the bottom with the shaft of S8-2 laid on its side in miniature (callback): *power on → reset vector → startup code → `main()`*; on "before" (40.32 s) everything before `main()` lights gold. On "craft" (44.24 s) the warmed-up bee from S8-3 (callback) lifts off from the `main()` end and flies out of frame; on "begins." (44.72 s) the title holds. No series line, no end card.

---

## Appendix A: Facts and corrections

From the series outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 1, §§1.1–1.10) and the source pages. These are the ones that bear on what is shown or said:
1. **The debugger writes the breakpoint, not the processor.** The source says that "adding a breakpoint causes the processor to modify the memory-loaded code" (p. 13). The processor doesn't rewrite its own code: the debugger writes the stop-here instruction into the code in RAM through the debug interface. The voice says "the debugger" (F09) and the screen's teal arm comes from the debug interface (S3-2).
2. **Timing, kept in the source's general terms.** The source puts the timing change right after the hardware-breakpoint comparator, as if the comparison itself slows the code. The video keeps only the general claim: debugging and `printf` logging can change timing, so some bugs show up only while you watch and some only once you stop (F12, S3-5). The comparator in S3-4 is never shown slowing anything.
3. **"Often just two" hardware breakpoints** is a typical count, not a rule, and is never stated as a fact about any chip (F11, S3-4). **"Commonly missing"** C++ features stay hedged; S2-2's caption adds *in some compilers*, and no particular compiler is named.
4. **The computer-and-target figure** (p. 13) is redrawn, not copied, keeping its labels and arrow directions: *your computer* (source file, cross-compiler and linker, image file for the processor, cross-debugger with stop and step through code · look at variables · reset processor, serial port terminal); *embedded processor* (code space, hardware support for debugging with limited resources, running software outputs debug messages); *load code to processor* one-way to code space, *debug interface (JTAG or SWD)* two-way, *serial* one-way from target to terminal (S2-1, S3-1). The view pane in S3-1 and the code-space comb are the video's own additions to it.
5. **The five resources have no sizes.** The source gives none, and none are drawn: comb rows show only *more* or *less* (S4-1 to S4-3).
6. **Pause beat 2's answer is the source's own words,** I/O lines and processor cycles (p. 14). The serial port is the video's example of a missing peripheral interface; the screen names no technique beyond "serial, in software" and draws no particular serial frame (S4-3).
7. **The code line** is shown exactly as in the source: `i++; // increment the index` (p. 15). It is deliberately a bad comment, and correct C.
8. **The optimisation quotation** that closes the source's principles names a person, so it is left out; its principle ("make it work, then measure, then optimise where it matters") is the source's own text and stays (F21, S6-4).
9. **Hello world is the video's own program,** because the source asks the question but gives no code. Read carefully: `printf` is declared in `<stdio.h>`; `argv[1]` is read only when `argc > 1`, so it exists; `argv[0]` is the program name; the format has one `%s` and one argument. Both versions on screen keep the same `main(int argc, char *argv[])` signature, so the bare version adds nothing the full one lacks. Nothing was compiled or run (S8-1).
10. **Before `main()`.** The source lists the steps but gives no strict order. The video draws three stages, as the source describes them: power-on (power sequencing and ramp-up, clock stabilisation, reset delay), then the reset vector in the vector table, then startup code (`start` / `cstart`) doing the listed jobs. The order within the startup code is left unnumbered, which chips are compiler-supplied is not claimed (one note covers it), and no vendor's startup sequence is implied (S8-2, S8-3).
11. **Interview framing dropped.** The source's interview box ("interview question", the person thanked, "what I look for as the interviewer") becomes "a question worth being able to answer" (F25).
12. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the two yardsticks (S0-1); the general-purpose lists and one-line jobs (S0-2); the coin column and the parts catalogue (S1-1); the comb patch and bees, the monitor banner (S1-2); the hex tiles (S2-1); the C++ feature samples (S2-2); the TV, remote and module card (S2-3); the view pane's contents (S3-1); the loop, its cells and the processor bee (S3-2 to S3-4); the example addresses `0x01A0`, `0x01A4`, `0x01AC`, `0x01B4` and the guard bees (S3-4); the hive, smoker, tally and departure ticks (S3-5); the extra code cells (S4-2); the square wave and the *update display* tile (S4-3); the swarm (S5-1); the forage field and hive layers (S5-2); the jigsaw track (S6-1); the hive box and frames (S6-2); the mite and its spread, the placeholder comment (S6-3); the function names and their widths, the sample dots (S6-4); the shrink-wrap and shipping tag (S7-1); the housing cavity (S7-2); the licence card and the fisheye field (S7-3); `./hello there` (S8-1); the scope traces (S8-2, S8-3); the warming bee (S8-3, S9-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) applied them to the storyboard's `vo` when `narration/main/F*.txt` was written; the rest were written that way in the storyboard. Nothing here is to be re-recorded.

| Written on screen | Spoken (narration spelling) | Where | Source of the form |
|---|---|---|---|
| `source.c` | "source dot C" | F05 | `SPOKEN`: file names |
| GNU, GCC | "G-N-U", "G-C-C" | F05 | `SPOKEN` |
| C++ | "C plus plus" | F06, F26 | `SPOKEN` |
| JTAG | "jay-tag" | F08 | `SPOKEN` (`WORDS`) |
| SWD | "S-W-D" | F08 | `SPOKEN` (`LETTERS`) |
| RAM, ROM | "ram", "rom" | F09, F10, F13, F17 | `SPOKEN` (`WORDS`) |
| `printf` | "print-f" | F12, F24, F25, F28 | `SPOKEN` |
| LED | "L-E-D" | F22 | `SPOKEN` (`LETTERS`) |
| HAL | "hal" | F24 | `SPOKEN` (`WORDS`) |
| RTOS | "R-toss" | F24 | `SPOKEN` (`WORDS`) |
| `cstart` | "c-start" | F26 | storyboard `vo` |
| `main()` | "main" | F26, F28 | storyboard `vo` |
| 8-bit | "eight-bit" | F01 | storyboard `vo` |
| Arduino, Raspberry Pi Pico | as written | F22 | storyboard `vo` |

The voice has no audio tags in this video. The three pauses are spliced silence (`<gap 4>`), 3.997 s each.

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part1/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, ten sections), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to the series palette:** bg #16181d, text warm paper-white, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b; add wax #e9d8a6 and honey #d9a441 for the hive's own parts. The ring keeps the kit's style in gold.
2. **Write `src/motifs.tsx`** for this video: the board (slate chip, labelled copper pins, a clock dial, a memory strip, peripheral blocks); the two panels (both panels, the build-path boxes and arrows, the debug rows, the serial row, each switchable and dimmable); the comb (a hex-cell row with `cells`, `filled`, `capped`, `open`, `wall` position, and a `Bee` that can walk to a cell index, hop, shiver and fly); the scope panel (lanes, traces from point lists, a `ragged → clean` clock helper); and flat icons (the six objects, server rack, 8-bit chip, TV, remote, factory controllers, car, hive body, smoker, tally board, house, hospital, aircraft, volcano, maker board, housing outline, stopwatch, power switch).
3. **Audio.** Copy `deck/audio/F01.mp3 … F28.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 28 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F28`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'15.60s'`, the word's start as written in this outline); a helper `at('server', 15.60)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F10 has one 4.0 s gap, 10.606–14.603 s; F15 one, 10.449–14.446 s; F26 one, 5.721–9.718 s. In all three, `s1` and `s2` both sit at the gap's end, so key the reveal on `s2`. The countdown ring runs exactly over each gap; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, each layer kept fully inside the viewport, and faded with an overlay, never with wrapper opacity (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8):
   - `tvSignalOff` (S2-3, F07): on the TV screen layer only, `amount` 1 from 19.20 s, ramping to 0 over 20.96–22.0 s. It only blends towards colour bars and has no collapse, which is what is wanted here; the picture under it is a plain SVG scene.
   - `scanlines` (S3-1, F08): on the view pane only, `amount` ~0.35, `spacing` ~4, `offset` scrolling slowly, 4.88 s to about 9.4 s, fading out over the last half second. Give the pane an opaque dark backing so the lines read.
   - `magnify` (S3-4, F11): on the readout layer only, `shape: 'circle'`, `center` on the match line, `magnification` ~180, `size` ~140, a small `feather`, 16.56 s to about 18.6 s, `opacity` ramped in and out over a quarter second each.
   - `shrinkwrap` (S7-1, F22): on the desk-setup layer only (board, wires, LED, button), `amount` 0 → 1 over 8.88–9.48 s, held to 10.40 s, then 1 → 0 by 10.72 s while a plain SVG seam line opens; `seed` fixed so the wrinkles don't flicker.
   - `fisheye` (S7-3, F24): on the desk-and-field layer only, strong at 32.56 s and eased to none over 35.28 s to about 37.3 s; no drift, no shake. The million dots are seeded by index.
   - `evolve` (S8-2, F26): on each of the shaft's three layers in turn, `direction: 'top'` so each is uncovered downward, a relative `feather` ~0.15, `progress` 0 → 1 over about one second from 14.68 s, 36.60 s and 42.12 s. The layer is fully drawn before its reveal.

   **Their parameters are unchecked;** read each `.d.ts` before building (only `scanlines`, `magnify`, `shrinkwrap`, `tvSignalOff` and `evolve` were glanced at), and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line or end card, no person drawn, no brand drawn, every illustration labelled, no text under 24 px); then render to `out/made-for-one-job.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 15:20.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build deviations** (recorded at the storyboard build, 2026-12-12):
   - **Effects.** All six were built as planned and checked at the start, middle and end of each window, except for two changes. `tvSignalOff` (F07) ramps to 0 by about 21.6 s, not 22.0 s, so the picture holds clean before s3. `fisheye` (F24) uses `fieldOfView` 2.3 and `radius` 1.3, not "strong": at full strength the field of dots vanished. It relaxes to none over 35.28–37.30 s as planned. `evolve` (F26) is built as planned: progress 0 → 1 over 30 frames, feather 0.15, and the effect is removed once the reveal completes.
   - **F08.** The view pane shows invented values, `value = 23` and `count = 7`, labelled *illustration*. The support box's four rows read stop, step, read variables and reset.
   - **F12.** The ticks change spacing instead of dropping out one by one.
   - **F14.** The cycles row is chased at its own pace, with the captions *code space ⇒ speed* and *speed ⇒ power*.
   - **F18.** The return loop runs above the track, up and over.
   - **F23.** The price tag carries a `$`.
   - **F25.** The terminal sits under the `argv` slots, at the right, not under the code card. The full program is too tall to leave room for a terminal beneath it.
   - **F26.** The left of the shaft carries labels (*`main()`*, *startup code*, *reset vector*, *power on*). On "reset." (45.72 s), a gold arrow runs up beside them to show the bottom-up reading.
   - **F27.** The scope grows from small to full size in place; it does not enlarge out of F26's exact bottom-layer position. The caption *a bee warms up before it can fly* sits above the scope, at the right. On "running" (22.04 s), the marker is labelled *1 µs is still here, before every stretch*.
   - **F28.** The bee sits at the `main()` end of the band from "starts" (39.52 s), so it is there to lift off on "craft" (44.24 s).

## Appendix D: Decisions

- **Title.** *Made for One Job*, the old deck's title, kept. The old outline's alternatives (*Before Main*, *Not a Computer*) are dropped; *Not a Computer* is a separate video.
- **Recorded lines that break a rule:** none.
  - The voice names no person, source, chapter, figure, page or other video.
  - F22 names two products, Arduino and Raspberry Pi Pico, which the series outline allows (§10, "Across the series"); they are said, not drawn.
  - F25's "The interesting part comes next" and F12's "add to the list" point inside this video, not outside it.
  - F25's "Here's a question worth being able to answer" is the interview question asked plainly, as the series outline requires.
- **On screen versus the old reveal.js deck:**
  - The old title band and end card, *Purpose-Built · video 1 of 11*, are dropped (S0-2, S9-1).
  - The old six icons and slider with two figures (F01) become two yardsticks with object icons in place of people; the slider was close to *Not a Computer*'s phone on a seam.
  - The old definition with gathering icons (F02) becomes lists that collapse to one job each, and the title grows out of *purpose-built*.
  - The old three gauges (F03) become a coin column and a parts catalogue.
  - The old four cards (F04) keep their four properties but become overlaid runs, a shrinking time bar, a comb working round a dead patch and a banner; the three stacked pulse trains and the deadline window were *Not a Computer*'s.
  - The old build path (F05) keeps its labels; the image becomes hex tiles that seat only in the target's cells. *Not a Computer*'s unreadable glyphs and light-trail packet are avoided.
  - The old three tabs with fading chips (F06) become a subset compiler that pushes three feature samples back out. *Not a Computer*'s drawers and blinds are avoided.
  - The old principle chips and three scenes (F07) keep the scenes; the TV gains colour bars that clear when the remote's message arrives. *Not a Computer*'s stamps, pull-out, springs, balance and rulebook tear are avoided.
  - The old debug rows (F08) keep their labels; the cross-debugger gains a scanned view pane, and the probe's names stack under it instead of turning on a drum.
  - The old STOP tile on a code card (F09–F10) becomes code in comb cells walked by a processor bee; flash becomes wax-capped cells, and the answer is a write that reads back unchanged, not a tile bouncing off a padlock.
  - The old register row and compare lines (F11) are kept, with two guard bees on the registers and a loupe on the match instead of a glow.
  - The old four-row pulse chart (F12) becomes a hive that behaves differently when it is opened and smoked; the departures still draw gold ticks on the scope. *Not a Computer*'s stretching pulse train with a `printf` line is avoided.
  - The old five gauges (F13–F15) become five rows of comb against a wax wall, with cells handed between rows; *Not a Computer*'s glass tanks, communicating vessels, crank and letter-`A` frame are avoided. No serial frame is claimed.
  - The old copper trace with stations (F16) becomes a swarm of copies that carries the one bug into the field.
  - The old hopping flag and crystal ball (F17) become forage that moves with the seasons and layers added to the hive; the crystal ball is a caption only.
  - The old jigsaw and loop of stage pills (F18) become a track whose stops reshape the tabs and then bends into a loop.
  - The old layering diagram (F19) becomes frames hung in a hive box with bee space; the sensor swap is kept.
  - The old gift box (F20) becomes a mite caught on one cell, with the cost shown as spoiled cells; the voice still calls it a gift, as a caption.
  - The old bar chart (F21) becomes one bar of total time, with sample dots for measuring.
  - The old checklist beside the maker board (F22) is kept, with the board shrink-wrapped first; no receipt printer.
  - The old five hits and the custom board sliding in (F23) become a board grown into the product's cavity.
  - The old two-column card and chasm (F24) keep their items; the chasm is seen through a fisheye that relaxes, not a dolly zoom.
  - The old hello-world terminal (F25) keeps both runs and adds the `argv` slots; no code morph.
  - The old right-to-left reveal (F26) becomes a vertical shaft uncovered downward with `evolve`; no fog and no rewinding trail.
  - The old enlarged scope (F27) is kept, with a bee warming up beside it.
  - The old recap rows (F28) gain callback thumbnails and end on the bee taking off.
- **Heavy effects.** All six allotted effects are used, once each; none was swapped. `magnify` and `scanlines` are among the most used effects in earlier videos (`REMOTION_GUIDE.md` §11), but both were allotted, and each sits where its plain meaning is the slide's idea: a loupe on the one comparison that halts the chip, and a scanned feed for a view that only ever comes down a wire. `scanlines` is kept off the serial terminal, where *Not a Computer* used it.
- **Beehive world.** Every metaphor is from the beehive. The microwave, car, phone, whale tag, satellite, heart monitor, remote and TV, factory, car, hospital, aircraft and volcano are the voice's own examples, drawn as plain icons, not as metaphors. The jigsaw is the voice's own image (F18).
- **Page tags** are PDF page numbers from `source/part1.md`: the cold open and narrow job p. 11; cross-compilers and languages p. 12; debugging pp. 12–14 (the figure on p. 13); resources p. 14; hardware, factory, field and change pp. 14–15; principles pp. 15–16; the prototype p. 16; hello world p. 18.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 1.1 | p. 11 |
| F02 | S0.2 | 1.1 | p. 11 |
| F03 | S1.1 | 1.2 | p. 11 |
| F04 | S1.2 | 1.2 | p. 11 |
| F05 | S2.1 | 1.3 | pp. 12–13 |
| F06 | S2.2 | 1.3 | p. 12 |
| F07 | S2.3 | 1.3 | p. 12 |
| F08 | S3.1 | 1.4 | pp. 12–14 |
| F09 | S3.2 | 1.4 | p. 13 |
| F10 | S3.3 | 1.4 (pause beat 1) | p. 13 |
| F11 | S3.4 | 1.4 | p. 13 |
| F12 | S3.5 | 1.4 | pp. 13–14 |
| F13 | S4.1 | 1.5 | p. 14 |
| F14 | S4.2 | 1.5 | p. 14 |
| F15 | S4.3 | 1.5 (pause beat 2) | p. 14 |
| F16 | S5.1 | 1.6 | pp. 14–15 |
| F17 | S5.2 | 1.6 | p. 15 |
| F18 | S6.1 | 1.7 | p. 15 |
| F19 | S6.2 | 1.7 | p. 15 |
| F20 | S6.3 | 1.7 | pp. 15–16 |
| F21 | S6.4 | 1.7 | p. 16 |
| F22 | S7.1 | 1.8 | p. 16 |
| F23 | S7.2 | 1.8 | p. 16 |
| F24 | S7.3 | 1.8 | p. 16 |
| F25 | S8.1 | 1.9 | p. 18 |
| F26 | S8.2 | 1.9 (pause beat 3) | p. 18 |
| F27 | S8.3 | 1.9 | p. 18 |
| F28 | S9.1 | 1.10 | — |

Not used, as in the old outline: the personal opening paragraphs, the note on interview questions and the typing note, the optimisation quotation (its principle kept), Further Reading (p. 17), and the source's closing "you'll need a book like this one".

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the two panels, the comb, the scope panel, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the same phone measured on two yardsticks, one ruled in server racks, one in 8-bit chips | — |
| S0-2 | a general-purpose list under each object collapsing to one job; the title grows out of *purpose-built* | — |
| S1-1 | a parts catalogue where a chip comes whole; a coin column, one per unit | — |
| S1-2 | three runs landing on one line; a shrinking time bar; the comb working round a dead patch; a banner, not a silence | — |
| S2-1 | an image cut as hex tiles that seat only in the target's cells, crooked in the laptop's square socket | — |
| S2-2 | a subset compiler pushing three C++ feature samples back out of its slot | — |
| S2-3 | a TV on colour bars until the remote's message arrives | `tvSignalOff` |
| S3-1 | the cross-debugger's view pane, a scanned feed of the chip's insides; the probe's names stacking | `scanlines` |
| S3-2 | the processor bee walking open code cells; the debugger's arm rewriting one | — |
| S3-3 | wax-capped flash cells; a write that reads back unchanged (pause beat 1) | — |
| S3-4 | two guard bees on the breakpoint registers; a loupe on the matching address | `magnify` |
| S3-5 | a hive opened and smoked, its departures slowing; a tally chalked out on the serial line; the collision once it is closed | — |
| S4-1 | rows of comb built only as far as the job needs, against a wax wall that closes in | — |
| S4-2 | cells handed from one row to another | — |
| S4-3 | a serial port made of borrowed pin and cycle cells, the bee hopping between pins (pause beat 2) | — |
| S5-1 | a swarm of identical copies carrying the one bug into homes, hospitals, aircraft and a volcano | — |
| S5-2 | forage that moves with the seasons; layers added to the hive; an empty layer left for likely change | — |
| S6-1 | a jigsaw whose tabs reshape at each stop on a track that bends into a loop | — |
| S6-2 | frames hung with bee space, one lifted out alone; glued frames that can't be | — |
| S6-3 | a mite found early on one cell, versus the spoiled patch it grows into; a comment struck and replaced (callback S6-2) | — |
| S6-4 | one bar of total time; polishing a sliver; sample dots piling up where the time goes | — |
| S7-1 | the working prototype shrink-wrapped as it is, the wrap split by "Not quite"; the empty checklist | `shrinkwrap` |
| S7-2 | a custom board grown hex by hex into the product's cavity, like comb in a hollow | — |
| S7-3 | the lost and gained stack; the chasm seen from the desk through a fisheye that relaxes | `fisheye` |
| S8-1 | a word typed on the command line travelling into `argv[1]` and out through `%s` | — |
| S8-2 | the shaft under `main()` uncovered downward, one layer at a time (pause beat 3) | `evolve` |
| S8-3 | a bee that can't fly until it has warmed up, beside the power-on traces | — |
| S9-1 | four recap rows with callback thumbnails; the warmed bee taking off from `main()` (callbacks S0-2, S3-1, S4-1, S6-2, S8-2, S8-3) | — |
