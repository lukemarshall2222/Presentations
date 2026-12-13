# Save, Look Up, Call, Restore
### What happens when an interrupt fires: the request, the saved context, the vector table, a handler that is short and safe to interrupt, acknowledging it, turning interrupts off, and the way back
*An explainer for the interrupt pages of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.), chapter "Interrupts", PDF pp. 141–156 (printed pp. 140–155), as Part 10 of the series outline (`products/purpose-built/OUTLINE.md`, lines 3242–3634) has them. Facts, code and numbers are that outline's checked values (§10.1–10.11 and their Check notes), never the source's slips (Appendix A). Production metadata only: the screen and the voice never cite it.*

A rendered video (Remotion, 1920×1080) of 30 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 30 files `F01.mp3` … `F30.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old title card's "Purpose-Built · video 10 of 11" and the old end card are dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure number or a page number; page tags like *[pp. 145–148]* are production notes only. The recorded voice refers only to "this video" (F04), meaning itself; its last sentence (F30) points past the video's scope without naming anything. Both are left as recorded (Appendix D).
- **No people on screen or in the voice beyond what is already recorded.** The voice mentions "you", a customer (F15) and the vendor; none is drawn. The source's characters appear only as plain flat icons: the chicken and its button, and the fox (F07, F08). The switchboard of this video's metaphor world works on its own: lamps light, keys turn and cords plug in with no operator drawn.
- **Forward references are dropped on screen.** The screen promises nothing beyond the video; F30's closing line gets no caption that names a next step.
- **Code, register values and worked numbers exactly as the old outline has them,** with its corrections applied: `void isr(void)`, `(void (*)(void))&_estack`, timer 3 as entry 20 at `0x50`, `*(REGISTER_ADDRESS) = val;`, *set bit 2*, `0000 0000 = 0x00`, 44,100 × 335 = 14,773,500 of 30,000,000 cycles = 49.2%, and the acknowledge comment in the feed-the-chicken handler. Nothing is compiled or run. Anything drawn that is not from the source is labelled on screen: *for example* for the video's own code and values (the refresher lines, the swap caller `a = 5, b = 7`, the subscribers of the party line), *illustration* for the pictures (the monster's shadow, the snowfall, the chicken bitmap, the race's ISR write), *sketch* for unscaled diagrams (the pseudo-instructions in S4-3, the ghost bars in S3-3). Appendix A.15 lists them.
- **The voiceover is fixed.** Same 30 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (17.44 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "flag." (26.00 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, a 200 ms advance, no end holds).
- **Three pause beats** (S4.5, F13; S5.5, F18; S6.2, F20), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner. The question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S4-2 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: where the loop stops and picks up again, what the processor puts on the stack, how far a stack can grow, how many cycles an interrupt eats, how an interrupt number becomes an address, where an interrupt can land in the middle of a swap, what a read-modify-write loses, which bit a set register touches, why a helper's enable unprotects its caller. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks: S1-1's pointer tile in S5-1; S2-1's five-slot rail in S2-2; S2-1's switchboard chain replayed in S9-1; S3-2's hard-wired NMI line in S8-1; S4-3's hold frame in S4-4 and S9-1; S8-2's level trace, fixed, in S8-3.
  - **The metaphor world of this video is an old telephone switchboard:** line lamps that light when a call comes in, cords and jacks that connect a line to where it should go, the hold key that parks the call in progress, the directory of lines, the hard-wired line no key can cut, the party line shared by several subscribers, the master key that mutes the whole board, rotary dials. An interrupt is a call: the lamp is the request, the hold is the saved context, the directory is the vector table, the cord is the call to the handler, taking the call off hold is the restore. Plain diagram motion (a register row, a stack column, a code card, a time axis, a level trace) needs no metaphor. Nothing is borrowed from the other parts' worlds (a beehive, an orchestra, plumbing, a pharmacy, a dig, a cockpit, a pipe organ, pinball, a watermill, a ferris wheel) or from the taken worlds listed in the brief.
  - Nothing repeats the signature devices of earlier videos: no conveyor, staircase, lidded boxes, claim tickets, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins; none of the devices of the standalone explainers of the same book's first chapters, *Not a Computer* and *Sketches Are Cheap*; and none of the main devices in the Appendix F ledgers of the *Chip to Grip* remakes. Pass and fail marks are the main idea of no slide.
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; no text under 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `glow` (S0-1, F01): the feed-chicken flag blooming as it is set, the variable that changes "from nowhere";
    - `shatter` (S3-1, F06): the return path of an exception-like interrupt breaking apart: these never come back;
    - `pixelate` (S4-2, F10): the global array's data breaking into coarse blocks as the stack grows into it: bad data somewhere else;
    - `snowFall` (S4-5, F13): 44,100 interrupts a second falling on one second of the processor like a flurry, each flake a cost;
    - `vignette` (S6-2, F20): the frame closing in on the one line of `swap` where an interrupt can land;
    - `pixelDissolve` (`pixel-dissolve`, S7-2, F24): the status register's pending bit dissolving the moment it is read: reading is the acknowledgement.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, a camera dolly, camera push-ins). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½.

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 18:25.9 of recorded speech (1,105.85 s over 30 frames, including the three 4 s pauses), about **18:45** with ~0.65 s per scene for tails and gaps. 11 sections, 30 slides. |
| **Assumed audience** | A programmer who reads C (pointers, function pointers at least by name, compound assignments like or-equals, `volatile` by name) and wants to write software for a microcontroller. No electronics beyond "a pin is high or low". |
| **Thesis** | An interrupt is five steps, the same on every processor: a request arrives; the processor saves where it was and the registers it was using onto the stack; it looks up the handler in the vector table, which is an array of function pointers indexed by the interrupt number; it calls the handler, which must be short, avoid function calls and never call anything non-reentrant; and it restores the context and carries on. Around those steps sit the costs and traps: latency adds up, interrupts must be acknowledged and every cause checked, a read-modify-write is a race, and critical sections must put back the interrupt state they found. |
| **One-line answer** | Save, look up, call, restore: interrupts aren't magic, they're five steps you can name. |

### Terminology (each named once on screen, when it first appears; all are already in the recorded voiceover)
- **Interrupt; asynchronous** (out of step with the rest of the program).
- **Interrupt request (IRQ); context** (where the processor was and what it was holding: the program counter and some registers); **vector table** (interrupt vector table); **interrupt service routine (ISR)**, or **interrupt handler**.
- **Task-like** and **exception-like** interrupts; **fault; brownout** (supply voltage too low); **startup code**.
- **Nonmaskable interrupt (NMI); priority; nested interrupts.**
- **Call stack, stack frame, stack pointer, push, pop, stack overflow; program counter.**
- **Interrupt latency** (request to the handler's first instruction, a fixed number of cycles); **system latency** (the worst case: interrupt latency plus the longest time interrupts are ever off).
- **Placeholder (default) handler; linker; linker script; `.isr_vector`; reset vector; interrupt number.**
- **Reentrant** (safe to call again while it is already running); **non-reentrant; `volatile`** (one line: the compiler reads it fresh every time).
- **Acknowledge; status register; cause register; read-modify-write; race condition; atomic** (one instruction); **indirect registers** (set, clear, functional); **shadow copy; read-to-clear.**
- **Critical section; disable / enable interrupts; priority inversion** (named once, not explained); **the `interrupt` keyword** (a compiler extension).

### Notation on screen
- **Words in Figtree; code, register names, bit patterns, hex and cycle counts in JetBrains Mono** (ligatures off).
- **Registers** are rows of 8 lilac cells numbered 7…0 from the left (bit 0 on the right); bit patterns are grouped in fours (`1000 0100`) and given with their hex (`= 0x84`).
- **Addresses** in the vector table as `0x00`, `0x04`, … `0x50`, `0x54`; the memory map's origin as `0x00000000`. Entry numbers in rose beside them.
- **Arithmetic** written out: `20 × 4 = 80 = 0x50`; `44,100 × 335 = 14,773,500`; `10 + 5 × 10 + 275 = 335`. Percentages to one decimal where the voice rounds (`49.2%`); time as `11.17 μs`.
- **Pseudo-code** (the critical-section cards, the main loop's *if the flag is set, clear it, run the feeder*) is set in Figtree on a grey card, never as C.
- **Product names** only as plain text where the voice says them: *STM32F103*, *ATtiny*, *MSP430*; the AT91SAM7S lines keep their identifiers but the chip is not named on screen. Chips are generic slate icons, no logos.
- **Never more than ~4 lines of prose** at once; lists build one item at a time.

### Spoken forms (as recorded)
Acronyms are spelled out ("I-R-Q", "I-S-R", "N-M-I", "S-P-I", "G-P-I-O"), hex is read digit by digit ("hex five-zero"), `printf` and `malloc` are "print-f" and "mal-lock", UART is "you-art", HAL is "hal", RAM is "ram". See Appendix B.

### Visual language
- **Ground and type,** as in the series: near-black ground #16181d, warm paper-white ink #ebe7e0, dim ink #8b919c, hairlines #343a46; Figtree for words, JetBrains Mono for code, registers and numbers.
- **Roles have colours, everywhere,** as in the series outline (§11):
  - **blue** #6aa9ff: software you write: the main loop, functions, the `val` copy, the code cards' application lines;
  - **teal** #5ec4b6: interfaces: function pointers and their arrows, the switchboard's cords (a cord is a pointer from a line to its handler), the vendor's HAL, the linker;
  - **slate** #9aa3b5: hardware bodies: the board, the processor glyph, RAM, the switchboard panel, the memory map; **copper** #e08a5b: pins and wires;
  - **lilac** #b39dff: registers and bits: register rows, the shared variable `t`, the flag `gFeedChicken`, saved register tiles, the `AIC_SVR[]` slots;
  - **gold** #ffbf5e: signals and time: the stack pointer, the program counter needle, cycle bars, latency brackets, the hold lamp, the level trace;
  - **rose** #ee8fd8: interrupts and events: line lamps, IRQ pulses, ISR cards, entry numbers, the critical-section bracket;
  - **green** #5fd99a / **red** #ff6b6b: results, always with a word, ✓ or ✗, never colour alone.
- **No colours are added for the switchboard:** its panel is slate, its lamps rose, its cords teal, its hold lamp gold, its keys slate with ink labels. The chicken and the fox are flat ink-and-slate icons.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board and its loop.** The slate microcontroller with copper pins; inside it the blue `while (1)` ring with a token lapping; a flat chicken icon at a red button wired to one pin; the lilac flag cell *feed-chicken flag* beside the ring. Born in S0-1; in S1-1 (as tile 3), S4-3, S5-2, S6-4 and S9-1.
2. **The switchboard.** A slate panel: a row of rose line lamps over a jack field, teal cords on a shelf, a hold key with its gold hold lamp, a master key, a directory card. Born in S2-1; in S3-2, S4-4 (one lamp, close up), S7-3, S8-1, S9-1 and S10-1.
3. **The stack column.** A slate RAM column, *high addresses* at the top and *low* at the bottom, with the gold stack-pointer arrow. Born in S4-1; in S4-2, S4-3 and S9-1.
4. **The code card.** A dark card with a coloured gutter per line: blue for application code, teal for an interface, lilac for register access, rose for an ISR. In S5-1, S5-3, S5-4, S6-2, S6-4, S7-3, S8-2 and S8-3.
5. **The countdown ring.** Rose on the ground, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source, as the old outline has them)
- **The chicken:** a chicken at a button wired to a pin; the handler sets the feed-chicken flag; the main loop finds it set and does the feeding (F01, F22, F29).
- **The fox and the feeder:** a button for when the chicken spots a fox, and a timer interrupt that feeds the chicken; if both fire at once, the fox wins (F07, F08).
- **Audio at 44,100 Hz** on a 30 MHz processor: 10 cycles to get in (1.47%), 335 cycles per interrupt with the handler, about half the processor (F13).
- **The vector table:** entries four bytes apart from address zero; timer 3 is entry 20 at `0x50`, UART0 entry 21 at `0x54` (F18); the STM32F103 startup listing (F17); the name-matching `TIM2_IRQHandler` and the AT91SAM7S's `AIC_SVR` write (F16).
- **`swap` with a global `t`** and the main caller `a = 5, b = 7` (*for example*) (F20).
- **The feed-the-chicken handler** for timer 2 (F22).
- **The register at `0x80`**: read-modify-write to `0x84`, the ISR's `0x81`; set `0x04` ⇒ `0x84`, clear `0x80` ⇒ `0x04`; read-to-clear `0x02` ⇒ `0x00` (F23, F24).
- **`HandyHelperFunction` and `CriticalFunction`** (F27, F28).

### Pause beats (4 s countdown ring each)
1. **S4.5, what it costs.** *A 30 MHz processor. 44,100 interrupts a second. 335 cycles each. What share of the processor goes to the interrupt? 5% · 25% · 50% · 75%* *(About half. 44,100 × 335 = 14,773,500 cycles, out of 30,000,000: 49.2%. And for 335 cycles at a time, about 11 μs, no other interrupt can start. Short handlers, few function calls.)*
2. **S5.5, the lookup.** *Interrupt 21 arrives. Which address does the processor read?* *(21 × 4 = 84 = `0x54`: the UART0 handler.)*
3. **S6.2, not safe to interrupt.** *Main swaps `a = 5` and `b = 7`; the interrupt lands after `t = *x; *x = *y;` (so `t = 5`, `a = 7`), and the handler swaps its own 1 and 2. What are `a` and `b` when main's swap finishes?* *(The handler's swap sets `t` to 1, and its own result is right. Back in main, `*y = t` writes 1 into `b`. So `a = 7`, `b = 1`, not 5.)*

---

## S0. Cold open (~1.1 min) *[pp. 141–143]*

**S0.1: Something changed a variable**
- A board runs your program: a loop, going round and round, checking for work. A chicken stands at a button wired to one of the pins; the code has no idea it exists.
- The chicken presses; a signal runs into the processor. The processor stops the loop where it is, marks its place, and jumps to a tiny piece of code that sets one variable, the feed-chicken flag.
- It jumps back; on its next turn the loop finds the flag set. The code never called anything: that's an interrupt.

*Voiceover (recorded, F01, 36.00 s; cues s1 12.64 · s2 17.44 · s3 26.96):*
> Here's a board running your program: a loop, going round and round, checking for work. A chicken stands at a button wired to one of the pins. Your code has no idea it exists. {s1} The chicken presses. A signal runs down the wire into the processor. {s2} The processor stops your loop where it is, marks its place, and jumps to a tiny piece of code that sets one variable: the feed-chicken flag. {s3} Then it jumps back. On its next turn, your loop finds the flag set. Your code never called anything. That's an interrupt.

*Animation, slide S0-1 · Something changed a variable*
- On "board" (0.40 s) the board (recurring 1) sets centre-left; on "loop," (2.40 s) the blue `while (1)` ring draws inside it and its token starts lapping, one lap per "round". On "chicken" (6.32 s) the flat chicken icon sets top-left at a red button; on "pins." (8.72 s) a copper wire draws from the button to one pin. On "idea" (10.88 s) the empty lilac cell *feed-chicken flag* sets beside the ring.
- s1 (12.64 s): on "presses." (13.28 s) the button dips under the chicken's foot; on "signal" (14.48 s) a rose pulse runs down the wire; on "processor." (16.32 s) it reaches the pin and the board's edge flashes rose once.
- **The device: the token frozen mid-lap.** s2 (17.44 s): on "stops" (18.24 s) the token halts where it is; on "marks" (20.08 s) a small gold notch is cut into the ring at that spot. On "jumps" (21.36 s) a rose arc hops from the notch to a tiny rose code card at the right, one line long, `gFeedChicken = TRUE;`; on "variable:" (24.08 s) the line runs; on "flag." (26.00 s) the flag cell fills and blooms with `glow` (26.00 s to 31.36 s).
- s3 (26.96 s): on "back." (27.84 s) the arc hops back to the notch and the token resumes from exactly there; on "finds" (30.48 s), as it passes the glowing cell, a thin line links the two and the glow fades out by "set." (31.36 s). On "never" (32.88 s) a dashed arrow from the loop to the code card draws and is struck through: *never called*. On "interrupt." (35.28 s) the word *interrupt* sets under the board.

**S0.2: Not a monster**
- Interrupts have a reputation: they swoop in from nowhere and change the flow of the code; they can safely call only some functions, usually not the debugging ones; they must be fast; their bugs are hard to find because they happen asynchronously.
- But they aren't monsters: know what happens when one fires, and an interrupt is a useful design tool.
- The video follows one all the way round: *Save, Look Up, Call, Restore*.

*Voiceover (recorded, F02, 31.84 s; cues s1 2.24 · s2 18.96 · s3 25.84):*
> Interrupts have a reputation. {s1} They swoop in from nowhere and change the flow of your code. They can safely call only some functions, usually not the ones you'd debug with. They must be fast. And their bugs are hard to find, because they happen asynchronously, out of step with the rest of your program. {s2} But they aren't monsters. Know what happens when one fires, and an interrupt becomes a useful design tool. {s3} So let's follow one, all the way round. Save, look up, call, restore.

*Animation, slide S0-2 · Not a monster*
- **The device: a monster's shadow, and what casts it.** On "reputation." (0.96 s) a large rose silhouette rises on the back wall of the frame, spiky and looming (*illustration*), cast by a small lamp low in the foreground.
- s1 (2.24 s): the silhouette has four spikes, and each takes a caption as it is named: on "swoop" (2.48 s) *out of nowhere: changes the flow*; on "safely" (6.32 s) *only some functions are safe to call*; on "fast." (11.92 s) *must be fast*; on "asynchronously," (15.20 s) *bugs that happen out of step*, and a tick mark on a thin program timeline under it jumps to a different place each time it is looked at.
- s2 (18.96 s): on "monsters." (19.64 s) the lamp rises to eye level and the shadow shrinks; on "fires," (22.00 s) what cast it comes into view: a small teal switchboard plug on its cord; on "tool." (24.96 s) a caption beside it, *a useful design tool*.
- s3 (25.84 s): on "follow" (26.24 s) the plug's cord runs out in a loop round the frame and back; the title writes along the cord word by word: on "Save," (28.56 s), "look" (29.40 s), "call," (30.36 s) and "restore." (30.96 s): *Save, Look Up, Call, Restore*. No series line.

---

## S1. What you need first (~0.6 min) *[refresher; p. 143]*

**S1.1: Three ideas**
- One: a register is an address. Peripherals are controlled through registers in memory, so `REG |= 0x01` sets bit 0 and the hardware responds.
- Two: a function pointer is a variable holding a function's address; `handler` holds the address of `FeedTheChicken`, and calling through it calls whatever it points at.
- Three: the main loop. Most embedded programs are one loop that never ends, checking for work and doing it. An interrupt is built from all three.

*Voiceover (recorded, F03, 36.80 s; cues s1 1.84 · s2 15.52 · s3 23.52 · s4 26.88 · s5 34.32):*
> Three ideas first. {s1} One: a register is an address. Peripherals are controlled through registers in memory, so REG or-equals hex zero-one sets bit zero, and the hardware responds. {s2} Two: a function pointer is a variable holding a function's address. Here, handler holds the address of feed the chicken. {s3} Call through it, and you call whatever it points at. {s4} Three: the main loop. Most embedded programs are one loop that never ends, checking for work and doing it. {s5} An interrupt is built from all three.

*Animation, slide S1-1 · Three ideas*
- On "ideas" (0.24 s) three empty tile frames set across the frame.
- s1 (1.84 s): on "register" (2.72 s) tile 1 fills: a lilac row of 8 cells numbered 7…0 from the left, with an address tag `REG` at its left end; on "Peripherals" (4.88 s) a slate LED on a copper pin hangs under it. On "REG" (8.56 s) the line `*REG |= 0x01;` (*for example*) types under the row; on "sets" (12.00 s) bit 0 fills; on "responds." (14.28 s) the LED lights.
- s2 (15.52 s): on "pointer" (16.96 s) tile 2: a blue box `handler`; on "address." (19.20 s) a small address token drops into it. On "chicken." (22.72 s) the line `void (*handler)(void) = FeedTheChicken;` (*for example*) sets, and a teal arrow draws from `handler` to a blue function card `FeedTheChicken()`. s3 (23.52 s): on "Call" (23.52 s) `handler();` types; on "whatever" (24.96 s) a token runs along the arrow and the function card lights.
- s4 (26.88 s): on "main" (27.92 s) tile 3: the board's `while (1)` ring (recurring 1, small); on "never" (31.28 s) its token laps; on "checking" (32.24 s) a small *work?* tick blinks at the top of the ring once per lap.
- **The device: three tiles fused into one outline.** s5 (34.32 s): on "built" (35.40 s) the three tiles slide together, register left, pointer middle, loop right, and their borders merge into one rounded rose outline; on "three." (36.16 s) its label sets: *an interrupt*.

---

## S2. Five steps (~1.3 min) *[p. 143]*

**S2.1: Five steps**
- When an interrupt fires, five things happen: (1) an interrupt request, an IRQ, happens inside the processor; (2) the processor saves its context, where it was and the registers it was using; (3) it looks up which function to call in the vector table.
- (4) It calls that function, the interrupt service routine (ISR); (5) it restores the context and goes back, as if nothing had happened.
- Save, look up, call, restore: the video takes them one at a time.

*Voiceover (recorded, F04, 35.76 s; cues s1 3.28 · s2 9.12 · s3 14.96 · s4 19.28 · s5 24.80 · s6 29.76):*
> When an interrupt fires, five things happen. {s1} One: an interrupt request, an I-R-Q, happens inside the processor. {s2} Two: the processor saves its context: where it was, and the registers it was using. {s3} Three: it looks up which function to call, in the vector table. {s4} Four: it calls that function, the interrupt service routine, or I-S-R. {s5} Five: it restores the context and goes back, as if nothing had happened. {s6} Save, look up, call, restore. The rest of this video takes them one at a time.

*Animation, slide S2-1 · Five steps*
- On "five" (1.60 s) the switchboard (recurring 2) sets across the upper two-thirds, with one call already in progress (a teal cord patched across, *main code*); under it an empty rail of five numbered slots.
- **The device: one call put through in five moves.** s1 (3.28 s): on "request," (4.92 s) a line lamp lights rose; on "I-R-Q," (5.76 s) slot 1 fills, *IRQ*; on "processor." (7.92 s) a small chip glyph labels the panel *inside the processor*.
- s2 (9.12 s): on "saves" (10.56 s) the hold key goes down and the gold hold lamp lights beside the call in progress; slot 2, *save the context*; on "registers" (13.20 s) a little tray of lilac tiles slides under the hold lamp.
- s3 (14.96 s): on "looks" (16.00 s) the directory card rises from the shelf, rows of *line → jack*; on "vector" (18.00 s) the lit line's row highlights; slot 3, *look up the handler*. s4 (19.28 s): on "calls" (20.24 s) a fresh teal cord plugs from the lit line into the jack the row names, which is wired to a rose handler card; on "I-S-R." (23.52 s) slot 4, *call the ISR*.
- s5 (24.80 s): on "restores" (25.76 s) the handler cord unplugs, the hold key lifts, the hold lamp goes out and the tray slides back; on "back," (27.44 s) slot 5, *restore the context*; on "nothing" (28.32 s) the panel is exactly as it was at 1.60 s. s6 (29.76 s): the title's four words set under slots 2–5 on "Save," (29.76 s), "look" (30.56 s), "call," (31.56 s) and "restore." (32.36 s).

**S2.2: Each step, in a line**
- The request can come from outside the chip (the button), from the software, or from a fault. The context is a bookmark: where the processor was and what it was holding.
- The vector table has one entry per interrupt, saying where its handler lives. The handler is a function you write: an interrupt service routine, ISR, or interrupt handler. Restoring is the save, run backwards.
- Details vary by processor: ATtiny parts are simpler, MSP430s more involved; the example, an STM32F103, sits in the middle.

*Voiceover (recorded, F05, 41.12 s; cues s1 2.80 · s2 9.12 · s3 14.40 · s4 19.20 · s5 26.08 · s6 29.28):*
> Each step has a little more to it. {s1} The request can come from outside the chip, like our button; from the software; or from a fault. {s2} The context is a bookmark: where the processor was, and what it was holding. {s3} The vector table has one entry per interrupt, saying where its handler lives. {s4} The handler is a function you write: an interrupt service routine, I-S-R, or interrupt handler. {s5} Restoring is the save, run backwards. {s6} Details vary by processor. A-T-tiny parts are simpler, M-S-P four-thirties more involved. Our example, an S-T-M thirty-two F one-oh-three, sits in the middle.

*Animation, slide S2-2 · Each step, in a line*
- On "step" (0.40 s) the five-slot rail of S2-1 (callback) stretches to the full width of the frame. **The device: a camera dolly along the rail**, stopping at each slot in turn while a one-line card unfolds beneath it.
- s1 (2.80 s), slot 1: three small inputs draw into one rose lamp, on "outside" (4.24 s) a copper wire from the chicken's button (*outside the chip*), on "software;" (6.64 s) a blue code line, on "fault." (8.24 s) a red chip with ✗. s2 (9.12 s), slot 2: on "bookmark:" (10.24 s) a gold bookmark tab; on "holding." (13.56 s) it reads *where it was · what it was holding*.
- s3 (14.40 s), slot 3: on "entry" (15.84 s) a short strip of rows, one per interrupt; on "lives." (18.36 s) one row's teal arrow points to a handler card. s4 (19.20 s), slot 4: on "write:" (20.88 s) a blue function card with a rose edge; its names stack on it, on "I-S-R," (23.36 s) *ISR*, on "handler." (25.32 s) *interrupt handler*.
- s5 (26.08 s), slot 5: on "backwards." (28.16 s) slot 2's arrow is copied over and redraws in reverse.
- s6 (29.28 s): the camera pulls back to the whole rail; a three-stop scale sets under it, with plain chip glyphs: on "A-T-tiny" (31.44 s) *simpler: ATtiny* at the left; on "M-S-P" (33.68 s) *more involved: MSP430* at the right; on "S-T-M" (37.60 s) *our example: STM32F103* in the middle, and on "middle." (40.56 s) a needle settles on it.

---

## S3. An IRQ happens (~1.8 min) *[pp. 143–144]*

**S3.1: Two kinds of interrupt**
- Most interrupts behave like small, urgent tasks: a timer ticks, an input changes, a byte arrives; the handler runs and the main code carries on as though nothing happened.
- Others behave like exceptions: a memory error, a divide by zero, an invalid instruction, a brownout (supply voltage too low). These never return: the system loops forever, or resets.
- Usually you switched interrupts on; if not, the vendor's startup code did. It runs before `main`, sets up the clocks and installs default handlers, usually for the faults.

*Voiceover (recorded, F06, 44.08 s; cues s1 4.72 · s2 16.08 · s3 31.92):*
> Step one: an interrupt request. There are two kinds. {s1} Most behave like small, urgent tasks: a timer ticks, an input changes, a byte arrives. The handler runs, and the main code carries on as though nothing happened. {s2} Others behave like exceptions: a memory error, a divide by zero, an invalid instruction, or a brownout, when the supply voltage is too low. These never return. The system loops forever, or resets. {s3} Who switched interrupts on? Usually you. If not, the vendor's startup code did. It runs before main, sets up the clocks, and installs default handlers, usually for the faults.

*Animation, slide S3-1 · Two kinds of interrupt*
- On "two" (3.52 s) the board's loop (small) sits at the left, with two empty paths leading out of it, one above and one below.
- s1 (4.72 s): rose tags set along the upper path as named: "timer" (7.84 s) *timer*, "input" (8.96 s) *input*, "byte" (10.24 s) *communication*. On "runs," (12.16 s) a rose token goes out along it to a small ISR card; on "nothing" (14.64 s) it comes back along the same path into the loop at the spot it left, and the loop runs on: *task-like: comes back*.
- **The device: a round trip, and a return path that shatters.** s2 (16.08 s): on "exceptions:" (17.04 s) the lower path draws to a red fault card; red tags as named: "memory" (18.60 s), "divide" (19.64 s), "invalid" (21.12 s), "brownout," (23.04 s), with a small voltage gauge whose needle dips under a line on "low." (25.20 s). A token goes out to the card. On "never" (26.72 s) the return half of the lower path `shatter`s (26.72 s to about 28.6 s) and its shards fall away; on "loops" (28.64 s) the fault card spins a red loop, *loops forever*; on "resets." (30.40 s) a reset arrow replaces it, *or resets*.
- s3 (31.92 s): on "Usually" (34.32 s) a blue tag *you* by the upper path. On "vendor's" (36.40 s) a slate block *startup code* slides under the loop; on "before" (38.96 s) its tag, *runs before `main`*; on "clocks," (40.56 s) a gold clock tick starts on it; on "default" (41.84 s) small grey handler cards drop to the end of the lower path, and settle on "faults." (43.60 s): *default handlers*.

**S3.2: Can't be switched off; who goes first**
- A nonmaskable interrupt, an NMI, can't be switched off: it gets through even in the most critical code. Processor faults are one kind; often one pin can be tied to it, usually for an on button.
- Interrupts have priorities. The chicken has a button for when it spots a fox, and a timer interrupt feeds it. If both fire at once, the fox wins: predators beat lunch.
- Some processors fix the order by peripheral (timer 1, then 2, then 3); others let you set each priority yourself.

*Voiceover (recorded, F07, 38.16 s; cues s1 2.72 · s2 15.44 · s3 26.32 · s4 29.76):*
> Some interrupts can't be switched off. {s1} A nonmaskable interrupt, an N-M-I, gets through even in your most critical code. Processor faults are one kind, and often one pin can be tied to it, usually for an on button. {s2} Interrupts also have priorities. The chicken now has a button for when it spots a fox. And a timer interrupt feeds the chicken. Suppose both fire at once. {s3} The fox wins. Predators beat lunch. {s4} Some processors fix the order by peripheral: timer one, then two, then three. Others let you set each priority yourself.

*Animation, slide S3-2 · Can't be switched off; who goes first*
- On "switched" (1.60 s) the switchboard (recurring 2) shows three line lamps and, under them, the row of keys that can mute each line.
- **The device: a line hard-wired past the keys, then the lamp answered first.** s1 (2.72 s): on "nonmaskable" (3.04 s) a fourth line draws in from the edge straight into the processor glyph, with no jack and no key on it; on "N-M-I," (4.88 s) its label, *NMI: nonmaskable*. On "critical" (7.68 s) every key goes down and the other three lamps go dark, while a rose pulse still runs down the NMI line. On "faults" (9.68 s) a tag *processor faults*; on "pin" (11.76 s) a copper pin labelled *on button* feeds the line.
- s2 (15.44 s): the NMI line dims and the keys lift. On "priorities." (16.80 s) two lamps take labels: on "fox." (20.64 s) a flat fox icon at the frame's edge and the chicken's second button, *fox button*; on "timer" (21.72 s) *feed timer*. On "both" (24.64 s) both lamps light at the same instant.
- s3 (26.32 s): on "wins." (27.04 s) a teal cord goes to the fox line first; the feed lamp keeps blinking, dimmed, *waits*. On "Predators" (27.68 s) a caption, *predators beat lunch*.
- s4 (29.76 s): three lamps labelled *timer 1*, *timer 2*, *timer 3*. On "fix" (30.72 s) ranks engraved under them light in order on "one," (33.04 s), "two," (34.00 s) and "three." (34.80 s): *fixed by peripheral*. On "Others" (35.72 s) each engraving becomes a small rotary dial; on "yourself." (37.48 s) the timer 3 dial turns to 1 and the lamps re-sort: *set per interrupt*.

**S3.3: Nested interrupts**
- The feed handler has started. On some processors a higher-priority interrupt can interrupt a running handler: the fox handler runs to the end, and only then does feeding finish. Those are nested interrupts.
- Powerful, but usually more complexity than you need.
- So unless nesting solves a clear problem, the custom is to keep other interrupts off while a handler runs.

*Voiceover (recorded, F08, 28.64 s; cues s1 3.60 · s2 5.68 · s3 14.16 · s4 18.80 · s5 22.40):*
> What if the fox fires while the feed handler is running? {s1} The feed handler has started. {s2} On some processors, a higher-priority interrupt can interrupt a running handler. The fox handler drops on top and runs to the end, {s3} and only then does feeding finish. Those are nested interrupts. {s4} Powerful, but usually more complexity than you need. {s5} So unless nesting solves a clear problem, the custom is to keep other interrupts off while a handler runs.

*Animation, slide S3-3 · Nested interrupts*
- On "fox" (0.48 s) a gold time axis runs across the lower half under a blue band, *main loop*; on "feed" (1.76 s) a rose-edged bar labelled *feed handler* waits above it. s1 (3.60 s): on "started." (4.84 s) the feed bar starts drawing along the axis, cutting into the blue band.
- **The device: a bar dropped on top splits the one beneath.** s2 (5.68 s): on "higher-priority" (7.20 s) a taller rose bar, *fox handler*, appears above; on "drops" (11.84 s) it drops onto the axis at the current moment, and the feed bar splits in two, its unfinished half shoved to the right; on "end," (13.60 s) the fox bar completes.
- s3 (14.16 s): on "feeding" (15.20 s) the feed bar's second half draws, closing on "finish." (15.60 s); on "nested" (17.28 s) a caption, *nested interrupts*. s4 (18.80 s): on "complexity" (20.56 s) ghosts of a third and a fourth bar stack on top, splitting everything beneath again (*sketch*).
- s5 (22.40 s): on "unless" (22.72 s) the ghosts fade. On "custom" (25.12 s) the scene replays: the fox bar now waits beside the feed bar and slides in after it; on "off" (26.88 s) a rose bracket over the feed bar, *other interrupts off*; on "runs." (27.92 s) a caption: *customary: other interrupts off while a handler runs*.

---

## S4. Save the context (~3.1 min) *[pp. 145–148]*

**S4.1: The stack**
- Every program has a call stack: a set area of RAM, drawn with high addresses at the top. The stack pointer marks the next free slot.
- Call `main` and a stack frame drops in (locals, parameters, the return address); the pointer moves down. `main` calls `FeedLoop`: a second frame. `FeedLoop` returns: its frame comes off and the pointer moves back up.
- Last in, first out: calls push, returns pop, and the stack grows down.

*Voiceover (recorded, F09, 34.16 s; cues s1 4.16 · s2 20.80 · s3 23.76 · s4 28.32):*
> Step two: save the context, onto the stack. {s1} Every program has a call stack, a set area of ram, drawn with high addresses at the top. The stack pointer marks the next free slot. Call main, and a stack frame drops in: locals, parameters, and the return address. The pointer moves down. {s2} Main calls FeedLoop: a second frame. {s3} FeedLoop returns: its frame comes off, and the pointer moves back up. {s4} Last in, first out. Calls push, returns pop, and the stack grows down.

*Animation, slide S4-1 · The stack*
- On "stack." (3.12 s) the stack column (recurring 3) sets centre-left. s1 (4.16 s): on "call" (5.36 s) its label, *call stack*; on "high" (8.48 s) *high addresses* brightens at the top and *low* at the bottom; on "pointer" (10.72 s) the gold stack-pointer arrow sets at the top; on "free" (12.04 s) the slot it points at outlines: *next free slot*.
- **The device: frames dropping in under a cursor.** On "main," (13.52 s) a blue frame `main()` drops into the outlined slot; its rows label in turn on "locals," (15.92 s), "parameters," (16.88 s) and "return" (17.60 s); on "down." (19.84 s) the pointer slides down under it and the next slot outlines.
- s2 (20.80 s): on "FeedLoop:" (21.60 s) a second frame, `FeedLoop()`, drops below, and on "frame." (22.96 s) the pointer moves down under it. s3 (23.76 s): on "returns:" (24.56 s) the `FeedLoop()` frame lifts out and fades; on "up." (27.60 s) the pointer moves back up.
- s4 (28.32 s): on "Last" (28.32 s) a caption, *last in, first out*; on "push," (30.64 s) a frame dips in, and on "pop," (31.92 s) out; on "grows" (33.16 s) a gold arrow runs down the column's side, *grows down*.

**S4.2: Stack overflow**
- Below the stack sits other memory, like a global array. Keep calling and frames keep stacking down; too far, and the stack overwrites the array. That's a stack overflow, and it shows up as bad data somewhere else.
- It can go the other way: write past the end of the array and you can corrupt a return address. The function returns to a bogus address, and the program crashes.

*Voiceover (recorded, F10, 25.20 s; cues s1 4.24 · s2 7.52 · s3 15.20):*
> Below the stack sits other memory, like this global array. {s1} Keep calling, and frames keep stacking down. {s2} Too far, and the stack overwrites the array. That's a stack overflow, and it shows up as bad data somewhere else. {s3} It can go the other way, too. Write past the end of the array, and you can corrupt a return address. The function returns to a bogus address, and the program crashes.

*Animation, slide S4-2 · Stack overflow*
- On "global" (2.80 s) lower in the stack column, a lilac block *global array*; on "array." (3.44 s) it shows its contents as an 8 × 8 bitmap of the chicken icon (*for example: the array's data*), and the same picture appears on a small display at the right, drawn from that array.
- s1 (4.24 s): on "stacking" (6.08 s) frames keep dropping and the pointer walks down toward the array.
- **The device: the array's picture breaking into blocks.** s2 (7.52 s): on "overwrites" (8.96 s) a frame crosses into the array, and `pixelate` grows over the overlapped rows (8.96 s to 14.40 s); on "overflow," (11.36 s) a caption, *stack overflow*; on "bad" (13.24 s) the display at the right breaks into the same coarse blocks: *bad data somewhere else*.
- s3 (15.20 s): the column resets, frames above, array below. On "other" (15.76 s) a small arrow flips to point upward; on "Write" (17.20 s) the array's lilac fill creeps up past its end; on "corrupt" (19.36 s) it reaches the return-address row of the frame above, which turns red. On "bogus" (22.56 s) the return arrow follows that address off the side of the column into empty ground; on "crashes." (24.32 s) the board's loop stops, red ✗ *crash*.

**S4.3: The bookmark**
- The processor's program counter holds the address of the next instruction.
- An interrupt request arrives. Before anything else, the processor pushes its own frame onto the stack: the program counter and a handful of its registers, its small working storage. That's its bookmark.
- Now the handler can use those registers without wrecking what the main code was doing. Where it was and what it was holding: that's the context.

*Voiceover (recorded, F11, 28.00 s; cues s1 6.00 · s2 8.08 · s3 19.28):*
> Back to the running loop. The processor's program counter holds the address of the next instruction. {s1} An interrupt request arrives. {s2} Before anything else, the processor pushes its own frame onto the stack: the program counter, and a handful of its registers, its small working storage. That's its bookmark. {s3} Now the handler can use those registers without wrecking what the main code was doing. Where it was, and what it was holding: that's the context.

*Animation, slide S4-3 · The bookmark*
- On "loop." (0.88 s) the board (recurring 1) at the left, a short listing of grey pseudo-instructions beside it (*sketch*), the stack column (recurring 3) at the right; inside the board, a small tray of four lilac register tiles, *working storage*. On "program" (2.48 s) a gold needle, *program counter*, points at one listing line; on "next" (4.56 s) it steps to the next line.
- s1 (6.00 s): on "arrives." (7.16 s) a rose pulse reaches the board and the needle stops.
- **The device: the main code put on hold.** s2 (8.08 s): on "pushes" (10.08 s) an empty rose-edged frame lifts off the board toward the stack; on "program" (12.80 s) the needle's position is copied into it as a gold `PC` cell; on "handful" (14.16 s) the four register tiles slide out of the tray into the frame, and settle on "registers," (15.12 s). The frame drops onto the stack and on "bookmark." (18.16 s) a gold hold lamp on its corner lights: *on hold*.
- s3 (19.28 s): on "handler" (19.68 s) a rose handler card opens beside the board and fills the empty tray with its own tiles; on "wrecking" (21.80 s) the frame on the stack stays untouched. On "Where" (24.08 s) a tag on the `PC` cell, *where it was*; on "holding:" (25.92 s) a tag on the tiles, *what it was holding*; on "context." (27.12 s) the frame's label, *context*.

**S4.4: Two latencies**
- From the request to the handler's first instruction is the interrupt latency: a fixed cost, given in the user manual as a number of cycles. That's the best case.
- If another handler is running with interrupts off, the new one waits. System latency is the worst case: interrupt latency plus the longest time interrupts are ever off. So keep interrupts short.
- To keep latency low the processor saves as little as it can; the compiler saves the rest the handler needs, and that adds to it.

*Voiceover (recorded, F12, 34.72 s; cues s1 2.00 · s2 10.96 · s3 24.00 · s4 26.24):*
> Saving takes time. {s1} From the request to your handler's first instruction is the interrupt latency: a fixed cost, given in the user manual as a number of cycles. {s2} That's the best case. If another handler is running with interrupts off, the new one waits. System latency is the worst case: interrupt latency, plus the longest time interrupts are ever off. {s3} So keep interrupts short. {s4} To keep latency low, the processor saves as little as it can. The compiler saves the rest your handler needs, and that adds to it.

*Animation, slide S4-4 · Two latencies*
- On "time." (0.96 s) one line of the switchboard (recurring 2), close up: its lamp, its jack, and a gold cycle counter beside it.
- **The device: a call lamp counting its blinks until it's answered.** s1 (2.00 s): on "request" (2.52 s) the lamp lights and blinks, each blink one tick on the counter; on "first" (3.68 s) a cord plugs in and the blinking stops; on "latency:" (5.76 s) a gold bracket closes round the blinks, *interrupt latency*; on "fixed" (7.04 s) a tag, *fixed: a number of cycles, in the user manual*, set on "cycles." (9.84 s).
- s2 (10.96 s): on "best" (11.44 s) the bracket is tagged *best case*. On "another" (12.80 s) the scene replays with a grey bar across the jack, *another handler, interrupts off*; the lamp blinks on and on, and on "waits." (15.92 s) the counter runs well past the first count. On "System" (17.04 s) a longer bracket, *system latency: the worst case*; on "longest" (21.36 s) its grey share is tagged *the longest time interrupts are off*.
- s3 (24.00 s): on "short." (25.20 s) the grey bar shrinks and the long bracket with it: *keep interrupts short*.
- s4 (26.24 s): on "little" (29.20 s) S4-3's hold frame (callback) appears small, with only its few cells; on "compiler" (30.72 s) more cells are added to it with a blue tag, *the compiler saves the rest*; on "adds" (33.84 s) three more blinks join the latency bracket.

**S4.5: What it costs**
- A 30 MHz processor runs thirty million cycles a second. Handling audio at 44,100 interrupts a second, at 10 cycles just to get in, costs 1.47% before the handler does anything.
- With five short function calls at 10 cycles each and 275 cycles of work, it's 335 cycles per interrupt. Pause beat: what share of the processor goes to the interrupt (5% · 25% · 50% · 75%)?
- About half: 44,100 × 335 = 14,773,500 cycles out of 30,000,000, 49.2%; and for 335 cycles at a time (about 11 μs) no other interrupt can start.

*Voiceover (recorded, F13, 62.98 s; cues s1 5.92 · s2 17.52 · s3 27.44 · s4 41.14 · s5 41.14; gap 37.15–41.14 s):*
> Put numbers on it. A 30 megahertz processor runs thirty million cycles a second. {s1} It's handling audio: 44,100 interrupts a second, at 10 cycles just to get in. That's 1.47 percent, before your handler does anything. {s2} Now the handler: five short function calls at 10 cycles each, and 275 cycles of work. 335 cycles per interrupt. {s3} 44,100 of those a second. What share of the processor goes to the interrupt? Five, twenty-five, fifty, or seventy-five percent? {s4} `<gap 4>` {s5} About half. 44,100 times 335 is nearly 14.8 million cycles, out of thirty million: 49 percent. And for 335 cycles at a time, about eleven microseconds, no other interrupt can start. Short handlers, few function calls.

*Animation, slide S4-5 · What it costs*
- On "numbers" (0.32 s) a long gold cycle bar sets across the lower half; on "30" (1.68 s) its tag, *30 MHz*; on "thirty" (3.60 s) its length is labelled *30,000,000 cycles = one second*.
- **The device: interrupts snowing onto one second.** s1 (5.92 s): on "44,100" (7.60 s) `snowFall` runs over the bar (7.60 s to 12.08 s), small rose flakes falling onto it (*illustration, not to scale*); on "10" (10.92 s) a tag, *10 cycles each, just to get in*; on "in." (12.08 s) the snow stops and the flakes settle as one thin rose sliver at the bar's start. On "1.47" (13.20 s) `44,100 × 10 = 441,000` and the sliver's tag, *1.47%*.
- s2 (17.52 s): one flake is lifted out above the bar and grows into a block: on "five" (18.88 s) rose *10 to get in*, then on "10" (20.48 s) blue *5 calls × 10*, on "275" (21.96 s) blue *275 work*; on "335" (24.64 s) a bracket over all three, `10 + 5 × 10 + 275 = 335 cycles`.
- s3 (27.44 s): on "44,100" (27.44 s) a tag, *× 44,100 a second*; on "share" (30.80 s) the question card sets in the upper left: *30 MHz processor. 44,100 interrupts a second. 335 cycles each. What share of the processor goes to the interrupt?* Choices set as named: "Five," (33.60 s) *5%*, "twenty-five," (34.20 s) *25%*, "fifty," (35.00 s) *50%*, "seventy-five" (35.96 s) *75%*. s4: the countdown ring (recurring 5) runs from 37.15 s to 41.14 s in the top-right corner; nothing else moves.
- s5 (41.14 s): on "About" (41.14 s) the *50%* choice turns green ✓; on "times" (43.06 s) `44,100 × 335` writes under the bar; on "14.8" (47.18 s) `= 14,773,500 cycles`; on "thirty" (49.94 s) `÷ 30,000,000`; on "49" (51.34 s) the bar fills rose to 49%, `= 49.2%`. On "335" (53.22 s) a gold gate stands across one 335-cycle block, *for 335 cycles (11.17 μs) no other interrupt can start*; on "Short" (60.38 s) a caption: *short handlers, few function calls*.

---

## S5. The vector table (~2.8 min) *[pp. 149–150]*

**S5.1: An array of function pointers**
- Step three: look up the handler. A list of function pointers, one per interrupt, each pointing at its own handler, is the interrupt vector table.
- It sits at a fixed place in memory, and the processor looks in it to find what to call.
- It's often written in assembly, but secretly it's an array of function pointers.

*Voiceover (recorded, F14, 24.80 s; cues s1 5.04 · s2 10.08):*
> Step three: look up the handler. Remember the function pointer. {s1} Make a list of them, one per interrupt, each pointing at its own handler. {s2} That's the interrupt vector table. It sits at a fixed place in memory, and the processor looks in it to find what to call. It's often written in assembly, but secretly it's an array of function pointers. You already know this data structure.

*Animation, slide S5-1 · An array of function pointers*
- On "look" (1.36 s) the function-pointer tile of S1-1 (callback) sets centre-left: `handler` with its teal arrow to a handler card; on "pointer." (4.08 s) it brightens.
- **The device: one pointer cloned into a column.** s1 (5.04 s): on "list" (5.36 s) the tile clones downward into a column of rose rows; on "one" (6.32 s) the rows take numbers; on "pointing" (7.92 s) each row's teal arrow fans out to its own small blue handler card, the last on "handler." (9.04 s).
- s2 (10.08 s): on "vector" (11.12 s) the column's heading, *interrupt vector table*; on "fixed" (13.12 s) the column slots into a slate memory strip at one marked place; on "find" (16.20 s) a rose token arrives and reads one row.
- On "assembly," (18.80 s) the code card (recurring 4) shows the rows as the source's assembly table, `__vectors_table` / `DCD sfe(CSTACK)` / `DCD Reset_Handler` / `DCD NMI_Handler` / `…`; on "secretly" (19.80 s) the lines morph character by character into `{ Reset_Handler, NMI_Handler, … }` with the teal arrows restored, tagged *an array of function pointers*; on "know" (23.36 s) a small tag, *you already know this*.

**S5.2: Placeholders**
- The startup code fills the table with placeholder handlers: every entry you haven't claimed points at the same default.
- While debugging, make that default an infinite loop: an unhandled interrupt stops the system dead, and you'll notice.
- In a shipped product a frozen device is worse; unhandled interrupts might simply return instead. Still a bug, but the customer sees a slight slowdown, not a reboot.

*Voiceover (recorded, F15, 27.68 s; cues s1 1.76 · s2 8.48 · s3 16.32):*
> Who fills the table in? {s1} The startup code, with placeholder handlers. Every entry you haven't claimed points at the same default. {s2} While debugging, make that default an infinite loop. An unhandled interrupt stops the system dead, and you'll notice. {s3} In a shipped product, a frozen device is worse. You might let unhandled interrupts simply return instead. It's still a bug, but the customer sees a slight slowdown, not a reboot.

*Animation, slide S5-2 · Placeholders*
- On "fills" (0.24 s) the vector-table column of S5-1, its arrows empty.
- **The device: every unclaimed row wired to one default.** s1 (1.76 s): on "startup" (1.92 s) a slate tag, *startup code*; on "placeholder" (3.20 s) a grey card `Default_Handler` sets at the right; on "Every" (4.88 s) the unclaimed rows' arrows swing to it one after another, all converging on "default." (7.52 s); two rows keep their own handlers, *claimed*.
- s2 (8.48 s): on "debugging," (8.72 s) the card's body reads `while (1);`; on "infinite" (10.80 s) a token circles inside it. On "stops" (13.44 s) an unclaimed interrupt arrives, its arrow leads into the card, and the board's loop (recurring 1, small, below) freezes mid-lap; on "notice." (15.60 s) red ✗ *you'll notice*.
- s3 (16.32 s): on "shipped" (16.56 s) a flat device icon replaces the board; on "frozen" (17.72 s) its screen stops dead, tagged *worse: frozen*. On "return" (21.84 s) the card's body changes to `return;`; the same interrupt arrives, and on "slowdown," (25.84 s) the loop's token hitches once and runs on; on "reboot." (26.96 s) a tag, *still a bug, but no reboot*.

**S5.3: Two ways in**
- On the STM32 with the vendor's HAL, you name your function to match the table's entry, `TIM2_IRQHandler`, and the linker puts its address in that slot.
- On other processors you write the address in yourself: one line puts the timer handler's address into the interrupt controller's Source Vector Register array, in the slot for timer channel 1.
- Do it when you initialize the interrupt, before you enable it.

*Voiceover (recorded, F16, 32.64 s; cues s1 2.64 · s2 11.68 · s3 16.96 · s4 29.12):*
> How does your handler get into the table? {s1} On the S-T-M thirty-two, with the vendor's hal, you name your function to match the table's entry: tim two I-R-Q Handler. {s2} The linker puts its address in that slot. Same name, and the tools wire it up. {s3} On other processors, you write the address in yourself. Here, one line puts the timer handler's address into the interrupt controller's Source Vector Register array, in the slot for timer channel one. {s4} Do it when you initialize the interrupt, before you enable it.

*Animation, slide S5-3 · Two ways in*
- On "table?" (1.68 s) the table column at the right, now with named rows (`Reset_Handler`, `NMI_Handler`, …, `TIM2_IRQHandler`, `TIM3_IRQHandler`, …).
- **The device: a name slid down the table until it lines up.** s1 (2.64 s): on "hal," (5.24 s) a teal tag, *vendor's HAL*; on "name" (6.00 s) the code card (recurring 4) at the left, `void TIM2_IRQHandler(void) { … }`; on "match" (7.04 s) the name lifts off as a strip and slides down the table's names, stopping on "Handler." (10.64 s) where every letter lines up with the `TIM2_IRQHandler` row. s2 (11.68 s): on "linker" (11.88 s) a teal linker glyph; on "address" (12.76 s) it writes the function's address into that slot; on "Same" (14.24 s) a caption, *same name: the tools wire it up*.
- s3 (16.96 s): on "other" (17.20 s) the card changes to the second listing, the register write in a lilac gutter:
  ```c
  interrupt void Timer1ISR(){
  …
  }
  void FoodTimerInit(){
  …
  AT91C_BASE_AIC->AIC_SVR[AT91C_ID_TC1] = // Set TC1 IRQ handler
                                          // address in the IVT
      (unsigned long)Timer1ISR;           // Source Vector Register,
                                          // slot AT91C_ID_TC1
  …
  }
  ```
  On "one" (21.16 s) the write lights; on "Source" (24.96 s) a lilac array `AIC_SVR[]` opens beside it; on "slot" (26.96 s) the value `(unsigned long)Timer1ISR` flies into the slot `AT91C_ID_TC1`, tagged on "one." (28.24 s) *timer channel 1*.
- s4 (29.12 s): on "initialize" (29.68 s) a step tag on the write, *1 · write the address*; on "enable" (31.96 s) an enable switch, greyed until now, unlocks: *2 · then enable*.

**S5.4: The table in startup code**
- In the STM32's startup code, an attribute puts the array in a special section, `.isr_vector`, which the linker script places where the manual says the table must be: address zero.
- The array holds constant function pointers. The first entry is the odd one out, the initial stack pointer: an address, not a function, so real code casts it. Next comes the reset vector, the code that runs at power-on and after every reset; then the other faults, and further down the peripherals.
- Even reset is an interrupt: the processor powers up, reads entry 1, and jumps there.

*Voiceover (recorded, F17, 39.28 s; cues s1 3.68 · s2 13.68 · s3 16.48 · s4 24.40 · s5 29.76 · s6 33.36):*
> Here's the table in the S-T-M thirty-two's startup code. {s1} The attribute puts this array in a special section, I-S-R vector, which the linker script places where the manual says the table must be: address zero. {s2} The array holds constant function pointers. {s3} The first entry is the odd one out: the initial stack pointer. An address, not a function, so real code casts it. {s4} Next, the reset vector: the code that runs at power-on and after every reset. {s5} Then the other faults, and further down, the peripherals. {s6} So even reset is an interrupt. The processor powers up, reads entry one, and jumps there.

*Animation, slide S5-4 · The table in startup code*
- On "startup" (2.40 s) the code card (recurring 4) builds the listing line by line (comment numbers dropped, cast added; Appendix A.6):
  ```c
  __attribute__ ((section(".isr_vector")))
  void (* const g_pfnVectors[])(void) = {
    // Core Level - CM3
    (void (*)(void))&_estack, // The initial stack pointer
    Reset_Handler,     // This is the very beginning of running
    NMI_Handler,       // Nonmaskable fault handler
    …
    TIM2_IRQHandler,   // TIM2 global interrupt
    TIM3_IRQHandler,
    TIM4_IRQHandler,
    …
  }
  ```
- **The device: the array lifted off the card and docked at address zero.** s1 (3.68 s): on "attribute" (3.84 s) the `__attribute__` line lights; on "I-S-R" (6.80 s) a tag `.isr_vector` clips to the array; on "linker" (8.56 s) a slate memory map rises at the right; on "zero." (12.64 s) a copy of the array lifts off the card and docks at `0x00000000`. s2 (13.68 s): on "constant" (14.56 s) `* const` and `(void)` light in the declaration: *an array of constant function pointers*.
- s3 (16.48 s): on "odd" (17.68 s) entry 0 nudges out of line; on "initial" (18.92 s) its tag, *initial stack pointer*; on "address," (20.84 s) a lilac tag, *an address, not a function*; on "casts" (23.12 s) the cast `(void (*)(void))` lights in front of `&_estack`. s4 (24.40 s): on "reset" (25.12 s) the `Reset_Handler` row lights, *entry 1: the reset vector*; on "power-on" (27.44 s) its tag, *runs at power-on and after every reset*.
- s5 (29.76 s): on "faults," (30.40 s) a bracket over the core rows, *exceptions*; on "peripherals." (32.08 s) a bracket over `TIM2_IRQHandler` … , *peripherals*. s6 (33.36 s): on "powers" (36.32 s) a power switch on the board flips on; on "reads" (37.28 s) a gold arrow reads entry 1 on the memory map; on "jumps" (38.48 s) it follows to a *Reset_Handler* card.

**S5.5: The lookup**
- The table sits in code space from address zero; each entry is one 32-bit address, four bytes; exceptions first, then the peripherals.
- An interrupt arrives as just a number; timer 3's is 20. Twenty entries of four bytes is 80 bytes in: `0x50`. The processor reads that entry and jumps to the timer 3 handler.
- Pause beat: interrupt 21 arrives; which address does the processor read? `21 × 4 = 84 = 0x54`: the UART0 handler.

*Voiceover (recorded, F18, 45.07 s; cues s1 13.76 · s2 18.32 · s3 23.32 · s4 29.44 · s5 38.43 · s6 38.43; gap 34.43–38.43 s):*
> How does the processor find the right entry? Here's the table in code space, from address zero. Each entry is one 32-bit address, four bytes. Exceptions first, then the peripherals. {s1} An interrupt arrives as just a number. Timer three's is twenty. {s2} Twenty entries of four bytes is eighty bytes in: hex five-zero. {s3} The processor reads that entry, and jumps to the timer three handler. Multiply, and read. {s4} Your turn. Interrupt twenty-one arrives. Which address does the processor read? {s5} `<gap 4>` {s6} Twenty-one times four is eighty-four: hex five-four. The you-art zero handler.

*Animation, slide S5-5 · The lookup*
- On "table" (3.36 s) a slate code-space column sets left of centre (top-right corner kept clear); on "zero." (5.60 s) its first address, `0x00`. On "four" (9.60 s) the address labels fill down the left in fours, `0x00`, `0x04`, `0x08`, … `0x50`, `0x54`, with rose entry numbers on the right, `0, 1, 2, … 20, 21`; names inside: *initial stack pointer*, *Reset_Handler*, *NMI_Handler*, …, *Timer3_IRQHandler*, *UART0_IRQHandler*. On "Exceptions" (10.80 s) a bracket, *exceptions*; on "peripherals." (12.48 s) a bracket below, *peripheral interrupts*.
- s1 (13.76 s): on "number." (15.36 s) a rose token `20` arrives at the top of the column; on "twenty." (17.36 s) its tag, *timer 3*.
- **The device: a token hopping down the column four bytes a hop.** s2 (18.32 s): on "Twenty" (18.32 s) the token hops down from entry 0, one row per hop, a small counter beside it ticking 1, 2, … 20; on "eighty" (20.28 s) a lilac strip slides out, `20 × 4 = 80`; on "five-zero." (22.08 s) it completes, `= 0x50`, and the token lands on the `0x50` row. s3 (23.32 s): on "reads" (24.08 s) the row lights; on "jumps" (25.20 s) its arrow jumps to a rose *timer 3 handler* card; on "Multiply," (27.36 s) the strip pulses, and on "read." (28.40 s) the row.
- s4 (29.44 s): on "twenty-one" (30.88 s) the token returns to the top showing `21`; on "Which" (32.40 s) the question sets in the lower right: *Interrupt 21 arrives. Which address does the processor read?* The countdown ring (recurring 5) runs from 34.43 s to 38.43 s in the top-right corner; nothing else moves.
- s6 (38.43 s): on "Twenty-one" (38.43 s) the token hops down 21 rows, fast; on "eighty-four:" (40.31 s) the strip writes `21 × 4 = 84`; on "five-four." (41.79 s) `= 0x54`, and the row lights; on "you-art" (43.23 s) its name, *UART0_IRQHandler*, with green ✓.

---

## S6. Call the ISR (~2.5 min) *[pp. 151–152]*

**S6.1: Three rules for a handler**
- Step four: call the handler. Three rules: keep it short (every line can be time when no other interrupt runs); avoid function calls (each costs cycles and can hide more calls beneath it).
- Never call a function that isn't reentrant, like `printf` or `malloc`.
- Reentrant means safe to call again while it's already running.

*Voiceover (recorded, F19, 25.52 s; cues s1 4.00 · s2 8.88 · s3 14.72 · s4 19.84):*
> Step four: call the handler. Three rules. {s1} Keep it short. Every line can be time when no other interrupt runs. {s2} Avoid function calls. Each costs cycles, and each can hide more calls beneath it. {s3} And never call a function that isn't reentrant, like print-f or mal-lock. {s4} Reentrant means safe to call again while it's already running. That third rule needs a picture.

*Animation, slide S6-1 · Three rules for a handler*
- On "Three" (2.80 s) three empty rose-edged rule cards set in a row across the top.
- s1 (4.00 s): on "short." (4.40 s) card 1, *short*; below it a handler card gains lines one by one from "line" (5.60 s), and a gold bar beside it lengthens with each; on "runs." (8.12 s) the bar's tag, *time when no other interrupt runs*.
- **The device: an iceberg of hidden calls.** s2 (8.88 s): on "Avoid" (8.88 s) card 2, *few function calls*; below it one call, `helper();`, floats above a pale waterline with a small gold cost chip; on "cycles," (11.44 s) the chip ticks; on "hide" (12.92 s) the waterline drops and shows a tree of calls beneath the first; on "beneath" (13.68 s) each takes its own cost chip.
- s3 (14.72 s): on "never" (15.04 s) card 3, *nothing non-reentrant*; on "print-f" (17.76 s) a red tag `printf`; on "mal-lock." (18.64 s) a red tag `malloc`.
- s4 (19.84 s): on "Reentrant" (19.84 s) a definition line sets under card 3; on "again" (21.56 s) a blue function card with one token running inside takes a second token entering at its top; on "running." (22.56 s) both run; on "picture." (24.80 s) card 3 pulses once.

**S6.2: Not safe to interrupt**
- An everyday `swap` uses a global temporary, `t`. A handler calls `swap` on its own two variables (1 and 2); `main` calls it on `a` and `b`, 5 and 7 (*for example*).
- Pause beat: an interrupt lands in the middle of main's swap, after `t = 5` and `a = 7`; what are `a` and `b` when main's swap finishes?
- The handler's swap sets `t` to 1 (its own result is right); back in main, the last line writes `t` into `b`. So `a = 7`, `b = 1`, not 5. Nothing crashed; one number is wrong, and only when the interrupt lands in exactly that spot.

*Voiceover (recorded, F20, 57.24 s; cues s1 13.04 · s2 17.60 · s3 23.28 · s4 33.80 · s5 33.80 · s6 38.56; gap 29.81–33.80 s):*
> Here's an everyday swap, using a global temporary, t. A handler calls swap on its own two variables. And main calls swap on a and b: five and seven. {s1} Suppose an interrupt lands right here, in the middle of main's swap. {s2} So far, t is five, and a is seven. Then it freezes. {s3} The handler swaps its own one and two. When main's swap finishes, what are a and b? {s4} `<gap 4>` {s5} The handler's swap sets t to one, and its own result is right. {s6} Back in main, the last line writes t into b. But t is now one. So a is seven, and b is one, not five. Nothing crashed. One number is wrong, and only when the interrupt lands in exactly that spot. That's why interrupt bugs are hard to find.

*Animation, slide S6-2 · Not safe to interrupt*
- On "swap," (1.04 s) the code card (recurring 4) sets left of centre (`isr` corrected; Appendix A.8):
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
  void isr(void) {
  int x=1, y=2;
  swap(&x, &y);
  }
  ```
  On "global" (2.24 s) `int t;` lifts out as a single lilac cell `t` beside the card; on "handler" (4.92 s) the `isr` block's gutter lights rose; on "main" (8.32 s) a blue line sets above the card, `int a = 5, b = 7; swap(&a, &b);` (*for example*), with cells `a = 5` on "five" (11.12 s) and `b = 7` on "seven." (11.92 s).
