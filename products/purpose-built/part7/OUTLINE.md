# Flip One Bit
### Registers in binary and hex, the four bit operations, driving one pin until an LED lights, and hiding that pin behind a header, a module and a facade
*An explainer for part of Chapter 4, "Inputs, Outputs, and Timers", of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.), PDF pp. 98–115 (printed pp. 97–114): registers, bitwise operations, GPIO output, debugging a dark LED, the board-specific header, the I/O module and the facade. Values, code and corrections are the series outline's checked ones (`products/purpose-built/OUTLINE.md`, Part 7 and its Check notes; Appendix A).*

A rendered video (Remotion, 1920×1080) of 33 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 33 files `F01.mp3` … `F33.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title band and end card, *Purpose-Built · video 7 of 11*, are dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; tags like *[pp. 105–108]* are production notes only. The recorded voice refers to "this video" (F02) and points forward inside it ("comes back below", F14; "in a moment", F22); its closing line about a button (F33) reaches past the video and is left as recorded (Appendix D).
- **No people beyond what is already recorded.** The voice mentions marketing (F01, F24, F33), "you and your nemesis" (F08), and a scientist, an interpreter and an alien (F30). Marketing is never drawn: its idea arrives as a speech bubble tagged *marketing*. The cinema's two goers are two seat icons tagged *you* and *nemesis*. The scientist, interpreter and alien are plain flat icons without faces. No hands, no organist, no figures anywhere else.
- **Forward references are dropped** on screen. The voice's in-video pointers (F14, F22) get at most a small *next* bookmark inside the video; F33's button appears as a plain icon beside the LED, with no promise of what comes next.
- **Code, register values and worked numbers exactly as the series outline has them, with its corrections applied** (Appendix A): bits counted from 0 ("bit 3", never "the 3rd bit"; `IO1_2` is pin 2, bit 2); the NOT row labelled *(8 bits)*; the STM32 direction slot shows a note, not code (its `CRL` packs a 4-bit field per pin); the STM32 "off" comment reads `// IOA_2 low`; `ioMapping_v1.h` defines the same names as v2. Nothing is compiled or run. Anything drawn that is not from the source is labelled on screen: *illustration* for every organ picture, *for example* for invented values (the memory addresses in S0-2, the firmware version numbers, the delay arithmetic, the scattered code cards, the register-level ghost of `main`), *example* for the spreadsheet grid. Appendix A.12 lists them.
- **The voiceover is fixed.** Same 33 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (13.96 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "switch" (16.68 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.4, F09; S3.4, F13; S7.2, F25), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what one bit is wired to, why a place value doubles, what a mask lets through and what it stops, what XOR does to the bits under a 1, where an interrupt slips in between a read and a write, which name the software needs, why an LED is dark when both its ends sit at the same voltage, which file changes when a pin moves, what a facade keeps out of sight. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S6-1 and S6-2 share the six numbered slots of one checklist; S7-1 recalls S4-2's schematic; S7-3 recalls S7-2's header; S9-2 recalls S8-3's loop; S9-3 recalls S8-3's architecture; S10-1 recalls S9-1's façade).
  - **The metaphor world of this video is a pipe organ.** A register is a jamb of stop knobs: a knob drawn out is a 1, pushed home is a 0, and organ builders do call a stop a register. A knob reaches its pipes through trackers; a slider under the windchest lets wind reach a pipe only through its holes; stops are named by pipe length, 1′, 2′, 4′, 8′, each twice the last; a reversible piston turns one stop on and off at each press; a sequencer steps through stored registrations; the combination action stores a set of stops and slams them all out or in when its piston is pressed; a general cancel pushes every stop home; coupler tablets set what a key also drives; a tremulant pulses the wind at a set rate; each division stands on its own windchest; and the neat display pipes on the front of the case, the façade, hide the works behind them. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra and its score, plumbing, a pharmacy, an archaeological dig, an airliner cockpit, a pinball machine, a watermill, a telephone switchboard, a ferris wheel) or from earlier videos' worlds. The cinema in S2-3 is the voice's own example, not a theatre metaphor. Plain diagram motion (a register filling, a table building, a waveform drawing, code lighting, a stack growing, an address line) needs no metaphor.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, rows of status chips, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins; none of the standalone videos on the same book's first chapters (no typewriter, odometer, nesting dolls, Droste zoom, card spread, programme dial, code "magic move" morph, current dots running round a loop). Pass and fail marks are the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text smaller than 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `rings` (S1-1): one stop knob drawn, and the pin it is wired to sounds like a pipe speaking: each bit is a switch wired to something;
    - `pageTurn` (S4-3): the manual's pages turned until the word **direction** comes up: where to find the register;
    - `halftone` (S5-3): the LED's glow broken into small dots, as the eye averages a blink too fast to follow into dimness;
    - `exposure` (S6-1): the board pulled down to near-black and brought back up when the plug seats: check that it has power;
    - `shadowsHighlights` (S9-2): the shadows behind the facade lifted for a few seconds to show the pin handler, the map and the HAL, then dropped again: out of sight, not gone;
    - `linearGradientTint` (S9-3): one tint across the three architectures, slate at the left to teal at the right: each layer hides a little more of the hardware.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, CSS 3D for the knobs' depth, camera push-ins and one zoom along the address line). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 21:59.5 of recorded speech (1,319.55 s over 33 frames, including the three 4 s pauses), about **22:21** with ~0.65 s per scene for tails and gaps. 11 sections, 33 slides. |
| **Assumed audience** | A programmer who reads C (variables, pointers, structs, `#define`, the bitwise operators at least by name) and wants to write software for a microcontroller: an application programmer new to hardware, or a hardware person new to software design. No electronics beyond "a voltage is high or low" and "an LED lights when current flows". |
| **Thesis** | Registers are the hardware's API: memory-mapped addresses whose bits each control something. Read them in binary, write them in hex, and change one bit at a time with four idioms (test with `&`, set with `|=`, clear with `&= ~`, toggle with `^=`), each a read-modify-write that must not be interrupted. Driving an LED takes a pin's name from the schematic, a direction register and an output register; when it stays dark, eliminate the cheap causes first, inverted logic among them. Then hide the pin: a board-specific header, an I/O module and a facade, so that when the pin or the chip changes, `main` doesn't. |
| **One-line answer** | Flip one bit, know exactly which one, and hide it well enough that nobody else has to. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Register:** a memory address whose bits configure or control the hardware, listed in the chip's manual. **Memory-mapped:** writing to that address writes the register. **HAL** (hardware abstraction layer): code, often the vendor's, that hides the addresses behind names. **Adapter:** translates one interface into another.
- **Binary, hex, nibble** (four bits, one hex digit, half a byte), **byte**, **16-bit and 32-bit word**, **`1 << n`** (bit n, counting from 0), **marker value** (`0xDEADBEEF`), **test patterns** (`0xAA`, `0x55`).
- **Logical** operators (`&&`, `||`, `!`) against **bitwise** operators (`&`, `|`, `^`, `~`); **AND, OR, XOR (exclusive or), NOT**; **truth table**.
- **Mask; test, set, clear, toggle.**
- **I/O pin, GPIO, DIO, GIO; input, output; inverted logic; schematic; pin number against pin name; shared pin** (alternate function, here the SPI clock); **port; direction register; output register; read-modify-write; atomic; interrupt handler.**
- **Base address; register struct** (`GPIO_TypeDef`: `CRL`, `CRH`, `IDR`, `ODR`, `BSRR`, `BRR`, `LCKR`); **delay; cycles; square wave.**
- **JTAG debugger; process of elimination; source and sink current; watchdog** (named only).
- **Printed circuit board; board-specific header** (I/O map); **`#if` / `#elif` / `#error`; compiler flag; CSV.**
- **I/O module** (`IOSetDir`, `IOWrite`, `IOSet`, `IOClear`, `IOToggle`, `DelayMs`); **I/O pin handler; flash versus RAM; facade; LED module** (`LEDInit`, `LEDBlink`).

### Notation on screen
- **Words in Figtree, code, registers and numbers in JetBrains Mono** (ligatures off).
- **Bits** are grouped in fours (`1010 1010`); register rows are numbered from the right, *bit 0* … *bit 7*. **Hex** always with `0x` (`0xA7`, `0x40010800`). The NOT row is labelled *(8 bits)*.
- **Pin names** exactly as the schematic prints them: `SCLK/IO1_2`, `IO1_3`; package numbers (`10`, `11`) only outside the box.
- **Chips** as part-family tags beside their lines: *MSP430 · 16-bit*, *ATtiny · 8-bit*, *STM32 · 32-bit* (*STM32F103* where the source names it). Boards and chips are drawn as generic slate icons, no logos.
- **Organ stop lengths** with a prime: `1′`, `2′`, `4′`, `8′`, `16′`.
- **Arrows** in chains as ⇒ (*pin 2 ⇒ bit 2 ⇒ 0x04*), never ⟹; halves as 1/2 or *half-second*, never ½.
- **Never more than ~3 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- Acronyms spelled out letter by letter where the script hyphenated them ("L-E-D", "A-P-I", "G-P-I-O", "S-P-I", "S-C-L-K", "C-S-V"); HAL is said "hal", JTAG "jay-tag", RAM "ram".
- Registers and pins by their parts: `P1OUT` "P-one-out", `P1DIR` "P-one-dir", `DDRB` "D-D-R-B", `PORTB` "port B", `GPIOA->ODR` "G-P-I-O-A arrow O-D-R", `IO1_2` "I-O-one-two"; `BIT2` "bit two".
- Hex as "hex" plus digits ("hex A-A", "hex zero-eight"); 32-bit values in two groups ("hex four-zero-zero-one, zero-eight-zero-zero"); `0xDEADBEEF` "hex dead-beef".
- Operators in words: `|=` "or-equals", `&=` "and-equals", `^=` "x-or-equals", `&&` "double-ampersand", `<<` "shifted left by"; `#elif` "pound-el-if", `#error` "pound-error". Chips: "M-S-P four-thirty", "A-T-tiny", "S-T-M thirty-two". Full table in Appendix B.

### Visual language
- **The series palette and roles** (`products/purpose-built/OUTLINE.md` §11), fixed throughout:
  - **ground** #16181d; warm paper-white text #ebe7e0, dim text #8b919c, hairlines #343a46;
  - **blue** #6aa9ff: software you write (`main`, application lines, module boxes, the loop diagram);
  - **teal** #5ec4b6: interfaces and layers (HAL, I/O module, pin handler, the facade bar, header cards, the adapter);
  - **slate** #9aa3b5: hardware bodies (the microcontroller, the board, the PCB, the schematic box, the manual); **copper** #e08a5b: pins, traces, wires;
  - **lilac** #b39dff: registers and bits (the stop row, masks, hex values, register names in code);
  - **gold** #ffbf5e: signals and time (the scope's square waves, voltage heights, the LED's light, delays, cycle sums, wind through a slider);
  - **rose** #ee8fd8: interrupts (the bolt and the bit it sets in S4-4);
  - **green** #5fd99a with ✓ and **red** #ff6b6b with ✗: results, always with the mark, never colour alone; **the countdown ring** is gold.
- **The organ world adds two colours, for metaphor only:** **case wood** #a47c5b (console, jambs, the organ case, plinths) and **pipe metal** #c9ced6 (pipes, pistons, the façade). The working parts the metaphor stands for keep their role colours: a stop knob's face is lilac because it is a bit.
- **Type:** Figtree for words, JetBrains Mono for code, bits and numbers.
- **Drawing:** clean vector, flat, thin-outlined; no textures, no logos, no faces. Organ drawings are simplified line drawings, always tagged *illustration*.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The stop row** (the register row). Eight lilac cells in a row, numbered *bit 7* … *bit 0* from the right. Each cell is a stop knob seen from the front: drawn out (filled, standing proud with a short shaft shadow) is 1, pushed home (outline only) is 0. A mono hex chip at the right end tracks the value. Born in S1-1; in S1-2 and S1-3 as four- and eight-cell rows; in S2-4, S3-1 to S3-4, S4-2, S4-4, S5-3, S6-1, S7-2 and S10-1.
2. **The board.** A slate microcontroller with copper pins; an LED hangs off `IO1_2` (pin 10) through a 1 kΩ resistor to ground. In S0-1, S0-2, S1-1, S4-1, S4-3, S5-1, S5-3, S6-1, S6-2 and S10-1; redrawn as the schematic in S4-2 and S7-1.
3. **The code card.** A dark card of C whose gutter colours each line's role: blue for application code, teal for an interface or header, lilac for register access. In most slides from S0-1 on.
4. **The scope panel.** A dark panel with a faint grid; a digital line is a gold square wave. In S1-3, S5-3, S6-2 and S8-3.
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples
- **One LED on one pin:** `SCLK/IO1_2`, package pin 10 of a 12-pin part, through 1 kΩ to ground; pin 2 ⇒ bit 2 ⇒ `0x04`. On the PCB it moves to `IO1_3`, pin 11: `(1 << 3)` = `0x08`.
- **One register at `0xAA`** (`1010 1010`): tested, set, cleared and toggled in S3; the pause beat takes it to `0xA7`.
- **Three chips, one bit:** MSP430 (`P1DIR`, `P1OUT`, `BIT2`), ATtiny (`DDRB`, `PORTB`, `0x4`), STM32F103 (`GPIOA->CRL`, `GPIOA->ODR`, `1 << 2`).
- **Marketing's product,** whose goals keep changing: a light to blink; the LED moved on the PCB; a button next.
- **The architecture growing:** (a) `Main` on the `Processor HAL`; (b) with an `I/O pin handler` and the I/O mapping (V1, V2); (c) with an `LED` module, the facade.

