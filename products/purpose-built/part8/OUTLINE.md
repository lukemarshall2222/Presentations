# Every Button Bounces
### Reading a button through a pull-up and a facade, polling it or letting it interrupt, debouncing a contact that chatters, and choosing at runtime which LED to drive
*A Remotion remake outline for the eighth video on a book on embedded software design, `material/Making-Embedded-Systems-2e.pdf` (2nd ed.), PDF pp. 115–125 (printed pp. 114–124): the button sections of "Inputs, Outputs, and Timers", from "The Input in I/O" through "Dependency Injection". The extracted text with page markers is `products/purpose-built/source/part8.md`. Facts, code and worked numbers are the series outline's checked values (`products/purpose-built/OUTLINE.md`, Part 8 and its Check notes), never the source's slips (Appendix A). Production metadata only: the screen and the voice never cite it.*

A rendered video (Remotion, 1920×1080) of 26 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 26 files `F01.mp3` … `F26.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old deck's "Purpose-Built · video 8 of 11" (on its title band in F02 and its end band in F26) is dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page; tags like *[pp. 119–121]* are production notes only. The recorded voice refers only to "this video" (F02), meaning this one, never outside it (Appendix D).
- **No people beyond what is already recorded.** The voice mentions roles only: "the person" (F02, F06), "people" who notice lag (F07), "a fast typist" (F16), "the manufacturer" (F24), "whoever fixes the next bug" (F22). None is drawn. The old deck's flat finger icon is dropped: a press is drawn as the button cap going down, with a small *tap* arrow. The typist is a flat keyboard icon; the manufacturer is a factory hoist, not a figure. Anything drawn is a part, a machine, a token or a diagram.
- **Forward references are dropped** on screen. The voice makes one closing remark that points past the video's own material: "A hardware timer can keep that time for it" (F26). It is a plain statement; the screen shows only a timer block taking over the ticks, with no promise of more.
- **Code, register values and worked numbers are exactly the series outline's,** with its corrections applied: `bool IOGet(uint8_t port, uint8_t pin);` (not the source's `boolean`); the ISR heading *interrupt on a button press (rising edge: on release)*; `reset the counter (to 5)`; *rising-edge*, not the source's "falling-edge" (F18); five samples at 10 ms can miss the shortest 50 ms press and three fit (F17); `BIT2 = 1 << 2 = 0x04`; the typing arithmetic 120 × 5 = 600 keys/min, 10 keys/s, 100 ms a key, 50 ms down; the debounce trace that flips at sample 8 (80 ms). The pseudocode is the source's, as laid out on its pages. Two pieces of code are the video's own and are labelled so: the one line `volatile bool buttonPressed;` (F12) and the function-pointer sketch (F25), titled *a minimal sketch in C (not from a listing)*. Anything drawn that is not from the source is labelled on screen: *illustration* for the pinball pictures and the contact inset, *for example* for invented names and values (`ToggleBluePin`, `MyButtonHandler`, the counter lengths in F20, the comment text in F22), *sketch* for the response-time flipper (F07). Appendix A lists them. The cold open's nine edges are the video's own redraw (5 + 4), not a measured switch.
- **The voiceover is fixed.** Same 26 frames, same order, same words, same durations, same cue times, same three pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (10.56 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "chatters" (7.20 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.2, F05; S6.3, F16; S6.6, F19), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S6-4 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: what a mask lets through to a register bit, what a floating pin does until a pull-up catches it, how late a once-a-lap check answers, why the compiler never sees the interrupt's write, what a bouncing contact does to the trace, where a level is neither one nor zero, how long a sampling window must be, how a counter is knocked down and reset, why the action waits for the release, which handler the LED is holding. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-2 recalls S2-1's pull-up; S3-3 recalls S2-3's architecture; S4-2, S6-7 and S9-1 recall S4-1's delay bar; S6-2 and S6-1 reuse S0-2's bouncy trace; S7-2 recalls S7-1's lookup; S8-3 recalls S7-2's state cell).
  - **The metaphor world of this video is a pinball machine:** the steel ball, the ball trough, the flippers and their buttons, the orbit lane, pop-up and drop targets, the tilt bob and its TILT lamp, the plunger, the top lanes and their lane change, the end-of-ball bonus count. A pinball machine is a cabinet full of switches that are hit, bounce and must be read, which is this video's subject. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra, plumbing, a pharmacy, an archaeological dig, a cockpit, a pipe organ, a watermill, a telephone switchboard, a ferris wheel) or from the taken worlds of earlier videos. Plain diagram motion (a register filling, a trace drawing, code lighting, a timeline, a grid) needs no metaphor. The ball is never routed through a tree by flippers kicking left and right (an earlier video's pinball device).
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded box, claim ticket, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar, sorting bin or odometer; and none of the devices of the two standalone videos on the same book's first chapters (no device row, no shelf, no pencil pad, no owner flag). Pass and fail marks are the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; text is at least 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `whiteBalance` (S2-1): the chip view warming while every pull-up draws current, and cooling as the unneeded ones are switched off: what a low-power design saves;
    - `lightTrail` (S3-3): the press streaking from the button through the ISR into the LED while the loop stands frozen: the fastest response;
    - `radialProgressiveBlur` (S4-3): the compiler's eyes, sharp on the loop and blurring outward until the ISR at the edge is a smear: the optimizer sees nothing outside the loop that could change the flag;
    - `checkerboard` (S5-1): the trigger choices laid out as a 2×2 checkerboard, one square per combination of type and state, before our button's square is picked;
    - `waves` (S6-1): the uncertain band between high and low filled with drifting stripes: a level that is neither one nor zero;
    - `vibrance` (S7-1): pale playfield inserts and LEDs, one brought to full colour at a time as the lane change moves: which LED is current.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolatePath`, `interpolateColors`, camera push-ins and one camera pan in S7-2). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½ (the ringing is written `12.5 ms`, never `12½`).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:04.6 of recorded speech (904.59 s over 26 frames, including the three 4 s pauses), about **15:22** with ~0.65 s per scene for tails and gaps. 10 sections, 26 slides. |
| **Assumed audience** | A programmer who can read C (variables, functions, pointers, `#define`, bitwise operators at least by name) and wants to write software for a microcontroller. No electronics beyond "a voltage is high or low" and "an LED lights when current flows". |
| **Thesis** | An input pin is a register bit too, but a button gives it a messy signal. A pull-up gives the pin a value when nothing drives it, and a facade turns the level into what the person did. Polling is easy to read; an interrupt is faster but couples modules, so it should only raise a `volatile` flag, on the edge you mean. Every mechanical button bounces: sample at a steady rate, believe a change only after enough samples agree, and size the count from the switch's ringing and the shortest press you must catch. Then choose once, not every time: a state variable, or a pin handler injected by `main` at runtime. |
| **One-line answer** | Read the pin, hide its level, believe a change only once it has held, and decide which LED once. |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Input pin; pull-up resistor** (inside the chip, to the supply, holding an undriven input at 1); **pull-down** (the same, to ground); **floating** (shown, not said: a pin nothing drives).
- **Active low:** the action is the low level; pressed reads `false`.
- **`IOGet`** (said "I-O get"); **button facade:** `ButtonInit()`, `ButtonPressed()` (said "button init", "button pressed").
- **Polling:** asking continuously. **Interrupt; interrupt service routine (ISR)** (said "I-S-R").
- **Edge trigger** (rising, falling); **level trigger** (high, low).
- **Global flag; `volatile`.**
- **`IOConfigureInterrupt(port, pin, trigger type, trigger state)`, `IOInterruptEnable(port, pin)`, `IOInterruptDisable(port, pin)`** (said "configure interrupt", "enable", "disable"); **callback; per-pin and per-bank interrupts.**
- **Bouncing; uncertain logic levels; debouncing; sample; raw reading; counter; debounced value; changed.**
- **State variable; dependency injection; I/O handler; runtime.**

### Notation on screen
- **Words in Figtree; code, register names, pin names and numbers in JetBrains Mono** (ligatures off).
- **Pin names** as on the source's schematic: `IO1_2` (LED, pin 10), `IO2_2` (button S1, pin 9, shared with `ADC2`).
- **Registers** as a row of 8 lilac cells numbered from the right (bit 0); binary grouped in fours, `0000 0100`; hex `0x04`.
- **Pseudocode** in mono on code cards, exactly as the source lays it out, with the series outline's corrections; C on code cards with role gutters (blue application, teal interface, lilac register, rose ISR).
- **Times** as `50 ms`, `12.5 ms`, `37.5 ms`, `100 Hz`; arithmetic as `120 × 5 = 600 keys/min`; steps with ⇒.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- *LED* is said "L-E-D" (plural "L-E-Ds"), *I/O* "I-O", *ISR* "I-S-R", *S1* "S-one", *RAM* "ram".
- `P1OUT |= BIT2` is said "P-one-out or-equals bit two"; `P1OUT &= ~BIT2` "P-one-out and-equals not bit two".
- `IOGet(2, 2)` is said "I-O get, port two, pin two". Function names are said as words.
- Times and numbers are said in words: "fifty milliseconds", "twelve and a half milliseconds", "thirty-seven and a half", "a hundred times a second" for 100 Hz. See Appendix B.

### Visual language
- **The series palette and roles** (`products/purpose-built/OUTLINE.md` §11), fixed throughout:
  - **ground** #16181d; **ink** (warm paper-white) #ebe7e0; **dim** #8b919c; **hairlines** #343a46;
  - **blue** #6aa9ff: software you write (C code, pseudocode, modules, `main`, the application);
  - **teal** #5ec4b6: interfaces and abstraction layers (the I/O module, the facades, the HAL, the handler socket, function pointers);
  - **slate** #9aa3b5 bodies with **copper** #e08a5b pins, wires and traces: hardware (the chip, the board, switches, LEDs' bodies);
  - **lilac** #b39dff: registers and bits (bit rows, masks, the shared flag, RAM cells, status bits, the state variable);
  - **gold** #ffbf5e: signals and time (traces on the scope, levels, sample ticks, delays, the timeline, the countdown ring);
  - **rose** #ee8fd8: interrupts and events (IRQ lines, the ISR, a press arriving, interrupt ticks);
  - **green** #5fd99a with ✓ / **red** #ff6b6b with ✗: results, always with a word or a mark, never colour alone.
- **One colour added for the metaphor world: chrome** #d5dbe5, for the pinball hardware (the steel ball, flippers, the plunger, posts, the tilt bob). Playfield inserts and lane lights take the role colour of what they stand for. Every pinball picture is flat, with no brand, no art and no score typography, and is labelled *illustration*.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with copper pins: `IO1_2` → 1 kΩ → LED → ground, and `IO2_2` → push button S1 → ground. A press is the button cap going down. In S0-1, S0-2, S1-1 (small), S2-1/S2-2 (as the schematic), S3-1 to S3-3, S7-1 (with three LEDs: blue, red, yellow), S8-1 and S9-1.
2. **The scope panel.** A dark panel with a faint grid and a gold trace, used whenever a signal is shown: S0-2, S4-1, S6-1, S6-2.
3. **The code card.** Rounded card, mono text, a gutter whose colour gives each line's role (blue, teal, lilac, rose). Every pseudocode listing and both C pieces sit on one.
4. **The delay bar.** A gold bar for the blink delay, halving with each tap and springing back near zero. Born in S4-1; called back in S4-2, S6-7 and S9-1.
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples
- **The board** with its LED on `IO1_2` and its button S1 on `IO2_2` (port 2, pin 2), pressed to ground, with an internal pull-up.
- **One tap, nine rising edges:** the video's own redraw of a bouncing press, 5 bounces going down and the release edge plus 3 bounces coming up (5 + 4 = 9). The same drawing is used in S0-2, S6-1 and S6-2.
- **The requests, in order:** stop blinking while the button is held (S3); each tap halves the blink delay, near zero it starts again (S4, S6-7); cycle through three LEDs (S7, S8).
- **The 50 ms press** with up to 12.5 ms of ringing, sampled every 10 ms (S6-3, S6-4).
- **The debounce trace:** counter starting at 5, debounced = 1, raw samples `1 0 1 0 0 0 0 0 0` (S6-6).