- **The device: the frame closing in on the one spot.** s1 (13.04 s): on "here," (15.04 s) `vignette` closes round the marked comment line (15.04 s to 22.16 s) and the comment turns rose, *an interrupt can land here*. s2 (17.60 s): the trace runs main's swap: on "five," (19.20 s) `t = 5`; on "seven." (20.48 s) `a = 7`; on "freezes." (22.16 s) the trace freezes at the marked line and the vignette opens again.
- s3 (23.28 s): on "handler" (23.68 s) the ISR's cells set, `x = 1`, `y = 2`; on "finishes," (27.44 s) the question sets in the lower half: *The interrupt fires here, and the handler swaps its own 1 and 2. What are `a` and `b` when main's swap finishes?* The countdown ring (recurring 5) runs from 29.81 s to 33.80 s in the top-right corner; nothing else moves.
- s5 (33.80 s): on "handler's" (34.08 s) the ISR's frame drops over the card and its swap runs; on "one," (35.80 s) the `t` cell flips from 5 to 1; on "right." (37.48 s) the ISR's cells read `x = 2`, `y = 1` with green ✓.
- s6 (38.56 s): on "last" (39.72 s) main resumes at `*y = t;`; on "b." (41.40 s) `b = 1`; on "seven," (44.92 s) the final row writes `a = 7`, `b = 1` with red ✗, and on "five." (47.56 s) a ghost `b = 5` beside it, *expected*. On "exactly" (52.84 s) the marked line turns rose once more; on "hard" (56.04 s) a caption: *that's why interrupt bugs are hard to find*.