### Pause beats (4 s countdown ring each)
1. **S2.4, XOR two bytes.** *`0xAA ^ 0xF5` = ? (in hex)* *(Column by column, mark where exactly one bit is set: `0101 1111` = `0x5F`. Wherever `0xF5` has a 1, the bit from `0xAA` flipped; wherever it has a 0, the bit came through untouched: that's how you toggle a bit.)*
2. **S3.4, three lines on `0xAA`.** *The register starts at `0xAA`. `register |= 0x04;` `register &= ~0x08;` `register ^= 0x01;` What does it hold at the end?* *(`|= 0x04` sets bit 2: `0xAE`. `&= ~0x08` clears bit 3: `0xA6`. `^= 0x01` toggles bit 0, which was 0: `0xA7`. Bits 7, 6, 5, 4 and 1 never moved.)*
3. **S7.2, the LED moved.** *The LED is now on `IO1_3`. What's the new `LED_BIT`, in hex? And how many of the blue lines change?* *(In the header the 2 becomes a 3: `(1 << 3)` = `0x08`. None of the blue lines change: one number, in one file.)*

---

## S0. Cold open (~1.0 min) *[pp. 98, 105–106]*

**S0.1: All they need is a blinking light**
- Marketing has an idea for a product: smart, connected, going to change everything. For now, all they need is a light to blink.
- The board: a microcontroller, and an LED on one of its pins. One line of C turns it on: `P1OUT |= BIT2;`.
- Behind that line: which pin, which register, which bit, and what happens when the board changes. The title, *Flip One Bit*.

*Voiceover (recorded, F01, 31.36 s; cues s1 6.80 · s2 10.32 · s3 15.20 · s4 28.24):*
> Marketing has an idea for a product. It's smart, it's connected, it's going to change everything. {s1} But for now, all they need is for a light to blink. {s2} Here's the board: a microcontroller, and an L-E-D on one of its pins. {s3} And here's the line of C that turns it on: P-one-out or-equals bit two. Behind that one line: which pin, which register, which bit, and what happens when the board changes. {s4} Let's flip one bit, and know exactly which one.

*Animation, slide S0-1 · All they need is a blinking light*
- On "Marketing" (0.00 s) a large speech bubble rises from the lower-left edge, tagged *marketing* (no figure). Inside it an organ console builds outward (*illustration*): jamb after jamb of stop knobs, hundreds of them. On "smart," (2.88 s), "connected," (3.60 s) and "everything." (5.68 s) three knobs light with those words engraved, while more jambs keep unfolding sideways to the bubble's edge.
- **The device: the grand console reduced to one stop.** s1 (6.80 s): on "now," (7.20 s) every knob slides home into its jamb, row after row from the edges inward, and the emptied jambs fold away. On "light" (8.96 s) one knob is left standing alone in the bubble; on "blink." (9.36 s) its face takes a small engraving, *LED*.
- s2 (10.32 s): on "board:" (10.84 s) the board (recurring 2) sets centre-right, slate with copper pins, and the lone knob's shaft stretches out of the bubble to become the copper trace to one pin. On "L-E-D" (13.12 s) the LED hangs off that pin, dark, with its resistor to ground.
- s3 (15.20 s): on "line" (15.76 s) the code card (recurring 3) sets under the board with one lilac-gutter line, `P1OUT |= BIT2;`. On "on:" (17.12 s) the knob in the bubble draws out and the LED lights: a soft gold glow, the trace warming to gold, a small `HIGH` chip at the pin. On "pin," (23.12 s), "register," (24.20 s) and "bit," (25.04 s) three thin leaders run from the code line to the pin, to `P1OUT` and to `BIT2`. On "changes." (27.12 s) the board's outline shifts sideways by one pin's width and back.
- s4 (28.24 s): on "flip" (28.56 s) the bubble clears and the title sets across the upper third, **Flip One Bit**; on "exactly" (30.00 s) a single lilac cell under it fills. No series line.

**S0.2: Four words to start with**
- Four words this video assumes.
- A register is a memory address whose bits configure or control the hardware; the chip's manual lists them all. Registers are memory-mapped: writing to that address writes the register.
- A HAL (hardware abstraction layer) is code, often from the chip vendor, that hides those addresses behind names. An adapter translates one interface into another.

*Voiceover (recorded, F02, 27.92 s; cues s1 1.84 · s2 9.44 · s3 14.24 · s4 22.08):*
> Four words first. {s1} A register is a memory address whose bits configure or control the hardware; the chip's manual lists them all. {s2} Registers are memory-mapped: writing to that address writes the register. {s3} A hal, a hardware abstraction layer, is code, often from the chip vendor, that hides those addresses behind names. {s4} And an adapter translates one interface into another. That's all this video assumes.

*Animation, slide S0-2 · Four words to start with*
- On "words" (0.40 s) four empty word slots set along the top, numbered 1 to 4.
- **The device: one memory column, read in four passes.** s1 (1.84 s): on "register" (2.00 s) slot 1 fills, *register*, and a slate memory column rises at the left, rows of mono addresses (`0x0070C0`, `0x0070C1`, … *for example*). On "address" (3.52 s) one row lights lilac; on "bits" (4.16 s) it opens sideways into eight cells; on "control" (5.36 s) thin copper wires run from three of them out to a pin, a clock and a mode switch on the board (recurring 2). On "manual" (7.52 s) a small slate manual sets beside the column, its index ticks lined up with the rows.
- s2 (9.44 s): on "memory-mapped:" (10.32 s) slot 2 fills. On "writing" (11.64 s) a blue write arrow strikes the lit row; on "writes" (12.72 s) the same strike arrives at the pin along its wire, with no step in between.
- s3 (14.24 s): on "hal," (14.52 s) slot 3 fills in teal, *HAL: hardware abstraction layer*. On "hides" (19.52 s) teal nameplates slide over the numeric addresses, row by row, the way engraved names cover a jamb of stop knobs (`P1DIR`, `P1OUT`, … *names, for example*); on "names." (21.12 s) only the names are left showing.
- s4 (22.08 s): on "adapter" (22.80 s) slot 4 fills. On "translates" (23.28 s) two rows of connectors, round above and square below, are joined through a teal block whose lines cross, each round one reaching its square partner. On "assumes." (27.08 s) the four slots close into one strip along the bottom edge.

---

## S1. Binary and hex (~2.0 min) *[pp. 98–101]*

**S1.1: Registers are an API**
- Registers are the API to the hardware: the chip's manual describes them, and they are memory-mapped, each at an address.
- One register: eight bits, numbered from the right, bit 0 to bit 7.
- Often each bit means something on its own: a switch wired to a pin, a clock, a mode. So to read registers you need binary, and to write them quickly, hex.

*Voiceover (recorded, F03, 24.64 s; cues s1 8.64 · s2 13.96 · s3 20.04):*
> Registers are the A-P-I to the hardware. The chip's manual describes them, and they're memory-mapped: each lives at an address. {s1} Pull one out: eight bits, numbered from the right, bit 0 to bit 7. {s2} Often each bit means something on its own: a switch wired to a pin, a clock, a mode. {s3} So to read registers you need binary, and to write them quickly, hex.

*Animation, slide S1-1 · Registers are an API*
- On "A-P-I" (1.12 s) an organ's stop jamb sets at the left (*illustration*), knobs in rows; on "hardware." (2.00 s) a slate chip at the right, and between them a caption, *the console is the API: knobs, never the pipes*. On "address." (7.80 s) each row of knobs takes a small address tag.
- s1 (8.64 s): on "Pull" (8.64 s) one row draws forward out of the jamb and becomes the stop row (recurring 1), eight lilac knob faces, all pushed home. On "numbered" (10.68 s) bit numbers set under it from the right: *bit 0* under the rightmost on "0" (12.00 s), and the numbers have run to *bit 7* at the left on "7." (12.88 s).
- **The device: a knob wired to the thing it controls; `rings`, the video's only one.** s2 (13.96 s): on "own:" (15.76 s) tracker lines drop from three knobs to three things below the row: a copper pin, a gold clock, a slate mode switch. On "switch" (16.68 s) bit 2's knob draws out, its line pulls taut, and the pin at its end sounds: `rings` spread outward from the pin in lilac and copper, like a pipe speaking, for about two seconds, then fade. On "clock," (18.32 s) and "mode." (19.04 s) the other two lines light briefly, without rings.
- s3 (20.04 s): on "binary," (21.92 s) the row reads out underneath, `0000 0100`; on "hex." (24.08 s) its two nibbles close up into the hex chip at the row's right end, `0x04`.

**S1.2: The nibble table**
- Each hex digit is exactly four bits, a nibble: half a byte. All sixteen, in hex, binary and decimal.
- Rebuild the table rather than memorize it: bit 0 flips every row, bit 1 every two rows, bit 2 every four.
- 1, 2, 4 and 8 are a single 1 walking left, `1 << n`; each shift left doubles. `5` and `A` have every other bit set; `6 = 3 << 1`; `C = 8 + 4`; `F` has every bit set.
- Four bits give sixteen values but not the number sixteen, which needs a fifth bit. Counting starts at zero, and so do addresses.

*Voiceover (recorded, F04, 50.96 s; cues s1 10.32 · s2 19.84 · s3 29.04 · s4 41.84):*
> Each hex digit is exactly four bits, called a nibble. Yes, half a byte. Here are all sixteen, in hex, binary and decimal. {s1} You don't need to memorize the table; you can rebuild it. Bit 0 flips every row, bit 1 every two rows, and bit 2 every four. {s2} One, two, four and eight are a single one walking left: one shifted left by n. Each shift left doubles the number. {s3} A few more worth knowing. Hex five and hex A have every other bit set. Six is three shifted left by one. C is eight plus four. F has every bit set. {s4} Four bits give sixteen values, but not the number sixteen: that needs a fifth bit. Counting starts at zero, and so do addresses.

*Animation, slide S1-2 · The nibble table*
- On "nibble." (3.36 s) a four-cell stop row sets centre-left; on "half" (4.88 s) a ghost second nibble beside it completes a byte, then fades. On "sixteen," (6.80 s) the table builds downward in sixteen rows: the hex column on "hex," (8.04 s), binary on "binary" (8.72 s), decimal on "decimal." (9.36 s).
- s1 (10.32 s): on "rebuild" (12.56 s) the binary columns empty. On "0" (13.92 s) the bit-0 column refills as a gold stripe that alternates every row; on "1" (16.08 s) the bit-1 column, every two rows; on "2" (18.08 s) the bit-2 column, every four. The bit-3 column fills itself, eight empty then eight full, as the third stripe completes.
- **The device: place values as organ pipe lengths.** s2 (19.84 s): above the four columns stand four pipes (*illustration: organ stops are named by pipe length*), tagged from the right `1′`, `2′`, `4′`, `8′`, each twice as tall as the one to its right. On "One," (19.84 s) the 1′ pipe lights over the row `0001`; on "two," (20.48 s) the 2′ over `0010`; on "four" (21.00 s) the 4′; on "eight" (21.44 s) the 8′, the single filled cell walking left beneath them. On "shifted" (24.56 s) the label `1 << n` sets; on "doubles" (27.52 s) gold brackets from each pipe to the next read *× 2*.
- s3 (29.04 s): the rows worth knowing take short tags as said: `5` on "five" (31.04 s) and `A` on "A" (32.08 s), both *every other bit*; `6 = 3 << 1` on "Six" (34.56 s); `C = 8 + 4` on "C" (37.52 s); `F: all set` on "F" (39.76 s).
- s4 (41.84 s): on "sixteen" (42.72 s) a seventeenth row tries to form under the table as `1 0000` and hangs off the left edge of the four columns. On "fifth" (46.72 s) a fifth pipe, `16′`, twice the height of the 8′, appears ghosted outside the row with no column to stand on: *16 needs a fifth bit*. On "zero," (48.80 s) the first row's `0` underlines; on "addresses." (50.32 s) a small tag beside it, *addresses start at 0 too*.

**S1.3: Bytes, words and test patterns**
- A byte is two nibbles: `0x8 << 4 = 0x80`, 128.
- A 16-bit word is two bytes: `(0x12 << 8) + 0x34 = 0x1234`.
- A 32-bit word is eight hex digits but up to ten in decimal. `0xDEADBEEF` is a marker value: written into memory, it's easy to spot in a dump. Hex is a way to read binary.
- `0xAA` and `0x55` alternate their bits, mirror images of each other: easy to spot on a scope, and lots of bits change, so they make good test values.

*Voiceover (recorded, F05, 42.96 s; cues s1 7.48 · s2 16.40 · s3 30.64):*
> A byte is two nibbles: hex eight shifted left by 4 is hex eight-zero, a hundred and twenty-eight. {s1} A sixteen-bit word is two bytes: hex one-two shifted left by 8, plus hex three-four, is hex one-two-three-four. {s2} A thirty-two-bit word is eight hex digits, but up to ten in decimal. Hex dead-beef, for instance, is a marker value: write it into memory, and it's easy to spot in a dump. Hex is really just a way to read binary. {s3} Two more to know: hex A-A and hex five-five. Their bits alternate, mirror images of each other. On a scope they're easy to spot, and lots of bits change, so they make good test values.

*Animation, slide S1-3 · Bytes, words and test patterns*
- On "nibbles:" (0.96 s) two four-cell rows sit apart. On "shifted" (2.64 s) the left nibble, `1000`, steps four cells left, one cell at a time; on "eight-zero," (4.72 s) the two rows lock into one byte, `1000 0000` = `0x80`; on "twenty-eight." (6.52 s) a decimal chip, `128`.
- s1 (7.48 s): on "bytes:" (9.12 s) two byte rows; on "8," (11.92 s) the `0x12` byte steps eight cells left; on "plus" (12.56 s) `0x34` slides into the gap; on "one-two-three-four." (14.72 s) the word reads `0x1234`.
- **The device: a memory dump with a marker in it.** s2 (16.40 s): on "eight" (18.04 s) a 32-bit row shows `0xDEADBEEF`, eight hex digits; on "ten" (19.80 s) its decimal value sets under it, `3735928559`, its ten digits ticked off one by one. On "marker" (23.28 s) the row shrinks into a full screen of hex dump (*illustration*), rows of random bytes drifting slowly upward; on "spot" (26.32 s) the drift stops and three `DE AD BE EF` runs light gold at once while everything else dims. On "binary." (29.44 s) the dump fades and one of the runs opens into its 32 cells.
- s3 (30.64 s): on "A-A" (32.16 s) the scope panel (recurring 4) draws `0xAA` as a gold square wave, one bit per step (*bit 7 first*); on "five-five." (33.52 s) `0x55` under it. On "mirror" (36.16 s) a dashed centre line runs between the two waves and each high on one meets a low on the other, column by column. On "change," (40.64 s) every edge on both waves pulses once.

---

## S2. Bitwise operators (~2.6 min) *[pp. 101–105]*

**S2.1: Logical or bitwise?**
- C's logical operators (`&&`, `||`, `!`) treat zero as false and anything else as true: in `a && b`, each side first collapses to a single true or false.
- The bitwise operators work on every bit separately: `0xF0 & 0xAA`, bits lined up in columns, each column answering on its own; the result is `0xA0`.
- Logical operators ask one question, zero or not; bitwise operators answer eight at once, one per column.

*Voiceover (recorded, F06, 38.72 s; cues s1 10.48 · s2 16.80 · s3 30.96):*
> C has two kinds of operators that sound alike. The logical ones, and, or and not, treat zero as false and anything else as true. {s1} So in a double-ampersand b, each side first collapses to a single true or false. {s2} The bitwise operators work on every bit separately. hex F-zero AND hex A-A: line the bits up in columns, and each column answers on its own. The result is hex A-zero. {s3} Logical operators ask one question: zero or not? Bitwise operators answer eight at once, one per column.

*Animation, slide S2-1 · Logical or bitwise?*
- On "logical" (3.52 s) the left half of the frame takes `&&`, `||`, `!`. On "zero" (7.04 s) a chip, `0 → false`; on "anything" (8.64 s) chips `1`, `7` and `0xA0`, each turning into *true*.
- s1 (10.48 s): on "double-ampersand" (11.12 s) `a && b` sets on the left with `a = 0xF0` and `b = 0xAA` under it; on "collapses" (13.84 s) each operand shrinks into one *true* chip; on "false." (15.68 s) the result, a single *true*.
- **The device: one key against a chord.** s2 (16.80 s): on the right, a short organ manual of eight keys (*illustration*), one key under each bit column. On "F-zero" (21.12 s) `1111 0000` sits above the keys; on "A-A:" (22.72 s) `1010 1010` under it. On "columns," (25.28 s) all eight keys go down together as one chord; on "answers" (26.72 s) each key answers for its own column, sounding gold only where both bits are 1. On "A-zero." (29.36 s) the result row reads `1010 0000` = `0xA0`.
- s3 (30.96 s): on "one" (32.24 s) the whole left-hand expression presses a single key, one note, *zero or not?*; on "eight" (36.64 s) the chord on the right sounds again, eight notes, *one per column*.

**S2.2: The four bitwise operators**
- AND: 1 only where both inputs are 1: `0x01 & 0x03 = 0x01`.
- OR: 1 where either is 1: `0x01 | 0x02 = 0x03`. XOR (exclusive or): 1 where exactly one is 1: `0x01 ^ 0x03 = 0x02`.
- NOT flips every bit: `~0x55 = 0xAA`. In C, NOT works on a whole `int`, so these are the low eight bits.
- Both, either, exactly one, flip.

*Voiceover (recorded, F07, 42.32 s; cues s1 4.56 · s2 12.88 · s3 19.92 · s4 29.20 · s5 39.28):*
> Here are the four bitwise operators, each with a one-word rule. {s1} AND: one only where both inputs are one. hex zero-one AND hex zero-three is hex zero-one. {s2} OR: one where either is one. hex zero-one OR hex zero-two is hex zero-three. {s3} XOR, exclusive or: one where exactly one is one. hex zero-one XOR hex zero-three is hex zero-two. {s4} NOT flips every bit: not hex five-five is hex A-A. In C, NOT works on a whole int, so these are the low eight bits. {s5} Both, either, exactly one, flip.

*Animation, slide S2-2 · The four bitwise operators*
- On "four" (0.56 s) four empty 2×2 tiles set in a row, headed `&`, `|`, `^`, `~`; each tile's cells stand for the input pairs `00`, `01`, `10`, `11`.
- **The device: four rule tiles that fill, then become a legend.** s1 (4.56 s): on "both" (6.64 s) the `&` tile fills only its `11` cell. On "zero-one" (8.72 s) two 8-bit rows, `0x01` over `0x03`, set under the tile; on "zero-one." (11.52 s) the result row reads `0x01`, and its one filled column points up at the tile's `11` cell.
- s2 (12.88 s): on "either" (14.32 s) the `|` tile fills three cells; on "zero-three." (18.64 s) `0x01 | 0x02` resolves to `0x03`.
- s3 (19.92 s): on "exactly" (22.76 s) the `^` tile fills `01` and `10` only; on "zero-two." (27.84 s) `0x01 ^ 0x03` resolves to `0x02`.
- s4 (29.20 s): on "flips" (29.76 s) the `~` tile (one input, `0` and `1`) swaps its two cells; on "A-A." (33.44 s) `0101 0101` turns into `1010 1010`. On "int," (36.56 s) the row grows to 32 cells, the upper 24 greyed; on "low" (37.84 s) a bracket marks the eight at the right, *(8 bits)*.
- s5 (39.28 s): the four tiles shrink into a legend strip along the bottom edge, one word under each as said: *both* on "Both," (39.28 s), *either* on "either," (39.92 s), *exactly one* on "exactly" (40.56 s), *flip* on "flip." (41.76 s).

**S2.3: XOR, at the movies**
- C has no logical XOR, no double caret (`^^`): one reason XOR is easy to forget.
- You and your nemesis might each go to the movies. Neither goes: no audience, the movie doesn't play. One of you goes: it plays. Both go: it doesn't (the theatre remembers last time).
- As a truth table: 0 and 0 give 0, exactly one input on gives 1, both on gives 0. As two circles: true in each on its own, false where they overlap, false outside. Exactly one.

*Voiceover (recorded, F08, 42.80 s; cues s1 12.32 · s2 16.52 · s3 21.12 · s4 26.00 · s5 34.56):*
> C has no logical XOR, no double caret, which is one reason XOR is easy to forget. Here's a way to remember it. You and your nemesis might each go to the movies. {s1} If neither goes, there's no audience: the movie doesn't play. {s2} If you go, it plays. If your nemesis goes, it plays. {s3} If you both go, it doesn't: the theatre remembers last time. {s4} As a truth table: zero and zero give zero, exactly one input on gives one, both on gives zero. {s5} Or as two circles: true in each on its own, false where they overlap, false outside. Exactly one.

*Animation, slide S2-3 · XOR, at the movies*
- On "XOR," (1.52 s) the legend's *exactly one* tile lifts out of its strip; on "caret," (3.36 s) a struck-through `^^` sets beside `&&` and `||`, *no logical XOR in C*. On "movies." (11.52 s) a flat cinema sets in: a screen, and in front of it two plain seat icons tagged *you* and *nemesis* (no figures).
- **The device: a screen that plays only for exactly one.** s1 (12.32 s): on "neither" (12.48 s) both seats stay empty; on "play." (15.68 s) the screen stays dark, `0 0 → 0`.
- s2 (16.52 s): on "you" (16.72 s) the *you* seat fills; on "plays." (17.60 s) the screen lights gold, `1 0 → 1`. On "nemesis" (18.84 s) the fill moves to the *nemesis* seat; on "plays." (20.32 s) lit again, `0 1 → 1`.
- s3 (21.12 s): on "both" (21.44 s) both seats fill; on "doesn't:" (22.56 s) the screen goes dark, `1 1 → 0`; on "remembers" (23.92 s) a small ✗ by the exit.
- s4 (26.00 s): on "truth" (26.40 s) the four screen states fold down into a 2×2 truth table, each cell keeping its screen's light. s5 (34.56 s): on "circles:" (35.36 s) the table redraws as two teal-outlined circles; on "true" (36.40 s) each crescent fills gold; on "overlap," (39.36 s) the lens where they overlap stays dark; on "outside." (40.96 s) the space outside stays dark too; on "Exactly" (42.08 s) the two gold crescents pulse once.

**S2.4: Pause: 0xAA ^ 0xF5**
- Pause beat: `0xAA` and `0xF5`, XORed together: what do you get, in hex?
- Column by column, mark where exactly one bit is set: `0101 1111`, `0x5F`.
- Wherever `0xF5` has a 1, the bit from `0xAA` flipped; wherever it has a 0, the bit came through untouched. That's how you toggle a bit.

*Voiceover (recorded, F09, 33.96 s; cues s1 12.28 · s2 12.28 · s3 22.20; gap 8.28–12.28 s):*
> Your turn. Here's hex A A, and hex F five. XOR them together. What do you get, in hex? {s1} <gap 4> {s2} Column by column, mark where exactly one bit is set: zero-one-zero-one, one-one-one-one. That's hex five-F. {s3} Look again. Wherever hex F-five has a one, the bit from hex A-A flipped. Wherever it has a zero, the bit came through untouched. That's how you toggle a bit.

*Animation, slide S2-4 · Pause: 0xAA ^ 0xF5*
- On "A" (1.92 s) the stop row (recurring 1) holds `1010 1010`, its knobs drawn out where the bits are 1, chip `0xAA`; on "five." (3.76 s) a second row sets under it, `1111 0101`, chip `0xF5`. On "XOR" (4.88 s) a `^` sets between them; on "hex?" (7.68 s) the question, *`0xAA ^ 0xF5` = ? (in hex)*.
- During the gap (8.28 to 12.28 s) everything holds still; the countdown ring (recurring 5) runs in the top-right corner, which is otherwise empty.
- s2 (12.28 s): on "Column" (12.28 s) a sweep moves across the columns; on "exactly" (14.32 s) the columns with exactly one 1 mark gold. On "zero-one-zero-one," (16.60 s) a result row fills its high nibble, `0101`; on "one-one-one-one." (18.52 s) its low nibble, `1111`; on "five-F." (21.00 s) the nibbles snap to **`0x5F`**.
- **The device: the mask's ones work the knobs.** s3 (22.20 s): the result row clears and the top row stands at `0xAA` again. On "one," (25.32 s) every 1 in the `0xF5` row pushes up into the knob above it; on "flipped." (27.64 s) those six knobs change over together, drawn-out knobs sliding home and pushed-in knobs drawing out. On "zero," (29.40 s) the two 0 positions, bits 3 and 1, push nothing; on "untouched." (31.08 s) their knobs take a small green ✓. On "toggle" (33.00 s) the row reads `0101 1111` and a caption sets: *a 1 flips, a 0 passes*.

---

## S3. Test, set, clear, toggle (~2.5 min) *[pp. 105–106]*

**S3.1: Test and set**
- Four things to do to one bit while leaving the others alone, on a register holding `0xAA`.
- Test bit 3: AND with a mask that has only bit 3 set, `0x08`: `test = register & 0x08;`. Every other column of the mask is 0, so those bits come out 0; only bit 3 survives. The result is `0x08`, not 1: it works in an `if`, which only checks zero against nonzero, but comparing it to 1 would be a bug.
- Set: `register |= 0x04;`. Bit 2 turns on (`0xAE`); where the mask is 0, OR keeps what was there, so the other seven bits don't move.

*Voiceover (recorded, F10, 43.92 s; cues s1 14.24 · s2 18.80 · s3 31.20 · s4 36.80):*
> Now four things you can do to one bit while leaving the others alone. Start with a register holding hex A-A. To test bit 3, AND it with a mask that has only bit 3 set: hex zero-eight. {s1} Every other column of the mask is zero, so those bits come out zero. {s2} Only bit 3 survives. The result is hex zero-eight, not one. That works in an if, which only checks zero against nonzero, but comparing it to one would be a bug. {s3} To set a bit, OR it in: register or-equals hex zero-four. {s4} Bit 2 turns on. Where the mask is zero, OR keeps what was there, so the other seven bits don't move.

*Animation, slide S3-1 · Test and set*
- On "four" (0.32 s) four verbs set as small headers along the top: *test · set · clear · toggle*. On "register" (5.04 s) the stop row (recurring 1) sets centre; on "A-A." (6.40 s) it holds `1010 1010`. On "test" (7.76 s) the code card (recurring 3) takes `test = register & 0x08;`, lilac gutter.
- **The device: the slider under the windchest.** On "mask" (10.04 s) a lilac slider strip slides in under the row, solid but for one hole (*illustration: an organ's slider lets wind reach a rank only through its holes*); on "set:" (11.76 s) the hole comes to rest under bit 3; on "zero-eight." (12.96 s) the strip takes its label, `0000 1000`.
- s1 (14.24 s): on "column" (14.80 s) gold wind rises from below against the strip; on "zero," (15.84 s) it stops under every solid column, and on "zero." (17.76 s) a result row fills with 0s in those seven places.
- s2 (18.80 s): on "survives." (19.68 s) the wind passes through the hole and bit 3's drawn-out knob carries through into the result row. On "zero-eight," (22.16 s) a result chip, `0x08`; on "one." (23.44 s) a struck-through chip beside it, `1`. On "if," (25.20 s) the line `if (test)` sets with a green ✓; on "bug." (30.24 s) `test == 1` sets under it with a red ✗.
- s3 (31.20 s): the slider withdraws. On "or-equals" (34.16 s) `register |= 0x04;` joins the code card. s4 (36.80 s): on "on." (37.92 s) bit 2's knob draws out and the chip reads `0xAE`; on "seven" (42.40 s) small green ✓s set over the other seven, *unchanged*.

**S3.2: Clear**
- Clearing takes one more step: `register &= ~0x08;`.
- Start with the mask, only bit 3. NOT flips it: every bit is 1 except bit 3, `0xF7` in eight bits.
- AND the register with that: every bit comes through except bit 3, which becomes 0. The register holds `0xA2`. This is the one people get wrong: flip the mask first, then AND.

*Voiceover (recorded, F11, 28.72 s; cues s1 5.76 · s2 8.80 · s3 15.60 · s4 23.92):*
> Clearing takes one more step: register and-equals not hex zero-eight. {s1} Start with the mask: only bit 3. {s2} NOT flips it: every bit is one except bit 3. hex F-seven, in eight bits. {s3} AND the register with that. Every bit comes through except bit 3, which becomes zero. The register holds hex A-two. {s4} This is the one people get wrong. Flip the mask first, then AND.

*Animation, slide S3-2 · Clear*
- On "register" (2.24 s) the code card takes `register &= ~0x08;`; the stop row holds `0xAA` again.
- s1 (5.76 s): on "mask:" (6.32 s) a mask row sets under the register, `0000 1000`, its one filled cell at bit 3.
- **The device: the mask's fill pours out of one cell into the other seven.** s2 (8.80 s): on "flips" (9.12 s) the lilac fill drains out of bit 3's cell and runs along the row's floor into the seven empty cells, filling each in turn; on "3." (12.00 s) bit 3 stands empty, `1111 0111`. On "F-seven," (13.36 s) a chip, `0xF7`; on "bits." (14.72 s) a tag, *(8 bits)*.
- s3 (15.60 s): on "AND" (15.60 s) the mask row rises against the register; on "through" (18.20 s) seven columns pass unchanged; on "zero." (20.32 s) bit 3's knob slides home. On "A-two." (22.72 s) the hex chip reads `0xA2`.
- s4 (23.92 s): on "Flip" (25.92 s) a numbered tag sets under the code line, *1. flip the mask (`~`)*; on "AND." (28.08 s) a second, *2. then AND (`&=`)*.

**S3.3: Toggle**
- Toggling is where XOR earns its place. The long way: test the bit; if it's set, clear it, otherwise set it: a branch and five lines.
  ```c
  test = register & bit;
  if (test) {                    // bit is set, need to clear it
      register = register & ~bit;
  } else {                       // bit is not set, need to set it
      register = register | bit;
  }
  ```
- The short way, one line: `register ^= 0x08;`. Bit 3 was 1, so XOR sees two ones and outputs 0; run it again and it comes back. The mask's other bits are 0, so nothing else changes.
- Five lines become one: XOR flips exactly the bits in the mask.

*Voiceover (recorded, F12, 33.04 s; cues s1 11.28 · s2 17.04 · s3 22.24 · s4 28.24):*
> Toggling is where XOR earns its place. The long way: test the bit; if it's set, clear it, otherwise set it. A branch and five lines. {s1} The short way is one line: register x-or-equals hex zero-eight. {s2} Bit 3 was one, so XOR sees two ones and outputs zero. {s3} Run it again, and it comes back. The mask's other bits are zero, so nothing else changes. {s4} Five lines become one. XOR flips exactly the bits in the mask.

*Animation, slide S3-3 · Toggle*
- On "long" (3.64 s) the five-line toggle sets on the code card, comments on the `if` and `else` lines. On "test" (4.64 s) its first line lights; on "set," (6.08 s) a branch arrow forks from `if (test)`; on "clear" (6.76 s) the left fork lights, on "otherwise" (7.52 s) the right. On "five" (9.92 s) a bracket down the card's edge counts *5 lines*.
- **The device: a reversible piston.** s1 (11.28 s): on "one" (12.32 s) the five-line card shrinks into a corner and a single round piston sets under the stop row (*illustration: an organ's reversible piston turns one stop on, then off, at each press*), engraved `^= 0x08` and wired to bit 3's knob alone. On "x-or-equals" (14.08 s) `register ^= 0x08;` sets on the code card.
- s2 (17.04 s): on "one," (17.84 s) the piston presses in; on "zero." (21.36 s) bit 3's knob slides home, and the chip reads `0xA2`.
- s3 (22.24 s): on "again," (22.56 s) the piston presses again; on "back." (23.68 s) the knob draws out, `0xAA`. On "nothing" (26.72 s) the other seven knobs pulse green once, unmoved.
- s4 (28.24 s): on "Five" (28.24 s) the five-line card in the corner and the one-line card sit side by side, *5 → 1*; on "mask." (32.40 s) the wire from the piston to bit 3 glows.

**S3.4: Pause: three lines on 0xAA**
- Pause beat: the register starts at `0xAA`. Set with `|= 0x04`, clear with `&= ~0x08`, toggle with `^= 0x01`. What does it hold at the end?
  ```c
  register |= 0x04;
  register &= ~0x08;
  register ^= 0x01;
  ```
- `|= 0x04` sets bit 2: `0xAE`. `&= ~0x08` clears bit 3: `0xA6`. `^= 0x01` toggles bit 0, which was 0: `0xA7`.
- Three operations, three bits; bits 7, 6, 5, 4 and 1 never moved. That's the whole job.

*Voiceover (recorded, F13, 46.03 s; cues s1 20.51 · s2 20.51 · s3 25.71 · s4 31.39 · s5 38.03; gap 16.51–20.51 s):*
> Your turn again. The register starts at hex A A. Set with or-equals hex zero-four, clear with and-equals not hex zero-eight, toggle with x-or-equals hex zero-one. What does it hold at the end? {s1} <gap 4> {s2} or-equals hex zero-four sets bit 2: hex A-E. {s3} and-equals not hex zero-eight clears bit 3: hex A-six. {s4} x-or-equals hex zero-one toggles bit 0, which was zero: hex A-seven. {s5} Three operations, three bits, and bits 7, 6, 5, 4 and 1 never moved. That's the whole job.

*Animation, slide S3-4 · Pause: three lines on 0xAA*
- On "A" (3.12 s) the stop row sits at `1010 1010`, chip `0xAA`. The three lines set on the code card as they are said: `register |= 0x04;` on "Set" (4.40 s), `register &= ~0x08;` on "clear" (7.60 s), `register ^= 0x01;` on "toggle" (11.20 s). On "end?" (15.92 s) the question: *What does it hold at the end?*
- During the gap (16.51 to 20.51 s) nothing moves; the countdown ring runs in the top-right corner.
- **The device: a sequencer stepping through three registrations.** At the row's left end a small stepper window (*illustration: an organ console's sequencer steps from one stored registration to the next*) has shown `0` since the question. s2 (20.51 s): on "sets" (22.59 s) it steps to `1`, the first code line lights and bit 2's knob draws out; on "A-E." (24.51 s) the chip reads `0xAE`.
- s3 (25.71 s): on "clears" (28.11 s) the stepper reads `2`, line 2 lights and bit 3's knob slides home; on "A-six." (30.11 s) `0xA6`.
- s4 (31.39 s): on "toggles" (33.71 s) the stepper reads `3`, line 3 lights and bit 0's knob draws out; on "A-seven." (36.75 s) **`0xA7`**.
- s5 (38.03 s): the five untouched knobs pulse green one by one, on "7," (40.67 s), "6," (41.39 s), "5," (41.99 s), "4" (42.55 s) and "1" (42.99 s); on "never" (43.55 s) a green bracket spans them, *never moved*.

---

## S4. Making the pin an output (~2.9 min) *[pp. 105–108]*

**S4.1: Driving a pin: two steps**
- Most processors have pins that software can read, as inputs, or drive, as outputs. They're called I/O pins, GPIO, DIO, or occasionally GIO: the same thing.
- Driving an LED takes two steps: 1. make the pin an output; 2. drive it high for on, low for off.
- An LED can also be wired to light when the pin is low (inverted logic). Here, high means on.

*Voiceover (recorded, F14, 36.16 s; cues s1 8.88 · s2 16.24 · s3 21.84 · s4 25.76):*
> Back to the L-E-D. Most processors have pins that software can read, as inputs, or drive, as outputs. {s1} They're called I-O pins, G-P-I-O, D-I-O, or occasionally G-I-O. Same thing. {s2} Driving an L-E-D takes two steps. First, make the pin an output. {s3} Then drive it high for on, and low for off. {s4} An L-E-D can also be wired to light when the pin is low: inverted logic, a classic trap that comes back below. Here, high means on.

*Animation, slide S4-1 · Driving a pin: two steps*
- On "L-E-D." (0.80 s) the board (recurring 2) returns large, the LED dark on its pin. On "read," (4.96 s) a two-headed arrow sets on the pin and its inward head lights; on "drive," (6.88 s) its outward head lights.
- s1 (8.88 s): name tags set round the pin as said: *I/O pin* on "I-O" (9.52 s), *GPIO* on "G-P-I-O," (10.96 s), *DIO* on "D-I-O," (12.16 s), *GIO* on "G-I-O." (14.08 s). On "Same" (15.12 s) the four tags slide together and stack into one.
- **The device: the pin's two-way arrow trimmed to one way.** s2 (16.24 s): on "two" (18.08 s) two numbered steps set at the right. On "output." (20.88 s) step 1 lights and the arrow's inward head shrinks away, leaving one head pointing out of the chip.
- s3 (21.84 s): on "high" (22.64 s) step 2 lights; a gold level bar beside the pin fills to the top and the LED lights. On "low" (24.16 s) the bar drains and the LED goes dark.
- s4 (25.76 s): on "low:" (28.96 s) a small grey inset shows an LED wired the other way round, tagged *inverted logic*; on "trap" (31.76 s) the inset dims to a corner bookmark. On "high" (34.56 s) the main LED lights again, *here: high = on*.

**S4.2: Reading the schematic**
- To find the pin, read the schematic: the processor as a box with twelve pins. Numbers outside say where each pin sits on the package; names inside say what it does.
- The LED hangs off pin 10, then through a 1 kΩ resistor to ground: the pin drives high to light it.
- The software needs the name, not the number: `SCLK/IO1_2`. The name is shared: SCLK is the SPI clock, another peripheral that can use this pin; `IO1_2` means port 1, pin 2. The manual says which is the default; assume plain I/O.
- Port 1 also has pins 0 and 1, so counting starts at 0: pin 2 ⇒ bit 2 ⇒ `1 << 2` ⇒ `0x04`.

*Voiceover (recorded, F15, 55.76 s; cues s1 12.64 · s2 20.96 · s3 29.68 · s4 45.20):*
> To find the pin, read the schematic. Here's the processor as a box with twelve pins. The numbers outside say where each pin sits on the package; the names inside say what it does. {s1} The L-E-D hangs off pin 10, then through a one-kilohm resistor to ground. So the pin drives high to light it. {s2} The software doesn't care about the number 10. It needs the name: S-C-L-K slash I-O-one-two. {s3} That name is shared. S-C-L-K is the S-P-I clock, another peripheral that can use this pin. I-O-one-two means port 1, pin 2. The manual says which is the default; assume plain I-O. {s4} Port 1 also has pins zero and one, so counting starts at zero. Pin 2 means bit 2: one shifted left by two, hex zero-four.

*Animation, slide S4-2 · Reading the schematic*
- On "schematic." (1.60 s) the schematic redraws (the source's figure, redrawn): on "box" (4.24 s) a slate rectangle; on "twelve" (4.88 s) six copper stubs on each side. On "outside" (7.04 s) the numbers 1–12 set outside the box; on "inside" (10.48 s) the names inside: `VCC`, `IO1_0/MOSI`, `RESET`, `IO1_1/MISO`, `IO2_0/ADC0`, `GND` down the left (pins 1–6), and `ADC3/IO2_3`, `IO1_3`, `SCLK/IO1_2`, `ADC2/IO2_2`, `AREF`, `ADC1/IO2_1` down the right (pins 12–7).
- s1 (12.64 s): on "hangs" (13.52 s) a trace grows from pin 10 to an LED symbol, anode at the top; on "one-kilohm" (15.84 s) a 1 kΩ zigzag; on "ground." (17.36 s) a ground symbol. On "high" (19.36 s) the trace turns gold and the LED's two small light arrows draw.
- **The device: the name lifted out of the box and split at its slash.** s2 (20.96 s): the camera pushes in on pin 10. On "number" (22.40 s) the outside `10` greys, *where it sits on the package*; on "name:" (24.16 s) the inside label `SCLK/IO1_2` lifts off the box and floats free in lilac, *what the software calls it*.
- s3 (29.68 s): on "shared." (30.48 s) the floating label splits at the slash. On "clock," (34.24 s) `SCLK` drifts left, dimmed, to a small teal block, *SPI: another peripheral on this pin*. On "port" (39.20 s) `IO1_2` breaks into a chip `port 1`, and on "2." (40.24 s) a chip `pin 2`. On "default;" (42.60 s) a small tag between the halves, *default: see the manual*; on "plain" (43.68 s) `IO1_2` brightens.
- s4 (45.20 s): on "zero" (46.88 s) and "one," (47.52 s) faint labels `IO1_0` and `IO1_1` set beside the `pin 2` chip, and on "starts" (48.88 s) all three take numbers, *0, 1, 2*. On "bit" (51.52 s) the `pin 2` chip drops onto the stop row (recurring 1) and fills bit 2; on "zero-four." (54.88 s) the row's chip reads `0x04`, and the chain stays on screen: *pin 2 ⇒ bit 2 ⇒ 0x04*.

**S4.3: Finding the direction register**
- Find the register that makes the pin an output: look in the manual under I/O configuration or I/O ports, or search for the word *direction*.
- You could write straight to the address, `*((int*)0x0070C1) |= (1 << 2);`. Please don't.
- Use the vendor's header, or write one, so registers read like variables. MSP430 (16-bit): `P1DIR |= BIT2; // set IO1_2 to be an output`. ATtiny (8-bit): `DDRB |= 0x4; // set IOB_2 to be an output`. A different name, the same bit.
- A 32-bit STM32 is different: it packs four configuration bits per pin, so pin 2's setting is a field, bits 8 to 11, not one bit (shown as a note, not code). One idea: a register says which way the pin points.

*Voiceover (recorded, F16, 53.20 s; cues s1 10.48 · s2 17.04 · s3 27.92 · s4 36.00 · s5 47.04):*
> Next, find the register that makes the pin an output. Look in the manual under I-O configuration or I-O ports, or search for the word direction. {s1} You could write straight to the address: cast it to a pointer and OR in bit 2. Please don't. {s2} Use the vendor's header, or write one, so registers read like variables. On a sixteen-bit M-S-P four-thirty: P-one-dir or-equals bit two. {s3} On an eight-bit A-T-tiny: D-D-R-B or-equals hex four. A different name, the same bit. {s4} A thirty-two-bit S-T-M thirty-two is different: it packs four configuration bits per pin, so pin 2's setting is a field, bits 8 to 11, not one bit. {s5} Different names, different widths, one idea: a register says which way the pin points.

*Animation, slide S4-3 · Finding the direction register*
- **The device: the manual's pages turned to the word; `pageTurn`, the video's only one.** On "manual" (4.24 s) a slate manual lies open at a contents page (*illustration*) listing *I/O configuration* and *I/O ports*. On "configuration" (5.52 s) the right-hand page takes the `pageTurn` curl from its lower corner and turns over; on "ports," (7.28 s) the next page turns; on "direction." (9.20 s) the turning stops at a page where one word lights lilac, **direction**. The effect runs from about 5.5 to 9.6 s, on the page layer only.
- s1 (10.48 s): on "address:" (11.68 s) `*((int*)0x0070C1) |= (1 << 2);` sets on the code card; on "pointer" (13.60 s) its cast underlines; on "don't." (16.24 s) a red ✗ sets beside it, *please don't*, and the line dims.
- s2 (17.04 s): on "header," (17.92 s) a teal header strip sets above the card; on "variables." (20.72 s) the register names under it set like variable names. On "P-one-dir" (24.84 s) `P1DIR |= BIT2; // set IO1_2 to be an output` sets, tagged *MSP430 · 16-bit*; on "two." (27.12 s) a 16-cell row under it fills bit 2.
- s3 (27.92 s): on "D-D-R-B" (30.08 s) `DDRB |= 0x4; // set IOB_2 to be an output` sets, tagged *ATtiny · 8-bit*; on "four." (32.56 s) its 8-cell row fills bit 2. On "same" (34.84 s) a lilac line joins the two bit-2 cells.
- s4 (36.00 s): on "S-T-M" (37.04 s) a third slot, tagged *STM32 · 32-bit*, holds a note instead of code; on "packs" (39.48 s) a wide row groups its cells in fours; on "field," (43.60 s) a bracket spans bits 8 to 11, *pin 2's field*; on "not" (45.68 s) the note reads *a 4-bit field per pin, not one bit*.
- s5 (47.04 s): on "points." (52.40 s) the board's pin (recurring 2), small under the three slots, shows its outward arrow once.

**S4.4: Read, modify, write**
- That `|=` looks like one operation, but it's three: read the register into the processor; modify the copy (OR in bit 2); write it back.
- Suppose an interrupt handler runs between the read and the write and sets bit 5 of the same register: our write lands with the old copy, and bit 5 is wiped out.
- So a read-modify-write must be atomic: nothing may happen between the read and the write.

*Voiceover (recorded, F17, 26.80 s; cues s1 4.96 · s2 7.36 · s3 10.72 · s4 16.48 · s5 20.88):*
> That or-equals looks like one operation, but it's three. {s1} Read the register into the processor. {s2} Modify the copy: OR in bit 2. {s3} Now suppose an interrupt handler runs right here, and sets bit 5 of the same register. {s4} Our write lands with the old copy, and bit 5 is wiped out. {s5} So a read-modify-write must be atomic: nothing may happen between the read and the write.

*Animation, slide S4-4 · Read, modify, write*
- On "or-equals" (0.40 s) `P1DIR |= BIT2;` sits on the code card; on "three." (4.12 s) it unpacks into three gold ticks on a timeline, *read · modify · write*.
- **The device: the combination action writes back its stored copy over a stop pulled in between.** s1 (4.96 s): on "Read" (4.96 s) a piston's memory panel (*illustration: an organ's combination action stores a set of stops and sets them all at once when its piston is pressed*) copies the stop row (recurring 1), `0000 0000`, into its memory. s2 (7.36 s): on "copy:" (7.92 s) the copy is edited in the memory, and on "2." (9.76 s) its bit 2 fills; the real row hasn't changed.
- s3 (10.72 s): on "interrupt" (11.52 s) a rose bolt drops onto the timeline between *modify* and *write*; on "sets" (13.92 s) the real row's bit 5 knob draws out in rose, and on "5" (14.48 s) it takes a tag, *ISR*.
- s4 (16.48 s): on "write" (16.80 s) the piston presses; on "lands" (17.20 s) every knob snaps to the stored copy at once: bit 2 draws out, and on "wiped" (19.68 s) bit 5's knob is shoved home, a red ✗ on it.
- s5 (20.88 s): on "atomic:" (23.12 s) a bracket closes over the timeline from *read* to *write*, *atomic*; on "between" (25.16 s) the rose bolt, dropped again, glances off the bracket and waits outside it.

---

## S5. On, off, blink (~2.1 min) *[pp. 109–110]*

**S5.1: Turning it on**
- Turning the LED on is the same pattern, on the output register:
  ```c
  GPIOA->ODR |= (1 << 2);   // IOA_2 high   (STM32F103)
  P1OUT |= BIT2;            // IO1_2 high   (MSP430)
  PORTB |= 0x4;             // IOB_2 high   (ATtiny)
  ```
- Each chip has two registers for this pin, one for direction and one for output, and both times it's bit 2.

*Voiceover (recorded, F18, 33.28 s; cues s1 5.12 · s2 14.88 · s3 20.96 · s4 26.00):*
> Turning the L-E-D on is the same pattern, on the output register. {s1} On the S-T-M thirty-two: G-P-I-O-A arrow O-D-R or-equals (1 shifted left by 2). {s2} On the M-S-P four-thirty: P-one-out or-equals bit two. {s3} On the A-T-tiny: port B or-equals hex four. {s4} So each chip has two registers for this pin, one for direction and one for output, and both times it's bit 2.

*Animation, slide S5-1 · Turning it on*
- **The device: one console, two jambs, re-engraved for each chip.** On "same" (2.24 s) a console outline sets (*illustration*): a left stop jamb tagged *direction*, a right jamb tagged *output*, and the board (recurring 2) with its LED between them. On "output" (3.60 s) the right jamb lights.
- s1 (5.12 s): on "S-T-M" (5.52 s) the jambs take the STM32's engravings: left `GPIOA->CRL`, with pin 2's place drawn as a group of four knobs (*a field*), right `GPIOA->ODR`. On "O-D-R" (10.48 s) the line `GPIOA->ODR |= (1 << 2); // IOA_2 high` sets; on "2)." (13.92 s) the right jamb's bit 2 knob draws out and the LED lights.
- s2 (14.88 s): on "M-S-P" (15.20 s) the engravings change to `P1DIR` and `P1OUT`, and the LED resets dark. On "P-one-out" (17.20 s) `P1OUT |= BIT2; // IO1_2 high` sets; on "two." (20.00 s) bit 2 on the right jamb draws out and the LED lights.
- s3 (20.96 s): on "A-T-tiny:" (21.28 s) the engravings change to `DDRB` and `PORTB`; on "port" (22.88 s) `PORTB |= 0x4; // IOB_2 high` sets; on "four." (24.80 s) bit 2 draws out and the LED lights.
- s4 (26.00 s): on "two" (27.12 s) both jambs light together; on "direction" (29.60 s) the left jamb's bit 2 shows drawn, on "output," (30.72 s) the right's; on "2." (32.96 s) a lilac line runs across the console between the two bit-2 knobs.

**S5.2: Where GPIOA comes from**
- A name like `GPIOA` comes from the vendor's header, where a few defines build the address:
  ```c
  #define PERIPH_BASE      0x40000000UL
  #define APB2PERIPH_BASE  (PERIPH_BASE + 0x00010000UL)
  #define GPIOA_BASE       (APB2PERIPH_BASE + 0x00000800UL)
  #define GPIOA            ((GPIO_TypeDef *)GPIOA_BASE)
  ```
- Added up, GPIOA's registers start at `0x40010800`. `GPIOA` is that address cast to a pointer to a struct that lays out the port's registers in order, four bytes each: `CRL`, `CRH`, `IDR`, `ODR`, and three more (`BSRR`, `BRR`, `LCKR`). Grouping them lets you treat one port like another.
- `->ODR` is twelve bytes in: `0x4001080C`. A name is an address with a struct laid over it, and the header does the arithmetic; a hardcoded address is the same thing minus the names.

*Voiceover (recorded, F19, 50.56 s; cues s1 8.16 · s2 15.52 · s3 34.32 · s4 41.84):*
> Where does a name like G-P-I-O-A come from? The vendor's header. A few defines build the address. {s1} Add them up, and G-P-I-O-A's registers start at hex four-zero-zero-one, zero-eight-zero-zero. {s2} G-P-I-O-A is that address, cast to a pointer to a struct. The struct lays out the port's registers in order, four bytes each: C-R-L, C-R-H, I-D-R, O-D-R, and three more. Grouping them lets you treat one port like another. {s3} So arrow O-D-R is twelve bytes in: hex four-zero-zero-one, zero-eight-zero-C. {s4} A name is just an address with a struct laid over it, and the header does the arithmetic. A hardcoded address is the same thing, minus the names.

*Animation, slide S5-2 · Where GPIOA comes from*
- On "header." (5.00 s) the four defines set on a teal-gutter code card at the left. On "address." (7.40 s) a long address line runs across the lower half of the frame, `0x00000000` at its left end.
- **The device: zooming along the address line, then a struct template laid on memory.** s1 (8.16 s): on "Add" (8.16 s) a marker jumps to `0x40000000`, *PERIPH_BASE*, and the camera zooms in round it; on "G-P-I-O-A's" (9.20 s) it hops `+0x10000`, *APB2PERIPH_BASE*, and zooms again; on "registers" (10.32 s) it hops `+0x800` and zooms a third time. On "four-zero-zero-one," (11.84 s) the marker's tag reads `0x40010800`; on "zero-eight-zero-zero." (13.52 s) `GPIOA_BASE` lights on the card.
- s2 (15.52 s): at this scale the line has become a strip of memory bytes. On "pointer" (18.52 s) a transparent template, `GPIO_TypeDef`, slides down onto the strip at the marker; on "struct." (18.96 s) its outline snaps to the bytes. On "four" (22.80 s) it divides every four bytes, and the slot names set as said: `CRL` on "C-R-L," (24.24 s), `CRH` on "C-R-H," (25.76 s), `IDR` on "I-D-R," (27.12 s), `ODR` on "O-D-R," (28.64 s), and `BSRR`, `BRR`, `LCKR` together on "three" (30.32 s). On "another." (33.44 s) a ghost copy of the template slides onto another stretch of the strip, *same layout, another port*.
- s3 (34.32 s): on "O-D-R" (35.20 s) offsets set over the first slots, `+0x00`, `+0x04`, `+0x08`, `+0x0C`; on "twelve" (36.40 s) a bracket spans the first twelve bytes; on "zero-eight-zero-C." (39.68 s) the `ODR` slot's address reads `0x4001080C`.
- s4 (41.84 s): on "laid" (44.12 s) the template lifts slightly and settles again; on "arithmetic." (45.92 s) the defines' sum flashes on the card. On "hardcoded" (47.12 s) the template fades and the bare address `0x4001080C` stays on the bare strip; on "names." (49.84 s) the slot names are gone with it.

**S5.3: Off, and blink**
- Off is a clear with the same mask:
  ```c
  GPIOA->ODR &= ~(1 << 2);  // IOA_2 low
  P1OUT &= ~(BIT2);
  PORTB &= ~0x4;
  ```
  Bit 2 empties and the LED goes dark.
- Blink: set the direction once, then loop forever: on, wait, off, wait the same. On a scope the pin is a square wave, high for one wait, low for the next.
- Make the wait too short, and the wave squeezes faster than the eye can follow: the LED doesn't blink, it just looks dim.
- The delay needs at least tens of thousands of cycles. For example: at 1 MHz, 50,000 cycles is 50 ms, a quick flicker; a calm half-second on, half-second off takes 500,000.

*Voiceover (recorded, F20, 44.40 s; cues s1 5.12 · s2 8.48 · s3 16.32 · s4 22.00 · s5 30.00):*
> Off is a clear with the same mask: and-equals NOT bit 2. {s1} Bit 2 empties, and the L-E-D goes dark. {s2} Now blink. Set the direction once, then loop forever: on, wait, off, wait the same. {s3} On a scope, the pin is a square wave: high for one wait, low for the next. {s4} Make the wait too short, and the wave squeezes faster than your eye can follow. The L-E-D doesn't blink; it just looks dim. {s5} The delay needs at least tens of thousands of cycles. For example, at 1 megahertz, fifty thousand cycles is 50 milliseconds, a quick flicker. A calm half-second on, half-second off takes five hundred thousand.

*Animation, slide S5-3 · Off, and blink*
- On "mask:" (1.76 s) the three off lines set on the code card, the STM32 comment reading `// IOA_2 low`. s1 (5.12 s): on "empties," (5.68 s) bit 2 of the stop row (recurring 1) slides home; on "dark." (7.60 s) the board's LED (recurring 2) goes dark.
- s2 (8.48 s): on "direction" (10.08 s) a blue box, *set direction*, sets once at the left; on "loop" (11.52 s) a ring of four blue steps draws beside it, lighting as said: *on* on "on," (12.80 s), *wait* on "wait," (13.44 s), *off* on "off," (14.24 s), *wait* on "wait" (14.96 s).
- s3 (16.32 s): on "scope," (16.56 s) the scope panel (recurring 4) opens; on "square" (18.08 s) the pin draws a gold square wave; on "high" (19.32 s) its high half takes the label *wait*, and on "low" (20.48 s) its low half the second.
- **The device: the LED dimming into a halftone; `halftone`, the video's only one.** s4 (22.00 s): under the scope a rate knob tagged *delay* (*illustration: like an organ tremulant's rate knob*) turns down on "short," (22.88 s); on "squeezes" (24.08 s) the wave compresses into a gold blur. On "doesn't" (27.36 s) the LED's glow breaks into a `halftone` of gold dots, which shrink to about half size by "dim." (29.12 s): the eye's average of on and off. The effect holds about two seconds and fades out.
- s5 (30.00 s): on "thousands" (31.84 s) the knob turns back up and the wave widens. A gold sum builds under the scope, *for example*: `1 MHz` on "megahertz," (34.72 s); on "fifty" (35.60 s) `50,000 cycles = 50 ms`, with the wave drawn at that period, *a quick flicker*. On "half-second" (40.32 s) the wave stretches to half a second high, half a second low; on "thousand." (43.68 s) `1 MHz × 0.5 s = 500,000 cycles`.

---

## S6. When the LED won't light (~2.3 min) *[pp. 110–111]*

**S6.1: When the LED won't light**
- The LED won't light. With a JTAG debugger you'd step through and look; without one, work by elimination, cheapest question first.
- 1. Check your math: typos in hex and shifts are among the hardest bugs to see (a shift by three when you meant two lights the wrong bit). Check it's the right pin on the schematic, and that the board has power.
- 2. Is the pin shared? If an alternate function, like the SPI clock, is switched on in a configuration register, the pin isn't plain I/O.
- 3. Does the pin need more setup? A power control, or a feature on by default (don't make it an interrupt by accident). Low-power parts may keep subsystems off; clocks may need configuring. Compare with the vendor's examples.

*Voiceover (recorded, F21, 51.76 s; cues s1 10.24 · s2 25.92 · s3 36.64):*
> The L-E-D won't light. With a jay-tag debugger you'd step through and look. Without one, work by elimination, cheapest question first. {s1} One: check your math. Typos in hex and shifts are among the hardest bugs to see: a shift by three when you meant two lights the wrong bit. Check it's the right pin on the schematic, and that the board has power. You'd be surprised. {s2} Two: is the pin shared? If an alternate function, like the S-P-I clock, is switched on in a configuration register, the pin isn't plain I-O. {s3} Three: does the pin need more setup? A power control, or a feature that's on by default: don't make it an interrupt by accident. Low-power parts may keep subsystems off, and clocks may need configuring. Compare with the vendor's examples.

*Animation, slide S6-1 · When the LED won't light*
- On "light." (1.28 s) the board (recurring 2) sits with its LED dark. On "jay-tag" (2.48 s) a small debugger probe touches the board and lifts away, greyed, *no debugger*. On "elimination," (6.84 s) six numbered slots set down the right edge, empty; on "cheapest" (7.92 s) a thin arrow runs down beside them, *cheapest first*.
- s1 (10.24 s): on "math." (11.52 s) slot 1 lights. On "shift" (16.56 s) the code card shows `1 << 3`, and one lilac cell lights in the stop row (recurring 1) at bit 3; on "two" (18.08 s) the `3` is corrected to `2`, and on "wrong" (18.96 s) the lit cell steps one place right, to bit 2. On "schematic," (21.48 s) a small tag, *pin 10 = IO1_2 ✓*.
- **`exposure`, the video's only one.** On "power." (23.52 s) the board layer drops to about −3 stops of `exposure`, unpowered and barely there, beside an unplugged plug; on "surprised." (24.40 s) the plug seats and the exposure rises back to 0 over about a second.
- **The device: one tilting tablet per configuration check** (*illustration: the coupler tablets above an organ's keys, each setting what a key also drives*). s2 (25.92 s): on "shared?" (27.52 s) slot 2 lights and a tablet sets over the pin, its two ends marked *SCLK (SPI)* and *I/O*; on "switched" (31.44 s) it tips to *SCLK*, and on "plain" (34.80 s) it tips back to *I/O*.
- s3 (36.64 s): on "setup?" (38.72 s) slot 3 lights. Tablets set beside the first as named and tip to their working side: *power control: on* on "power" (39.52 s), *interrupt: off* on "interrupt" (43.60 s), *subsystem: on* on "subsystems" (46.64 s), *clock: on* on "clocks" (48.08 s). On "vendor's" (50.72 s) a small vendor-example card slides in under the tablets and its settings line up with them, row for row.

**S6.2: Still dark: code, wiring, parts**
- 4. Is your code even running? Bump a version number on a debug serial port, and check the build targets the right processor. Then strip it down: drop unneeded peripheral setup, and turn off interrupts, asserts and the watchdog.
- 5. Inverted logic: its own picture comes next.
- 6. The hardware: is the LED on the pin you think? Try several boards, in case of assembly defects. LEDs go in backwards easily. The pin may not supply enough current: check the datasheet. Look for broken parts, or shorted pins.
- Still dark? Ask for help, or get out the multimeter or the scope.

*Voiceover (recorded, F22, 41.44 s; cues s1 16.00 · s2 20.88 · s3 37.44):*
> Four: is your code even running? Bump a version number on a debug serial port, and check the build targets the right processor. Then strip it down: drop unneeded peripheral setup, and turn off interrupts, asserts and the watchdog. {s1} Five: inverted logic. That gets its own picture in a moment. {s2} Six: the hardware. Is the L-E-D on the pin you think? Try several boards, in case of assembly defects. L-E-Ds go in backwards easily. The pin may not supply enough current; check the datasheet. Look for broken parts, or shorted pins. {s3} Still dark? Ask for help, or get out the multimeter or the scope.

*Animation, slide S6-2 · Still dark: code, wiring, parts*
- Callback: the six slots of S6-1 stay down the right edge. On "running?" (2.00 s) slot 4 lights. On "version" (3.40 s) a small serial terminal sets below the board showing `fw v1.0.3` (*for example*); on "port," (5.12 s) it prints `fw v1.0.4`: the new build is running. On "processor." (7.28 s) a build tag beside it, *target: this chip ✓*.
- **The device: a general cancel.** On "strip" (8.88 s) a row of stop knobs for the setup sets above the code card, all drawn out (*illustration: an organ's general cancel pushes every stop home at once*): *peripherals*, *interrupts*, *asserts*, *watchdog*, *LED pin*. On "turn" (12.24 s) a general-cancel piston presses, and every knob but *LED pin* slides home together; on "watchdog." (14.24 s) the last of them lands.
- s1 (16.00 s): on "Five:" (16.00 s) slot 5 lights with a small bookmark, *inverted logic: next*.
- s2 (20.88 s): on "hardware." (22.00 s) slot 6 lights. On "think?" (24.32 s) a dotted line follows the trace from the pin to the LED it should reach. On "several" (25.20 s) the board becomes three boards in a row; on "backwards" (29.20 s) one board's LED turns round, its flat side the wrong way, with a red ✗; on "current;" (32.40 s) a small current gauge on the second reads low, *check the datasheet*; on "shorted" (35.92 s) a solder blob bridges two pins on the third.
- s3 (37.44 s): on "help," (38.96 s) a plain question tag; on "multimeter" (40.08 s) a multimeter icon, and on "scope." (41.20 s) the scope panel (recurring 4) sets beside it.

**S6.3: Inverted logic**
- Left: the pin drives the LED's anode, through a resistor to ground: the pin sources current. Write a 1, current flows out of the pin, and the LED lights.
- Right: the anode goes to the supply, and the cathode comes back into the pin: the pin sinks current. Many pins can sink more than they source, so this wiring is common. Writing a 0 turns it on.
- The same line, `P1OUT |= BIT2;`, lights the left LED and turns the right one off: you turned it on by turning it off. Check the schematic before you check your sanity.

*Voiceover (recorded, F23, 41.84 s; cues s1 9.64 · s2 14.48 · s3 28.80 · s4 39.12):*
> Here's inverted logic. On the left, the pin drives the L-E-D's anode, through a resistor to ground. The pin sources current. {s1} Write a one, current flows out of the pin, and the L-E-D lights. {s2} On the right, the anode goes to the supply, and the cathode comes back into the pin. Now the pin sinks current, and many pins can sink more than they source, so this wiring is common. Writing a zero turns it on. {s3} So the same line, P-one-out or-equals bit two, lights the left L-E-D and turns the right one off. You turned it on by turning it off. {s4} Check the schematic before you check your sanity.

*Animation, slide S6-3 · Inverted logic*
- **The device: voltage drawn as height; an LED lights only when its two ends sit at different heights.** On "inverted" (0.44 s) two small circuits set side by side, each against a gold height scale from 0 V at the bottom to 3V3 at the top (*illustration*).
- On "left," (2.24 s) the left circuit builds: the pin on "pin" (3.04 s), the LED's anode at the pin's end on "anode," (4.56 s), the resistor down to a ground symbol at 0 V on "ground." (6.64 s). On "sources" (8.08 s) a tag, *pin sources current*.
- s1 (9.64 s): on "one," (10.08 s) the pin's end rises on the scale to 3V3; on "flows" (11.24 s) a gold bar fills the height difference across the LED; on "lights." (13.36 s) the left LED lights.
- s2 (14.48 s): on "right," (14.88 s) the right circuit builds: the anode pinned at 3V3 on "supply," (16.48 s), the cathode down to the pin on "cathode" (17.56 s). On "sinks" (20.80 s) a tag, *pin sinks current*; on "more" (23.20 s) a small pair of bars, *sink > source*; on "common." (25.44 s) a tag, *common*. On "zero" (26.96 s) the pin's end drops to 0 V; on "on." (28.00 s) a height difference opens across the right LED and it lights.
- s3 (28.80 s): on "P-one-out" (30.08 s) the code card shows `P1OUT |= BIT2;` under both circuits. On "lights" (32.96 s) both pins rise to 3V3 and the left LED lights; on "off." (35.68 s) the right LED's two ends now sit level, no difference across it, and it goes dark. On "turned" (36.68 s) a caption: *you turned it on by turning it off*.
- s4 (39.12 s): on "schematic" (39.44 s) the right circuit's wiring outlines itself in lilac, *read this first*.

---

## S7. The pin moves (~1.9 min) *[pp. 111–112]*

**S7.1: The LED moved**
- Marketing liked the prototype, with its LED on pin 10.
- The design moves to a real printed circuit board, and on the way the LED moved, to pin 11, `IO1_3`.
- Both boards must keep working. With one LED that's trivial; in a larger system pins get scrambled to make room for features, and code that names pins everywhere must change everywhere.

*Voiceover (recorded, F24, 26.32 s; cues s1 5.52 · s2 8.88 · s3 14.00):*
> Good news: marketing liked the prototype, with its L-E-D on pin 10. {s1} Now the design moves to a real printed circuit board. {s2} And on the way, the L-E-D moved, to pin 11, I-O-one-three. {s3} Both boards must keep working. With one L-E-D that's trivial, but in a larger system pins get scrambled to make room for features, and code that names pins everywhere must change everywhere.

*Animation, slide S7-1 · The LED moved*
- On "prototype," (2.08 s) the schematic of S4-2 returns small (callback), the LED on pin 10, a green ✓ beside it. On "10." (4.56 s) pin 10's trace glows once.
- s1 (5.52 s): on "printed" (7.28 s) a slate PCB outline slides in under the schematic.
- **The device: the trace lifted and re-soldered one pin along, then every mention lighting red.** s2 (8.88 s): on "moved," (10.64 s) the LED's trace lifts off pin 10 like an unsoldered wire; on "11," (11.64 s) it lands on pin 11; on "I-O-one-three." (12.32 s) the pin's name, `IO1_3`, lights.
- s3 (14.00 s): on "Both" (14.00 s) two board tags, *prototype* and *PCB*, each with its LED. On "scrambled" (20.24 s) a dozen small code cards spread across the lower half, each with `IO1_2` somewhere in it (*for example*); on "everywhere" (23.92 s) the `IO1_2`s light red, one card after another, the last on "everywhere." (25.52 s).

**S7.2: Pause: what changes?**
- The fix: a board-specific header with three names, for the direction register, the output register and the LED's bit. On the old board the bit is `(1 << 2)`:
  ```c
  #define LED_SET_DIRECTION (P1DIR)
  #define LED_REGISTER      (P1OUT)
  #define LED_BIT           (1 << 2)   /* old board */
  ```
- The application code uses only the names:
  ```c
  LED_SET_DIRECTION |= LED_BIT;  // set the I/O to be output
  LED_REGISTER |= LED_BIT;       // turn the LED on
  LED_REGISTER &= ~LED_BIT;      // turn the LED off
  ```
- Pause beat: the LED is now on `IO1_3`. What's the new `LED_BIT`, in hex? And how many of the blue lines change? The 2 becomes a 3: `(1 << 3)` = `0x08`. None of the blue lines change: one number, in one file.

*Voiceover (recorded, F25, 37.24 s; cues s1 27.32 · s2 27.32 · s3 32.04; gap 23.33–27.32 s):*
> Here's the fix: a board-specific header with three names, for the direction register, the output register, and the L-E-D's bit. On the old board, the bit is one shifted left by two. The application code uses only the names. Now the L-E-D is on I-O-one-three. What's the new L-E-D bit, in hex? And how many of the blue lines change? {s1} <gap 4> {s2} In the header, the two becomes a three: hex zero-eight. {s3} And the blue lines? None of them change. One number, in one file.

*Animation, slide S7-2 · Pause: what changes?*
- On "header" (2.48 s) a teal header card sets at the top, its three `#define` lines appearing as named: on "direction" (4.56 s), "output" (5.76 s) and "bit." (7.96 s). On "two." (11.68 s) the `LED_BIT` line ends `(1 << 2)`, *old board*. On "application" (12.64 s) a blue card of three lines sets below it.
- **The device: the name in front, the linkage behind, re-hooked.** On "names." (14.48 s) the header's `LED_BIT` reappears as an engraved knob face on a small jamb between the cards, and a tracker rod runs behind the jamb down to the stop row (recurring 1), hooked to bit 2 (*illustration*). On "I-O-one-three." (16.88 s) a tag, *LED now on IO1_3*. On "hex?" (20.52 s) and "change?" (22.64 s) the two questions set at the left of the frame.
- During the gap (23.33 to 27.32 s) nothing moves; the countdown ring runs in the top-right corner.
- s2 (27.32 s): on "header," (27.64 s) the header's `2` lifts; on "three:" (29.40 s) a `3` drops in, and behind the jamb the rod unhooks from bit 2 and hooks onto bit 3; on "zero-eight." (30.84 s) the row's chip moves from `0x04` to **`0x08`**. The knob's engraving, `LED_BIT`, never moves.
- s3 (32.04 s): on "blue" (32.28 s) the three blue lines light in turn; on "None" (33.56 s) each takes a green ✓, **none change**. On "file." (36.44 s) a tag on the header: *one number, one file*.

**S7.3: Two boards, one build switch**
- With many pins, three defines each gets unwieldy. So each board header gives just a port and a pin, and code works out the register and the bit: `ioMapping_v1.h` says `LED_PORT 1`, `LED_PIN 2`; `ioMapping_v2.h` says `LED_PORT 1`, `LED_PIN 3`. Same names, different numbers.
- A third header, `ioMapping.h`, picks one, and `main` includes only that:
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
- The build says which board, for example with a compiler flag, `-DCOMPILING_FOR_V2=1`, and the chain follows `#elif` to version 2. Forget to choose, and the `#error` line stops the build. Main never knows which board it's on.
- Tip: keep the I/O map in a spreadsheet, export it as CSV, and a script can generate the header so it always matches the schematic.

*Voiceover (recorded, F26, 50.96 s; cues s1 18.64 · s2 24.56 · s3 34.80 · s4 41.28):*
> With many pins, three defines each gets unwieldy. So each board header gives just a port and a pin, and code works out the register and the bit. Version 1 says port 1, pin 2; version 2, port 1, pin 3. Same names, different numbers. {s1} A third header, I-O-mapping dot h, picks one, and main includes only that. {s2} The build says which board, for example with a compiler flag: compiling for V-two equals one. The chain follows the pound-el-if to version 2. {s3} Forget to choose, and the pound-error line stops the build. Main never knows which board it's on. {s4} A tip: teams often keep the I-O map in a spreadsheet. Export it as C-S-V, and a script can generate the header, so it always matches the schematic.

*Animation, slide S7-3 · Two boards, one build switch*
- On "unwieldy." (2.80 s) the three-define header of S7-2 (callback) stacks copies of itself for more pins until it overflows its card. On "port" (6.00 s) and "pin," (6.64 s) it shrinks to two lines. On "Version" (10.08 s) a teal card, `ioMapping_v1.h`, sets: `LED_PORT 1` on "1," (11.60 s), `LED_PIN 2` on "2;" (12.40 s). On "version" (13.20 s) a second card, `ioMapping_v2.h`: `LED_PORT 1`, and `LED_PIN 3` on "3." (15.36 s). On "names," (16.56 s) the matching names on the two cards underline together.
- s1 (18.64 s): on "third" (18.92 s) `ioMapping.h` sets above the two, its chain drawn as a column of three gates, `#if`, `#elif`, `#else`, with the `#error` line as the floor beneath. On "main" (22.40 s) a blue `main.c` card sets above it with one line that includes `ioMapping.h`.
- **The device: a token dropped through the `#if` chain.** s2 (24.56 s): on "flag:" (27.76 s) a build-settings strip slides in along the top with `-DCOMPILING_FOR_V2=1` (*one way to do it*); on "compiling" (28.60 s) a teal token drops from it into the chain. On "chain" (31.52 s) the `#if` gate stays shut and the token falls past it; on "pound-el-if" (32.48 s) the `#elif` gate opens, and on "2." (33.92 s) the token rolls out into the v2 card, which lights.
- s3 (34.80 s): on "Forget" (34.80 s) the flag is struck off the strip and a fresh token drops; on "pound-error" (36.08 s) it falls past both shut gates onto the `#error` floor, which flashes red with its message; on "stops" (37.12 s) the build strip shows a red ✗. On "never" (38.88 s) `main.c` is seen not to have moved, its one line unchanged throughout.
- s4 (41.28 s): a short strip along the bottom edge: a grid of pin names on "spreadsheet." (44.08 s) (*example*); an arrow to a `.csv` file on "C-S-V," (45.92 s); a gear on "script" (47.12 s); out of it, `ioMapping_v2.h`, on "header," (48.32 s); on "schematic." (50.16 s) a thin line from the header back to a schematic tag, ✓.

---

## S8. An I/O module (~2.1 min) *[pp. 112–114]*

**S8.1: Each module brings its own setup**
- Instead of writing registers everywhere, handle pins through an I/O module: it makes a pin an output, plain I/O rather than a peripheral, and sets it high or low.
- Let each subsystem initialize its own pins: the LED module sets up the LED pin, the button module the button.
- One big init function for every pin is tempting and saves a little space; but pull a module out to reuse it, and its setup stays behind. Per-module setup comes along.
- The one exception is the I/O map: all the pins stay together in one header, on purpose, so the hardware interface is easy to see.

*Voiceover (recorded, F27, 41.92 s; cues s1 11.52 · s2 21.52 · s3 33.44):*
> Instead of writing registers everywhere, handle pins through an I-O module. It makes a pin an output, plain I-O rather than a peripheral, and sets it high or low. {s1} Who calls the setup? Let each subsystem initialize its own pins: the L-E-D module sets up the L-E-D pin, the button module the button. {s2} One big init function for every pin is tempting, and saves a little space. But pull a module out to reuse it, and its setup stays behind. Per-module setup comes along. {s3} The one exception is the I-O map: all the pins stay together in one header, on purpose, so the hardware interface is easy to see.

*Animation, slide S8-1 · Each module brings its own setup*
- On "everywhere," (1.68 s) lilac register lines scatter across several code cards; on "module." (4.00 s) they gather into one teal block, *I/O module*. Three small functions set in it as said: *make output* on "output," (6.00 s), *plain I/O* on "plain" (7.00 s), *set high / low* on "high" (10.00 s).
- **The device: modules lifted out like organ divisions on their own windchests.** s1 (11.52 s): on "subsystem" (13.76 s) three blue module boxes set on separate wood plinths (*illustration: each division of an organ stands on its own windchest*): *LED*, *button*, *display* (the last ghosted). On "L-E-D" (16.72 s) the LED module's plinth shows its own small init line; on "button." (20.64 s) the button's.
- s2 (21.52 s): on "big" (21.84 s) a ghost version builds beside them: the same modules on one shared plinth, a single `init_all()` box beneath with arrows to every pin. On "space." (25.76 s) a small tag, *a few bytes saved*. On "pull" (26.96 s) the LED module lifts out of the ghost version; on "behind." (29.92 s) its init stays on the shared plinth, its wires dangling, red ✗. On "Per-module" (30.96 s) the LED module lifts off its own plinth in the main version, and on "along." (32.60 s) its plinth and init come with it, green ✓.
- s3 (33.44 s): on "map:" (35.12 s) one card, *I/O map*, sets to one side, laid out like an organ's printed stop list with every pin on it; on "purpose," (38.48 s) a tag, *all pins in one place, on purpose*; on "see." (41.52 s) the card brightens.

**S8.2: Two shapes for the interface**
- Two common shapes for the I/O interface.
- One function, `IOWrite(port, pin, level)`: less code space, but three parameters per call means more stack (RAM), and the caller keeps the pin's state in a variable (more RAM).
- Several functions, `IOSet` and `IOClear`, with `IOToggle` wrapped around them: more code space, but fewer parameters and maybe no state (less RAM). A toggle costs no more cycles than a set.
- The choice is flash versus RAM. Neither is wrong; they spend different memory. Prototyping is too early to optimize, but never too early to pick an interface that lets you optimize later.

*Voiceover (recorded, F28, 43.20 s; cues s1 2.80 · s2 16.88 · s3 31.04 · s4 33.92):*
> There are two common shapes for that interface. {s1} One function: I-O-write, with a port, a pin and a level. Less code space. But three parameters per call means more stack, which is ram, and the caller keeps the pin's state in a variable: more ram. {s2} Or several functions: I-O-set and I-O-clear, with I-O-toggle wrapped around them. More code space, but fewer parameters and maybe no state: less ram. And a toggle costs no more cycles than a set. {s3} So the choice is flash versus ram. {s4} Neither is wrong; they spend different memory. Prototyping is too early to optimize, but never too early to pick an interface that lets you optimize later.

*Animation, slide S8-2 · Two shapes for the interface*
- On "two" (0.40 s) two teal interface bars set left and right; under each, two slate blocks, *flash* and *RAM*, each with a fill gauge.
- **The device: each call pushes its parameters onto a stack.** s1 (2.80 s): on "I-O-write," (4.00 s) the left bar takes `IOWrite(port, pin, level)`; on "space." (8.08 s) its flash gauge fills a little. On "three" (9.04 s) a call pushes three parameter slots onto a small stack column beside RAM; on "stack," (11.20 s) the column stands three slots high; on "variable:" (14.80 s) a blue `state` cell sets in RAM, and on "ram." (16.00 s) the RAM gauge climbs.
- s2 (16.88 s): the right bar takes `IOSet` on "I-O-set" (18.64 s), `IOClear` on "I-O-clear," (19.68 s), and `IOToggle` on "I-O-toggle" (20.96 s), drawn round the other two. On "space," (23.76 s) its flash gauge fills higher; on "fewer" (24.40 s) a call pushes two slots; on "state:" (26.16 s) no state cell appears; on "ram." (27.28 s) its RAM gauge settles lower. On "cycles" (29.44 s) a toggle call and a set call each tick a cycle bar of the same length.
- s3 (31.04 s): on "flash" (32.08 s) both flash gauges light; on "ram." (33.04 s) both RAM gauges. s4 (33.92 s): on "Neither" (33.92 s) the two sides level off, neither marked; on "later." (42.56 s) a small hinge mark sets on the right bar's joint, *room to optimize later*.

**S8.3: The main loop, and the architecture**
- The main loop with the I/O module:
  ```c
  void main(void){
      IOSetDir(LED_PORT, LED_PIN, OUTPUT);
      while (1) { // spin forever
          IOToggle(LED_PORT, LED_PIN);
          DelayMs(DELAY_TIME);
      }
  }
  ```
- No register name in `main`: it no longer depends on the processor. On a scope, the pin flips every `DELAY_TIME`.
- The architecture: (a) `Main` sat right on the processor's HAL; (b) `Main` talks to an `I/O pin handler`, which sits on the HAL, and the I/O mapping, with its version 1 and 2 headers, feeds in the port and pin. More boxes, but each has a clearer job.

*Voiceover (recorded, F29, 38.32 s; cues s1 11.44 · s2 17.52 · s3 21.04 · s4 26.08 · s5 35.56):*
> Here's the main loop with the I-O module. Set the L-E-D pin's direction once, then spin forever: toggle the pin, wait delay time milliseconds, repeat. {s1} Look for a register name in main. There isn't one. Main no longer depends on the processor. {s2} On a scope, the pin flips every delay time. {s3} Now the architecture. Before, main sat right on the processor's hal. {s4} Now main talks to an I-O pin handler, which sits on the hal, and the I-O mapping, with its version 1 and 2 headers, feeds in the port and pin. {s5} More boxes, but each has a clearer job.

*Animation, slide S8-3 · The main loop, and the architecture*
- On "loop" (0.80 s) the code card (recurring 3) shows the loop, its gutter blue for `main` and teal for the `IO…` calls and `DelayMs`. On "direction" (4.28 s) the `IOSetDir` line lights; on "toggle" (7.20 s) `IOToggle`; on "wait" (8.40 s) `DelayMs`; on "repeat." (10.64 s) a loop arrow runs from the closing brace back to `while`.
- **The device: the gutter with no lilac left in it.** s1 (11.44 s): on "register" (11.92 s) a ghost of a register-level version stands behind the card, `P1DIR |= BIT2;` and `P1OUT ^= BIT2;` (*for example*), with lilac gutter marks. On "isn't" (14.00 s) the ghost's lilac marks slide down out of its gutter and drop off the card's bottom edge, and the ghost fades; the real card's gutter shows only blue and teal. On "processor." (16.40 s) a tag, *no registers in main*.
- s2 (17.52 s): on "scope," (17.76 s) the scope panel (recurring 4) draws the pin's square wave; on "flips" (18.80 s) each half takes the label `DELAY_TIME`.
- s3 (21.04 s): on "Before," (22.72 s) the architecture: (a), a blue `Main` box directly on a teal `Processor HAL` bar over a slate chip.
- s4 (26.08 s): on "talks" (26.96 s) `Main` lifts; on "handler," (28.24 s) a teal `I/O pin handler` slides in under it, linked across to the HAL; on "mapping," (30.88 s) the I/O mapping card docks at the side of `Main` with `V1` and `V2` tabs, and on "feeds" (33.52 s) its dotted line feeds into `Main`.
- s5 (35.56 s): on "boxes," (35.92 s) the four boxes take one-word job tags; on "job." (37.76 s) a caption, *more boxes, clearer jobs*.

---

## S9. The facade (~1.9 min) *[pp. 114–115]*

**S9.1: Translate, or simplify?**
- The I/O interface will grow with the features. To keep it easy to use there's a standard pattern, the facade: a simplified interface to a piece of code, like a wrapper around a complicated library. Here the library is the processor.
- How it differs from an adapter: a scientist says, through an interpreter, to an alien, *x = y + 2, where y = 1*.
- An adapter translates: the same statement, in the alien's language. A facade simplifies: *x = 3*. An adapter changes the language; a facade changes how much you have to know.

*Voiceover (recorded, F30, 41.76 s; cues s1 26.08 · s2 30.80 · s3 36.56):*
> The I-O interface will grow with the features. To keep it easy to use, there's a standard pattern: the facade, a simplified interface to a piece of code, like a wrapper around a complicated library. Here, the library is the processor. How does it differ from an adapter? A scientist says, through an interpreter, to an alien: x equals y plus two, where y is one. {s1} An adapter translates: the same statement, in the alien's language. {s2} A facade simplifies: x equals three. The alien is happy. {s3} An adapter changes the language. A facade changes how much you have to know.

*Animation, slide S9-1 · Translate, or simplify?*
- On "grow" (1.52 s) the teal I/O module bar of S8-2 grows new function slots one after another along its length.
- **The device: an organ's façade in front of its works.** On "facade," (6.56 s) an organ case outline sets across the frame (*illustration*): inside it, hundreds of working pipes of every size, trackers and windchests in a tangle. On "simplified" (7.60 s) a neat row of display pipes slides across the front and hides the tangle, *the façade*. On "library." (12.00 s) the hidden works take a small tag, *complicated library*; on "processor." (14.64 s) the tag changes to *the processor*.
- On "adapter?" (17.56 s) the case slides aside. On "scientist" (18.72 s) three flat icons set in a row: a scientist, an interpreter and a small alien (plain shapes, no faces). On "x" (22.40 s) the scientist's bubble fills: `x = y + 2, where y = 1`.
- s1 (26.08 s): on "adapter" (26.48 s) the interpreter takes a teal *adapter* badge; on "statement," (28.32 s) the same bubble passes on, and on "language." (30.00 s) it re-letters into alien glyphs, the same length.
- s2 (30.80 s): on "facade" (30.96 s) the badge changes to *facade*; on "three." (33.92 s) the bubble passes on as just `x = 3`; on "happy." (35.72 s) the alien gives a small hop.
- s3 (36.56 s): on "language." (38.00 s) a caption under the adapter's take, *changes the language*; on "know." (41.20 s) one under the facade's, *changes how much you have to know*.

**S9.2: The LED facade**
- Apply it to the LED, starting from the main loop with the I/O module.
- `IOSetDir(…)` becomes `LEDInit()`; `IOToggle(…)` becomes `LEDBlink()`. Each call flips the LED once; the delay stays in `main`. The port and the pin are gone from `main`.
- Underneath sits a thin facade with those two functions. Behind it, out of sight: the pin handler, the I/O map and the HAL. They can change; `main` doesn't.
- `main` doesn't know there are pins; it knows there's an LED. When requirements change, a facade makes the code easier to extend.

*Voiceover (recorded, F31, 39.76 s; cues s1 5.36 · s2 9.20 · s3 19.92 · s4 31.12):*
> Apply it to the L-E-D. Here's the main loop with the I-O module. {s1} The direction call becomes L-E-D-init. {s2} The toggle becomes L-E-D-blink. Each call flips the L-E-D once; the delay stays in main. The port and the pin are gone from main. {s3} Underneath sits a thin facade with those two functions. Behind it, out of sight, are the pin handler, the I-O map and the hal. They can change; main doesn't. {s4} Main doesn't know there are pins. It knows there's an L-E-D. And when requirements change, a facade makes the code easier to extend.

*Animation, slide S9-2 · The LED facade*
- On "module." (4.40 s) the main loop card of S8-3 returns (callback).
- **The device: the arguments sink behind the facade bar.** s1 (5.36 s): on "becomes" (6.32 s) the `IOSetDir` line's argument list, `(LED_PORT, LED_PIN, OUTPUT)`, slides out of the call and sinks below the card; on "L-E-D-init." (7.12 s) the call's name rewrites to `LEDInit();`. s2 (9.20 s): on "becomes" (9.76 s) `IOToggle`'s `(LED_PORT, LED_PIN)` sinks the same way, and on "L-E-D-blink." (10.56 s) the call reads `LEDBlink();`. On "once;" (14.32 s) a small LED icon beside that line changes state once; on "delay" (15.20 s) `DelayMs(DELAY_TIME);` glows, unchanged. On "gone" (18.48 s) a light sweep down `main` finds no `LED_PORT` and no `LED_PIN`.
- s3 (19.92 s): on "facade" (21.20 s) a thin teal bar slides under `main`, `LEDInit() · LEDBlink()`, and the sunk argument lists come to rest behind it. On "Behind" (23.52 s) the space behind the bar shows only deep shadow and three dim shapes.
- **`shadowsHighlights`, the video's only one.** On "sight," (24.64 s) the shadows behind the bar lift (`shadows` about +0.8) for about three seconds, and the shapes read as they are named: *I/O pin handler* on "handler," (25.76 s), *I/O map* on "map" (26.96 s), *HAL* on "hal." (27.60 s). On "change;" (28.88 s) the shadows drop back and the shapes sink out of sight; on "doesn't." (30.16 s) `main` sits bright and unchanged.
- s4 (31.12 s): on "pins." (32.48 s) a struck-through tag, *pins*; on "L-E-D." (34.16 s) a blue tag, *LED*. On "extend." (38.96 s) one more slot appears on the facade bar, dashed and empty.

**S9.3: Increasing abstraction**
- The architectures side by side: (a) `Main` directly on the HAL; (b) with the I/O pin handler and the I/O map.
- (c) The facade adds one more box, an `LED` module between `Main` and the pin handler, and the I/O map now feeds the LED module, not `Main`.
- Left to right, each layer hides a little more of the hardware.
- The payoff: swap the chip at the bottom. Below the HAL, things change; above it, `Main` and the LED module don't move.

*Voiceover (recorded, F32, 30.80 s; cues s1 8.20 · s2 13.80 · s3 18.08 · s4 22.00):*
> Here are the architectures side by side: main directly on the hal, then with the I-O pin handler and the I-O map. {s1} The facade adds one more box: an L-E-D module between main and the pin handler. {s2} And the I-O map now feeds the L-E-D module, not main. {s3} Left to right, each layer hides a little more of the hardware. {s4} Here's the payoff. Swap the chip at the bottom. Below the hal, things change. Above it, main and the L-E-D module don't move.

*Animation, slide S9-3 · Increasing abstraction*
- Callback: S8-3's diagrams. On "architectures" (0.56 s) (a) sets at the left, labelled *(a)* on "hal," (4.00 s); (b) beside it on "handler" (6.16 s), labelled *(b)* on "map." (7.52 s).
- s1 (8.20 s): on "box:" (9.68 s) a copy of (b) sets at the right; on "between" (11.80 s) a blue-and-teal `LED` box drops in between `Main` and `I/O pin handler`, *(c)*.
- s2 (13.80 s): on "feeds" (15.20 s) the I/O map card's dotted feed lifts off `Main` and reattaches to `LED`.
- **The device: one tint across the three, from hardware to abstraction; `linearGradientTint`, the video's only one.** s3 (18.08 s): on "Left" (18.08 s) a `linearGradientTint` sweeps across the whole row of architectures, slate at the left edge to teal at the right (amount about 0.35), for about three seconds; on "hides" (19.72 s) a gold arrow sets under the row, *increasing abstraction*; on "hardware." (21.12 s) the tint fades out and the arrow stays.
- s4 (22.00 s): on "Swap" (23.44 s) in (c) the slate chip at the bottom slides out and a different chip slides in (*any chip*); on "change." (26.48 s) the HAL bar's lower edge re-fits to the new chip; on "Above" (27.52 s) a dashed line runs along the HAL's top edge; on "move." (30.36 s) everything above it is seen to have held perfectly still, a green ✓ beside `Main` and `LED`.

---

## S10. Outro (~0.8 min)

**S10.1: Recap**
- Flip one bit, and know exactly which one.
- Hex is binary in nibbles, and `1 << n` is bit n, counting from zero. Test with `&`, set with `|=`, clear with `&= ~`, toggle with `^=`, and keep each read-modify-write in one uninterrupted piece.
- A pin has a name, a direction and an output register: find all three, and check the schematic before you blame the code. Hide the hardware in layers: a board header, an I/O module and a facade, so `main` only knows there's an LED.
- A button appears beside the LED. Know the hardware well enough to hide it.

*Voiceover (recorded, F33, 46.72 s; cues s1 4.24 · s2 10.64 · s3 22.16 · s4 30.08 · s5 37.84 · s6 44.40):*
> So: flip one bit, and know exactly which one. {s1} Hex is binary in nibbles, and one shifted left by n is bit n, counting from zero. {s2} Test with AND, set with or-equals, clear with and-equals NOT, toggle with x-or-equals, and keep each read-modify-write in one uninterrupted piece. {s3} A pin has a name, a direction and an output register. Find all three, and check the schematic before you blame the code. {s4} Hide the hardware in layers: a board header, an I-O module, and a facade, so main only knows there's an L-E-D. {s5} And marketing has a new idea: a button. Reading a pin turns out to be harder than driving one. {s6} Know the hardware well enough to hide it.

*Animation, slide S10-1 · Recap*
- On "flip" (0.80 s) the stop row (recurring 1) sets centre with one knob drawn, bit 2.
- **The device: four lessons engraved on four knobs, then a façade closed over them.** A short jamb of four blank knobs sets above the row. s1 (4.24 s): on "nibbles," (5.60 s) knob 1 draws out, engraved *hex = nibbles*; on "n" (7.76 s) the stop row's one drawn knob walks left to a higher bit and back to bit 2, *`1 << n` is bit n*.
- s2 (10.64 s): on "Test" (10.64 s) knob 2 draws out, engraved with the four operators, which light as said: `&` on "AND," (11.20 s), `|=` on "or-equals," (12.56 s), `&= ~` on "and-equals" (14.32 s), `^=` on "x-or-equals," (16.56 s); on "uninterrupted" (20.40 s) a bracket closes under them, *atomic*.
- s3 (22.16 s): knob 3 draws out on "name," (23.04 s), engraved *name · direction · output*, its words lighting on "name," (23.04 s), "direction" (24.00 s) and "output" (24.72 s); on "schematic" (27.64 s) a small schematic tag beside it.
- s4 (30.08 s): on "layers:" (31.28 s) knob 4 draws out, engraved *board header · I/O module · facade*; on "L-E-D." (36.72 s) a small blue *LED* tag on it.
- s5 (37.84 s): on "button." (40.24 s) a flat button icon sets beside the board's LED (recurring 2), plain and unlit; on "harder" (42.76 s) a small *?* over it. Nothing says what comes next.
- s6 (44.40 s): on "hide" (46.12 s) a row of façade pipes (callback S9-1) slides down in front of the four knobs and hides them; the title's lone lilac cell stays lit above.

---

## Appendix A: Facts and corrections

From the series outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 7, §§ 7.1–7.11, and its decisions for video 7). These are the ones that bear on what is shown or said:
1. **Bits counted from 0.** The source says "the 3rd bit" for `1 << 3` and "the second pin (2)" / "the second bit" for `IO1_2`. Counting from bit 0, `1 << 3` = `0x08` is **bit 3**, and `IO1_2` (port 1 also has `IO1_0`) is **pin 2, bit 2** = `1 << 2` = `0x04`; MSP430 `BIT2` and ATtiny `0x4` agree. The voice (F03, F10, F15) and the screen always say "bit n" and number rows from the right (S1-1, S4-2).
2. **STM32 direction line.** The source's `GPIOA->CRL |= 1 << 2; // set IOA_2 to be an output` does not make pin 2 an output: on the STM32F103, `CRL` holds a 4-bit configuration field per pin (pins 0–7), pin 2's at bits 8–11, so the line touches a configuration bit of pin 0, already 1 after reset. This comes from that chip's reference manual, not the source. The series decision was a note, not code: S4-3's third slot and S5-1's left jamb show *a 4-bit field per pin*, and the voice says so (F16).
3. **STM32 "off" comment.** The source's `GPIOA->ODR &= ~(1 << 2); // IO1_2 low` should say `IOA_2`, as the "on" line does. S5-3 shows `// IOA_2 low`.
4. **NOT is 8-bit on screen.** `~0x01 = 0xFE`, `~0x00 = 0xFF`, `~0x55 = 0xAA` are low-byte views; in C `~` acts on an `int`. The voice says "these are the low eight bits" (F07) and the row is labelled *(8 bits)* (S2-2, S3-2).
5. **"No logical analog" for XOR** means C has no logical XOR operator; the voice says "no double caret" (F08). XOR's uses in graphics and overflow detection are left out.
6. **Test gives the mask, not 1.** `register & 0x08` is `0x08` or 0; comparing it to 1 would be a bug. The source implies it; the voice says it (F10, S3-1).
7. **Worked values, redone by hand:** `0xF0 & 0xAA = 0xA0`; `0x01 & 0x03 = 0x01`; `0x01 | 0x02 = 0x03`; `0x01 ^ 0x03 = 0x02`; `0xAA ^ 0xF5 = 0x5F` (pause 1); `0xAA & ~0x08 = 0xA2` (F11); toggling bit 3 of `0xAA` gives `0xA2`, then `0xAA` (F12); `0xAA` → `0xAE` → `0xA6` → `0xA7` (pause 2); `0x8 << 4 = 0x80 = 128`; `(0x12 << 8) + 0x34 = 0x1234`; `0xDEADBEEF = 3735928559` (ten digits); `0xFFFFFFFF` has ten decimal digits; `~0x08 = 0xF7` and `~0x4 = 0xFB` in 8 bits.
8. **GPIOA arithmetic.** `0x40000000 + 0x00010000 + 0x800 = 0x40010800` = `GPIOA_BASE`; seven 32-bit struct fields at `+0x00` … `+0x18`, so `->ODR` (`+0x0C`) is `0x4001080C`. Computed from the struct as printed, not from a manual (F19, S5-2).
9. **Delay arithmetic is the video's own, for example:** at 1 MHz, 50,000 cycles = 50 ms; half a second on and half off takes 500,000 cycles per half at 1 MHz. Generic clock, no chip named (F20, S5-3; series decision: keep, captioned *for example*).
10. **The schematic** (S4-2, S7-1) is the source's figure redrawn: a 12-pin package, left 1 `VCC`, 2 `IO1_0/MOSI`, 3 `RESET`, 4 `IO1_1/MISO`, 5 `IO2_0/ADC0`, 6 `GND`; right, top to bottom, 12 `ADC3/IO2_3`, 11 `IO1_3`, 10 `SCLK/IO1_2`, 9 `ADC2/IO2_2`, 8 `AREF`, 7 `ADC1/IO2_1`. Pin 10 → LED anode, cathode → 1 kΩ → ground: high lights it, not inverted. `IO1_3` is pin 11, where the LED moves.
11. **Board headers and the build switch.** The source shows only the v2 port/pin header; for `#if` to work, `ioMapping_v1.h` must define the same names (`LED_PORT 1`, `LED_PIN 2`). The board is chosen by which `COMPILING_FOR_*` the build defines, not by editing `main`'s include; `-DCOMPILING_FOR_V2=1` is shown as one way (S7-3). `LED_BIT (1 << 3)` = `0x08` is the new board (pause 3).
12. **Not from the source, labelled on screen:** every organ drawing (*illustration*: the grand console S0-1, the stop jamb S1-1, the pipe lengths S1-2, the manual's keys S2-1, the slider S3-1, the reversible piston S3-3, the sequencer S3-4, the combination action S4-4, the console's jambs S5-1, the tremulant-style rate knob S5-3, the coupler tablets S6-1, the general cancel S6-2, the knob and tracker S7-2, the divisions' windchests and stop list S8-1, the façade S9-1, S10-1); the memory addresses and nameplates of S0-2 (*for example*); the hex dump (S1-3, *illustration*); the firmware versions `v1.0.3`/`v1.0.4` (S6-2, *for example*); the scattered code cards (S7-1, *for example*); the spreadsheet grid (S7-3, *example*); the register-level ghost of `main` (S8-3, *for example*); the voltage-height scales (S6-3, *illustration*); the delay sums (S5-3, *for example*). The organ facts used (stops named by pipe length 1′, 2′, 4′, 8′, 16′, each double the last; slider chests; reversible pistons; sequencers; combination action and general cancel; coupler tablets; tremulants; divisions on their own windchests; the façade of display pipes) are general organ-building facts, used only as metaphor.
13. **`LEDBlink()` is one toggle per call.** It replaces `IOToggle(…)`, so the delay stays in `main`; the voice says "Each call flips the L-E-D once" (F31). The facade version of `main` is shown only as the two substitutions the source states.
14. **Left out, as in the series outline:** the struct's other registers beyond their names; the vendors' manual titles; "in my experience"; XOR's other applications; the source's claim that an adapter is "a more general version" of a facade.

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. Most came from `tools/gen-narr.mjs` (`SPOKEN`, with its `LETTERS` and `WORDS` tables and the Part 7 rules for 32-bit hex, chip names, `BITn`, I/O and CSV); a few were written that way in the storyboard. Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| LED, LEDs | "L-E-D", "L-E-Ds" | throughout |
| API | "A-P-I" | F03 |
| HAL | "hal" | F02, F29, F31, F32 |
| I/O, IO | "I-O" | F14, F15, F21, F26–F31, F33 |
| GPIO, DIO, GIO | "G-P-I-O", "D-I-O", "G-I-O" | F14 |
| SPI, SCLK | "S-P-I", "S-C-L-K" | F15, F21 |
| `IO1_2`, `IO1_3` | "I-O-one-two", "I-O-one-three" | F15, F24, F25 |
| `P1OUT`, `P1DIR` | "P-one-out", "P-one-dir" | F01, F16, F18, F23 |
| `BIT2` | "bit two" | F01, F16, F18, F23 |
| `DDRB`, `PORTB` | "D-D-R-B", "port B" | F16, F18 |
| `GPIOA`, `GPIOA->ODR` | "G-P-I-O-A", "G-P-I-O-A arrow O-D-R" | F18, F19 |
| `CRL`, `CRH`, `IDR`, `ODR` | "C-R-L", "C-R-H", "I-D-R", "O-D-R" | F19 |
| MSP430, ATtiny, STM32 | "M-S-P four-thirty", "A-T-tiny", "S-T-M thirty-two" | F16, F18 |
| `0xAA`, `0x08`, `0xF7`, … | "hex A-A", "hex zero-eight", "hex F-seven" (pause questions: "hex A A") | F04–F13, F15, F16, F18, F25 |
| `0x40010800`, `0x4001080C` | "hex four-zero-zero-one, zero-eight-zero-zero", "… zero-eight-zero-C" | F19 |
| `0xDEADBEEF` | "hex dead-beef" | F05 |
| `|=`, `&=`, `^=` | "or-equals", "and-equals", "x-or-equals" | F01, F10–F13, F16–F18, F20, F33 |
| `&&`, `^^`, `<<` | "double-ampersand", "double caret", "shifted left by" | F04–F06, F08, F15, F18 |
| `ioMapping.h` | "I-O-mapping dot h" | F26 |
| `#elif`, `#error` | "pound-el-if", "pound-error" | F26 |
| `COMPILING_FOR_V2=1` | "compiling for V-two equals one" | F26 |
| `DELAY_TIME` | "delay time" | F29 |
| `IOWrite`, `IOSet`, `IOClear`, `IOToggle` | "I-O-write", "I-O-set", "I-O-clear", "I-O-toggle" | F28 |
| `LEDInit`, `LEDBlink` | "L-E-D-init", "L-E-D-blink" | F31 |
| JTAG | "jay-tag" | F21 |
| CSV | "C-S-V" | F26 |
| RAM | "ram" | F28 |
| 1 kΩ, 1 MHz, 50 ms | "one-kilohm", "1 megahertz", "50 milliseconds" | F15, F20 |
| PCB | said in full, "printed circuit board" | F24 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part7/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 11 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `Board.tsx`, `scenes/` and `script.mjs`. **Swap `C` to the series palette**: bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b; add `wood` #a47c5b and `pipe` #c9ced6 for the organ drawings. The ring is gold.
2. **Write `src/motifs.tsx`** for this video: the stop row (`bits`, `width` 4/8/16/32, `drawn` per bit with a spring for the knob's travel, optional hex chip, optional rose bit), the board (MCU, pins, LED on/off, trace colour, an optional `exposure` wrapper prop), the code card (lines with gutter roles blue/teal/lilac, per-line highlight), the scope panel (square wave with period and labels), and the organ parts: a jamb of knobs, a pipe of a given footage, a piston (pressed state), the slider strip (holes), the tablets (tilt), the façade row and the case.
3. **Audio.** Copy `deck/audio/F01.mp3 … F33.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 33 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F33`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'16.68s'`, the word's start as written in this outline); a helper `at('switch', 16.68)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's times.
5. **Pauses.** F09 has one 4.0 s gap, 8.281–12.278 s; F13 one, 16.509–20.506 s; F25 one, 23.327–27.324 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `rings` (S1-1, F03): it generates its own pattern, so run it on a separate layer clipped to a circle round the pin (`maskToSourceAlpha` on a soft disc), `colors` lilac and copper on the ground, `center` at the pin, `thickness` ~20, `gap` ~30, `offset` animated outward, 16.68 s to about 18.7 s, with the layer's mask growing and fading;
   - `pageTurn` (S4-3, F16): on the manual's right-hand page layer only, `foldPosition` animated from the lower-right corner across the page for each turn (three turns, ~1.3 s each, 5.52–9.6 s), `paperColor` a pale slate, `backPageOpacity` ~0.2; the next page is drawn underneath as a plain layer;
   - `halftone` (S5-3, F20): on the LED-glow layer only (a radial gold gradient on the ground), `shape: 'circle'`, `dotSpacing` ~14, `dotSize` from ~14 down to ~7, 27.36 s to about 30.4 s, eased in and out;
   - `exposure` (S6-1, F21): on the board layer only (not the slots or the code card), `stops` 0 → −3 at 23.52 s (over ~0.3 s), held, then −3 → 0 over 24.40–25.4 s;
   - `shadowsHighlights` (S9-2, F31): on the layer behind the facade bar, drawn in very dark greys so that only `shadows` brings it up; `shadows` 0 → ~0.8 over 24.64–25.2 s, held to 28.88 s, back to 0 by ~29.5 s; `highlights` 0;
   - `linearGradientTint` (S9-3, F32): on the row of three architectures, `start` [0, 0.5] `startColor` slate, `end` [1, 0.5] `endColor` teal, `amount` 0 → ~0.35 → 0 over 18.08–21.6 s.
   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it. Expected handling: `rings` and `halftone` replace their whole rectangle, so each needs its own masked layer; `exposure` on a dark ground can only darken visibly, which is what S6-1 wants; `shadowsHighlights` lifts nothing that isn't drawn, so the hidden shapes must exist in the layer at low lightness from the start of S9-2.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no person drawn beyond the flat icons listed, every illustration labelled, code exactly as Appendix A, text at least 24 px); then render to `out/flip-one-bit.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 22:21.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.
9. **Build deviations (storyboard build, 2026-12-12).** All 33 scenes built in `video/src/scenes/s0.tsx … s10.tsx`, with this video's own pieces in `video/src/motifs.tsx`; no kit file changed.
   - `shadowsHighlights` (F31): one pass at about +0.8 multiplies the darkest tones by under 2×, so the hidden shapes barely lift. It runs as three chained passes of the same effect, `shadows` 0 → 1 over 24.64–25.2 s, held to 28.88 s and back to 0 by about 29.5 s. The layer starts as near-black panels with dim lettering, and a teal label beside the layer names each shape as it is said.
   - The other five effects ran as planned: `rings` (F03), `pageTurn` (F16, three turns), `halftone` (F20, `colorMode: 'source'`, `invert: true`), `exposure` (F21) and `linearGradientTint` (F32). Each was checked at the first, middle and last frame of its window.
   - F12: the five-line card does not shrink to a small corner card. It shrinks to 0.8 scale at the bottom left, so its text stays at 24 px. The one-line card sits at the right, with *5 → 1* above it.
   - F20: the *set direction* loop fades out when the scope opens (s3) instead of shrinking into a corner, which would have put its labels under 24 px.
   - F25: the `/* old board */` comment fades as the `3` drops in. F26: while the three-defines headers shrink, they show `...` placeholder lines.
   - F27: the I/O map's entries (*LED port 1 · pin 2*, *button port 1 · pin 3*, *display port 2 · pins 0–7*) are invented and labelled *for example*. The scattered register lines reuse this video's earlier code.
   - F28: *the two sides level off* is drawn as a balance beam that settles level, with *less flash · more RAM* and *more flash · less RAM* at its two ends.
   - F29: the I/O mapping card docks to the left of `Main`. The job tags are *logic*, *pins*, *registers* and *board*.
   - F30: the alien's lettering is drawn with Greek and Cyrillic letters, keeping the statement's length.
   - F32: each HAL bar's lower edge is notched to fit its chip. On *change.*, the notches of (c) re-fit the new copper chip (*any chip*).
   - F33: the façade closes on *hide* (46.12 s), leaving the stop row's bit-2 knob lit below, which is the lone cell.
   - Text under 24 px is limited to the kit's `Illus` tags (20 px) and F26's *EXAMPLE* tag, which matches them.

## Appendix D: Decisions

- **Title.** *Flip One Bit*, the old deck's title, kept; the recorded voice opens and closes on "flip one bit, and know exactly which one" (F01, F33).
- **Recorded lines that break a rule, left as recorded:**
  - F33, "And marketing has a new idea: a button. Reading a pin turns out to be harder than driving one." This teases material beyond this video. The screen shows only a plain button icon with a *?*, no title, no "next".
  - F02, "That's all this video assumes", refers only to this video. F14, "a classic trap that comes back below", and F22, "That gets its own picture in a moment", point forward inside the video; S4-1 and S6-2 show at most a small bookmark.
  - F08's "you and your nemesis" and F30's scientist, interpreter and alien are the voice's own examples, drawn as seat icons and plain flat icons. "Marketing" (F01, F24, F33) is never drawn as a person.
  - F16's "bits 8 to 11" for the STM32 field comes from the chip's reference manual, not the source (Appendix A.2); it was recorded that way on purpose and is correct.
- **On screen versus the old reveal.js deck:**
  - The title band and the end card's *Purpose-Built · video 7 of 11* are dropped (old F01, F33).
  - The old marketing person with a sparkle bubble (F01) becomes a bubble with no figure, holding a grand organ console reduced to one stop.
  - The old four refresher chips (F02) become one memory column read in four passes.
  - The old register lifted from a chip (F03) becomes a row drawn out of an organ jamb, with a knob wired to the pin it sounds.
  - The old nibble table with gold stripes (F04) keeps the stripes and adds pipe lengths for the place values and a ghost 16′ pipe for "no 16".
  - The old byte and word rows (F05) add a memory dump for the marker value.
  - The old logical-against-bitwise layout (F06) becomes one key against a chord.
  - The old four-operator legend (F07) becomes four 2×2 rule tiles that shrink into a legend.
  - The old cinema panels (F08) are kept (the voice's own example), with seat icons instead of a person and a nemesis with a moustache, and no usher.
  - The old column sweep (F09) is kept for the answer; the "look again" becomes the mask's ones working the knobs.
  - The old mask-under-the-row (F10) becomes a perforated slider; the old mask flip (F11) becomes a fill that pours out of one cell into seven; the old shrinking if/else (F12) becomes a reversible piston; the old hex chip tracker (F13) is joined by a sequencer window.
  - The old GPIO chips and name tags (F14) become a two-way arrow trimmed to one way. The old schematic push-in (F15) keeps the redrawn figure and lifts the name out of the box.
  - The old "manual icon flips open" (F16) becomes three page turns (`pageTurn`). The STM32 slot is a note, as the series decided.
  - The old read-modify-write timeline (F17) keeps the timeline and adds the combination action that writes back its stale copy.
  - The old three lit code lines (F18) become one console whose two jambs are re-engraved for each chip.
  - The old ledger and memory strip (F19) become a zoom along an address line and a struct template laid on memory.
  - The old delay slider and eye icon (F20) become a rate knob and a halftone LED; the arithmetic is kept, *for example*.
  - The old checklist that walks down the board (F21, F22) keeps six numbered slots across both slides, with the exposure check for power, coupler tablets for the configuration checks and a general cancel for stripping down.
  - The old current dot running round the lit loop (F23) is replaced by voltage drawn as height: a current dot round a loop is an earlier video's device, and the height shows "no voltage across it" directly.
  - The old trace moving pins (F24) is kept and joined by a spread of code cards whose pin names light red.
  - The old header and blue lines with a moving cell (F25) add the knob and its re-hooked tracker.
  - The old lever and teal arrow (F26) become a token dropped through the `#if` chain.
  - The old module boxes and crossed-out `init_all()` (F27) become modules lifted out on their own plinths.
  - The old meters (F28) become a stack column pushed per call, with flash and RAM gauges.
  - The old lilac highlighter sweep (F29) becomes the gutter emptying of lilac.
  - The old alien scene (F30) is kept, preceded by the organ's façade.
  - The old code morph (F31) becomes argument lists sinking behind the facade bar; a "magic move" code morph is an earlier video's device.
  - The old side-by-side architectures under a gold arrow (F32) keep the arrow and add the gradient tint.
  - The old recap lines and button tease (F33) become four engraved knobs, a button icon and the façade closing (callback).
- **Organ world.** Every metaphor is from the organ, and each organ part appears once. The cinema (S2-3) is the voice's own example. Organ builders' word for a stop, "register", is a happy coincidence the video leans on; it is not stated as a fact about the hardware.
- **Heavy effects.** The six allotted to this video, each used once, where its meaning is the slide's idea; no swap was needed:
  - `rings`: one bit wired to something that answers;
  - `pageTurn`: finding the register in the manual;
  - `halftone`: a blink too fast to see, averaged into dimness;
  - `exposure`: no power, nothing to see;
  - `shadowsHighlights`: what the facade hides is still there;
  - `linearGradientTint`: abstraction increasing left to right.
- **Page tags** follow the series outline's section tags (PDF pages; the printed page is one less): §7.1 pp. 98, 105–106; §7.2 pp. 98–101; §7.3 pp. 101–105; §7.4 pp. 105–106; §7.5 pp. 105–108; §7.6 pp. 109–110; §7.7 pp. 110–111; §7.8 pp. 111–112; §7.9 pp. 112–114; §7.10 pp. 114–115 (`LEDBlink()` and the closing facade sentence, on p. 115, belong here, by the series' boundary decision).

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 7.1 (hook) | pp. 98, 105–106 |
| F02 | S0.2 | 7.1 (refresher) | — |
| F03 | S1.1 | 7.2 (registers are an API) | p. 98 |
| F04 | S1.2 | 7.2 (nibble table) | pp. 98–99 |
| F05 | S1.3 | 7.2 (bytes, words, test patterns) | pp. 100–101 |
| F06 | S2.1 | 7.3 (logical vs bitwise) | pp. 101–102 |
| F07 | S2.2 | 7.3 (the four operators) | p. 102 |
| F08 | S2.3 | 7.3 (XOR aside) | pp. 104–105 |
| F09 | S2.4 | 7.3 (pause beat 1) | p. 103 |
| F10 | S3.1 | 7.4 (test, set) | p. 105 |
| F11 | S3.2 | 7.4 (clear) | p. 106 |
| F12 | S3.3 | 7.4 (toggle) | p. 106 |
| F13 | S3.4 | 7.4 (pause beat 2) | pp. 105–106 |
| F14 | S4.1 | 7.5 (GPIO, two steps) | pp. 106–107 |
| F15 | S4.2 | 7.5 (the schematic) | p. 107 |
| F16 | S4.3 | 7.5 (direction register) | p. 108 |
| F17 | S4.4 | 7.5 (read-modify-write) | p. 108 |
| F18 | S5.1 | 7.6 (on) | p. 109 |
| F19 | S5.2 | 7.6 (the vendor header) | p. 109 |
| F20 | S5.3 | 7.6 (off, blink) | p. 110 |
| F21 | S6.1 | 7.7 (checks 1–3) | p. 110 |
| F22 | S6.2 | 7.7 (checks 4–6) | pp. 110–111 |
| F23 | S6.3 | 7.7 (inverted logic) | p. 111 |
| F24 | S7.1 | 7.8 (the move) | p. 111 |
| F25 | S7.2 | 7.8 (pause beat 3) | pp. 111–112 |
| F26 | S7.3 | 7.8 (two boards, build switch, spreadsheet) | p. 112 |
| F27 | S8.1 | 7.9 (per-module setup) | pp. 112–113 |
| F28 | S8.2 | 7.9 (interface shapes) | p. 113 |
| F29 | S8.3 | 7.9 (main loop, architecture a → b) | pp. 113–114 |
| F30 | S9.1 | 7.10 (facade vs adapter) | p. 114 |
| F31 | S9.2 | 7.10 (LED facade) | pp. 114–115 |
| F32 | S9.3 | 7.10 (architecture c) | pp. 114–115 |
| F33 | S10.1 | 7.11 (recap) | — |

Per-frame pages are from the page footers in `source/part7.md` (printed page + 1); p. 115 is past that file's end and holds `LEDBlink()` and the closing facade sentence, by the series' boundary decision. Not used, as in the series outline: XOR's applications in graphics and overflow detection; the struct's `BSRR`, `BRR` and `LCKR` beyond their names; the vendors' manual titles; the forward references (SPI, the watchdog, optimization) beyond a name.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the stop row, the board, the code card, the scope panel, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a grand organ console in marketing's bubble, every stop pushed home but one, whose shaft becomes the LED's trace | — |
| S0-2 | one memory column read in four passes: wired bits, a write that lands on the pin, nameplates over addresses, crossed connectors | — |
| S1-1 | a row drawn out of an organ jamb; one knob's tracker pulled taut and its pin sounding | `rings` |
| S1-2 | place values as organ pipe lengths 1′–8′; a ghost 16′ pipe with nowhere to stand | — |
| S1-3 | nibbles docking by shifts; a scrolling hex dump with the marker runs lighting gold; mirror waves | — |
| S2-1 | one key against an eight-key chord | — |
| S2-2 | four 2×2 rule tiles filling, then shrinking into a legend strip | — |
| S2-3 | a cinema screen that plays only for exactly one seat; folded into a truth table and two crescents | — |
| S2-4 | the mask's ones pushing the knobs over; zeros pushing nothing | — |
| S3-1 | a perforated slider under the windchest: wind through one hole | — |
| S3-2 | the mask's fill pouring out of one cell into the other seven | — |
| S3-3 | a reversible piston wired to bit 3, pressed twice | — |
| S3-4 | a sequencer window stepping through three registrations | — |
| S4-1 | the pin's two-way arrow trimmed to one way; a level bar | — |
| S4-2 | the pin's name lifted out of the schematic box and split at its slash | — |
| S4-3 | the manual's pages turned to the word *direction* | `pageTurn` |
| S4-4 | the combination action writing back its stale copy over a stop set in between | — |
| S5-1 | one console whose direction and output jambs are re-engraved for each chip | — |
| S5-2 | a zoom along an address line; a struct template laid on memory | — |
| S5-3 | a rate knob squeezing the wave; the LED's glow broken into dots | `halftone` |
| S6-1 | the board pulled to near-black until the plug seats; coupler tablets tipped one per check | `exposure` |
| S6-2 | a general cancel pushing every setup knob home but the LED pin's; three boards with three faults (callback S6-1's slots) | — |
| S6-3 | voltage drawn as height: an LED lit only across a difference | — |
| S7-1 | a trace lifted and re-soldered one pin along; every `IO1_2` in a spread of code lighting red (callback S4-2) | — |
| S7-2 | the name in front, the tracker behind re-hooked from bit 2 to bit 3 | — |
| S7-3 | a token dropped through the `#if` chain, once to v2 and once onto `#error` (callback S7-2) | — |
| S8-1 | modules lifted out on their own plinths, like organ divisions on their windchests; the I/O map as a stop list | — |
| S8-2 | each call pushing its parameters onto a stack; flash and RAM gauges | — |
| S8-3 | a code gutter emptying of lilac; the architecture growing from (a) to (b) | — |
| S9-1 | an organ's façade sliding in front of its works; the bubble re-lettered against reduced | — |
| S9-2 | argument lists sinking behind the facade bar; the shadows behind it lifted and dropped (callback S8-3) | `shadowsHighlights` |
| S9-3 | one tint across (a), (b) and (c); the chip swapped under a still top (callback S8-3) | `linearGradientTint` |
| S10-1 | four lessons engraved on four knobs; the façade closing over them (callback S9-1) | — |
