# Divide by 200,000
### How a timer turns a fast clock into an exact rate: prescaler and compare, the arithmetic of choosing them, pulse-width modulation, and pruning the prototype before it ships
*An explainer for the timers and pulse-width modulation material of a book on embedded software design, `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 126–140 (printed pp. 125–139). Facts, timer numbers and code are the series outline's checked values (`products/purpose-built/OUTLINE.md`, Part 9 and its Check notes), never the source's slips (Appendix A). Production metadata only: the screen and the voice never cite it.*

A rendered video (Remotion, 1920×1080) of 31 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 31 files `F01.mp3` … `F31.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old "Purpose-Built · video 9 of 11" on the title and end cards is dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; page tags like *[pp. 129–134]* are production notes only. The recorded voice refers only to "this video" (F02), never outside it (Appendix D).
- **No people beyond what is already recorded.** The voice mentions roles only: marketing, market research, engineers, "the next person", "your future self". None is drawn. Marketing appears as a plain slate card headed *marketing*, never as a figure; the old deck's squinting marketing icon is dropped. Chips the voice names (an STM32F103, an MSP430) appear as text in a stat strip only, never as drawn parts or logos; the worked chip is always *our example chip* (Appendix D).
- **Forward references are dropped** on screen. The voice makes none outside the video.
- **Code, register values, timer arithmetic and worked numbers are exactly the old outline's,** with its corrections applied: 785 × 255 gives −0.087% and 784 × 255 gives +0.040% (no "decrease compare"); 1,023 × 230 gives 0.002%, not "less than 0.02%"; the brute-force sample row uses 17 Hz and prescaler 923; 2^24 − 1 is about 16.8 million; prescaler 2 with compare 3 and reset on match is 8 system ticks, not 6; the error formula uses the absolute value. The video's own worked values (13 Hz on the 16-bit timer as 5 × 61,538; 26 Hz on the 8-bit timer as 666 × 231; the 8 Hz answer 1,000 × 250; the 200 Hz PWM example) are the old outline's own calculations with the source's method. Anything drawn that is not from the source is labelled: *illustration* for every watermill drawing and the board's pictures, *for example* for invented values (the 8 → 72 MHz PLL, the 200 Hz switching, the commented-out lines, the example error limit), *sketch* for pseudo-code that is the video's own (the old main loop, the 26 Hz handler). Appendix A.12 lists them.
- **The voiceover is fixed.** Same 31 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (14.64 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "register" (18.24 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.2, F06; S7.2, F22; S8.1, F26), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up. F30 has a 2-second held silence (`<gap 2>`) after its question; it is not a pause beat, has no ring, and nothing moves in it.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S3-1 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: how a clock becomes a count, how far 200,000 overhangs a timer, why counting from zero adds one, how two dividers multiply, which gate the arithmetic takes, why a remainder won't split, how a toggle lands late, what share of each period a pin is high, why a blurred square wave is its own average, where a compiler lifts a read. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S4-1 recalls S3-3's seam; S4-3 recalls S4-2's ruler; S5-1 recalls S3-1's gear train; S8-1 recalls S2-3's footnote; S8-3 and S8-4 recall S8-2's history line and tangle; S9-2 recalls S3-1, S3-4, S7-1 and S8-2).
  - **The metaphor world of this video is a watermill:** the wheel turning, the gears that step its turns down, a peg on a gear's rim tripping a lever once a turn, the buckets round the wheel's rim, the race and its gates that send the water one way or another, the sluice gate that is only open or shut, the stone nut lifted out of gear to stop the stones, the miller's steelyard for weighing a sack. Every mill drawing is labelled *illustration*. Plain diagram motion (a register filling, a waveform drawing, code lines lighting, a number line) needs no metaphor. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra, plumbing, a pharmacy, an archaeological dig, a cockpit, a pipe organ, a pinball machine, a telephone switchboard, a ferris wheel) or from the taken worlds of earlier videos (canal locks among them: the sluice here is a mill's, open or shut, never a lock chamber).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded box, claim ticket, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar, sorting bin, odometer, typewriter, ratchet, slot reel, Droste or dolly zoom, and none of the devices of the standalone videos on this source's first two chapters. Pass and fail marks are never a slide's main idea.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; text is at least 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `linear-progressive-blur` (`linearProgressiveBlur`, S1-1): an RC oscillator's wave, crisp at the left and smeared more and more toward the right: drift piles up with time into timing error;
    - `cylinder` (S2-3): an 8-bit counter strip wrapped round a turning drum like the buckets of a waterwheel, so 255 sits beside 0: an overflow is one full turn, a divide by 256;
    - `starburst` (S3-3): rays from `20.000 Hz` as 1,000 × 200 lands: the one exact answer, zero error;
    - `radial-progressive-pixelate` (`radialProgressivePixelate`, S4-4): the three 17 Hz answers round a blinking LED dissolve into the same coarse blocks while the LED stays crisp: at a blink, nobody can tell them apart;
    - `blur` (S7-3): a fast PWM trace blurred until the square wave is a flat band at its average: what the eye does to a fast flicker, and why it looks dim;
    - `film-burn` (`filmBurn`, S9-1): the loop panel freezes like a jammed film frame and burns through: the function spinning forever on a stale copy.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½; exponents as `2^n` in mono.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 20:22.7 of recorded speech (1,222.72 s over 31 frames, including the three 4 s pauses and one 2 s held silence), about **20:43** with ~0.65 s per scene for tails and gaps. 10 sections, 31 slides. |
| **Assumed audience** | A programmer who can read C (variables, functions, pointers, `#define`, bitwise operators at least by name) and wants to write software for a microcontroller. No electronics beyond "a voltage is high or low" and "an LED lights when current flows". Comfortable with division and percentages; nothing more. |
| **Thesis** | A timer is a counter fed by a clock, running in the silicon beside your code. A prescaler and a compare register divide the clock twice, so interrupt frequency = clockIn / (prescaler × compare). Registers have sizes, so picking the two numbers is a small optimisation: factor when the division comes out whole and the pieces fit, otherwise round and check the error, search, or move to a bigger timer, and decide what error you can live with. Counting from zero adds one. A second compare register turns the timer into a PWM generator: one compare sets the period, the other the duty cycle, and the hardware does the switching. Before shipping, prune the prototype into version control and keep what is cheap and likely to matter. |
| **One-line answer** | Know the hardware well enough to make it keep time for you. |

### Terminology (each said once, when it first appears; all are already in the recorded voiceover)
- **Blink rate vs toggle (interrupt) rate:** one blink is an on and an off, so the interrupt rate is twice the blink rate (6.5 → 13 Hz, 8.5 → 17 Hz, 10 → 20 Hz, 8 → 16 Hz).
- **Register** (an address whose bits drive the hardware); **interrupt** (the hardware calling a function of yours).
- **Timer** (a counter fed by a clock); **system clock**; **crystal**; **phase-locked loop (PLL)**; **internal RC oscillator**; **drift**.
- **Prescaler; counter; compare register; match; reset on match; overflow** (an implied match at 255 for an 8-bit timer).
- **Divide-by amount** (what the math means by prescaler and compare); **zero-based register** (holds one less).
- The register set: **counter, compare, action, clock, prescaler, control, interrupt registers.**
- **Interrupt frequency** = clockIn / (prescaler × compare); **frequency = 1 / period**; **minimum prescaler; maximum prescaler; error %; factoring; doubling; brute force.**
- **Exception** (no prescaler fits); **counting in the handler.**
- **Pulse-width modulation (PWM); duty cycle; average; compare A** (the period) and **compare B** (the duty cycle); **switching frequency**.
- **Version control, tagged; dependency injection; I-O mapping header; processor hardware layer; `volatile`.**

### Notation on screen
- **Words in Figtree; code, register values and numbers in JetBrains Mono** (ligatures off). Thousands with commas (`200,000`, `1,023`, `65,535`); `×` for multiplication and `/` or `÷` for division, as the old outline writes them; frequencies with units (`19.983 Hz`, `17.00015 Hz`); errors as `0.030%`, `0.002%`, `0.0009%`.
- **The formula** always as `interruptFrequency = clockIn / (prescaler × compare)`; **the error** always as `error % = 100 × |goal − actual| / goal`.
- **Binary** grouped in fours from the right (`11 0000 1101 0100 0000`); register cells numbered from the right (bit 0).
- **Divide-by amounts** in the math; register contents shown only where the voice says them (`999`, `249`).
- **The header strip** `our example chip · 8-bit · 4 MHz` sits along the top edge from S1-2 through the math slides; the constraints read `compare ≤ 255 · prescaler ≤ 1,023`.
- **Product names** only as text in S1-2's stat strip (`STM32F103`, `MSP430`), never as logos or drawn parts.
- **Never more than ~3 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- LED is said "L-E-D"; PLL "P-L-L"; RC "R-C"; PWM "P-W-M"; I/O "I-O" (written so in the script).
- STM32F103 is said "S-T-M thirty-two F one-oh-three"; MSP430 "M-S-P four-thirty".
- Units are spoken in full: "megahertz", "hertz", "milliseconds". Numbers are read as written in the script (`255`, `65,535`, `784.31`, `17.00015`); some are written out in words ("two hundred thousand", "four million"). See Appendix B.

### Visual language
- **Ground and type,** the series' (`products/purpose-built/OUTLINE.md` §11): near-black ground #16181d, warm paper-white text #ebe7e0, dim text #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for code, registers and numbers.
- **Roles have colours, everywhere,** as in the series:
  - **blue** #6aa9ff: software you write (code cards, modules, the main loop, the application);
  - **teal** #5ec4b6: interfaces and abstraction layers (the I-O mapping, the processor hardware layer, the injected I-O handler); also the flowchart's decision gates;
  - **slate** #9aa3b5 with **copper** #e08a5b: hardware (the microcontroller, the timer block, the crystal, the PLL) and its pins, wires and traces;
  - **lilac** #b39dff: registers and bits (counter, compare, prescaler rows, A and B, register values);
  - **gold** #ffbf5e: signals and time (clock lines, waveforms, frequencies, periods, the footnote); also the countdown ring;
  - **rose** #ee8fd8: interrupts and events (the interrupt line, ISR cards, interrupt counters);
  - **green** #5fd99a with ✓ / **red** #ff6b6b with ✗: results (exact, fits; overflows, exceptions, late).
- **The watermill's own colours**, used only inside mill drawings and always labelled *illustration*: **mill water** #4d8db0 (the race, the wheel's water) and **mill timber** #a07a55 (the wheel, the gears' wooden faces, the steelyard's beam). They carry no role; a gear that stands for a register still takes a lilac tag.
- **Code cards** keep the series' gutter roles: blue for application lines, lilac for register access, rose for interrupt handlers.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with labelled copper pins: an LED on one, a button on another; a slate timer block inside the chip from S0-2 on. In S0-1, S0-2, S1-1, S2-4 (opened up as the timer's register cabinet), S5-2, S6-1, S6-2, S7-5 and S9-2.
2. **The register row.** Lilac bit cells numbered from the right, set bits filled; as a counter it counts in binary. In S0-1, S1-1, S1-2, S2-1, S2-3, S3-2, S3-3, S4-1, S5-1, S9-1.
3. **The scope panel.** A dark panel with a faint grid along the lower half; gold lanes for clocks, counters and the LED's trace; rose ticks for interrupts. In S0-2, S1-1, S2-1, S2-2, S5-2, S6-1, S7-1 to S7-5, S9-1, S9-2.
4. **The flowchart.** Built in S3-4 as a millrace with gates (teal decision gates, blue step boxes, mill-water channels). It then sits small in the lower-left corner and its water takes each case's path: S4-1 (first gate shut; *fits?* open), S4-2 (*double?* shut, on to brute force), S5-1 (*fits?* shut: exception), S9-2 (its three exits).
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples
- **The blinking-LED gadget:** a board with an LED and a button. Its old main loop toggled the LED "whenever it gets around to it"; marketing asks for exact rates (6.5, 8.5, 10 Hz), then brightness levels (100, 80, 70, 50%), then ships a blue LED at 8 Hz and full brightness.
- **Our example chip:** 8-bit, 4 MHz clock, two 8-bit timers and a 16-bit timer (compare ≤ 255 on the 8-bit timer, ≤ 65,535 on the 16-bit one), a 10-bit prescaler (≤ 1,023) shared with nothing else. Never named as a part.
- **The settings table** (divide-by amounts, 4 MHz):

  | blink | interrupt | timer | prescaler | compare | actual | error |
  |---|---|---|---|---|---|---|
  | 10 Hz | 20 Hz | 8-bit | 1,000 | 200 | 20.000 Hz | 0% |
  | 8.5 Hz | 17 Hz | 8-bit | 997 | 236 | 17.00015 Hz | 0.0009% |
  | 6.5 Hz | 13 Hz | 16-bit | 5 | 61,538 | 13.0001 Hz | 0.0008% |

  The 8-bit alternative for 13 Hz: 666 × 231 = 26.00003 Hz, toggling every second interrupt.
- **PWM:** from two interrupts at the 20 Hz setting (160 + 40 ticks of 200); in hardware with A = 100 and B = 80, 70, 50; for example 4 MHz ÷ (200 × 100) = 200 Hz switching, 5 ms a cycle.
- **The prototype's nine modules** (Main, Init, I/O mapping with V1 and V2, LED, Button, LED timer, LED PWM, I/O pin handler, Processor HAL) and the shipped four (Main → LED timer → I/O mapping (V1, V2) and Processor HAL).

### Pause beats (4 s countdown ring each)
1. **S2.2 (F06), ticks between matches.** *Prescaler 2, compare 3, reset on match. How many system-clock ticks from one match to the next?* *(Not six. Eight. After three, the counter goes back to zero, so it visits 0, 1, 2 and 3: four counts, two clock ticks each. Counting from zero adds one.)*
2. **S7.2 (F22), PWM from two interrupts.** *The 20 Hz setting: the counter ticks 4,000 times a second and compare is 200. Interrupt 1 turns the LED on and sets a new compare; interrupt 2 turns it off and sets another. Keep the same 200-tick cycle with the LED on 80% of it. What goes in each blank?* *(160, then 40. The two halves still add up to 200 ticks, so the cycle still lasts 50 ms: on for 40, off for 10.)*
3. **S8.1 (F26), the final blink rate.** *An 8 Hz blink, on our example chip. Find a prescaler and a compare.* *(Double the blink rate first: a 16 Hz interrupt. 4,000,000 / 16 = 250,000, a whole number. It splits into 1,000 × 250; 1,000 fits the prescaler and 250 fits under 255. Exactly 16 Hz, zero error. Zero-based registers would hold 999 and 249.)*

---

## S0. Cold open (~1.1 min) *[p. 126]*

**S0.1: Where we are**
- A small board: a microcontroller, an LED on one pin, a button on another.
- The old main loop toggles the LED whenever it gets around to it; a button press makes it blink faster.
- Two ideas carry the rest: a register is an address whose bits drive the hardware; an interrupt is the hardware calling a function of yours the moment something happens.