**S6.3: What isn't reentrant**
- Not safe: anything using a static or global variable without protection; many C++ objects, with their private data; library calls like `malloc`, `new`, `printf` and any I/O.
- The saved context is a bare minimum, not a clean slate.
- Yet a global or two is exactly how a handler tells the main code something happened: protect what touches it. Count on interrupts to occur at the worst time.

*Voiceover (recorded, F21, 29.92 s; cues s1 2.64 · s2 15.52 · s3 19.76 · s4 26.72):*
> So which functions aren't safe? {s1} Anything using a static or global variable without protection. Many C plus plus objects, with their private data. And library calls like mal-lock, new, print-f, and any I-O. {s2} The saved context is a bare minimum, not a clean slate. {s3} Yet a global or two is exactly how a handler tells the main code something happened. Just protect what touches it. {s4} And count on interrupts to occur at the worst time.

*Animation, slide S6-3 · What isn't reentrant*
- On "safe?" (1.60 s) a row of small blue function cards sets across the upper half.
- **The device: tethers from each function to the shared state it touches.** s1 (2.64 s): on "static" (3.52 s) one card shows a lilac `static` cell inside; on "global" (4.32 s) another throws a tether to a lilac global cell outside it; on "protection." (5.76 s) both tethers turn red, *unprotected*. On "objects," (8.00 s) a *C++ object* card with private-data cells; on "mal-lock," (12.00 s), "new," (12.96 s), "print-f," (13.48 s) and "I-O." (14.64 s) cards `malloc`, `new`, `printf` and *any I/O*, each tethered to shared state below (a heap block, an output stream).
- s2 (15.52 s): on "bare" (16.96 s) the context frame of S4-3 sets small beside a large RAM region; on "clean" (18.48 s) a wiper passes over the RAM and leaves everything as it was: *not a clean slate*.
- s3 (19.76 s): on "global" (20.00 s) one lilac flag cell sits between a rose handler card and the blue loop; on "tells" (22.32 s) the handler writes it and the loop reads it; on "protect" (24.96 s) a rose bracket closes round both accesses, *protected*.
- s4 (26.72 s): on "worst" (28.88 s) a rose interrupt tick lands exactly between two lines of a code strip.

