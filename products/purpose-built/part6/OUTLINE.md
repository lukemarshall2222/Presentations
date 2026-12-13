# Tests on Command
### Code that tests the hardware, a command line that runs those tests on request, and a way of handling errors that holds up when something fails
*An explainer for the testing, command-line and error-handling pages of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.), PDF pp. 82–97 (printed pp. 81–96); the extracted text with page markers is in `products/purpose-built/source/part6.md`. Code, sizes and worked numbers are the series outline's checked values (`products/purpose-built/OUTLINE.md`, Part 6 and its Check notes), never the source's slips (Appendix A).*

A rendered video (Remotion, 1920×1080) of 33 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 33 files `F01.mp3` … `F33.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title card's and end card's "Purpose-Built · video 6 of 11" are dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; page tags like *[pp. 84–87]* are production notes only. The recorded voice never points outside the video (Appendix D).
- **No people beyond what is already recorded.** The voice mentions only roles (you, the hardware engineer, the customer, your team), and none is drawn as a figure. The secret gesture of S2-2 is shown with two flat button icons and a flat pair of eyes, nothing more. The closing question (S10-1) is asked as a plain card, with no interviewer and no source.
- **Forward references are dropped** on screen. The voice makes none.
- **Code and numbers exactly as the old outline has them,** with its corrections applied: `startAddress` in `FlashTest`'s prototype, "truncation on block read" in test 1, the faint `uint8_t value;` before test 2's loop, the expected read-back value *(i + 0x55), low byte*, offset `0xAB` writing `0x00`, test 1 checking only the length of a block read, `fir(data, dataLen); break;` in the `switch`, straight quotes in the `BKPT()` macros shown as per-processor alternatives, and the `errorCodes.h` enum as a rendering of the source's list. Anything drawn that is not from the source is labelled on screen: *illustration* (the chronometer reading, the cockpit pictures that could be read as data), *for example* (the terminal output, `2 Hz`, `sw 1.2.3`, `FunctionA/B/C`, slot counts, a pulse width), *sketch* (the nested `if`/`else` block, the confidence bars). Appendix A.18 lists them.
- **The voiceover is fixed.** Same 33 frames, same order, same words, same durations, same cue times; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (15.52 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "fails." (9.44 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S4.6, F13; S6.3, F23; S8.3, F29), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: which four wires matter to software, what a power cut erases, what an erase can and can't touch, why the pattern is offset by 0x55, where the ninth bit goes, how a typed word becomes a call, what the invoker can and can't see, why a later success can't hide an earlier failure, how a print moves a timing bug. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S0-2 tears S0-1's loop; S5-3 freezes S5-2's decision counter; S5-5 and S6-3 reuse S5-4's index; S6-3 recalls S6-2's panel and S5-5's walking cursor; S8-3 reuses S8-2's token; S10-1 recalls one picture from each section).
  - **The metaphor world of this video is an airliner cockpit and its checklists:** the press-to-test lamp panel at power-up, the guarded switch, the cockpit printer's slip, the chronometer's elapsed-time hand, the pilot's kneeboard, the landing-gear lights, the fuel gauge's target bug, the challenge-and-response checklist, the mode button, the quick-reference binder's tabbed index, the gear lever and the hydraulics behind it, the overhead panel with its wiring behind the face, a module moving from a light aircraft's panel to a widebody's, turbulence, the master caution lamp, the fault panel's word-long caps, the latching caution light, the flight recorder's endless loop. Plain diagram motion (a schematic, a sector of byte cells, code highlighting, a scope trace, a register row) needs no metaphor. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra, plumbing, a pharmacy, an archaeological dig, a pipe organ, pinball, a watermill, a telephone switchboard, a ferris wheel) or from earlier videos' worlds; in particular the control tower and air traffic control are never drawn: everything here is inside the cockpit.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded box, claim ticket, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bin, and none of the devices of the two standalone videos on the same source's earlier chapters (no heat haze, card spread, sketch-to-clean settle, odometer, nesting dolls or hinged lid). Pass and fail marks are the main idea of no slide; S4-4's three green gear lights are the closest.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text under 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `tear` (S0-2): the change-rebuild-reload loop ripped open the moment the voice asks "wouldn't it be easier to just ask?";
    - `brightness` (S4-1): the power cut, the whole frame going dark, after which RAM is blank and flash still holds its bytes;
    - `roughen-edges` (`roughenEdges`, S4-2): a flash sector fraying as its erase/write cycles climb toward their limit: wear;
    - `noise` (S5-2): the grain on the raw input signal, the reason a filter is there at all;
    - `turbulent-displace` (`turbulentDisplace`, S7-1): the panel buffeted by turbulence: failure "from the world around it";
    - `skew` (S8-2): nested `if`/`else` code, which leans right as it nests, sheared upright into the flat error-checking flow.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, camera push-ins and pull-backs). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:31.2 of recorded speech (1,231.15 s over 33 frames, including the three 4 s pauses), about **20:53** with ~0.65 s per scene for tails and gaps. 11 sections, 33 slides. |
| **Assumed audience** | A programmer who reads C (pointers, structs, `typedef`, `#define`, bitwise operators at least by name) and wants to write software for a microcontroller. No electronics beyond "a voltage is high or low" and "an LED lights when current flows". |
| **Thesis** | Software that tests the hardware comes in three kinds: a quick power-on self-test that changes nothing, unit tests run before release and left in the product behind a hidden door, and throwaway bring-up tests. For memory there is one pattern: read the original, write a formula, verify, write the original back, verify again. Built in once, tests can be run on command from a small table of names, function pointers and help strings, where the code that runs a command never knows what it does: the command pattern. And when code fails, as it will, a consistent method helps: decide per subsystem whether to degrade or stop, keep a few generic error codes, let the error flow through and check once, and record timing clues in RAM or on a test point instead of printing them. |
| **One-line answer** | Build the tests in once, then ask for them. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Bring-up:** the first time software meets a new board. **DMM** (digital multimeter): measures the voltage on one pin. **Logic analyzer:** records several digital lines over time. **SPI:** a four-wire serial bus (chip select, clock, data out, data in). **`Log(…)`:** which part of the system, how serious, a message.
- **Power-on self-test (POST)**, **unit test** (here: automated tests of the basic functions and likely corner cases, not every path), **bring-up test**.
- **Schematic**; **pull-up resistor**; **internal** and **external** verification.
- **Nonvolatile** / **volatile** memory; **RAM, ROM, EEPROM, flash**; **sector** (4 KB here); **erase**; **wear** (erase/write cycles); **byte** and **block** access; **sticky bit**.
- **Serial terminal**, **command handler** (buffer, parse, invoke, perform, output), **command table**, **function pointer**, **`typedef`**, **end-of-table row**.
- **Command pattern:** **client**, **invoker**, **command**, **receiver**; **knowledge barrier**.
- **Graceful degradation**, **fail loudly**, **fail safely**; **`assert`**; **programmatic breakpoint** (`BKPT`); **hardware breakpoints**.
- **`errorCodes.h`**, **`NO_ERROR`**, **`PARAMETER_BAD`**; **error-checking flow**; **error library** (`ErrorSet`, `ErrorGet`, `ErrorPrint`, `ErrorClear`); **`errno`**, `perror`, `strerror`; **circular buffer**; **test points**.

### Notation on screen
- **Words in Figtree; code, hex, register rows and numbers in JetBrains Mono** (ligatures off). Hex as `0x55`, byte cells as two hex digits (`55 56 57`), register rows grouped in fours (`0000 0000`).
- **Sizes** as *4 KB = 4,096 bytes*, *8 Mbit = 1 MB = 256 × 4 KB*. Frequencies as `2 Hz`.
- **Code cards** show the source's code as the old outline gives it, corrections applied, with "…" where cut. The video's own lines (the terminal output, `FunctionA/B/C`, the nested sketch) are captioned *for example* or *sketch*.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- The voice says "L-E-D", "D-M-M", "S-P-I", "I-O", "P-C", "post" (POST), "ram", "rom", "E-E-prom", "mo-see" (MOSI), "my-so" (MISO), "C-S", "you-art" (UART). On screen they are written LED, DMM, SPI, I/O, PC, POST, RAM, ROM, EEPROM, MOSI, MISO, CS, UART.
- Identifiers are said in pieces: "Flash-Test", "flash-test", "Flash-Read", "Flash-Write", "F-I-R", "I-I-R", "blink-L-E-D", "Command-Reset", "Function-Hello", "Function-World", "Error-Set", "print-f", "F-open", "err-no", "P-error", "stir-error"; on screen they are the code's own spellings. Hex is said "hex five-five", "hex A-B", "hex one-zero-zero". See Appendix B.

### Visual language
- **The series palette and roles,** as in `products/purpose-built/OUTLINE.md` §11, fixed throughout:
  - **ground** #16181d; warm paper-white ink #ebe7e0; dim ink #8b919c; hairlines #343a46;
  - **blue** #6aa9ff: software you write (C code, modules, test functions, the invoker, the receivers);
  - **teal** #5ec4b6: interfaces and abstraction layers (prototypes, the command struct, function-pointer sockets, the `Exec()` tabs, the error library, `errorCodes.h`);
  - **slate** #9aa3b5: hardware bodies (the microcontroller, the flash chip, the board), with **copper** #e08a5b pins, wires and traces;
  - **lilac** #b39dff: registers and bits (byte cells, the register row, hex values, `globalErrorCode`, the recorder's slots);
  - **gold** #ffbf5e: signals and time (scope traces, clock ticks, SPI clocks, time bars, cycle counts, the countdown ring);
  - **rose** #ee8fd8: events (the command-line input arrow, `ErrorSet`/`ASSERT` event markers);
  - **green** #5fd99a with ✓ for works or passes; **red** #ff6b6b with ✗ for fails, a fault or an error token.
- **Two colours for the cockpit world only:** **panel** #22262e for cockpit surfaces (the fault panel's face, the kneeboard, the checklist card, the overhead panel), and **caution amber** #ffa64d for a lit or latched caution cap (never a result; a fault that needs attention). Warning caps are the series red.
- **Drawing:** flat, thin-outlined icons; the cockpit pieces are simple shapes (caps, toggles, guards, gauges, levers) with no brand, logo or livery; aircraft are outlines with no markings. No figures and no faces.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with labelled copper pins; the flash chip joined to it by four copper SPI lines (`CS#`, `SCLK`, `MOSI`, `MISO`); an LED, a sensor and a power lamp. Where the software runs and what it tests. In S0-1, S0-2, S1-1, S2-1, S2-2, S3-2, S4-4, S5-1, S5-5, S7-3, S9-3, S10-1; redrawn as a schematic in S3-1.
2. **The code card.** A dark card of C whose gutter colours each line's role: blue for application and test code, teal for an interface, lilac for register-level values, rose for an event marker. In S1-1, S4-3 to S4-7, S5-2, S5-4, S7-3, S8-1 to S8-3, S9-1.
3. **The terminal.** A dark serial-terminal panel with a teal `>` prompt and a cursor, linked to the board by a copper cable labelled *serial*. In S0-2, S5-1, S5-5, S6-3, S9-1, S9-2, S10-1.
4. **The fault panel.** A cockpit annunciator panel of square caps on the panel colour: dark when off, caution amber, warning red, green for a check passed. Born in S2-1 (the lamp test); returns in S8-1 (one cap per error code), S9-1 (the latching caution light) and S10-1.
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source, as the old outline has them)
- **The flash chip on SPI:** an 8 Mbit (1 MB) chip of 256 sectors of 4 KB, on four SPI lines, with pull-ups on chip select and reset.
- **The flash sector:** one 4,096-byte band of lilac byte cells, drawn 16 to a row, through the whole flash test (S4-1 to S4-8): read into a sector-sized RAM buffer, erased, filled with *offset + 0x55*, read back, restored as one block.
- **`FlashTest`, `FlashRead`, `FlashWrite`** and their three tests.
- **The command table `commands[]`:** `ver`, `flashTest`, `blinkLed`, `help` and the empty end row (S5-4, S5-5, S6-3); `blinkLed 2` as the typed example.
- **`fir` and `iir`,** the two filters behind one function pointer (S5-2, S5-3).
- **The error flow:** `FunctionSay`, `FunctionHello`, `FunctionWorld` (S8-2, S8-3).