*Voiceover (recorded, F01, 26.56 s; cues s1 7.92 · s2 14.64 · s3 21.44):*
> Here's where we are. A small board: a microcontroller, an L-E-D on one pin, and a button on another. {s1} The main loop toggles the L-E-D whenever it gets around to it, and a button press makes it blink faster. {s2} Two ideas carry everything that follows. A register is an address whose bits drive the hardware. {s3} And an interrupt is the hardware calling a function of yours, the moment something happens.

*Animation, slide S0-1 · Where we are*
- On "board:" (2.00 s) the board (recurring 1) sets in the left half: a slate microcontroller with labelled copper pins. On "L-E-D" (4.56 s) one pin draws out to a blue LED; on "button" (6.32 s) another draws out to a push button.
- s1 (7.92 s): on "loop" (8.24 s) a blue code card sets at the right (*sketch*):
  ```
  loop forever:
      if enough time has passed: toggle LED
      if button pressed: halve the delay
  ```
  On "whenever" (9.84 s) a small blue marker runs down the card's lines and back up, its laps of uneven length; each time it passes `toggle LED` the LED flips, at uneven intervals. On "faster." (13.28 s) the button presses, the last line flashes, and the flips come closer together, still uneven.
- **The device: a bit wired to its pin.** s2 (14.64 s): on "register" (18.24 s) the register row (recurring 2) sets under the chip: eight lilac cells numbered 7 … 0, with a slate tag on its left, *an address*. On "bits" (19.76 s) a copper wire draws from bit 3 to the LED's pin; on "drive" (20.08 s) bit 3 fills and the LED lights; on "hardware." (20.80 s) it clears and the LED goes dark: *an address whose bits drive the hardware*.
- s3 (21.44 s): on "interrupt" (22.24 s) a rose line draws from the button's pin to a small rose box, *a function of yours*; on "moment" (25.28 s) the button is pressed and a rose pulse runs the line into the box at once, which flashes: *the hardware calls your code*.

**S0.2: Three exact blink rates**
- The blink is uneven, because the LED toggles when the loop gets to it.
- Marketing wants the button to step through three exact blink rates: 6.5, 8.5 and 10 Hz. For the first time, the software has to keep time.
- One blink is an on and an off, so 10 Hz means 20 toggles a second; 8.5 means 17 and 6.5 means 13. Title: *Divide by 200,000*.

*Voiceover (recorded, F02, 37.12 s; cues s1 5.44 · s2 21.00 · s3 32.96):*
> Right now the blink is uneven. The L-E-D toggles when the loop gets to it. {s1} Then marketing comes back. The button should step through three exact blink rates: six and a half, eight and a half, and ten hertz. Whenever it gets around to it isn't good enough any more. For the first time, the software has to keep time. {s2} One blink is an on and an off. So a 10 hertz blink means 20 toggles a second. Eight and a half means 17, and six and a half means 13. Hold on to that 20. {s3} This video is about hitting those numbers exactly, with a timer.

*Animation, slide S0-2 · Three exact blink rates*
- On "uneven." (1.44 s) the scope panel (recurring 3) opens along the bottom and the LED's gold trace draws with pulses of uneven width. On "loop" (4.00 s) a dashed line drops from each edge to the moment the code card's marker passed `toggle LED`: the edges follow the loop, not a clock.
- s1 (5.44 s): on "marketing" (5.76 s) a plain slate card slides in at upper right, headed *marketing* (no figure). On "exact" (9.32 s) its first line writes, *three exact blink rates*; chips follow as named: *6.5 Hz* on "six" (10.80 s), *8.5 Hz* on "eight" (11.76 s), *10 Hz* on "ten" (12.84 s). On "Whenever" (14.00 s) the uneven trace below flickers once; on "time." (20.08 s) the card's word *exact* takes a gold underline.
- **The device: one blink split into its two toggles.** s2 (21.00 s): on "blink" (21.20 s) one pulse lifts out of the trace and enlarges at centre; its rising edge flashes on "on" (21.92 s), *toggle*, and its falling edge on "off." (22.72 s), *toggle*. On "10" (23.80 s) a one-second bracket holds ten even pulses; on "20" (25.04 s) their edges drop out as 20 gold ticks in a row: *10 Hz blink = 20 toggles a second*. On "17," (27.84 s) the *8.5 Hz* chip takes *→ 17*; on "13." (30.00 s) the *6.5 Hz* chip takes *→ 13*. On "20." (31.92 s) the 20 is ringed in gold.
- s3 (32.96 s): on "video" (33.20 s) the title sets across the upper half: **Divide by 200,000** (no series line). On "exactly," (35.12 s) the trace below redraws with even edges; on "timer." (36.52 s) a slate timer block appears inside the chip on the board.

---

## S1. Where the time comes from (~1.4 min) *[pp. 126–127]*

**S1.1: A timer is a counter**
- A timer is a counter fed by a clock: every tick, the count goes up by one. It runs in the silicon, beside your code, so counting costs the code nothing; it is only as precise as its clock.
- Most chips multiply a slow, cheap crystal up with a phase-locked loop (8 MHz in, 72 MHz out, *for example*).
- Many small chips use an internal RC oscillator instead: cheaper, but it drifts, and drift becomes error in anything timed.

*Voiceover (recorded, F03, 34.72 s; cues s1 13.76 · s2 25.08):*
> A timer is a counter fed by a clock: every tick, the count goes up by one. It runs in the silicon, beside your code, so counting costs your code nothing. But it's only as precise as its clock. {s1} So where does that clock come from? Most chips multiply a slow, cheap crystal up with a phase-locked loop, a P-L-L. Eight megahertz in, seventy-two out, say. {s2} Many small chips skip the crystal and use an internal R-C oscillator. It's cheaper, but it drifts, and drift becomes error in anything timed.

*Animation, slide S1-1 · A timer is a counter*
- On "counter" (1.04 s) the register row becomes a counter reading `0000 0000`; on "clock:" (2.08 s) a gold clock line starts along the scope. On "tick," (3.20 s) each gold tick adds one: `0000 0001`, `0000 0010`, `0000 0011` …; on "one." (4.88 s) a small caption, *+1 per tick*. On "silicon," (6.40 s) counter and clock slide inside the board's timer block; on "beside" (7.16 s) the code card sits beside the chip, its marker running; on "nothing." (10.00 s) the marker's pace stays the same while the counter climbs: *runs in the silicon, beside your code*. On "precise" (11.92 s) the clock line brightens: *only as precise as its clock*.
- s1 (13.76 s): on "come" (14.92 s) the clock line traces back to the edge of the chip. On "crystal" (18.28 s) a slate crystal can sets on the board, with a copper trace into the chip; on "phase-locked" (19.36 s) a slate *PLL* box appears inside the chip. On "Eight" (22.00 s) a slow gold wave enters it, *8 MHz*; on "seventy-two" (23.20 s) a dense wave leaves it, *72 MHz* (*for example*), and fans out to the core and the timer block.
- **The device: drift that blurs with time. `linearProgressiveBlur`, the video's only one.** s2 (25.08 s): on "skip" (26.08 s) the crystal can fades; on "internal" (27.64 s) a small *internal RC* block appears inside the chip; on "oscillator." (28.60 s) its gold wave draws under a faint reference wave, the two in step at the left. On "drifts," (30.88 s) the RC wave's edges slip further out of step toward the right, and the effect blurs the wave progressively along the time axis: crisp at the left (now), smeared at the right (later). On "error" (32.88 s) a red bracket at the right measures the gap between the two waves' edges: *drift ⇒ timing error*. On "timed." (34.00 s) the blur holds; the effect ends with the scene.

**S1.2: Divide by 200,000**
- Engineers describe a chip in one breath: the part, its bits, its clock (an STM32F103, 32-bit, 72 MHz; an MSP430, 16-bit, 16 MHz). Our example chip: 8-bit, 4 MHz.
- A 20 Hz interrupt means dividing 4,000,000 ticks a second down to 20: dividing by 200,000.
- The chip has two 8-bit timers (up to 255) and a 16-bit one (up to 65,535). 200,000 needs 18 bits; none of them can count that high. The fix is a prescaler.

*Voiceover (recorded, F04, 48.00 s; cues s1 15.84 · s2 20.48 · s3 29.44 · s4 45.68):*
> Engineers describe a chip in one breath: the part, how many bits, and the clock. An S-T-M thirty-two F one-oh-three, 32-bit, 72 megahertz. An M-S-P four-thirty, 16-bit, 16 megahertz. {s1} Our example chip is small: 8-bit, with a 4 megahertz clock. {s2} For a 20 hertz interrupt, the timer has to divide four million ticks a second down to twenty. That's dividing by two hundred thousand. {s3} The chip has two 8-bit timers and a 16-bit one. An 8-bit counter tops out at 255, the 16-bit one at 65,535. Two hundred thousand needs eighteen bits. None of them can count that high. {s4} The fix is called a prescaler.

*Animation, slide S1-2 · Divide by 200,000*
- On "breath:" (1.92 s) a three-column strip sets: *part* · *bits* · *clock*. On "S-T-M" (5.76 s) its first row fills, `STM32F103 · 32-bit · 72 MHz`; on "M-S-P" (11.52 s) the second, `MSP430 · 16-bit · 16 MHz`.
- s1 (15.84 s): on "example" (16.20 s) a third row fills, `our example chip · 8-bit · 4 MHz`; the first two dim, and on "clock." (19.60 s) this row lifts to the top edge as the header strip, which stays for the math slides.
- s2 (20.48 s): on "interrupt," (21.44 s) a gold *20 Hz* target sets at the right; on "four" (23.52 s) a dense gold tick stream runs in at the left, *4,000,000 ticks a second*. On "dividing" (26.88 s) the line `4,000,000 Hz ÷ 20 Hz =` writes between them, and on "thousand." (28.32 s) `200,000` lands.
- **The device: 200,000 in binary, laid over the timers.** s3 (29.44 s): on "two" (30.16 s) two 8-bit register rows set in the lower half, and on "16-bit" (31.88 s) a 16-bit row under them, all right-aligned. On "255," (34.88 s) the 8-bit rows fill to `1111 1111`, *255*; on "65,535." (37.84 s) the 16-bit row fills, *65,535*. On "eighteen" (42.32 s) 200,000 drops in above them as 18 gold bits, `11 0000 1101 0100 0000`, right-aligned: it hangs 10 cells past the 8-bit rows and 2 cells past the 16-bit row. On "None" (43.68 s) the overhanging cells turn red.
- s4 (45.68 s): on "prescaler." (46.96 s) a lilac *prescaler* box slides in front of the counter's input, an empty *÷* in it.

---

## S2. Timer pieces (~2.7 min) *[pp. 127–129]*

**S2.1: Prescaler, counter, compare**
- The system clock ticks along the top. The prescaler divides it before the counter sees it: with a prescaler of 2, one counter tick for every two clock ticks.
- The counter climbs on the slow clock: 0, 1, 2, 3, and on up.
- The compare register, set to 3, is checked on every tick: no, no, no, yes. The match is where something happens; then the timer keeps counting or resets to zero, depending on the setup.

*Voiceover (recorded, F05, 41.84 s; cues s1 5.20 · s2 15.84 · s3 22.72):*
> Here's how the pieces fit. Along the top, the system clock, ticking. {s1} The prescaler divides that clock before the counter ever sees it. With a prescaler of two, the counter's clock runs at half speed: one tick for every two above. {s2} The counter climbs on the slow clock: zero, one, two, three, and on up. {s3} And the compare register watches. Set it to three. On every tick, the timer asks: is the count equal to three? No, no, no, yes. That match is where something happens. Then the timer keeps counting, or resets to zero, depending on how you set it up.

*Animation, slide S2-1 · Prescaler, counter, compare*
- On "top," (2.40 s) the scope panel widens across the middle of the frame. Lane 1 draws on "system" (3.12 s), *system clock*, 12 gold cycles across, and ticks on "ticking." (4.28 s).
- s1 (5.20 s): on "prescaler" (5.36 s) a lilac *÷ 2* box sits at the left of lane 2. On "half" (12.24 s) lane 2 draws: one slow cycle under every two above, with faint dashed guides joining each slow edge to the edge above it; on "every" (14.40 s) the clock cycles above flash in pairs.
- s2 (15.84 s): on "counter" (16.00 s) lane 3, *counter*, sets lilac cells under the slow cycles. They fill as said: `0` on "zero," (18.40 s), `1` on "one," (19.28 s), `2` on "two," (20.16 s), `3` on "three," (21.00 s), then `4` and `5` on "up." (22.04 s).
- **The device: a comparator under every cell.** s3 (22.72 s): on "compare" (22.96 s) a lilac register sets at the left of lane 4; on "three." (25.84 s) it reads `3`. On "asks:" (28.24 s) a small `=?` gate opens under each counter cell, joined to the `3`. The gates answer as said: `≠` on "No," (31.28 s), `≠` on "no," (32.00 s), `≠` on "no," (32.80 s), and `=` on "yes." (33.60 s), which flashes green. On "something" (35.60 s) a gold spark leaves the `=` cell: *match*. On "keeps" (37.68 s) lane 3 runs on, `4`, `5`; on "resets" (39.04 s) a ghost row under it shows `0`, `1` after the `3` instead, and both take one caption, *depends on how you set it up*.

**S2.2: Pause: ticks between matches**
- With reset on match, the count goes 0, 1, 2, 3, and then?
- Pause beat: prescaler 2, compare 3, reset on match. How many system-clock ticks from one match to the next?
- Eight, not six: after 3 the counter goes back to 0, so it visits 0, 1, 2 and 3, four counts of two clock ticks each. Counting from zero adds one.

*Voiceover (recorded, F06, 33.48 s; cues s1 7.84 · s2 19.80 · s3 19.80; gap 15.80–19.80 s):*
> Now set the timer to reset on a match. The count goes zero, one, two, three, and then? {s1} Prescaler two, compare three, reset on match. How many ticks of the system clock pass from one match to the next? {s2} `<gap 4>` {s3} Not six. Eight. After three, the counter goes back to zero, so it visits zero, one, two and three: four counts, two clock ticks each. Counting from zero adds one.

*Animation, slide S2-2 · Pause: ticks between matches*
- On "reset" (1.44 s) lane 3 is redrawn and retitled *reset on match*; its cells fill as said: `0` on "zero," (3.92 s), `1` on "one," (4.72 s), `2` on "two," (5.44 s), `3` on "three," (6.36 s). On "then?" (7.04 s) the next cell sits blank with a `?`.
- s1 (7.84 s): on "Prescaler" (7.84 s) the question card sets in the upper middle: *Prescaler 2 · compare 3 · reset on match. How many system-clock ticks from one match to the next?* On "next?" (15.40 s) the card is complete.
- Gap (15.80–19.80 s): everything holds; the countdown ring (recurring 5) runs in the top-right corner, and nothing else moves.
- **The device: the clock ticks numbered under a bracket.** s3 (19.80 s): on "six." (20.20 s) a faint `2 × 3 = 6` appears beside the card and is struck through; on "Eight." (21.08 s) a big gold **8** sets beside it. On "After" (22.04 s) the blank cell fills `0`, then `1`. On "visits" (25.32 s) a gold bracket spans one match to the next, and the four counter cells inside it light as said: on "zero," (25.88 s), "one," (26.52 s), "two" (27.08 s) and "three:" (28.04 s). On "two" (29.48 s) the system-clock ticks under the bracket number themselves 1 … 8, two under each cell. On "Counting" (31.16 s) a caption: *counting from zero adds one*.