**S6.4: The feed-the-chicken handler**
- The feed-the-chicken handler, for timer 2, sets one flag. The flag is `volatile` because it changes outside the normal flow, so the compiler reads it fresh every time.
- The handler turns interrupts off and back on so nothing nests, and it still needs one line: many processors want the handler to acknowledge the timer's interrupt, or it fires again as soon as it returns.
- No debug message and no feeding inside: the main loop sees the flag, clears it and runs the feeder.

*Voiceover (recorded, F22, 36.08 s; cues s1 5.04 · s2 12.00 · s3 16.56 · s4 25.20):*
> Here's the feed-the-chicken handler, for timer two. It sets one flag. {s1} The flag is volatile, because it changes outside the normal flow, so the compiler reads it fresh every time. {s2} The handler turns interrupts off and back on, so nothing nests. {s3} And it still needs one line: many processors want the handler to acknowledge the timer's interrupt, or it fires again as soon as it returns. {s4} No debug message, no feeding in here. The main loop sees the flag, clears it, and runs the feeder. The interrupt says it's time. The main loop does the feeding.

*Animation, slide S6-4 · The feed-the-chicken handler*
- On "feed-the-chicken" (0.56 s) the code card (recurring 4) sets in the upper half, rose gutter for the handler, lilac for the flag, teal for the added comment (line breaks tidied; Appendix A.9):
  ```c
  volatile tBoolean gFeedChicken= FALSE; // global variable set by the interrupt
                                         // handler, which is cleared by normal
                                         // code when event handled
  // disallow nesting of interrupts
  void TIM2_IRQHandler(void){
  __disable_irq();
  gFeedChicken = TRUE;
  // acknowledge the timer's interrupt (see the manual)
  __enable_irq();
  }
  ```
  On "timer" (2.08 s) the name `TIM2_IRQHandler` lights; on "flag." (4.08 s) `gFeedChicken = TRUE;`.
