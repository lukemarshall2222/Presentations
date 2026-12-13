# Wait for the Tick
### Setting up an interrupt properly (mask, configure, unmask, start), when an interrupt is worth its price, and how to do without one: polling, a system tick, timing that survives fenceposts, jitter and rollover, and a very small scheduler
*An explainer for the second half of Chapter 5, "Interrupts", of a book on embedded software design (`material/Making-Embedded-Systems-2e.pdf`, 2nd ed.), PDF pp. 157–168 (printed pp. 156–167): configuring an interrupt, when to use and avoid interrupts, the system tick, time-based events, a minimal scheduler and publish/subscribe. Code, register values and worked numbers are the old outline's (`products/purpose-built/OUTLINE.md`, Part 11, lines 3635–3986), with its Check notes applied (Appendix A). Production metadata only: the screen and voice never cite it.*

A rendered video (Remotion, 1920×1080) of 29 scenes that reuses the recorded voiceover in `deck/audio` (Clyde, `eleven_v4`, 29 files `F01.mp3` … `F29.mp3`, already final). It replaces the reveal.js deck's pictures, not its sound.
- **It is standalone.** It assumes no other video and no series. On screen there is no series line: the old "Purpose-Built · video 11 of 11" on the title card (F02) and the end card (F29) is dropped, and nothing says "part", "last time" or "as we saw". The screen never says "the book", "the chapter", "the author", "this section", a figure or a page number; tags like *[pp. 159–162]* are production notes only. The recorded voice refers only to "this video" (F02, F03), meaning itself (Appendix D).
- **No people beyond what the recorded voice already has.** The voice mentions "a person" who gets annoyed (F11), "someone" you interview and "people" (F28), and the "Me" and "you" of a knock-knock joke (F27). The person in F11 is a plain flat stick-figure icon; F28 draws no one (cards, a table icon, a mystery box, shapes); "Me" and "You" are only labels on two lifelines. The chicken and the fox are plain flat icons, the source's own characters. The ferris wheel has no riders and no operator figure: its booth is a box with a counter and levers.
- **Forward references are dropped** on screen. The voice makes none outside the video (the source's pointer to a later chapter on sleep is already a plain statement in F12).
- **Code, register values, timer arithmetic and worked numbers exactly as the old outline has them,** with its corrections applied: `(1<<28)`, not `(1<<2)`, for timer 2 (interrupt 28 in the source's own vector table); `NVIC_BASE` = `0xE000E100` and `ICER[0]` at `0xE000E180`; the timer's registers named by what the code's comments say (`DIER`, `CR1`), not "match control register"; `NVIC->ISER[0]` called the interrupt controller's enable, not a global one; counting n ticks waits between n − 1 and n ms; `TimePassed`, not `TimeSince`; `struct Task { … };` without the empty `typedef`. Anything drawn that is not from the source is labelled: *for example* for invented values (counter readings, register bits of other interrupts, `&eggTask`, the one-line `DelayMs(1)` comment), *illustration* for the ferris wheel, the height board, the lamp panel and the mystery box (Appendix A.12).
- **The voiceover is fixed.** Same 29 frames, same order, same words, same durations, same cue times, same pauses; nothing is re-recorded. Every animation step below is timed by a cue (*s2 (14.88 s)*) or by a word the narrator actually says, quoted as it appears in the recording's word list, with its start time (*on "masked." (14.56 s)*). Nothing is scheduled past a scene's recorded end.
- **Short gaps between scenes:** about 0.6 s (0.3 s of tail after the audio, no end holds).
- **Three pause beats** (S2.5, F08; S5.3, F15; S6.4, F20), found by the `<gap 4>` in their recorded voiceover. Each has the 4-second countdown ring in the top-right corner; the question stays still, nothing else moves during the gap, and nothing else sits in the top-right corner while the ring is up.
- **One animation per slide.** Each recorded frame is one slide, and its animation is written directly under it (*Animation, slide S2-3 · …*). The rules for those animations:
  - Each shows the idea the narration is on at that moment: where the processor leaves its place and comes back to it, what a pulse does to a handler that isn't built yet, how an address adds up, which bit a shift really sets, why one open switch stops the pulse, why a straight timeline stops being straight, how one pulse becomes a tick train, where the first tick falls when you start between two, how a counter comes round to zero, how a scheduler's cars arrive due or not. None is decoration.
  - No device is used twice. The exceptions are the five recurring elements below and the callbacks named as callbacks (S2-5 recalls S2-4's two switches; S6-2, S7-1 and S8-1 recall S4-2's main loop ring; S6-4 recalls S6-3's 16-bit wheel; S10-3 recalls S3-2's height board).
  - **The metaphor world of this video is a fairground ferris wheel:** the system tick is the wheel stepping one car at a time, each step one tick; the booth's counter is `gSystemTicks`; a counter that rolls over is a wheel coming round to car 0; a saved time is a tag clipped to the car at the platform, and the time passed is the arc of cars since; the scheduler is the wheel carrying tasks in its cars, each car stopping at the platform when it is due; a disabled task is a car chained shut; one slow task is a car that won't leave the platform and stalls the wheel; the rule for when an interrupt is worth it is the ride's "you must be this tall" board; the polling loop is the operator's round past the panel lamps; a masked interrupt has a tarp thrown over its gate, as a closed ride does; and a rainstorm is the power cut nobody plans for. Plain diagram motion (address arithmetic, register rows, two switches, the tick line, code highlighting, the sequence diagram) needs no metaphor. Nothing is borrowed from the other worlds of this series (a beehive, an orchestra, plumbing, a pharmacy, an archaeological dig, an airliner cockpit, a pipe organ, a pinball machine, a watermill, a telephone switchboard) or from the taken worlds of earlier videos.
  - Nothing repeats the signature devices of earlier videos: no conveyor (the papers in S9-1 fly along a channel, they don't ride a belt), staircase, lidded boxes, claim tickets, *VERIFIED* stamp, x-ray pass, exploded 3D view, split screen, card flip, onion skin, crumpling, label maker, torn-off calendar or sorting bins; and none of the devices of the standalone explainers of the same book's first two chapters (no device row, x-ray bar, sticky notes, dealt cards, map pins or rings). Pass and fail marks are the main idea of no slide; a red ✗ appears only where the voice says something fails (S2-1, S2-5, S6-1, S8-4, S10-2).
  - Restraint, after `REMOTION_GUIDE.md` §11: at most one moving idea at a time, and it moves only while the narration is on it. Every heavy effect runs for a few seconds, never a whole scene. Layout: the whole frame is used, lower half included; annotations sit outside cards; moving things never cross text; text is at least 24 px.
  - **The six heavy effects** (`@remotion/effects/<name>`) appear once each, for one meaning:
    - `lut` (S1-1): the vector table drawn as a grey ramp and graded through a lookup table, so that looking up one interrupt number lights exactly one row: a lookup table in colour for a lookup table in memory;
    - `flannel` (S2-3): a plaid tarp thrown over the timer's gate, as over a closed ride: the interrupt is masked;
    - `wave` (S3-1): the straight "x, then y" timeline rippling once interrupts cut into it, so that y no longer sits at a fixed place: determinism lost;
    - `tile` (S5-1): one millisecond's pulse repeated across the scope into a train: the system tick;
    - `rainFall` (S6-3): rain over the fairground and the wheel's lamps going out: "will there really be no power cut before then?";
    - `hue` (S9-1): identical gold papers from one press turned into three kinds of news: one kind is a scheduler, many kinds a message system.
  - Everything else is plain DOM and SVG motion (`spring`, `interpolate`, `evolvePath`, `interpolateColors`, a camera push-in or two). Parameters of the heavy effects are not yet checked (Appendix C).
  - **Mono rules:** ⇒ never ⟹; 1/2 never ½ (half a millisecond is written *0.5 ms*).

---

## 0. Production frame

| | |
|---|---|
| **Runtime** | 15:46.9 of recorded speech (946.91 s over 29 frames, including the three 4 s pauses), about **16:06** with ~0.65 s per scene for tails and gaps. 11 sections, 29 slides. |
| **Assumed audience** | A programmer who can read C (variables, functions, pointers, structs, `#define`, bitwise operators at least by name) and wants to write software for a microcontroller. Knows "a voltage is high or low"; has heard of an interrupt, and is reminded of its path in S1. |
| **Thesis** | An interrupt has to be set up in a fixed order: mask it, configure the peripheral, unmask it in the interrupt controller, start. It needs two enables, documented in two places, and the right bit. Then ask whether you needed it at all: interrupts are for time-critical work, rare events that are costly to check for, and short background tasks; they cost overhead, determinism, debuggability and portability. Much of the time a single system tick does the job: poll against it with `TimeNow` and `TimePassed`, count one extra tick for fenceposts and jitter, and write the measuring function so rollover can't fool it. For things that recur, a small cooperative scheduler on the tick runs polite periodic tasks: publish and subscribe in miniature. |
| **One-line answer** | Know the hardware well enough to hide it, and design the software so the hiding pays off. (The recorded last line, F29.) |

### Terminology (all already in the recorded voiceover; on screen each is named once, when it first appears)
- **Interrupt request (IRQ), context, vector table, interrupt service routine (ISR), return from interrupt** (`rti`, against a normal return, `rts`): the interrupt path, as a refresher (S1).
- **Fault exceptions** (set up for you) against **peripheral interrupts** (configured by you).
- **Memory-mapped registers; vendor header; NVIC** (the interrupt controller, voiced "N-vick"); **set-enable** (`ISER`) and **clear-enable** (`ICER`) registers; **masking**.
- **The timer's interrupt-enable register** (`TIM2->DIER`, bit 0) and **its control register** (`TIM2->CR1`): single-shot mode (`TIM_OPMODE_SINGLE`), counter enable (`TIM_CR1_CEN`).
- **Two switches:** the peripheral's enable and the interrupt controller's enable.
- **Background task, foreground (main loop); overhead; determinism; race; portability.**
- **Polling; idle loop; timeout.**
- **System tick; `DelayMs`; fenceposts; jitter.**
- **`TimeNow`, `TimePassed`, rollover, `tTime`, `TIME_MAX`.**
- **Time-based event.**
- **Scheduler, task, callback, periodic task, `SchedulerRun`, `SchedulerAddTask`; interrupt-level; cooperative** ("give control back quickly").
- **Publish and subscribe** (also called **observer**); **loose coupling; message system.**
- **Sequence diagram; asynchronous.**

### Notation on screen
- **Words in Figtree, code, registers and numbers in JetBrains Mono** (ligatures off). Hex as the source writes it (`0xE000E100`, `0x10000000`), grouped into nibbles only on a register row.
- **Register rows** are numbered from the right, bit 0 first. Bit 28 is labelled where it lights.
- **Times:** *ms*, *s*, *days*, *billion years*; half a millisecond is *0.5 ms*. Tick counts are plain integers. Large numbers with thin commas in captions (*65,535*), none in code (`65535`).
- **Steps** written with ⇒ (*mask ⇒ configure ⇒ unmask ⇒ start*), never ⟹.
- **Corrections** carry a small grey tag beside the code (*timer 2 is interrupt 28*; *corrected: `TimePassed`*; *`typedef` with no name dropped*). Grey captions are side notes.
- **Never more than ~4 lines of prose** on screen at once; lists build one item at a time.

### Spoken forms (as recorded)
- NVIC is said "N-vick"; IRQ "I-R-Q"; ISR "I-S-R". Hex values are spelled digit by digit ("hex E-zero-zero-zero-E-one-zero-zero").
- `DelayMs`, `TimeNow`, `TimePassed`, `SchedulerRun`, `SchedulerAddTask` are said "Delay M-S", "Time Now", "Time Passed", "Scheduler Run", "Scheduler Add Task". On screen they are written as code.
- See Appendix B.

### Visual language
- **The series palette and roles** (series outline § 11), fixed throughout:
  - **ground** #16181d; warm paper-white text #ebe7e0; dim #8b919c; hairlines #343a46;
  - **blue** #6aa9ff: software you write: C code, the main loop, the scheduler loop, callers, the press;
  - **teal** #5ec4b6: interfaces: the vendor header's name over an address, the callback pointer, the task interface levers, the publish channel;
  - **slate** #9aa3b5 bodies with **copper** #e08a5b pins and traces: hardware: the board, the timer, the button, the chip, the feeder; also the wheel's cars and booth;
  - **lilac** #b39dff: registers and bits: `ISER`, `ICER`, `DIER`, status bits, the tick counter, the lamp panel;
  - **gold** #ffbf5e: signals and time: the timer's dial and count, the tick train, the tick line, the fence posts, ranges in ms, the wheel's rim and spokes, the countdown ring;
  - **rose** #ee8fd8: interrupts and events: IRQ lines, the ISR card, the fox bell, the moo;
  - **green** #5fd99a / **red** #ff6b6b: results, always with a word, ✓ or ✗, never colour alone.
- **One added colour, for the metaphor world only:** **lamp cream** #f3e3b5 for the ferris wheel's bulbs, meaning "the power is on"; the bulbs go dark only in S6-3.
- **Drawing:** flat vector icons with thin outlines; no textures (the flannel tarp in S2-3 has its texture for its few seconds only), no logos, no faces. Chips and boards are generic.
- **The ground stays calm.** Cards are rounded; the camera moves only where a slide's animation says so.

### Recurring elements
1. **The board.** A slate microcontroller with copper pins (recurring through the video). Hanging off it: a gold timer dial labelled `TIM2`, a button with a small fox tag, a feeder with a hatch and a flat chicken icon beside it, and (from S8-1) a red LED by a nest with an egg. A small code card sits on the board where its handler or loop is shown. In S0-1, S0-2, S2-1, S2-3 (inset), S2-5 (inset), S4-2, S6-1, S7-1, S8-1.
2. **The register row.** A row of lilac bit cells (32, or 8 for `DIER`), numbered from the right; set bits filled. In S2-3, S2-4, S2-5 and S10-3.
3. **The main loop ring.** A blue ring with a token going round it and check stations on it. Born in S4-2; called back in S6-1 (clamped), S6-2, S7-1 and S8-1.
4. **The wheel** (*illustration*). A flat ferris wheel: gold rim and spokes, twelve slate cars, a boarding platform at the bottom, a slate booth with a lilac counter display, cream bulbs on the rim. It moves only in steps of one car, and each step is one tick. In S0-2 (title), S5-1, S6-2, S6-3 (three sizes), S6-4, S8-1 to S8-4 and S10-3.
5. **The countdown ring.** Gold, top-right, empties over exactly 4 s, on the three pause beats only.

### Running examples (all from the source)
- **The chicken feeder:** a fox button, a feeder, and timer 2 (`TIM2`) whose interrupt handler sets `gFeedChicken = TRUE`; later the feed timer becomes a time-based event (`lastFoodTime`, `CHICKEN_FEED_TIMEOUT`) and an egg check blinks a red light.
- **Timer 2's interrupt setup:** `NVIC->ICER[0] = (1<<28);` ⇒ `TIM2->DIER |= 0x01;` and `TIM2->CR1 |= TIM_OPMODE_SINGLE;` ⇒ `NVIC->ISER[0] = (1<<28);` ⇒ `TIM2->CR1 |= TIM_CR1_CEN;`.
- **The 1 ms tick** counting into `gSystemTicks`, with `DelayMs`, `TimeNow`, `TimePassed`.
- **The fence:** 100 m long, a post every 10 m: eleven posts.
- **The scheduler:** `struct Task`, its interface, `SchedulerRun`, `SchedulerAddTask`, a once-a-second loop.

### Pause beats (4 s countdown ring each)
1. **S2.5, the timer expires, masked** (F08). *The timer's switch is on and it's counting; the controller's switch is still off from the masking step. The timer expires now. Does `TIM2_IRQHandler` run?* *(No. The timer asked, but the controller was still masking it. Nothing runs, and no grain drops. The last two lines fix it: `NVIC->ISER[0] = (1<<28);` unmasks it, `TIM2->CR1 |= TIM_CR1_CEN;` starts the timer; the next expiry reaches the handler. Mask, configure, unmask, start.)*
2. **S5.3, five ticks from half-way** (F15). *`DelayMs(5)` is called half-way between two ticks and counts five ticks. How long does it really wait?* *(4.5 ms. The first tick comes after only 0.5 ms, so it is short by 0.5 ms. Counting six waits 5.5 ms: at least five. Counting n ticks gives between n − 1 and n ms; count one extra for at least n.)*
3. **S6.4, after the rollover** (F20). *A 16-bit counter, so `TIME_MAX` is 65,535. `since` was saved at 65,530, and now reads 5. What does `TimePassed` return?* *(11. 5 is not at least 65,530, so it takes the rollover branch: 1 + 65,535 − 65,530 = 6, and 5 + 6 = 11. Count them: five to the top, one to wrap, five more. With an unsigned type, plain `now - since` gives 11 too.)*

---

## S0. Cold open (~0.8 min) *[pp. 157–158]*

**S0.1: One timer, one fed chicken**
- A small board with one job, feeding a chicken: a fox button, a feeder, and timer 2, which says when it's time to feed.
- The timer runs out and raises an interrupt; the handler sets one flag (`gFeedChicken = TRUE`); the main loop sees it and grain drops.
- It took registers in two parts of the manual, a handler, a vector table entry and a shared flag.

*Voiceover (recorded, F01, 33.68 s; cues s1 11.92 · s2 14.88 · s3 20.72):*
> Here's a small board with one job: feeding a chicken. A button, in case a fox shows up. A feeder. And a timer, timer 2, that says when it's time to feed. {s1} The timer runs out, and raises an interrupt. {s2} The processor runs the timer's interrupt handler, which sets one flag: feed the chicken. {s3} The main loop sees the flag, and grain drops. One timer, one interrupt, one fed chicken. It took registers in two parts of the manual, a handler, a vector table entry, and a shared flag.

*Animation, slide S0-1 · One timer, one fed chicken*
- On "board" (0.88 s) the board (recurring 1) sets centre, slate with copper pins; on "chicken." (3.28 s) the flat chicken icon stands at its right. On "button," (4.32 s) a button hangs off a copper trace and on "fox" (5.44 s) takes its small fox tag; on "feeder." (6.80 s) the feeder with its closed hatch, over the chicken. On "timer," (7.92 s) a gold dial on a pin at the left, and on "2," (9.12 s) its label `TIM2`; on "feed." (11.04 s) the dial's gold sector stands full.
- **The device: the timer's dial emptying into one fall of grain.** s1 (11.92 s): the gold sector sweeps down like a clock hand running out and reaches zero on "out," (12.72 s); on "interrupt." (14.12 s) a rose line lights from the dial's pin into the board.
- s2 (14.88 s): on "handler," (17.04 s) a rose card `TIM2_IRQHandler` lights on the board's small code card; on "flag:" (18.48 s) a lilac pennant flips up beside it, `gFeedChicken = TRUE`.
- s3 (20.72 s): on "loop" (21.20 s) a blue arrow runs round the board's core and passes the pennant; on "grain" (22.56 s) the hatch opens and gold grain falls by the chicken, and the pennant drops back down.
- The bill, one item per phrase, each a small outline drawn round the piece on the board and a numbered chip along the bottom edge: on "registers" (28.04 s) two manual tabs slide out of the board's edge, *peripheral pages* · *interrupt pages* (1); on "handler," (30.48 s) the rose card (2); on "vector" (31.12 s) a one-row table under the board, *vector table: `TIM2_IRQHandler`* (3); on "shared" (32.64 s) the pennant (4). Nothing moves after.

**S0.2: Should this be an interrupt?**
- All that interrupt is for is waiting for time to pass.
- So should it be an interrupt at all? This video sets one up properly, then asks whether you should have.
- The title: *Wait for the Tick*.

*Voiceover (recorded, F02, 13.92 s; cues s1 2.56 · s2 12.72):*
> But look at what that interrupt is for. {s1} It waits for time to pass. That's all. So should it be an interrupt at all? This video sets one up properly, then asks whether you should have. {s2} Wait for the Tick.

*Animation, slide S0-2 · Should this be an interrupt?*
- On "interrupt" (0.96 s) the rose line from S0-1's timer pulses once more, the rest of the board dimmed.
- **The device: the rose line drained of its colour.** s1 (2.56 s): on "waits" (2.80 s) the dial's gold sector refills and slowly runs down again; on "pass." (3.84 s) the rose drains out of the line from end to end, leaving it grey: all it ever carried was "time passed". On "all." (4.92 s) a caption under it, *it only waits*. On "interrupt" (6.64 s) a large *?* hangs over the grey line.
- On "properly," (9.52 s) a small two-step strip sets under the board: *1 · set it up properly* lights; on "should" (11.52 s) *2 · should you have?* lights beside it, with the *?* sliding down onto it.
- s2 (12.72 s): on "Wait" (12.72 s) the board slides down-left and shrinks; the title *Wait for the Tick* sets across the upper half, with the wheel (recurring 4, *illustration*) small behind it at right. On "Tick." (13.36 s) the wheel steps exactly one car, its first tick. No series line.

---

## S1. The interrupt path (~0.8 min) *[p. 157]*

**S1.1: The interrupt path**
- The main loop is running. The chicken presses the button: an interrupt request (IRQ) reaches the processor.
- It saves its context (the registers it was using), looks up the handler's address in the vector table, and runs the interrupt service routine (ISR): one line that sets the flag.
- It restores the context with a return from interrupt, not a normal return, and the main loop picks up exactly where it stopped; if the compiler doesn't make you mark the handler, it adds that return for you.
- Request, save, look up, handle, restore. This video is about what comes before step one, and when to skip the whole path.

*Voiceover (recorded, F03, 47.84 s; cues s1 4.72 · s2 11.12 · s3 15.20 · s4 18.16 · s5 24.72):*
> First, a quick map of an interrupt. The main loop is running. {s1} The chicken presses the button, and an interrupt request, an I-R-Q, reaches the processor. {s2} The processor saves its context: the registers it was using. {s3} It looks up the handler's address in the vector table. {s4} It runs the interrupt service routine, the I-S-R: here, one line that sets the flag. {s5} Then it restores the context, with a return from interrupt rather than a normal return, and the main loop picks up exactly where it stopped. If your compiler doesn't make you mark the handler, it adds that return for you. Request, save, look up, handle, restore. This video is about what comes before step one, and when to skip the whole path.

*Animation, slide S1-1 · The interrupt path*
- On "map" (1.20 s) a blue oval track fills the upper half; on "running." (4.04 s) a blue token runs round it: the main loop.
- **The device: a detour off the main loop and back to a bookmark.** s1 (4.72 s): on "presses" (5.20 s) the chicken icon at lower left presses the button; on "request," (7.48 s) a rose arrow runs from the button to the track; on "processor." (10.24 s) the token halts, plants a small blue bookmark flag where it stopped, and turns off onto a rose side loop that bulges down from the track.
- s2 (11.12 s): on "saves" (11.92 s) four lilac cells lift off the token and stack into a slate pile at station 2, *context saved*; on "registers" (13.72 s) the cells take labels `R0`–`R3` (*for example*).
- s3 (15.2 s): on "looks" (15.36 s) station 3 opens a tall vector table, one row per interrupt number, each row a step of grey. **`lut`, the video's only one:** on "vector" (16.96 s) the table layer is graded through a lookup table for about 1.5 s: every grey maps to near-black except the requested row's, which maps to rose, and that row reads *button's handler: address*. The table stays in its plain drawn state after.
- s4 (18.16 s): on "runs" (18.40 s) the token reaches a rose ISR card at station 4; on "line" (22.88 s) one line types on it, `flag = TRUE;` (*for example*), and on "flag." (23.76 s) a lilac pennant flips up beside the card.
- s5 (24.72 s): on "restores" (25.36 s) the slate pile unstacks back onto the token; on "interrupt" (27.60 s) station 5 shows `rti` *return from interrupt*, and on "normal" (28.80 s) a struck-through `rts` *normal return* beside it. On "picks" (30.88 s) the token rejoins the track exactly at its bookmark, which lifts away, and runs on. On "compiler" (33.52 s) a thin teal bracket wraps the ISR card with `rti` tucked at its end, *added for you*. Then the five stations number in turn: on "Request," (38.08 s) 1, "save," (39.04 s) 2, "look" (39.84 s) 3, "handle," (40.88 s) 4, "restore." (41.44 s) 5. On "before" (44.56 s) a dashed empty station 0 appears ahead of station 1, *set it up*; on "skip" (46.56 s) a dashed chord crosses the track, bypassing the whole side loop.

---

## S2. Mask, set up, unmask (~3.1 min) *[pp. 157–158]*

**S2.1: Turn it off first**
- Fault exceptions are set up for you; most peripheral interrupts you configure yourself.
- The first step is odd: turn the interrupt off. Power-up already disabled it, but if it's somehow on, it could fire halfway through your setup, into a handler that isn't ready. That's a crash.
- So step one: disable it, before anything else.

*Voiceover (recorded, F04, 23.60 s; cues s1 5.44 · s2 12.48 · s3 20.08):*
> Fault exceptions are set up for you. Most peripheral interrupts you configure yourself. {s1} The first step is odd: turn the interrupt off. Power-up already disabled it, so why bother? {s2} Because if it's somehow on, it could fire halfway through your setup, into a handler that isn't ready. That's a crash. {s3} So step one: disable it, before anything else.

*Animation, slide S2-1 · Turn it off first*
- On "Fault" (0.00 s) a small grey tag at the upper left, *fault exceptions: set up for you*. On "peripheral" (2.64 s) the board's timer (recurring 1) on the left with a dashed rose line across to the processor on the right; on "configure" (3.84 s) a tag over it, *peripheral interrupts: you configure them*.
- On "off." (8.40 s) a small gate appears on the line, standing open; on "Power-up" (9.28 s) the line dims, *off at power-up*. **The device: a pulse into a handler still being built.** On "bother?" (11.52 s) a handler card starts building on the processor side, line by line, its lower half still a dashed outline.
- s2 (12.48 s): on "somehow" (13.16 s) the line relights rose; on "fire" (14.76 s) a rose pulse leaves the timer, and on "halfway" (15.04 s) it is half-way along the line while the card is still half-built; on "ready." (18.00 s) the pulse hits the dashed half; on "crash." (19.12 s) the unbuilt half falls apart, red ✗ *crash*.
- s3 (20.08 s): on "So" (20.08 s) the scene rewinds to before the pulse; on "disable" (21.44 s) the gate swings shut on the line with a click, *step 1: disable*; on "before" (22.24 s) the card finishes building behind the shut gate.

**S2.2: One line, taken apart**
- Interrupt setup uses memory-mapped registers; vendors ship a header so you don't write raw addresses. Take one line apart: `NVIC->ICER[0] = (1<<28);`.
- `NVIC`, the interrupt controller, is a pointer: `0xE000E000` + `0x100` = `0xE000E100`, cast to a pointer to a struct:
  ```c
  #define SCS_BASE   (0xE000E000UL)                 /*!< System Control Space Base Addr */
  #define NVIC_BASE  (SCS_BASE + 0x0100UL)          /*!< NVIC Base Address */
  #define NVIC       ((NVIC_Type *) NVIC_BASE)      /*!< NVIC configuration struct */
  ```
- The struct lays the registers out in order: eight set-enable words (32 bytes), twenty-four reserved words (96 bytes), then the clear-enable words:
  ```c
  typedef struct {
    __IO uint32_t ISER[8];        /*!< Offset: 0x000 Interrupt Set Enable Register */
         uint32_t RESERVED0[24];
    __IO uint32_t ICER[8];        /*!< Offset: 0x080 Interrupt Clear Enable Register */
    …
  } NVIC_Type;
  ```
- 0x20 + 0x60 = 0x80, as the comment says, so `ICER[0]` is at `0xE000E180`. A header turns an address into a name; with no header, you can build the struct from the manual.

*Voiceover (recorded, F05, 59.04 s; cues s1 8.80 · s2 30.40 · s3 41.68 · s4 52.64):*
> Interrupts are set up through memory-mapped registers, and vendors ship a header so you don't write raw addresses. Take one line apart. {s1} N-vick, the interrupt controller, is a pointer: hex E-zero-zero-zero-E-zero-zero-zero, plus hex one-zero-zero, is hex E-zero-zero-zero-E-one-zero-zero, cast to a pointer to a struct. {s2} The struct lays the registers out in order: eight set-enable words, thirty-two bytes; twenty-four reserved words, ninety-six bytes; then the clear-enable words. {s3} Thirty-two plus ninety-six is hex eight-zero, as the comment says. So the first clear-enable word is at hex E-zero-zero-zero-E-one-eight-zero. {s4} A header turns an address into a name. And if no one wrote one for you, you can build this struct from the manual.

*Animation, slide S2-2 · One line, taken apart*
- On "memory-mapped" (1.44 s) a long memory tape runs across the lower half of the frame, lilac, with address ticks. On "header" (4.08 s) a code card sets at the top, `NVIC->ICER[0] = (1<<28);` (lilac gutter); on "apart." (7.76 s) the line separates into three pieces with gaps between, `NVIC` · `->ICER[0]` · `= (1<<28);`.
- **The device: the address computed and laid out along a memory tape.** s1 (8.8 s): on "N-vick," (8.80 s) `NVIC` unfolds downwards into the three `#define`s. On "E-zero-zero-zero-E-zero-zero-zero," (12.64 s) `(0xE000E000UL)` lights; on "plus" (18.52 s) `+ 0x0100UL` lights; on "E-zero-zero-zero-E-one-zero-zero," (22.32 s) their sum, `0xE000E100`, drops onto the tape as a pin at that address. On "cast" (28.04 s) `((NVIC_Type *) NVIC_BASE)` wraps the number, and a teal arrow runs from the name `NVIC` to the pin.
- s2 (30.4 s): on "struct" (30.72 s) the `NVIC_Type` card sets at the right. On "eight" (33.24 s) eight lilac words `ISER[0..7]` lay end to end along the tape from the pin; on "thirty-two" (34.84 s) a gold bracket under them, `0x20`. On "twenty-four" (36.24 s) a grey block `RESERVED0[24]` lays down next to them; on "ninety-six" (38.00 s) its bracket, `0x60`. On "clear-enable" (39.92 s) the first `ICER` word lands after it.
- s3 (41.68 s): on "Thirty-two" (41.68 s) the two brackets slide together and add: `0x20 + 0x60 = 0x80`; on "comment" (45.12 s) the struct card's `Offset: 0x080` underlines. On "E-zero-zero-zero-E-one-eight-zero." (48.96 s) a second pin drops at `ICER[0]`: `0xE000E180`.
- s4 (52.64 s): on "name." (54.56 s) the name `NVIC->ICER[0]` slides down from the code card and sits over its pin on the tape; on "build" (57.44 s) a grey caption under the struct card, *no header? write this struct yourself from the manual*.

**S2.3: Set, clear, and the right bit**
- Every interrupt has two bits: one in a set-enable register, one in a clear-enable register. Writing a 1 to the clear bit disables it: that's masking.
- Which bit? Not 2, for timer 2: the bit is the interrupt's number, and this processor's vector table lists timer 2 as interrupt 28. So `(1<<28)`, `0x10000000`:
  ```c
  NVIC->ICER[0] = (1<<28); // disable timer 2 interrupt
  ```
- Writing zeros does nothing, so you can't switch off another interrupt by accident.

*Voiceover (recorded, F06, 38.00 s; cues s1 11.92 · s2 15.52 · s3 33.48):*
> Every interrupt here has two bits: one in a set-enable register, one in a clear-enable register. Writing a 1 to the clear bit disables it. That's called masking. {s1} Timer 2's bit goes in, and its interrupt is masked. {s2} But which bit? It's tempting to shift by two, for timer 2. But the bit is the interrupt's number, and this processor's vector table lists timer 2 as interrupt 28. So shift by 28: hex one-zero-zero-zero-zero-zero-zero-zero. {s3} Writing zeros does nothing, so you can't switch off another interrupt by accident.

*Animation, slide S2-3 · Set, clear, and the right bit*
- On "set-enable" (3.40 s) a 32-cell register row (recurring 2) sets in the upper half, `ISER[0]`, *write 1 to enable*; two of its cells are already set (bits 5 and 11, *for example*: other interrupts in use). On "clear-enable" (5.60 s) a second row under it, `ICER[0]`, *write 1 to disable*. On "1" (7.76 s) a lilac 1 hovers over the clear row; on "masking." (10.88 s) the word *masking* sets beside it.
- s1 (11.92 s): on "bit" (12.68 s) the 1 drops into bit 28 of `ICER[0]`. **`flannel`, the video's only one:** a small inset of the board (recurring 1) at the lower right shows the timer's rose gate; on "masked." (14.56 s) a plaid tarp drops over the gate, as over a closed ride, textured by `flannel` for about 2 s, then settles into a plain lilac cover tagged *masked*.
- **The device: one bit walked to its true place.** s2 (15.52 s): on "which" (15.68 s) the 1 lifts back out of bit 28. On "tempting" (17.16 s) a 1 starts at bit 0 of the clear row and slides left; on "two," (18.24 s) it stops at bit 2, under a faded code line `(1<<2)`. On "number," (21.68 s) a strip of the vector table slides in above the rows; on "28." (25.92 s) its row `TIM2_IRQHandler, // 28` lights and the `2` in `(1<<2)` strikes through, with a grey tag *timer 2 is interrupt 28*. On "shift" (27.28 s) the 1 slides on from bit 2 to bit 28, a small counter beside it running 2 … 28; on "one-zero-zero-zero-zero-zero-zero-zero." (29.36 s) the row groups into nibbles and reads `0x10000000`, and the code line becomes `NVIC->ICER[0] = (1<<28);`.
- s3 (33.48 s): on "zeros" (33.76 s) a 0 lands in each of the other 31 cells of `ICER[0]`, a sweep from right to left; on "another" (36.32 s) bits 5 and 11 of `ISER[0]` above them stay set, untouched.

**S2.4: Two switches**
- Next, the peripheral. The path from the timer to the processor has two switches.
- The timer's interrupt-enable register: set bit 0, and the timer asks for an interrupt when it expires. That's the first switch. Its control register gets single-shot mode: count once, then stop.
  ```c
  TIM2->DIER |= 0x01;               // interrupt definition reg, on update
  TIM2->CR1  |= TIM_OPMODE_SINGLE;  // stop incrementing after it expires
  ```
- That doesn't turn the interrupt on. Many processors have a second switch, in the interrupt controller, documented in a different part of the manual. Both have to be on.

*Voiceover (recorded, F07, 28.96 s; cues s1 5.28 · s2 14.00 · s3 18.80):*
> Next, the peripheral. Picture the path from the timer to the processor. {s1} The timer's interrupt-enable register: set bit 0, and the timer asks for an interrupt when it expires. That's the first switch. {s2} Its control register gets single-shot mode: count once, then stop. {s3} But that doesn't turn the interrupt on. Many processors have a second switch, in the interrupt controller, documented in a different part of the manual. Both have to be on.

*Animation, slide S2-4 · Two switches*
- On "peripheral." (0.80 s) the timer block sets at the left; on "path" (2.56 s) a copper path draws from it to a processor block at the right, with two open switch gaps along it, A and B.
- **The device: two switches in series, each from a different part of the manual.** s1 (5.28 s): on "interrupt-enable" (6.08 s) switch A takes its label `TIM2->DIER`; on "bit" (8.08 s) the first line types on a code card below, and an 8-cell register row (recurring 2) beside it sets bit 0; on "expires." (11.12 s) switch A closes; on "first" (12.72 s) its tag, *switch 1: the peripheral*.
- s2 (14.0 s): on "control" (14.36 s) the second line types, `TIM2->CR1 |= TIM_OPMODE_SINGLE;`; on "single-shot" (15.44 s) a small gold trace by the timer climbs once, and on "stop." (17.92 s) it holds flat, *count once, then stop*.
- s3 (18.8 s): on "doesn't" (19.20 s) a rose pulse leaves the timer, passes closed switch A and stops at open switch B. On "second" (22.48 s) switch B takes its label, *switch 2: the interrupt controller* (`NVIC->ISER[0]`, bit 28). On "manual." (26.56 s) two manual tabs drop from the top edge, *peripheral pages* over A and *interrupt pages* over B; on "Both" (27.52 s) both switch symbols outline. Switch B stays open.

**S2.5: Pause: the timer expires, masked**
- The timer's switch is on and it's counting; the controller's switch is still off, from the masking step. Pause beat: the timer expires now. Does its handler run?
- No: the timer asked, but the controller was still masking it. Nothing runs, and no grain drops.
- The last two lines fix it, and the next expiry reaches the handler:
  ```c
  NVIC->ISER[0] = (1<<28);       // enable timer 2 interrupt
  TIM2->CR1    |= TIM_CR1_CEN;  // start the timer counting
  ```
- Mask, configure, unmask, start.

*Voiceover (recorded, F08, 38.76 s; cues s1 15.80 · s2 15.80 · s3 23.48 · s4 32.52; gap 11.81–15.80 s):*
> Here's where things stand. The timer's switch is on, and it's counting. The controller's switch is still off, from the masking step. The timer expires now. Does its handler run? {s1} `<gap 4>` {s2} No. The timer asked, but the controller was still masking it. Nothing runs, and no grain drops. {s3} The last two lines fix that: set bit 28 in the set-enable register to unmask it, and set the counter-enable bit to start the timer. {s4} Now the next expiry reaches the handler. Mask, configure, unmask, start.

*Animation, slide S2-5 · Pause: the timer expires, masked*
- S2-4's path returns (callback). On "switch" (2.29 s) switch A shows closed; on "counting." (3.72 s) a small gold scope panel above the timer shows its count climbing towards a limit line. On "controller's" (4.88 s) switch B shows open, with its lilac *masked* cover from S2-3. On "expires" (8.88 s) the count stands just under the limit; on "run?" (11.28 s) the question sets in the upper left, *The timer expires now. Does `TIM2_IRQHandler` run?*, and the board inset (recurring 1) shows the dark ISR card and the closed feeder hatch.
- The countdown ring (recurring 5) runs from 11.81 s to 15.80 s in the top-right corner; everything else is still.
- **The device: a pulse that stops at the open switch.** s2 (15.804 s): on "No." (15.80 s) the count touches the limit and a rose pulse runs from the timer through A and stops dead at B. On "masking" (19.32 s) B's cover pulses once; on "Nothing" (20.36 s) the ISR card stays dark, red ✗ *not called*; on "grain" (21.80 s) the hatch stays shut.
- s3 (23.484 s): on "lines" (24.12 s) the code card opens two empty lines; on "28" (26.20 s) `NVIC->ISER[0] = (1<<28);` types and bit 28 of an `ISER[0]` row sets; on "unmask" (28.44 s) the cover slides off B and B closes. On "counter-enable" (30.04 s) `TIM2->CR1 |= TIM_CR1_CEN;` types; on "start" (31.16 s) the count drops to zero and climbs again.
- s4 (32.524 s): on "expiry" (33.48 s) the count reaches the limit and the pulse runs through A and B into the ISR card, which lights rose; grain falls. A four-step strip builds along the bottom: on "Mask," (35.60 s) *mask*, on "configure," (36.60 s) *⇒ configure*, on "unmask," (37.00 s) *⇒ unmask*, on "start." (37.96 s) *⇒ start*.

---

## S3. When to use interrupts (~1.3 min) *[pp. 158–159]*

**S3.1: Their power, and their price**
- When is an interrupt the right tool? A buffer that needs filling or emptying, like a serial port's: the interrupt is a background task that feeds it while the main loop uses the data. An input that must be handled fast. An event whose checking would steal time from other work.
- The costs: overhead each time, and it adds up. Determinism: without interrupts you can say "once x happens, y happens"; with them you can't.
- The code stops being linear, so debugging is harder, and races that depend on exact timing are very hard to find. The setup is compiler- and processor-specific, so it's less portable. That's the price of a background task you can't see.

*Voiceover (recorded, F09, 47.04 s; cues s1 3.20 · s2 12.32 · s3 18.80 · s4 31.68):*
> So when is an interrupt the right tool? {s1} When a buffer needs filling or emptying, like a serial port's: the interrupt is a background task that feeds it while the main loop uses the data. {s2} When an input must be handled fast. And when checking for an event would steal time from other work. {s3} But interrupts cost something. Overhead each time, and it adds up. And determinism: without interrupts you can say, once x happens, y happens. With them, you can't. {s4} The code stops being linear, so debugging is harder, and races that depend on exact timing are very hard to find. And the setup is compiler- and processor-specific, so it's less portable. That's the price of a background task you can't see.

*Animation, slide S3-1 · Their power, and their price*
- On "right" (1.92 s) two column heads set, *reach for an interrupt* (left, green ✓) and *what it costs* (right, red ✗), with the lower two thirds left empty.
- **The device: a ring buffer filled from behind, and a timeline that won't hold still.** s1 (3.2 s): on "buffer" (3.44 s) a ring of eight slots sets in the left column; on "serial" (5.92 s) a copper serial line runs into it. On "background" (8.48 s) rose bytes drop into the slots one by one at the ring's back, the ISR's side; on "main" (10.48 s) a blue reader takes them out at the front as the ring turns.
- s2 (12.32 s): on "fast." (13.92 s) a button on a short line with a rose stopwatch under the ring, *must react fast*; on "checking" (15.44 s) a small blue loop that keeps stopping to look, *checking would steal time*.
- s3 (18.8 s): on "cost" (19.68 s) the right column wakes. On "Overhead" (20.96 s) small rose blocks stack one per interrupt, and on "adds" (22.84 s) the stack climbs faster. On "determinism:" (24.08 s) a straight blue timeline under it; on "x" (27.68 s) a mark *x* at its left end, and on "y" (28.56 s) a mark *y* a fixed distance along. **`wave`, the video's only one:** on "With" (29.84 s) rose slivers cut into the line and the line's layer ripples for about 2 s, so that *y* sways back and forth along it; on "can't." (30.84 s) *y*'s label becomes *y?* and the ripple settles.
- s4 (31.68 s): on "linear," (32.88 s) the timeline breaks into pieces with rose slivers between them. On "races" (35.44 s) a blue arrow and a rose arrow reach one small variable box at the same instant, and a red spark marks the box, *race*. On "portable." (42.96 s) a small code card's register lines turn red as the chip outline under it swaps for a different one, *less portable*. On "price" (44.48 s) the right column's frame closes round all four costs.

**S3.2: Save them for their special power**
- Interrupts can cost more to build and maintain than another solution, so save them for their special power: the system is time-critical; an event is expensive to check for, and rare; or a short background task makes the system run more smoothly.
- If it's none of these, try it without an interrupt first.
- The feed timer: feeding a chicken isn't time-critical, it's cheap to check, and it runs on a schedule. None of the three fits.

*Voiceover (recorded, F10, 28.80 s; cues s1 6.64 · s2 8.88 · s3 12.32 · s4 20.08):*
> Interrupts can cost more to build and maintain than another solution. So save them for their special power. {s1} The system is time-critical. {s2} Or an event is expensive to check for, and rare. {s3} Or a short background task makes the system run more smoothly. If it's none of these, try it without an interrupt first. {s4} Now hold up the feed timer. Feeding a chicken isn't time-critical, it's cheap to check, and it runs on a schedule. None of the three fits.

*Animation, slide S3-2 · Save them for their special power*
- On "build" (1.60 s) two gold bars at the top: *build and maintain: interrupt* runs longer than *another solution*. On "special" (5.52 s) a fairground sign board stands up at centre (*illustration*): *to ride as an interrupt, reach one mark*, with three empty marks up its post.
- **The device: the ride's "you must be this tall" board.** s1 (6.64 s): on "time-critical." (7.52 s) the first mark lights rose, *time-critical*.
- s2 (8.88 s): on "expensive" (9.96 s) the second mark, *expensive to check*, and on "rare." (11.52 s) it completes, *… and rare*.
- s3 (12.32 s): on "background" (13.12 s) the third mark, *a short background task that smooths things out*. On "without" (17.92 s) a grey caption under the board, *none of these? try it without an interrupt first*.
- s4 (20.08 s): on "feed" (21.04 s) the board's gold timer dial (recurring 1) steps up to the post. On "time-critical," (23.56 s) mark 1 stays dark beside it; on "cheap" (24.84 s) mark 2 stays dark; on "schedule." (26.32 s) mark 3 stays dark. On "None" (27.36 s) the dial steps back off, *not this ride*.

---

## S4. Polling (~1.1 min) *[p. 159]*

**S4.1: Are you done yet?**
- Some needs can be met in hardware, like a faster processor; the rest you solve in software, and the simplest way is polling.
- Ask a person "are you done yet?" five times and they'll get annoyed; ask a peripheral five thousand times and it doesn't mind.
- Polling costs processor time, even when nothing happens; but in an idle loop, that time is free anyway.

*Voiceover (recorded, F11, 25.76 s; cues s1 8.88 · s2 13.80 · s3 19.20):*
> Some needs can be met in hardware, like a faster processor. The rest you solve in software, and the simplest way is polling. {s1} Ask a person 'are you done yet?' five times, and they'll get annoyed. {s2} Ask a peripheral five thousand times, and it doesn't mind. That's polling. {s3} It costs processor time, even when nothing happens. But in an idle loop, that time is free anyway.

*Animation, slide S4-1 · Are you done yet?*
- On "hardware," (1.64 s) a slate chip at the top left swaps for a larger one, *a faster processor*; on "software," (5.72 s) a small blue code card beside it; on "polling." (7.76 s) the word *polling* sets between them.
- **The device: the same question asked until only one side tires.** s1 (8.88 s): on "person" (9.40 s) a plain flat stick figure at the lower left; on "done" (10.36 s) blue *done yet?* bubbles start arriving at it from the left edge; on "five" (11.16 s) a tally beside it counts 1 … 5; on "annoyed." (12.56 s) the figure's outline turns red, a small jagged mark over it.
- s2 (13.8 s): on "peripheral" (14.16 s) a slate chip at the lower right with a lilac status bit; on "thousand" (15.12 s) the bubbles arrive at it far faster, its tally racing up to 5,000, each one a read of the bit (*not yet*); on "mind." (16.72 s) the chip's outline stays calm, and the bit flips to 1, *done*. On "polling." (18.16 s) the tally takes the label *polling*.
- s3 (19.2 s): on "costs" (19.36 s) a gold time bar across the bottom with small blue polling ticks along it; on "nothing" (21.44 s) a dim line *no event* under the ticks; on "idle" (23.20 s) the bar's background turns grey, *idle loop: going round anyway*; on "free" (24.72 s) the ticks in the grey stretch lose their cost marks.

**S4.2: The idle loop**
- In the chicken system the fox button and feed timer were interrupts sending events to the main loop. If that's all the system does, make them checks in the loop: each time round, read a status bit. Fox button pressed? Time to feed? Hardware finished?
- When you poll hardware, add a timeout, in case you missed the event or the hardware never got the command.
- One case you can't poll: a sleeping processor needs an interrupt to wake it. The chicken only needs us to wait for time to pass, which is what many embedded systems spend their cycles doing.

*Voiceover (recorded, F12, 37.44 s; cues s1 9.84 · s2 19.76 · s3 25.92):*
> For the chicken, the fox button and feed timer were interrupts sending events to the main loop. If that's all the system does, make them checks in the loop. {s1} Each time round, read a status bit. Fox button pressed? Time to feed? Hardware finished? Everything the system waits for is right there in the code. {s2} When you poll hardware, add a timeout, in case you missed the event or the hardware never got the command. {s3} One case you can't poll: a sleeping processor needs an interrupt to wake it. But the chicken only needs us to wait for time to pass, which is what many embedded systems spend their cycles doing.

*Animation, slide S4-2 · The idle loop*
- On "fox" (1.20 s) the board's fox button (recurring 1) with a rose line into a blue ring at centre, and on "feed" (2.16 s) the timer's rose line too; on "loop." (5.20 s) a token starts round the ring (recurring 3, born here). On "checks" (8.60 s) both rose lines retract and come back as blue check stations on the ring.
- **The device: the operator's round past the panel lamps.** s1 (9.84 s): on "status" (11.28 s) a lilac lamp panel sets inside the ring, three lamps, each one status bit (*illustration*); the token reads each lamp as it passes: on "Fox" (12.48 s) lamp 1, *fox button pressed?*; on "Time" (13.84 s) lamp 2, *time to feed?*; on "Hardware" (14.96 s) lamp 3, *hardware finished?*. On "Everything" (16.52 s) the three questions also set as three lines on a small code card beside the ring, *all in one place*.
- s2 (19.76 s): on "poll" (20.08 s) lamp 3 is picked out; on "timeout," (21.60 s) a gold hourglass clips onto it. On "missed" (22.88 s) the lamp stays dark round after round; on "command." (24.88 s) the hourglass runs out and a red branch takes the token on, *timed out: handle it*.
- s3 (25.92 s): on "sleeping" (27.92 s) a small slate chip at the right dims under a crescent; on "interrupt" (29.44 s) a rose bell rings at it and it wakes, *the one case you can't poll*. On "chicken" (31.28 s) the chicken icon; on "wait" (32.72 s) the lamp panel gains a small gold clock face; on "cycles" (36.52 s) the token keeps going round, waiting.

---

## S5. The system tick (~2.0 min) *[pp. 159–162]*

**S5.1: The system tick**
- Many systems have a tick: a timer interrupt that marks time passing, often once a millisecond. Each tick adds one to a counter. It needn't be a millisecond: an audio system might tick at 44,100 Hz.
- Still an interrupt, but a general one that every timing need can ride on. The first thing it gives you is a delay: `void DelayMs(tTime delay);`.
- It waits about that long: poor for 1 ms, fine for 10 or 100. Need better? Use a faster tick, and pay more interrupt overhead. The error comes from fenceposts and jitter.

*Voiceover (recorded, F13, 37.04 s; cues s1 7.04 · s2 20.32 · s3 24.40):*
> Many systems have a tick: a timer interrupt that marks time passing, often once a millisecond. {s1} Each tick adds one to a counter. It needn't be a millisecond: an audio system might tick at 44,100 hertz. It's still an interrupt, but a general one that every timing need can ride on. {s2} The first thing it gives you is a delay: Delay M-S. {s3} It waits about that long. Poor for one millisecond, fine for ten or a hundred. Need better? Use a faster tick, and pay more interrupt overhead. The error comes from fenceposts and jitter.

*Animation, slide S5-1 · The system tick*
- On "tick:" (1.20 s) the wheel (recurring 4) sets at the right, still. On "timer" (2.24 s) a gold scope panel at the left holds a single window one millisecond wide with one pulse in its middle.
- **The device: one millisecond's pulse tiled into a train. `tile`, the video's only one:** on "millisecond." (5.76 s) the window is repeated across the whole scope for about 1.5 s, one copy per millisecond (the pulse is symmetric, so the mirrored copies read the same), then the plain SVG pulse train takes over.
- s1 (7.04 s): on "adds" (7.76 s) each pulse sends a small rose blip to the wheel, which steps one car, and the booth's lilac counter `gSystemTicks` goes up by one; on "counter." (8.72 s) it reads `1041`, `1042`, `1043` (*for example*). On "audio" (11.68 s) a grey side note, *needn't be 1 ms: an audio system might tick at 44,100 Hz*; on "44,100" (13.16 s) the train packs tight for a moment, then relaxes. On "general" (17.24 s) all the wheel's cars light; on "ride" (19.28 s) three small tags hop into cars, *delays* · *timeouts* · *schedules*.
- s2 (20.32 s): on "Delay" (22.88 s) a blue card types under the scope, `void DelayMs(tTime delay);`.
- s3 (24.4 s): on "about" (24.96 s) a gold *≈* sets before the card. On "one" (26.72 s) a 1 ms bar with a fuzzy end the width of one tick; on "hundred." (28.88 s) a 100 ms bar beside it with the same fuzz, now a sliver. On "faster" (31.08 s) the train doubles its density and on "overhead." (33.24 s) the wheel's rose blips double with it. On "fenceposts" (35.28 s) and "jitter." (36.36 s) two labels set under the card.

**S5.2: Fenceposts**
- A fence a hundred metres long, with a post every ten metres: how many posts? Ten, says the quick answer, but then the end has no post.
- Ten gaps need eleven posts.
- Ticks work the same way: ticks are the posts, milliseconds are the gaps. To cover a whole delay, count one more tick than you'd think.

*Voiceover (recorded, F14, 22.40 s; cues s1 7.20 · s2 11.36 · s3 14.00):*
> Fenceposts first. A fence a hundred metres long, with a post every ten metres. How many posts? {s1} Ten, says the quick answer. But then the end has no post. {s2} Ten gaps need eleven posts. {s3} Ticks work the same way: ticks are the posts, milliseconds are the gaps. To cover a whole delay, count one more tick than you'd think.

*Animation, slide S5-2 · Fenceposts*
- On "fence" (1.84 s) a 100 m ground line across the lower half, the queue rail to the wheel's platform, marked *0 m* and *100 m*; on "ten" (4.64 s) a 10 m spacing tick at its start; on "posts?" (6.16 s) a *?* over the line.
- **The device: queue-rail posts planted along 100 m.** s1 (7.2 s): on "Ten," (7.20 s) gold posts plant one by one at 0, 10, … 90 m, numbered as they land, and the count reads *10*; on "end" (9.68 s) the 100 m mark stands bare, a red gap, and the *10* turns red.
- s2 (11.36 s): on "eleven" (12.32 s) post 11 lands at 100 m, and the count reads *11*, green ✓, *10 gaps, 11 posts*.
- s3 (14.0 s): on "Ticks" (14.00 s) the posts shrink into tick marks on a gold time line; on "posts," (16.32 s) *ticks = posts*; on "milliseconds" (17.04 s) the gaps shade gold, *milliseconds = gaps*. On "whole" (19.44 s) a bracket spans a delay of several gaps; on "more" (20.96 s) one extra tick lights at its far end.

**S5.3: Pause: five ticks from half-way**
- A call to `DelayMs` almost never lands on a tick. Pause beat: call it with five, half-way between two ticks, and it counts five ticks. How long does it really wait?
- 4.5 ms: the first tick comes after only 0.5 ms, so you're short by 0.5 ms. Count six, and you wait 5.5 ms: at least five.
- Counting n ticks gives between n − 1 and n ms. Count one extra for at least n.

*Voiceover (recorded, F15, 35.71 s; cues s1 16.51 · s2 16.51 · s3 24.07 · s4 28.27; gap 12.51–16.51 s):*
> Now jitter. A call to Delay M-S almost never lands on a tick. Say you call it with five, half-way between two ticks, and it counts five ticks. How long does it really wait? {s1} `<gap 4>` {s2} Four and a half milliseconds. The first tick comes after only half a millisecond, so you're short by half. {s3} Count six, and you wait five and a half: at least five. {s4} Counting n ticks gives between n minus one and n milliseconds. Count one extra for at least n.

*Animation, slide S5-3 · Pause: five ticks from half-way*
- On "jitter." (0.56 s) S5-2's tick line returns, ticks 1–11 numbered. On "never" (3.60 s) a blue call arrow hovers above it; on "five," (6.64 s) it takes the label `DelayMs(5)`; on "half-way" (7.24 s) it drops between ticks 3 and 4, exactly half-way. On "counts" (9.04 s) a counter beside it, *ticks counted: 0 / 5*. On "wait?" (12.16 s) the question sets, *It counts 5 ticks. How long does it really wait?*
- The countdown ring (recurring 5) runs from 12.51 s to 16.51 s in the top-right corner; everything else is still.
- **The device: a stopwatch started between two ticks.** s2 (16.509 s): on "Four" (16.51 s) a gold stopwatch starts at the call arrow; under ticks 4–8 the counts 1–5 appear in turn with the real times beneath them, *0.5 · 1.5 · 2.5 · 3.5 · 4.5 ms*, the last landing on "milliseconds." (17.47 s). On "first" (19.03 s) the first short gap, 0.5 ms, lights; on "short" (22.51 s) a red bracket spans 4.5 to 5 ms, ✗ *short by 0.5 ms*.
- s3 (24.069 s): on "six," (24.27 s) tick 9 adds count 6 at *5.5 ms*; on "least" (26.91 s) a green bracket reaches past 5 ms, ✓ *at least 5*.
- s4 (28.269 s): on "Counting" (28.27 s) a rule sets under the line, *n ticks ⇒ between n − 1 and n ms*; on "extra" (33.71 s) a second, *n + 1 ticks ⇒ at least n ms*.

**S5.4: Pick your side**
- For a 1 ms delay, you choose. Count one tick: never more than a millisecond, but maybe less than one processor cycle. Count two: at least a millisecond, but up to two, less a cycle.
- Neither is wrong. Pick the one your application can live with, and make the code say which.
- For 10 or 100 ms, it hardly matters.

*Voiceover (recorded, F16, 23.04 s; cues s1 3.60 · s2 9.52 · s3 14.48):*
> So for a one-millisecond delay, you choose. {s1} Count one tick: never more than a millisecond, but maybe less than one processor cycle. {s2} Count two: at least a millisecond, but up to two, less a cycle. {s3} Neither is wrong. Pick the one your application can live with, and make the code say which. For ten or a hundred milliseconds, it hardly matters.

*Animation, slide S5-4 · Pick your side*
- On "one-millisecond" (0.88 s) a gold millisecond ruler across the middle, *0 · 1 ms · 2 ms*; on "choose." (2.84 s) two empty lanes open under it.
- **The device: two range bars on a millisecond ruler.** s1 (3.6 s): on "one" (4.00 s) lane 1 takes its label, *count 1*; on "never" (4.96 s) a gold range bar fills it from 1 ms back towards 0; on "less" (7.28 s) its left end reaches down to a hair from 0, *as little as one processor cycle*.
- s2 (9.52 s): on "two:" (9.92 s) lane 2, *count 2*; on "least" (10.88 s) its bar starts at 1 ms; on "two," (12.64 s) it reaches towards 2 ms; on "cycle." (13.60 s) it stops a hair short, *up to 2 ms, less a cycle*.
- s3 (14.48 s): on "Neither" (14.48 s) both bars stay gold, neither marked. On "code" (18.48 s) a one-line code card sets under the lanes, `DelayMs(1); // waits 1 to 2 ms` (*for example*). On "hundred" (20.64 s) the ruler rescales to *0 – 100 ms*, and both bars shrink to slivers at its left end, *hardly matters*.

---

## S6. TimePassed and rollover (~2.2 min) *[p. 162]*

**S6.1: Don't block**
- The obvious way to wait for the next feed is to call `DelayMs`.
- But while it waits, the main loop is stuck: if a fox turns up and the chicken presses the button, nothing answers.
- While you wait with a delay, nothing else happens.

*Voiceover (recorded, F17, 16.24 s; cues s1 5.68 · s2 8.56):*
> Back to the chicken. The obvious way is to call Delay M-S until the next feed. {s1} But while it waits, the main loop is stuck. {s2} And if a fox turns up and the chicken presses the button, nothing answers. While you wait with a delay, nothing else happens.

*Animation, slide S6-1 · Don't block*
- On "chicken." (0.48 s) the board (recurring 1) with the chicken, feeder and fox button at the left, and the main loop ring (recurring 3, callback S4-2) at the right with its token running. On "Delay" (3.04 s) a blue card, `DelayMs(…)`, and on "feed." (4.72 s) its caption, *until the next feed*.
- **The device: the loop clamped while the fox bell rings.** s1 (5.68 s): on "waits," (6.24 s) the card closes onto the ring like a brake clamp and the token stops; on "stuck." (7.76 s) the ring greys.
- s2 (8.56 s): on "fox" (8.88 s) the fox icon by the button; on "presses" (10.40 s) the button is pressed and a rose ring pulses out from it; on "nothing" (11.68 s) more rings pile up, unanswered, red ✗ *no answer*. On "else" (15.20 s) a caption, *while you wait with a delay, nothing else happens*.

**S6.2: Ask the clock instead**
- Add two small functions to the tick: `tTime TimeNow();` returns the counter, ticks since boot; `tTime TimePassed(tTime since);` takes a saved time and says how many ticks have gone by since. Code never reads the counter directly.
- A delay becomes: note the time, then keep checking `TimePassed` against the delay. Between checks, the loop does other work, fox button included.
- It's polling, against a clock.

*Voiceover (recorded, F18, 27.20 s; cues s1 3.52 · s2 7.20 · s3 14.96 · s4 25.12):*
> Instead, add two small functions to the tick. {s1} Time Now returns the counter: ticks since boot. {s2} Time Passed takes a saved time, and says how many ticks have gone by since. Code never reads the counter directly. {s3} Now a delay is just: note the time, then keep checking Time Passed against the delay. Between checks, the loop does other work, fox button included. {s4} It's polling, against a clock.

*Animation, slide S6-2 · Ask the clock instead*
- On "functions" (1.84 s) two blank blue cards hang from the wheel (recurring 4) at the right.
- **The device: a tag clipped to one car, and the arc of cars counted since.** s1 (3.52 s): on "Time" (3.52 s) the first card fills, `tTime TimeNow();`; on "counter:" (4.80 s) the booth's counter reads `1200` (*for example*) and an arrow joins it to the card; on "boot." (6.40 s) *ticks since boot*.
- s2 (7.2 s): on "Passed" (7.52 s) the second card, `tTime TimePassed(tTime since);`; on "saved" (8.56 s) a blue tag clips to the car at the platform, *since = 1200*. The wheel steps on, one car per tick; on "gone" (10.88 s) the arc of cars from the tagged car round to the platform shades gold, *7* (*for example*). On "directly." (13.96 s) a dashed arrow from a code line straight to the booth's counter is struck through, *never read it directly*.
- s3 (14.96 s): on "note" (16.88 s) the main loop ring (recurring 3) slides in at the left with the tag on it; on "checking" (18.40 s) one station reads `TimePassed(start) > delay?`; on "other" (22.64 s) the token passes it and goes on to other stations; on "fox" (23.52 s) the fox-button station lights and answers on the token's next pass.
- s4 (25.12 s): on "polling," (25.52 s) a caption, *polling*, and on "clock." (26.64 s) it completes, *… against a clock*.

**S6.3: Rollover**
- The counter counts from boot and sooner or later rolls over to zero.
- A 16-bit millisecond counter rolls over every 65.5 s, so it can never measure 70 s. A 32-bit counter lasts about 49.7 days; a 64-bit one about 0.58 billion years. Will there really be no power cut before then?
- The counter's size sets the longest time you can measure.

*Voiceover (recorded, F19, 30.08 s; cues s1 6.32 · s2 11.88 · s3 14.64 · s4 18.96):*
> There's a catch: the counter counts from boot, and sooner or later rolls over to zero. {s1} A 16-bit millisecond counter rolls over every 65.5 seconds. {s2} So it can never measure seventy seconds. {s3} A 32-bit counter lasts about 49.7 days. {s4} A 64-bit one, about 0.58 billion years. Will there really be no power cut before then? The counter's size sets the longest time you can measure.

*Animation, slide S6-3 · Rollover*
- On "counter" (1.52 s) the booth's lilac counter, close up; on "rolls" (4.56 s) it runs `65534`, `65535` and on "zero." (5.28 s) shows `0`.
- **The device: three wheels of three sizes, each coming round to zero.** s1 (6.32 s): on "16-bit" (6.60 s) a small wheel (recurring 4) sets at the left, its car 0 at the platform, *16-bit*; on "rolls" (8.40 s) it turns once all the way round, car 0 back at the platform; on "65.5" (9.52 s) its tag, *one turn: 65.5 s*.
- s2 (11.88 s): on "seventy" (13.12 s) a gold bar *70 s* lays along a 65.5 s bar under the wheel and overhangs it, the overhang red, *can't measure*.
- s3 (14.64 s): on "32-bit" (14.80 s) a large wheel at centre; on "49.7" (16.84 s) its tag, *49.7 days*.
- s4 (18.96 s): on "64-bit" (19.16 s) a wheel so large that only its lower arc fits at the right of the frame; on "0.58" (20.80 s) its tag, *0.58 billion years*. **`rainFall`, the video's only one:** on "power" (25.12 s) rain falls over the whole fairground for about 2.5 s, and on "cut" (25.44 s) the bulbs on all three wheels go dark, *power cut?*. On "size" (27.60 s) the rain stops, the lamps come back, and the three wheels line up small to large, each labelled with its longest time.

**S6.4: Pause: after the rollover**
- The measuring function, written for rollover: if now is at least since, it subtracts; otherwise it adds the ticks to the top, plus one for the wrap.
  ```c
  tTime TimePassed(tTime since) {
    tTime now = gSystemTicks;
    if (now >= since) {return (now - since);}
    // rollover has occurred
    return (now + (1 + TIME_MAX - since));
  }
  ```
- Pause beat: a 16-bit counter, so `TIME_MAX` is 65,535. `since` was saved at 65,530, and now reads 5. What does `TimePassed` return?
- 11: 5 is not at least 65,530, so the rollover branch: 1 + 65,535 − 65,530 = 6, and 5 + 6 = 11. Count them: five to the top, one to wrap, five more. The counter went backwards; time didn't.
- With an unsigned type, plain `now - since` gives 11 too (grey caption).

*Voiceover (recorded, F20, 58.44 s; cues s1 29.00 · s2 29.00 · s3 46.00 · s4 53.77; gap 25.00–29.00 s):*
> Here's the measuring function, written for rollover. If now is at least since, it subtracts. Otherwise it adds the ticks to the top, plus one for the wrap. Say the counter is 16 bits, so time max is 65,535. You saved since at 65,530, and now reads 5. What does Time Passed return? {s1} `<gap 4>` {s2} Eleven. Five isn't at least 65,530, so it takes the rollover branch: one plus 65,535 minus 65,530 is six, and five plus six is eleven. {s3} Count them: five to the top, one to wrap, five more. The counter went backwards; time didn't. {s4} With an unsigned type, plain now minus since gives eleven too.

*Animation, slide S6-4 · Pause: after the rollover*
- On "function," (1.04 s) the `TimePassed` code card sets at the left. On "now" (3.76 s) line 3, `if (now >= since)`, highlights; on "subtracts." (5.64 s) `(now - since)` underlines. On "Otherwise" (6.72 s) line 5 highlights; on "top," (8.48 s) `TIME_MAX - since` underlines; on "wrap." (10.08 s) `1 +` underlines.
- On "16" (11.84 s) S6-3's 16-bit wheel returns at the right (callback), its cars numbered round the rim; on "65,535." (14.40 s) the top car reads `65535`, *TIME_MAX*. On "65,530," (18.76 s) car `65530` stands at the platform and takes a blue tag, *since*. On "now" (21.28 s) the wheel steps on past `65535`, through `0`, and on "5." (21.92 s) stops with car `5` at the platform, *now*. On "return?" (24.32 s) the question sets above the card, *16-bit ticks: `since` = 65530, now = 5. What does `TimePassed` return?*
- The countdown ring (recurring 5) runs from 25.00 s to 29.00 s in the top-right corner; everything else is still.
- **The device: the rollover branch evaluated term by term, then counted car by car.** s2 (28.996 s): on "Eleven." (29.00 s) `11` sets beside the card, gold. On "Five" (30.32 s) line 3 evaluates, `5 >= 65530` ⇒ *false*, in red; on "rollover" (34.76 s) line 5 lights. On "one" (36.28 s) its inner term reads `1 + 65535 − 65530`; on "six," (42.52 s) it collapses to `6`; on "five" (43.64 s) the whole reads `5 + 6`; on "eleven." (44.88 s) it collapses to `11`.
- s3 (45.996 s): on "Count" (46.00 s) the arc from the tagged car round to the platform is lit car by car: on "five" (46.92 s) cars `65531`–`65535`, *5 to the top*; on "one" (48.20 s) car `0`, *1 to wrap*; on "five" (49.32 s) cars `1`–`5`, *5 more*: eleven cars. On "backwards;" (51.32 s) the booth's counter shows `65530` ⇒ `5` with a downward arrow, while the eleven gold cars stay lit forward.
- s4 (53.769 s): on "unsigned" (54.04 s) a grey caption under the card, *unsigned arithmetic: `now - since` = 5 − 65530 wraps to 11*; on "eleven" (57.24 s) its `11` lines up with the gold `11`.

---

## S7. Time-based events (~0.4 min) *[pp. 162–163]*

**S7.1: A time-based event**
- The feed timer becomes a time-based event: after dispensing food, save the time; then, in the loop's housekeeping, check whether the feed timeout has passed:
  ```c
  lastFoodTime = TimeNow();
  …
  if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT)
    // dispense some food
  ```
- In between, the system does whatever it needs: listens for commands, checks the panic button, maybe plays a game of falling blocks.
- The feed timer isn't an interrupt any more: it's one line in the loop, and you can see what it's waiting for.

*Voiceover (recorded, F21, 25.36 s; cues s1 3.36 · s2 6.24 · s3 10.96 · s4 19.00):*
> Now the feed timer becomes a time-based event. {s1} After dispensing food, save the time. {s2} Then, in the loop's housekeeping, check whether the feed timeout has passed. {s3} In between, the system does whatever it needs: listens for commands, checks the panic button, maybe plays a game of falling blocks. {s4} The feed timer isn't an interrupt any more. It's one line in the loop, and you can see what it's waiting for.

*Animation, slide S7-1 · A time-based event*
- On "feed" (0.40 s) the feeder and the chicken (recurring 1) at the left, the old rose line from the timer still attached; on "time-based" (1.84 s) the term sets.
- **The device: a gold stretch between two lines of code, filled with other work.** s1 (3.36 s): on "dispensing" (3.72 s) grain falls; on "save" (4.88 s) the line `lastFoodTime = TimeNow();` types under the feeder, and a gold start mark drops onto a timeline across the lower third.
- s2 (6.24 s): on "housekeeping," (7.36 s) the main loop ring (recurring 3) at the right; on "check" (8.32 s) `if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT)` sets onto one of its stations, with `// dispense some food` under it; on "passed." (10.16 s) a small grey tag beside it, *corrected: `TimePassed`, the function defined above*.
- s3 (10.96 s): the timeline fills between the start mark and the check. On "listens" (14.00 s) a command bubble pops onto it and completes; on "panic" (15.72 s) a fox-button check; on "falling" (17.76 s) a tiny falling-blocks game whose block drops into place.
- s4 (19.0 s): on "interrupt" (20.52 s) the rose line from the timer greys and comes away; on "line" (22.32 s) the `if` line on the ring outlines; on "waiting" (24.48 s) `CHICKEN_FEED_TIMEOUT` underlines.

---

## S8. A small scheduler (~1.9 min) *[pp. 163–164]*

**S8.1: Why a scheduler**
- Time-based events are fine for one or two things, but the loop is filling up.
- Add an egg check: if there's an egg, slowly blink a red light.
- You could write another time-based event, or, for things that recur, let the timer drive a small scheduler that calls a task when it's due.

*Voiceover (recorded, F22, 21.04 s; cues s1 5.12 · s2 10.72):*
> Time-based events are fine for one or two things. But the loop is filling up. {s1} Now add an egg check: if there's an egg, slowly blink a red light. {s2} You could write another time-based event, or stop writing them one at a time: for things that recur, let the timer drive a small scheduler that calls a task when it's due.

*Animation, slide S8-1 · Why a scheduler*
- On "fine" (1.12 s) the main loop ring (recurring 3) with two stations, the feed check and the fox check; on "filling" (4.00 s) more stations squeeze on until the ring bulges.
- s1 (5.12 s): on "egg" (5.84 s) a nest with an egg icon and a red LED join the board (recurring 1) at the left; on "slowly" (8.24 s) the LED blinks once, slowly, and on "light." (9.44 s) once more.
- **The device: the loop's checks lifted into the wheel's cars.** s2 (10.72 s): on "another" (11.52 s) a new station starts to squeeze onto the ring; on "stop" (13.44 s) it halts half-on. On "recur," (16.56 s) the recurring checks lift off the ring one by one and drop into cars of the wheel (recurring 4) at the right; on "scheduler" (19.04 s) the wheel takes its label, *scheduler*; on "due." (20.72 s) one car reaches the platform and its task lights.

**S8.2: Once a second**
- A scheduler loop that runs about once a second:
  ```
  Run the scheduler after initialization is complete
  LastScheduleTime = TimeNow()

  Loop forever:
    if TimePassed(LastScheduleTime) > ONE_SECOND
      Run the scheduler, it will call the functions (tasks) when they are due
      LastScheduleTime = TimeNow()
  ```
- The scheduler looks down its list and calls the tasks that are due; its one main interface is `void SchedulerRun(tTime now);`. You could also call it whenever nothing else is running.
- Once a second is plenty for a slow blink, and far too slow for the fox.

*Voiceover (recorded, F23, 25.12 s; cues s1 10.40 · s2 20.40):*
> Here's a scheduler loop that runs about once a second. Note the time. Then forever: if a second has passed, run the scheduler and note the time again. {s1} The scheduler looks down its list and calls the tasks that are due. Its one main interface is Scheduler Run. You could also call it whenever nothing else is running. {s2} Once a second is plenty for a slow blink, and far too slow for the fox.

*Animation, slide S8-2 · Once a second*
- On "loop" (1.08 s) a blue pseudo-code card sets at the left and builds line by line: on "Note" (3.44 s) `LastScheduleTime = TimeNow()`; on "forever:" (5.20 s) `Loop forever:`; on "passed," (6.96 s) `if TimePassed(LastScheduleTime) > ONE_SECOND`; on "run" (7.68 s) `Run the scheduler …`; on "again." (9.64 s) the second `LastScheduleTime = TimeNow()`.
- **The device: the wheel's ratchet clicking once a second.** s1 (10.4 s): on "scheduler" (10.72 s) a gold ratchet and pawl appear at the wheel's hub (recurring 4), and it clicks the wheel on by one car; on "list" (11.76 s) the car at the platform is checked; on "due." (13.60 s) a due car's task lights. On "Scheduler" (16.08 s) a teal box at the booth, `SchedulerRun(now)`; on "whenever" (18.44 s) a dashed second path to it from the card, *or whenever nothing else is running*.
- s2 (20.4 s): on "blink," (22.40 s) the red LED by the nest blinks in step with a click; on "fox." (24.40 s) the fox bell rings just after a click and waits for the next one, a red bracket over the wait, *up to a second*.

**S8.3: A task**
- Each task is a small struct: when to run next, in ticks; for a periodic task, the time between runs; a callback, the function to call; and whether the task is enabled:
  ```c
  struct Task;                                    // forward declaration of the struct
  typedef void (*TaskCallback)(struct Task *);    // type of the callback function

  struct Task {
    tTime runNextAt;          // next timer tick at which to run this task
    tTime timeBetweenRuns;    // for periodic tasks
    TaskCallback callback;
    int enabled;              // current status
  };
  ```
- Above it, the callback's type: a pointer to a function that takes the task and returns nothing.
- Callers shouldn't know what's inside, so tasks get an interface; callers go through it and never touch the fields:
  ```c
  void TaskResetPeriodic(struct Task *t);
  void TaskSetNextTime(struct Task *t, tTime timeFromNow, tTime now);
  void TaskDisable(struct Task *t);
  ```

*Voiceover (recorded, F24, 30.32 s; cues s1 2.64 · s2 8.56 · s3 13.28 · s4 19.52):*
> Each task is a small struct. {s1} When to run next, in ticks, and for a periodic task, the time between runs. {s2} A callback, the function to call, and whether the task is enabled. {s3} Above it, the callback's type: a pointer to a function that takes the task and returns nothing. {s4} Callers shouldn't know what's inside, so tasks get an interface: reset, set the next time, disable. Callers go through these, and never touch the fields.

*Animation, slide S8-3 · A task*
- On "struct." (1.52 s) one car of the wheel (recurring 4) swings forward and enlarges; its placard opens into the `struct Task` card, with a small grey tag, *`typedef` with no name dropped*.
- **The device: a car's placard filled field by field, then locked behind the booth's levers.** s1 (2.64 s): on "next," (3.28 s) `tTime runNextAt;` with a small gold clock; on "periodic" (5.72 s) `tTime timeBetweenRuns;` with a gold loop arrow, set by "runs." (7.84 s).
- s2 (8.56 s): on "callback," (9.00 s) `TaskCallback callback;` with a teal arrow out to a blue function box; on "enabled." (12.24 s) `int enabled;` with a small switch.
- s3 (13.28 s): on "Above" (13.28 s) two lines set above the struct, `struct Task;` and `typedef void (*TaskCallback)(struct Task *);`. On "pointer" (15.68 s) `(*TaskCallback)` outlines teal; on "takes" (16.96 s) `(struct Task *)` outlines; on "nothing." (18.56 s) `void` outlines.
- s4 (19.52 s): on "inside," (20.88 s) the placard closes behind a slate panel. On "interface:" (22.88 s) three teal levers rise on the booth: on "reset," (24.20 s) `TaskResetPeriodic`, on "set" (24.88 s) `TaskSetNextTime`, on "disable." (26.36 s) `TaskDisable`. On "touch" (29.12 s) a blue caller's dashed arrow at the closed panel stops short, and its arrow goes to the levers instead.

**S8.4: Run, add, and stay polite**
- To attach a task, set its callback, first run time and period, and hand it over with `void SchedulerAddTask(struct Task* t);`. Now the egg check is in the list.
- `SchedulerRun` walks the list: a task that isn't due is passed over; a due task's callback runs, and the light blinks; a disabled task is skipped.
- Two limits: tasks aren't interrupt-level, so no real-time work; and they must give control back quickly, because nothing will take it away. One slow task holds up the loop, and the fox waits.
- If your scheduler keeps growing, you're writing an operating system: consider using a real one.

*Voiceover (recorded, F25, 40.00 s; cues s1 7.76 · s2 10.16 · s3 20.88 · s4 30.16 · s5 34.08):*
> To attach a task, set its callback, first run time and period, and hand it over with Scheduler Add Task. {s1} Now the egg check is in the list. {s2} Scheduler Run walks the list. A task that isn't due is passed over. A due task's callback runs, and the light blinks. A disabled task is skipped. {s3} Two limits. Tasks aren't interrupt-level, so no real-time work. And they must give control back quickly, because nothing will take it away. {s4} One slow task holds up the loop, and the fox waits. {s5} And if your scheduler keeps growing, you're writing an operating system. Consider using a real one.

*Animation, slide S8-4 · Run, add, and stay polite*
- On "attach" (0.16 s) an empty car outline beside the wheel (recurring 4); its placard fills as named: on "callback," (1.84 s) the callback, on "first" (2.80 s) `runNextAt`, on "period," (4.00 s) `timeBetweenRuns`. On "Scheduler" (5.68 s) the code line `SchedulerAddTask(&eggTask);` (*for example*).
- s1 (7.76 s): on "egg" (8.32 s) the car, with an egg icon, hooks onto the wheel.
- **The device: cars arriving at the platform: passed, run, skipped.** s2 (10.16 s): on "walks" (11.20 s) the wheel steps car by car past the platform. On "isn't" (13.20 s) a car whose `runNextAt` hasn't come rolls straight past; on "due" (15.28 s) a due car stops and its callback runs, and on "blinks." (17.68 s) the red LED blinks; on "disabled" (18.92 s) a grey car chained shut passes without stopping, *skipped*.
- s3 (20.88 s): on "limits." (21.12 s) two caption lines open under the wheel: on "interrupt-level," (22.88 s) *not interrupt-level: no real-time work*; on "quickly," (27.48 s) *cooperative: give control back quickly*, and on "nothing" (28.40 s) *… nothing will take it away*.
- s4 (30.16 s): on "slow" (30.56 s) one car stops at the platform and stays; on "holds" (31.36 s) the wheel stalls; on "fox" (32.80 s) the fox bell pulses again and again, unanswered, red ✗.
- s5 (34.08 s): on "growing," (35.36 s) the car moves on and more cars crowd onto the wheel; on "operating" (36.92 s) a grey caption, *you're writing an operating system*; on "real" (39.20 s) it completes, *… consider using one*.

---

## S9. Publish and subscribe (~0.6 min) *[p. 164]*

**S9.1: Publish and subscribe**
- That scheduler is a case of a common pattern: publish and subscribe, also called observer. The scheduler publishes how much time has passed; tasks subscribe at their own intervals, like newspaper readers, some taking only the Sunday edition.
- The publisher doesn't know its subscribers; it just sends. Add one, and nothing upstream changes: loose coupling.
- With several kinds of news, like button events and sensor readings, each part takes only what it cares about. One kind of news: a scheduler. Many kinds: a message system.

*Voiceover (recorded, F26, 37.04 s; cues s1 6.80 · s2 16.40 · s3 25.12):*
> That scheduler is a case of a common pattern: publish and subscribe, also called observer. {s1} The scheduler publishes how much time has passed. Tasks subscribe at their own intervals, like newspaper readers, some taking only the Sunday edition. {s2} The publisher doesn't know its subscribers; it just sends. Add one, and nothing upstream changes. That's loose coupling. {s3} With several kinds of news, like button events and sensor readings, each part takes only what it cares about. One kind of news: a scheduler. Many kinds: a message system.

*Animation, slide S9-1 · Publish and subscribe*
- On "publish" (3.20 s) a blue press box at the left, *scheduler: time passed*; on "subscribe," (3.68 s) a teal channel runs from it across the frame; on "observer." (5.60 s) a small grey tag, *also called observer*.
- **The device: one press, many readers, then many kinds of news.** s1 (6.8 s): on "publishes" (7.52 s) identical gold papers leave the press along the channel; on "subscribe" (10.64 s) three readers along it take papers at their own rates: the feeder (every few hours) and the egg blinker (every second); on "Sunday" (15.12 s) a third reader with a *Sunday only* tag takes one paper in seven.
- s2 (16.4 s): on "doesn't" (17.04 s) the press shows no list of readers, *it just sends*; on "Add" (20.32 s) a fourth reader joins the channel; on "nothing" (21.36 s) the press is unchanged, and on "loose" (23.84 s) a label, *loose coupling*.
- s3 (25.12 s): **`hue`, the video's only one:** on "several" (25.36 s) the papers coming out of the press are each turned through a different hue (0°, 120° and 220°) for about 3 s, so one gold kind becomes three; on "button" (27.04 s) one kind takes the label *button events*, on "sensor" (28.00 s) another *sensor readings*. On "each" (29.20 s) each reader takes only its own colour. On "scheduler." (33.52 s) a small label under the press, *one kind: a scheduler*; on "message" (35.92 s) *many kinds: a message system*.

---

## S10. Outro (~1.6 min) *[pp. 166–167]*

**S10.1: The interrupting cow**
- A joke as a sequence diagram: Me and You, with time running down. Knock knock. Who's there? Interrupting cow. Interrupting cow… Moooo! Who?
- That's an interrupt: it doesn't wait for you to finish your sentence, and your code finishes it afterwards, exactly where it stopped.

*Voiceover (recorded, F27, 22.48 s; cues s1 6.72 · s2 7.60 · s3 8.64 · s4 10.16 · s5 12.32 · s6 13.76 · s7 14.64):*
> One last thing: a joke, as a sequence diagram. Me and you, with time running down. {s1} Knock knock. {s2} Who's there? {s3} Interrupting cow. {s4} Interrupting cow... {s5} Moooo! {s6} Who? {s7} That's an interrupt. It doesn't wait for you to finish your sentence. And your code finishes it afterwards, exactly where it stopped.

*Animation, slide S10-1 · The interrupting cow*
- On "sequence" (2.32 s) two lifelines draw down the frame as slate posts, *Me* (rose) at the left and *You* (blue) at the right; on "time" (5.04 s) a dim arrow down the margin, *time*.
- **The device: the knock-knock joke as a sequence diagram, cut across by a moo.** One message per cue: s1 (6.72 s) on "Knock" (6.72 s) Me → You *Knock!*, and on "knock." (6.92 s) a second *Knock!*; s2 (7.6 s) on "Who's" (7.60 s) You → Me *Who's there?*; s3 (8.64 s) on "Interrupting" (8.64 s) Me → You *Interrupting cow*; s4 (10.16 s) on "Interrupting" (10.16 s) You → Me *Interrupting*, and on "cow..." (11.04 s) a second short arrow *cow…*.
- s5 (12.32 s): on "Moooo!" (12.32 s) a rose arrow Me → You cuts across before *who?* can be sent, tagged *asynchronous*. s6 (13.76 s): on "Who?" (13.76 s) a dashed You → Me arrow, *who?*, arrives after the moo.
- s7 (14.64 s): on "interrupt." (15.12 s) a faint overlay maps it, *Me = IRQ · Moooo! = ISR · who? = your code carrying on*; on "finishes" (19.36 s) the *who?* arrow outlines; nothing moves after "stopped." (21.96 s).

**S10.2: A question not to ask**
- If you interview someone for an embedded job, don't ask "know any good jokes?". An interview asks two things: can they do the work, and can you work together? Ask about what matters to the job.
- Not about things that don't, or that people can't control. A test: would you ask a clever mystery device the same question?
- That goes for lunch, too: kids? Don't ask. Hobbies are fine. Let them bring up what they want.
- Different minds solve problems you can't. Hiring people just like you is fast, and short-sighted.

*Voiceover (recorded, F28, 36.64 s; cues s1 6.96 · s2 14.80 · s3 23.04 · s4 30.24):*
> Speaking of jokes: if you interview someone for an embedded job, don't ask, know any good jokes? {s1} An interview asks two things: can they do the work, and can you work together? Ask about what matters to the job. {s2} Not about things that don't, or that people can't control. A test: would you ask a clever mystery device the same question? {s3} That goes for lunch, too. Kids? Don't ask. Hobbies are fine. Let them bring up what they want. {s4} Different minds solve problems you can't. Hiring people just like you is fast, and short-sighted.

*Animation, slide S10-2 · A question not to ask*
- On "know" (5.36 s) a card at the upper left, *"Know any good jokes?"*, with a red ✗ beside it.
- s1 (6.96 s): on "two" (8.08 s) two headings set across the top, *can they do the work?* · *can you work together?*; on "matters" (13.36 s) a line under them, *ask what matters to the job*.
- **The device: the mystery-device test.** s2 (14.8 s): on "control." (17.20 s) a second line, *not what doesn't, or what people can't control*. On "clever" (20.40 s) a plain flat box with a *?* on its screen sets at centre (*illustration*); on "question?" (22.00 s) a question card slides up to it, and it would make no sense to ask a box about its family or its looks: the card dims.
- s3 (23.04 s): on "lunch," (23.68 s) a small table icon at the lower left; on "Kids?" (25.12 s) a bubble *Kids?* over it, and on "Don't" (26.00 s) it strikes through; on "Hobbies" (27.12 s) a bubble *Hobbies?* that stays; on "bring" (28.80 s) a caption, *let them bring it up*.
- s4 (30.24 s): on "Different" (30.24 s) shapes of different outlines fit together into a gap shaped like a problem, filling it; on "Hiring" (32.88 s) a column of identical shapes stacks quickly beside it but leaves the gap's odd corners empty, and on "short-sighted." (35.68 s) the empty corners outline.

**S10.3: Recap**
- To configure an interrupt: mask, configure, unmask, start, with both switches on and the right bit.
- Save interrupts for their special power: time-critical, rare and costly to check, or a short background task.
- Otherwise, poll against a tick, handling fenceposts, jitter and rollover. For things that recur, a small scheduler runs polite periodic tasks: publish and subscribe in miniature.
- Know the hardware well enough to hide it, and design the software so the hiding pays off.

*Voiceover (recorded, F29, 35.92 s; cues s1 1.28 · s2 9.92 · s3 17.60 · s4 23.04 · s5 30.56):*
> So, to wrap up. {s1} To configure an interrupt: mask, configure, unmask, start, with both switches on and the right bit. {s2} Save interrupts for their special power: time-critical, rare and costly to check, or a short background task. {s3} Otherwise, poll against a tick, handling fenceposts, jitter and rollover. {s4} And for things that recur, a small scheduler runs polite periodic tasks: publish and subscribe in miniature. {s5} Know the hardware well enough to hide it, and design the software so the hiding pays off.

*Animation, slide S10-3 · Recap*
- On "wrap" (0.72 s) the wheel (recurring 4) sets at centre, four of its cars marked with colour chips: lilac, rose, gold, teal.
- **The device: four cars brought to the platform, one per recap line.** s1 (1.28 s): on "configure" (1.84 s) the lilac car steps to the platform and its placard opens to the left, one word per beat: on "mask," (3.60 s) *mask*, on "configure," (4.40 s) *⇒ configure*, on "unmask," (5.28 s) *⇒ unmask*, on "start," (6.32 s) *⇒ start*. On "switches" (7.60 s) two small switches under it close; on "bit." (8.96 s) a register row (recurring 2) lights bit 28.
- s2 (9.92 s): on "Save" (9.92 s) the rose car steps up, *save interrupts for their special power*, with S3-2's height board in miniature beside it (callback), its three marks lighting on "time-critical," (12.56 s), "rare" (13.60 s) and "short" (15.92 s).
- s3 (17.6 s): on "poll" (18.52 s) the gold car, *poll against a tick*; on "fenceposts," (20.32 s), "jitter" (21.32 s) and "rollover." (22.00 s) three small tags hang from it.
- s4 (23.04 s): on "scheduler" (25.04 s) the teal car, *a small scheduler: polite periodic tasks*; on "publish" (28.12 s) a tiny press beside it sends one paper.
- s5 (30.56 s): on "Know" (30.56 s) the four placards fold back and the line sets under the wheel, *Know the hardware well enough to hide it, and design the software so the hiding pays off.*; on "off." (35.36 s) the wheel steps one more car: one last tick. No series line, no end card.

---

## Appendix A: Facts and corrections

From the old outline's Check notes (Part 11) and the series decisions (§ 10). These are the ones that bear on what is shown or said:
1. **Timer 2 is interrupt 28.** The source writes `NVIC->ICER[0] = (1<<2)` and `NVIC->ISER[0] = (1<<2)`, which set bit 2. Each `ISER`/`ICER` word holds one bit per interrupt number (`[0]` covers interrupts 0–31), and the source's own vector table lists `TIM2_IRQHandler, // 28, TIM2 global interrupt`. Both lines need `(1<<28)` = `0x10000000`. Voice (F06, F08) and screen (S2-2, S2-3, S2-5, S10-3) use 28; S2-3 shows the faded `(1<<2)` struck through with the tag *timer 2 is interrupt 28*. Kept as `(1<<28)` rather than a vendor name the source never shows (series decision).
2. **Address arithmetic.** `NVIC_BASE` = 0xE000E000 + 0x100 = `0xE000E100`. `ISER[8]` is 8 × 4 = 32 bytes (0x20), `RESERVED0[24]` is 24 × 4 = 96 bytes (0x60); 0x20 + 0x60 = 0x80, matching the comment *Offset: 0x080*. So `ICER[0]` is at `0xE000E180` and `ISER[0]` at `0xE000E100` (F05, S2-2).
3. **The timer's registers.** The source's prose says "match control register"; its code writes `DIER` (comment: "interrupt … on update") and `CR1` (single mode). Voice (F07) and screen (S2-4) call them the timer's interrupt-enable register and its control register. `TIM2->DIER |= 0x01` sets bit 0 only.
4. **`ISER` is not a global enable.** The source calls `NVIC->ISER[0]` "a global interrupt-enable". It enables one interrupt in the interrupt controller; the processor-wide switch is something else. Voice and screen: "the interrupt controller", switch 2 (F07, F08, S2-4, S2-5).
5. **Order:** mask (`ICER`) ⇒ configure (`DIER`, `CR1`) ⇒ unmask (`ISER`) ⇒ start (`CEN`), as in the source (S2-5, S10-3).
6. **Pause beat 1:** nothing runs. With the controller's bit still clear, the handler is not called. What the hardware remembers as pending is processor-specific and is not claimed (S2-5 shows no pending flag).
7. **Fenceposts and jitter.** Fence: 100 m / 10 m = 10 gaps ⇒ 11 posts. Starting 0.5 ms before tick 4, the nth tick counted is at n − 0.5 ms: 5 ticks end at 4.5 ms, 6 at 5.5 ms. **Correction:** the source says the delay "will always be longer than the number of ticks indicated", which contradicts its own figure and its 1 ms examples. Voice (F15) and screen (S5-3): n ticks give between n − 1 and n ms; count one extra for at least n. The 1 ms cases (F16, S5-4): count 1 waits as little as a processor cycle, count 2 up to 2 ms less a cycle.
8. **Rollover numbers.** 2^16 ms = 65,536 ms = 65.5 s (so 70 s can't be measured); 2^32 ms = 4,294,967,296 ms ≈ 49.7 days; 2^64 ms ≈ 1.845 × 10^19 ms ≈ 0.58 billion years (F19, S6-3).
9. **`TimePassed` at the wrap.** 16-bit `tTime`, `TIME_MAX` = 65,535, `since` = 65,530, `now` = 5: 5 + (1 + 65,535 − 65,530) = 5 + 6 = 11. Correct as written, assuming `tTime` is unsigned and `TIME_MAX` is its largest value (the source implies both and defines neither). The grey caption that unsigned `now - since` already gives 11 is a series decision, and the recorded voice says it (F20, S6-4).
10. **`TimeSince` ⇒ `TimePassed`.** `TimeSince` is never declared; the function defined just before is `TimePassed`. Screen (S7-1): `if (TimePassed(lastFoodTime) > CHICKEN_FEED_TIMEOUT)`, with the tag *corrected*. The voice says "check whether the feed timeout has passed" and names no function.
11. **The empty `typedef`.** `typedef struct Task { … };` declares no type name, so the `typedef` is ignored; every other line uses `struct Task`. Screen (S8-3): `struct Task { … };`, with the tag *`typedef` with no name dropped*. The struct is laid out one field per line, as on the rendered page.
12. **Not from the source, labelled on screen.** The ferris wheel, its booth, ratchet, levers and bulbs (*illustration*, S0-2, S5-1, S6-2 to S6-4, S8-1 to S8-4, S10-3); the bill chips (S0-1); the register labels `R0`–`R3` and the one-line ISR `flag = TRUE;` (S1-1, *for example*); the half-built handler (S2-1); bits 5 and 11 of `ISER[0]` (S2-3, *for example*); the height board (S3-2, *illustration*); the tallies 5 and 5,000 (S4-1, the voice's numbers); the lamp panel and hourglass (S4-2, *illustration*); counter readings `1041`, `1200`, `7` (S5-1, S6-2, *for example*); the queue rail (S5-2); `DelayMs(1); // waits 1 to 2 ms` (S5-4, *for example*); `DelayMs(…)` (S6-1); `&eggTask` (S8-4, *for example*); the mystery box and the shapes (S10-2).
13. **Left out, as decided:** "illegal in the US" (F28 does not say it); a caption on `SchedulerRun`'s own rollover hazard (none); the Further Reading list; "these could be methods in a class".

## Appendix B: Pronunciation (as recorded)

The voiceover is final; this records the spoken forms used. `tools/gen-narr.mjs` (`SPOKEN`) supplied the hex spellings, NVIC, IRQ, ISR and this part's camelCase API names; the rest were written that way in the script (`narration/main/F*.txt`). Nothing here is to be re-recorded.

| Written | Spoken (narration spelling) | Where |
|---|---|---|
| IRQ | "I-R-Q" | F03 |
| ISR | "I-S-R" | F03 |
| NVIC | "N-vick" | F05 |
| `0xE000E000`, `0x100`, `0xE000E100` | "hex E-zero-zero-zero-E-zero-zero-zero", "hex one-zero-zero", "hex E-zero-zero-zero-E-one-zero-zero" | F05 |
| `0x80`, `0xE000E180` | "hex eight-zero", "hex E-zero-zero-zero-E-one-eight-zero" | F05 |
| `0x10000000` | "hex one-zero-zero-zero-zero-zero-zero-zero" | F06 |
| 32, 96 (bytes); 8, 24 (words) | "thirty-two", "ninety-six"; "eight", "twenty-four" | F05 |
| 28 | as a number | F06, F08 |
| `DelayMs` | "Delay M-S" | F13, F15, F17 |
| `TimeNow`, `TimePassed` | "Time Now", "Time Passed" | F18, F20 |
| `SchedulerRun`, `SchedulerAddTask` | "Scheduler Run", "Scheduler Add Task" | F23, F25 |
| 44,100 Hz | "44,100 hertz" | F13 |
| 65.5 s, 49.7 days, 0.58 billion years | as numbers | F19 |
| 65,535, 65,530 | as numbers | F20 |
| `TIME_MAX` | "time max" | F20 |
| n, n − 1 | "n", "n minus one" | F15 |
| *Moooo!* | "Moooo!" | F27 |

## Appendix C: Build plan

A Remotion project in `products/purpose-built/part11/video/`, with the recorded audio instead of new TTS:
1. **Copy the kit** from the newest remake, `products/built-for-the-unknown/video/`: `package.json`, the Remotion config, `src/kit.tsx` (`C`, `In`, `Card`, `Chip`, `Arrow`, the countdown `Ring`), `src/chrome.tsx` (chapter bumpers and the segmented progress bar, one segment per section, 11 here), `src/fx.tsx` (`Fx`, `Illus`), `src/lib.tsx`, `src/Board.tsx`, `src/Main.tsx`/`Root.tsx`/`index.ts`, `src/timeline.mjs`, and `tools/` (`stills.mjs`, `frame.mjs`, `meta.mjs`). Leave out that project's `motifs.tsx`, `scenes/` and `script.mjs`. **Set `C` to the series palette:** bg #16181d, text #ebe7e0, dim #8b919c, line #343a46, blue #6aa9ff, teal #5ec4b6, slate #9aa3b5, copper #e08a5b, lilac #b39dff, gold #ffbf5e, rose #ee8fd8, green #5fd99a, red #ff6b6b, plus lamp #f3e3b5 for the wheel's bulbs only; the ring is gold.
2. **Write `src/motifs.tsx`** for this video: the board (slate body, copper pins, `TIM2` dial with a `fill` prop, fox button with a `pressed` prop and pulse rings, feeder with a `hatch` prop and grain, chicken icon, optional nest, egg and red LED with a `lit` prop, a small code card slot); the register row (`bits` 8 or 32, `set` list, `highlight`, nibble grouping); the main loop ring (token with a `speed` and `stopped` prop, stations with labels, a `clamped` state); the wheel (`cars` count, `step` integer that only ever changes by whole cars with a short eased click, car labels/numbers, tags, `chained` cars, `bulbs` on/off, booth with counter and levers, ratchet, `size`); and a C `CodeCard` with role gutters (blue application, teal interface, lilac register access, rose ISR) and line highlight/underline props.
3. **Audio.** Copy `deck/audio/F01.mp3 … F29.mp3` unchanged into `video/public/audio/`.
4. **Timing.** Build `video/src/timing.json` from the 29 `deck/audio/FNN.js` files (`global.window = {}; require('./FNN.js'); window.NARR.FNN`): for each scene, `duration`, `cues`, `gaps` and `words` (`{w, s}`). **No TTS is run.** Scene ids are `F01 … F29`; scene length is the audio duration plus a 0.3 s tail, with about 0.6 s between the end of one voice and the start of the next (no end holds). Each animation step is keyed by a cue name (`'s2'`) or by a recorded time key (`'14.56s'`, the word's start as written in this outline); a helper `at('masked.', 14.56)` that finds the nearest matching word in the scene's `words` keeps the code readable and checks this outline's time.
5. **Pauses.** F08 has one 4.0 s gap, 11.807–15.804 s; F15 one, 12.513–16.510 s; F20 one, 24.999–28.996 s. The countdown ring runs exactly over each; every other element in those scenes is frozen for the gap, and nothing else is drawn in the top-right corner while the ring is up.
6. **Heavy effects** (`@remotion/effects/<name>`, through `Fx` / `<HtmlInCanvas width={1920} height={1080} effects={[…]}>`), each gated to its window and layer, each layer kept fully inside the viewport, and faded with an overlay, never with wrapper opacity (`REMOTION_GUIDE.md` §8):
   - `lut` (S1-1, F03): on the vector-table layer only, 16.96 to about 18.4 s. It needs an inline `.cube` built in code: draw the table's rows as distinct greys (one luminance step per interrupt number) and build a table that maps every grey to near-black except the requested row's grey, which maps to rose #ee8fd8. A 33³ table should hold the steps apart; check that neighbouring greys don't bleed into rose;
   - `flannel` (S2-3, F06): on the tarp layer only, over the timer's gate in the board inset, 14.56 to about 16.6 s. It textures its input rather than replacing it (as found in an earlier build), so give it an opaque tarp shape in a mid colour; set `baseColor` to a muted lilac and `stripeColor` to the ground, `size` about 48; then cross-fade by overlay to the plain lilac cover;
   - `wave` (S3-1, F09): on the timeline layer only (the line, its slivers and the *x*/*y* marks), 29.84 to about 31.9 s, `direction: 'horizontal'`, `amplitude` easing 0 → ~12 px → 0, `phase` advancing with the frame. `wave` ripples existing pixels (unlike `waves`, which draws stripes);
   - `tile` (S5-1, F13): on a layer that holds the one-millisecond window, scaled so the window is the layer's source and the repeats fill the scope, 5.76 to about 7.3 s, `horizontal: true`, `vertical: false`. `tile` mirrors alternate copies (found in an earlier build), so the window's pulse is drawn exactly symmetric; then the plain SVG pulse train replaces the layer;
   - `rainFall` (S6-3, F19): on a full-frame overlay above the three wheels, 25.12 to about 27.6 s, `time` driven from the frame, `drops` a few thousand rather than the default 100,000, `appearance: 'soft-solid'` in dim #8b919c so it reads as rain over the dark ground; the bulbs go dark by plain props;
   - `hue` (S9-1, F26): on each paper as its own small layer, with a fixed `degrees` per kind (0, 120, 220), 25.36 to about 28.4 s; check that the turned golds read as three distinct, legible colours, then replace them with plain fills in those colours.

   **Their parameters are unchecked;** read each `.d.ts` before building, and test each on a full-size still before building the scene round it.
7. **Stills, review, render.** Stills at every cue and quoted time (`tools/stills.mjs`), checked against this outline; then a review pass for the restraint rules (one moving idea, nothing moving in silence or during a gap, the top-right corner clear while the ring is up, no series line anywhere, no person drawn beyond S4-1's flat figure, no brand or logo, every illustration and example labelled, code exactly as Appendix A); then render to `out/wait-for-the-tick.mp4` (1920×1080), with chapters and captions from `tools/meta.mjs`. Expected length about 16:06.
8. **Not part of this plan:** publishing, uploading, committing, and any change to the recorded audio.

## Appendix D: Decisions

- **Title.** *Wait for the Tick*, the old deck's title and the recorded title line (F02). The old outline's alternatives (*Two Switches and a Tick*, *The Interrupting Cow*) are dropped.
- **Recorded lines that break a rule:** none.
  - F02 ("This video sets one up properly") and F03 ("This video is about what comes before step one") refer only to this video.
  - F28's interview advice is the source's closing question used as the series decided: no names, no "interview question from…", and "illegal in the US" left out. It mentions "someone", "people" and "lunch"; nobody is drawn.
  - F11's "a person" is drawn as one plain flat stick figure.
  - F29's last line is the series' one-line answer; it names no series.
- **No heavy-effect swap.** All six allotted effects are used, each once.
- **On screen versus the old reveal.js deck:**
  - The series line "Purpose-Built · video 11 of 11" is dropped from the title (F02) and from the recap's end (F29).
  - **The refresher's handler (S1-1).** The old storyboard's refresher had the chicken press the button but lit `TIM2_IRQHandler` and `gFeedChicken = TRUE`, a mismatch. The voice says only "the handler's address" and "one line that sets the flag", so the screen shows *button's handler* and a generic `flag = TRUE;` (*for example*).
  - The old static five-beat strip (F03) becomes a detour off the main loop back to a bookmark, with the lookup made visible by `lut`.
  - The old dashed-line-and-✗ (F04) becomes a pulse into a handler still being built, then a gate shut first.
  - The old arrows unpacking the line (F05) become the address built and laid along a memory tape, pin by pin.
  - The old two rows and correction tag (F06) keep the rows; the bit is now walked from 0 to 2, stopped, and walked on to 28, and the masking is a tarp over the gate (`flannel`).
  - The old switch path (F07, F08) is kept as plain diagram motion: it is the subject's own mechanism.
  - The old two columns of icons (F09) keep their content; the ring buffer turns, and the determinism line ripples (`wave`).
  - The old rule card with three chips (F10) becomes the ride's "you must be this tall" board.
  - The old stick figure and chip (F11) are kept as the same question asked of both, with tallies; the old idle-loop circle (F12) becomes the operator's round past panel lamps.
  - The old pulse train (F13) is born from one millisecond's pulse by `tile`, and the counter is the wheel's booth.
  - The old fence (F14) becomes the queue rail to the wheel; the old tick-line reveal (F15) becomes a stopwatch started between ticks; the old two gold bars (F16) become range bars on one ruler.
  - The old odometer (F19, F20) becomes the wheel itself, which rolls over by coming round to car 0; three wheel sizes for 16, 32 and 64 bits; the 64-bit wheel's "power cut" is rain (`rainFall`).
  - The old metronome and task list (F23, F25) become the wheel's ratchet and its cars; a disabled task is a chained car; the slow task is a car that won't leave the platform.
  - The old newspaper press (F26) is kept (it is the voice's own analogy); its colour change into several kinds is `hue`.
  - The old sequence diagram (F27) is kept as the source's own figure; its message numbers and directions follow the source (1, 2, 4, 7 Me → You; 3, 5, 6, 8 You → Me; only 8 dashed). The voice says "Knock knock" once, so the two *Knock!* arrows land on its two words.
  - The old interview card and lunch icon (F28) are kept; the mystery-device test and the shapes are added for the voice's last two beats.
  - The old recap lines over the board (F29) become four cars of the wheel brought to the platform, with the height board as a callback.
- **Ferris-wheel world.** Every metaphor is from the fairground ferris wheel: the wheel and its cars, the platform, the booth and its counter, the ratchet, the levers, the chained car, the queue rail, the height board, the panel lamps, the tarp over a closed ride and the rain. The chicken, the fox, the feeder, the fence and the newspapers are the source's own examples and are drawn plainly, not as metaphors.
- **Heavy effects.** Each sits where its meaning is the slide's idea: `lut` a lookup table, for the vector table; `flannel` the tarp over a masked interrupt; `wave` determinism lost; `tile` one pulse repeated into the tick; `rainFall` the power cut a 64-bit counter will never outlast; `hue` one kind of news becoming many.
- **Page tags** are PDF pages from the old outline's section tags: 11.1 pp. 157–158; 11.2 p. 157; 11.3 pp. 157–158; 11.4 pp. 158–159; 11.5 p. 159; 11.6 pp. 159–162; 11.7 p. 162; 11.8 pp. 162–163; 11.9 pp. 163–164; 11.10 p. 164; 11.11 pp. 166–167.
- **Build deviations (storyboard build, 2026-12-12).**
  - F10: *not this ride* is a gold label with no ✗; the voice doesn't call it a failure, so the ✗ rule (pass/fail marks only where the voice says something fails) keeps it plain.
  - F09: `wave` runs `direction: 'horizontal'` (it moves pixels up and down along the line); the *y* mark's sway is a plain DOM offset alongside it.
  - Added small labels not in the outline: *waiting for time to pass* (F12), *time passed* as the first paper kind (F26), *the same question?* on F28's question card, *different minds* / *people just like you* / *corners left empty* (F28), and *publish and subscribe in miniature* under F29's teal placard.
  - F27: the second *cow…* arrow is a short stub with no head, as the outline asks; the overlay sits under the lifelines.
  - F29: the switches, register row, mini height board, tags and press are drawn inside the four placards (quadrants round the wheel), not hanging from the cars.

## Appendix E: Coverage

| Frame | Slide | Old beat (`frames.js` `b`) | PDF pages |
|---|---|---|---|
| F01 | S0.1 | 11.1 | pp. 157–158 |
| F02 | S0.2 | 11.1 (title) | p. 158 |
| F03 | S1.1 | 11.2 | p. 157 |
| F04 | S2.1 | 11.3 (disable first) | p. 157 |
| F05 | S2.2 | 11.3 (one line taken apart) | pp. 157–158 |
| F06 | S2.3 | 11.3 (set/clear, bit 28) | p. 158 |
| F07 | S2.4 | 11.3 (two switches) | p. 158 |
| F08 | S2.5 | 11.3 (pause beat 1) | p. 158 |
| F09 | S3.1 | 11.4 (uses and costs) | pp. 158–159 |
| F10 | S3.2 | 11.4 (special power) | p. 159 |
| F11 | S4.1 | 11.5 (polling) | p. 159 |
| F12 | S4.2 | 11.5 (idle loop, timeout, sleep) | p. 159 |
| F13 | S5.1 | 11.6 (tick, `DelayMs`) | pp. 159–160 |
| F14 | S5.2 | 11.6 (fenceposts) | pp. 160–161 |
| F15 | S5.3 | 11.6 (jitter, pause beat 2) | pp. 160–161 |
| F16 | S5.4 | 11.6 (pick your side) | pp. 161–162 |
| F17 | S6.1 | 11.7 (don't block) | p. 162 |
| F18 | S6.2 | 11.7 (`TimeNow`, `TimePassed`) | p. 162 |
| F19 | S6.3 | 11.7 (rollover sizes) | p. 162 |
| F20 | S6.4 | 11.7 (`TimePassed` code, pause beat 3) | p. 162 |
| F21 | S7.1 | 11.8 | pp. 162–163 |
| F22 | S8.1 | 11.9 (why a scheduler) | p. 163 |
| F23 | S8.2 | 11.9 (scheduler loop) | p. 163 |
| F24 | S8.3 | 11.9 (`struct Task`, interface) | pp. 163–164 |
| F25 | S8.4 | 11.9 (add, run, limits) | p. 164 |
| F26 | S9.1 | 11.10 | p. 164 |
| F27 | S10.1 | 11.11 (interrupting cow) | p. 167 |
| F28 | S10.2 | 11.11 (interview) | p. 166 |
| F29 | S10.3 | 11.11 (recap) | — |

Not used, as in the old outline: the Further Reading list; the aside that the task functions could be methods in a class; the long interview-etiquette discussion beyond F28's lines; the RTOS-determinism footnote (not in the recorded voice).

## Appendix F: Device ledger

One line per slide: its main device, and its heavy effect if any. The recurring elements (the board, the register row, the main loop ring, the wheel, the countdown ring) are not counted as devices.

| Slide | Main device | Heavy effect |
|---|---|---|
| S0-1 | the timer's dial emptying into one fall of grain; the bill of four pieces | — |
| S0-2 | the rose line drained of its colour; the wheel's first tick under the title | — |
| S1-1 | a detour off the main loop and back to a bookmark; the vector table graded through a lookup | `lut` |
| S2-1 | a pulse into a handler still being built, then a gate shut first | — |
| S2-2 | the address computed and laid out along a memory tape | — |
| S2-3 | one bit walked from 0 to 2 and on to its true place, 28; a tarp over the masked gate | `flannel` |
| S2-4 | two switches in series, each from a different part of the manual | — |
| S2-5 | a pulse that stops at the open switch (callback S2-4) | — |
| S3-1 | a ring buffer filled from behind; a timeline that won't hold still | `wave` |
| S3-2 | the ride's "you must be this tall" board | — |
| S4-1 | the same question asked until only one side tires, with two tallies | — |
| S4-2 | the operator's round past the panel lamps; an hourglass on the hardware lamp | — |
| S5-1 | one millisecond's pulse tiled into a train, stepping the wheel | `tile` |
| S5-2 | queue-rail posts planted along 100 m | — |
| S5-3 | a stopwatch started between two ticks | — |
| S5-4 | two range bars on a millisecond ruler | — |
| S6-1 | the loop clamped while the fox bell rings (callback S4-2) | — |
| S6-2 | a tag clipped to one car, and the arc of cars counted since | — |
| S6-3 | three wheels of three sizes, each coming round to zero; rain and the bulbs out | `rainFall` |
| S6-4 | the rollover branch evaluated term by term, then counted car by car (callback S6-3) | — |
| S7-1 | a gold stretch between two lines of code, filled with other work | — |
| S8-1 | the loop's checks lifted into the wheel's cars | — |
| S8-2 | the wheel's ratchet clicking once a second | — |
| S8-3 | a car's placard filled field by field, then locked behind the booth's levers | — |
| S8-4 | cars arriving at the platform: passed, run, skipped; one car that won't leave | — |
| S9-1 | one press, many readers, then many kinds of news | `hue` |
| S10-1 | the knock-knock joke as a sequence diagram, cut across by a moo | — |
| S10-2 | the mystery-device test; shapes that fill a problem | — |
| S10-3 | four cars brought to the platform, one per recap line (callback S3-2) | — |