**S2.3: Counting from zero adds one**
- A counter that starts at 0 and resets at N takes N + 1 steps, so compare 3 divides by 4. Many prescaler registers work the same way.
- From here on, prescaler and compare in the math mean how much each one divides by; the register holds one less (divide by 1,000 ⇒ write 999). Check your manual: not every chip counts from zero.
- Some timers only act on overflow: an implied match at 255 for an 8-bit timer, so they divide by 256.

*Voiceover (recorded, F07, 46.48 s; cues s1 11.68 · s2 31.12 · s3 40.96):*
> That off-by-one matters. A counter that starts at zero and resets at N takes N plus one steps, so compare three divides by four. {s1} Many prescaler registers work the same way. So from here on, prescaler and compare in the math mean how much each one divides by. The register holds one less: to divide by a thousand, write 999. Check your manual, because not every chip counts from zero. {s2} Some timers only act when they overflow. That's an implied match at 255 for an 8-bit timer, so they divide by 256. {s3} So: in the math, divide-by amounts. In the register, one less.

*Animation, slide S2-3 · Counting from zero adds one*
- On "N" (5.28 s) the counter lane shrinks to a strip of cells `0 … N`; on "plus" (6.72 s) a bracket counts them, *N + 1 steps*. On "four." (10.72 s) the example writes under it: `compare 3 ⇒ divides by 4`.
- s1 (11.68 s): on "prescaler" (12.00 s) the lilac prescaler box takes the same bracket. On "math" (17.92 s) a gold label, *divide-by amount*, sits over both boxes; on "holds" (22.00 s) a lilac register cell appears beside each, *register = divide-by − 1*. On "thousand," (24.36 s) the prescaler's divide-by tag reads `1,000`, and on "999." (25.60 s) its register cell rolls to `999`. On "manual," (27.92 s) a slate tag: *check your manual: not every chip counts from zero*.
- **The device: the counter wrapped round a waterwheel's rim. `cylinder`, the video's only one.** s2 (31.12 s): on "overflow." (32.72 s) an 8-bit counter strip, `0 1 2 … 254 255`, is wrapped by the effect round a turning drum like the buckets round a waterwheel's rim (*illustration*); its length equals the drum's circumference, so `255` sits beside `0`. Cells are thin; labels show on every 16th cell and on 253–255 and 0–2. On "255" (35.20 s) the drum turns until `255` comes to the front, flagged gold, *implied match*; on "256." (39.12 s) one more step brings `0` round, and a turn counter beside the drum ticks: *1 turn = 256 counts*. The effect ends about 40.5 s, and the drum unrolls back to a flat strip.
- s3 (40.96 s): on "math," (41.92 s) the gold footnote sets along the bottom edge and stays for the rest of the video: *In the math, prescaler and compare mean divide-by amounts. A register that counts from 0 holds one less: divide by 1,000 ⇒ write 999. Check your manual.* On "register," (44.64 s) its second sentence brightens; on "less." (45.84 s) it settles.

**S2.4: What a timer is made of**
- A timer is a handful of registers; names differ by vendor, the jobs don't.
- Counter (ticks so far); compare (the target, often two or three); action (what a match does: raise an interrupt, stop or keep counting, reload the counter, or drive an output pin with no code running).
- Clock (which clock comes in) and prescaler; control (starts it) and interrupt registers (enable, clear, report). To learn a new chip's timer, read the vendor's sample code with the datasheet open.

*Voiceover (recorded, F08, 39.52 s; cues s1 6.00 · s2 12.88 · s3 23.44 · s4 28.16 · s5 34.72):*
> A timer is a handful of registers. Names differ by vendor; the jobs don't. {s1} The counter holds the ticks so far. The compare register holds the target; there are often two or three. {s2} The action register says what happens on a match. It can raise an interrupt, stop or keep counting, reload the counter, or drive an output pin, with no code running. {s3} A clock register picks which clock comes in, and the prescaler divides it. {s4} The control register starts it, and the interrupt registers enable, clear and report its interrupts. {s5} To learn a new chip's timer, read the vendor's sample code with the datasheet open.

*Animation, slide S2-4 · What a timer is made of*
- On "handful" (1.04 s) the board's timer block opens up into a slate cabinet holding seven empty lilac register rows. On "vendor;" (3.76 s) their name tags flicker through several spellings, and on "jobs" (4.72 s) settle on plain job names.
- s1 (6.00 s): on "counter" (6.16 s) `COUNTER` lights, *ticks so far*, and counts; on "compare" (8.56 s) `COMPARE` lights, *the target*; on "two" (11.60 s) two more compare rows fan out behind it.
- **The device: a rotary selector for what a match does.** s2 (12.88 s): on "action" (13.04 s) `ACTION` lights and a four-position rotary selector grows beside it. On "match." (15.04 s) a spark runs from `COMPARE` to the selector. It clicks to each position as said: rose *interrupt* on "interrupt," (16.56 s); gold *stop / keep counting* on "stop" (17.56 s); gold *reload* on "reload" (19.20 s); copper *pin: high / low / toggle* on "drive" (20.56 s), where a copper wire runs out to the LED's pin. On "running." (22.64 s) the code card beside the cabinet goes dark, and the LED still flips.
- s3 (23.44 s): on "clock" (23.60 s) `CLOCK` lights with a two-way switch, *system* / *peripheral*; on "prescaler" (26.48 s) `PRESCALER` lights, and on "divides" (27.12 s) a `÷` sets in it.
- s4 (28.16 s): on "control" (28.44 s) `CONTROL` lights; on "starts" (29.28 s) its start bit fills and the counter begins to climb. On "interrupt" (30.40 s) `INTERRUPT` lights with three bits, which fill as said: on "enable," (31.44 s), "clear" (32.36 s) and "report" (33.04 s).
- s5 (34.72 s): on "sample" (37.28 s) a blue sample-code card slides in beside the cabinet; on "datasheet" (38.32 s) a slate datasheet page beside it, and one line of the code is joined to one cabinet row by a thin line.

---

## S3. The math: 20 Hz (~2.9 min) *[pp. 129–134]*

**S3.1: Two dividers in a row**
- A timer is two dividers in a row: the 4 MHz clock comes in; the prescaler divides it; the counter divides again (it counts up to compare, matches and starts over). What comes out is the interrupt frequency.
- `interruptFrequency = clockIn / (prescaler × compare)`.
- You know the clock and the goal; frequency is one over the period (20 Hz is once every 50 ms). Picking the two numbers is an optimisation problem.

*Voiceover (recorded, F09, 38.96 s; cues s1 8.28 · s2 10.72 · s3 19.68 · s4 26.88):*
> Now the math. A timer is two dividers in a row. Our example chip's four megahertz clock comes in on the left. {s1} The prescaler divides it first. {s2} Then the counter divides again: it counts up to compare, matches, and starts over. What comes out is the interrupt frequency. {s3} As a formula: interrupt frequency equals clock in, divided by prescaler times compare. {s4} You know the clock, and you know the goal. Frequency is one over the period, so 20 hertz means once every fifty milliseconds. Picking the two numbers is an optimisation problem.

*Animation, slide S3-1 · Two dividers in a row*
- On "math." (0.48 s) the header strip brightens. **The device: a two-stage reduction gear train, driven by a mill wheel.** On "row." (3.52 s) a gear train sets across the middle (*illustration*): a waterwheel at the left with a small pinion on its axle, two reduction gears, and an output shaft at the right. On "four" (5.52 s) the wheel turns fast under a gold *4 MHz* on its axle; on "left." (7.44 s) the pinion spins with it.
- s1 (8.28 s): on "prescaler" (8.40 s) the first gear meshes with the pinion, lilac tag *÷ prescaler*; on "first." (9.76 s) it visibly turns slower.
- s2 (10.72 s): on "counter" (11.20 s) the second gear meshes, lilac tag *÷ compare*, slower again. On "compare," (14.04 s) a single peg on its rim comes round to a trip lever; on "matches," (14.64 s) the peg trips it; on "over." (15.92 s) the peg sets off on its next turn. On "interrupt" (18.00 s) each trip sends a rose pulse along a line from the output shaft: *interrupt frequency*.
- s3 (19.68 s): on "formula:" (20.16 s) the formula types under the train, `interruptFrequency = clockIn / (prescaler × compare)`, and each term lights its part as said: the wheel on "clock" (22.80 s), the first gear on "prescaler" (24.40 s), the second on "compare." (25.60 s).
- s4 (26.88 s): on "clock," (27.36 s) `clockIn = 4 MHz` fills; on "goal." (28.48 s) `interruptFrequency = 20 Hz`. On "period," (31.12 s) a gold period bracket draws between two rose pulses, and on "fifty" (34.32 s) it reads `1 / 20 Hz = 50 ms`. On "optimisation" (37.44 s) the two gear tags blink as empty slots: *pick prescaler and compare*.

**S3.2: Every register has a size**
- n bits hold 2^n values, so the largest is one less: 8 bits up to 255; 10 bits up to 1,023 (our prescaler); 16 bits up to 65,535; 24 bits about 16.8 million.
- Signed numbers spend the top bit on the sign: a signed 8-bit value runs from −128 to 127. Even 64 bits can't count the orders of a shuffled deck of cards.
- Three rules for our timer: whole numbers only; compare at most 255; prescaler at most 1,023.

*Voiceover (recorded, F10, 45.20 s; cues s1 22.72 · s2 35.60):*
> And every register has a size. N bits hold two to the N values, so the largest is one less. Eight bits go up to 255. Ten bits, 1,023: that's our prescaler. Sixteen bits, 65,535. Twenty-four bits, about sixteen point eight million. {s1} Signed numbers spend the top bit on the sign, so a signed 8-bit value runs from minus 128 to 127. Even 64 bits can't count the orders of a shuffled deck of cards. {s2} So for our timer, three rules. Whole numbers only. Compare at most 255. Prescaler at most 1,023.

*Animation, slide S3-2 · Every register has a size*
- On "size." (1.52 s) a ladder of lilac bit rows begins at the left; on "two" (3.68 s) a rule sets above it, `n bits ⇒ 2^n values · largest 2^n − 1`. **The device: every added bit doubles the reach.** Beside each row a gold reach bar runs on a doubling scale, one equal step per bit, so each row's bar ends a fixed step past the last. Row by row as said: 8 cells and `255` on "Eight" (7.44 s); 10 cells and `1,023` on "Ten" (10.48 s), tagged *our prescaler* on "prescaler." (13.68 s); 16 cells and `65,535` on "Sixteen" (14.72 s); 24 cells and `16,777,215` on "Twenty-four" (18.96 s), with *≈ 16.8 million* on "million." (21.68 s).
- s1 (22.72 s): on "top" (24.00 s) the 8-bit row's top bit turns rose, *sign*; on "minus" (27.60 s) its range reads `−128 …`, completed `… 127` on "127." (29.40 s). On "64" (31.44 s) a 64-cell row runs along the bottom with its reach, `≈ 1.8 × 10^19`; on "deck" (34.16 s) a flat card-deck icon sets beside it, `52! ≈ 8 × 10^67 orders`, and its gold bar runs on far past the 64-bit bar's end.
- s2 (35.60 s): on "three" (36.96 s) three lilac cards set over the ladder, filled as said: *whole numbers* on "Whole" (38.16 s), *compare ≤ 255* on "Compare" (39.52 s), *prescaler ≤ 1,023* on "Prescaler" (42.40 s).

**S3.3: Round it, or factor it**
- First try, the smallest prescaler that could work: pin compare at 255 and solve, 4,000,000 / (255 × 20) = 784.31.
- Round up to 785: 19.983 Hz, under a tenth of a percent slow (−0.087%). Round down to 784: 20.008 Hz, four hundredths of a percent fast (+0.040%). Close, not exact, and compare can't go past 255.
- Better: prescaler × compare = 4,000,000 / 20 = 200,000 = 1,000 × 200. 1,000 fits in 10 bits, 200 in 8. Exactly 20 Hz, zero error.

*Voiceover (recorded, F11, 54.56 s; cues s1 13.44 · s2 14.72 · s3 35.12 · s4 41.92 · s5 48.80):*
> First try: the smallest prescaler that could work. Pin compare at 255, and solve. Four million over 255 times 20 is 784.31. {s1} You have to round. {s2} Round up to 785: 19.983 hertz, under a tenth of a percent slow. Round down to 784: 20.008 hertz, four hundredths of a percent fast. Close, but not exact, and compare can't go past 255. {s3} Better: prescaler times compare has to equal four million over 20. That's two hundred thousand. {s4} And that splits into a thousand times two hundred. A thousand fits in ten bits, two hundred in eight. {s5} Exactly 20 hertz, zero error. When it splits into pieces that fit, you're done.

*Animation, slide S3-3 · Round it, or factor it*
- On "smallest" (1.36 s) the two registers from S3-1 return as small lilac slots under the header strip, *prescaler* and *compare*. On "Pin" (3.84 s) the compare slot locks at `255`; on "solve." (6.40 s) the line `4,000,000 / (255 × 20)` writes, and on "784.31." (10.84 s) `= 784.31`.
- s1 (13.44 s): on "round." (14.04 s) a short gold number line from `784` to `785` sets in the lower half, with a marker at `.31`.
- s2 (14.72 s): on "up" (15.04 s) an arrow runs from the marker to `785`; on "19.983" (17.28 s) `785 × 255 ⇒ 19.983 Hz`; on "slow." (21.20 s) `−0.087%`. On "down" (22.56 s) an arrow runs to `784`; on "20.008" (24.96 s) `784 × 255 ⇒ 20.008 Hz`; on "fast." (29.04 s) `+0.040%`. On "past" (32.96 s) the locked compare slot nudges once against a wall at `255`.
- **The device: the quotient splitting along a seam into pieces that fit.** s3 (35.12 s): on "Better:" (35.12 s) the number line fades; on "equal" (37.92 s) `prescaler × compare = 4,000,000 / 20` writes; on "thousand." (40.96 s) `= 200,000` lands as a solid gold block. s4 (41.92 s): on "splits" (42.24 s) a seam runs through the block and it parts in two, `1,000` on "thousand" (43.00 s) and `200` on "hundred." (44.08 s). On "ten" (46.20 s) `1,000` drops into a 10-cell lilac register with room to spare under 1,023; on "eight." (48.08 s) `200` drops into an 8-cell register.
- **`starburst`, the video's only one.** s5 (48.80 s): on "Exactly" (48.80 s) `20.000 Hz` writes and soft gold rays burst from it on their own layer, at low opacity, for about two seconds; on "zero" (50.64 s) a green ✓, *0% error*; the rays have faded by "When" (51.84 s). On "done." (54.00 s) a small caption: *when it splits into pieces that fit, you're done*.

**S3.4: The flowchart**
- Does clock / goal split into a prescaler and compare that fit? Yes ⇒ done.
- No ⇒ minimum prescaler, rounded up; doesn't fit ⇒ exception. Fits ⇒ compare, rounded to nearest; check the error; acceptable ⇒ done.
- Not acceptable ⇒ double the prescaler if it fits and go round again; failing that, brute force. 20 Hz took the shortest path, straight down the first arrow to done.

