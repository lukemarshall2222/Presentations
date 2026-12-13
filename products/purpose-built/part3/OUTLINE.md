# One Interface, Any Pipe
### Interfaces that start with init, a logging module built from three requirements, state hidden with `static` and shared on purpose, and a sandbox that runs the product's algorithm on a PC
*An explainer for the part of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.) that runs from "Creating Interfaces" to the end of its architecture chapter: PDF pp. 37–50 (printed pp. 36–49). Code, corrections and worked answers are the series' old outline's (`products/purpose-built/OUTLINE.md`, Part 3 and its Check notes), never the source's slips (Appendix A). Production metadata only: the screen and the voice never cite it.*

A rendered video (Remotion, 1920×1080) of 33 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 33 files `F01.mp3` … `F33.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title band's "Purpose-Built · video 3 of 11" (F02) and the old end band (F33) are dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; page tags like *[pp. 43–46]* are production notes only. The recorded voice refers only to "this video" (F02), meaning this one; its two borderline phrases, "a quick refresher" (F03) and "look again at the four standard sketches" (F30), are left as recorded (Appendix D).
- **No people on screen.** The voice mentions roles only ("the next person to add a feature", "someone with a debugger", "the team", "the user"); none is drawn. Anything drawn is a board, a chip, a pipe, a fitting, a box, a file or a code card. The conference phone (S10-2) and the music player are plain flat icons, with no brand.
- **Forward references are dropped** on screen. The voice makes none outside this video.
- **Code and numbers exactly as the old outline has them,** with its corrections applied: `struct sLogStruct { … };` declared as a tag; `;` after `LogSetOutputLevel(…)` and `LogVersion(…)`; the level order `eDebug < eInfo < eWarning < eError < eCritical < eNoLogging` with the threshold rule; "a three-part version: major, minor, build", never "semantic versioning"; `nullptr` in both places and `Singleton() {}` in the singleton; no stray space in `logData->outputLevel`. The level and subsystem enum names other than `eNoLogging` are the video's own and are captioned *for example*. Anything drawn that is not from the source is labelled: *illustration* for the plumbing (couplings, valves, gauges, the manifold, the hose, the test rig, the threads), *for example* for invented values (the set-points, the EEPROM's version, the `Log(eDisplay, eWarning, "frame late")` call), *sketch* for the video's own code and notes (the init flag, the `count` function). Appendix A.12 lists them.
- **The voiceover is fixed.** Same 33 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (10.96 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "serial" (8.72 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S3.3, F11; S6.3, F22; S8.2, F27), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up. F33 has a 2-second silent beat (`<gap 2>`) after its open question: no ring, and nothing moves.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S5-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which pipe a log line goes down, which init opens which, how a threshold lets a message through, where a version can be found, how far a public global reaches, what `static` keeps, how a singleton refuses a second instance, why `#error` fires though nothing calls the function, what the sandbox keeps and what it replaces. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S1-3 recalls S1-2's valves; S3-3 recalls S3-2's relief valve; S3-4 recalls S2-2's scope; S5-2 recalls S3-2 and S3-4; S5-5 recalls S5-2's hose and S5-3's wall; S6-2 recalls S5-3's wall; S7-2 recalls S7-1's triangle; S8-2 and S8-4 recall S8-1's rig; S10-1 recalls S1-2, S5-4, S5-5, S6-1, S6-2, S8-1 and S8-2).
  - **The metaphor world of this video is plumbing:** a standard coupling with pipes threaded on and off under it, the bolt pattern every driver flange shares and a reducer that adapts one to another, valves opened down a line to prime it, a handwheel against its stop, a manifold whose outlet never grows, a pressure-relief valve and its set-point, a quarter-turn shutoff and a plumb line, a cascade of overflow basins, a part's rating cast into its collar, pipe spools fabricated out of step, a P-trap that always keeps a little water, a hose threaded through every room, a dye test, concealed pipework, runs strapped into one bundle, the one service main, a capped test tee, supply and return lines, a test rig with its tanks and vessels, threads that look alike but don't mate, a detail callout on a drawing, a riser diagram. Plain diagram motion (a pulse train, code lighting line by line, a sweep down a code card, a time rail) needs no metaphor. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra, a pharmacy, an archaeological dig, a cockpit, a pipe organ, a pinball machine, a watermill, a telephone switchboard, a ferris wheel) or from the taken worlds of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded box, claim ticket, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bin; and none of the devices of the standalone explainer on the same pages (no striped flow with `waves`, no fittings standing for the three requirements, no accordion of words, no scissors, no mixing desk or breaker, no odometer, no About box, no notice board, frosted glass or marbles, no hall of mirrors, no back door with a stamp, no sand tray, no playhead down the script, no Droste zoom, no rulers, no blueprint, no card spread, no shattered phone). Pass and fail marks are the main idea of two slides only (S3-3 and S6-3, two of the pause reveals); there is no stamp of any kind.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text under 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `linearProgressivePixelate` (S2-1, F06): the device's inside, sent down the thin serial outlet, coarsening from the device end to the laptop end: you want a mind meld, you get a serial port;
    - `whiteNoise` (S2-3, F08): everyone else's chatter as static on the shared line, until the other subsystems are turned down: logging is per subsystem;
    - `emboss` (S4-2, F14): the EEPROM's factory version cast into its collar, read before the part is coupled: anything programmed separately carries its own version;
    - `tint` (S5-3, F17): a dye test: lilac dye dropped into a public global turns up in every file that declares it `extern`, and stays home once it is `static`;
    - `mirror` (S7-3, F25): the device side reflected through the model, whose reflection is itself: the same model, with files where the hardware was;
    - `grayscale` (S8-2, F27): everything outside the dashed line drained of colour, the model alone keeping its blue: everything but the model is replaced.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `interpolateColors`, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 19:03.7 of recorded speech (1,143.67 s over 33 frames, including the three 4 s pauses and one 2 s silent beat), about **19:25** with ~0.65 s per scene for tails and gaps. 11 sections, 33 slides. |
| **Assumed audience** | A programmer who can read C (variables, functions, pointers, structs, `#define`, `static` at least by name) and wants to write software for a microcontroller: either an application programmer new to hardware or a hardware person new to software design. |
| **Thesis** | Every module starts its interface with an init that initializes what it depends on, survives being called twice and, at best, resets after a fault. A logging module shows how requirements become an interface: one line of C, `Log(sys, level, msg)`, over whatever pipe the board has. Keep each module's state small and hidden with `static`, and share it only on purpose: one structure, a singleton, or a guarded back door. Then keep the product's algorithm behind views with model-view-controller, so it can run, unmodified, in a sandbox on a PC. |
| **One-line answer** | One interface, any pipe: write to the interface, hide the rest, and keep the model while you replace everything around it. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Module, interface, driver interface** (`open`, `close`, `read`, `write`, `ioctl`), **adapter** (refresher, S1-1).
- **Initialization function (init)**; drivers call it `open`. A **good init** can be called more than once; a **very good init** resets its subsystem and hardware to a **known good state** after a fault.
- **Logging; the pipe** (the video's word for the output path); **subsystem; priority level; output level** (a subsystem's threshold); **global switch**.
- **Firmware version**: major, minor, build.
- **State; data hiding; public global; `extern`; file-scope `static`; function-scope `static`**.
- **Singleton; get instance; constructor; back door; friend class; preprocessor; `#error`**.
- **Model-view-controller (MVC); model; view; controller; model-view pattern; sandbox**.
- **Context diagram, block diagram, organigram, layering diagram; C4 model; 4+1 view model** (named only).

### Notation on screen
- **Code** in JetBrains Mono (ligatures off), on the code card; words in Figtree. Code cards keep the source's identifiers: `Log`, `LogWithNum`, `LogSetOutputLevel`, `LogGlobalOn`, `LogGlobalOff`, `LogVersion`, `LogInit`, `LogInternalState`, `tBoolean`, `FALSE`, `NUM_LOG_SUBSYSTEMS`, `gLogData`, `struct sLogStruct`, `struct sFirmwareVersion`, `PRODUCTION`.
- **Levels and subsystems** (the video's own names, captioned *for example*, except `eNoLogging`, which is the source's): `enum eLogLevel { eDebug, eInfo, eWarning, eError, eCritical, eNoLogging };` and `eComms, eDisplay, eSystem, eSensor, eFirmwareUpdate`.
- **Versions** as `1.3.45`; field sizes as *1 byte · 0–255* and *2 bytes · 0–65,535*. No byte picture (decision of the series outline).
- **Times in the sandbox script** as the source writes them, `00:02.50` (minutes:seconds.hundredths).
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- Abbreviations were spelled for the voice: "L-E-D", "S-P-I", "I-O control" (`ioctl`), "U-S-B", "you-art" (UART), "jay-tag" (JTAG), "ram" (RAM), "E-E-prom", "I-D", "D-A-C", "U-I", "P-C", "M-V-C", "C-four", "four-plus-one".
- Code read aloud: "print-f" (`printf`), "log with num" (`LogWithNum`), "get instance" (`GetInstance`), "new Singleton", "pound-error" (`#error`), "production" (`PRODUCTION`), "C plus plus".
- Numbers: "one dot three dot forty-five", "sixty-five thousand, five hundred and thirty-five". On screen they are written `1.3.45` and `65,535`. See Appendix B.

### Visual language
- **Ground and type,** as the series outline (§11) sets them: near-black ground #16181d, warm paper-white text, dim text #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for code, registers and numbers.
- **Roles have colours, everywhere,** as in the series outline:
  - **blue** #6aa9ff: software you write: modules, the application, C code, the model, message drops;
  - **teal** #5ec4b6: interfaces and abstraction layers: the coupling, flanges and gaskets between modules, adapters, the controller, the walls `static` builds;
  - **slate** #9aa3b5 hardware bodies with **copper** #e08a5b pins, wires and traces: the board, the SPI peripheral, flash, display, DAC, EEPROM; in this video also the pipes themselves (the pipe is the hardware path);
  - **lilac** #b39dff: registers, bits and data: state values, the struct, the version fields, the hose that carries state, the dye;
  - **gold** #ffbf5e: signals and time: scope traces, the clock, the sweep of the preprocessor, the time rail;
  - **rose** #ee8fd8: events: a button press arriving, an event token;
  - **green** #5fd99a with ✓ and **red** #ff6b6b with ✗: results, always with the mark or a word, never colour alone.