### Pause beats (4 s countdown ring each)
1. **S4.6, offset 0xAB.** *`value` is one byte. What does the loop write at offset 0xAB?* *(Zero. 0xAB + 0x55 = 0x100, and the ninth bit doesn't fit in a byte, so it falls off: `00`. Then `01`, `02`, and so on: the pattern wraps every 256 bytes. Read back, the value to expect at offset i is (i + 0x55), low byte only, and every cell matches.)*
2. **S6.3, a new command.** *You need a new command, `reset`. Which code has to change?* *(One new row, `{"reset", CmdReset, "…"}`, placed before the empty end row, and one new function, `CmdReset`, to do the work. The invoker doesn't change at all; `help` lists `reset` by itself, because it just walks the table. Nothing in front of the barrier moves.)*
3. **S8.3, `FunctionHello` fails.** *`FunctionHello` fails with `PARAMETER_BAD`. Does `FunctionWorld` run? What does the function return?* *(`FunctionWorld` never runs: the error isn't `NO_ERROR` any more, so its `if` is false. The last check is true, so the error is handled, and the function returns `PARAMETER_BAD`. The first failure skips everything after it, and its code is the one that comes out.)*

---

## S0. Cold open (~0.8 min) *[p. 87]*

**S0.1: Change, rebuild, reload**
- Bring-up: the first time software meets a new board. A special build runs every hardware test at power-up.
- The flash test fails; to run just that test again, change the code, rebuild, reload. Then the LED test, then the sensor: every lap costs minutes.

*Voiceover (recorded, F01, 25.76 s; cues s1 8.48 · s2 15.52 · s3 20.16):*
> This is bring-up: the first time your software meets a new board. A special build runs every hardware test at power-up. {s1} The flash test fails. To run just that test again, you change the code, rebuild, reload. {s2} Now the L-E-D test: change, rebuild, reload. {s3} Then the sensor. Every lap costs minutes, with you and the hardware engineer waiting.

*Animation, slide S0-1 · Change, rebuild, reload*
- On "bring-up:" (0.64 s) the board (recurring 1) sets lower left: the slate microcontroller, the flash chip on its four copper lines, an LED and a sensor. On "board." (3.84 s) a blue code block slides onto the microcontroller; on "special" (5.12 s) it takes a tag, *test build*. On "every" (6.16 s) three test lamps line the board's edge, *flash · LED · sensor*, and on "power-up." (7.44 s) they light one after another.
- **The device: a cockpit chronometer that times every lap.** Upper right, a round cockpit clock with a second, elapsed-time hand at zero, *elapsed*. s1 (8.48 s): on "fails." (9.44 s) the flash lamp turns red ✗. A loop track draws in the centre with three stations, *change the code · rebuild · reload*. A blue token runs it station by station, on "change" (12.56 s), "rebuild," (13.52 s) and "reload." (14.60 s); as it closes the lap, the elapsed hand sweeps a sector.
- s2 (15.52 s): on "L-E-D" (16.08 s) the LED lamp turns amber; the token laps again on "change," (17.44 s), "rebuild," (18.28 s) and "reload." (19.32 s), and the hand sweeps a second sector.
- s3 (20.16 s): on "sensor." (20.48 s) the sensor lamp turns amber; on "Every" (21.52 s) the token laps a third time. On "minutes," (22.72 s) the swept sectors fill gold; on "waiting." (25.04 s) the hand stops with its readout *+ 40 min* (*illustration*). Nothing moves after.

**S0.2: Just ask the board**
- Easier: build the tests into the firmware once, and open a serial terminal to the board.
- Type `flashTest`: the board runs the test and sends back the number of errors, zero. Type `help`: it lists every command it knows.
- Three acts: test the hardware, run the tests on command, recover well when something fails. The title.

*Voiceover (recorded, F02, 25.20 s; cues s1 2.64 · s2 7.52 · s3 14.00 · s4 17.44 · s5 23.68):*
> Wouldn't it be easier to just ask? {s1} Build the tests into the firmware once, and open a serial terminal to the board. {s2} Type flash-test. The board runs the test and sends back the number of errors. Zero. {s3} Type help, and it lists every command it knows. {s4} So: test the hardware, run the tests on command, and recover well when something fails. {s5} Tests on Command.

*Animation, slide S0-2 · Just ask the board*
- The loop of S0-1 is still turning (callback). **The device: the loop torn open. `tear`, the video's only one.** On "easier" (0.72 s) the token stops; on "ask?" (1.60 s) the loop layer rips top to bottom along a jagged seam (`tear`, progress 0 → ~1.3), its two halves falling away by s1 (2.64 s), and the chronometer's hand runs back to zero.
- s1 (2.64 s): on "tests" (3.04 s) the three test names drop as small blue chips into the microcontroller; on "once," (4.40 s) the code block closes over them. On "terminal" (6.00 s) the terminal (recurring 3) opens on the right; on "board." (6.64 s) its copper cable draws to the board.
- s2 (7.52 s): on "flash-test." (8.00 s) `> flashTest` types into the terminal; on "runs" (9.84 s) the flash chip blinks and bytes ripple along its SPI lines; on "errors." (12.00 s) the reply rides back along the cable and prints `errors: 0`; on "Zero." (13.12 s) a green ✓ beside it.
- s3 (14 s): on "help," (14.40 s) `> help`; on "lists" (15.20 s) four lines scroll in, `ver`, `flashTest`, `blinkLed`, `help`, each with its one-line help (the output format is *for example*).
- s4 (17.44 s): three words set under the board, *test* on "test" (18.08 s), *command* on "command," (20.16 s), *recover* on "recover" (21.32 s). s5 (23.68 s): on "Tests" (23.68 s) the three words gather into the title, *Tests on Command*; no series line.

---

## S1. What you need first (~0.5 min) *[pp. 83–84]*

**S1.1: Four things you need**
- Bring-up is the first time software meets a new board.
- A DMM measures the voltage on one pin; a logic analyzer records several digital lines over time.
- SPI is a four-wire serial bus: select the chip, drive a clock, bits out on one line and back on another.
- Test code reports through a log call: which part of the system, how serious, a message: `Log(LogUnitTest, LogLevelError, "…");`.

*Voiceover (recorded, F03, 32.40 s; cues s1 1.92 · s2 5.68 · s3 15.76 · s4 25.68):*
> Four things you'll need. {s1} Bring-up is the first time software meets a new board. {s2} A digital multimeter, or D-M-M, measures the voltage on one pin. A logic analyzer records several digital lines over time. {s3} S-P-I is a four-wire serial bus: the processor selects the chip, drives a clock, sends bits out on one line and reads them back on another. {s4} And test code reports through a log call: which part of the system, how serious, and a message.

*Animation, slide S1-1 · Four things you need*
- **The device: a pilot's kneeboard of four clipped cards, each with one live instrument.** On "Four" (0.00 s) a kneeboard, a long panel-coloured board with a clip along its top edge, sets across the lower two-thirds with four blank cards under the clip.
- s1 (1.92 s): card 1, *bring-up*. On "Bring-up" (1.92 s) a new board sits bare; on "software" (3.52 s) a blue code block slides onto it; on "board." (4.64 s) its power lamp comes on.
- s2 (5.68 s): card 2, *tools*. On "multimeter," (6.32 s) a meter's probe touches one copper pin; on "voltage" (9.28 s) its display counts up to `3.3 V` in gold. On "analyzer" (11.92 s) four clips land on four pins; on "records" (12.56 s) four gold traces scroll left to right, stopping on "time." (14.84 s).
- s3 (15.76 s): card 3, *SPI*: the processor and the flash chip joined by four copper lines, `CS#`, `SCLK`, `MOSI`, `MISO`. On "selects" (19.68 s) `CS#` drops low; on "clock," (21.28 s) gold ticks run along `SCLK`; on "sends" (22.00 s) lilac bits step out along `MOSI`, one per tick; on "reads" (23.88 s) bits come back along `MISO` on the same ticks.
- s4 (25.68 s): card 4, *log*: a small code card (recurring 2) with `Log(LogUnitTest, LogLevelError, "…");`. Its three arguments underline in turn, *which part* on "part" (29.12 s), *how serious* on "serious," (30.48 s), *a message* on "message." (31.60 s), and a line appears in a small log window beside it.

---

## S2. Three kinds of tests (~1.4 min) *[pp. 82–83]*

**S2.1: The power-on self-test**
- The most useful thing to build is code that tests the hardware and makes debugging easy. Three kinds.
- The power-on self-test (POST) runs at every boot, even in released code, and checks the hardware is in working order.
- The more it checks, the longer the boot, and the customer waits: a POST stays quick and changes nothing.
- Tip: keep what it printed (software version, which sensor is attached), readable later without cycling the power.

*Voiceover (recorded, F04, 33.04 s; cues s1 7.68 · s2 17.12 · s3 19.60 · s4 25.04):*
> The most useful thing you can build here is code that tests the hardware, and makes debugging easy. There are three kinds. {s1} The first is the power-on self-test, or post. It runs at every boot, even in released code, and checks that the hardware is in working order. {s2} The more it checks, the longer the boot. {s3} And the customer waits through all of it, so a post stays quick, and changes nothing. {s4} A tip: keep what it printed, like the software version and which sensor is attached, so you can read it later without cycling the power.

*Animation, slide S2-1 · The power-on self-test*
- On "tests" (2.88 s) the board sets lower centre; on "three" (6.52 s) three slots line the top, *power-on self-test · unit tests · bring-up tests*, all dim.
- **The device: the press-to-test lamp panel at every boot.** s1 (7.68 s): on "power-on" (8.64 s) the first slot lights and the fault panel (recurring 4) sets above the board, its caps dark. On "boot," (12.40 s) the board's power switch flips and every cap lights at once and goes out: the lamp test, as at every boot. On "released" (13.36 s) a small *shipped* tag on the board's code block. On "checks" (14.56 s) three caps light green one after another, *flash answers · sensor present · version* (*for example*).
- s2 (17.12 s): a boot bar runs along the bottom, *power on* to *ready*. On "more" (17.28 s) a fourth and a fifth cap are added; on "longer" (18.40 s) the bar's *ready* end slides right with each one.
- s3 (19.6 s): on "customer" (19.84 s) a flat hourglass icon sits at the bar's end; on "waits" (20.32 s) its sand runs. On "quick," (22.88 s) the extra caps go dark and the bar shortens; on "nothing." (24.00 s) a small *read only* tag sits on the flash chip.
- s4 (25.04 s): on "printed," (26.80 s) a slip feeds from a small cockpit printer beside the panel, with `sw 1.2.3` on "version" (28.16 s) and `sensor: type B` on "attached," (29.76 s) (*for example*). On "later" (31.12 s) the slip clips into a holder, *kept*; on "cycling" (31.84 s) the power switch stays where it is.

**S2.2: Unit tests and bring-up tests**
- Unit tests run before every release, maybe not at every boot: they can be slow, reset the unit to factory defaults, or put test patterns on the screen.
- Leave them in the product if you can, behind a door only you know about ("hold two buttons and cross your eyes as it boots"); when a unit comes back from the field acting strangely, they are the first check.
- Bring-up tests exist because a subsystem doesn't work yet; throwing them away once they're in version control is fine. The goal is a working system, not perfect source.
- "Unit test" means different things to different people. Here: automated tests of the basic functions and the likely corner cases, not every path. Ask what your team means.

*Voiceover (recorded, F05, 52.08 s; cues s1 5.12 · s2 11.84 · s3 25.76 · s4 38.80):*
> Unit tests run before every release, but maybe not at every boot. {s1} They can be slow, they may reset the unit to factory defaults, or they put test patterns on the screen. {s2} If you can, leave them in the product, behind a door only you know about: hold two buttons and cross your eyes as it boots. When a unit comes back from the field acting strangely, they're your first check. {s3} Bring-up tests exist because a subsystem doesn't work yet. Often they're thrown away later, and once they're in version control, that's fine. The goal is a working system, not perfect source. {s4} One warning: unit test means different things to different people. Here it means automated tests of the basic functions and the likely corner cases, not every path. Ask what your team means.

*Animation, slide S2-2 · Unit tests and bring-up tests*
- On "Unit" (0.00 s) the second slot of S2-1 lights, *unit tests*, with a tag *before every release* on "release," (1.84 s); on "boot." (4.16 s) a dashed line under it, *at every boot?*
- s1 (5.12 s): three reasons set as icons beside it: on "slow," (5.52 s) a long gold time bar; on "reset" (6.72 s) a dial snapping back to *factory*; on "patterns" (10.16 s) a small screen showing a test grid.
- **The device: a guarded switch that only a secret gesture opens.** s2 (11.84 s): on "product," (13.60 s) a red-guarded cockpit switch, *run unit tests*, sets into a panel on the board, its clear guard down. On "door" (14.96 s) the guard rattles and stays shut. On "two" (17.36 s) two flat button icons press together; on "cross" (18.40 s) a flat pair of eyes crosses; on "boots." (19.44 s) the guard flips up. On "field" (21.84 s) a unit comes back along a curved arrow from a *field* tag, with a red *?*; on "first" (24.24 s) the switch flips and three green ticks run down the unit.
- s3 (25.76 s): on "Bring-up" (25.76 s) the third slot lights. On "doesn't" (28.24 s) a hand-lettered temporary placard, `TEST: SPI ok?` (*for example*), is taped to the panel beside the guarded switch. On "version" (32.32 s) a copy of it slides into a drawer, *version control*; on "fine." (33.60 s) the placard peels off and is gone. On "working" (35.48 s) the board's power lamp glows green, *a working system*.
- s4 (38.8 s): on "unit" (40.00 s) the words *unit test* on a strip; on "different" (41.12 s) three different readings fan out beneath it, greyed; on "automated" (44.32 s) one turns solid, *automated · basic functions · likely corner cases*, and on "path." (49.20 s) *every path* is struck through. On "Ask" (50.24 s) a grey footnote, *ask what your team means*.

---

## S3. What to test (~1.2 min) *[pp. 83–84]*

**S3.1: Find the four wires**
- Test code is often written from the schematic, before any board arrives.
- An 8 Mbit flash chip on an SPI bus: chip select and the clock; data out of the processor (MOSI) into the chip's serial input, and the chip's serial output back to MISO.
- The other pins are quiet: power, ground, and two pull-ups holding chip select and reset high unless driven. Four wires matter to software.

*Voiceover (recorded, F06, 36.56 s; cues s1 4.72 · s2 14.40 · s3 22.60 · s4 31.36):*
> Test code often gets written from the schematic, before any board arrives. {s1} Here's an eight-megabit flash chip on an S-P-I bus. Chip select runs from a processor pin to the chip's C-S pin, and beside it, the clock. {s2} Data out of the processor, mo-see, goes into the chip's serial input, and the chip's serial output comes back to my-so. {s3} The other pins are quiet: power, ground, and two pull-up resistors that hold chip select and reset high unless something drives them. {s4} Four wires matter to software. Find them on the schematic before the board exists.

*Animation, slide S3-1 · Find the four wires*
- On "schematic," (1.88 s) a schematic sheet on a faint grid fills the frame; on "arrives." (3.68 s) an empty board outline beside it stays dashed, *not here yet*.
- s1 (4.72 s): on "eight-megabit" (5.20 s) the flash chip draws on the left as an 8-pin outline, *8 Mbit flash*, the processor on the right. **The device: a schematic where only the software's four wires stay lit.** On "Chip" (8.48 s) a copper line draws from a processor pin to the chip's pin 1, labelled `FlashCS#` at the processor end and `CS#` at the chip; on "clock." (13.44 s) the next, `uSCLK` to `SCLK`.
- s2 (14.4 s): on "mo-see," (16.08 s) `uMOSI` to `SI`, a small arrow pointing into the chip; on "my-so." (21.60 s) `SO` to `uMISO`, its arrow pointing back.
- s3 (22.6 s): on "power," (24.44 s) `VCC` up to a *3.3 V* rail; on "ground," (25.12 s) `VSS` down to ground; on "pull-up" (26.16 s) two resistors to 3.3 V, on `CS#` and `RST#`. On "high" (28.96 s) a small gold level marker on each line sits at *high*; on "drives" (30.24 s) the `CS#` marker dips low once and springs back.
- s4 (31.36 s): on "wires" (31.68 s) everything but the four SPI lines fades to grey hairline; on "software." (32.88 s) the four stay copper and bright, *these four matter to software*. On "exists." (36.00 s) the dashed board outline takes four small copper marks where the lines will land.

**S3.2: Three questions, three tools**
- What needs testing, and how will you know? The I/O lines are under software control: a meter on the pin, from outside.
- SPI sends and receives bytes: a logic analyzer on the bus, from outside.
- The flash can be read and written: the test checks from inside and reports through the debug output.
- Run the flash test first: if it passes, the other two work, because it uses both. If it fails, you need the other two to find out why.

*Voiceover (recorded, F07, 34.88 s; cues s1 3.44 · s2 10.48 · s3 18.16 · s4 25.60 · s5 31.60):*
> What needs testing, and how will you know? {s1} First, the I-O lines are under software control. Check that from outside, with a meter on the pin. {s2} Second, S-P-I sends and receives bytes. Also outside: clip a logic analyzer onto the bus. {s3} Third, the flash can be read and written. The test checks that from inside, and reports through the debug output. {s4} You might run the flash test first. If it passes, the other two work, because it uses both. {s5} If it fails, you need the other two to find out why.

*Animation, slide S3-2 · Three questions, three tools*
- On "testing," (0.56 s) the schematic of S3-1 settles into the left half as the board (recurring 1), a dashed outline round it marked *inside*, the space beyond *outside*. On "know?" (2.48 s) a three-row table frames on the right, *what must work · how you'll know*.
- s1 (3.44 s): row 1 on "I-O" (4.48 s), *the I/O lines move*; on "meter" (8.88 s) a meter probe reaches in from outside the dashed line to a copper pin, *DMM, outside*.
- s2 (10.48 s): row 2 on "S-P-I" (11.36 s), *SPI sends and receives bytes*; on "clip" (15.56 s) four clips land on the SPI lines from outside, *logic analyzer, outside*.
- s3 (18.16 s): row 3 on "flash" (19.12 s), *the flash reads and writes*; on "inside," (22.48 s) a blue log line rises from inside the board to the debug output, *the test reports it, inside*.
- **The device: the flash test's footprint, which swallows the other two.** s4 (25.6 s): on "flash" (26.32 s) a green outline traces what the flash test uses: the pins, the bus and the chip. On "passes," (28.40 s) it widens to take in rows 1 and 2 as well; on "both." (30.80 s) rows 1 and 2 tick green with it. s5 (31.6 s): on "fails," (31.92 s) the outline turns red and shrinks back to row 3 alone; on "need" (32.88 s) rows 1 and 2 relight, ready; on "why." (34.24 s) a small *?* sits between them.

---

## S4. A flash test (~4.9 min) *[pp. 84–87]*

**S4.1: Flash keeps its bytes**
- Cut the power and RAM forgets everything; flash keeps its bytes, like ROM and EEPROM: nonvolatile.
- Like EEPROM, flash can be erased and rewritten, and a single byte can be written. But to erase flash you wipe a whole sector at once.
- Here a sector is 4 KB, 4,096 bytes; 8 Mbit is 1 MB, so 256 sectors. You can write a byte; you can only erase a sector.

*Voiceover (recorded, F08, 40.88 s; cues s1 4.88 · s2 14.00 · s3 23.92 · s4 27.68):*
> The flash test is the heart of this, so first, what flash is. {s1} Cut the power, and ram forgets everything. Flash keeps its bytes, like rom and E-E-prom. That's what nonvolatile means. {s2} Like E-E-prom, flash can be erased and rewritten. Most E-E-proms erase and write a byte at a time, and flash lets you write a single byte too. {s3} But to erase flash, you must wipe a whole sector at once. {s4} Here a sector is 4 kilobytes, 4,096 bytes. Eight megabits is one megabyte, so that's 256 sectors. You can write a byte. You can only erase a sector.

*Animation, slide S4-1 · Flash keeps its bytes*
- On "flash" (0.08 s) two grids of byte cells set side by side, lilac *flash* on the left and paper-white *RAM* on the right, both full of hex values (*for example*).
- **The device: the power cut. `brightness`, the video's only one.** s1 (4.88 s): on "Cut" (4.88 s) the whole frame's `brightness` falls to black (amount 0 → −1 by "power," (5.20 s)). In the dark, on "forgets" (6.40 s), the RAM cells are cleared. On "everything." (6.88 s) the brightness comes back, reaching 0 by "Flash" (8.00 s): the RAM grid is blank, *volatile*; on "keeps" (8.40 s) the flash grid's values are all still there, *nonvolatile*. On "rom" (9.84 s) and "E-E-prom." (10.56 s) two small chips join the flash side, *ROM*, *EEPROM*.
- s2 (14 s): an EEPROM row and a flash row of cells, one above the other. On "erased" (15.84 s) both rows blank and refill, *erase and rewrite*. On "byte" (19.88 s) a write head rewrites one EEPROM cell alone; on "single" (22.52 s) it writes one flash cell alone too.
- s3 (23.92 s): on "erase" (24.16 s) an erase head tries to blank one flash cell, and nothing happens; on "wipe" (25.52 s) an erase bar sweeps the whole band of cells blank at once; on "sector" (26.24 s) the band is bracketed, *sector*.
- s4 (27.68 s): on "4" (28.96 s) *4 KB*; on "4,096" (30.24 s) *= 4,096 bytes*. On "megabits" (32.80 s) the camera pulls back: the band is one of a column of bands; on "256" (35.36 s) a count runs up the column to *256*, captioned *8 Mbit = 1 MB = 256 × 4 KB*. On "write" (37.84 s) one cell flashes; on "erase" (39.68 s) one whole band flashes.

**S4.2: Who may touch the flash**
- A bring-up test can trash it; a POST shouldn't change it at all (version and graphics data may live there); a unit test leaves it exactly as it found it.
- Flash wears out, often after around 100,000 erase/write cycles (the datasheet gives the number), so the full test stays out of the POST: it wears the part and can destroy data.
- At boot it's enough to know the processor can talk to the flash: read a header with a known key, a version or a checksum.

*Voiceover (recorded, F09, 34.64 s; cues s1 1.92 · s2 5.76 · s3 11.76 · s4 15.04 · s5 27.36):*
> Who may change the flash? {s1} A bring-up test can trash it. Nothing on it matters yet. {s2} A power-on self-test shouldn't change it at all: the system may keep version and graphics data there. {s3} A unit test should leave it exactly as it found it. {s4} And flash wears out, often after around a hundred thousand erase and write cycles; the datasheet gives the number. So the full test stays out of the post: it wears the part, and can destroy data. {s5} At boot, it's enough to know the processor can talk to the flash: read a header with a known key, a version, or a checksum.

*Animation, slide S4-2 · Who may touch the flash*
- On "flash?" (0.80 s) one sector of the flash (running example) sits centre, full of values.
- s1 (1.92 s): on "trash" (3.04 s) a red pen scribbles across the cells, overwriting them at random, *bring-up test: anything goes*.
- s2 (5.76 s): on "power-on" (6.00 s) the sector is restored; on "shouldn't" (7.20 s) a magnifier passes along it and nothing changes, *POST: read only*. On "version" (9.68 s) and "graphics" (10.24 s) two stretches of the sector take labels, *version*, *graphics data*.
- s3 (11.76 s): on "leave" (12.88 s) a dotted outline traces the sector's contents and cells change under a write head; on "found" (14.08 s) they return to match the outline exactly, *unit test: leave it as you found it*.
- **The device: a sector that frays with every erase. `roughenEdges`, the video's only one.** s4 (15.04 s): on "wears" (15.60 s) a gold cycle counter beside the sector starts to climb, like an airframe's cycle counter, and with each erase sweep the cells' edges roughen (`roughenEdges`, amount 0 → 1). On "hundred" (17.56 s) the counter reads *~100,000 erase/write cycles (often)*, the cells ragged; on "datasheet" (20.24 s) a small tag, *the datasheet gives the number*. On "So" (21.92 s) the worn sector shrinks to a corner badge, *worn*, and the effect ends. On "post:" (23.76 s) a *POST* tag with *full flash test* struck through; on "destroy" (26.08 s) one cell blanks red.
- s5 (27.36 s): on "talk" (29.88 s) the processor pings the chip once along its SPI lines; on "header" (31.52 s) the first cells of the sector frame as a header with three fields, *key* on "key," (32.40 s), *version* on "version," (33.04 s) and *checksum* on "checksum." (33.76 s), each ticking green.

**S4.3: The test, and the calls it uses**
- The interface: `FlashTest` returns the number of errors; `FlashRead` and `FlashWrite` return how many bytes they actually moved, which can be fewer than asked.
  ```c
  int      FlashTest(uint32_t startAddress, uint8_t *memory, uint16_t memLength);
  uint16_t FlashRead(uint32_t addr, uint8_t *data, uint16_t dataLen);
  uint16_t FlashWrite(uint32_t addr, uint8_t *data, uint16_t dataLen);
  ```
- A start address, so the test can run in a sector nobody is using; a RAM buffer and its length, to save the flash and put it back. A whole sector, 4,096 bytes, and nothing is lost.
- Byte access or block access: blocks are faster, bytes simpler (a good start for bring-up). This test uses both.

*Voiceover (recorded, F10, 39.12 s; cues s1 4.48 · s2 14.64 · s3 19.28 · s4 29.44):*
> Here's the interface for the test, and the two flash calls it uses. {s1} Flash-Test returns the number of errors. Flash-Read and Flash-Write return how many bytes they actually moved, which can be fewer than you asked for. {s2} The test takes a start address, so it can run in a sector nobody is using. {s3} And a ram buffer, with its length, to save what's in the flash and put it back afterwards. Make it a whole sector, 4,096 bytes, and nothing is lost. {s4} You can talk to flash a byte at a time, or a block at once. Blocks are faster; bytes are simpler, a good start for bring-up. This test uses both.

*Animation, slide S4-3 · The test, and the calls it uses*
- On "interface" (0.48 s) a teal interface card (recurring 2) types `FlashTest`'s prototype; on "calls" (2.96 s) the other two, as above.
- **The device: a requested-against-delivered gauge on each return, like a fuel gauge's target bug.** s1 (4.48 s): on "Flash-Test" (4.48 s) an arrow from `int` to a counter, *errors found*. On "Flash-Read" (7.44 s) and "Flash-Write" (8.56 s) each `uint16_t` return feeds a small round gauge with a gold bug set at *asked: dataLen*; on "moved," (11.52 s) both needles swing up to their bugs; on "fewer" (12.88 s) the read gauge's needle stops short, the gap red, *can be fewer than asked*.
- s2 (14.64 s): on "start" (15.60 s) `startAddress` highlights and a pointer drops into the flash's column of sectors, most of them marked *in use* in grey; on "nobody" (17.92 s) it lands on an unmarked one, *unused sector*.
- s3 (19.28 s): on "buffer," (19.92 s) `memory` highlights and a RAM strip unrolls below; on "length," (20.80 s) `memLength` sets its end marker; on "save" (21.60 s) the sector's bytes copy down into it; on "afterwards." (23.52 s) an arrow loops back up, *put back*. On "4,096" (26.08 s) the strip stretches to exactly the sector's width, *4,096 bytes*; on "lost." (28.48 s) a green ✓, *nothing lost*.
- s4 (29.44 s): on "byte" (30.64 s) a single lilac cell travels the SPI line on its own; on "block" (32.00 s) a whole slab of cells follows; on "faster;" (33.76 s) the slab finishes first; on "simpler," (35.20 s) the single cell takes a *bring-up* tag; on "both." (38.56 s) both tags join under `FlashTest`.

**S4.4: Test 1: read what’s there**
- Test 1 reads what's already in the sector, as one block, into the RAM buffer, over SPI.
- If it works, it proves three things: the pins are set up as an SPI port, SPI is configured, and you understand the chip's command protocol.
- A short read is logged and counted, and the test keeps only what it really saved. The data isn't checked (the chip might be empty): test 1 shows only that a block read returns every byte asked for.

*Voiceover (recorded, F11, 32.56 s; cues s1 5.44 · s2 8.00 · s3 18.32 · s4 24.72):*
> Test one reads what's already in the sector, as one block, into the ram buffer. {s1} The bytes come in over S-P-I. {s2} If that works, it proves three things: the pins are set up as an S-P-I port, S-P-I is configured, and you understand the chip's command protocol. {s3} If the read comes back short, the test logs it, counts an error, and keeps only what it really saved. {s4} It doesn't check the data, because the chip might be empty. All test one shows is that a block read returns every byte you asked for.

*Animation, slide S4-4 · Test 1: read what’s there*
- On "Test" (0.00 s) the code card (recurring 2) shows test 1, with the corrected log message:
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
  On "block," (3.28 s) the `FlashRead` line lights.
- s1 (5.44 s): on "bytes" (5.68 s) the sector's bytes stream along the board's copper SPI lines into the RAM strip of S4-3, which fills left to right.
- **The device: three green gear lights for one read.** s2 (8 s): on "three" (9.56 s) three dark lights set in a row, like a landing-gear panel; on "pins" (10.88 s) the first goes green, *pins set up as SPI*; on "configured," (14.36 s) the second, *SPI configured*; on "protocol." (17.12 s) the third, *you speak the chip's commands*: three greens.
- s3 (18.32 s): the read replays, short. On "short," (19.44 s) the RAM strip's fill stops at three-quarters, a red bracket over the missing end, and the `if` block lights; on "logs" (20.56 s) the `Log` line prints to a log window, *block read* highlighted; on "counts" (21.28 s) `error++` and a counter ticks to 1; on "keeps" (22.44 s) `memLength = dataLen;` and the strip's end marker slides back to where the fill stopped.
- s4 (24.72 s): the strip refills to full. On "check" (25.24 s) a comparison bracket hovers over the data and fades, *data not checked*; on "empty." (27.04 s) a blank chip icon, *might be empty*. On "returns" (30.40 s) a caption, *test 1: a block read returns every byte asked for*.

**S4.5: Test 2: one byte at a time**
- Test 2 erases the sector, then writes a pattern one byte per call: the offset into the sector plus 0x55 (offset 0 gets 0x55, offset 1 gets 0x56, and so on).
- Each write must report one byte, or it's logged as an error.
- Why 0x55? So that reading the pattern back isn't just reading each byte's own address.

*Voiceover (recorded, F12, 28.80 s; cues s1 2.96 · s2 5.12 · s3 22.40):*
> Test two works one byte at a time. {s1} First, erase the sector. {s2} Then write a pattern, one byte per call: the offset into the sector, plus hex five-five. Offset zero gets hex five-five, offset one gets hex five-six, and so on. Each write must report one byte, or it's logged as an error. {s3} Why add hex five-five? So that when you read the pattern back, you aren't just reading each byte's own address.

*Animation, slide S4-5 · Test 2: one byte at a time*
- On "Test" (0.00 s) the code card swaps to test 2, with one faint line above it that the source doesn't show:
  ```c
  uint8_t value;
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
  The sector (16 cells to a row) still holds its old bytes.
- s1 (2.96 s): on "erase" (3.60 s) `FlashEraseSector` lights and an erase bar sweeps the sector blank.
- **The device: two rulers slid 0x55 apart.** s2 (5.12 s): on "pattern," (5.84 s) an address ruler sets above the first row, `00 01 02 03 …`; on "one" (6.64 s) a write head steps one cell per `FlashWrite` call. On "plus" (10.04 s) a value ruler under it slides right by `0x55`, so `55 56 57 …` sit under the addresses. On "zero" (12.40 s) cell 0 takes `55`; on "one" (15.12 s) cell 1 takes `56`; on "so" (17.12 s) the head runs on, `57 58 59 …`. On "report" (19.08 s) each call's return flashes `1` beside the head; on "logged" (20.64 s) one ghost return reads `0` and the `Log` line lights, then fades (*for example*).
- s3 (22.4 s): on "add" (22.64 s) the value ruler slides back to no offset, so each cell would read its own address, `00 01 02` under `00 01 02`, with a red ✗, *proves nothing*; on "reading" (27.04 s) it slides out to `0x55` again and the numbers part, *a value can't be mistaken for its address*.

**S4.6: Pause: offset 0xAB**
- The loop runs on: at offset 0xAA it writes 0xFF. `value` is one byte. What does it write at offset 0xAB? (Pause beat.)
- Zero: 0xAB + 0x55 = 0x100, and the ninth bit doesn't fit in a byte. Then 01, 02 …: the pattern wraps every 256 bytes.
- Read back byte by byte, the value to expect at offset i is (i + 0x55), low byte only. Every cell matches.

*Voiceover (recorded, F13, 45.31 s; cues s1 16.27 · s2 16.27 · s3 33.75; gap 12.28–16.27 s):*
> Let the loop run on. At offset hex A-A, it writes hex F-F. But value is one byte. What does the loop write at offset hex A-B? {s1} `<gap 4>` {s2} Zero. hex A-B plus hex five-five is hex one-zero-zero, and the ninth bit doesn't fit in a byte, so it falls off. Then one, two, and so on: the pattern wraps every 256 bytes. {s3} Then the test reads the sector back, byte by byte. The value to expect at offset i is i plus hex five-five, low byte only. Every cell matches.

*Animation, slide S4-6 · Pause: offset 0xAB*
- On "run" (0.72 s) the fill of S4-5 runs on fast, row after row; on "A-A," (3.12 s) it slows at offset `0xAA`; on "F-F." (5.28 s) that cell takes `FF` and the head stops on the next cell, `0xAB`, empty. On "value" (7.04 s) `value` highlights in the code card and a single 8-cell lilac register row sets under the sector, *one byte*. On "A-B?" (11.12 s) the question sets low centre: *`value` is one byte. What does the loop write at offset 0xAB?*
- The pause (12.28–16.27 s): the countdown ring (recurring 5) runs in the top-right corner; nothing else moves.
- **The device: the ninth bit that falls off the end of the row.** s2 (16.27 s): on "Zero." (16.27 s) the empty cell at `0xAB` shows a faint `?`. On "A-B" (17.79 s) the sum writes out in lilac, `0xAB + 0x55`; on "one-zero-zero," (21.39 s) `= 0x100`, and the register row grows a ninth cell on its left, `1 0000 0000`. On "ninth" (24.03 s) that ninth cell glows; on "falls" (26.39 s) it drops off the row's left end and out of frame, leaving `0000 0000`, and the cell at `0xAB` fills `00`. On "one," (27.95 s) and "two," (28.67 s) the next cells fill `01`, `02`; on "wraps" (30.75 s) the sector's sixteen 256-byte stretches tint alternately, each starting at `55`, *wraps every 256 bytes*.
- s3 (33.75 s): on "reads" (34.43 s) a read head sweeps from offset 0, byte by byte; on "expect" (37.87 s) the formula sets beside it, *expected at offset i: (i + 0x55), low byte*; on "low" (42.27 s) *low byte* underlines. On "Every" (43.71 s) the swept cells tick green behind the head, the last on "matches." (44.43 s).

**S4.7: Test 3: put it back as a block**
- Test 3 erases the sector again and writes the saved buffer back as one block; a short write is logged with its length and counted.
  ```c
  FlashEraseSector(startAddress);
  dataLen = FlashWrite(startAddress, memory, memLength);
  if (dataLen != memLength) {
      LogWithNum(LogUnitTest, LogLevelError,
                 "Flash test: block write error, len ", dataLen);
      error++;
  }
  ```
- Checked with byte reads, known good from test 2: every byte matches. The function returns the error count.
- So far: byte writes and byte reads (test 2), block writes (test 3). Block reads: test 1 only showed a block read returns the full length, never comparing the data with anything known. To check that too, block-read the pattern after test 2.

*Voiceover (recorded, F14, 37.20 s; cues s1 3.12 · s2 11.04 · s3 16.88 · s4 25.20):*
> Test three puts the original data back. {s1} Erase the sector again, and write the saved buffer back as one block. A short write is logged, with its length, and counted. {s2} Then check it with byte reads, already known good from test two. Every byte matches. {s3} The function returns the error count. So far: byte writes and byte reads in test two, block writes in test three. {s4} And block reads? Test one only showed that a block read returns the full length; it never compared the data with anything known. To check that too, block-read the pattern after test two.

*Animation, slide S4-7 · Test 3: put it back as a block*
- On "Test" (0.00 s) the code card swaps to test 3; on "original" (1.44 s) the saved RAM strip glows.
- s1 (3.12 s): on "Erase" (3.12 s) the erase bar sweeps the sector blank again; on "block." (6.72 s) the RAM strip lifts and lands in the sector in one piece. On "short" (7.76 s) the `if` block lights; on "length," (9.44 s) `LogWithNum`'s `dataLen` highlights; on "counted." (10.08 s) `error++` lights (the counter stays at 0: this write is full).
- s2 (11.04 s): on "byte" (11.84 s) a read head sweeps byte by byte, comparing each flash cell with its RAM twin; on "known" (13.24 s) a small badge rides on the head, *known good from test 2*; on "Every" (15.12 s) ticks run green to the end, the last on "matches." (15.92 s).
- **The device: a 2 × 2 coverage grid with one half-filled cell.** s3 (16.88 s): on "returns" (17.60 s) `return error;` hands out `0`. On "far:" (19.60 s) a grid sets on the right, rows *write · read*, columns *byte · block*. On "writes" (20.76 s) *byte write* fills, tagged *test 2*; on "reads" (21.52 s) *byte read*, *test 2*; on "writes" (23.52 s) *block write*, *test 3*.
- s4 (25.2 s): on "reads?" (26.00 s) the *block read* cell outlines; on "full" (29.68 s) only its upper half fills, *length ✓ (test 1)*; on "compared" (31.04 s) its lower half stays hatched, *data: never compared*. On "block-read" (34.72 s) a caption under the grid, *to check block-read data too, block-read the pattern after test 2*, and on "after" (35.84 s) a dashed arrow runs from the caption to the hatched half.

**S4.8: A pattern for any memory**
- The shape of the test works for most memories: read the original; write data that changes but follows a formula; verify; write the original back; verify again.
- One limit: this tests the driver, not the chip. A sticky bit (one that never changes when it should) is the manufacturer's tests' job.
- Other parts need other tests: a display gets a pattern of colours and lines, checked by eye; a sensor may need a made-up input. Choosing tests that give confidence is hard, and a big part of what makes software good.

*Voiceover (recorded, F15, 38.32 s; cues s1 3.92 · s2 9.84 · s3 13.28 · s4 22.96 · s5 29.28):*
> Keep the shape of that test: it works for most memories. {s1} Read the original. Write data that changes, but follows a formula. Verify it. {s2} Write the original back, and verify that too. {s3} One limit: this tests the driver, not the chip. A sticky bit, one that never changes when it should, is a job for the manufacturer's tests. {s4} Other parts need other tests. A display gets a pattern of colours and lines, checked by eye. {s5} A sensor may need a made-up input. Working out which test gives you confidence in each part is hard, and it's a big part of what makes software good.

*Animation, slide S4-8 · A pattern for any memory*
- **The device: a challenge-and-response checklist.** On "shape" (0.48 s) a cockpit checklist card sets on the left, titled *ANY MEMORY*, five blank lines with dotted leaders; on "memories." (2.88 s) a column of memory icons beside it, *flash · EEPROM · RAM*.
- s1 (3.92 s): each line's challenge appears on the left and its response on the right as it is said: on "Read" (3.92 s) *ORIGINAL ..... READ*; on "Write" (5.36 s) *PATTERN ..... WRITTEN (formula)*; on "Verify" (8.72 s) *PATTERN ..... VERIFIED*.
- s2 (9.84 s): on "Write" (9.84 s) *ORIGINAL ..... WRITTEN BACK*; on "verify" (11.44 s) *ORIGINAL ..... VERIFIED*; on "too." (12.24 s) the card's foot reads *checklist complete*.
- s3 (13.28 s): on "driver," (15.20 s) a teal *driver* layer between the code and the chip lights, *tested*; on "chip." (16.32 s) the chip below stays grey, *not tested*. On "sticky" (17.28 s) one cell in a row of eight is pinned at `1`; on "never" (18.64 s) a wave of writes passes along the row and every cell flips to `0` but that one; on "manufacturer's" (21.12 s) a tag, *the manufacturer's tests*.
- s4 (22.96 s): on "display" (25.28 s) a small display shows colour bars and crossing lines (*for example*); on "eye." (28.48 s) an eye icon beside it, *checked by eye*. s5 (29.28 s): on "sensor" (29.60 s) a sensor icon; on "made-up" (30.48 s) a smooth synthetic wave feeds into it from a small generator box, *a made-up input*. On "confidence" (33.64 s) the checklist, the display and the sensor each get a short *confidence* bar under them, of different lengths (*sketch*).

---

## S5. Command and response (~3.1 min) *[pp. 87–91]*

**S5.1: Five jobs for a command handler**
- Many embedded systems have no screen, just a command line: a PC runs a serial terminal, and a cable carries what you type to the board.
- The command handler's five jobs: collect the characters into a buffer; parse them into a command; find the command and invoke it; perform the action (here, the flash test runs); send the result back. Errors: zero.

*Voiceover (recorded, F16, 25.76 s; cues s1 11.92 · s2 14.32 · s3 16.24 · s4 18.56 · s5 22.08):*
> Many embedded systems have no screen, just a command line. A P-C runs a serial terminal, and a cable carries what you type to the board. The command handler has five jobs. {s1} Collect the characters into a buffer. {s2} Parse them into a command. {s3} Find the command, and invoke it. {s4} Perform the action: here, the flash test runs. {s5} And send the result back. Errors: zero.

*Animation, slide S5-1 · Five jobs for a command handler*
- On "screen," (1.76 s) the board (recurring 1), with no display; on "line." (3.36 s) a blinking cursor beside it. On "P-C" (4.24 s) the terminal (recurring 3) sets on the left; on "cable" (6.56 s) its copper cable, *serial*, runs right to the board, now drawn large with its inside open. On "handler" (9.76 s) five stations sit inside it, dim; on "jobs." (10.96 s) they number 1 to 5.
- **The device: one typed line that changes shape at each station.** s1 (11.92 s): on "characters" (12.68 s) loose letters, `f l a s h T e s t ↵`, travel the cable and drop one by one into station 1, *buffer*, packing into a row on "buffer." (13.44 s).
- s2 (14.32 s): on "Parse" (14.32 s) the row snaps into one word token, `flashTest`, at station 2, *parse*.
- s3 (16.24 s): on "Find" (16.24 s) the token turns into a teal arrow aimed at a function, *invoke*; on "invoke" (17.64 s) the arrow fires.
- s4 (18.56 s): on "flash" (20.64 s) the board's flash chip blinks and bytes ripple on its SPI lines, *perform*.
- s5 (22.08 s): on "send" (22.48 s) the error count turns back into characters, *output*; on "back." (23.28 s) they ride the cable left; on "zero." (25.12 s) the terminal prints `errors: 0`.

**S5.2: A choice made at run time**
- Sometimes the function to run isn't known until run time: say a command picks one of two signal filters.
- A `switch` works, but the data keeps coming and the `switch` runs on every sample, though the choice rarely changes. (Corrected: the source's cases `return` a `void` call.)
  ```c
  switch (algorithm) {
  case kFIRFilter:
      fir(data, dataLen); break;
  case kIIRFilter:
      iir(data, dataLen); break;
  ...
  }
  ```
- An object-oriented language would use an interface; C has the function pointer. From the prototype `void fir(uint16_t* data, uint16_t dataLen);`, take out the name and put a star and a new name in parentheses: `void (*filter)(uint16_t* data, uint16_t dataLen);`.

*Voiceover (recorded, F17, 36.96 s; cues s1 7.44 · s2 15.52 · s3 21.36 · s4 29.60):*
> Sometimes you don't know which function to run until the program is running. Say a command picks one of two signal filters. {s1} A switch works. But the data keeps coming, and the switch runs on every sample, even though the choice rarely changes. {s2} An object-oriented language would use an interface. C has the function pointer. {s3} Start from the prototype of a function you'd put in it: F-I-R takes a data pointer and a length, and returns nothing. {s4} Take out the name, and put a star and a new name in parentheses. Now filter can point at any function with that shape.

*Animation, slide S5-2 · A choice made at run time*
- On "function" (1.44 s) two blue function boxes set right of centre, `fir` and `iir`; on "Say" (4.48 s) a rose command token arrives above them, *pick a filter*. **`noise`, the video's only one:** on "signal" (6.16 s) an input panel on the left draws the raw signal and takes a live grain (`noise`, amount 0 → ~0.35); on "filters." (6.56 s) a clean output panel sets on the right. The grain eases out by "data" (9.12 s), leaving the raw trace jagged in plain SVG.
- **The device: a junction that decides again for every sample.** s1 (7.44 s): on "switch" (7.60 s) the `switch` code card sets between the input and the two filters. On "data" (9.12 s) samples, gold dots, stream in from the raw panel; on "every" (11.68 s) each dot that passes lights `switch (algorithm)`, and a counter, *decisions*, ticks once per sample. On "rarely" (13.76 s) the `algorithm` value beside it stays fixed at `kFIRFilter` while the counter keeps climbing.
- s2 (15.52 s): on "object-oriented" (15.68 s) a faint grey box, *other languages: an interface*; on "pointer." (20.24 s) a teal one, *C: a function pointer*.
- s3 (21.36 s): on "prototype" (22.00 s) a teal card types `void fir(uint16_t* data, uint16_t dataLen);`; on "data" (26.32 s) `uint16_t* data` underlines, on "length," (27.36 s) `uint16_t dataLen`, on "nothing." (28.56 s) `void`.
- s4 (29.6 s): on "Take" (29.60 s) the name `fir` lifts out of the line; on "star" (31.04 s) `(*filter)` drops into the gap, `void (*filter)(uint16_t* data, uint16_t dataLen);`. On "shape." (36.40 s) the line's outline (a return type and two parameters) glows as one shape, *any function with this shape*.

**S5.3: A socket for a function**
- A function pointer is a socket for a function: plug `fir` in once (`filter = fir;`, or `filter = &fir;`, the same thing).
- Now the data flows straight through: `filter(data, dataLen);` runs `fir` with no decision on each sample; `(*filter)(data,dataLen);` is the same call.
- When a button changes the algorithm, plug in `iir` instead, once. Seen in command tables, completion callbacks, and mapping buttons to context-dependent actions. Heavy use can slow a processor that predicts branches, but so does a `switch`: rarely worth worrying about.

*Voiceover (recorded, F18, 40.40 s; cues s1 3.60 · s2 10.80 · s3 20.96 · s4 26.64 · s5 33.60):*
> Think of a function pointer as a socket for a function. {s1} Plug F-I-R into it, once. Ampersand F-I-R means the same thing. {s2} Now the data flows straight through: call filter, and F-I-R runs, with no decision on each sample. Calling through star filter is the same call. {s3} When a button changes the algorithm, plug in I-I-R instead. Once. {s4} You'll see this in command tables, in completion callbacks, and in mapping buttons to actions that depend on context. {s5} Heavy use can slow a processor that predicts branches, but so does a switch. It's rarely worth worrying about.

*Animation, slide S5-3 · A socket for a function*
- **The device: a socket and a plug, set once.** On "socket" (1.84 s) S5-2's glowing outline becomes a teal socket labelled `filter`; two blue plugs, `fir` and `iir`, lie beside it.
- s1 (3.6 s): on "Plug" (3.60 s) the `fir` plug lifts; on "once." (6.40 s) it clicks in and `filter = fir;` writes under it; on "Ampersand" (7.28 s) `// or filter = &fir;` beside it.
- s2 (10.8 s): S5-2's sample stream and its *decisions* counter return (callback). On "flows" (11.52 s) the samples run straight through the socket into `fir`; on "filter," (13.44 s) `filter(data, dataLen);` writes; on "decision" (16.16 s) the counter freezes, *no decision per sample*; on "star" (18.56 s) `// or (*filter)(data,dataLen);`.
- s3 (20.96 s): on "button" (21.36 s) a cockpit mode button with a lit bar is pressed; on "I-I-R" (23.68 s) the `fir` plug pulls out and `iir` clicks in; on "Once." (25.76 s) the counter ticks once and freezes again.
- s4 (26.64 s): three small sockets in a row: *command tables* on "tables," (27.84 s), *completion callbacks* on "callbacks," (29.28 s), *buttons ⇒ actions by context* on "buttons" (30.80 s).
- s5 (33.6 s): a grey footnote strip: on "predicts" (35.60 s) *heavy use can slow branch prediction*; on "switch." (37.68 s) *…but so does a switch*; on "rarely" (38.80 s) *rarely worth worrying about*.

**S5.4: The command table**
- In C a command is three things: a name, a function to call, a help string. C may be the scariest language for this, but its version is often smaller and faster.
  ```c
  typedef void(*functionPointerType)(void);
  struct commandStruct {
      char const *name;
      functionPointerType execute;
      char const *help;
  };
  const struct commandStruct commands[] ={
      {"ver", CmdVersion, "Display firmware version"},
      {"flashTest", CmdFlashTest, "Runs the flash unit test, prints number of errors upon completion"},
      {"blinkLed", CmdBlinkLed, "Sets the LED to blink at a desired rate (parameter: frequency (Hz))"},
      {"help", CmdHelp, "Prints out help messages"},
      {"",0,""} //End of table indicator. MUST BE LAST!!!
  };
  ```
- The empty row marks the end of the table, so it must be last.
- Every command function takes nothing and returns nothing; a command that needs a parameter (`blinkLed`'s frequency) asks the parser for it, on its own terms.

*Voiceover (recorded, F19, 46.96 s; cues s1 17.36 · s2 22.56 · s3 26.24 · s4 32.32 · s5 36.48):*
> In C, a command is three things: a name, a function to call, and a help string. C may be the scariest language for this, but its version is often smaller and faster. A typedef names the function-pointer type, and a struct holds the three fields. {s1} A constant array of them is the command list. ver shows the firmware version. {s2} flash-test runs the flash test and prints the error count. {s3} blink-L-E-D blinks the L-E-D at a rate you give it, and help prints the help messages. {s4} The empty row marks the end of the table, so it must be last. {s5} Every command function takes nothing and returns nothing. A command that needs a parameter, like blink-L-E-D's frequency, asks the parser for it, on its own terms.

*Animation, slide S5-4 · The command table*
- On "three" (1.84 s) three empty slots in a strip; a name chip fills the first on "name," (3.12 s), a teal socket holding a blue plug the second on "function" (3.92 s), a grey help line the third on "help" (5.28 s). On "typedef" (12.48 s) the code card types the `typedef`; on "struct" (15.36 s) the `struct`, whose three fields line up with the strip's three slots on "fields." (16.48 s).
- **The device: a quick-reference binder whose index tabs are the table's rows.** s1 (17.36 s): on "array" (17.92 s) a cockpit quick-reference binder opens to its index page, and the `commands[]` rows become tabs down its edge, each a name chip, a socket with its `Cmd…` plug, and a help line. On "ver" (20.24 s) the first tab: `ver`, `CmdVersion`, *Display firmware version*.
- s2 (22.56 s): on "flash-test" (22.56 s) the `flashTest` tab. s3 (26.24 s): on "blink-L-E-D" (26.24 s) the `blinkLed` tab; on "help" (30.16 s) the `help` tab.
- s4 (32.32 s): on "empty" (32.48 s) a blank tab, `{"",0,""}`, with a red stop flag; on "last." (35.52 s) its comment, `MUST BE LAST!!!`, and the tab locks to the binder's bottom edge.
- s5 (36.48 s): on "takes" (37.68 s) each plug's prongs read `(void)`; on "returns" (38.92 s) each plug's body reads `void`. On "frequency," (43.12 s) the `blinkLed` tab's help line highlights *(parameter: frequency (Hz))*; on "asks" (44.08 s) a dashed arrow reaches from `CmdBlinkLed` back to a small *parser* box, and on "terms." (46.24 s) returns with a number token.

**S5.5: Look it up, call it**
- Type `blinkLed 2`; the parser hands over the word `blinkLed`.
- Walk down the table comparing names: `ver`? No. `flashTest`? No. `blinkLed`: a match. Call through its function pointer.
- The command asks the parser for its parameter, 2, and the LED blinks twice a second. `help` is the same walk, printing each name and help string until the empty row.
- It seems almost too easy, and that's the point: the complexity can't go away, but it can be fenced into the table and the parser.

*Voiceover (recorded, F20, 38.40 s; cues s1 8.32 · s2 12.32 · s3 14.16 · s4 18.48 · s5 24.96):*
> Now invoke one. You type blink-L-E-D 2, and the parser hands over the word blink-L-E-D. {s1} Walk down the table, comparing names. ver? No. {s2} flash-test? No. {s3} blink-L-E-D: a match. Call through its function pointer. {s4} The blink command asks the parser for its parameter, 2, and the L-E-D blinks twice a second. {s5} help is the same walk, printing each name and help string until the empty row. It seems almost too easy, and that's the point. The complexity can't go away, but it can be fenced into the table and the parser.

*Animation, slide S5-5 · Look it up, call it*
- On "type" (2.16 s) the terminal (recurring 3) types `> blinkLed 2`; on "parser" (4.96 s) a parser box splits the line; on "word" (6.00 s) the word `blinkLed` lifts out as a token, and the `2` stays behind in the parser.
- **The device: the typed word compared letter by letter down the index.** s1 (8.32 s): the binder of S5-4 (callback). On "comparing" (9.44 s) the token lines up under the first tab's name; on "ver?" (10.80 s) letters compare left to right and `b` against `v` flashes red at once; on "No." (11.60 s) the token drops to the next tab.
- s2 (12.32 s): on "flash-test?" (12.32 s) `b` against `f`, red; on "No." (13.44 s) down again.
- s3 (14.16 s): on "blink-L-E-D:" (14.16 s) all eight letters light green one after another; on "match." (15.68 s) the tab glows; on "Call" (16.48 s) current runs through its socket into `CmdBlinkLed`.
- s4 (18.48 s): on "asks" (19.44 s) `CmdBlinkLed` reaches back to the parser; on "2," (21.68 s) the `2` comes over as `2 Hz` (*for example*); on "blinks" (23.12 s) the board's LED blinks, and a gold square wave beside it draws two periods to each one-second mark, the first second complete on "second." (23.92 s).
- s5 (24.96 s): on "walk," (26.00 s) a cursor walks every tab; on "printing" (26.76 s) each name and help string prints to the terminal; on "row." (29.12 s) the cursor stops at the red flag. On "fenced" (36.24 s) a dashed fence closes round the binder and the parser together; on "parser." (37.68 s) the rest of the screen dims.

---

## S6. The command pattern (~1.9 min) *[pp. 91–94]*

**S6.1: Four roles**
- Behind the handler is the command pattern: separate deciding to run a command from the work it does. Four roles.
- **Client:** builds the table that maps commands to code (here, an array set up at initialisation). **Invoker:** the parser code; decides when a command runs and runs it, without knowing what it does.
- **Command:** one item of the table, a uniform wrapper that gets parameters and runs the receiver (in C, a struct with a function pointer). **Receiver:** does the actual work.
- Use it whenever one part of a system makes requests of another and the parts in between shouldn't need to know what the requests say.

*Voiceover (recorded, F21, 40.96 s; cues s1 8.32 · s2 15.04 · s3 22.16 · s4 31.20 · s5 33.84):*
> Behind that handler is the command pattern: separate deciding to run a command from the work it does. It has four roles. {s1} The client builds the table that maps commands to code: here, an array set up at initialisation. {s2} The invoker is the parser code. It decides when a command runs, and runs it, without knowing what it does. {s3} The command is one item of the table, a uniform wrapper that gets parameters and runs the receiver. In C, a struct with a function pointer. {s4} And the receiver does the actual work. {s5} Use it whenever one part of a system makes requests of another, and the parts in between shouldn't need to know what the requests say.

*Animation, slide S6-1 · Four roles*
- On "pattern:" (1.92 s) the heading *the command pattern*; on "deciding" (3.44 s) a box on the left, *deciding to run*, on "work" (5.28 s) a box on the right, *the work*, and on "does." (5.68 s) a gap opens between them. On "four" (6.88 s) four empty frames set along the upper row, with a strip of cockpit beneath them.
- **The device: a gear lever and what is behind it, read as the four roles.** s1 (8.32 s): on "client" (8.60 s) frame 1, teal, *client*, `commands[]`; under it, a wiring sheet for the panel draws itself once, completed on "initialisation." (13.44 s), *drawn before the first flight*.
- s2 (15.04 s): on "invoker" (15.24 s) frame 2, blue, *invoker*, `the parser`; under it a checklist line, *GEAR ..... DOWN*, which is called on "decides" (17.52 s). On "without" (20.32 s) everything to the right of frame 2 greys out from its side.
- s3 (22.16 s): on "command" (22.48 s) frame 3, teal, *command*, `struct commandStruct`; under it the gear lever, one of a row of levers that all look and move alike, on "uniform" (24.64 s). On "struct" (29.12 s) the struct's `execute` field highlights.
- s4 (31.2 s): on "receiver" (31.68 s) frame 4, blue, *receiver*, `CmdFlashTest`; on "work." (32.96 s) the call goes through: the lever drops, a hydraulic jack under frame 4 extends, and the wheels come down.
- s5 (33.84 s): on "requests" (36.00 s) a grey request token runs from frame 2 toward frame 4; on "between" (37.92 s), crossing frame 3, its face shows only `Exec()`; on "say." (40.48 s) only at frame 4 does it open, `FlashTest()`.

**S6.2: The knowledge barrier**
- Another view: input reaches the invoker, which can run three commands, each with the same handle on its left edge, `Exec()`.
- Behind a dashed line each does something different: `Ver` prints `"v.1.2.3"`, `FlashTest` runs the flash test, `BlinkLED` reads a frequency, then blinks. That line is the knowledge barrier.
- The invoker sees only three identical `Exec` handles and can't tell them apart: that's the design. Making every command look alike keeps the system's details private and makes it easy to grow.

*Voiceover (recorded, F22, 38.48 s; cues s1 5.60 · s2 9.60 · s3 23.92 · s4 30.64):*
> Draw it another way. Input reaches the invoker, which can run three commands. {s1} Each has the same handle on its left edge: Exec. {s2} Behind a dashed line, each does something different. Ver prints a version string. Flash-Test runs the flash test. Blink-L-E-D reads a frequency, then blinks. That line is a knowledge barrier. {s3} The invoker sees only three identical Exec handles. It can't tell them apart, and that's the design. {s4} Making every command look alike keeps the system's details private, and makes it easy to grow. And you will need to grow it.

*Animation, slide S6-2 · The knowledge barrier*
- On "Input" (1.76 s) a rose arrow, *input*, drops onto a blue invoker box on the left; on "three" (4.24 s) three command cards fan out to its right, `Ver`, `FlashTest`, `BlinkLED`.
- s1 (5.6 s): on "handle" (6.56 s) an identical teal toggle grows on each card's left edge; on "Exec." (8.40 s) each reads `Exec()`.
- **The device: an overhead panel in cross-section, the invoker's sight lines stopping at its face.** s2 (9.6 s): on "dashed" (10.16 s) the three cards slide into one panel, drawn side-on: the toggles stick out on the invoker's side, a dashed vertical line is the panel's face, and behind it each switch's wiring runs a different way. On "Ver" (13.04 s) the first wire ends at `Print("v.1.2.3")`; on "Flash-Test" (15.28 s) the second at `FlashTest()`; on "Blink-L-E-D" (17.68 s) the third passes through *read parameter "frequency"* on "reads" (19.28 s) and ends at `BlinkLED(freq)` on "blinks." (20.64 s). On "knowledge" (22.64 s) the dashed face takes its label, *knowledge barrier*.
- s3 (23.92 s): on "sees" (24.56 s) three thin sight lines run from the invoker to the panel and stop dead at the dashed face; on "identical" (25.60 s) an inset of the invoker's view sets top centre, three identical `Exec()` toggles in a row; on "apart," (28.24 s) the inset's toggles shuffle and nothing tells them apart.
- s4 (30.64 s): on "private," (33.92 s) the wiring behind the face dims; on "grow." (35.92 s) a fourth, empty switch position appears in the panel, dashed; on "grow" (37.76 s) its toggle outline pulses once.

**S6.3: Pause: a new command**
- A new command, `reset`: here's the table and the invoker. Which code has to change? (Pause beat.)
- One new row placed before the empty end row, `{"reset", CmdReset, "…"}`, and one new function, `CmdReset`, to do the work.
- The invoker doesn't change at all. Run `help` and `reset` shows up by itself, because `help` just walks the table. Nothing in front of the barrier moves.

*Voiceover (recorded, F23, 32.04 s; cues s1 12.36 · s2 12.36 · s3 19.76; gap 8.36–12.36 s):*
> Your turn. You need a new command: reset. Here's the table, and the invoker. Which code has to change? {s1} `<gap 4>` {s2} One new row, placed before the empty end row, and one new function, Command-Reset, to do the work. {s3} The invoker doesn't change at all. Run help, and reset shows up by itself, because help just walks the table. One row and one function. Nothing in front of the barrier moves.

*Animation, slide S6-3 · Pause: a new command*
- On "reset." (2.88 s) a name chip, `reset`, sets top centre. On "table," (4.40 s) the binder of S5-4 on the left (callback); on "invoker." (5.48 s) the invoker and panel of S6-2 on the right, the barrier dashed (callback). On "change?" (7.60 s) the question sets low centre: *You need a new command, `reset`. Which code has to change?*
- The pause (8.36–12.36 s): the countdown ring runs in the top-right corner; nothing else moves.
- **The device: one tab slotted in above the end tab, and the invoker laid over its own ghost.** s2 (12.36 s): on "row," (12.92 s) the blank end tab slides down one place; on "before" (14.04 s) a new tab slides into the gap, `{"reset", CmdReset, "…"}`; on "function," (16.44 s) a new blue receiver box, `CmdReset`, appears behind the barrier, wired to the fourth switch position.
- s3 (19.76 s): on "invoker" (19.92 s) a ghost copy of the invoker box, taken before the change, slides over it; on "change" (20.88 s) the two outlines coincide exactly, green ✓ *unchanged*. On "help," (22.36 s) `> help` in the terminal; on "reset" (23.16 s) a fifth line prints, `reset …`; on "walks" (26.24 s) S5-5's walking cursor runs the tabs again to the end (callback). On "Nothing" (29.88 s) the new tab and the new receiver glow once, and nothing on the invoker's side of the barrier moves.

---

## S7. Degrade or stop (~1.9 min) *[pp. 94–95]*

**S7.1: Code outlives you, then fails**
- Code lives long: written at a small start-up, it can turn up a decade later inside a very large company. If it works well enough it stays, and sooner or later it fails, from your own bug or from the world around it.
- Two ways to respond. Graceful degradation: a long-running sensor system loses one sensor and keeps reporting the rest. Or fail loudly, right away: a medical device that finds an error stops and raises the alarm.
- Either way, fail safely. Choose per product, often per subsystem, and decide during design.

*Voiceover (recorded, F24, 42.00 s; cues s1 8.32 · s2 16.64 · s3 27.28 · s4 34.56):*
> Code lives a long time: something written at a small start-up can turn up a decade later inside a very large company. {s1} If it works well enough, it stays, and sooner or later it fails, from your own bug or from the world around it. {s2} There are two ways to respond. Graceful degradation: do the best you can. A long-running sensor system loses one sensor, and keeps reporting the rest. {s3} Or fail loudly, right away: a medical device that finds an error stops, and raises the alarm. {s4} Either way, fail safely. Choose per product, often per subsystem, and decide during design.

*Animation, slide S7-1 · Code outlives you, then fails*
- **The device: one module carried from a small panel into a huge one, then shaken by turbulence.** On "written" (2.72 s) a small blue code module sits in the instrument panel of a two-seat light aircraft (a flat outline), *written at a small start-up*; on "decade" (5.04 s) ten gold year marks tick along a line beneath; on "large" (6.88 s) the camera pulls back and the same module sits in one slot of a widebody's vast panel, a speck among hundreds, *a very large company*.
- s1 (8.32 s): on "stays," (9.84 s) more year marks tick; on "fails," (12.64 s) the module's edge turns red; on "bug" (14.16 s) a small bug icon appears inside it. **`turbulentDisplace`, the video's only one:** on "world" (15.28 s) the whole panel layer is buffeted (turbulent displacement, amount rising and falling back to 0) for about 1.4 s, still again before "respond." (17.68 s), with the caption *or from the world around it*.
- s2 (16.64 s): on "Graceful" (18.96 s) a sensor station on a pole sets lower left, three sensors streaming readings into a small chart; on "loses" (24.00 s) one sensor goes red ✗ and its stream stops; on "keeps" (25.52 s) the other two streams carry on, with a grey *degraded* tag on the chart.
- s3 (27.28 s): on "loudly," (28.40 s) a medical device (a flat icon with a trace) sets lower right, apart from the station; on "finds" (31.36 s) a red ✗ lands on its trace; on "stops," (32.24 s) the trace halts; on "alarm." (33.60 s) a red alarm light flashes on it.
- s4 (34.56 s): on "safely." (36.00 s) a green band runs under both, *either way, fail safely*. On "product," (37.76 s) a tag, *per product*; on "subsystem," (39.12 s) the station's three sensors take small tags, *degrade · degrade · stop* (*for example*); on "design." (41.20 s) the tags pin onto a design sheet.

**S7.2: Handle, return, check**
- Pick one way of handling errors and use it everywhere.
- A function handles what it can: an out-of-range variable is fixed and the error logged. It can also return an error to its caller, which checks it and either handles it or passes it up.
- Rule: not important enough to check ⇒ not important enough to return. A code only for testing is fine if a comment says so (say, one that only feeds `assert`).

*Voiceover (recorded, F25, 30.88 s; cues s1 4.32 · s2 10.88 · s3 13.76 · s4 17.76 · s5 24.40):*
> Pick one way of handling errors, and use it everywhere. {s1} A function handles what it can: if a variable is out of range, it fixes it, and logs the error. {s2} It can also return an error to its caller. {s3} The caller checks it, and either handles it or passes it up. {s4} A simple rule: if an error isn't important enough to check, it isn't important enough to return. {s5} A code that's only for testing is fine, if a comment says so: say, one that only feeds assert.

*Animation, slide S7-2 · Handle, return, check*
- On "way" (0.56 s) a stack of three blue function boxes, the caller on top, each with the same small error port on its upper edge; on "everywhere." (2.80 s) the three ports light together, *one way, everywhere*.
- **The device: a value pushed back to its rail's end stop, then the error handed up the stack.** s1 (4.32 s): on "function" (4.48 s) the bottom box shows a lilac value on a short rail with an end stop at each end; on "variable" (6.88 s) the value slides past the right stop; on "fixes" (8.76 s) it is pushed back against the stop; on "logs" (9.68 s) a log line writes under the box.
- s2 (10.88 s): on "return" (11.52 s) a red error token pops out of the bottom box's port; on "caller." (12.92 s) it rises into the middle box.
- s3 (13.76 s): on "checks" (14.24 s) the middle box's port catches it; on "handles" (15.44 s) a ghost of the token dissolves there, one path; on "passes" (16.48 s) the token itself rises again to the top box, the other, on "up." (16.88 s).
- s4 (17.76 s): on "rule:" (18.24 s) a rule card, *not worth checking ⇒ not worth returning*, its two halves lighting on "check," (20.88 s) and "return." (23.16 s).
- s5 (24.4 s): on "testing" (25.44 s) one error code in a short list dims to grey; on "comment" (27.12 s) a grey comment tag pins to it, `// test only: for assert()` (*for example*); on "assert." (30.00 s) the tag lights.

**S7.3: Ways to assert**
- `assert` may not exist on your system, but it's easy to write. When the check fails it can print to the debugger console, write a log line, stop at a breakpoint, or toggle an I/O line and light an LED.
- Printing takes time and changes your timing; an LED costs almost nothing. Keep error output you can separate out.
- The breakpoint can be compiled into the code, a macro around one assembly instruction, spelled differently on different processors:
  ```c
  #define BKPT() __asm__("BKPT")
  // or, on other processors:
  #define BKPT() __asm__("bkpt #0")
  #define BKPT() __asm__("break")
  ```
- With a debugger attached the processor stops right there, and it uses up none of the few hardware breakpoints.

*Voiceover (recorded, F26, 40.00 s; cues s1 8.08 · s2 17.36 · s3 25.60 · s4 33.52):*
> assert may not exist on your system, but it's easy to write. When the check fails, it can do any of four things. {s1} Print to the debugger console. Write a log line. Stop at a breakpoint. Or toggle an I-O line, and light an L-E-D. {s2} Printing takes time and changes your timing; an L-E-D costs almost nothing. Keep error output you can separate out. {s3} The breakpoint can be compiled into the code: a macro around one assembly instruction, spelled differently on different processors. {s4} With a debugger attached, the processor stops right there, and it doesn't use up one of the few hardware breakpoints.

*Animation, slide S7-3 · Ways to assert*
- On "assert" (0.00 s) one code line sets on the left, `assert(x);`; on "fails," (5.12 s) `x` turns red; on "four" (6.72 s) four copper leads fan out from the line to four empty outlets.
- s1 (8.08 s): on "debugger" (8.72 s) outlet 1, a debugger console prints a message; on "log" (10.48 s) outlet 2, a log line; on "Stop" (11.60 s) outlet 3, a stop sign, `BKPT`; on "toggle" (13.76 s) outlet 4, a copper pin goes high, and on "light" (15.28 s) a master caution lamp on it lights red: the LED.
- **The device: the running code's tick row, stretched by each outlet.** s2 (17.36 s): above the outlets, a row of evenly spaced gold ticks, the code running. On "takes" (17.68 s) the log outlet fires and the tick row pulls apart at that point, a wide gap, *printing takes time*; on "timing;" (19.44 s) every tick after the gap is shifted right. On "costs" (21.04 s) the LED outlet fires and the row barely nudges, a hairline, *almost free*. On "separate" (24.08 s) the LED's lead unclips cleanly from the other three, *separable*.
- s3 (25.6 s): on "compiled" (27.04 s) the code card (recurring 2) takes the `BKPT()` macro with its two alternatives faded beneath, captioned *on other processors*; on "spelled" (30.88 s) the three spellings brighten in turn. No processor is named.
- s4 (33.52 s): on "attached," (34.56 s) a debugger probe clips to the board; on "stops" (35.92 s) a program-counter arrow running down the code halts at the `BKPT()` line. On "hardware" (38.96 s) a row of four hardware-breakpoint slots (*for example*) beside the board stays empty, none used, on "breakpoints." (39.28 s).

---

## S8. Error codes, one flow (~1.7 min) *[pp. 95–96]*

**S8.1: One set of error codes**
- One set of error codes across the whole codebase: one header, one enumeration (the source's list in words, rendered as code; only `NO_ERROR` and `PARAMETER_BAD` are the source's names):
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
- Keep it small and generic: not a code saying the UART failed to start because its second parameter was too high.
- A bad parameter from the UART module already says where to start. The code says a bug exists; debugging finds the rest.

*Voiceover (recorded, F27, 41.36 s; cues s1 5.92 · s2 10.00 · s3 15.28 · s4 25.68 · s5 33.04):*
> Use one set of error codes across the whole codebase: one header, one enumeration. {s1} No error, which is always zero. Unknown error. {s2} A bad parameter. A bad index: a pointer out of range, or null. {s3} Something not yet initialised, a variable or a subsystem. And catastrophic failure, which might reset the processor, or in development, hit a breakpoint. {s4} Keep it small and generic: not a code saying the you-art failed to start because its second parameter was too high. {s5} A bad parameter from the you-art module already tells you where to start. The code says a bug exists; debugging finds the rest.

*Animation, slide S8-1 · One set of error codes*
- On "codebase:" (2.48 s) small blue module boxes spread across the lower half; on "header," (3.76 s) one teal header card, `errorCodes.h`, sets above them, and on "enumeration." (4.64 s) a thin line runs from it to every module.
- **The device: the fault panel, one cap per code, each cap only a word long.** Beside the header the fault panel (recurring 4) shows six blank caps. s1 (5.92 s): on "No" (5.92 s) `NO_ERROR = 0,` types in the header and its cap stays dark, reading `0` on "zero." (7.68 s); on "Unknown" (8.64 s) `ERROR_UNKNOWN,` and its cap.
- s2 (10 s): on "bad" (10.08 s) `PARAMETER_BAD,` and its cap; on "index:" (11.92 s) `INDEX_BAD,`, with its comment on "pointer" (12.88 s).
- s3 (15.28 s): on "initialised," (16.08 s) `UNINITIALIZED,` with its comment; on "catastrophic" (19.68 s) `CATASTROPHIC` and its cap, set apart, red and larger, like a master warning; on "reset" (21.68 s) its comment.
- s4 (25.68 s): on "saying" (28.32 s) a red label, `UART_FAILED_TO_INIT_SECOND_PARAM_TOO_HIGH`, slides toward a cap; on "second" (31.12 s) it overhangs both edges and can't fit; on "high." (32.24 s) it is struck through and drops away.
- s5 (33.04 s): on "parameter" (33.44 s) the `PARAMETER_BAD` cap lights caution amber; on "module" (34.80 s) a short lead runs from it to one blue module, *UART*, *where to start*. On "exists;" (38.80 s) a label under the cap, *a bug exists*; on "debugging" (39.72 s) a magnifier moves onto the UART box, *debugging finds the rest*.

**S8.2: Let the error flow through**
- Errors help no one unless handled, and handling each separately is tedious. Instead of nesting `if` and `else`, let the error flow through the function.
- Call the first function and keep its error; run each next call only if the error is still `NO_ERROR`; at the end, check once and return the error.
  ```c
  error = FunctionSay();
  if (error == NO_ERROR) {
      error = FunctionHello();
  }
  if (error == NO_ERROR) {
      error = FunctionWorld();
  }
  if (error != NO_ERROR) {
      /* handle error state */
  }
  return error;
  ```
- The good path reads straight down, with the error carried along, almost invisible.

*Voiceover (recorded, F28, 28.16 s; cues s1 11.68 · s2 14.48 · s3 18.32 · s4 19.60):*
> Errors help no one unless they're handled, and handling each one separately gets tedious. So instead of nesting if and else, let the error flow through the function. {s1} Call the first function, and keep its error. {s2} Run the next call only if the error is still no error. {s3} And the next. {s4} At the end, check once, and return the error. The good path reads straight down, with the error carried along, almost invisible.

*Animation, slide S8-2 · Let the error flow through*
- On "handled," (2.08 s) a red error token drifts off a call with nothing to catch it and fades; on "separately" (4.08 s) a small handler box clamps onto each of three calls; on "tedious." (5.04 s) they crowd the screen.
- **The device: the nest's lean sheared upright. `skew`, the video's only one.** On "nesting" (7.12 s) a nested block sets (*sketch: the nested way*), its lines stepping right so the whole block leans:
  ```c
  if (FunctionSay() == NO_ERROR) {
      if (FunctionHello() == NO_ERROR) {
          if (FunctionWorld() == NO_ERROR) {
              …
          } else { /* handle */ }
      } else { /* handle */ }
  } else { /* handle */ }
  ```
  On "let" (9.20 s) the block passes through `skew` (x easing from 0 to about −25°, origin at its top-left), shearing its stepped left edge back toward upright; on "function." (10.64 s) it cross-fades into the flat flow on the code card (recurring 2), and the effect ends.
- s1 (11.68 s): a green token labelled `error` sits in the card's left gutter. On "first" (12.08 s) `FunctionSay()` lights; on "keep" (13.20 s) the token takes `NO_ERROR`.
- s2 (14.48 s): on "Run" (14.48 s) the token steps down to the first `if`; on "only" (15.60 s) the `if` reads it, and on "still" (16.80 s) `FunctionHello()` lights while the token stays green. s3 (18.32 s): on "next." (18.64 s) the second `if` and `FunctionWorld()` light, still green.
- s4 (19.6 s): on "check" (20.48 s) the `if (error != NO_ERROR)` block stays dark; on "return" (21.60 s) `return error;` hands out `NO_ERROR`. On "straight" (24.08 s) a green line traces straight down the gutter; on "invisible." (27.52 s) the token fades to a faint outline.

**S8.3: Pause: FunctionHello fails**
- `FunctionHello` fails with `PARAMETER_BAD`. Does `FunctionWorld` run? What does the function return? (Pause beat.)
- `FunctionWorld` never runs: the error isn't `NO_ERROR` any more, so its `if` is false.
- The last check is true, so the error is handled, and the function returns `PARAMETER_BAD`. The first failure skips everything after it; one check at the end, not one per call.

*Voiceover (recorded, F29, 32.76 s; cues s1 12.12 · s2 12.12 · s3 19.00; gap 8.12–12.12 s):*
> Now say Function-Hello fails, with parameter bad. Does Function-World run? And what does the function return? {s1} `<gap 4>` {s2} Function-World never runs: the error isn't no error any more, so its if is false. {s3} The last check is true, so the error is handled, and the function returns parameter bad. The first failure skips everything after it, and its code is the one that comes out. One check at the end, not one per call.

*Animation, slide S8-3 · Pause: FunctionHello fails*
- On "Now" (0.00 s) the token of S8-2 resets to the top of the flow card (callback) and `FunctionSay()` lights green. On "Function-Hello" (1.04 s) `FunctionHello()` lights; on "bad." (3.44 s) its return pops out as a red chip, `PARAMETER_BAD`, and the token turns red. On "return?" (7.36 s) the question sets low left: *`FunctionHello` fails with `PARAMETER_BAD`. Does `FunctionWorld` run? What does the function return?*
- The pause (8.12–12.12 s): the countdown ring runs in the top-right corner; nothing else moves.
- **The device: gates in the gutter that shut for a red token.** s2 (12.12 s): each `if` line's gutter mark becomes a small gate. On "never" (13.08 s) the red token reaches the second `if` and its gate swings shut; on "isn't" (14.84 s) `error == NO_ERROR` reads *false*; on "false." (18.36 s) the token slides round the outside of the gate along a dashed bypass, and `FunctionWorld()` stays grey with ✗ *not called*.
- s3 (19.00 s): on "true," (19.80 s) the last gate opens for red; on "handled," (21.24 s) the `/* handle error state */` block lights; on "returns" (22.92 s) `return error;` hands out the red `PARAMETER_BAD`. On "skips" (25.88 s) the bypass and the grey call pulse once. On "One" (29.96 s) a single check mark sets at the last gate, and on "call." (32.04 s) small struck-through checks beside each call, *not one per call*.

---

## S9. Errors that hide (~1.9 min) *[p. 96]*

**S9.1: An error library**
- An error library: set, get, print, clear. Wrap each call in `ErrorSet`, with the address of one global error code (source forms: `ErrorSet(&globalErrorCode, error);`, `ErrorSet(&globalErrorCode, FunctionFoo());`).
- The first call succeeds; the second fails and its error lands; the third succeeds, but a success never overwrites an earlier failure. Run several calls and check once.
- Keep the mechanism in the product and shrink what it prints: a serial log in development, maybe one toggling pin once it ships.
- Standard C works the same way: `fopen` returns `NULL` and puts a code in `errno`; `perror` or `strerror` turns it into text. If you don't clear `errno`, you may read an old error.

*Voiceover (recorded, F30, 43.44 s; cues s1 5.52 · s2 12.00 · s3 14.96 · s4 22.24 · s5 30.56):*
> An error library makes this easier: set, get, print, and clear. {s1} Wrap each call in Error-Set, with the address of one global error code. The first call succeeds. {s2} The second fails, and its error lands. {s3} The third succeeds, but a success never overwrites an earlier failure. So run several calls, and check once. {s4} Keep the mechanism in the product, and just shrink what it prints: a serial log in development, maybe one toggling pin once it ships. {s5} Standard C works the same way: F-open returns null and puts a code in err-no, and P-error or stir-error turns it into text. If you don't clear err-no, you may read an old error.

*Animation, slide S9-1 · An error library*
- On "library" (0.56 s) a teal library box with four keys: `ErrorSet` on "set," (2.56 s), `ErrorGet` on "get," (3.36 s), `ErrorPrint` on "print," (3.92 s), `ErrorClear` on "clear." (4.56 s).
- **The device: a latching caution light that only Clear puts out.** s1 (5.52 s): on "Error-Set," (6.72 s) the code card shows three lines, `ErrorSet(&globalErrorCode, FunctionA());`, then `FunctionB`, then `FunctionC` (*for example*). On "global" (8.72 s) a lilac slot, `globalErrorCode`, with a cap from the fault panel (recurring 4) above it, dark. On "succeeds." (11.04 s) line 1's green `NO_ERROR` drops into the slot; the cap stays dark.
- s2 (12 s): on "fails," (12.72 s) line 2 runs; on "lands." (14.00 s) a red `PARAMETER_BAD` drops in and the cap latches on, caution amber.
- s3 (14.96 s): on "succeeds," (15.40 s) line 3's green `NO_ERROR` falls toward the slot and on "never" (17.04 s) bounces off the latched cap. On "check" (21.04 s) one read of the slot returns `PARAMETER_BAD`; on "once." (21.36 s) the `ErrorClear` key glows once: only it would put the cap out.
- s4 (22.24 s): on "shrink" (24.56 s) `ErrorPrint`'s output shows: on "serial" (26.36 s) a serial log scrolling to the terminal (recurring 3), tagged *development*; on "toggling" (28.48 s) it shrinks to one copper pin toggling, tagged *shipped* on "ships." (29.72 s).
- s5 (30.56 s): a grey strip across the bottom: `fopen(…)` on "F-open" (32.88 s), `→ NULL` on "null" (34.00 s); on "err-no," (35.44 s) a small slot, `errno`, takes a code; `perror` on "P-error" (36.56 s) and `strerror` on "stir-error" (37.60 s) turn it into a line of text on "text." (39.12 s). On "clear" (40.56 s) the `errno` slot is left uncleared and its code greys but stays; on "old" (42.48 s) a later read picks up that grey code, *an old error*.

**S9.2: The bug that hides**
- Some bugs hide: two events overlap, and that's the bug. Add a `printf` to find it: it takes time, the second event moves, the overlap is gone. Take it out: the bug is back. The tool changed the timing.
- Record, don't print: keep 4–16 bytes of RAM, and at interesting points (an `assert`, an `ErrorSet`) write a one-byte code. That barely moves the timing.
- Make it circular to keep the last few events: after eleven, eight slots hold events 4 to 11, and the next lands on 4. Read it out after the time-critical code.

*Voiceover (recorded, F31, 41.04 s; cues s1 5.76 · s2 12.72 · s3 18.24 · s4 30.08):*
> Some bugs hide from you. Here, two events overlap, and that's the bug. {s1} Add a print-f to find it. The print-f takes time, the second event moves, and the overlap is gone. {s2} Take it out, and the bug is back. Your tool changed the timing, and the bug moved. {s3} So record, don't print. Keep four to sixteen bytes of ram, and at interesting points, like an assert or an Error-Set, write a one-byte code. That barely moves the timing. {s4} Make it circular to keep the last few events. After eleven, these eight slots hold four through eleven, and the next lands on four. Read it out after the time-critical code.

*Animation, slide S9-2 · The bug that hides*
- On "hide" (0.72 s) a scope panel sets, gold traces on a faint grid, two lines, *event A* and *event B*; on "events" (2.88 s) each shows a pulse; on "overlap," (3.36 s) the pulses overlap and the overlap shades red; on "bug." (5.04 s) a red ✗ over it.
- s1 (5.76 s): on "print-f" (6.08 s) a `printf(…);` line drops into a code strip above the scope, just before event B's line; on "takes" (8.64 s) a gold delay block appears on B's trace ahead of its pulse; on "moves," (10.32 s) B's pulse slides right; on "gone." (11.92 s) the red overlap and the ✗ vanish.
- s2 (12.72 s): on "out," (13.04 s) the `printf` lifts out; on "back." (14.16 s) B slides back and the red overlap returns. On "moved." (17.36 s) a dashed arrow joins B's two positions, *your tool moved it*.
- **The device: the flight recorder's endless loop.** s3 (18.24 s): on "record," (18.64 s) the scope shrinks to the side and a flight data recorder box (a flat slate outline) sets centre with a ring of eight lilac byte slots on its face (*for example: 8 bytes*); on "four" (20.88 s) a label, *4–16 bytes of RAM*. On "assert" (24.56 s) and "Error-Set," (25.36 s) two rose event markers light on the code strip; on "write" (26.32 s) each marker drops a one-byte code into the next slot, and the codes run 1, 2, 3 … 8 round the ring. On "barely" (28.44 s) the small scope's B trace stays where it is.
- s4 (30.08 s): on "circular" (30.48 s) the write head keeps going round: 9 lands on the slot that held 1, 10 on 2, and on "eleven," (33.28 s) 11 on 3. On "hold" (35.04 s) the ring reads 4 to 11 clockwise from the head; on "lands" (37.20 s) the head points at the slot holding 4, where event 12 would go. On "Read" (38.56 s) the ring's contents spill out in order to a line on the terminal; on "time-critical" (39.68 s) a tag, *after the critical part*.

**S9.3: Test points**
- If you have any say in the board design, ask for test points: a few spare processor pins brought out to a header you can reach.
- Clip a scope probe on; set the pin high when the code enters a routine and low when it leaves. The pulse width is the time spent inside, measured without the delay a print would add.
- Test points help debug timing, show status during testing, and profile where the cycles go. The best hardware engineers ask how many you need.

*Voiceover (recorded, F32, 29.04 s; cues s1 4.16 · s2 8.08 · s3 14.40 · s4 19.64):*
> If you have any say in the board design, ask for test points. {s1} A few spare processor pins, brought out to a header you can reach. {s2} Clip a scope probe on. Set the pin high when the code enters a routine, and low when it leaves. {s3} The pulse width is the time spent inside, measured without the delay a print would add. {s4} Test points help debug timing, show status during testing, and profile where the cycles go. The best hardware engineers ask how many you need.

*Animation, slide S9-3 · Test points*
- On "board" (1.36 s) the board (recurring 1) sets on the left, drawn as a PCB around the microcontroller; on "points." (3.28 s) a dashed strip at its edge, *test points*.
- s1 (4.16 s): on "spare" (4.48 s) three unused microcontroller pins highlight; on "brought" (6.08 s) three copper traces route from them to a three-pin header on the board's edge; on "reach." (7.28 s) the header's pins stand up.
- s2 (8.08 s): on "probe" (8.80 s) a scope probe clips to pin 1 and a scope panel opens on the right. On "enters" (11.44 s) a cursor enters a routine's block in a code strip and the trace rises; on "leaves." (13.60 s) the cursor leaves the block and the trace falls.
- **The device: scope cursors snapped to the pulse's two edges.** s3 (14.4 s): on "pulse" (14.68 s) two vertical cursors slide in from the panel's sides; on "width" (14.88 s) they snap onto the rising and falling edges; on "spent" (15.84 s) a readout sets between them, *Δt = time inside*, `1.8 ms` (*for example*). On "without" (17.60 s) a ghost of the same pulse with a print's delay block in front of it appears, wider, and fades, *no print delay*.
- s4 (19.64 s): three uses build under the scope, each a different small trace on pins 1–3: *debug timing* on "debug" (20.48 s), *show status* on "status" (21.92 s), *profile cycles* on "profile" (23.68 s). On "many" (28.00 s) the header grows a fourth, dashed pin with a *?*.

---

## S10. Outro (~1.1 min) *[p. 97]*

**S10.1: Recap, and a question**
- Three kinds of tests: a quick power-on self-test that changes nothing; unit tests before release, left in behind a hidden door; bring-up tests you can throw away.
- For memory: read the original, write a formula, verify, write the original back, verify again. Run tests on command from a table of names, function pointers and help strings; the invoker never knows what a command does.
- Errors: degrade or stop per subsystem, a few generic codes, one check at the end of a flow, timing clues recorded in RAM or on a test point, not printed.
- A question worth being ready for: a project that went well, then one that didn't; what happened, and how did you work through it? It's about saying why it failed (requirements, risk, communication), not just who to blame. Build the tests in once, then ask for them.

*Voiceover (recorded, F33, 65.76 s; cues s1 2.48 · s2 14.32 · s3 21.76 · s4 29.84 · s5 41.76 · s6 62.96):*
> So, tests on command. {s1} Three kinds of tests: a quick power-on self-test that changes nothing, unit tests before release, left in behind a hidden door, and bring-up tests you can throw away. {s2} For memory: read the original, write a formula, verify, write the original back, verify again. {s3} Run them on command, from a table of names, function pointers and help strings; the invoker never knows what a command does. {s4} And for errors: degrade or stop per subsystem, a few generic codes, one check at the end of a flow, and timing clues recorded in ram or on a test point, not printed. {s5} A question worth being ready for. Tell me about a project that went well, then one that didn't. What happened, and how did you work through it? It's really about whether you can say why it failed: requirements, risk, communication, not just who to blame. Every project has something that went wrong, and noticing it is part of the job. {s6} Build the tests in once, then ask for them.

*Animation, slide S10-1 · Recap, and a question*
- On "tests" (0.40 s) the board and the terminal (recurring 1 and 3) set small along the top.
- **The device: four recap lines, each lit by a callback to its own pictures.** s1 (2.48 s): on "kinds" (2.72 s) line 1, with a green chip, *three kinds of tests*; on "quick" (4.32 s) a thumbnail of the lamp test (callback S2-1) flashes once; on "hidden" (10.32 s) the guarded switch (callback S2-2) lifts its guard; on "throw" (12.96 s) the temporary placard peels away.
- s2 (14.32 s): on "memory:" (14.48 s) line 2, lilac chip; beside it the checklist card (callback S4-8) answers its five lines as they are said, on "read" (15.44 s), "write" (16.68 s), "verify," (17.76 s), "write" (18.84 s) and "verify" (20.48 s).
- s3 (21.76 s): on "command," (22.24 s) line 3, teal chip; on "table" (23.36 s) the binder's tabs (callback S5-4); on "invoker" (26.80 s) the sight lines stopping at the panel face (callback S6-2).
- s4 (29.84 s): on "errors:" (30.16 s) line 4, red chip. Small callbacks light along it as named: the sensor station and the medical device on "degrade" (31.12 s) (S7-1), the fault panel's caps on "generic" (33.84 s) (S8-1), the last gate of the flow on "check" (35.36 s) (S8-3), the recorder ring on "recorded" (38.00 s) (S9-2) and the header pins on "test" (39.52 s) (S9-3).
- s5 (41.76 s): on "question" (42.32 s) the recap dims and a plain card sets centre, with no countdown ring: its first sentence, *Tell me about a project that went well,* on "Tell" (44.32 s), and *then one that didn't: what happened, and how did you work through it?* on "didn't." (47.04 s). Three tags set under it, *requirements* on "requirements," (54.00 s), *risk* on "risk," (54.56 s), *communication* on "communication," (55.44 s); on "blame." (56.80 s) a fourth, *not just who to blame*, in grey.
- s6 (62.96 s): on "Build" (62.96 s) the card clears and the terminal comes forward, large, with its `>` prompt; on "once," (64.16 s) a line prints, *build the tests in once*; on "ask" (65.04 s) the cursor blinks after a fresh prompt, waiting. Nothing moves after.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 6) and the source pages (PDF pp. 82–97). These are the ones that bear on what is shown or said:
1. **`startAddress` in the prototype.** The source's prototype is `int FlashTest(uint32_t address, uint8_t *memory, uint16_t memLength);` but its body uses `startAddress`. The screen shows `startAddress` in both (S4-3).
2. **"truncation on block read".** Test 1 reads a block (`FlashRead(startAddress, memory, memLength)`), but its log message says "truncation on byte read". The screen shows "block read" (S4-4).
3. **`uint8_t value;`.** Test 2 passes `&value` to `FlashWrite(…, uint8_t *data, …)`, so `value` must be a `uint8_t`; the source doesn't show its declaration. One faint line above the loop shows it (S4-5). `value = i + addValue;` then keeps only the low byte.
4. **The expected read-back value.** The source says the value read back should be "address + addValue". The loop writes `i + addValue`, where `i` is the offset into the sector, kept to one byte; the two agree only in the low byte, and only if `startAddress` is sector-aligned. Voice and screen: *(i + 0x55), low byte* (F13, S4-6).
5. **The pattern values, by hand:** offset 0 → 0x55; offset 1 → 0x56; offset 0xAA (170) → 0x55 + 0xAA = 0xFF (255); offset 0xAB (171) → 85 + 171 = 256 = 0x100 → low byte **0x00**; offset 0xAC → 0x01. The pattern repeats every 256 bytes, 16 times across a 4,096-byte sector. Pause beat 1's answer is 0x00.
6. **Block reads.** The source says that after test 3 "block reads work from test 1". Test 1 checks only that a block read returned the full length; its data is never compared with anything known (test 3 writes back whatever test 1 read). Voice and screen: test 1 shows only that a block read returns every byte asked for, plus the caption *to check block-read data too, block-read the pattern after test 2* (F11, F14, S4-4, S4-7).
7. **Sizes:** 4 KB = 4 × 1,024 = 4,096 bytes; 8 Mbit = 8,388,608 bits = 1,048,576 bytes = 1 MB; 1,048,576 / 4,096 = 256 sectors. A sector-sized buffer (4,096) fits the `uint16_t` length (max 65,535). "Often 100,000" erase/write cycles stays in the source's words, with the datasheet as the authority (S4-2).
8. **The schematic,** read from the rendered page (PDF p. 84): an 8-pin chip labelled *1M×8 Flash* (8 Mbit). Pins 1 `CS#`, 2 `SO`, 3 `WP#`, 4 `VSS`, 5 `SI`, 6 `SCLK`, 7 `RST#`, 8 `VCC`. `FlashCS#` from processor pin 31 to `CS#` (with a pull-up to 3V3), `uSCLK` from pin 22 to `SCLK`, `uMOSI` from pin 28 to `SI`, `uMISO` from pin 27 to `SO`; `RST#` pulled up through R54; `VSS` to ground. MOSI into SI and SO back to MISO are consistent. Part numbers are not shown; the processor pin numbers may appear small on the schematic (S3-1).
9. **The `switch` in the function-pointer sidebar** does `return fir(data, dataLen);` with `fir` declared `void fir(uint16_t* data, uint16_t dataLen);`. A `return` with an expression can't return a `void` call's value; the screen shows `fir(data, dataLen); break;` and `iir(data, dataLen); break;` (S5-2). `void (*filter)(uint16_t* data, uint16_t dataLen);`, `filter = fir; // or filter = &fir;` and `filter(data, dataLen); // or (*filter)(data,dataLen);` read correctly (S5-3).
10. **The command table** is the source's (PDF p. 89): `typedef void(*functionPointerType)(void);`, the three-field `struct commandStruct`, four rows and `{"",0,""} //End of table indicator. MUST BE LAST!!!`. Each `Cmd…` takes no arguments, matching the `(void)` typedef; `blinkLed`'s frequency comes from the parser (S5-4).
11. **The command pattern,** mapped by reading: client = `commands[]`; invoker = the table walk in the parser; command = one `commandStruct` with its `execute` pointer; receiver = the `Cmd…` function. The knowledge-barrier figure's receivers are `Print("v.1.2.3")`, `FlashTest()` and `BlinkLED(freq)` after reading "frequency" (S6-1, S6-2). Pause beat 2's answer holds by reading the table and the source's description of `help`.
12. **`BKPT()`.** The source prints the three macros with curly quotes, which a C compiler rejects; the screen uses straight quotes. They are alternatives (the instruction's name depends on the processor), shown as one macro with two faded alternatives *on other processors*. Which processor takes which spelling isn't stated, so none is named (S7-3).
13. **`errorCodes.h`.** The source gives the list in words and only two names in code (`NO_ERROR`, `PARAMETER_BAD`). The enum on screen renders the rest in the same style: `ERROR_UNKNOWN`, `INDEX_BAD`, `UNINITIALIZED`, `CATASTROPHIC` (S8-1).
14. **The error-checking flow** is the source's code and reads correctly (S8-2). Pause beat 3: `FunctionSay` returns `NO_ERROR`, `FunctionHello` returns `PARAMETER_BAD`, the second `if` is false so `FunctionWorld` does not run, the last `if` is true, and the function returns `PARAMETER_BAD` (S8-3).
15. **`ErrorSet`.** Only "a success doesn't overwrite an earlier error" is stated; what a second failure does (keep the first or replace it) is not, so the video shows only success after failure (S9-1).
16. **The circular buffer:** an 8-byte buffer of one-byte events, after events 1 to 11, holds events 4 to 11 (11 − 8 = 3 overwritten); the write position is slot 11 mod 8 = 3 (0-based), where event 12 would land on top of event 4. Eight bytes is within the source's 4–16 (S9-2).
17. **"A very large company"** stands for the source's "Fortune 500"; no company is named (F24, S7-1).
18. **The video's own, not the source's,** each labelled where it could be mistaken for data: the test-build lamps and the chronometer's *+ 40 min* (S0-1, *illustration*); the terminal output `errors: 0` and the `help` listing (S0-2, S5-1, *for example*); the kneeboard and its `3.3 V` (S1-1); the lamp-test caps' names and the printer slip `sw 1.2.3`, `sensor: type B` (S2-1, *for example*); the placard text `TEST: SPI ok?` (S2-2, *for example*); the RAM/flash hex values (S4-1, *for example*); the fuel-gauge bugs (S4-3); the ghost failed write (S4-5, *for example*); the confidence bars (S4-8, *sketch*); `2 Hz` (S5-5, *for example*); the gear lever, wiring sheet and jack (S6-1); the aircraft panels and the sensor-tag split (S7-1, *for example*); `// test only: for assert()` (S7-2, *for example*); the four hardware-breakpoint slots (S7-3, *for example*); the nested `if`/`else` (S8-2, *sketch*); `FunctionA/B/C` (S9-1, *for example*); the 8-slot recorder (S9-2, *for example*); `1.8 ms` (S9-3, *for example*).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records how the script wrote the terms that were spoken. `tools/gen-narr.mjs` (`SPOKEN`, `LETTERS`, `WORDS`) supplied most of them; its other entries (register names, units, preprocessor words) don't occur in this video. Nothing here is to be re-recorded.

| Written on screen | Written in the script (as spoken) | Where |
|---|---|---|
| LED, DMM, SPI, PC, CS | "L-E-D", "D-M-M", "S-P-I", "P-C", "C-S" | F01, F03, F06, F16 … |
| I/O | "I-O" | F07, F26 |
| POST | "post" | F04, F09 |
| RAM, ROM, EEPROM | "ram", "rom", "E-E-prom" | F08, F10, F31, F33 |
| MOSI, MISO | "mo-see", "my-so" | F06 |
| UART | "you-art" | F27 |
| `FlashTest`, `FlashRead`, `FlashWrite` | "Flash-Test", "Flash-Read", "Flash-Write" | F10, F22 |
| `flashTest` | "flash-test" | F02, F19, F20 |
| `fir`, `iir` | "F-I-R", "I-I-R" | F17, F18 |
| `blinkLed`, `BlinkLED` | "blink-L-E-D", "Blink-L-E-D" | F19, F20, F22 |
| `CmdReset` | "Command-Reset" | F23 |
| `FunctionHello`, `FunctionWorld` | "Function-Hello", "Function-World" | F29 |
| `ErrorSet` | "Error-Set" | F30, F31 |
| `printf` | "print-f" | F31 |
| `fopen`, `errno`, `perror`, `strerror` | "F-open", "err-no", "P-error", "stir-error" | F30 |
| `0x55`, `0x56`, `0xAA`, `0xFF`, `0xAB`, `0x100` | "hex five-five", "hex five-six", "hex A-A", "hex F-F", "hex A-B", "hex one-zero-zero" | F12, F13 |
| 8 Mbit, 1 MB, 4 KB, 4,096, 256 | "eight-megabit", "one megabyte", "4 kilobytes", "4,096", "256" | F06, F08, F10, F13 |
| ~100,000 | "a hundred thousand" | F09 |
| `ver`, `help`, `Exec()` | "ver", "help", "Exec" | F19, F20, F22 |
| `assert` | "assert" | F25, F26, F31 |

The script has no audio tags. The only silences are the three `<gap 4>` pauses.

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part6/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to the series palette:** bg #16181d, ink #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b, plus panel #22262e and caution amber #ffa64d for the cockpit; the ring is gold.
2. **Write `src/motifs.tsx`** for this video: the board (microcontroller, flash chip, four labelled SPI lines with animatable bits and clock ticks, LED, sensor, power lamp, optional test lamps and header pins), the code card (C with gutter roles, line highlight, a faint line, a token in the gutter, gates), the terminal (prompt, typed text, printed lines, cursor), the fault panel (a grid of caps with `off | caution | warning | ok` states and a latch), and the flash sector (16-wide byte cells with values, write and read heads, an erase sweep, a column-of-sectors view). Cockpit pieces (chronometer, kneeboard, guarded switch, printer, gear lights, gauge with target bug, checklist card, mode button, binder index, gear lever and jack, overhead panel cross-section, aircraft panels, master caution lamp, flight recorder ring) go in `src/cockpit.tsx`.
3. **Audio.** Copy `deck/audio/F01.mp3 … F33.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 33 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F33`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'9.44s'`, the word's start as written in this outline); a helper `at('fails.', 9.44)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F13 has one 4.0 s gap, 12.278–16.275 s; F23 one, 8.359–12.356 s; F29 one, 8.124–12.121 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up. (In F13 the cues `s1` and `s2` both sit at the gap's end, 16.274 s.)
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, each layer kept fully inside the viewport, and faded with an overlay, never with wrapper opacity (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8):
   - `tear` (S0-2, F02): on the loop layer only (the track, its stations and token), `angle` 0 (top to bottom), `progress` 0 → ~1.3 over 1.60–2.64 s, `jaggedness` ~20, `rotation` ~15; then the layer is removed;
   - `brightness` (S4-1, F08): on the whole scene, `amount` 0 → −1 over 4.88–5.20 s, held to 6.88 s, back to 0 by 8.00 s; the RAM values are cleared while it is dark;
   - `roughenEdges` (S4-2, F09): on the sector layer only, `amount` 0 → 1 over 15.60–19.28 s, held until 21.92 s; `border` small (about 6–10 px, since a cell is small) and `scale` raised from the default so the fraying reads per cell; replaced by the plain *worn* badge at 21.92 s;
   - `noise` (S5-2, F17): on the raw-signal panel only, `amount` 0 → ~0.35 over 6.16–6.8 s, easing back to 0 by 9.12 s; the `seed` stepped every frame so the grain is alive; keep a dark backing under the panel;
   - `turbulentDisplace` (S7-1, F24): on the aircraft-panel layer only, `displacement: 'turbulent'`, `amount` 0 → ~25 px → 0 over 15.28–16.7 s, `size` ~120, `evolution` animated through the window, `pinning: 'all'`;
   - `skew` (S8-2, F28): on the nested-sketch layer only, `x` 0 → about −25° over 9.20–10.64 s, `origin` [0, 0]; check the sign on a still (the lean must come out of the block, not double); the cross-fade to the flat code card is an overlay.

   **Their parameters are unchecked;** read each `.d.ts` again before building, and test each on a full-size still before building the scene round it. The typings seen while writing this outline: `tear` (`progress`, `angle`, `rotation`, `jaggedness`), `brightness` (`amount` −1…1), `roughenEdges` (`amount`, `border`, `scale`, `seed`), `noise` (`amount`, `seed`, `premultiply`), `turbulentDisplace` (`displacement`, `amount`, `size`, `offset`, `complexity`, `evolution`, `seed`, `pinning`), `skew` (`x`, `y` in degrees, `origin`).
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no figure drawn, no logo, every illustration labelled, text at least 24 px); then render to `out/tests-on-command.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 20:53.
8. **Not part of this plan:** publishing, uploading, committing, compiling or running any of the C code, and any change to the recorded audio.

**As built (2026-12-12), deviations from this plan and the slides above:**
- Cockpit pieces live in `src/motifs.tsx` with the rest (no separate `cockpit.tsx`); scenes are in `src/scenes/s0.tsx … s10.tsx`.
- Heavy effects, all six used once each, every parameter clamped:
  - `tear` (F02): as planned (`progress` 0 → 1.3, `angle` 0, `rotation` 15, `jaggedness` 20).
  - `brightness` (F08): as planned, on the whole frame.
  - `roughenEdges` (F09): `border` 9, `scale` 0.6, on the sector layer only.
  - `noise` (F17): `amount` clamped to 0–1, `seed` stepped each frame (`f % 997`).
  - `turbulentDisplace` (F24): `amount` 26·sin(π·t) over 15.28–16.70 s (0 outside), `size` 120, `complexity` 2, `evolution` 12° a frame, `pinning: 'all'`.
  - `skew` (F28): the sign is **+25°**, not −25°: with `origin` [0, 0], +x moves the lower rows left, which takes the lean out of the nested block; −x doubled it. The `Fx` layer starts 200 px left of the block so the sheared rows stay inside it. The effect runs 9.20–10.64 s and is held through the 12-frame cross-fade into the flow card, then removed.
- Invented values, shown as illustrations: the F02 `help` listing is cut short with "…"; the F17/F18 decisions counter (15, then 17, then 35) is made up; the F03 log line ("unit test · error · …") and the F05 three readings ("every path", the solid reading, "…") are marked *for example*; the F14 `return error;` line is shown under the card, not inside it.
- F21: the four frames show `commands[]`, `the parser`, `struct commandStruct`, `CmdFlashTest`; the struct is abbreviated to its three field names; the checklist card shows only `GEAR ..... DOWN`.
- F22: an extra closing caption, *details kept private, easy to grow*.
- F23: the binder's help strings are shortened with "…" (the full strings do not fit beside the panel); the receivers behind the barrier are `CmdVersion`, `CmdFlashTest`, `CmdBlinkLed`, `CmdHelp`, then `CmdReset`; the terminal keeps the last five lines, so `> help` scrolls off when `reset …` prints.
- F24: a gold ring and a *same module* close-up mark the module once the widebody panel pulls back (at that scale it is a few pixels); short captions *degrade* and *stop, raise the alarm* sit under the two icons.
- F25: the short list of codes is `ERROR_A`, `ERROR_B`, `ERROR_C` (*for example*); the log line reads `log: value out of range, fixed`; the two paths are labelled *handle it here…* and *…or pass it up*.
- F26: the console prints `assert failed: x`; the program-counter demo is `read(&x); if (!x) BKPT(); use(x);` (*for example*); the four outlets stay up until the macro card arrives (27.04 s) instead of clearing on s3, so the frame is never empty.
- F27: the caps read `0`, `UNKNOWN`, `PARAMETER`, `INDEX`, `UNINIT` and `CATASTROPHIC`, with one blank spare cap that the long UART label tries to fit.
- F30: the error cap reads `ERROR`; the development log lines and `ENOENT` / "No such file or directory" are *for example*.
- F31: the code strip is `eventA(); assert(ok); ErrorSet(…); eventB();`; labels *holds 4 to 11* and *12 would go here* mark s4.
- F32: the routine is `void routine(void) { TEST_PIN_HIGH(); … TEST_PIN_LOW(); }` (*for example*).
- F33: the callbacks for each recap line play in one stage on the right, one line at a time, at full size (so their text stays above 24 px), instead of small along each line.

## Appendix D: Decisions

- **Title.** *Tests on Command*, the old deck's title, kept: the recorded voice says it in F02 and F33. The old outline's alternatives (*Read, Write, Verify*; *Fail Safely*) are dropped.
- **Recorded lines that break a rule:** none.
  - The voice names no person, source, chapter, figure or other video, and makes no forward reference. The roles it mentions (you, the hardware engineer, the customer, your team) are not drawn.
  - F33 asks the source's closing question ("Tell me about a project that went well…") as "a question worth being ready for", without its source or any name, as the old outline allowed; on screen it is a plain card with no ring.
  - F24's "a very large company" stands for the source's named class of companies; nothing is named.
- **The old outline's open choices, settled:** the `errorCodes.h` enum is shown as code, captioned as a rendering (S8-1); the terminal output (`errors: 0`, the `help` listing) is kept, marked *for example*; the erased-flash aside at offset 0xAA is left out; the closing question is an untimed card.
- **On screen versus the old reveal.js deck:**
  - No series line: the old title card's "Tests on Command · video 6 of 11" becomes the title alone, and the old end card *Purpose-Built · video 6 of 11* is dropped; the scene ends on the terminal's waiting cursor.
  - The old recompile loop (F01) gains a cockpit chronometer and is **torn open** in F02 instead of snapping.
  - The old four panels (F03) become a kneeboard's four cards.
  - The old three shelves (F04, F05) become three slots over the board: the POST becomes a lamp test on the fault panel with a printer slip; the hidden door becomes a guarded switch; the bring-up test's crumpled card becomes a temporary placard peeled off (crumpling is an earlier video's device).
  - The old split screen of graceful degradation against failing loudly (F24) becomes two separate icons in one frame, the station lower left and the device lower right, with no dividing line (split screens are an earlier video's device). The old "brick in a huge building" becomes a module moved from a light aircraft's panel into a widebody's.
  - The old badges on the flash (F09) become three actions on the sector (a scribble, a magnifier, a snapshot outline); the wear meter becomes the fraying sector.
  - The old scorecard (F14) becomes a 2 × 2 coverage grid with one half-filled cell.
  - The old five-step loop (F15) becomes a challenge-and-response checklist.
  - The old command table strips (F19) become a quick-reference binder's index tabs; the old name-chip comparison (F20) becomes a letter-by-letter comparison.
  - The old spotlight on the knowledge barrier (F22) becomes an overhead panel in cross-section with sight lines that stop at its face; the old hinged reveal is avoided (a hinged lid is an earlier video's device).
  - The old pipeline of four role boxes (F21) keeps its four boxes and adds the gear lever and its hydraulics beneath them.
  - The old error token (F28, F29) keeps its walk down the gutter; the nested `if`/`else` is new, there to give `skew` its meaning, and is captioned *sketch*.
  - The old drawer library (F30) becomes four keys and a latching caution cap.
  - The old ring of byte cells (F31) becomes a flight recorder's ring.
  - The old deck's `uint8_t value;` faint line, corrected log message, corrected expected value and the block-read caption are all kept.
- **Cockpit world.** The control tower and air traffic control are taken worlds and are never drawn; every cockpit piece is inside the aircraft. The sensor station, the medical device, the display test pattern and the sensor's made-up input are the voice's own examples, drawn as plain icons, not as metaphors.
- **Heavy effects.** All six allotted effects are used, none swapped, each once, where its meaning is the slide's idea:
  - `tear`: the old loop ripped open (F02);
  - `brightness`: the power cut (F08);
  - `roughenEdges`: flash wear (F09);
  - `noise`: the raw signal a filter exists for (F17);
  - `turbulentDisplace`: failure from the world around the code (F24);
  - `skew`: nested code sheared into the flat flow (F28).
  They are new to this source's videos in these meanings: the standalone chapter-1 video used `turbulent-displace` as heat haze and `tear` elsewhere; the chapter-2 video used `skew` as a card spread and `roughen-edges` as a sketch settling.
- **Page tags** are PDF pages from `source/part6.md`'s page markers: POST and unit tests p. 82, bring-up tests p. 83, the schematic and flash p. 84, tests 1–3 pp. 85–86, the memory pattern p. 86, the recompile loop and the command handler p. 87, function pointers pp. 88–90, the table p. 89, the command pattern pp. 91–93, errors and `BKPT` p. 94, `errorCodes.h` and the flow p. 95, the error library, timing bugs and test points p. 96, the closing question p. 97.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | Source (PDF pages) |
|---|---|---|---|
| F01 | S0.1 | 6.1 | p. 87 |
| F02 | S0.2 | 6.1 | p. 87 |
| F03 | S1.1 | 6.2 | pp. 83–84 (refresher) |
| F04 | S2.1 | 6.3 | p. 82 |
| F05 | S2.2 | 6.3 | pp. 82–83 |
| F06 | S3.1 | 6.4 | pp. 83–84 |
| F07 | S3.2 | 6.4 | p. 84 |
| F08 | S4.1 | 6.5 | pp. 84–85 |
| F09 | S4.2 | 6.5 | p. 85 |
| F10 | S4.3 | 6.5 | p. 85 |
| F11 | S4.4 | 6.5 | p. 85 |
| F12 | S4.5 | 6.5 | p. 86 |
| F13 | S4.6 | 6.5 | p. 86 (pause 1) |
| F14 | S4.7 | 6.5 | p. 86 |
| F15 | S4.8 | 6.5 | pp. 86–87 |
| F16 | S5.1 | 6.6 | pp. 87–88 |
| F17 | S5.2 | 6.6 | pp. 89–90 |
| F18 | S5.3 | 6.6 | p. 90 |
| F19 | S5.4 | 6.6 | pp. 88–89 |
| F20 | S5.5 | 6.6 | pp. 90–91 |
| F21 | S6.1 | 6.7 | pp. 91–92 |
| F22 | S6.2 | 6.7 | pp. 92–93 |
| F23 | S6.3 | 6.7 | pp. 89, 93 (pause 2) |
| F24 | S7.1 | 6.8 | p. 94 |
| F25 | S7.2 | 6.8 | p. 94 |
| F26 | S7.3 | 6.8 | p. 94 |
| F27 | S8.1 | 6.9 | p. 95 |
| F28 | S8.2 | 6.9 | p. 95 |
| F29 | S8.3 | 6.9 | p. 95 (pause 3) |
| F30 | S9.1 | 6.10 | pp. 95–96 |
| F31 | S9.2 | 6.10 | p. 96 |
| F32 | S9.3 | 6.10 | p. 96 |
| F33 | S10.1 | 6.11 | p. 97 |

Not used, as in the old outline: the end of the scope-probe advice at the top of p. 82; the toolbox paragraph (the meters and scope left to the hardware engineer); the vendor datasheet suggestion and both part numbers; the pointers to other chapters; C++ inheritance on some compilers; Further Reading.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the code card, the terminal, the fault panel, the countdown ring) are not counted as devices unless a slide is built on them.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a cockpit chronometer's elapsed hand sweeping a sector per change-rebuild-reload lap | — |
| S0-2 | the loop torn open; a typed command answered on the terminal | `tear` |
| S1-1 | a pilot's kneeboard of four cards, each with one live instrument (SPI bits out and back on the clock) | — |
| S2-1 | the press-to-test lamp panel at every boot; a boot bar lengthened by each check; the cockpit printer's slip | — |
| S2-2 | a guarded switch that only the secret gesture opens; a temporary placard peeled off | — |
| S3-1 | a schematic where everything but the four SPI wires fades | — |
| S3-2 | the flash test's footprint widening to swallow the other two checks, then shrinking back | — |
| S4-1 | the power cut: dark frame, RAM blank, flash kept; an erase bar that only sweeps whole bands | `brightness` |
| S4-2 | a sector fraying as its cycle counter climbs; scribble, magnifier and snapshot for the three test kinds | `roughenEdges` |
| S4-3 | a requested-against-delivered gauge, like a fuel gauge's target bug, on each return | — |
| S4-4 | three green gear lights proved by one read; a short read's end marker sliding back | — |
| S4-5 | two rulers slid 0x55 apart, addresses over values | — |
| S4-6 | the ninth bit falling off the end of an 8-cell register row (pause ring) | — |
| S4-7 | a 2 × 2 coverage grid with the block-read cell half filled | — |
| S4-8 | a challenge-and-response checklist for any memory; a sticky bit that won't flip | — |
| S5-1 | one typed line changing shape at each of five stations | — |
| S5-2 | a junction that decides again for every sample, its counter climbing; a prototype's name swapped for `(*filter)` | `noise` |
| S5-3 | a socket and a plug, set once; a cockpit mode button swapping the plug (callback S5-2's counter) | — |
| S5-4 | a quick-reference binder whose index tabs are the table's rows; the end tab locked last | — |
| S5-5 | the typed word compared letter by letter down the tabs; a 2 Hz square wave; a fence round table and parser (callback S5-4) | — |
| S6-1 | a gear lever, the call, the wiring sheet and the hydraulic jack, read as client, invoker, command, receiver | — |
| S6-2 | an overhead panel in cross-section; the invoker's sight lines stopping at its face | — |
| S6-3 | a tab slotted in above the end tab; the invoker laid over its own ghost (pause ring; callbacks S5-4, S6-2, S5-5) | — |
| S7-1 | one module moved from a light aircraft's panel into a widebody's, then buffeted; a station that degrades, a device that stops | `turbulentDisplace` |
| S7-2 | a value pushed back to its rail's end stop; an error token handed up a call stack | — |
| S7-3 | one `assert` wired to four outlets; the code's tick row stretched by a print, nudged by an LED; empty hardware-breakpoint slots | — |
| S8-1 | the fault panel, one word-long cap per error code; a long name that can't fit a cap | — |
| S8-2 | nested code's lean sheared upright into the flat flow; a token carried down the gutter | `skew` |
| S8-3 | gates in the gutter that shut for a red token, which takes the bypass (pause ring; callback S8-2) | — |
| S9-1 | a latching caution cap that a later success bounces off and only `ErrorClear` resets; a stale `errno` | — |
| S9-2 | a scope pulse pushed clear by a `printf`; the flight recorder's endless ring of eight slots | — |
| S9-3 | scope cursors snapped to a test point's two edges | — |
| S10-1 | four recap lines, each lit by a callback to its own pictures; the closing question card; the terminal's waiting cursor | — |