*Voiceover (recorded, F12, 37.44 s; cues s1 9.28 · s2 17.56 · s3 24.56 · s4 32.80):*
> That's the first question of a little flowchart. Does clock over goal split into a prescaler and compare that fit? If yes, you're done. {s1} If not, find the minimum prescaler and round it up. If that doesn't fit the register, the timer can't do it: an exception. {s2} If it fits, calculate compare, round to nearest, and check the error. If you can live with it, you're done. {s3} If not, double the prescaler, if it fits, and go round again. Failing that, brute force: try them all. {s4} Twenty hertz took the shortest path. Straight down the first arrow, to done.

*Animation, slide S3-4 · The flowchart*
- **The device: the flowchart as a millrace with gates.** Teal decision gates, blue step boxes, and mill-water channels between them (*illustration*), built top to bottom as said. On "flowchart." (1.84 s) the first gate sets at the top; on "split" (4.24 s) it fills, *splits into prescaler × compare that fit?* On "yes," (7.76 s) a channel draws from its *yes* side to a green *done* basin; on "done." (8.56 s) the basin outlines.
- s1 (9.28 s): on "not," (9.44 s) a channel draws down from the *no* side; on "minimum" (10.56 s) a blue box, *minimum prescaler, round up*; on "doesn't" (13.36 s) a gate, *fits the register?*; on "exception." (16.40 s) a side channel to a red *exception* basin.
- s2 (17.56 s): on "calculate" (18.80 s) a blue box, *compare, round to nearest*; on "error." (21.52 s) a gate, *error OK?*; on "done." (23.80 s) a channel to a second green *done*.
- s3 (24.56 s): on "double" (25.36 s) a gate, *double the prescaler: fits?*; on "again." (28.08 s) a loop channel runs back up to *error OK?*; on "brute" (30.08 s) a last blue box, *brute force: try them all*.
- s4 (32.80 s): on "Twenty" (32.80 s) a gold *20 Hz* drop enters at the top; on "shortest" (33.76 s) the first gate's *yes* sluice lifts; on "Straight" (35.04 s) the water runs straight down the first channel, and pools in *done* on "done." (36.80 s).

---

## S4. A difficult goal: 17 Hz (~2.8 min) *[pp. 134–135]*

**S4.1: 17 Hz: no clean split**
- An 8.5 Hz blink needs a 17 Hz interrupt: 4,000,000 / 17 = 235,294.1…, which won't split cleanly. On the flowchart, the first answer is no.
- Minimum prescaler: 4,000,000 / (17 × 255) = 922.72, rounded up to 923, which fits in 10 bits.
- Compare: 4,000,000 / (17 × 923) = 254.92 ⇒ 255; actual 16.995 Hz. Error = 100 × |goal − actual| / goal = 0.030%.

*Voiceover (recorded, F13, 51.28 s; cues s1 12.40 · s2 17.20 · s3 30.56 · s4 45.12):*
> Next rate. An 8.5 hertz blink needs a 17 hertz interrupt. Four million over seventeen is 235,294 point one, and a bit. {s1} It won't split cleanly. On the flowchart, the first answer is no. {s2} So find the minimum prescaler. Four million over seventeen times 255 is 922.72. Round up to 923. That fits in ten bits. {s3} Now compare: four million over seventeen times 923 is 254.92, which rounds to 255. And the actual frequency is 16.995 hertz. {s4} The error is a hundred times the difference from the goal, divided by the goal: three hundredths of a percent.

*Animation, slide S4-1 · 17 Hz: no clean split*
- On "rate." (0.40 s) the flowchart (recurring 4) shrinks into the lower-left corner. On "8.5" (1.36 s) the *8.5 Hz* chip returns; on "17" (3.44 s) it doubles to *17 Hz interrupt*. On "seventeen" (6.28 s) `4,000,000 / 17` writes, and on "235,294" (7.44 s) `= 235,294.1…`, its trailing digits still running on "bit." (11.72 s).
- **The device: a remainder that won't split.** s1 (12.40 s): on "split" (12.80 s) S3-3's seam (callback) runs into the number and stops at the point: the `.1…` falls away as a loose crumb and the two halves stay joined. On "flowchart," (14.40 s) the corner flowchart's first gate stays shut; on "no." (16.32 s) its water turns down the second channel.
- s2 (17.20 s): on "minimum" (18.08 s) the channel's box lights, *minimum prescaler*; on "seventeen" (20.64 s) `4,000,000 / (17 × 255)` writes, and `= 922.72` on "922.72." (23.64 s). On "up" (26.60 s) a marker on a short number line from 922 to 923 moves up to `923`, settled on "923." (26.96 s). On "ten" (29.48 s) `923` drops into the 10-cell prescaler register, which has room; the corner *fits?* gate opens.
- s3 (30.56 s): on "compare:" (30.88 s) `4,000,000 / (17 × 923) = 254.92` writes; on "rounds" (38.48 s) a marker moves the short way to `255`. On "actual" (41.16 s) `4,000,000 / (923 × 255)`; on "16.995" (42.40 s) `= 16.995 Hz`.
- s4 (45.12 s): on "error" (45.40 s) the formula `error % = 100 × |goal − actual| / goal` writes, and its terms fill as said: `|17 − 16.995|` on "difference" (46.92 s), `/ 17` on "divided" (48.04 s). On "three" (49.64 s) the result: `= 0.030%`.

**S4.2: Both ends of the range**
- That is one end of the range of prescalers that work. The other end is the largest the register holds, 1,023: compare 230, 17.0003 Hz, error 0.002%.
- The smallest prescaler gets within three hundredths of a percent; the largest does much better.
- Doubling: 923 × 2 = 1,846, past the register's 1,023. That branch is closed, and the flowchart ends at brute force.

*Voiceover (recorded, F14, 39.84 s; cues s1 3.20 · s2 26.40):*
> That's one end of the range of prescalers that work. {s1} The other end is the largest prescaler the register holds: 1,023. Then compare is 230, and the frequency is 17.0003 hertz. The error drops to two thousandths of a percent. The smallest prescaler gets within three hundredths of a percent. The largest does fifteen times better. {s2} What about doubling? 923 times two is 1,846, and the register stops at 1,023. That branch is closed, and the flowchart ends at brute force.

*Animation, slide S4-2 · Both ends of the range*
- **The device: a ruler of prescalers with a wall at its end.** On "range" (1.04 s) a horizontal gold ruler of prescaler values from `923` to `1,023` sets across the middle; on "work." (2.32 s) its left end takes a lilac pair, `923 × 255 · 16.995 Hz · 0.030%`.
- s1 (3.20 s): on "largest" (4.32 s) a marker slides to the right end; on "1,023." (6.96 s) it locks there. On "230," (10.24 s) the pair `1,023 × 230`; on "17.0003" (12.72 s) `17.0003 Hz`; on "two" (17.20 s) `0.002%`. On "smallest" (19.44 s) a red error bar rises over the left end; on "largest" (23.44 s) a much shorter one over the right end, both to scale; on "fifteen" (24.32 s) the two bars stand side by side for comparison.
- s2 (26.40 s): on "doubling?" (26.88 s) a ghost arrow leaves `923`; on "two" (29.68 s) it stretches; on "1,846," (30.32 s) it runs past the ruler's right end, and on "stops" (33.44 s) it hits a red wall at `1,023`. On "closed," (36.64 s) the corner flowchart's *double?* gate shuts; on "brute" (38.72 s) its water runs on into *brute force*.

**S4.3: Brute force**
- Brute force is small here: for every prescaler from 923 to 1,023, work out compare, round it, compute the actual frequency, and keep the pair with the smallest error.
- 101 tries. Most errors are around a tenth of a percent; a few are much smaller.
- The best: 997 × 236 = 235,292, about two from the ideal: 17.00015 Hz, an error of 0.0009%. No better pair in the range.

*Voiceover (recorded, F15, 45.36 s; cues s1 15.44 · s2 23.84):*
> Brute force sounds expensive, but here it's small. For every prescaler from 923 to 1,023, work out compare, round it, compute the actual frequency, and keep the pair with the smallest error. {s1} That's a hundred and one tries. Here's the error for each one. Most are around a tenth of a percent. A few are much shorter. {s2} The shortest is at 997. 997 times 236 is 235,292, just two away from the ideal. That's 17.00015 hertz: an error of nine ten-thousandths of a percent. There's no better pair in the range.

*Animation, slide S4-3 · Brute force*
- On "small." (3.20 s) a blue loop card sets at the upper left:
  ```
  for prescaler in 923 … 1,023:
      compare = round(4,000,000 / (17 × prescaler))
      actual  = 4,000,000 / (prescaler × compare)
      keep the smallest |17 − actual|
  ```
  Its lines light as said: line 1 on "every" (4.40 s), line 2 on "compare," (9.28 s), line 3 on "compute" (10.96 s), line 4 on "keep" (13.04 s).
- **The device: a sweep that leaves one error bar per prescaler.** s1 (15.44 s): on "hundred" (15.76 s) the ruler from S4-2 (callback) lies along the bottom with 101 ticks. On "Here's" (17.68 s) a gold cursor sweeps it left to right and a lilac bar rises at every tick to that pair's error, the sweep finishing on "one." (18.80 s). On "tenth" (20.60 s) a dashed line at `0.1%` runs through the middle of the forest; on "few" (22.16 s) the four bars far shorter than the rest light (997, 930, 1,023 and 945).
- s2 (23.84 s): on "shortest" (24.00 s) the shortest bar turns green at `997`; on "236" (28.56 s) the pair `997 × 236`; on "235,292," (30.00 s) the product `= 235,292`; on "two" (34.00 s) a hairline gap to `235,294.1`, *≈ 2 away*. On "17.00015" (36.32 s) `17.00015 Hz`; on "nine" (40.80 s) `0.0009%`. On "better" (43.84 s) every other bar dims.

**S4.4: Decide what error you can live with**
- The minimum prescaler: one division, 0.030% off. The maximum: one more division, 0.002%. Brute force: the very best, 0.0009%, at the cost of a script and your time.
- For a blinking LED, nobody will ever see the difference between any of these.
- The error is a requirement like anything else: decide what you can live with, then stop.

*Voiceover (recorded, F16, 30.00 s; cues s1 2.00 · s2 23.84):*
> So which one do you pick? {s1} The minimum prescaler was one division, and three hundredths of a percent off. The maximum was one more division, and two thousandths. Brute force found the very best, nine ten-thousandths of a percent, but it cost you a script, and your time. For a blinking L-E-D, nobody will ever see the difference between any of these. {s2} The error is a requirement, like anything else. Decide what error you can live with, then stop.

*Animation, slide S4-4 · Decide what error you can live with*
- On "pick?" (1.12 s) three cards set in a row round the centre: *minimum prescaler*, *maximum prescaler*, *brute force*.
- s1 (2.00 s): each card fills as said: *1 division* on "division," (3.68 s) and `0.030%` on "hundredths" (5.04 s); *1 more division* on "maximum" (7.12 s) and `0.002%` on "thousandths." (9.60 s); `0.0009%` on "Brute" (10.72 s), confirmed on "nine" (13.04 s), and a cost tag, *a script, and your time*, on "script," (16.56 s).
- **The device: the eye's resolution. `radialProgressivePixelate`, the video's only one.** On "blinking" (18.68 s) a blue LED blinks at the centre, the three cards round it. On "nobody" (20.48 s) the effect pixelates outward from the LED: the LED stays crisp, and the cards' differing digits dissolve into the same coarse blocks, until the three read alike, *at a blink, all the same*. On "these." (23.12 s) the blocks hold; the effect ends at about 23.7 s.
- s2 (23.84 s): on "requirement," (24.84 s) a slate tag sets over the cards, *error: a requirement*; on "Decide" (27.04 s) it gains a field, *your limit: 0.1%* (*for example*); on "stop." (29.56 s) all three cards take a green ✓ under that limit, and the frame holds.

---

## S5. A long wait: 13 Hz (~1.5 min) *[pp. 135–136]*

**S5.1: 13 Hz: too slow for this timer**
- A 6.5 Hz blink needs a 13 Hz interrupt. Even with compare at 255, the minimum prescaler is 4,000,000 / (13 × 255) = 1,206.6.
- The prescaler stops at 1,023; 1,206 needs an eleventh bit. On the flowchart, that's the exception.
- The simplest fix is a bigger timer: on the 16-bit one compare goes up to 65,535; the minimum prescaler is 4.7, so 5, and compare is 61,538: 13.0001 Hz, 0.0008% off.

*Voiceover (recorded, F17, 51.52 s; cues s1 16.52 · s2 24.88 · s3 41.40):*
> Last rate. A 6.5 hertz blink needs a 13 hertz interrupt. Even with compare at 255, the minimum prescaler is four million over thirteen times 255: 1,206.6. {s1} Our prescaler stops at 1,023. Twelve hundred needs an eleventh bit. On the flowchart, that's the exception. {s2} The simplest fix is a bigger timer. With the 16-bit one, compare can go up to 65,535. The minimum prescaler is 4.7, so round it up to five. Then compare is 61,538. {s3} That gives 13.0001 hertz, eight ten-thousandths of a percent off. The compare does the heavy lifting, and the prescaler drops to five.

*Animation, slide S5-1 · 13 Hz: too slow for this timer*
- On "6.5" (1.52 s) the *6.5 Hz* chip returns; on "13" (3.60 s) it doubles to *13 Hz interrupt*. On "255," (6.72 s) the compare slot locks at `255` again; on "thirteen" (11.04 s) `4,000,000 / (13 × 255)` writes, and on "1,206.6." (13.64 s) `= 1,206.6`.
- s1 (16.52 s): on "1,023." (17.92 s) the 10-cell prescaler register fills, `11 1111 1111 = 1,023`, with `1,206.6 > 1,023` beside it in red. On "eleventh" (21.16 s) a caption: `2^10 = 1,024 · 2^11 = 2,048`, *1,206.6 needs 11 bits*. On "exception." (24.00 s) the corner flowchart's *fits?* gate shuts and its water turns into the red *exception* basin.
- **The device: the gear train re-geared (callback of S3-1).** s2 (24.88 s): on "bigger" (26.16 s) the gear train of S3-1 returns. On "16-bit" (27.84 s) its second gear is swapped for a much bigger one, lilac tag *÷ compare, up to 65,535*, growing to full size on "65,535." (30.00 s). On "4.7," (34.48 s) the first gear shrinks, and on "five." (36.64 s) it settles small, *÷ 5*. On "61,538." (38.48 s) the big gear's tag fills, *÷ 61,538*.
- s3 (41.40 s): on "13.0001" (41.84 s) rose pulses leave the output shaft, `13.0001 Hz`; on "eight" (45.24 s) `0.0008%` and a green ✓. On "heavy" (48.68 s) the big gear's tag pulses as it turns, slow and heavy; on "five." (51.08 s) the small gear's tag pulses.

**S5.2: Or count in software**
- With no bigger timer: disconnect the pin from the timer, have the timer interrupt you, and count in the handler.
- Set the 8-bit timer to 26 Hz (brute force finds 666 × 231) and toggle the LED on every second interrupt: 13 toggles a second, a 6.5 Hz blink.
- Software is now in the loop and can be kept waiting: if another interrupt is running when the timer fires, the toggle lands late. The average rate is still right; the edges aren't as crisp.