- **No extra colours for the plumbing world.** Pipes are slate with copper joints, couplings and fittings teal, gauges and valves slate with gold needles. Water, where it is drawn (the priming fill, the P-trap), is a pale blue tint of the software blue at 30% opacity.
- **Drawing:** flat, thin-outlined, no textures, no logos; the plumbing is schematic, the way a riser diagram is, never photographic. The ground stays calm; cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with labelled copper pins (P1.0–P1.2, TX, RX). Wherever "the hardware" or "the device" is meant: S0-1, S0-2, S1-1 (as the hardware blocks), S4-1, S6-1 (its one serial port), S8-2 (the real player's hardware).
2. **The coupling.** The logging interface as a teal pipe coupling with a union nut, open below; slate pipes thread on and off under it while nothing above it moves. First in S0-2 (three pipes); then S2-3 (requirement 1), S3-4 (its flange engraved with the five functions; the pipe swapped under a still plumb line) and S10-1.
3. **The code card.** A dark card with a gutter coloured by role: blue for application code, teal for an interface, lilac for state and preprocessor lines. On most slides.
4. **The scope panel.** A dark panel with a faint grid and gold traces. S0-1 (Morse), S2-2 (the pulse train and its ghost), S3-4 (callback: the train snaps back).
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples
- **The display → flash → SPI chain** (S1-1 to S1-3): the application calls the display's init, which calls the flash's, which opens the SPI driver; a logging module shares the SPI driver.
- **The logging module** (S0-2, S2, S3, S5, S6): five subsystems (Comms, Display, System, Sensor, Firmware update, *for example*), six levels, five functions, one on/off switch and one level per subsystem as its state.
- **The version `1.3.45`** (S4-1, S4-2, S8-3): major 1, minor 3, build 45; it reappears in the sandbox's log.
- **The music player** (S7, S8, S9-1): the song database and codec as the model; buttons, display and DAC as its views; the sandbox with its script and log.

### Pause beats (4 s countdown ring each)
1. **S3.3, which messages get through?** Setup `LogGlobalOn(); LogSetOutputLevel(eDisplay, eDebug); LogSetOutputLevel(eComms, eError);` and three calls: `Log(eDisplay, eDebug, "redraw row 12");` · `Log(eComms, eWarning, "retrying packet");` · `Log(eComms, eCritical, "link lost");`. *Which of these three messages reach the pipe?* *(Two of the three: the first and the third. eDebug ≥ eDebug, so the display's debug message goes out; eWarning < eError, so the comms warning is dropped; eCritical ≥ eError, so "link lost" gets through. Requirement three at work: comms is quiet, but its critical news still arrives.)*
2. **S6.3, does the production build succeed?** The guarded `LogInternalState()` with `#if PRODUCTION` / `#error "Internal state of logging protected!"`, built with `PRODUCTION` set to 1, and nothing in the product calling the function. *(No. The preprocessor runs before anything is compiled; it reaches the `#error` line and stops the build, just because the code is there. The back door can't ship by accident: to build the product, take the function out. With `PRODUCTION` at 0, the development build goes through.)*
3. **S8.2, what gets replaced?** The music-player sandbox, moved from the PC to the real player. *Which boxes get replaced, and which must stay exactly as they are?* *(Everything but the model. The model is kept, unmodified; the views, the controller and the files are sandbox-only code, and real buttons, a real display and a real DAC take their place. The code you tested on the PC is the code that ships, and the parts you replace need strict interfaces.)*

---

## S0. Cold open (~0.9 min) *[pp. 37–38]*

**S0.1: One LED, in Morse code**
- Sometimes a system's only debug output is one pin with an LED on it, so messages go out in Morse code: dot dot dot, dash dash dash, dot dot dot, S O S. It really happens.
- Most of the time you get more: text messages to some interface. Which interface changes over a product's life.

*Voiceover (recorded, F01, 26.08 s; cues s1 6.08 · s2 12.96 · s3 17.44):*
> Sometimes the only debug output a system has is one pin, with an L-E-D on it. {s1} So you blink your messages out in Morse code. Dot dot dot, dash dash dash, dot dot dot. {s2} S, O, S. No joke: this really happens. {s3} Most of the time you get more than that. You get to write text messages to some interface. But which interface it is changes over the life of a product.

*Animation, slide S0-1 · One LED, in Morse code*
- On "debug" (1.28 s) the board (recurring 1) sets in the upper half, pins P1.0–P1.2 labelled. On "pin," (3.60 s) a copper trace runs out of P1.0 to a resistor, and on "L-E-D" (4.64 s) on to an LED and ground (*illustration*). The scope panel (recurring 4) waits empty across the lower half, its probe on P1.0.
- **The device: the LED's light written as a trace and read back as letters.** s1 (6.08 s): on "blink" (6.64 s) the LED lights once and the trace lifts and falls with it. Then each pulse is drawn as it is said, the LED lighting in step: short pulses on "Dot" (9.04 s), "dot" (9.28 s) and "dot," (9.68 s); long pulses on "dash" (10.32 s), "dash" (10.64 s) and "dash," (11.00 s); short again on "dot" (11.64 s), "dot" (11.88 s) and "dot." (12.16 s).
- s2 (12.96 s): a bracket closes under each group as its letter is said, and the letter drops beneath it: *S* on "S," (12.96 s), *O* on "O," (13.36 s), *S* on "S." (13.84 s). On "No" (14.80 s) a small caption beside the letters: *no joke*.
- s3 (17.44 s): on "text" (20.28 s) the trace's pulses close up into one gold ribbon carrying a short line of text; on "interface." (21.36 s) a dashed teal outline marks where the pin meets the outside: *some interface*. On "life" (24.96 s) a thin arrow draws along the foot of the frame, *the life of a product*, and the dashed outline flickers between three faint shapes; nothing moves after "product." (25.44 s).

**S0.2: One line, three pipes**
- One line of C logs a warning for the display subsystem: `Log(eDisplay, eWarning, "frame late");` (*for example*).
- On the development kit it goes out a spare serial port to a computer; on the custom board, maybe to an LED or two; or into a RAM buffer read over JTAG with the processor stopped.
- The same line of code, three different pipes: the code that logs shouldn't care which is underneath. Title: *One Interface, Any Pipe*.

*Voiceover (recorded, F02, 30.40 s; cues s1 6.00 · s2 10.96 · s3 14.84 · s4 20.48 · s5 27.00):*
> Here's one line of C. Log, for the display subsystem, a warning: frame late. {s1} On the development kit, that line goes out a spare serial port, to a computer. {s2} On the custom board, maybe all you have is an L-E-D or two. {s3} Or the message lands in a buffer in ram, and you read it over jay-tag, with the processor stopped. {s4} The same line of code, three different pipes. The code that logs shouldn't care which one is underneath. {s5} That's this video: one interface, any pipe.

*Animation, slide S0-2 · One line, three pipes*
- On "line" (0.56 s) the code card (recurring 3) sets top-centre and the call types in, each part lighting as it is said: `Log` on "Log," (1.20 s), `eDisplay` on "display" (2.28 s), `eWarning` on "warning:" (3.68 s), `"frame late"` on "frame" (4.64 s) (*for example*). Under the card, the coupling (recurring 2) sets in, open below: *logging interface*.
- **The device: a union nut unscrewed and the next pipe threaded on.** s1 (6.00 s): on "development" (6.48 s) a slate pipe rises to the coupling and its union nut spins tight; on "serial" (8.72 s) the pipe is labelled *serial port* and runs off right in copper to a flat laptop icon; on "computer." (9.84 s) a blue drop leaves the code line, falls through the coupling and down the pipe, and the laptop shows `frame late`.
- s2 (10.96 s): on "custom" (11.20 s) the nut spins loose and the serial pipe slides away; on "L-E-D" (13.36 s) a short pipe ending in an LED threads on; on "two." (14.00 s) the same drop falls and the LED blinks once.
- s3 (14.84 s): on "buffer" (16.16 s) the LED pipe is swapped for one that ends in a lilac RAM buffer; on "jay-tag," (18.00 s) a probe clips onto it; on "stopped." (19.44 s) the board's (recurring 1) clock symbol freezes as the drop lands in the buffer.
- s4 (20.48 s): on "three" (21.96 s) the three pipes stand ghosted side by side under the coupling; on "underneath." (25.68 s) the code line glows, unchanged: *the code doesn't change*. s5 (27.00 s): on "one" (28.48 s) the title *One Interface, Any Pipe* sets along the coupling's flange; nothing moves after "pipe." (29.84 s).

---

## S1. Modules and init (~1.7 min) *[p. 37]*

**S1.1: Refresher: boxes, doors, one shape**
- At the bottom, hardware: the SPI peripheral, a flash chip, a display. The software is boxes: each module hides how it works.
- Between the boxes sit interfaces, the only door into a module. Drivers share one shape: `open`, `close`, `read`, `write`, `ioctl`. An adapter lets one interface sit on top of another, so the flash looks like any other driver.
- If the hardware changes, only the box that touches it has to change.

*Voiceover (recorded, F03, 36.00 s; cues s1 9.04 · s2 13.60 · s3 19.68 · s4 25.92 · s5 32.08):*
> A quick refresher on how the software is built. At the bottom, hardware: the S-P-I peripheral, a flash chip, a display. {s1} The software is boxes. Each module hides how it works. {s2} Between the boxes sit interfaces. An interface is the only door into a module. {s3} Drivers share one shape: open, close, read, write, and I-O control. {s4} And an adapter lets one interface sit on top of another, so the flash looks like any other driver. {s5} If the hardware changes, only the box that touches it has to change.

*Animation, slide S1-1 · Refresher: boxes, doors, one shape*
- On "bottom," (3.36 s) three slate blocks with copper pins (the board's parts, recurring 1) set along the lower third: *SPI peripheral* on "S-P-I" (5.36 s), *flash chip* on "flash" (6.96 s), *display* on "display." (8.12 s).
- s1 (9.04 s): on "boxes." (10.08 s) blue boxes stack above them, *SPI driver*, *Flash*, *Display*, *Application*; on "hides" (11.84 s) each box's face turns opaque. s2 (13.60 s): on "interfaces." (15.04 s) a teal gasket slides into each seam; on "door" (17.92 s) one opening shows in each gasket: *the only door in*.
- **The device: one bolt pattern for every driver, and a reducer.** s3 (19.68 s): on "shape:" (20.88 s) the SPI driver's top flange turns to face the camera, a ring of five bolt holes; each hole takes its name as it is said: `open` on "open," (21.68 s), `close` on "close," (22.40 s), `read` on "read," (23.28 s), `write` on "write," (23.92 s), `ioctl` on "I-O" (24.56 s).
- s4 (25.92 s): on "adapter" (26.48 s) a teal reducer drops between Flash and the driver: five holes on its lower face, Flash's own pattern on its upper face; on "another," (28.76 s) it seats. On "driver." (31.12 s) Flash's own top flange turns to the camera: the same five-hole pattern, *looks like any other driver*.
- s5 (32.08 s): on "changes," (32.80 s) the display block slides out and a different display block slides in; on "box" (33.92 s) only the *Display* box above it redraws; on "change." (35.36 s) a thin green outline runs round every box that did not.

**S1.2: Start with init: who calls whom**
- Almost every module needs an initialization function; drivers usually call it `open`.
- The application calls the display's init; the display depends on the flash, so its init calls the flash's; the flash depends on the SPI bus, so it opens the SPI driver.
- Each module initializes what it depends on. The application calls one init and never needs to know there's an SPI bus under the display.

*Voiceover (recorded, F04, 31.76 s; cues s1 9.68 · s2 13.60 · s3 18.16 · s4 23.36):*
> Now fill in each box's interface. Almost every module needs one thing: an initialization function. Drivers usually call it open. {s1} Who calls it? The application calls the display's init. {s2} The display depends on the flash, so its init calls the flash's init. {s3} And the flash depends on the S-P-I bus, so it opens the S-P-I driver. {s4} Each module initializes what it depends on. The application calls one init, and never needs to know there's an S-P-I bus under the display.

*Animation, slide S1-2 · Start with init: who calls whom*
- On "interface." (1.52 s) the stack from S1-1 stands as a column on the right: *Application*, *Display*, *Flash*, *SPI driver*, over the SPI peripheral. On "initialization" (5.36 s) each box takes a slate valve handwheel on its side, closed, labelled `init`; on "open." (8.72 s) the SPI driver's handwheel relabels `open`.
- **The device: priming the line, valve by valve.** s1 (9.68 s): on "application" (11.24 s) the application's handwheel turns; on "init." (12.80 s) a blue arrow `DisplayInit()` drops to Display.
- s2 (13.60 s): on "flash," (14.96 s) Display's handwheel turns and `FlashInit()` drops to Flash. s3 (18.16 s): on "S-P-I" (19.68 s) Flash's handwheel turns and `SpiOpen()` drops to the driver; on "driver." (22.48 s) the driver's handwheel opens, and a pale fill rises from the bottom box up through Flash, Display and the application, each box's small gauge flicking to *up* as the fill passes.
- s4 (23.36 s): on "initializes" (24.08 s) a caption in the lower left: *each module initializes what it depends on*. On "one" (27.52 s) a slate cover plate slides over the three lower boxes, leaving the application's one handwheel showing; on "display." (31.16 s) the plate reads *an SPI bus? no need to know*.

**S1.3: Called twice, and after a fault**
- A logging module needs the SPI driver too, so it calls `open` as well. A good init can be called more than once: the second call finds the driver already up and does no harm. One common way is a flag: already open? Then just return.
- If the flash fails partway through something, a very good init can be called again to reset the subsystem and its hardware to a known good state.
- A good init survives being called twice; a very good one puts things right after a fault.

*Voiceover (recorded, F05, 36.24 s; cues s1 8.88 · s2 20.56 · s3 24.00 · s4 30.32):*
> Several modules can share one dependency. Here a logging module needs the S-P-I driver too, so it calls open as well. {s1} A good init can be called more than once: the second call finds the driver already up, and does no harm. One common way is a flag: already open? Then just return. {s2} Now suppose the flash fails partway through something. {s3} A very good init can be called again, to reset the subsystem and its hardware to a known good state. {s4} A good init survives being called twice. A very good one puts things right after a fault.

*Animation, slide S1-3 · Called twice, and after a fault*
- On "dependency." (2.16 s) the primed column of S1-2 (callback), every gauge at *up*. On "logging" (3.76 s) a blue *Logging* box sets top-right of the column; on "open" (7.52 s) its own branch pipe tees into the SPI driver, labelled `SpiOpen()`.
- **The device: the handwheel against its stop.** s1 (8.88 s): on "good" (9.04 s) the camera pushes in on the SPI driver's handwheel; on "second" (11.68 s) Logging's call turns it; on "already" (13.20 s) it meets its stop with a small jolt and goes no further; on "harm." (14.64 s) the gauge holds at *up*, *already up*. On "flag:" (16.80 s) a teal note sets beside it, *one way: a flag · already open? ⇒ return* (*sketch*, not the source's code); on "return." (19.52 s) the note's arrow curls back to the caller. The camera eases back out.
- s2 (20.56 s): on "fails" (21.92 s) a red spray bursts from Flash's joint and its gauge drops to *?*; on "partway" (22.40 s) the fill above Flash flickers, *partial failure*.
- s3 (24.00 s): on "again," (25.76 s) `FlashInit()` arrives and Flash's handwheel turns once more; on "reset" (26.32 s) the Flash section drains and refills; on "known" (28.72 s) its needle settles on a green band, *known good state*.
- s4 (30.32 s): on "survives" (31.12 s) a caption, *good: survives being called twice*; on "fault." (35.68 s) a second line under it, *very good: puts things right after a fault*.

---

## S2. A logging module (~1.6 min) *[pp. 37–38]*

**S2.1: The pipe looks smaller**
- A logging module, built to be reused: making a system debuggable is part of making it maintainable, because the next person to add a feature needs to see inside.
- You always want to push a lot through a small pipe, and as the system grows, more modules want to talk. The pipe doesn't grow: as the system gets bigger, the pipe looks smaller.
- You'd like a complete mind meld with the device; you get a serial port, if you're lucky.

*Voiceover (recorded, F06, 31.60 s; cues s1 11.76 · s2 19.76 · s3 25.28):*
> So, a logging module, built to be reused. Making a system debuggable is part of making it maintainable: the next person to add a feature needs to see inside. {s1} The trouble is, you always want to push a lot through a small pipe. And as the system grows, more modules want to talk. {s2} The pipe doesn't grow. As the system gets bigger, the pipe looks smaller. {s3} You'd like a complete mind meld with the device. What you get is a serial port, if you're lucky.

*Animation, slide S2-1 · The pipe looks smaller*
- On "logging" (0.84 s) a slate device outline with two blue modules inside sets centre-left. On "debuggable" (5.20 s) a round sight glass is let into its wall, *see inside* (*illustration*); on "feature" (9.44 s) a small *next feature* box docks beside the device; on "inside." (10.88 s) the two modules show through the glass.
- **The device: a manifold that gains branches while its outlet stays one size.** s1 (11.76 s): on "push" (13.76 s) the two modules' branch pipes join a short manifold that empties into one thin copper outlet, *serial port*, running right to a laptop; blue message drops queue in the manifold. On "grows," (16.88 s) three more modules slide in and the manifold lengthens with three more branches; on "talk." (19.00 s) drops crowd the manifold and a back-pressure gauge on it climbs.
- s2 (19.76 s): on "grow." (20.92 s) a pair of calipers closes on the outlet: the same width as before. On "smaller." (24.40 s) the camera pulls back so the manifold fills the frame and the outlet is a hairline: *as the system gets bigger, the pipe looks smaller*.
- **`linearProgressivePixelate`, the video's only one.** s3 (25.28 s): on "mind" (26.32 s) the sight glass's full picture of the device's inside is sent down the outlet as an image strip; on "meld" (26.72 s) the strip pixelates progressively along its length, fine at the device end and coarse at the laptop end; on "serial" (29.44 s) the laptop holds only a few blocks of it; on "lucky." (30.96 s) the effect ends and the blocky picture stays as a plain image.

**S2.2: Logging takes time**
- A warning before any design: a task runs on a steady beat. Turn logging on and put a log call inside the task: sending the message takes time, so the pulse stretches and the next pulse starts late.
- Logging can slow a processor down a lot. If the system behaves differently with logging on and off, look at how the subsystems' timing fits together.
- If the bug goes away when you turn logging off, the logging was part of the bug.

*Voiceover (recorded, F07, 32.32 s; cues s1 7.92 · s2 15.36 · s3 17.68):*
> Before any design, a warning. Here's a task that runs on a steady beat, every pulse on time. {s1} Turn logging on, and put a log call inside the task. Sending that message takes time, so the pulse stretches. {s2} And the next pulse starts late. {s3} Logging can slow a processor down a lot. If the system behaves differently with logging on and off, look at how the subsystems' timing fits together. If the bug goes away when you turn logging off, the logging was part of the bug.

*Animation, slide S2-2 · Logging takes time*
- On "task" (3.36 s) the scope panel (recurring 4) fills the middle band with a gold pulse train, five pulses evenly spaced; on "beat," (5.04 s) a tick under each rising edge; on "time." (6.88 s) a dim gold copy of the train locks over it: *on time*.
- **The device: the ghost of the on-time train, and the drift between them.** s1 (7.92 s): on "log" (9.44 s) a blue `Log(…)` block drops into the second pulse; on "stretches." (14.32 s) that pulse widens beyond its ghost.
- s2 (15.36 s): on "late." (16.80 s) every later pulse shifts right of its ghost, and each gap between ghost and real edge fills gold: *late*.
- s3 (17.68 s): on "slow" (18.32 s) a caption above the panel, *logging can slow a processor down a lot*; on "differently" (21.68 s) a small *logging on / off* toggle sets beside the panel; on "timing" (25.84 s) the gold gaps brighten once. On "off," (29.60 s) the toggle flips off and the real train slides back onto its ghost; on "bug." (31.76 s) a caption, *the logging was part of the bug*.

**S2.3: Three requirements**
- One: logging must work over different implementations underneath: a serial port, a debug packet on the network, a RAM buffer read over JTAG, or something only the development kit has.
- Two: logging is per subsystem. Working on the display, you don't want everyone else's chatter, but you still need to hear about a catastrophe elsewhere.
- Three: priority levels, so you see every detail of your own subsystem without losing critical messages from the rest.

*Voiceover (recorded, F08, 33.84 s; cues s1 4.32 · s2 16.64 · s3 26.56):*
> So what must the logging module do? Three requirements. {s1} One: it has to work over different implementations underneath. A serial port, a debug packet on the network, a ram buffer read over jay-tag, or something only the development kit has. {s2} Two: logging is per subsystem. Working on the display, you don't want everyone else's chatter, but you still need to hear about a catastrophe elsewhere. {s3} Three: priority levels, so you see every detail of your own subsystem without losing critical messages from the rest.

*Animation, slide S2-3 · Three requirements*
- On "requirements." (3.04 s) three numbered bays open across the frame, left to right.
- s1 (4.32 s): on "different" (6.24 s) bay 1 holds the coupling (recurring 2), open below; pipes thread on under it in turn as named: *serial port* on "serial" (8.80 s), *debug packet, network* on "debug" (9.92 s), *RAM buffer, read over JTAG* on "ram" (11.84 s), a dashed *development kit only* on "development" (15.04 s). Caption: *1 · any implementation underneath*.
- **The device: everyone else's chatter as static on the shared line. `whiteNoise`, the video's only one.** s2 (16.64 s): on "subsystem." (18.64 s) bay 2 shows five subsystem taps, *Comms*, *Display*, *System*, *Sensor*, *Firmware update* (*for example*), all feeding one readout strip; the Display tap is lit. On "everyone" (21.68 s) the other four taps open and the strip fills with `whiteNoise`, the display's messages lost in it; on "but" (23.12 s) the four taps turn down, the noise stops and the display's lines read clearly. On "catastrophe" (24.44 s) one red line from *Sensor* cuts through the quiet strip. Caption: *2 · per subsystem*.
- s3 (26.56 s): on "priority" (27.60 s) bay 3 shows a short level scale, low to high, the top mark red; on "detail" (29.84 s) the Display's small messages land on the lowest marks and show; on "critical" (32.40 s) a red message from another subsystem lands on the top mark and shows too. Caption: *3 · by priority*.

---

## S3. The interface (~2.3 min) *[pp. 38–39]*

**S3.1: Three requirements, one line of C**
- The three requirements fit in one line of C: `void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);`
- The function name is the interface itself: whatever is underneath, you call `Log`. The first argument says which subsystem is talking, the second how important the message is, then the message itself, a plain string.
- The subsystems depend on the product: here communications, display, system, sensor and firmware update (*for example*). The prototype will change, but it's useful shorthand to hand to the team.

*Voiceover (recorded, F09, 31.76 s; cues s1 3.44 · s2 9.28 · s3 12.48 · s4 18.72):*
> Those three requirements fit in one line of C. {s1} The function name is the interface itself. Whatever is underneath, you call Log. {s2} The first argument says which subsystem is talking. {s3} The second says how important the message is. And then the message itself, a plain string. {s4} Which subsystems there are depends on your product: here, communications, display, system, sensor and firmware update. This prototype will change, but it's useful shorthand to hand to the rest of the team.

*Animation, slide S3-1 · Three requirements, one line of C*
- On "line" (2.00 s) the code card (recurring 3) sets centre with a teal gutter: `void Log(enum eLogSubSystem sys, enum eLogLevel level, char *msg);`. The three bays of S2-3 shrink to three small numbered chips above it.
- **The device: dimension callouts, like the spec drawing of a fitting.** s1 (3.44 s): on "function" (3.52 s) a dimension line with end ticks spans `Log` beneath the card, and a leader runs from it up to chip 1; on "underneath," (6.88 s) the callout reads *whatever is underneath*.
- s2 (9.28 s): on "first" (9.48 s) a second dimension spans `enum eLogSubSystem sys`, leader to chip 2, *which subsystem*. s3 (12.48 s): on "second" (12.76 s) a third spans `enum eLogLevel level`, leader to chip 3, *how important*; on "message" (16.00 s) a fourth spans `char *msg`, and on "plain" (17.28 s) it reads *a plain string*.
- s4 (18.72 s): on "subsystems" (18.96 s) a parts list unrolls under the `sys` callout, *for example*, one entry as each is said: `eComms` on "communications," (22.24 s), `eDisplay` on "display," (23.48 s), `eSystem` on "system," (24.24 s), `eSensor` on "sensor" (24.96 s), `eFirmwareUpdate` on "firmware" (25.60 s). On "change," (28.08 s) a title block fills in at the drawing's corner, *prototype: will change*; on "shorthand" (29.52 s) a second line under it, *shorthand for the team*.

**S3.2: Levels, and no printf**
- The levels in order, chattiest first: debug, information, warning, error, critical; at the top, no logging, a setting no message ever uses (enum names *for example*, except `eNoLogging`).
- The rule: a message goes out if logging is on, and its level is at or above its subsystem's output level.
- The message is a plain string, not `printf` with a variable list of arguments: when space runs short, `printf` is one of the first things to go. You usually need one number, so `LogWithNum` takes one integer too.

*Voiceover (recorded, F10, 38.72 s; cues s1 13.76 · s2 20.96 · s3 26.16 · s4 32.48):*
> Now the levels. Their order matters. Debug is the chattiest, then information, warning, error and critical. At the top, no logging: a setting no message ever uses. {s1} The rule: a message goes out if logging is on, and its level is at or above its subsystem's output level. {s2} And the message is a plain string, not print-f with a variable list of arguments. {s3} When space runs short, print-f is one of the first things to go, so the interface carries the bare minimum. {s4} You usually need at least one number, so a second version, log with num, takes one integer too.

*Animation, slide S3-2 · Levels, and no printf*
- On "levels." (0.48 s) a code card on the left with a lilac gutter: `enum eLogLevel { eDebug, eInfo, eWarning, eError, eCritical, eNoLogging };` (*for example*, except `eNoLogging`).
- **The device: a pressure-relief valve with a set-point.** On "order" (1.76 s) a slate relief valve stands on the right, its spring housing marked with a scale (*illustration*); the marks go on as said, bottom to top: `eDebug` on "Debug" (3.36 s), `eInfo` on "information," (5.44 s), `eWarning` on "warning," (6.64 s), `eError` on "error" (7.36 s), `eCritical` in red on "critical." (8.00 s); on "no" (10.08 s) a grey cap mark at the top, `eNoLogging`, and on "uses." (12.80 s) its note, *no message is ever this level*.
- s1 (13.76 s): on "rule:" (13.92 s) two gold comment lines type under the enum: `// output if logging is on globally` and `// and level >= the subsystem's output level`. The valve's set-point needle slides to `eWarning` (*for example*). On "on," (16.48 s) the inlet's shutoff shows open; on "level" (17.28 s) a blue drop marked `eError` rises in the valve and lifts the seat: it passes; on "above" (18.32 s) a drop marked `eInfo` rises and can't lift it; on "output" (19.92 s) the needle glows, *output level*.
- s2 (20.96 s): on "string," (22.32 s) `char *msg` lights on a small `Log` card under the enum. On "print-f" (23.36 s) a bulky `printf` fitting sets beside it, and on "variable" (24.44 s) its inlets multiply, `%d`, `%s`, `…`.
- s3 (26.16 s): on "space" (26.32 s) a code-space bar runs along the foot of the frame, `printf` a wide slab of it; on "short," (27.16 s) the bar fills to its end; on "go," (29.36 s) the `printf` slab is lifted out first, red ✗, *first to go*; on "minimum." (31.60 s) the plain `Log` fitting stands alone. s4 (32.48 s): on "number," (34.12 s) `void LogWithNum(enum eLogSubSystem sys, enum eLogLevel level, char *msg, int number);` slides in under `Log`, its `int number` drawn as one side inlet; on "integer" (37.76 s) the inlet is labelled *one integer*.

**S3.3: Pause: which messages get through?** *(pause 1)*
- Logging is on; the display is set to debug, so it shows everything; comms has been turned down to errors. Three calls: which messages reach the pipe?
- Answer: two of the three. The display's debug message is right at its threshold, so it goes out; the comms warning is below error, so it's dropped; losing the link is critical, above error, so it gets through.
- Requirement three at work: comms is quiet, but its critical news still arrives.

*Voiceover (recorded, F11, 37.23 s; cues s1 16.35 · s2 16.35 · s3 31.39; gap 12.36–16.35 s):*
> Your turn. Logging is on. The display is set to debug, so it shows everything. Comms has been turned down to errors. Here are three calls. Which of these messages reach the pipe? {s1} `<gap 4>` {s2} Two of the three. The display's debug message is right at its threshold, so it goes out. The warning from comms is below error, so it's dropped. But losing the link is critical, and critical is above error, so it gets through. {s3} That's requirement three at work: comms is quiet, but its critical news still arrives.

*Animation, slide S3-3 · Pause: which messages get through?*
- The setup types in at the top left, line by line: `LogGlobalOn();` on "on." (1.84 s), `LogSetOutputLevel(eDisplay, eDebug);` on "debug," (3.84 s), `LogSetOutputLevel(eComms, eError);` on "errors." (7.68 s). Two relief valves (callback S3-2) stand centre-right, below the top-right corner: *Display*, its needle set to `eDebug` on "everything." (5.20 s); *Comms*, its needle sliding up to `eError` on "down" (7.20 s).
- On "calls." (9.28 s) three calls type under the setup, numbered 1–3:
  ```c
  Log(eDisplay, eDebug,    "redraw row 12");
  Log(eComms,   eWarning,  "retrying packet");
  Log(eComms,   eCritical, "link lost");
  ```
  On "pipe?" (11.84 s) the question sets under the code, *Which of these three messages reach the pipe?*, and a copper pipe runs along the foot of the frame.
- s1 and s2 (16.35 s): the countdown ring (recurring 5) runs in the top-right corner from 12.36 to 16.35 s; nothing else moves.
- **The device: three drops tried against two set-points.** s2 (16.35 s): on "display's" (18.07 s) drop 1 rises in the Display valve; on "threshold," (20.43 s) it meets the needle exactly and lifts the seat; on "out." (21.55 s) green ✓ beside call 1, and the drop slides into the copper pipe. On "warning" (22.59 s) drop 2 rises in the Comms valve; on "below" (23.91 s) it stops short of `eError`; on "dropped." (25.07 s) grey ✗ beside call 2, and the drop drains away. On "critical," (27.31 s) drop 3, red, rises in the Comms valve; on "above" (29.15 s) it lifts the seat; on "through." (30.59 s) green ✓ beside call 3, and it joins drop 1 in the pipe.
- s3 (31.39 s): on "three" (32.39 s) a small chip *3 · by priority* lights under the valves; on "quiet," (34.03 s) the Comms valve dims; on "arrives." (36.31 s) the red drop reaches the end of the pipe.

**S3.4: An off switch, and the boundary**
- Two more functions: a global switch, `LogGlobalOn();` and `LogGlobalOff();`. With logging off everywhere, you know for sure it isn't what's changing the timing.
- All logging goes through these five functions; callers get no other way in. The log's own init sets up what it depends on, like the serial driver, so swap the serial port for an LED and nothing above the bar moves.
- The other subsystems don't depend on how logging is done; they just call the interface. If you can say that about a module, you've designed its interface.

*Voiceover (recorded, F12, 33.04 s; cues s1 4.40 · s2 9.20 · s3 23.68):*
> Two more functions: a global switch, on and off. {s1} With logging off everywhere, you know for sure it isn't what's changing the timing. {s2} All logging goes through these five functions; callers get no other way in. The log's own init sets up what it depends on, like the serial driver. So swap the serial port for an L-E-D, and nothing above the bar moves. {s3} The other subsystems don't depend on how logging is done; they just call the interface. If you can say that sentence about a module, you've designed its interface.

*Animation, slide S3-4 · An off switch, and the boundary*
- On "functions:" (0.48 s) a teal-gutter code card at the upper right types `void LogGlobalOn();` and `void LogGlobalOff();`.
- **The device: a quarter-turn shutoff, then a plumb line that never swings.** On "switch," (2.08 s) a ball valve with a lever handle sets on the logging line under the card; on "off." (3.52 s) the lever turns a quarter-turn across the pipe: closed. s1 (4.40 s): on "everywhere," (5.20 s) the scope panel (recurring 4; callback S2-2) shows the stretched, late train beside the valve; on "timing." (8.16 s) the train snaps back onto its ghost.
- s2 (9.20 s): the valve and scope slide aside. On "five" (10.80 s) the coupling (recurring 2) sets centre with five names engraved round its flange, `Log`, `LogWithNum`, `LogSetOutputLevel`, `LogGlobalOn`, `LogGlobalOff`, and the card lists their prototypes, including `void LogSetOutputLevel(enum eLogSubSystem sys, enum eLogLevel level);`. On "callers" (12.20 s) *Display*, *Comms* and *Sensor* boxes above connect down to the flange only; on "way" (13.20 s) a dashed side connection from *Sensor* to the Logging body glances off. On "init" (15.04 s) `LogInit()` lights inside the Logging body, and on "serial" (17.44 s) its line runs down to *serial driver*.
- On "swap" (19.12 s) a plumb line drops from the top edge past the three boxes to a still bob just above the coupling, and the union nut turns: the serial pipe slides out, an LED pipe threads in. On "nothing" (21.60 s) the bob hangs dead still; on "moves." (22.64 s) a caption beside it, *nothing above the bar moves*.
- s3 (23.68 s): on "depend" (25.24 s) a banner across the foot, *other subsystems don't depend on how logging is done*; on "interface." (27.68 s) its second line, *they just call the interface*; on "designed" (31.64 s) the coupling's flange glows once.

---

## S4. Versions (~1.2 min) *[p. 39]*

**S4.1: Version your code: where to find it**
- Someone will need to know exactly which version of the code is running, so make it available over the main path to the device: USB, WiFi, a UART, some other bus.
- Best: print it at boot. If you can't, answer when asked. If you can't do that either, compile it into its own object file at a fixed address, so someone with a debugger can find it.

*Voiceover (recorded, F13, 25.44 s; cues s1 12.40 · s2 14.64 · s3 17.16):*
> Someone will need to know exactly which version of the code is running. So make the version available over the main path you talk to the device on: U-S-B, WiFi, a you-art, some other bus. {s1} Best: print it at boot. {s2} If you can't, answer when asked. {s3} And if you can't do that either, compile the version into its own object file, placed at a fixed address, so someone with a debugger can find it.

*Animation, slide S4-1 · Version your code: where to find it*
- On "version" (2.24 s) the board (recurring 1) sets left with a lilac chip inside it, `1.3.45` (*for example*); on "running." (3.28 s) a *?* over it.
- On "main" (5.92 s) the board's main channel draws as a copper pipe to a laptop at the right; its label changes as each is said: *USB* on "U-S-B," (8.32 s), *WiFi* on "WiFi," (9.20 s), *UART* on "you-art," (10.24 s), *some other bus* on "bus." (11.44 s).
- **The device: a cascade of overflow basins.** s1 (12.40 s): three basins step down across the lower half, left to right, each with its picture; on "print" (13.24 s) the flow fills basin 1, *best: print it at boot*, and the laptop's terminal types `firmware 1.3.45`.
- s2 (14.64 s): on "can't," (15.00 s) basin 1 turns dashed and the flow spills over its lip into basin 2; on "answer" (15.80 s) the terminal shows `> version?` and the reply `1.3.45`.
- s3 (17.16 s): on "either," (18.16 s) basin 2 turns dashed and the flow drops into basin 3, a flash strip; on "object" (20.64 s) a lilac block sets on the strip, `version.o`; on "fixed" (22.28 s) it pins to a marked spot, *fixed address*; on "debugger" (23.92 s) a probe touches it and reads `1.3.45`.

**S4.2: Major, minor, build; and every part**
- A three-part version: major and minor get a byte each, the build number two bytes. `1.3.45` is major 1, minor 3, build 45.
- If the build system doesn't bump the build number, bump it often: numbers are cheap, and two bytes go up to 65,535. Logging can have a call for it: `void LogVersion(struct sFirmwareVersion *v);`
- Anything built or programmed separately gets its own version: an EEPROM programmed in the factory is read first, used if it matches and left alone if not. Check that the pieces fit.

*Voiceover (recorded, F14, 44.16 s; cues s1 8.96 · s2 15.84 · s3 25.40 · s4 27.60 · s5 38.64):*
> Use a three-part version: major, minor, build. Major and minor get a byte each; the build number gets two bytes. {s1} So one dot three dot forty-five is major one, minor three, build forty-five. {s2} If your build system doesn't bump the build number, bump it often. Numbers are cheap: two bytes go up to sixty-five thousand, five hundred and thirty-five. {s3} Logging can have a call for it, too. {s4} And anything built or programmed separately gets its own version. Say an E-E-prom is programmed in the factory: the code reads its version first, and if it matches, uses it. {s5} If not, it leaves it alone. Whatever else you can afford, check that the pieces fit.

*Animation, slide S4-2 · Major, minor, build; and every part*
- On "three-part" (0.52 s) three lilac field boxes set along the upper left, widths in proportion to their bytes: *major* on "major," (2.12 s), *minor* on "minor," (2.84 s), *build* on "build." (3.56 s). On "byte" (5.68 s) major and minor take *1 byte · 0–255*; on "two" (7.84 s) build, twice as wide, takes *2 bytes · 0–65,535*.
- s1 (8.96 s): `1` drops into major on "one" (9.52 s), `3` into minor on "three" (10.00 s), `45` into build on "forty-five" (10.48 s); each field glows as it is named, on "major" (11.84 s), "minor" (12.96 s) and "build" (14.00 s).
- s2 (15.84 s): on "bump" (17.20 s) the build field counts 45, 46, 47; on "often." (18.96 s) faster; on "cheap:" (20.32 s) a caption, *numbers are cheap*; on "sixty-five" (22.24 s) a thin range bar under the field fills to its end, `65,535`. s3 (25.40 s): on "Logging" (25.40 s) a code card under the fields types `void LogVersion(struct sFirmwareVersion *v);`.
- **The device: the factory's version cast into the part's collar. `emboss`, the video's only one.** s4 (27.60 s): on "separately" (29.28 s) a slate EEPROM with a teal coupling collar sets on the right, beside a blue *firmware* box. On "factory:" (33.60 s) a version is cast into the collar, raised letters `v 1.0` (*for example*), `emboss` on the collar only; on "reads" (35.12 s) a teal probe from the firmware reads the collar; on "matches," (36.96 s) the firmware's expected version shows the same and the collar closes onto the firmware's pipe, *uses it*, as the effect settles back to flat.
- s5 (38.64 s): on "not," (38.80 s) a second EEPROM slides in with a different version on its collar (*for example*); the collar stays open and the part dims, *leaves it alone*. On "pieces" (43.32 s) a caption, *check that the pieces fit*.

---

## S5. State, and hiding it (~2.6 min) *[pp. 39–42]*

**S5.1: Bring them along together**
- Once the boxes have interfaces, there's a pull to build the fun, easy module first; logging is a classic. Resist it: a module polished far beyond the others may not fit them when they catch up.
- Keep all the modules at the same level of definition, and bring them along together.
- Next, each module's state: what it must remember between calls. Less is better, since a function without state does the same thing every time, but you usually can't remove all of it.

*Voiceover (recorded, F15, 33.92 s; cues s1 7.76 · s2 15.84 · s3 21.20):*
> Once the boxes have interfaces, there's a pull to build the fun, easy module first. Logging is a classic. {s1} Resist it. A module polished far beyond the others may not fit them when they catch up: its edges no longer line up. {s2} Keep all the modules at the same level of definition, and bring them along together. {s3} The next question for each module is its state: what it must remember between calls. Less is better, since a function without state does the same thing every time. But you usually can't remove all of it.

*Animation, slide S5-1 · Bring them along together*
- On "interfaces," (1.44 s) five pipe spools lie end to end across the upper half, drawn dashed (*sketch level*), each with a teal flange at each end: *Application*, *Display*, *Logging*, *Flash*, *SPI driver*.
- **The device: one spool fabricated far ahead of its run.** On "fun," (3.44 s) the *Logging* spool turns solid and grows detail: a valve, a gauge, extra fittings; on "classic." (6.72 s) it is finished while the others are still dashed. s1 (7.76 s): on "polished" (9.76 s) its fittings gleam once; on "catch" (12.68 s) the neighbours fill in at their own pace; on "edges" (14.00 s) Logging's flanges sit off-line from theirs, a red gap at each joint.
- s2 (15.84 s): the run returns to dashed; on "same" (17.40 s) all five fill in step, a layer at a time; on "together." (19.76 s) every flange meets its neighbour.
- s3 (21.20 s): on "state:" (23.28 s) a P-trap hangs under the Logging spool, holding a little water (*illustration*); on "remember" (24.64 s) a caption, *state: what it must remember between calls*. On "Less" (26.80 s) a straight pipe sets beside it, and on "same" (29.84 s) its caption, *no state: the same thing every time*. On "can't" (32.40 s) the trap's water drops to a low level and stays there: *you usually can't remove all of it*.

**S5.2: The state, and where to keep it**
- Logging's state is small: one on-off switch and one output level per subsystem; with five subsystems, six values.
- One option: a structure every caller holds and passes in, which means passing the logging object to every function that might log, and every function that calls one, even if it only passes it along.
- An open file handle works exactly this way: it carries the read and write position, a buffer, and where the file is on the drive. Normal for files; for logging, a lot of ceremony.

*Voiceover (recorded, F16, 36.96 s; cues s1 10.88 · s2 23.20 · s3 31.52):*
> Logging's state is small: one on-off switch, and one output level per subsystem. With five subsystems, that's six values. Where do they live? {s1} One option: a structure that every caller holds and passes in. That means passing the logging object to every function that might log, and every function that calls one, even if it only passes it along. {s2} An open file handle works exactly this way. It carries the read and write position, a buffer, and where the file is on the drive. {s3} For files, carrying state around is normal. For logging, it's a lot of ceremony.

*Animation, slide S5-2 · The state, and where to keep it*
- On "small:" (1.28 s) Logging's state gathers on one slate panel on the left: on "switch," (2.88 s) the quarter-turn lever of S3-4 (callback), and on "level" (4.32 s) five set-point dials from S3-2 (callback), one per subsystem, needles at mixed levels (*for example*). On "six" (7.92 s) a count under the panel, *1 + 5 = 6 values*; on "live?" (9.84 s) a *?* sets beside it.
- **The device: a hose threaded through every call.** s1 (10.88 s): on "structure" (12.24 s) the panel's values wind onto a lilac hose reel; on "passes" (14.08 s) a call tree of blue function boxes draws on the right, from `main` down. On "log," (18.56 s) the hose runs from the reel down to each box that logs; on "calls" (20.08 s) it has to pass through every box that calls one; on "along." (22.16 s) the pass-through boxes are marked with a hole drilled for the hose, *only passes it along*.
- s2 (23.20 s): on "file" (23.76 s) a separate hose end sets at the lower left, `FILE *`, with its collar listing what it carries: *read and write position* on "position," (27.84 s), *buffer* on "buffer," (28.48 s), *where the file is on the drive* on "drive." (30.72 s).
- s3 (31.52 s): on "normal." (33.80 s) the file hose runs to a single file icon: *normal for files*; on "ceremony." (36.16 s) the camera pulls back on the call tree, its hose a tangle through every box: *for logging, a lot of ceremony*.

**S5.3: Private data in C: static**
- Embedded code is often C, and the object-oriented ideas still apply; the most important is data hiding.
- A public global in the logging file: any other file that declares it `extern` can read and write it, then another does, and another. This is what spaghetti code is built on.
- Add `static` at file scope and the variable is private to its file: still a global, but only this file can see it.

*Voiceover (recorded, F17, 29.36 s; cues s1 9.52 · s2 21.52):*
> Where to keep it, then? Embedded code is often C, and the object-oriented ideas still apply. The most important one is data hiding. {s1} Here's a public global in the logging file. Any other file that declares it extern can read it and write it. Then another does, and another. This is what spaghetti code is built on. {s2} Add static at file scope, and the variable is private to its file. It's still a global, but only this file can see it.

*Animation, slide S5-3 · Private data in C: static*
- On "C," (3.04 s) a file card, `log.c`, sets centre; on "hiding." (8.56 s) a heading above it, *data hiding*.
- s1 (9.52 s): on "public" (10.12 s) `log.c` shows the source's public global:
  ```c
  // Anyone can see this global if they have
  // "extern tBoolean gLogOnPublic;"
  tBoolean gLogOnPublic;
  ```
  On "extern" (14.00 s) `display.c` slides in at the left with `extern tBoolean gLogOnPublic;`, and a thin pipe joins it to the global.
- **The device: a dye test. `tint`, the video's only one.** On "read" (14.96 s) a drop of lilac dye falls into `gLogOnPublic`; on "write" (15.60 s) the dye runs along the pipe and `display.c` takes a lilac `tint`. On "another" (16.64 s) `comms.c` slides in, piped to the global, and tints as the dye reaches it; on "another." (17.88 s) `sensor.c` and `main.c` do the same. On "spaghetti" (19.44 s) their pipes cross and tangle round `log.c`: *spaghetti*.
- s2 (21.52 s): on "static" (21.84 s) the line in `log.c` becomes the source's private version:
  ```c
  // file variables are globals with some encapsulation
  static tBoolean gLogOnPrivate;
  ```
  On "scope," (22.88 s) a teal wall closes round `log.c` and cuts every pipe at its edge; on "private" (24.48 s) the tint drains out of the four other files, and only `log.c` stays lilac. On "only" (27.60 s) a caption, *only this file can see it*.

**S5.4: static means two things**
- `static` means two different things. Outside a function: hide me; no other file can see this.
- Inside a function: keep my value between calls. Call the function three times and the count is one, then two, then three: a global variable whose scope is just that one function.
- Same keyword, two jobs.

*Voiceover (recorded, F18, 26.64 s; cues s1 4.08 · s2 9.20 · s3 22.80):*
> A warning about static: it means two different things. {s1} Outside a function, it means hide me. No other file can see this. {s2} Inside a function, it means keep my value between calls. Call this function three times, and the count is one, then two, then three. It's a global variable whose scope is just that one function. {s3} Same keyword, two jobs. You'll see both everywhere.

*Animation, slide S5-4 · static means two things*
- On "static:" (0.96 s) the keyword `static` sets large in the centre of the frame.
- **The device: one keyword, two fittings: a concealed run, and a value that survives between calls.** s1 (4.08 s): on "Outside" (4.08 s) a `log.c` card rises above the keyword with `static tBoolean gLogOnPrivate;` outside any function, drawn as a short pipe; on "hide" (6.00 s) a wall panel slides over the pipe, concealing it, and the keyword's upper arrow points to it; on "see" (8.08 s) a dashed line from another file stops at the panel.
- s2 (9.20 s): on "Inside" (9.20 s) a code card drops below the keyword, the lower arrow pointing to it (*sketch*, the video's own):
  ```c
  void Tick(void) {    // sketch
      static int count;
      count++;
  }
  ```
  On "keep" (11.12 s) a lilac cell `count` sets beside the card. On "three" (14.40 s) a call arrow pulses into `Tick`; the function box lights while it runs and goes dark between calls, while the cell stays lit: `1` on "one," (15.92 s), `2` on "two," (16.96 s), `3` on "three." (17.76 s). On "global" (19.08 s) a faint label, *a global*, and on "function." (21.84 s) a teal line round the function only, *scope: this one function*.
- s3 (22.80 s): on "Same" (22.80 s) both arrows from the keyword brighten; on "jobs." (24.16 s) their labels set, *hide me* above and *keep my value* below.

**S5.5: One structure, then an object**
- Gather the loose private variables into one structure with one private, static instance: the module's whole state in one place, hidden in one file (corrected from the source).
- To make it more like an object, create the structure in init: allocate it, turn logging off, set every subsystem to no logging, and hand the pointer back. Add one more function to free it.
- Now the caller holds the object, which brings us right back to passing it around.

*Voiceover (recorded, F19, 29.60 s; cues s1 3.20 · s2 12.48 · s3 22.72):*
> Loose private variables are hard to keep track of. {s1} So gather them into one structure, with one private, static instance. The module's whole state, in one place, hidden in one file. {s2} To make it more like an object, create the structure in init instead: allocate it, turn logging off, set every subsystem to no logging, and hand the pointer back. {s3} Add one more function to free it. Now the caller holds the object, which brings us right back to passing it around.

*Animation, slide S5-5 · One structure, then an object*
- On "Loose" (0.00 s) two loose lilac pipes lie in `log.c`, *logOn* and *outputLevel[ … ]*; on "track" (2.32 s) they drift a little apart.
- **The device: loose runs strapped into one bundle, then fabricated on the heap and handed out on a hose.** s1 (3.20 s): on "gather" (3.48 s) a teal strap pulls the two pipes into one bundle; on "structure," (4.40 s) the corrected structure types on a code card beside it, teal gutter for the struct, blue for the variable:
  ```c
  // gather the module's private variables into one structure
  struct sLogStruct {
    tBoolean logOn;
    enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS];
  };
  static struct sLogStruct gLogData;
  ```
  On "static" (6.56 s) the last line lights; on "hidden" (10.64 s) the teal wall of S5-3 (callback) closes round `log.c`.
- s2 (12.48 s): on "init" (15.56 s) `LogInit` types on a second card, as the source writes it (stray space removed):
  ```c
  struct sLogStruct* LogInit(){
    int i;
    struct sLogStruct *logData = malloc(sizeof(*logData));
    logData->logOn = FALSE;
    for (i=0; i < NUM_LOG_SUBSYSTEMS; i++) {
      logData->outputLevel[i] = eNoLogging;
    }
    return logData;
  }
  ```
  On "allocate" (17.04 s) a heap strip runs along the foot of the frame, `malloc` lights, and a fresh lilac bundle appears on the strip; on "off," (18.32 s) its `logOn` cell reads `FALSE`; on "logging," (20.48 s) its five level cells read `eNoLogging`; on "back." (21.92 s) a lilac hose (callback S5-2) runs from the bundle up to a caller box.
- s3 (22.72 s): on "free" (24.20 s) a line under the cards, *+ one function to free it*. On "caller" (25.64 s) the hose lights; on "around." (28.88 s) it runs on from the caller through two more boxes: *back to passing it around*.

---

## S6. One instance, a back door (~1.7 min) *[pp. 42–43]*

**S6.1: The singleton**
- Another way to make sure everyone uses the same log: the singleton. In C++, the first time anyone asks for the logger, `GetInstance` creates it; every call after that gets the same one.
- Nobody can make a second: the constructor isn't public, so `new Singleton` only works inside the class (code corrected: `nullptr` in both places, `Singleton() {}` given a body).
- It suits logging, and any single resource several parts share, like the one serial port; and since it's built on first use, an unused module costs nothing.

*Voiceover (recorded, F20, 32.56 s; cues s1 7.76 · s2 12.32 · s3 15.20 · s4 22.32):*
> Another way to make sure everyone uses the same log is a pattern called the singleton. Here it is in C plus plus. {s1} The first time anyone asks for the logger, get instance creates it. {s2} Every call after that gets the same one. {s3} And nobody can make a second: the constructor isn't public, so new Singleton only works inside the class. {s4} It suits logging, and any single resource several parts share, like the one serial port. And since it's built on first use, an unused module costs nothing.

*Animation, slide S6-1 · The singleton*
- On "everyone" (1.28 s) three blue modules, *Display*, *Comms* and *Sensor*, set along the top left; on "log" (2.64 s) a dashed outline of a pipe main runs under them, not yet laid (*illustration*); on "singleton." (4.48 s) a caption, *singleton*. On "C" (6.32 s) the corrected C++ card sets on the right:
  ```cpp
  class Singleton {
  public:
      static Singleton* GetInstance() {
          if (instance_ == nullptr) {
              instance_ = new Singleton;
          }
          return instance_;
      }
  protected:
      Singleton() {} // no one can create this except itself
  private:
      static Singleton* instance_; // the one single instance
  };
  // Define the one and only Singleton pointer
  Singleton* Singleton::instance_ = nullptr;
  ```
- **The device: the one service main: laid on the first request, every later tap teed into it, a second main capped off.** s1 (7.76 s): on "first" (7.92 s) the `if (instance_ == nullptr)` line lights; on "asks" (9.04 s) Display's tap reaches down to the outline; on "creates" (11.20 s) `instance_ = new Singleton;` lights and the main is laid solid where the outline was.
- s2 (12.32 s): on "Every" (12.32 s) `return instance_;` lights; on "same" (14.08 s) Comms and Sensor tee into the same main. s3 (15.20 s): on "nobody" (15.44 s) a second main starts to lay alongside from outside the class's brace; on "constructor" (17.20 s) `Singleton() {}` under `protected:` lights; on "public," (18.16 s) the second main is capped off, red ✗ beside a ghost `new Singleton` outside the class; on "inside" (20.72 s) the class's braces outline teal.
- s4 (22.32 s): on "logging," (23.00 s) the main is labelled *the log*; on "serial" (26.88 s) it relabels *the one serial port*, its end meeting the board's TX pin (recurring 1). On "first" (29.28 s) the main returns to its dashed outline, and on "nothing." (32.12 s) a caption: *built on first use: an unused module costs nothing*.

**S6.2: A back door to private data**
- Sometimes you need to get in from outside: to test the module from a harness, or to borrow its RAM for something else. In C++ you'd make a friend class.
- In C, don't drop `static`: leave the data private and add a function that returns a pointer to it. A test can reach through that one hatch to inspect the state, or another part of the system can borrow the memory while logging isn't using it.
- It's a back door: use it sparingly, and guard it.

*Voiceover (recorded, F21, 30.08 s; cues s1 10.96 · s2 17.76 · s3 21.76 · s4 26.16):*
> Sometimes you need to get in from outside. To test the module from a harness, or to borrow its ram for something else. In C plus plus you'd make a friend class. {s1} In C, don't drop static. Leave the data private, and add a function that returns a pointer to it. {s2} Now a test can reach through that one hatch and inspect the state. {s3} Or another part of the system can borrow that memory while logging isn't using it. {s4} It's a back door, so use it sparingly. And guard it.

*Animation, slide S6-2 · A back door to private data*
- On "outside." (1.92 s) `log.c` stands inside its teal wall (callback S5-3), `static struct sLogStruct gLogData;` drawn as a sealed run inside. On "harness," (4.32 s) a *test harness* box sets outside the wall at the left; on "ram" (6.00 s) an *another part of the system* box at the right. On "friend" (9.52 s) a dim note in the corner, *C++: a friend class*.
- **The device: a capped test tee fitted to the sealed run.** s1 (10.96 s): on "drop" (12.24 s) the wall flickers as if to come down, and on "static." (12.56 s) it holds, `static` glowing on the line. On "function" (15.44 s) a tee is fitted through the wall into the run, capped, and the code types under it:
  ```c
  static struct sLogStruct gLogData;
  struct sLogStruct* LogInternalState() {
      return &gLogData;
  }
  ```
  On "pointer" (16.72 s) the tee is labelled `LogInternalState()`.
- s2 (17.76 s): on "test" (18.16 s) the harness takes off the cap and screws a gauge onto the tee; on "inspect" (20.56 s) the gauge reads the state: `logOn` and the five levels.
- s3 (21.76 s): the gauge comes off. On "borrow" (23.52 s) the other part couples a hose to the tee and draws on the same memory; on "isn't" (25.04 s) a caption, *while logging isn't using it*.
- s4 (26.16 s): on "back" (26.60 s) a caption, *a back door*; on "sparingly." (28.08 s) the hose uncouples and the cap goes back on; on "guard" (29.36 s) a seal wire threads through the cap and closes.

**S6.3: Pause: does production build?** *(pause 2)*
- The guarded version: if `PRODUCTION` is set, the preprocessor stops with an error; otherwise the function returns the pointer. Build with `PRODUCTION` set to 1; nothing in the product calls the function. Does the build succeed?
- Answer: no. The preprocessor runs before anything is compiled; it reaches the `#error` line and stops the build. The error fires just because the code is there.
- So the back door can't ship by accident: to build the product, take the function out. With `PRODUCTION` at 0, the development build goes through.

*Voiceover (recorded, F22, 41.15 s; cues s1 20.43 · s2 20.43 · s3 31.63; gap 16.43–20.43 s):*
> Here's the guarded version. If production is set, the preprocessor stops with an error; otherwise the function returns the pointer. Build the product with production set to one. Nothing in the product calls this function. Does the build succeed? {s1} `<gap 4>` {s2} No. The preprocessor runs before anything is compiled. It reaches the pound-error line and stops the build. The error fires just because the code is there. {s3} So the back door can't ship by accident: to build the product, you take the function out. With production at zero, the development build goes through.

*Animation, slide S6-3 · Pause: does production build?*
- On "guarded" (0.56 s) the guarded code card sets in the left two-thirds, preprocessor lines on a lilac gutter:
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
  `#if PRODUCTION` lights on "production" (2.32 s), the `#error` line on "error;" (5.44 s), `return &gLogData;` on "pointer." (8.16 s).
- On "one." (11.44 s) a build-setting chip sets on the right, below the top-right corner, `PRODUCTION = 1`; on "Nothing" (12.40 s) a teal note under it, *nothing in the product calls LogInternalState()*; on "succeed?" (15.68 s) the question across the foot, *Does the production build succeed?*
- s1 and s2 (20.43 s): the countdown ring (recurring 5) runs in the top-right corner from 16.43 to 20.43 s; nothing else moves.
- **The device: the preprocessor's sweep, which runs before any call exists.** s2 (20.43 s): on "No." (20.43 s) the answer sets under the question, *No*. On "preprocessor" (21.55 s) a gold sweep line, *preprocessor*, starts down the card from its top; on "compiled." (23.71 s) a dim *compiler* stage waits unlit to the right of the card. On "reaches" (24.99 s) the sweep reaches `#if PRODUCTION`, true, and steps in; on "pound-error" (25.59 s) it lands on the `#error` line, which turns red; on "stops" (27.15 s) the sweep halts there and a terminal strip under the card prints `error: "Internal state of logging protected!"`, red ✗ *production build*. On "there." (31.11 s) the note *nothing calls it* dims: *doesn't matter*.
- s3 (31.63 s): on "accident:" (33.47 s) a caption, *the back door can't ship by accident*; on "out." (36.67 s) the function's lines fade from the card, *take it out*, and return. On "zero," (38.27 s) the chip flips to `PRODUCTION = 0` and the sweep runs again, skipping the `#error` line and passing `return &gLogData;`; on "through." (40.35 s) green ✓ *development build*.

---

## S7. Model, view, controller (~1.9 min) *[pp. 43–46]*

**S7.1: Model, view, controller**
- What's left are the algorithm boxes, and you want those kept apart: model-view-controller does that.
- The model is the data, state and logic, often the algorithm that makes the product special (in a music player, the song database and the codec). The view is what goes in and comes out: buttons and sensors in, a screen out. The controller is the glue: it turns a button press into an event for the model.
- The six arrows: controller → view *change display*, view → controller *user action (button press)*; controller → model *change state / take action*, model → controller *notify errors*; model → view *notify data change*, view → model *request data and state*.

*Voiceover (recorded, F23, 48.32 s; cues s1 9.68 · s2 19.60 · s3 27.68 · s4 32.88 · s5 37.60 · s6 42.40):*
> The low-level boxes have interfaces now. What's left are the algorithm boxes, and you want those kept apart. Model-view-controller does that. {s1} The model is the data, the state and the logic: often the algorithm that makes the product special. In a music player, the song database and the codec. {s2} The view is what goes in and comes out. Here the user may be hardware: buttons and sensors in, a screen out. {s3} The controller is the glue. It turns a button press into an event for the model. {s4} The controller changes the display; the view reports what the user did. {s5} The controller changes the model's state; the model reports errors back. {s6} And the model tells the view when data changes, while the view asks the model for data and state.

*Animation, slide S7-1 · Model, view, controller*
- On "interfaces" (1.76 s) the module column of S1-1 stands dim at the left edge, gaskets in its seams; on "algorithm" (4.00 s) a dashed area beside it, *algorithm boxes*; on "apart." (6.40 s) it splits into three empty frames in a triangle; on "Model-view-controller" (7.52 s) the title over them.
- s1 (9.68 s): on "model" (9.84 s) the bottom-right frame becomes the blue *Model*, *data · state · logic*; on "special." (15.12 s) *the algorithm that makes the product special*; on "music" (16.32 s) a flat music-player icon inside it, with *song database* on "database" (17.68 s) and *codec* on "codec." (18.56 s).
- s2 (19.60 s): on "view" (19.76 s) the bottom-left frame becomes *View*, *what goes in and comes out*; on "buttons" (24.56 s) a button and a sensor icon enter it from the left; on "screen" (26.32 s) a screen icon leaves it.
- s3 (27.68 s): on "controller" (28.08 s) the top frame becomes the teal *Controller*, *the glue*; on "button" (30.24 s) a rose button press arrives at it as a raw edge, and on "event" (31.36 s) leaves as a neat rose token, `play`, towards the model.
- **The device: a supply and a return line between each pair.** Each pair is drawn as two parallel pipes with flow chevrons running opposite ways, the chevrons moving only while their line is said. s4 (32.88 s): Controller → View *change display* on "display;" (34.44 s); View → Controller *user action (button press)* on "did." (36.88 s). s5 (37.60 s): Controller → Model *change state / take action* on "state;" (39.36 s); Model → Controller *notify errors* on "back." (41.68 s). s6 (42.40 s): Model → View *notify data change* on "changes," (44.48 s); View → Model *request data and state* on "state." (47.68 s).

**S7.2: Many MVCs**
- Everyone agrees model-view-controller has three parts; that may be all they agree on. Besides the version just drawn: the model takes data only from the controller (the view no longer asks the model directly); the controller is a translator, and view and model never talk; or no controller at all, a model-view pattern.
- The name is like "sanguine", which can mean murderous or cheerfully optimistic: either way, it's about someone's mood. Read the arrows, not the name.

*Voiceover (recorded, F24, 38.08 s; cues s1 8.40 · s2 15.28 · s3 20.72 · s4 25.20 · s5 33.44):*
> Everyone agrees model-view-controller has three parts. That may be the only thing they agree on. Here's the version just drawn. {s1} In another, the model takes data only from the controller. The view no longer asks the model directly. {s2} In another, the controller is a translator, and the view and the model never talk at all. {s3} And some drop the controller entirely: a model-view pattern. {s4} The name is like the word sanguine, which can mean murderous, or cheerfully optimistic. Either way, it's about someone's mood. {s5} So when someone says M-V-C, read the arrows, not the name.

*Animation, slide S7-2 · Many MVCs*
- On "three" (2.60 s) the triangle of S7-1 (callback) sits centre-top, its three boxes brightening once; on "agree" (5.36 s) its six lines; on "drawn." (7.44 s) a small copy of it drops to a row along the foot, *1 · as drawn*.
- **The device: the same triangle re-plumbed in place.** s1 (8.40 s): on "controller." (11.12 s) both lines between Controller and Model brighten; on "directly." (14.28 s) the View → Model line is capped at both ends and lifted out, Model → View staying; a copy drops to the row, *2 · model takes data only from the controller*.
- s2 (15.28 s): on "translator," (16.96 s) the Controller box takes a two-sided label, *translator*; on "never" (19.28 s) both lines between View and Model are capped and lifted out; copy *3 · controller as translator*.
- s3 (20.72 s): on "drop" (21.36 s) the Controller box unbolts and lifts away, its four lines capped; on "model-view" (23.52 s) a direct union joins View and Model, both ways; copy *4 · model-view*.
- s4 (25.20 s): on "sanguine," (26.48 s) the word *sanguine* on a plain card above the row; on "murderous," (28.00 s) one meaning sets to its left; on "optimistic." (29.52 s) the other to its right; on "mood." (32.56 s) one line joins them underneath, *about someone's mood*. s5 (33.44 s): on "M-V-C," (34.64 s) the label *MVC* over the row dims; on "arrows," (36.48 s) every line in the four copies brightens, *read the arrows, not the name*.

**S7.3: Same model, two worlds**
- On the device, the view is hardware: the buttons, the display, the DAC that drives the speaker.
- If the algorithm only ever talks to a view, the view doesn't have to be the hardware: on a PC, the same model can read its inputs from files and write its outputs to files.
- Put every input and output of the algorithm behind a view, and you can run the real algorithm on your desk.

*Voiceover (recorded, F25, 27.52 s; cues s1 9.92 · s2 15.20 · s3 21.28):*
> Here's why this matters in embedded work. On the device, the view is hardware: the buttons, the display, the D-A-C that drives the speaker. {s1} If the algorithm only ever talks to a view, the view doesn't have to be the hardware. {s2} On a P-C, the same model can read its inputs from files, and write its outputs to files. {s3} Put every input and output of the algorithm behind a view, and you can run the real algorithm on your desk.

*Animation, slide S7-3 · Same model, two worlds*
- **The device: the model as its own mirror image. `mirror`, the video's only one.** On "embedded" (1.60 s) the blue *Model* sets at the centre on a faint vertical axis. On "device," (3.40 s) a *View* box sets to its left, *on the device*; on "hardware:" (4.72 s) copper wires run from it to slate hardware (recurring 1): *buttons* on "buttons," (5.84 s), *display* on "display," (6.88 s), *DAC* on "D-A-C" (7.60 s), and a gold wave out to a speaker on "speaker." (8.88 s).
- s1 (9.92 s): on "only" (10.80 s) the single line from the model to the view glows: the model's only way out; on "doesn't" (13.36 s) the hardware fades to outline.
- s2 (15.20 s): on "P-C," (15.52 s) the left half is reflected across the axis with `mirror`: the right half fills with its image, the model on the axis unchanged, its reflection itself. On "files," (18.48 s) the effect ends and the reflected hardware turns into file icons, *buttons file*, *display file*, *DAC file*, with the label *on a PC*; on "outputs" (19.68 s) arrows run out to the two output files.
- s3 (21.28 s): on "every" (21.68 s) the model box glows: the same box for both; on "behind" (23.60 s) both views take teal borders; on "desk." (26.88 s) a caption under the model, *run the real algorithm on your desk*.

---

## S8. The sandbox (~2.5 min) *[pp. 46–48]*

**S8.1: A sandbox for a music player**
- In the middle, the model: a player class. Set the audio ID, then play: read the audio and write it to the DAC.
- The controller sends actions to the model and keeps a virtual system time: play the song; the model reports back, song complete. The UI view reads a file of button presses, passes them on, and writes what it would have shown into a virtual display file. The DAC view writes everything sent to the DAC into a file: the bitstream.
- One dashed line splits the picture in two.

*Voiceover (recorded, F26, 36.24 s; cues s1 11.60 · s2 20.16 · s3 27.68 · s4 33.20):*
> Here's a sandbox for a music player. In the middle, the model: a player class. Set the audio I-D, then play: read the audio, and write it to the D-A-C. {s1} The controller sends actions to the model and keeps a virtual system time. Play the song; the model reports back, song complete. {s2} The U-I view reads a file of button presses, passes them on, and writes what it would have shown into a virtual display file. {s3} The D-A-C view writes everything sent to the D-A-C into a file: the bitstream. {s4} And one dashed line splits the picture in two.

*Animation, slide S8-1 · A sandbox for a music player*
- **The device: the model clamped in a test rig, fed from a file tank and drained into file vessels.** On "sandbox" (0.48 s) an empty test rig fills the frame: a bench with clamps, an inlet tank on the left, outlet vessels on the right (*illustration*). On "middle," (2.80 s) the blue *Model* is clamped at the centre; on "player" (4.48 s) its card, `Class player` · `SetAudioID(id)` · `Play()`; `SetAudioID(id)` lights on "Set" (5.84 s), `Play()` on "play:" (7.60 s), and its body opens under it, `Play() { buf=readAudio(handle) writeDAC(buf) }`, with `readAudio` lighting on "read" (8.52 s) and `writeDAC` on "write" (9.68 s): *the seam the DAC view supplies*.
- s1 (11.60 s): on "controller" (11.68 s) the teal *Controller* sets above as the rig's control panel, *sends actions to the model*, a gold clock on its face; on "time." (15.28 s) the clock is labelled *virtual system time* and ticks once. On "Play" (16.08 s) a line down to the model, *change state: play song*; on "complete." (19.12 s) one back, *notify: song complete*.
- s2 (20.16 s): on "U-I" (20.32 s) the *UI view* sets on the left; on "presses," (22.24 s) the inlet tank, *File: Button presses*, feeds it; on "passes" (23.12 s) its line to the controller, *button pressed*, and back, *update UI, time update*; on "virtual" (26.00 s) an outlet vessel under it, *File: Virtual display*, with the model's lines *model changed / update display* and *get current state*.
- s3 (27.68 s): on "D-A-C" (27.84 s) the *DAC view* sets on the right; on "everything" (29.20 s) a line from the model, *model changes as song plays*; on "bitstream." (32.16 s) its vessel, *File: Bitstream sent to DAC*.
- s4 (33.20 s): on "dashed" (33.76 s) a dashed line draws round the model; on "two." (35.60 s) two blank label slots sit on it, one inside, one outside.

**S8.2: Pause: what gets replaced?** *(pause 3)*
- Move this from the PC to the real player: which boxes get replaced, and which must stay exactly as they are?
- Answer: everything but the model. The model is kept, unmodified; the views, the controller and the files are sandbox-only code, and on the device real buttons, a real display and a real DAC take their place.
- The code you tested on the PC is the code that ships, and the parts you replace need strict interfaces.

*Voiceover (recorded, F27, 33.47 s; cues s1 11.31 · s2 11.31 · s3 25.39; gap 7.31–11.31 s):*
> Now move this from the P-C to the real player. Which boxes get replaced, and which must stay exactly as they are? {s1} `<gap 4>` {s2} Everything but the model. The model is kept, unmodified. The views, the controller and the files are sandbox-only code; on the device, real buttons, a real display and a real D-A-C take their place. {s3} That's the point: the code you tested on the P-C is the code that ships. And the parts you replace need strict interfaces.

*Animation, slide S8-2 · Pause: what gets replaced?*
- The rig of S8-1 (callback), scaled to leave the top-right corner clear. On "real" (2.00 s) a faint outline of a player device sets behind the rig; on "replaced," (4.12 s) the question sets at the lower left, *Which boxes get replaced, and which must stay exactly as they are?*; after "are?" (6.88 s) everything holds.
- s1 and s2 (11.31 s): the countdown ring (recurring 5) runs in the top-right corner from 7.31 to 11.31 s; nothing else moves.
- **The device: the replaced side drained of colour. `grayscale`, the video's only one.** s2 (11.31 s): on "Everything" (11.31 s) `grayscale` drains everything outside the dashed line to grey, over about two seconds; the model keeps its blue. On "kept," (13.63 s) the inner label slot fills, *Keep: use unmodified*, green; on "views," (15.63 s) the outer one, *Replace: sandbox-only code*; the effect gives way to plain grey drawing. On "files" (17.39 s) the grey parts unclamp from the model; on "device," (20.23 s) they slide off, and slate hardware (recurring 1) slides into their places: *buttons* on "buttons," (21.27 s), *display* on "display" (22.31 s), *DAC* on "D-A-C" (23.39 s). The model does not move.
- s3 (25.39 s): on "point:" (25.79 s) a caption, *the code you tested on the PC is the code that ships*; on "ships." (29.83 s) the model glows once; on "strict" (32.03 s) the new hardware's connections take teal borders, *strict interfaces*.

**S8.3: The script and the log**
- To drive the sandbox, write an input file like a movie script: a time, an action, any arguments (as the source writes it).
- Each line produces a line in the log: at 0, power on, and the log shows *sandbox version 1.3.45*; at one second, play with no song loaded, a minor error; at two seconds, a search, four songs found, one selected by its ID; half a second later, play, and the controller loads the player for that ID.
- If the wrong song plays, print the song ID on every line. The same script gives the same run every time, so rerun it after every small change.

*Voiceover (recorded, F28, 39.76 s; cues s1 7.28 · s2 15.28 · s3 19.84 · s4 25.44 · s5 30.32):*
> To drive the sandbox, write an input file like a movie script: a time, an action, any arguments. {s1} At zero, power on. The log shows the system starting: sandbox version one dot three dot forty-five. {s2} At one second, play, with no song loaded: a minor error. {s3} At two seconds, a search: four songs found, one selected by its I-D. {s4} Half a second later, play: the controller loads the player for that I-D. {s5} If the wrong song plays, print the song I-D on every line. And the same script gives the same run every time, so rerun it after every small change.

*Animation, slide S8-3 · The script and the log*
- On "input" (2.00 s) the input script sets on a code card across the top, as the source writes it, times in gold and comments dim:
  ```
  Time, Action, Variable arguments // comment
  00:00.00, PowerOnClean           // do all of the initialization
  00:01.00, PlayPressed            // no action, no song loaded
  00:02.00, Search, "Still Alive"  // expect list back based on available matches
  00:02.50, PlayPressed            // expect song to be played
  ```
  Its columns light as named: *Time* on "time," (4.24 s), *Action* on "action," (5.04 s), *Variable arguments* on "arguments." (6.32 s). The output log card sets across the bottom with its header only, `Time, Subsystem, Log message`.
- **The device: one time rail for both files, each line's lag drawn, and a rerun that lands exactly on top.** A gold time rail runs between the two cards, 0 to 3 s. s1 (7.28 s): on "zero," (7.52 s) input line 1 lights and drops a tick on the rail at 0.00; on "starting:" (10.80 s) `00:00.01, System, Initialization: sandbox version 1.3.45` appears in the log, its tick joined to the input's by a short slanted line, *+10 ms*; on "forty-five." (14.00 s) `1.3.45` glows.
- s2 (15.28 s): on "second," (15.68 s) line 2's tick at 1.00; on "error." (19.04 s) `00:01.02, Controller, Minor error: no song loaded`, *+20 ms*. s3 (19.84 s): on "seconds," (20.32 s) line 3's tick at 2.00; on "found," (22.72 s) `00:02.02, Controller, 4 songs found for "Still Alive" search, selecting ID 0x1234`, *+20 ms*; on "I-D." (24.40 s) `0x1234` glows. s4 (25.44 s): on "later," (26.08 s) line 4's tick at 2.50; on "loads" (28.24 s) `00:02.51, Controller, Loading player class to play ID 0x1234`, *+10 ms*.
- s5 (30.32 s): on "I-D" (32.40 s) the two lines that carry `0x1234` glow, and dashed `ID ?` slots open at the ends of the first two: *print the song ID on every line*. On "same" (35.52 s) a second run's ticks draw along the rail in a paler gold and land exactly on the first run's; on "rerun" (37.36 s) a caption, *rerun after every small change*.

**S8.4: Any scale, at a cost**
- The pattern works at any scale: to test only the code that sends a song from memory to the DAC, the file name in and the bitstream out are the view, the conversion is the model, and the file handler is the controller, because that's what changes between PC and device.
- Some inputs need their own interface object, or several files.
- A sandbox costs time, and a PC isn't the device: an `int` may be a different width, and the compiler may behave differently. Hold off unless the algorithm is complex or the hardware far away. Building it now is a trade; being able to build one is a design question.

*Voiceover (recorded, F29, 42.32 s; cues s1 13.20 · s2 18.88 · s3 23.04 · s4 36.88):*
> The pattern works at any scale. Say you only want to test the code that sends a song from memory to the D-A-C. Then the file name in and the bitstream out are the view, and the conversion is the model. {s1} The file handler is the controller, because that's what changes between P-C and device. {s2} Some inputs need their own interface object, or several files. {s3} But a sandbox costs time, and a P-C isn't the device: an int may be a different width, and the compiler may behave differently. Hold off unless the algorithm is complex, or the hardware is far away. {s4} Building it now is a trade. Being able to build one is a design question.

*Animation, slide S8-4 · Any scale, at a cost*
- On "scale." (1.52 s) the rig of S8-1 (callback) shrinks into the top-left corner; on "memory" (5.28 s) its path from song memory to the DAC lights; on "D-A-C." (6.08 s) that run lifts out onto a small bench rig in the centre (*illustration*). On "file" (7.68 s) an inlet, *file name in*; on "bitstream" (9.04 s) an outlet, *bitstream out*; on "view," (10.40 s) both labelled *view*. On "conversion" (11.28 s) the fitting between them, *the conversion: logic and data*, labelled *model* on "model." (12.32 s).
- s1 (13.20 s): on "handler" (13.68 s) the bench's clamp, *file handler*, labelled *controller* on "controller," (14.40 s); on "changes" (16.00 s) a note beside it, *what changes between PC and device*. s2 (18.88 s): on "inputs" (19.12 s) a second inlet opens on the bench; on "object," (20.80 s) a teal adapter fits onto it, *its own interface object*; on "files." (22.08 s) *or several files*.
- **The device: two threads that look alike and don't mate.** s3 (23.04 s): on "costs" (24.00 s) a caption, *a sandbox costs time*. On "P-C" (25.60 s) two threaded pipe ends set side by side in the lower half, *PC* and *device*; on "int" (27.84 s) both are labelled `int`, and at a glance they match; on "width," (29.04 s) they are offered together and don't engage, their pitches subtly different (*illustration; no sizes*). On "compiler" (29.84 s) a second line, *the compiler may behave differently*. On "complex," (33.92 s) a caption, *hold off unless the algorithm is complex*, and on "far" (35.76 s) *or the hardware is far away*.
- s4 (36.88 s): on "trade." (38.24 s) a line, *building it now: a trade*; on "design" (41.04 s) a second line, *being able to build one: a design question*, and the bench rig stays on screen as a dashed outline in a space kept free for it.

---

## S9. Back to the sketches (~1.2 min) *[pp. 48–49]*

**S9.1: Four sketches, four questions**
- Sketches are cheap: change them before you change a system's worth of code.
- The context diagram is a you-are-here map, what are we building?, useful when talking requirements. The block diagram shows the pieces and what each is for; start with generic boxes, since the chips will change.
- The organigram asks who is bossing this component around: where subsystems fight over a resource, and help with weird bugs. The layering diagram shows what can be hidden, and when a module has grown too big. Ask now, while changing an answer costs an eraser.

*Voiceover (recorded, F30, 41.44 s; cues s1 8.48 · s2 15.84 · s3 22.96 · s4 31.92):*
> Now look again at the four standard sketches of a system. Sketches are cheap: change them before you change a system's worth of code. {s1} The context diagram is a you-are-here map: what are we building? It helps when you're talking requirements. {s2} The block diagram shows the pieces and what each is for. Start with generic boxes; the chips will change. {s3} The organigram asks who is bossing this component around. It shows where subsystems fight over a resource, and helps with weird bugs. {s4} The layering diagram shows what can be hidden, and when a module has grown too big. Ask these questions now, while changing an answer costs an eraser.

*Animation, slide S9-1 · Four sketches, four questions*
- On "sketches" (2.00 s) the flat music-player outline sets centre; on "cheap:" (4.32 s) a caption above it, *sketches are cheap*; on "code." (7.44 s) its second line, *change the sketch before the code*.
- **The device: four overlays traced over one device, one at a time, and an eraser.** Each overlay draws over the player in thin lines and fades as the next begins. s1 (8.48 s): on "context" (8.64 s) the player's world traces round it: a PC, a charger, a network cloud; on "you-are-here" (10.40 s) a blue pin drops on the player; on "building?" (12.40 s) the question beside it, *what are we building?*; on "requirements." (14.88 s) *for talking requirements*.
- s2 (15.84 s): on "block" (15.92 s) generic boxes trace inside the player, *processor*, *flash*, *DAC*, *buttons*; on "for." (18.64 s) each takes a one-word purpose; on "generic" (20.00 s) each chip name reads *TBD*; on "change." (22.00 s) one label is rubbed out and rewritten.
- s3 (22.96 s): on "organigram" (23.12 s) a boss chart traces over it; on "bossing" (24.80 s) arrows run down from each boss; on "fight" (28.40 s) one resource with two bosses gets a red spark; on "weird" (30.56 s) *weird bugs*.
- s4 (31.92 s): on "layering" (32.08 s) a small stack traces over it; on "hidden," (34.08 s) its top layer covers the one beneath; on "big." (36.32 s) one layer bulges past its neighbours. On "eraser." (40.76 s) an eraser rubs out one line of the stack, and the line is drawn again.

**S9.2: Subsystems all the way down**
- Systems are made of subsystems, all the way down: don't cram everything into the top-level picture. When one box gets crowded, give it its own page, where it becomes a fresh block diagram of its own.
- Designs don't stay still, and you needn't update every diagram with every change: a few become documentation; most are for your own understanding and for talking with the team.
- Other ways to draw an architecture: the C4 model, the 4+1 view model.

*Voiceover (recorded, F31, 31.28 s; cues s1 7.12 · s2 13.44 · s3 25.28):*
> Systems are made of subsystems, all the way down. Don't cram everything into the top-level picture. {s1} When one box gets crowded, give it its own page, where it becomes a fresh block diagram of its own. {s2} Designs don't stay still, and you don't need to update every diagram with every change. A few become documentation. Most are for your own understanding, and for talking with the team. {s3} And there are other ways to draw an architecture, like the C-four model, or the four-plus-one view model.

*Animation, slide S9-2 · Subsystems all the way down*
- On "subsystems," (1.20 s) a block-diagram sheet sets left, one box *Audio* among plain others; on "cram" (4.12 s) lines and labels pile into *Audio* until it is a dense knot.
- **The device: a detail callout, the drawing convention.** s1 (7.12 s): on "crowded," (8.16 s) a circle draws round *Audio* with a tag, *detail A*; on "page," (9.60 s) a leader line runs from it to a fresh sheet on the right; on "fresh" (11.04 s) *Audio* is drawn large on the new sheet as a block diagram of its own, *codec*, *buffer*, *DAC*, *amplifier* (*for example*), and on the first sheet its box clears to one line, *see detail A*.
- s2 (13.44 s): on "still," (14.64 s) a few more sheets fan out behind the two; on "update" (16.28 s) one sheet is edited while the others stay as they are; on "documentation." (19.84 s) two sheets slide into a binder, *documentation*; on "understanding," (22.36 s) the rest stay loose, *for thinking and talking*.
- s3 (25.28 s): on "C-four" (28.00 s) a small line at the foot, *C4 model*; on "four-plus-one" (29.52 s) beside it, *4+1 view model*.

---

## S10. Outro (~1.3 min) *[p. 50]*

**S10.1: Recap**
- One interface, any pipe.
- Start every interface with an init: a good one can run twice, and it initializes what it depends on. Requirements become one line of code, `Log` with a subsystem, a level and a message; the pipe underneath can change.
- Hide state with `static`, and share it on purpose: one structure, a singleton, or a guarded back door. Keep the model, replace the rest: model-view-controller turns the product's algorithm into something you can run in a sandbox, on a PC.

*Voiceover (recorded, F32, 34.48 s; cues s1 3.28 · s2 10.16 · s3 18.56 · s4 25.68):*
> So: one interface, any pipe. {s1} Start every interface with an init. A good one can run twice, and it initializes what it depends on. {s2} Requirements become one line of code: log, with a subsystem, a level and a message. The pipe underneath can change. {s3} Hide state with static, and share it on purpose: one structure, a singleton, or a guarded back door. {s4} And keep the model, replace the rest. Model-view-controller turns your product's algorithm into something you can run in a sandbox, on a P-C.

*Animation, slide S10-1 · Recap*
- On "interface," (1.04 s) the coupling (recurring 2) sets centre; on "pipe." (2.40 s) the pipe under it changes once each way: serial, LED, RAM.
- **The device: one pipe run assembled fitting by fitting, a lesson per fitting.** The run grows from the left along the lower half. s1 (3.28 s): on "init." (5.12 s) the handwheel of S1-2 (callback) threads on first, *start every interface with an init*; on "twice," (6.88 s) it turns twice and stays; on "depends" (8.96 s) the line under it, *initializes what it depends on*.
- s2 (10.16 s): on "Requirements" (10.16 s) the coupling moves into the run as its second fitting, its flange engraved `Log(sys, level, msg)`; on "change." (17.52 s) the pipe beneath it swaps once.
- s3 (18.56 s): on "static," (19.52 s) the third fitting, the concealed run behind its panel (callback S5-4); then three small markers over it as each is said: the strapped bundle (callback S5-5) on "structure," (22.16 s), the one main (callback S6-1) on "singleton," (23.04 s), the capped and sealed tee (callback S6-2) on "door." (24.88 s).
- s4 (25.68 s): on "model," (26.24 s) the last fitting, the model clamped in its rig (callback S8-1); on "rest." (27.44 s) the rest of the rig turns plain grey (callback S8-2, without the effect); on "sandbox," (32.88 s) the line under it, *run it in a sandbox, on a PC*.

**S10.2: A question worth answering**
- Pick an object in the room, say a conference phone, and describe its architecture.
- Start with what goes in and out: speaker and display are outputs; buttons and microphone are inputs; the cable is both. Then ask how each piece works: how does the power button reach the software? A microphone means an analog-to-digital converter.
- Drivers at the bottom, objects above; notice what you could reuse in the next phone, and make up the details you don't know. Draw it, even badly: the drawing is the answer.

*Voiceover (recorded, F33, 41.89 s; cues s1 10.21 · s2 20.37 · s3 29.25 · s4 37.65; silent beat 8.20–10.21 s, no ring):*
> Here's a question worth being able to answer. Pick an object in the room, say a conference phone, and describe its architecture. `<gap 2>` {s1} Start with what goes in and out. The speaker and display are outputs; the buttons and microphone are inputs; the cable is both. {s2} Then ask how each piece works. How does the power button reach the software? A microphone means an analog-to-digital converter. {s3} Drivers at the bottom, objects above, and notice what you could reuse in the next phone. Make up the details you don't know. {s4} And draw it, even badly. The drawing is the answer.

*Animation, slide S10-2 · A question worth answering*
- On "question" (0.48 s) a line at the top, *a question worth answering*; on "phone," (5.68 s) a flat conference-phone icon sets centre; on "architecture." (7.28 s) under it, *Describe the architecture of this phone.* The 2-second silent beat follows (8.20–10.21 s): no ring, nothing moves.
- **The device: the phone traced into a riser diagram of what comes in and what goes out.** s1 (10.21 s): on "in" (11.41 s) inlet stubs draw on the phone's left, outlet stubs on its right. Outlets as said: *speaker* on "speaker" (13.09 s), *display* on "display" (13.93 s). Inlets: *buttons* on "buttons" (15.85 s), *microphone* on "microphone" (16.41 s). On "cable" (18.45 s) a stub at the bottom, *cable*, with arrows both ways on "both." (19.73 s).
- s2 (20.37 s): on "power" (23.65 s) a dashed line from the buttons inlet into the phone, *power button ⇒ software?*; on "microphone" (26.05 s) a small box sets under the microphone inlet, *ADC*, with a gold *?*; on "converter." (28.13 s) its label completes, *analog-to-digital converter*.
- s3 (29.25 s): on "Drivers" (29.25 s) teal driver bars draw along the bottom inside the phone; on "objects" (30.61 s) blue object boxes above them; on "reuse" (33.09 s) one object takes a caption, *reuse in the next phone*; on "details" (35.93 s) a dashed box joins them, *contacts list* (*made up*).
- s4 (37.65 s): on "draw" (37.81 s) every clean line redraws once as a quick hand line, seeded, with no continuing wobble; on "badly." (39.01 s) a few strokes overshoot their corners; on "answer." (41.01 s) a caption, *the drawing is the answer*, and the title *One Interface, Any Pipe* sets small at the foot. No series line.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 3, §§ 3.1–3.13 and "Corrections to the source"). These are the ones that bear on what is shown or said:
1. **`sLogStruct` does not compile as printed.** The source writes `struct { … } sLogStruct;` followed by `static struct sLogStruct gLogData;`: the first declares a public *variable* of an unnamed struct type, so the tag `struct sLogStruct` is never defined and `gLogData` has an incomplete type. S5-5 shows `struct sLogStruct { tBoolean logOn; enum eLogLevel outputLevel[NUM_LOG_SUBSYSTEMS]; };` then `static struct sLogStruct gLogData;`. The later snippets (`LogInit`, `LogInternalState`) use it as a tag, which confirms the intent. No ghost of the misprint is shown.
2. **Missing semicolons.** `LogSetOutputLevel(…)` (S3-4) and `LogVersion(…)` (S4-2) are printed without `;`; both are shown with one.
3. **The level order.** The source lists the levels as "none, information only, debugging, warning, error, critical", but uses debug as the verbose setting and `eNoLogging` as off. A threshold needs the order from most to least verbose with "none" at the top as a setting no message uses. S3-2 shows `enum eLogLevel { eDebug, eInfo, eWarning, eError, eCritical, eNoLogging };` and the rule *output if logging is on globally and level >= the subsystem's output level*; the voice (F10) gives the same order and rule. Enum names other than `eNoLogging` are the video's own (*for example*), as are the subsystem names `eComms, eDisplay, eSystem, eSensor, eFirmwareUpdate`.
4. **Pause beat 1, worked by hand** under that rule: `eDebug >= eDebug` ⇒ output; `eWarning < eError` ⇒ dropped; `eCritical >= eError` ⇒ output. Answer: the first and third (S3-3, F11).
5. **Not semantic versioning.** The source calls A.B.C "semantic versioning"; in Semantic Versioning the third number is a patch number. The voice (F14) and the screen say "a three-part version: major, minor, build".
6. **Version sizes.** 1 + 1 + 2 bytes; major and minor 0–255, build 0–65,535 (the voice: "sixty-five thousand, five hundred and thirty-five"). `1.3.45` is major 1, minor 3, build 45 (45 = 0x2D, checked by hand, not shown). Per the series outline's decision, only the three fields and their sizes are shown, with no byte picture and no byte order.
7. **State wording.** The source says eliminating all state is "generally unavoidable"; it means impossible. The voice (F15) says "you usually can't remove all of it".
8. **`LogInit`, as the source writes it,** read line by line and consistent with the corrected struct; the stray space in `logData-> outputLevel` is dropped (S5-5). It doesn't check `malloc` for `NULL`; left as the source has it (it's a sketch), not mentioned on screen. The free function is unnamed in the source; the screen says *one function to free it*, with no invented name.
9. **Singleton, cleaned up.** The source checks `NULL` but defines with `nullptr`; S6-1 shows `nullptr` in both. `Singleton();` is declared but never defined, so a program calling `GetInstance` would fail to link; S6-1 shows `Singleton() {}`. `protected` also lets subclasses construct one; the source's comment is kept. Thread safety is not mentioned.
10. **Pause beat 2.** `#if PRODUCTION` is evaluated by the preprocessor before compiling; with `PRODUCTION` nonzero, `#error` stops the build of the file whether or not anything calls `LogInternalState`. Answer: no (S6-3, F22). With it 0 or undefined, the function returns `&gLogData`.
11. **The sandbox files** read against each other: each output line follows its input by 10–20 ms (00:00.00 ⇒ 00:00.01; 00:01.00 ⇒ 00:01.02; 00:02.00 ⇒ 00:02.02; 00:02.50 ⇒ 00:02.51), and each comment's expectation is met. S8-3's lag labels (*+10 ms*, *+20 ms*) are these differences. The log's `sandbox version 1.3.45` matches S4-2's version. The model's `Play()` calls `writeDAC(buf)` while the DAC view is drawn separately: S8-1 reads `writeDAC` as the seam the DAC view supplies, and adds no code. Pause beat 3: only the model is kept; the UI view, the DAC view, the controller and the files are replaced (S8-2, F27).
12. **Illustrations, not from the source.** Each is labelled on screen where it could be mistaken for the source's: the resistor and LED wiring (S0-1); the `Log(eDisplay, eWarning, "frame late")` call and the coupling and pipes (S0-2); the bolt pattern and reducer (S1-1); the handwheels, fill and gauges (S1-2, S1-3); the init flag note (*sketch*, S1-3); the sight glass, manifold, gauge and calipers (S2-1); the pulse train and its ghost (S2-2); the five taps and their readout (S2-3); the dimension callouts and title block (S3-1); the relief valve and its set-point, the `eWarning` setting and the test drops (S3-2, S3-3); the ball valve and plumb line (S3-4); the basins (S4-1); the EEPROM's collar and its `v 1.0` (S4-2); the spools and the P-trap (S5-1); the set-point dial settings and the hose (S5-2); the dye (S5-3); the wall panel and the `Tick` sketch (S5-4); the strap and the heap strip (S5-5); the service main (S6-1); the test tee, gauge and seal wire (S6-2); the supply and return pipes (S7-1); the caps and union (S7-2); the file icons (S7-3); the test rig, tank and vessels (S8-1); the time rail (S8-3); the bench rig and the two threads (S8-4); the player's world, boxes and boss chart (S9-1); *codec*, *buffer*, *DAC*, *amplifier* (S9-2); the *contacts list* (S10-2).
13. **Morse.** "Morse code on an LED" is the source's own example; the video spells S O S, as the recorded voice does (F01).
14. **"Variable sizes may differ"** (S8-4) is stated in the source's terms: an `int` on the PC may not be the width it is on the microcontroller. No sizes are drawn on the two threads.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied "C plus plus", "print-f", "pound-error", "production" (for `PRODUCTION`, a part-3 entry), "I-D" (also a part-3 entry) and the letter-by-letter acronyms; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| LED | "L-E-D" | F01, F02, F12 |
| SPI | "S-P-I" | F03, F04, F05 |
| `ioctl` | "I-O control" | F03 |
| RAM | "ram" | F02, F08, F21 |
| JTAG | "jay-tag" | F02, F08 |
| `printf` | "print-f" | F10 |
| `LogWithNum` | "log with num" | F10 |
| USB, UART | "U-S-B", "you-art" | F13 |
| WiFi | "WiFi" | F13 |
| `1.3.45` | "one dot three dot forty-five" | F14, F28 |
| 65,535 | "sixty-five thousand, five hundred and thirty-five" | F14 |
| EEPROM | "E-E-prom" | F14 |
| C++ | "C plus plus" | F20, F21 |
| `GetInstance` | "get instance" | F20 |
| `new Singleton` | "new Singleton" | F20 |
| `#error` | "pound-error" | F22 |
| `PRODUCTION` | "production" | F22 |
| MVC | "model-view-controller", "M-V-C" | F23, F24, F32 |
| DAC, UI, PC, ID | "D-A-C", "U-I", "P-C", "I-D" | F25–F29, F32 |
| C4 model, 4+1 view model | "C-four model", "four-plus-one view model" | F31 |
| ADC | "analog-to-digital converter" (said in full) | F33 |
| Comms | "comms" | F11 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part3/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/palette.ts`, `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 11 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx` and `scenes/`. **Swap `C` to the series palette**: bg #16181d, text paper-white, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b; the ring is gold. Chapter bumpers use the 11 section names from `storyboard/frames.js`; no series line anywhere.
2. **Write `src/motifs.tsx`** for this video: the board (pins, an optional clock symbol that can freeze), the coupling (flange with optional engraved names, a union nut with a `spin` prop, a slot for a pipe that threads on and off), the code card (role-coloured gutter, per-line `lit`), the scope panel (grid, gold trace, an optional ghost trace), and a small plumbing kit: pipe, tee, cap, handwheel (with a `stop`), gauge (needle, bands), relief valve (scale, set-point, a seat that lifts), ball valve, basin, spool (dashed or solid), P-trap, hose, test rig (bench, clamps, tank, vessels), thread profile (pitch prop). All flat outlines in the palette.
3. **Audio.** Copy `deck/audio/F01.mp3 … F33.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 33 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F33`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'8.72s'`, the word's start as written in this outline); a helper `at('serial', 8.72)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F11 has one 4.0 s gap, 12.356–16.353 s; F22 one, 16.431–20.428 s; F27 one, 7.314–11.311 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up. F33 has a 2.0 s silent beat, 8.202–10.213 s, with no ring and everything frozen.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `linearProgressivePixelate` (S2-1, F06): on the image strip in the outlet only, the gradient running along the pipe from the device end (no pixelation) to the laptop end (coarse), 26.72–30.96 s; the strength ramps in over the first second. After the window, a pre-drawn blocky image replaces the effect layer;
   - `whiteNoise` (S2-3, F08): on bay 2's readout strip only, its amount ramping in from 21.68 s and cut at 23.12 s; it fills its rectangle, so the strip is its own small layer and the display's lines are drawn on top only after the cut;
   - `emboss` (S4-2, F14): on the EEPROM's collar layer only, ramping in from 33.60 s and settling back to flat by 36.96 s; the collar's lettering is drawn in a mid grey so the relief reads on the dark ground;
   - `tint` (S5-3, F17): one wrapper per file card (`display.c`, `comms.c`, `sensor.c`, `main.c`), each switched on as the dye reaches it (15.60, 16.64, 17.88, 17.88 s), lilac #b39dff at partial strength so the code stays legible; all four drain together from 24.48 s over about a second. If a per-card wrapper is too heavy, one wrapper over a layer holding only the four cards, with per-card masks;
   - `mirror` (S7-3, F25): on the scene layer holding the model, the device-side view and hardware, mirrored about the vertical axis through the model's centre, 15.52–18.48 s; the model is drawn symmetrically so its reflection is itself. At 18.48 s a plain SVG right half (view and file icons) replaces the effect;
   - `grayscale` (S8-2, F27): on the rig layer minus the model (the model drawn on a layer above), amount 0 → 1 over 11.31–13.6 s, held to 15.63 s; then plain grey drawing replaces the effect layer until the parts slide off.
   **Their parameters are unchecked;** read each `.d.ts` before building (direction and block-size range for `linearProgressivePixelate`, `whiteNoise`'s seed and amount, `emboss`'s angle and strength, `tint`'s colour and amount, `mirror`'s axis and side, `grayscale`'s amount), and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no person drawn, no brand drawn, every illustration, example and sketch labelled, code exactly as Appendix A has it); then render to `out/one-interface-any-pipe.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 19:25.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build deviations (storyboard build, 2026-12-12).** All six heavy effects run in their windows as planned; the differences:
   - `emboss` (F14) draws a raised dash texture masked to the collar's shape (amount ramps to 0.85 and back by 36.96 s), not a relief of the lettering itself; the lettering `v 1.0` is raised with a text shadow and set in the sans face, because in mono it read as "1.8".
   - `linearProgressivePixelate` (F06): the strip fades out after 30.96 s instead of staying as the blocky image; the laptop's screen keeps a fixed block picture (drawn, not the effect). The laptop sits at x 1620 so the zoom-back keeps it in frame.
   - `mirror` (F25): the *Model* label is drawn above the effect layer, so its reflection reads "Model" rather than flipped letters.
   - `grayscale` (F27): as planned; after 15.63 s the plain grey parts also fade as they slide off.
   - F05: the push-in is a 1.3× zoom, the title fading during the push.
   - F10: the `enum eLogLevel` card is split over four lines so it fits.
   - F12: the valve and scope slide aside and dim at 9.20 s, and fade only as the coupling sets at 10.80 s (no empty frame between).
   - F21: the test tee runs down through the wall.
   - F31: the binder takes two small sheets; the extra fanned sheets fade as it closes.
   - F32: titled *Recap*; the coupling's flange reads *one interface* until it joins the run. The last fitting is a small redrawn model in a clamp with *controller*, *UI view*, *DAC view* around it, not the full S8-1 rig (its labels would be unreadable at that size).
   - F33: the question *Describe the architecture of this phone.* sits at the foot (y 870) and fades at 37.65 s for the end captions. The driver and object names (*audio*, *display*, *buttons*, *call*, *UI*) are sketch content, labelled *sketch*. The hand redraw covers the phone outline, boxes, inlets, outlets and cable; a few strokes overshoot from 39.01 s.

## Appendix D: Decisions

- **Title.** *One Interface, Any Pipe*, the old deck's title, kept. The recorded voice says it in F02 and F32.
- **Recorded lines that break a rule:** none outright. Left as recorded, and noted:
  - F02, "That's this video: one interface, any pipe." refers only to this video.
  - F03, "A quick refresher on how the software is built", implies the viewer may have met the material before; the slide is self-contained, so it stands alone.
  - F30, "Now look again at the four standard sketches of a system", says "again" though this video draws only the layering stack before it (S1-1). The screen draws all four from scratch, so nothing depends on another video.
  - F06 ("the next person to add a feature"), F13 ("someone with a debugger"), F23 ("the user") and F31 ("the team") are roles; none is drawn.
- **On screen versus the old reveal.js deck:**
  - The old title band and end band carried "Purpose-Built · video 3 of 11"; both are dropped (S0-2, S10-2).
  - The old S O S on a scope (F01) is kept, but each pulse is drawn on its spoken word.
  - The old three destinations sliding in (F02) become pipes threaded on and off under one coupling (recurring 2).
  - The old layering stack with captions (F03) becomes a bolt pattern every driver flange shares, and a reducer for the adapter.
  - The old arrows dropping down the stack (F04) become valves opened down a line, with a fill that rises when the bottom is up.
  - The old "already up" flash and red spark (F05) become the handwheel against its stop and a flush back to the known-good band.
  - The old funnel (F06) becomes a manifold whose outlet stays one size, measured with calipers, then `linearProgressivePixelate` down the outlet.
  - The old two-channel scope (F07) becomes one channel with a ghost of the on-time train.
  - The old three cards (F08) become three bays; the second carries `whiteNoise` for everyone else's chatter. Fittings for the requirements are avoided (an earlier video's device).
  - The old requirement pills dropping onto the prototype (F09) become dimension callouts, as on a spec drawing.
  - The old ladder and scissors (F10) become a relief valve with a set-point, and a code-space bar whose `printf` slab is lifted out. Scissors are avoided (an earlier video's device).
  - The old two ladders (F11) become two relief valves (callback).
  - The old gold switch (F12) becomes a quarter-turn ball valve; "nothing above moves" is shown by a plumb line.
  - The old numbered list with terminal and memory strip (F13) becomes a cascade of overflow basins. The scrolling boot line, query arrow and memory-map pin in sequence are an earlier video's device, so the three pictures sit in the basins instead.
  - The old EEPROM with ✓/✗ (F14) keeps its logic; the version is cast into its collar with `emboss`. No odometer and no byte picture.
  - The old gold sparkles (F15) become a spool fabricated out of step, and the P-trap for state. No starburst.
  - The old lilac token handed down the call tree (F16) becomes a hose threaded through every box; the state panel recalls S3-2 and S3-4.
  - The old tangle of lines (F17) becomes a dye test with `tint`.
  - The old split frame (F18) becomes one keyword with two arrows, above and below. Split screens are avoided.
  - The old pills sliding into a struct (F19) become runs strapped into one bundle; the heap strip is kept.
  - The old box with one door and a ghost (F20) becomes the one service main, laid on first request. Mirrors and a closed door are avoided (an earlier video's singleton).
  - The old hatch and clipboard (F21) become a capped test tee with a gauge and a seal wire. A back door with a stamp is avoided.
  - The old preprocessor pass (F22) is kept as the slide's device, as a gold sweep down the code card.
  - The old triangle with six arrows (F23) becomes three pairs of supply and return pipes.
  - The old four miniatures and dictionary card (F24) become the one triangle re-plumbed in place, with copies kept along the foot; the dictionary card has no faces.
  - The old two halves (F25) become the device side reflected through the model with `mirror`. This is one picture with an axis, not two panels; the model is on the axis, shared.
  - The old figure redraw (F26) becomes a test rig, with the figure's labels kept word for word.
  - The old fade and slide (F27) become `grayscale` draining the replaced side; the hardware then slides in.
  - The old clapperboard card with arrows (F28) becomes one time rail with each line's lag and a rerun landing on top. A playhead down the script is avoided.
  - The old zoom into the DAC path (F29) becomes a run lifted onto a bench rig; the PC-versus-device point becomes two threads that look alike and don't mate. Rulers are avoided.
  - The old 2×2 grid of thumbnails (F30) becomes four overlays traced over one device in turn. A card spread is avoided.
  - The old box lifted onto its own page (F31) becomes a detail callout, the drawing convention.
  - The old recap rows (F32) become one pipe run assembled a fitting per lesson, all callbacks.
  - The old phone built from boxes (F33) becomes a riser diagram of inlets and outlets; the end band's series line is dropped. A shattered phone is avoided.
- **The series outline's decisions for this video,** all kept: the video's own enum names, captioned *for example*; `LogInit` as the source writes it; the version as three fields and their sizes, with no byte picture; the outro question with a short silent beat, not a ring.
- **Plumbing world.** Every metaphor is plumbing. The conference phone, the music player, the file handle and the EEPROM are the voice's own examples, drawn as plain icons, not metaphors.
- **Heavy effects.** The six allotted to this video, with no swap:
  - `linearProgressivePixelate`: what survives the trip down a thin pipe;
  - `whiteNoise`: everyone else's chatter;
  - `emboss`: a version cast into a separately made part;
  - `tint`: how far a public global's reach spreads;
  - `mirror`: the same model, whichever world it's in;
  - `grayscale`: what gets replaced.
  `whiteNoise`, `mirror` and `emboss` were used in the standalone explainer on these same pages, for a module going bad on reset, a singleton's hall of mirrors and a layer of hardware. Here each carries a different meaning, on a different slide.
- **Page tags** are PDF pages from `source/part3.md`'s markers, as the old outline has them: S0 pp. 37–38; S1 p. 37; S2 pp. 37–38; S3 pp. 38–39; S4 p. 39; S5 pp. 39–42; S6 pp. 42–43; S7 pp. 43–46; S8 pp. 46–48; S9 pp. 48–49; S10 p. 50.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 3.1 | pp. 37–38 |
| F02 | S0.2 | 3.1 | pp. 37–38 |
| F03 | S1.1 | 3.2 | p. 37 |
| F04 | S1.2 | 3.3 | p. 37 |
| F05 | S1.3 | 3.3 | p. 37 |
| F06 | S2.1 | 3.4 | pp. 37–38 |
| F07 | S2.2 | 3.4 | p. 38 |
| F08 | S2.3 | 3.4 | p. 38 |
| F09 | S3.1 | 3.5 | pp. 38–39 |
| F10 | S3.2 | 3.5 | pp. 38–39 |
| F11 | S3.3 | 3.5 (pause beat 1) | pp. 38–39 |
| F12 | S3.4 | 3.5 | p. 39 |
| F13 | S4.1 | 3.6 | p. 39 |
| F14 | S4.2 | 3.6 | p. 39 |
| F15 | S5.1 | 3.7 | pp. 39–40 |
| F16 | S5.2 | 3.7 | p. 40 |
| F17 | S5.3 | 3.8 | p. 41 |
| F18 | S5.4 | 3.8 | p. 41 |
| F19 | S5.5 | 3.8 | pp. 41–42 |
| F20 | S6.1 | 3.9 | p. 42 |
| F21 | S6.2 | 3.9 | pp. 42–43 |
| F22 | S6.3 | 3.9 (pause beat 2) | p. 43 |
| F23 | S7.1 | 3.10 | pp. 43–45 |
| F24 | S7.2 | 3.10 | pp. 44–45 |
| F25 | S7.3 | 3.10, 3.11 | pp. 45–46 |
| F26 | S8.1 | 3.11 | pp. 46–47 |
| F27 | S8.2 | 3.11 (pause beat 3) | p. 47 |
| F28 | S8.3 | 3.11 | pp. 47–48 |
| F29 | S8.4 | 3.11 | p. 48 |
| F30 | S9.1 | 3.12 | pp. 48–49 |
| F31 | S9.2 | 3.12 | p. 49 |
| F32 | S10.1 | 3.13 (recap) | — |
| F33 | S10.2 | 3.13 | p. 50 |

Not used, as in the old outline: Further Reading (pp. 49–50); the named drawing tool; the "why not C++" preamble beyond one spoken line; singleton thread safety; the weather-station example of a model; the "pick the most useful view" tip at the end of "Creating Interfaces".

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the coupling, the code card, the scope panel, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the LED's light written as a trace, each pulse on its spoken word, read back as S O S | — |
| S0-2 | a union nut unscrewed and the next pipe threaded on under one coupling | — |
| S1-1 | one five-hole bolt pattern on every driver flange; a reducer as the adapter | — |
| S1-2 | priming the line valve by valve; a cover plate over what the application needn't know | — |
| S1-3 | the handwheel against its stop; a flush back to the known-good band (callback S1-2) | — |
| S2-1 | a manifold gaining branches while its outlet stays one size; calipers; the picture coarsening down the pipe | `linearProgressivePixelate` |
| S2-2 | the ghost of the on-time pulse train, and the drift between them | — |
| S2-3 | three bays; everyone else's chatter as static on the shared line, tuned out | `whiteNoise` |
| S3-1 | dimension callouts under the prototype, like a fitting's spec drawing; a title block | — |
| S3-2 | a pressure-relief valve with a set-point; the `printf` slab lifted out of a code-space bar | — |
| S3-3 | three drops tried against two set-points (callback S3-2) | — |
| S3-4 | a quarter-turn shutoff; a plumb line that never swings while the pipe is swapped | — |
| S4-1 | a cascade of overflow basins: boot print, query, fixed address | — |
| S4-2 | three fields sized by bytes; the factory's version cast into the EEPROM's collar, read before coupling | `emboss` |
| S5-1 | one pipe spool fabricated far ahead of its run; a P-trap that always keeps a little | — |
| S5-2 | the state panel (callbacks S3-2, S3-4); a hose threaded through every call | — |
| S5-3 | a dye test: a public global's reach turns lilac; `static` keeps it home | `tint` |
| S5-4 | one keyword, two arrows: a concealed run above, a count that survives between calls below | — |
| S5-5 | loose runs strapped into one bundle; fabricated on the heap and handed out on a hose (callbacks S5-2, S5-3) | — |
| S6-1 | the one service main: laid on first request, every later tap teed in, a second main capped | — |
| S6-2 | a capped test tee on the sealed run; a gauge, a borrowed hose, a seal wire | — |
| S6-3 | the preprocessor's sweep down the code card, halting at `#error` before any call exists | — |
| S7-1 | supply and return pipes between each pair of boxes | — |
| S7-2 | the same triangle re-plumbed in place: caps, removal, a direct union; copies along the foot | — |
| S7-3 | the device side reflected through the model, whose reflection is itself | `mirror` |
| S8-1 | the model clamped in a test rig, fed from a file tank, drained into file vessels | — |
| S8-2 | the replaced side drained of colour; hardware slides in round the unmoved model | `grayscale` |
| S8-3 | one time rail for script and log, each line's lag drawn; a rerun landing exactly on top | — |
| S8-4 | a run lifted onto a bench rig; two threads that look alike and don't mate | — |
| S9-1 | four overlays traced over one device in turn; an eraser | — |
| S9-2 | a detail callout leading to a fresh sheet; a binder for the few that become documentation | — |
| S10-1 | one pipe run assembled a fitting per lesson (callbacks S1-2, S5-4, S5-5, S6-1, S6-2, S8-1, S8-2) | — |
| S10-2 | the phone traced into a riser diagram of inlets and outlets; lines redrawn by hand | — |