- s1 (5.04 s): on "volatile," (5.68 s) a margin tag outside the card points at `volatile`, *changes outside the normal flow*; on "fresh" (10.32 s) it adds *always re-read it*. s2 (12.00 s): on "off" (13.76 s) a tag on `__disable_irq();`, on "on," (14.60 s) on `__enable_irq();`, and on "nests." (15.52 s) a bracket over both, *no nesting in here*.
- s3 (16.56 s): on "line:" (17.84 s) the teal acknowledge comment slides in; on "again" (22.96 s) a ghost rose arrow re-enters the handler to show what happens without it, then fades.
- **The device: the work sliding out of the handler into the loop.** s4 (25.20 s): on "debug" (25.36 s) a `printf` tile drifts toward the card and slides off its edge; on "feeding" (26.72 s) a feeder icon does the same. On "main" (28.64 s) the board's loop (recurring 1) sets below, and both tiles slide into it; on "clears" (30.32 s) the loop clears the flag; on "feeder." (31.44 s) the feeder turns on the loop's side. On "time." (33.76 s) a tag on the handler, *it's time*; on "feeding." (35.76 s) a tag on the loop, *does the feeding*.

---

## S7. Acknowledge it (~2.2 min) *[pp. 152–155]*

**S7.1: Read, modify, write, interrupted**
- Acknowledging often means reading or writing a status register, and registers don't always act like variables: a line like `memoryReg |= 0x01` hides three steps.
- Read copies `0x80` into the processor; modify sets bit 2 in the copy, `0x84`. An interrupt slips in and its handler sets bit 0 in the real register, `0x81`. Write puts the copy back, `0x84`, and bit 0 is lost.
- Three steps, two gaps: a race condition. For registers that control interrupts, the change has to be atomic, one instruction.

*Voiceover (recorded, F23, 44.48 s; cues s1 13.36 · s2 18.56 · s3 23.20 · s4 29.68 · s5 35.12):*
> Acknowledging often means reading or writing a status register, and registers don't always act like variables. A line like memoryReg or-equals hex zero-one hides three steps. {s1} Read: the value, hex eight-zero, is copied into the processor. {s2} Modify: bit two is set in the copy: hex eight-four. {s3} Now an interrupt slips in, and its handler sets bit zero in the real register: hex eight-one. {s4} Write: the copy goes back, hex eight-four, and bit zero is lost. {s5} Three steps, two gaps. That's a race condition, so for registers that control interrupts, the change has to be atomic: one instruction.