*Voiceover (recorded, F18, 38.40 s; cues s1 5.28 · s2 24.16 · s3 34.64):*
> If there's no bigger timer, there's another way. Disconnect the pin from the timer. {s1} Instead, have the timer interrupt you, and count in the handler. Set the 8-bit timer to 26 hertz: brute force finds 666 times 231. On every second interrupt, toggle the L-E-D. That's 13 toggles a second, a 6.5 hertz blink. {s2} It works on the small timer. But now software is in the loop, and software can be kept waiting. If another interrupt is running when the timer fires, the toggle lands late. {s3} The average rate is still right. The edges just aren't as crisp.

*Animation, slide S5-2 · Or count in software*
- **The device: the pin lifted out of gear.** On "timer," (0.96 s) the board returns, its timer block linked to the LED's pin by two meshed gears (*illustration*). On "Disconnect" (3.12 s) the pin's gear lifts out of mesh, the way a mill's stone nut is lifted off its drive to stop the stones; on "timer." (4.40 s) a slate tag, *disconnected*.
- s1 (5.28 s): on "interrupt" (6.80 s) a rose line runs from the timer block to a rose ISR card; on "handler." (8.64 s) the card fills (*sketch*):
  ```
  timer interrupt (26 Hz):
      count = count + 1
      if count is 2: toggle LED, count = 0
  ```
  On "26" (11.04 s) the timer takes a caption, `26 Hz`; on "666" (13.60 s) `666 × 231 ⇒ 26.00003 Hz`. On "every" (17.04 s) the scope draws rose ticks at 26 Hz; on "toggle" (18.56 s) the gold LED trace toggles on every second tick. On "13" (20.32 s) a caption, *13 toggles a second*; on "6.5" (22.24 s) *6.5 Hz blink*.
- s2 (24.16 s): on "software" (26.56 s) the ISR card's border brightens. On "another" (30.40 s) a second rose card from elsewhere drops in front of it, running; on "fires," (32.40 s) the timer's tick arrives while that card is still running and waits at its edge; on "late." (33.84 s) the gold edge lands a little late, a red bracket marking the delay, *late*.
- s3 (34.64 s): on "average" (34.88 s) a dashed gold average line holds steady across the trace, *average: right*; on "edges" (36.48 s) every edge redraws as a few overlapping faint copies, a smear round its true time; on "crisp." (37.76 s) they hold.

---

## S6. Using the timer (~1.1 min) *[p. 136]*

**S6.1: Main picks a row**
- With the settings found, the hard part is over. The toggle moves out of main into the timer's interrupt handler; main is left with: when the button is pressed, load the next timer setting.
- The settings are a small table: 1,000 and 200 for 10 Hz, 997 and 236 for 8.5, and 5 and 61,538 on the 16-bit timer for 6.5.
- Each press moves to the next row and the blink changes rate without a wobble. Main picks a row and writes two registers; the timer does the timing.

*Voiceover (recorded, F19, 40.56 s; cues s1 6.40 · s2 16.32 · s3 31.12):*
> With the settings found, the hard part is over. The old main loop toggled the L-E-D itself. {s1} That toggle moves out of main and into the timer's interrupt handler. What's left in main is short: when the button is pressed, load the next timer setting. {s2} The settings are a small table: a thousand and 200 for ten hertz, 997 and 236 for eight and a half, and five and 61,538, on the 16-bit timer, for six and a half. {s3} Each press moves to the next row, and the blink changes rate without a wobble. Main picks a row and writes two registers. The timer does the timing.

*Animation, slide S6-1 · Main picks a row*
- On "found," (0.72 s) the three settings found so far gather as a small lilac stack at the right. On "old" (3.48 s) the blue main-loop card from S0-1 returns; on "itself." (5.32 s) its `toggle LED` line glows.
- **The device: the toggle lifted out of main.** s1 (6.40 s): on "toggle" (6.64 s) the line lifts out of the card; on "into" (8.44 s) it travels across into a rose ISR card, `timer interrupt: toggle LED`, and seats there on "handler." (9.88 s). On "short:" (12.04 s) the gap in main closes up; on "button" (13.04 s) a new line writes, `if button pressed: load next timer setting`.
- s2 (16.32 s): on "table:" (17.44 s) the stack unfolds into a three-row lilac table, *blink · interrupt · timer · prescaler · compare*. Rows fill as said: `10 Hz · 20 Hz · 8-bit · 1,000 · 200` on "thousand" (18.56 s); `8.5 Hz · 17 Hz · 8-bit · 997 · 236` on "997" (21.04 s); `6.5 Hz · 13 Hz · 16-bit · 5 · 61,538` on "five" (25.28 s), its *16-bit* cell lighting on "16-bit" (28.32 s).
- s3 (31.12 s): on "press" (31.36 s) the board's button presses and a cursor steps to the next row; on "rate" (34.24 s) the scope's LED trace changes rate with even edges, *no wobble*. On "two" (37.52 s) the row's two values fly into the `PRESCALER` and `COMPARE` registers; on "timing." (39.92 s) the timer block pulses.

**S6.2: Four steps**
- Take the toggle out of the main loop; write the interrupt handler that toggles the LED.
- Connect the pin: some processors let any timer drive any output pin, others only certain pins with special settings; if the timer can't drive the pin, the handler toggles just that pin.
- Configure the timer with the prescaler and compare, and start it.

*Voiceover (recorded, F20, 27.28 s; cues s1 2.80 · s2 5.20 · s3 8.40 · s4 22.72):*
> So the job comes down to four steps. {s1} Take the toggle out of the main loop. {s2} Write the interrupt handler that toggles the L-E-D. {s3} Connect the pin. Some processors let any timer drive any output pin. Others allow it only on certain pins, with special settings. If your timer can't drive the pin, the interrupt handler toggles just that pin. {s4} Then configure the timer with your prescaler and compare, and start it.

*Animation, slide S6-2 · Four steps*
- On "four" (1.44 s) four empty check boxes stack in a column at the left; each is done on the board as it is named.
- s1 (2.80 s): on "Take" (2.80 s) box 1, *take the toggle out of main*: the main card's old line strikes through and closes up on "loop." (4.48 s).
- s2 (5.20 s): on "Write" (5.20 s) box 2, *write the handler*: the rose ISR card appears, its line writing on "toggles" (6.72 s).
- **The device: a pin row with only some sockets.** s3 (8.40 s): on "Connect" (8.40 s) box 3, *connect the pin*, and the chip's pin row enlarges along the bottom. On "any" (11.20 s) every pin lights, able to take the timer's output; on "Others" (13.84 s) they go dark again, and on "certain" (15.20 s) only two keep small gold sockets, *timer-capable*; on "special" (16.44 s) a slate tag, *special settings*. On "can't" (18.40 s) the LED's pin is shown to have no socket; on "handler" (20.32 s) a rose line from the ISR card toggles that one pin instead.
- s4 (22.72 s): on "configure" (23.12 s) box 4, *configure and start*: the two registers fill on "prescaler" (24.40 s) and "compare," (25.36 s), and on "start" (26.48 s) the `CONTROL` start bit fills and the counter begins to climb.

---

## S7. Pulse-width modulation (~3.3 min) *[pp. 136–138]*

**S7.1: Too bright: duty cycle**
- Market research says the LED is blindingly bright; marketing wants 100, 80, 70 and 50% brightness. A pin is only on or off, so switch it fast and choose how long it stays on: pulse-width modulation (PWM).
- High for 20% of every period; 50%, the plain toggle the timer has been doing; and 80%. The share of each period spent high is the duty cycle, and it is also the signal's average; an LED's brightness follows that average.
- 0% is a pin held low; 100% is a pin held high.

*Voiceover (recorded, F21, 44.40 s; cues s1 4.32 · s2 20.40 · s3 23.92 · s4 28.64 · s5 39.44):*
> Then market research says the L-E-D is blindingly bright. {s1} Marketing wants four brightness settings: 100, 80, 70 and 50 percent. But a pin is only on or off. So switch it fast, and choose how long it stays on: pulse-width modulation, P-W-M. {s2} Here's a pin that's high for 20 percent of every period. {s3} Here, 50 percent: the plain toggle the timer has been doing all along. {s4} And 80 percent. The share of each period spent high is the duty cycle, and it's also the signal's average. An L-E-D's brightness follows that average. {s5} Zero percent is a pin held low. A hundred percent is a pin held high.

*Animation, slide S7-1 · Too bright: duty cycle*
- On "blindingly" (2.64 s) the blue LED's glow floods out toward the frame's edges; on "bright." (3.36 s) the marketing card returns, *too bright*.
- s1 (4.32 s): on "four" (5.12 s) the card lists four chips as said: *100%* on "100," (6.80 s), *80%* on "80," (7.68 s), *70%* on "70" (8.44 s), *50%* on "50" (9.36 s). **The device: a sluice gate that is only open or shut.** On "pin" (10.80 s) a mill's sluice gate over its race and wheel (*illustration*) sets beside the LED. On "on" (11.84 s) it lifts fully open; on "off." (12.56 s) it drops fully shut: *a pin: on or off*. On "fast," (14.00 s) it opens and shuts in a quick beat, and the wheel settles to a steady speed between stopped and full; on "long" (15.44 s) the gate stays open for a share of each beat. On "pulse-width" (16.96 s) the term sets: *pulse-width modulation (PWM)*.
- s2 (20.40 s): the scope panel takes three gold lanes. On "pin" (20.72 s) lane 1 draws three periods at *20%*, the high share of each shaded; on "period." (23.04 s) the gate's beat matches it, open a fifth of each beat, and the wheel slows to match.
- s3 (23.92 s): on "50" (24.44 s) lane 2 draws at *50%*; on "toggle" (26.16 s) a tag, *the plain timer toggle*.
- s4 (28.64 s): on "80" (29.12 s) lane 3 draws at *80%*. On "duty" (32.96 s) the term *duty cycle* sets over the shaded shares; on "average." (35.44 s) a dashed gold average line settles in each lane at 20%, 50% and 80% of its height. On "brightness" (37.40 s) a small LED beside each lane glows at its share.
- s5 (39.44 s): on "Zero" (39.44 s) a flat-low line, *0%: pin held low*; on "hundred" (42.08 s) a flat-high line, *100%: pin held high*.

**S7.2: Pause: PWM from two interrupts**
- PWM from interrupts: at the 20 Hz setting the counter ticks 4,000 times a second and compare is 200. Ping-pong between two interrupts: the first turns the LED on and sets a new compare, the second turns it off and sets another.
- Pause beat: keep the same 200-tick cycle with the LED on 80% of it. What goes in each blank?
- 160, then 40: still 200 ticks, so the cycle still lasts 50 ms, on for 40 and off for 10.

*Voiceover (recorded, F22, 43.31 s; cues s1 20.80 · s2 31.63 · s3 31.63; gap 27.64–31.64 s):*
> You can build P-W-M out of interrupts. Take the 20 hertz setting: the counter ticks four thousand times a second, and compare is 200. Now ping-pong between two interrupts. The first turns the L-E-D on and sets a new compare. The second turns it off and sets another. {s1} Keep the same 200-tick cycle, with the L-E-D on for 80 percent of it. What goes in each blank? {s2} `<gap 4>` {s3} 160, then 40. The two halves still add up to 200 ticks, so the cycle still lasts 50 milliseconds: on for 40, off for 10.

*Animation, slide S7-2 · Pause: PWM from two interrupts*
- On "P-W-M" (0.72 s) the first row of S6-1's table returns as a timer card, `20 Hz: prescaler 1,000 · compare 200`. On "four" (6.64 s) `4,000,000 / 1,000 = 4,000 ticks a second`; on "200." (9.68 s) `compare = 200` brightens. On "ping-pong" (11.28 s) two rose ISR cards set side by side:
  ```
  timer interrupt 1:  LED on;  compare = ___;  reset timer
  timer interrupt 2:  LED off; compare = ___;  reset timer
  ```
  Card 1 lights on "first" (13.84 s); card 2 on "second" (18.08 s).
- **The device: one 200-tick bar, split at the blanks.** s1 (20.80 s): on "200-tick" (21.52 s) a gold bar of 200 ticks sets under the cards, undivided; on "80" (24.64 s) a ghost divider appears on it, unnumbered. On "blank?" (27.04 s) the two blanks pulse once and the question sits beside the bar: *Keep the 200-tick cycle with the LED on 80% of it. What goes in each blank?*
- Gap (27.64–31.64 s): everything holds; the countdown ring runs in the top-right corner, and nothing else moves.
- s3 (31.63 s): on "160," (31.63 s) the divider slides to tick 160 and `160` drops into blank 1; on "40." (33.39 s) `40` drops into blank 2. On "halves" (35.03 s) the bar's two parts light, gold high and dim low; on "200" (36.35 s) a bracket over both, *200 ticks*, and on "50" (39.31 s) *= 50 ms*. On "40," (41.39 s) the high part takes *on 40 ms*; on "10." (42.67 s) the low part, *off 10 ms*.

**S7.3: Flashes, or too many interrupts**
- At 20 cycles a second you see the LED flashing, not dimming.
- Shorten the cycle and the flicker blurs into a steady, dim glow.
- The price is interrupts: two per cycle, so 20 cycles a second is 40 interrupts and 200 is 400. The better it looks, the more time the processor spends answering the timer. There's a better way.

*Voiceover (recorded, F23, 26.24 s; cues s1 6.48 · s2 11.04 · s3 24.96):*
> But look at it. Twenty cycles a second, and you see the L-E-D flashing, not dimming. {s1} Shorten the cycle, and the flicker blurs into a steady, dim glow. {s2} The price is interrupts. Every cycle costs two of them. Twenty cycles a second is 40 interrupts. Two hundred is 400. The better it looks, the more time the processor spends answering the timer. {s3} There's a better way.

*Animation, slide S7-3 · Flashes, or too many interrupts*
- On "look" (0.16 s) the LED and the scope's 80% trace from S7-2 fill the frame. On "Twenty" (1.36 s) the LED flashes visibly, *20 cycles a second*; on "flashing," (4.40 s) each flash lines up with a high stretch of the trace; on "dimming." (5.52 s) a struck-through *dim*.
- **The device: blur as averaging. `blur`, the video's only one.** s1 (6.48 s): on "Shorten" (6.48 s) the trace's periods shrink and crowd together. On "blurs" (8.32 s) the effect blurs the crowded trace until the square wave smears into a flat gold band at its 80% average line: a blurred square wave is its own average, which is what the eye does with a fast flicker. On "glow." (10.00 s) the LED beside it settles into a steady, dimmer glow. The effect ends about 10.9 s.
- s2 (11.04 s): on "interrupts." (12.08 s) a rose counter sets at the lower right, *interrupts a second*. On "two" (14.48 s) each cycle on the trace marks two rose ticks; on "40" (17.04 s) the counter reads `40`; on "400." (19.52 s) it spins up to `400`. On "processor" (22.60 s) a rose share fills a bar beside it, *processor time spent answering the timer*.
- s3 (24.96 s): on "better" (25.44 s) the counter and its bar dim, and the frame holds.

