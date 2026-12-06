# Purpose-Built *(working title for the series)*
### Writing software for embedded systems: architecture, hardware you can read, registers and timers, and interrupts, in eleven standalone videos

*An outline for an eleven-video series on the first five chapters of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed., 465 pages):*
1. *Introduction*
2. *Creating a System Architecture*
3. *Getting Your Hands on the Hardware*
4. *Inputs, Outputs, and Timers*
5. *Interrupts*

*The text was extracted from the PDF. The per-video bundles are in `source/part1.md` … `source/part11.md`, with PDF page markers; figures are not in the text and were read from the rendered pages. **No code was compiled or run** (the user's instruction): code on screen is the source's own code or a faithful cut of it, checked by reading only. Plain arithmetic, such as timer divisors and hex conversions, was redone by hand.*

This is one outline for all eleven videos. Each part is one video, and each is written so it can be watched on its own: anything it needs from another part comes back as a short refresher on screen, never as "as we saw".

The format matches the earlier explainers: an animated reveal.js deck with an ElevenLabs voiceover, in the simplified Polylog style.

- **Standalone.** A video assumes no other video. It never says:
  - "the book", "this chapter" or "this section";
  - "a later chapter" or "see …";
  - "Figure 2-1", or a page or section number.

  Tags like *[pp. 12–27]* are production notes only. They are PDF page numbers; the printed page number is one less.
- **Forward references become plain statements.** Where the source says "we'll see later", the video says what is true now, or leaves it out.
- **No people on screen or in the voice.** This means the author, people thanked, other books' authors and the further-reading lists. The video is about embedded systems, not about its source. Each chapter ends with an interview question. A video may use it as a question for the viewer, a pause beat or the outro, but never as "an interview question from…" and never with a person's name.
- **Figures are redrawn, never copied.** Every diagram is drawn fresh in the series' visual language (§11). The source's own characters may appear only as plain flat icons: the toy, the chicken, the cow, stick figures.
- **Code is the source's.** C snippets on screen come from the source text, shortened with "…" where needed. Nothing is compiled or run. If a snippet looks wrong on reading (a typo, a mismatched name, wrong arithmetic), the Check notes say so and the video shows the corrected form.
- **Mono rules carry over:** write 1/2, never ½; use ⇒, not ⟹.

---

## 0. Production frame

| | |
|---|---|
| **Series** | Eleven videos, "Purpose-Built · video N of 11", one per part below. Each runs about 12–22 min (about 22–35 frames) and has two or three pause beats (a 4-second countdown) where the viewer predicts an answer: a register value, a timer setting, which diagram fits, what a scope will show, what happens when an interrupt fires. |
| **Assumed audience** | A programmer who can read C (variables, functions, pointers, structs, `#define`, bitwise operators at least by name) and wants to write software that runs on a microcontroller. Comes from either side: an application or server programmer new to hardware, or a hardware person new to software design. No electronics beyond "a voltage is high or low" and "an LED lights when current flows". |
| **Thesis** | An embedded system is a computer built for one purpose. That purpose brings tight resources, odd tools and hardware you must read for yourself. The same software discipline applies: modules, interfaces, testing and design for change. It sits on a layer of hardware literacy: datasheets, schematics, registers, timers and interrupts. Build both, and the gap between the hardware and the application becomes the part you do well. |
| **One-line answer** | Know the hardware well enough to hide it, and design the software so the hiding pays off. |

---

<!-- Each part below was written after its source bundle (and its pages' figures) were read in full. Parts follow the source's order. -->

## Part 1. What makes a system embedded, and why it is hard to build *[pp. 11–18]*

**Video:** "Made for One Job" — video 1 of 11 · ≈ 16 min · ≈ 28 frames · pause beats: 3 (§1.4 can the debugger set a breakpoint in code that runs from flash; §1.5 a chip with no serial peripheral, so what do you spend to get one; §1.9 what has to happen before `main()` runs)

The source for this part is almost all prose. Its one figure is the computer-and-target diagram on p. 13, and its one code line is `i++; // increment the index` on p. 15. There is no arithmetic to redo. The checks below are reading checks: wording that is wrong or unclear, forward references to turn into plain statements, and claims kept in the source's own terms. Nothing was compiled or run.

Left out of the whole part: the personal opening paragraphs (who the reader is expected to be, why each chapter ends with an interview question), the typing note in the interview box, the closing quotation on optimisation (it names a person; the principle stays, see §1.7), and Further Reading.

### 1.1 Cold open *[p. 11]*

**What the source covers:**
- Embedded systems mean different things to different people. To a server developer, a phone app is embedded. To someone who writes code for tiny 8-bit microprocessors, anything with an operating system doesn't seem very embedded. For nontechnical people: things like microwaves and cars that run software but aren't computers. Most people see a computer as a general-purpose device.
- A definition that avoids haggling over technology: **an embedded system is a computerized system that is purpose-built for its application.**

**Check:**
- Reading only. The definition is quoted word for word on screen.

**How it plays in the video:**
- A row of plain flat icons on the dark ground: a microwave, a car, a phone, a whale with a small tag on its back, a satellite, a heart monitor. A small slate chip with copper pins blinks inside each one. "Every one of these runs software. Is any of them a computer?"
- A horizontal slider labelled *how embedded?* Two flat stick figures stand at its ends. On the left is a server developer, and the phone slides toward "embedded" for them. On the right is someone holding an 8-bit chip, and the phone slides back toward "not embedded" because it has an operating system. "Ask two programmers and you'll get two answers. So skip the technology and look at the job."
- The definition types itself in the centre, with *purpose-built* in blue: *An embedded system is a computerized system that is purpose-built for its application.* The icons gather around it.
- Title card: **Made for One Job** · Purpose-Built · video 1 of 11.

**Terms introduced:** embedded system (defined).

---

### 1.2 Narrow job, tight limits *[p. 11]*

**What the source covers:**
- The mission is narrower than a general-purpose computer's, so there is less support for anything that doesn't serve the job.
- **The hardware often has constraints.** A CPU may run slower to save battery. Less memory makes it cheaper to manufacture. Processors come only in certain speeds, or with only a subset of peripherals.
- **The software has constraints too.**
  - It may have to be **deterministic** (exactly the same each time) or **real-time** (always reacting to an event fast enough).
  - It may have to be **fault-tolerant**, degrading gracefully when something goes wrong. This matters where servicing is infeasible, such as a satellite or a tracking tag on a whale.
  - Or it may have to **stop at the first sign of trouble** and say so clearly: a heart monitor should not fail quietly.
- The field isn't backward. It solves different problems. The interesting work is the piece between the hardware and the software.

**Check:**
- Reading only. The four software properties are given as the source defines them in its parentheses. They are not given stricter textbook definitions.

**How it plays in the video:**
- **Hardware limits:** the slate board, centre. Three gauges grow out of it: a CPU clock turned down, with a battery icon beside it (*slower, to save battery*); a RAM bar drawn short, with a coin beside it (*less memory, cheaper to build*); and a short row of copper pins with some missing (*only certain speeds, only some peripherals*). "A purpose-built system drops what the job doesn't need, and the hardware shows it."
- **Software limits, four cards** fanned out under the board:
  - *deterministic*: the same gold pulse train drawn three times, identical.
  - *real-time*: a rose event arrow and a gold deadline bar, with the response landing inside the bar.
  - *fault-tolerant*: the satellite and the whale tag. One module box goes red ✗, and the rest keep running at reduced brightness (*graceful degradation*).
  - *fail loudly*: the heart monitor stops with a clear red error message on its screen.

  "Which one you need depends on the job. A whale tag must keep going, because nobody can reach it. A heart monitor must stop and tell someone."
- One closing strip across the bottom: hardware (slate) on the left, application (blue) on the right, and a highlighted gap between them labelled *the piece between*. "That gap is what this series is about: getting the part between the hardware and the application done well."

**Terms introduced:** deterministic, real-time, fault-tolerant, graceful degradation.

---

### 1.3 Cross-compilers, and which languages *[p. 12]*

**What the source covers:**
- **Cross-compilers:** the compiler runs on your desktop or laptop, but the code it produces does not. The cross-compiled **image** runs on the target. The vendor usually sells a cross-compiler or lists the available ones. Many larger processors use GNU tools such as GCC.
- **Languages:** embedded compilers often support only C, or C and C++. Some embedded C++ compilers implement only a subset: multiple inheritance, exceptions and templates are commonly missing. Other languages are growing in popularity, but C and C++ remain the most common.
- **Object-oriented design in any language:** the principles of encapsulation, modularity and data abstraction apply in nearly any language. The aim is a design that is robust, maintainable and flexible.
- A whole embedded system can be seen as an object in a larger system: a remote control talking to a smart TV, a distributed control system in a factory, an airbag deployment sensor in a car.
- But don't adhere strictly to every object-oriented principle. Embedded systems get pulled in too many directions. Recognise the trade-offs, then balance software design goals against system design goals.
- The language matters less than the concepts.

**Check:**
- Reading only. "Commonly missing" stays as a hedge on screen. The video does not claim any particular compiler lacks these features.
- The top half of the p. 13 figure (Source.c → cross-compiler and linker → image file for processor → loaded into code space) is drawn here. The bottom half is drawn in §1.4.

**How it plays in the video:**
- **Build, cross:** the first half of the computer-and-target diagram, drawn fresh. On the left is a large rounded panel labelled *your computer* (paper-white outline). On the right is a slate chip labelled *embedded processor*. It builds up in this order:
  1. A blue file `source.c` appears in the left panel.
  2. An arrow leads to a box *cross-compiler and linker*.
  3. A down arrow leads to a file *image for the processor*.
  4. A thick copper arrow labelled *load code to processor* crosses the gap into a box *code space* inside the chip.

  The laptop's own CPU icon gets a small grey ✗ over a "run" button: *built here, runs there.* "A cross-compiler runs on your machine and makes code your machine can't run."
- **Languages:** three code-card tabs, `C`, `C++` and *others*, with *others* drawn smaller and growing. On the `C++` tab three feature chips fade to dim grey: *multiple inheritance · exceptions · templates*, with the caption *often missing*. "Expect C, sometimes C++, and sometimes not all of C++."
- **Design in any language:** three blue chips, *encapsulation · modularity · data abstraction*, drop onto the plain C tab and stick. Zoom out: the whole board becomes one blue object box inside larger systems, shown as three small scenes. A remote control talks to a TV over a teal line. A factory has a row of controllers. A car has an airbag sensor. "From outside, the whole device is an object. Design inside it the same way, but don't follow any rule so strictly that it fights the hardware."

**Terms introduced:** cross-compiler, target, image, code space.

---

### 1.4 Debugging across a wire *[pp. 12–14]*

**What the source covers:**
- On a desktop you compile and debug on the same machine; the hardware doesn't know you're debugging.
- Embedded systems need a **cross-debugger** too. It runs on your computer and talks to the target through a special processor interface built for eavesdropping on the processor as it works. That interface is often called **JTAG** ("jay-tag"), whether or not it actually implements that standard. The figure labels it *JTAG or SWD*.
- Supporting the debug interface costs the processor resources and adds cost, so some processors support only a subset of debugging features.
- **Breakpoints.** For code loaded into RAM, a breakpoint modifies the code to say "stop here". For code running from flash (or other read-only memory), the processor instead sets an internal register, a **hardware breakpoint**. It compares that register with the address being executed on each cycle and stops on a match. Internal registers cost resources, so there are only a few hardware breakpoints, frequently only two. Debugging can change the timing, which leads to bugs that appear only when you are (or aren't) debugging.
- The box between PC and target goes by many names: hardware debugger, programmer, debug probe, in-circuit emulator (ICE), JTAG adapter. It is specific to a processor or family, so one project's debugger may not work on the next, and the costs add up.
- **printf debugging:** many systems are debugged mainly with `printf` or lighter logging to an otherwise unused communication port. It is useful, but it can change timing too, so some bugs appear only after the debug output is turned off.
- One more item for the to-do list: make the software debuggable in a somewhat hostile environment.

**Check:**
- **Correction (wording):** the source says that "adding a breakpoint causes the processor to modify the memory-loaded code". The processor doesn't rewrite its own code. The debugger writes the "stop here" instruction into the code in RAM through the debug interface. The voice says "the debugger".
- **Unclear, kept in the source's terms:** the source places the timing change right after the hardware-breakpoint comparator, as if the comparison itself slows the code. The voice keeps the source's general claim: debugging can change the timing, so some bugs show up only with the debugger attached, or only without it. It does not say the comparator causes this.
- "Frequently there are only two" hardware breakpoints is a typical count, not a rule. It stays as "often just two" and is never stated as a fact about a particular chip.
- The figure's labels are read from the rendered page:
  - left panel *Your computer*: Source.c, Cross-compiler and linker, Image file for processor, Cross-debugger (Stop and step through code · Look at variables · Reset processor), Serial port terminal;
  - right panel *Embedded processor*: Code space, Hardware support for debugging (limited resources), Running software outputs debug messages;
  - arrows: *Load code to processor* (one-way, to code space), *Debug interface (JTAG or SWD)* (two-way), *Serial* (one-way, from target to terminal).

  The redraw keeps these labels and arrow directions.
- Forward reference: "something we'll talk more about in Chapter 2" becomes a plain statement: debuggability is something you design in.
- **Pause beat 1 answer:** no. Flash can't be patched with a "stop here" instruction the way RAM can. The processor uses a hardware breakpoint register instead, and there are only a few of them.

**How it plays in the video:**
- **The other half of the diagram:** the same two panels from §1.3, with the build path dimmed. Three new rows build up in turn:
  1. A box *cross-debugger* with three bullets (*stop and step · look at variables · reset the processor*). A thick teal two-way arrow labelled *debug interface (JTAG or SWD)* connects it to a box inside the chip, *hardware support for debugging*, with a small slate tag *limited resources*. A small slate probe icon sits in the middle of the teal arrow, labelled *debug probe*. Grey aliases flicker past it: *programmer · ICE · JTAG adapter*.
  2. A box *running software outputs debug messages* inside the chip. A gold one-way arrow labelled *serial* runs from it to a *serial port terminal* box on the computer side.
  3. On a desktop, by contrast, the whole diagram folds into one panel: compiler, program and debugger share one machine. Then it unfolds again.

  "Embedded code is built on one machine, runs on another and is debugged across a wire. The chip has to spend some of its own hardware to let you look inside." Voice says JTAG as "jay-tag".
- **Breakpoints, in RAM:** a code card (blue gutter) of a small loop, sitting in a RAM block on the chip. A red breakpoint dot is placed on one line. The debugger reaches across the teal arrow and swaps that instruction for a rose *STOP* tile. The processor reaches it and halts. "In RAM, the debugger can just edit the code."
- **Pause beat 1 (4 s countdown):** the same code card, now inside a slate block labelled *flash (read-only)*, with a padlock. On screen: *Your code runs from flash. Can the debugger set a breakpoint by writing "stop here" into it?* Countdown ring top-right. Reveal: the rose *STOP* tile bounces off the padlock with a red ✗. Then a lilac register row slides out of the debug-support box, labelled *hardware breakpoint*, holding the breakpoint's address in hex. Below it, a gold program-counter tick advances line by line, and each step is compared with the lilac value. On a match the chip halts with a green ✓. "No. Flash can't be patched like that, so the chip compares every address it runs against a register. That takes real hardware, so there are only a few of these registers, often just two." A third red dot dropped on the card turns grey with *no register left*.
- **Timing and printf:** a gold scope panel shows a task's timing as a pulse train. With the debugger attached, the pulses stretch. Next, a blue `printf("…")` line is added to the code card, and the pulses stretch again; gold text runs out over the *serial* arrow to the terminal. The `printf` line is deleted, the pulses snap back to their real width, and a red ✗ bug icon appears that wasn't there before. "Watching the system changes its timing. Some bugs only show up when you stop watching."
- One closing line: *Add to the to-do list: make it debuggable.*

**Terms introduced:** cross-debugger, debug interface, JTAG, debug probe (hardware debugger, programmer, ICE, JTAG adapter), breakpoint, hardware breakpoint, flash, printf debugging.

---

### 1.5 Five resources, always short *[p. 14]*

**What the source covers:**
- An embedded system cuts out resources it doesn't need. The resources are:
  - memory (RAM);
  - code space (ROM or flash);
  - processor cycles, or speed;
  - power consumption, which means battery life;
  - processor peripherals.
- To some extent they can be traded:
  - code space for cycles (larger code that runs faster);
  - processor speed for power (run slower to use less);
  - a missing peripheral interface can sometimes be built in software from I/O lines and processor cycles.
- Even with trades, each supply is limited. Resource constraints are one of the most pressing challenges.

**Check:**
- Reading only. No sizes or numbers are given in the source, and none are added on screen.
- **Pause beat 2 answer:** I/O lines and processor cycles. These are the source's own words. The serial port is the video's example of a "particular peripheral interface". The video doesn't name a technique beyond "build it in software".

**How it plays in the video:**
- **Five gauges** on the slate board, each with its own icon, filling in one by one:
  - *RAM*, a short bar;
  - *code space (flash)*, a short bar;
  - *cycles*, a clock dial;
  - *power*, a battery;
  - *peripherals*, a short row of copper pin blocks with labels like *timer* and *ADC*.

  Every gauge is drawn small for its job. "Five things you'll run short of, all of them chosen by someone trying to make the device cheaper, smaller or longer-lasting."
- **Trades,** drawn as a balance between two gauges, two at a time:
  - *code space ⇄ cycles*: the flash bar grows while the cycles dial frees up (*bigger code, faster code*);
  - *cycles ⇄ power*: the clock dial turns down while the battery fills.

  "To a point, you can pay for one with another."
- **Pause beat 2 (4 s countdown):** the peripheral row has no *serial* block, and a red outline marks where it would be. On screen: *This chip has no serial port, and your product needs one. What can you spend to get it anyway?* Countdown ring top-right. Reveal: two copper pins light up, and the cycles dial drops a notch. A blue software module labelled *serial, in software* sits on top and drives a gold square wave out of the pins on the scope panel. "Pins and processor time. The software wiggles the lines itself. It works, but it costs cycles that were meant for something else."
- Closing frame: all five gauges at once, each with a hard cap line. *Trade them, but every supply is limited.*

**Terms introduced:** RAM, code space (ROM or flash), processor cycles, power budget, peripheral, I/O line.

---

### 1.6 Hardware, the factory, the field, and change *[pp. 14–15]*

**What the source covers:**
- **Working with hardware:**
  - cross-debugging adds friction;
  - during **board bring-up** you can't always tell whether a bug is in the hardware or the software;
  - your software can actually damage the hardware;
  - you have to know what the hardware can do, and that knowledge may not carry over to the next system, so you learn quickly.
- **Manufacturing:** the system must be made for a reasonable cost and reproduced faithfully. Supporting manufacturing is part of the software's job.
- **The field:**
  - in consumer products, bugs go into millions of homes;
  - in medical, aviation and other critical products, they may be catastrophic, which is why there is so much paperwork;
  - scientific and monitoring units may never be retrieved, or only at great risk and expense, like devices in volcano calderas.

  The device's life after it leaves you shapes the design.
- **Change, the largest challenge:** product goals and project needs change over a lifetime. Early on you hack something together; later you build infrastructure for debugging, robustness and flexibility, and decide how much of it you can afford in development time, RAM, code space and cycles. Development is rarely complete. Being purpose-built has a side effect: the system may not support change as the application morphs. So predict which constraints will bite *later*, and design for the likely paths. "Get out your crystal ball."

**Check:**
- Reading only.

**How it plays in the video:**
- **A device's journey,** left to right along one copper trace:
  1. *Bench*: the board with a question mark split half slate, half blue (*hardware bug or software bug?*), and a faint red puff over one pin (*software can damage hardware*).
  2. *Factory*: one board copied into a neat grid of identical boards (*made cheaply, made the same*).
  3. *Field*: the grid scatters into three scenes. Houses multiply into thousands, with one red ✗ bug copied into every one. A hospital and an aircraft carry a tall stack of paper. A volcano has a small device inside the caldera, with the caption *no one is coming back for it*.

  "Most software is finished when it ships. Embedded software ships inside an object, and the object goes somewhere."
- **Change:** the same journey, but now the destination keeps moving. The target flag on the right hops to new places as the trace extends. Infrastructure blocks (blue: *logging*, *tests*, *update path*) stack up over the bench, each one subtracting from the five gauges of §1.5 drawn small in a corner. A flat crystal-ball icon glows over the next fork in the trace. "The hardest constraint is change. A system built for exactly one job may not bend when the job changes, so guess where it will bend and leave room there."

**Terms introduced:** board bring-up, manufacturing, the field.

---

### 1.7 Principles: a puzzle that changes over time *[pp. 15–16]*

**What the source covers:**
- Embedded systems are like a jigsaw puzzle whose pieces interlock only one way. Forced pieces give a picture that's not what's on the box. Drop the idea of one final version shipped at the end. The puzzle has a time dimension: conception, prototyping, board bring-up, debugging, testing, release, maintenance, and repeat. Flexibility covers the code's whole life-span, not just what it can do now.
- **Modularity:** separate functionality into subsystems and hide each one's data. **Encapsulation:** interfaces between subsystems so they know little about each other. **Loosely coupled** subsystems let you change one area with confidence that another won't break. Rule of thumb for where to cut: which parts can change independently. Physical things help: if a sensor X talks over a communication channel Y, they're good candidates for separate modules.
- **Testing:** with objects, you can test. Bugs caught before release are like gifts; the earlier, the cheaper to fix. Think about how you'll test a piece of code while you write it. Tests improve the code and document it.
- **Comments:** not `i++; // increment the index`. Write for future-you, a year later, who has forgotten the clever trick: someone with your brains and background. Document what the code does, not how.
- **Optimise later:** resist optimising early. Make the features work, test them, then make them smaller or faster as needed. Find the big resource consumers first; a rare function isn't worth speeding up if a frequent one dominates.

**Check:**
- The code line is shown exactly as in the source: `i++; // increment the index`. It is deliberately a bad comment, and it's correct C (a statement with a line comment).
- The quotation that closes this section names a person, so it is left out. The principle ("make it work, then measure, then optimise where it matters") is the source's own text and stays.

**How it plays in the video:**
- **The puzzle with a time axis:** a flat jigsaw of a few pieces, coloured blue, teal and slate. A piece is forced in and the picture on top cracks slightly; a ghost of the box-lid picture sits above for comparison. Then the puzzle is pulled out along a time axis into a loop of stages, each a small label: *conception → prototyping → bring-up → debugging → testing → release → maintenance → ↻*. The puzzle redraws itself slightly differently at each stage. "There's no final picture. The code has to keep fitting as the project moves around this loop."
- **Modules and interfaces:** standard layering, building from the bottom:
  1. A slate *sensor X* and a slate *channel Y* sit at the bottom as separate hardware objects with copper pins.
  2. Above each, a blue module box (*sensor module*, *comms module*), each with its own data drawn inside it as a closed box.
  3. Teal interface bars appear between the modules and between modules and hardware.
  4. *Sensor X* is swapped for a different sensor icon. Only the box directly above it changes colour while it updates, and everything above the teal bar stays still, with a green ✓.

  "Cut where things can change independently. In embedded work the hardware often shows you where: two physical things, two modules."
- **Tests and comments, one frame.** On the left, a small gift box opens to reveal a red ✗ bug, with a timeline under it whose fix cost grows from left to right; the gift sits at the cheap end. "A bug caught before release is a present." On the right, a code card shows `i++; // increment the index`. The comment is struck through, then replaced by one blue line describing what the loop is *for* (a placeholder reading *// …what this does, and why*). "Write the comment for yourself, a year from now."
- **Optimise last:** a bar chart in gold of time spent per function. A tiny, rarely called function gets polished to a shine, and the total bar barely moves. A large, frequently called one is untouched. Then the order flips: *make it work → test it → measure → shrink or speed up the big one*. "Measure where the resources go before you start tuning."

**Terms introduced:** modularity, encapsulation, loose coupling, subsystem / module.

---

### 1.8 The prototype is not the product *[p. 16]*

**What the source covers:**
- "I already have a working system on an Arduino or Raspberry Pi Pico. I just need to ship it." Off-the-shelf maker boards are great for prototyping, but **the prototype is not the product**.
- **Tasks often forgotten:**
  - How will the firmware update?
  - Does it need to sleep to save power?
  - Is there a watchdog for catastrophic errors?
  - How much space and how many cycles are kept for future fixes?
  - How do you manufacture many instead of one hand-built unit?
  - How do you test for safety, odd user commands, corner cases and broken hardware?
- **Why custom boards:** dev boards can be too delicate (fragile wires), too expensive, too power-hungry, the wrong size or shape, or not tough enough for the environment (temperature swings in a car, getting wet, going to space).
- **What a custom board changes:**
  - it usually removes the programming and debugging hardware that dev boards carry;
  - it pushes you out of the simplified environments and frameworks;
  - in exchange, the vendor's hardware abstraction layers with a traditional compiler give smaller (often faster) code;
  - with nothing between you and the processor you get deterministic, real-time handling;
  - you may use and configure an **RTOS**;
  - library licensing is easier to understand;
  - an external programmer/debugger lets you see inside the code, beyond `printf`.
- There is a chasm between one unit on your desk and a thousand or a million in the field. All the features working once, in perfect conditions, doesn't mean the project is done.

**Check:**
- Reading only. The board names are products, not people, so they may be spoken. On screen the boards are generic flat icons with no logos.
- The source's last line ("you'll need a book like this one") is dropped. The video says plainly that this is the point where the resource constraints start to matter.

**How it plays in the video:**
- **"It already works":** a flat maker-board icon on a desk, wired to an LED and a button with loose jumper wires. The LED blinks and a green ✓ appears. A stick figure holds a sign: *just need to ship it*. Then a long checklist unrolls beside it, each item with an empty box: *firmware updates? · sleep for power? · watchdog? · room for future fixes? · build a thousand? · safety, odd inputs, corner cases, broken hardware?* None is ticked. "The prototype is not the product."
- **Why a custom board:** the maker board takes five small red hits in turn: a jumper wire snaps; a price tag is too big; a battery drains fast; the outline doesn't fit inside a product outline; and a raindrop, a thermometer and a rocket appear (*wet, hot and cold, space*). A smaller custom slate board slides in with its copper pins neatly routed.
- **What you lose, what you gain:** a two-column card.
  - *Lost* (red ✗): the onboard programmer and debugger, the simplified environment.
  - *Gained* (green ✓): the vendor's HAL with a traditional compiler (a teal HAL bar under blue code, with a smaller code-size bar), deterministic and real-time handling, an optional RTOS (a teal box labelled *RTOS*), licences you can read, and an external debug probe on a teal arrow giving a view inside the code.

  "On the custom board, nothing sits between you and the processor. That costs effort, and it buys control."
- Closing: one board on a desk on the left; on the right, a field of a million dots. A gap between them is labelled *the chasm*. "It worked once, on your desk, in perfect conditions. Shipping a million is a different job, and it's the moment the resource limits start to bite."

**Terms introduced:** maker / development board, custom board, firmware update, watchdog, hardware abstraction layer (HAL), RTOS.

---

### 1.9 Hello world, and what happens before `main()` *[p. 18]*

**What the source covers:**
- The question: here is a computer with a compiler and an editor. Write "hello world". Then take a name from the command line. Finally, say what happens before your code runs, before `main()`.
- **Part one** tests blank-slate programming in any language you claim: knowing which header to include, using command-line arguments in C and C++, and fixing syntax errors from compiler messages.
- **Part two** is where embedded starts. "You know, the program runs" is the weak answer. A good answer knows the program needs initialisation beyond the source, on any platform:
  - mentions of `start` or `cstart`;
  - setting the exception vectors to handle interrupts;
  - initialising critical peripherals;
  - initialising the stack;
  - initialising variables;
  - calling constructors for any C++ objects.

  It also separates what happens implicitly (by the compiler) from what happens explicitly (in initialisation code).
- The best answers go step by step, often starting at the **vector table** and the **reset vector**, then to power-on behaviour.
- Going further: why can't an embedded system be running 1 microsecond after the switch is flipped? Because of power sequencing, power ramp-up time, clock stabilisation time, and the processor's reset/initialisation delay.

**Check:**
- **The hello-world code is the video's own.** The source gives the question but no code. Read carefully:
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
  `printf` is declared in `<stdio.h>`. `argv[1]` is read only when `argc > 1`, so it exists. `argv[0]` is the program name. The format has one `%s` and one argument. Nothing was compiled.
- The source lists the before-main steps but doesn't give them a strict order. The video draws them as a timeline with three stages, which follows the source's own description:
  1. power-on: power sequencing and ramp-up, clock stabilisation, reset delay;
  2. the reset vector in the vector table;
  3. startup code (`start` / `cstart`) doing the listed jobs, then `main()`.

  The order *within* the startup-code stage is left unnumbered on screen. No vendor's particular startup sequence is claimed.
- The interview framing ("interview question", the person thanked, "what I look for as the interviewer") is dropped. It is asked plainly as a question worth being able to answer.
- Forward reference ("covered later in the book") is dropped; the terms are named here and nothing more is promised.
- **Pause beat 3 answer:** the list above. Any of stack, variable initialisation, interrupt vectors, critical peripherals, C++ constructors or the reset vector counts as a good start.

**How it plays in the video:**
- **Hello world, two steps:** a code card with a blue gutter types the program above. First comes the bare `printf("Hello, world!\n");` version, then the `argc`/`argv` branch slides in. A terminal below runs it twice: `./hello` prints `Hello, world!`, and `./hello Ada` prints `Hello, Ada!` ("Ada" is a placeholder argument, not a person on screen; swap it for `there` if preferred). "Here's a question worth being able to answer. Part one is easy: write hello world, then greet a name from the command line."
- **Pause beat 3 (4 s countdown):** the code card shrinks to its first line, `int main(…) {`, with a blank band above it labelled *before main*. On screen: *Before `main()` runs, what has to happen? Name as many steps as you can.* Countdown ring top-right.
- **Reveal, built right to left back from `main()`:**
  1. Right next to `main` is a blue box *startup code (`start` / `cstart`)*. Five chips stack inside it, unnumbered: *set up the stack · initialise variables · set the exception vectors (interrupts) · initialise critical peripherals · run C++ constructors*. The exception-vectors chip is rose.
  2. Before that is a lilac table of address rows labelled *vector table*. Its top row, *reset vector*, glows rose, and an arrow from it points at the startup code.
  3. Before that, on a gold scope panel, the power-on stage: the supply voltage ramps up from 0, a clock waveform starts ragged and settles into a clean square wave, and a short flat stretch is labelled *reset delay*. A slate power switch sits at the far left.

  Each chip carries a small tag, *compiler-supplied* or *your init code*, in two shades. "'The program just runs' isn't the answer. Before your first line, something set up the stack, gave your variables their values, pointed the interrupts somewhere and woke the hardware. And before any of that, the power had to come up and the clock had to settle."
- **The follow-up:** a stopwatch over the power switch reads *1 µs*. On screen: *Why isn't it running yet?* Point at the three gold stretches in turn: *power ramp-up · clock settling · reset delay*, then *power sequencing* as a small label over the supply. "That's why a device can't be running a microsecond after you flip the switch."

**Terms introduced:** `main()`, command-line arguments (`argc`, `argv`), startup code (`start`, `cstart`), stack, exception vectors, vector table, reset vector, power sequencing, clock stabilisation.

---

### 1.10 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built over the slate board from the cold open:
  1. *An embedded system is purpose-built for one job*: narrower hardware, and software that may have to be deterministic, real-time, fault-tolerant, or quick to stop.
  2. *You build on one machine and run and debug on another*: a cross-compiler, a debug probe on a JTAG-style interface, few hardware breakpoints, and `printf` that changes the timing.
  3. *Five resources are always short*, and change is the hardest constraint: RAM, code space, cycles, power, peripherals. Trade them, measure them, and design for the change you can predict.
  4. *Modules behind interfaces, tested early, optimised last*, and the prototype is not the product.
- One-line close, on the startup timeline from §1.9: "Every embedded program starts long before `main()`. Knowing the hardware well enough to see that is where the craft begins."
- End card: *Purpose-Built · video 1 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 1.1 Cold open — 2
- 1.2 Narrow job, tight limits — 2
- 1.3 Cross-compilers, and which languages — 3
- 1.4 Debugging across a wire — 5 (pause beat 1)
- 1.5 Five resources, always short — 3 (pause beat 2)
- 1.6 Hardware, the factory, the field, and change — 2
- 1.7 Principles: a puzzle that changes over time — 4
- 1.8 The prototype is not the product — 3
- 1.9 Hello world, and what happens before `main()` — 3 (pause beat 3)
- 1.10 Outro — 1
- **Total: 28 frames, ≈ 16 min**

**Corrections to the source:**
- Breakpoints in RAM: the source says "the processor" modifies the loaded code. It is the debugger, through the debug interface, that writes the "stop here" instruction. The voice says "the debugger".
- Not a correction, but unclear: the source puts the timing change right after the hardware-breakpoint comparator. The video keeps only the general claim that debugging (and `printf` logging) can change timing.

**Open choices:**
- Title alternatives: "Before Main"; "Not a Computer".
- The hello-world C program is the video's own, because the source asks the question but gives no code. OK to show it? The `./hello Ada` example argument could be any word.
- The closing quotation on optimisation is dropped because it names a person. Its principle stays in the voice. Alternatively, show the quote's words unattributed. That's not recommended, since it reads as if the line were ours.
- Pause beat 3 has an open-ended answer (a list). If a countdown feels wrong for "name as many as you can", it could move into the outro as a plain question, and §1.5's trade-off would become the last beat.
- The maker boards are named in the voice ("an Arduino or a Raspberry Pi Pico"), but drawn as generic icons. Drop the names if product names should stay out too.

---

## Part 2. Sketching the system, and designing it for change *[pp. 19–36]*

**Video:** "Draw It Four Ways" — video 2 of 11 · ≈ 19 min · ≈ 32 frames · pause beats: 3 (§2.6 which box answers to two bosses once the serial number moves into the flash; §2.7 which low-level boxes in the layering diagram could fold into the box above them; §2.11 which layers change when the SPI flash becomes an I2C EEPROM)

No code was compiled or run. Every snippet and diagram below was checked by reading; the one number on screen (the flash size) was redone by hand. The running example is the source's own: a device with a screen. It keeps bitmaps and fonts in an external flash chip on SPI, drives an LCD over a parallel interface and dims the backlight with PWM. Every diagram in the video draws this one device, with the same box names throughout:
- hardware: Flash, LCD, Backlight
- drivers: SPI, Flash, Parallel I/O, PWM out
- modules: Text and fonts, Images, Generated graphics, Rendering, Display, Sensor, Logging, Main

Colours follow §11. Hardware chips are slate with copper wires. Drivers and any interface are teal; they are the code that touches hardware or hides something. Modules above them are blue. A shared resource gets a red flag.

### 2.1 Cold open *[pp. 19, 29]*

**What the source covers:**
- The opening argument: even small embedded systems have so many details that you need a view of the whole system. Embedded systems depend heavily on their hardware, and unstable hardware makes the software look buggy. A good design starts as an OK design that is improved, ideally before implementation. A system architecture diagram is the way to see the system, whether you are designing it or trying to understand "the pile of code handed to you".
- The goal of the diagrams, stated up front: to architect the software for changing requirements and hardware, through encapsulation, information hiding and good interfaces between modules.

**Check:**
- The cold open uses a scenario of our own, built from two changes the source raises later: a different flash chip ("exactly which flash chip is used will likely change") and a new serial-number requirement. Neither is embellished beyond what the source says.

**How it plays in the video:**
- The device as a flat icon: a small slate box with a screen showing a picture and a line of text. Behind it, a stack of grey file icons: the code. Two cards drop in from the top. One reads *The flash chip is changing.* The other reads *Every unit needs a serial number.* Red ripples spread from each card through the file stack, touching file after file. "Two small changes. Which code do they touch? If you can't answer that before you start typing, the code will answer it for you."
- The ripples freeze. A pencil sketches four empty frames across the screen, each with a label: *context · block · organigram · layering*. "There's a better place to start: four quick sketches of the same system, each from a different side. Then you can make the changes land in one box instead of everywhere."
- Title card: **Draw It Four Ways** · Purpose-Built · video 2 of 11.

**Terms introduced:** system architecture (named).

---

### 2.2 Refresher: the board and its parts *[pp. 21–24]*

**What the source covers:**
- Nothing here as a refresher. The source introduces flash memory and SPI in passing (p. 21): flash is a relatively inexpensive memory used in many devices. Many flash chips talk over SPI (Serial Peripheral Interface, "usually pronounced 'spy'"), a kind of serial communication. Most processors can't execute code over SPI, so the flash is used for storage off the processor. The LCD, parallel interface, backlight and PWM appear in the diagrams without being explained.

**Check:**
- The SPI expansion and the "spy" pronunciation are as in the source. Parallel and PWM are given one plain line each, using what the words mean and nothing vendor-specific. PWM is described only as "a pin switched on and off quickly; the share of time it's on sets the brightness".

**How it plays in the video:**
- One frame. The recurring slate microcontroller sits in the centre with copper pins. Three peripherals hang off it, each wired as it builds:
  - **Flash** (left), linked by four copper lines bundled and labelled *SPI*. Caption: *cheap storage for pictures and fonts; data goes over a few wires, one bit at a time*.
  - **LCD** (right), linked by a wide ribbon of copper lines labelled *parallel*. Caption: *many wires at once*.
  - **Backlight** (below the LCD), linked by one copper line. On it, a small gold square wave on a scope panel, with the high share shaded and the label *PWM*. Caption: *on and off fast; more on-time, more light*.
- Inside the processor, a faint blue label: *your code lives here*. "An embedded system is a computer built for one purpose. This one shows pictures on a screen. Everything in this video is about the code inside that processor, and how to arrange it so the chips around it can change."

**Terms introduced:** flash memory, SPI (said "spy"), parallel interface, PWM (named), driver (named: "code that talks to one piece of hardware").

---

### 2.3 Getting started: build it, or take it apart *[pp. 19–20]*

**What the source covers:**
- There are two ways in. **Composition** starts from a blank slate, with an idea or end goal and nothing in place, and the blank page can seem vast. **Decomposition** starts from an existing product and breaks it into smaller parts to understand its internals. This is the usual case when you join a team with a close deadline, a lot of code and little documentation.
- You may want two diagrams: one local to the code you work on, and one global for the whole product, so you can see how your piece fits. If a drawing gets too complex, bundle some boxes into one and expand them in another drawing.
- These are **sketches, not documentation**. Each is a way of thinking about the system from one perspective. Keep them messy enough that redoing one doesn't make you give up; pencil and paper are fine.
- Work bottom-up from the hardware, because the product depends on the hardware being stable and accessible. Going top-down from the system functions is possible and often better. Treat the hardware as **archetypal**: assume some processor exists that does what you need, and work out the architectures before the specifics.
- Four diagrams are recommended: context, block, organigram, layering.

**Check:**
- Nothing to compute. The source's first person ("pencil and paper is my personal favorite") becomes a plain recommendation.

**How it plays in the video:**
- **Two ways in**, side by side. Left: a blank sheet with a single star labelled *goal*, and pencil lines growing outward into boxes, labelled **composition**. Right: a finished device icon that comes apart into blue boxes, which settle into a rough diagram, labelled **decomposition**. Under it, three small grey tags: *close deadline · lots of code · little documentation*. "Either you start from nothing, or you start from somebody else's code. Both end up with the same sketches."
- **Sketches, not documents:** the four empty frames from the cold open, now drawn with a deliberately wobbly hand-drawn stroke. One box gets crossed out and redrawn bigger. A second, smaller sheet slides out beside the main one: *local (your piece)* beside *global (the product)*. Three boxes on the global sheet collapse into one box with a "+" badge, which opens into its own sheet. "Messy is the point. If redrawing it is painful, you won't redraw it, and you'll need to."
- **Start at the hardware**, one line: a slate chip outline with a question mark inside labelled *some processor that does what you need*. "We'll start from the hardware and work up, because everything above depends on it behaving. The exact part can wait."

**Terms introduced:** composition, decomposition, archetypal hardware, the four diagrams (named).

---

### 2.4 The context diagram *[pp. 20–21]*

**What the source covers:**
- The first drawing shows how the system fits into the world. For a children's toy it may be just a stick figure and some buttons on the toy. For a device feeding a network of seismic sensors, with an extra output to local scientists, it reaches beyond the piece you are building.
- Don't worry about what is inside any box, including your own. Focus on relationships between your device, users, servers, other devices and other entities.
- Questions to ask: What problem is it solving? What are the inputs and outputs of your system, of the users, of the system at large? Focus on use cases and the interactions that face the world.
- Ideally it helps define requirements and anticipate changes. In practice, it reminds you of the device's goals as you get deeper into the software.

**Check:**
- The figure was read from the rendered page. The simple diagram has two stick figures (an adult and a child) beside a toy that says "Hello, my name is Toy. I mean you no harm!", with an arrow to *Activity buttons* on its paws. The complex diagram has *My device* ↔ *Server* ↔ *Someone else's devices* (a stack). *My device* ↔ *Local scientist* is a two-way arrow, and *Server* → *Emergency service* is a one-way arrow labelled *Early warning*. The redraw keeps these boxes and arrow directions.

**How it plays in the video:**
- **The toy:** a flat blue toy icon with a speech bubble, *Hello, my name is Toy. I mean you no harm!*, two plain stick figures beside it, and a small arrow to *activity buttons*. "For a toy, the world is a child and some buttons. That's the whole context diagram, and it's still worth drawing."
- **The seismic sensor**, built left to right in one frame:
  1. A blue box *My device*.
  2. A two-way arrow to *Server*, then another to a stack of three boxes, *Someone else's devices*.
  3. Down from *My device*, a two-way arrow to a flat scientist icon, *Local scientist*.
  4. Down from *Server*, a one-way arrow labelled *Early warning* to a flat responder icon, *Emergency service*.

  Each box stays empty, and a faint *?* inside *My device* fades out. "Nothing inside the boxes, not even yours. Just who talks to whom, and what crosses each line."
- The four questions type themselves beside the diagram: *What problem does it solve? · Inputs and outputs: of the device, of the users, of the whole system?* "In practice, this is the sketch you come back to when you've lost track of what the device is for."

**Terms introduced:** context diagram.

---

### 2.5 The block diagram *[pp. 21–25]*

**What the source covers:**
- Start with the physical elements and think in objects, whatever the language. Each chip attached to the processor is an object, and each communication method (the wires) is another object. Draw the processor in the centre, the communication boxes inside it, and each external component attached to its communication box.
- The example: a schematic shows a flash chip attached to the processor over SPI. A hardware block diagram (ideally provided by the electrical engineer) simplifies it to *FLASH — SPI — Processor*. The software block diagram puts the flash outside and an SPI box inside the processor: "we'll need to write some SPI code". At this stage it mirrors the hardware; it will diverge.
- Next, add a flash box inside the processor for flash-specific code. Keep the communication method separate from the component. If several chips share a bus, they all go to the same communication box, and the diagram then warns you about sharing that resource: performance and contention.
- Keep details out; summarise each chunk enough to fit in a box.
- Then add higher-level functionality. The flash stores bitmaps for a screen, so add a *display assets* box (no off-chip element, so it goes inside the processor), boxes for the screen and its communication method, and a box that moves flash-based assets to the screen. Too many boxes is better than too few; combine later. Add databases, buffers, command handlers, algorithms and state machines, and represent everything from the hardware up to the product function.
- **Tip:** for an existing codebase, list the code files (or directories and libraries if there are too many). Someone decided these are modules, so each becomes a box. Placing and ordering them is a puzzle.

**Check:**
- The schematic snapshot was read from the rendered page. It shows an *M25P80-VMNGTP* flash labelled *1Mx8 Flash* next to an *LPC1313FBD48,151* processor (U22), with pull-up resistors and 3V3 rails.
  - The flash's *SO* (pin 2) goes to net *uMISO*, which reaches processor pin 27 *PIO0_8/MISO*.
  - Its *SI* (pin 5) goes to *uMOSI*, reaching pin 28 *PIO0_9/MOSI*.
  - Its *SCLK* (pin 6) goes to processor pin 22 *PIO0_6/SCLK*.
  - Its *CS#* (pin 1) goes to *FlashCS#* on pin 31.

  The directions are consistent: the flash's serial out is the processor's input (MISO).
- One pin label reads *P102_11/SCK*, where every other port pin reads *PIOn_m*; it is almost certainly *PIO2_11/SCK*. Its pin is used as the chip select, not as a clock. The flash's pin 7 is labelled *RST#*; that is a datasheet detail that can't be checked by reading.
  - **The video doesn't redraw the schematic pin by pin.** It shows a simplified schematic: a flash chip, a processor and four labelled copper lines (*CS#*, *SCLK*, *MOSI*, *MISO*), plus a grey part label *1M × 8 flash*.
- Arithmetic: 1M × 8 bits = 1,048,576 × 8 = 8,388,608 bits = 8 Mbit = 1 MB, which is consistent with the "80" (8 Mbit) in the part name. Only *1M × 8 = 8 Mbit = 1 MB* would appear on screen, and only if a size is wanted.
- The detailed block diagram, read from the page:
  - Outside the processor, left: a *Flash* chip with sections *Version*, *Image data* and *Font data*, wired to *SPI*.
  - Inside *MAIN PROCESSOR*: *SPI*, *Flash Driver*, *Images*, *Text*, *Generated graphics*, a tall *Rendering*, *Screen buffer*, *Parallel LCD Driver*, *Backlight* and *PWM out*.
  - Outside, right: an *LCD* and a *Backlight*, wired to *Parallel LCD Driver* and *PWM out*.

  The redraw keeps these boxes, with *Text* renamed *Text and fonts* to match the later diagrams.

**How it plays in the video:**
- **Schematic to block, three rows, building down** (one frame):
  1. The simplified schematic (slate chips, copper lines, four signal labels). "This is what the hardware designer draws."
  2. It condenses into a hardware block diagram: slate *Flash* box — copper line labelled *SPI* — slate *Processor* box.
  3. The software block diagram: the same, except the *SPI* label slides off the wire and becomes a small teal box inside the processor. "Same picture, one change. The SPI box is inside the processor, because that's code you have to write."
- **Separate the wire from the chip:** a teal *Flash driver* box appears inside the processor beside *SPI*. A second slate chip (*another SPI chip*, grey) attaches outside, and its wire runs into the same SPI box, which gets a small red flag: *shared: who goes first?* "Keep the bus and the chip in separate boxes. When two chips share one bus, the diagram shows it, and that's a warning you want early." The grey chip fades out again; it isn't part of the example.
- **Up to the product:**
  1. Blue boxes appear one by one inside the processor, in the source's order: *Images*, *Text and fonts*, *Generated graphics*, a tall *Rendering*, *Screen buffer*.
  2. Teal *Parallel LCD driver* and *PWM out* come next, with a blue *Backlight* beside *PWM out*.
  3. Outside, a slate *LCD* and slate *Backlight* wire to their drivers, and the external *Flash* gains three stripes: *Version · Image data · Font data*.

  "Too many boxes is better than too few. You can always merge them later. The aim is everything from the wires up to what the product does."
- **The codebase tip**, as an aside strip: a folder tree (`spi/`, `flash/`, `render/`, `lcd/`, …) whose names pop out into blue boxes. "Inheriting code? The file and directory names are someone's idea of the modules. Start there."

**Terms introduced:** block diagram, schematic (named), communication box, shared resource (first flag).

---

### 2.6 The organigram *[pp. 26–29]*

**What the source covers:**
- The organigram looks like an organisation chart, so think of it as one. Upper components tell lower ones what to do. Communication goes both ways: lower pieces act on orders, provide requested information and tell their boss when errors arise. It shows control and dependencies as a hierarchy with `main` at the top.
- To build it, put `main` on top and the product or algorithm features below it, most complex on top. Then fill in the lower-level objects each one uses: SPI is used by flash, which is used by display assets, and so on. New pieces may appear; add them to the block diagram too.
- The example tree: *Main* → *Display*, *Sensor*, *Logging*; *Display* → *Rendering* → *Text and fonts*, *Images*, *Generated graphics*, *LCD* (→ *Parallel interface*). *Text and fonts* and *Images* both → *Flash* → *SPI*.
- Text and images share the flash driver and its child SPI driver. Sharing is often necessary but is a red flag: you must avoid contention and make sure the resource is available. Here, *Rendering* controls both and can make sure only one is needed at a time, so a conflict is unlikely.
- **New requirement:** each unit needs a serial number, programmed in manufacturing and reported on request. Another memory chip would add cost, board complexity and software complexity. The existing flash has room, so only the software gets more complex ("(Sigh.)"). *Logging* → *Print serial number* → *Flash*.
- If logging reads the serial number asynchronously from the display assets (two threads, or display assets used in an interrupt), the software must avoid collisions and corruption. Every such "A and B, but watch out for C" makes the system less robust, is hard to document, and hurts design, implementation and maintenance. Here a flag fixes it easily, but every shared resource deserves thought.
- The metaphor again: someone managed by two bosses gets conflicting instructions and priorities.
- **Note:** for an existing codebase, build the organigram by stepping through the code in a debugger from `main()`, into interesting functions, without getting lost in details.

**Check:**
- Both organigrams were read from the rendered pages. In the first, *Flash* → *SPI* is drawn as two parallel lines, one per user (text, images). In the second it is three lines, the third coming from *Print serial number*, which is drawn as a long line around the *LCD* branch. The redraw keeps this "one line per user through the flash" detail; it makes the pause answer visible.
- *Sensor* and *Logging* have "…" children in the source; keep them as "…".
- **Addition for consistency, not a correction:** the source's organigram has no *Backlight* / *PWM out*, which appear in its block and layering diagrams. The video adds *Backlight* → *PWM out* under *Rendering* (rendering "had to control all the bits and pieces below it"), so every diagram has the same boxes. See Open choices.
- The source's "(say I have two threads…)" is first person; the video says "two threads, or an interrupt".

**How it plays in the video:**
- **The org chart:** a blue *Main* box at the top with a small tie icon. Lines grow down to *Display*, *Sensor* and *Logging*, then under *Display* to *Rendering*. Under *Rendering* a row appears: *Text and fonts*, *Images*, *Generated graphics*, *LCD*, *Backlight*. Teal drivers hang below: *Flash* (reached by two lines, from *Text and fonts* and *Images*), *SPI* under *Flash*, *Parallel interface* under *LCD*, and *PWM out* under *Backlight*. Arrows run both ways on one edge: down, *orders*; up, *answers, errors*. "Bosses on top, workers underneath, and workers report back, especially when something goes wrong."
- **One boss, two workers:** the two lines from *Text and fonts* and *Images* into *Flash* glow; the *Flash* box gets a small red flag. Then *Rendering* glows above both, and a green ✓ settles on the flag: *one boss decides who goes first*. "Text and images share the flash. That's a red flag. But rendering controls both, so it can make sure only one of them asks at a time."
- **Pause beat 1 (4 s countdown):** a card drops in: *New: every unit has a serial number, written at the factory, reported on request.* Two options appear: a new slate memory chip (crossed out, captioned *more cost, more board, more code*) and an arrow into the existing *Flash* (*it fits*). "(Sigh.)" appears as a small grey aside. Under *Logging*, a new blue box *Print serial number* appears with a dashed line hanging down. On screen: *The serial number lives in the flash. Which box now answers to two bosses?* Countdown ring top-right.
  - **Reveal:** the dashed line from *Print serial number* runs around the *LCD* branch and lands on *Flash*. A third line appears between *Flash* and *SPI*. *Flash* (and *SPI* under it) is outlined red, with two boss lines traced in different shades up to *Rendering* and *Logging*. "The flash. Rendering can keep text and images in line, but rendering doesn't manage logging. Two bosses, and nobody in charge of both."
  - A rose lightning line strikes *Images* (*used in an interrupt*) while *Print serial number* is mid-read. The flash's data stripe flickers red ✗ *collision*. Then a small teal flag icon (*owner: rendering | logging*) clips onto *Flash*, and the red turns green ✓. "Here a simple flag fixes it. But every shared box is one more thing you have to remember, and it's very hard to write down."
- **The debugger tip**, an aside strip: a call stack growing from `main()` as a cursor steps into functions, each new frame becoming a box in a small org chart. "Inheriting code? Step through it from `main` in a debugger, and draw who calls whom."

**Terms introduced:** organigram, hierarchy (control and dependencies), contention, collision, flag (as a resource owner marker).

---

### 2.7 The layering diagram *[pp. 29–30]*

**What the source covers:**
- The last drawing looks for layers, with each object drawn at its estimated size. Start at the bottom of the page with things that go off the processor (the communication boxes). Make one larger if it will be harder to implement, or all the same size if unsure.
- Add the items that use the lowest layer. Multiple users of a lower object should all touch it, which may mean making it bigger. Each object should touch everything it uses, if possible.
- "That was a little sneaky": size reflects complexity, and a resource with many users gets bigger so it can touch them all. That reflects real complexity, even if the module looks simple. It isn't only bottom layers: *Rendering* started small (moving data from flash to LCD is easy), then grew because it had to control everything under it. In the real project it became a large module, and then two.
- Reading it:
  - The diagram shows where layers are, and which resources are always used together and could be bundled. *LCD* and *Parallel I/O* touch only each other, and so do *Backlight* and *PWM out*; each pair could become one module.
  - Look horizontally too: *Fonts* and *Images* share the same connections above and below, so maybe they merge.
  - If several modules try to touch the same lower item, consider splitting it. For example, a flash driver just for the serial number, which reads it once at initialisation and never again, so the display subsystem keeps control of the flash.
- A good design saves time and money in implementation and maintenance.

**Check:**
- The figure was read from the rendered page:
  - Bottom row: *SPI* (small).
  - Above it: a wide *Flash* box spanning *SN*, *Fonts* and *Images*, with *Parallel I/O* and *PWM Out* to its right.
  - Next row: *SN*, *Fonts*, *Images*, *LCD*, *Backlight*.
  - Top: *Logging* (above *SN*), a wide *Rendering* spanning *Fonts* to *Backlight*, and *Generated graphics* at the top right, touching nothing below.
- **Correction:** the source's layering diagram puts *Generated graphics* beside *Rendering*, touching nothing, but its own organigram has *Rendering* using *Generated graphics*. By its own rule ("each object that uses something below it should touch all of the things it uses"), it belongs under *Rendering*. The video puts it in the row under *Rendering*, as a leaf.
- "LCD and parallel I/O boxes touch only each other" is read as: *Parallel I/O*'s only user is *LCD*, and *LCD*'s only lower box is *Parallel I/O* (*LCD* also touches *Rendering* above). The pause question is phrased to match.
- *SPI* also has a single user (*Flash*). The source doesn't suggest merging them. Elsewhere it says to keep the bus separate from the chip (so other chips on the same bus share one box) and that "exactly which flash chip is used will likely change". The pause answer uses both points to explain why *SPI* stays.
- The block and organigram call it *Text and fonts*; the layering figure says *Fonts*. The video keeps *Text and fonts* everywhere.

**How it plays in the video:**
- **Build from the bottom**, on a sheet with a faint ruler down the side (*size = how hard*):
  1. Teal boxes at the bottom: *SPI*, *Parallel I/O*, *PWM out*.
  2. *Flash* sits on *SPI*. Then *SN* (serial number), *Text and fonts* and *Images* come down onto *Flash*, and *Flash* stretches sideways until all three touch it.
  3. *LCD* sits on *Parallel I/O*, and *Backlight* on *PWM out*.
  4. *Generated graphics* takes its place in the same row.
  5. *Logging* lands on *SN*.
  6. *Rendering* arrives as a small blue box, then has to reach *Text and fonts*, *Images*, *Generated graphics*, *LCD* and *Backlight*. It stretches wide, its outline thickening.

  "Here's the sneaky part. A box that many things touch has to be big, and big means complicated, even if each job looks easy. Moving pixels from flash to the screen is simple. Coordinating all of this isn't. On a real project, rendering became a large module, and then two."
- **Pause beat 2 (4 s countdown):** the finished layering diagram, still. On screen: *Which low-level boxes have exactly one user, and could fold into the box above?* Countdown ring top-right.
  - **Reveal:** *Parallel I/O* slides up into *LCD*, and *PWM out* slides up into *Backlight*: each pair merges into one blue box with a teal edge, ✓. Then *SPI* glows as a third candidate. It doesn't merge; two notes appear beside it: *the flash chip may change* and *other chips on the same bus would share it*. "Two pairs that only ever touch each other can become one module each. SPI has one user too, but the flash chip is the part most likely to change, and the bus is the part you want to keep."
- **Sideways and splitting**, one frame: *Text and fonts* and *Images* pulse together, with matching connections above (*Rendering*) and below (*Flash*): *same inputs, same outputs: one module?* Then *Flash* with its three users: a slim teal sliver splits off under *SN*, labelled *read once at start-up*, and the flag between *Logging* and *Rendering* disappears. "Or break the shared thing apart: read the serial number once at start-up, and the display keeps the flash to itself."

**Terms introduced:** layering diagram, box size as complexity, bundling, splitting a shared resource.

---

### 2.8 Designing for change: encapsulate modules *[pp. 30–31]*

**What the source covers:**
- With the drawings done, ask one question before thinking about interfaces: *what is going to change?* Everything is experimental now, so anything could. The goal is to harden the architecture and code against likely changes to features or hardware.
- Some things are safe bets: the example needs a display, flash seems the best way to send it bitmaps, and many flash chips are SPI. But which flash chip will likely change, and so may the LCD, the image or font data, and even how they are stored. Boxes should be the **Platonic ideal** of each thing, not one implementation.
- **Encapsulate modules:** the diagrams lead to interfaces that don't depend on the content or behaviour of what they connect. That is encapsulation. Each box will probably get an interface. Collapse some now only if it reduces complexity without giving up too much future flexibility. Things to look for:
  - in the organigram, objects used by only one other object: combine them if they are fixed or change together, but not if they change independently;
  - in the layering diagram, collections always used together: group them behind a higher-level interface (a **hardware abstraction layer**);
  - modules with many interdependencies: break them apart, or group the dependencies;
  - vertical neighbours whose interface fits in a few sentences: a good place for an interface, for reuse or testing.
- In the example, *LCD* uses the parallel interface and nothing else does, in every diagram, so hide the parallel interface inside the LCD module. Without *Rendering* to encapsulate the display subsystem, fonts, images, LCD and backlight would all touch each other and make a mess.
- Encapsulation in the software gives a cleaner drawing, and the converse holds.

**Check:**
- **Correction:** the source cites the organigram-with-shared-resource figure for "the layering diagram might show this best". The layering diagram is the next figure. The video uses the layering diagram.
- "Platonic ideal" is kept as a phrase; the voice glosses it as "the idea of a flash chip, not this flash chip".

**How it plays in the video:**
- **What will change?** The finished block diagram. Slate parts get gold *likely to change* tags one by one: *the flash chip*, *the LCD*, *image data*, *font data*, *how they're stored*. Two boxes get blue *safe bet* tags: *a display*, *SPI flash*. "Some things you can bet on. The exact chip isn't one of them."
- **The Platonic flash:** the slate *Flash* box shows a specific part label (grey, *M25P80*). The label lifts off and the box becomes an outline labelled just *flash: stores bytes, gives them back*. Two different chip silhouettes slot into the outline in turn. "Draw the idea of a flash chip, not this flash chip. Then a different chip is a swap, not a rewrite."
- **Four places to look**, as a checklist card. Each item flashes the matching diagram as a thumbnail:
  1. *used by only one other box: changes with it? combine*
  2. *always used together: put one interface over them*, with the term **hardware abstraction layer** in teal
  3. *tangled: break apart or group*
  4. *interface fits in a few sentences: draw one there*
- **Hide it / the mess:** first, *LCD* swallows *Parallel I/O*; the teal box slides inside the blue one and a teal bar labelled *LCD interface* closes over the top. Then a counterfactual: *Rendering* fades out. *Text and fonts*, *Images*, *LCD* and *Backlight* reach for each other, and a tangle of lines grows between them, drawn in red. *Rendering* fades back and the lines collapse into four clean ones. "Without one box in charge of the display, everything touches everything. A cleaner drawing and cleaner code are the same thing."

**Terms introduced:** design for change, encapsulation, information hiding, Platonic ideal (of a box), hardware abstraction layer.

---

### 2.9 Delegation of tasks *[pp. 31–32]*

**What the source covers:**
- The diagrams also help divide work among "minions": which pieces can be broken off, described and implemented by someone else?
- Don't give minions only the boring parts ("write my test code, do my documentation, fold my laundry"). That drives away good people and lowers quality. Give away a whole box or a whole subtree. Describing the interdependencies to an imaginary minion may show they're worse than drawn, or that a simple flag (such as a semaphore) for who owns a resource is enough to start.
- **Tip:** even with no minions, do the thought experiment. It reduces interdependencies, maybe forcing a redesign, and where you can't reduce them, you'll be wary when coding.
- Splitting off work finds the places with simple interfaces, and gives you an answer when marketing asks how to go faster.
- Assume the minion is slightly deficient, and protect your code from theirs. Picture defensive structures between modules. What is the minimum data that must cross between boxes? Does adding a box to a group cut that data a lot? How can the data be stored so it stays safe and usable?
- Less complexity between boxes makes the project smoother, and well-boxed work lets everyone test and develop on their own.

**Check:**
- Nothing to compute. "Semaphore" is named only, with no API or code.

**How it plays in the video:**
- **The minion:** a plain flat helper icon (no face detail) beside the organigram. A speech bubble from off-screen: *"Here, minion: write my test code, do my documentation, fold my laundry."* A red ✗ stamps it. Then a whole subtree (*Display* → *Rendering* and everything under it) lifts out of the chart, wrapped in a teal outline, and slides over to the minion, ✓. "Don't hand off the chores. Hand off a whole box, or a whole branch. If you can't describe where it connects in a few sentences, you've learned something about your design."
- **The faulty minion:** the handed-off subtree gets a slightly wobbly outline. At its border with the rest of the system, a teal wall rises with one narrow gate. Small lilac data chips try to cross. Most bounce off, and only a few pass: *the minimum that must cross*. The *Flash* box at the border gets its owner flag from §2.6, now labelled *semaphore*. "Now assume your helper's code is a little bit wrong. What's the least data that has to cross between you? Build the wall there." A grey strip at the bottom: *No helpers? Do it anyway: it finds the places where a simple interface fits.*

**Terms introduced:** delegation, defensive boundary, minimum data between modules, semaphore (named).

---

### 2.10 The driver interface: open, close, read, write, ioctl *[pp. 32–33]*

**What the source covers:**
- The previous section was top-down; bottom-up works too, starting from the modules that talk to hardware, the **drivers**.
- **Note:** top-down is thinking about what you want and digging into what you need; bottom-up is building what you can from what you have. A mix of both is **yo-yo design**.
- Many embedded drivers are modelled on the POSIX/Unix device interface, because it works in many situations and saves reinventing the wheel:
  - `open`: open the driver for use; similar to, and sometimes replaced by, `init`;
  - `close`: clean up after use;
  - `read`: read data from the device;
  - `write`: send data to the device;
  - `ioctl` ("eye-octal" or "eye-oh-control"): I/O control, for everything the others don't cover. Kernel programmers somewhat discourage it for its lack of structure, but it is popular.
- In Unix a driver is part of the kernel, and the calls use a file descriptor representing the device (such as `/dev/tty01`). That is cumbersome without an operating system, so model your driver on the idea. Sample forms:
  ```c
  spi.open()
  spi_open()
  SpiOpen(WITH_LOCK)
  spi.ioctl_changeFrequency(THIRTY_MHz)
  SpiIoctl(kChangeFrequency, THIRTY_MHz)
  ```
- This straightens out kinks at the driver level, makes drivers less application-specific and reusable, and tells readers what to expect.
- **Note:** Unix drivers sometimes add `select` (or `poll`), which waits for the device to change state, and `mmap`, which controls memory shared between the driver and its caller.
- If your round peg doesn't fit this square hole, don't force it; if it might, starting from it helps.

**Check:**
- **Correction:** the source says each of the five functions "takes an argument with a file descriptor". In Unix, `open` takes a **path** (such as a `/dev/…` name) and **returns** the file descriptor; `read`, `write`, `ioctl` and `close` take it. The video shows `fd = open("/dev/…")`, then `read(fd, …)`, `write(fd, …)`, `ioctl(fd, …)`, `close(fd)`, with arguments cut as "…".
- The source calls `/dev/tty01` "the first terminal"; device naming differs between Unix systems. The video shows a generic `/dev/…` path and doesn't say which terminal.
- The five sample lines were read for consistency. Every name is spelled the same way where it repeats (`spi`/`Spi`, `THIRTY_MHz` twice). They show three naming styles, which is the source's point:
  - object style: `spi.open()`, `spi.ioctl_changeFrequency(…)`. In C, this needs `spi` to be a struct holding function pointers; in C++ it is a method.
  - prefix style: `spi_open()`.
  - CamelCase with arguments: `SpiOpen(WITH_LOCK)`, `SpiIoctl(kChangeFrequency, …)`.

  No typos. `spi.ioctl_changeFrequency` turns one ioctl request into its own function, while `SpiIoctl(kChangeFrequency, …)` passes the request as a code; the video points out this difference in one line. The lines carry no semicolons; the code card shows them as written, as a list of forms, not a compilable file.
- The source's footnote marker after "any of these:" has no footnote text in the extracted range; nothing is lost.
- Voice: say ioctl as "eye-octal" and mention "eye-oh-control" once; say POSIX as "pozz-ix".

**How it plays in the video:**
- **Down, up, yo-yo:** a vertical arrow from *what you want* (top) down to *what you need*, labelled **top-down**. Then an arrow up from slate chips to *what you can build*, labelled **bottom-up**. A small yo-yo icon bounces between them, labelled **yo-yo design**. "Most real designs go both ways. Now let's come up from the bottom, from the drivers."
- **Five words:** a teal interface bar labelled *driver* sits over a slate *device* block, and five teal tabs drop onto the bar: `open` *get it ready (often `init`)* · `close` *clean up* · `read` *data in* · `write` *data out* · `ioctl` *everything else*. `ioctl` gets a small amber *?* tag: *catch-all; little structure*. "Five calls cover almost any device. The fifth is the junk drawer: useful, popular, and easy to abuse."
- **Unix, then no Unix:** a C code card with teal gutters:
  ```c
  int fd = open("/dev/…", …);
  read(fd, …);
  write(fd, …);
  ioctl(fd, …);
  close(fd);
  ```
  The `fd` glows: *a number that stands for the device*. "In Unix, open gives you a file descriptor, and everything else takes it. With no operating system, you keep the shape and drop the descriptor." The card wipes to the five embedded forms, one per line, each with a grey style tag: *object · prefix · CamelCase · one function per control · one control function with a code*. "Whatever the spelling, someone opening your driver knows what to expect."
- A grey aside strip: *Sometimes also: `select`/`poll` (wait for a change) · `mmap` (share memory)*. Then a small round peg wobbling over a square hole: *if it doesn't fit, don't force it*.

**Terms introduced:** driver, top-down, bottom-up, yo-yo design, POSIX, `open`/`close`/`read`/`write`/`ioctl`, file descriptor.

---

### 2.11 The adapter pattern, and stacked drivers *[pp. 33–36]*

**What the source covers:**
- **Adapter** (or wrapper) is a classic design pattern: it converts an object's interface into one easier for a client (a higher-level module) to use. Adapters often hide ugly APIs or libraries that change.
- Hardware interfaces are like ungainly software interfaces, so every driver is an adapter. With a common driver interface (open/close/read/write/ioctl or not), the hardware can change without the upper software changing. Ideally you can switch platforms and rework only the underpinnings.
- The figure: two hardware interfaces (*SPI*, *I2C*), labelled **adaptee**, with differently shaped edges. Two drivers, labelled **adapter**, each fit their hardware's shape on one side and present the same *open, close, read, write, ioctl* on the other: a *consistent interface for client*.
- Drivers stack. The display uses flash, which uses SPI. Calling `open` on the display runs its subsystems' initialisation, which calls `open` on the flash, which calls `open` on SPI: three levels of adapters, for portability and maintainability.
- Layers and adapters add implementation complexity, and may cost memory or add delay. That is a trade-off: simpler architecture, maintainability, testing and portability for a small price. Unless the system is very resource-constrained, it's usually a good trade.
- With consistent interfaces at each level, higher code is nearly immune to change. If the SPI flash becomes an I2C EEPROM (different bus, different memory), the display driver may not change, or may only swap flash functions for EEPROM ones.
- A `test` function is added to each module's interface, as a placeholder for now. The figure shows *DISPLAY*, *FLASH* and *SPI* with *open, close, read, write, IOCTL, test*, while *RENDERING*, *TEXT AND FONTS* and *IMAGE* have *Init, test* plus *interface TBD* (*IMAGE*: *get image data*).

**Check:**
- The adapter figure was read from the page. The *SPI* adaptee has three notches and the *I2C* adaptee has one wide notch; each adapter's left edge is the mirror of its adaptee, and both right sides list the same five calls. The redraw keeps the puzzle-piece idea in teal (adapter) over slate (hardware).
- The `open` chain is display → (subsystem init) → flash → SPI. The `test` figure shows *Rendering* and the font/image modules between *Display* and *Flash* with `Init`, so the subsystem initialisation in the source's sentence is those `Init`s. Three driver-level `open`s: display, flash, SPI. Consistent.
- EEPROM expansion: electrically erasable programmable read-only memory, as the source says. I2C is written `I2C` in mono (not a superscript) and voiced "I-squared-C".
- The `test` figure sits on the last page of this range, but its caption opens the next part's pages. This video uses it only as a short closing beat (the `test` tabs appearing). Interfaces in detail are left to the next video in the series, without saying so.

**How it plays in the video:**
- **Adapter, as puzzle pieces:**
  1. Left column, slate: two hardware blocks with different jagged edges, *SPI* (three notches) and *I2C* (one wide notch), labelled *adaptee: what the hardware offers*.
  2. Teal pieces slide in from the right. Each one's left edge clicks into its block's notches, and its right edge is a flat bar listing `open close read write ioctl`. Label: *adapter: what your code sees*.
  3. A blue *client* box on the far right touches both flat edges in turn: same shape. ✓

  "Hardware hands you an awkward shape. The driver fits that shape on one side and gives your code a clean, standard one on the other. That's the adapter pattern, and every driver is one."
- **Stacked:** a vertical stack, blue *Display* over teal *Flash* over teal *SPI* over the slate flash chip, each joined by a teal bar showing the five calls. A gold pulse traces `display_open()` → (*Rendering* init, faint) → `flash_open()` → `spi_open()`, each box lighting as it is reached. "Open the display, and it opens what it needs, all the way down. Three adapters deep."
- **The price:** a small balance. On one pan, grey weights *memory* and *a little delay*; on the other, green chips *portable*, *testable*, *maintainable*. It tips green, and a footnote reads *unless you're very short on resources*. "Layers cost something. Usually, far less than they save."
- **Pause beat 3 (4 s countdown):** the stack again, with a card: *The SPI flash is replaced by an I2C EEPROM.* On screen: *Which layers have to change?* Countdown ring top-right.
  - **Reveal:** the slate chip swaps to *EEPROM*. *SPI* turns red ✗ and is replaced by a teal *I2C* box, and *Flash* turns red ✗ and is replaced by a teal *EEPROM* box. Both new pieces show the same five-call bar on top. *Display* stays blue with a green ✓, and a small grey note: *at most: flash calls renamed to EEPROM calls*. "Only the bottom two. The display talks to open, read and write, and those didn't change. That's the payoff of everything in this video."
- **Closing beat:** the stack from *Display* down to *SPI*, now with *Rendering*, *Text and fonts* and *Images* in between, as boxes with their interface tabs. A new teal tab, `test`, drops onto every box at once. *Rendering* and the font and image boxes show `init · test · …`. "One more call on every box: test. For now it's a placeholder, but it's in the interface from the start."

**Terms introduced:** adapter (wrapper), adaptee, client, stacked drivers, I2C, EEPROM, `test` (named as a placeholder).

---

### 2.12 Outro

**How it plays in the video:**
- The four sketches return as thumbnails in a row, each with its colour chip and one line:
  1. *Context: who and what the device talks to; nothing inside the boxes.*
  2. *Block: the chips, the wires, and every piece of code from the wires up.*
  3. *Organigram: who tells whom what to do; watch for two bosses.*
  4. *Layering: size is complexity; boxes that only touch each other can merge.*
- Then two lines on a teal bar under them:
  - *Ask what will change, and hide it in one box.*
  - *Every driver is an adapter: open, close, read, write, ioctl.*
- Back to the cold open: the two cards, *The flash chip is changing* and *Every unit needs a serial number*, drop onto the finished layering diagram. The first ripple stops at the *Flash* driver box. The second stops at the *SN* sliver and its owner flag. Nothing else lights. "Same two changes. This time you know exactly where they land."
- End card: *Purpose-Built · video 2 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 2.1 Cold open — 2
- 2.2 Refresher: the board and its parts — 1
- 2.3 Getting started: build it, or take it apart — 2
- 2.4 The context diagram — 2
- 2.5 The block diagram — 4
- 2.6 The organigram — 4 (pause beat 1)
- 2.7 The layering diagram — 4 (pause beat 2)
- 2.8 Designing for change: encapsulate modules — 3
- 2.9 Delegation of tasks — 2
- 2.10 The driver interface: open, close, read, write, ioctl — 3
- 2.11 The adapter pattern, and stacked drivers — 4 (pause beat 3)
- 2.12 Outro — 1
- **Total: 32 frames, ≈ 19 min**

Left out:
- The pin-level schematic: the video uses a simplified one, because pin names and pull-ups belong to the hardware-reading video.
- The forward references to serial communication and schematics: there is nothing to say beyond "SPI is serial".
- The footnote marker after the driver samples: it has no text in range.

**Corrections to the source:**
- `open` doesn't take a file descriptor: it takes a device path and returns the descriptor, which `read`, `write`, `ioctl` and `close` then take.
- The layering diagram leaves *Generated graphics* unattached beside *Rendering*, though the organigram has *Rendering* using it. By the source's own "touch everything you use" rule, it belongs under *Rendering*.
- "The layering diagram might show this best" cites the organigram-with-shared-resource figure; it should be the layering diagram.
- Schematic label *P102_11/SCK* is almost certainly *PIO2_11/SCK*, matching the other *PIOn_m* labels. It's not on screen.
- Not corrections, but kept consistent on screen:
  - *Text and fonts* is used in every diagram (the layering figure says *Fonts*, the block diagram *Text*).
  - *Backlight* → *PWM out* is added to the organigram, so all four diagrams show the same boxes.
  - `/dev/tty01` is shown as a generic `/dev/…`, because device names vary between Unix systems.

**Open choices:**
- Title alternatives: "Boxes Before Code"; "Two Bosses, One Flash".
- Diagrams in a hand-drawn (rough-stroke) style, to echo "keep your sketches messy", but in the §11 role colours? Or clean vector boxes like the rest of the series?
- Adding *Backlight* → *PWM out* to the organigram and moving *Generated graphics* under *Rendering* in the layering diagram keeps all four diagrams consistent. Keep both changes, or draw the source's figures as they are?
- Pause beat 2's answer brings in *SPI* as a "why not this one" using two of the source's own points. Drop it if the reveal should only show the two pairs the source names.
- The closing `test`-tab beat uses the figure that opens the next part's pages. Keep it as a short beat here, or cut it and end §2.11 on pause beat 3?
- Voice for SPI: "spy" (the source's note) or "S-P-I"? This outline assumes "spy" after one spelled-out first mention.

---

## Part 3. Interfaces, a logging module and a sandbox *[pp. 37–50]*

**Video:** "One Interface, Any Pipe" — video 3 of 11 · ≈ 20 min · ≈ 33 frames · pause beats: 3 (§3.5 which of three `Log` calls get through, given per-subsystem output levels; §3.9 whether a production build that never calls the logging back door still compiles; §3.11 which boxes of the sandboxed music player get replaced on the real device)

Nothing in this part was compiled or run. Every snippet below was read line by line against the others; the `sLogStruct` declaration does not compile as printed and is shown corrected (§3.8). The only arithmetic is the version bytes in §3.6 (45 = 2·16 + 13 = 0x2D), redone by hand. Further Reading (pp. 49–50) is left out entirely.

### 3.1 Cold open *[pp. 37–38]*

**What the source covers:**
- Sometimes the only debug output a system has is an I/O line with an LED on it, and you send your messages in Morse code ("I kid you not"). Most of the time you get to write text messages to some interface.
- The logging pathway changes over a product's life: a spare serial port to a computer on the development kit; later, on custom hardware, maybe only an LED or two; or a debug packet over the network, or a RAM buffer read over JTAG with the processor stopped.

**Check:**
- Nothing to compute. "Morse code on an LED" is the source's own example; the video uses it as is.

**How it plays in the video:**
- The board (slate, copper pins) with one LED on a pin. The LED blinks a slow pattern; a gold trace of the pin voltage runs on the scope panel beneath it, and the dots and dashes resolve into letters under the trace: `· · ·   – – –   · · ·`. "Sometimes this is all the debug output you get. One LED, and Morse code. No joke."
- Cut to a blue code card with one line on it, `Log(eDisplay, eWarning, "frame late");`. A teal bar under it, then three slate destinations slide in beneath in turn, each lighting as the same call reaches it: a serial port with a copper cable to a laptop, the LED, a RAM chip with a `JTAG` probe. "The same line of code, three different pipes. The code that logs shouldn't care which one is underneath."
- Title card: **One Interface, Any Pipe** · Purpose-Built · video 3 of 11.

**Terms introduced:** logging (named), the pipe (as the video's word for the output pathway).

---

### 3.2 Refresher: modules, interfaces and drivers *[p. 37]*

**What the source covers:**
- Nothing new: the section opens "moving away from drivers", assuming the reader already has an architecture sketched as boxes, encapsulated modules, and a driver interface (open, close, read, write, ioctl) with adapters stacked on it. The refresher supplies that.

**Check:**
- The refresher uses the display → flash → SPI chain, in the same terms as the source's preceding pages (`source/part2.md` lines 300–371), so it matches video 2 without depending on it.

**How it plays in the video:**
- **One refresher frame.** A layering stack builds bottom-up: slate hardware at the bottom (the microcontroller's SPI peripheral, a flash chip, a display), each with copper pins; above each a teal interface bar; above those, blue module boxes `SPI driver`, `Flash`, `Display`, and at the top `Application`. Captions arrive one per layer: *a module hides how it works* · *an interface is the only door in* · *drivers share one shape: `open` · `close` · `read` · `write` · `ioctl`* · *an adapter lets one interface sit on top of another*. "Quick refresher. Software is boxes. Each box hides its insides behind an interface. If the hardware changes, only the box that touches it changes."

**Terms introduced:** module, interface, encapsulation, driver interface, adapter (all as refresher).

---

### 3.3 Creating interfaces: start with init *[p. 37]*

**What the source covers:**
- A module interface depends on the system, but almost every module needs an **initialization function** (drivers often use `open` for this). Init may happen as objects are created at start-up, or as a function called while the system initializes.
- To keep modules encapsulated and reusable, **higher-level code initializes the modules it depends on**.
- A good init can be called **more than once** (several subsystems may use the module). A very good init can **reset** the subsystem or hardware to a known good state after a partial failure.
- With the sketches in hand, fill in each box's interface: keep encapsulation, use the driver model, and work out each box's responsibilities. Tip: you won't maintain every view of the architecture; pick the one most useful to you.

**Check:**
- Reading only; no code. The "called more than once" property is the source's; the video draws it as a guard flag inside the init, which is the usual way to get it, and labels it as one way, not the source's code.

**How it plays in the video:**
- **Who inits whom:** the stack from §3.2. A blue arrow labelled `DisplayInit()` drops from `Display` into `Flash` (`FlashInit()`), which drops into `SPI driver` (`SpiOpen()`); each box glows as it comes up, bottom box last. "Each module initializes what it depends on. The application calls one init and doesn't need to know there's an SPI bus under the display."
- **Called twice:** a second blue module, `Logging`, also needs the SPI driver. Its arrow reaches the already-lit `SPI driver`; the box flashes once and stays lit, a small green ✓ *already up*. Then a red ✗ strikes the flash chip (a partial failure); a third call `FlashInit()` arrives and the box returns to its lit state, caption *a very good init resets to a known good state*. "A good init survives being called twice. A very good one can put things right after a fault."

**Terms introduced:** initialization function, init calling its dependencies, re-entrant (callable-twice) init, reset to known good state.

---

### 3.4 A logging module: why, and what it must do *[pp. 37–38]*

**What the source covers:**
- Goal: a robust, reusable logging system. Coding to an interface, whatever the communication method, leaves the code reusable in another system.
- **Warning:** logging can slow a processor significantly. If behaviour changes when logging is turned on or off, look at how the subsystems' timing fits together.
- Making a system debuggable is part of making it maintainable: the next person, adding a feature, needs it even if your code is perfect.
- You always want to output a lot over a small pipe, and "as your system gets bigger, the pipe looks smaller." You'll wish for "a complete mind meld"; there are never enough resources to output everything.
- Three **requirements**:
  1. The logging interface must handle **different underlying implementations** (serial port, network debug packet, external RAM read via JTAG, dev-kit only).
  2. Logging is **subsystem-specific**: when working on one area you don't want messages from the others, but you still need to know about catastrophic problems elsewhere.
  3. **Priority levels**, so you can see the minutiae of your subsystem without losing critical messages from the rest.

**Check:**
- Reading only. The list of pipes is the source's; nothing vendor-specific is claimed.

**How it plays in the video:**
- **The small pipe:** a wide blue funnel of messages from five module boxes (`Comms`, `Display`, `System`, `Sensor`, `Firmware update`) narrowing into a thin copper serial line. As more modules slide in, the funnel widens and the copper line stays the same width. Caption: *as the system grows, the pipe looks smaller.* "You never get to print everything. You'd like a mind meld; you get a serial port, if you're lucky."
- **The timing warning:** a gold scope trace of a periodic task, pulses evenly spaced. A `Log(…)` call lands inside the task; the pulse stretches and the next one starts late, a gold gap highlighted. "Logging takes time. If the bug goes away when you turn logging off, the logging was part of the bug."
- **Three requirements** as three cards building down the right side, each with its icon: (1) one teal interface bar over three swappable slate pipes, *any implementation underneath*; (2) the five module boxes with only `Display` lit and the rest dimmed, *per subsystem*; (3) a ladder of levels with a red top rung, *by priority, so critical news still gets through*. "Three requirements. Everything that follows comes from these."

**Terms introduced:** logging subsystem, requirement, subsystem-specific logging, priority level.

---

### 3.5 From requirements to an interface *[pp. 38–39]*

**What the source covers:**
- The requirements fit in one line of code, a prototype that may change but is useful shorthand:
  ```c
  void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);
  ```
- Levels might be: none, information only, debugging, warning, error, critical. Subsystems depend on the system: communications, display, system, sensor, firmware update, etc.
- The message is a plain string, not `printf`-style variable arguments: `printf`/`iostream` are among the first things cut when code space and memory run short, so the interface carries the bare minimum. At least one number is usually needed:
  ```c
  void LogWithNum(enum eLogSubSystem sys, enum eLogLevel level, char *msg,
                  int number);
  ```
- Per-subsystem levels can be changed (even remotely): start every subsystem at a verbose level (debug), and raise each to error once it's cleared.
  ```c
  void LogSetOutputLevel(enum eLogSubSystem sys, enum eLogLevel level);
  ```
- Callers get no direct access to the implementation; all logging goes through this interface, and ideally nothing else shares the underlying pathway (the architecture diagram tells you if something does). The log's init calls whatever it depends on (a serial driver's init, I/O-line setup).
- A global switch, so you can say for sure logging isn't interfering:
  ```c
  void LogGlobalOn();
  void LogGlobalOff();
  ```
- The test of a good interface: "the other subsystems do not depend on the way XYZ is carried out; they just call the given interface."

**Check:**
- **Correction:** `LogSetOutputLevel(…)` is printed without its closing `;`, unlike the other prototypes. Show it with `;`.
- **Clarification (the source is unclear):** the levels are listed as "none, information only, debugging, warning, error, critical", but the text treats debug as the most verbose setting ("start with all subsystems set to a verbose priority level (e.g., debug) … raise its priority level (e.g., error)"), and `LogInit` (§3.8) sets every subsystem to `eNoLogging` as its "off" setting. For a threshold to work, the order must run from most to least verbose, with "none" at the top as a setting no message uses. The video fixes the order on screen and states the rule:
  ```c
  enum eLogLevel { eDebug, eInfo, eWarning, eError, eCritical, eNoLogging };
  // a message is output if logging is on globally
  // and its level >= its subsystem's output level
  ```
  The enum names other than `eNoLogging` are the video's own; the source names only that one. The subsystem enum on screen is likewise the video's: `eComms, eDisplay, eSystem, eSensor, eFirmwareUpdate`.
- `char *msg` is legal for string literals in C; kept as the source prints it.
- **Pause beat 1**, worked by hand under the rule above. Setup: `LogGlobalOn(); LogSetOutputLevel(eDisplay, eDebug); LogSetOutputLevel(eComms, eError);`
  - `Log(eDisplay, eDebug, "redraw row 12");` → eDebug ≥ eDebug → **output**.
  - `Log(eComms, eWarning, "retrying packet");` → eWarning < eError → **suppressed**.
  - `Log(eComms, eCritical, "link lost");` → eCritical ≥ eError → **output**.
  **Answer: the first and third get through.** This is requirement 3 working: Comms is quiet, but its critical news still arrives.

**How it plays in the video:**
- **One line:** the three requirement cards from §3.4 fly into the `Log` prototype and each lands on its parameter: card 1 on the function name itself (*whatever is underneath*), card 2 on `sys`, card 3 on `level`. Teal gutter. "Three requirements, one line of C. The line will change; it's shorthand you can hand to the rest of the team."
- **Levels and no `printf`:** the `eLogLevel` enum as a vertical ladder, `eDebug` at the bottom, `eCritical` red near the top, `eNoLogging` as a grey cap. Beside it, `printf` in a box with a big code-size bar; the bar is cut with scissors when memory runs out. `LogWithNum` slides in under `Log`. "A plain string and, when you need it, one number. `printf` is one of the first things to go when space runs out, so don't build on it."
- **Pause beat 1 (4 s countdown):** two subsystem ladders side by side, `Display` with its threshold marker at `eDebug`, `Comms` with its marker at `eError`, and the setup code above them. Three calls below:
  ```c
  Log(eDisplay, eDebug,    "redraw row 12");
  Log(eComms,   eWarning,  "retrying packet");
  Log(eComms,   eCritical, "link lost");
  ```
  On screen: *Which of these three messages reach the pipe?* Countdown ring top-right. Reveal: each message drops onto its ladder; the first lands at the marker and passes (green ✓, it slides into the copper serial line), the second lands below `eError` and fades (grey), the third lands above and passes in red. "Two of three. Comms has been turned down to errors, so its warning disappears, but losing the link is critical, and that still gets through."
- **The off switch and the boundary:** `LogGlobalOn()` / `LogGlobalOff()` as a single toggle in the teal bar; flipped off, the gold scope trace from §3.4 snaps back to even spacing. Then the whole `Logging` box with its teal bar of five functions, and the other module boxes above calling only the bar. A slate pipe beneath swaps from serial to LED; nothing above moves. Caption: *other subsystems don't depend on how logging is done; they just call the interface.* "If you can say that sentence about a module, you've designed its interface."

**Terms introduced:** function prototype as interface, log level threshold, `LogWithNum`, `LogSetOutputLevel`, global on/off switch.

---

### 3.6 Version your code *[p. 39]*

**What the source covers:**
- Someone will need to know exactly which revision is running. Make the version available over the primary communication path (USB, WiFi, UART, another bus): print it on boot if possible; otherwise answer a query; otherwise compile it into its own object file at a fixed address so it can be inspected.
- A version of the form A.B.C: A major (1 byte), B minor (1 byte), C build indicator (2 bytes). If C isn't incremented automatically, increment it often ("numbers are cheap").
- Optionally a logging call for it: `void LogVersion(struct sFirmwareVersion *v)`.
- Everything built or updated separately should carry a version that's part of the protocol: e.g. an EEPROM programmed in manufacturing has a version the code checks before using it. Backward compatibility may be unaffordable, but the pieces must be checked as compatible.

**Check:**
- **Correction:** the source calls A.B.C "semantic versioning". In Semantic Versioning the third number is a patch number and build information is separate; a major.minor.build number is a different (common) scheme. The video says "a three-part version: major, minor, build" and doesn't name semantic versioning.
- **Correction:** `LogVersion(…)` is printed without `;`. Show it with one.
- Sizes: 1 + 1 + 2 = 4 bytes, one 32-bit word. Ranges: A and B 0–255, C 0–65,535.
- Worked example, `1.3.45` (the version that appears in the sandbox log in §3.11): A = 1 = `0x01`, B = 3 = `0x03`, C = 45 = 2·16 + 13 = `0x002D`. Bytes `01 03 00 2D`. The byte order (A first) is the video's choice for the picture; the source doesn't specify one.

**How it plays in the video:**
- **Where to find it:** the board with a USB/UART connector; on power-up a line types itself on a laptop terminal, `firmware 1.3.45`. If there's no boot print, a query arrow (`version?`) and the reply. If neither, a memory map with one lilac block pinned at a fixed address, `version.o`. "Print it at boot. If you can't, answer when asked. If you can't do that, put it where someone with a debugger can find it."
- **Four bytes:** `1.3.45` expands into four lilac byte cells, `01 | 03 | 00 2D`, labelled *major · minor · build*. Under the build cells, `45 = 0x2D` and *up to 65,535: numbers are cheap, increment often.*
- **Everything that ships separately:** a slate EEPROM chip with a lilac version tag on it; the firmware reads the tag first, green ✓ on match, red ✗ (and the EEPROM left unused) on mismatch. "Anything built or programmed separately gets its own version, and the code checks it before trusting it."

**Terms introduced:** firmware version, major/minor/build, version at a fixed address, versioning separately built parts.

---

### 3.7 State: what the logging module has to remember *[pp. 39–40]*

**What the source covers:**
- Resist the urge to jump into implementing the fun, easy module. Keep all modules at the same level of definition; a gold-plated module may not fit the others.
- Once modules are sketched, consider each one's **state**. Less is better (functions then do the same thing every call), but removing all state is usually impossible or at least very cumbersome.
- Logging's state: one on/off variable (`LogGlobalOn/Off`) and one level per subsystem (`LogSetOutputLevel`).
- Option: put the state in a structure every caller holds and passes in. That means passing the logging object to every function that might log, and to every function that calls one.
- Note: that seems convoluted for logging, but an open file handle works exactly this way: it carries the read and write positions, a buffer and where the file is on the drive.

**Check:**
- **Correction (wording):** the source says "eliminating all state is generally unavoidable (or at least extremely cumbersome)". It means eliminating state is *not possible*; the video says "you usually can't remove all of it."
- State count: 1 `tBoolean` + `NUM_LOG_SUBSYSTEMS` levels; with the video's five subsystems, six values. Not a size claim (enum size is compiler-dependent), so no byte count on screen.

**How it plays in the video:**
- **Same level everywhere:** a row of blue module outlines at sketch level; one box (`Logging`) starts filling with detail and polish (gold-plating sparkles) while the others are still outlines. Its edge no longer lines up with its neighbour's teal bar; a small red gap. "When one module is fun, you want to build it now. Wait. Bring them all along together, or they won't fit."
- **The state, drawn:** the `Logging` box opens: one toggle `logOn`, and a column of five level markers, one per subsystem, set at `eDebug`, `eError`, … "Logging needs very little: one switch and one level per subsystem. The question is where to keep it."
- **Pass it around?** A call tree of blue functions; a lilac `log` token is handed down every branch, including branches that only pass it along. The tree gets cluttered. Beside it, a `FILE *` icon opened to show its insides: position, buffer, location on disk. "For files, carrying the state around is normal; that's what a file handle is. For logging, threading an object through every function is a lot of ceremony."

**Terms introduced:** module state, gold-plating, passing state as an object, file handle (as analogy).

---

### 3.8 Private data in C *[pp. 41–42]*

**What the source covers:**
- Why C and not C++: lots of existing C code, matching what's there, or speed. Object-oriented principles still apply; the most important is **data hiding**.
- A public global (anyone with an `extern` can use it), "upon which spaghetti code is built":
  ```c
  // Anyone can see this global if they have
  // "extern tBoolean gLogOnPublic;"
  tBoolean gLogOnPublic;
  ```
- A private one: `static` at file scope.
  ```c
  // file variables are globals with some encapsulation
  static tBoolean gLogOnPrivate;
  ```
- **Warning:** `static` means two things. Outside a function: "hide me so no other files can see." Inside a function: keep the value between calls (a global whose scope is that function).
- Gather the private variables into one structure, then, to be more object-like, `malloc` it in `LogInit` and hand it to the caller (and add a function to free it).

**Check:**
- **Correction:** the source's structure does not compile as printed:
  ```c
  struct {
    tBoolean logOn;
    enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];
  } sLogStruct;
  static struct sLogStruct gLogData;
  ```
  The first declaration makes a *variable* named `sLogStruct` of an unnamed struct type (and a public global at that). `struct sLogStruct` is then a tag that was never defined, so `gLogData` has an incomplete type. Shown corrected:
  ```c
  // gather the module's private variables into one structure
  struct sLogStruct {
    tBoolean logOn;
    enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];
  };
  static struct sLogStruct gLogData;
  ```
  The later snippets (`LogInit`, `LogInternalState`) use `struct sLogStruct` as a tag, which confirms the intent.
- `LogInit` read line by line: `int i;` · `struct sLogStruct *logData = malloc(sizeof(*logData));` (correct idiom) · `logData->logOn = FALSE;` · loop `i = 0 … NUM_LOG_SUBSYSTEMS-1` setting `outputLevel[i] = eNoLogging` · `return logData;`. Consistent with the corrected struct. Cosmetic: `logData-> outputLevel` has a stray space; drop it on screen. Not shown: `malloc` can return `NULL`; the snippet doesn't check. Left as is (it's a sketch), noted under Open choices.
- `tBoolean`, `FALSE`, `NUM_LOG_SUBSYSTEMS` are the source's own names, assumed defined elsewhere; keep them.
- The `static` warning was read against C's rules: file-scope `static` gives internal linkage; block-scope `static` gives static storage duration. Matches the source.

**How it plays in the video:**
- **Public vs private:** two `.c` file cards side by side, `log.c` and `display.c`. In `log.c`, `tBoolean gLogOnPublic;` with a lilac line running out of the file to `display.c`'s `extern` line, then more lines from other files until it's a tangle (*spaghetti*). Then the line gains `static`; the tangle snaps off at the file's edge, and a teal border closes round `log.c`. "No `static`: any file can reach in. With `static`: only this file can."
- **Two meanings of `static`:** one frame, split. Left, `static` above the functions: a wall around the file, *hide me from other files*. Right, `static int count;` inside a function: a counter that keeps rising across three calls, *keep my value between calls*. "Same keyword, two jobs. Annoying, but you'll see both everywhere."
- **One structure, then an object:** loose variables in `log.c` slide into one box, the corrected `struct sLogStruct { … };` with `static struct sLogStruct gLogData;` beneath (gutter teal for the struct, blue for the variable). A small red strike-through over a ghost of the misprinted form is **not** shown; the corrected code is simply the code. Then `LogInit()` types in below, `malloc` drawing a fresh lilac box on a heap strip and returning a pointer to it; *and a `LogFree()` to give it back.* "Hide the state in one place. Or, to make it an object, create it in init and hand it out, which brings us back to passing it around."

**Terms introduced:** data hiding, public global, `extern`, file-scope `static`, function-scope `static`, module structure, object in C (malloc'd in init).

---

### 3.9 One instance, and a back door *[pp. 42–43]*

**What the source covers:**
- **Singleton pattern:** when a class must have exactly one instance, the class intercepts requests to create new objects. Access is global, but always through the one instance; there's no public constructor. C++:
  ```cpp
  class Singleton {
  public:
      static Singleton* GetInstance() {
          if (instance_ == NULL) {
              instance_ = new Singleton;
          }
          return instance_;
      }
  protected:
      Singleton(); // no one can create this except itself
  private:
      static Singleton* instance_; // the one single instance
  };
  // Define the one and only Singleton pointer
  Singleton* Singleton::instance_ = nullptr;
  ```
- For logging: the whole system shares one logging subsystem, instantiated once. Handy for any single resource (a serial port) used by several parts, to avoid conflicts. In object-oriented languages it also allows lazy allocation: unused modules cost nothing.
- **Sharing private globals:** sometimes you need a back door, to reuse a module's RAM for something else, or to test it from outside (C++ would use a `friend` class). In C, instead of dropping `static`, return a pointer to the private data:
  ```c
  static struct sLogStruct gLogData;
  struct sLogStruct* LogInternalState() {
      return &gLogData;
  }
  ```
  Use it sparingly, and guard it:
  ```c
  static struct sLogStruct gLogData;
  struct sLogStruct* LogInternalState() {
  #if PRODUCTION
  #error "Internal state of logging protected!"
  #else
      return &gLogData;
  #endif /* PRODUCTION */
  }
  ```
- Keep in mind you'll need ways to verify the system as you design interfaces and state.

**Check:**
- Singleton, read through: `GetInstance` creates on first call and returns the same pointer after; the constructor isn't public, so `new Singleton` only works inside the class. **Corrections (cosmetic):** the check uses `NULL` while the definition uses `nullptr`; show `nullptr` in both. `Singleton();` is declared but never defined, so a program that calls `GetInstance` would fail to link; show `Singleton() {}`. `protected` also lets subclasses construct one; the comment "no one can create this except itself" is close enough for the video, keep it. Not mentioned on screen: this lazy version isn't thread-safe.
- `#error` read against the preprocessor: `#if PRODUCTION` is evaluated before compiling; an undefined `PRODUCTION` counts as 0. With `PRODUCTION` nonzero, `#error` stops the build of `log.c` **whether or not anything calls `LogInternalState`**. With it 0 or undefined, the function returns `&gLogData`. **Pause beat 2 answer: no, the production build fails, with "Internal state of logging protected!"** Consequence (said in one line): the back door can't ship by accident; to build production, the function itself must be removed or wrapped whole in `#if !PRODUCTION`.
- References to other chapters ("Chapter 8", "Chapter 3") and to the sidebar are dropped; the reasons (reusing RAM, testing from outside) stay.

**How it plays in the video:**
- **The singleton:** a blue `Logging` box with a single teal door. Three module boxes (`Display`, `Comms`, `Sensor`) each reach for "a logger"; the first call `GetInstance()` builds the box (it fades in), the second and third get arrows to the same box. A ghost second box tries to appear from outside and is stopped (red ✗ on `new Singleton` outside the class). The C++ card beside it, `GetInstance` highlighted teal. Small caption: *built on first use: unused modules cost nothing.* "One instance, reachable from everywhere, and nobody can make a second. Good for logging, and for any single resource, like the one serial port everyone wants."
- **The back door:** `log.c` with its teal border from §3.8. A small lilac hatch opens in the wall: `LogInternalState()` returning `&gLogData`. A test harness (a plain flat clipboard icon) reaches through it. "Sometimes you need to get in from outside: to test the module, or to borrow its RAM. Don't drop `static`. Hand out a pointer, and use it sparingly."
- **Pause beat 2 (4 s countdown):** the guarded version on the code card, `#if PRODUCTION` lines in lilac; beside it a build switch flipped to `PRODUCTION = 1`, and a note *nothing in the product calls `LogInternalState()`.* On screen: *Does the production build succeed?* Countdown ring. Reveal: the preprocessor pass sweeps down the file; at `#error` the build bar turns red, ✗ `error: "Internal state of logging protected!"`. "No. The preprocessor runs before anything is called, so the error fires just because the code is there. The back door can't ship by accident; to build the product you take it out." Below, the development build (`PRODUCTION` = 0) goes green ✓.

**Terms introduced:** singleton, `GetInstance`, lazy initialization, back door (pointer to private state), `friend` (named), `#if` / `#error` guard.

---

### 3.10 A sandbox to play in: model, view, controller *[pp. 43–46]*

**What the source covers:**
- Low- and mid-level boxes are done; the **algorithm** boxes remain. Keep the algorithm as segregated as possible. **Model-view-controller (MVC)** isolates "the gooey center" of the application from its interface, so each can be developed and tested independently, and here also lets the algorithms be developed apart from the hardware.
- **View:** the interface to the user, input and output. The "user" may be hardware: sensors in, a screen out; a screenless device that sends data over a network still has a view.
- **Model:** domain data, state and logic, often the algorithm that makes the product special (weather station: temperature monitoring and prediction; MP3 player: the music database and the codec).
- **Controller:** the glue between them, "a somewhat nebulous cloud", whose goal is to keep model and view independent so each can be reused (same look on new audio hardware; a child-friendly look on the same hardware). It translates, e.g., a button press into an event for the model.
- Everyone agrees MVC has three parts; that may be the only thing they agree on. "MVC" is like "sanguine", which can mean murderous or cheerfully optimistic: either way, it's about someone's mood.
- The figure: Controller → View *change display*; View → Controller *user action (button press)*; Controller → Model *change state / take action*; Model → Controller *notify errors*; Model → View *notify data change*; View → Model *request data and state*. Four variants in miniature: the one shown; *model receives data only from controller* (view no longer requests from the model directly); *controller is translator* (no view–model link at all); *model-view pattern* (no controller).

**Check:**
- Arrows read off the rendered figure (p. 45) and listed above; the redraw uses exactly these six labels.
- Variant 2 read from the miniature: the view→model arrow is gone, model→view remains, and the controller–model arrows go both ways. Variant 3: no arrows between V and M. Variant 4: C crossed out, V↔M both ways.

**How it plays in the video:**
- **Three boxes:** a triangle builds one box at a time. `Model` (blue, bottom right): *data, state, the algorithm that makes the product special*, with a small MP3-player icon showing *song database + codec*. `View` (bottom left): *what goes in and comes out*, with three small icons: a screen, buttons, a sensor. `Controller` (top, teal, as glue): *translates a button press into an event for the model*. Then the six labelled arrows draw on, one at a time, each with its label. "The model is the part worth protecting. The view is everything that touches the outside. The controller keeps them from knowing about each other."
- **Many MVCs:** the triangle shrinks to the top-left; three more miniatures appear beside it, each losing arrows (or the C box crossed out) as it lands, with its caption. A dictionary card slides in: *sanguine: (1) murderous (2) cheerfully optimistic.* "Everyone agrees there are three parts. That's about all they agree on. Read the arrows, not the name."
- **Why bother, in embedded:** the triangle again; under the view, a slate strip of hardware (buttons, DAC, display). "Here's the embedded reason: if the algorithm only talks to a view, the view can be something other than the hardware."

**Terms introduced:** model-view-controller (MVC), model, view, controller, MVC variants, model-view pattern.

---

### 3.11 The sandbox: running the product on a PC *[pp. 46–48]*

**What the source covers:**
- A **sandbox** (virtual box): put all an algorithm's inputs through one interface and you can switch between a file on a PC and the real system; redirect its output to a file and you can test on a PC (better debugging), rerun the same data until anomalies are isolated, and run regression tests after small changes. The more complex the algorithm, the more necessary.
- In the sandbox, the files and how they're read are the **view**; the algorithm under test is the **model**, which must not change; the **controller** changes between PC and device. View and controller need strict APIs, since they're the parts replaced.
- The MP3-player sandbox figure: `File: Button presses` → `UI view` (reads input files, sends actions to the controller and requests to the model; writes output files describing what model and controller sent) → `File: Virtual display`; `Controller` (sends actions to model; keeps virtual system time) with arrows *update UI, time update* / *button pressed* / *change state: play song* / *notify: song complete*; `Model` (`Class player: SetAudioID(id), Play()`, with `Play() { buf=readAudio(handle) writeDAC(buf) }`), arrows *model changed / update display*, *get current state*, *model changes as song plays* → `DAC view` (writes output file of everything sent to the DAC) → `File: Bitstream sent to DAC`. A dashed line separates **Keep** (sandbox should use this unmodified: the model) from **Replace** (sandbox-only code: views, controller, files).
- An input file like a movie script, each line firing a method at a time:
  ```
  Time, Action, Variable arguments // comment
  00:00.00, PowerOnClean           // do all of the initialization
  00:01.00, PlayPressed            // no action, no song loaded
  00:02.00, Search, "Still Alive"  // expect list back based on available matches
  00:02.50, PlayPressed            // expect song to be played
  ```
  and an output file (one of several; another holds what the model sends to the DAC):
  ```
  Time, Subsystem, Log message
  00:00.01, System, Initialization: sandbox version 1.3.45
  00:01.02, Controller, Minor error: no song loaded
  00:02.02, Controller, 4 songs found for "Still Alive" search, selecting ID 0x1234
  00:02.51, Controller, Loading player class to play ID 0x1234
  ```
  You define the format; for a wrong-song bug, print the song ID on every line.
- MVC is a system-level pattern with "fractal qualities": to test only the code that reads a file from memory and sends it to the DAC, the filename and resulting bitstream are the view, the conversion logic and data are the model, and the file handler is the controller (it changes between platforms).
- Look at the algorithm's inputs: more than one may warrant a special interface object or several files. A sandbox at a lower level expands the model and tests more code in a controlled environment.
- Cost: a sandbox can be expensive; variable sizes and compiler behaviour may differ on the PC. Hold off building it unless the algorithms are complex or the hardware is far off, but know how you'd get to one from the design.

**Check:**
- Input/output files read against each other: every output line follows its input by 10–20 ms (00:00.00 → 00:00.01; 00:01.00 → 00:01.02; 00:02.00 → 00:02.02; 00:02.50 → 00:02.51), in order, and each comment's expectation is met by the matching output (no song loaded → minor error; search → 4 found, one selected; play → loading player). Consistent. Time format is mm:ss.hundredths.
- The output's `sandbox version 1.3.45` matches the A.B.C form of §3.6.
- **Pause beat 3 answer** (from the figure's Keep/Replace line and the text): **only the model is kept; the UI view, the DAC view, the controller and the files are replaced.**
- The model's `Play()` calls `writeDAC(buf)` directly in the figure, while the DAC view is drawn separately. Read as: `writeDAC` is the seam the DAC view supplies. The video draws it that way and doesn't add code.
- "Variable sizes may differ": stated in the source's terms (an `int` on the PC may not be the width it is on the microcontroller); no specific sizes claimed.

**How it plays in the video:**
- **Same model, two worlds:** the MVC triangle with the model in the middle. Left half of the screen *on the device*: view boxes wired to slate hardware (buttons, DAC with a gold audio waveform, display). Right half *on a PC*: the same model, its views now wired to file icons. The model box is visibly the same object in both (a single box that the two halves share). "Put every input and output of the algorithm behind a view, and you can run the real algorithm on your desk."
- **The music player sandbox:** the figure redrawn in the series' colours, built in order: the blue `Model` with its two-line `player` class (code card style, blue gutter); the teal `Controller` (*keeps virtual system time*, a small gold clock); the `UI view` with `File: Button presses` feeding in and `File: Virtual display` coming out; the `DAC view` with `File: Bitstream sent to DAC`. The arrows draw on with their labels. A dashed line falls between model and the rest, but its two labels stay hidden.
- **Pause beat 3 (4 s countdown):** on screen: *Moving this from the PC to the real player: which boxes get replaced, and which must stay exactly as they are?* Countdown ring. Reveal: the dashed line's labels appear, **Keep** (green, *use unmodified*) on the model side, **Replace** (*sandbox-only code*) on the other; the two views, the controller and the three files slide off and slate hardware slides in (buttons, display, DAC). The model doesn't move. "Everything but the model. That's the point: the code you tested on the PC is the code that ships."
- **The script and the log:** the input file as a movie script on a clapperboard-styled card (four lines, times gold), and the output log beside it; each input line lights and its output line appears 10–20 ms later on the timeline, arrows joining them. "You write what the user does, with times. The sandbox writes down what the system did. Run it a hundred times; it does the same thing every time." Small caption: *bug playing the wrong song? print the song ID on every line.*
- **Fractal, and cost:** the triangle zooms into just the DAC path: `filename in → bitstream out` labelled view, *the conversion* labelled model, *file handler* labelled controller. Then one card: *a sandbox costs time · PC ints and compilers can differ · build one if the algorithm is complex or the hardware is late; design so you could.* "The pattern works at any scale. Whether you build the sandbox now is a trade; whether you could build one is a design question."

**Terms introduced:** sandbox, keep/replace boundary, input script, output log file, regression test (named), virtual system time, fractal MVC.

---

### 3.12 Back to the drawing board *[pp. 48–49]*

**What the source covers:**
- Sketches are cheap: change them before changing a system's worth of source. Look at the four sketches again with encapsulation, data hiding, interfaces and patterns in mind. They raise questions during design instead of development. Designs don't stay static; you needn't update every diagram with every change; some become documentation, most are for your own understanding and for talking to the team.
- What each sketch is for:
  - **Context diagram:** a you-are-here map; useful when discussing requirements.
  - **Block diagram:** hardware and software pieces, resources and their intended use; start with nonspecific component boxes because the chips will change. The most common, most useful with colleagues.
  - **Organigram:** where control flows and where subsystems will conflict over resources; "who is bossing this component around?" Most useful for details and debugging weird errors.
  - **Layering diagram:** groups modules into interfaces and abstraction layers; shows what can be hidden and when a module is too big. Reduces complexity, helps reuse, helps read deep vendor HALs.
- Systems are subsystems all the way down; don't overload the top-level diagram; move a big box to its own page.
- Alternatives: the C4 model, the 4+1 architectural view model; a text-based drawing tool for formal versions.

**Check:**
- Reading only. "I asked you to make four sketches" is rephrased as "the four sketches of a system"; no reference to earlier work.
- Left out: the named drawing tool (a personal preference, not a teaching point).

**How it plays in the video:**
- **Four sketches, four jobs:** a 2×2 grid of hand-drawn thumbnails in the series' colours, each gaining its one-line job as it's touched: context (a device box inside its world, a blue *you are here* pin) *what are we building?*; block (slate boxes for generic parts, *chip TBD* labels) *what pieces, and what are they for?*; organigram (a boss chart with one module drawn with two bosses, a red spark at the shared resource) *who is bossing this around?*; layering (the stack from §3.2) *what can be hidden?* "Four views, each asking a different question. Ask them now, while changing an answer costs an eraser."
- **Subsystems all the way down:** the block thumbnail enlarges; one dense box gets lifted out onto its own page, where it becomes a fresh block diagram. Small strip at the bottom: *other ways to draw it: C4 model · 4+1 views.* "If the top-level picture gets crowded, give the big box its own page."

**Terms introduced:** context diagram, block diagram, organigram, layering diagram (all as recap), C4 model and 4+1 view model (named).

---

### 3.13 Outro *[p. 50]*

**What the source covers:**
- The closing question: describe the architecture of an object in the room. A conference phone is a common pick (a projector is another). What's wanted: break the problem into pieces, starting from inputs and outputs (speaker and display are outputs; buttons and microphone are inputs; cables and connectors are inputs and outputs too), then ask how each component works (how does the power button reach software? what does a microphone imply: an analog-to-digital converter?). Points for drivers at the lowest level and objects above, and for noticing what could be reused in a future phone. Make up details (VoIP networking, a contacts database); going deep in one area is fine. Not about perfect detail: draw something, even barely legible, and communicate.

**Check:**
- Used as a plain question to the viewer, per the series rules; no "interview" framing, no names. Not a countdown pause beat (it's open-ended).

**How it plays in the video:**
- **Recap,** four short lines with colour chips, built over the `Logging` box:
  1. *Start every interface with an init that can run twice* and initializes what it depends on.
  2. *Requirements become one line of code:* `Log(sys, level, msg)`; the pipe underneath can change.
  3. *Hide state with `static`; share it on purpose:* one structure, a singleton, or a guarded back door.
  4. *Keep the model, replace the rest:* MVC turns the product's algorithm into something you can run in a sandbox on a PC.
- **A question worth being able to answer:** a flat conference-phone icon in the centre. On screen: *Describe the architecture of this phone.* "Here's a question worth being able to answer: pick an object in the room, a conference phone, and describe its architecture." A beat of silence, then it builds: outputs (speaker, display) and inputs (buttons, microphone, the cable) as slate boxes with copper lines; under the microphone a small `ADC` box appears with a question mark; teal driver bars along the bottom, blue objects above; one box marked *reuse in the next phone*. A rough pencil wobble on all the lines. "Start with what goes in and what comes out. Ask how each piece works. Drivers at the bottom, objects above. And draw it, even badly: the drawing is the answer."
- End card: *Purpose-Built · video 3 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 3.1 Cold open — 2
- 3.2 Refresher: modules, interfaces and drivers — 1
- 3.3 Creating interfaces: start with init — 2
- 3.4 A logging module: why, and what it must do — 3
- 3.5 From requirements to an interface — 4 (pause beat 1)
- 3.6 Version your code — 2
- 3.7 State: what the logging module has to remember — 2
- 3.8 Private data in C — 3
- 3.9 One instance, and a back door — 3 (pause beat 2)
- 3.10 A sandbox to play in: model, view, controller — 3
- 3.11 The sandbox: running the product on a PC — 4 (pause beat 3)
- 3.12 Back to the drawing board — 2
- 3.13 Outro — 2
- **Total: 33 frames, ≈ 20 min**

Left out, one line each: Further Reading (series rule); the named drawing tool (preference, not a lesson); the "why not C++" preamble beyond one spoken line (motivation only); singleton thread safety (not in the source, and not needed to make the point).

**Corrections to the source:**
- `struct { … } sLogStruct;` declares a variable, not the tag `struct sLogStruct`; `static struct sLogStruct gLogData;` then has an incomplete type. Shown as `struct sLogStruct { … };`.
- `LogSetOutputLevel(…)` and `LogVersion(…)` prototypes are missing their `;`.
- Log levels: the listed order (none, info, debug, …) doesn't work as a threshold with debug as the verbose setting and `eNoLogging` as off; the video fixes the order `eDebug < eInfo < eWarning < eError < eCritical < eNoLogging` and states the rule.
- A.B.C with a build number is not semantic versioning (whose third field is the patch); the video says "major, minor, build".
- "Eliminating all state is generally unavoidable" means impossible; reworded.
- Singleton: `NULL` vs `nullptr` made consistent; the declared-only constructor gets a body (`Singleton() {}`).
- `logData-> outputLevel` stray space removed.

**Open choices:**
- Title alternatives: "Log It, Hide It, Sandbox It"; "The Pipe Looks Smaller".
- The level enum names (other than `eNoLogging`) and the subsystem enum names are the video's own. OK, or prefer leaving the enums off screen and showing only the ladder?
- `LogInit` doesn't check `malloc` for `NULL`. Keep the source's code as is (current plan), or add `if (logData == NULL) return NULL;`?
- The version bytes `01 03 00 2D` assume A is stored first; the source gives no layout. Keep the picture, or show just the three fields with their sizes?
- The outro phone question is open-ended and not a countdown beat. Give it a short silent beat (current plan) or a full 4 s ring?

---

## Part 4. Hardware/software integration, reading a datasheet, and your processor *[pp. 51–67]*

**Video:** "The Datasheet Is the API" — video 4 of 11 · ≈ 20 min · ≈ 32 frames · pause beats: 3 (§4.2 boards take 12 weeks and software 14: when is the project done?; §4.6 a scope on the active-low pin /FT1 reads 0 V: is the signal on or off?; §4.7 HORN is pulled low: which of three waveforms shows charge mode?)

No code in this part. Checks are reading checks: every figure in the range was rendered and read (`outline/p4-pages/`: pp. 52, 53, 56, 58, 59, 60, 61, 62, 63, 65). The redrawn schedule, pinout, pin table, theory of operation, timing diagrams, errata and ratings table were checked against each other and against the text. The running example is the source's own joke part, the **Analog Triceratops**, a "prehistoric gait controller for leg actuators" from **Dino Industries**. It appears as a plain flat triceratops icon, never as the source's artwork.

### 4.1 Cold open *[pp. 51, 54]*

**What the source covers:**
- Software engineers new to embedded need a crash course in electrical engineering, and electrical engineers need one in software design. Working closely with the other discipline makes this much easier.
- (The chapter's list of skills — datasheets, a new processor, schematics, a debugging toolbox, testing — is a forward list; only the first two belong to this video.)

**Check:**
- Nothing to compute. The cold-open scene is built from the source's own bring-up advice (§4.4): first light an LED, not the motor controller.

**How it plays in the video:**
- **Refresher (one frame):** the series' slate board, a microcontroller with copper pins. Hanging off it: an LED, a button, a sensor, a motor. Above it a blue box, *your code*, joined to the board by a teal bar, *drivers*. Caption: *an embedded system: a processor, its peripherals, and the software that drives them.* "Everything in this video is about the bottom of this picture, and how a software person gets to know it."
- **The board arrives:** a fresh board slides onto a desk beside a laptop. The blue code card says `motor_run(FULL_SPEED);`. Nothing moves. Two speech bubbles pop up at once, one from a flat software-engineer icon (*the hardware's broken*), one from a flat hardware-engineer icon (*the software's broken*). Both bubbles turn red ✗. A third, quieter line types in: *read the datasheet; start with one LED.* The LED blinks green ✓. "Most of making a new board work is reading, and the rest is taking tiny steps."
- Title card: **The Datasheet Is the API** · Purpose-Built · video 4 of 11.

**Terms introduced:** none (board, peripheral, driver recalled in the refresher).

---

### 4.2 The ideal project flow *[pp. 51–53]*

**What the source covers:**
- A product starts as an idea or a need. Someone makes a high-level design from features, cost and time to market, then a schedule of milestones and activities.
- The example schedule (a Gantt chart) shows only the hardware and embedded-software part of the project. It leaves out mechanical engineering, server-side software, the marketing launch and more. It is waterfall: a schematic review comes before boards are made, and boards are made before the software's alpha release.
- The real schedule will differ. **The goal of planning is to identify dependencies.** Boards take 12 weeks and software 14: is the project done in 14? No, the software needs time with the finished boards. But hopefully not 26 (12 + 14).
- A schedule says more than the ship date: what can run in parallel, what must wait for hardware, people needed, and when cash is spent.
- Nothing goes to plan, but planning shows where to be careful. Embedded software is often last, making up for changed requirements and hardware fixes, so you develop on partial hardware and prototype boards, and write bring-up tests before the boards arrive.
- Agile works too, but a physical product still makes you look at what your firmware depends on.

**Check:**
- Arithmetic: 12 + 14 = 26 weeks. The source says only "more than 14, hopefully less than 26". The reveal's worked case is illustrative and labelled so: if 4 of the 14 software weeks need the real board, the project takes 12 + 4 = 16 weeks.
- The chart (p. 52), read row by row, with owners: Requirements gathering (All) → System design (All) → Component selection (HW) → Dev kit prototype(s) built (HW) → Dev kit proto bring up (HW, SW) → Dev kit prototesting (SW, a long bar running beside the next rows) · Schematic capture (HW) → ◆ Schematic review → Kitting of components (HW, MFG) and Boards in layout (HW), overlapping → Fab and assembly (HW) → ◆ Engineering prototype boards back → Board power testing (HW) → Board bring up, peripherals working (HW, SW) → Software development (SW) with ◆ Alpha release, ◆ Beta release, ◆ Software release → Manufacturing software (SW) → ◆ Manufacturing software complete → ◆ Production kick off → Production start (HW, MFG) → ◆ Production prototype → ◆ Production release.
- The date columns are 3 weeks apart (Oct 30, Nov 20, … Sep 9: 15 columns, about 45 weeks). Redraw with no dates; say "about ten months" if anything.
- In the chart, kitting starts as soon as the schematic review is done and overlaps layout; the text describes kitting after fab. Not a contradiction (kitting means gathering the BOM's parts, which can start once the BOM exists); redraw as the chart has it.

**How it plays in the video:**
- **The schedule builds up:** a redrawn Gantt chart grows row by row from the top-left, each bar coloured by owner: blue for SW, slate for HW, slate-and-blue striped for HW + SW, a grey hatched bar for MFG, paper-white outline for "All". Milestones are small diamonds. Arrows between bars draw themselves as each bar lands. The rows go by fast; three are held for a beat and labelled: *schematic review ◆*, *boards back ◆*, *bring-up, peripherals working*. "This is the ideal flow. Requirements, design, parts, a schematic, boards, bring-up, software, production. Each step waits for the one before it."
- **The part that isn't shown:** faint ghost rows slide in under the chart, *mechanical · server software · marketing launch*, then fade. "And this is only the slice with hardware and embedded software in it. That's your slice."
- **Pause beat 1 (4 s countdown):** two bars on a week ruler, both starting at week 0: slate *boards: 12 weeks*, blue *software: 14 weeks*. On screen: *Boards take 12 weeks. Software takes 14. When is the project done?* Two tick marks wait on the ruler at 14 and 26. Countdown ring top-right. Reveal: the blue bar splits. Most of it stays parallel to the boards (*dev kits, toolchain, tests*), and a last chunk slides right until it starts after the slate bar ends: *needs the real board*. The end of the project lands between the two ticks. Small caption: *say 4 weeks need the board: 12 + 4 = 16.* "Not 14, because some software can't be finished without the board. Hopefully not 26, because most of it can. Where it lands depends on the dependencies, and finding them is the point of planning."
- **What a schedule tells you:** the chart again, with three gold highlighters: one over parallel bars (*what can overlap*), one over the owner labels (*who you need when*), one over fab and kitting (*when cash is spent*). Then the red reality pass: bars slip to the right, one hardware bar gets a red *fix* patch, and the blue software bar at the end gets squeezed. "Nothing goes to plan. And embedded software is usually last in line, squeezed by every delay before it. So you start early, on dev kits and prototypes, and have your bring-up tests ready when the boards arrive." A grey corner note: *Agile? Fine — the hardware still has its own schedule.*

**Terms introduced:** schedule (Gantt chart), milestone, dependency, waterfall, bring-up (named).

---

### 4.3 Hardware design: from datasheets to a board on your desk *[pp. 53–54]*

**What the source covers:**
- The hardware team reads datasheets and reference designs to choose components, ideally with the software team. Development kits are bought for the riskiest parts: usually the processor and the least-understood peripherals.
- The hardware team draws schematics; most of that time goes into finding parts with the right function, price, size and temperature range. Meanwhile the software team finds or builds a toolchain (compiler, debugger), builds a debugging subsystem, tries out peripherals on dev kits, and maybe a sandbox for algorithms.
- Schematics live in an expensive CAD package; you usually get a PDF at checkpoints. The part that matters most to you is the processor and its view of the system; most hardware engineers produce an **I/O map**, the connection on each processor pin. (Turning the I/O map into a header file is a good habit.)
- The schematic shows connections but not exact parts; every part goes on the **bill of materials (BOM)**, started during schematic capture.
- Then **layout** (often a different specialist) turns the schematic into physical traces; **fab** makes the printed circuit boards (PCBs); gathering the BOM's parts is **kitting** (long-lead-time parts delay it); assembly makes a **PCBA** (or PCA), the thing on your desk.
- While layout and fab happen, the software team's main job is to write the **hardware tests**. Ask the electrical engineer which parts are riskiest and write those tests first, on a dev kit if you can.
- When boards come back, the hardware engineer powers them first to check for power problems; then you get one and bring-up starts.

**Check:**
- Reading only; no arithmetic. "Chapter 4 suggests … a header file" becomes a plain statement; the chapter reference is dropped.
- "Reading a Schematic" is referred to in the source; the video says nothing about it beyond "review the whole schematic".

**How it plays in the video:**
- **Two lanes, one timeline:** the screen splits horizontally. Top lane, slate, *hardware team*: a stack of datasheets is riffled, three parts are picked out, and a schematic draws itself. Bottom lane, blue, *software team*: a dev kit board appears with its own copper pins; beside it four small blue items tick on in turn: *toolchain · debug output · try peripherals · algorithm sandbox*. "It looks like the hardware team is spending weeks on a drawing. Most of that time is spent hunting for parts that do the job, at the price, in the size, over the temperature range. You're not idle either."
- **What you take from the schematic:** the schematic shrinks to a PDF icon; a magnifier lands on the processor symbol, and out of it unrolls a two-column table, the I/O map: *pin · what's connected* (e.g. `PA5 · status LED`, `PB6 · sensor clock`, illustrative). It folds into a teal `io_map.h` tab. "The part of the schematic that matters most to you is the processor's view of the world: what's on every pin. Many hardware engineers hand you that as an I/O map. Make it a header file."
- **From drawing to desk,** a single conveyor belt left to right, each station a slate icon with its name: *schematic* (connections) → *BOM* (exact parts, a list with a datasheet link per line) → *layout* (traces drawn in copper on a green board outline) → *fab* (bare PCB) → *kitting* (parts dropped into a tray; one bin glows red, *long lead time*, and the belt stalls for a beat) → *assembly* → **PCBA**, which slides onto the desk. "A schematic says how things connect. The BOM says exactly which parts. Layout turns it into copper. Fab makes the board, kitting gathers the parts, and assembly gives you a PCBA: the board you'll actually hold."
- **Your job while the belt runs:** the blue lane again, now with a list of hardware tests being written, *LED · button · flash · sensor · motor*; a flat EE icon points at two of them (*riskiest*) and they jump to the top. "While the boards are being made, write the tests that will bring them up, riskiest parts first." Last beat: the PCBA gets a power plug and a slate check ✓ *power OK (hardware engineer)* before it's handed to the blue lane.

**Terms introduced:** reference design, development kit (dev kit), schematic, CAD package, I/O map, bill of materials (BOM), layout, fab, PCB, kitting, lead time, PCBA, hardware tests.

---

### 4.4 Board bring-up *[pp. 54–55]*

**What the source covers:**
- Bring-up can be a fun time learning from someone with a different skill set, or a shout-fest. Your call.
- The board may be full of bugs. Electrical engineers can't edit, recompile and retry; making a board isn't an iterative process. The sillier the mistake, the longer it takes to find (think of the longest you spent on a typo).
- Ask questions, and ask for help "finding your problem" (phrase it that way). A bug found early is a gift. If the hardware engineer is far away, use back channels and trade in lunches.
- Don't be embarrassed when someone finds your bug; be grateful: it didn't reach customers.
- Three rules for bring-up: (1) make each component testable on its own (a separate test subproject if code space is short, sharing the modules); (2) start with the lowest-level pieces and the smallest steps: not the fancy motor controller, but an I/O pin on briefly with an LED to see it flash, then the minimum to make the motor move or twitch; (3) make the tools run without you, so others can reproduce an issue. A reproducible issue can be fixed, even before the cause is certain. These tests come back for the next boards and often become manufacturing tests.
- What tests to write comes from knowing the processor and peripherals in depth, which means reading datasheets.

**Check:**
- Reading only. The source's typo aside is a question to the reader; the voice keeps it as a rhetorical question.

**How it plays in the video:**
- **Two ways bring-up goes:** the desk from the cold open, two flat icons on either side of the board. Left version: question marks drift between them and turn into green ✓s. Right version: red jagged speech bubbles. A caption under both: *same board, same bugs.* "Bring-up can be a good week of learning from someone who thinks differently. Or a shouting match. That part is up to you."
- **Why the board has bugs:** a blue loop *edit → compile → run* spins fast beside a slate line *design → fab → wait weeks* with one arrow. "You get to recompile a hundred times a day. A board gets made a few times per project. So yes, it may have mistakes, and the silly ones take the longest to find." A small sticky note: *ask for help finding **your** problem.* Then a red bug icon on the board turns into a wrapped gift box, *found early*; a sandwich icon slides across the desk, *lunches help*.
- **The smallest step:** the board with a motor on one copper pin and an LED on another. The big blue `motor_controller_run()` card is struck through. In its place a lilac one-liner card toggles a pin (`LED pin on`, `wait`, `off`, drawn as a gold pulse on a small scope panel), and the LED blinks green ✓. Then the next small step: the motor twitches, a tiny gold pulse on its line. "Don't start with the fancy motor controller. Turn one pin on, watch one LED blink. Then do the least you can to make the motor twitch."
- **Three rules,** stacked as cards: *1 · each part testable alone* · *2 · lowest level, smallest steps* · *3 · tests that run without you.* On the third, the laptop leaves the desk and a second flat icon runs the test and gets the same red failure: *reproducible*. The test cards then slide forward in time: *next board revision* → *factory line*, where a row of boards each get a green ✓. "A test that only works when you're at the keyboard is half a test. Someone else should be able to reproduce the failure. And these tests stick around: next board spin, then the factory."
- Bridge: "How do you know which tests to write? You know the parts. Which means reading the datasheets."

**Terms introduced:** board bring-up, reproducible issue, manufacturing test.

---

### 4.5 A datasheet is an API manual: start with the description *[pp. 55–57]*

**What the source covers:**
- It's hard to slow down and read datasheets, manuals and application notes, and easy to turn every page with nothing sticking; then the hardware gets blamed.
- For a software engineer: treat each chip as a separate software library. Learning your processor and peripherals takes about as long as learning a big package (Qt, OpenCV, Zephyr, Unity, TensorFlow). **Datasheets are the API manuals for peripherals.** As with libraries, you can read a subset, if you know which subset.
- Get the latest datasheet (the manufacturer's site and a web search). Some are only available under NDA.
- Datasheets aren't written for you: they're written for an electrical engineer who already knows this part or its close cousin. Reading one is like walking into the middle of a technical conversation.
- The top: an overview or feature list. Unhelpful unless you've used a part whose datasheet is 85% the same; useful once you've used three or four. Datasheets don't explain everything, because the buyers in volume are experienced engineers. So skip the overview (come back later). The functional/block diagram is similar: it won't help if you don't know what you're looking for.
- **Start with the description** (about half the first page, maybe a bit of the second). Read it thoroughly: aloud, underline it, or explain it to someone (a teddy bear, or an electrical engineer).

**Check:**
- The datasheet top (p. 56): *Dino Industries* · triceratops illustration · part names *T. HORRIDUS, T. PRORSUS* · title **Analog Triceratops** · **Features:** *Ceratopsidae genus · Three-hoofed hands · No fenestrae frills · Ultrasmall brain · Supply range: 2.7V to 5V* · **Description:** *Triceratops is a genus of herbivorous ceratopsid dinosaur that lived during the late Maastrichtian stage of the Late Cretaceous Period, around 68 to 65 million years ago in what is now North America.* Redraw with these words. Use "2.7 V to 5 V" with spaces in the redraw.
- The library list (Qt, OpenCV, Zephyr, Unity, TensorFlow) is software packages, not people; keep it as five logos-free name chips.
- Leave out: the NDA tip (one line, not needed to read a datasheet).

**How it plays in the video:**
- **A chip is a library:** a slate chip on the left, a blue library box on the right (*Qt · OpenCV · Zephyr · Unity · TensorFlow* as faint name chips behind it). A teal bar slides under each: *datasheet* under the chip, *API docs* under the library. "If you write software, think of each chip as a library. Learning one takes about as long as learning a big package. And the datasheet is its API manual."
- **Not written for you:** a flat EE icon mid-sentence with another EE icon, speech bubbles full of jargon; a software icon walks in from the side, and the bubbles become grey squiggles. "A datasheet is written for an electrical engineer who already knows this part's cousin. Reading one cold is like walking into the middle of a conversation."
- **The Analog Triceratops:** the datasheet top builds up, redrawn: the plain flat triceratops icon, *Dino Industries*, the title bar, then the two columns. The **Features** column fades to 40% with a grey tag *skip for now · read last*; the block-diagram slot (empty frame) gets the same tag. The **Description** paragraph glows. "Here's a part you won't meet at work: a gait controller for a triceratops. Skip the feature list on the first pass; it's a summary for people who've used three of these already. Start with the description. Read every word."
- **Read it aloud:** the description paragraph gets underlined phrase by phrase, gold, until nearly all of it is underlined. A flat teddy-bear icon sits on the desk and listens. "Underline it, read it aloud, explain it to someone. A teddy bear works. So does your electrical engineer."

**Terms introduced:** datasheet, feature list (overview), block diagram, description.

---

### 4.6 The sections for when things go wrong *[pp. 57–59]*

**What the source covers:**
- After the first page, order varies and not every datasheet has every section. On the first pass skip: absolute maximum ratings, recommended operating conditions, electrical characteristics, packaging, layout, mechanical. The hardware team has read them; trust them. But remember they exist: you'll want them with an oscilloscope out, or when the part works but not as advertised.
- **Pinout** (per package): needed if you probe the chip. Pin names with a **bar** over them are **active low**: on when the voltage is low. In the pin description table the same pins have a **slash** before the name. Other marks: `nNAME`, `#NAME`, `_NAME`, `NAME*`, `NAME_N`. If a name has a modifier, check the pin descriptions for active low.
- **Pin descriptions:** a table of symbol, pin, type, description. Come back to it to check active-low lines, or to make your scope match the timing diagrams.
- **Performance characteristics:** tables and graphs of exactly what the part does. Too much for a first read, but when the part talks to you yet doesn't work, look here: e.g. rated for 0 °C–70 °C but sitting next to a hot processor; or accuracy falling off when the input drifts outside its range.
- **Sample schematics:** the electrical engineer's version of vendor driver code. Reassuring if yours matches; if not, there may be good reasons, but ask your EE about the differences.

**Check:**
- Pinout (p. 58): pin 1 FT1, 2 FT2, 3 HND1, 4 HND2 (the four limbs, each with an overbar), 5 VIN (front), 6 HORN (horn), 7 GND (tail). Pin table (p. 59): `/FT1 1 O Four-hoofed foot channel 1`, `/FT2 2 O … foot channel 2`, `/HND1 3 O Three-hoofed hand channel 1`, `/HND2 4 O … hand channel 2`, `VIN 5 I Power supply`, `HORN 6 I Mode setting`, `GND 7 I Ground`. Pinout and table agree: the four barred names are exactly the four slashed names, and the pin numbers match.
- Note, not a correction: the table types VIN and GND as `I` (input); real datasheets usually mark supply pins as power. Keep the source's table as is.
- **Pause beat 2 answer:** /FT1 is active low, so 0 V means the signal is **on** (asserted). The source's theory of operation (§4.7) adds what "on" is for this part: low is the hoof's ground state.
- The 0 °C–70 °C example is a generic rating in the text, not the Triceratops's (whose ratings table says −40 to +105 °C operating, §4.8). Don't put both on screen together.
- Leave out: the pointer to beginner electronics books (further reading).

**How it plays in the video:**
- **The skip list:** the datasheet as a tall scroll of section tabs. Six tabs slide to a slate shelf marked *hardware team's: skip on first pass*: *absolute maximum ratings · recommended operating conditions · electrical characteristics · packaging · layout · mechanical*. Four more get a red-ringed bookmark, *come back when things go wrong*: *pinout · pin descriptions · performance characteristics · sample schematics*. "Some sections your hardware team has already checked. Others you can skip today, but you'll be back, usually with an oscilloscope in your hand."
- **The pinout:** the flat triceratops as a chip outline; copper pins grow from its feet, hands, horn, front and tail with their numbers 1–7. Bars draw themselves over FT1, FT2, HND1, HND2. A gold scope probe touches pin 1. A bracket: *bar over the name = active low: on when the voltage is low.* Beside it, the same four names appear as they'd look in other datasheets, cycling: `/FT1` · `nFT1` · `#FT1` · `_FT1` · `FT1*` · `FT1_N`. "A bar, a slash, a little n, a hash, a star, an underscore N. They all mean the same thing: check whether this pin is active low."
- **Pause beat 2 (4 s countdown):** the probe on pin 1. A small scope panel shows a flat gold line at the bottom of the grid, labelled *0 V*. On screen: *Pin /FT1 reads 0 V. Is the foot-1 signal on or off?* Countdown ring top-right. Reveal: the slash glows; the pin-description row `/FT1 · 1 · O · Four-hoofed foot channel 1` slides in under the scope; a green ✓ *on (asserted)*. "On. The slash says active low: low voltage means the signal is asserted. If you'd read 0 V as off, you'd be chasing a bug that isn't there." A gold aside: *when your code reads this pin, "on" reads as 0.*
- **Pin descriptions:** the full seven-row table drawn fresh, O rows tagged blue-arrow *out of the chip*, I rows tagged *into the chip*; the four slashed rows lit lilac. "The pin table is where you confirm it: symbol, pin number, direction, what it does."
- **Performance characteristics and sample schematics,** one frame, two panels. Left: a gold graph line, flat across a shaded *specified range*, then sagging past its edge; a slate processor icon glows hot beside the part with a thermometer. "When the part talks to you but doesn't work right, look at how it performs outside the comfortable middle." Right: two small schematics side by side, *sample* and *yours*; one connection differs and gets a ring. "The sample schematic is the hardware version of vendor driver code. If yours differs and the part misbehaves, ask your EE why. It might be nothing."

**Terms introduced:** pinout, active low (and its markers), pin descriptions, absolute maximum ratings / electrical characteristics (named), performance characteristics, sample schematic.

---

### 4.7 The sections for software developers *[pp. 59–63]*

**What the source covers:**
- Partway through, the datasheet turns from tables and graphs to text: **Application Information** or **Theory of Operation**. This is what to read: skim to find things, then read it start to end. It may link to application notes and user manuals. Read it as the person writing the driver: how does it communicate? How is it initialised? What must the software do to use it well? Are there strict timing requirements, and can your processor meet them? Mark what affects your code.
- The Triceratops theory of operation: in **normal mode** the outputs are phase-shifted, with opposite signals synchronized (FT1 with HND2, FT2 with HND1); each signal is high for about a quarter of the cycle. In **charge mode** (HORN pulled low) all outputs are synchronized; the part spends less time with hands and feet in the ground state, each signal low for about a quarter of each cycle; the cycle rate rises until top charge speed. It holds until the charge ends (HORN high) or it crashes and boot mode restarts; HORN is usually pulled high after the crash to prevent overheating.
- **Timing diagrams** are good places to catch your breath: relate them to the text and to your code. The sidebar: start on the left with the signal names; time runs left to right. Most show digital high/low (check for active-low names). A **ramp** shows a signal in transition (hands and feet in the boot sequence). A signal drawn **both high and low** is indeterminate (output) or not monitored (input) (HORN in the boot sequence). Arrowed lines mark important times, specified in a table; dashed lines show ordering; arrows between signals show cause; footnotes often hold critical information.
- **Errata:** check the manufacturer's site for the part number plus "errata". Errata correct the datasheet or describe bugs in the part; most parts have some. Datasheets and components both have revisions: get the datasheet for your component's revision.
- After reading, if very good or lucky, you can use the chip. Usually you write the driver and reread as you go: the interface, then the communication, then actually using the chip. The tortoise beats the hare. When the driver works, read the feature summary: now it makes sense, and it will help with the next similar part.
- Other resources: the chip's user manual, application notes (often with vendor example code; look for a vendor code repository), and searching the part on GitHub or the web for others' code.

**Check:**
- Timing diagrams (p. 61), three panels:
  - *Normal mode:* /HND1 and /FT2 high together; /HND2 and /FT1 high together, half a period later. Matches "FT1 with HND2, FT2 with HND1". The hands alternate: HND2 rises a short time after HND1 falls, matching the sidebar's "one hand is raised shortly after the other is put down".
  - *Charge mode:* HORN high, then pulled low (dashed line); after the interval **Te** all four lines go high together and dip low together; the dips come closer and closer (rate rising). Then a break mark labelled *CRASH*; HORN is drawn both high and low; after **Tu** the four lines ramp down: *Boot sequence*.
  - *Boot sequence:* VIN rises; HORN drawn both high and low until the end of **TWAKE** (dashed line), then high; the four limbs ramp down to low (transition); **TWALK** after the dashed line, /HND1 and /FT2 pulse high, then /HND2 and /FT1: normal mode begins.
- **Correction (redraw):** in the source's normal-mode panel the highs last about a third of each period (measured on the rendered page: high ≈ 80 px of a ≈ 232 px period, ≈ 34%), while the text says "about one quarter". Redraw at a quarter: pair A high for the first quarter, all low for the next quarter, pair B high for the third quarter, all low for the last. The charge-mode lows measure roughly 17–30% of their cycles: consistent with "about one quarter".
- Minor: in the boot sequence /FT2 rises a hair before /HND1 although they are a synchronized pair; redraw them together.
- Theory and diagram agree on the meaning of active low here: low is the "ground state" (hoof planted). Normal mode: low three quarters of the time. Charge mode: low only a quarter.
- **Pause beat 3 answer:** all four lines move together, mostly high, with short low dips that come faster and faster (option B).
- Errata (p. 63): *Analog Triceratops Datasheet Errata · Classifications/corrections to the datasheet: The component Triceratops may mature over time into the Torosaurus as light and temperature cycles cause the frills to develop fenestrae (holes). To work around the issue, the frill is not recommended for use in the Triceratops.* Table: devices *T. horridus, T. prorsus* → datasheet *Analog Triceratops*; *T. latus, T. utahensis* → *Analog Torosaurus*. It contradicts the front page's feature *No fenestrae frills*: that's the joke and the lesson (errata override the datasheet). The source writes "Classifications" where "Clarifications" is meant (the paragraph says "clarifications and corrections"); the redraw says *Clarifications/corrections*.
- The source says the timing values are "usually specified in detail in a table"; the Triceratops has no such table in the range. Don't invent values for Te, Tu, TWAKE, TWALK.

**How it plays in the video:**
- **Where the text starts:** the datasheet scroll again; tables and graphs fly past, then the scroll slows at a page of prose titled *Theory of Operation* (alt title *Application Information* flickers on it). Four blue question cards stack beside it: *How does it talk? · How is it initialised? · What must my code do? · How strict is the timing?* "Somewhere in the middle, the datasheet switches from tables to sentences. That's your section. Read it as the person who has to write the driver."
- **Theory of operation,** read in two halves. The normal-mode paragraph types out; *FT1 with HND2, FT2 with HND1* glows and the triceratops icon's diagonal legs light in pairs; *high for about one quarter of the cycle* gets a gold underline. Then the charge-mode paragraph types out beneath it, with *HORN pulled low*, *all output pins are synchronized*, *low for approximately one quarter*, and *higher cycle rate … incrementally faster* underlined in gold. "Two modes. The horn pin picks which."
- **How to read a timing diagram** (the normal-mode panel, built on a scope-like dark panel with a faint grid): signal names appear on the left first (with bars), a gold arrow along the bottom *time →*; then the four gold square waves draw left to right, at a quarter duty, the HND1/FT2 pair and HND2/FT1 pair alternating. A ring on the gap between HND1 falling and HND2 rising: *one hand down, then the other up.* "Start on the left with the names. Time runs to the right. Remember the bars: these lines are active low."
- **Pause beat 3 (4 s countdown):** HORN's line drops low at a dashed line. Below it, three small candidate panels labelled A, B, C, each showing the four limb lines after the dashed line. **A**: the normal-mode pattern unchanged. **B**: all four lines together, high most of the time, with short low dips that come closer and closer together. **C**: all four together, low most of the time, with short high pulses that get faster. On screen: *HORN is pulled low. Which panel is charge mode?* Countdown ring top-right. Reveal: B rings green ✓, then grows into the full charge-mode panel: the interval arrow **Te** after HORN falls, the synchronized dips quickening, the *CRASH* break, HORN turning to a both-high-and-low band, **Tu**, and the four lines ramping down into *boot sequence*. "B. All four in step, in the ground state only a quarter of each cycle, and faster and faster. C has the right rhythm but the wrong level: it forgot the bars."
- **The rest of the notation,** on the boot-sequence panel: VIN steps up; the **TWAKE** arrow; HORN drawn as a band both high and low (*not monitored yet*); the limb lines **ramp** down (*in transition*); the dashed line (*this happens before that*); **TWALK**, then the first pulses. Four labels pop beside the marks: *arrow with a time: look it up in the table · ramp: changing · both levels: don't know or don't care · dashed line: order.* A fifth, gold: *read the footnotes.* "Every mark on a timing diagram is a requirement your code may have to meet."
- **Errata:** the front page's feature line *No fenestrae frills* is pinned beside a new red-edged sheet, *Analog Triceratops Datasheet Errata*. Its text types in; the frill on the triceratops icon grows two holes; the device table maps the four part names to two datasheets. The feature line gets a red strike. "Errata are corrections, to the datasheet or to the part itself. Most parts have some. Search the part number and the word errata." A slate warning strip: *datasheets have revisions; so do chips. Match them.*
- **Tortoise and hare:** a flat tortoise icon walks a short loop *read → write the interface → reread → communication → reread → use the chip*; a hare icon sprints past and stops at a red ✗. At the end, the tortoise reaches the front page and the Features list un-greys: *now it makes sense.* A small shelf beneath: *user manual · application notes · vendor code · other people's code on the web.* "Read slowly, write the driver, reread. Once it works, go back and read the feature list. That's when it will finally mean something."

**Terms introduced:** theory of operation / application information, timing diagram, synchronized / phase-shifted signals, transition (ramp), indeterminate or unmonitored signal, timing parameter (Te, Tu, TWAKE, TWALK as examples), errata, component revision, application note.

---

### 4.8 Evaluating components with the datasheet *[pp. 64–66]*

**What the source covers:**
- Evaluating comes after implementing in your career, not in the project: you learn on other people's designs first. It's a more advanced skill, one EEs usually build before software engineers.
- The goal is to **eliminate parts quickly**. Don't study feature X on a part that needs 120 V AC when your system has 5 V DC. Start with **must-haves** and **wants**, then a pool of candidates.
- What datasheets don't have: **prices** (they depend on quantity) and **lead times** (the perfect part may come after a six-month wait). Talk to the vendor or distributor; ask for guidance, init code, app notes, white papers, forums. Application engineers are usually willing to help; distributors may compare options.
- First filter: the **absolute maximum ratings** and **electrical characteristics**. If they don't meet your criteria, set the sheet aside, note why (or you'll reject it again), maybe rank by how far off. If nothing passes, recheck the closest.
- Then **typical characteristics**: fast enough? Output enough? Noise acceptable in a sensor?
- With two or three survivors, dig in. The **application section**: are the uses like yours? Being first is probably fine, but find out why a part is aimed only at underwater sensor networks if you want it in a supersmart toaster; automotive parts may not come in small quantities.
- **Performance characteristics**: you'll find new requirements (the temperature response of part A, the supply response of B, the noise resistance of C). Add them to the criteria, prioritise so you don't paint yourself into a corner.
- Keep **two to four** datasheets per part. More than four: ask purchasing about vendors, lead times, prices. One or none: your criteria may be too strict; pick the best two anyway.
- For each, find the tricky parts of the implementation: read as if writing the code; type some up; prototype with real hardware, or mentally. Costly, but it lowers risk, and gives you a head start on the chosen part's code.
- Look at the **family**: if you run out of space, pins or range, is there a pin-for-pin compatible part (ideally with the same software interface)? Headroom helps.
- Finally, the feature summary becomes "comparative literature": you're now the reader it was written for. Use it to compare new candidates quickly and see trade-offs (faster usually costs more).

**Check:**
- Absolute maximum ratings (p. 65), *over operating free-air temperature range*: VIN to GND −0.3 to +6 V · Output current 100 mA, momentary · Input current 10 mA, continuous · Maximum junction temperature 150 °C · Operating temperature range −40 to +105 °C · Storage temperature range −60 to +150 °C · Animation period 68 to 65 Mya · Top charge speed 24 km/h. The source writes the temperature unit as "C"; the redraw uses °C.
- Consistency: the front page's supply range 2.7–5 V sits inside the absolute maximum −0.3 to +6 V, as it should (the absolute maximum is the never-exceed limit, not the operating range). A 5 V DC system passes the Triceratops's supply check; a part needing 120 V AC fails it at once. Both stay on screen in the source's terms.
- Counting rule redone: survivors after the first round "two or three"; keep "at least two but no more than four".
- Leave out: the named online distributor (one-line tip; brand name not needed).

**How it plays in the video:**
- **The funnel:** a pile of datasheet icons above a teal funnel. Two cards pinned on the funnel's rim: *must-have* (5 V DC supply, works at our temperature) and *want* (low noise, small). The first sheet falls in and is instantly kicked out red: *needs 120 V AC*. "Evaluating isn't about learning how a part works. It's about throwing parts out fast."
- **What the sheet won't tell you:** two empty slots on a datasheet card, *price* and *lead time*, with a phone icon and a flat vendor icon beside them; the lead-time slot fills with a calendar flipping six months. "Price depends on how many you buy, and the perfect part might be six months away. You get those by talking to the vendor, and while you're at it, ask for example code and app notes."
- **First filter, the ratings:** the redrawn absolute maximum ratings table. The *VIN to GND −0.3 to +6 V* row is compared against the must-have card (*5 V*): green ✓. The joke rows (*animation period 68 to 65 Mya*, *top charge speed 24 km/h*) get a small grey smile tag and are not read out. Rejected sheets in the pile get a sticky note each, *why it failed*. "The sections you skipped when writing a driver are the first ones you read when choosing a part. Write down why each one fails, or you'll reject it again next week."
- **The deep round:** two to four sheets remain on a bench. Three questions light in turn: *applications like mine?* (an underwater sensor icon vs a toaster icon, with a question mark), *performance: new requirements?* (three gold mini-graphs from parts A, B and C each contributing one criterion to the card), *the tricky part of the driver?* (a blue code card half typed, a thought-bubble prototype). Then *family*: one chip slides aside to reveal a bigger sibling with identical copper pins, tagged *pin-for-pin compatible: headroom.* "Read the finalists as if you were about to write their drivers. You probably are."
- **Comparative literature:** the Features list from the Triceratops front page sits beside two other parts' feature lists; matching lines connect. "And now the overview at the top of every datasheet is written for you. You've become the reader it expected."

**Terms introduced:** must-haves and wants, lead time, vendor / distributor, application engineer, typical characteristics, pin-for-pin compatible part (part family), headroom.

---

### 4.9 Your processor is a language *[pp. 66–67]*

**What the source covers:**
- The most important component is the one your software runs on. Several vendors use a common core (for example, an Arm Cortex-M4F) but surround it with different on-chip peripherals, so timers and communication change. Moving between parts with the same core is easier than between a tiny 8-bit and a mighty 64-bit processor, but expect differences.
- Learning a new processor takes nearly as much effort as learning a new programming language, and gets easier with each one.
- More exactly, a processor is like a large library with an odd interface. "Talking to the hardware" really means talking to it through special interfaces called **registers**. Registers are like keywords: first a few (`if`, `else`, `while`), then more (`enum`, `do`, `sizeof`), then the expert ones (`static`, `volatile`, `union`).
- Documentation scales with complexity; pick what gets your time. Documents to look for:
  - The **user manual** (user guide, reference manual) from the processor vendor: most of what you need; its introduction shows capabilities (how many timers, the memory layout). Get the vendor's, not the core's: for an STM32F103 (Arm Cortex-M3 core), 88% of the Arm manual is extraneous, 10% is in the STM32F10x manual, and the last few percent you'll probably never need. Manuals cover a family: read the notes that tell family members apart, then the chapters for what's on your system; each chapter has its own introduction. It tells you how the chip works, not how to get a system running.
  - The **dev kit's getting started guide**: sets up compiler and debugger with confidence before custom hardware, and gives you a reference if your board doesn't work. Dev kits are sales tools, so cheap and well documented: compilers, debuggers, cables. Useful even without buying the kit.
  - The **getting started slides**: fast, interesting, for EEs and software developers alike; won't answer how-to questions, but help when evaluating a processor and show what dev kits exist.

**Check:**
- **Correction (wording):** "a common core (i.e., Arm Cortex-M4F)" should be "e.g.": the Cortex-M4F is one example of a shared core, not the only one. The voice says "for example".
- STM32F103 uses an Arm Cortex-M3 core: consistent with the source. 88% + 10% = 98%, leaving "the last few percent" (2%): consistent.
- The source's list of documents continues past this range (application notes, wikis and forums, vendor visits, the processor datasheet, errata, vendor example code). Out of scope here; the outro stays inside what this video covered.
- "Registers, which I'll cover in more detail in Chapter 4" becomes a plain statement; no forward reference.

**How it plays in the video:**
- **One core, many chips:** a lilac core square labelled *Arm Cortex-M4F* is dropped into four slate chip outlines in turn (vendor names optional, see Open choices); each chip grows a different ring of peripheral blocks, *timers*, *UART*, *SPI*, *ADC*, in different counts and places. Off to the side a tiny *8-bit* chip and a large *64-bit* chip. "Same core doesn't mean same chip. The peripherals around it differ, and that's where your code talks."
- **A language, really a library:** a blue *new language* book beside a slate *new processor* chip, equal-sized weights on a balance. Then the chip opens up into a library box whose interface is a row of lilac register cells. "Learning a processor is about as much work as learning a language. More exactly, it's a big library with an odd interface. You don't talk to the hardware. You read and write registers."
- **Registers are keywords:** a C code card whose keyword gutter lights in three waves: `if` `else` `while` (*week one*), `enum` `do` `sizeof` (*later*), `static` `volatile` `union` (*expert*). Beside it a lilac register list fills in the same three waves: a couple of familiar ones, then more, then the obscure ones. "You learn a processor's registers the way you learned keywords: a few to get going, more as you need them, and the strange ones last."
- **What to read:** three documents stacked by size. The fat **user manual** opens to its introduction (*timers: how many? memory: how laid out?*); a pie chart over an *Arm core manual* splits **88% not for you · 10% in the STM32F10x manual · a few % rarely needed**. A teal family tab *STM32F10x* covers *F103* and its siblings. The **dev kit guide** shows a dev kit board with a cable to a laptop, compiler and debugger icons ticking green. The **slides** flick through three pages and land on *common applications · available dev kits*. "Get the vendor's user manual, not the core's. Use a dev kit to set up your tools before your own board exists, so you know they work. The slides are quick, good for choosing a processor, not for writing code."

**Terms introduced:** processor core, on-chip peripheral, register (named as the hardware's interface), user manual / reference manual, processor family, getting started guide.

---

### 4.10 Outro

**How it plays in the video:**
- Recap as five short lines, each with its colour chip, built up over the redrawn triceratops datasheet:
  1. *Plan for dependencies:* the boards gate part of the software; write bring-up tests while they're made.
  2. *Bring up in small steps:* one LED before the motor; tests that run without you, and become factory tests.
  3. *A datasheet is an API manual:* start with the description; read the theory of operation and timing diagrams as the driver's author; check errata for your revision.
  4. *Know where to look when things go wrong:* pinout, active-low bars, pin table, performance, sample schematics.
  5. *Evaluate by elimination:* ratings first, then two to four finalists read as if you'll write their drivers.
- Last line, on the processor chip with its lilac register row: "Your processor is the biggest datasheet of all. Treat it like a new language: a few registers at a time."
- End card: *Purpose-Built · video 4 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 4.1 Cold open — 2 (refresher + board arrives / title)
- 4.2 The ideal project flow — 4 (pause beat 1)
- 4.3 Hardware design: from datasheets to a board on your desk — 4
- 4.4 Board bring-up — 3
- 4.5 A datasheet is an API manual: start with the description — 3
- 4.6 The sections for when things go wrong — 4 (pause beat 2)
- 4.7 The sections for software developers — 6 (pause beat 3)
- 4.8 Evaluating components with the datasheet — 3
- 4.9 Your processor is a language — 2
- 4.10 Outro — 1
- **Total: 32 frames, ≈ 20 min**

Left out, one line each: the opening list of skills (forward-looking); the further-reading pointer; the NDA tip; the named online distributor; the source's documents after the getting started slides (app notes, wikis, vendor visits, processor datasheet, processor errata), which fall outside this range.

**Corrections to the source:**
- Timing diagram, normal mode: the highs are drawn about a third of each period (≈ 34%), but the theory of operation says about a quarter; redraw at a quarter.
- Timing diagram, boot sequence: /FT2 rises slightly before /HND1, though they are a synchronized pair; redraw them together.
- Errata sheet heading says "Classifications/corrections"; the text under it means "clarifications and corrections". Redraw as *Clarifications/corrections*.
- Absolute maximum ratings table writes temperatures in "C"; redraw as °C.
- "A common core (i.e., Arm Cortex-M4F)" should read "e.g."; the voice says "for example".
- Not a correction: the pin table types VIN and GND as `I`; real datasheets usually mark power pins separately. Kept as the source has it.

**Open choices:**
- Title alternatives: "Bring-Up Day"; "Before the Boards Come Back".
- §4.9: show the four vendor names from the source (ST, TI, Microchip, NXP) on the chip outlines, or leave them unlabelled? They're companies, not people, but nothing depends on them.
- §4.3 shows two illustrative I/O-map rows (`PA5 · status LED`, `PB6 · sensor clock`) that are not in the source. Keep them as clearly made-up examples, or show an unlabelled table?
- §4.2 pause beat: the "4 weeks need the board ⇒ 16 weeks" case is our own illustration of the source's "between 14 and 26". Keep it, or reveal only the range?
- The joke rows in the ratings table (animation period, top charge speed) stay on screen unread; drop them if they distract.

---

## Part 5. Reading a schematic, and the tools on your desk *[pp. 68–82]*

**Video:** "Boxes, Beeps and Probes" — video 5 of 11 · ≈ 18 min · ≈ 30 frames · pause beats: 3 (§5.4 what a button pin with a pull-up reads, pressed and not pressed; §5.5 which of the Arduino's two big chips runs your code; §5.10 a 3.3 V line that shows up as 0.33 V on the scope)

No code in this part. Every check below is a reading check: the text against the rendered figures (the schematic snippet, the symbol table, the Arduino block diagram and schematic, the scope screen), and the few numbers redone by hand. The source runs onto PDF p. 82 for two sentences (the 10x probe and "get help"); those belong here, and the part stops at "Testing the Hardware (and Software)".

**Left out, one line each:**
- The tail of the documentation list on p. 68 (app notes, wikis and forums, vendor visits, processor datasheet vs user manual, errata, vendor example code): it ends the previous part's list of documents. Only app notes and errata come back here, as one line of the refresher.
- The aside that a network analyzer is a protocol analyzer, and that an RF network analyzer is something else: a naming trap that teaches nothing a software person uses on day one.
- Pointers to other chapters and to further reading: replaced by plain statements, or dropped.

### 5.1 Cold open *[pp. 68–71]*

**What the source covers:**
- A schematic can look like "an eye chart with hieroglyphics", with strange boxes and tangled lines. Starting on page one of a multipage schematic is risky, because that page often holds the power-handling hardware, which a software person doesn't much care about.
- A question worth being able to answer about any board: "What does this schematic do?" (The source raises it in a note about interviews; the video asks it plainly.)

**Check:**
- The schematic snippet (p. 70) is printed rotated a quarter turn. It shows: a large processor box `U1` with part number `AT91R40008-66AI`; a 20-pin debug header `J1` (`HEADER 10X2`, signals `nTRST`, `TDI`, `TMS`, `TCK`, `TDO`, `nRESET`); a `Power In` area with `J3` (`HEADER 2`), `J4` (`CONN JACK PWR`), diodes `D1`/`D2`, a switch `SW1` and a chip `U5`; a serial transceiver `U8` wired to a 9-pin connector `J5` (`CONNECTOR DB9`) with nets `RXD` and `TXD`; three LEDs with 110 Ω resistors; long rows of capacitors; and the address and data buses (`A0`… and `D0`–`D15`) leaving the page. Everything the video says about the snippet is read from that drawing.

**How it plays in the video:**
- A dense copper-on-black schematic fills the frame, redrawn from the snippet's shapes but unlabelled: dozens of copper wires, small zig-zags, rows of capacitor bars. It is too much to read. Three words drift over it in grey: *boxes · lines · symbols*. "If you come from software, this is what a schematic looks like: an eye chart with hieroglyphics."
- A question card drops in: *What does this schematic do?* "By the end of this video, you'll have a way to answer that. Then we'll get the board out of its bag, and open a toolbox."
- Title card: **Boxes, Beeps and Probes** · Purpose-Built · video 5 of 11.

**Terms introduced:** schematic (named).

---

### 5.2 Refresher: the paper and the board *[p. 68]*

**What the source covers:**
- (A one-frame refresher, so the video stands alone.) For the software side of a processor you read the vendor's user manual. The datasheet is mostly electrical. App notes tell you how to get specific jobs done, and the errata list the chip's known bugs. A hardware block diagram is a simplified picture of the board: its main parts as boxes, and the connections between them.
- The schematic is the next piece of paper. It shows exactly what is wired to what.

**Check:**
- Matches the source's descriptions on p. 68 (datasheet "more focused on the electrical aspects", app notes "more tactical", errata "know what parts of the chip have errors"). No new claims.

**How it plays in the video:**
- One frame. Four slim document cards fan out on the left, each with a three-word tag: *user manual: the software view* · *datasheet: the electrical view* · *app notes: how to do a job* · *errata: known bugs*. On the right, the series' board: a slate microcontroller with copper pins, an LED, a button and a connector. A hardware block diagram forms over it as three slate boxes joined by copper lines. A fifth card slides onto the stack, drawn as copper lines on black: *schematic: every wire*. "The block diagram gives you the big picture. The schematic gives you every wire. Today, the schematic."

**Terms introduced:** hardware block diagram (recalled), user manual, datasheet, app note, errata (recalled).

---

### 5.3 Find the big boxes *[pp. 68–71]*

**What the source covers:**
- Text blocks in a corner of a schematic page are comments; read them, especially one titled "Processor I/Os". They're like block comments in code: not always there, so "take your electrical engineer out to lunch" when the schematic is well commented.
- Start with the boxes that have the most connections. Box size is proportional to the number of wires, so look for the largest boxes. The processor is likely one of them, and finding it leads you to the peripherals you care about.
- Above a box is its component ID (`U1`), often printed on the circuit board too. Inside or under it is the part number, which may be longer than the one in your manual: `AT91R40008-66AI` instead of `AT91R40008`. The schematic also says how to assemble the board, and the extra letters describe how the chip is packaged and attached.
- After two to four of the biggest parts, read their part numbers. You may find memory. External memory sat on the address bus, so it had almost as many connections as the processor, often 8 or more address lines and 16 data lines. Many newer processors have enough memory inside, so there may be no other big chip.
- Then the connectors: boxes or long rectangles labelled `J` instead of `U` (`J3`). Expect a power connector (at least two pins: power and ground) and probably a debug connector. The others show how the outside world sees the board: a connector with many signals might be a daughter board, one with an RS-232 signal a serial port, one full of net labels (wire names) starting with `USB` or `LCD`. The names are meant as hints.
- With chips and connectors found, build a mental model of the system, or a hardware block diagram if you don't have one. Then go back to the remaining boxes and guess their jobs from names like `SENSOR` or `ADC`.

**Check:**
- The snippet bears every claim out: `U1` sits by the processor box; the part number `AT91R40008-66AI` is printed inside it; the processor's data pins carry `D0`–`D15` (16 lines) and its address pins carry `A0`, `A1`, … (well over 8 lines). No memory chip appears in the snippet; the buses leave the page. So the video says "a memory chip would share these lines", not that one is drawn.
- `J1` is the debug connector (its nets are the JTAG signals listed in §5.1). `J5` is a 9-pin connector next to a transceiver chip with nets `RXD` and `TXD`: the serial port. `J3` and `J4` are in the area labelled `Power In`.
- The source's "Chapter 7 will give you some other signal names" is dropped (forward reference).

**How it plays in the video:**
- **Comments first:** a corner of the redrawn schematic holds a small text block titled `Processor I/Os`; it lights up blue like a code comment, `/* … */` brackets fading in around it. A flat lunch-bag icon appears beside it. "Some schematics carry notes in the corner. Read those first. If your schematic has them, buy whoever drew it lunch."
- **The biggest box:** the schematic dims; every component box gets a halo sized by its wire count. The largest halo stays: a slate box with copper pins down both sides, `U1` above it and `AT91R40008-66AI` inside. The suffix `-66AI` splits off in grey with the tag *how it's packaged and mounted*. "Start with the boxes with the most wires. The biggest one is usually your processor, and the processor is the center of the software world."
- **The buses:** the processor's long pin rows glow copper and bundle into two thick lines labelled `A0, A1, …` and `D0–D15`. A ghost memory chip fades in at their far end, dotted, then fades out again. "A memory chip used to sit on these same lines, so it was almost as big. Many processors now carry their memory inside, and the processor stands alone."
- **The connectors:** boxes labelled `J` light up in turn, each with a tag: `J1` *debug*, `J3`/`J4` *power in*, `J5` *serial port*, with the net labels `RXD`, `TXD` lit. "Connectors are labelled J. They're how the outside world sees this board, and their wire names are hints."
- **The model:** the lit parts slide out of the schematic and re-form as a hardware block diagram: a central processor box with power, debug and serial boxes around it, joined by copper lines. "Chips and connectors give you the outline. Now the other boxes: look for names like SENSOR or ADC."

**Terms introduced:** component ID (`U`), part number, connector (`J`), net label, address and data bus (named).

---

### 5.4 The small symbols: which ones to read *[pp. 71–72]*

**What the source covers:**
- Wires can cross without connecting. A dot marks a real junction. Schematics seldom put a dot at a four-way cross, because a printed dot is hard to see there.
- For now, ignore the non-box components (resistor networks, analog filters, op-amp circuits); you don't need them right away. A table of common symbols lets you at least ask about a particular resistor: capacitor, resistor, inductor, inverter, op-amp, diode, LED, switch, button; power, ground, connected wires, pull-up, pull-down, test point; the logic gates AND, OR, NOT, NAND, NOR.
- Two exceptions. First, LEDs, switches and buttons are often connected to the processor, and the schematic tells you which processor line, so you know where to read a switch or turn on an LED.
- Second, **pull-ups**: resistors from a processor line to power. They pull the voltage up. They are usually weak (high resistance), so the processor can still drive the line low. The line is defined as high when nothing drives it. Processors may have internal pull-ups, so inputs have a default state even when unconnected.
- **Pull-downs** are resistors to ground: the same idea, with a default of low. An input with neither is **floating**: it is driven neither high nor low (also called hi-Z, high impedance, or tri-stated).

**Check:**
- The symbol table (p. 72) was read in full; the redraw uses the same set. The video draws its own standard shapes.
- In the snippet, a 100K resistor `R1` runs from one processor pin to the ground symbol: a pull-down. It's the one spot in the snippet that the video points out, and it is read straight from the drawing.
- Pause beat 1 combines two things the source says separately: buttons connect to processor lines, and a weak pull-up defines a line as high when nothing drives it. A button wired from the pin to ground, with a pull-up to power: not pressed, the pin reads high; pressed, the button connects the pin to ground, and because the pull-up is weak the pin reads low. Without the pull-up, the unpressed pin floats. No numbers are needed, and none are shown.

**How it plays in the video:**
- **Crossings:** two copper wires cross in an X; a cursor hovers over the middle and no dot appears: *not connected*. A T-junction with a solid dot: *connected*. A four-way cross with a dot gets a small red ✗ and the tag *rare: a dot here is easy to lose when printed*. "Wires cross all the time on a schematic. Only a dot joins them."
- **The legend:** a two-column symbol card builds up row by row, slate symbols on black with copper leads. Left: capacitor, resistor, inductor, inverter, op-amp, diode, LED, switch, button. Right: power, ground, connected wires, pull-up, pull-down, test point. A strip below for the gates: AND, OR, NOT, NAND, NOR. Most rows dim to grey; three stay lit: **LED**, **button**, **pull-up / pull-down**. "You don't need most of these yet. Learn them well enough to ask about one. Three of them, though, matter to software."
- **LEDs and buttons:** the series' board: an LED and a button hang off two labelled copper pins. Each pin's label flies into a blue code line: `turn on the LED → this pin`, `read the button → this pin`. "When an LED or a button connects to the processor, the schematic tells you which pin. That's where your code reads or writes."
- **Pull-up, pull-down, floating:** a processor pin on the left, a resistor rising to a power arrow on the right: *pull-up*. A gold level meter beside the pin sits at **high**. The processor drives the pin low; the meter drops, because the resistor is weak. The processor lets go; it drifts back to high. Then the resistor flips to ground (*pull-down*, the meter sits low). Then the resistor disappears; the meter wanders between high and low in a grey haze: *floating · hi-Z · tri-stated*. The snippet's `R1` flashes in for a second: *a pull-down, found in the wild*. "A pull-up gives a line a default: high, unless something drives it. Take the resistor away and the line has no default at all."
- **Pause beat 1 (4 s countdown):** a pin labelled `BUTTON` with a pull-up resistor to power, and a button from the pin to ground. On screen: *What does the pin read when the button is up? When it is pressed?* Countdown ring top-right. Reveal: button up, nothing drives the line and the pull-up holds it **high** (gold meter up). Button pressed, the button ties the pin to ground and the weak pull-up loses, so it reads **low**. A blue caption: *pressed = low*. "With a pull-up, pressing the button reads as a zero. Your code has to know that, and the schematic is where it learns it."

**Terms introduced:** junction dot, pull-up, pull-down, floating (hi-Z, high impedance, tri-stated), internal pull-up, test point (named).

---

### 5.5 Practice: an Arduino *[pp. 72–76]*

**What the source covers:**
- The Arduino is an easy-to-use board, made to open electronics to artists, students and everyone. For many people it is the first hardware they program. Its design is open, so its schematic is public.
- Its hardware block diagram has three boxes. Bottom right, the **microcontroller**: the part the user programs. The **I/O pins** come straight from it but get their own box, because they are a separate, important feature on the board. Bottom left, **USB-to-serial** (USB-to-UART): it translates between what your computer speaks and what the microcontroller understands, for loading new code and for printing data while code runs. It would usually be a small box (sometimes it's part of a cable), but it is drawn as large as its share of the schematic. On top, **power supply**: the board can be plugged into USB or into a DC wall adapter, both at once, without damage, which makes its power section more complicated than usual.
- Exercise: print the schematic and draw the block diagram over it with coloured pencils. Microcontroller bottom right, I/O pins at the far right; passives (skip them); left of those, the USB-to-UART section; left of that, more passives and the USB connector `X2`. Find the connector marked `POWER`: everything above it is power.
- What else is there? The two big chips are `ATMEGA16U2-MU(R)` and `ATMEGA328P-PU`. The 328P is the user's microcontroller; the 16U2 is the USB-to-UART section. LEDs: their names include their colour, and they use the triangle-with-arrows symbol. `ICSP` and `ICSP1`, above the chips, are connectors for programming the boards in manufacturing.
- The ATmega328 datasheet: two dense pages of summary, then pin descriptions that look like the chip on the board, a comparison of similar processors, the AVR core (which the compiler mostly hides), a chapter on memories (flash, RAM, EEPROM), then one chapter per subsystem and protocol. The vendor, Microchip, also publishes reference manuals, errata and app notes such as ADC basics, because they want to sell chips.

**Check:**
- Arduino schematic (p. 75, `UNO-TH_Rev3e`): `X2` is `USB-B_TH` at the far left; `U3` `ATMEGA16U2-MU(R)` left of center; `ZU4` `ATMEGA328P-PU` right of center; the headers `IOH` (10 pins), `AD` (6 pins) and `IOL` (8 pins) on the far right; the `POWER` header (8 pins) above `ZU4`; above that, the barrel jack `X1` (`POWERSUPPLY_DC21MMX`), the regulators `U1` `NCP1117ST50T3G` and `U2` `LP2985-33DBVR`, the op-amp `U5` (`LMV358`) and the transistor `T1` (`FDN340P`). `ICSP1` sits above `U3` and `ICSP` above `ZU4`. Every placement in the source checks out.
- The wire between the two chips: the 16U2's `M8RXD` and `M8TXD` nets run through 1K resistors (`RN4B`, `RN4A`) to the 328P's `(RXD)PD0` and `(TXD)PD1` pins. This confirms "USB-to-UART": the 16U2 talks USB to `X2` on one side and serial to the 328P on the other. It's the reveal of pause beat 2.
- LEDs on the schematic: `L` (`YELLOW`), `ON` (`GREEN`), `TX` (`YELLOW`), `RX` (`YELLOW`). The colour is in the name, as the source says.
- **Correction:** the source says the board takes "a 5 V DC wall wart". The schematic shows the jack `X1` feeding a diode (`D1`, `M7`) and then the 5 V regulator `U1` (`NCP1117ST50`, output net `+5V`). A 5 V adapter loses voltage across the diode and can't then be regulated up to 5 V. The adapter must supply more than 5 V. The video says "a DC wall adapter" and gives no voltage.
- Not in the source, read from the schematic: a 10K/10K divider (`RN1A`, `RN1B`) halves `VIN` into `CMP`, which the op-amp `U5A` compares with `+3V3`. Its output (`GATE_CMD`) drives `T1`, the switch between `USBVCC` and `+5V`. So USB power is cut off once `VIN` exceeds 2 × 3.3 = 6.6 V. That's how both sources can be plugged in at once. Kept off screen as numbers; see Open choices.
- The source's "From the block diagram I gave you" becomes "from the block diagram". The datasheet's "AVRCore" is written "AVR core".

**How it plays in the video:**
- **The board as a black box:** a flat Arduino-shaped slate board with a USB socket, a round power jack and two rows of copper header pins. "For a lot of people, this is the first hardware they ever program. Its design is open, so we can read its schematic."
- **The block diagram:** three slate boxes draw themselves. *Power supply* across the top; *USB to serial* bottom left; *Microcontroller* bottom right, with a narrow copper box *I/O* along its right edge. Short tags appear in turn: I/O *the pins you wire to* · USB to serial *your computer ↔ the chip: new code in, printouts out* · Power supply *USB, a wall adapter, or both*. "Three boxes. The USB box is drawn big on purpose: it takes that much room on the schematic."
- **Coloured pencils:** a simplified redraw of the Arduino schematic, landscape, copper wires on black. Chip boxes stay slate with their real part numbers; passives are reduced to faint grey ticks. A blue pencil stroke traces the bottom-right region around `ATMEGA328P-PU` and the three header rows at the far right; a teal stroke traces the region around `ATMEGA16U2-MU(R)` and `X2` on the left; a gold stroke finds the `POWER` header and sweeps over everything above it. The three outlines lift off and snap into the three-box block diagram. "Find the POWER connector. Everything above it is power. The pencil drawing ends up as the block diagram."
- **Pause beat 2 (4 s countdown):** the redraw again with just the two big chips lit: `ATMEGA16U2-MU(R)` beside the USB connector `X2`, and `ATMEGA328P-PU` beside the long rows of header pins. On screen: *Two big chips. Which one runs your program, and what is the other one for?* Countdown ring top-right. Reveal: copper traces light from the 328P to the header pins: *your program: the user's microcontroller*. Then the two serial nets light from the 16U2 to the 328P, `M8RXD` and `M8TXD`, through two small resistors to the pins `(RXD)PD0` and `(TXD)PD1`. On the other side, `D+` and `D−` light to `X2`. Tag: *USB in, serial out: the USB-to-serial box*. "The chip by the I/O pins runs your code. The chip by the USB socket is a translator. It's a whole second microcontroller, doing the job of a cable."
- **What else is there:** three quick finds on the same redraw, each with a cursor ring. The LED symbols (triangle with two arrows) light up with their names: `L` *yellow*, `ON` *green*, `TX` *yellow*, `RX` *yellow*. Then `ICSP1` and `ICSP`, two 6-pin blocks above the chips: *programming in the factory*. Then, in the power area, the op-amp triangle and transistor glow gold: *the circuit that lets USB and the wall adapter share*. "Names carry colours, symbols carry arrows, and the strange connectors above the chips are for the factory."
- **The datasheet, briefly:** a tall stack of pages fans open with chapter tabs: *summary (2 dense pages)* · *pin descriptions* · *similar processors* · *AVR core* · *memories: flash, RAM, EEPROM* · *one chapter per peripheral*. The core chapter dims with a blue tag: *the compiler hides most of this*. Behind the stack, a shelf of vendor documents: *reference manual · errata · app note: ADC basics · …*. "The vendor writes all this because they want to sell chips. Use it."

**Terms introduced:** USB-to-serial (USB-to-UART), I/O pins, power subsystem, passives (named), ICSP connector, AVR core (named).

---

### 5.6 Keep your board safe *[pp. 76–77]*

**What the source covers:**
- Touching hardware can zap it with static electricity, especially right after you take off a fleece jacket on a dry day.
- Ask your hardware engineer for the tools to keep a board safe. Watch what it sits on: standoffs keep it off coffee-carrying surfaces. Carry it in the bag it came in, which is likely antistatic. An antistatic mat is cheap and claims part of your desk for hardware; even without the wrist strap, that beats a falling book or spilled coffee.
- Get added wires glued down as well as soldered: many hours are lost to broken rework wires. If a connector isn't keyed (it fits more than one way), take a photo or note which way is right.
- Power the hardware from a power strip you can switch off, preferably not the one your computer uses: an emergency stop-all plan. Know where the fire extinguisher is. The usual problem isn't flames but little puffs of smoke.
- Ask for a spare board or two. The stated reasons: hardware tests should pass on more than one board, and once the system works, yours is the board most likely to be taken away for a demo. The unstated one: you may damage the first one (or two).
- Early dense boards often have manufacturing errors. The bare circuit board is tested for continuity, but solder joints are harder to test. If something fails on one board, try a second, and keep a third as a tie-breaker if the two disagree.

**Check:**
- Plain advice; nothing to compute. The tie-breaker logic holds: with two boards that disagree, you can't tell which one is faulty; a third settles it unless all three differ.

**How it plays in the video:**
- **The zap:** the series' board on a desk. A flat stick-figure icon pulls off a fleece; small yellow sparks crackle on it, then one jumps to a pin with a red ✗. A desk scene builds around the board, item by item, each with a two-word tag: four standoffs lift it (*off the coffee*), a grey antistatic bag (*carry it in this*), a mat under it (*hardware lives here*), a wrist strap draped on the mat edge. A coffee cup tips over beside the board; the coffee runs under it and misses. "The board is the only one you have. Treat it that way."
- **Wires, connectors, the off switch:** a thin copper rework wire across the board; a blob of glue lands on it: *glued and soldered*. A connector without a key hovers over its header, flips around twice; a camera icon flashes: *photo of the right way*. A power strip with a big switch, the board's plug in it and the laptop's plug in a different one: *one switch stops everything*. A fire extinguisher icon in the corner, then a small grey puff of smoke over a chip. "Usually it isn't flames. It's a little puff of smoke, and a board that no longer works."
- **Spare boards:** three identical boards in a row, numbered 1–3. Board 1 has a red ✗ for a test, board 2 a green ✓; a question mark hangs between them. Board 3 runs: ✗. The question mark settles on board 2: *board-specific?* Then board 1 lifts off to a flat "demo" stand with a spotlight: *the one you lose to demos*. "Ask for a spare or two. Early boards have manufacturing faults; two boards that disagree need a third to break the tie."

**Terms introduced:** electrostatic discharge (named as "a static zap"), antistatic bag and mat, standoff, rework wire, keyed connector, spare board.

---

### 5.7 Your own toolbox *[p. 77]*

**What the source covers:**
- A toolbox of your own gives you some independence from your hardware engineer, and lets you make small changes more safely (pliers move a jumper with less risk than fingers).
- The list: needle-nose pliers; tweezers (one pair as mini-pliers, one as tweezers); box cutter; digital multimeter; electrical tape; wire cutters (or better, a wire stripper); permanent markers; screwdrivers (or one with many bits); flashlight; magnifying glass; safety glasses; cable ties (Velcro and zip ties). Not counting jumper wires, serial adapters and half-dead batteries.
- If the lab keeps labelled tools, use them, but still have your own.

**Check:**
- Twelve items, counted. "Sharpies" becomes "permanent markers" on screen (a brand name).

**How it plays in the video:**
- One frame. An open toolbox, flat icons rising out of it into a 4 × 3 grid with labels: pliers, two tweezers (*one as pliers, one as tweezers*), box cutter, multimeter (glowing, *next*), tape, wire stripper, markers, screwdriver, flashlight, magnifier, safety glasses, cable ties. A small grey drift of junk settles in the bottom of the box: jumper wires, an adapter, a battery at 3%. A hand with pliers moves a tiny jumper on the board. "Your own tools mean you don't have to wait for someone else to move a jumper, and pliers are kinder to a board than fingers."

**Terms introduced:** jumper (named).

---

### 5.8 The digital multimeter *[pp. 77–78]*

**What the source covers:**
- Even without a toolbox, get a **digital multimeter** (DMM). A cheap one costs about a good lunch; an excellent one isn't needed. Software work uses three modes.
- **Voltage mode:** ideally 0–20 V in 0.1 V steps and 0–2 V in 0.01 V steps. 80% of DMM use answers one question: "Is the chip or component even powered?" 1 mV resolution is occasionally nice.
- **Resistance mode** (Ω, with three arcs): the value of a resistor rarely matters; the use is answering "Are these things even connected to each other?" The DMM sends a small current between the probes, which is safe on an unpowered board. Don't use it on a powered board unless you know what you're doing. Touch only the two points under test: sweeping a probe along a header to find the pin that beeps touches three points, and the current can cause problems; rough handling can also bend a tiny processor leg. When it beeps, there's no significant resistance: the points are connected. Touch the probes together to check the beep is on. That's how you find a broken cable or trace.
- **Current mode** (A or mA): how much power the system draws. Good current measurement makes a DMM much more expensive. Get one that reads milliamps; nanoamp meters cost more and aren't worth it, because very low-power work needs a tool beyond a DMM anyway.

**Check:**
- The two voltage ranges have the same number of steps: 20 V / 0.1 V = 200, and 2 V / 0.01 V = 200. The video shows them as 0.0–20.0 V and 0.00–2.00 V on the readout.
- The "three arcs" are the beep (continuity) marking that shares the dial position with resistance on many meters; the source treats them as one mode, and so does the video. Not a correction.
- "More on low-power programming in Chapter 13" becomes a plain statement: very low-power work needs tools beyond a DMM.

**How it plays in the video:**
- **The meter:** a slate DMM with a gold seven-segment readout and a dial with three lit positions: `V`, `Ω ))))`, `mA`. A small price tag beside it, with a lunch-plate icon. "You need three positions on this dial."
- **Voltage: is it powered?** The dial clicks to `V`. The black probe goes to a ground pin on the board, the red one to the processor's power pin. The readout counts up to `3.3`: green ✓ *powered*. The red probe moves to another chip: `0.0`, red ✗ *no power: start here*. Captions under the readout: *0.0–20.0 V* and *0.00–2.00 V*. "Most of the time the question is simple: is any voltage getting there at all?"
- **Continuity: is it connected?** A gold banner first: *board OFF*. The dial clicks to `Ω`. The probes touch each other: a beep icon pulses, *the beeper works*. Then one end of a cable and the matching pin at the other end: beep, green ✓. Then a trace with a hairline crack: silence, red ✗ *broken*. Then a temptation: a probe starts sliding along a row of header pins, touching three at once; the slide freezes with a red ✗ and the tag *two points only, gently*. "The beep means no real resistance between the probes: these two points are connected. Only ever touch two."
- **Current:** the dial clicks to `mA`; a gold readout shows a draw in milliamps. Below it a much pricier meter with `nA` greys out with the tag *for very low power you'll need more than a meter anyway*. "Milliamps is enough."

**Terms introduced:** digital multimeter (DMM), voltage mode, resistance (continuity) mode, current mode.

---

### 5.9 Seeing signals: scopes and logic analyzers *[pp. 78–79]*

**What the source covers:**
- To see what the signals on the board are doing, there are three kinds of scope:
  - **Oscilloscope:** measures analog signals, usually two or four at a time. A digital signal on it is "kind of boring", sitting in one of two places, but if a digital line is stuck somewhere between high and low, the scope helps immensely.
  - **Logic analyzer:** digital signals only, but many at once (16, 32 or 64). Once huge instruments that took days to set up, many now hook to a computer that helps with setup. Many include **protocol analyzers** that decode a bus: send a series of bytes over SPI, and it shows the bytes.
  - **Mixed-signal oscilloscope:** both, with a couple of analog channels and 8 or 16 digital ones, so you can see different kinds of information side by side.
- They are expensive and often shared. Cheaper ones that hook to a computer exist, but may be limited in non-obvious ways; you get what you pay for, and the debugging time they save makes them a good investment.

**Check:**
- Channel counts are the source's own. SPI is only named here; the video shows the decoded bytes as plain hex with no claim about framing.

**How it plays in the video:**
- **Three instruments, one signal set:** a dark scope panel with a faint grid in three columns, the same moment on the board viewed three ways. *Oscilloscope*: two gold analog traces, one a smooth curve, one a digital line that hovers in the middle of the grid with an amber ? *stuck between high and low: a scope shows it*. *Logic analyzer*: sixteen thin gold lanes of square waves stacked tight, a label *16 · 32 · 64 lines*. *Mixed-signal*: two analog traces on top, eight digital lanes below. "Analog detail, many digital lines, or a little of both."
- **The protocol analyzer:** three lanes labelled `CLK`, `DATA` and `SELECT`; boxes slide in above the data lane, each holding one decoded byte in lilac: `0x48` `0x69` `0x21`. Tag: *protocol analyzer: the bus, decoded*. "On a bus like SPI, the analyzer reads the wiggles back into the bytes your code sent." A closing tag: *often shared, sometimes cheap, saves days*.

**Terms introduced:** oscilloscope, channel, logic analyzer, protocol analyzer, mixed-signal oscilloscope, SPI (named).

---

### 5.10 Setting up a scope *[pp. 79–82]*

**What the source covers:**
- Step one: decide which signals will help with the problem. Then clip the scope's ground lead to ground. If there are several grounds (AC, DC, analog) and you're not sure, ask; the wrong one can hurt the scope. Then attach the probes. Tiny pins may need special probes; hardware engineers often add **test points** for the software team; or have wires soldered on and clip to those.
- Manuals differ; read yours (most are online). The source gives the words to look for.
- The screen: time runs along x, voltage up y, both configurable. The **time-base** knob sets time per horizontal division for the whole screen (turn right: 1 s → 0.5 s → milliseconds → microseconds). Start with the largest time base that shows what you want. Zoom in too far and "digital" signals show their true, weird analog colours.
- Then the **voltage scale**, per channel or shared (turn right: 5 V → 2 V → millivolts per division). If unsure, start at about 100 ms per division and 2 V per division, and zoom from there.
- A **position** knob sets where each channel's zero line sits; keep channels offset so each is visible, and switch off the ones you don't need.
- A knob for the **zero point of time** moves a vertical line: middle by default; toward the left to see what happens after an event, toward the right to see what happens before it.
- Turn the system on and a line should wiggle. If not, find **Run/Stop**: Run updates, Stop freezes the screen so you can think. **Single** waits for one trigger, then stops. **Auto** may mean auto-trigger (useful) or auto-set, which reconfigures the scope, often to "something completely random". Check which before pressing it.
- **Trigger:** the trigger knob shows a horizontal line at the trigger voltage. It's set for one channel, usually through an on-screen menu. Trigger on the channel that changes at the start (or end) of the interesting event; choose rising or falling; choose how often it triggers: a long timeout to see the first change, a short one to see the last.
- Unless you know why, don't use **AC mode**. Probes can make signals look 10× (or 1/10) their size; if you're off by an order of magnitude, look for a 10x marker and toggle it.
- If it still doesn't behave, ask someone experienced. Using a scope well takes practice; don't be discouraged.

**Check:**
- The scope screen (p. 80) shows 10 divisions across, labelled `100 ms`, so the screen spans 10 × 100 ms = 1 s. Both channels are labelled `2.00 V`. Channel 1 is a digital line of pulses about one division (2 V) tall; channel 2 is a slow analog curve. Each channel's zero marker sits on the left edge, and the time zero is the vertical line at the center. The source's suggested start of 100 ms and 2 V per division is exactly this screen's setting.
- Pause beat 3 arithmetic: a 3.3 V line at 2 V/div is 3.3 / 2 = 1.65 divisions tall. If the probe's 10x setting is wrong one way, the screen shows 3.3 / 10 = 0.33 V, which is 0.33 / 2 ≈ 0.17 of a division: an almost flat line. If it's wrong the other way, 33 V, which is 16.5 divisions, far off the screen.
- The trigger's "how often" setting is kept in the source's terms (a long or short timeout between triggers). Scope vendors name this differently, which can't be checked by reading.
- The AC-mode caption says only what AC coupling does in general (it removes the steady level and shows changes); the source gives no reason, so the caption stays to one line.

**How it plays in the video:**
- **Hook it up:** the series' board with a slate scope beside it. In order, each with a number: ① a gold lane highlights the one signal that matters; ② the scope's ground clip snaps onto a ground pin, while three ground symbols labelled *AC · DC · analog* show an amber ? and a speech icon *ask*; ③ a probe hook reaches for a hair-thin processor pin, slips, then finds a test-point loop on the board (the test-point symbol from §5.4). "Ground first, then the probes. Test points are there because someone expected you."
- **The screen:** a scope panel redrawn from the source's screen, gold traces. A faint grid of ten divisions across; the x axis gets the label *time*, the y axis *voltage*. Bottom labels: `1 · 2.00 V`, `2 · 2.00 V`, `100 ms`. Channel 1: gold pulses about a division tall; channel 2: a slow gold curve. Each zero marker sits on the left edge, offset so the traces don't overlap. A caption builds: *10 × 100 ms = 1 s across*. "Time runs left to right, voltage up and down, and you choose how much of each fits in a square."
- **Zoom with care:** the time-base knob turns right, `100 ms → 50 ms → 1 ms → 1 µs`; the pulses widen until a single edge fills the screen and shows ringing and a slow, curved rise. Tag: *zoom in far enough and digital turns analog*. The knob snaps back. A starting-point card: *not sure? 100 ms/div, 2 V/div*. "Start wide, with the biggest time base that still shows what you want. Then zoom in."
- **Where, when, freeze:** the time-zero line slides from the center to the left (*after the event*) and to the right (*before the event*), then back to center. A button row lights: `Run` (traces flow), `Stop` (they freeze: *now think*), `Single` (wait for one trigger, then stop). An `Auto` button gets a red-outlined warning tag: *auto-trigger: fine · auto-set: it rewires your settings*. Then the trigger: a horizontal dashed line at a chosen voltage on channel 1, a rising-edge arrow chip, and the screen locks on the first pulse of a burst. "Trigger on the line that changes when the interesting thing starts, and the picture holds still."
- **Pause beat 3 (4 s countdown):** a probe on a line the schematic says is 3.3 V; the scope is at 2 V/div. The trace sits barely above its zero line. On screen: *The line is 3.3 V. The scope shows about 0.33 V. What's wrong?* Countdown ring top-right. Reveal: the gold reading `0.33 V` gets the arithmetic `3.3 ÷ 10`. A probe icon with a `1x / 10x` marker flips state; the trace jumps to 1.65 divisions: `3.3 V` ✓. "Off by exactly ten: that's the probe's 10x setting, not your board." A small grey line under it: *AC mode: shows only the changes, not the level · leave it off unless you know why.*
- **It takes practice:** the scope panel with a slightly tangled trace and a second stick figure leaning in to help. "If it still won't behave, ask someone who uses one every day. Everyone finds this fiddly at first."

**Terms introduced:** ground clip, probe, test point (recalled), division, time base, voltage scale (volts per division), channel position (zero line), Run/Stop, Single, auto-trigger vs auto-set, trigger (level, edge), AC mode (named), 10x probe.

---

### 5.11 Outro

**How it plays in the video:**
- Back to the cold open's unreadable schematic. It now resolves step by step: the biggest box lights as *processor*, the `J` connectors get their tags, the dots and crossings sort themselves, a pull-up glows. The question card returns: *What does this schematic do?*, and the answer is the block diagram that forms beside it.
- Recap as four short lines, each with its colour chip:
  1. *Read a schematic from the biggest box out:* processor (`U`), then connectors (`J`) and their net labels, then the names on the rest.
  2. *Most small symbols can wait, but not LEDs, buttons, pull-ups and pull-downs:* they tell your code which pin and what it reads by default.
  3. *Look after the board:* bag, mat, standoffs, an off switch, and a spare or two.
  4. *Three questions, three tools:* is it powered? (DMM, volts) · is it connected? (DMM, beep, board off) · what is it doing? (scope or logic analyzer: ground, probes, time base, volts, trigger).
- One-line closer, on the board with the meter and scope beside it: "You don't have to fix the hardware yourself. But when you can measure it, you can tell whether the bug is in your code or on the board."
- End card: *Purpose-Built · video 5 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 5.1 Cold open — 2
- 5.2 Refresher: the paper and the board — 1
- 5.3 Find the big boxes — 3
- 5.4 The small symbols: which ones to read — 4 (pause beat 1)
- 5.5 Practice: an Arduino — 5 (pause beat 2)
- 5.6 Keep your board safe — 3
- 5.7 Your own toolbox — 1
- 5.8 The digital multimeter — 3
- 5.9 Seeing signals: scopes and logic analyzers — 2
- 5.10 Setting up a scope — 5 (pause beat 3)
- 5.11 Outro — 1
- **Total: 30 frames, ≈ 18 min**

**Corrections to the source:**
- The Arduino's barrel jack doesn't take "a 5 V DC wall wart": the schematic runs it through a diode into a 5 V regulator (`NCP1117ST50`), so it needs more than 5 V. The video says "a DC wall adapter" and gives no voltage.
- Not errors, but changed for the screen: "Sharpies" → "permanent markers"; "AVRCore" → "AVR core"; chapter forward references (signal names, low-power tools) become plain statements.

**Open choices:**
- Title alternatives: "Find the Biggest Box"; "Is It Even Powered?".
- The Arduino's power-sharing circuit can be read off the schematic: a 10K/10K divider halves `VIN`, an op-amp compares it with 3.3 V, and a transistor cuts USB power once `VIN` passes 6.6 V. The video now only lights it up as "the circuit that lets USB and the wall adapter share". Show the 6.6 V reasoning as a short aside, or keep it out because the source doesn't go there?
- Pause beat 1 (the button with a pull-up) puts together two things the source says separately, so the question is the video's, not the source's. OK to keep? The alternative is a beat on the snippet's LED wiring, which would need the LED's direction read off a rotated, low-resolution print.
- Boundary with the neighbouring parts: the documentation-list tail on p. 68 (app notes, wikis, vendor visits, errata, example code) is assumed to be in Part 4's scope, and appears here only in the refresher. The first two sentences of p. 82 (10x probe, "get help") are used here; Part 6 should start at "Testing the Hardware".
- The cold open asks the viewer the question "What does this schematic do?" plainly, with no mention of interviews. If the series wants every interview-style question kept to videos 1, 3, 6, 9 and 11, it can become a plain statement instead.

---

## Part 6. Testing the hardware, a command line, and dealing with errors *[pp. 82–97]*

**Video:** "Tests on Command" — video 6 of 11 · ≈ 20 min · ≈ 32 frames · pause beats: 3 (§6.5 which byte the byte-access test writes at offset 0xAB; §6.7 what has to change to add a new command; §6.9 which calls run, and what comes back, when the middle call of the error-checking flow fails)

Nothing in this part was compiled or run. Every snippet below was read line by line against its neighbours and against the prototypes; the sector and pattern arithmetic was redone by hand. Leave out the top of p. 82 (the end of the scope-probe advice, which belongs to the previous video) and everything from Further Reading on, except the closing question, which the outro uses.

### 6.1 Cold open *[p. 87]*

**What the source covers:**
- The recompile–reload loop. During bring-up a special image runs every hardware test at power-up. When one fails, you and the hardware engineer want to run just that test, over and over: recompile, reload. Then a different test: recompile, reload. Then another. "Wouldn't it be easier to send commands to your embedded system and have it run the tests as needed?"

**Check:**
- Nothing to compute. The terminal exchange in the second beat uses the source's own command name (`flashTest`) and its help text ("prints number of errors upon completion"); the printed reply `errors: 0` is the video's, standing for "the number of errors".

**How it plays in the video:**
- The slate board on a bench, its flash chip hanging off four copper lines. A laptop beside it. A loop draws itself as a circle of three icons: *edit* → *compile* → *flash the board*, with a counter in the middle ticking 1, 2, 3, 4 as the loop spins faster. Each lap, a different test name lights on the board (`flash`, `LED`, `sensor`), and a gold clock in the corner gains minutes. "One test failed, so you want to run it again. And again. Then a different one. Every time: change the code, rebuild, reload."
- The loop snaps. A serial terminal opens on the laptop; a copper cable runs to the board. The viewer sees `> flashTest` typed, the board's flash chip blinks, and the reply comes back: `errors: 0`, green ✓. Then `> help`, and a short list of commands scrolls back. "Build the tests in once. Then ask for them." Three words fade in under the board, one per act of the video: *test · command · recover*.
- Title card: **Tests on Command** · Purpose-Built · video 6 of 11.

**Terms introduced:** bring-up (named), command line (named).

---

### 6.2 Refresher: the board, the bus and the log *[pp. 83–84]*

**What the source covers:**
- Nothing new: this frame gives what the rest of the video needs. *Bring-up* is the first time software meets a new board. A *DMM* (digital multimeter) measures a voltage on one pin; a *logic analyzer* records several digital lines over time. *SPI* is a serial bus: the processor drives a chip-select line and a clock, sends bits out on one data line and receives on another. The test code logs through a call of the form `Log(subsystem, level, message)`.

**Check:**
- The `Log` form matches both calls used later: `Log(LogUnitTest, LogLevelError, "…")` and `LogWithNum(LogUnitTest, LogLevelError, "…", dataLen)`.

**How it plays in the video:**
- One frame, four small panels that build left to right, each with a one-line caption:
  1. *Bring-up:* a new board arrives in a box; a blue code block slides onto it.
  2. *Tools:* a DMM probe on one copper pin, reading `3.3 V` in gold; a logic analyzer clipped to four pins, four gold traces scrolling.
  3. *SPI:* the slate processor and the slate flash chip joined by four labelled copper lines, `CS#`, `SCLK`, `MOSI`, `MISO`, a gold clock ticking along `SCLK` while bits travel out on `MOSI` and back on `MISO`.
  4. *Logging:* a blue code card with one line, `Log(LogUnitTest, LogLevelError, "…");`, and a line of text appearing in a log window.
- Voice: "Four things you'll need: bring-up is the first time software meets a new board; a meter and a logic analyzer let you look at its pins; SPI is the four-wire bus to the flash chip; and the code reports through a log call."

**Terms introduced:** DMM, logic analyzer, SPI (chip select, clock, data out, data in), `Log(…)`.

---

### 6.3 Three kinds of tests *[pp. 82–83]*

**What the source covers:**
- As a software person, the most useful thing is to build software that tests the hardware in a way that makes debugging easy (the toolbox, DMM and scope can be left to the hardware engineer if needed).
- **Power-on self-test (POST):** runs at every boot, even in released code; checks that the hardware is in working order and whatever else is needed to run safely. The more it tests, the longer the boot: a trade-off the customer feels. Tip: keep POST messages (software version, type of sensor attached) available later, without a power cycle.
- **Unit tests:** run before every release, but maybe not at every boot (too slow, they reset to factory defaults, or they put test patterns on the screen). They check that software and hardware work together. "Unit test" means different things to different people: here it is automated test code checking the basic functions and the most likely corner cases, not every path. (Find out what your industry or management expects; testing every path is a lot of work and code.)
- Leave unit tests in the production code if you can, reachable in the field by some special action ("hold down these two buttons and cross your eyes as the system boots"). Quality staff can use them, and they are a first check when a unit in the field acts oddly.
- **Bring-up tests:** written because a subsystem doesn't work yet. Often throwaway, later replaced by fuller tests or folded into unit tests. Deleting them is fine once they're in version control.

**Check:**
- Nothing to compute. Keep "unit test" in the source's sense (basic function plus likely corner cases), and say it's one sense among several.

**How it plays in the video:**
- **Three shelves.** The board in the middle; three labelled shelves light in turn. *POST* (green, a power symbol): a boot bar fills while three ticks appear: *flash answers · sensor present · version*. Each extra tick lengthens the boot bar in gold: "Every check you add at power-up is time the customer waits." The tick lines stay in a small log drawer under the board, which slides open later on its own: *keep what POST printed*.
- *Unit tests* (blue, a checklist): run before a release. Three reasons they don't run at boot appear as icons: an hourglass (slow), a reset arrow (back to factory defaults), a test pattern on a screen (unsightly). Then the hidden door: two flat button icons pressed together and a cross-eyed face icon, caption *hold both buttons and cross your eyes at boot*. "Leave them in the product, behind a door only you know about. When a unit comes back from the field acting strangely, they're your first check."
- *Bring-up tests* (grey, a hard hat): a scribbled test card, checked into a version-control box, then crumpled. "Temporary code is fine. The goal is a working system, not perfect source."
- A small strip at the bottom: *"unit test" here = basic function + likely corner cases, not every path. Ask what your team means.*

**Terms introduced:** power-on self-test (POST), unit test, bring-up test.

---

### 6.4 What to test, and with what *[pp. 83–84]*

**What the source covers:**
- Driver and test code is often written while the schematic is still being finished. Good news: you've just read the datasheets. Bad news: you may write drivers for six peripherals before any board arrives.
- The example system talks to a flash memory chip over SPI (schematic snippet). What needs testing, and how is each result verified?
  1. I/O lines are under software control: external check with a DMM.
  2. SPI can send and receive bytes: external check with a logic analyzer.
  3. Flash can be read and written: internal check, results reported through the debug output.
- You might run the all-inclusive flash test first: if it works, the other two do. If it doesn't, you need the other two for debugging.

**Check:**
- The schematic, read from the rendered page: an 8-pin flash chip labelled *1M×8 Flash* (so 8 Mbit = 1 MB, which matches the text's "8 Mb (1 MB)"). Its pins: 1 `CS#`, 2 `SO`, 3 `WP#`, 4 `VSS`, 5 `SI`, 6 `SCLK`, 7 `RST#`, 8 `VCC`. Net connections: `FlashCS#` from processor pin 31 to `CS#` (pin 1), which also has a pull-up resistor to 3V3; `uSCLK` from processor pin 22 to `SCLK` (pin 6); `uMOSI` from processor pin 28 to `SI` (pin 5); `uMISO` from processor pin 27 to `SO` (pin 2); `VCC` to 3V3; `RST#` pulled up to 3V3 through R54; `VSS` to ground. Processor out (MOSI) goes to the chip's serial in (SI), and the chip's serial out (SO) to processor in (MISO): consistent.
- The schematic's part number and the datasheet the text suggests looking at are two different 8-Mbit parts. The video names neither, and uses only the text's sector numbers (4 KB sectors, 256 of them); those can't be checked by reading and stay in the source's terms.
- The "other chapters cover…" pointers are left out (standalone rule).

**How it plays in the video:**
- **The schematic, redrawn.** The slate processor on the right, the slate flash chip on the left, labelled *8 Mbit flash*. Four copper SPI lines draw in one at a time, each labelled at both ends: `CS#`, `SCLK`, `MOSI → SI`, `SO → MISO`. Then the quiet pins: `VCC` up to a *3.3 V* rail, `VSS` down to ground, and two pull-up resistors (on `CS#` and `RST#`) drawn as small zigzags to 3.3 V, captioned *held high unless driven*. "Four wires matter to software. Find them on the schematic before the board exists."
- **Three questions, three tools.** A table builds row by row beside the drawing:
  | What must work | How you'll know |
  |---|---|
  | the I/O lines move | DMM on the pin (outside) |
  | SPI sends and receives bytes | logic analyzer on the bus (outside) |
  | flash can be read and written | the test reports it (inside) |
  As each row appears, the matching tool icon touches the drawing: the DMM probe on a copper pin, the analyzer's four clips on the SPI lines, a blue log line from the processor. Then a nesting animation: row 3 swells and swallows rows 1 and 2, caption *if the flash test passes, the other two did too*; then it shrinks back: *if it fails, you need the other two to find out why*.

**Terms introduced:** schematic snippet (named), internal vs external verification.

---

### 6.5 A flash test, step by step *[pp. 84–87]*

**What the source covers:**
- **Flash** is nonvolatile memory: it keeps its contents with the power off, like ROM and EEPROM. Volatile memory (some kind of RAM) doesn't.
- Like EEPROM, flash can be erased and written. Most EEPROMs erase and write a byte at a time; with flash you may write a byte at a time, but you must **erase a whole sector**. Here a sector is 4 KB (4,096 bytes), and the chip is 8 Mb (1 MB, 256 sectors). Flash is usually bigger and less power-hungry than EEPROM; EEPROM comes in smaller sizes.
- Who may change the flash: a bring-up test can trash it; a POST shouldn't modify it (the system may keep version and graphics data there); a unit test should leave it as it found it.
- Parameters: the target flash address (so the test can run in an unused sector), a pointer to RAM, and its length (how much flash data the test saves in RAM; a buffer the size of a sector means nothing is lost). Three prototypes: an umbrella test returning the error count, a read returning bytes read, a write returning bytes written.
- Not in the POST: flash wears out after some number of erase/write cycles (often 100,000, per the datasheet), and the tests can destroy data. At boot it's enough that the processor can talk to the flash; a header with a known key, a version and/or a checksum checks that.
- Two kinds of access: single bytes and multibyte blocks. Real code wants the faster block access; bring-up may start with the simpler bytes.
- **Test 1, read existing data:** proves the I/O lines are set up as an SPI port, SPI is configured, and you understand the flash's command protocol. Reads as much of the sector as fits, to write back later. No check of the data, since the chip may be empty. (A POST could read and validate the data, and stop there.)
- **Test 2, byte access:** erase the sector, write a changing pattern one byte at a time (offset by 0x55 so you aren't just reading the address back), then read it back byte by byte and check each value.
- **Test 3, block access:** erase again, write the saved original back as one block, then check it with a byte-by-byte read (known good from test 2). Return the error count.
- Note: this tests the driver, not the chip's **sticky bits** (bits that never change though they should); manufacturing tests usually cover that before the flash reaches you.
- **The pattern** for most memories: 1. read the original; 2. write changing but formulaic data; 3. verify it; 4. rewrite the original; 5. verify the original. Other peripherals need other tests: an LCD gets a pattern of colours and lines to check by eye; a sensor may need fake inputs. Designing good tests is hard and is what makes software great.

**Check:**
- Sizes: 4 KB = 4 × 1,024 = 4,096 bytes ✓. 8 Mbit = 8,388,608 bits = 1,048,576 bytes = 1 MB ✓. 1,048,576 / 4,096 = 256 sectors ✓. A sector-sized buffer (4,096) fits the `uint16_t` length parameter (max 65,535) ✓.
- **Correction (name mismatch):** the prototype is `int FlashTest(uint32_t address, uint8_t *memory, uint16_t memLength);` but the body uses `startAddress`. On screen, the prototype says `startAddress` too.
- **Correction (wrong word):** test 1's comment says "Read existing data in a block" and it calls the block form `FlashRead(startAddress, memory, memLength)`, but its log message says `"Flash test: truncation on byte read"`. On screen: `"truncation on block read"`.
- Test 2's `value` is passed as `&value` to `FlashWrite(…, uint8_t *data, …)`, so it must be a `uint8_t`; the declaration isn't shown in the source. Show one faint line above the loop, `uint8_t value;`. Then `value = i + addValue;` keeps only the low byte.
- **Correction (expected value):** the text says the value read back should be "address + addValue". The loop writes `i + addValue`, where `i` is the offset into the sector, kept to one byte. The two agree only in the low byte, and only if `startAddress` is sector-aligned. On screen: *expected at offset i: (i + 0x55), low byte*.
- Pattern values, by hand: offset 0 → 0x55; offset 1 → 0x56; offset 0xAA (170) → 0x55 + 0xAA = 0xFF (255); offset 0xAB (171) → 85 + 171 = 256 = 0x100 → low byte **0x00**; offset 0xAC → 0x01. The pattern repeats every 256 bytes, 16 times across a 4,096-byte sector. **Pause beat 1 answer: 0x00.**
- **Correction (claim too strong):** the text says that after test 3 "block reads work from test 1". Test 1 only checks that the block read returned the full length; its data is never compared with anything known (test 3 writes back whatever test 1 read, so a block read that returned wrong data would still pass). The video says *test 1: a block read returns every byte asked for* and adds one caption: *to check block-read data too, block-read the pattern after test 2.*
- Test 3 code reads correctly: erase, `FlashWrite(startAddress, memory, memLength)`, compare `dataLen` with `memLength`, `LogWithNum(…, "Flash test: block write error, len ", dataLen)`, `error++`.
- "Often 100,000" erase/write cycles stays in the source's words ("this information is in the datasheet"); not checkable by reading.
- Left out: the suggestion to read a named vendor's datasheet (names a vendor; the sizes are taken from the text instead).

**How it plays in the video:**
- **Flash in one frame.** A grid of lilac byte cells, 16 rows. A rose power switch flips off and on: the RAM grid beside it (labelled *volatile*) goes blank, the flash grid keeps its values (*nonvolatile*). Then the rule: an EEPROM cell is rewritten alone; in flash, a single byte write is allowed, but an *erase* sweeps a whole band of cells to blank at once. The band is labelled *sector = 4 KB = 4,096 bytes*. Zoom out: the band is one of a column of 256, and the column's label reads *8 Mbit = 1 MB = 256 × 4 KB*. "You can write a byte. You can only erase a sector."
- **Who may touch it.** Three badges on the flash: *bring-up test: anything goes* (green), *POST: read only* (amber, a padlock), *unit test: leave it as you found it* (blue, a dotted outline). A gold wear meter fills slowly with each erase, labelled *often ~100,000 erase/write cycles*. "That's why the full test isn't in the POST: it wears the part and can destroy data. At boot, a header with a known key, a version or a checksum proves the flash answers."
- **The three prototypes** on a teal interface card:
  ```c
  int      FlashTest(uint32_t startAddress, uint8_t *memory, uint16_t memLength);
  uint16_t FlashRead(uint32_t addr, uint8_t *data, uint16_t dataLen);
  uint16_t FlashWrite(uint32_t addr, uint8_t *data, uint16_t dataLen);
  ```
  Arrows label the returns: *errors found*, *bytes actually read*, *bytes actually written*. The `memory` buffer appears as a RAM strip exactly one sector long: *big enough to save the whole sector*.
- **Test 1, read.** Code card (blue gutter, the `Log` line teal):
  ```c
  // Test 1: Read existing data in a block to make sure it's possible
  dataLen = FlashRead(startAddress, memory, memLength);
  if (dataLen != memLength) {
      // read less than desired, note error
      Log(LogUnitTest, LogLevelError, "Flash test: truncation on block read");
      memLength = dataLen;
      error++;
  }
  ```
  The sector's bytes stream along the copper SPI lines into the RAM strip. Three small ticks light on the schematic as the read succeeds: *pins set up as SPI · SPI configured · you speak the chip's commands*. "One read proves three things. It doesn't check the data, because the chip might be empty."
- **Test 2, bytes.** The sector band blanks (erase). Code card:
  ```c
  FlashEraseSector(startAddress);
  // want to put in an incrementing value but don't want it to be
  // the address
  addValue = 0x55;
  for (i=0; i< memLength; i++) {
      value = i + addValue;
      dataLen = FlashWrite(startAddress + i, &value, 1);
      if (dataLen != 1) {
          Log(LogUnitTest, LogLevelError, "Flash test: byte write error.");
          error++;
      }
  }
  ```
  with the faint `uint8_t value;` above. Cells fill one at a time with lilac hex: `55 56 57 58 …`. A caption: *offset + 0x55, so a value can't be mistaken for its address*.
- **Pause beat 1 (4 s countdown):** the fill runs on and stops just before offset `0xAA`, which already reads `FF`. On screen: *`value` is one byte. What does the loop write at offset 0xAB?* Countdown ring top-right. Reveal: `0xAB + 0x55 = 0x100` written out in lilac, nine bit cells; the ninth bit falls off the left end of an 8-cell row, leaving `0000 0000`. The cell fills `00`, and the next ones `01 02 …`. "It wraps. The pattern repeats every 256 bytes, so when you read it back, the value you expect at offset i is i plus 0x55, low byte only." A read-back pass then sweeps the sector, comparing each cell with that formula; every cell ticks green.
- **Test 3, blocks.** Erase again; the saved RAM strip flies back into the sector in one block. Code card:
  ```c
  FlashEraseSector(startAddress);
  dataLen = FlashWrite(startAddress, memory, memLength);
  if (dataLen != memLength) {
      LogWithNum(LogUnitTest, LogLevelError,
                 "Flash test: block write error, len ", dataLen);
      error++;
  }
  ```
  A byte-by-byte read (a small badge: *known good from test 2*) compares flash with RAM; all green. The function returns `error`. A scorecard sums it up: *byte write ✓ byte read ✓ (test 2) · block write ✓ (test 3) · block read: full length ✓ (test 1)*, and the small caption from the Check notes, *to check block-read data too, block-read the pattern after test 2*.
- **The pattern to keep.** Five numbered steps stack up as a loop drawn around the sector: *read the original → write a formula → verify → write the original back → verify again.* A grey corner note: *this tests the driver, not the chip: a "sticky" bit that never changes is a manufacturing test's job.* Then two thumbnails for other peripherals: an LCD showing colour bars (*checked by eye*), a sensor fed by a fake input (*checked with a made-up signal*). "Working out which test gives you confidence in each part is harder than it sounds. It's one of the things that makes software good."

**Terms introduced:** nonvolatile / volatile memory, flash, EEPROM, sector, erase, wear (erase/write cycles), byte vs block access, sticky bit, read–write–verify–restore pattern.

---

### 6.6 Command and response *[pp. 87–91]*

**What the source covers:**
- Many embedded systems have no rich user interface and are driven through a command line; even ones with screens often keep one for debugging. Goals for the command handler (redrawn figure): a PC runs a serial terminal, linked by **serial** to the system, which must 1) buffer serial data, 2) parse the character stream into commands, 3) invoke commands, 4) perform actions, 5) output results.
- A small interpreter with a command table; separating the interface from the test code lets it grow in unforeseen directions.
- Commands: version, flash test (prints the error count), blink LED (at a given frequency), help (lists commands with one-line descriptions).
- C is "probably the scariest way" to implement it; C++ and Java have friendlier object-based ways, but the C one is often smaller and faster.
- Each command is a name, a function to call and a help string: a `typedef` for the function pointer, `struct commandStruct`, and a `const` array of them ending in an empty sentinel row. The command functions live elsewhere; commands with parameters pull them from the character stream through the parser, so each command sets its own terms. `help` walks the table and prints names and help strings.
- **Function pointers** (sidebar): when you don't know which function to run until run time (say, one of several filters), a `switch` on a variable works but runs every time. Object-oriented languages use an interface; C uses a function pointer. Take a prototype, replace the name with `(*name)`, assign it once, call through it (implicit and explicit forms are equivalent). Uses: command tables, completion callbacks, mapping buttons to context-sensitive actions. Caution: heavy use can slow a processor that predicts branches, but a `switch` interrupts prediction too, so it's rarely worth worrying about.
- **Invoking a command:** walk the table for the matching string, call its function pointer. It seems too easy, and that's the goal: complexity can't be removed (a system that does nothing isn't complex, or useful), but it can be confined to the table and the parser.

**Check:**
- `typedef void(*functionPointerType)(void);` and the struct read correctly: `char const *name; functionPointerType execute; char const *help;`.
- The table: four rows `{"ver", CmdVersion, …}`, `{"flashTest", CmdFlashTest, …}`, `{"blinkLed", CmdBlinkLed, …}`, `{"help", CmdHelp, …}`, then `{"",0,""}` with the comment "End of table indicator. MUST BE LAST!!!". Each `Cmd…` takes no arguments, which matches the `(void)` typedef: `blinkLed`'s frequency is read from the parser, not passed in. Consistent with the text.
- **Correction (sidebar code):** the `switch` does `return fir(data, dataLen);`, but `fir` is declared `void fir(uint16_t* data, uint16_t dataLen);` ("didn't return anything"). In C a `return` with an expression can't return a `void` call's value. On screen the cases read `fir(data, dataLen); break;` and `iir(data, dataLen); break;`.
- `void (*filter)(uint16_t* data, uint16_t dataLen);`, `filter = fir; // or filter = &fir;`, `filter(data, dataLen); // or (*filter)(data,dataLen);` all read correctly.
- The invoker is described in words only (no code in the source); the video animates it and shows no invoker code.
- Left out: the pointer to a later discussion of optimisation, and C++'s inheritance being banned on some compilers (one clause, not needed).

**How it plays in the video:**
- **The goal, redrawn.** Left: a laptop with a terminal. A copper cable labelled *serial* runs right to the slate board, drawn as a large box. Inside it, five numbered blue steps light in sequence as a typed line travels through them: characters `f l a s h T e s t ↵` pile into a *buffer*; the buffer splits into a word, `flashTest`, at *parse*; *invoke* lights; the flash chip blinks at *perform*; `errors: 0` flies back along the cable at *output*. "Five jobs: collect the characters, find the command, call it, do the work, send the answer."
- **Function pointers aren't so scary.** A blue `switch (algorithm)` card with two cases, `fir(data, dataLen); break;` and `iir(data, dataLen); break;`. A data stream flows through it; the switch flashes on every sample (*decided every time*). Then the prototype `void fir(uint16_t* data, uint16_t dataLen);` sits on a teal card. Its name `fir` lifts out and `(*filter)` drops in: `void (*filter)(uint16_t* data, uint16_t dataLen);`. A teal socket labelled `filter` appears; a plug labelled `fir` clicks into it (`filter = fir;`), and the stream now flows straight through `filter(data, dataLen);`. The plug swaps to `iir` once, when a button is pressed. "A function pointer is a socket for a function. Choose once; call it as often as you like." A grey footnote strip: *heavy use can slow branch prediction, but so does a switch: rarely worth worrying about.*
- **The table.** The teal `typedef` and `struct commandStruct` card types in; then the `commands[]` array card builds row by row, each row a three-part strip: a name chip, a teal socket holding a blue `Cmd…` plug, and a grey help string. The last row, `{"",0,""}`, is drawn as an empty strip with a red stop flag and its comment `MUST BE LAST!!!`.
- **Invoking.** The word `blinkLed` from the parser slides down the name chips, comparing: `ver` ✗, `flashTest` ✗, `blinkLed` ✓. Its socket glows and calls `CmdBlinkLed`, which reaches back into the character stream for `2` and the board's LED starts blinking twice a second (a gold square wave beside it). Then `help` walks the whole table, printing each name and help string to the terminal, and stops at the red flag. "The lookup is almost too easy. That's the point: the hard parts are fenced into the table and the parser."

**Terms introduced:** serial terminal, command handler, parse, command table, function pointer, `typedef` of a function pointer, end-of-table sentinel.

---

### 6.7 The command pattern *[pp. 91–94]*

**What the source covers:**
- The handler is a tactical solution; the **command pattern** is the strategy behind it. Its goal is to decouple command processing from the action taken. Use it whenever one part of a system must make requests of another without the parts in between knowing what the requests contain.
- Four pieces (redrawn figure): **Client**, the table mapping receivers onto commands (built at initialisation, as an array here, or on the fly). **Invoker**, the parser code that decides when a command runs and runs it; it knows nothing about the receiver and treats every command alike. **Command**, an item of the table, an interface for executing an operation (a C++ class, a Java interface, or a C struct with a function pointer); an instance is a **concrete command**. **Receiver**, the function that does the work, which is what the sender of the command wanted.
- The **knowledge barrier** (redrawn figure): the invoker sees only each concrete command's generic `Exec()`; behind the barrier, `Ver` calls `Print("v.1.2.3")`, `FlashTest` calls `FlashTest()`, `BlinkLED` reads its frequency parameter and calls `BlinkLED(freq)`.
- Tip: the client protects the system's secrets by making all commands look alike, which decouples them from your code and makes later growth easy (and you will need to grow it).

**Check:**
- Mapping onto the C code, by reading: client = `commands[]`; invoker = the table walk in the parser; command = one `commandStruct` with its `execute` pointer; receiver = the `Cmd…` function (and what it calls, e.g. the flash test). Consistent with both figures: the first is a pipeline *Client (array of commands) → Invoker (determine which command to run, then execute; fed by command-line input) → Command (get parameters and run receiver) → Receiver (does action)*; the second fans out from the invoker to three concrete commands, each split by a dashed vertical line into `Exec()` (left, seen by the invoker) and its specific part (right).
- **Pause beat 2 answer:** one new row `{"reset", CmdReset, "…"}` placed before the `{"",0,""}` end row, plus the new receiver function `CmdReset`. The invoker and `help` don't change; `help` lists the new command by itself because it walks the table. (Holds by reading the table and the text's description of `help`.)

**How it plays in the video:**
- **Four pieces in a row.** A rose arrow labelled *command-line input* drops from above. Left to right, each box draws in with its role colour and its C counterpart in mono underneath: *Client* (a teal oval of stacked rows, `commands[]`) → *Invoker* (blue, *finds the command, runs it*, `the parser`) → *Command* (teal, *gets parameters, runs the receiver*, `struct commandStruct`) → *Receiver* (blue, *does the work*, `CmdFlashTest`). "Four roles. The table, the code that picks from it, the uniform wrapper, and the code that actually does something."
- **The knowledge barrier.** The row reflows: the Invoker in the middle-left, fed by *Input*; three concrete command cards fan out to its right (`Ver`, `FlashTest`, `BlinkLED`), each with an identical teal `Exec()` tab on its left edge. A dashed vertical line drops through all three cards just right of the tabs, labelled *knowledge barrier*. Behind it: `Ver → Print("v.1.2.3")`, `FlashTest → FlashTest()`, `BlinkLED: read parameter "frequency" → BlinkLED(freq)`. The invoker's view is drawn as a spotlight that stops at the dashed line: it sees three identical `Exec()` tabs. "The invoker can't tell these apart, and that's the design. Every command looks the same from its side."
- **Pause beat 2 (4 s countdown):** the `commands[]` card and the invoker box, side by side. On screen: *You need a new command, `reset`. Which code has to change?* Countdown ring top-right. Reveal: a new row slides into the table just above the red-flag end row, `{"reset", CmdReset, "…"}`, and a new blue receiver box `CmdReset` appears behind the barrier. The invoker box gets a green ✓ *unchanged*; `help` is run and prints the new line on its own. "One row and one function. Nothing in front of the barrier moves."

**Terms introduced:** command pattern, client, invoker, command (concrete command), receiver, knowledge barrier, decoupling.

---

### 6.8 When code fails: degrade or stop *[pp. 94–95]*

**What the source covers:**
- Code lives long: something written at a start-up may turn up a decade later inside a very large company. And at some point it will fail, from your own bug or from the environment.
- Two ways to handle errors: **graceful degradation** (do the best it can) or **fail loudly and immediately**. Long-term sensor systems need the first; medical systems need the second. Either way, **fail safely**. The real question is which subsystems use which method; think about it during design.
- **Consistent methodology:** functions handle errors as best they can (an out-of-range variable is fixed and the error logged). Functions can return errors; callers check and handle them, maybe passing them upstream. If an error isn't important enough to check, it isn't important enough to return. A diagnostic code used only in testing is fine, if the comments say so (e.g. for `assert()` only).
- `assert()` may not exist on an embedded system but is easy to write for it: a message on the debugger console, a print to a console or log, a breakpoint instruction such as `BKPT`, or an I/O line or LED toggled on error. Printing changes timing, so keep error output separable (e.g. an LED instead).
- Tip: a **programmatic breakpoint** is a breakpoint instruction compiled into the code, usually an assembly instruction behind a macro. It stops the processor if a debugger is attached, and doesn't use up the limited hardware breakpoints.

**Check:**
- **Correction (typography):** the three `BKPT` macros are printed with curly quotes (`“BKPT”`), which a C compiler rejects. On screen use straight quotes.
- The three macros all define `BKPT()`; they are alternatives (the instruction's name depends on the processor), not three lines of one file. On screen: one macro, with the other two as faded alternatives labelled *on other processors*. Which processor takes which spelling isn't stated and can't be checked by reading; don't name processors.
  ```c
  #define BKPT() __asm__("BKPT")
  // or, on other processors:
  #define BKPT() __asm__("bkpt #0")
  #define BKPT() __asm__("break")
  ```
- "Fortune 500" is kept only as "a very large company"; no names.

**How it plays in the video:**
- **Code outlives you.** A blue code block labelled *written at a start-up* travels along a timeline; ten year marks tick by in gold; it ends up as a small brick inside a huge slate building. "Code that works well enough stays. And sooner or later, it fails."
- **Two ways to fail.** Split screen. Left, a long-term sensor box on a pole: one of its three sensor icons goes red ✗, the others carry on, and its readings keep flowing with a small *degraded* tag: *graceful degradation*. Right, a medical device: a red ✗ appears and the whole device stops with an alarm icon: *fail loudly, now*. A green band under both: *either way, fail safely*. "Which one is right depends on the product, and often on the subsystem. Decide during design, not after the first bug."
- **Handle, return, check.** A short stack of three blue function boxes. The bottom one finds an out-of-range value, clamps it (a lilac number snaps back into a range bar) and writes a log line. Then it returns an error token, red, up to its caller, which checks it and either handles it or passes it up. A rule card: *not worth checking ⇒ not worth returning*.
- **Ways to `assert()`.** One `assert(x)` line fans out to four outputs: a debugger console message, a log line, a debugger stop sign (`BKPT`), and an LED on a copper pin lighting red. The log line has a gold clock icon labelled *printing takes time*; the LED's says *almost free*. Then the `BKPT` macro card (the corrected form above). "A breakpoint compiled into your code. With a debugger attached, the processor stops right there, and it doesn't use up one of the few hardware breakpoints."

**Terms introduced:** graceful degradation, fail loudly, fail safely, `assert()`, programmatic breakpoint (`BKPT`).

---

### 6.9 One set of error codes, one flow *[pp. 95–96]*

**What the source covers:**
- Standardise error codes across the codebase: one high-level `errorCodes.h` with an enumeration. Suggested: no error (always 0), unknown error, bad parameter, bad index (pointer out of range or null), uninitialised variable or subsystem, catastrophic failure (may reset the processor, or in development mode hit a breakpoint or spin loop).
- Keep the list small and generic so the application can interpret it: not `UART_FAILED_TO_INIT_SECOND_PARAM_TOO_HIGH`; `PARAMETER_BAD` in a subsystem already tells you where to start. Hand the developer the important fact (a bug exists); debugging finds where and why.
- **Error checking flow:** returned errors help no one unless they're handled; coding only for the working case and hoping is silly. Handling each error separately is tedious. Rather than nested `if/else`, flow through the function: each call runs only if the error is still `NO_ERROR`; check once at the end, then return the error.

**Check:**
- The flow code reads correctly: `error = FunctionSay();` then `if (error == NO_ERROR) { error = FunctionHello(); }`, `if (error == NO_ERROR) { error = FunctionWorld(); }`, `if (error != NO_ERROR) { /* handle error state */ }`, `return error;`.
- **Pause beat 3 answer:** `FunctionSay` returns `NO_ERROR`; `FunctionHello` returns `PARAMETER_BAD`; the second `if` is false, so `FunctionWorld` **does not run**; the last `if` is true, so the error is handled; the function **returns `PARAMETER_BAD`**.
- The source gives the list in words and two names in code (`NO_ERROR`, `PARAMETER_BAD`). The video's `errorCodes.h` card uses those two and plain names for the rest, in the same `NOUN_BAD` style: `NO_ERROR = 0`, `ERROR_UNKNOWN`, `PARAMETER_BAD`, `INDEX_BAD`, `UNINITIALIZED`, `CATASTROPHIC`. This is a rendering of the source's list, marked as such (see Open choices).

**How it plays in the video:**
- **`errorCodes.h`.** A teal header card builds line by line:
  ```c
  typedef enum {
      NO_ERROR = 0,
      ERROR_UNKNOWN,
      PARAMETER_BAD,
      INDEX_BAD,        // pointer out of range or null
      UNINITIALIZED,    // variable or subsystem
      CATASTROPHIC      // reset; in development: breakpoint
  } ErrorCode;
  ```
  Beside it, a long red name, `UART_FAILED_TO_INIT_SECOND_PARAM_TOO_HIGH`, tries to squeeze onto the card, doesn't fit and is crossed out. `PARAMETER_BAD` gets a small arrow to a blue *UART* module box: *this tells you where to start looking*. "Few, generic codes. The code tells you a bug exists and roughly where; the debugger tells you the rest."
- **The flow.** The flow code on a blue card. A green token labelled `error` walks down the left gutter: `FunctionSay()` lights, the token stays green, `FunctionHello()` lights, green, `FunctionWorld()` lights, green; the `if (error != NO_ERROR)` block stays dark; `return error;` returns `NO_ERROR`. "The good path reads straight down. The error is carried along, almost invisible."
- **Pause beat 3 (4 s countdown):** the token resets. `FunctionSay()` lights green. `FunctionHello()` lights, and its return is shown as a red chip `PARAMETER_BAD`. On screen: *`FunctionHello` fails with `PARAMETER_BAD`. Does `FunctionWorld` run? What does the function return?* Countdown ring top-right. Reveal: the token turns red; at `if (error == NO_ERROR)` before `FunctionWorld()` the path is drawn dashed and skips the call, which stays grey with ✗ *not called*; the `!= NO_ERROR` block lights; `return error;` returns the red `PARAMETER_BAD`. "The first failure skips everything after it, and its code is the one that comes out. One check at the end, not one per call."

**Terms introduced:** `errorCodes.h`, generic error codes, `NO_ERROR`, error checking flow.

---

### 6.10 An error library, and errors that hide from you *[p. 96]*

**What the source covers:**
- **Error-handling library:** `ErrorSet(&globalErrorCode, error);` or `ErrorSet(&globalErrorCode, FunctionFoo());`. `ErrorSet` won't overwrite an earlier error with a success, so several calls can run and be checked once at the end. Four functions: `ErrorSet`, `ErrorGet`, `ErrorPrint`, `ErrorClear`. Built for debugging and testing, but leave the mechanism in after development: `ErrorPrint` might shrink from a serial log to toggling an I/O line. It's for a developer facing production units that misbehave, not for the end user.
- Standard C does the same: `fopen` returns `NULL` and puts a code in `errno`; `perror` and `strerror` give text. Like the library, if you don't clear `errno`, you may be reading an old error.
- **Debugging timing errors:** `printf` or serial logging changes the timing of the code; a timing bug can appear or vanish depending on where your prints and breakpoints are. A library can store errors in RAM instead, which is much faster. If timing is the problem, make a small buffer (4–16 bytes, depending on RAM) for one- or two-byte signals, fill it at interesting points (an `ASSERT` or `ErrorSet`), and dump it after leaving the time-critical code. If the last error matters most, use a circular buffer to keep the last few events.
- If you have a say in the board design, push for spare processor I/O pins brought out to an accessible header: **test points**. They help debug timing problems (where serial output breaks the timing), show system status in testing, and profile processor cycles. The best hardware engineers ask how many you need.

**Check:**
- The two `ErrorSet` calls read correctly; both pass the address of the global. Only the "success doesn't overwrite an earlier error" rule is stated; what a *second* failure does (keep the first or replace it) is not. The video only shows success-after-failure.
- Circular buffer arithmetic for the frame below: an 8-byte buffer with one-byte events, after events 1–11 are written, holds events 4–11 (11 − 8 = 3 overwritten); the write position is at slot 11 mod 8 = 3 (0-based), where event 12 would go, on top of event 4. Buffer sizes stay within the source's 4–16 bytes.
- The forward pointers (circular buffers and test points "covered later") are left out; the video says what a circular buffer does in one line.

**How it plays in the video:**
- **`ErrorSet`.** A teal library box with four labelled drawers: `ErrorSet`, `ErrorGet`, `ErrorPrint`, `ErrorClear`. A blue card runs three calls, `ErrorSet(&globalErrorCode, FunctionA());` and so on. Results drop toward a lilac slot `globalErrorCode`: green `NO_ERROR`, red `PARAMETER_BAD`, green `NO_ERROR`. The red one lands; the green one after it bounces off. "A success never erases an earlier failure. Check once, at the end." Then `ErrorPrint` changes costume: first a serial log scrolling to a terminal, then, labelled *shipped*, just a copper pin toggling. "Keep the mechanism in the product. Shrink what it prints." A small grey strip: `fopen` → `NULL`, and `errno` set; *`perror` / `strerror` turn it into text; clear it, or you may be reading an old error.*
- **The bug that hides.** A gold scope panel: two signals, a trigger and a response, with a timing bug visible as a response arriving too late (red mark). A `printf` line is dropped into the code; the response shifts later on the scope and the red mark vanishes. Remove the `printf`: it's back. "Your tool changed the timing, and the bug moved. Printing is slow."
- **Record, don't print.** A row of eight lilac byte cells, drawn as a ring. Rose event markers (`ErrorSet`, `ASSERT`) drop one-byte codes into it as the code runs: 1, 2, … 8, then 9 lands on the slot that held 1, 10 on 2, 11 on 3. The ring now holds events 4 to 11. Caption: *4–16 bytes of RAM; keeps the last few events; read it out after the time-critical part.* "Writing a byte to RAM barely moves the timing. Dump the buffer when you're out of the critical section."
- **Test points.** The board again: three spare copper pins brought to a small header on the edge, labelled *test points*. A scope probe clips on; a gold square wave rises when the code enters a routine and falls when it leaves, its width labelled *time spent*. "A spare pin and a scope beat a print statement for timing bugs. If you have any say in the board, ask for some."

**Terms introduced:** error-handling library (`ErrorSet`, `ErrorGet`, `ErrorPrint`, `ErrorClear`), `errno`, timing bug that moves with the debugger, RAM event buffer, circular buffer, test point.

---

### 6.11 Outro *[p. 97]*

**What the source covers:**
- The closing question: tell me about a project that was successful, then one that was not. What happened? How did you work through it? Its point isn't the successes or failures themselves; it's whether you understood the requirements, planned for risk (Murphy's Law, time in the schedule), and can say why a project went wrong (poor communication, unclear goals or requirements, no management support) without just blaming others. There's no right answer, but having no failed project to talk about suggests you weren't watching the whole project.

**Check:**
- The question is used without its source or any name, framed plainly (standalone rule).

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, building over the board with its terminal:
  1. *Three kinds of tests:* POST at every boot (quick, non-destructive), unit tests before release (left in, behind a hidden door), bring-up tests (fine to throw away).
  2. *For memory:* read the original, write a formula, verify, write the original back, verify again.
  3. *Tests on command:* a table of name, function pointer and help string; the invoker never knows what a command does.
  4. *Errors:* decide degrade or stop per subsystem; few generic codes; check once at the end of a flow; record timing clues in RAM or on a test point, not with `printf`.
- The closing question, on a plain card (no countdown): *"Tell me about a project that went well. Then one that didn't: what happened, and how did you work through it?"* Voice: "Here's a question worth being able to answer. It isn't really about the failure. It's whether you can say why it failed: requirements, risk, communication, and not just who to blame. Every project has something that went wrong; noticing it is part of the job."
- End card: *Purpose-Built · video 6 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 6.1 Cold open — 2
- 6.2 Refresher: the board, the bus and the log — 1
- 6.3 Three kinds of tests — 2
- 6.4 What to test, and with what — 2
- 6.5 A flash test, step by step — 7 (pause beat 1)
- 6.6 Command and response — 5
- 6.7 The command pattern — 3 (pause beat 2)
- 6.8 When code fails: degrade or stop — 3
- 6.9 One set of error codes, one flow — 3 (pause beat 3)
- 6.10 An error library, and errors that hide from you — 3
- 6.11 Outro — 1
- **Total: 32 frames, ≈ 20 min**

**Corrections to the source:**
- `FlashTest`'s prototype names its first parameter `address`, but the body uses `startAddress`; show `startAddress` in both.
- Test 1 is a block read, but its log message says "truncation on byte read"; show "block read".
- Test 2's expected read-back value is "address + addValue" in the text; the loop writes offset `i` + 0x55 into a `uint8_t`, so the expected value is (i + 0x55), low byte only (offset 0xAB reads 0x00).
- "Block reads work from test 1" is too strong: test 1 checks only the length of a block read, never its data; the video says so and notes how to check the data.
- The function-pointer sidebar's `switch` does `return fir(data, dataLen);` with `fir` declared `void`; show `fir(data, dataLen); break;`.
- The `BKPT` macros are printed with curly quotes; show straight quotes, and show them as per-processor alternatives, not three definitions together.

**Open choices:**
- Title alternatives: "Read, Write, Verify"; "Fail Safely".
- The `errorCodes.h` enum on screen is our rendering of the source's list in words; only `NO_ERROR` and `PARAMETER_BAD` are the source's names. Keep it as code, or show the list as plain labelled rows instead?
- The cold open's reply `errors: 0` and the `> help` listing are the video's own output format (the source gives no sample output). OK, or keep the terminal reply wordless (just a green ✓)?
- An optional aside for pause beat 1: offset 0xAA writes 0xFF. Many flash chips read 0xFF when erased, which would make that one cell unable to catch a failed write. The source doesn't say what erased flash reads, so it's left out; add it only if a later video establishes the erased value.
- The source's interview question is used as an untimed outro card. It could be a fourth pause beat instead, but it has no single answer to reveal.

---

## Part 7. Registers, a blinking LED, and hiding the pin *[pp. 98–114]*

**Video:** "Flip One Bit" — video 7 of 11 · ≈ 20 min · ≈ 32 frames · pause beats: 3 (§7.3 `0xAA ^ 0xF5`; §7.4 a register at `0xAA` after a set, a clear and a toggle; §7.8 the LED moves from `IO1_2` to `IO1_3`: what changes in the code?)

Every hex, binary and mask value below was redone by hand. No code was compiled or run. The source's three example processors are an 8-bit ATtiny, a 16-bit MSP430 and a 32-bit STM32F103. They are named on screen only by part family, as labels on the register lines.

---

### 7.1 Cold open *[pp. 98, 105–106]*

**What the source covers:**
- The setup: inputs, outputs and timers underlie almost everything an embedded system does, and registers are how software reaches them. A product story runs through it, with goals that keep changing: "Marketing has come to you with an idea for a product… all they need is for a light to blink."

**Check:**
- Nothing to compute. The one line on screen, `P1OUT |= BIT2;`, is the source's MSP430 "LED on" line (§7.6).

**How it plays in the video:**
- **Frame 1, hook:** a flat icon of a marketing person with a speech bubble full of sparkles, buzzwords and a rocket. The sparkles fall away and leave one small LED icon. Caption: *all they need is for a light to blink.* The slate board appears with its copper pins, and an LED hangs off one of them. A code card types one lilac-gutter line, `P1OUT |= BIT2;`, and the LED lights. "One line of C. Behind it: which pin, which register, which bit, and what happens when the board changes." Title card: **Flip One Bit** · Purpose-Built · video 7 of 11.
- **Frame 2, refresher** (one frame, four chips):
  - *Register:* a memory address whose bits configure or control the hardware. The chip's manual lists them all.
  - *Memory-mapped:* writing to that address is how you write to the register.
  - *HAL (hardware abstraction layer):* code, often from the chip vendor, that hides the chip's addresses behind names.
  - *Adapter:* a layer that translates one interface into another.

  "That's all this video assumes."

**Terms introduced:** register (refresher), memory-mapped, HAL (refresher), adapter (refresher).

---

### 7.2 Registers in binary and hex *[pp. 98–101]*

**What the source covers:**
- Registers are an API to the hardware. They are described in the chip's user manual and are memory-mapped. Often each bit means something on its own, so you need to read values in binary.
- Hex is handy because each hex digit is one **nibble** (four bits). The pun is in the source: a nibble is half a byte.
- The 0–F table with a "remember this number" note on each row: `1 = 1 << 0`; `2 = 1 << 1` (a shift left multiplies by 2^shift); `3` is one plus two; `4 = 1 << 2`; `5` has every other bit set; `6 = (1 << 2) | (1 << 1) = 3 << 1`; `8 = 1 << 3`; `9 = 8 + 1`; `A` has every other bit set; bit 0 flips every row (even/odd), bit 1 every two rows, bit 2 every four; `C` is 8 and 4; `F` is all bits set.
- Four bits give 16 values, but not the number 16. Things are zero-based, including addresses.
- A byte is two nibbles: `0x80 = 0x8 << 4`. A 16-bit word is two bytes: `0x1234 = (0x12 << 8) + 0x34`. A 32-bit word is 8 hex digits, and up to 10 in decimal. The real reason for hex is to make binary easier.
- Tip: memory "marker" values such as `0xDEADBEEF` and `0xDEADC0DE`. `0xAA` and `0x55` have alternating bits, which makes them easy to see on an oscilloscope and good for tests.

**Check:**
- Table rows 0–F: binary, hex and decimal all agree. Every remark holds: `3 << 1 = 6`, `(1 << 2) + (1 << 1) = 6`; `C = 1100 = 8 + 4 = 12`; bit 1 runs 0,0,1,1 down the rows and bit 2 runs 0,0,0,0,1,1,1,1.
- `0x8 << 4 = 0x80 = 128`. `0x12 << 8 = 0x1200`, and `0x1200 + 0x34 = 0x1234` (= 4660).
- 32 bits: `0xFFFFFFFF` = 4,294,967,295, which is 10 decimal digits ✓.
- `0xAA = 1010 1010`, `0x55 = 0101 0101`: alternating bits, each the other's complement ✓.
- The source says "the 3rd bit" for `1 << 3` = `0x08` (and "the second pin (2)" for `IO1_2`, §7.5). Counting from bit 0, `1 << 3` is **bit 3**, the fourth bit. **Correction:** the video always says "bit n", counts from 0 (as the lilac rows do), and never says "3rd bit".

**How it plays in the video:**
- **Registers are an API:** a slate chip with a column of lilac register rows down one side, each with an address tag. One row lifts out and its eight cells label themselves: *bit 7 … bit 0*. "Each bit is a switch somebody wired to something. To read them you need binary, and to write them quickly you need hex."
- **The nibble table, built:** a 4-cell lilac row counts from `0000` to `1111`. Beside it a hex digit and a decimal number tick up together, 0…F and 0…15. Three rows get a gold stripe as they pass: bit 0 flickering every step, bit 1 every two steps, bit 2 every four. "Learn the pattern and you can rebuild the table." Short callouts stay on screen for `1 << n` (a single 1 walking left), `5` and `A` (every other bit), and `F` (all set). At the end a ghost 17th row tries to appear as `10000` and drops off the four-cell row: *16 values, but no 16.*
- **Bytes and words:** two nibble rows slide together into a byte, the left one carrying the label `0x8 << 4` and landing as `0x80`. Two bytes slide together into `0x1234 = (0x12 << 8) + 0x34`. A 32-bit row shows `0xDEADBEEF` in 8 hex digits above its 10-digit decimal, `3735928559`. Caption: *hex is binary, four bits at a time.*
- **Test patterns:** gold square waves on the scope panel for `0xAA` and `0x55`, one bit per step: `10101010` and `01010101`, mirror images. "Easy to spot on a scope, and lots of change: good test values." (A small gold strip: *bit 7 first*.)

**Terms introduced:** binary, hex, nibble, `1 << n`, zero-based, `0xAA` / `0x55` test patterns, marker values (`0xDEADBEEF`).

---

### 7.3 Bitwise operations *[pp. 101–105]*

**What the source covers:**
- Logical `&&`, `||` and `!` treat zero as false and anything else as true. Bitwise operators work bit by bit.
- The table, with its examples:
  - **AND** `&`: `0x01 & 0x02 = 0x00`, `0x01 & 0x03 = 0x01`, `0xF0 & 0xAA = 0xA0`.
  - **OR** `|`: `0x01 | 0x02 = 0x03`, `0x01 | 0x03 = 0x03`, `0xFF | 0x00 = 0xFF`.
  - **XOR** `^`: `0x01 ^ 0x02 = 0x03`, `0x01 ^ 0x03 = 0x02`, `0xAA ^ 0xF5 = 0x5F`.
  - **NOT** `~`: `~0x01 = 0xFE`, `~0x00 = 0xFF`, `~0x55 = 0xAA`.
- XOR aside. It has no logical counterpart, so it is hard to remember. The nemesis and the movie: if neither of you goes, the movie doesn't play (no audience). If one goes, it plays. If both go, it doesn't (the theatre remembers last time). The aside also has a Venn diagram (true in each circle, false in the overlap) and a truth table.

**Check:**
- AND: `0xF0 & 0xAA` = `1111 0000 & 1010 1010` = `1010 0000` = `0xA0` ✓. `0x01 & 0x02 = 0x00` ✓, `0x01 & 0x03 = 0x01` ✓.
- OR: `0x03`, `0x03`, `0xFF` ✓.
- XOR: `0x01 ^ 0x02 = 0x03` ✓, `0x01 ^ 0x03 = 0x02` ✓. `0xAA ^ 0xF5` = `1010 1010 ^ 1111 0101` = `0101 1111` = `0x5F` ✓. **Pause beat 1 answer: `0x5F`.**
- NOT, as 8-bit values: `~0x01 = 0xFE`, `~0x00 = 0xFF`, `~0x55 = 0xAA` ✓. In C, `~` acts on an `int`, so `~0x01` is really `0xFFFFFFFE` on a 32-bit int. The table shows the low byte. On screen, label the NOT row *(8 bits)*.
- Truth table for XOR: 00→0, 01→1, 10→1, 11→0 ✓.
- C has no logical XOR operator, which is what "no logical analog" means. The voice says that instead.
- Leave out: "applications in computer graphics and finding overflows". The source names them without explaining them, and they need more than a line.

**How it plays in the video:**
- **Logical vs bitwise**, one frame: left, `if (a && b)` with each operand collapsing to a single *true/false* chip. Right, `0xF0 & 0xAA` as two lilac 8-bit rows stacked, and a column-by-column sweep fills the result row: `1010 0000` = `0xA0`. "Logical operators ask 'zero or not?'. Bitwise operators answer eight questions at once, one per column."
- **The four operators as a legend**, used for the rest of the video. Each is a pair of stacked rows and a result row, with its rule in a word: AND *both*, OR *either*, XOR *exactly one*, NOT *flip*. The source's simple examples (`0x01 & 0x03 = 0x01`, `0x01 | 0x02 = 0x03`, `0x01 ^ 0x03 = 0x02`, `~0x55 = 0xAA`) play quickly, one sweep each.
- **XOR, the movie:** two flat icons (you, and a nemesis with a moustache) and a cinema. Four quick panels: nobody goes (screen dark), you go (lit), the nemesis goes (lit), both go (dark, and an usher icon with crossed arms). The panels fold into the 2×2 truth table and then into the Venn diagram, redrawn as two teal-outlined circles A and B: each crescent fills gold (*= 1*), the lens where they overlap stays dark (*= 0*), and so does everything outside them (*= 0*).
- **Pause beat 1 (4 s countdown):** two lilac rows, `0xAA` = `1010 1010` and `0xF5` = `1111 0101`, with `^` between them. On screen: *`0xAA ^ 0xF5` = ? (in hex)*. Countdown ring top-right. Reveal: the column sweep marks *exactly one* columns gold, giving `0101 1111`, then the nibbles snap to `5` and `F`: **`0x5F`**. "Where `0xF5` has a 1, the bit flipped. Where it has a 0, the bit came through untouched. Hold on to that: it's how you toggle a bit."

**Terms introduced:** bitwise AND, OR, XOR, NOT; truth table.

---

### 7.4 Test, set, clear and toggle *[pp. 105–106]*

**What the source covers:**
- **Test:** `test = register & bit;`, for example `register & (1 << 3)` or `register & 0x08`. The result is 0 or `0x08`, not true or false, but conditionals only check zero versus nonzero, so it works in an `if`.
- **Set:** `register = register | bit;` / `register |= 0x08;`.
- **Clear:** invert the bit with `~`, then AND, so the other bits are left alone: `register = register & ~bit;` / `register &= ~0x08;`.
- **Toggle:** the long way is to test, then clear or set:
  ```c
  test = register & bit;
  if (test) {                    // bit is set, need to clear it
      register = register & ~bit;
  } else {                       // bit is not set, need to set it
      register = register | bit;
  }
  ```
  The short way is XOR: `register = register ^ bit;` / `register ^ (1 << 3)`. Where the register has a 1, XOR sees two ones and outputs 0. Where it has a 0, it outputs 1. Every other bit of the mask is 0, so the other bits don't change.
- (The XOR aside's question belongs here: with the toggle bit as input A = 1, if the register, input B, already has the bit set, what is the output? 0.)

**Check:**
- `1 << 3 = 0x08` = `0000 1000` ✓. `~0x08` = `1111 0111` (`0xF7` in 8 bits) ✓.
- The toggle code's comments sit on the `if` and `else` lines in the rendered page (the text extraction moved them). Show them as above.
- **Pause beat 2**, worked by hand from `0xAA` = `1010 1010`:
  - `register |= 0x04;` sets bit 2 (was 0): `1010 1110` = `0xAE`.
  - `register &= ~0x08;` clears bit 3 (was 1): `1010 0110` = `0xA6`.
  - `register ^= 0x01;` toggles bit 0 (was 0): `1010 0111` = **`0xA7`**.

  Bits 7, 6, 5, 4 and 1 never change.
- "Test" with a mask of 0x08 gives `0x08`, not `1`. Comparing `test == 1` would be a bug. The source implies this ("It isn't true and false"); the voice says it outright, since it follows directly.

**How it plays in the video:**
- **Four verbs, one register.** A lilac 8-bit row holds `0xAA` and stays on screen for the whole sub-section. Under it a code card (lilac gutter) gets one line per verb, and each line animates on the row:
  - **Test:** `test = register & 0x08;`. A mask row `0000 1000` slides under the register, and only bit 3 survives the AND. Result chip: `0x08`. A small aside: `0x08`, *not 1: nonzero means set*.
  - **Set:** `register |= 0x04;`. Bit 2 fills, and a green ✓ sits on the other seven: *unchanged*.
  - **Clear:** `register &= ~0x08;`. The mask `0000 1000` appears, flips under a `~` to `1111 0111`, then ANDs: bit 3 empties, nothing else moves. "Clearing is the one people get wrong. Flip the mask first, then AND."
  - **Toggle:** first the five-line if/else, which shrinks to a corner. Then `register ^= 0x08;`, with bit 3 blinking off, on, off on repeated presses. "Five lines become one. XOR flips exactly the bits in the mask."
- **Pause beat 2 (4 s countdown):** the row reset to `0xAA` = `1010 1010`, with three lines below it:
  ```c
  register |= 0x04;
  register &= ~0x08;
  register ^= 0x01;
  ```
  On screen: *The register starts at `0xAA`. What does it hold after these three lines?* Reveal: the lines run one at a time. A single cell changes each time (bit 2 fills, bit 3 empties, bit 0 fills), and a hex chip tracks it, `0xAE` → `0xA6` → **`0xA7`**. The five untouched cells pulse green. "Three operations, three bits, and everything else left alone. That's the whole job."

**Terms introduced:** mask, test, set, clear, toggle, `|=`, `&= ~`, `^=`.

---

### 7.5 Making the pin an output *[pp. 105–108]*

**What the source covers:**
- Most processors have pins that software can read (input) or drive (output). They are called I/O pins, GPIO, DIO, or occasionally GIO. Driving an LED takes two steps: set the pin to be an output, then drive it high for on and low for off. The LED could instead be wired to light when the pin is low (inverted logic); this example avoids that.
- The schematic: you need the pin's **name** (inside the box), not its **number** (outside the box). The LED hangs off processor pin 10, named `SCLK/IO1_2`. That name is shared between the SPI port and the I/O subsystem: port (bank) 1, pin 2. The manual says which function is the default and how to switch; assume I/O by default. Look in the manual for "I/O Configuration", "Digital I/O" or "I/O Ports", or search for the word **direction**.
- Usually you set the direction bit to make a pin an output. You *could* hardcode the address, `*((int*)0x0070C1) |= (1 << 2);`, "However, please don't do that." Use the vendor's header or HAL, or write one, so that registers read like global variables:
  - STM32F103: `GPIOA->CRL |= 1 << 2; // set IOA_2 to be an output`
  - MSP430: `P1DIR |= BIT2; // set IO1_2 to be an output`
  - ATtiny: `DDRB |= 0x4; // set IOB_2 to be an output`
- Each of these is **read-modify-write**. It must be **atomic**: if something else runs between the read and the write, the register may have changed, and you write back a stale value.

**Check:**
- The schematic: a 12-pin package. Left side: 1 `VCC` (to 3V3), 2 `IO1_0/MOSI`, 3 `RESET` (overbar), 4 `IO1_1/MISO`, 5 `IO2_0/ADC0`, 6 `GND`. Right side, top to bottom: 12 `ADC3/IO2_3`, 11 `IO1_3`, 10 `SCLK/IO1_2`, 9 `ADC2/IO2_2`, 8 `AREF`, 7 `ADC1/IO2_1`. From pin 10 the trace runs to the LED's anode, then from the cathode through a 1 kΩ resistor to ground. So the pin drives high to light it, which is not inverted ✓. `IO1_3` (pin 11) is where the LED moves to in §7.8.
- **Correction:** the source calls `IO1_2` "the second pin (2) of the first bank" and says each line sets "the second bit". Port 1 also has `IO1_0`, so pin numbering starts at 0: `IO1_2` is pin 2, and its bit is **bit 2** = `1 << 2` = `0x04`. MSP430 `BIT2` and ATtiny `0x4` both match ✓. The video says "pin 2, bit 2".
- **Correction (STM32 direction line):** in the STM32F103's GPIO registers, `CRL` holds four configuration bits per pin, pins 0–7 (2 mode bits and 2 config bits each). Pin 2's field is bits 8–11. This comes from that chip's reference manual, not from the source. `GPIOA->CRL |= 1 << 2` touches a configuration bit of **pin 0**, and that bit is already 1 after reset, so the line does not make pin 2 an output. It is not a one-bit direction register like `P1DIR` or `DDRB`. On screen, the direction frame shows the MSP430 and ATtiny lines. The STM32 slot shows a note instead of code: *this chip packs 4 configuration bits per pin: a field, not one bit* (see Open choices).
- The hardcoded line is the source's anti-example and appears only under a red ✗. It is also odd-addressed (`0x0070C1`, misaligned for an `int` on most chips) and not `volatile`. Neither point is needed on screen; the ✗ covers it.
- Read-modify-write: the danger the source describes is an interruption between read and write. Keep it in those terms. Interrupts themselves get no more than a name here.

**How it plays in the video:**
- **GPIO, two steps:** the slate board with one copper pin and the LED icon. Two numbered chips: *1. make the pin an output* · *2. drive it high (on) / low (off)*. Name tags around the pin for a beat: *GPIO · DIO · I/O pin · GIO* (*same thing*).
- **Reading the schematic** (the figure, redrawn): a slate rectangle with six copper pin stubs on each side, the numbers outside the box, the names inside. A trace grows from pin 10 down to an LED symbol (anode at the top, two little light arrows), then to a 1 kΩ zigzag and a ground symbol. The camera pushes in on pin 10. The outside label `10` gets a grey ✗ *(where it is on the package)* and the inside label `SCLK/IO1_2` gets a lilac ✓ *(what the software calls it)*. The name then splits into `SCLK` (dimmed: *SPI, another peripheral sharing this pin*) and `IO1_2`, which breaks into a chip `port 1` and a chip `pin 2` → `bit 2`. Faint labels `IO1_0`, `IO1_1` beside it: *counting starts at 0.* "Pin 2, so bit 2, which is `0x04`."
- **Finding the register:** a manual icon flips open to a highlighted word, **direction**. Then the hardcoded line types itself, `*((int*)0x0070C1) |= (1 << 2);`, and gets a red ✗ stamp: *please don't*. It is replaced by named registers on the code card, each labelled with its chip:
  - `P1DIR |= BIT2;` *MSP430, 16-bit*
  - `DDRB |= 0x4;` *ATtiny, 8-bit*

  Both animate on a lilac row as bit 2 filling. A third slot for the 32-bit STM32F103 holds a wider 4-bit-per-pin row with the caption *here, each pin has a 4-bit configuration field, not one bit.* "Different names, different widths, the same idea: one register says which way the pin points."
- **Read-modify-write:** the `|=` line unpacks into three steps on a timeline (gold ticks): *read* `0x00` → *modify* `| 0x04` → *write* `0x04`. A rose bolt drops in between read and write, and something else changes bit 5. Our write lands and wipes it out: a red ✗ on bit 5. Caption: *atomic: nothing may happen between the read and the write.*

**Terms introduced:** GPIO (I/O pin), direction register, pin name vs pin number, shared pin (alternate function), read-modify-write, atomic, inverted logic (named).

---

### 7.6 On, off, blink *[pp. 109–110]*

**What the source covers:**
- Turning the LED on is the same pattern on a different register:
  - STM32F103: `GPIOA->ODR |= (1 << 2); // IOA_2 high`
  - MSP430: `P1OUT |= BIT2; // IO1_2 high`
  - ATtiny: `PORTB |= 0x4; // IOB_2 high`
- The vendor's header shows how a raw address becomes a name. On the STM32, the port's registers are a struct (`CRL`, `CRH`, `IDR`, `ODR`, `BSRR`, `BRR`, `LCKR`, each `__IO uint32_t`). The source prefers the struct because it groups related registers and lets you treat ports interchangeably. The base addresses are built from defines:
  ```c
  #define PERIPH_BASE      0x40000000UL
  #define APB2PERIPH_BASE  (PERIPH_BASE + 0x00010000UL)
  #define GPIOA_BASE       (APB2PERIPH_BASE + 0x00000800UL)
  #define GPIOA            ((GPIO_TypeDef *)GPIOA_BASE)
  ```
- Off is a clear: `GPIOA->ODR &= ~(1 << 2);`, `P1OUT &= ~(BIT2);`, `PORTB &= ~0x4;`.
- Blink, in pseudocode: set the direction once, then loop forever: LED on, wait, LED off, wait the same. The delay will need at least tens of thousands of processor cycles, or the blink is too fast to see.

**Check:**
- `0x40000000 + 0x00010000 = 0x40010000`; `+ 0x800 = 0x40010800` = `GPIOA_BASE` ✓.
- Struct offsets, seven 32-bit fields: `CRL +0x00`, `CRH +0x04`, `IDR +0x08`, `ODR +0x0C`, `BSRR +0x10`, `BRR +0x14`, `LCKR +0x18`. So `GPIOA->ODR` is address `0x4001080C`. This is computed from the struct as printed, not taken from a manual.
- **Correction:** the source's STM32 "off" line has the comment `// IO1_2 low`, but on that chip the pin is `IOA_2` (the "on" line says `IOA_2`). Show `// IOA_2 low`.
- `PORTB |= 0x4` and `P1OUT |= BIT2` both use bit 2 ✓. `~0x4` in 8 bits is `1111 1011` = `0xFB` ✓.
- Delay arithmetic (our numbers, to make "tens of thousands" concrete): cycles = clock rate × time. At 1 MHz, 50,000 cycles = 50 ms, a fast flicker you can just see. A calm half-second on, half-second off takes 500,000 cycles at 1 MHz, or 4,000,000 at 8 MHz. The source's figure is a minimum, not a target. Keep the clock rates generic and attribute none to any named chip.
- Leave out: the struct's other registers (`BSRR`, `BRR`, `LCKR`), beyond showing them in the struct. The source only says the manual explains them.

**How it plays in the video:**
- **On:** three code lines with chip labels, each lighting the LED on the board icon. The STM32 line then expands: `GPIOA` unfolds into a stack of three defines, and their values add up on a lilac ledger: `0x40000000` + `0x00010000` + `0x800` = `0x40010800`. Below it, the struct drawn as a memory strip of seven 4-byte slots (`CRL`, `CRH`, `IDR`, `ODR`, …) with offsets `+0x00`, `+0x04`, `+0x08`, `+0x0C`. The arrow `->ODR` lands on `0x4001080C`. "The name is just an address with a struct laid over it, and the header does the arithmetic so you don't." The hardcoded-address line from §7.5 flickers in for a second with its ✗: *same thing, minus the names.*
- **Off:** the three `&= ~` lines, each emptying bit 2. The STM32 comment shows the fixed `IOA_2`.
- **Blink:** the pseudocode as a blue loop diagram (*direction once* → *on* → *wait* → *off* → *wait* → back). Beside it, the scope panel draws the LED pin as a gold square wave, high for the first wait and low for the second. A slider labelled *delay* drags left and the square wave compresses into a blur; an eye icon goes from open to *?*. Small gold sum: *1 MHz × 0.5 s = 500,000 cycles.* "Too short a delay and the LED just looks dim. You need a lot of cycles of doing nothing."

**Terms introduced:** output data register (`ODR`, `P1OUT`, `PORTB`), base address, register struct, delay loop.

---

### 7.7 When the LED won't light *[pp. 110–111]*

**What the source covers:**
- With a debugger (JTAG) it's straightforward. Without one, work by elimination:
  1. **Check your math:** typos in hex and shifts are among the hardest bugs to see. Check that it's the right pin on the schematic. Check that the board has power ("you'd be surprised").
  2. **Shared pin:** is an alternate function set in a configuration register?
  3. **Pin configuration:** does the pin need extra setup (for example a power control), or does it have a feature on by default (don't make it an interrupt by accident)? Low-power parts may keep subsystems off by default. Clocks may need configuring for the I/O to work, or for the delay to be slow enough to see. Compare with the vendor's examples.
  4. **Is your code running?** Bump a version number on a debug serial port. Check the build targets the right processor. Strip the code down, drop noncritical peripheral setup, and turn off interrupts, asserts and the watchdog.
  5. **Inverted logic:** many pins can **sink** more current than they **source**, so the LED is often wired with the pin on its cathode. Then writing 0 turns it on. Check the schematic.
  6. **Hardware:** is the LED on the pin you think? Try several boards (assembly defects). LEDs go in backwards easily. The pin may not supply enough current (check the datasheet). Look for broken parts, or pins shorted together. Ask for help, or get out the multimeter or scope.

**Check:**
- Inverted logic, drawn from the source's description: 3V3 → resistor → LED anode, LED cathode → pin. Pin low → current flows → on. Pin high → no voltage across it → off. This is consistent with "sink more than source" ✓.
- No values to compute. "Watchdog" is mentioned only by name; its own explanation belongs elsewhere.
- Leave out: the first-person "in my experience". The voice says "typos are among the hardest bugs to catch".

**How it plays in the video:**
- **A checklist that walks down the board.** A dark LED on the slate board. Six chips light one by one, each zooming the camera to the part it's about:
  1. the code card (a typo `1 << 3` where `1 << 2` was meant, a single lilac cell lit one place too far left), plus a power plug icon;
  2. the pin's name splitting into `SCLK` and `IO1_2`, with a toggle switched to *I/O*;
  3. a manual page and a small clock icon feeding the I/O block;
  4. a code card shrinking to three lines, with *interrupts off · asserts off · watchdog off*;
  5. inverted logic, below;
  6. the hardware: an LED flipped round, two pins bridged by a blob of solder, and a multimeter icon.

  "Start with the cheapest question. Is it the math? Is it the pin? Is it even your code?"
- **Inverted logic, redrawn:** two little circuits side by side. Left: pin → LED → ground, labelled *pin sources current: write 1 for on*. Right: 3V3 → LED → pin, labelled *pin sinks current: write 0 for on*. A copper current dot runs around whichever loop is lit. The code card shows the same line, `P1OUT |= BIT2;`, under both. Left LED: green ✓. Right LED: dark, with *it's off: you turned it on by turning it off.* "Check the schematic before you check your sanity."

**Terms introduced:** source and sink current, inverted logic, process of elimination (JTAG and watchdog named only).

---

### 7.8 The pin moves: a board-specific header *[pp. 111–112]*

**What the source covers:**
- The story continues: marketing liked the prototype. On the way from prototype board to PCB, the LED moved to `IO1_3`, and both boards must keep working. Trivial here, but in a larger system the pins get scrambled to make room for new features.
- A **board-specific header** keeps the pin in one place:
  ```c
  #define LED_SET_DIRECTION (P1DIR)
  #define LED_REGISTER      (P1OUT)
  #define LED_BIT           (1 << 3)
  ```
  so the code is the same for any board:
  ```c
  LED_SET_DIRECTION |= LED_BIT;  // set the I/O to be output
  LED_REGISTER |= LED_BIT;       // turn the LED on
  LED_REGISTER &= ~LED_BIT;      // turn the LED off
  ```
- That gets unwieldy with many pins, so the source gives just port and pin and lets code work out the rest: `#define LED_PORT 1` / `#define LED_PIN 3` (`ioMapping_v2.h`).
- Three headers: `ioMapping_v1.h` (old board), `ioMapping_v2.h` (new board), and a generic `ioMapping.h` that `main` always includes, which picks one:
  ```c
  // ioMapping.h
  #if COMPILING_FOR_V1
  #include "ioMapping_v1.h"
  #elif COMPILING_FOR_V2
  #include "ioMapping_v2.h"
  #else
  #error "No I/O map selected for the board. What is your target?"
  #endif /* COMPILING_FOR_*/
  ```
- This keeps board-specific facts out of the functionality: looser coupling. Tip: hardware and software teams often keep the I/O map in a spreadsheet, and a script can generate the header from a CSV export so it matches the schematic.

**Check:**
- `LED_BIT (1 << 3)` = `0x08` = `IO1_3` ✓, the new board. The old board's value, `(1 << 2)` = `0x04`, follows from §7.5. **Pause beat 3 answer: `LED_BIT` becomes `(1 << 3)` = `0x08`; the three lines of application code don't change.**
- **Clarification:** the source shows only the v2 port/pin header. For the `#if` switch to work, `ioMapping_v1.h` must define the **same names**, which gives `LED_PORT 1` and `LED_PIN 2`. Show both files side by side with the same names.
- **Clarification:** the source says you switch versions "in the main file by including the correct header file". In the code shown, `main` always includes `ioMapping.h`, and the choice is made by whichever of `COMPILING_FOR_V1` / `COMPILING_FOR_V2` the build defines. The voice says "the build defines which board"; a small strip shows `-DCOMPILING_FOR_V2=1` as one way to do it.
- The `#error` line reads correctly. If neither macro is defined, the build stops with that message.

**How it plays in the video:**
- **The move:** the redrawn schematic from §7.5. A PCB outline slides under it, and the LED's copper trace lifts off pin 10 (`SCLK/IO1_2`) and lands on pin 11 (`IO1_3`). Caption: *prototype → PCB: the LED moved. Both boards must still work.*
- **Pause beat 3 (4 s countdown):** two cards. Top, teal, a header: `#define LED_BIT (1 << 2)` *(old board)*. Below, blue, the three application lines that use `LED_SET_DIRECTION`, `LED_REGISTER` and `LED_BIT`. On screen: *The LED is now on `IO1_3`. What is the new `LED_BIT`, in hex, and how many of the blue lines change?* Reveal: in the header, `2` flips to `3`, and a lilac row moves its single filled cell from bit 2 to bit 3: `0x04` → **`0x08`**. The three blue lines get green ✓s: **none change.** "One number, in one file. That's the point of the header."
- **Two boards, one build switch:** three file cards. `ioMapping_v1.h` (`LED_PORT 1`, `LED_PIN 2`) and `ioMapping_v2.h` (`LED_PORT 1`, `LED_PIN 3`) sit side by side, same names, different numbers. Above them, `ioMapping.h` with its `#if` chain. A lever labelled `COMPILING_FOR_V2` drops in from a build-settings strip, and a teal arrow routes through the `#elif` to the v2 card. Flip the lever off and the arrow runs into the `#error` line, which flashes red: *"No I/O map selected for the board. What is your target?"* `main.c`, in blue, includes only `ioMapping.h` and never moves. "Main never knows which board it's on."
- **The spreadsheet tip,** a short strip: a spreadsheet grid of pin names → CSV → a script gear → `ioMapping_v2.h`. Caption: *one table both teams agree on, generated into code.*

**Terms introduced:** board-specific header (I/O map), `#if`/`#elif`/`#error` build selection, loose coupling.

---

### 7.9 An I/O module and its main loop *[pp. 112–114]*

**What the source covers:**
- Instead of writing registers directly, handle ports generically with an I/O module: initialize a pin as output (and as I/O rather than peripheral if needed), set it high, set it low.
- Let each subsystem initialize its own I/O, even though it costs a little space. Then a module carries everything it needs when it's removed or reused. The exception is the I/O mapping header, which keeps all pins together so the hardware interface is easy to communicate.
- Two interface shapes:
  - `IOWrite(port, pin, high/low)`: one function, so less code space, but more parameters (more stack, which is RAM), and the caller keeps a state variable (more RAM).
  - `IOSet(port, pin)` / `IOClear(port, pin)`, wrapped in `IOToggle`: more functions (more code space), but fewer parameters and possibly no state variable (less RAM). Toggle costs no more cycles than set or clear.
- Too early to optimize while prototyping, but never too early to design so you *can* optimize later.
- The main loop:
  ```c
  void main(void){
      IOSetDir(LED_PORT, LED_PIN, OUTPUT);
      while (1) { // spin forever
          IOToggle(LED_PORT, LED_PIN);
          DelayMs(DELAY_TIME);
      }
  }
  ```
  `main` no longer depends on the processor. In the architecture comparison: (a) is `Main` over `Processor HAL`; (b) is `Main` beside an `I/O mapping` header (branching to `V1`/`V2`), over an `I/O pin handler` beside `Processor HAL`.

**Check:**
- The code reads consistently. `LED_PORT` and `LED_PIN` come from the §7.8 header; `IOSetDir`, `IOToggle` and `DelayMs` are named but their bodies aren't shown (as in the source). `void main(void)` is common on bare-metal targets. Keep it as printed.
- The comparison figure, read from the page. (a): `Main` above `Processor HAL`, joined by one line. (b): `Main` linked right to `I/O mapping`, which forks to `V1` and `V2`; `Main` linked down to `I/O pin handler`; `I/O pin handler` linked right to `Processor HAL`. (c) is in §7.10.
- With `IOToggle` called every `DELAY_TIME` ms, the LED is on for `DELAY_TIME` and off for `DELAY_TIME`, so the blink period is `2 × DELAY_TIME`. The source gives no value; the scope shows the shape without a number.
- The RAM and code-space trade-off is the source's reasoning, kept in its terms. No byte counts.

**How it plays in the video:**
- **Each module brings its own wiring:** three blue module boxes (*LED*, *button*, *display*, ghosted except LED), each holding its own small init line. A tempting alternative flashes up, one big `init_all()` box with arrows to every pin, and gets crossed out: *pull out a module and its setup comes with it.* The one shared exception sits off to the side: the I/O map card, *all pins in one place, on purpose.*
- **Two ways to shape the interface,** side by side on teal bars:
  - *Left:* `IOWrite(port, pin, level)` and a `state` variable in blue. Meters below: code space low, stack higher (three parameters), RAM +1 variable.
  - *Right:* `IOSet`, `IOClear`, `IOToggle`. Meters: code space higher (three functions), stack lower, no state.

  Two slate memory blocks below, *flash* and *RAM*, fill to match. "Neither is wrong. They spend different memory. Don't optimize yet, but pick an interface that lets you later."
- **The main loop:** the code card with gutters: blue `main`, teal `IOSetDir` / `IOToggle`, no lilac anywhere. A lilac highlighter sweeps the card looking for a register name and finds none: *main no longer touches the hardware.* The scope beside it draws the LED pin's gold square wave, with each half labelled `DELAY_TIME`.
- **The architecture, (a) to (b):** boxes redrawn in the series' layering. (a): blue `Main` directly on a teal `Processor HAL` bar over a slate chip. (b): `Main` lifts; a teal `I/O pin handler` slides in between `Main` and the HAL; the I/O mapping card, with `V1` and `V2` tabs, docks at the side with a dotted feed into `Main`. Caption: *more boxes, clearer jobs.*

**Terms introduced:** I/O module (`IOSetDir`, `IOToggle`), per-module initialization, interface trade-off (code space vs RAM), separation of concerns.

---

### 7.10 The facade *[pp. 114–115]*

**What the source covers:**
- The I/O interface will grow as features grow. A **facade** is a standard design pattern that gives a simplified interface to a piece of code, to make a library easier to use. Treating the processor like a library, use a facade to hide hardware details.
- Facade vs adapter: an adapter translates between two layers; a facade simplifies the layer below. The aliens: asked to interpret "x = y + 2, where y = 1" for scientists and aliens, an adapter restates it unchanged, and a facade says "x = 3".
- Hiding details makes code more readable and easier to test. Callers don't depend on internals, so the code underneath can change while the facade stays the same.
- An LED facade hides the idea of I/O pins entirely, with two functions: `LEDInit()` (calls the I/O init for the LED pin; replaces `IOSetDir(…)`) and `LEDBlink()` (blinks the LED; replaces `IOToggle(…)`). The source adds that a facade makes code easier to extend when requirements change. That is architecture (c): `Main` → `LED` → `I/O pin handler` → `Processor HAL`, with the I/O mapping hanging off `LED`.

**Check:**
- `LEDBlink()` and its line "Adding a facade makes your code easier to extend…" are on PDF p. 115, just before "The Input in I/O". They finish this sub-section, so they belong in this video (see Open choices).
- `LEDBlink()` replaces `IOToggle(…)`, so each call flips the LED once; the delay stays in `main`. The name says "blink", but one call is one toggle. Keep the source's name on screen. The voice says "each call flips the LED".
- The facade version of `main` is not printed in the source. It is shown only as the two substitutions the source states (`IOSetDir(…)` → `LEDInit()`, `IOToggle(…)` → `LEDBlink()`), applied to the §7.9 loop.
- The figure, part (c): `Main` above `LED`; `LED` linked right to `I/O mapping` (forking to `V1`/`V2`) and down to `I/O pin handler`, which links right to `Processor HAL` ✓.
- The source calls an adapter "a more general version" of a facade. That claim is left out: the contrast (translate vs simplify) is what teaches, and the voice keeps to it.
- "x = y + 2, where y = 1" gives x = 3 ✓.

**How it plays in the video:**
- **Translate vs simplify, with aliens:** three flat icons: a scientist, an interpreter, a green alien. The scientist's bubble: `x = y + 2, where y = 1`. Two takes:
  - The interpreter with a teal *adapter* badge passes the same bubble on, re-lettered in alien glyphs.
  - The interpreter with a teal *facade* badge passes on just `x = 3`, and the alien gives a thumbs-up.

  "An adapter changes the language. A facade changes how much you have to know."
- **The LED facade:** the §7.9 main loop on its code card. `IOSetDir(LED_PORT, LED_PIN, OUTPUT);` morphs into `LEDInit();` and `IOToggle(LED_PORT, LED_PIN);` morphs into `LEDBlink();`. `LED_PORT` and `LED_PIN` vanish from `main` altogether. A teal facade bar labelled `LEDInit() · LEDBlink()` slides under `main`. Behind it, dimmed, sit the I/O handler, the map and the HAL. "Main doesn't know there are pins. It knows there's an LED."
- **The architecture, (b) to (c):** continuing from §7.9's drawing, a blue-and-teal `LED` box drops in between `Main` and the `I/O pin handler`. The I/O mapping card moves its dotted feed from `Main` to `LED`. Then all three architectures stand side by side, (a) (b) (c), under a gold arrow: *increasing abstraction.* A final beat: the slate chip at the bottom of (c) swaps for a different chip, and everything above the HAL bar stays still.

**Terms introduced:** facade pattern, adapter vs facade, LED subsystem (`LEDInit`, `LEDBlink`).

---

### 7.11 Outro

**How it plays in the video:**
- Recap as four short lines, each with its colour chip, built over the lilac register row:
  1. *Hex is binary in nibbles:* one hex digit, four bits, and `1 << n` is bit n, counting from 0.
  2. *Test with `&`, set with `|=`, clear with `&= ~`, toggle with `^=`:* touch one bit and leave the rest alone, ideally in one uninterrupted read-modify-write.
  3. *A pin has a name, a direction and an output register:* find all three in the manual, and check the schematic before blaming the code.
  4. *Hide the hardware in layers:* a board header for the pins, an I/O module for the registers, and a facade so `main` only knows "LED".
- One-line tease, on the board: a button icon appears beside the LED. "Marketing has a new idea: a button. Reading a pin turns out to be harder than driving one."
- End card: *Purpose-Built · video 7 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 7.1 Cold open — 2 (hook + title, refresher)
- 7.2 Registers in binary and hex — 3
- 7.3 Bitwise operations — 3 (pause beat 1)
- 7.4 Test, set, clear and toggle — 4 (pause beat 2)
- 7.5 Making the pin an output — 4
- 7.6 On, off, blink — 3
- 7.7 When the LED won't light — 3
- 7.8 The pin moves: a board-specific header — 3 (pause beat 3)
- 7.9 An I/O module and its main loop — 3
- 7.10 The facade — 3
- 7.11 Outro — 1
- **Total: 32 frames, ≈ 20 min**

**Corrections to the source:**
- `1 << 3` is "bit 3" (the fourth bit), not the "3rd bit". `IO1_2` is pin 2 and bit 2, not "the second pin" or "the second bit": numbering starts at 0. The video always counts from bit 0.
- The STM32F103 direction line `GPIOA->CRL |= 1 << 2` does not make pin 2 an output. On that chip, `CRL` has a 4-bit configuration field per pin (pin 2 is bits 8–11), so this sets a bit of pin 0's field, which is already 1 after reset. This is from the chip's register layout, not from the source. The video shows the MSP430 and ATtiny direction lines and a note for the STM32.
- The STM32 "off" line's comment says `IO1_2`; on that chip it is `IOA_2`, as the "on" line says.
- Clarification: `ioMapping_v1.h` must define the same names as v2 (`LED_PORT 1`, `LED_PIN 2`) for the `#if` switch to work. The board is chosen by which `COMPILING_FOR_*` the build defines, not by editing the include in `main`.
- Clarification: the NOT examples (`~0x01 = 0xFE`) are 8-bit views. In C, `~` works on an `int`, so the row is labelled *(8 bits)*.

**Open choices:**
- Title alternatives: "Set, Clear, Toggle"; "Hide the Pin".
- The STM32 direction line: as planned, the video shows a note instead of code. The alternative is to show the correct field write (clear `0xF << 8`, then set the mode bits for pin 2). That adds a fourth lilac operation and a chip-specific detail the source doesn't explain. Which one?
- `LEDBlink()` and the closing facade sentence are on PDF p. 115, the first lines of video 8's source. They are used here to finish the facade. Video 8 should open after them, with "The Input in I/O".
- The delay arithmetic in §7.6 (1 MHz, 50 ms, 500,000 cycles) uses round numbers of our own, not from the source, to make "tens of thousands of cycles" concrete. Keep it, or say only "tens of thousands"?
- Left out: XOR's uses in graphics and overflow detection (named in the source but not explained); the vendors' manual titles; the forward references (SPI, watchdog, optimization) beyond a name.

---

## Part 8. Buttons: reading an input, debouncing it, and choosing the LED at runtime *[pp. 115–125]*

**Video:** "Every Button Bounces" — video 8 of 11 · ≈ 15 min · ≈ 26 frames · pause beats: 3 (§8.3 what `IOGet` returns while the button is held down; §8.7 how long a fast typist holds a key; §8.7 at which sample a debounce counter flips the button's value)

Nothing in this part was compiled or run. All code on screen is the source's pseudocode or its function interfaces, checked by reading. The arithmetic (typing rate, sample timing, the debounce trace, `BIT2` in the refresher) was redone by hand below.

### 8.1 Cold open *[pp. 118–121]*

**What the source covers:**
- Nothing directly. The video opens on the problem the middle of the part solves: a button that, read naively, reports several presses for one.

**Check:**
- The cold-open waveform is our own redraw of the bouncy signal (§8.7). It is drawn with 5 bounces when the button goes down and 4 when it comes up. Every bounce ends with a rising edge, so the drawn signal has 5 + 4 = 9 rising edges, and the counter on screen ends at 9. Keep the drawing and the counter in step if either changes.
- The source says only that a digital signal full of edges "would cause the code to believe multiple presses happened per user action". The 9 is from our drawing, not a measured switch; no caption claims otherwise.

**How it plays in the video:**
- The board: slate microcontroller, a copper pin running to an LED and another to a push button. A flat finger icon taps the button once. The LED blinks on, steadily.
- Beside it, a blue code card with one line, `presses = presses + 1` on every rising edge, and a counter: `presses: 0`. The tap lands. The counter rattles up: 1, 2, 3 … 9.
- Pull back to a scope panel: the gold line from the pin, zoomed in on the tap. It isn't one clean step down and up; it chatters at both ends. "You pressed once. The pin said nine. Every mechanical button bounces, and software has to sort out what the person meant."
- Title card: **Every Button Bounces** · Purpose-Built · video 8 of 11.

**Terms introduced:** bounce (named).

---

### 8.2 Refresher: registers, the LED and its facade *[p. 115; the rest recalls earlier material]*

**What the source covers:**
- Only the tail of the LED facade at the top of p. 115: `LEDBlink()` "blinks the LED (replaces `IOToggle(…)`)", and "adding a facade makes your code easier to extend and change". Everything else in this frame is the one-frame refresher the brief asks for.

**Check:**
- Bit 2 as a mask: `1 << 2` = binary `0000 0100` = `0x04` (the MSP430 header calls it `BIT2`). Setting with `|=` and clearing with `&= ~` were checked bit by bit on `P1OUT` = `0000 0000` → `|= BIT2` → `0000 0100` → `&= ~BIT2` → `0000 0000`.
- Pin names match across parts: LED on `IO1_2` on the v1 board, `IO1_3` on the v2 board, selected by `ioMapping_v1.h` / `ioMapping_v2.h` through `ioMapping.h`. The I/O module's functions are `IOSetDir(port, pin, OUTPUT)` and `IOToggle(port, pin)`; the facade's are `LEDInit()` and `LEDBlink()`.

**How it plays in the video:**
- One frame, three quick strips, left to right:
  1. **Registers:** a lilac 8-bit row labelled `P1OUT`, bits numbered from the right. `P1OUT |= BIT2;` fills bit 2; `P1OUT &= ~BIT2;` empties it. The LED on the board lights and goes dark with it. "A pin is a bit in a register. Set the bit, the pin goes high."
  2. **Board map:** a small header card `ioMapping.h` with `LED_PORT 1 / LED_PIN 2` (v1) flipping to `LED_PIN 3` (v2). "The pin number lives in one header, per board."
  3. **Layers:** blue `main` on top, a teal facade bar `LEDInit() · LEDBlink()`, a teal I/O module bar `IOSetDir · IOToggle`, slate processor at the bottom. "The rest of the code asks the LED to blink. It never touches a register."
- Caption across the bottom: *That was the output side. Now the input.*

**Terms introduced:** none new (register, mask, I/O map header, facade recalled).

---

### 8.3 A button on the board: pull-ups and active low *[pp. 115–117]*

**What the source covers:**
- New request: when the button is held down, stop blinking altogether.
- The schematic adds a switch **S1** on **IO2_2** (port 2, pin 2). Pressing it connects the pin to **ground**.
- **Internal pull-up resistors:** do nothing on an output; on an input they give the pin a consistent value (1) when nothing drives it. Existence and strength may be configurable, per processor and possibly per pin. Most processors also offer **pull-downs**, in which case the switch could go to power instead of ground. Tip: pull-ups draw a little power, so a system saving microamps may disable unneeded ones.
- Setup steps: (1) add the pin to the I/O map header; (2) configure it as an input and check it isn't part of another peripheral; (3) configure a pull-up explicitly if needed.
- A read function: `boolean IOGet(uint8_t port, uint8_t pin);` returning high (true) or low (false).
- The signal is **active low**: low while the button is held.
- A **button facade** inverts it, so callers get the action, not the level: `ButtonInit()` (calls the I/O initialization for the button) and `boolean ButtonPressed()` (true when the button is down).
- Both LED and button subsystems use the same I/O module and I/O map header: the modularization pays off as reuse.

**Check:**
- Schematic read from the rendered page: right-hand pins are 12 `ADC3/IO2_3`, 11 `IO1_3`, 10 `SCLK/IO1_2`, 9 `ADC2/IO2_2`, 8 `AREF`, 7 `ADC1/IO2_1`. The LED hangs off pin 10 (`IO1_2`) through the LED and a 1 kΩ resistor to ground; the switch S1 runs from pin 9 (`IO2_2`) to ground. Matches the text. There is no external pull-up on the switch, which is why the internal pull-up matters.
- Pin 9 is shared with `ADC2`: this is exactly what setup step 2 ("verify that it is not part of another peripheral") is about. Worth one caption.
- Pause beat 1, by reading: released, the pull-up holds the pin at 1, so `IOGet(2, 2)` returns true (high). Held down, the pin is tied to ground, so `IOGet(2, 2)` returns **false (low)**, and `ButtonPressed()` returns **true**, because it inverts.
- `boolean` is not a standard C type (C has `bool` from `<stdbool.h>`). It reads as a project typedef. **Correction (minor):** show `bool` on screen so the line is valid C as written.
- Architecture figure, read from the page: `Main` at top connects down to `LED` (left) and `Button` (right); both connect sideways to `I/O mapping` (with two small `V1`, `V2` boxes above it) and down to `I/O pin handler`, which connects right to `Processor HAL`.

**How it plays in the video:**
- **Schematic, redrawn and built up:** the slate chip with copper pin stubs and labels from the page (pins 7–12 on the right). The LED circuit from the refresher sits on pin 10. Then pin 9 lights, `ADC2/IO2_2`, and a copper wire draws down to a switch symbol `S1` and on to a ground symbol. A small grey caption on pin 9: *also ADC2: make sure it's the I/O function.* "The button goes on port 2, pin 2. Pressed, it connects the pin straight to ground."
- **Pull-up:** inside the chip outline, a dotted resistor appears from pin 9 up to a `3V3` rail, labelled *internal pull-up*. The finger is off the button; a gold level meter on the pin reads `1`. "With nothing pressing it, the pull-up holds the pin high." An aside strip: a mirror version with the switch going to power and a *pull-down* to ground: *the same idea, upside down.* A footnote: *pull-ups cost a few microamps; turn off the ones you don't need.*
- **Setup, three steps** as a short checklist beside the chip: *add to the I/O map · make it an input (and not some other peripheral) · pull-up if needed.* Then the new function on a teal-gutter code card: `bool IOGet(uint8_t port, uint8_t pin);`
- **Pause beat 1 (4 s countdown):** the finger holds the button down. On screen: *Button held down. What does `IOGet(2, 2)` return?* Countdown ring top-right. Reveal: the switch closes, a copper path lights from pin 9 to ground, the gold level drops to `0`, and the answer stamps: `false`. "Low. Holding the button pulls the pin down. That's called active low: the action is the low level."
- **The button facade:** a teal bar slides over `IOGet`: `ButtonInit()` · `bool ButtonPressed()`. Inside the bar, a small `!` flips the gold `0` into a blue `true`. "Nobody else should have to remember that pressed means zero. The facade says what happened, not what the voltage did."
- **Architecture, redrawn:** blue `Main` at top; blue `LED` and blue `Button` below it on either side; between them a teal `I/O mapping` header with two small `V1`, `V2` tabs; under all of them a teal `I/O pin handler`, and beside it a teal `Processor HAL` over a slate chip. The `Button` box draws in last, and its two links (to the I/O map and the pin handler) trace over links the LED already had. "The button reuses what the LED built. That's what the layers were for."

**Terms introduced:** input pin, pull-up resistor, pull-down resistor, active low, `IOGet`, button facade (`ButtonInit`, `ButtonPressed`).

---

### 8.4 Polling, and the first interrupt *[pp. 117–118]*

**What the source covers:**
- First main loop: initialize LED and button; loop: if button pressed, turn LED off, else toggle LED; do nothing for a period of time; repeat. The LED won't go off until the delay ends, so the user may see lag.
- Tip: no response within 250 ms feels sluggish; 100 ms is much better but noticeable; under 50 ms feels very snappy.
- Second loop: check constantly. If pressed, turn LED off; else, if enough time has passed, toggle LED and clear the elapsed time; repeat.
- Both are **polling**: continuously asking. Easy to follow.
- For the fastest response, let the button **interrupt** the normal flow. The loop shrinks to: if button not pressed, toggle LED; wait; repeat. The **ISR** (interrupt service routine) turns the LED off.
- Cost: the button and LED subsystems now depend on each other in an unobvious way. Sometimes that's the price of being fast enough.

**Check:**
- The three pseudocode loops were read against the rendered page (p. 118 layout shows the second loop's `else` wrapping the timing check). On screen they are shown exactly as laid out there.
- The worst-case lag of the first loop is one full delay period (the button is pressed just after the check). The source gives no delay value; the video doesn't invent one, it shows the wait as a bar.
- "Chapter 5 will describe…": dropped. The video states plainly that interrupts are used at a high level here.

**How it plays in the video:**
- **Loop 1** on a blue code card, the source's pseudocode. A gold timeline below: toggle, long wait bar, toggle. The finger presses just after a check; a rose marker sits on the timeline at the press, and the LED keeps blinking until the wait bar ends. A bracket between press and LED-off: *lag: up to one whole delay.*
- **How slow is too slow:** a horizontal response-time scale in gold: `250 ms` *sluggish* (red), `100 ms` *better, still noticeable*, `< 50 ms` *snappy* (green). "Under a quarter of a second, or it feels broken."
- **Loop 2:** the card rewrites to the constant-check version. The timeline now shows many tiny button checks between toggles; the press is caught at the next check. Label: *polling: keep asking.* "This works, and you can read it top to bottom. But the loop spends its life asking a question whose answer is almost always no."
- **Loop 3:** the card shrinks to three lines. A rose line comes in from the button pin to a rose box `ISR`, which reaches over to the blue `LED` module and turns it off. Then the cost: the rose arrow from `Button` to `LED` is redrawn on the architecture from §8.3 as a new link that wasn't there, flashing amber. "The interrupt answers instantly. But now the button code switches off the LED behind the main loop's back. Sometimes that's the price of speed."

**Terms introduced:** polling, interrupt, ISR (interrupt service routine), response time.

---

### 8.5 A momentary press: edges, a flag, and `volatile` *[pp. 118–119]*

**What the source covers:**
- New request: each button tap halves the blink delay, until it gets near zero; then it goes back to the initial delay.
- Now the system needs to know when the button is pressed **and** released. On an ideal signal, it could act on the **rising edge**.
- With an interrupt and a global variable: the ISR sets `global button pressed = true`. The main loop: if the global is set, set the delay period (reset or decrease it), clear the global, turn the LED off; if enough time has passed, toggle the LED and clear the elapsed time; repeat.
- Pins can interrupt on a **level** (high or low) or an **edge** (rising or falling). Interrupting on the low level can fire repeatedly while the button is held. The source prefers the rising edge: nothing happens until the user lets go.
- **`volatile`:** tells the compiler the value can change unexpectedly and must never be optimized out. All registers, and all globals shared between interrupts and normal code, should be `volatile`. If code works without optimization and fails with it, check for missing `volatile`.

**Check:**
- Ideal signal, read from the figure: high, falls, stays low for 50 ms, rises. With an active-low button, falling = pressed, **rising = released**. So "interrupt on the rising edge" and "nothing happens until they release it" agree.
- The ISR pseudocode's heading reads "interrupt when the user presses the button". With the rising-edge trigger the source recommends, it fires when the button is released. **Correction (wording):** on screen the heading reads `interrupt on a button press (rising edge: on release):`.
- The halving request: the source gives no initial delay or "near zero" threshold. On screen it's shown as bars halving, with no millisecond values.
- `volatile` line: the source gives no C here, only the keyword and the rule. The video shows the keyword on the pseudocode's global (`volatile` badge on `global button pressed`), not a C declaration of our own (see Open choices).

**How it plays in the video:**
- **The new request:** a row of gold bars, each half the length of the one before, a finger tap above each; the shortest one snaps back to full length. "Tap: blink twice as fast. Near zero, start again."
- **Edges on a clean signal:** the ideal waveform on the scope panel, high, down, low (bracket: *50 ms*), up. The two edges light in turn: the falling one labelled *pressed*, the rising one *released*. Then a third option: the whole low stretch shaded, labelled *level: low*, with a row of rose interrupt ticks firing all along it as the finger stays down. "Trigger on the low level and you get interrupt after interrupt while the button is held. Trigger on the rising edge and you get one, when the button is let go."
- **The flag:** two code cards side by side. Rose gutter: the ISR, `set global button pressed = true`. Blue gutter: the main loop from the source, the `if global button pressed` block highlighted. Between them a small box labelled `button pressed` with a rose arrow in (ISR writes it) and a blue arrow out (loop reads and clears it). "The interrupt only raises a flag. The main loop decides what the press means. The button and the LED no longer talk to each other directly."
- **`volatile`:** the shared box gets a lilac `volatile` badge. A short animation: a compiler icon reads the flag once into a register and keeps reusing the stale copy; the ISR's write lands in memory and is never seen; the loop never reacts. Then the badge goes on and every read goes back to memory. "To the compiler, nothing in the loop changes that flag, so it may read it once and never again. `volatile` says: something else can change this. Every register, and every global an interrupt shares, gets it." Footnote: *works unoptimized, fails optimized? Look for a missing `volatile`.*

**Terms introduced:** momentary press, edge trigger (rising, falling), level trigger (high, low), global flag, `volatile`.

---

### 8.6 Configuring the interrupt *[p. 119]*

**What the source covers:**
- Making a pin interrupt is usually separate from making it an input. Keep it out of the existing init function, so only pins that need interrupts pay for the complexity.
- Three new I/O functions:
  - `IOConfigureInterrupt(port, pin, trigger type, trigger state)`: trigger type edge or level; for edge, rising or falling; for level, high or low. Some systems take a **callback** parameter; others hardcode the handler to a fixed function name where you put your code.
  - `IOInterruptEnable(port, pin)`
  - `IOInterruptDisable(port, pin)`
- Interrupts may be per bank rather than per pin. Then one I/O interrupt serves the whole bank, and the ISR must work out which pin fired. Per-pin interrupts let modules stay more loosely coupled.

**Check:**
- The three signatures are shown as in the source (parameter names in words, as pseudocode). The 2 × 2 grid (edge: rising/falling; level: high/low) is a direct restatement of the text.
- "More in Chapter 5": dropped.

**How it plays in the video:**
- The teal I/O module bar from §8.3 grows a second, separate section labelled *interrupts*, with three function names typing in: `IOConfigureInterrupt(port, pin, trigger type, trigger state)`, `IOInterruptEnable(port, pin)`, `IOInterruptDisable(port, pin)`. "Interrupt setup stays apart from input setup. Pins that don't interrupt never see it."
- The trigger grid: two columns, *edge* and *level*; edge splits into small gold waveforms with an arrow on the rising or the falling edge, level into a shaded high or low stretch. The choice for our button lights: *edge · rising*.
- **Who gets called:** two small panels. Left: a rose arrow from the pin into a teal socket labelled `callback`, into which a blue function card is plugged. Right: a rose arrow into a fixed name plate (*a handler name the vendor chose*), with the blue code written inside it. "Some systems let you hand over a function. Others name the function for you, and you fill it in."
- **Per pin or per bank:** port 2 drawn as four copper pins. Per pin: four rose lines, four ISRs. Per bank: the four pins merge into one rose line and one ISR, which opens a lilac row of status bits to see which pin fired. "One interrupt for a whole bank means the handler has to untangle it, and modules that share a bank share a handler."

**Terms introduced:** `IOConfigureInterrupt`, `IOInterruptEnable`, `IOInterruptDisable`, trigger type and state, callback, per-pin vs per-bank interrupt.

---

### 8.7 Debouncing *[pp. 119–123]*

**What the source covers:**
- Real buttons aren't clean. Three views of one press: the **ideal** signal; a **bouncy digital** signal with a burst of edges at the press and the release; and the **analog** signal, sagging slowly through a band of **uncertain logic levels** between high and low, with a row showing what the processor reads: `1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1`. Bouncing can be mechanical or electrical.
- A digital input can't represent in-between levels and can behave badly. Many edges make the code see many presses: inconsistent and frustrating. Interrupting on such a signal wastes cycles and can make the processor unstable, so go back to polling.
- **Debouncing** removes the spurious edges. It can be done in hardware or software; the focus is software. Note: many modern switches have a short uncertain period, and switches have datasheets; testing a few by hand may not be enough, since batches differ.
- Method: still look for the rising edge (release), but only after a long enough run of consistent signal. Take samples at a periodic interval several times faster than you want to respond; after several consecutive consistent samples, tell the rest of the system the button changed.
- Three variables: the current **raw reading**; a **counter** of how long the raw reading has been consistent; the **debounced value** the rest of the code uses. The counter's limit sets the debounce time.
- Sizing with no spec: 120 words per minute × 5 characters per word ≈ 10 keys per second; down half the time, so look for about 50 ms. (A real keyboard needs tighter tolerance.)
- The example switch's datasheet says it rings for no more than 12.5 ms on press or release. To respond to a press held 50 ms or more: sample every 10 ms (100 Hz) and look for five consecutive samples. Five is conservative; with a different polling rate, three may be enough.
- Tip: weigh the cost of being wrong (annoyance or catastrophe?) against the cost of responding slowly.
- A fourth variable, **changed**, because the change matters more than the state. Pseudocode `read button` (counter compared with the debounced value) and a main loop that reads the button when it's time, acts when it changed and is no longer pressed (clear changed, reset or halve the delay), and toggles the LED when it's time.
- The counter needn't be symmetric (quick on press, slow on release, or the reverse). Reading the button, and toggling the LED, could each move into a timer interrupt.

**Check:**
- Figure read from the page: the ideal trace is labelled *50 ms* across its low stretch; the bouncy trace has about six narrow pulses at the press and four at the release; the analog trace crosses two horizontal threshold marks on each side, and the gap between them is labelled *Uncertain logic levels*; the read row has 19 entries exactly as quoted above.
- Typing arithmetic (pause beat 2): 120 words/min × 5 characters = 600 keys/min; 600 / 60 = **10 keys/s**; one key every 100 ms; down half of that = **50 ms**. Correct.
- 10 ms sampling = 1 / 0.010 s = **100 Hz**. Correct.
- **Correction (arithmetic):** five consecutive samples 10 ms apart need the signal steady from the first sample to the fifth, which is 40 ms, plus up to 10 ms before the first sample lands. A 50 ms press that rings for up to 12.5 ms leaves at most about 37.5 ms of steady signal, which holds only 3 or 4 sample points. So five samples at 10 ms can miss the shortest 50 ms presses; three always fit (3 points span 20 ms). The source half-says this ("pretty conservative… you may only need three"). The video shows the timeline and says five is the safe-but-slow end, three the fit for a 50 ms press.
- Ringing vs samples: 12.5 ms of ringing can cover at most 2 sample points 10 ms apart, so it can't fake three consecutive changed readings on its own. Supports "three is enough".
- `read button`, read line by line: equal to the debounced value → counter back to its start; different → count down; at zero → debounced = raw, changed = true, counter back to its start. "Reset the counter" means back to its starting value (5 here); on screen, `reset the counter (to 5)`. Consistent: a single disagreeing sample in a run of agreeing ones restarts the count.
- Debounce trace (pause beat 3), by hand. Counter starts at 5, debounced = 1 (released), one sample every 10 ms:

  | sample | t (ms) | raw | same as debounced? | counter after | debounced |
  |---|---|---|---|---|---|
  | s1 | 10 | 1 | yes | 5 | 1 |
  | s2 | 20 | 0 | no | 4 | 1 |
  | s3 | 30 | 1 | yes | 5 (reset) | 1 |
  | s4 | 40 | 0 | no | 4 | 1 |
  | s5 | 50 | 0 | no | 3 | 1 |
  | s6 | 60 | 0 | no | 2 | 1 |
  | s7 | 70 | 0 | no | 1 | 1 |
  | s8 | 80 | 0 | no | 0 → **flip**, changed = true, counter 5 | **0** |
  | s9 | 90 | 0 | yes | 5 | 0 |

  Answer: **s8 (80 ms)**, the fifth 0 in a row. The main loop then does nothing yet: the button changed, but it is pressed, not released. The action comes on the release.
- **Correction:** the source says "in the previous falling-edge interrupt method", but the method it described interrupts on the **rising** edge. On screen: *as with the rising-edge interrupt, the change matters more than the state.*
- The main loop's `if button changed and button is no longer pressed` leaves `changed` set after a press; the release then sets it again and the loop clears it. No bug, but the flag stays set while the button is held; nothing on screen depends on it.
- Left out: hardware debouncing (one line only, "it can also be done in hardware"), and the further-reading pointer for it.

**How it plays in the video:**
- **Three views of one press,** stacked on the scope panel and drawn top to bottom, all on the same time axis:
  1. *ideal*: the clean gold step, *50 ms* bracket.
  2. *bouncy*: the same press, with a dense burst of narrow pulses at each end (about six down, four up).
  3. *analog*: a wobbly gold line sagging down and climbing back, two thin threshold lines on each side, the band between them shaded and labelled *uncertain*.
  Under all three, the read row types out one value per tick: `1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1`, the `?`s in amber. "In the middle, the pin is neither high nor low, and a digital input has to say one or the other. So it guesses, many times over."
- **Why not interrupt on it:** the bouncy trace with rose interrupt ticks on every edge, the ISR box flashing faster and faster, red ✗: *wasted cycles, phantom presses, possible instability.* "Interrupting on chatter is the worst of both worlds. Back to polling, but on purpose."
- **The idea:** sample ticks drop onto the analog trace at a steady pace; a green bracket appears only once a run of identical readings is long enough. Three small labelled boxes slide in under it: `raw`, `counter`, `debounced`. Caption: *switches have datasheets too; batches differ, so don't size this by trying two buttons.*
- **Pause beat 2 (4 s countdown):** a keyboard icon, a stopwatch. On screen: *A fast typist does 120 words a minute, 5 characters a word. Each key is down about half the time. How long is a key held down?* Countdown ring. Reveal, one line at a time in gold mono: `120 × 5 = 600 keys/min` → `600 / 60 = 10 keys/s` → `one key per 100 ms` → `down half: 50 ms`. "Fifty milliseconds. If your button can't see a 50 millisecond press, it can't keep up with a typist."
- **Sizing it:** a gold timeline 0–60 ms. A 50 ms press with a 12.5 ms ringing zone hatched at its start; sample ticks every 10 ms (*100 Hz*). First the source's plan: a five-tick bracket (40 ms from first to last) slides along and doesn't fit inside the clean part of the press; it hangs off the end in amber. Then a three-tick bracket (20 ms) fits with room to spare, green. "Five samples in a row is safe, but slower than a 50 millisecond press can always give you. Three is enough to step over 12.5 milliseconds of ringing." Small strip: *the cost of being wrong (annoyance or catastrophe?) vs the cost of being slow.*
- **The counter,** `read button` on a blue code card (the source's pseudocode, `reset the counter (to 5)`), with the three boxes and a fourth, `changed`, added beside them.
- **Pause beat 3 (4 s countdown):** a row of nine raw samples under the code, `1 0 1 0 0 0 0 0 0`, labelled `s1`…`s9`; the boxes read `debounced: 1`, `counter: 5`. On screen: *The counter starts at 5. At which sample does `debounced` become 0?* Countdown ring. Reveal: a cursor steps sample by sample, the counter box ticking `5, 4, 5, 4, 3, 2, 1, 0`; at `s3` the lone `1` snaps the counter back to 5 (a small amber flash); at `s8` the counter hits 0, `debounced` flips to `0`, `changed` lights. "Sample eight: the fifth zero in a row. The glitch at sample two didn't count, because sample three put the counter back."
- **The main loop:** the source's `main loop` card. The `if button changed and button is no longer pressed` line glows; on the press it stays dark (pressed, so no action), and on the later release it fires: `changed = false`, the delay bar halves. Two closing notes in a strip: *the counter can be asymmetric: quick to react to a press, slow to accept a release* and *reading the button and toggling the LED could each run from a timer instead.* "The button now means exactly one tap per tap."

**Terms introduced:** bouncing, uncertain logic levels, debouncing, sample, raw reading, debounce counter, debounced value, changed flag, sampling rate.

---

### 8.8 Runtime uncertainty: which LED? *[pp. 123–124]*

**What the source covers:**
- New request: several LEDs on different pins; use the button to cycle through them.
- The LED subsystem knows one pin (1_2 on v1, 1_3 on v2). With all the LEDs set up as outputs, the main loop could pick: `if count button presses == 0, toggle blue LED` / `== 1, red` / `== 2, yellow`.
- That needs either three LED subsystems (lots of copied code, almost always bad) or an LED toggle function that takes a parameter and maps colour to pin on every toggle (costs processor cycles).
- **Increasing code flexibility:** choose the LED once, when the button is pressed. The main loop's button branch becomes `change LED variable`, and `toggle LED` no longer cares which LED it is.
- A **state variable** trades a little RAM for processor cycles. It can make code confusing, especially when the code that changes it is far from the code that uses it (commenting helps), but it simplifies the toggle function a lot.

**Check:**
- Pin names consistent with the refresher: LED on `IO1_2` (v1) / `IO1_3` (v2).
- The three-branch pseudocode and the state-variable main loop were read against the rendered pages; shown as written. The count must wrap after 2 for "cycle through"; the source doesn't say so, and the video's animation simply wraps (press 3 → blue again) without code for it.

**How it plays in the video:**
- **The request:** three LEDs on the board, blue, red and yellow, each on its own copper pin. Each tap moves a highlight to the next one, wrapping round.
- **Choosing every time:** the three-line conditional on a blue code card, each line tied by a thin line to its LED. Two ways to build it, side by side: left, three LED module boxes stamped *copied code* (red ✗); right, one LED module with a `colour` parameter and a small lookup table inside, a gold *cycles* meter ticking up on every toggle. "Copy the module three times, or look up the pin on every single blink."
- **Choosing once:** the source's new main loop; `change LED variable` sits under the button branch, `toggle LED` stays plain. A small lilac RAM cell labelled `current LED` appears; the tap writes it, the toggle reads it. Scales: *a little RAM* vs *fewer cycles*. Then the catch: the code card scrolls so that the line that writes the variable and the line that uses it are far apart, joined by a long faint thread. "One variable, set here, used way down there. Cheap for the processor, and a puzzle for whoever fixes the next bug. Comment it."

**Terms introduced:** state variable, RAM vs processor-cycles trade-off.

---

### 8.9 Dependency injection *[pp. 124–125]*

**What the source covers:**
- Go further than a state variable. Abstracting pins from the board already saved rewriting code when the board changed; abstraction can also handle **runtime** changes.
- Before: the LED code hid the I/O pin inside itself (a hierarchy where each level depends only on the one below). With **dependency injection**, the LED initialization takes an **I/O handler** as a parameter. The handler knows which pin and how to change it; the LED code knows only how to call the handler.
- Figure: `Main`, with a dashed arrow labelled *choose one LED dependency*, passes one of three handlers (`Blue I/O pin handler`, `Red …`, `Yellow …`, grouped as *LED dependencies*, which themselves use `I/O mapping` and `Processor HAL`) to `LED`.
- The car and the engine: the car depends on an engine; the car can't choose it; the manufacturer installs one (800 hp or 20 hp). The LED code is the car, the I/O pin the engine, `main` the manufacturer. The dependency is installed at runtime, not hardcoded at compile time, so you can compose how the system works at runtime.
- In C++ or other object-oriented languages: pass a new I/O pin handler object to the LED on each button press. The LED module never knows which pin or how. The variables that hide this are set at initialization, and they cost RAM and clutter the code.

**Check:**
- Figure read from the page: `Main` top left; a large *LED dependencies* box with the three handlers stacked inside; that box linked on the right to `I/O mapping` and `Processor HAL`; a dashed arrow from `Main` through the side of the box down to `LED` bottom left, labelled *Choose one LED dependency*. The `LED` box has no link to the mapping or the HAL: that absence is the point.
- The source gives no code for injection; nothing is written for it on screen (see Open choices).
- No contradictions in the car/engine analogy as stated.

**How it plays in the video:**
- **Before:** the stack from §8.3: blue `LED` sitting on a fixed teal pin (`IO1_2`) welded into it. "Until now the LED module owned its pin. Changing the pin meant changing the LED code, or at least recompiling it."
- **After, redrawn and built up:** blue `Main` top left, blue `LED` bottom left, with an empty teal socket on its side labelled *I/O handler*. To the right, a box *LED dependencies* fills with three teal cards: *blue pin handler*, *red pin handler*, *yellow pin handler*; behind them, a teal `I/O mapping` and a teal `Processor HAL` over the slate chip. Then a dashed blue arrow runs from `Main`, picks up one card and plugs it into the LED's socket, labelled *choose one*. Each tap of the button: `Main` swaps the card, and the matching LED on the board lights. "The LED only knows how to call whatever handler it was given. Which pin, and how to drive it, is the handler's business. `main` decides, at runtime."
- **The car and the engine:** flat icons. A car body with an empty engine bay; a manufacturer icon holding two engines, `800 hp` and `20 hp`; one drops in, the car drives off. Labels map across to the diagram: *car = LED code · engine = I/O pin handler · manufacturer = main.* "The car needs an engine, but it doesn't choose one. Someone else installs it."
- **What it costs:** a final strip. In an object-oriented language, a new handler object goes to the LED on each press; the LED never learns which pin. Two small lilac RAM cells appear beside the socket, labelled *set at init*, and a short amber note: *these are variables too: RAM, and a little clutter.* "Flexibility isn't free. It's paid in RAM and in indirection, the same trade as the state variable, made deliberately."

**Terms introduced:** runtime uncertainty, dependency injection, I/O handler (injected), compose at runtime.

---

### 8.10 Outro

**How it plays in the video:**
- Recap as four lines, each with its colour chip, building over the board with its button and three LEDs:
  1. *An input is a register bit too:* a pull-up holds the pin high, the button pulls it low (active low), and a facade turns the level into "pressed".
  2. *Poll or interrupt:* polling is simple to read; an interrupt is faster but couples modules. Keep the ISR to setting a `volatile` flag, and trigger on the edge you mean.
  3. *Every button bounces:* sample at a steady rate, count consecutive agreeing samples, and only then change the debounced value. Size it from the switch's ringing and the shortest press you must catch.
  4. *Choose once, not every time:* a state variable trades RAM for cycles; dependency injection hands the LED its pin handler, so `main` can change it at runtime.
- One-line close, on the halving delay bars: "The main loop still counts its own time between blinks. A hardware timer can keep that time for it."
- End card: *Purpose-Built · video 8 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 8.1 Cold open — 2
- 8.2 Refresher: registers, the LED and its facade — 1
- 8.3 A button on the board: pull-ups and active low — 3 (pause beat 1)
- 8.4 Polling, and the first interrupt — 3
- 8.5 A momentary press: edges, a flag, and `volatile` — 3
- 8.6 Configuring the interrupt — 1
- 8.7 Debouncing — 7 (pause beats 2 and 3)
- 8.8 Runtime uncertainty: which LED? — 2
- 8.9 Dependency injection — 3
- 8.10 Outro — 1
- **Total: 26 frames, ≈ 15 min**

**Corrections to the source:**
- "In the previous falling-edge interrupt method": the method described interrupts on the rising edge (button release). Say "rising-edge".
- Five consecutive samples at 10 ms need about 40–50 ms of steady signal; a 50 ms press with up to 12.5 ms of ringing leaves about 37.5 ms, so five can miss the shortest presses. Present five as conservative and show that three fits.
- The ISR pseudocode says "interrupt when the user presses the button", but the recommended rising-edge trigger fires on release; label it so.
- `boolean IOGet(…)`: `boolean` is not standard C; show `bool`.
- Clarification, not an error: "reset the counter" in `read button` means back to its start value (5); show `(to 5)`.

**Open choices:**
- Title alternatives: "One Press, Many Edges"; "Which LED, Decided Later".
- §8.5 shows `volatile` as a badge on the pseudocode's shared flag. A one-line C declaration (`volatile bool buttonPressed;`) would be clearer to C programmers, but it isn't in the source. Add it?
- §8.9 has no code, because the source gives none for injection in C. A short C sketch with a teal function-pointer handler (`LEDInit(ioHandler)`) would make it concrete, but it would be our code, not the source's. Leave it as a diagram, or add a clearly minimal sketch?
- The cold open's count of 9 comes from our own redraw of the bounce (5 + 4 rising edges). OK, or should the counter stop at "many" without a number?
- Left out: hardware debouncing (one passing mention) and the further-reading pointer for it; the forward references to the interrupts material.

---

## Part 9. Timers, the math behind them, and pulse-width modulation *[pp. 126–140]*

**Video:** "Divide by 200,000" — video 9 of 11 · ≈ 19 min · ≈ 31 frames · pause beats: 3 (§9.3 how many system-clock ticks pass between matches with prescaler 2 and compare 3, counter reset on match; §9.8 the two compare values that keep an LED on 80% of a 200-tick cycle; §9.9 prescaler and compare for marketing's final 8 Hz blink)

The source starts with the end of the dependency-injection discussion (p. 126, top); that belongs to the previous video. This part starts at "Using a Timer". Further Reading is left out entirely. **No code was compiled or run.** Every timer number below was redone by hand and with a calculator, from `interruptFrequency = clockIn / (prescaler × compare)` with clockIn = 4 MHz.

### 9.1 Cold open *[p. 126]*

**What the source covers:**
- Marketing's new request for the blinking-LED gadget: the button should no longer halve the blink speed. It should cycle through three precise blink rates: 6.5 Hz, 8.5 Hz and 10 Hz.
- This is the first time the system needs time precision. Until now the LED was toggled "generally when it was convenient"; now it must be handled in real time. How close "precise" can get depends on the accuracy and precision of the processor's input clock.

**Check:**
- The video needs these from earlier parts of the source, given as a one-frame refresher (never "as we saw"):
  - the gadget: a board with an LED on an output pin and a button on an input pin;
  - the main loop toggled the LED "when enough time had passed", and a button press halved the delay;
  - a register is a memory address whose bits control hardware;
  - an interrupt is the hardware calling a function of yours when something happens.
- Interrupt rate vs blink rate: blinking at 10 Hz means on and off ten times a second, so 20 toggles a second. The source makes this step explicitly later (p. 127, "interrupting at 20 Hz"); the video says it here, once, and uses "interrupt frequency = 2 × blink rate" throughout: 6.5 → 13 Hz, 8.5 → 17 Hz, 10 → 20 Hz.

**How it plays in the video:**
- **Refresher (one frame):** the board. Slate microcontroller, a copper pin to a blue LED, another copper pin to a button. A blue code card with the old main loop (`if enough time has passed, toggle LED`). Beside it, a lilac register row (*a register: an address whose bits drive the hardware*) and a rose arrow from a pin to a small function box (*an interrupt: the hardware calls your code*). Voice: "Here's where we are. A small board, an LED, a button. The main loop toggles the LED whenever it gets around to it, and the button makes it blink faster."
- **The hook:** a flat marketing icon slides in holding a card: *6.5 Hz · 8.5 Hz · 10 Hz, precisely.* The LED on screen blinks unevenly, its gold trace on a small scope panel wobbling. "'Whenever it gets around to it' isn't good enough any more. Marketing wants three exact blink rates, and for the first time, the software has to keep time."
- Under the card, the doubling appears in gold: *10 Hz blink = 20 toggles a second.* "One blink is an on and an off, so a 10 Hz blink means 20 toggles a second. Hold on to that 20."
- Title card: **Divide by 200,000** · Purpose-Built · video 9 of 11.

**Terms introduced:** blink rate vs toggle (interrupt) rate.

---

### 9.2 Where the time comes from *[pp. 126–127]*

**What the source covers:**
- A timer is a counter that accumulates clock ticks. The more deterministic the master clock, the more precise the timer. Timers run in the silicon, independently of the software, without slowing the code down.
- The timer's clock input may be the processor (system, master) clock or another subsystem's clock, e.g. a peripheral clock.
- **System statistics** sidebar: engineers describe a system by vendor, processor (and core), bits per instruction and system clock, e.g. "STM32F103 (Cortex-M3), 32-bit, 72 MHz", "Texas Instruments MSP430 G2201, 16-bit, 16 MHz", "Atmel ATtiny45, 8-bit, 4 MHz". The clock figure is the theoretical instruction rate; real performance can be slower (memory can't keep up) or faster (features that bypass overhead). The system clock isn't the board's oscillator: a **PLL** (phase-locked loop) multiplies a slow, cheap, low-power oscillator up to a faster processor clock, so PLLs are everywhere. Many small microcontrollers use an internal **RC oscillator**: easy for the hardware designer, but inaccurate; drift can cause errors in communication and real-time work.
- The worked example: a 4 MHz clock and a 20 Hz goal means dividing by **200,000**. The chip has two 8-bit timers and a 16-bit timer, and none counts that high. The fix is the **prescaler**, which divides the clock before the counter sees it.

**Check:**
- 4,000,000 / 20 = 200,000. ✓
- 200,000 > 255 (8-bit maximum) and > 65,535 (16-bit maximum), so no timer can count it directly. ✓ (The source says "neither timer" of three timers; the video says "none of them".)
- "Phase lock loop" is usually written phase-locked loop; the video uses "phase-locked loop".
- The chip's figures (4 MHz, which timers it has, a 10-bit prescaler on p. 132) are datasheet claims that can't be checked by reading these pages. The video states them as the example's setup ("our example chip: 8-bit, 4 MHz, an 8-bit timer and a 16-bit timer, a 10-bit prescaler") and doesn't attach them to a part number. See Open choices.
- Leave out: the "faster if you can bypass overhead" aside (it needs cache and pipeline background this series doesn't give).

**How it plays in the video:**
- **A timer is a counter:** a gold clock line ticks along the bottom of a scope panel; above it, a lilac 8-bit row counts up in binary, one step per tick. Small slate caption: *runs in the silicon, beside your code, not in it.* "A timer is just a counter fed by a clock. It runs in hardware, so counting costs your code nothing. Its precision is only as good as the clock feeding it."
- **Where the clock comes from:** a slate oscillator can on the board, copper trace into the chip. Inside the chip a slate PLL box multiplies the gold wave (*8 MHz in, 72 MHz out*, labelled as an illustration) and the fast wave fans out to the core and to the timers. A second variant drops in: no can, a small *internal RC* block with a wave that slowly drifts against a faint reference grid. "Most chips multiply a slow, cheap crystal up with a phase-locked loop. Many small ones skip the crystal and use an internal RC oscillator: cheaper, but it drifts, and drift becomes error in anything timed."
- **The shorthand:** three stat lines type out in mono, the way engineers say them: `STM32F103 (Cortex-M3), 32-bit, 72 MHz` · `MSP430G2201, 16-bit, 16 MHz` · `our example chip, 8-bit, 4 MHz`. The last one stays and becomes the header of every math frame that follows.
- **The problem in one line:** `4,000,000 Hz ÷ 20 Hz = 200,000`. Beside it, two lilac counter rows fill and overflow: 8-bit tops out at `255`, 16-bit at `65,535`. Both turn red against 200,000. "We need to count to two hundred thousand. Our biggest timer counts to sixty-five thousand. The chip designers saw this coming."

**Terms introduced:** timer, clock input, system clock, peripheral clock, PLL (phase-locked loop), RC oscillator, drift.

---

### 9.3 Timer pieces *[pp. 127–129]*

**What the source covers:**
- The **prescaler** divides the clock so the counter increments more slowly. Warning: many prescaler registers are zero-based, so to divide by 2 you write 1. Check your manual.
- Figure 4-8: the system clock; the prescaled clock with prescale = 2 (half as fast); the timer counting 0, 1, 2, 3, 4, 5; with compare = 3, the match is False, False, False, True, False, False; with compare = 3 and reset, the timer counts 0, 1, 2, 3, 0, 1 and the match is True at 3. On a match the timer either keeps counting or resets, depending on the processor and configuration.
- The registers a timer usually has:
  - **timer counter**: ticks since the last reset;
  - **compare** (capture compare, match) **register**: when the counter equals it, an action happens; there may be several per timer;
  - **action** (auto-reload) **register**: what happens on a match (or on overflow, for some timers). One or more of: interrupt; stop or continue counting; reload the counter; set an output pin high, low, toggle, or no change;
  - **clock configure register** (optional): which clock source; some timers take a clock from an input pin; count up or down (the examples count up);
  - **prescaler register**;
  - **control register**: starts the timer once configured, often resets it;
  - **interrupt register(s)**: enable, clear and check the status of each timer interrupt.
- Setup is processor-specific and names differ; a good way to learn is to walk through the vendor's sample code line by line with the datasheet open.
- Note: some timers act only on overflow, an implicit match at 2^bits − 1 (255 for 8 bits). Tweaking the prescaler makes most values reachable without much error.

**Check:**
- Figure 4-8 read from the rendered page: 12 system-clock cycles, 6 prescaled cycles, timer values 0–5 one per prescaled cycle. In the reset row the timer shows 3 for a full prescaled cycle, then 0. So from one match to the next is 4 counts (0, 1, 2, 3) × 2 system ticks = **8 system-clock ticks**, not 6 (2 × 3). **Pause beat 1 answer: 8.**
- That off-by-one matters for every number later. In the formula `clockIn / (prescaler × compare)`, "prescaler" and "compare" are **divide-by amounts**: the number of input ticks per output tick. A timer that counts from 0 and resets on a match at N divides by N + 1, so the register holds one less than the divide-by amount. This is the same point as the source's zero-based warning, extended to the compare register. The video says it once here and then works in divide-by amounts. Whether a given timer's registers are zero-based is a datasheet question; the video says "check your manual", as the source does.
- The overflow note: the implicit match **value** is 255 for an 8-bit timer (2^8 − 1). ✓ An overflowing 8-bit timer wraps after 256 counts (0…255), so it divides by 256. Consistent with the line above.

**How it plays in the video:**
- **Redraw of the prescaler diagram, built lane by lane** on one scope panel with four gold lanes:
  1. *system clock*: 12 square-wave cycles;
  2. *prescaler = 2*: a second wave appears below, one cycle for every two above, faint dashed guides joining the edges;
  3. *timer*: lilac cells under the slow wave fill in 0, 1, 2, 3, 4, 5, one per slow cycle;
  4. *compare = 3*: a lilac `3` register sits at the left of the lane; a small comparator tick under each cell reads `≠ ≠ ≠ = ≠ ≠`, and the `=` cell flashes green.
  Voice: "The prescaler divides the clock before the counter sees it. The counter climbs. The compare register watches, and when they're equal, something happens."
- **Pause beat 1 (4 s countdown):** the third lane is replaced by *compare = 3, reset on match*: the cells read 0, 1, 2, 3, and the next cell is blank. On screen: *Prescaler 2, compare 3, reset on match. How many system-clock ticks from one match to the next?* Countdown ring top-right. Reveal: the blank cell fills `0`, then `1`; a gold bracket spans one match to the next and the system-clock ticks under it number themselves 1…8. Big **8**. "Not six. Eight. The counter visits 0, 1, 2 and 3: four counts, two clock ticks each. Counting from zero adds one."
- A gold footnote stays for the rest of the video: *In the math, prescaler and compare mean "divide by". A register that counts from 0 holds one less: divide by 1,000 ⇒ write 999. Check your manual.*
- **The register set,** drawn as a slate timer block on the board with lilac register rows stacked inside it, each lighting as it's named: `COUNTER` (ticks so far) · `COMPARE` (the target; two or three of them) · `ACTION` (what to do on a match) · `CLOCK` (which clock in) · `PRESCALER` · `CONTROL` (start, reset) · `INTERRUPT` (enable, clear, status). When `ACTION` lights, four chips fan out: rose *interrupt* · gold *stop / keep counting* · gold *reload* · copper *pin: high / low / toggle*. "Seven registers, and the one that does the work is the action. On a match, a timer can interrupt you, reset itself, or flip a pin with no code running at all."
- A grey strip: *Overflow-only timers: an implied match at 255 (8-bit), so they divide by 256.* And: *Names differ by vendor; read the vendor's sample code with the datasheet open.*

**Terms introduced:** prescaler, timer counter, compare (match) register, action (auto-reload) register, control register, timer interrupt, match, overflow, zero-based register, divide-by amount.

---

### 9.4 Doing the math: 20 Hz *[pp. 129–134]*

**What the source covers:**
- Frequency is the inverse of period (10 Hz ⇔ 0.1 s).
- The basic equation: `interruptFrequency = clockIn / (prescaler * compare)`. You know clockIn and the goal; adjusting prescaler and compare to get close enough is an optimisation problem.
- **Sidebar, "How many bits in that number?":** n bits hold 2^n values, so the maximum unsigned value is 2^n − 1; a signed 8-bit variable has 7 value bits, maximum 127, minimum −128. A table of 4, 7, 8, 10, 12, 15, 16, 24, 31, 32 bits; sometimes even 64 bits aren't enough (shuffling cards). Variables and registers have sizes, and the sizes matter.
- Constraints for the example: prescaler and compare are whole numbers; compare is 0–255 (8-bit timer); the prescaler is 10 bits, so at most 1,023; the prescaler isn't shared with other peripherals.
- **Minimum prescaler:** set compare to its maximum and solve: `4 MHz / (255 × 20 Hz) = 784.31`. Round up to 785: 19.98 Hz, error under 0.1%. Round down to 784: frequency above the goal; with compare 255, error 0.04%.
- **Better: factor.** `prescaler × compare = clockIn / interruptFrequency = 200,000 = 1,000 × 200`. This works only when the quotient is an integer whose factors fit the registers.
- Figure 4-9, a flowchart: Is clockIn/goal factorable into prescaler and compare? Yes ⇒ Done. No ⇒ determine min prescaler, round up ⇒ Does it fit the prescaler register? No ⇒ Exception. Yes ⇒ calculate compare, round to nearest ⇒ Is the error acceptable? Yes ⇒ Done. No ⇒ Would doubling the prescaler fit? Yes ⇒ multiply prescaler by 2, find compare, back to the error test. No ⇒ brute-force solution.

**Check:**
- 4,000,000 / (255 × 20) = 4,000,000 / 5,100 = **784.31**. ✓
- Prescaler 785, compare 255: 785 × 255 = 200,175; 4,000,000 / 200,175 = **19.983 Hz**; error 100 × 0.0175 / 20 = **0.087%** (under a tenth of a percent ✓).
- Prescaler 784, compare 255: 784 × 255 = 199,920; 4,000,000 / 199,920 = **20.008 Hz**; error **0.040%** ✓.
- **Correction:** the source says that after rounding the prescaler down "you may be able to decrease the compare register to get the timer to be about right". Decreasing compare *raises* the frequency, which is already above the goal. Bringing it down would need a larger compare, and 255 is the maximum. So 784/255 stays at +0.04%. The video shows both roundings and their errors, and leaves out the "decrease compare" advice.
- 1,000 × 200 = 200,000 ✓; 4,000,000 / 200,000 = **20.000 Hz exactly**. 1,000 ≤ 1,023 ✓, 200 ≤ 255 ✓. (Divide-by amounts; zero-based registers would hold 999 and 199.)
- Sidebar table, checked row by row: 2^4 = 16, 2^7 = 128, 2^8 = 256, 2^10 = 1,024, 2^12 = 4,096, 2^15 = 32,768, 2^16 = 65,536, 2^24 = 16,777,216, 2^31 = 2,147,483,648, 2^32 = 4,294,967,296, all ✓. **Correction:** the 24-bit row gives the maximum as "~1.6 million". 2^24 − 1 = 16,777,215, about **16.8 million**. Show the corrected value.
- The card-shuffling aside, checked: 52! ≈ 8.07 × 10^67 orderings; 2^64 ≈ 1.84 × 10^19; numbering every shuffle needs ⌈log2(52!)⌉ = 226 bits. Used as a one-line caption only.
- Leave out: the NP-complete warning box. It credits named people, which the series doesn't show. It also misleads here: with at most 1,023 prescaler values, trying them all takes about a thousand divisions, as §9.5 shows. Also leave out the pointer to online calculators.

**How it plays in the video:**
- **The equation, as a machine:** a gold `clockIn` wave (*4 MHz*) enters a lilac `÷ prescaler` box, then a lilac `÷ compare` box, and leaves as a slow rose pulse train labelled `interruptFrequency`. Under it, the formula in mono: `interruptFrequency = clockIn / (prescaler × compare)`. "Two dividers in a row. Pick the two numbers, and the product sets your frequency."
- **Sizes matter (sidebar, one frame):** a ladder of lilac bit rows, growing to the right: 8 bits `0…255`, 10 bits `0…1,023` (tag: *our prescaler*), 16 bits `0…65,535` (tag: *our big timer*), 24 bits `0…16,777,215` (*≈ 16.8 million*), 32 bits `0…4,294,967,295`. A signed 8-bit row shows its top bit in rose: `−128…127`. A small card icon in the corner: *a shuffled deck has ≈ 8 × 10^67 orders; 64 bits count only ≈ 1.8 × 10^19.* "Memorise a few powers of two. Every register has a size, and the size is a hard wall."
- **The constraints,** three lilac cards: *whole numbers* · *compare ≤ 255* · *prescaler ≤ 1,023*.
- **The minimum prescaler:** compare pinned at `255`; `4,000,000 / (255 × 20) = 784.31`. The number line between 784 and 785, a gold marker at .31. Two arrows: round up `785 × 255 ⇒ 19.983 Hz, −0.087%`; round down `784 × 255 ⇒ 20.008 Hz, +0.040%`. "Close, but neither is exact, and you can't round compare up past 255."
- **Factor instead:** `prescaler × compare = 4,000,000 / 20 = 200,000`. The number splits, like a factor tree, into `1,000 × 200`; each lands in its lilac register (*1,000 fits in 10 bits; 200 fits in 8*). Green ✓ `20.000 Hz, 0% error`. "When the division comes out whole and splits into pieces that fit, you're done."
- **The flowchart,** redrawn in teal decision pills and blue step boxes, built top to bottom as the voice walks it: *factorable? ⇒ done* · *minimum prescaler, round up* · *fits? no ⇒ exception* · *compare, round to nearest* · *error OK? ⇒ done* · *double the prescaler, if it fits* · *otherwise, brute force*. The 20 Hz path lights green along the first arrow and stops at *Done*. The flowchart shrinks to the corner and stays there for the next two sections, lighting the path each case takes.

**Terms introduced:** interrupt frequency, minimum prescaler, error (percent), factoring the divisor.

---

### 9.5 A difficult goal: 17 Hz *[pp. 134–135]*

**What the source covers:**
- 8.5 Hz blink ⇒ 17 Hz interrupt. `4 MHz / 17 Hz = 235,294.1`: no clean factors.
- The minimum prescaler (923) fits the 10-bit register. Error formula: `error = 100 × (goal − actual) / goal`. Minimum prescaler: 0.03%.
- Maximum prescaler 1,023: compare 230, error "less than 0.02%".
- For larger timers, a doubling search: start at the minimum prescaler, double, check ±1 for the closest whole compare, repeat. Here doubling doesn't fit in 10 bits.
- Brute force (a script, MATLAB or Excel): for every prescaler in range, compute compare, round, compute the actual frequency and error; keep the best. Result: prescaler 997, compare 236, error 0.0009%. It gives the smallest error but costs the most developer time; decide what error you can live with.
- A worked procedure: min and max prescaler, then one sample row of the loop.

**Check:**
- 4,000,000 / 17 = **235,294.12** ✓.
- Minimum prescaler: 4,000,000 / (17 × 255) = 4,000,000 / 4,335 = **922.72** ⇒ round up to **923** (the flowchart's rule; the text says 923 ✓). Compare: 4,000,000 / (17 × 923) = 254.92 ⇒ **255**. Actual 4,000,000 / (923 × 255) = 4,000,000 / 235,365 = **16.9949 Hz**; error **0.030%** ✓.
- Maximum prescaler 1,023: compare 4,000,000 / (17 × 1,023) = 230.004 ⇒ **230**. Actual 4,000,000 / 235,290 = **17.0003 Hz**; error **0.0018%**. **Correction:** the source says "less than 0.02%". True, but ten times too loose: it is about **0.002%**. Show 0.002%.
- Doubling: 923 × 2 = 1,846 > 1,023 ✓, so the doubling branch is closed.
- Brute force over prescalers 923…1,023 (101 values), compare rounded to nearest, redone with a calculator. Best is **997 × 236** = 235,292 ⇒ 4,000,000 / 235,292 = **17.00015 Hz**, error **0.0009%** ✓. Runners-up: 930 × 253 and 1,023 × 230 (both 235,290, 0.0018%), then 945 × 249 (0.0046%). 997 × 236 is the closest product to 235,294.1 (off by 2.1).
- **Corrections to the worked procedure (p. 135):**
  1. maxPrescaler's formula is labelled `goalFrequency × maxCompare` but uses compare = 1 (the minimum, as the text says). Label it `minCompare = 1`.
  2. minPrescaler is given as `= 922`; it is 922.72, which the flowchart rounds up to 923. The loop's range is shown as 923…1,023. (922 with compare 255 also fits after rounding, at 0.078%, and doesn't change the best answer.)
  3. The sample compare is written `4 MHz / (20 Hz × 922) = 255.2`. The 20 Hz should be 17 Hz: 4,000,000 / (17 × 922) = 255.2 ✓, whereas 4,000,000 / (20 × 922) = 216.9.
  4. The sample frequency is written `4 mHz / (923 × 255) = 17.013 Hz`. "mHz" should be MHz. 17.013 Hz belongs to 922 × 255 (4,000,000 / 235,110 = 17.0133); 923 × 255 gives 16.995 Hz. The stated 0.08% error matches 922 × 255 (0.078%).
  5. The two error formulas differ: the text's is signed, the procedure's uses abs. Use `error % = 100 × |goal − actual| / goal` throughout.
- On screen, the sample row uses prescaler 923: compare 254.92 ⇒ 255 ⇒ 16.995 Hz ⇒ 0.030%. It matches the "minimum prescaler" line, so the viewer sees one consistent number.
- The video never says "brute force is slow". It's about a hundred divisions; the cost the source names is developer time.

**How it plays in the video:**
- **No clean split:** `4,000,000 / 17 = 235,294.1…`. The factor tree from §9.4 tries to split it and the branches crumble. On the corner flowchart, the *factorable?* pill turns red and the path moves down. "Eight and a half hertz. Seventeen interrupts a second. And two hundred thirty-five thousand point one doesn't factor."
- **Two ends of the range:** a horizontal gold ruler of prescaler values from `923` to `1,023`. At the left end a lilac pair `923 × 255` with `16.995 Hz · 0.030%`. At the right end `1,023 × 230` with `17.0003 Hz · 0.002%`. The error formula sits above in mono: `error % = 100 × |goal − actual| / goal`. "The smallest prescaler that fits gets within three hundredths of a percent. The largest does better: two thousandths."
- **Doubling is closed:** a ghost arrow from 923 to `1,846` runs off the end of the ruler into a red wall marked `1,023`. The *double it?* pill on the corner flowchart turns red; the path ends at *brute force*.
- **Brute force, as a sweep:** a small blue loop card:
  ```
  for prescaler in 923 … 1,023:
      compare = round(4,000,000 / (17 × prescaler))
      actual  = 4,000,000 / (prescaler × compare)
      keep the smallest |17 − actual|
  ```
  A gold cursor sweeps the ruler; above it, a bar for each prescaler shows its error, most tall, a few short. The shortest bar lights green at `997`: `997 × 236 = 235,292 ⇒ 17.00015 Hz · 0.0009%`. "A hundred and one tries, and the best pair lands within nine ten-thousandths of a percent. That's the smallest error there is. It also cost you a script."
- A grey closing line: *Decide what error you can live with, then stop.*

**Terms introduced:** maximum prescaler, doubling search, brute-force search.

---

### 9.6 A long wait between ticks: 13 Hz *[p. 135]*

**What the source covers:**
- 6.5 Hz blink ⇒ 13 Hz interrupt. The minimum prescaler needs more than 10 bits, so the 8-bit timer can't do it: the flowchart's *Exception*.
- Simplest fix: a larger timer. The 16-bit timer's compare goes to 65,535, so a smaller prescaler works.
- If there's no larger timer: disconnect the pin from the timer, interrupt when the timer expires, and count in the interrupt; act when the count is large enough. E.g. a 26 Hz timer, toggling the LED every other interrupt, gives 13 Hz. Less precise, because other interrupts can delay this one.

**Check:**
- 4,000,000 / 13 = **307,692.3**. Minimum prescaler on the 8-bit timer: 307,692.3 / 255 = **1,206.6** > 1,023 ✓ (needs 11 bits).
- 16-bit timer (the source gives no numbers; worked here with the flowchart's method): minimum prescaler 307,692.3 / 65,535 = 4.695 ⇒ **5**; compare 307,692.3 / 5 = 61,538.46 ⇒ **61,538** (≤ 65,535 ✓). Actual 4,000,000 / 307,690 = **13.0001 Hz**, error **0.0008%**.
- 26 Hz on the 8-bit timer (no numbers in the source; worked here): 4,000,000 / 26 = 153,846.15. Minimum prescaler 603.3 ⇒ 604 with compare 255: 25.971 Hz, 0.11%. Brute force over 604…1,023 finds **666 × 231** = 153,846 ⇒ **26.00003 Hz**, error **0.0001%** (666 ≤ 1,023 ✓, 231 ≤ 255 ✓). Toggling every other interrupt ⇒ 13.00001 toggles a second ⇒ a 6.5 Hz blink.
- "Less precise": the average rate is the timer's; what suffers is when each toggle happens, since the interrupt can be held up. The video says it that way ("a toggle can land late") and doesn't put a number on it.

**How it plays in the video:**
- **Exception:** `4,000,000 / (13 × 255) = 1,206.6`. A lilac 10-bit prescaler row, all ten cells filled (`1,023`), and the value bursts out of its left end into an eleventh, red cell. The corner flowchart's *fits?* pill goes red and lights *Exception*. "Six and a half hertz is too slow for this timer. We'd need a prescaler of twelve hundred, and ours stops at 1,023."
- **Fix 1, a bigger timer:** the 8-bit counter row slides away; a 16-bit row slides in, `0…65,535`. The flowchart re-runs on it: `prescaler 5 × compare 61,538 ⇒ 13.0001 Hz · 0.0008%`, green ✓. "If you have a bigger counter, use it. The compare does the heavy lifting, and the prescaler drops to five."
- **Fix 2, count in software:** the copper line from timer to LED pin is cut (a small gap with a slate *disconnected* tag). A rose interrupt line now runs from the timer to a small rose ISR card:
  ```c
  timer interrupt (26 Hz):
      count = count + 1
      if count is 2: toggle LED, count = 0
  ```
  The timer's caption reads `666 × 231 ⇒ 26.00003 Hz`. On the scope, the rose interrupt ticks at 26 Hz and the gold LED trace toggles on every second tick. A second rose interrupt from elsewhere arrives just before one tick and nudges that toggle a hair late, the edge drawn slightly smeared. "Twenty-six interrupts a second, act on every other one. It works on the small timer, but now software is in the loop, and software can be kept waiting."

**Terms introduced:** timer exception (prescaler doesn't fit), counting interrupts in software.

---

### 9.7 Using the timer *[p. 136]*

**What the source covers:**
- Once the settings are found, the hard part is over. Remaining steps:
  1. Remove the LED toggle from the main loop; main now only cycles through a set of prescaler and compare values when the button is pressed.
  2. Write the interrupt handler that toggles the LED.
  3. Configure the pin. Some processors connect any timer to any output; others allow a timer to drive a pin only with special settings. If the timer can't drive the pin, the interrupt handler toggles just that pin.
  4. Configure the timer settings and start it.

**Check:**
- The three settings, gathered from §9.4–§9.6 (divide-by amounts, 4 MHz clock):

  | blink | interrupt | timer | prescaler | compare | actual | error |
  |---|---|---|---|---|---|---|
  | 10 Hz | 20 Hz | 8-bit | 1,000 | 200 | 20.000 Hz | 0% |
  | 8.5 Hz | 17 Hz | 8-bit | 997 | 236 | 17.00015 Hz | 0.0009% |
  | 6.5 Hz | 13 Hz | 16-bit | 5 | 61,538 | 13.0001 Hz | 0.0008% |

  The 13 Hz row needs the bigger timer; the 8-bit alternative is 666 × 231 at 26 Hz with a count of 2 (§9.6). Every value was recomputed above.
- Step 1 and step 2 together read slightly oddly in the source: "main loop needs only a set of prescaler and compare registers to cycle through". The video says "a table of settings".

**How it plays in the video:**
- **The new main loop:** the old blue loop card from the cold open; the line `toggle LED` lifts out and moves into a rose ISR card (`timer interrupt: toggle LED`). What's left in main is short: `if button pressed: load next timer setting`. Next to it, the settings table above, as a lilac three-row card; a cursor steps through the rows on each button press, and the scope's gold LED trace changes rate with no wobble. "Main doesn't blink the LED any more. It picks a row from a table and writes two registers. The timer does the timing."
- **Four steps,** ticked off in a column: *remove the toggle from main* · *write the interrupt handler* · *connect the pin* (a copper pin with a small slate note: *some timers can drive any pin; some only special ones; otherwise the handler toggles it*) · *configure and start the timer*.

**Terms introduced:** none new.

---

### 9.8 Pulse-width modulation *[pp. 136–138]*

**What the source covers:**
- Market research: the LED is blindingly bright. Marketing wants brightness settings of 100%, 80%, 70% and 50%, chosen with the button.
- **PWM** sets how long a pin stays high or low before toggling, continuously and fast: "on the order of milliseconds (or hundreds of Hz)". It drives motors (with extra hardware) and LEDs (none needed); a cheap filter smooths a PWM output to its average. An LED's brightness follows the share of each cycle it is on.
- A plain timer output is 50% high, 50% low: a **50% duty cycle**. PWM varies the width. 100% is always on (an output held high); 0% is held low. The duty cycle is the signal's average. Figure 4-10: 20%, 50% and 80% waveforms with dashed average lines; below, a switching clock and a sawtooth timer count.
- **PWM from interrupts:** with the 20 Hz timer (compare 200), 80% on means ping-ponging between two interrupts: (1) LED on, compare = 160 (80% of 200), reset; (2) LED off, compare = 40 (20% of 200), reset. At 20 Hz it looks like quick flashes, not dimming; faster looks dimmer but means more interrupts.
- **PWM in hardware:** many timers have several compare registers with separate actions. Compare A (100) sets the switching frequency: on a match the timer resets and the LED turns on. Compare B (80) sets the duty cycle: on a match the LED turns off and the timer keeps counting.
- Which pins can be PWM outputs depends on the processor, often a subset of the timer-output pins; the PWM chapter of the manual may be separate; there are PWM configurations for particular uses (motors are finicky).
- Once set up, the code only changes the duty cycle on a button press; main never touches the LED.
- Other uses: a "snoring" fade by stepping the duty cycle; tricolour LEDs mixed into a palette.

**Check:**
- Ping-pong: 160 + 40 = 200 ticks per on-off cycle; 160 / 200 = 80% ✓. At the 20 Hz setting (1,000 × 200, so 4,000 ticks a second), one on-off cycle is 200 ticks = 50 ms ⇒ 20 flashes a second, on for 40 ms and off for 10 ms. (The earlier 50% blink was 200 on + 200 off = 10 Hz.) **Pause beat 2 answer: 160, then 40.**
- Hardware PWM, read from the rendered figure: the switching clock is numbered 1…10 per period; the counter rises as a sawtooth; *Timer = compare reg B: set signal low, continue counting* at 8; *Timer = compare reg A: set signal high, reset counter* at the top. 8 of 10 ⇒ 80%, consistent with the text's A = 100, B = 80 ✓. (The figure and text agree on which register does what.)
- Brightness settings with A = 100: B = **80, 70, 50** for 80%, 70%, 50%. 100% is "always on, like a high output pin" (source's own wording); the video says that, not "B = 100", because what B = A does at the edge is timer-specific.
- Switching frequency, our own illustration (not in the source): with the 4 MHz clock, prescaler 200 and A = 100 give 4,000,000 / (200 × 100) = **200 Hz**, a 5 ms period, inside the source's "hundreds of Hz". 200 ≤ 1,023 ✓. Shown as *for example*.
- Leave out: the smoothing filter for analogue output and the motor PWM variants (each needs hardware background beyond this video); named in one line only.

**How it plays in the video:**
- **The ask:** the flat marketing icon squints at the LED, a hand over its eyes. Card: *100% · 80% · 70% · 50%*. "Too bright. Marketing wants four brightness levels. An output pin has two levels, on and off. So: switch it fast, and choose how long it stays on."
- **Duty cycle, redrawn from the PWM figure:** a scope panel with three gold lanes, built one at a time: 20%, 50%, 80%, three periods each, the high share of each period shaded. A dashed gold average line settles at 20%, 50% and 80% of the height. To the right, the blue LED glows at three brightnesses. "The share of each period spent high is the duty cycle, and it's also the average. An LED's brightness follows the average. 0% is a pin held low; 100% is a pin held high."
- **Pause beat 2 (4 s countdown):** the 20 Hz timer card from §9.7 (`compare = 200`), a rose ISR card with two blank slots:
  ```c
  timer interrupt 1:  LED on;  compare = ___;  reset timer
  timer interrupt 2:  LED off; compare = ___;  reset timer
  ```
  On screen: *Keep the same 200-tick cycle, with the LED on 80% of it. What goes in each blank?* Countdown ring top-right. Reveal: `160` and `40` drop in; the gold trace below draws 160 ticks high, 40 low, a bracket over both reading `200 ticks = 50 ms`. "One-sixty, then forty. The two halves still add to 200, so the cycle stays 50 milliseconds."
- **Too slow:** the LED on screen visibly flickers at that rate, 20 flashes a second. Then the cycle shortens and the flicker blurs into a steady dim glow, while a rose interrupt counter in the corner spins faster and faster. "At twenty a second you see flashes. Go faster and it looks dim, but every cycle costs two interrupts. There's a better way."
- **Hardware PWM, redrawn from the figure's lower half:** a gold sawtooth climbs from 0. A lilac `B = 80` line crosses it: at the crossing the gold output lane drops low (*set low, keep counting*). A lilac `A = 100` line at the top: at that crossing the sawtooth snaps back to 0 and the output goes high (*set high, reset*). Three periods run. Gold caption under the panel, marked *for example*: `4 MHz ÷ (200 × 100) = 200 Hz switching`. "Compare A sets how often the cycle repeats. Compare B sets where in the cycle the pin goes low. The timer does both, with no interrupts at all."
- **The button now:** a lilac `B` register; each button press writes the next value, `80 → 70 → 50`, plus *100%: pin held on*; the B line on the sawtooth slides down and the LED dims in steps. "Once PWM is set up, a button press writes one number. Main never touches the LED."
- A small closing strip: *PWM-capable pins are usually a subset of timer pins · motors need their own flavour of PWM.* Two short demos: the LED breathing in and out as B ramps up and down (*the "snoring" fade*); a tricolour LED mixing three duty cycles into a teal glow.

**Terms introduced:** pulse-width modulation (PWM), duty cycle, switching frequency (period), compare register A / B, average value.

---

### 9.9 Shipping the product *[pp. 137–140]*

**What the source covers:**
- Marketing picks a blue LED, an 8 Hz blink and 100% brightness, and wants to ship as soon as the parameters are set.
- But what does the code look like now? Is the timer interrupt still there alongside PWM? At 100% the PWM code isn't needed; the button code can go; choosing an LED at runtime is no longer needed; the old board can be forgotten. Before freezing, untangle the spaghetti.
- Prototypes help define the goal, especially for people who can't picture the product. But unneeded code clutters the codebase, and commented-out code is worse. Trust version control: tag, branch or release a development version internally so removed features can be found again.
- Figure 4-11. Left, the prototype: Main, Init, I/O mapping (with V1 and V2), LED, Button, LED timer, LED PWM, I/O pin handler, Processor HAL, all loose. Right, the shipped design: Main → LED timer, which uses I/O mapping (V1, V2) and Processor HAL.
- The harder call is **dependency injection**: it keeps flexibility, but once a specific timer must be tied to a specific pin, the configuration is processor-dependent and rigid, and making it flexible means a file that handles every contingency. The choice made here: more readable files, even at the cost of a few initial bugs. Either option is respectable.
- Keep the I/O mapping header, old board included: it's cheap (a separate file, no processor cycles), and embedded engineers tend to end up with the oldest hardware ("karmic payback").
- The prototype code wasn't wasted: it served marketing and taught you things, and the final code can be clean *because* you explored. Trust your future self to write it again if needed.

**Check:**
- **Pause beat 3:** 8 Hz blink ⇒ 16 Hz interrupt. 4,000,000 / 16 = **250,000**, a whole number ✓. Minimum prescaler 250,000 / 255 = 980.4 ⇒ any prescaler from 981 to 1,023 that divides 250,000 exactly. 250,000 = 2^4 × 5^6; its only divisor in 981…1,023 is **1,000**. So **prescaler 1,000 × compare 250**: 1,000 ≤ 1,023 ✓, 250 ≤ 255 ✓, exactly 16.000 Hz, 0% error. The answer is unique within the constraints. (This calculation is ours; the source only names the 8 Hz choice.)
- 8 Hz wasn't one of the three rates offered (6.5, 8.5, 10 Hz). The source doesn't remark on it; the video can, with a straight face.
- The dependency-injection refresher (needed for the decision): the LED code doesn't own its pin; the main code hands it an "I/O pin handler" that knows which pin to drive and how. The same LED code can then drive any LED. It costs RAM and adds complexity. Said in one sentence, not "as we saw".
- The figure's two sides, read from the rendered page: the left has 9 module boxes plus V1/V2; the right has 4 boxes plus V1/V2. The dropped modules: Init, LED, Button, LED PWM, I/O pin handler. Init's fate isn't discussed in the text; the video just shows the right side as drawn.
- Leave out the first-person framing of the decision ("I chose…"). The video states it as a trade-off and gives the choice as one reasonable answer.

**How it plays in the video:**
- **The final spec:** marketing's card: *blue · 8 Hz · 100%*. A small rose *?* by "8 Hz", since it wasn't on the list. "Marketing has decided. Blue, eight hertz, full brightness. Yes, eight. It wasn't one of the options."
- **Pause beat 3 (4 s countdown):** the header card (*4 MHz clock · compare ≤ 255 · prescaler ≤ 1,023*) and the formula. On screen: *An 8 Hz blink. Find a prescaler and compare.* Countdown ring top-right. Reveal, step by step: `8 Hz blink ⇒ 16 Hz interrupt` · `4,000,000 / 16 = 250,000` · the factor tree splits it into `1,000 × 250` · both drop into their lilac registers with green ✓ · `16.000 Hz, 0% error`. Gold footnote reminder: *zero-based registers: 999 and 249.* "Double the blink rate first. Two hundred fifty thousand splits cleanly into a thousand times two-fifty, and both fit. Exact."
- **Spaghetti, redrawn from the comparison figure:** the left half fills with loose blue module boxes, slightly askew, connected by tangled faint lines: Main, Init, I/O mapping (with V1 and V2 tabs), LED, Button, LED timer, LED PWM, I/O pin handler, Processor HAL. "Here's what the prototypes left behind." Boxes that aren't needed fade and fall into a slate *version control* drawer at the bottom, each with a small tag: LED PWM (*100% needs no PWM*), Button (*nothing to choose*), I/O pin handler (*the LED never changes*). The remaining boxes slide into a tidy tree on the right: blue Main ⇒ blue LED timer ⇒ teal I/O mapping (V1, V2) and teal Processor HAL over a slate chip. "The shipped design keeps four boxes. Everything else goes into version control, tagged, where you can find it again."
- **Commented-out code:** a quick blue code card with a block of greyed `//` lines, struck through. Caption: *commented-out code tells the next person nothing about why.* "Don't leave it commented out. Delete it, and trust the history."
- **The hard call:** a teal *injected I/O handler* plug beside the LED timer box, on a balance. One pan: *flexible later*. The other: *a timer is wired to one pin anyway · a config file for every case · harder to read*. The balance tips to *readable files*, with a small grey note: *either choice is defensible*. "Dependency injection kept the LED code flexible. Once the timer is tied to one pin, that flexibility costs more than it gives. Here, readable files won."
- **What stays:** the I/O mapping box with its V1 tab glowing. Caption: *costs nothing at run time; you'll inherit the old board.* "The old board's pin map stays. It's one header, it costs no cycles, and embedded engineers always end up with the oldest hardware."
- Closing line over the clean tree: "The prototype code wasn't wasted. It's why the final code can be this small."

**Terms introduced:** prototype code vs shipping code, version control tag/branch.

---

### 9.10 Outro *[p. 140]*

**What the source covers:**
- The end-of-chapter question, "waiting for a register to change": what's wrong with
  ```c
  void IOWaitForRegChange(unsigned int* reg, unsigned int bitmask){
    unsigned int orig = *reg & bitmask;
    while (orig == (*reg & bitmask)) { /* do nothing */ ; }
  }
  ```
  Distractions: no comment block; waits forever without a timeout. Hints: the function never returns even though a scope shows the register changing; it's compiled with optimisations on. The single correct answer: the `volatile` keyword is missing.

**Check:**
- The code reads correctly as C apart from the missing qualifier: it masks the register once, then spins until the masked value differs. Without `volatile`, the compiler may assume nothing in the empty loop changes `*reg`, read it once, and spin on that copy forever. The fix is `volatile unsigned int* reg`. The explanation is standard C, checkable by reading; the source states only the answer.
- Leave out the source's "similar in C, C++, and Java". In Java, `volatile` is about visibility between threads, not hardware registers; the video sticks to C.
- Framed as "Here's a question worth being able to answer", with no countdown ring (the part already has three pause beats) but a held beat before the answer.

**How it plays in the video:**
- **The question:** the C code card, lilac gutter on the `*reg` lines. "Here's a question worth being able to answer. This function waits for a bit in a hardware register to change. What's wrong with it?" A held beat. Two grey ghost answers float up and fade: *no comment* · *no timeout*. "Fair points, but not the bug."
- **The clue:** a scope panel shows the register's bit going high (gold edge), while the function's loop arrow keeps circling. A slate tag: *optimisations on*. Then the reveal: the compiler is drawn as a slate box that lifts the read of `*reg` out of the loop; the loop spins on a stale copy. The fix types in, lilac: `volatile unsigned int* reg`. Caption: *`volatile`: this can change behind your back; read it every time.* "The compiler saw a loop that never changes `*reg`, so it read it once. `volatile` tells it the hardware can change that value at any moment."
- **Recap** as four short lines with colour chips, over the board with its timer block:
  1. gold: *A timer divides a clock: interrupt frequency = clock ÷ (prescaler × compare).*
  2. lilac: *Registers have sizes. Factor when you can, search when you can't, and use a bigger timer when nothing fits.*
  3. gold: *PWM: one compare sets the period, another sets the duty cycle, and the hardware does the switching.*
  4. blue: *Before shipping, prune the prototype into version control and keep what's cheap and likely to matter.*
- End card: *Purpose-Built · video 9 of 11*.

**Terms introduced:** `volatile`.

---

**Frame plan:**
- 9.1 Cold open — 2 (refresher; hook + title card)
- 9.2 Where the time comes from — 2
- 9.3 Timer pieces — 4 (pause beat 1)
- 9.4 Doing the math: 20 Hz — 4
- 9.5 A difficult goal: 17 Hz — 4
- 9.6 A long wait between ticks: 13 Hz — 2
- 9.7 Using the timer — 2
- 9.8 Pulse-width modulation — 5 (pause beat 2)
- 9.9 Shipping the product — 4 (pause beat 3)
- 9.10 Outro — 2 (the register question; recap + end card)
- **Total: 31 frames, ≈ 19 min**

**Corrections to the source:**
- After rounding the 20 Hz prescaler down to 784, "decrease the compare register" would raise the frequency further; it can't be fixed that way, since compare is already at its 255 maximum.
- With prescaler 1,023 and compare 230, the 17 Hz error is 0.0018% (≈ 0.002%), not "less than 0.02%".
- Brute-force procedure: maxPrescaler is labelled with maxCompare but uses compare = 1; minPrescaler is 922.72, which rounds up to 923, not "= 922"; the sample compare divides by 20 Hz instead of 17 Hz; "4mHz" should be 4 MHz; 17.013 Hz comes from 922 × 255, not 923 × 255 (that gives 16.995 Hz, 0.030%).
- The two error formulas disagree (signed vs abs); use the absolute value.
- Powers-of-two table: 2^24 − 1 is about 16.8 million, not "~1.6 million".
- Compare with reset counts 0…N, so it divides by N + 1: prescaler 2, compare 3 is 8 system ticks per match. The formula's "compare" is a divide-by amount, and the zero-based warning applies to compare as well as prescaler.
- Minor wording: "neither timer" (of three) ⇒ "none"; "phase lock loop" ⇒ phase-locked loop; `volatile` explained for C only (Java's differs).

**Open choices:**
- Title alternatives: "Prescaler and Compare"; "Seventeen Hertz, Nearly".
- The example chip. The source calls it the ATtiny45 with a 4 MHz clock, two 8-bit timers plus a 16-bit timer, and a free 10-bit prescaler (1…1,023). None of that can be checked from these pages. From general knowledge it doesn't match the part's datasheet: its timers are both 8-bit, and its prescalers come in fixed power-of-two steps. The outline therefore calls it "our example chip" and keeps the source's numbers as the setup. Name it as the source does, or keep it generic?
- The 13 Hz numbers on the 16-bit timer (5 × 61,538) and on the 8-bit timer at 26 Hz (666 × 231), the 8 Hz answer (1,000 × 250), and the 200 Hz PWM example are our own calculations with the source's method; the source gives no numbers there. OK to show?
- Pause beat 1 (8 ticks, not 6) teaches the off-by-one explicitly, which the source only hints at. If it seems too fiddly for the audience, swap it for "10 Hz blink: find prescaler and compare" (1,000 × 200). That swap moves the 20 Hz factoring from a demo to a viewer question.
- The interview question is in the outro without a countdown ring, to keep three pause beats. It could become a fourth beat instead.

---

## Part 10. What happens when an interrupt fires *[pp. 141–156]*

**Video:** "Save, Look Up, Call, Restore" — video 10 of 11 · ≈ 18 min · ≈ 30 frames · pause beats: 3 (§10.5 what share of a 30 MHz processor a 44,100 Hz interrupt eats at 335 cycles a go; §10.6 which vector-table address the processor reads for interrupt number 21; §10.7 what `a` and `b` hold after an interrupt lands in the middle of a non-reentrant `swap`)

No code was compiled or run. Every snippet below was read line by line, and every number the video shows was redone by hand. Scope ends at the first paragraph of "Restore the Context"; the rest of the return path (the special return instruction) and "Configuring Interrupts" belong to video 11. Two sidebars in the range are used because the main path leans on them: the stack (for saving the context) and indirect registers (for acknowledging an interrupt). The heap half of the stack sidebar is left out: the interrupt path never touches the heap, and the sidebar's heap paragraph has errors (see corrections).

### 10.1 Cold open *[pp. 141–143]*

**What the source covers:**
- Interrupts look scary: they swoop in from nowhere and change the flow of the code, they can safely call only some functions (usually not the debug ones), they must be fast (still sometimes written in assembly), and their bugs are hard to find because they happen asynchronously. But they aren't bogeymen: understand what happens when one occurs and they become a useful design tool.
- The chicken: a chain-reaction machine whose goal is to tell your software that something happened outside the normal flow. The chicken presses a button → the signal reaches the processor → the processor saves where it is and looks up what code to call → it calls that code, which does something small (sets a variable) → the interrupt ends and the processor goes back to where it was → the normal code carries on, but a variable has changed "seemingly from nowhere".
- The source's figure: a vertical chain Button → Processor → Vector table → Interrupt service routine → Event loop, each box with an example beside it (a chicken at a button; a 20-pin chip pinout; an assembly vector table `__vectors_table` with `DCD sfe(CSTACK)`, `Reset_Handler`, `NMI_Handler`, `HardFault_Handler`, `MemManage_Handler`, `BusFault_Handler`, `UsageFault_Handler`; a C handler `void EXTI4_IRQHandler(void) { Signal_Action(RED_BUTTON_PRESSED); EXTI_ClearITPendingBit(EXTI_Line4); }`; and a pseudo-code event loop `while (1) wait for action signal / run stateTable[currentState][action]`).

**Check:**
- The source calls the chain "a Rube Goldberg machine": that's a person's name. The voice says "a chain-reaction machine".
- The figure's pinout labels pin 2 as "3" (the left column reads 1, 3, 3, 4, …). Not redrawn: the video uses the series' generic board.
- The figure's handler and event loop are consistent with each other (the handler signals an action, the loop runs it from a state table). The handler also clears a pending bit, which the main text only gets to much later; that's kept for §10.8.

**How it plays in the video:**
- Dark ground, the slate board at centre with its copper pins. Top left, a flat chicken icon stands at a red button wired to one copper pin. Bottom right, a blue event loop ticks round: `while (1)` with a small arrow circling. "Your code is running in a loop. It has no idea a chicken exists."
- The chicken presses. A rose pulse runs down the wire into the board; the loop freezes mid-turn (a grey bookmark tab pops out of it), a rose arrow jumps to a short rose code card, one line runs (`gFeedChicken = TRUE;`, the lilac variable lighting up), and the arrow jumps back. The loop resumes; on its next turn it finds the variable set. "Something changed a variable, and your code never called anything. That's an interrupt."
- Title card: **Save, Look Up, Call, Restore** · Purpose-Built · video 10 of 11.

**Terms introduced:** interrupt (named), asynchronous.

---

### 10.2 What you need first *[refresher]*

**What the source covers:**
- The source asks the reader to keep two ideas in mind: processors and their interfaces are like software APIs (registers are the API), and function pointers aren't scary. Both were covered earlier in the source; the video restates them in one frame.

**Check:**
- Nothing to check; the refresher states only general C and the series' register model.

**How it plays in the video:**
- One frame, three tiles, each built in turn:
  1. **A register is an address.** A row of 8 lilac bit cells, numbered 7…0 from the left, sitting at an address; a C line `*REG |= 0x01;` sets bit 0. *Peripherals are controlled by reading and writing memory-mapped registers.*
  2. **A function pointer is a variable that holds a function's address.** A blue box `void (*handler)(void) = FeedTheChicken;` with a teal arrow from `handler` to the function; then `handler();` follows the arrow. *Call through it, and you call whatever it points at.*
  3. **The main loop.** The blue `while (1)` loop from the cold open, with a small caption: *most embedded programs are one loop that never ends; it checks for work and does it.*
- "Three ideas, and an interrupt is built from all of them."

**Terms introduced:** memory-mapped register, function pointer, main (event) loop (all as refreshers).

---

### 10.3 Five steps from a button to a variable *[pp. 143]*

**What the source covers:**
- What happens when an interrupt occurs, in five steps:
  1. An **interrupt request (IRQ)** happens inside the processor, triggered by an external component, the software or a fault.
  2. The processor **saves the context**: where it was, and its working values.
  3. The processor finds the function for this interrupt in the **vector table**.
  4. That callback runs: the **interrupt service routine** (ISR, or interrupt handler).
  5. The processor **restores the context** and returns to where it was; the program continues.
- The example processor is the STM32F103, "middle-of-the-road" in interrupt-handling complexity (an ATtiny AVR is simpler, an MSP430 more complex).

**Check:**
- The source's step 2 says the context includes "the local variables". Its own later text (p. 148) says the context is the program counter and a subset of the registers. The video says "where it was and the registers it was using", which matches the later, more precise statement.

**How it plays in the video:**
- The chicken chain from the cold open is redrawn as a horizontal strip of five rose-numbered stations, each lighting as the voice names it: **IRQ** (a rose lightning tick on a copper pin) → **save** (a bookmark dropping onto a stack) → **look up** (a table with one row lit) → **call** (a rose code card) → **restore** (the bookmark lifting off, the arrow returning). The title's four words appear under stations 2–5. "Every interrupt, on every processor, goes through these five steps. The rest of this video takes them one at a time."
- A small slate chip label in the corner: *example processor: STM32F103*, with two grey tags either side, *simpler: ATtiny* · *more complex: MSP430*. "The details differ by processor. We'll use one that sits in the middle."

**Terms introduced:** interrupt request (IRQ), context, vector table, interrupt service routine (ISR) / interrupt handler.

---

### 10.4 An IRQ happens *[pp. 143–144]*

**What the source covers:**
- **Two kinds.** Most interrupts are like small high-priority tasks: the ISR runs, the processor restores the context and carries on as though nothing happened (input lines, communication, timers, ADCs). Others are like exceptions: system faults that never return to normal execution (a memory error, divide by zero, an invalid instruction, brownout, meaning the supply voltage is too low to run properly). These usually put the system into an infinite loop or reset it. Most interrupts you handle are task-like, and let the processor run several tasks seemingly in parallel.
- **Who turned it on.** Usually you configured the interrupt. If not, the vendor's startup code did: it sets up default interrupts (usually the fault ones) and the system clocks. What can trigger an interrupt depends on the processor; the user manual is critical.
- **Nonmaskable interrupts (NMIs)** can't be disabled. Processor faults are one form. Often one I/O pin can be linked to an NMI, usually for an "on" button. NMIs must be handled immediately, even in critical sections.
- **Priority.** The chicken's button is for when a fox is spotted (inform the farmer); a timer interrupt feeds the chicken. If both fire at the same instant, the fox wins. Some processors fix priority by peripheral (timer 1 above timer 2 above timer 3); others let you set it per interrupt.
- **Nested interrupts.** Some processors let a higher-priority interrupt interrupt a running ISR. Powerful, but likely to cause unneeded complexity. Unless nesting solves a clear problem, it's customary to disable other interrupts while in an ISR; most processors that allow nesting let you turn it off at initialization.

**Check:**
- The source's joke ("I suppose not-disable-able interrupts was a little unwieldy to say") is the author's aside; the voice keeps the idea without the "I".
- "Even in critical sections" is used again in §10.9: an NMI gets through even when you disable interrupts. Consistent.

**How it plays in the video:**
- **Tasks and exceptions:** split frame. Left, rose arrows leave the blue loop, visit a small ISR card and come back (*task-like: timers, inputs, communication, ADCs*). Right, a red ✗ arrow leaves and never returns, ending in a spinning red loop or a reset icon (*exception-like: memory error, divide by zero, invalid instruction, brownout*). "Most of the interrupts you write are the kind that come back."
- **Who set it up:** a slate "startup code" block slides in under the blue application, labelled *runs before `main`: clocks, default fault handlers*. "If you didn't turn an interrupt on, the vendor's startup code probably did."
- **NMI:** a rose interrupt line with a padlock that won't close; caption *nonmaskable: can't be switched off, even in your most critical code*. A copper pin labelled *on button* feeds it.
- **The fox and the feeder:** the chicken now has company: a fox icon at the edge of the frame. Two rose lines reach the processor at the same instant: *fox button* and *feed timer*. A priority ladder appears beside the processor and the fox line takes the top rung; the feed line waits, dimmed. "Predators beat lunch." Two small ladders underneath: *fixed by peripheral: timer 1 > timer 2 > timer 3* and *set per interrupt*.
- **Nesting:** the feed ISR card is running; the fox line arrives and a second ISR card slides on top of it; then the feed card finishes after. A grey caption: *nested interrupts: powerful, and usually more complexity than you need.* The top card fades and a rule replaces it: *Customary: other interrupts off while an ISR runs.*

**Terms introduced:** fault (exception-like interrupt), brownout, startup code, nonmaskable interrupt (NMI), interrupt priority, nested interrupts.

---

### 10.5 Save the context *[pp. 145–148]*

**What the source covers:**
- **The stack** (sidebar). A stack holds data last in, first out: push adds an item, pop takes the last one off. *The* stack is the call stack every running program has, in a set area of RAM. Each function call gets a stack frame with its local variables, its parameters and the address to return to, starting with the reset vector, then `main`, then whatever it calls (each thread has its own stack). The stack grows down. If it grows too far it runs into other memory, such as a global array, and corrupts it: a **stack overflow**. If the array overwrites the stack instead, a return address gets corrupted, and the function returns to a bogus address and crashes.
- **Saving the context.** Like a bookmark, the processor saves the context to the stack: the **program counter** (the address of the next instruction) and a subset of the processor's registers (its own small working storage), so the ISR can use them without corrupting the main code's state.
- **Latency.** The time from the IRQ to the start of the ISR is the processor's **interrupt latency**, given in the user manual as a number of cycles. **System latency** is the worst case from the event to the ISR's start: the interrupt latency plus the longest time interrupts are ever disabled. If nesting is off, the longest ISR may be the biggest part of it. *Keep interrupts short.*
- **The cost in numbers.** A 100 Hz processor with a 10-cycle latency and a once-a-second timer interrupt loses 10% of its cycles. A 30 MHz processor handling audio at 44,100 Hz with a 10-cycle latency spends 1.47% just getting into the handler.
- Processors keep latency low by saving the minimum context; the compiler saves any other registers the ISR needs, which adds to the effective latency.
- **Calculating system latency** (sidebar). Function calls inside an ISR add overhead. The 30 MHz / 44,100 Hz example: 10 cycles of interrupt overhead, five short function calls at 10 cycles each, and 275 cycles of real work: 335 cycles in which no other interrupt can be handled, 11 μs, and the system spends nearly half its time in the interrupt.

**Check:**
- 100 Hz, 10 cycles, once a second: 10 / 100 = 10%. ✓
- 44,100 × 10 = 441,000 cycles per second; 441,000 / 30,000,000 = 0.0147 = 1.47%. ✓
- 10 + 5 × 10 + 275 = 10 + 50 + 275 = 335 cycles. ✓
- 335 / 30,000,000 s = 11.17 μs. The source rounds to "11 μs". ✓
- **Correction:** the source writes "44,100 Hz × 11 micros = 0.492 s". With the rounded 11 μs that product is 0.485 s; 0.492 comes from the unrounded 11.17 μs. On screen: 44,100 × 335 = 14,773,500 cycles per second, out of 30,000,000 = 49.2% (or 44,100 × 11.17 μs ≈ 0.492 s). **Pause beat 1 answer: about half, 49%.**
  - Check of 44,100 × 335: 44,100 × 300 = 13,230,000; 44,100 × 35 = 1,543,500; sum 14,773,500. 14,773,500 / 30,000,000 = 0.4925.
- **Correction:** the stack sidebar says pushing "increases the pointer" and popping "decreases" it, then says the stack grows down. For the call stack it grows down, a push moves the stack pointer to a lower address. The video draws only the call stack, growing down, and says "the stack pointer moves to the next free slot", without "increases".
- The source's RAM map (figure on p. 147) is drawn with low addresses at the top, so its "grows down" arrow points up and its "grows up" arrow points down. The redraw puts high addresses at the top so "down" is literally down.
- The source's step-list wording "saves … the local variables" is superseded here by "program counter and a subset of registers" (see §10.3).

**How it plays in the video:**
- **The stack, in one frame:** a slate RAM column, high addresses at the top. A gold *stack pointer* arrow sits at the top. `main` is called: a blue frame drops in (*locals · parameters · return address*), the pointer moves down under it. `main` calls `FeedLoop()`: a second frame stacks below. Return: the frame lifts off, the pointer moves back. "Last in, first out. Every call pushes a frame, every return pops it."
- **Overflow:** lower in the same column, a lilac block labelled *global array*. Frames keep stacking until one crosses into the array; the overlapped cells flicker red ✗. "Grow the stack too far and it eats whatever is next to it. Here that's an array, and the bug shows up as bad data somewhere else." Small red second beat: the array overwrites a frame's return address, the return arrow points into nowhere, crash icon.
- **The bookmark:** back to the running loop. A rose IRQ arrives; before anything else, the processor pushes a rose-edged frame onto the stack holding a gold *PC* cell (*the next instruction to run*) and a row of lilac register cells (*some of the processor's registers*). A grey bookmark tab pokes out of it. "Before the processor runs your handler, it saves where it was. That's the context."
- **Two latencies,** on a gold timeline. An event tick on the left; a gold bracket to the ISR's first instruction labelled *interrupt latency: the processor's fixed cost, in cycles*. Then a longer bracket under it, starting earlier, labelled *system latency: worst case, including the longest time interrupts are off*; inside it, a grey block *another ISR still running*. Caption: *Keep interrupts short.*
- **The cost:** a gold cycle bar for one second of a 30 MHz processor, 30,000,000 cycles. Small rose slivers appear at 44,100 Hz, each 10 cycles wide; they add up to a thin slice labelled *1.47%: just getting in*. "One and a half percent, before your handler has done anything."
- **Pause beat 1 (4 s countdown):** the sliver grows into its full cost: rose *10 entry* + blue *5 calls × 10* + blue *275 work* = **335 cycles**. On screen: *30 MHz processor. 44,100 interrupts a second. 335 cycles each. What share of the processor is left for everything else?* Countdown ring top-right. Reveal: `44,100 × 335 = 14,773,500` cycles, out of `30,000,000`; the bar fills to 49% rose. Answer line: *about half the processor is in the interrupt; about half is left.* Side note in gold: *and for 335 cycles (11.17 μs) at a time, no other interrupt can start.* "That's why the rule is short handlers, few function calls."
- A one-line strip: *the processor saves as little as it can; the compiler saves the rest your handler needs.*

**Terms introduced:** stack, push, pop, stack frame, stack pointer, stack overflow, program counter, context, interrupt latency, system latency.

---

### 10.6 Find the handler in the vector table *[pp. 149–150]*

**What the source covers:**
- After the context is saved, the processor finds which ISR to call in the **interrupt vector table** (IVT), at a fixed place in memory. It's a list of callback functions, one per interrupt: secretly, a list of function pointers (often written in assembly).
- **Initializing it.** The startup code fills the table with placeholder handlers. While debugging, send unhandled interrupts to an infinite loop so you find them. In a shipped product, an endless loop makes the system unresponsive; returning to normal execution wastes cycles and is still a bug, but the customer sees a slowdown, not a reboot.
- **Getting your ISR in.** With some tools, naming your function the same as the table's entry is enough: on the STM32F103 with the vendor's HAL, call it `TIM2_IRQHandler` and the linker puts its address in the table. On other processors (the source's example is an AT91SAM7S) you write the address into the table yourself, when the interrupt is initialized and before it is enabled:
  ```c
  interrupt void Timer1ISR(){
  …
  }
  void FoodTimerInit(){
  …
  AT91C_BASE_AIC->AIC_SVR[AT91C_ID_TC1] = // Set TC1 IRQ handler
                                          // address in the IVT
      (unsigned long)Timer1ISR;           // Source Vector Register,
                                          // slot AT91C_ID_TC1 (12)
  …
  }
  ```
- **Looking up the ISR.** The table's address is set by the linker script, at the location the user manual gives (0x00000000 here). The STM32F103 startup code:
  ```c
  __attribute__ ((section(".isr_vector")))
  void (* const g_pfnVectors[])(void) = {
    // Core Level - CM3
    &_estack,          // The initial stack pointer
    Reset_Handler,     // This is the very beginning of running
    NMI_Handler,       // Nonmaskable fault handler
    …
    TIM2_IRQHandler,   // 28, TIM2 global interrupt
    TIM3_IRQHandler,   // 29,
    TIM4_IRQHandler,   // 30,
    …
  }
  ```
  The `__attribute__` line tells the compiler to put the array in a special section, `.isr_vector`, which the linker script places where the manual says the table must be. The first entry is the initial stack pointer; next, the **reset vector**, the code run at power-on or any reset. Reset is one of the exception interrupts: the processor responds to a reset by loading a vector from the table, exactly as it does for an interrupt. Peripheral interrupts come later in the table.
- **The number.** Each interrupt has an interrupt number. The interrupt arrives as just that number, and the processor uses the number and the table's structure to find the address to call. The source's figure: a code-space column from address 0x00000000: *Stack pointer initial value* (…00), *Reset Vector* (…04), *NMI Handler* (…08), … (bracketed *Exception interrupts*), then *Timer3_IRQHandler* (…50), *UART0_IRQHandler* (…54), … (bracketed *Peripheral interrupts*).

**Check:**
- Entries are 4 bytes apart in the figure (00, 04, 08; 50, 54): one 32-bit address each. So entry *n* sits at address *n* × 4.
- **Correction:** the text says timer 3's "interrupt number … is 50", but in the figure 50 is the *address* of timer 3's entry (…50, next to …54). Read as hex, 0x50 = 80 bytes = entry 80 / 4 = **20**. Read as decimal, entry 50 would sit at 200 = 0xC8. Either way 50 is not the number. The video uses the figure (a generic table, numbered from its first entry): timer 3 is entry 20 at 0x50, UART0 is entry 21 at 0x54. **Pause beat 2 answer: 21 × 4 = 84 = 0x54, `UART0_IRQHandler`.**
  - 20 × 4 = 80 = 0x50 ✓; 21 × 4 = 84 = 0x54 ✓; entries 0, 1, 2 at 0x00, 0x04, 0x08 ✓.
- The figure is generic, not the STM32F103's table (the STM32F103 has no `UART0`, and the listing's own comments number TIM2/TIM3 as 28/29). The listing's 28, 29, 30 count from the first peripheral entry, after the core's own entries; that numbering can't be confirmed from the text alone, so **the numbers are dropped from the listing's comments on screen** and the video never mixes the two numberings. (For the record: on a Cortex-M3 there are 16 core entries, so TIM3 would be entry 45 at 0xB4. Not shown.)
- **Correction:** the text calls `g_pfnVectors` "the array of `void *` elements"; the declaration is an array of constant function pointers, `void (* const …[])(void)`. The first entry, `&_estack`, is the address of data, not a function; real startup code casts it. The video shows `(void (*)(void))&_estack,` with a lilac tag *an address, not a function*, and says "an array of function pointers".
- The AT91SAM7S snippet reads consistently (TC1 handler `Timer1ISR` written to the Source Vector Register slot for TC1, cast to `unsigned long`). The comment's "(12)" for `AT91C_ID_TC1` is a part-specific value that can't be checked by reading (and may be off by one; TC0 is commonly ID 12). **Dropped on screen**: the comment ends at "slot AT91C_ID_TC1".
- `interrupt void` is a compiler extension; the source says so later (§10.10). Fine as shown.
- "The vector table should be at 0x00000000" is kept in the source's terms ("where the user manual says").

**How it plays in the video:**
- **The table is an array of function pointers:** the tile from the refresher (`handler` → function) multiplies into a column of rose rows, each a pointer with a teal arrow to a small blue handler card. Caption: *the vector table: one function pointer per interrupt.* "You already know this data structure."
- **Placeholders:** every row's arrow first points at the same grey card `Default_Handler: while (1);`. Two lanes: *while debugging* (the loop spins with a red ✗ halo: *you'll notice*) and *shipped* (the card becomes `return;`, a small gold slowdown tick: *still a bug, but no reboot*).
- **Two ways in:** left, the STM32F103 way: you write `void TIM2_IRQHandler(void) { … }`; a teal linker icon matches the name and drops the address into the `TIM2_IRQHandler` row. "Same name, and the tools wire it up." Right, the manual way: the AT91SAM7S code card (lilac gutter on the register write), the `(unsigned long)Timer1ISR` value flying into one slot of a lilac `AIC_SVR[]` array. Caption: *before the interrupt is enabled.*
- **The startup listing** on a code card, built line by line: the `__attribute__ ((section(".isr_vector")))` line with a slate arrow to *0x00000000* (*the linker puts it where the manual says*), `(void (*)(void))&_estack` tagged *initial stack pointer: an address, not a function*, `Reset_Handler` tagged *runs at power-on and every reset*, `NMI_Handler`, then `…`, `TIM2_IRQHandler`, `TIM3_IRQHandler`. "Even reset is an interrupt. The processor powers up, reads entry 1 and jumps there."
- **The lookup,** the source's figure redrawn: a slate code-space column, address labels on the left in mono (`0x00`, `0x04`, `0x08`, …, `0x50`, `0x54`), entry numbers in rose on the right (0, 1, 2, …, 20, 21), names inside: *initial stack pointer*, *Reset_Handler*, *NMI_Handler*, …, *Timer3_IRQHandler*, *UART0_IRQHandler*. Brackets: *exceptions* (top), *peripheral interrupts* (below). A rose token `20` arrives from the IRQ side; a lilac calculation slides out: `20 × 4 = 80 = 0x50`; the 0x50 row lights and its arrow jumps to the timer 3 handler. "The interrupt arrives as a number. Each entry is four bytes. Multiply, and read."
- **Pause beat 2 (4 s countdown):** on screen: *Interrupt number 21 arrives. Which address does the processor read?* Countdown ring top-right. Reveal: `21 × 4 = 84 = 0x54`; the `0x54` row lights, `UART0_IRQHandler`.

**Terms introduced:** interrupt vector table (IVT), placeholder (default) handler, startup code, linker script (named), `.isr_vector`, reset vector, interrupt number.

---

### 10.7 Call the ISR: short, and safe to interrupt *[pp. 151–152]*

**What the source covers:**
- **Reentrant functions** (sidebar): a reentrant function can safely be called again while it is already running. The garden-variety `swap` with a global temporary is not:
  ```c
  int t;
  void swap(int* x, int* y) {
  t = *x;
  *x = *y;
  // hardware interrupt might invoke isr() here while
  // the function has been called from main or other
  // non-interrupt code
  *y = t;
  }
  void isr {
  int x=1, y=2;
  swap(&x, &y);
  }
  ```
  Functions that use static or global variables are non-reentrant; so are many C++ objects (private data) and some standard library calls: `malloc` (or `new`) and `printf` (any I/O or file function). The saved context is a bare minimum, not a clean slate. That's useful (a global variable or two is how the ISR tells the main code something happened), but be wary of functions that use globals without protecting them. *Count on interrupts to occur at the worst time.*
- **The rules** for ISRs: keep them short (longer ones raise system latency); generally avoid function calls (hidden depth, overhead); don't call non-reentrant functions such as `printf`.
- **The feed-the-chicken ISR** just sets a flag:
  ```c
  volatile tBoolean gFeedChicken= FALSE; // global variable set by the interrupt
                                         // handler, which is cleared by normal
                                         // code when event handled
  // disallow nesting of interrupts
  void TIM2_IRQHandler(void){
  __disable_irq(); gFeedChicken = TRUE;
  __enable_irq();
  }
  ```
  It doesn't print a debug message or drive the feeder: other parts of the system do that, which keeps latency low. Longer code that makes the system safer is a worthy trade; otherwise, keep interrupts short.

**Check:**
- **Correction:** `void isr {` is missing its parameter list; it should be `void isr(void) {`. Shown corrected.
- Pause beat 3 adds a caller from the main code, `int a = 5, b = 7; swap(&a, &b);` (values chosen for the video; the source has only the comment). Trace with the interrupt at the marked line:
  - main's call: `t = *x` → `t = 5`; `*x = *y` → `a = 7`.
  - ISR: `isr` calls `swap(&x, &y)` with its own `x = 1, y = 2`: `t = 1`; `x = 2`; `y = t = 1`. Returns; `t` is now 1.
  - main's call resumes: `*y = t` → `b = 1`.
  - **Pause beat 3 answer: `a = 7`, `b = 1`** (expected `b = 5`). The ISR's own swap came out right (`x = 2, y = 1`); the main code's didn't, because the ISR overwrote the shared `t`.
- `gFeedChicken` is `volatile` because it changes outside the normal flow of code; the voice says so in one line (the compiler must re-read it every time instead of keeping a copy).
- Reading the ISR: setting one `tBoolean` is a single store; the `__disable_irq()`/`__enable_irq()` pair is there, per the source's comment, to disallow nesting while the handler runs. Kept as the source's design. Line breaks tidied on screen (`__disable_irq();` and `gFeedChicken = TRUE;` on separate lines).
- **Correction (omission):** the ISR never acknowledges the timer interrupt. The source says right after it that many processors require this, and on processors that do, an unacknowledged interrupt fires again as soon as the handler returns. On screen the ISR gets one teal comment line, `// acknowledge the timer's interrupt (see the manual)`, which §10.8 explains. No register name is invented for it.
- `tBoolean`, `TRUE` and `FALSE` are the source's own type and constants; kept.

**How it plays in the video:**
- **The rules,** three short cards with rose edges: *Short* (a gold latency bar that grows with each line added), *Few function calls* (a call that opens a trapdoor to more calls: *hidden depth*), *Nothing non-reentrant* (`printf`, `malloc` in red). "Two of these you've seen. The third needs a picture."
- **Reentrancy:** the `swap` code card (rose gutter on `isr`, blue on `swap`), the global `t` drawn as a single lilac cell outside both. The marked comment line glows rose: *an interrupt can land here.*
- **Pause beat 3 (4 s countdown):** above the card, the main code: `int a = 5, b = 7; swap(&a, &b);`. The trace runs to the marked line: `t = 5`, `a = 7`, and freezes. On screen: *The interrupt fires here, and the ISR swaps its own 1 and 2. What are `a` and `b` when main's swap finishes?* Countdown ring top-right. Reveal: the ISR's frame drops on top; the lilac `t` cell flips from 5 to 1; the ISR's `x, y` become `2, 1` (green ✓ for the ISR). Back in main: `*y = t` → `b = 1`. Final row: `a = 7`, `b = 1` with a red ✗, and a ghost of the expected `b = 5`. "Nothing crashed. One number is just wrong, and only when the interrupt lands in exactly that spot. That's why interrupt bugs are hard to find."
- A line under it: *Uses a global or static? Not reentrant. Don't call it from an ISR unless it's protected.* Two red tags: `printf`, `malloc`. Warning strip: *Count on interrupts to occur at the worst time.*
- **The feed-the-chicken ISR:** the code card (rose gutter for the handler, lilac for `gFeedChicken`). Annotations: `volatile` → *changes outside the normal flow; always re-read it*; `__disable_irq()` / `__enable_irq()` → *no nesting while we're in here*; the added teal acknowledge comment. Then the split of work: the ISR card sets the lilac flag and returns; the blue main loop below, in plain pseudo-code (grey, not C): *if gFeedChicken: clear it, run the feeder*. A feeder icon whirs on the loop's side, not the ISR's. "The interrupt says *it's time*. The main loop does the feeding."

**Terms introduced:** reentrant / non-reentrant function, `volatile` (one line), flag set by an ISR.

---

### 10.8 Acknowledge it, and find the real cause *[pp. 152–155]*

**What the source covers:**
- **Acknowledging.** Many processors require the ISR to acknowledge (clear) the interrupt, often by reading a status register, which may clear the bit as a side effect.
- **Indirect registers** (sidebar). `memoryReg |= 0x01` hides three steps: read, modify, write. For a register that controls interrupts, an interrupt between those steps can leave it inconsistent: a race condition. So such actions must be atomic (one instruction). Hardware does this with **indirect registers**: write a 1 to a *set* register to set that bit in the functional register, write a 1 to a *clear* register to clear it; 0 bits do nothing. Sometimes the functional register is mirrored in the set and clear registers when read; sometimes it is write-only, and some registers act as a functional register when written but a status register when read; then you keep a **shadow variable** in RAM, change it, and write the whole value. Some registers change when read: a pending status is cleared by the act of reading it (**read-to-clear**), which closes the race between reading and clearing. The user manual tells you which registers behave how.
  - The source's figure, three panels with the register's contents at each step: A) variable-style read-modify-write: 0x80, read 0x80, `val | 0x04` (register still 0x80), write → 0x84. B) indirect: initial 0x80, "Set bit 3" `*(SET_REG_ADDRESS) = 0x04;` → 0x84, "Clear high bit" `*(CLEAR_REG_ADDRESS) = 0x80;` → 0x04. C) read-to-clear: initial `0000 0010 = 0x02`, after `status = *(STATUS_REG_ADDRESS);` → "`0000 0010 = 0x00`".
- **Multiple sources for one interrupt.** Some processors have only one interrupt (the machinery takes silicon; one saves cost and power). The ISR then reads a cause (status) register, bit by bit: "Timer 1, did you trigger an interrupt? No? What about you, timer 2?" Larger processors have an interrupt per peripheral, but you still often need a second level: if timer 3 serves several purposes, check its status register to see why it fired:
  ```c
  if (TIM3->SR & 0x1) { // interrupt occurs when timer's counter
                        // is updated
  ```
  SPI is the same: one interrupt, then the status register says out of bytes to send, bytes received, or an error. For GPIO there may be one interrupt per bank of pins. Don't stop at the first hit: there may be several causes, which raises the question of which to handle first.

**Check:**
- Panel A: 0x80 | 0x04 = 1000 0000 | 0000 0100 = 1000 0100 = 0x84. ✓ **Correction:** the write line reads `*(REGISTER_ADDRESS = val;` (missing `)`); shown as `*(REGISTER_ADDRESS) = val;`.
- Panel B: 0x04 is 0000 0100, bit 2 counting from bit 0 (the series' convention). **Correction:** the label "Set bit 3" becomes *set bit 2*. 0x80 + set 0x04 → 0x84 ✓; clear 0x80 → 0x84 with bit 7 cleared = 0x04 ✓.
- Panel C: **Correction:** after the read the figure shows `0000 0010 = 0x00`; the binary should be `0000 0000`. Shown corrected.
- The race in panel A: if an interrupt changes the register between the read (0x80) and the write, the write puts back the stale bits. The video shows that interleaving with a made-up ISR write (sets bit 0 between read and write: register 0x81, then the write of 0x84 wipes bit 0). 0x80 | 0x01 = 0x81; the main code writes its stale 0x84, losing bit 0. Arithmetic ✓; labelled as an illustration.
- **Correction (consistency):** the text says the chicken-feeder timeout "may be indicated when timer 3 matches the first match register", but the code tests bit 0 and its comment says "when the timer's counter is updated". The voice follows the code ("bit 0: the counter-update flag"). Which bit means a compare match is a part-specific detail; left out.
- The snippet is an unclosed `if (`; shown as `if (TIM3->SR & 0x1) { … }`.
- The shadow-variable case gets one caption only; there is no code for it in the source.

**How it plays in the video:**
- **Read, modify, write, interrupted:** a lilac 8-bit register row at `0x80` (bit 7 filled). Three steps light in turn: *read* (a copy floats into a blue `val` box), *modify* (bit 2 fills in the copy: `0x84`). Then a rose ISR slips in and sets bit 0 in the real register (`0x81`). *Write*: the copy lands, `0x84`, and bit 0 blinks out, red ✗. Caption: *illustration: an interrupt between read and write loses its change.* "Three steps is two gaps an interrupt can fit in."
- **Set and clear registers:** three stacked lilac rows: *SET*, *CLEAR*, and the functional register between them at `0x80`. Write `0x04` to SET: bit 2 fills below, `0x84`. Write `0x80` to CLEAR: bit 7 empties, `0x04`. Zero bits in SET and CLEAR draw as no-ops. "One write, one instruction, nothing to interrupt." A small grey caption: *write-only registers: keep a shadow copy in RAM and write it whole.*
- **Read-to-clear:** a status register at `0000 0010`; the code line `status = *(STATUS_REG_ADDRESS);` runs; the blue `status` variable gets `0x02` while the register drops to `0000 0000`. "Reading it is the acknowledgement. Your manual tells you which registers do this."
- **One interrupt, many causes:** a single rose line into the processor, a slate cause register beside it with bits labelled *timer 1, timer 2, UART, …*. The ISR walks the bits left to right, a speech tag at each: *Timer 1, was it you? No. Timer 2?* Two bits are set; the walk doesn't stop at the first (*don't stop at the first hit*). Then the larger-processor view: separate lines per peripheral, but timer 3's own status register opens up: bit 0 lit, the code line `if (TIM3->SR & 0x1) { … }` with its comment *counter updated*. Small tags: *SPI: sent, received, error* · *GPIO: which pin in the bank?*

**Terms introduced:** acknowledge (clear) an interrupt, status / cause register, read-modify-write, race condition, atomic, indirect (set/clear) register, shadow variable, read-to-clear.

---

### 10.9 Turning interrupts off *[pp. 155–156]*

**What the source covers:**
- **Disabling interrupts.** The STM32F103 allows nesting, but the example avoids it: `__disable_irq()` and `__enable_irq()` come from the vendor's support code and are a single instruction each, so preventing nesting costs almost nothing.
- **Critical sections.** Race conditions happen in critical sections, so turn interrupts off there too. Disabling one particular interrupt can lead to priority inversion; unless there's a good reason, it's safer to turn off all of them.
- **Critical code inside critical code**, in pseudo-code:
  ```
  HandyHelperFunction:
    disable interrupts
    do critical things
    enable interrupts

  CriticalFunction:
    disable interrupts
    call HandyHelperFunction
    do supposedly critical things // unprotected!
    enable interrupts
  ```
  The helper's enable also enables them for its caller: a bug. Keep critical sections short and don't nest them (easier said than done), and name functions so it's clear they turn off interrupts.
- **The fix**, if the processor allows: the disable call returns the previous state, and the enable call restores it:
  ```
  HandyHelperFunction:
    interrupt status = disable interrupts()
    do critical things
    enable interrupts(interrupt status)

  CriticalFunction:
    interrupt status = disable interrupts()
    call HandyHelperFunction
    do critical things
    enable interrupts(interrupt status)
  ```
  The helper sees interrupts already off, so its enable does nothing; the caller stays protected, and the helper is still protected when called from anywhere else.

**Check:**
- The pseudo-code traces cleanly. First version: after `call HandyHelperFunction`, interrupts are on, so the next line is unprotected (the source's own comment). Second version: the helper's saved status is "off", so its restore leaves them off; `CriticalFunction` restores the status it saved ("on" if called from normal code). ✓
- "Priority inversion" is named only; the source defers it to a later chapter. The video says "disabling just one interrupt has its own trap, priority inversion" and does not explain it, or leaves the name out (Open choices).
- The source says the macros come "from the compiler vendor HAL". Kept as "the vendor's support code".
- NMIs (§10.4) aren't stopped by this; one caption ties it back.

**How it plays in the video:**
- **The switch:** a rose master switch on the processor labelled *all interrupts*. `__disable_irq()` flips it off (one gold cycle tick: *one instruction*), `__enable_irq()` flips it on. Incoming rose lines bounce off while it's off, except the NMI line, which goes straight through (*nonmaskable*). "Cheap to flip, and it stops everything except the NMI."
- **A critical section:** a blue block of main code with a lilac shared variable; a rose bracket marks *critical section: interrupts off*. Caption: *off for all interrupts unless you have a reason; disabling just one has traps of its own.*
- **The nesting bug,** traced: two pseudo-code cards side by side, `CriticalFunction` and `HandyHelperFunction`. A tracer walks `CriticalFunction`: the switch goes off; the tracer jumps into the helper (switch already off), does its critical things, reaches `enable interrupts` and the switch flips **on**; back in the caller, `do supposedly critical things` glows red with the source's comment `// unprotected!`, and a rose interrupt line slips in. "The helper turned interrupts back on for someone else."
- **The fix,** same trace: each `disable` now returns a lilac token, *was on* / *was off*. The caller gets *was on*; the helper gets *was off*; the helper's `enable(status)` with *was off* does nothing (switch stays off); the caller's `enable(status)` with *was on* switches it back. Green ✓ across both cards. "Put back what you found." Small tip strip: *no save-and-restore on your processor? Then don't nest, and name the functions that turn interrupts off.*

**Terms introduced:** disable/enable interrupts, critical section, nested critical sections, saving and restoring interrupt status, priority inversion (named only, or left out).

---

### 10.10 Restore the context *[p. 156]*

**What the source covers:**
- After the ISR finishes, it's time to return to normal execution. Some compilers extend C/C++ with an `interrupt` keyword (or `__IRQ`, or `_interrupt`) to mark interrupt handlers; these get special treatment when they start (some context is saved before the ISR runs) and when they return.
- From the five steps (p. 143): the processor restores the saved context, returning to the point before the interrupt, and the program continues.

**Check:**
- Matches `interrupt void Timer1ISR()` in §10.6. How the return is done (the special return instruction, compiler wrappers) is in the next part of the source; the video says only what this range says.

**How it plays in the video:**
- Back to the five-station strip; station 5 lights. On the stack, the rose-edged context frame from §10.5 lifts off: the gold *PC* cell and the lilac register cells slide back into the processor. The bookmark tab disappears. A small code card shows `interrupt void Timer1ISR()` with the keyword highlighted: *marks a handler, so its start and its return get special treatment.* "A handler isn't an ordinary function. It has to undo what the processor did on the way in."
- The full chicken chain replays once, at speed, with all five labels: press → IRQ → save → look up (`20 × 4 = 0x50`) → call (`gFeedChicken = TRUE;`) → restore. The blue loop resumes exactly where it stopped and, on its next turn, sees the flag and feeds the chicken.

**Terms introduced:** `interrupt` keyword (compiler extension), restoring the context.

---

### 10.11 Outro

**How it plays in the video:**
- Recap as five short lines, one per station of the strip, each with its colour chip:
  1. *IRQ:* most interrupts are task-like and come back; faults may not; NMIs can't be switched off; priority decides who goes first.
  2. *Save:* the program counter and some registers go onto the stack. That costs cycles: latency adds up, so keep handlers short.
  3. *Look up:* the vector table is an array of function pointers; number × 4 bytes finds the entry. Reset is in there too.
  4. *Call:* set a flag and get out; no non-reentrant calls; acknowledge the interrupt and check every cause.
  5. *Restore:* the processor puts back what it saved and carries on. Critical sections turn interrupts off, and put back what they found.
- One-line close, on the chicken at its button: "Interrupts aren't magic. They're five steps you can now name. What's left is telling the processor which events should start them."
- End card: *Purpose-Built · video 10 of 11*.

**Terms introduced:** none.

---

**Frame plan:**
- 10.1 Cold open — 2
- 10.2 What you need first — 1
- 10.3 Five steps from a button to a variable — 2
- 10.4 An IRQ happens — 3
- 10.5 Save the context — 5 (pause beat 1)
- 10.6 Find the handler in the vector table — 5 (pause beat 2)
- 10.7 Call the ISR: short, and safe to interrupt — 4 (pause beat 3)
- 10.8 Acknowledge it, and find the real cause — 3
- 10.9 Turning interrupts off — 3
- 10.10 Restore the context — 1
- 10.11 Outro — 1
- **Total: 30 frames, ≈ 18 min**

**Corrections to the source:**
- System-latency sidebar: "44,100 Hz × 11 micros = 0.492 s" doesn't multiply out (that's 0.485 s); 0.492 uses the unrounded 11.17 μs. Shown as 44,100 × 335 = 14,773,500 of 30,000,000 cycles = 49.2%.
- Timer 3's "interrupt number … is 50": in the vector-table figure, 0x50 is the entry's address; the entry number is 0x50 / 4 = 20.
- Startup listing described as an "array of `void *`": it's an array of constant function pointers; `&_estack` needs a cast (shown as `(void (*)(void))&_estack`).
- `void isr {` is missing `(void)`.
- Indirect-register figure: `*(REGISTER_ADDRESS = val;` → `*(REGISTER_ADDRESS) = val;`; "Set bit 3" with `0x04` → bit 2 (counting from 0); read-to-clear result `0000 0010 = 0x00` → `0000 0000 = 0x00`.
- Timer 3 multi-source example: the text says "first match register" but the code tests bit 0, commented as the counter-update flag; the video follows the code.
- The feed-the-chicken ISR never acknowledges the interrupt; on screen it gets an acknowledge comment line.
- Stack sidebar: "push increases the pointer" contradicts "the stack grows down"; the video says the pointer moves to the next free slot, drawn growing down.
- Step 2 says the context includes "the local variables"; the later text (program counter and a subset of registers) is used.
- Not shown, noted only: the RAM-map figure's `heapPtr2` block (256 bytes) is drawn ending at 0x8500 instead of 0x8400, and its `uint8_t heapPtr2;` lacks the `*`; the chicken-chain figure's pinout labels pin 2 as "3".

**Open choices:**
- Title alternatives: "Out of Nowhere"; "The Fox Button".
- Pause beat 1 asks for 44,100 × 335 against 30 MHz. It's mental arithmetic, but the answer only needs "about half". OK, or should the question offer choices (*5% · 25% · 50% · 75%*)?
- The STM32F103 listing's comment numbers (28, 29, 30) are dropped on screen so they don't clash with the generic table's entry numbers. Alternatively keep them with a caption *(numbered from the first peripheral entry)*, which is true for Cortex-M but not stated in the source.
- Priority inversion: name it in one caption (as planned), or leave it out entirely, since this video can't explain it?
- The swap pause beat adds a caller (`a = 5, b = 7`) that isn't in the source. OK?
- The heap is left out of the stack refresher. If another part needs the full RAM map, it can carry it instead.

---

## Part 11. Configuring interrupts, and when not to use them *[pp. 157–168]*

**Video:** "Wait for the Tick" — video 11 of 11 · ≈ 16.5 min · ≈ 29 frames · pause beats: 3 (§11.3 the timer expires while the interrupt controller still has it masked: does the handler run?; §11.6 `DelayMs(5)` counts five ticks starting half-way between two: how long does it really wait?; §11.7 a 16-bit tick counter rolled over: what does `TimePassed` return?)

No code was compiled or run. Every snippet below was read line by line against the others, and every number was redone by hand (and with a calculator). The register layout and interrupt number come from the source's own header excerpt and vector table; anything that would need a datasheet stays in the source's own words.

Left out: the Further Reading list (per the brief); the aside "these could be methods in a class" (one spoken half-line at most); the long interview-etiquette discussion, cut to one frame in the outro.

### 11.1 Cold open *[pp. 157–158]*

**What the source covers:**
- Having set up the chicken's feed timer as an interrupt and written its handler, the source backtracks: "We forgot a design step: should the feed timeout be an interrupt?"

**Check:**
- Nothing to check; the framing question is the source's own.

**How it plays in the video:**
- The board, slate, copper pins. Two peripherals hang off it: a fox button (a chicken icon beside it) and a feeder with a small timer dial. The timer dial runs out; a rose line lights from the timer to the board; the board's code card flashes a rose `TIM2_IRQHandler` and a flag flips: `gFeedChicken = TRUE`. Grain drops. "One timer, one interrupt, one fed chicken. It took registers in two different parts of the manual, a handler, a vector table entry and a shared flag."
- The rose line fades to grey and a question mark hangs over it: *should this be an interrupt at all?* "All it does is wait for time to pass. This video sets one up properly, then asks whether you should have."
- Title card: **Wait for the Tick** · Purpose-Built · video 11 of 11.

**Terms introduced:** none (feed timer, ISR named only).

---

### 11.2 Refresher: the interrupt path *[p. 157; the path itself from Part 10's source]*

**What the source covers:**
- The five steps of an interrupt (summarised from the first half of the chapter): an interrupt request (IRQ) arrives; the processor saves its context; it looks up the handler in the vector table; the interrupt service routine (ISR) runs; the processor restores the context and the program carries on.
- The last step (p. 157): a normal function returns with a return-from-subroutine instruction (`rts` in many assembly languages); an interrupt must return with a return-from-interrupt (`rti`), so the processor undoes the context save. If the compiler doesn't ask you to mark a function as an interrupt, it wraps your handler in code that makes that return for you. "Until the chicken presses the button again."

**Check:**
- The handler shown is the one from the first half: `void TIM2_IRQHandler(void){ __disable_irq(); gFeedChicken = TRUE; __enable_irq(); }` with `volatile tBoolean gFeedChicken`. It is not repeated in full; only the flag line appears.

**How it plays in the video:**
- **One frame, five beats, left to right along a rose track:** (1) the chicken presses the button, a rose IRQ line runs into the board; (2) a stack of slate boxes slides aside, labelled *context saved*; (3) a table of addresses (the vector table) with one row lit, `TIM2_IRQHandler`; (4) the rose ISR card runs one line, `gFeedChicken = TRUE;`; (5) the slate boxes slide back, a small label `rti` (*return from interrupt, not from a function*), and the blue main loop picks up exactly where it stopped. "That's the path: request, save, look up, handle, restore. Keep it in mind; this video is about what has to happen before step one, and when you can skip the whole path."

**Terms introduced:** IRQ, context, vector table, ISR, return from interrupt (all as a refresher).

---

### 11.3 Configuring an interrupt: mask, set up, unmask *[pp. 157–158]*

**What the source covers:**
- Fault exceptions are set up automatically, but most peripheral interrupts must be configured before they can happen.
- Step one is, oddly, to **disable** the interrupt. Power-on already disables and clears interrupts, but do it anyway: an enabled interrupt could fire before initialization has finished setting it up, and crash.
- Interrupt setup uses memory-mapped registers. Vendors ship a header of `#define`s and structs so you don't write raw addresses. The source takes one line apart:
  ```c
  NVIC->ICER[0] = (1<<2); // disable timer 2 interrupt
  ```
  `NVIC` is a pointer to a struct at a fixed address:
  ```c
  #define SCS_BASE   (0xE000E000UL)                 /*!< System Control Space Base Addr */
  #define NVIC_BASE  (SCS_BASE + 0x0100UL)          /*!< NVIC Base Address */
  #define NVIC       ((NVIC_Type *) NVIC_BASE)      /*!< NVIC configuration struct */
  ```
  and the struct lays out the registers:
  ```c
  typedef struct {
    __IO uint32_t ISER[8];        /*!< Offset: 0x000 Interrupt Set Enable Register */
         uint32_t RESERVED0[24];
    __IO uint32_t ICER[8];        /*!< Offset: 0x080 Interrupt Clear Enable Register */
    …
  } NVIC_Type;
  ```
  Tip: if no one has written this header for you, you can build it from the user manual.
- This processor has separate **set** and **clear** registers: writing a 1 to a bit in ICER disables that interrupt; writing 0s changes nothing. Disabling an interrupt this way is called **masking** it.
- Then configure the peripheral (timer 2, `TIM2`) to raise its interrupt when it expires, and not restart:
  ```c
  TIM2->DIER |= 0x01;               // interrupt definition reg, on update
  TIM2->CR1  |= TIM_OPMODE_SINGLE;  // stop incrementing after it expires
  ```
- Setting the peripheral's interrupt bit doesn't turn the interrupt on. Many processors need **two** enables: the peripheral's own, documented with the peripheral, and one in the interrupt controller, documented in the interrupts section. Both must be set:
  ```c
  NVIC->ISER[0] = (1<<2);       // enable timer 2 interrupt
  TIM2->CR1    |= TIM_CR1_CEN;  // start the timer counting
  ```
  The source adds that you might configure "a few more things" for the timer interrupt before the enable line goes in.

**Check:**
- **Address arithmetic:** `NVIC_BASE` = 0xE000E000 + 0x100 = **0xE000E100**. `ISER[8]` is 8 × 4 = 32 bytes (0x20), `RESERVED0[24]` is 24 × 4 = 96 bytes (0x60); 0x20 + 0x60 = 0x80, which matches the comment *Offset: 0x080* on `ICER`. So `NVIC->ICER[0]` is at 0xE000E100 + 0x80 = **0xE000E180**, and `NVIC->ISER[0]` at **0xE000E100**. Shown on screen.
- **Correction:** `(1<<2)` sets bit 2, not timer 2's bit. Each ISER/ICER word holds one bit per interrupt number (`[0]` covers interrupts 0–31). The source's own vector table for this processor lists `TIM2_IRQHandler, // 28, TIM2 global interrupt`, so timer 2 is interrupt **28**, and both lines need `(1<<28)` = 0x10000000. The "2" in "timer 2" was copied into the shift. On screen: `NVIC->ICER[0] = (1<<28);` and `NVIC->ISER[0] = (1<<28);`, with the lilac row lighting bit 28, not bit 2.
- **Correction (wording):** the prose says "the match control register describes whether an interrupt should happen … and whether the timer should reset", but the code writes `DIER` (whose own comment says "interrupt … on update") and `CR1` (single mode). "Match control register" is another vendor's name; the video calls them "the timer's interrupt-enable register" and "its control register", which is what the code's comments say.
- **Correction (wording):** the source calls `NVIC->ISER[0]` "a global interrupt-enable". It enables one interrupt (one bit) in the interrupt controller; the processor-wide on/off switch is a different thing (`__enable_irq()` in the refresher's ISR). The video says "the interrupt controller's enable", the second of two switches.
- `TIM2->DIER |= 0x01` is a read-modify-write of bit 0; `0x01` = binary 1, bit 0 only. Consistent with "on update".
- Order in the source: mask (ICER) → configure peripheral (DIER, CR1) → unmask (ISER) → start (CEN). Kept.
- **Pause beat 1 answer:** nothing runs. The source's rule is "You need to set both so that an interrupt can happen"; with the controller's bit still clear from the mask step, the handler is not called. (What the hardware remembers as pending is processor-specific and is not claimed.)

**How it plays in the video:**
- **Disable first:** the board with the timer peripheral; a rose IRQ line from it is drawn dashed, with a small gate on it. "Odd first step: turn the interrupt off. Power-up already did, but if it's somehow on, it could fire halfway through your setup, into a handler that isn't ready." A red ✗ flashes on a half-built handler card to show the crash.
- **Taking one line apart:** the line `NVIC->ICER[0] = (1<<28);` on a code card, lilac gutter. Three arrows unpack it in turn. `NVIC` → the three `#define`s, each evaluating: `0xE000E000` → `+ 0x100` → `0xE000E100`, the last one wrapping the number in a pointer to `NVIC_Type`. `ICER[0]` → the struct drawn as a memory strip: eight lilac words `ISER[0..7]` (0x20 bytes), a grey block `RESERVED0` (0x60 bytes), then `ICER[0]` at offset 0x80. The offsets add up on screen: 0x20 + 0x60 = 0x80 → **0xE000E180**. "A vendor header turns a raw address into a name. Underneath, it is still just a number." Caption, grey: *no header? You can write this struct yourself from the manual.*
- **Set and clear, and the right bit:** two 32-bit lilac rows, labelled `ISER[0]` (*write 1 to enable*) and `ICER[0]` (*write 1 to disable*). A 1 lands on bit 28 of `ICER[0]`; the timer's rose line on the board grows its gate shut. Label: *masked*. A small amber correction tag beside the code: *timer 2 is interrupt 28 in this processor's vector table: shift by 28, not 2* (the `2` in a faded original `(1<<2)` strikes through). "Writing zeros to the other bits does nothing, so you can't disturb another interrupt by accident."
- **Two switches:** the board redrawn as a path: timer → switch A (*peripheral: `TIM2->DIER` bit 0*) → switch B (*interrupt controller: `NVIC->ISER[0]` bit 28*) → processor. The DIER line flips switch A; `CR1 |= TIM_OPMODE_SINGLE` adds a gold one-shot label to the timer (*count once, then stop*). Two manual tabs hover over the switches: *peripheral pages* · *interrupt pages*. "Two switches, documented in two different places. Both have to be on."
- **Pause beat 1 (4 s countdown):** switch A is on, the timer is counting (gold count rising on a small scope), switch B is still off from the mask step. On screen: *The timer expires now. Does `TIM2_IRQHandler` run?* Countdown ring top-right. Reveal: the gold count hits its limit, the rose pulse runs to switch B and stops there; the ISR card stays dark; no grain drops. "No. The peripheral asked, the interrupt controller was still masking it." Then the last two lines type in, `NVIC->ISER[0] = (1<<28);` (switch B closes, lilac bit 28 set in ISER) and `TIM2->CR1 |= TIM_CR1_CEN;` (*start counting*). The next expiry runs all the way through to the rose ISR card. A four-step strip stays at the bottom: *mask · configure · unmask · start*.

**Terms introduced:** masking, set/clear enable registers (ISER, ICER), NVIC (named as "the interrupt controller"), peripheral interrupt enable vs interrupt-controller enable.

---

### 11.4 When to use interrupts, and what they cost *[pp. 158–159]*

**What the source covers:**
- **Good uses:** communication pathways with buffers to fill or empty: the interrupt acts as a background task that feeds the buffer while the foreground task makes or uses the data. Input lines that must be handled quickly; the more real-time the requirement, the more likely an interrupt fits. Events whose checking would take time from other work.
- **Costs:** overhead on every interrupt, which adds up when there are many. Less determinism: without an operating system you can say "once x happens, y happens"; with interrupts you can't. (Footnote: some real-time operating systems are deterministic, usually the more expensive ones.) Code is no longer linear, so debugging is harder; race conditions that depend on an interrupt landing at one exact moment are very hard to find. Configuration is compiler- and processor-specific, so code is less portable.
- The development and maintenance cost can be higher than solving the problem without interrupts. **Save interrupts for when you need their special power:** the system is time-critical; an event is expensive to check for and happens rarely; a short background task will let the system run more smoothly.

**Check:**
- No code or numbers. The determinism claim is kept in the source's terms ("without interrupts you can say y follows x"); the RTOS footnote is kept as a one-line caption without naming products.

**How it plays in the video:**
- **Two columns.** Left, green ✓ *reach for an interrupt*: a UART buffer drawn as a row of slots that a rose ISR fills in the background while the blue main loop reads from the other end; a button line with a stopwatch (*must react fast*); a magnifier with a clock (*checking would eat time*). Right, red ✗ *what it costs*: a stack of small rose overhead blocks growing with each interrupt; a straight blue timeline "x then y" that gets cut into pieces by rose interruptions (*no longer deterministic*); two threads crossing with a lightning bolt (*race condition*); a chip-swap icon (*less portable*). "Every interrupt is a little background task you can't see in the main loop. That's its power, and its price."
- **The rule card:** three lines appear, each with a rose chip: *time-critical* · *expensive to check, and rare* · *a short background task that smooths things out*. "If your problem isn't one of these three, try solving it without an interrupt first." The feed timer is held up against the card: none of the three fits well. "Feeding a chicken isn't time-critical. It's easy to check, and it happens on a schedule."

**Terms introduced:** foreground/background task, determinism, race condition.

---

### 11.5 Avoiding interrupts: polling *[pp. 159]*

**What the source covers:**
- Some needs can be met in hardware (a faster processor keeps up with time-critical events); others need software.
- In the chicken system, the fox button and feed timer were interrupts that send events to the main loop. If the system does nothing but handle those events, it is simpler to maintain when you can always see what the code is waiting for.
- One case where you can't avoid them: when the processor sleeps, an interrupt is what wakes it.
- **Polling:** the processor doesn't mind being asked "are you done yet?" over and over. Polling costs processor time even with no events, but if the code sits in an idle loop anyway, checking for events there is free. One subtlety: when polling for hardware to finish something, add a timeout in case you miss the event or the hardware didn't get the command.
- For the chicken, all we need is to wait for time to pass, and many embedded systems spend a lot of their cycles doing just that.

**Check:**
- The source's forward reference to a later chapter on sleep becomes a plain statement: "a sleeping processor needs an interrupt to wake it."

**How it plays in the video:**
- **Asking politely:** a stick figure asks a slate chip *"Done yet?"*, again, again; by the fifth time the stick figure's speech bubble turns red (*rude between people*), but the chip's stays calm (*fine for a processor*). "A person gets annoyed after the fifth 'are you done yet?'. A processor doesn't care."
- **The idle loop:** a blue loop drawn as a circle with three checks on it: *fox button pressed?* · *time to feed?* · *anything else?* Each check is a short polling read of a lilac status bit. "If the main loop is going round anyway, checking costs almost nothing, and every thing the system waits for is right there in the code." A gold stopwatch attaches to one check that waits on hardware: *add a timeout*, and a red ✗ path shows a missed event being caught by it. A small grey caption at the edge: *one case you can't poll: a sleeping processor needs an interrupt to wake up.*

**Terms introduced:** polling, idle loop, timeout.

---

### 11.6 The system tick, fenceposts and jitter *[pp. 159–162]*

**What the source covers:**
- Many systems have a **tick** that marks time passing, often every 1 ms. It doesn't have to be 1 ms: an audio system running at 44,100 Hz might tick at that rate.
- The tick is a timer interrupt counting time. Still an interrupt, but a far less specific one that solves a broad range of problems. It gives `void DelayMs(tTime delay);`.
- `DelayMs` waits approximately that long, because of **fenceposts and jitter**; it is poor for a single millisecond, but for 10 or 100 ms the error stops mattering. For 1 ms accuracy, use a faster tick and weigh the extra interrupt overhead.
- **Fenceposts:** a 100 m fence with posts 10 m apart needs 11 posts, not 10. Same with ticks: to cover at least the delay, add one.
- **Jitter:** the call to `DelayMs` almost never lands on a tick, so the first tick comes early.
- You choose: wait no more than the delay (with a 1 ms delay, you may wait less than a processor cycle) or no less than it (with a 1 ms delay, up to 2 ms minus a processor cycle). Pick what makes the application robust, and make the code clear.
- The figure: a fence (posts 1–11 at 0–100 m) above a tick line (system ticks 1–11); the delay starts between ticks 3 and 4; under ticks 4–9 the ticks counted 1–6 and the real time passed 0.5, 1.5, 2.5, 3.5, 4.5, 5.5 ms; a bracket with a question mark spans 4.5–5.5.

**Check:**
- Fence: 100 m / 10 m = 10 gaps ⇒ 11 posts. ✓
- Figure: starting 0.5 ms before tick 4, the nth tick counted is at n − 0.5 ms. Counting 5 ticks ends at 4.5 ms (short of 5 ms); counting 6 ends at 5.5 ms. ✓ **Pause beat 2 answer: 4.5 ms.**
- In general, counting n ticks from a random moment waits somewhere between n − 1 and n ms; counting n + 1 waits between n and n + 1 ms. This matches the source's two 1 ms cases: counting 1 tick waits as little as a processor cycle; counting 2 waits up to 2 ms minus a cycle. ✓
- **Correction:** the source says "the delay will always start after a tick, so that DelayMs will always be longer than the number of ticks indicated." That contradicts its own figure and its own 1 ms examples: because the call lands *after* a tick, the first tick comes *early*, so counting n ticks is *shorter* than n ms. Only with the added one is it at least n ms. The video says: "counting n ticks gives you somewhere between n − 1 and n milliseconds."

**How it plays in the video:**
- **The tick:** a gold scope panel with a steady pulse train, one pulse per ms; each pulse is a tiny rose interrupt that adds one to a lilac counter `gSystemTicks`. A grey side note: *needn't be 1 ms: an audio system might tick at 44,100 Hz*. "Still an interrupt, but a general one. Every other timing need can ride on it." The signature types in on a blue card: `void DelayMs(tTime delay);`.
- **The fence:** gold posts drawn one by one along a 100 m line, numbered as they go; a hasty "10" label flashes red, then post 11 lands at 100 m, green ✓. "Ten gaps need eleven posts. Ticks are posts; milliseconds are the gaps."
- **Pause beat 2 (4 s countdown):** the tick line from the fence (ticks 1–11, gold) with a blue arrow dropping between ticks 3 and 4: *`DelayMs(5)` called here, half-way between ticks*. On screen: *It waits for 5 ticks. How long does it really wait?* Countdown ring top-right. Reveal: under ticks 4–8 the counted ticks 1–5 appear, and beneath them the real time 0.5, 1.5, 2.5, 3.5, **4.5 ms**, red ✗ *short by half a millisecond*. Then tick 9 adds count 6 at 5.5 ms, green ✓ *at least 5*. "The first tick comes early, because you started between ticks. Count n ticks and you get between n − 1 and n milliseconds. Add one for at least n."
- **Pick your side:** two gold bars for a 1 ms delay: *count 1: as little as one processor cycle* and *count 2: up to 2 ms*. "Neither is wrong. Choose the one your application can live with, and say so in the code." Caption: *for 10 or 100 ms, the error hardly matters*.

**Terms introduced:** system tick, `DelayMs`, fencepost error, jitter.

---

### 11.7 TimeNow, TimePassed and rollover *[pp. 162]*

**What the source covers:**
- Calling `DelayMs` until the next feed would block the system: it couldn't respond to anything else.
- Add two functions: `tTime TimeNow();` returns the tick counter; `tTime TimePassed(tTime since);` says how much time has passed. Code never reads the counter directly; it asks `TimePassed`. `DelayMs` itself is just `TimeNow` then waiting until `TimePassed` exceeds the delay; in between, the system can do other things. In effect, a kind of polling.
- The counter counts ticks since boot and will roll over to zero. 16-bit unsigned at 1 ms: every 65.5 s, so you can never measure 70 s. 32-bit: 4,294,967,296 ms, about 49.7 days. 64-bit: about 0.58 billion years ("half an eon"; will there really be no power cut before then?). The variable's size sets the longest time you can measure.
- Systems can misbehave at rollover; write the time-measuring function to handle it:
  ```c
  tTime TimePassed(tTime since) {
    tTime now = gSystemTicks;
    if (now >= since) {return (now - since);}
    // rollover has occurred
    return (now + (1 + TIME_MAX - since));
  }
  ```

**Check:**
- 2^16 ms = 65,536 ms = 65.5 s ✓; 70 s > 65.5 s ✓. 2^32 ms = 4,294,967,296 ms = 4,294,967 s / 86,400 = 49.7 days ✓. 2^64 ms ≈ 1.845 × 10^19 ms = 1.845 × 10^16 s ≈ 5.85 × 10^8 years = 0.58 billion years ✓.
- The rollover branch: with a 16-bit `tTime` (`TIME_MAX` = 65,535), `since` = 65,530 and `now` = 5: ticks from 65,530 to 65,535 are 5, to 0 is 6, to 5 is 11. Formula: 5 + (1 + 65,535 − 65,530) = 5 + 6 = **11** ✓. **Pause beat 3 answer: 11.** The code is right as written, assuming `tTime` is unsigned and `TIME_MAX` is its largest value (the source implies both; neither is defined in the text).
- Not shown on screen: for an unsigned `tTime`, plain `now - since` already gives 11 by wrap-around arithmetic, so the `if` is belt and braces. See Open choices.

**How it plays in the video:**
- **Don't block:** the chicken and feeder again; a blue `DelayMs(FEED_TIME)` card freezes the main loop; the fox button gets pressed and its rose ring pulses unanswered, red ✗. "Wait with `DelayMs`, and nothing else happens while you wait, including the fox."
- **Ask the clock instead:** two blue cards, `TimeNow()` (*how many ticks since boot*) and `TimePassed(since)` (*how many since then*). The main loop circle from §11.5 returns, now with `TimePassed(start) > delay?` as one of its checks, and the other checks keep turning. "Note the time, go do other work, look again later. It's polling, against a clock."
- **Rollover:** a lilac counter drawn as an odometer. Three sizes in a table, each odometer spinning to all-ones and back to zero: *16-bit · 65.5 seconds* · *32-bit · 49.7 days* · *64-bit · 0.58 billion years*. A 70-second gold bar is laid against the 16-bit row and overhangs it, red. "The size of the counter is the longest time you can measure. The 64-bit one outlasts the power supply."
- **Pause beat 3 (4 s countdown):** the `TimePassed` code card. Beside it a 16-bit lilac odometer: `since = 65530`, then it spins past 65535 to 0 and stops: `now = 5`. On screen: *16-bit ticks. `since` was 65,530; now it reads 5. What does `TimePassed` return?* Countdown ring top-right. Reveal: `now >= since` lights red (5 ≥ 65,530 is false); the rollover line evaluates step by step: `1 + 65535 − 65530` → `6`, then `5 + 6` → **`11`**. Below, a gold ruler counts the ticks: 5 up to the top, 1 to wrap, 5 more = 11. "Eleven ticks passed. The counter went backwards; time didn't."

**Terms introduced:** `TimeNow`, `TimePassed`, rollover, `tTime`.

---

### 11.8 Time-based events *[pp. 162–163]*

**What the source covers:**
- The feed timer becomes a time-based event on the tick. After dispensing food, save the time; during housekeeping, check whether the timeout has passed:
  ```c
  lastFoodTime = TimeNow();
  …
  if (TimeSince(lastFoodTime) > CHICKEN_FEED_TIMEOUT)
    // dispense some food
  ```
- In between, the system does whatever it needs: listens for commands, checks the chicken's panic button, plays Tetris.

**Check:**
- **Correction:** `TimeSince` is never declared; the function defined just before is `TimePassed`. On screen: `if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT)`.

**How it plays in the video:**
- One frame: the two blue lines on a code card, `lastFoodTime = TimeNow();` under the feeder as grain drops, then the `if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT)` line sitting in the main loop circle. A gold timeline runs between the two moments; on it, small icons pop up and finish: a command bubble, the fox button check, a tiny falling-blocks game. "The feed timer isn't its own interrupt any more. It's one line in the loop, and you can see exactly what it's waiting for." Small amber tag: *corrected: `TimePassed`, the function defined above*.

**Terms introduced:** time-based event.

---

### 11.9 A very small scheduler *[pp. 163–164]*

**What the source covers:**
- For things that recur, a timer can drive a mini-**scheduler** that calls a callback function (a **task**). Tip: at this point you are re-creating an operating system; if the mini-scheduler keeps growing, consider using one.
- Example: add an **egg check** that slowly blinks a red light if there's an egg. Simpler as a background task than as another time-based event.
- Main loop for a scheduler that runs about once a second (fine for a slow blink, too sluggish for other events):
  ```
  Run the scheduler after initialization is complete
  LastScheduleTime = TimeNow()

  Loop forever:
    if TimePassed(LastScheduleTime) > ONE_SECOND
      Run the scheduler, it will call the functions (tasks) when they are due
      LastScheduleTime = TimeNow()
  ```
- A task holds its callback, the next time to run, the period (for periodic tasks) and whether it is enabled:
  ```c
  struct Task;                                    // forward declaration of the struct
  typedef void (*TaskCallback)(struct Task *);    // type of the callback function

  typedef struct Task {
    tTime runNextAt;          // next timer tick at which to run this task
    tTime timeBetweenRuns;    // for periodic tasks
    TaskCallback callback;
    int enabled;              // current status
  };
  ```
- The calling code shouldn't know the internals, so tasks have an interface:
  ```c
  void TaskResetPeriodic(struct Task *t);
  void TaskSetNextTime(struct Task *t, tTime timeFromNow, tTime now);
  void TaskDisable(struct Task *t);
  ```
- The scheduler's one main interface, `void SchedulerRun(tTime now);`: it walks its task list; for each enabled task whose `runNextAt` has passed, it calls the callback. It sits in the main loop, running whenever nothing else is.
- Tasks are not interrupt-level: no real-time work, and they must be polite and give control back quickly, because nothing preempts them as an operating system would.
- To attach a task: allocate it, set its callback, first run time and period, then hand it over with `void SchedulerAddTask(struct Task* t);`.

**Check:**
- **Correction:** `typedef struct Task { … };` declares no type name, so the `typedef` does nothing (compilers warn that it is ignored). Every other line uses `struct Task`, so the intended form is the plain struct definition. On screen:
  ```c
  struct Task {
    tTime runNextAt;          // next timer tick at which to run this task
    tTime timeBetweenRuns;    // for periodic tasks
    TaskCallback callback;
    int enabled;              // current status
  };
  ```
- The `TaskCallback` typedef reads correctly: a pointer to a function taking `struct Task *` and returning `void`; the forward declaration lets it name `struct Task` before the struct is defined. ✓
- The PDF's text layer runs the struct fields onto one line with the comments after them; the rendered page shows one field per line with comments beside each. Use the rendered layout.
- Names agree across snippets: `TimeNow`, `TimePassed`, `runNextAt`, `SchedulerRun`, `SchedulerAddTask`, `struct Task *`. ✓
- The source's prose and pseudo-code say both "runs whenever nothing else is" and "about once a second" (gated by `TimePassed > ONE_SECOND`); both are kept, as two ways to call it from the loop; the video shows the once-a-second loop since that is the code given.

**How it plays in the video:**
- **Why a scheduler:** the main loop circle is getting crowded: feed check, fox check, and now a new peripheral, a red LED by the nest with an egg icon. "Add an egg check: if there's an egg, blink a red light, slowly. You could write another time-based event. Or you could stop writing them one at a time."
- **The loop:** the pseudo-code on a blue card; a gold one-second metronome beside it; on each beat, a teal `SchedulerRun(now)` box lights and looks down a list. "Once a second is plenty for a slow blink. It would be far too slow for the fox."
- **A task:** the `struct Task` card (corrected, small amber tag *`typedef` with no name dropped*) built field by field, each with an icon: `runNextAt` (gold clock), `timeBetweenRuns` (gold loop arrow), `callback` (teal arrow to a blue function box), `enabled` (a switch). Then the `TaskCallback` typedef above it, the arrow drawn as a teal function pointer. Below, the three teal interface functions as a bar between the blue caller and the struct: "Callers set times and switch tasks off through these. They never touch the fields."
- **Running and adding:** three task cards in a list: *feed chicken (every N hours)*, *egg check / blink (every second)*, *disabled*. `SchedulerAddTask(&eggTask)` slides a card into the list. `SchedulerRun(now)` walks the list: the disabled card is skipped (grey); a card whose `runNextAt` hasn't come is passed; a due card's callback runs and the LED blinks red. Then the limits, two caption lines: *not interrupt-level: no real-time work* · *cooperative: a task must give control back quickly; nothing will take it away*. One slow task card is drawn holding the loop up while the fox's rose ring pulses, red ✗. Grey closing tip: *if this keeps growing, you are writing an operating system; consider using one.*

**Terms introduced:** scheduler, task, callback, periodic task, cooperative (not preemptive) tasks.

---

### 11.10 Publish and subscribe *[p. 164]*

**What the source covers:**
- The scheduler is an instance of the **publish/subscribe** pattern (also called observer, or pub/sub): the scheduler publishes how much time has passed; tasks subscribe at their own intervals.
- The name comes from newspapers: one part of the code publishes, others subscribe, some take only part of it (the Sunday edition only). The publisher is loosely coupled: it doesn't know its subscribers individually, it just sends.
- More useful still with several kinds of data, for example passing messages so each part of the system receives only what it cares about. When one object has information that many others want, consider this pattern.

**Check:**
- No code. "Observer" is the source's own alternative name; kept as a one-word mention.

**How it plays in the video:**
- One frame: a blue newspaper-press box labelled *scheduler: time passed* sends identical gold papers along a teal channel. Three subscribers take them at different rates: the feeder (every few hours), the egg blinker (every second), and one with a *Sunday only* tag. A fourth subscriber is added; the press doesn't change. "The publisher doesn't know who's reading. Add a subscriber and nothing upstream changes." Second beat: the papers change colour into several kinds (button events, sensor readings), each subscriber taking only its own colour. "With one kind of news it's a scheduler. With many, it's a message system."

**Terms introduced:** publish/subscribe (observer) pattern, loose coupling.

---

### 11.11 Outro: an interrupting cow, and a question not to ask *[pp. 166–167]*

**What the source covers:**
- The chapter's closing interview question is a *what not to do*: "Know any good jokes?" It's a bad interview question, though not as bad as questions about race, religion, gender, age, national origin, marital situation or disabilities, many of which are illegal to ask in the US and all of which are unprofessional. The aim of an interview is to learn whether someone can do the job and whether you can work with them. Hiring clones of yourself is fast but short-sighted; diversity of thought pays off, and getting it takes diversity of everything else. Rule of thumb: don't ask about things that don't matter to the job or that people can't control. Would you ask an intelligent mystery device the same question? This extends to the lunch outing ("So, do you have any kids?": don't). Let them raise what they want; "Any interesting hobbies?" is fine.
- The closing figure: a sequence diagram of the interrupting-cow knock-knock joke. Two lifelines, *Me* and *You*, time running down. (1) Me → You *Knock!* (2) *Knock!* (3) You → Me *Who's there?* (4) Me → You *Interrupting cow* (5) You → Me *Interrupting* (6) You → Me *cow* (7) Me → You *Moooo!*, labelled *Asynchronous* (8) You → Me *who?*, dashed, arriving after the moo.

**Check:**
- Message numbers and directions read from the rendered page: 1, 2, 4, 7 go Me → You; 3, 5, 6, 8 go You → Me; only 8 is dashed. ✓
- The interview content is used only as the source states it, with no names. The "illegal in the US" point is left out of the voice (it needs legal nuance the video can't give); the rule of thumb and the mystery-device test are kept.

**How it plays in the video:**
- **The joke, as a sequence diagram:** two lifelines drawn as slate posts, *Me* (rose, the interrupter) and *You* (blue, the main code). Messages arrive one per beat, the voice reading them: *Knock! · Knock! · Who's there? · Interrupting cow · Interrupting… · cow…* — and before *who?* can be sent, a rose arrow *Moooo!* cuts across, tagged *asynchronous*. The *who?* arrow follows, dashed, too late. "That's an interrupt: it doesn't wait for you to finish your sentence. Your code finishes it afterwards, exactly where it stopped." A faint overlay maps it: *Me = IRQ · Moooo! = ISR · who? = the main loop carrying on*.
- **A question worth being able to answer, about the interview itself:** a card: *"Know any good jokes?"* with a red ✗. "Here's a question that doesn't belong in an interview, however much you like jokes." Three short lines: *ask what matters to the job* · *don't ask about what people can't control* · *would you ask a clever mystery device the same thing?* A small lunch-table icon with *"So, do you have kids?"* struck through. "An interview asks: can they do the work, and can you work together? Different minds solve problems you can't. Let them bring up what they want to talk about."
- **Recap, four lines over the board**, each with its colour chip:
  1. *Mask, configure, unmask, start:* an interrupt needs both its peripheral's enable and the interrupt controller's, and the right bit (lilac).
  2. *Save interrupts for their special power:* time-critical, rare and costly to check, or a short background task (rose).
  3. *Otherwise, poll against a tick:* `TimeNow` and `TimePassed`, with fenceposts, jitter and rollover handled (gold).
  4. *A small scheduler runs polite, periodic tasks,* and is publish/subscribe in miniature (blue/teal).
- End card: *Purpose-Built · video 11 of 11*.

**Terms introduced:** sequence diagram (named), asynchronous message.

---

**Frame plan:**
- 11.1 Cold open — 2
- 11.2 Refresher: the interrupt path — 1
- 11.3 Configuring an interrupt: mask, set up, unmask — 5 (pause beat 1)
- 11.4 When to use interrupts, and what they cost — 2
- 11.5 Avoiding interrupts: polling — 2
- 11.6 The system tick, fenceposts and jitter — 4 (pause beat 2)
- 11.7 TimeNow, TimePassed and rollover — 4 (pause beat 3)
- 11.8 Time-based events — 1
- 11.9 A very small scheduler — 4
- 11.10 Publish and subscribe — 1
- 11.11 Outro: an interrupting cow, and a question not to ask — 3
- **Total: 29 frames, ≈ 16.5 min**

**Corrections to the source:**
- `NVIC->ICER[0] = (1<<2)` and `NVIC->ISER[0] = (1<<2)` set bit 2; timer 2 is interrupt 28 in the source's own vector table, so both need `(1<<28)` (0x10000000).
- The prose calls the timer's register the "match control register"; the code writes `DIER` and `CR1`. The video names them by what the code's comments say.
- `NVIC->ISER[0]` is called a "global interrupt-enable"; it enables one interrupt in the interrupt controller, not all interrupts. The video says "the interrupt controller's enable".
- "DelayMs will always be longer than the number of ticks indicated" contradicts the figure and the 1 ms examples: counting n ticks waits between n − 1 and n ms, which is why you add one.
- `TimeSince(lastFoodTime)` should be `TimePassed(lastFoodTime)`; `TimeSince` is never defined.
- `typedef struct Task { … };` declares no type name; the `typedef` is ignored. Shown as `struct Task { … };`.

**Open choices:**
- Title alternatives: "Two Switches and a Tick"; "The Interrupting Cow".
- `TimePassed`'s rollover branch is correct but unnecessary for an unsigned `tTime` (`now - since` wraps to the same 11). Add a grey one-line caption after pause beat 3, or leave the source's version unremarked? (Left unremarked for now.)
- `SchedulerRun` compares the current time with `runNextAt` ("later than"); a plain `>` has the same rollover hazard §11.7 just fixed. Worth a caption, or leave it, since the source doesn't go there?
- The interview frame keeps the source's message but drops "illegal in the US". Keep it out, or put it back as a caption?
- §11.3 shows `(1<<28)` as the corrected value from the source's vector table. If the series prefers not to show a bare 28, `(1 << TIM2_IRQn)` would need a vendor header name the source never shows; kept as `(1<<28)`.


---

## 10. Running order and runtime

| # | Title | Frames | Length | Pauses |
|---|---|---|---|---|
| 1 | Made for One Job | ≈ 28 | ≈ 16 min | 3 |
| 2 | Draw It Four Ways | ≈ 32 | ≈ 19 min | 3 |
| 3 | One Interface, Any Pipe | ≈ 33 | ≈ 20 min | 3 |
| 4 | The Datasheet Is the API | ≈ 32 | ≈ 20 min | 3 |
| 5 | Boxes, Beeps and Probes | ≈ 30 | ≈ 18 min | 3 |
| 6 | Tests on Command | ≈ 32 | ≈ 20 min | 3 |
| 7 | Flip One Bit | ≈ 32 | ≈ 20 min | 3 |
| 8 | Every Button Bounces | ≈ 26 | ≈ 15 min | 3 |
| 9 | Divide by 200,000 | ≈ 31 | ≈ 19 min | 3 |
| 10 | Save, Look Up, Call, Restore | ≈ 30 | ≈ 18 min | 3 |
| 11 | Wait for the Tick | ≈ 29 | ≈ 16.5 min | 3 |
| | **Total** | **≈ 335** | **≈ 3 h 22 min** | **33** |

**Boundaries between parts.**
- `LEDBlink()` and the closing facade sentence (first lines of p. 115) belong to video 7, and video 8 opens at "The Input in I/O".
- The first two sentences of p. 82 (the 10x probe, "get help") belong to video 5, and video 6 opens at "Testing the Hardware".
- The documentation list at the top of p. 68 belongs to video 4.

**Decisions on the parts' open choices** (these override any "Open choices" list in a part). Each part keeps its first-listed title.

- **Across the series**
  - Diagrams are clean vector drawings in the §11 colours, never hand-drawn.
  - SPI is voiced "S-P-I" everywhere, and I2C "I-squared-C".
  - Product and vendor names may be spoken where the source uses them (Arduino, Raspberry Pi Pico, STM32), but chips and boards are drawn as generic icons with no logos.
  - Code or output that is the video's own, not the source's, is fine when it is minimal and plainly illustrative. Never present it as a quotation.
- **Video 1**
  - Show the hello-world program.
  - Drop the optimisation quotation, keeping its principle.
  - Keep pause beat 3.
- **Video 2**
  - Keep both consistency fixes: Backlight → PWM out, and Generated graphics under Rendering.
  - Keep the SPI "why not" in beat 2's answer.
  - Cut the closing `test`-tab beat and end on pause beat 3.
- **Video 3**
  - The video's own enum names are fine.
  - Keep `LogInit` as the source writes it.
  - For the version, show only the three fields and their sizes, with no byte picture.
  - The outro question gets a short silent beat, not a ring.
- **Video 4**
  - Leave the vendor chip outlines unlabelled.
  - Keep the two I/O-map rows, captioned "example".
  - Keep the 16-week illustration.
  - Drop the joke rows from the ratings table.
- **Video 5**
  - Leave the 6.6 V power-sharing reasoning out.
  - Keep pause beat 1 (the pull-up) and the plain cold-open question.
- **Video 6**
  - Show the `errorCodes.h` enum as code, and use the video's own terminal output.
  - No erased-flash aside.
  - The interview question is an untimed outro card.
- **Video 7**
  - For the STM32 direction line, show a note, not code.
  - Keep the round-number delay arithmetic, captioned "for example".
- **Video 8**
  - Add the one-line `volatile bool buttonPressed;`.
  - Add a minimal C sketch of injection with a function-pointer handler, marked as a sketch.
  - Keep the edge count of 9.
- **Video 9**
  - Call the chip "our example chip", not the ATtiny45.
  - The video's own calculations (13 Hz, 26 Hz, 8 Hz, the 200 Hz PWM) are fine.
  - Keep pause beat 1 (8 ticks, not 6).
  - The interview question goes in the outro.
- **Video 10**
  - Pause beat 1 offers four choices (5% · 25% · 50% · 75%).
  - Drop the STM32 listing's comment numbers.
  - Name priority inversion in one caption.
  - The swap caller is fine.
- **Video 11**
  - Add a grey caption after pause beat 3: with unsigned arithmetic, `now - since` already gives 11.
  - No `SchedulerRun` caption.
  - Leave out "illegal in the US".
  - Keep `(1<<28)`.

---

## 11. Visual language and recurring motifs

These hold across all eleven videos, so a viewer who watches several sees one system.

- **Ground and type:** near-black ground (#16181d), warm paper-white text. Figtree is used for words, and JetBrains Mono (no ligatures) for code, registers and numbers.
- **Roles have colours, everywhere:**
  - **software you write** (C code, modules, the application): blue #6aa9ff
  - **interfaces and abstraction layers** (APIs, HALs, drivers, a facade, an adapter, a function pointer): teal #5ec4b6
  - **hardware** (the microcontroller, peripherals, boards, chips): slate #9aa3b5 bodies. Pins, wires and traces are copper orange #e08a5b.
  - **registers and bits** (bit rows, masks, hex values, register names in code): lilac #b39dff
  - **signals and time** (waveforms, voltages on a scope, clock ticks, timer counts, durations): gold #ffbf5e
  - **interrupts and events** (IRQ lines, ISRs, the vector table, a button press arriving): rose #ee8fd8
  - **results:** green #5fd99a with a ✓ for works or passes; red #ff6b6b with a ✗ for fails, a fault or smoke
- **The board** is a slate microcontroller with labelled copper pins. Peripherals hang off it: an LED, a button, a flash chip, a sensor, a motor. The same board recurs, so a viewer always knows where the software is.
- **Registers** are a row of 8, 16 or 32 lilac bit cells, numbered from the right (bit 0). Set bits are filled. Masks and operations (`|=`, `&= ~`, `^=`) animate bit by bit.
- **Signals** are drawn on a scope-like dark panel with a faint grid. A digital line is a gold square wave. A bouncing switch shows its chatter, and a PWM line shows its duty cycle as a shaded share of each period.
- **Software structure** is drawn as blue module boxes. Teal interface bars separate them from slate hardware below, and layering diagrams stack from hardware at the bottom to the application at the top.
- **C code** sits on a code card. Its gutter colours each line's role: blue for application code, teal for an interface, lilac for register access, rose for an ISR.
- **People and characters** are plain flat icons, never faces of real people.
- **Pause beats** use the countdown ring in the top-right corner (4 s) and ask the viewer to predict before the answer appears.