*Animation, slide S7-1 · Read, modify, write, interrupted*
- On "status" (2.56 s) a lilac register row of 8 cells, *register*; on "variables." (5.92 s) a blue variable box beside it, which it is not. On "memoryReg" (8.00 s) the line `memoryReg |= 0x01;` types under them; on "three" (12.00 s) it unfolds into three step labels, *read · modify · write*, with two gaps between them.
- **The device: the copy away from home.** s1 (13.36 s): on "eight-zero," (15.44 s) the register shows `1000 0000 = 0x80`; on "copied" (16.64 s) a copy lifts out into a blue `val` box inside a processor glyph, leaving a dashed outline over the register: *the copy is away*.
- s2 (18.56 s): on "two" (20.00 s) bit 2 fills in the copy; on "eight-four." (21.92 s) `val | 0x04` ⇒ `1000 0100 = 0x84`. s3 (23.20 s): on "slips" (24.16 s) a rose ISR card slides into the second gap; on "zero" (26.32 s) it sets bit 0 in the real register; on "eight-one." (28.40 s) `1000 0001 = 0x81` (*illustration*).
- s4 (29.68 s): on "back," (31.28 s) `*(REGISTER_ADDRESS) = val;` and the copy drops back over the register; on "eight-four," (32.16 s) `0x84`; on "lost." (34.08 s) bit 0 blinks out, red ✗.
- s5 (35.12 s): on "gaps." (36.48 s) the two gaps highlight; on "race" (37.76 s) a caption, *race condition*; on "atomic:" (42.64 s) the three steps close up into one block, *atomic: one instruction*.

**S7.2: Set, clear, and read-to-clear**
- Hardware avoids the race with indirect registers: a set register, a clear register, and between them the functional register at `0x80`. Write `0x04` to set: bit 2 sets, `0x84`; zero bits do nothing. Write `0x80` to clear: bit 7 clears, `0x04`. One write, nothing to interrupt.
- If a register is write-only, keep a shadow copy in RAM and write it whole.
- Some registers clear when you read them: reading this status register gives `0x02` and clears it. Reading it is the acknowledgement; the manual says which registers do this.

*Voiceover (recorded, F24, 42.08 s; cues s1 10.20 · s2 17.68 · s3 25.68 · s4 30.72):*
> Hardware avoids the race with indirect registers: a set register, a clear register, and between them the functional register, holding hex eight-zero. {s1} Write hex zero-four to set: bit two sets below, hex eight-four. Zero bits do nothing. {s2} Write hex eight-zero to clear: bit seven clears, hex zero-four. One write, nothing to interrupt. {s3} If a register is write-only, keep a shadow copy in ram and write it whole. {s4} And some registers clear when you read them. Reading this status register gives hex zero-two, and clears it. Reading it is the acknowledgement. Your manual says which registers do this.

*Animation, slide S7-2 · Set, clear, and read-to-clear*
- On "indirect" (1.80 s) three stacked lilac rows set: on "set" (3.44 s) *SET* on top, on "clear" (4.56 s) *CLEAR* at the bottom, on "functional" (6.64 s) the functional register between them, at `1000 0000 = 0x80` on "eight-zero." (8.80 s).
- **The device: per-bit wires that only carry a 1.** Each SET cell is wired down to its bit, and each CLEAR cell up to its bit. s1 (10.20 s): on "zero-four" (10.80 s) `*(SET_REG_ADDRESS) = 0x04;` writes `0000 0100` into SET; on "two" (12.84 s) only bit 2's wire pulses, and bit 2 fills below; on "eight-four." (14.56 s) `0x84`, labelled *set bit 2*; on "Zero" (15.68 s) the other seven wires stay dark, *0 bits do nothing*.
- s2 (17.68 s): on "eight-zero" (18.40 s) `*(CLEAR_REG_ADDRESS) = 0x80;` writes `1000 0000` into CLEAR; on "seven" (20.32 s) bit 7's wire pulses up and bit 7 empties; on "zero-four." (21.92 s) `0000 0100 = 0x04`; on "nothing" (24.08 s) a caption, *one write: nothing to interrupt*.
- s3 (25.68 s): on "write-only," (26.56 s) a grey tag on the functional register; on "shadow" (27.92 s) a dim copy row in a RAM strip, *shadow copy*; on "whole." (29.84 s) the whole row is written across in one stroke.
- s4 (30.72 s): on "read" (32.40 s) a status register at `0000 0010`; on "Reading" (33.28 s) `status = *(STATUS_REG_ADDRESS);`; on "zero-two," (35.44 s) a blue box `status = 0x02`; on "clears" (36.56 s) bit 1 `pixelDissolve`s away in the register (36.56 s to 38.40 s), leaving `0000 0000 = 0x00`; on "acknowledgement." (38.40 s) a caption, *reading is the acknowledgement*; on "manual" (39.76 s) a tag, *your manual says which*.

**S7.3: One interrupt, many causes**
- Some processors have only one interrupt, because the machinery costs silicon and power. The handler reads a cause register bit by bit ("Timer 1, was it you? No. Timer 2?") and doesn't stop at the first hit: two can be set at once, and you decide which to handle first.
- Bigger processors give each peripheral its own interrupt, but timer 3 may serve several purposes, so its handler checks timer 3's status register; bit 0 flags a counter update.
- SPI is the same (sent, received, or error); GPIO may share one interrupt per bank of pins.

*Voiceover (recorded, F25, 42.96 s; cues s1 8.32 · s2 15.52 · s3 21.76 · s4 34.16):*
> One interrupt can have many causes. Some processors have only one interrupt, because the machinery costs silicon and power. {s1} The handler reads a cause register, bit by bit. Timer one, was it you? No. Timer two? {s2} Don't stop at the first hit. Two can be set at once, and you decide which to handle first. {s3} Bigger processors give each peripheral its own interrupt, but timer three may serve several purposes, so its handler checks timer three's status register. Bit zero flags a counter update. {s4} S-P-I is the same: sent, received, or error. G-P-I-O may share one interrupt per bank of pins.

*Animation, slide S7-3 · One interrupt, many causes*
- On "many" (1.28 s) one rose line runs into the processor glyph; on "only" (4.04 s) the switchboard (recurring 2) shows it as its single lamp; on "silicon" (6.64 s) a tag, *each interrupt line costs silicon and power*.
- **The device: the party line.** s1 (8.32 s): on "cause" (9.36 s) the one line branches out to four subscribers who share it (*timer 1*, *timer 2*, *UART*, *ADC*; *for example*), each a flat icon, and a slate cause register beside the lamp has one bit per subscriber; on "bit" (10.48 s) a cursor sets on the first bit; on "Timer" (11.84 s) a speech tag, *Timer 1, was it you?*; on "No." (13.76 s) the bit is empty; on "Timer" (14.48 s) the cursor steps to the next.
- s2 (15.52 s): on "stop" (15.84 s) the timer 2 bit is set, and the cursor keeps walking; on "Two" (17.68 s) the UART bit further along lights too; on "decide" (19.52 s) both take small order numbers, *1*, *2*.
- s3 (21.76 s): on "Bigger" (21.76 s) the party line splits into separate lines, a lamp each; on "three" (25.84 s) timer 3's lamp lights; on "several" (26.80 s) three purpose tags stand behind it; on "status" (30.00 s) its lilac status register opens; on "Bit" (31.52 s) bit 0 lights and the code card (recurring 4) shows `if (TIM3->SR & 0x1) { … } // interrupt occurs when timer's counter is updated`.
- s4 (34.16 s): on "S-P-I" (34.16 s) a tag, *SPI: sent · received · error*; on "G-P-I-O" (38.88 s) a bank of 8 copper pins sharing one lamp; on "bank" (41.76 s) its tag, *GPIO: which pin in the bank?*

---

## S8. Interrupts off (~1.7 min) *[pp. 155–156]*

**S8.1: The master switch**
- On the STM32, `__disable_irq()` and `__enable_irq()` come from the vendor's support code, one instruction each. Off, incoming interrupts bounce: preventing nesting costs almost nothing.
- Except the NMI: it goes straight through.
- The same switch protects critical sections, code touching shared data where an interrupt would cause a race. Turn off all interrupts there; disabling just one has its own trap, priority inversion.

*Voiceover (recorded, F26, 32.16 s; cues s1 9.36 · s2 15.60 · s3 19.36 · s4 25.84):*
> On the S-T-M thirty-two, disable I-R-Q and enable I-R-Q come from the vendor's support code, one instruction each. {s1} Flip the switch off, and incoming interrupts bounce. Preventing nesting costs almost nothing. {s2} Except the N-M-I. It goes straight through. {s3} The same switch protects critical sections: code touching shared data, where an interrupt would cause a race. {s4} Turn off all interrupts there. Disabling just one has its own trap: priority inversion.

*Animation, slide S8-1 · The master switch*
- On "disable" (2.48 s) a code chip `__disable_irq();` and on "enable" (4.32 s) `__enable_irq();`; on "vendor's" (6.24 s) a teal tag, *vendor's support code*; on "each." (8.48 s) one gold tick under each, *one instruction*.
- **The device: the master key.** s1 (9.36 s): on "Flip" (9.36 s) the switchboard's master key (recurring 2) turns to *off* and every lamp mutes; on "bounce." (11.92 s) incoming rose pulses bounce off the edge of the board; on "nothing." (14.56 s) a tag, *preventing nesting: almost free*.
- s2 (15.60 s): on "N-M-I." (16.24 s) the hard-wired NMI line of S3-2 (callback) draws in; on "straight" (18.16 s) its pulse goes straight through the muted board.
- s3 (19.36 s): on "critical" (20.64 s) a blue block of main code with a rose bracket, *critical section*; on "shared" (22.72 s) a lilac shared cell inside it; on "race." (24.96 s) an interrupt pulse aimed at the cell bounces off.
- s4 (25.84 s): on "all" (26.40 s) the master key's label, *all*; on "Disabling" (28.16 s) one line's own key turns instead; on "priority" (30.92 s) a grey caption, *disabling just one: priority inversion, a trap of its own* (named only).

**S8.2: Critical code inside critical code**
- A handy helper turns interrupts off, does something critical, and turns them on; a critical function does the same and calls the helper in the middle.
- The caller turns interrupts off; the helper turns them off again and does its critical things; then it turns interrupts back on and returns.
- Now the caller's critical things run unprotected, and an interrupt can walk right in. Keep critical sections short, don't nest them, and name functions so it's clear they turn interrupts off.

*Voiceover (recorded, F27, 34.32 s; cues s1 11.44 · s2 13.84 · s3 18.40 · s4 22.24):*
> Critical sections have a trap. A handy helper turns interrupts off, does something critical, and turns them on. A critical function does the same, and calls the helper in the middle. {s1} The caller turns interrupts off. {s2} It calls the helper, which turns them off again, and does its critical things. {s3} Then the helper turns interrupts back on, and returns. {s4} Now the caller's critical things run unprotected, and an interrupt can walk right in. Keep critical sections short, don't nest them, and name functions so it's clear they turn interrupts off.

*Animation, slide S8-2 · Critical code inside critical code*
- On "handy" (2.44 s) the code card (recurring 4) sets the first pseudo-code card, and on "critical" (7.68 s) the second beside it:
  ```
  HandyHelperFunction:            CriticalFunction:
    disable interrupts              disable interrupts
    do critical things              call HandyHelperFunction
    enable interrupts               do supposedly critical things // unprotected!
                                    enable interrupts
  ```
  On "middle." (10.72 s) a teal arrow runs from the call line into the helper card.
- **The device: the interrupts-enabled line as a level trace under the code.** Beneath the cards a gold trace, *interrupts on / off*, draws as a tracer walks the code. s1 (11.44 s): on "caller" (11.60 s) the tracer sets on the caller's `disable interrupts`; on "off." (13.12 s) the trace drops low.
- s2 (13.84 s): on "helper," (14.60 s) the tracer jumps into the helper; on "again," (15.84 s) its `disable` keeps the trace low; on "things." (17.44 s) its critical line lights. s3 (18.40 s): on "back" (20.28 s) the helper's `enable interrupts`: the trace jumps high; on "returns." (21.36 s) the tracer is back in the caller.
- s4 (22.24 s): on "unprotected," (24.20 s) `do supposedly critical things // unprotected!` turns red, and the high stretch of the trace under it shades red; on "walk" (26.24 s) a rose interrupt arrow walks in through that stretch. Three tip tags set on "short," (28.96 s), "nest" (29.84 s) and "name" (31.00 s): *keep them short · don't nest · name the functions that turn interrupts off*.

**S8.3: Put back what you found**
- If the processor allows it, disable returns the state it found and enable puts that state back.
- The caller disables and gets back "on"; the helper disables and gets back "off". The helper restores off: nothing changes. The caller does its critical things, still protected, then restores on.
- Put back what you found. Without that, don't nest, and name the functions that turn interrupts off.

*Voiceover (recorded, F28, 33.12 s; cues s1 8.56 · s2 12.24 · s3 15.92 · s4 20.40 · s5 25.44):*
> If your processor allows it, there's a fix: disable returns the state it found, and enable puts that state back. {s1} The caller disables, and gets back: they were on. {s2} The helper disables, and gets back: they were off. {s3} The helper finishes and restores off. Nothing changes. {s4} The caller does its critical things, still protected, then restores on. {s5} Put back what you found. Can't do that on your processor? Then don't nest, and name the functions that turn interrupts off.

*Animation, slide S8-3 · Put back what you found*
- On "fix:" (2.24 s) the two cards of S8-2 rewrite to the fixed pseudo-code:
  ```
  HandyHelperFunction:                       CriticalFunction:
    interrupt status = disable interrupts()    interrupt status = disable interrupts()
    do critical things                         call HandyHelperFunction
    enable interrupts(interrupt status)        do critical things
                                               enable interrupts(interrupt status)
  ```
  On "found," (5.12 s) the `disable` lines light; on "back." (7.68 s) the `enable` lines.