**S7.4: PWM in hardware**
- Many timers have several compare registers, each with its own action: enough for PWM with no code at all.
- The counter climbs. Compare A = 100: when the count reaches A, the timer resets and sets the pin high, so A sets how often the cycle repeats. Compare B = 80: when the count reaches B, the timer sets the pin low and keeps counting, so B sets the duty cycle, here 80%.
- The timer does both on its own, with no interrupts. For example: 4 MHz ÷ (200 × 100) = 200 Hz switching, one cycle every 5 ms.

*Voiceover (recorded, F24, 44.48 s; cues s1 7.84 · s2 19.84 · s3 30.80 · s4 34.28):*
> Many timers have several compare registers, each with its own action. That's enough for P-W-M with no code at all. {s1} Watch the counter climb. Compare A is 100. When the count reaches A, the timer resets and sets the pin high. So A sets how often the cycle repeats. {s2} Compare B is 80. When the count reaches B, the timer sets the pin low and keeps counting. So B sets the duty cycle: here, 80 percent. {s3} The timer does both on its own. No interrupts. {s4} For example: with our 4 megahertz clock, a prescaler of 200 and A at 100 switch at 200 hertz, one cycle every five milliseconds.

*Animation, slide S7-4 · PWM in hardware*
- On "several" (1.12 s) the `COMPARE` row of S2-4's cabinet splits into two, `COMPARE A` and `COMPARE B`; on "action." (3.68 s) each gets its own small action tag. On "code" (6.64 s) the code card beside it empties, *no code*.
- **The device: a sawtooth that trips two levels.** s1 (7.84 s): on "climb." (8.72 s) a gold sawtooth climbs from 0 on the scope; on "100." (10.88 s) a lilac line sets across the top, `A = 100`. On "reaches" (12.56 s) the sawtooth meets A; on "resets" (14.16 s) it snaps back to 0; on "high." (15.76 s) the gold output lane below steps high. On "often" (18.08 s) a bracket spans two resets: *A: the period*.
- s2 (19.84 s): on "80." (21.04 s) a second lilac line, `B = 80`; on "reaches" (22.48 s) the sawtooth crosses it; on "low" (24.72 s) the output lane drops low; on "counting." (25.68 s) the sawtooth climbs on to A. On "duty" (27.84 s) the high share of the output shades, and on "80" (29.60 s) it reads *80%*.
- s3 (30.80 s): three periods run by themselves; on "No" (32.96 s) the rose interrupt line from the timer stays dark, its counter at `0`.
- s4 (34.28 s): on "example:" (34.40 s) a gold caption sets under the panel, *for example*: `4 MHz ÷ (200 × 100)` on "200" (38.16 s), `= 200 Hz switching` on "200" (40.92 s), `· 5 ms a cycle` on "five" (43.20 s).

**S7.5: One number per press**
- Once PWM is set up, a button press writes one number: B goes 80 → 70 → 50 and the LED dims in steps; 100% is just the pin held on. Main never touches the LED.
- Stepping the duty cycle up and down makes the LED breathe in and out (the snoring fade); three duty cycles on a tricolour LED mix colours.
- Two cautions: which pins can do PWM depends on the processor, usually a subset of the timer pins; motors need their own flavours of PWM, with extra hardware.

*Voiceover (recorded, F25, 42.40 s; cues s1 4.80 · s2 16.80 · s3 30.24):*
> Once P-W-M is set up, a button press writes one number. {s1} B goes from 80 to 70 to 50, and the L-E-D dims in steps. A hundred percent is just the pin held on. Main never touches the L-E-D. {s2} The same trick does more. Step the duty cycle up and down, and the L-E-D breathes in and out, a slow snoring fade. Give a tricolour L-E-D three duty cycles, and you can mix colours. {s3} Two cautions. Which pins can do P-W-M depends on the processor, and it's usually a subset of the timer pins. And motors need their own flavours of P-W-M, with extra hardware.

*Animation, slide S7-5 · One number per press*
- On "button" (2.56 s) the board's button lights; on "number." (3.84 s) the `B` register glows, the only one that does.
- **The device: the trip line stepped down, press by press.** s1 (4.80 s): on "80" (5.68 s) `B = 80`. On "70" (6.44 s) a press writes `B = 70`, and the B line on the sawtooth steps down, the output's high share shrinking with it; on "50," (7.24 s) another press, `B = 50`. On "dims" (9.36 s) the LED beside the scope dims in its three steps. On "hundred" (11.20 s) a fourth press: the output lane goes flat high, *100%: pin held on*. On "never" (14.56 s) the main card shows its one line, `if button pressed: write next B`, and a crossed-out link from main to the LED, *main never touches the LED*.
- s2 (16.80 s): on "Step" (18.64 s) B ramps smoothly up and down; on "breathes" (21.60 s) the LED brightens and fades with it, and on "snoring" (24.08 s) a caption, *the snoring fade*. On "tricolour" (25.92 s) a tricolour LED sets beside it with three small B levels; on "mix" (28.92 s) the three settle at different heights and its glow mixes to teal.
- s3 (30.24 s): on "pins" (31.84 s) a slate caution line sets, *PWM pins: usually a subset of the timer pins*, its last words lighting on "subset" (36.32 s); on "motors" (38.32 s) a small motor icon with a second line, *motors: their own flavours of PWM*, completed with *+ extra hardware* on "hardware." (41.68 s).

---

## S8. Shipping the product (~2.3 min) *[pp. 138–140]*

**S8.1: Pause: the final blink rate**
- Marketing has decided: a blue LED, 8 Hz, full brightness. Eight wasn't one of the options.
- Pause beat: an 8 Hz blink, on our example chip. Find a prescaler and a compare.
- Double first: 16 Hz. 4,000,000 / 16 = 250,000 = 1,000 × 250; 1,000 fits the prescaler and 250 fits under 255. Exactly 16 Hz, zero error; zero-based registers would hold 999 and 249.

*Voiceover (recorded, F26, 45.47 s; cues s1 9.20 · s2 18.91 · s3 18.91 · s4 28.03; gap 14.92–18.91 s):*
> Marketing has decided. A blue L-E-D, eight hertz, full brightness. Yes, eight. It wasn't one of the options. {s1} So: an 8 hertz blink, on our example chip. Find a prescaler and a compare. {s2} `<gap 4>` {s3} Double the blink rate first: a 16 hertz interrupt. Four million over sixteen is 250,000, a whole number. {s4} It splits cleanly into a thousand times 250. A thousand fits the prescaler, and 250 fits under 255. Exactly sixteen hertz, zero error. Zero-based registers would hold 999 and 249.

*Animation, slide S8-1 · Pause: the final blink rate*
- On "decided." (0.80 s) the marketing card sets at upper left (the top-right corner stays clear for the ring); its lines fill as said: *blue* on "blue" (2.00 s), *8 Hz* on "eight" (3.36 s), *100%* on "full" (4.32 s). On "eight." (6.48 s) a small rose `?` sets by *8 Hz*; on "options." (8.08 s) the old three chips (6.5, 8.5, 10 Hz) show faintly under it, none of them 8.
- s1 (9.20 s): on "8" (10.08 s) the question card sets in the middle: *An 8 Hz blink, on our example chip. Find a prescaler and a compare.* On "chip." (12.00 s) the header strip brightens, `4 MHz clock · compare ≤ 255 · prescaler ≤ 1,023`; on "compare." (14.16 s) two empty register dials set below, *prescaler* and *compare*.
- Gap (14.92–18.91 s): everything holds; the countdown ring runs in the top-right corner, and nothing else moves.
- s3 (18.91 s): on "Double" (18.91 s) `8 Hz blink ⇒` writes, completed `16 Hz interrupt` on "16" (21.15 s). On "sixteen" (24.03 s) `4,000,000 / 16`; on "250,000," (24.99 s) `= 250,000`; on "whole" (26.99 s) a green tag, *whole*.
- **The device: two register dials, then rolled back a notch.** s4 (28.03 s): on "splits" (28.15 s) `250,000 = 1,000 × 250`; on "thousand" (29.47 s) the prescaler dial turns to `1,000`; on "250." (30.35 s) the compare dial turns to `250`. On "prescaler," (32.87 s) a ✓ under the first, *≤ 1,023*; on "255." (35.51 s) a ✓ under the second, *≤ 255*. On "Exactly" (37.15 s) `16.000 Hz`; on "zero" (39.31 s) `0% error`. On "Zero-based" (40.59 s) the gold footnote at the bottom glows (callback of S2-3), and the dials roll back one notch each: to `999` on "999" (42.35 s) and to `249` on "249." (44.07 s).

**S8.2: Untangle before you ship**
- Marketing wants to ship as soon as the parameters are set, but the prototypes have left nine modules tangled together.
- At full brightness there is nothing for PWM to do, no rate to pick with the button, and no LED to choose. Those modules go into version control, tagged, where they can be found again.
- The shipped design keeps four boxes: Main starts the LED timer, which uses the I/O mapping and the processor's hardware layer.

*Voiceover (recorded, F27, 30.00 s; cues s1 8.64 · s2 21.76):*
> And they want to ship as soon as the parameters are set. But look at what the prototypes left behind. Nine modules, tangled together. {s1} At full brightness there's nothing for P-W-M to do. There's no rate to pick with the button, and no L-E-D to choose. Those modules go into version control, tagged, where you can find them again. {s2} The shipped design keeps four boxes. Main starts the L-E-D timer, which uses the I-O mapping and the processor's hardware layer.

*Animation, slide S8-2 · Untangle before you ship*
- On "ship" (0.64 s) a slate *ship* flag sets at the right. On "behind." (5.00 s) nine blue module boxes fill the left half, askew, joined by tangled faint lines: *Main, Init, I/O mapping (V1, V2 tabs), LED, Button, LED timer, LED PWM, I/O pin handler, Processor HAL*. On "Nine" (6.08 s) they count off 1 … 9; on "tangled" (7.24 s) the lines draw tight into a knot.
- **The device: modules hung on a tag on the history line.** s1 (8.64 s): a thin history line with a few commit dots draws along the bottom. On "P-W-M" (10.72 s) *LED PWM* lifts out of the tangle, tagged *100% needs no PWM*; on "button," (14.16 s) *Button*, tagged *no rate to pick*; on "L-E-D" (15.36 s) *I/O pin handler* and *LED*, tagged *no LED to choose*, with *Init* after them. On "version" (18.32 s) all five drop onto one commit dot; on "tagged," (19.60 s) a tag flag sets on it, `prototype`; on "again." (21.04 s) a faint dashed thread runs from the tag back up, *findable*.
- s2 (21.76 s): on "four" (23.12 s) the four boxes left slide right and their lines pull straight: blue *Main* at the top on "Main" (24.56 s); blue *LED timer* under it on "timer," (25.92 s); teal *I/O mapping (V1, V2)* on "mapping" (27.68 s); teal *Processor HAL* over a slate chip on "hardware" (29.04 s).

**S8.3: Delete it, and the hard call**
- Don't keep old code around as comments: commented-out code tells the next person nothing about why it's there or whether it still works. Delete it and trust the history.
- The harder call is dependency injection: handing the LED code its pin through an I/O handler so it can drive any LED. That's flexible, but once a timer is tied to one pin the setup is processor-specific anyway, and staying flexible means a configuration file for every case.
- Here, readable files win, even at the cost of a few bugs at first. Either choice is respectable.

*Voiceover (recorded, F28, 37.92 s; cues s1 2.80 · s2 11.36 · s3 31.28):*
> Don't keep the old code around as comments. {s1} Commented-out code tells the next person nothing about why it's there, or whether it still works. Delete it, and trust the history. {s2} The harder call is dependency injection: handing the L-E-D code its pin through an I-O handler, so it can drive any L-E-D. That's flexible. But once a timer is tied to one pin, the setup is processor-specific anyway, and keeping it flexible means a configuration file for every case. {s3} Here, readable files win, even at the cost of a few bugs at first. Either choice is respectable.

*Animation, slide S8-3 · Delete it, and the hard call*
- On "comments." (1.76 s) a blue code card sets with a block of greyed `//` lines in it (*for example*).
- s1 (2.80 s): on "nothing" (5.04 s) a slate `?` sets beside the block; on "why" (5.76 s) a tag, *why is it here?*; on "works." (7.68 s) another, *does it still work?* On "Delete" (8.56 s) the block is cut out and the code closes up; on "history." (10.24 s) the cut lines drop onto the history line from S8-2 (callback) as one more commit dot.
- **The device: a miller's steelyard.** s2 (11.36 s): on "dependency" (12.56 s) a teal *injected I/O handler* plug sets beside the *LED timer* box; on "handing" (14.36 s) it plugs into the LED code; on "any" (18.64 s) the LED code drives two different LED icons in turn. On "flexible." (20.56 s) a miller's steelyard hangs above (*illustration*): a sack, *flexibility*, on its hook, and a poise on its long arm whose marks read cost. On "pin," (23.52 s) the poise slides out to a first mark, *a timer is tied to one pin*; on "processor-specific" (25.04 s) to a second, *processor-specific anyway*; on "configuration" (28.32 s) to the end of the beam, *a configuration file for every case*, and the beam still won't balance.
- s3 (31.28 s): on "readable" (31.84 s) the plug comes out and the LED timer box takes its pin directly, *readable files*; on "bugs" (34.80 s) a small tag, *a few bugs at first*; on "respectable." (37.20 s) a grey note, *either choice is respectable*.

**S8.4: What stays**
- One thing stays: the I/O mapping header, old board included. It is a separate file and costs no cycles at run time, and embedded engineers tend to end up with the oldest hardware.
- The prototype code wasn't wasted: it helped marketing see the product, it taught how the timer works, and it is why the final code can be this small.
- If a feature is ever needed back, trust your future self to write it again.

*Voiceover (recorded, F29, 26.48 s; cues s1 5.04 · s2 12.64):*
> One thing stays: the I-O mapping header, old board included. {s1} It's a separate file, and it costs no cycles at run time. And embedded engineers tend to end up with the oldest hardware. {s2} The prototype code wasn't wasted. It helped marketing see the product, it taught you how the timer works, and it's why the final code can be this small. If you ever need a feature back, trust your future self to write it again.

*Animation, slide S8-4 · What stays*
- On "stays:" (0.56 s) the clean tree from S8-2 returns and its teal *I/O mapping* box lifts forward; on "header," (2.72 s) it turns into a small header file. **The device: the old board docked under the pin map.** On "old" (3.44 s) its *V1* tab glows and a slate older board slides in beneath it; on "included." (4.00 s) the board's pins line up with the V1 rows.
- s1 (5.04 s): on "separate" (5.36 s) the header file sets apart from the code; on "cycles" (7.20 s) a small cycle meter beside it stays at `0`, *at run time*. On "oldest" (11.12 s) the docked board takes a small tag, *old board*, and stays.
- s2 (12.64 s): on "prototype" (13.04 s) the tangle of S8-2 (callback) returns faintly behind the clean tree. On "marketing" (15.36 s) one thread of it lights toward the marketing card; on "taught" (17.16 s) another lights toward the timer cabinet. On "small." (21.32 s) the clean tree's four boxes light: their links trace a path picked out of the tangle. On "again." (25.84 s) the `prototype` tag on the history line glints.

---

## S9. Outro (~1.2 min) *[p. 140]*