### Pause beats (4 s countdown ring each)
1. **S2.2, active low.** *Button held down. What does `IOGet(2, 2)` return?* *(`false`. The button ties the pin to ground, so it reads low. That's active low. `ButtonPressed()` would return `true`, because the facade inverts it.)*
2. **S6.3, how long is a key down?** *A fast typist does 120 words a minute, 5 characters a word, and each key is down about half the time. How long is a key held down?* *(`120 × 5 = 600 keys/min` ⇒ `600 / 60 = 10 keys/s` ⇒ one key every `100 ms` ⇒ down half of that: **`50 ms`**.)*
3. **S6.6, when does it flip?** *The counter starts at 5, debounced is 1, and nine samples arrive: `1 0 1 0 0 0 0 0 0`. At which sample does debounced become 0?* *(**Sample 8, at 80 ms.** s2 disagrees: 4. s3 agrees, so the counter goes back to 5. Then 4, 3, 2, 1, and at s8, 0: debounced flips, changed goes true, the counter resets. It's the fifth zero in a row; the glitch at s2 didn't count, because s3 reset the counter.)*

---

## S0. Cold open (~0.9 min) *[pp. 119–121: the bouncy signal, redrawn]*

**S0.1: One tap, nine presses**
- A small board: a microcontroller, an LED blinking on one pin, a push button on another.
- The code adds one to a counter on every rising edge of the button's pin. One tap, and the counter runs up to nine.
- The question: one press, nine counts. What happened?

*Voiceover (recorded, F01, 21.84 s; cues s1 7.28 · s2 9.28 · s3 17.12):*
> Here's a small board: a microcontroller, an L-E-D blinking on one pin, and a push button on another. {s1} Tap the button, once. {s2} The code adds one to a counter on every rising edge of the button's pin. One tap, and the counter runs up to nine. {s3} You pressed once. The code counted nine presses. What happened?

*Animation, slide S0-1 · One tap, nine presses*
- On "board:" (0.80 s) the board (recurring 1) sets in on the left: the slate chip, copper pin `IO1_2` to a 1 kΩ resistor and an LED to ground. On "blinking" (3.76 s) the LED starts a slow, steady blink. On "button" (5.76 s) a second copper pin, `IO2_2`, runs to push button S1 and on to ground.
- s1 (7.28 s): on "Tap" (7.28 s) the button cap dips once and springs back, a small *tap* arrow over it; on "once." (8.32 s) a single rose tick sets under the button, *1 tap*.
- **The device: nine balls into the trough.** s2 (9.28 s): on "code" (9.44 s) a blue code card sets at right: `// on every rising edge of the pin:` / `presses = presses + 1;`. On "counter" (10.72 s) a short pinball ball trough appears under it, an empty slanted rail behind a window (*illustration*), with a big mono `presses: 0` beside it. On "tap," (14.32 s) the tap replays, slowed; on "runs" (15.44 s) a chrome ball rolls into the trough for every rising edge, each with a click, and the number steps up with them, landing on "nine." (16.08 s) at `9`, turned red, nine balls in a row.
- s3 (17.12 s): on "once." (17.68 s) the rose *1 tap* tick glows; on "nine" (19.52 s) the full trough pulses beside it. On "happened?" (21.17 s) a gold `?` sets between them; nothing moves after.

**S0.2: The pin, zoomed in**
- A scope on the button's pin, zoomed in on the tap: not one clean step but chatter at both ends, as the contacts bounce.
- Five rising edges going down, four coming back up: nine. Every mechanical button bounces; software has to work out what the person meant.
- The title, and what the video is about: reading a button, then using it to choose which LED to drive.

*Voiceover (recorded, F02, 30.72 s; cues s1 4.00 · s2 10.56 · s3 16.64 · s4 25.20):*
> Put a scope on the button's pin, and zoom in on that tap. {s1} It isn't one clean step down and back up. It chatters at both ends, as the contacts bounce. {s2} Count the rising edges: five going down, four more coming back up. Nine. {s3} You pressed once; the pin said nine. Every mechanical button bounces, and software has to work out what the person meant. {s4} This video is about reading a button, and then using it to choose which L-E-D to drive.

*Animation, slide S0-2 · The pin, zoomed in*
- On "scope" (0.24 s) the scope panel (recurring 2) opens to the right of the board, a copper probe line running to it from `IO2_2`. On "zoom" (2.32 s) its time axis stretches until the tap fills the panel.
- s1 (4.00 s): on "clean" (4.72 s) a faint dashed ideal step draws as a ghost: high, down, back up. On "chatters" (7.20 s) the real gold trace draws over it, left to right: 5 bounces as the button goes down, then the release edge and 3 bounces coming up.
- **The device: the contacts in a magnifier, bouncing in step with the trace.** On "contacts" (8.88 s) a round inset opens under the scope: the switch's two contacts, a springy metal blade over a fixed one (*illustration*). On "bounce." (9.44 s) the trace replays slowly with a playhead, and the blade moves with it: it slaps down, springs off, slaps down again, each touch landing as a drop on the trace and each lift as a rise, until it settles; then the same at the release.
- s2 (10.56 s): on "rising" (10.96 s) the rising edges glint; on "five" (12.32 s) five rose ticks numbered 1–5 drop onto the press burst's rising edges, one by one; on "four" (13.68 s) four more, 6–9, onto the release; on "Nine." (15.68 s) a label sets beside the panel, `9 rising edges`.
- s3 (16.64 s): on "once;" (17.12 s) a small `1 press` chip sets beside the `9`. On "Every" (19.84 s) the caption *Every mechanical button bounces.* On "meant." (24.16 s) the nine ticks fade and one soft bracket spans the whole tap: *what the person meant: one press*.
- s4 (25.20 s): the scope and inset slide up and out; the title **Every Button Bounces** sets large across the middle, with no series line. On "reading" (26.40 s) the button S1 sits small under the title's left half; on "choose" (28.64 s) three small LEDs, blue, red and yellow, under its right half, and on "drive." (30.16 s) one of them lights.

---

## S1. The output side (~0.6 min) *[p. 115]*

**S1.1: The output side, in three pictures**
- A pin is a bit in a register: `P1OUT |= BIT2;` sets bit 2 and the LED lights; `P1OUT &= ~BIT2;` clears it and the LED goes dark. `BIT2 = 1 << 2 = 0x04`.
- Which pin the LED uses lives in one header per board: `ioMapping_v1.h` (`LED_PIN 2`), `ioMapping_v2.h` (`LED_PIN 3`).
- The rest of the code never touches a register: `main` asks a facade (`LEDInit()`, `LEDBlink()`) to blink, and only the I/O module (`IOSetDir`, `IOToggle`) talks to the processor.

*Voiceover (recorded, F03, 37.92 s; cues s1 8.00 · s2 13.68 · s3 19.36 · s4 26.56 · s5 35.04):*
> First, the output side, in three pictures. A pin is a bit in a register, like P-one-out here. {s1} P-one-out or-equals bit two sets bit two, and the L-E-D lights. {s2} P-one-out and-equals not bit two clears it, and the L-E-D goes dark. {s3} Which pin the L-E-D uses lives in one header per board: pin two on one board, pin three on the next. {s4} And the rest of the code never touches a register: main asks a facade to blink, and only the I-O module talks to the processor. {s5} That was the output side. Now the input.

*Animation, slide S1-1 · The output side, in three pictures*
- On "three" (2.16 s) three panels outline across the frame, the left one bright. On "register," (5.20 s) the left panel shows an 8-cell lilac row labelled `P1OUT`, bits numbered 7 … 0 from the right, all `0`, with a small dark LED beside it.
- **The device: the mask as a stencil laid over the register.** s1 (8.00 s): the code line `P1OUT |= BIT2;` sets above the row. On "or-equals" (8.88 s) a stencil strip slides down over the row, `BIT2 = 1 << 2 = 0x04`, opaque everywhere except one window over bit 2 (`0000 0100`). On "sets" (10.88 s) gold light passes through the window only: bit 2 fills, `0000 0100`, and the other seven cells are untouched. On "lights." (12.80 s) the LED lights.
- s2 (13.68 s): the line becomes `P1OUT &= ~BIT2;`. On "not" (15.44 s) the stencil inverts in place to `~BIT2` = `1111 1011`: its window closes and the other seven open. On "clears" (16.48 s) the cells under open windows keep what they had and the blocked one empties: `0000 0000`. On "dark." (18.40 s) the LED goes dark.
- s3 (19.36 s): the middle panel brightens. On "header" (21.92 s) a header card sets, `ioMapping_v1.h`: `#define LED_PORT 1` / `#define LED_PIN  2`; on "two" (23.60 s) a copper trace runs from the LED to pin 2 of a small chip. On "three" (25.20 s) the card gives way to `ioMapping_v2.h` with `#define LED_PIN  3` highlighted, and the trace re-routes to pin 3; a grey line under it, *ioMapping.h includes one of them*.
- s4 (26.56 s): the right panel stacks four layers: blue `main`, teal `LED facade: LEDInit() · LEDBlink()`, teal `I/O module: IOSetDir · IOToggle`, slate `processor`. On "asks" (30.16 s) a small blue request drops from `main` to the facade, on "blink," (31.28 s) on to the I/O module, and on "processor." (34.04 s) only the I/O module's arrow reaches the processor. `main` never touches it. s5 (35.04 s): on "output" (35.52 s) the three panels dim and slide left; on "input." (37.20 s) a caption, *Now the input.*, and the board's button pin glows.

---

## S2. A button on the board (~1.8 min) *[pp. 115–117]*

**S2.1: A button, a pin and a pull-up**
- The chip's pins 7–12 down its right side, the LED on pin 10. The button S1 goes on pin 9: port 2, pin 2. Pressed, it connects the pin to ground. Pin 9 is also `ADC2`, so make sure it's set up as plain I/O.
- Released, nothing drives the pin. The internal pull-up, a resistor inside the chip up to the supply, holds the input at 1.
- Most chips also have pull-downs (then the switch goes to power). Pull-ups draw a little current, so a low-power design turns off the ones it doesn't need.

*Voiceover (recorded, F04, 40.88 s; cues s1 7.52 · s2 20.56 · s3 30.88):*
> Now the input. Here's the chip, pins seven to twelve down its right side, with the L-E-D on pin ten. {s1} The button, S-one, goes on pin nine: port two, pin two. Pressed, it connects the pin to ground. Pin nine can also be an analog input, so make sure it's set up as plain I-O. {s2} Released, nothing drives the pin at all. That's what the internal pull-up is for: a resistor inside the chip, up to the supply, that holds an input pin at one. {s3} Most chips also have pull-downs; then the switch goes to power instead. And pull-ups draw a little current, so a low-power design turns off the ones it doesn't need.

*Animation, slide S2-1 · A button, a pin and a pull-up*
- On "chip," (1.92 s) the schematic, redrawn: a wide slate chip, no logo, with six copper pin stubs down its right side. Their labels write in from "seven" (3.04 s) to "twelve" (3.52 s), as on the page: 12 `ADC3/IO2_3`, 11 `IO1_3`, 10 `SCLK/IO1_2`, 9 `ADC2/IO2_2`, 8 `AREF`, 7 `ADC1/IO2_1`. On "ten." (6.64 s) the LED circuit draws from pin 10: LED, 1 kΩ, ground.
- s1 (7.52 s): on "S-one," (8.40 s) a switch symbol `S1` sets below the chip; on "nine:" (10.00 s) pin 9 boxes gold and a copper wire draws from it to S1. On "Pressed," (12.72 s) the switch closes briefly and, on "ground." (14.40 s), the wire runs on to a ground symbol. On "analog" (16.72 s) the `ADC2` half of pin 9's label lights grey; on "plain" (19.12 s) it dims, leaving `IO2_2` lit, with a caption under the chip: *also ADC2: make sure it's set up as I/O*.
- **The device: a floating pin, caught by the pull-up.** s2 (20.56 s): on "Released," (20.56 s) the switch opens and a small gold level gauge appears by pin 9. On "nothing" (21.44 s) its needle drifts and wanders between `0` and `1`, a `?` over it: nothing holds the pin. On "internal" (23.84 s) a dotted resistor draws inside the chip outline, from pin 9 up to a `3V3` rail; on "holds" (28.80 s) the needle is pulled to `1` and stays: *internal pull-up*.
- s3 (30.88 s): on "pull-downs;" (32.16 s) an aside box at lower right draws the mirror circuit: a pull-down to ground, the switch to the supply, *the same idea, upside down*; on "power" (34.32 s) its switch lead lands on `3V3`.
- **`whiteBalance`, the video's only one.** On "pull-ups" (35.76 s) every input pin on the chip shows its own small dotted pull-up, each with a faint current arrow, and the chip view warms toward amber: *each one draws a little current*. On "turns" (38.88 s) the pull-ups on unused pins switch off one by one, leaving only pin 9's, and the view cools back to neutral by "need." (40.32 s).

**S2.2: Pause: what does IOGet return?**
- Three setup steps: add the pin to the I/O map header; make it an input no other peripheral is using; turn on a pull-up if it needs one.
- A read function: `bool IOGet(uint8_t port, uint8_t pin);` returns true if the pin is high, false if it's low.
- Pause beat: hold the button down. What does `IOGet(2, 2)` return? *False: the button ties the pin to ground, so it reads low. That's active low.*

*Voiceover (recorded, F05, 32.92 s; cues s1 10.40 · s2 17.04 · s3 26.36 · s4 26.36; gap 22.36–26.36 s):*
> Setting the pin up takes three steps: add it to the I-O map header, make it an input that no other peripheral is using, and turn on a pull-up if it needs one. {s1} Then a function to read it: I-O get returns true if the pin is high, false if it's low. {s2} Now hold the button down. What does I-O get, port two, pin two, return? {s3} `<gap 4>` {s4} False. The button ties the pin to ground, so it reads low. That's called active low.

*Animation, slide S2-2 · Pause: what does IOGet return?*
- **The device: each setup step done to the pin itself.** On "three" (1.28 s) pin 9 sits large at left with three empty step slots beside it. On "header," (4.08 s) step 1: a line writes into a small I/O map card, *button: port 2, pin 2*. On "input" (5.44 s) step 2: a rotary selector on the pin, with two stops `ADC2` and `IO input`, turns to `IO input`; on "peripheral" (6.40 s) the `ADC2` stop greys out, *no other peripheral*. On "pull-up" (8.64 s) step 3: a small switch inside the chip closes and the pull-up of S2-1 (callback) connects.
- s1 (10.40 s): on "function" (10.88 s) a teal-gutter code card sets: `bool IOGet(uint8_t port, uint8_t pin);` On "true" (13.68 s) a gold row under it, `high ⇒ true`; on "false" (15.36 s) `low ⇒ false`.
- s2 (17.04 s): on "hold" (17.36 s) the button S1 is drawn pressed and stays down, a rose *held* tag on it. On "return?" (21.84 s) the question box: *Button held down. What does `IOGet(2, 2)` return?*
- Pause (22.36–26.36 s): everything holds; the countdown ring (recurring 5) runs in the top-right corner, and nothing else moves.
- s3/s4 (26.36 s): on "False." (26.36 s) the answer `false` sets under the question. On "ties" (27.96 s) the switch closes and the copper path from pin 9 to ground lights gold; on "low." (30.20 s) the pin's level reads `0`. On "active" (31.72 s) a tag on the low level: *active low: pressed = low*.

**S2.3: A facade for the button**
- `IOGet` reports the level of the pin, but the rest of the program wants to know what the person did.
- A facade on top: `ButtonInit()` sets the pin up; `bool ButtonPressed()` returns true while the button is down, by inverting the level. Nobody else has to remember that pressed means zero.
- The architecture: `Main`, `LED`, `I/O mapping` (one version per board), the I/O pin handler over the processor HAL. The button uses the same mapping and the same pin handler: that's what the layers were for.

*Voiceover (recorded, F06, 34.80 s; cues s1 6.00 · s2 18.96 · s3 28.56 · s4 33.20):*
> I-O get reports the level of the pin, but the rest of the program wants to know what the person did. {s1} So put a facade on top: button init sets the pin up, and button pressed returns true while the button is down, by inverting the level. Nobody else has to remember that pressed means zero. {s2} Here's the architecture: main, the L-E-D module, the I-O mapping header with one version per board, and the pin handler over the processor. {s3} Now add the button. It uses the same mapping and the same pin handler. {s4} That's what the layers were for.

*Animation, slide S2-3 · A facade for the button*
- On "level" (1.36 s) at left, bottom up: the pin level `IO2_2 = 0` in gold, on a teal bar `IOGet(2, 2) ⇒ false`. On "person" (4.64 s) a blue box above asks *pressed?*, and the gap between what the bar says and what the box wants stays open.
- **The device: the level passed through the facade's `!`.** s1 (6.00 s): on "facade" (6.56 s) a teal bar slides over `IOGet`: `void ButtonInit()` · `bool ButtonPressed()`, with a small `!` set into it like a lens. On "inverting" (14.08 s) the gold `0` rises into the bar, passes through the `!`, and comes out the top as a blue `true` that the box above takes. On "zero." (17.84 s) the `0` stays sealed inside the bar: callers never see it.
- s2 (18.96 s): the architecture draws at right as it is named: on "main," (20.56 s) blue `Main`; on "module," (22.00 s) blue `LED` with its link; on "mapping" (23.44 s) teal `I/O mapping`, and on "version" (24.64 s) its two small tabs, `V1` and `V2`; on "handler" (26.48 s) teal `I/O pin handler`, and on "processor." (27.28 s) teal `Processor HAL` over a slate chip.
- s3 (28.56 s): on "button." (29.20 s) blue `Button` sets on the right. On "same" (30.80 s) its link to `I/O mapping` draws by tracing the course the LED's link already follows, which lights a second time; on "same" (31.84 s) the same for `I/O pin handler`. s4 (33.20 s): on "layers" (33.68 s) the shared modules glow once.

---

## S3. Polling, or an interrupt (~1.5 min) *[pp. 117–118]*

**S3.1: Poll once a lap**
- First request: while the button is held down, stop blinking. The simplest loop: if pressed, LED off, otherwise toggle; then wait a while.
- The button is checked once a lap. A press just after a check waits until the wait is over: up to one whole delay.
- How much lag is too much: under 50 ms feels snappy; 100 ms, people notice; 250 ms, a quarter of a second, feels sluggish.

*Voiceover (recorded, F07, 33.84 s; cues s1 13.36 · s2 22.88):*
> First request: while the button is held down, stop blinking. The simplest main loop: if the button is pressed, turn the L-E-D off, otherwise toggle it, then wait a while. {s1} But the button is checked only once a lap. Press just after a check, and the L-E-D carries on until the wait is over: up to one whole delay. {s2} How much lag is too much? Under fifty milliseconds feels snappy. A hundred, people notice. Two hundred and fifty, a quarter of a second, feels sluggish.

*Animation, slide S3-1 · Poll once a lap*
- On "request:" (0.60 s) a caption, *while the button is held, stop blinking*. On "simplest" (5.52 s) the first main loop on a blue code card, the source's pseudocode: `main:` / `initialize LED` / `initialize button` / `loop:` / `if button pressed, turn LED off` / `else toggle LED` / `do nothing for a period of time` / `repeat`. Its lines light as said: on "pressed," (7.92 s), "toggle" (11.04 s) and "wait" (12.16 s).
- s1 (13.36 s): a gold timeline sets under the card, three rows: *loop* (a check tick every lap, a long gold *wait* bar between), *button*, *LED*. On "once" (15.04 s) the check ticks light, one per lap. On "Press" (16.32 s) a rose press marker lands just after a check; on "carries" (18.64 s) the LED row keeps blinking; on "over:" (20.16 s) the LED goes off at the next check; on "delay." (22.08 s) a red bracket spans press to LED-off: *lag: up to one whole delay*. No delay value is given, so none is shown.
- **The device: a flipper that answers late.** s2 (22.88 s): on "lag" (23.44 s) the right half shows a pinball flipper at the foot of a slanted playfield, a chrome ball rolling down toward it, and a gold lag scale 0–300 ms under it (*sketch*). On "fifty" (25.40 s) the flipper button is pressed and the flipper swings 50 ms later, in time: on "snappy." (26.80 s) the ball flies back up, green *under 50 ms: snappy*. On "hundred," (27.76 s) a second ball; the flipper swings 100 ms late and catches it on the tip, the ball sputtering up: on "notice." (29.28 s) *100 ms: people notice*. On "fifty," (30.67 s) a third ball; the flipper swings 250 ms late, after the ball has gone past, and on "sluggish." (33.12 s) the ball drops into the drain, red *250 ms: sluggish*.

**S3.2: Poll all the time**
- Second try: check constantly. If the button is pressed, LED off; otherwise, toggle only when enough time has passed.
- A press is caught at the very next check, and the LED goes off at once.
- This continuous asking is polling: easy to read top to bottom, but the loop spends its life asking a question whose answer is almost always no.

*Voiceover (recorded, F08, 25.76 s; cues s1 10.32 · s2 15.28):*
> Second try: check constantly. If the button is pressed, turn the L-E-D off; otherwise, toggle only when enough time has passed. {s1} Now a press is caught at the very next check, and the L-E-D goes off at once. {s2} This continuous asking is called polling. It's easy to read, top to bottom. But the loop spends its life asking a question whose answer is almost always no.

*Animation, slide S3-2 · Poll all the time*
- On "constantly." (1.76 s) the card rewrites to the second loop, as laid out on the page: `loop:` / `if button pressed, turn LED off` / `else` / `if enough time has passed,` / `toggle LED` / `clear how much time has passed` / `repeat`. On "pressed," (3.76 s) its first branch lights; on "otherwise," (6.60 s) the `else` block.
- **The device: a ball circling an orbit lane, asking at a switch every lap.** On "passed." (8.96 s) a pinball orbit lane loops round the right half of the frame, a rollover switch marked *button?* set in it (*illustration*). A chrome ball runs laps; every pass over the switch prints a small grey `no` beside it, and a toggle lamp further round lights only every so many laps, *enough time*.
- s1 (10.32 s): on "press" (10.72 s) the button S1 goes down; on "next" (12.00 s) the ball's very next pass prints a rose `yes`, and on "once." (14.24 s) the LED goes off at once; a small green bracket, *next check*.
- s2 (15.28 s): on "polling." (17.28 s) the label *polling: keep asking*. On "top" (19.48 s) the code card's lines light top to bottom in one sweep. On "life" (21.84 s) the ball's laps quicken and the `no`s run on into a long grey line, `no no no no no …`; on "no." (25.20 s) one rose `yes` at its far end.

**S3.3: Let the button interrupt**
- For the fastest response, let the button interrupt the program. The loop shrinks to: if the button's not pressed, toggle, wait, repeat.
- When the button is pressed, the hardware pauses the loop and runs a short function, an interrupt service routine (ISR), which turns the LED off at once.
- But now the button code switches off the LED behind the main loop's back: a hidden link between two modules. Sometimes that's the price of being fast enough.

*Voiceover (recorded, F09, 31.60 s; cues s1 10.00 · s2 20.88 · s3 28.56):*
> For the fastest response, let the button interrupt the program. The main loop shrinks: if the button's not pressed, toggle, wait, repeat. {s1} When the button is pressed, the hardware pauses the loop and runs a short function, an interrupt service routine, or I-S-R, which turns the L-E-D off at once. {s2} But now the button code switches off the L-E-D behind the main loop's back: a hidden link between two modules. {s3} Sometimes that's the price of being fast enough.

*Animation, slide S3-3 · Let the button interrupt*
- On "interrupt" (2.40 s) a rose line marked `IRQ` runs from the board's button pin into the chip. On "shrinks:" (4.96 s) the code card shrinks to the third loop, its other lines falling away: `loop:` / `if button not pressed, toggle LED` / `do nothing for a period of time` / `repeat`.
- **The device: the press streaks to the LED while the loop stands frozen.** s1 (10.00 s): on "pressed," (10.96 s) the button goes down; on "pauses" (12.24 s) the card's current-line marker freezes and greys, *paused*; on "function," (14.08 s) a rose box `ISR` sets beside the card, and on "I-S-R," (17.12 s) its label completes, *interrupt service routine*. **`lightTrail`, the video's only one:** on "turns" (18.44 s) a bright rose pulse leaves the button pin, shoots through the ISR box and into the LED with a light trail behind it; on "once." (20.00 s) the LED is off and the loop's marker moves again.
- s2 (20.88 s): on "code" (22.00 s) the architecture from S2-3 returns small at right (callback): `Main`, `LED` and `Button`, the I/O pin handler. On "behind" (23.76 s) a rose dashed link draws from `Button` to `LED`, routed literally behind the `Main` box, seen only where it leaves either side; on "hidden" (26.00 s) a soft gold glow behind `Main` shows its course: *a new, hidden link*.
- s3 (28.56 s): on "price" (29.84 s) a caption under the diagram, *sometimes that's the price of being fast enough*; nothing moves after "enough." (30.96 s).

---

## S4. Edges, a flag, volatile (~1.7 min) *[pp. 118–119]*

**S4.1: Edges and levels**
- New request: each tap halves the blink delay, and near zero it starts again. So the program needs each press and its release.
- On an ideal button the pin drops on the press, stays low (here 50 ms), and comes back up. Active low: the falling edge is the press, the rising edge the release.
- Pins can interrupt on an edge or a level. On the low level: interrupt after interrupt while the button is held. On the rising edge: exactly one, when it's let go.

*Voiceover (recorded, F10, 34.64 s; cues s1 6.16 · s2 17.28 · s3 22.96):*
> New request: each tap halves the blink delay, and near zero it starts again. {s1} Now the program needs each press and its release. On an ideal button, the pin drops when you press, stays low, here for fifty milliseconds, and comes back up. {s2} With an active-low button, the falling edge is the press, and the rising edge is the release. {s3} Pins can interrupt on an edge, or on a level. On the low level, you get interrupt after interrupt while the button is held. On the rising edge, you get exactly one, when it's let go.

*Animation, slide S4-1 · Edges and levels*
- On "halves" (2.16 s) the delay bar (recurring 4) sets at the top, gold, and halves as a rose tap dot lands; on "delay," (2.96 s) it halves again, and again, a tap each time. On "zero" (4.16 s) it is a sliver; on "again." (5.20 s) it springs back to full length, green.
- s1 (6.16 s): on "release." (8.64 s) the scope panel (recurring 2) opens below. On "ideal" (10.08 s) the ideal trace starts high; on "drops" (11.60 s) it falls; on "low," (13.44 s) it runs low; on "fifty" (14.48 s) a bracket under the low stretch, *50 ms*; on "up." (16.40 s) it rises.
- s2 (17.28 s): on "falling" (19.12 s) the falling edge rings rose, *press*; on "rising" (20.96 s) the rising edge rings rose, *release*.
- **The device: a playhead sweeping the trace twice, once per trigger.** s3 (22.96 s): on "edge," (24.32 s) and "level." (25.52 s) two small selectors set under the scope, *edge* and *level*. On "low" (26.72 s) *level: low* lights and a playhead sweeps the trace; as it enters the low stretch an interrupt lamp beside the scope starts strobing and rose ticks pile up behind the playhead on "interrupt" (27.84 s), "after" (28.40 s) and "interrupt" (28.72 s), until on "held." (30.28 s) the low stretch is crowded with them. On "rising" (31.20 s) the selector switches to *edge: rising*, the ticks clear and the playhead sweeps again: the lamp stays dark all through the low stretch and flashes once, on "exactly" (32.44 s), as the playhead crosses the rising edge. On "one," (33.04 s) a single green tick, *one interrupt, on release*.

**S4.2: The ISR raises a flag**
- The interrupt does almost nothing. On a press (with a rising-edge trigger, on release) it sets one global: `button pressed = true`.
- The main loop does the rest: if the global is set, change the delay, clear the global, turn the LED off; then toggle the LED when it's time.
- One shared flag between them: the interrupt writes it, the loop reads and clears it. The interrupt raises a flag; the main loop decides what it means.

*Voiceover (recorded, F11, 32.96 s; cues s1 11.68 · s2 22.16 · s3 28.80):*
> So the interrupt does almost nothing. On a press, which with a rising-edge trigger means on release, it sets one global: button pressed equals true. {s1} The main loop does the rest: if the global is set, change the delay, clear the global, and turn the L-E-D off. Then toggle the L-E-D when it's time. {s2} Between them sits one shared flag. The interrupt writes it; the loop reads and clears it. {s3} The interrupt raises a flag, and the main loop decides what it means.

*Animation, slide S4-2 · The ISR raises a flag*
- On "nothing." (1.84 s) a rose-gutter code card at upper left: `interrupt on a button press (rising edge: on release):` / `  set global button pressed = true` (the heading corrected, Appendix A). On "release," (6.56 s) the corrected part of the heading glows.
- **The device: a pop-up target between the ISR and the loop.** On "global:" (8.24 s) a lilac pop-up target sets in the middle of the frame, sunk flush with the playfield, labelled `button pressed` (*illustration*). On "true." (10.64 s) the ISR's rose arrow strikes it and it pops up: `true`.
- s1 (11.68 s): on "loop" (12.08 s) the blue-gutter main loop card sets below: `loop:` / `if global button pressed,` / `set the delay period (reset or decrease it)` / `set global button pressed = false` / `turn LED off` / `if enough time has passed,` / `toggle LED` / `clear how much time has passed` / `repeat`. On "set," (14.56 s) a blue line from `if global button pressed,` reaches up to the raised target; on "delay," (15.72 s) the delay bar of S4-1 (callback) halves; on "clear" (16.36 s) the loop pushes the target back down flush; on "off." (18.56 s) the LED goes off. On "toggle" (19.76 s) the `if enough time has passed,` block lights, and on "time." (21.32 s) the LED toggles.
- s2 (22.16 s): on "flag." (24.00 s) the target is labelled *one shared flag*; on "writes" (25.68 s) the rose arrow from the ISR glows (it raises it); on "reads" (27.20 s) a blue arrow from the loop (it reads it); on "clears" (27.76 s) a second blue arrow (it lowers it).
- s3 (28.80 s): on "raises" (29.44 s) the target pops up once more; on "decides" (31.44 s) the loop card glows, *the main loop decides what it means*, and small `Button` and `LED` boxes at the side show no link between them.

**S4.3: volatile**
- A C catch. Nothing in the loop changes the flag, so an optimizing compiler may read it once, keep a copy in a register, and check that copy forever. The interrupt sets the flag in memory; the loop never sees it.
- The fix is the keyword `volatile`: something else can change this, so every read must go to memory. Every register, and every global shared with an interrupt, gets it: `volatile bool buttonPressed;` (the video's own one-line example).
- If code works unoptimized and fails optimized, look for a missing `volatile`.

*Voiceover (recorded, F12, 35.68 s; cues s1 5.52 · s2 14.80 · s3 19.12 · s4 26.32 · s5 30.56):*
> One catch, and it's a C catch. Look at the loop through the compiler's eyes. {s1} Nothing in the loop changes the flag, so an optimizing compiler may read it once, keep a copy in a register, and check that copy forever. {s2} The interrupt sets the flag in memory, but the loop never sees it. {s3} The fix is the keyword volatile: something else can change this, so every read must go to memory. {s4} Every register, and every global shared with an interrupt, gets it. {s5} If code works unoptimized and fails optimized, look for a missing volatile.

*Animation, slide S4-3 · volatile*
- On "catch." (1.68 s) three pieces set across the middle: the blue main loop at left, a lilac RAM box `button pressed: 0` in the centre, the rose ISR at right.
- **The device: the compiler's eyes.** **`radialProgressiveBlur`, the video's only one:** on "compiler's" (3.84 s) the view narrows on the loop, sharp at its centre and blurring outward with distance, so the RAM box is half soft and the ISR at the frame's edge is a smear; a small grey caption, *what the compiler sees*. s1 (5.52 s): on "Nothing" (5.52 s) the loop's lines light: none writes the flag. On "optimizing" (8.56 s) a slate box sets right beside the loop, inside the sharp zone; on "once," (10.40 s) one arrow from the RAM box fills it with `0`, *read once*. On "register," (11.76 s) the blur falls away as the box is labelled `CPU register: a copy`; on "forever." (13.68 s) dashed arrows circle between the loop and the copy, again and again.
- s2 (14.80 s): on "sets" (15.52 s) the ISR writes `1` into the RAM box (gold); on "never" (17.84 s) the copy still says `0` and the loop's arrows keep circling it: red ✗ *never sees it*.
- s3 (19.12 s): on "volatile:" (20.72 s) a lilac `volatile` badge clips onto the RAM box; on "memory." (25.44 s) the copy fades out and the loop's arrows reach straight to RAM, which reads `1`: green ✓.
- s4 (26.32 s): on "register," (26.64 s) the same badge sets on a small register-row icon; on "global" (27.92 s) a one-line code card: `volatile bool buttonPressed;`, *in C: one word on the declaration*. s5 (30.56 s): on "unoptimized" (31.44 s) a footnote strip, *works unoptimized, fails optimized?*; on "missing" (34.40 s) *look for a missing* `volatile`.

---

## S5. Configuring the interrupt (~0.8 min) *[p. 119]*

**S5.1: Configuring the interrupt**
- Making a pin interrupt is a separate job from making it an input, so it gets its own functions; pins that never interrupt never pay for them: `IOConfigureInterrupt(port, pin, trigger type, trigger state)`, `IOInterruptEnable(port, pin)`, `IOInterruptDisable(port, pin)`.
- Trigger type: edge or level. An edge is rising or falling; a level is high or low. Our button: edge, rising.
- When it fires, some systems call a callback you hand over; others call a function with a fixed name that you fill in. Interrupts may be per pin or one per bank; per bank, the handler must work out which pin fired, so per-pin keeps modules more loosely coupled.

*Voiceover (recorded, F13, 48.16 s; cues s1 9.60 · s2 18.72 · s3 26.24 · s4 29.20 · s5 36.80):*
> Making a pin interrupt is a separate job from making it an input, so it gets its own functions. Pins that never interrupt never pay for them. {s1} There are three: configure interrupt, with a port, a pin, a trigger type and a trigger state; then enable, and disable. {s2} The trigger type is edge or level. An edge is rising or falling; a level is high or low. {s3} For our button: edge, rising. {s4} When it fires, some systems call a callback you hand over; others call a function with a fixed name, and you fill it in. {s5} And interrupts may be per pin, or one per bank. With one per bank, the handler must work out which pin fired, so per-pin interrupts keep modules more loosely coupled.

*Animation, slide S5-1 · Configuring the interrupt*
- On "separate" (1.76 s) a teal I/O module bar sets across the top with one section, *pins*: `IOSetDir · IOGet · IOToggle`; a second section, *interrupts*, opens beside it, with a visible seam between. On "pay" (8.48 s) three copper pin stubs below connect only to *pins*.
- s1 (9.60 s): on "configure" (10.80 s) the first function types into *interrupts*: `IOConfigureInterrupt(port, pin, trigger type, trigger state)`, its parameters lighting as named: "port," (12.48 s), "pin," (13.12 s), "type" (14.16 s), "state;" (15.12 s). On "enable," (16.48 s) `IOInterruptEnable(port, pin)`; on "disable." (17.52 s) `IOInterruptDisable(port, pin)`.
- **The device: the trigger choices as a 2×2 checkerboard.** **`checkerboard`, the video's only one:** s2 (18.72 s): on "edge" (19.84 s) and "level." (20.56 s) a square grid draws in the lower left, two columns headed *edge* and *level*, and its four cells fill with a two-tone checkerboard, one check per cell: four separate choices. On "rising" (22.32 s) and "falling;" (22.96 s) the edge cells get small gold waveforms with an arrow on the rising or the falling edge; on "high" (24.72 s) and "low." (25.36 s) the level cells get a shaded high or low stretch. s3 (26.24 s): on "edge," (27.36 s) the checks fade from three cells, and on "rising." (28.08 s) the *edge · rising* square lights gold, *our button*.
- s4 (29.20 s): lower middle, two small panels. On "callback" (31.64 s) left: a rose arrow from the pin to a blank field on the I/O module, `handler: ______`; on "hand" (32.20 s) a blue function name, `MyButtonHandler` (*for example*), fills the blank. On "fixed" (34.56 s) right: a function shell whose name is already printed, *a name the vendor chose*, with an empty body; on "fill" (35.76 s) blue lines type into the body.
- s5 (36.80 s): lower right. On "pin," (38.32 s) port 2 as four copper pins, each with its own rose line to its own small ISR; on "bank." (39.68 s) the four lines merge into one rose line and one ISR. On "which" (43.12 s) that ISR opens a lilac row of four status bits and scans it; on "fired," (43.76 s) the bit for pin 2 is the lit one. On "loosely" (47.12 s) the per-pin drawing returns beside it, its four ISRs standing apart: *per pin: modules stay apart*.

---

## S6. Debouncing (~4.4 min) *[pp. 119–123]*

**S6.1: Three views of one press**
- Real buttons aren't that clean. Three views of one press: the ideal, one clean step down and back up; what a bouncy button gives a digital input, a burst of edges going down and another coming back up.
- The analog view: the voltage sags slowly through a band between high and low, and later climbs back through it. In that band the logic level is uncertain.
- A digital input must say one or zero, so in the band each reading is a guess: `1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1`.

*Voiceover (recorded, F14, 39.52 s; cues s1 9.76 · s2 17.28 · s3 29.12):*
> Real buttons aren't that clean. Here are three views of one press. On top, the ideal: one clean step down and back up. {s1} In the middle, what a bouncy button gives a digital input: a burst of edges going down, and another coming back up. {s2} At the bottom, the analog view. The voltage sags slowly through a band between high and low, and later climbs back through it. In that band, the logic level is uncertain. {s3} But a digital input must say one or zero, so in the band each reading is a guess: ones, then guesses, zeros, guesses, and ones again.

*Animation, slide S6-1 · Three views of one press*
- On "three" (2.92 s) the scope panel (recurring 2) opens with three lanes on one time axis, labelled at left *ideal*, *bouncy*, *analog*. On "ideal:" (6.00 s) the top trace draws one clean step down, and on "up." (9.04 s) back up, with a *50 ms* bracket under the low stretch.
- s1 (9.76 s): on "bouncy" (11.04 s) the middle lane fills with S0-2's trace (same drawing): on "burst" (13.60 s) the press burst, 5 bounces; on "another" (15.36 s) the release burst, the release edge and 3 bounces.
- **The device: the uncertain band, made of drifting stripes.** s2 (17.28 s): on "analog" (18.48 s) the bottom lane gets two thin dashed threshold lines; on "sags" (20.48 s) a gold voltage line sags slowly from high, through the gap between them, to low; on "climbs" (24.48 s) it climbs back through. **`waves`, the video's only one:** on "uncertain." (28.16 s) the band between the thresholds fills with slow drifting stripes, gold on the ground, masked to the band, and is labelled *uncertain*: neither one nor zero.
- s3 (29.12 s): on "one" (30.96 s) and "zero," (31.52 s) a read row sets under the scope, one cell per sample, each aligned to a gold dot on the analog line. On "guess:" (34.08 s) the stripes stop drifting and stay faint. The cells fill as said: on "ones," (34.96 s) `1 1 1`; on "guesses," (35.92 s) `? ? ?`, outlined in gold, where the dots sit in the band; on "zeros," (36.80 s) `0 0 0 0 0 0 0`; on "guesses," (37.68 s) `? ? ?`; on "again." (39.04 s) `1 1 1`. Nineteen values.

**S6.2: Don't interrupt on chatter**
- Interrupt on the rising edge of a bouncy button and one press fires the interrupt nine times: wasted cycles, phantom presses, even an unstable processor. Back to polling, on purpose.
- The fix is debouncing: sample the pin at a steady pace, several times faster than you need to respond. Only when enough samples in a row agree, tell the rest of the system.
- Three variables: the raw reading, a counter, the debounced value. Switches have datasheets and batches differ: don't size this by trying two buttons.

*Voiceover (recorded, F15, 39.44 s; cues s1 3.52 · s2 8.72 · s3 17.28 · s4 24.32 · s5 34.00):*
> What if you interrupt on the rising edge of a bouncy button? {s1} Every bounce has a rising edge, so one press fires the interrupt nine times. {s2} That's wasted cycles and phantom presses, and it can even make the processor unstable. So, back to polling, on purpose. {s3} The fix is debouncing. Sample the pin at a steady pace, several times faster than you need to respond. {s4} Only when enough samples in a row agree, tell the rest of the system. That takes three variables: the raw reading, a counter, and the debounced value. {s5} Switches have datasheets, and batches differ, so don't size this by trying two buttons.

*Animation, slide S6-2 · Don't interrupt on chatter*
- On "bouncy" (2.24 s) S0-2's bouncy trace sets on the scope panel at left. s1 (3.52 s): on "bounce" (3.84 s) a rose tick rises over each rising edge, 1 to 9; on "fires" (6.40 s) a rose `ISR` box flashes once per tick; on "nine" (7.44 s) it reads `× 9`.
- **The device: the TILT.** s2 (8.72 s): on "wasted" (9.00 s) a pinball backglass panel sets at right (*illustration*), and each of the nine interrupts jolts it. On "cycles" (9.44 s) a grey *cycles* meter on it fills; on "phantom" (10.16 s) nine ghost *press* lamps light where there should be one. On "unstable." (12.80 s) the jolts swing a tilt bob, a chrome pendulum hanging in a ring, until it touches the ring and a red `TILT` lamp lights: *wasted cycles · phantom presses · possible instability*. On "polling," (15.12 s) the TILT lamp goes dark; on "purpose." (16.16 s) a caption, *back to polling, on purpose*.
- s3 (17.28 s): on "debouncing." (18.24 s) the heading *debouncing* replaces the backglass. On "steady" (20.56 s) S6-1's analog press returns small and gold sample dots drop onto it at an even pace; on "faster" (22.32 s) a long *time to respond* bar sets beside them, spanning several dots: *several samples per response*.
- s4 (24.32 s): on "row" (25.76 s) a run of matching samples is underlined; on "agree," (26.20 s) a green bracket closes over the run once it is long enough; on "system." (27.72 s) a small arrow carries the result out to the right. On "raw" (30.48 s), "counter," (31.76 s) and "debounced" (32.48 s) three boxes slide in under the bracket: `raw`, `counter`, `debounced`.
- s5 (34.00 s): on "datasheets," (34.72 s) a small datasheet icon by the switch; on "batches" (35.76 s) three switch icons with their own ringing traces, two short and one long (*illustration*); on "two" (38.40 s) a bracket over the two short ones, *don't size from two buttons*.

**S6.3: Pause: how long is a key down?**
- How long should debouncing take? Think about typing: a fast typist does 120 words a minute, 5 characters a word, each key down about half the time.
- Pause beat: how long is a key held down?
- `120 × 5 = 600 keys/min` ⇒ `600 / 60 = 10 keys/s` ⇒ one key every `100 ms` ⇒ down half: `50 ms`. If your button can't see a 50 ms press, it can't keep up with a typist.

*Voiceover (recorded, F16, 35.63 s; cues s1 17.55 · s2 17.55 · s3 22.03 · s4 24.75 · s5 27.55 · s6 30.57; gap 13.56–17.55 s):*
> How long should debouncing take? Think about typing. A fast typist does a hundred and twenty words a minute, five characters a word, and each key is down about half the time. How long is a key held down? {s1} `<gap 4>` {s2} A hundred and twenty times five: six hundred keys a minute. {s3} Divide by sixty: ten a second. {s4} One key every hundred milliseconds. {s5} Down for half of that: fifty milliseconds. {s6} If your button can't see a fifty-millisecond press, it can't keep up with a typist.

*Animation, slide S6-3 · Pause: how long is a key down?*
- On "typing." (3.04 s) a flat keyboard icon and a stopwatch set at left. The question builds at right as it is said: on "hundred" (5.44 s) *120 words a minute*; on "five" (7.28 s) *5 characters a word*; on "half" (10.24 s) *each key down about half the time*; on "held" (12.64 s) *How long is a key held down?*
- Pause (13.56–17.55 s): everything holds; the countdown ring runs in the top-right corner, and nothing else moves.
- **The device: one second sliced into key slots.** s1/s2 (17.55 s): on "five:" (19.07 s) a gold mono line, `120 × 5 = 600 keys/min`. s3 (22.03 s): on "sixty:" (22.51 s) `600 / 60 = 10 keys/s`; on "second." (24.19 s) a gold one-second bar under the lines slices into ten equal slots, a small key in each. s4 (24.75 s): on "hundred" (25.83 s) one slot lifts out and stretches across the frame, `one key per 100 ms`. s5 (27.55 s): on "half" (28.03 s) the slot splits into a shaded *down* half and an empty *up* half; on "fifty" (28.99 s) `down half: 50 ms`, larger.
- s6 (30.57 s): on "fifty-millisecond" (31.87 s) a caption, *a button must see a 50 ms press*; on "typist." (34.83 s) one key on the keyboard icon goes down for exactly the shaded half.

**S6.4: Sizing the debounce**
- Say the switch rings for at most 12.5 ms and we must catch any 50 ms press: that leaves 37.5 ms of steady signal. Sample every 10 ms: 100 Hz.
- A cautious plan is five samples in a row, but five samples span 40 ms, which doesn't fit in 37.5 ms: five can miss the shortest presses.
- Three samples span 20 ms, which fits, and the ringing can cover two samples at most, so it can't fake three. In the end, balance the cost of being wrong against the cost of being slow.

*Voiceover (recorded, F17, 40.32 s; cues s1 12.48 · s2 16.72 · s3 28.20 · s4 35.72):*
> Now size it. Say the switch rings for at most twelve and a half milliseconds, and we must catch any press of fifty milliseconds. That leaves thirty-seven and a half milliseconds of steady signal. {s1} Sample every ten milliseconds: a hundred times a second. {s2} A cautious plan is five samples in a row. But five samples span forty milliseconds, and that doesn't fit in thirty-seven and a half, so five can miss the shortest presses. {s3} Three samples span twenty, which fits. And the ringing can cover two samples at most, so it can't fake three. {s4} In the end, balance the cost of being wrong against the cost of being slow.

*Animation, slide S6-4 · Sizing the debounce*
- On "size" (0.40 s) a gold timeline from −5 to 65 ms. On "rings" (2.16 s) the press's start chatters, hatched, and on "twelve" (3.20 s) its width is marked *12.5 ms ringing*. On "fifty" (6.72 s) the press is drawn low from 0 to 50 ms. On "thirty-seven" (9.04 s) a gold bracket over the steady part, 12.5 to 50 ms: *37.5 ms steady*.
- s1 (12.48 s): on "ten" (13.36 s) sample ticks drop every 10 ms, at 5, 15, … 55 ms, dashed; on "hundred" (14.88 s) a label, *10 ms apart: 100 Hz*.
- **The device: a sampling window slid along the press.** s2 (16.72 s): on "five" (18.00 s) a window frame spanning five ticks appears at the left; on "forty" (21.44 s) its span reads `40 ms`. On "fit" (23.36 s) it slides along the steady part and can't sit inside it: from 15 ms its fifth tick lands at 55 ms, past the press's end, and that end of the frame turns red. On "miss" (26.28 s) ✗ *five can miss the shortest presses*.
- s3 (28.20 s): on "Three" (28.20 s) the frame shrinks to three ticks; on "twenty," (29.36 s) `20 ms`; on "fits." (30.24 s) it sits from 15 to 35 ms, inside the steady part with room to spare, green ✓. On "ringing" (31.44 s) the hatched ringing zone lights; on "two" (32.40 s) a two-tick frame is the most it can cover; on "three." (34.72 s) *it can't fake three*.
- s4 (35.72 s): on "wrong" (37.84 s) a strip along the bottom gets a red end, *cost of being wrong*; on "slow." (39.68 s) a gold end, *cost of being slow*, with a marker resting between them.

**S6.5: The debounce counter**
- Each read compares the raw reading with the debounced value. Same: nothing is changing, so reset the counter to its start, five here. Different: count down.
- When the counter reaches zero, the new reading has held long enough: copy it into the debounced value, and start again.
- A fourth variable, `changed`: as with the rising-edge interrupt, the change matters more than the state.

*Voiceover (recorded, F18, 28.72 s; cues s1 6.40 · s2 12.16 · s3 14.48 · s4 21.92):*
> Here's the counter, in pseudocode. Each read compares the raw reading with the debounced value. {s1} If they're the same, nothing is changing: reset the counter to its start, five here. {s2} If they differ, count down. {s3} When the counter reaches zero, the new reading has held long enough: copy it into the debounced value, and start again. {s4} One more variable: changed. As with the rising-edge interrupt, the change matters more than the state.

*Animation, slide S6-5 · The debounce counter*
- On "counter," (0.40 s) the `read button` pseudocode sets on a blue code card: `read button:` / `if raw reading is the same as debounced button value,` / `reset the counter (to 5)` / `else` / `decrement the counter` / `if the counter is zero,` / `set debounced button value to raw reading` / `set changed to true` / `reset the counter (to 5)`. At right, two round lamps side by side, *raw* and *debounced*, and a `counter` box reading `5`. On "compares" (3.20 s) the first line lights and a thin line joins the two lamps.
- **The device: two lamps compared; a match refills the counter, a mismatch drains it, and at zero the raw lamp's state pours across.** s1 (6.40 s): on "same," (6.88 s) both lamps show `1`, the joining line turns green; on "reset" (9.16 s) its line lights, and on "five" (10.96 s) the counter box refills to `5`.
- s2 (12.16 s): on "differ," (12.52 s) the raw lamp turns to `0` and the joining line breaks; on "count" (13.28 s) `decrement the counter` lights and the box drains one notch, `4`.
- s3 (14.48 s): on "zero," (15.52 s) the mismatch holds and the box drains notch by notch to `0`; on "copy" (18.52 s) the raw lamp's `0` pours along the line into the debounced lamp; on "again." (20.80 s) the counter refills to `5`.
- s4 (21.92 s): on "changed." (23.28 s) a fourth box, `changed`, slides in and lights `true`. On "rising-edge" (24.80 s) a caption, *As with the rising-edge interrupt, the change matters more than the state* (the source's "falling-edge" corrected); on "change" (26.56 s) `changed` pulses while the debounced lamp dims.

**S6.6: Pause: when does it flip?**
- Run it: the counter starts at 5, debounced is 1, and nine samples arrive: `1 0 1 0 0 0 0 0 0`.
- Pause beat: at which sample does debounced become 0?
- Sample 8: s2 disagrees (4); s3 agrees, so the counter goes back to 5; then 4, 3, 2, 1, and at s8, 0: debounced flips and changed goes true. The fifth zero in a row; the glitch at s2 didn't count, because s3 reset the counter.

*Voiceover (recorded, F19, 41.55 s; cues s1 17.55 · s2 17.55 · s3 34.75; gap 13.56–17.55 s):*
> Let's run it. The counter starts at five, debounced is one, and nine samples arrive: one, zero, one, then six zeros. At which sample does debounced become zero? {s1} `<gap 4>` {s2} Sample eight. Sample two disagrees: four. Sample three agrees again, so the counter goes back to five. Then four, three, two, one, and at sample eight, zero: debounced flips, and changed goes true. {s3} That's the fifth zero in a row. The glitch at sample two didn't count, because sample three reset the counter.

*Animation, slide S6-6 · Pause: when does it flip?*
- **The device: the counter as a bank of five drop targets.** On "five," (2.24 s) five lilac drop targets stand up in a row across the top, *counter = 5*, one standing target for each count left (*illustration*). On "one," (4.00 s) a lit insert beside them reads `debounced: 1`.
- On "nine" (4.88 s) a row of nine sample cells sets below, `s1` … `s9` (10 … 90 ms). The raw values fill as said: on "one," (6.72 s) `1`; on "zero," (7.44 s) `0`; on "one," (8.24 s) `1`; on "zeros." (9.52 s) six `0`s. On "zero?" (12.88 s) the question: *At which sample does `debounced` become 0?*
- Pause (13.56–17.55 s): everything holds; the countdown ring runs in the top-right corner, and nothing else moves.
- s1/s2 (17.55 s): on "eight." (18.03 s) the answer, `s8 · 80 ms`, sets under the row and a cursor starts down the samples. On "two" (19.31 s) at s2 one target drops, `4`. On "three" (22.27 s) the cursor reaches s3, which agrees, and on "back" (24.51 s) the whole bank pops back up with a gold flash, `5`. On "four," (26.43 s) s4 drops one; on "three," (27.27 s) s5; on "two," (27.95 s) s6; on "one," (28.51 s) s7; on "zero:" (30.59 s) s8 drops the last. On "flips," (32.11 s) the insert flips to `debounced: 0` and the bank resets to five; on "true." (33.87 s) a rose `changed = true` lamp lights on s8's column.
- s3 (34.75 s): on "fifth" (35.19 s) a bracket spans the five zeros s4 to s8; on "glitch" (37.11 s) s2's cell flashes, and on "reset" (40.27 s) a thin line ties s3's cell to the bank's gold pop-up.

**S6.7: The main loop acts on release**
- The main loop: when it's time, read the button; if it changed and it's no longer pressed, clear changed and reset or halve the delay; when it's time, toggle the LED.
- On the press, changed goes true, but the button is pressed, so nothing happens yet. On the release: clear the flag and halve the delay.
- The counter needn't be symmetric (quick on a press, slow on a release), and reading the button or toggling the LED could each run from a timer. Now one tap means one tap.

*Voiceover (recorded, F20, 36.24 s; cues s1 13.12 · s2 18.48 · s3 24.48 · s4 33.92):*
> And the main loop. When it's time, read the button. If it changed and it's no longer pressed, clear changed and reset or halve the delay. And when it's time, toggle the L-E-D. {s1} On the press, changed goes true, but the button is pressed, so nothing happens yet. {s2} On the release, it has changed and is no longer pressed: clear the flag, and halve the delay. {s3} The counter needn't be symmetric: quick on a press, slow on a release. And reading the button, or toggling the L-E-D, could each run from a timer. {s4} Now one tap means one tap.

*Animation, slide S6-7 · The main loop acts on release*
- On "loop." (0.72 s) the `main loop` card sets at left: `main loop:` / `if time to read button,` / `read button` / `if button changed and button is no longer pressed,` / `set button changed to false` / `set the delay period (reset or halve it)` / `if time to toggle the LED,` / `toggle LED` / `repeat`. Its lines light as said: "read" (2.64 s), "changed" (4.44 s), "clear" (6.40 s), "halve" (8.56 s), "toggle" (11.32 s).
- **The device: the plunger: pulling back does nothing, letting go fires.** s1 (13.12 s): on "press," (13.36 s) a pinball plunger at right (*illustration*) is drawn back as the button S1 goes down, a chrome ball resting at its tip; on "true," (14.80 s) a `changed` lamp lights; on "pressed," (16.16 s) the card's `if button changed and button is no longer pressed,` line stays dark; on "nothing" (16.96 s) the plunger stays held back and the ball sits still.
- s2 (18.48 s): on "release," (18.92 s) S1 comes up and the plunger is let go; on "pressed:" (21.12 s) the if-line glows gold and the ball shoots up the lane; on "flag," (22.24 s) the `changed` lamp goes dark; on "halve" (23.04 s) the delay bar (recurring 4, callback) halves.
- s3 (24.48 s): on "symmetric:" (25.52 s) a strip with two counter bars: on "quick" (26.48 s) a short one, *on a press: quick*; on "slow" (27.68 s) a longer one, *on a release: slow* (*for example*). On "timer." (32.96 s) a second note: *reading the button, or toggling the LED, could each run from a timer*.
- s4 (33.92 s): on "one" (34.32 s) S1 taps once and one ball launches; on "tap." (35.68 s) one tick beside it, *one tap = one tap*.

---

## S7. Which LED? (~1.0 min) *[pp. 123–124]*

**S7.1: Which LED?**
- Next request: several LEDs on different pins, and the button cycles through them: blue, red, yellow, back to blue.
- The main loop could choose every time round: `if count button presses == 0, toggle blue LED`, `== 1` red, `== 2` yellow.
- That needs three LED modules (a lot of copied code) or one toggle that looks up the colour's pin on every single blink (cycles every time).

*Voiceover (recorded, F21, 30.08 s; cues s1 7.00 · s2 10.16 · s3 19.04):*
> Next request: several L-E-Ds on different pins, and the button cycles through them. Blue, {s1} then red, then yellow, then back to blue. {s2} The main loop could choose every time round: if the count of presses is zero, toggle blue; if one, red; if two, yellow. {s3} But that needs three L-E-D modules, which is a lot of copied code, or one toggle that looks up the colour's pin on every single blink, which costs cycles every time.

*Animation, slide S7-1 · Which LED?*
- On "several" (1.52 s) the board (recurring 1) grows three LEDs, blue, red and yellow, each on its own copper pin (the source names no pins, so none are labelled), drawn pale like unlit plastic.
- **The device: a lane change.** On "cycles" (4.88 s) three pinball top lanes set above the board, one per LED, each with a pale insert (*illustration*). **`vibrance`, the video's only one:** on "Blue," (6.32 s) the blue lane's insert and the blue LED come to full colour. s1 (7.00 s): on "red," (7.20 s) a tap shifts the lit lane one step to the right: blue pales, red comes alive; on "yellow," (8.00 s) yellow; on "blue." (9.28 s) the light wraps round to blue. The other two always stay pale.
- s2 (10.16 s): on "choose" (11.04 s) the source's three lines on a blue code card at right: `if count button presses == 0, toggle blue LED` / `if count button presses == 1, toggle red LED` / `if count button presses == 2, toggle yellow LED`, each tied by a thin dashed line to its LED; the lines light on "zero," (14.08 s), "one," (16.08 s) and "two," (17.60 s).
- s3 (19.04 s): on "three" (19.76 s) lower left: three LED module boxes stack in; on "copied" (22.16 s) their contents line up identical, line for line, *copied code* ✗. On "one" (24.16 s) lower right: one LED module with a `colour` parameter and a small lookup table inside; on "blink," (27.20 s) each toggle runs through the table and a gold *cycles* meter ticks up; on "time." (29.44 s) it is still climbing.

**S7.2: Choose once: a state variable**
- Better: choose once. When the button is released, change a variable that says which LED is current. The toggle doesn't care which LED it is: the tap writes the variable, the toggle reads it.
- That's a state variable: a little RAM, traded for fewer cycles and a simpler toggle.
- The catch: the line that sets it can be far from the line that uses it, and whoever fixes the next bug has to connect the two. Comment it.

*Voiceover (recorded, F22, 28.64 s; cues s1 7.44 · s2 14.00 · s3 19.68):*
> Better: choose once. When the button is released, change a variable that says which L-E-D is current. {s1} The toggle doesn't care which L-E-D it is. The tap writes the variable; the toggle reads it. {s2} That's a state variable: a little ram, traded for fewer cycles and a simpler toggle. {s3} The catch is that the line that sets it can be far from the line that uses it, and whoever fixes the next bug has to connect the two. Comment it.

*Animation, slide S7-2 · Choose once: a state variable*
- On "once." (1.28 s) the source's main loop with the variable sets on a blue code card: `main loop:` / `if time to read button,` / `read button` / `if button changed and button is no longer pressed,` / `set button changed to false` / `change LED variable` / `if time to toggle the LED,` / `toggle LED` / `repeat`. On "released," (3.12 s) the button branch lights; on "variable" (4.32 s) a lilac RAM cell sets beside it, and on "current." (6.48 s) it is written: `current LED: red`.
- s1 (7.44 s): on "care" (8.40 s) `toggle LED` lights, plain. On "writes" (11.04 s) an arrow runs in from `change LED variable` to the cell; on "reads" (12.96 s) an arrow runs out from the cell to `toggle LED`.
- s2 (14.00 s): on "state" (14.40 s) the cell is labelled *state variable*; on "ram," (16.00 s) a strip of RAM shows one more byte taken, lilac. On "cycles" (17.52 s) S7-1's lookup table (callback) lifts out of the toggle and its gold cycles meter drops to almost nothing; on "simpler" (18.40 s) the toggle shrinks to one call.
- **The device: a thread pulled taut down a long scroll.** s3 (19.68 s): on "far" (22.24 s) the card stretches into a tall column of code, grey bars for the lines between, and the camera pans down it: the setting line stays at the top, and on "uses" (23.28 s) the using line comes into view far below. On "connect" (26.48 s) a thin, faint thread pulls taut between the two across the whole scroll. On "Comment" (27.76 s) a small note is pinned at each end: `// sets current LED; read by the toggle` and `// reads current LED; set on release` (*for example*).

---

## S8. Dependency injection (~1.7 min) *[pp. 124–125]*

**S8.1: Dependency injection**
- Until now the pin was built into the LED code: changing it meant changing that code, or at least recompiling.
- Take the pin out: the LED module gets a socket instead, and when it's initialized it's handed an I/O handler. The handlers live outside it, one per LED; each knows which pin to drive, and how. The LED module only knows how to call the one it was given.
- `main` picks a handler and plugs it in; each tap, it swaps in the next, and a different LED blinks. The choice is made at runtime.

*Voiceover (recorded, F23, 40.08 s; cues s1 11.44 · s2 19.92 · s3 30.56 · s4 33.28):*
> Dependency injection goes one step further. Until now, the pin was built into the L-E-D code, so changing it meant changing that code, or at least recompiling. {s1} Now take the pin out. The L-E-D module gets a socket instead: when it's initialized, it's handed an I-O handler. {s2} The handlers live outside it, one per L-E-D. Each knows which pin to drive, and how. The L-E-D module only knows how to call the one it was given. {s3} Main picks a handler and plugs it in. {s4} Each tap, main swaps in the next one, and a different L-E-D blinks. The choice is made at runtime.

*Animation, slide S8-1 · Dependency injection*
- On "injection" (0.72 s) the heading *dependency injection*. On "built" (5.00 s) at left: a blue `LED` module with a teal pin block `IO1_2` welded under it, the weld drawn as a seam; on "recompiling." (10.00 s) a small red note, *change the pin ⇒ change or recompile this code*.
- **The device: a socket on the LED module, filled by main.** s1 (11.44 s): on "out." (12.64 s) the pin block breaks off at the weld and slides away. On "socket" (15.04 s) the `LED` module shows an empty dashed teal socket, *I/O handler*; on "handed" (18.03 s) an arrow points into it, *given at init*.
- s2 (19.92 s): on "outside" (20.88 s) at right, a box *LED dependencies* fills with three teal handler cards: *blue pin handler*, *red pin handler*, *yellow pin handler*. On "one" (21.92 s) each card is tied to its own LED on the board below. On "knows" (24.04 s) each card shows its pin and a drive arrow; behind them sit teal `I/O mapping` and `Processor HAL` over the slate processor. The `LED` module has no link to either of those (as on the page). On "call" (28.76 s) the `LED` module's call arrow reaches only as far as its socket.
- s3 (30.56 s): on "Main" (30.56 s) blue `Main` sets top left; on "plugs" (32.08 s) a dashed blue arrow from `Main` lifts the blue card and seats it in the socket, and the blue LED lights.
- s4 (33.28 s): on "tap," (33.68 s) S1 taps; on "swaps" (34.48 s) `Main` pulls the blue card out and seats the red; on "blinks." (37.04 s) the red LED blinks. On "runtime." (39.20 s) a caption, *chosen at runtime*.

**S8.2: The car and the engine**
- The car needs an engine but doesn't choose one. The manufacturer installs one, 800 horsepower or 20, and the car works with either; off it goes.
- The LED code is the car, the I/O pin handler the engine, and `main` the manufacturer, installing the pin at runtime instead of hard-coding it at compile time.

*Voiceover (recorded, F24, 24.24 s; cues s1 5.60 · s2 11.76 · s3 13.52):*
> Think of a car and its engine. The car needs an engine, but it doesn't choose one. {s1} The manufacturer installs one: eight hundred horsepower, or twenty, and the car works with either. {s2} And off it goes. {s3} The L-E-D code is the car, the I-O pin handler is the engine, and main is the manufacturer, installing the pin at runtime instead of hard-coding it at compile time.

*Animation, slide S8-2 · The car and the engine*
- On "car" (0.56 s) a flat blue car outline with an empty, dashed engine bay (*illustration*); on "engine." (1.44 s) the bay pulses. On "choose" (4.64 s) the car stays still: nothing reaches out from it.
- **The device: an engine lowered by a hoist.** s1 (5.60 s): on "manufacturer" (6.08 s) a slate factory hoist rolls in along an overhead rail, no figure, with two teal engines on its rack, `800 hp` and `20 hp`. On "installs" (6.56 s) its hook lowers the `800 hp` engine into the bay; on "twenty," (9.28 s) a ghost of the `20 hp` engine fits the same bay; on "either." (11.04 s) both fit.
- s2 (11.76 s): on "off" (12.08 s) the car drives off to the right with plain speed lines.
- s3 (13.52 s): the mapping row builds under the scene: on "car," (15.04 s) *car = LED code* (blue); on "engine," (17.44 s) *engine = I/O pin handler* (teal); on "manufacturer," (19.04 s) *manufacturer = main* (blue). On "runtime" (21.12 s) *installed at runtime*; on "compile" (23.20 s) *not hard-coded at compile time*.

**S8.3: What it costs**
- A sketch in C (the video's own): a handler is a pointer to a function; the LED module keeps one, set at initialization, and blinking just calls it. The LED code never learns which pin it drives, and `main` can hand it a different handler whenever the button says so.
- In an object-oriented language you'd pass a new handler object on each press.
- That choice lives somewhere: these are variables, costing RAM and adding clutter. Flexibility is paid for in RAM and indirection, the same trade as the state variable, made on purpose.

*Voiceover (recorded, F25, 35.68 s; cues s1 11.04 · s2 18.16 · s3 23.12 · s4 28.80):*
> Here's a sketch of that in C. A handler is a pointer to a function. The L-E-D module keeps one, set at initialization, and blinking just calls it. {s1} The L-E-D code never learns which pin it drives, and main can hand it a different handler whenever the button says so. {s2} In an object-oriented language, you'd pass a new handler object on each press. {s3} But that choice lives somewhere: these are variables, costing ram and adding clutter. {s4} Flexibility is paid for in ram and indirection, the same trade as the state variable, made on purpose.

*Animation, slide S8-3 · What it costs*
- On "sketch" (0.40 s) a code card at left titled *a minimal sketch in C (not from a listing)*:
  ```c
  typedef void (*IOHandler)(void);   // a pin handler

  static IOHandler ledPin;   // set at init
  void LEDInit(IOHandler handler) { ledPin = handler; }
  void LEDBlink(void)             { ledPin(); }

  // in main, on each release:
  LEDInit(ToggleRedPin);
  ```
  On "pointer" (3.44 s) the `typedef` line lights teal.
- **The device: the pointer drawn as an arrow, and re-aimed.** On "keeps" (6.40 s) a lilac cell `ledPin` sets beside the card with an arrow from it to a teal function box, `ToggleBluePin` (*for example*); on "initialization," (7.80 s) the `LEDInit` line lights; on "calls" (10.00 s) `LEDBlink` lights, a pulse runs along the arrow into the function box, and the blue LED toggles.
- s1 (11.04 s): on "never" (12.08 s) a grey screen slides over the function box from the LED code's side: it sees only the arrow's tail. On "different" (15.52 s) the `LEDInit(ToggleRedPin);` line lights and the arrow swings from `ToggleBluePin` to a second box, `ToggleRedPin`; on "says" (17.04 s) the next blink's pulse runs to it, and the red LED toggles.
- s2 (18.16 s): on "object-oriented" (18.60 s) a small note, *in an object-oriented language: a new handler object on each press*; on "object" (21.28 s) a small object card slides into the cell in place of the arrow, then back out.
- s3 (23.12 s): on "variables," (25.84 s) two lilac cells, `ledPin` and the handler's own pin, are marked *set at init*; on "ram" (26.88 s) a strip of RAM takes them; on "clutter." (27.84 s) a gold note, *these are variables too: RAM, and a little clutter*. s4 (28.80 s): on "indirection," (31.40 s) the arrow's extra hop is highlighted once; on "state" (33.44 s) S7-2's `current LED` cell (callback) sets beside `ledPin`; on "purpose." (34.96 s) a line, *the same trade, made on purpose*.

---

## S9. Outro (~0.7 min)

**S9.1: Recap**
- An input is a register bit too: a pull-up holds it high, the button pulls it low, and a facade turns the level into "pressed".
- Polling is simple to read; an interrupt is faster but couples modules. Keep the interrupt to a `volatile` flag, on the edge you mean.
- Every button bounces: sample steadily, count samples that agree, then change the debounced value, sized from the ringing and the shortest press. Choose once: a state variable, or an injected pin handler.
- The main loop still counts its own time between blinks; a hardware timer can keep that time for it.

*Voiceover (recorded, F26, 42.72 s; cues s1 2.40 · s2 11.44 · s3 20.56 · s4 30.32 · s5 35.28):*
> So, reading a button. {s1} An input is a register bit too: a pull-up holds it high, the button pulls it low, and a facade turns the level into pressed. {s2} Polling is simple to read; an interrupt is faster, but couples modules. Keep the interrupt to a volatile flag, on the edge you mean. {s3} Every button bounces: sample steadily, count samples that agree, then change the debounced value, sized from the ringing and the shortest press. {s4} And choose once: a state variable, or an injected pin handler. {s5} One last thing: the main loop still counts its own time between blinks. A hardware timer can keep that time for it.

*Animation, slide S9-1 · Recap*
- On "button." (1.36 s) a faint board at right (recurring 1: the chip, S1 and the three LEDs); at left, a column of four dark inserts, like a pinball's bonus lamps, each with its colour chip: lilac, rose, gold, teal (*illustration*).
- **The device: the end-of-ball bonus count.** The inserts light one at a time, and each counts its recap line out beside it, word group by word group. s1 (2.40 s): on "register" (3.36 s) the lilac insert lights, *An input is a register bit too*; on "pull-up" (5.12 s), "low," (7.68 s) and "facade" (8.64 s) its line fills: *a pull-up holds it high · the button pulls it low · a facade turns the level into* pressed; on "pressed." (10.32 s) a short tally click, and the insert stays lit.
- s2 (11.44 s): on "Polling" (11.44 s) the rose insert, *Poll or interrupt*; on "faster," (14.16 s) *polling reads simply · an interrupt is faster but couples modules*; on "volatile" (17.60 s) *keep the ISR to a* `volatile` *flag*, and on "edge" (19.32 s) *on the edge you mean*.
- s3 (20.56 s): on "bounces:" (21.36 s) the gold insert, *Every button bounces*; on "sample" (22.40 s), "agree," (24.72 s) and "debounced" (26.28 s): *sample steadily · count agreeing samples · then change the debounced value*; on "ringing" (28.24 s) *sized from the ringing and the shortest press*. s4 (30.32 s): on "choose" (30.56 s) the teal insert, *Choose once*; on "state" (31.92 s) *a state variable*; on "injected" (33.36 s) *or an injected pin handler*, and the board's three LEDs light in turn.
- s5 (35.28 s): on "counts" (37.60 s) the delay bar (recurring 4, callback) sets under the column, ticking off its time by the main loop's own count; on "timer" (40.56 s) a small slate timer block sets beside it, and on "keep" (41.20 s) it takes over the ticks: *a hardware timer can keep that time*. Nothing moves after "it." (42.32 s).

---

## Appendix A: Facts and corrections

From the series outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 8, §§ 8.1–8.10, and its "Corrections to the source") and the source pages. These are the ones that bear on what is shown or said:
1. **`bool`, not `boolean`.** The source writes `boolean IOGet(uint8_t port, uint8_t pin);` and `boolean ButtonPressed()`. `boolean` is not standard C; the screen shows `bool` (S2-2, S2-3). The voice never says the type.
2. **The ISR heading.** The source's pseudocode reads "interrupt when the user presses the button", but the rising-edge trigger it recommends fires on the release. On screen: `interrupt on a button press (rising edge: on release):` (S4-2). The voice says "On a press, which with a rising-edge trigger means on release" (F11).
3. **Rising-edge, not falling-edge.** The source says "in the previous falling-edge interrupt method"; the method it described interrupts on the rising edge. Voice (F18) and screen (S6-5): *as with the rising-edge interrupt, the change matters more than the state*.
4. **Five samples can miss a 50 ms press; three fit.** Five consecutive samples 10 ms apart span 40 ms from first to last. A 50 ms press that rings for up to 12.5 ms leaves at most 37.5 ms of steady signal, so five can miss the shortest presses. Three span 20 ms and fit. 12.5 ms of ringing can cover at most 2 sample points 10 ms apart, so it can't fake three. The source half-says this ("pretty conservative… you may only need three"). Voice (F17) and screen (S6-4) say it plainly. The ticks are drawn at 5, 15, … 55 ms (the old storyboard's choice): the five-tick window from 15 ms ends at 55 ms, past the press; the three-tick window sits at 15–35 ms.
5. **`reset the counter (to 5)`.** "Reset the counter" means back to its start value, 5 here; shown as `(to 5)` (S6-5, S6-6).
6. **The debounce trace,** checked by hand: counter 5, debounced 1, one sample every 10 ms, raw `1 0 1 0 0 0 0 0 0`. Counter after each sample: 5, 4, 5 (reset), 4, 3, 2, 1, 0 → flip (debounced = 0, changed = true, counter back to 5), 5. Answer: **s8, 80 ms**, the fifth 0 in a row (S6-6, F19). The main loop does nothing yet: the button changed but is pressed; the action comes on the release (S6-7).
7. **The typing arithmetic** (pause beat 2): 120 words/min × 5 characters = 600 keys/min; 600 / 60 = 10 keys/s; one key every 100 ms; down half of that, 50 ms. 10 ms sampling is 100 Hz.
8. **`BIT2 = 1 << 2 = 0x04` = `0000 0100`.** `P1OUT` `0000 0000` → `|= BIT2` → `0000 0100` → `&= ~BIT2` (`~BIT2` = `1111 1011`) → `0000 0000` (S1-1).
9. **Pins as on the source's schematic,** read from the rendered page: 12 `ADC3/IO2_3`, 11 `IO1_3`, 10 `SCLK/IO1_2`, 9 `ADC2/IO2_2`, 8 `AREF`, 7 `ADC1/IO2_1`. The LED hangs off pin 10 through a 1 kΩ resistor to ground; S1 runs from pin 9 to ground. There is no external pull-up, which is why the internal one matters. Pin 9 is shared with `ADC2`, which is what "make sure it's set up as plain I-O" is about (S2-1). The header files: `ioMapping_v1.h` (`LED_PIN 2`), `ioMapping_v2.h` (`LED_PIN 3`), chosen by `ioMapping.h`.
10. **The architecture,** read from the source's figure: `Main` above `LED` and `Button`; both use `I/O mapping` (with `V1`, `V2`) and the `I/O pin handler`, which uses the `Processor HAL` (S2-3, S3-3). In the injection figure, `LED` has no link to the mapping or the HAL; that absence is drawn (S8-1).
11. **The nine edges** are the video's own redraw of a bouncing press: 5 bounces going down (each ending in a rising edge) and, coming up, the release edge plus 3 bounces: 5 + 4 = 9 rising edges, as the voice counts (F02) and as the interrupt fires (F15). The source's own figure has about six pulses at the press and four at the release; its only claim is that such a signal "would cause the code to believe multiple presses happened per user action". No caption claims the 9 is measured. The same drawing is used in S0-2, S6-1 and S6-2.
12. **The read row** under the analog trace has 19 entries, `1 1 1 ? ? ? 0 0 0 0 0 0 0 ? ? ? 1 1 1`, as read from the source's figure (S6-1).
13. **No delay values are invented.** The source gives no blink delay, no "near zero" threshold and no lag for the first loop; the screen shows the wait and the delay as bars with no milliseconds (S3-1, S4-1). The response-time thresholds (under 50 ms snappy, 100 ms noticeable, 250 ms sluggish) are the source's.
14. **The count wraps** after yellow (press 3 → blue again). The source doesn't say so; the lane change wraps without code for it (S7-1).
15. **The video's own code,** labelled on screen: `volatile bool buttonPressed;` (S4-3; the source gives only the keyword and its rule) and the function-pointer sketch (S8-3; the source gives no injection code; `ToggleRedPin` is the old deck's name, `ToggleBluePin` and `MyButtonHandler` are *for example*).
16. **Illustrations, not from the source.** Each is labelled where it could be mistaken for data: the ball trough (S0-1); the contact inset (S0-2); the stencil (S1-1, a picture of the mask); the level gauge and the warming view (S2-1); the selector dial and the I/O map card wording (S2-2); the flipper and its lag scale (S3-1, *sketch*); the orbit lane (S3-2); the pop-up target (S4-2); the compiler's view (S4-3); the backglass, tilt bob and the three switches' ringing traces (S6-2); the key slots (S6-3); the two lamps (S6-5); the drop targets (S6-6); the plunger and the counter bars (S6-7, *for example*); the top lanes (S7-1); the thread's notes (S7-2, *for example*); the car, engines and hoist (S8-2); the bonus lamps (S9-1).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) turned the storyboard's written forms into the script in `narration/main/F*.txt`, which is what was recorded. Nothing here is to be re-recorded.

| Written (on screen) | Spoken (narration spelling) | Where |
|---|---|---|
| LED, LEDs | "L-E-D", "L-E-Ds" | throughout; F21 |
| I/O, `IOGet` | "I-O", "I-O get" | F03–F06, F23, F24 |
| ISR | "I-S-R" | F09 |
| RAM | "ram" | F22, F25 |
| S1 | "S-one" | F04 |
| `P1OUT` | "P-one-out" | F03 |
| `P1OUT \|= BIT2;` | "P-one-out or-equals bit two" | F03 |
| `P1OUT &= ~BIT2;` | "P-one-out and-equals not bit two" | F03 |
| `IOGet(2, 2)` | "I-O get, port two, pin two" | F05 |
| `ButtonInit()`, `ButtonPressed()` | "button init", "button pressed" | F06 |
| `IOConfigureInterrupt`, `IOInterruptEnable`, `IOInterruptDisable` | "configure interrupt", "enable", "disable" | F13 |
| `volatile` | "volatile" (listed in `SPOKEN` so it is read as written) | F12, F26 |
| C | "C" | F12, F25 |
| 50 ms, 12.5 ms, 37.5 ms, 40 ms, 20 ms | "fifty milliseconds", "twelve and a half milliseconds", "thirty-seven and a half", "forty", "twenty" | F10, F16, F17 |
| 100 Hz | "a hundred times a second" | F17 |
| 120, 600, 10, 100, 250 | in words | F07, F16 |
| 800 hp, 20 hp | "eight hundred horsepower, or twenty" | F24 |

The script has no audio tags.

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part8/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/`, `script.mjs` and `timing.json`. **Set `C` to the series palette:** bg #16181d, ink #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b, plus chrome #d5dbe5 for the pinball hardware; the ring is gold.
2. **Write `src/motifs.tsx`** for this video: the board (chip, copper pins, LED with `lit`, button S1 with `down`, optional three LEDs), the scope panel (grid, gold trace from a list of levels, the shared bouncy-press drawing with its 9 rising edges, a playhead), the code card (title, lines, per-line gutter role, `lit` lines), the delay bar (`halvings`, springing back), and the pinball pieces as flat chrome outlines (ball, trough, flipper with a `lag`, orbit lane with a rollover switch, pop-up target, tilt bob and TILT lamp, drop-target bank with `down` count, plunger with `pull`, top lanes with inserts, bonus lamps).
3. **Audio.** Copy `deck/audio/F01.mp3 … F26.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 26 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F26`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'7.20s'`, the word's start as written in this outline); a helper `at('chatters', 7.20)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time. In F05 the cues `s3` and `s4` both sit at 26.358 s, the end of the pause.
5. **Pauses.** F05 has one 4.0 s gap, 22.361–26.358 s; F16 one, 13.558–17.555 s; F19 one, 13.558–17.555 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `whiteBalance` (S2-1, F04): on the chip-and-schematic layer only (not the aside box or captions), `temperature` 0 → about +0.5 from 35.76 s to ~37.0 s, held, then back to 0 by 40.32 s as the pull-ups switch off; `tint` 0.
   - `lightTrail` (S3-3, F09): on the pulse layer only (the pulse drawn alone on a transparent layer), `direction` opposite to the pulse's travel at each moment (it turns at the ISR box), `distance` ~140 px, `decay` ~0.9, a `threshold` of ~0.4 so only the bright pulse trails, `color` rose; 18.44–20.0 s, then the layer is removed.
   - `radialProgressiveBlur` (S4-3, F12): on the loop–RAM–ISR layer, `center` at the loop (about [0.22, 0.5] in uv), `start` small enough that only the loop is sharp, `startBlur` 0, `endBlur` ~18; ramp in over ~0.4 s from 3.84 s, out over ~0.4 s from 11.76 s.
   - `checkerboard` (S5-1, F13): generated, `maskToSourceAlpha: true` over the grid's four cells, two tones close to the ground (#1f2229 and #2a2e37) so the waveforms on top stay legible, `cellSize` equal to one grid cell and offsets aligned to the grid; 19.84–27.36 s, then faded from all but the chosen cell by 28.08 s.
   - `waves` (S6-1, F14): generated stripes (it can't ripple existing pixels), `maskToSourceAlpha: true` over the uncertain band's shape, `colors` gold at low alpha and the ground, `direction` horizontal, `thickness` ~10, small `amplitude` and long `wavelength`, `offset` or `phase` animated slowly from 28.16 s; frozen and faint from 34.08 s.
   - `vibrance` (S7-1, F21): on the current lane insert and its LED, drawn on a copy layer; `amount` 0 → 0.6 (not higher: at 1 it turns blues pure blue) from 6.32 s, the layer moving with the lit lane at 7.20, 8.00 and 9.28 s; off by ~9.8 s, after which the lit lane is plain colour. Draw the pale inserts as low-saturation colours, not grey, or vibrance has nothing to lift.

   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline. Then a review pass for the restraint rules: one moving idea at a time; nothing moving in silence or during a gap; the top-right corner clear while the ring is up; no series line anywhere; no person or finger drawn; no brand or score art on the pinball pieces; every illustration labelled. Then render to `out/every-button-bounces.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 15:22.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Every Button Bounces*, the old deck's title, kept: the voice says "Every mechanical button bounces" (F02) and "Every button bounces" (F26). The old outline's alternatives (*One Press, Many Edges*; *Which LED, Decided Later*) are dropped.
- **Recorded lines that break a rule:** none.
  - F02's "This video is about reading a button…" refers to this video only.
  - The voice names no source, chapter, figure, page or other video, and no person. "The person" (F02, F06), "people" (F07), "a fast typist" (F16), "whoever fixes the next bug" (F22) and "the manufacturer" (F24) are roles, never drawn.
  - F26's closing "A hardware timer can keep that time for it" points past this video's material; it is a plain statement, not a promise, and the screen shows only a timer block taking over the ticks.
  - F10's "here for fifty milliseconds" and F14's three views are the source's figure, redrawn.
- **On screen versus the old reveal.js deck:**
  - The series line is dropped from the title (F02) and the end band (F26).
  - The flat finger icon (F01, F05) is dropped; presses are the button cap going down. The old person icon for the manufacturer (F24) becomes a factory hoist.
  - The old counter jumping to 9 with count cells (F01) becomes nine balls rolling into a ball trough. A spinning score reel was considered and rejected, because it reads as an odometer, an earlier video's device.
  - The old scope with numbered ticks (F02) keeps its ticks and adds the contact inset, so the bounce is seen as a mechanism.
  - The old three strips (F03) keep their content; the mask becomes a stencil laid over the register.
  - The old schematic build (F04) adds the floating gauge before the pull-up appears, and the warming chip view for the power remark.
  - The old checklist (F05) becomes the steps done to the pin: a map line, a selector dial, the pull-up switched in.
  - The old facade bar with `! → true` (F06) keeps the `!` as a lens the level passes through; the architecture's reuse is drawn by tracing over the LED's links.
  - The old response-time scale (F07) becomes a flipper answering at three lags.
  - The old comb of checks (F08) becomes the ball circling an orbit lane and asking at a switch each lap.
  - The old glowing link (F09) is routed behind `Main`, and the ISR's speed gets the light trail.
  - The old level ticks (F10) become a playhead sweeping the trace once per trigger setting.
  - The old lilac flag box (F11) becomes a pop-up target that the ISR raises and the loop lowers.
  - The old register-copy diagram (F12) is seen first through the compiler's eyes.
  - The old trigger grid (F13) becomes a checkerboard of the four choices. The old "callback socket" becomes a blank handler field, because a socket is the device of S8-1.
  - The old stacked traces (F14) are kept; the uncertain band is filled with drifting stripes.
  - The old three red ✗ lines (F15) become a backglass that tilts.
  - The old arithmetic lines (F16) are kept and the one-second bar is sliced into key slots.
  - The old brackets (F17) become one window frame slid along the press.
  - The old highlighted branches (F18) become two lamps compared, filling and draining the counter. A ball rolled through the code's branches by flippers was rejected: an earlier video routes a pinball ball through a tree that way.
  - The old trace table (F19) is kept, and the counter becomes a bank of drop targets.
  - The old press and release panels (F20) become the plunger: drawn back on the press, fired on the release.
  - The old highlight pills (F21) become a lane change, with `vibrance` on the lit lane.
  - The old balance of RAM against cycles (F22) is dropped: a RAM cell appears and the cycles meter falls, so no scales are drawn. The long thread is kept.
  - The old before/after boxes (F23) keep the socket; the weld breaks off.
  - The old C sketch (F25) is kept exactly; its pointer is drawn as an arrow that re-aims.
  - The old four recap rows (F26) become the end-of-ball bonus count.
- **Pinball world.** Every metaphor is from the pinball machine (Appendix F marks which). The car and engine (S8-2) are the voice's own analogy, drawn as plain icons, not as a metaphor of this video's world.
- **Heavy effects.** All six were allotted to this video; no swap was needed. Each sits where its meaning is the slide's idea:
  - `whiteBalance`: what unneeded pull-ups cost;
  - `lightTrail`: the interrupt's speed;
  - `radialProgressiveBlur`: what the optimizer can't see;
  - `checkerboard`: four separate trigger choices;
  - `waves`: a level that is neither one nor zero;
  - `vibrance`: which LED is current.

  No other heavy effect is used.
- **Page tags** are PDF pages from the source's text layer (`source/part8.md`): the button and pull-ups pp. 115–116, the facade and architecture pp. 116–117, polling p. 117–118, the interrupt and flag p. 118, edges, `volatile` and the interrupt functions p. 119, the three views pp. 119–121, debouncing and its sizing p. 122, the pseudocode p. 123, runtime uncertainty pp. 123–124, injection pp. 124–125.

- **Build deviations (Remotion build, 2026-12-12):** what the build changed from the plan above.
  - **Effects.**
    - `whiteBalance` (F04) peaks at `temperature` 0.8, not 0.5. At 0.5 the warming barely showed.
    - `lightTrail` (F09): `distance` 170, `intensity` 2.4, `decay` 0.92. Its `direction` is counter-clockwise with y up, so the angle is `atan2(vy, -vx)` of the pulse's motion.
    - `checkerboard` (F13) uses the tones #2e3440 / #454d5e, a step lighter than planned, so the squares read on the ground. It stays on until 28.08 s and then fades over 14 frames.
    - `waves` (F14) freezes at 34.08 s. From 36.0 s it is replaced by static SVG stripes of the same look, so the effect does not run for the rest of the scene.
    - `radialProgressiveBlur` (F12): `center` [0.25, 0.45], `width` 0.8, `height` 2.0, `start` 0.45.
  - **F08.** The orbit laps freeze at 25.20 s, so the last pass in the log reads `yes`.
  - **F09.** The small architecture is laid out horizontally, so the hidden link can run behind `Main`.
  - **F12.** The loop is shown as a 3-line excerpt card.
  - **F13.** The vendor's fixed-name shell is shown as `void PORT2_ISR(void) {` with blue bars in place of a body, and is labelled *for example*, as is `MyButtonHandler`.
  - **F19.** A counter row (5 4 5 4 3 2 1 0 5) is added under the raw samples.
  - **F22.** The setting line stays pinned while the column scrolls to the using line, instead of a pure camera pan.
  - **F24.** The car stops on screen instead of driving out of frame. The hoist's 800 hp engine dims while the ghost engine shows.
  - **F25.** The screen over the handler boxes fades at 15.52 s, so the arrow's swing is seen.
  - **Shared pieces.** All of them live in `video/src/motifs.tsx`. No kit file was edited.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 8.1 | pp. 119–121 (redraw) |
| F02 | S0.2 | 8.1 | pp. 119–121 (redraw) |
| F03 | S1.1 | 8.2 | p. 115 (refresher) |
| F04 | S2.1 | 8.3 | pp. 115–116 |
| F05 | S2.2 | 8.3 | p. 116 |
| F06 | S2.3 | 8.3 | pp. 116–117 |
| F07 | S3.1 | 8.4 | p. 117 |
| F08 | S3.2 | 8.4 | pp. 117–118 |
| F09 | S3.3 | 8.4 | p. 118 |
| F10 | S4.1 | 8.5 | pp. 118–119 |
| F11 | S4.2 | 8.5 | p. 118 |
| F12 | S4.3 | 8.5 | p. 119 |
| F13 | S5.1 | 8.6 | p. 119 |
| F14 | S6.1 | 8.7 | pp. 119–121 |
| F15 | S6.2 | 8.7 | pp. 120–122 |
| F16 | S6.3 | 8.7 | p. 122 |
| F17 | S6.4 | 8.7 | p. 122 |
| F18 | S6.5 | 8.7 | pp. 122–123 |
| F19 | S6.6 | 8.7 | p. 123 (trace worked by hand) |
| F20 | S6.7 | 8.7 | p. 123 |
| F21 | S7.1 | 8.8 | p. 123 |
| F22 | S7.2 | 8.8 | pp. 123–124 |
| F23 | S8.1 | 8.9 | p. 124 |
| F24 | S8.2 | 8.9 | p. 125 |
| F25 | S8.3 | 8.9 | p. 125 |
| F26 | S9.1 | 8.10 | — |

Not used, as in the old outline: hardware debouncing (beyond "debouncing"), its further-reading pointer, the forward references to the interrupts material, and the source's remark that a real keyboard needs tighter tolerance.

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. Recurring elements (the board, the scope panel, the code card, the delay bar, the countdown ring) are not counted as devices. *(p)* marks a device from the pinball world.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | nine balls rolling into a ball trough for one tap *(p)* | — |
| S0-2 | the switch's contacts in a magnifier, slapping and rebounding in step with the trace | — |
| S1-1 | the mask as a stencil laid over the register row, then inverted | — |
| S2-1 | a floating pin's needle wandering until the pull-up catches it at 1; the chip view warming with every pull-up | `whiteBalance` |
| S2-2 | each setup step done to the pin itself: a map line, a selector dial, the pull-up switched in | — |
| S2-3 | the level passed through the facade's `!` lens; the button's links tracing the LED's | — |
| S3-1 | a flipper answering at three lags: in time, late, too late *(p)* | — |
| S3-2 | a ball circling an orbit lane, asking at a rollover switch every lap *(p)* | — |
| S3-3 | the press streaking to the LED while the loop stands frozen; a link routed behind `Main` | `lightTrail` |
| S4-1 | a playhead sweeping the trace once per trigger: a strobing lamp, then one flash | — |
| S4-2 | a pop-up target raised by the ISR and lowered by the loop *(p)* | — |
| S4-3 | the compiler's eyes: sharp on the loop, blurred to the ISR; a stale copy in a register | `radialProgressiveBlur` |
| S5-1 | the trigger choices as a 2×2 checkerboard, one square picked; a blank handler field; pins merging into a bank | `checkerboard` |
| S6-1 | the uncertain band made of drifting stripes; the read row of guesses | `waves` |
| S6-2 | nine interrupts tilting a backglass until the TILT lamp lights *(p)* | — |
| S6-3 | one second sliced into ten key slots, one slot halved | — |
| S6-4 | a sampling window slid along the press: five overhang, three fit | — |
| S6-5 | two lamps compared: a match refills the counter, a mismatch drains it, zero pours raw into debounced | — |
| S6-6 | the counter as a bank of five drop targets, knocked down and reset *(p)* | — |
| S6-7 | the plunger: drawn back on the press, fired on the release *(p)* | — |
| S7-1 | a lane change cycling the lit insert and LED, wrapping round *(p)*; copied modules against a lookup | `vibrance` |
| S7-2 | a thread pulled taut down a long scroll between the line that sets and the line that uses | — |
| S8-1 | a socket on the LED module; the welded pin broken off; `main` seating and swapping handler cards | — |
| S8-2 | an engine lowered into the bay by a factory hoist | — |
| S8-3 | the function pointer drawn as an arrow and re-aimed | — |
| S9-1 | the end-of-ball bonus count lighting four recap inserts *(p)* | — |