- **The device: each disable keeps a little copy of the switch.** s1 (8.56 s): on "caller" (8.72 s) the tracer sets on the caller's disable and a miniature of the master key pops into its `interrupt status` box, set the way it found the real one; on "on." (11.44 s) it reads *on*. s2 (12.24 s): on "helper" (12.40 s) the tracer is in the helper; its miniature reads *off* on "off." (15.04 s).
- s3 (15.92 s): on "restores" (17.36 s) the helper's enable turns the real key to match its miniature, off; on "Nothing" (18.96 s) the key doesn't move.
- s4 (20.40 s): S8-2's level trace (callback) runs under the cards; on "protected," (22.72 s) it stays low under the caller's critical things; on "restores" (23.92 s) the caller's miniature sets the key; on "on." (24.64 s) the trace rises only now, green ✓.
- s5 (25.44 s): on "Put" (25.44 s) a caption, *put back what you found*; on "Can't" (27.28 s) a grey tip strip, *no save and restore?*, which completes on "nest," (29.60 s) *don't nest* and on "name" (30.48 s) *name the functions that turn interrupts off*.

---

## S9. Restore (~0.6 min) *[p. 156; step 5 from p. 143]*

**S9.1: Restore the context**
- Step five: the handler finishes; the saved frame comes off the stack, and the program counter and registers go back where they were.
- Some compilers mark handlers with a keyword, like `interrupt`, so their start and return get special treatment: a handler has to undo what the processor did on the way in.
- The whole chain once more: press, request, save, look up (`20 × 4 = 0x50`), call (the flag is set), restore. The loop resumes where it stopped, sees the flag, and feeds the chicken.

*Voiceover (recorded, F29, 38.80 s; cues s1 3.20 · s2 10.80 · s3 21.92 · s4 34.64):*
> Step five: restore the context. {s1} The handler finishes. The saved frame comes off the stack, and the program counter and registers go back where they were. {s2} Some compilers mark handlers with a keyword, like interrupt, so their start and return get special treatment. A handler has to undo what the processor did on the way in. {s3} The whole chain, once more: the chicken presses. Request. Save. Look up: twenty times four, hex five-zero. Call: the flag is set. Restore. {s4} The loop resumes where it stopped, sees the flag, and feeds the chicken.

*Animation, slide S9-1 · Restore the context*
- On "restore" (1.36 s) the board (recurring 1) and the stack column (recurring 3), with S4-3's hold frame (callback) on top of the stack and a rose handler card running beside the board.
- **The device: the hold, played backwards.** s1 (3.20 s): on "finishes." (3.84 s) the handler card closes; on "saved" (5.04 s) the frame's hold lamp goes out; on "off" (6.08 s) the frame lifts off the stack and the pointer moves back up; on "program" (7.28 s) its gold `PC` cell slides back into the needle; on "registers" (8.32 s) its lilac tiles slide back into the tray; on "were." (9.92 s) the frame is gone.
- s2 (10.80 s): on "keyword," (12.80 s) a small code card, `interrupt void Timer1ISR()`; on "interrupt," (13.92 s) the keyword lights teal; on "start" (15.40 s) and "return" (15.92 s) teal brackets mark the handler's top and bottom, *special treatment*; on "undo" (18.96 s) a caption, *undo what the processor did on the way in*.
- s3 (21.92 s): S2-1's switchboard chain (callback) replays at speed, each move on its word: the chicken's button on "chicken" (24.16 s); the lamp on "Request." (25.44 s); the hold on "Save." (26.56 s); the directory row on "Look" (27.44 s), with `20 × 4 = 0x50` on "twenty" (28.40 s); the cord on "Call:" (31.28 s) and the flag cell filling on "flag" (32.24 s); the hold released on "Restore." (33.52 s).
- s4 (34.64 s): on "resumes" (35.08 s) the loop's token resumes from its notch; on "flag," (36.96 s) it passes the filled flag; on "feeds" (37.76 s) a feeder beside the chicken turns and the chicken pecks.

---

## S10. Outro (~0.7 min)

**S10.1: Recap**
- The request: most interrupts come back, faults may not, NMIs can't be switched off, priority picks who goes first. Save: the program counter and some registers go on the stack, latency adds up, keep handlers short.
- Look up: an array of function pointers; the number times four finds the entry. Call: set a flag and get out, nothing non-reentrant, acknowledge it, check every cause. Restore, and put back what you found.
- Interrupts aren't magic: they're five steps you can name.

*Voiceover (recorded, F30, 42.24 s; cues s1 3.44 · s2 12.48 · s3 19.92 · s4 25.44 · s5 32.00 · s6 34.72):*
> So, what happens when an interrupt fires. {s1} The request: most interrupts come back, faults may not, N-M-Is can't be switched off, and priority picks who goes first. {s2} Save: the program counter and some registers go on the stack, and latency adds up. Keep handlers short. {s3} Look up: an array of function pointers; the number times four finds the entry. {s4} Call: set a flag and get out, nothing non-reentrant, acknowledge it, check every cause. {s5} Restore, and put back what you found. {s6} Interrupts aren't magic. They're five steps you can name. What's left is telling the processor which events should start them.