**S9.1: A question worth answering**
- This function waits for a register bit to change. What's wrong with it? No comment and no timeout are fair points, but not the bug.
- The clue: on a scope the bit clearly changes, but the function never returns; it was compiled with optimisations on.
- The loop never changes what `reg` points to, so the compiler may read it once and spin on the copy forever. The fix is one word, `volatile`: the value can change behind the compiler's back, so read it every time.

*Voiceover (recorded, F30, 39.17 s; cues s1 8.93 · s2 14.29 · s3 23.49 · s4 30.61; held silence 6.92–8.93 s):*
> Here's a question worth being able to answer. This function waits for a register bit to change. What's wrong with it? `<gap 2>` {s1} No comment, and no timeout. Fair points, but not the bug. {s2} The clue: on a scope, the bit clearly changes, but the function never returns. And it was compiled with optimisations on. {s3} The loop never changes what reg points to, so the compiler may read it once, and spin on the copy forever. {s4} The fix is one word: volatile. It tells the compiler the value can change behind its back, so read it every time.

*Animation, slide S9-1 · A question worth answering*
- On "question" (0.40 s) a code card sets at the left, with lilac gutter marks on the two lines that read `*reg`:
  ```c
  void IOWaitForRegChange(unsigned int* reg, unsigned int bitmask){
    unsigned int orig = *reg & bitmask;
    while (orig == (*reg & bitmask)) { /* do nothing */ ; }
  }
  ```
  On "waits" (3.44 s) a loop arrow circles the `while` line; on "change." (4.96 s) a register row beside the card outlines its watched bit. On "it?" (6.56 s) everything holds, and stays still through the held silence (6.92–8.93 s); no ring.
- s1 (8.93 s): on "No" (8.93 s) two grey ghost answers float up, *no comment*, then *no timeout* on "timeout." (10.61 s); on "not" (13.01 s) both fade.
- s2 (14.29 s): on "scope," (15.65 s) the scope panel opens under the card; on "changes," (17.33 s) the watched bit goes high, a gold edge; on "never" (19.05 s) the loop arrow keeps circling regardless. On "optimisations" (21.65 s) a slate tag, *optimisations on*.
- **The device: the read lifted out of the loop, and a jammed frame burning. `filmBurn`, the video's only one.** s3 (23.49 s): on "compiler" (26.53 s) a slate *compiler* box lifts the `*reg & bitmask` read out of the `while` line and sets it above the loop as a lilac stale copy; on "once," (27.81 s) the copy is filled, once; on "spin" (28.69 s) the loop arrow spins against the copy while the real bit on the scope stays high. On "forever." (29.57 s) the loop panel freezes like a jammed film frame and the effect burns through it from its centre for about a second.
- s4 (30.61 s): the panel is whole again. On "volatile." (32.69 s) the fix types in lilac, `volatile unsigned int* reg`, and the read drops back inside the loop; on "behind" (36.13 s) the loop reads the new bit and exits; on "every" (38.13 s) a caption, *`volatile`: this can change behind your back; read it every time*.

**S9.2: Recap**
- A timer divides a clock: interrupt frequency = clock ÷ (prescaler × compare).
- Registers have sizes: factor when you can, search when you can't, use a bigger timer when nothing fits. For PWM, one compare sets the period, another the duty cycle, and the hardware does the switching.
- Before shipping, prune the prototype into version control and keep what's cheap and likely to matter. Know the hardware well enough to make it keep time for you.

*Voiceover (recorded, F31, 34.72 s; cues s1 2.72 · s2 10.08 · s3 17.76 · s4 25.12 · s5 31.44):*
> So, four things to take away. {s1} A timer divides a clock: the interrupt frequency is the clock, divided by prescaler times compare. {s2} Registers have sizes. Factor when you can, search when you can't, and use a bigger timer when nothing fits. {s3} For P-W-M, one compare sets the period, another sets the duty cycle, and the hardware does the switching. {s4} And before shipping, prune the prototype into version control, and keep what's cheap and likely to matter. {s5} Know the hardware well enough to make it keep time for you.