*Animation, slide S10-1 · Recap*
- On "fires." (2.32 s) the switchboard (recurring 2) with five lamps numbered 1–5, a blank directory strip beside each.
- **The device: the directory written line by line as each lamp lights.** s1 (3.44 s): on "request:" (3.52 s) lamp 1 lights and its strip writes *IRQ:* then, as said, *most come back* on "back," (5.76 s), *faults may not* on "faults" (6.48 s), *NMIs can't be switched off* on "N-M-Is" (7.92 s), *priority picks who goes first* on "priority" (10.28 s).
- s2 (12.48 s): lamp 2, *Save:*, *PC and some registers onto the stack* on "stack," (15.76 s), *latency adds up* on "latency" (16.56 s), *keep handlers short* on "short." (18.96 s). s3 (19.92 s): lamp 3, *Look up:*, *an array of function pointers* on "array" (20.96 s), *number × 4 finds the entry* on "times" (23.20 s).
- s4 (25.44 s): lamp 4, *Call:*, *set a flag, get out* on "flag" (26.64 s), *nothing non-reentrant* on "non-reentrant," (28.60 s), *acknowledge it* on "acknowledge" (29.64 s), *check every cause* on "cause." (31.12 s). s5 (32.00 s): lamp 5, *Restore:*, *put back what you found* on "found." (33.76 s).
- s6 (34.72 s): on "magic." (35.68 s) the strips dim; on "five" (36.76 s) all five lamps light together once; on "name." (37.88 s) the title *Save, Look Up, Call, Restore* sets above the board. On "events" (40.72 s) the board darkens to a single lamp, the chicken's button line, which blinks once; nothing moves after.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (`products/purpose-built/OUTLINE.md`, Part 10) and its corrections list. These are the ones that bear on what is shown or said:
1. **The context is the program counter and some registers.** The source's step list says the context includes "the local variables"; its later text says the program counter and a subset of the registers. The voice (F04, F05, F11) and the screen (S2-1, S2-2, S4-3) use the later, precise statement.
2. **The stack grows down, drawn down.** The stack sidebar says a push "increases the pointer" and then that the stack grows down; for the call stack a push moves the pointer to a lower address. The voice says the pointer "marks the next free slot" and "moves down" (F09). The source's RAM map has low addresses at the top, so its "grows down" arrow points up; the redraw puts high addresses at the top (S4-1). The heap half of the sidebar is not shown.
3. **Latency arithmetic, redone:** 100 Hz, 10 cycles, once a second: 10%, not shown. 44,100 × 10 = 441,000 cycles a second, out of 30,000,000 = 1.47% ✓ (S4-5). 10 + 5 × 10 + 275 = 335 cycles ✓. 335 / 30,000,000 s = 11.17 μs (the voice: "about eleven microseconds") ✓.
4. **Correction, pause beat 1.** The source writes "44,100 Hz × 11 micros = 0.492 s"; with the rounded 11 μs that is 0.485 s, and 0.492 comes from the unrounded 11.17 μs. On screen: `44,100 × 335 = 14,773,500` cycles, out of `30,000,000` = `49.2%` (44,100 × 300 = 13,230,000; 44,100 × 35 = 1,543,500; sum 14,773,500; ÷ 30,000,000 = 0.4925). The question offers four choices, 5% · 25% · 50% · 75%, as the series outline decided; the answer is *about half*.
5. **Correction, the vector-table number.** The text calls 50 timer 3's "interrupt number", but in the figure 50 is the *address* of its entry (…50 beside …54). Entries are four bytes apart, so entry *n* sits at *n* × 4: `0x50` = 80 = entry 20. The video uses the figure's generic table: timer 3 is entry 20 at `0x50`, UART0 entry 21 at `0x54` (20 × 4 = 80 = 0x50 ✓; 21 × 4 = 84 = 0x54 ✓; entries 0, 1, 2 at 0x00, 0x04, 0x08 ✓). The voice says "Timer three's is twenty" (F18, F29). The figure is generic, not the STM32F103's table, so the listing's comment numbers (28, 29, 30) are **dropped** (S5-4) and the two numberings are never mixed.
6. **Correction, the startup array's type.** The text calls `g_pfnVectors` an array of `void *`; it is an array of constant function pointers, `void (* const …[])(void)`. Its first entry, `&_estack`, is the address of data, so real startup code casts it: shown as `(void (*)(void))&_estack` with the tag *an address, not a function* (F17, S5-4).
7. **The AT91SAM7S comment's "(12)"** for `AT91C_ID_TC1` is part-specific and can't be checked by reading; it is dropped and the comment ends at "slot AT91C_ID_TC1" (S5-3). `interrupt void` is a compiler extension, as the source says (S9-1).
8. **Correction, `void isr {`** is missing its parameter list; shown as `void isr(void) {` (S6-2). The main caller `int a = 5, b = 7; swap(&a, &b);` is the video's own (*for example*). Trace with the interrupt at the marked line: main `t = 5`, `a = 7`; the ISR `t = 1`, `x = 2`, `y = 1`; main resumes `*y = t` ⇒ `b = 1`. **Pause beat 3: `a = 7`, `b = 1`** (expected `b = 5`).
9. **Correction (omission), the feed-the-chicken handler** never acknowledges the timer's interrupt; the source says right after it that many processors require this. On screen it gets one teal comment line, `// acknowledge the timer's interrupt (see the manual)`; no register name is invented (S6-4, F22). `__disable_irq();` and `gFeedChicken = TRUE;` are on separate lines (tidied). `tBoolean`, `TRUE` and `FALSE` are the source's own. `volatile` gets one line: the compiler reads it fresh every time.
10. **Corrections, the indirect-register figure:** panel A's write `*(REGISTER_ADDRESS = val;` ⇒ `*(REGISTER_ADDRESS) = val;` (S7-1); panel B's "Set bit 3" with `0x04` ⇒ *set bit 2*, counting from bit 0 (S7-2); panel C's `0000 0010 = 0x00` after the read ⇒ `0000 0000 = 0x00` (S7-2). Arithmetic: 0x80 | 0x04 = 0x84 ✓; clear 0x80 from 0x84 = 0x04 ✓.
11. **The race (S7-1)** is an illustration: an ISR sets bit 0 between read and write (0x80 | 0x01 = 0x81), then the stale 0x84 is written and bit 0 is lost. The opening line `memoryReg |= 0x01` is the text's example; the three steps use the figure's numbers (bit 2, `0x04`). The voice follows both (F23).
12. **Correction (consistency), timer 3's second level.** The text says the feeder timeout "may be indicated when timer 3 matches the first match register", but the code tests bit 0 and its comment says the counter was updated. The voice and screen follow the code ("Bit zero flags a counter update", S7-3). The unclosed `if (` is shown as `if (TIM3->SR & 0x1) { … }`.
13. **Chain-reaction machine.** The source names the chain after a person; the voice describes it without the name (F01), and the screen shows no name. The source figure's pinout (which labels pin 2 as "3") is not redrawn: the board is generic.
14. **Priority inversion** is named once and not explained (F26, S8-1), as the series outline decided; the source defers it. NMIs are not stopped by disabling interrupts (F26), consistent with F07's "even in your most critical code".
15. **Not from the source, labelled on screen:** the monster's shadow and the plug (S0-2, *illustration*); the refresher lines `*REG |= 0x01;` and `void (*handler)(void) = FeedTheChicken;` (S1-1, *for example*); the five-slot rail and the switchboard moves (S2-1, S2-2, S9-1, S10-1); the voltage gauge (S3-1); the rotary dials (S3-2); the ghost bars (S3-3, *sketch*); the chicken bitmap and its display (S4-2, *for example*); the pseudo-instructions and the program-counter needle (S4-3, *sketch*); the blink counter (S4-4); the snowfall (S4-5, *illustration, not to scale*); the `Default_Handler` card and the device icon (S5-2); the hop counter (S5-5); the iceberg of calls (S6-1); `a = 5, b = 7` (S6-2, *for example*); the tethers and the wiper (S6-3); the race's ISR write (S7-1, *illustration*); the party line's four subscribers (S7-3, *for example*); the miniature keys (S8-3); the feeder (S6-4, S9-1).
16. **Noted only, not shown:** the RAM-map figure's `heapPtr2` block (drawn ending at 0x8500 instead of 0x8400, and `uint8_t heapPtr2;` lacking the `*`).

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the hex readings, `|=`, `printf`, `malloc`, `C++`, `I/O`, `STM32`, `TIM2`, the acronym spellings and the word-like forms (UART, HAL, RAM); the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written (on screen) | Spoken (narration spelling) | Where |
|---|---|---|
| IRQ | "I-R-Q" | F04, F16, F26 |
| ISR; `.isr_vector` | "I-S-R"; "I-S-R vector" | F04, F05, F17 |
| NMI, NMIs | "N-M-I", "N-M-Is" | F07, F26, F30 |
| STM32; STM32F103 | "S-T-M thirty-two"; "S-T-M thirty-two F one-oh-three" | F05, F16, F17, F26 |
| ATtiny; MSP430s | "A-T-tiny"; "M-S-P four-thirties" | F05 |
| `TIM2_IRQHandler` | "tim two I-R-Q Handler" | F16 |
| HAL | "hal" | F16 |
| `__disable_irq()`, `__enable_irq()` | "disable I-R-Q", "enable I-R-Q" | F26 |
| `REG \|= 0x01`; `memoryReg \|= 0x01` | "REG or-equals hex zero-one"; "memoryReg or-equals hex zero-one" | F03, F23 |
| `0x80`, `0x84`, `0x81`, `0x04`, `0x02` | "hex eight-zero", "hex eight-four", "hex eight-one", "hex zero-four", "hex zero-two" | F23, F24 |
| `0x50`, `0x54` | "hex five-zero", "hex five-four" | F18, F29 |
| UART0 | "you-art zero" | F18 |
| `printf`, `malloc` | "print-f", "mal-lock" | F19, F21 |
| C++; I/O | "C plus plus"; "I-O" | F21 |
| SPI; GPIO | "S-P-I"; "G-P-I-O" | F25 |
| RAM | "ram" | F09, F24 |
| 30 MHz | "30 megahertz" | F13 |
| 44,100; 335; 275; 1.47; 14.8 | as numbers | F13 |
| `FeedLoop`; `FeedTheChicken`; `gFeedChicken` | "FeedLoop"; "feed the chicken"; "the feed-chicken flag" | F09; F03; F01 |
| 32-bit | "32-bit" | F18 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part10/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/palette.ts`, `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx` and `scenes/`. **Set `C` to the series palette:** bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b; the ring is rose.
2. **Write `src/motifs.tsx`** for the recurring elements: the board and its loop (pins, a `while (1)` ring with a token `lap` value, a `frozen` state and a `notch` position, the chicken and button, the flag cell); the switchboard (`lamps[]` with lit/blink/muted, cords from line to jack, a hold key with its lamp, a master key, a directory card, an optional party-line fan-out); the stack column (frames with rows, a gold pointer, high/low labels); the code card (gutter roles blue/teal/lilac/rose, per-line highlight, a line tracer); a register row (8 cells, value, per-bit highlight) for S1-1 and S7.
3. **Audio.** Copy `deck/audio/F01.mp3 … F30.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 30 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F30`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'26.00s'`, the word's start as written in this outline); a helper `at('flag.', 26.00)` finds the nearest matching word in the scene's `words`, which keeps the code readable and checks this outline's time.
5. **Pauses.** F13 has one 4.0 s gap, 37.146–41.143 s; F18 one, 34.429–38.426 s; F20 one, 29.806–33.803 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, and each layer kept fully inside the viewport (the `HtmlInCanvas` limits in `REMOTION_GUIDE.md` §8; fade with an overlay, never with wrapper opacity):
   - `glow` (S0-1, F01): on a separate layer holding only the flag cell, a small `radius` and a low `threshold` so only the lilac cell blooms, 26.00–31.36 s, intensity eased in over ~0.4 s and out by 31.36 s;
   - `shatter` (S3-1, F06): on a layer holding only the return half of the lower path, its progress 0 → 1 over 26.72 to about 28.6 s; keep the shards inside the viewport (the layer sits mid-frame with room below), and remove the layer when the window ends;
   - `pixelate` (S4-2, F10): on a copy layer of the array and of the right-hand display, masked to the overlapped rows, block size easing from 1 px to ~24 px over 8.96–10.5 s and held to 14.40 s; the display copy starts on "bad" (13.24 s);
   - `snowFall` (S4-5, F13): it draws its own flakes, so run it on a transparent overlay above the cycle bar, flakes tinted rose, density ramping in from 7.60 s and out to nothing by 12.08 s; the settled sliver is plain SVG, and no snow is drawn after 12.08 s (well before the gap);
   - `vignette` (S6-2, F20): on the code-card layer, colour mode with colour #16181d, centred on the marked comment line, `amount` 0 → ~0.85 over 15.04–15.7 s, held, and back to 0 by 22.16 s; never during the gap;
   - `pixelDissolve` (S7-2, F24): it is a reveal, so apply it to a layer holding only the filled bit-1 cell, progress 1 → 0 (dissolving out) over 36.56–38.40 s, with the empty cell drawn underneath.

   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea at a time; nothing moving in silence or during a gap; the top-right corner clear while the ring is up; no series line anywhere; no person drawn; chips with no logos; every *illustration* / *for example* / *sketch* label present; code exactly as in this outline). Then render to `out/save-look-up-call-restore.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 18:45.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Save, Look Up, Call, Restore*, the old deck's title, kept. The recorded voice says the four words in F02, F04 and F30.
- **Recorded lines that break a rule:** none that need action; two are noted and left as recorded.
  - F04, "The rest of this video takes them one at a time": refers only to this video.
  - F30, "What's left is telling the processor which events should start them": it points past the video's scope (configuring interrupts) without naming a video, a chapter or a source. It is a plain statement of what remains to learn, so it stays; the screen adds no caption for it and shows no next step.
  - The voice names products where the source does (STM32, STM32F103, ATtiny, MSP430) and the vendor; the chips are generic icons. "The user manual" and "the manual" (F12, F17, F24) mean the processor's manual, not the source. "A customer" (F15) is not drawn.
- **On screen versus the old reveal.js deck:**
  - No series line: the old title card ("Purpose-Built · video 10 of 11", F02) and end card (F30) are dropped.
  - F01's bookmark tab becomes a notch cut in the loop ring, so that F11 alone carries the bookmark idea (as a hold).
  - F02's four plain reasons become a monster's shadow cast by a switchboard plug.
  - F03's three tiles are kept and fuse into one outline instead of sitting side by side.
  - F04's five-station strip becomes one call put through on the switchboard; F05 travels the strip with a camera dolly instead of a list.
  - F06's split frame (tasks left, exceptions right) becomes two paths out of one loop, one above the other; split screens are an earlier device.
  - F07's padlock that won't close becomes a line hard-wired past the keys; the priority ladder becomes lamps answered in order, with rotary dials for set-per-interrupt.
  - F08's stacked ISR cards become bars on a time axis, the fox bar splitting the feed bar.
  - F10's flickering red cells become the array's picture breaking into blocks.
  - F12's gold timeline brackets become a call lamp counting its blinks.
  - F13's cycle-bar slivers arrive as snowfall before they settle.
  - F18's lookup keeps the redrawn figure; the multiplication is acted out as twenty hops of four bytes.
  - F19's trapdoor becomes an iceberg of calls.
  - F20's swap trace is kept; the vignette marks the one spot.
  - F22's split of work is shown as tiles that slide out of the handler into the loop.
  - F23's copy box is kept, with a dashed outline left behind while the copy is away.
  - F24's set/clear rows gain per-bit wires; read-to-clear dissolves the bit.
  - F25's walk along the cause register becomes a party line.
  - F26's rose master switch becomes the switchboard's master key.
  - F27's red glow on the unprotected line gets a level trace of the interrupt state under the code; F28 fixes the same trace.
  - F29's replay runs on the switchboard; F30's recap lines are written as a directory strip.
- **Series decisions kept** (series outline §10, Video 10): pause beat 1 offers four choices; the STM32F103 listing's comment numbers are dropped; priority inversion is named in one caption; the swap caller (`a = 5, b = 7`) is used, marked *for example*.
- **Metaphor world.** Every metaphor is from the telephone switchboard: S0-2 (the plug), S2-1, S3-2, S4-4, S7-3, S8-1, S8-3 (the miniature keys), S9-1 and S10-1. The other slides use plain diagram motion (registers, the stack, code cards, a time axis). The chicken, the fox, the feeder and the button are the source's own example, drawn as plain flat icons, not metaphors. No operator is drawn: the board works by itself.
- **Heavy effects.** All six were allotted to this video, none is used elsewhere in it, and each sits where its meaning is the slide's idea: `glow`, the variable set from nowhere; `shatter`, the return that never comes; `pixelate`, bad data somewhere else; `snowFall`, the sheer rate of interrupts; `vignette`, the one spot an interrupt can land; `pixelDissolve`, the bit that vanishes when read. No swap was needed.
- **Page tags** are from the source bundle's page markers (`source/part10.md`), as PDF pages.
- **Build deviations (storyboard pass, 2026-12-12):**
  - `pixelate` (F10): the block size eases to 40 px, not 24 (24 read as a soft blur at full size), and it holds until cue s3 (15.20 s), not 14.40 s; the display copy pixelates from 13.24 s up to 36 px.
  - `pixelDissolve` (F24): this library's `progress` runs 0 = whole to 1 = gone, so the dissolve-out runs progress 0 → 1 (the plan's 1 → 0 assumed the opposite meaning).
  - `snowFall` (F13): density is set by an `opacity` ramp in and out (2,600 flakes, size 14), since the flake count is fixed per seed; the plan's "density ramping" is kept in effect.
  - `shatter` (F06): runs 26.72–28.64 s with time capped at 1.9 s; the layer is removed at the end of the window.
  - The countdown ring is the shared kit's (amber, with "pause and try"), not rose; the kit file is shared and was left alone.
  - F04's directory rows read "line N → jack X"; F11's instruction list (load/add/compare/branch/store) is labelled *sketch*.
  - F14: the bracket and the "interrupt" label on the pointer column are dropped (they cluttered it); the code card's ASM lines morph into the array without arrows.
  - F18: the brackets cover rows 0–2 (exceptions) and 20–21 (peripheral interrupts) only.
  - F20: the "isr() runs its swap" and "main resumes" captions sit under the cells (at the code margin they collided with the cells).
  - F25: the three purpose tags read *counter update* · *match 1: feeder timeout* · *match 2*, one row under the code card, with one *for example* label for the group (source: timer 3 serving several purposes, the feeder timeout on the first match register, bit 0 flagging a counter update).
  - F29: the switchboard replay is a compact layout (board, directory, flag, step words) rather than the full F04 panel.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 10.1 | pp. 141–142 |
| F02 | S0.2 | 10.1 (title) | p. 141 |
| F03 | S1.1 | 10.2 | p. 143 (refresher) |
| F04 | S2.1 | 10.3 | p. 143 |
| F05 | S2.2 | 10.3 | p. 143 |
| F06 | S3.1 | 10.4 | pp. 143–144 |
| F07 | S3.2 | 10.4 | p. 144 |
| F08 | S3.3 | 10.4 | p. 144 |
| F09 | S4.1 | 10.5 (stack sidebar) | pp. 145–147 |
| F10 | S4.2 | 10.5 (stack sidebar) | pp. 146–147 |
| F11 | S4.3 | 10.5 | p. 148 |
| F12 | S4.4 | 10.5 | p. 148 |
| F13 | S4.5 | 10.5 (latency sidebar; pause beat 1) | p. 148 |
| F14 | S5.1 | 10.6 | p. 149 |
| F15 | S5.2 | 10.6 | p. 149 |
| F16 | S5.3 | 10.6 | p. 149 |
| F17 | S5.4 | 10.6 | pp. 149–150 |
| F18 | S5.5 | 10.6 (pause beat 2) | p. 150 |
| F19 | S6.1 | 10.7 | p. 151 |
| F20 | S6.2 | 10.7 (reentrancy sidebar; pause beat 3) | p. 151 |
| F21 | S6.3 | 10.7 | p. 151 |
| F22 | S6.4 | 10.7 | pp. 151–152 |
| F23 | S7.1 | 10.8 (indirect-register sidebar) | pp. 152–153 |
| F24 | S7.2 | 10.8 (indirect-register sidebar) | p. 153 |
| F25 | S7.3 | 10.8 | pp. 154–155 |
| F26 | S8.1 | 10.9 | p. 155 |
| F27 | S8.2 | 10.9 | pp. 155–156 |
| F28 | S8.3 | 10.9 | p. 156 |
| F29 | S9.1 | 10.10 | p. 156 (and step 5, p. 143) |
| F30 | S10.1 | 10.11 | — |

Not used, as in the old outline: the 100 Hz worked example; the heap half of the stack sidebar and its RAM map; the source figure's pinout and its event-loop pseudo-code; the shadow-variable case beyond one caption; the rest of the return path and configuring interrupts (outside this range).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board and its loop, the switchboard, the stack column, the code card, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the loop's token frozen mid-lap, a notch cut where it stopped, a hop to a one-line handler and back | `glow` |
| S0-2 | a monster's shadow on the wall shrinking to the switchboard plug that casts it; the title written along its cord | — |
| S1-1 | three refresher tiles (register, pointer, loop) fused into one outline, *an interrupt* | — |
| S2-1 | one call put through on the switchboard in five numbered moves | — |
| S2-2 | a camera dolly along the five-slot rail (callback S2-1); a three-stop processor scale | — |
| S3-1 | a round trip that comes back, and a return path that shatters | `shatter` |
| S3-2 | a line hard-wired past the keys; two lamps at once, the fox answered first; rotary priority dials | — |
| S3-3 | a handler's time bar split in two by a bar dropped on top | — |
| S4-1 | frames dropping into the RAM column under a next-free-slot cursor | — |
| S4-2 | the global array's picture breaking into blocks; a return arrow following a corrupted address off the column | `pixelate` |
| S4-3 | the main code put on hold: PC needle and register tiles lifted into a frame with a hold lamp | — |
| S4-4 | a call lamp counting its blinks until answered, a longer count behind another handler | — |
| S4-5 | interrupts snowing onto one second's cycle bar; one flake grown into its 335-cycle cost; the bar filling to 49% | `snowFall` |
| S5-1 | one pointer tile (callback S1-1) cloned into a column; assembly lines morphing into an array | — |
| S5-2 | every unclaimed row's arrow converging on one default card; a frozen device versus a hitch in the loop | — |
| S5-3 | a name slid down the table until its letters line up; an address flown into an `AIC_SVR` slot before the enable unlocks | — |
| S5-4 | the array lifted off the code card and docked at address zero; a power-on read of entry 1 | — |
| S5-5 | a token hopping down the address column four bytes a hop, its hops counted | — |
| S6-1 | an iceberg of calls hidden under one call | — |
| S6-2 | a shared lilac cell overwritten under a frozen trace; the frame closing in on the one spot | `vignette` |
| S6-3 | tethers from each function to the shared state it touches; a wiper that leaves RAM as it was | — |
| S6-4 | the work (printf, the feeder) sliding out of the handler card into the main loop | — |
| S7-1 | the copy away from home: a dashed outline left on the register, the stale copy dropped back over the ISR's change | — |
| S7-2 | per-bit wires from SET and CLEAR that only carry a 1; the read bit dissolving | `pixelDissolve` |
| S7-3 | the party line: one line, four subscribers, each asked in turn | — |
| S8-1 | the switchboard's master key muting every lamp; the hard-wired NMI line (callback S3-2) going through | — |
| S8-2 | the interrupts-enabled line as a level trace under the code, going high too early | — |
| S8-3 | each disable keeping a miniature of the master key and setting the real one from it; S8-2's trace fixed (callback) | — |
| S9-1 | the hold played backwards (callback S4-3); the switchboard chain replayed at speed (callback S2-1) | — |
| S10-1 | the directory written line by line as each of five lamps lights; the board darkening to the chicken's lamp | — |