*Animation, slide S9-2 · Recap*
- **The device: the mill reassembled from the video's pieces (callbacks).** On "four" (0.80 s) the board with its timer block sets at the centre left; four empty colour chips stack at the right.
- s1 (2.72 s): on "divides" (3.36 s) the gear train of S3-1 (callback) docks small beside the timer block, and line 1 writes in gold, *A timer divides a clock: interrupt frequency = clock ÷ (prescaler × compare)*, finishing on "compare." (8.96 s).
- s2 (10.08 s): on "sizes." (11.04 s) line 2 in lilac, *Registers have sizes. Factor when you can, search when you can't, and use a bigger timer when nothing fits*; the corner flowchart (callback of S3-4) lights its exits as said: *done* on "Factor" (12.16 s), *brute force* on "search" (13.60 s), *exception ⇒ bigger timer* on "bigger" (15.52 s).
- s3 (17.76 s): on "P-W-M," (18.00 s) line 3 in gold, *PWM: one compare sets the period, another sets the duty cycle, and the hardware does the switching*; a tiny sawtooth takes its A line on "period," (20.40 s) and its B line on "duty" (22.08 s); on "switching." (24.16 s) the sluice gate of S7-1 (callback) beats open and shut.
- s4 (25.12 s): on "prune" (26.40 s) line 4 in blue, *Before shipping, prune the prototype into version control, and keep what's cheap and likely to matter*; on "version" (27.68 s) the `prototype` tag on the history line (callback of S8-2) glints; on "cheap" (29.68 s) the V1 tab glows.
- s5 (31.44 s): on "hardware" (31.84 s) the four lines dim; on "keep" (33.44 s) the LED blinks at an even 8 Hz on the scope, every edge on its tick; on "you." (34.24 s) the title, *Divide by 200,000*, returns small at the top, and the frame holds. No series line, no end card.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 9) and its corrections to the source. These are the ones that bear on what is shown or said:
1. **Counting from zero adds one.** The source's prescaler figure, read from the rendered page: with prescaler 2, compare 3 and reset on match, the counter visits 0, 1, 2, 3, so a match comes every 4 counts × 2 system ticks = **8** system-clock ticks, not 6. In the formula, prescaler and compare are divide-by amounts; a register that counts from 0 holds one less (the source's zero-based warning, extended to compare). Voice F06–F07; screen S2-2, S2-3 and the footnote.
2. **Overflow.** The implied match value is 255 for an 8-bit timer (2^8 − 1), so an overflow-only timer divides by 256 (F07, S2-3).
3. **200,000.** 4,000,000 / 20 = 200,000 > 65,535 > 255, so no timer counts it directly; 200,000 needs 18 bits (2^17 = 131,072 ≤ 200,000 < 262,144 = 2^18); in binary `11 0000 1101 0100 0000`. The source says "neither timer" of three; the voice says "none of them" (F04, S1-2).
4. **Phase-locked loop**, not "phase lock loop" (F03). The 8 → 72 MHz numbers are an illustration (*for example*).
5. **Rounding the 20 Hz prescaler.** 4,000,000 / (255 × 20) = 784.31. 785 × 255 = 200,175 ⇒ 19.983 Hz, −0.087%; 784 × 255 = 199,920 ⇒ 20.008 Hz, +0.040%. **Correction:** the source's advice to "decrease the compare register" after rounding down would raise the frequency further; it is left out (F11, S3-3).
6. **Factoring.** 1,000 × 200 = 200,000 ⇒ exactly 20.000 Hz; 1,000 ≤ 1,023 and 200 ≤ 255 (F11, S3-3).
7. **Powers of two.** 2^24 − 1 = 16,777,215, about **16.8 million**, not the source's "~1.6 million" (F10, S3-2). 52! ≈ 8.07 × 10^67; 2^64 ≈ 1.84 × 10^19.
8. **17 Hz.** 4,000,000 / 17 = 235,294.12. Minimum prescaler 922.72 ⇒ 923; compare 254.92 ⇒ 255; 16.995 Hz, 0.030%. Maximum prescaler 1,023: compare 230.004 ⇒ 230; 17.0003 Hz, 0.00175%. **Correction:** the source's "less than 0.02%" is ten times too loose; voice and screen say 0.002% (F14, S4-2). Doubling: 923 × 2 = 1,846 > 1,023, closed.
9. **Brute force.** Over 923 … 1,023 (101 values, compare rounded to nearest), the best is **997 × 236** = 235,292 ⇒ 17.00015 Hz, 0.0009%. Recomputed: the next are 930 × 253 and 1,023 × 230 (0.0018%) and 945 × 249 (0.0046%), the four bars S4-3 lights; the median error is 0.10% and the largest 0.21%, which fits the voice's "around a tenth of a percent". **Corrections to the source's worked procedure**, applied on screen: the loop range is 923 … 1,023 (not from 922); the sample compare uses 17 Hz, not 20 Hz; "4 mHz" is 4 MHz; 923 × 255 gives 16.995 Hz (17.013 Hz belongs to 922 × 255); the error formula uses the absolute value throughout.
10. **13 Hz.** 4,000,000 / 13 = 307,692.3; minimum prescaler on the 8-bit timer 1,206.6 > 1,023 (needs 11 bits). On the 16-bit timer: minimum prescaler 4.695 ⇒ 5; compare 61,538 ≤ 65,535; 13.0001 Hz, 0.00075% (≈ 0.0008%). On the 8-bit timer at 26 Hz: 666 × 231 = 153,846 ⇒ 26.00003 Hz; every second interrupt ⇒ 13 toggles a second, a 6.5 Hz blink. "Less precise" is said as lateness of single toggles, not as a number (F17–F18, S5-1, S5-2).
11. **PWM.** Ping-pong: 160 + 40 = 200 ticks; at the 20 Hz setting the counter ticks 4,000 times a second, so 200 ticks = 50 ms, on 40 ms and off 10 ms (F22). Hardware PWM, read from the rendered figure: A resets the counter and sets the pin high, B sets it low and counting continues; A = 100 and B = 80 give 80% (F24). B = 80, 70, 50 for the three dimmer levels; 100% is said as "the pin held on", since what B = A does is timer-specific (F25). The 200 Hz switching (4,000,000 / (200 × 100), 5 ms a cycle) is the old outline's own example, captioned *for example*.
12. **The 8 Hz answer.** 4,000,000 / 16 = 250,000 = 2^4 × 5^6; its only divisor in 981 … 1,023 is 1,000, so prescaler 1,000 × compare 250 is the unique exact answer within the constraints; zero-based registers hold 999 and 249 (F26).
13. **Illustrations and invented values,** each labelled on screen: the board's pictures (S0-1 and throughout); the old main loop and the 26 Hz handler as *sketch* (S0-1, S5-2); the 8 → 72 MHz PLL (S1-1, *for example*); the waterwheel drum (S2-3), the gear train (S3-1, S5-1, S9-2), the millrace flowchart (S3-4), the meshed gears and stone nut (S5-2), the sluice gate (S7-1, S9-2) and the steelyard (S8-3), all *illustration*; the 0.1% error limit (S4-4, *for example*); the 200 Hz switching (S7-4, *for example*); the commented-out lines (S8-3, *for example*). The RC drift's size and the late toggle's delay are schematic, with no numbers.
14. **The example chip.** The source names it as one particular 8-bit part with a 4 MHz clock, two 8-bit timers, a 16-bit timer and a free 10-bit prescaler. Those figures can't be checked from these pages and, from general knowledge, don't match that part's datasheet, so the video calls it "our example chip" and keeps the source's numbers as the setup (as the series outline decided).
15. **`volatile`.** Without it, the compiler may assume nothing in the empty loop changes `*reg`, read it once and spin on that copy; the fix is `volatile unsigned int* reg`. Explained for C only (F30).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`, with a part 9 block) supplied the chip names, R-C and I-O; its general tables supplied L-E-D, P-L-L, P-W-M and the units. The rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written (on screen) | Spoken (narration spelling) | Where |
|---|---|---|
| LED, LEDs, LED's | "L-E-D", "L-E-D's" | F01, F02, F16, F18–F23, F25–F28 |
| PLL | "P-L-L" (after "phase-locked loop") | F03 |
| RC | "R-C" | F03 |
| STM32F103 | "S-T-M thirty-two F one-oh-three" | F04 |
| MSP430 | "M-S-P four-thirty" | F04 |
| PWM | "P-W-M" | F21, F22, F24, F25, F27, F31 |
| I/O | "I-O" | F27, F28, F29 |
| MHz, Hz, ms | "megahertz", "hertz", "milliseconds" | throughout |
| 255, 256, 999, 1,023, 65,535, 61,538, 235,292, 250,000 | as numbers | F04, F07, F10, F14–F17, F19, F26 |
| 784.31, 922.72, 254.92, 1,206.6, 4.7 | as decimals ("point") | F11, F13, F17 |
| 19.983, 20.008, 16.995, 17.0003, 17.00015, 13.0001 | as decimals | F11, F13, F14, F15, F17 |
| 0.087%, 0.040%, 0.030%, 0.002%, 0.0009%, 0.0008% | in words ("under a tenth of a percent", "four hundredths of a percent", "three hundredths", "two thousandths", "nine ten-thousandths", "eight ten-thousandths") | F11, F13, F14, F15, F16, F17 |
| 200,000; 4,000,000 | "two hundred thousand"; "four million" | F04, F11, F13 |
| 235,294.1… | "235,294 point one, and a bit" | F13 |
| 2^n | "two to the N" | F10 |
| −128 | "minus 128" | F10 |
| `volatile` | "volatile" | F30 |
| `reg` | "reg" | F30 |

The script has no audio tags.

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part9/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, `Num`, `Bar`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers, the segmented progress bar with one segment per section, captions), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to the series palette:** bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b, plus the mill colours water #4d8db0 and timber #a07a55 (mill drawings only). The ring is gold.
2. **Write `src/motifs.tsx`** for this video: the board (chip, labelled copper pins, LED with a `glow` prop, button, timer block, optional crystal can and pin sockets); the register row (n cells, numbered from the right, `value`, `binary` grouping, a rose sign bit, a `wrap` mode for S2-3); the scope panel (grid, gold lanes, square waves with duty, sawtooth, rose ticks, an average line); code cards with gutter roles; the flowchart as a millrace (gates, boxes, channels, a `path` prop that sends the water down one route, a `corner` size); and the mill parts (waterwheel, gear pair and gear train with `ratio` props, peg and trip lever, sluice gate with `open` 0/1, steelyard with a poise position, history line with commit dots and a tag).
3. **Audio.** Copy `deck/audio/F01.mp3 … F31.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 31 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F31`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'18.24s'`, the word's start as written in this outline); a helper `at('register', 18.24)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses and the held silence.** F06 has one 4.0 s gap, 15.804–19.801 s; F22 one, 27.638–31.635 s; F26 one, 14.916–18.913 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up. F30's 2.0 s gap (6.922–8.933 s) freezes everything but shows no ring.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, each layer kept fully inside the viewport, and faded with an overlay, never with wrapper opacity (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8):
   - `linearProgressiveBlur` (S1-1, F03): on the RC-wave layer only (not the reference wave or the bracket), `start` at the panel's left edge and `end` at its right, `startBlur` 0 and `endBlur` easing up from 0 to its maximum over 30.88–32.9 s, held to the scene's end (34.72 s);
   - `cylinder` (S2-3, F07): on the counter-strip layer only, the strip's length equal to 2π × `radius` so 255 meets 0; `rotation` stepping the drum so `255` faces front on 35.20 s and `0` on 39.12 s; `shading` moderate; 32.72 s to about 40.5 s, then the flat strip replaces the effect layer;
   - `starburst` (S3-3, F11): it replaces its whole rectangle with opaque rays, so render it on its own layer behind the result, at low opacity (~0.25) under a soft radial mask centred on `20.000 Hz`, `colors` gold and the ground, ~16 `rays`, a slow `rotation`; 48.80 s to about 51.0 s, faded out by 51.84 s;
   - `radialProgressivePixelate` (S4-4, F16): on the cards layer, `center` on the LED, `start` just outside the LED's glow so the LED stays crisp, `startBlockSize` 1 and `endBlockSize` easing from 1 to about 40 over 20.48–21.6 s, held, then cleared by 23.7 s;
   - `blur` (S7-3, F23): on the trace layer only (not the axes or captions), horizontal only, radius easing up from 0 over 8.32–9.4 s and held to about 10.9 s, then the plain flat band at the average replaces it;
   - `filmBurn` (S9-1, F30): on the loop panel only, `progress` 0 → ~0.6 over 29.57–30.4 s and cut back to the whole panel by 30.61 s, `center` on the loop arrow, a fixed `seed`.
   **Their parameters are unchecked;** read each `.d.ts` before building (blur's radius parameter in particular), and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea at a time; nothing moving in silence or during a gap; the top-right corner clear while the ring is up; no series line or end card; no person drawn; no chip logo; every illustration, sketch and *for example* label present; numbers exactly as in Appendix A); then render to `out/divide-by-200000.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 20:43.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Divide by 200,000*, the old deck's title, kept. The recorded voice says "That's dividing by two hundred thousand" (F04).
- **Recorded lines that break a rule:** none.
  - F02 ("This video is about hitting those numbers exactly") refers only to this video. F01's "Here's where we are" opens a refresher but names nothing outside the video.
  - The voice names two chips, an STM32F103 and an MSP430 (F04), as the series outline allows; they are text in the stat strip only. The worked chip is always "our example chip".
  - Roles only, never people: marketing, market research, engineers, "the next person", "your future self".
  - F14 says the largest prescaler "does fifteen times better". With the rounded figures (0.030% and 0.002%) that is fifteen; with the exact errors (0.0301% and 0.00175%) it is about 17. The line is left as recorded; the screen shows the two error bars to scale and puts no ratio on them.
  - F30's question is framed as "a question worth being able to answer", never as an interview question, and names no one.
- **The old outline's open choices, as the series outline settled them:** "our example chip", not the part number; the video's own calculations (13 Hz on the 16-bit timer, 26 Hz, 8 Hz, 200 Hz PWM) shown; pause beat 1 kept (8 ticks, not 6); the register question in the outro, with no ring.
- **On screen versus the old reveal.js deck:**
  - No series line anywhere: the old title card's "Purpose-Built · video 9 of 11" and the end card are dropped; the recap ends on the title.
  - The flat marketing icon (holding a card, then squinting with a hand over its eyes) becomes a plain slate card headed *marketing*; no figure is drawn.
  - The old timer-is-a-counter frame keeps its counter and clock; the RC drift, a wobbling wave in the old deck, becomes a wave that blurs progressively with time (`linearProgressiveBlur`).
  - The old two counter rows turning red against 200,000 become 200,000's own 18 bits laid over the rows, so the overhang shows how many bits are missing.
  - The old compare lane with `≠ ≠ ≠ =` ticks becomes a comparator gate under every cell, answering as the voice says "No, no, no, yes".
  - The old footnote frame keeps its footnote; the overflow note becomes the counter strip wrapped round a waterwheel drum (`cylinder`).
  - The old register stack with four action chips fanning out keeps the stack as a cabinet and turns the action's outcomes into a rotary selector.
  - The old "equation as a machine" (two lilac divider boxes) becomes a mill's two-stage gear train, recalled in S5-1 (re-geared for the 16-bit timer) and S9-2.
  - The old factor tree becomes a seam that parts 200,000 into two pieces that drop into their registers; S4-1 calls the seam back failing on 235,294.1. S8-1's 8 Hz answer, a factor tree again in the old deck, becomes two register dials that roll back a notch for the zero-based values.
  - The old flowchart of decision pills becomes a millrace whose water takes each case's path; it stays small in the lower-left corner (the top-right is kept for the ring).
  - The old brute-force bars are kept as the sweep's bars, on the ruler of S4-2.
  - The old "decide" frame gains `radialProgressivePixelate`: the three answers become indistinguishable at a blink.
  - The old 26 Hz frame's "cut copper line" becomes a gear lifted out of mesh, like a mill's stone nut, and the late toggle's single smeared edge becomes overlapping ghost edges.
  - The old main-loop frame keeps its lifted line; the old four-step column now does each step on the board, and the pin note becomes a pin row with only some sockets.
  - The old duty-cycle lanes are kept and joined by a sluice gate that is only open or shut, and the wheel it drives settles at the average speed.
  - The old flicker-to-glow beat becomes a literal `blur` of the trace into its average.
  - The old version-control drawer becomes a tagged commit on a history line (a drawer would be a lidded box), and the old balance becomes a miller's steelyard.
  - The old register-question reveal keeps the compiler lifting the read; the stuck loop takes the `filmBurn`.
- **Heavy effects.** All six were allotted to this video. None is used elsewhere in it, and each sits where its meaning is the slide's idea: `linearProgressiveBlur`, drift piling up with time; `cylinder`, an overflow as one full turn; `starburst`, the one exact answer; `radialProgressivePixelate`, differences below what the eye can see; `blur`, a fast square wave seen as its average; `filmBurn`, a loop stuck forever. No swap was needed.
- **Watermill world.** Every metaphor is from the mill (wheel, gears, peg and lever, buckets on the rim, race and gates, sluice, stone nut, steelyard). The board, registers, scope, code and the flowchart's logic are drawn as themselves.
- **Page tags** are PDF pages from the extracted source's page markers (printed page = PDF page − 1): §9.1 p. 126; §9.2 pp. 126–127; §9.3 pp. 127–129; §9.4 pp. 129–134; §9.5 pp. 134–135; §9.6 pp. 135–136; §9.7 p. 136; §9.8 pp. 136–138; §9.9 pp. 138–140; §9.10 p. 140.

### Build deviations (Remotion build, 2026-12-12)

- **Footnote and chip strip.** The zero-based footnote shows (dimmed, two lines along the bottom) from F07 through F26 and is dropped for S8-2 onward, where the screen is about shipping, not register values. The chip strip sits top centre-left from F04's lift through F20, then in F22, F24 and F26; it is left out of F21, F23 and F25 (no register numbers on screen).
- **Heavy effects, all six used as planned:** `linearProgressiveBlur` (F03, endBlur eased to 16 from 30.88 s, held to the end); `cylinder` (F07, a horizontal-axle drum: `rotationZ` 90, labels drawn turned −90° so they read upright, fades in over 14 frames from 32.72 s, flat strip from 40.50 s); `starburst` (F11, 16 rays, opacity 0.28 under a radial mask, 48.80–51.84 s); `radialProgressivePixelate` (F16, block size 1 → 40, 20.48–23.70 s); `blur` (F23, horizontal, radius up to 60, 8.32–10.90 s); `filmBurn` (F30, progress 0 → 0.6 over 29.57–30.40 s, back to 0 by 30.61 s, seed 9301, centred on the loop arrow).
- **F08.** The register-name flicker uses generic abbreviations (TCNT, CNT, TMR …), marked as an illustration; the sample code and datasheet are placeholder bars, so no code is invented.
- **F14.** The divide-by note sits beside the boxes; the error bars are to scale with no ratio, as planned.
- **F19, F20.** Register values are shown as divide-by amounts (÷ 997, ÷ 236, ÷ 1,000, ÷ 200), matching the footnote.
- **F26.** The two dials carry *prescaler* / *compare* labels and their limit checks beside them; 16.000 Hz and 0% error sit to the right of the compare dial.
- **F27.** *Init* lifts on 16.40 s ("then Init"); the reasons fade as the five modules drop onto the tagged commit; the *findable* thread fades when the four kept boxes arrange.
- **F28.** The commented-out block is placeholder bars behind `//` marks (*for example*); the steelyard's three weights are numbered ①–③ under it, with a *cost →* arrow on the long arm; the direct-pin choice is captioned *readable files: the pin, directly*.
- **F29.** Small captions added to the two threads (*see the product*, *how the timer works*) and to the lit tree (*why the final code is this small*); the header is labelled *a separate file*.
- **F30.** The code card sits just under the headline, so the lifted stale copy is set just below the card (a dashed lead back to the `while` line) rather than above it; the *compiler* box stands to the right. Added labels: *never returns* on the scope, *✓ reads the new bit, returns* on exit.
- **F31.** No headline (the title returns at the top at the end). The four colour chips are panels on the right that type their lines in; the tiny sawtooth sits beside line 3 and the pin-map icon with its V1 tab beside line 4, with the history line under the panels; the sluice beats beside the board. At s5 the corner flowchart gives way to the scope. The 8 Hz blink is drawn slowed (a sweep cursor, 4 frames on and 4 off) because a true 8 Hz blink at 30 fps is uneven (about 2/2/2/1 frames); the trace shows 8 even cycles with every edge on its tick.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages (approx.) |
|---|---|---|---|
| F01 | S0.1 | 9.1 (refresher) | p. 126 |
| F02 | S0.2 | 9.1 (hook, title) | pp. 126–127 |
| F03 | S1.1 | 9.2 | pp. 126–127 |
| F04 | S1.2 | 9.2 (system statistics, 200,000) | p. 127 |
| F05 | S2.1 | 9.3 (prescaler figure) | pp. 127–129 |
| F06 | S2.2 | 9.3 (pause beat 1) | p. 129 |
| F07 | S2.3 | 9.3 (zero-based, overflow) | pp. 127, 129 |
| F08 | S2.4 | 9.3 (register set) | pp. 128–129 |
| F09 | S3.1 | 9.4 (equation) | pp. 129–130 |
| F10 | S3.2 | 9.4 (bits sidebar, constraints) | pp. 131–132 |
| F11 | S3.3 | 9.4 (minimum prescaler, factoring) | pp. 132–134 |
| F12 | S3.4 | 9.4 (flowchart) | p. 134 |
| F13 | S4.1 | 9.5 | pp. 134–135 |
| F14 | S4.2 | 9.5 (maximum prescaler, doubling) | p. 135 |
| F15 | S4.3 | 9.5 (brute force) | p. 135 |
| F16 | S4.4 | 9.5 (decide) | p. 135 |
| F17 | S5.1 | 9.6 (exception, bigger timer) | p. 135 |
| F18 | S5.2 | 9.6 (count in software) | pp. 135–136 |
| F19 | S6.1 | 9.7 | p. 136 |
| F20 | S6.2 | 9.7 (four steps) | p. 136 |
| F21 | S7.1 | 9.8 (duty cycle) | pp. 136–137 |
| F22 | S7.2 | 9.8 (pause beat 2) | p. 137 |
| F23 | S7.3 | 9.8 (flashes vs interrupts) | p. 137 |
| F24 | S7.4 | 9.8 (hardware PWM) | pp. 137–138 |
| F25 | S7.5 | 9.8 (button, fades, cautions) | p. 138 |
| F26 | S8.1 | 9.9 (pause beat 3) | p. 138 |
| F27 | S8.2 | 9.9 (spaghetti figure) | pp. 138–139 |
| F28 | S8.3 | 9.9 (commented-out code, dependency injection) | p. 139 |
| F29 | S8.4 | 9.9 (I/O mapping, prototype not wasted) | pp. 139–140 |
| F30 | S9.1 | 9.10 (register question) | p. 140 |
| F31 | S9.2 | 9.10 (recap) | — |

Not used, as in the old outline: the end of the dependency-injection discussion at the top of p. 126 (the video before's); the "faster if you can bypass overhead" aside; the NP-complete warning box and the pointer to online calculators; the smoothing filter for analogue output and the motor PWM variants (named in one caution line only); Further Reading.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the register row, the scope panel, the flowchart, the countdown ring) are not counted as devices unless a slide is built on them.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | a bit wired to its pin: filling it lights the LED; an uneven lap down the old loop | — |
| S0-2 | one blink lifted out and split into its two toggles; ten pulses shed 20 ticks | — |
| S1-1 | an RC wave blurring more and more toward the right against a reference wave | `linearProgressiveBlur` |
| S1-2 | 200,000's 18 bits laid over the timers' rows, the overhang turning red | — |
| S2-1 | a comparator gate under every counter cell answering no, no, no, yes | — |
| S2-2 | the clock ticks numbering themselves 1 … 8 under a match-to-match bracket (pause) | — |
| S2-3 | an 8-bit counter strip wrapped round a waterwheel drum, 255 beside 0 | `cylinder` |
| S2-4 | the timer block opened into a register cabinet; a rotary selector for the action | — |
| S3-1 | a two-stage reduction gear train from a mill wheel; a rim peg tripping a lever | — |
| S3-2 | a ladder of bit rows whose reach bars step out by one doubling per bit | — |
| S3-3 | a number line between 784 and 785; 200,000 parting along a seam into two fitting pieces | `starburst` |
| S3-4 | the flowchart as a millrace whose water takes the 20 Hz path | — |
| S4-1 | the seam failing on 235,294.1, a loose remainder crumb (callback S3-3) | — |
| S4-2 | a ruler of prescalers, error bars to scale, the doubling arrow hitting a wall at 1,023 | — |
| S4-3 | a cursor sweep that leaves one error bar per prescaler on the ruler (callback S4-2) | — |
| S4-4 | three answers round a blinking LED dissolving into the same blocks | `radialProgressivePixelate` |
| S5-1 | the gear train re-geared: compare's gear huge, the prescaler's shrunk to 5 (callback S3-1) | — |
| S5-2 | the pin's gear lifted out of mesh like a stone nut; ghost edges round a late toggle | — |
| S6-1 | the toggle line lifted out of main into the ISR card; a cursor stepping table rows | — |
| S6-2 | a pin row with only some sockets; each of four steps done on the board | — |
| S7-1 | a sluice gate only open or shut, beating so the wheel settles at the average | — |
| S7-2 | one 200-tick bar with a divider sliding to the blank (pause) | — |
| S7-3 | a crowded PWM trace blurred into a flat band at its average | `blur` |
| S7-4 | a sawtooth tripping two lilac levels, A resetting and B dropping the pin | — |
| S7-5 | the B trip line stepped down press by press; the LED breathing | — |
| S8-1 | two register dials turned to 1,000 and 250, then rolled back a notch (pause) | — |
| S8-2 | the prototype's tangle; five modules hung on a tagged commit on the history line | — |
| S8-3 | commented-out lines cut away to history (callback S8-2); a miller's steelyard that won't balance | — |
| S8-4 | the old board docked under the pin map's V1 tab; the clean tree as a path through the tangle | — |
| S9-1 | the compiler lifting the read out of the loop; the stuck loop's frame burning | `filmBurn` |
| S9-2 | the mill reassembled from the video's pieces (callbacks S3-1, S3-4, S7-1, S8-2) | — |
