# Make It Happen Again *(working title)*
### Bugs that can't happen, faults caused on purpose, and the flight recorder a crashing processor can leave you

*An outline for one video on Chapter 9, "Getting into Trouble", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 266–281. The printed page number is one less. Figure 9-1 and the memory-map table were read from the rendered pages. Bracketed page tags are PDF pages, for the builder only. `check/check.py` checks every number, bit pattern, address and worked example on screen (79 checks pass).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-18).** Rendered: 42 scenes, 19:20, voiced by Clyde on eleven_v4. The MP4 is `out/make-it-happen-again.mp4`, with `chapters.txt` and captions (`make-it-happen-again.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render). "Cortex-M" is respelled "Cortex Em" for the voice only (`src/spoken.mjs`).

- **It is standalone.** It assumes no other video and never mentions one. The stack, the heap and interrupts get one line each where they first matter.
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview question". No forward references outside this video.
- **No people**, no named products, vendors, websites or blog posts. The processor family (Cortex-M) is named because the fault-handling code depends on it. The rubber duck is a toy, not a person, and has no owner.
- **Nothing is compiled or run.** The C, assembly and linker script are the source's own, corrected by reading where they are wrong (Appendix A). Bit patterns, addresses, byte orders and sizes are recomputed in Python.
- **Invented numbers are labelled.** The name length, frame size, stack sizes, version count and map-file address are not in the source; each is tagged *for example* on screen.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S2.3, S4.4, S4.9, S7.4), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below and callbacks named as callbacks (S5-4, S7-7, S9-1, S9-2).
- **The world is an accident-investigation hangar,** at night, under floodlights. The wreck of a small device is laid out on a gridded concrete floor, every piece tagged; a test rig recreates failures on purpose; a flight recorder is recovered and read. **The floor grid is memory**, laid out by address: a bay of racks for flash, a bay for RAM, and bare concrete where there is no memory at all. Investigators are never people: the investigator is a **small inspection drone** with a spotlight. Code, registers and addresses stay plain; the hangar carries the metaphors. Everything from the hangar is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **The drone** | The investigator's attention, and the debugger's eye. There is one, and it is never in two places |
| R2 | **The floor grid** | Memory, by address: flash racks, the RAM bay, bare concrete with nothing behind it. Anything that lands on bare concrete makes a red cone pop up: a fault |
| R3 | **Evidence tags and strings** | Small yellow tent tags: every value, register or address shown in the hangar sits on one. A pointer is a string from a tag to the square it points at |
| R4 | **The test rig** | A clamp-and-gimbal frame with a board in it and a red fault lamp: failure made on purpose |
| R5 | **The sweeper** | A small autonomous floor sweeper that crosses the RAM bay at every reset: start-up code zeroing and setting globals |
| R6 | **The flight recorder** | An orange box: the core dump, from S7 on |
| R7 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `radialProgressiveBlur` | S3-3 | Everything not needed to cause the bug goes out of focus: the minimal reproduction |
| `invert` | S3-4 | The question turned inside out: not "what caused it?" but "how would I cause it?" |
| `tvSignalOff` | S4-2 | The processor stopped in its tracks by a fault |
| `noiseDisplacement` | S4-5 | An uninitialized pointer: it points at whatever was left there |
| `zoomBlur` | S6-3 | The saved program counter takes you straight from the whole wreck to one line of code |
| `filmBurn` | S7-1 | The reset destroys any record kept in ordinary RAM |

None is used by the outlines of chapters 6, 7 or 8 (What Runs Next, Keep the Bytes Moving, Will It Keep Up?).

**Libraries beyond the kit** (from `JS_ANIMATION_CAPABILITIES.md`): Rough.js "two voices" for the case board, where sketched cards are theories and the one fact is drawn clean (S3-4, untried there), and teacher's marks on the build log (S9-1, untried there); Matter.js for frames dropping into a task's stack shaft (S5-4, M01 idea in new material); three.js for the orthographic "toy" view of the memory map (S7-2, untried there) and the clipping-plane cutaway of the flight recorder (S7-6, T06 idea); Rapier cloth for the dust sheet that hides a bug (S8-1, P03 idea); D3 for the stack's tide line (S8-2).

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20¾ min: 10 parts, 42 beats, four 4 s pauses (narration 16,275 characters at 13.5 a second = 20:06, plus pauses and gaps = 20:46; Appendix C) |
| **Audience** | Someone who writes firmware that mostly works, and now has a bug that can't possibly be happening |
| **Thesis** | An impossible bug is one you haven't explained yet. Ask the dull questions first. Then alternate: make it happen again, smaller and on command; explain it, backwards. Break things on purpose so you know what each failure looks like. A hard fault is the processor telling you what went wrong and where; read it, and have it leave you a record that survives the reset |
| **One-line answer** | Make it happen again, explain how it could, and let the processor tell you where |

**Terms, each explained once where it first appears**
- **Compiler warning**, **optimization**, **volatile**, **Heisenbug**.
- **Reproduce**, **minimal reproduction**, **last known good**, **rubber duck**.
- **Hard fault**, **exception**, **vector table**, **usage fault**, **bus fault**, **null pointer**, **watchpoint**.
- **Unaligned access**, **little-endian**, **stack frame**, **return address**, **heap**, **buffer overflow**, **canary**, **stack overflow**.
- **Main stack**, **process stack**, **link register**, **program counter**, **fault status registers**.
- **Core dump**, **linker script**, **text**, **data**, **B S S**, **no load**, **map file**.
- **Red zone**, **high-water mark**.

**Palette.** Hangar night `#15181c` and concrete `#3a3f45`; grid lines `#56606b`; floodlight `#e9eef2`; tag yellow `#f2c230`; recorder orange `#ff6a13`; found teal `#3fb6a8`; fault red `#e0413a`.

**On screen.** Code in mono, at least 26 px, with the line being discussed lit and the rest dimmed. Hex always with `0x` and spoken digit by digit. An address and a value are never shown in the same colour: addresses grey, values yellow (they sit on tags).

---

## S0. Cold open (~0.5 min) *[p. 266]*

**S0.1: It can't be happening**
- *On screen:* *resets about once a week* (*for example*) · *never on the bench* · *never with the debugger attached*; title, *Make It Happen Again*.

> A device in the field resets about once a week. Never on your desk, never with the debugger attached. You've read the code ten times, and it's fine. So it can't be happening. And yet it is. This is about bugs like that: how to make an impossible bug happen again, how to break things on purpose so you know what failure looks like, and how to get a crashing processor to leave you a record.

*Animation, slide S0-1 · Lights up in the hangar*
- A dark hangar. Floodlights come on one bank at a time, each revealing more of a gridded concrete floor with the pieces of a small device laid out on it, every piece beside a yellow tag.
- The drone lifts off a bench and sweeps its spotlight along the rows. It stops over one square that has a tag and nothing else. The tag reads *?*, and the title settles above it.

---

## S1. The dull questions first (~1.0 min) *[pp. 266–267]*

**S1.1: Before anything clever**
- *On screen:* *Is it powered? Are you sure? · Is it running the code you think? · Can you test just that part? · Errata? The right part number? · Comes and goes: timing? stack overflow? · Uninitialized variables? · Optimizations off? · A ground loop?*

> Before anything clever, ask the dull questions. Is it powered? Are you sure? Is it running the code you think it is? Can you test just that part? Have you read the chip's errata, and is it really that part number? If it comes and goes, is it timing, or a stack overflow? An uninitialized variable? Does it happen with optimizations off? Surprisingly often, it ends at question one or two. Keep your own list. It grows every time you're wrong.

*Animation, slide S1-1 · The walk-round*
- A printed clipboard hangs by the hangar door, its checklist lines lighting one by one as the questions are asked (plain kit).
- The drone sets off on its walk-round. Its first stop is the wall socket: the device's plug is half out. The drone nudges it home, the first box gets a tick, and the rest of the list stays unticked. Nobody needed it today.

**S1.2: Warnings are a gift**
- *On screen:* `if (i = OH_NO_THIS_IS_WRONG) {}` · `if (i == YES_I_MEANT_TO_DO_THIS) {}` · *warning: assignment in a condition* · *Turn them all on. Fix them all.* · `// START_MY_COMPANY_MODIFICATION … // END_MY_COMPANY_MODIFICATION`, *or keep a patch*.

> The worst bugs are often typos your eyes slide straight over. One equals sign where you meant two, and the if assigns instead of comparing. The compiler can tell you. So turn on every warning, and fix every one. Vendor code may not build cleanly; leave it alone unless you must. If you do change it, mark each change with a comment, so you can carry it to the next release.

*Animation, slide S1-2 · Raking light*
- The two `if` lines lie on the floor like exhibits. An inspection lamp is lowered until its light rakes across them at a shallow angle. The doubled `==` casts two small shadows; the single `=` casts one, and a dashed outline of the missing stroke appears beside it with a warning tag hanging off it.
- Behind, the vendor files sit as sealed crates. One crate is opened; bright tape is wrapped round the changed part, top and bottom, where the two comments go.

---

## S2. When optimization bites (~2.3 min) *[pp. 267–268]*

**S2.1: Faster, and harder to follow**
- *On screen:* *optimized: steps move, variables live in registers, unused ones vanish* · *debugger: `x` = optimized out* · *Almost never the compiler's fault.* · *Undefined behaviour: each compiler may choose.*

> Turn on optimization, and the compiler reorganizes your code to run faster. Steps move. Variables live in registers, and vanish once they're done with. The debugger jumps about, and tells you a variable doesn't exist. Sometimes the program starts doing wrong things. That's almost never the compiler's fault. It's the code. Now and then it's the language: where C leaves behaviour undefined, each compiler may do what it likes.

*Animation, slide S2-1 · Footprints out of order*
- Eight numbered lines of code are laid in a column on the floor. The drone steps through them and its spotlight leaves a numbered footprint on each line it visits: 1, 2, 5, 3, 7, 4, 8 (*illustration*). The footprints make a zigzag, not a ladder.
- The drone reaches for the tag of variable `x`. The hook is empty, and a small card hangs there instead: *optimized out*.

**S2.2: The flag that vanished**
- *On screen:* the source's code: `int global = 0;` · `void isr(void) { global = 1; }` · `main: global = 0; while (1) { if (global == 1) { printf("Interrupt occurred!"); } }`.

> Here's a classic. An interrupt, a function the hardware calls out of the blue, sets a flag. The main loop keeps checking it. Without optimization it works. With it, the compiler looks at the loop and sees that nothing in it ever changes the flag. So it reads the flag once, or drops the check altogether. It can't know that an interrupt will change it from outside. The message never prints.

*Animation, slide S2-2 · The card on the cart*
- The main loop is a small rail cart circling a loop of track on the floor, passing the flag's tag, `0`, on every lap. On the first lap it reads the tag and copies the number onto a card clipped to its own front; from then on it reads only the card.
- Behind it, an arm marked *interrupt* flips the real tag to `1`. The cart comes round again, reads its card, and sees `0`. The message panel stays dark.

**S2.3: Pause: one word**
- *On screen:* the same code with an empty slot before `int global = 0;` · *Which one word makes the loop read the flag every time?*; the ring.

> So, a question. You may add one word to this code, and nothing else. Which word tells the compiler to read the flag from memory every single time? <gap 4>

*Animation, slide S2-3 · An empty slot*
- The code card under one still lamp, with the empty slot before `int` outlined in yellow. Then it's still.

**S2.4: Answer: volatile**
- *On screen:* `volatile int global = 0;` · *volatile: this can change behind your back; read it every time* · *global or `static`: starts at 0* · *local: starts as whatever was there*.

> Volatile. It says: this can change behind your back, so read it every time. Use it for anything shared with an interrupt. Optimization also packs variables tighter, and that exposes an old bug. Globals and statics start at zero. A function's local variables don't. They start as whatever was left in that memory, and with a new layout, what was left changes.

*Animation, slide S2-4 · A swept bay and a used one*
- The word drops into the slot. The cart's card falls away; on the next lap it reads the tag itself, gets `1`, and the message panel lights.
- Then two floor bays side by side. The sweeper (R5) crosses the global bay, and every square is left with a clean chalked `0`. The local bay beside it is never swept: scuffs and old tags from the last function lie about, and a new variable set down there simply takes the number of the tag it lands on.

**S2.5: Four ways to poke it**
- *On screen:* *1 mark shared variables `volatile` · 2 make suspects global for now (they start at 0) · 3 add spare room at the ends of arrays · 4 slow it down* · *If one helps, dig there.* · *Heisenbug: gone when you add a print*.

> So if code breaks only when it's optimized, try four things. Mark shared variables volatile. Make suspects global for a while, which starts them at zero. Add spare room at the end of arrays, to catch writing one past the end. And slow the system down a little. If any of these makes it work, that's where to dig. Optimize harder, and you'll meet the Heisenbug, which vanishes when you add one print statement.

*Animation, slide S2-5 · Four probes*
- The test rig (R4) holds the board, its fault lamp lit. Four probe arms swing in one at a time, each with its label. The first two touch and nothing changes.
- The third adds one spare square to the end of a row of array squares. A scorch mark that used to land on the neighbouring variable now lands on the spare, and the fault lamp goes out (*illustration*). A tag drops on that row: *dig here*.

---

## S3. Impossible bugs (~2.2 min) *[pp. 268–269]*

**S3.1: "Should" is a useless word**
- *On screen:* ~~*should*~~ · *Assume it happens. Find how.* · *1 reproduce it · 2 explain it · switch when stuck*.

> There's no such thing as an impossible bug. Code should work first time, too. Should is a useless word. Stop thinking about how it can't happen. Assume it does, and dig into how. There are two ways in. Reproduce it, or explain it. Use both, and switch to the other whenever you get stuck.

*Animation, slide S3-1 · Two ends of the hangar*
- The hangar from above. At one end is the test rig; at the other, a case board on an easel. The drone flies to the rig, stops, turns, and flies to the board; its path is drawn behind it, and after two trips it is a figure of eight.

**S3.2: Make it happen again**
- *On screen:* *Reproduce it. Then again. Write down every step, even the silly ones.*

> Reproducing it comes first, and it's the critical step. If you have to hop on one foot and cluck like a chicken, do that. Make it happen again. And again. Write down every step, including the ones that shouldn't matter. If that's how the bug comes back, they matter.

*Animation, slide S3-2 · The replay*
- On the rig, a short sequence plays: power on, press the button, tilt the board, wait (*illustration*). The fault lamp lights. The sequence plays again, and the lamp lights again.
- A strip printer beside the rig prints each step as it happens. One line reads *fan in the corner switched on*, with a tag beside it: *shouldn't matter*. On the third replay the fan is left off, and the lamp stays dark. The line is circled.

**S3.3: Smaller, and on command**
- *On screen:* *1 reproduce it · 2 with the least code · 3 does the last good version still work? when did it start? · 4 on command, or at boot · 5 running the code you think? · 6 really the least code?* · *for example: 100 versions, halve each time: 7 tries*.

> Then shrink it. Cut away code until only what the bug needs is left. Go back to the last version that worked. Does it still work? When did the bug arrive? With a hundred versions in between, test the middle one and keep halving: seven tries finds it. Make it happen on command, or at boot, not after ten steps. Check you're running the code you think. Then ask: is this really the least code that shows it?

*Animation, slide S3-3 · Down to one bracket*
- The whole wreck on the floor grid, seen from above. `radialProgressiveBlur` grows from the edges in, and each part that goes soft is lifted off the grid, until only one bracket and its two bolts are left sharp in the centre.
- Along the bottom, a row of 100 numbered crates. A barrier slides to the middle, then to the middle of what's left, seven times, and stops between two crates: *good · bad*.

**S3.4: Explain it, backwards**
- *On screen:* *1 describe the symptoms · 2 list every possible cause* · *Not "it doesn't work": what, how different, which version, which board?* · *If you wanted to cause this, how would you?*

> The other way in is to explain it. Start with the symptoms, in detail. Not "it doesn't work". What happens? How is that different from what you expected? Which version, which board? Then turn the usual question round. Assume the bug is real, and list every possible cause. Cosmic rays are allowed. Better still, ask: if I wanted to make this happen, how would I do it?

*Animation, slide S3-4 · The negative*
- The case board, in two voices (Rough.js, the untried "two voices" idea): the card in the middle, *the symptom*, is the one fact, so it is drawn in clean, exact lines and written out in full. Arrows point in to it from the edges, the usual way of looking.
- On "turn the usual question round", `invert` flips the board to its negative. Now the arrows point *out* from the symptom to a ring of blank cards, and each fills in, sketched with a wobbly hand-drawn edge because each is only a theory: *timing*, *stack*, *uninitialized*, *power*, *cosmic ray*.

**S3.5: Tell the duck, then measure**
- *On screen:* *3 tell a duck · 4 note what each change does · 5 what changed since it last worked? · 6 get a review* · *You can't fix what you can't measure.*

> Next, explain it all out loud, to anyone, even a rubber duck. You'll often stop halfway, because you've just heard the gap. Write down what each change does; after the third tweak you won't remember. Ask what's changed since it last worked, and get the code reviewed. But explaining only gives you theories. To test them you need data, and that means reproducing it again. You can't fix what you can't measure.

*Animation, slide S3-5 · The duck on the bench*
- A yellow rubber duck sits on the bench. The drone hovers in front of it, and a sound line runs from the drone towards the duck, then stops halfway. The drone's lamp blinks once.
- One card on the case board gets a red pin. The drone turns and flies back to the rig.

---

## S4. Crashing on purpose (~4.8 min) *[pp. 269–272]*

**S4.1: Love letters from the processor**
- *On screen:* *hard fault: the processor has found something catastrophic* · *an exception, with its handler in the vector table* · *outranks ordinary interrupts* · *default handler: loop forever, or reset*.

> When the processor spots something catastrophic in the code it's running, it raises a hard fault. It's an exception, like an interrupt, with its handler in the vector table, but it outranks every ordinary interrupt, so you can't turn it off like one. Be glad it exists: something is trying to tell you what went wrong. Unless you've written your own, the handler just loops forever or resets. So let's cause faults on purpose, and see what each one looks like.

*Animation, slide S4-1 · The row of pull handles*
- Along the hangar wall, a row of labelled alarm handles: the vector table. Ordinary ones each have a small hinged cover that can be closed. The top one, red, *hard fault*, has no cover.
- Its wire runs down behind the wall into a loop of cable that just goes round and round: the default handler. Then the rig is wheeled under the handles, with a sign: *on purpose*.

**S4.2: Divide by zero**
- *On screen:* `int divide_by_zero(void) { int a = 1; int c = 0; int b = a/c; return b; }` · *desktop: the program is killed by a signal* · *Cortex-M, trap off: `b` = 0, and it carries on* · *trap on: usage fault → hard fault*.

> Start by dividing by zero. On a desktop, the program is killed with a signal. On a Cortex M microcontroller, it depends on one bit in the configuration and control register. Trap off, and the division quietly gives zero, and the program carries on with a wrong number. Trap on, and you get a usage fault, which arrives as a hard fault unless usage faults have their own handler. The processor stops in its tracks until the watchdog or a reset.

*Animation, slide S4-2 · The monitor on the rig*
- The rig has a small monitor scrolling readings. Trap off: the division runs, `b = 0` scrolls past, and the readings carry on down the screen, one of them now quietly wrong.
- Trap on: the same division, and the monitor gets `tvSignalOff`. The picture squeezes to a bright line, then a dot, then black. The fault lamp lights.

**S4.3: Talking to things that aren't there**
- *On screen:* the source's `write_to_null`: `int* global_ptr_to_null = NULL;` · `int* global_ptr_uninitialized;` · in the function, `int* ptr_to_null = NULL;` · `int* ptr_uninitialized;` · four writes of `10` · *NULL is address 0: maybe flash, maybe nothing*.

> Next, the null pointer. Null is zero, and zero is an address. It might be the start of flash, which you can't simply write to. It might be no memory at all. Here are four writes through four pointers: a global set to null, a global never set, a local set to null, and a local never set. Writing to flash, or to an address with no memory behind it, can raise a bus fault or a memory fault, depending on the chip and its setup.

*Animation, slide S4-3 · Hang it where?*
- The floor grid (R2) in full: the flash bay of racks, the RAM bay, and a wide stretch of bare concrete painted *nothing here*. The drone carries a tag reading `10`, sent to square zero.
- At square zero it meets a flash rack bolted shut, and the tag can't be hung. Sent to a bare square, it finds nothing to hang it on at all, and a red cone pops up under it.

**S4.4: Pause: which one is worst?**
- *On screen:* the four writes, each with `/* address ? */` · *Three of these write to address zero. Which one doesn't? Why is it the worst?*; the ring.

> Three of these four writes go to address zero. Which one doesn't? And why is that one the most dangerous of the four? <gap 4>

*Animation, slide S4-4 · Four strings*
- Four tags on the bench, each tied to a string that runs off the bottom of the frame. Then it's still.

**S4.5: Answer: the one that might work**
- *On screen:* `global_ptr_uninitialized`: *a global, so it starts at 0* · `ptr_uninitialized`: *whatever was left on the stack* · *It may work. Sometimes.*

> The local that was never set. The uninitialized global is zero, like null, because globals start at zero. But the local holds whatever was left on the stack. It may point at nothing, and fault. Or it may point at real memory, and quietly change something. That's worse than a fault. It works, sometimes, depending on what ran before. Which is a polite way of saying: at random.

*Animation, slide S4-5 · The string that won't lie still*
- The camera follows the four strings across the floor grid. Three run straight to square zero. The fourth's far end is under `noiseDisplacement`: it wanders, and each time it settles it's on a different square. Once on bare concrete, where a cone pops up. Once on a live part in the RAM bay, whose tag quietly changes to `10`, and no cone appears.

**S4.6: Watchpoints**
- *On screen:* *breakpoint: stop at a line · watchpoint: stop when an address is touched* · *in hardware: instant, but only a few · in software: checked after every step, very slow*.

> A tool for exactly this: the watchpoint. A breakpoint stops when the program reaches a line. A watchpoint stops when something touches an address. Done in hardware, it halts the moment that memory changes. Ask for more than the hardware has, and the debugger checks after every step instead, which is painfully slow. They're superb for catching stack overflows and stray writes.

*Animation, slide S4-6 · A tripwire on one square*
- A thin laser tripwire is strung a hand's height above one square in the RAM bay. A stray tag is thrown across the floor; the moment it crosses the beam, everything in the hangar freezes in mid-air, the drone included.
- Then the software version: no beam. The drone has to fly back and look at that square after every single step, and a step counter beside it crawls.

**S4.7: Code that can't be run**
- *On screen:* `void (*fun_ptr)(void);  // global: starts at 0` · `fun_ptr();` · `int instruction = 0xE0000000;` · `return bad_instruction();` · *Cortex-M: address 0 holds the starting stack pointer, not code* · *a code address must be odd: both jumps fault at once* · *usage fault*.

> Now, code the processor won't run. Call a function through a pointer that's still zero, and it jumps to address zero. On a Cortex M, what's there is the starting value of the stack pointer, not an instruction. Or store hex E followed by seven zeros in a variable, and jump to that. On this family both fail before anything is decoded: a code address must be odd, and these are even. It's a usage fault. In real code, it means a function pointer has gone bad, or code running from RAM was written over.

*Animation, slide S4-7 · The notched card*
- The rig's processor runs code by taking cards into a reader. The reader's slot has a key notch on one corner: the lowest bit, which must be 1.
- It's fed the card from square zero (*starting stack pointer*), and then a card copied from a variable (`0xE0000000`). Both have the notch on the wrong side, both bounce off the slot, and the fault lamp lights twice.

**S4.8: Unaligned access**
- *On screen:* `uint32_t bigVariable = 0xAABBCCDD;` → `uint8_t`: `0xDD` · `uint8_t buffer[6] = {0xAA, 0xBB, 0xCC, 0xDD, 0xEE, 0xFF};` · `*((uint32_t *)(&buffer[1]))`: *4 bytes, starting 1 past a 4-byte boundary* · *works slowly · faults · or the compiler splits it*.

> A thirty-two-bit processor can read one byte; it has byte instructions, or the compiler trims a word down. But point into the middle of a byte array and read four bytes as one word, and the word doesn't start on a four-byte boundary. Some processors do the extra work, slowly. Some fault, with an alignment or bus error. Some compilers split the read for you. So if you see alignment faults, look for a big value read out of a byte array: a data stream, or a table of constants.

*Animation, slide S4-8 · Forks across the line*
- Floor squares in groups of four, with a thick painted line at each group's start: the word boundaries. A small forklift with four-wide forks lifts an aligned group cleanly.
- It's told to lift four starting at the second square. Its forks straddle a thick line. Three outcomes, one after another: it lifts in two trips, slowly; it stops dead with a red light; or a dotted route appears, already split into two loads before it moves.

**S4.9: Pause: which number?**
- *On screen:* `AA BB CC DD EE FF` at offsets 0 to 5 · *little-endian: the first byte in memory is the lowest part of the number* · *4 bytes from offset 1 = 0x????????*; the ring.

> Say this processor does manage the read. It's little-endian: the first byte in memory is the lowest part of the number. Starting at the second byte, it takes four. What thirty-two-bit number comes back, in hex? <gap 4>

*Animation, slide S4-9 · Six crates*
- Six crates in a row on the floor, tagged `AA` to `FF`, with the four from the second onwards roped together. An empty eight-digit board hangs above. Then it's still.

**S4.10: Answer: EE DD CC BB**
- *On screen:* bytes `BB CC DD EE` → `0xEEDDCCBB` · *the code calls it "BB to EE": that's the memory order, not the number* · *big-endian: `0xBBCCDDEE`*.

> Hex E E, D D, C C, B B. Lowest byte first means the bytes come out reversed. The code names it B B to E E, which is memory order, not how the number reads. A big-endian machine would give B B, C C, D D, E E. So even when an unaligned read works, check which way round it comes out.

*Animation, slide S4-10 · The flip board*
- The eight-digit board is a split-flap departures board, labelled *high* at the left and *low* at the right. The roped crates are read one by one from the floor, and each pair of flaps turns from the right-hand end: `BB`, then `CC`, `DD`, `EE`, until it reads `EE DD CC BB`.

---

## S5. Memory that isn't yours (~2.2 min) *[pp. 272–275, Figure 9-1]*

**S5.1: A pointer into the stack**
- *On screen:* `int* dont_return_stack_memory(void) { int stack_memory[100]; return stack_memory; }` · the stack, toward lower addresses: *main's locals · the way back to main · the caller's locals · the way back to the caller · this function's locals: `uint8_t localArray[256]; uint16_t *heapPtr; uint8_t *heapPtr2;`*.

> What's wrong with this one? The array lives on the stack, in the function's frame. Each call adds a frame: its local variables, and the way back to whoever called it. When the function returns, its frame is gone, and the next call builds one in the same place. Hand that address back, and you've handed the caller a grenade. The next call writes over it. Write through it, and you may wreck a return address, the map back. The processor wanders off, and ends in a hard fault.

*Animation, slide S5-1 · The bay that gets reused*
- One bay of the RAM floor is chalked with the function's name, and a hundred tagged squares are laid out inside it. A string runs from a tag in the caller's bay to one of them: the pointer handed back.
- The function finishes, and the chalk fades. The next function's crates slide in on floor rollers and settle on the same squares. The string still runs there, now to someone else's crate. One crate lands on a painted return arrow and scuffs it out.

**S5.2: Freed isn't safe either**
- *On screen:* `int* dont_return_malloc_and_freed_memory(void) { int *memory = malloc(100); free(memory); return memory; }` · *no fault, ever* · *two owners, one place*.

> This isn't a stack error, but it's no better. Take memory from the heap, the pool you borrow from and give back. Give it back, then return it anyway. Nothing watches the heap, so no fault comes. Later, other code borrows the same piece, and two parts of the program write to one place, each sure it's theirs. No alarm ever goes off.

*Animation, slide S5-2 · Two tags on one hook*
- On the heap side of the floor, a square is given a tag, then released, but a string still runs to it from off the edge of the frame. Later, a second, different tag is hung on the same hook.
- Both tags now hang from one hook, swinging into each other and turning each other's numbers. The fault beacon in the roof stays dark the whole time.

**S5.3: A name too long**
- *On screen:* the source's `unbounded_fill_from_input` and `overflow_the_stack`, with `name[i] = '\0';` · *for example: `name` is 16 bytes, and the saved return address sits right after it* · *a 20-character name covers it with characters 17 to 20*.

> Now a form that asks for your name. It reads characters until you press enter, and never checks the length. Type a name longer than the buffer, and the extra characters run past the end into whatever sits next to it on the stack, including the saved return address of the function that owns the buffer. Someone who knows how types a name that ends in an address of their choosing. When that function returns, it goes there, perhaps into the bytes they just typed.

*Animation, slide S5-3 · Tiles past the line*
- A strip of 16 squares is chalked *name* (*for example*), and just beyond its end a painted arrow says *return here*. Letter tiles are laid one at a time as a name is typed.
- Tile 17 crosses the chalk line. Tiles 17 to 20 cover the arrow, and together they form a new arrow pointing back into the name strip. The drone follows it there.

**S5.4: Canaries and deep stacks**
- *On screen:* *stack-smashing protection: a guard value (a canary) beside the return address, checked before returning* · *stack overflow: too many calls, too deep* · *for example: 48 B a call, a 512 B task stack: 10 calls fit, the 11th doesn't*.

> Many compilers can guard against this. When a function starts, they put a known value, a canary, beside the return address, and check it before returning. If it's changed, they call a failure function instead. A stack overflow is the bigger cousin: too many calls, too deep, until the stack runs past the space the linker gave it. Recursion can do it. More often it's a design slip: a task given its own small stack by someone who didn't count how deep its calls go.

*Animation, slide S5-4 · The shaft*
- First, the strip from S5.3 again (a callback), now with a small toy canary perched between the name and the arrow. The overflowing tiles knock it off its perch, and a red barrier drops across the arrow before the drone can follow it.
- Then a narrow shaft in the floor, marked *task stack, 512 B* (*for example*). Crates of 48 B drop in, one per call (Matter.js, baked). Ten settle inside. The eleventh lands on the rim, tips, and falls into the next task's shaft, knocking that task's top crate askew.

---

## S6. Reading the wreckage (~2.0 min) *[pp. 275–276]*

**S6.1: Three things to do**
- *On screen:* *1 what does the processor say went wrong? · 2 where was it? (the stack) · 3 keep it somewhere that survives a reset*.

> It's all gone horribly wrong. Now what? If you know where it went wrong, how is easier to find, and a hard fault can tell you where. The details depend on the processor, so read its manual, but the steps are the same. Find what the processor reports. Find the stack, to see where you were. And store that somewhere special, so you can log it after the reboot.

*Animation, slide S6-1 · Cordon the site*
- The fault beacon in the roof turns. Before anything is moved, stanchions are set round the wreck on the grid with a chain hooked between them, and three numbered tents are set down at the chain: 1, 2, 3, each one lighting as its step is said.

**S6.2: Which stack?**
- *On screen:* `tst lr, #4      // test bit 2 of the return code in lr` · `ite eq` · `mrseq r0, msp   // bit 2 clear: the main stack was in use` · `mrsne r0, psp   // bit 2 set: the process stack was in use` · `b fault_handler_c   // pass that stack pointer to C` · `lr = 0xFFFFFFF9: bit 2 = 0 → main` · `lr = 0xFFFFFFFD: bit 2 = 1 → process`.

> The first few lines are nearly always assembly. A Cortex M has two stack pointers: the main one, and a process one that a real-time operating system can give its tasks. On entry to a fault, the link register holds a special return code, and its bit two says which was in use. Clear means main, set means process. The code tests that bit, picks the right stack pointer, and hands it to a C function, where things look less awful.

*Animation, slide S6-2 · The fork in the taxi line*
- A painted taxi line on the hangar floor forks in two: *main* and *process*. At the fork, a row of four floor lamps shows the low four bits of the return code, `1001`.
- The third lamp from the right, bit two, is dark, and the chevrons down the *main* branch light. The code becomes `1101`, the lamp comes on, and the chevrons switch to *process*.

**S6.3: What the processor saved for you**
- *On screen:* *pushed on entry: `r0 r1 r2 r3 r12 lr pc xPSR`, 8 words, 32 bytes* · *word 7, `hardfault_args[6]`: the program counter, where you were* · *fault status registers: memory · bus · usage*.

> Why the stack pointer? Because on entry to a fault, the processor pushed eight words onto that stack: registers zero to three, register twelve, the link register, the program counter and the status register. The seventh, the program counter, says where you were. Look it up, and you're on the line of code. Then read the fault status registers, for memory, bus and usage faults. Decoding them is tedious. Look anyway: the processor is desperate to tell you.

*Animation, slide S6-3 · Straight to the spot*
- Eight tags are laid in a row from the stack pointer's mark on the floor, named in order. The seventh, `pc`, lights.
- `zoomBlur` rushes the camera from the whole hangar along the floor grid to a monitor at the far end, and stops on one line of source code, which is underlined.

**S6.4: Stop, or spin**
- *On screen:* `void fault_handler_c (unsigned long *hardfault_args){ __asm("BKPT #0\n"); while(1) { ; } }` · *debugger attached: stop and look · none attached: spin until the watchdog resets* · *the desk is easy; the field is hard*.

> The simplest handler in C does two things. It hits a breakpoint instruction, so if a debugger is attached, everything stops and you can read the registers, and maybe a stack trace. If not, it spins until the watchdog resets the chip. What and where is only the end of the thread; now pull on it. Faults on your desk are the easy ones. The hard ones happen in the field, with nothing attached.

*Animation, slide S6-4 · Bench and field*
- A split frame. Left, the bench under the floods: the board is frozen and the drone hovers over it, reading tags.
- Right, the same device on a post in an open field at dusk. Its lamp blinks, goes dark, and blinks again as it resets, again and again. Nobody is there, and the drone's light doesn't reach.

---

## S7. The flight recorder (~3.6 min) *[pp. 276–279]*

**S7.1: A memo that survives**
- *On screen:* *1 write the core dump to RAM · 2 after the reboot, look for it · 3 then clear it* · *not a global (start-up resets them) · not the stack (it may be what broke) · not the heap*.

> So the code must leave a memo: a core dump of the fault registers and the stack. Writing to flash, or sending it out, could make things worse in this state. So write it to RAM, check that RAM after the reboot, and clear it once read. But which RAM? Not a global: start-up code zeroes those, or sets their first values. Not the stack, which may be what broke, and nobody will know where it was. Not the heap, for the same reason.

*Animation, slide S7-1 · Lost in the restart*
- A strip of recorder film lies in the RAM bay as an ordinary global. The reset comes: the sweeper (R5) sets off across the bay, and as it passes, `filmBurn` eats the film from its edges inward, leaving a blank strip of zeros.
- In the bay's far corner, a second strip sits behind a rope, untouched.

**S7.2: Where things go**
- *On screen:* *text: code and constants · vectors: the interrupt table, at the start of text · data: globals with starting values · B S S: globals that start at zero* · `0x000000 · 0x10000 (64 KB) · flash · text, vectors` · `0x010000 · 0x08000 (32 KB) · RAM · text, vectors, data, bss`.

> To steal some RAM, you change the linker script. The linker joins everything into one program, in sections. Text is code and constants. Vectors is the interrupt table, a special part of text. Data is globals with starting values, and B S S is globals that start at zero; both go in RAM, often with the heap and stack. Take a small chip: sixty-four kilobytes of flash at address zero, and thirty-two of RAM at hex one zero zero zero zero.

*Animation, slide S7-2 · The hangar from the gantry*
- three.js, orthographic toy view (no perspective; untried in the gallery): the floor seen from the roof gantry at an isometric angle. A long bay of flash racks, 64 KB, and beyond it a RAM bay half as long, true to scale, with their start addresses on floor plates.
- Labelled pallets are lowered into place in order: *vectors* on the very first square, then *text* along the flash; *data* and *bss* into the RAM bay.

**S7.3: Read the script, check the address**
- *On screen:* `. = 0x000000;` · `Code : { *(.vectors) *(.text) }` · ~~`. = 0x08000;`~~ `. = 0x010000;` · `Data : { *(.data) *(.bss) }` · *`0x08000` is 32 KB in: still flash* · then `MEMORY { Flash (rx) : ORIGIN = 0x000000, LENGTH = 0x10000  Ram (rwx) : ORIGIN = 0x010000, LENGTH = 0x08000 }` with `> Flash`, `> Ram`.

> A linker script is read in order. The dot means: the next thing goes here. Set it to zero, and put the vectors and code there. Then move the dot to RAM, and put the data there. Check that address. Hex eight zero zero zero is thirty-two kilobytes in: still flash. RAM starts at hex one zero zero zero zero. A better script names each memory, its size, and whether it can be read, written or executed, so the linker can tell you when something doesn't fit.

*Animation, slide S7-3 · The plumb bob*
- The dot is a plumb bob hanging from a trolley on the roof gantry. As each line is read, the trolley runs along and the bob drops to the floor where the line says. At `. = 0x08000` the bob touches down among the flash racks, halfway down the bay; a red cross is chalked under it, and the trolley runs on to the first square of the RAM bay, `0x010000`.
- Then each bay's edge gets a painted boundary with its letters, *r x* and *r w x*. A pallet too long for its bay is pushed in, and the line flashes where it overhangs.

**S7.4: Pause: carve off a corner**
- *On screen:* `Ram     (rwx) : ORIGIN = 0x010000, LENGTH = 0x07F00` · `DumpRAM (rwx) : ORIGIN = 0x?????, LENGTH = 0x100` · *Where does DumpRAM start?*; the ring.

> Now carve off a piece. Shrink the RAM region to hex seven F zero zero bytes, and put a new region called dump RAM straight after it, hex one zero zero bytes long. Where does dump RAM start? <gap 4>

*Animation, slide S7-4 · The rope and the blank plate*
- The RAM bay from above. A rope is drawn across near its far end, leaving a small corner, and a blank address plate lies on the corner's first square. Then it's still.

**S7.5: Answer: hex one seven F zero zero**
- *On screen:* `0x10000 + 0x7F00 = 0x17F00` · `0x17F00 + 0x100 = 0x18000`: *the end of RAM, nothing stranded* · `Coredump (NOLOAD) : { _coredumpBuffer = .; } > DumpRAM` · `extern unsigned long _coredumpBuffer;` · `struct sCoreDump *gCoreDump = (struct sCoreDump *) &_coredumpBuffer;`

> Hex one seven F zero zero: the start of RAM, plus its new length. Make the corner hex one zero zero bytes, two hundred and fifty-six, and it ends exactly at the top of RAM, with nothing left over. The section is marked no load, so start-up leaves it alone, and the script names its start. The C code takes that name's address and reads it as a structure. It's still ordinary RAM; your program just doesn't count it as its own.

*Animation, slide S7-5 · The roped corner*
- The plate fills in, `0x17F00`, and the rope is tied off. The sweeper crosses the RAM bay, reaches the rope, turns, and goes round the corner without entering it.
- The orange flight recorder (R6) is set down inside the corner.

**S7.6: What goes in the box**
- *On screen:* `#define COREDUMP_KEY 0x0BADC04E` · `struct sCoreDump { uint32_t key; uint32_t cause; uint32_t r0, r1, r2, r3; uint32_t returnAddress; uint32_t stackPointer; int32_t lastBattReading; };` · *9 × 4 = 36 bytes, of 256* · *a random 32-bit word matches the key 1 time in 4,294,967,296*.

> What goes in? As much as fits, while doing as little as possible, because the processor is fragile right now. First, a key: a fixed value that isn't all zeros or all ones. At power-on RAM holds anything, and the key says this is a real dump, not noise. Then the cause, from the fault status registers. Then where you were: the return address, the stack pointer, a few registers. Then anything useful to you. The last battery reading is a good one. Plenty of software catastrophes were flat batteries.

*Animation, slide S7-6 · Opening the recorder*
- three.js: the orange recorder sits on the bench, and a clipping plane slices it open (the T06 cut-away idea) to show nine stacked drawers, each four bytes deep.
- They fill in order as they're named: *key*, *cause*, *r0* to *r3*, *return address*, *stack pointer*, *battery*. A small gauge on its side reads *36 of 256 B*.

**S7.7: After the reboot**
- *On screen:* *at start-up: key == COREDUMP_KEY? → record it (flash, serial, network) → erase it* · *keep the map file with every released binary* · *`0x00001A3C` → `motor_update()`* (*for example*).

> Pack it in, then reset. After start-up, look for the key. If it's there, record the dump somewhere that lasts: flash, a serial port, the network. Then erase it, so the next reset doesn't report the same crash again. And when you release firmware, keep the map file with the binary. Without it, a return address from the field is just a number. With it, it's the name of a function.

*Animation, slide S7-7 · Read out, then wiped*
- The recorder is lifted from its corner to the bench. Its key drawer is checked against a template, and a green tag drops. A printout of its numbers is pinned to the case board (a callback to S3).
- The recorder goes back to its corner empty, its key drawer blank. One pinned number, `0x00001A3C`, slides under a sheet of tracing paper marked *map file*, and comes out the other side as `motor_update()` (*for example*).

---

## S8. Merely very difficult (~1.2 min) *[p. 280]*

**S8.1: Where memory bugs come from**
- *On screen:* *1 writing past the end of a buffer, or one too far · 2 returning stack memory · 3 stack overflows · 4 uninitialized variables* · *Trick 1: make it static or global. If that fixes it, it's hidden, not solved.*

> Once you can make a bug happen, it's no longer impossible. Just very difficult. Pointers take practice, though on a small device every address is a real piece of silicon. Draw pictures. Most memory bugs come from four places: writing past a buffer's end, returning stack memory, stack overflows, and uninitialized variables. First trick: make a suspect variable static, or global. If the problem goes away, it isn't solved. It's hidden.

*Animation, slide S8-1 · Under a dust sheet*
- A scorched part sits on the floor grid. A dust sheet is thrown over it and settles (Rapier cloth, baked), its folds still showing the shape beneath.
- A tag is clipped to the sheet: *hidden, not fixed*. The drone hovers, then lifts one corner.

**S8.2: Red zones and the high-water mark**
- *On screen:* *red zones between buffers: `0xDEADBEEF` or `0xA5A5A5A5` (`1010 0101`)* · *paint the stack, run a long time, look* · *for example: stack 1,024 B, 256 B still painted: high-water mark 768 B, 75%* · *bigger stack: later? smaller: sooner?* · *heap → fixed buffers*.

> Second trick: put red zones between buffers, filled with a value you'd recognise, like dead beef. Later, look. If a red zone has changed, the buffer beside it went over the line. Do the same for a stack. Paint all of it at boot, run for a long time, and see how far the paint has gone. That's the high-water mark. If things go strange, make the stack bigger: does the problem come later? Smaller: sooner? And swap heap memory for fixed buffers, which can't be used after they're freed.

*Animation, slide S8-2 · The tide line*
- A stack bay painted in a fine hatch. Over a time-lapse, the stack's use rises and falls as a filled area (D3 area chart, from a seeded series, *illustration*), washing the paint off where it reaches. When it recedes, a dried tide line is left at the highest point, and a measuring tape reads *768 of 1,024 B*.
- Between two buffers beside it lies a strip of hazard tape printed `DEADBEEF DEADBEEF`. Near one end, a few letters have been scuffed away.

---

## S9. Close (~1.0 min) *[pp. 280–281]*

**S9.1: The signs you drove past**
- *On screen:* a build log of greyed, trivial warnings; then `hardfaults.c:51: 'ptr_uninitialized' is used uninitialized in this function` · `hardfaults.c:78: function returns address of local variable` · *Clear the small ones, so the big ones show.*

> If hard faults are love letters from the processor, compiler warnings are road signs. Easy to drive past, and usually nothing happens. But many of the faults you've just seen would have been caught by turning on every warning and fixing each one. The uninitialized pointer. The stack array handed back. Clear out the trivial warnings so the important ones stand out. Better still, never let them pile up.

*Animation, slide S9-1 · Teacher's marks*
- A long build log scrolls up the hangar wall, every line grey. Hand-drawn strokes (Rough.js teacher's marks, untried in the gallery) strike through the trivial ones, line after line, until two are left.
- A rough red circle is drawn round each. From each circle a hand-drawn arrow points down to its exhibit on the floor: the wandering string of S4.5, and the reused bay of S5.1.

**S9.2: Make it happen again**
- *On screen:* *Ask the dull questions. · Make it happen again. · Explain it backwards. · Break it on purpose. · Let the processor tell you where. · Then take a break.*

> And when you've reproduced it, explained it, tried everything, and you're sure it will never work and it's all your fault, stop. Take a walk. Have a snack. Sleep on it. Your mind keeps working when you stop feeding it. Then come back. The bug is happening, so it's possible. Make it happen again, explain how it could, and let the processor tell you where. And keep a recorder in the corner for the crash you can't see.

*Animation, slide S9-2 · Lights down*
- The drone settles on its charging pad and its lamp dims. The floodlights go off one bank at a time, the reverse of the opening.
- Two things stay lit: the orange recorder in its roped corner, with a small steady lamp, and the square from S0.1, whose tag now reads *found*.

---

## Appendix A: Corrections and checks

Pages are PDF pages. `check/check.py` recomputes every value below (79 checks pass).

1. **The simple linker script puts RAM in flash (correction).** p. 278: after the code, `. = 0x08000;` moves the cursor to 32 KB, which is inside the 64 KB of flash (0x000000–0x00FFFF) in the source's own table. RAM starts at `0x010000`. S7.3 shows the source line struck through and the right one.
2. **The dump region strands a byte (correction).** p. 278: `Ram` is `0x010000 + 0x07F00`, ending at `0x17F00`; `DumpRAM` is given `LENGTH = 0xFF` (255 bytes), ending at `0x17FFF`, so the last byte of the 32 KB is in neither region. S7.4–S7.5 use `0x100` (256), which ends exactly at `0x18000`.
3. **The assembly comments are swapped (correction).** p. 275: `tst lr, #4` sets the Z flag when bit 2 is **clear**, so `mrseq r0, msp` runs when the bit is clear, and `mrsne r0, psp` when it is set. The source's comments say the reverse. The code is right. S6.2 shows corrected comments, with the two usual return codes, `0xFFFFFFF9` (bit 2 = 0, main stack) and `0xFFFFFFFD` (bit 2 = 1, process stack).
4. **`malloc` into an `int` (correction).** p. 274: `int memory = malloc(100);` should be `int *memory = malloc(100);` (and the function returns `int*`). S5.2 shows the pointer.
5. **`name[i] = NULL;` (correction).** p. 274: the terminator is the character `'\0'`; `NULL` is a pointer constant. S5.3 shows `'\0'`. Also, `char ch` compared with `getchar()` can never see `EOF` reliably (`getchar` returns `int`), so at end of input the loop never ends. The code is meant to be bad; only the terminator is changed on screen.
6. **What's at address zero (correction).** p. 271 says the first item at address zero is "usually the address to the reset handler". On a Cortex-M, the word at address 0 is the **initial stack pointer**; the reset handler's address is the next word, at 4. S4.7 says so.
7. **`0xE0000000` is a valid instruction (correction).** p. 272 says it "isn't a valid instruction". As a 32-bit Arm instruction it is `AND r0, r0, r0` (condition *always*). Stored little-endian and read as Thumb, its halfwords are `0x0000` (`MOVS r0, r0`) and `0xE000` (an unconditional branch). On a Cortex-M both functions on p. 271 fault for another reason: the jump target's lowest bit is 0 (a Thumb code address must be odd), which raises an *invalid state* usage fault before anything is decoded. S4.7 says "won't run" and gives that reason; it never calls the word an invalid instruction.
8. **"Usually nonmaskable interrupts" (softened).** p. 269. On a Cortex-M, the non-maskable interrupt is a separate exception at priority −2; the hard fault is at −1. It can't be disabled the way ordinary interrupts are (the usual interrupt mask doesn't stop it), though the fault mask can. S4.1 says "outranks every ordinary interrupt, so you can't just turn it off like one".
9. **Divide by zero (softened).** p. 270: on a desktop Linux machine an integer divide by zero gives `SIGFPE`, not `SIGSEGV`; S4.2 says "killed with a signal". With the trap enabled, the divide-by-zero bit raises a **usage fault**, which becomes a hard fault only if the usage-fault handler isn't enabled; S4.2 says that. The source's comment "forces compiler to actually run this" isn't guaranteed: the division is undefined behaviour, and an optimizing compiler may do anything with it. Not repeated on screen. (Parts without a divide instruction, like the smallest Cortex-M cores, call a library routine instead.)
10. **Figure 9-1 (correction).** p. 273 declares `uint8_t heapPtr2;`, but the text (p. 274) says it points somewhere; S5.1 draws `uint8_t *heapPtr2;`. The figure's arrow says the stack grows "down" and points up the page; S5.1 labels the direction as *toward lower addresses* instead.
11. **Where the overflow lands (clarified).** p. 274 says the fill function's frame is "after the name buffer" and implies its return address is the one replaced. On a stack that grows toward lower addresses, the callee's frame is *below* `name`; writing past the end of `name` goes toward higher addresses, into `overflow_the_stack`'s own saved registers and return address. S5.3 shows that, and the hijack happens when `overflow_the_stack` returns. Real frames may hold other saved registers between `name` and the return address; S5.3's "right after it" is tagged *for example*.
12. **"Stack overflow errors can lead to device hacking"** (p. 274) introduces what is really a stack *buffer* overflow. The video keeps buffer overflow (S5.3) and stack overflow (S5.4) apart.
13. **Software watchpoints** check after each instruction step, not "on every clock cycle" (p. 271). S4.6 says "after every step".
14. **Unaligned reads (clarified).** Many Cortex-M3/M4 parts do plain unaligned word loads in hardware unless the unaligned trap is set; the smallest cores fault. The cast in `unaligned_access_bad` is undefined behaviour in C either way. `unaligned_access_ok` contains no unaligned access (the name is the source's); its value is `0xDD`.
15. **The byte order of `val_BB_to_EE`.** Little-endian, the four bytes from offset 1 read as `0xEEDDCCBB`; big-endian, `0xBBCCDDEE`. The name describes memory order. S4.10 shows both.
16. **The eight stacked words** (S6.3) come from the Cortex-M architecture, not the source: `r0, r1, r2, r3, r12, lr, pc, xPSR`, so the program counter is `hardfault_args[6]`. A core with a floating-point unit in use stacks a longer frame (26 words) with the same first eight. For an imprecise bus fault the stacked PC is near the fault, not at it.
17. **Invented for illustration, and tagged on screen:** once-a-week resets (S0.1), the footprint order (S2-1), the replay steps and the fan (S3-2), 100 versions and 7 tries (S3.3: ⌈log₂ 100⌉ = 7), a 16-byte name and a 20-character entry (S5.3), 48-byte frames in a 512-byte task stack (S5.4: 10 fit, 11 × 48 = 528), a 1,024-byte stack with 256 bytes untouched (S8.2), the map-file address and function name (S7.7).
18. **The key.** `0x0BADC04E` is neither all zeros nor all ones; a uniformly random 32-bit word equals it with probability 1 in 2³² = 4,294,967,296 (power-up RAM isn't uniform, so this is a statement about the number, not a promise). The structure is 9 fields of 4 bytes, 36 bytes, with no padding.
19. **Left out:** the vendor-code patch-file detail beyond one line, the map file's contents, the reading list, the interview question, and the footnote's own desk toy (the video uses a plain rubber duck, unowned).

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| Cortex-M | "Cortex M" |
| `0xE0000000` | "hex E followed by seven zeros" |
| `0xEEDDCCBB`, `0xBBCCDDEE` | "hex E E, D D, C C, B B"; "B B, C C, D D, E E" |
| `0x08000` | "hex eight zero zero zero" |
| `0x010000` | "hex one zero zero zero zero" |
| `0x7F00`, `0x100`, `0x17F00` | "hex seven F zero zero", "hex one zero zero", "hex one seven F zero zero" |
| `0xDEADBEEF` | "dead beef" (`0xA5A5A5A5` is on screen only) |
| BSS | "B S S" |
| NOLOAD | "no load" |
| `lr`, `pc`, `msp`, `psp` | "the link register", "the program counter", "the main stack", "the process stack" |
| `r0`–`r3`, `r12` | "registers zero to three, register twelve" |
| RTOS | "a real-time operating system" |
| `BKPT` | "a breakpoint instruction" |
| `printf` | "one print statement" (never read as code) |
| `malloc` / `free` | "take memory from the heap", "give it back" |
| SCB->CCR | "the configuration and control register" |
| Heisenbug | "Heisenbug" (one word, "HIGH-zen-bug") |
| errata | "errata" |
| volatile | "volatile" (American "VOL-a-tl") |

No lone letters are spoken except hex digits, which are always in pairs or with "hex" before them.

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses.
- **Runtime estimate:** narration 16,275 characters ÷ 13.5 = 20:06, plus four 4 s pauses and 41 gaps of 0.6 s = 20:46 (`check/check.py` recomputes this from this file). If the voice runs slow, use the cuts in Appendix D.
- **Build the hangar floor once** as one large scene (flash racks, RAM bay, bare concrete, heap side, the roped corner) and move the camera over it: S4.3, S4.5, S5.1–S5.4, S7.1–S7.5 and S8.2 are all places on that one floor. The roped corner must sit at the true far end of the RAM bay, to scale with S7.2.
- **Take every address, size and byte from one data file** computed by the same formulas as `check/check.py`. The orthographic view in S7.2 is drawn to scale (flash bay twice the RAM bay's length).
- **Libraries.** S3-4: Rough.js with fixed seeds for the theory cards (roughness about 2) and roughness 0 for the symptom card, both drawn on with `strokeDashoffset`. S9-1: Rough.js teacher's marks, fixed seeds. S5-4: Matter.js, baked, crate size from the 48 B / 512 B example (the eleventh must visibly not fit; check the last frame). S7-2: three.js `OrthographicCamera`. S7-6: three.js clipping plane with `DoubleSide`. S8-1: Rapier cloth near 30 × 30, baked. S8-2: D3 `area` with a seeded series whose maximum is exactly 768 of 1,024. Follow `JS_ANIMATION_CAPABILITIES.md` §2 (`useS()`, baking, seeds, `--gl=angle`) and §9 (`<Settle />` only if post-processing is used).
- **Heavy effects:** `noiseDisplacement` (S4-5) on the string layer only, never on code; `invert` (S3-4) on the case-board layer only, with its text re-drawn un-inverted on top if it becomes hard to read; `tvSignalOff` (S4-2) on the rig monitor only; `zoomBlur` (S6-3) for under a second; `filmBurn` (S7-1) on the film strip, behind a soft mask; `radialProgressiveBlur` (S3-3) centred on the bracket.
- **Layout:** nothing under the top-left chapter pill (y < 100) or the progress bar (y ≥ 1030). Body text at least 26 px, labels at least 20 px, code at least 26 px. Any text over the floor art (tags, plates, captions in the hangar) gets a dark backing panel. Long code (S4.3, S5.3, S7.3, S7.6) goes on its own card on the left half, with the hangar on the right.
- Look at every `@end` frame with real timing before the full render. Freeze every simulation during the four countdowns.

## Appendix D: Decisions

- **Title.** *Make It Happen Again* is a working title. Alternatives: *Love Letters from the Processor*; *The Flight Recorder*.
- **The world.** The accident-investigation hangar was given and kept: it fits both halves (reproduce and explain; read the recorder), and the floor grid gives memory a physical layout that pays off in S4, S5 and S7. The drone is the only investigator.
- **One video or two.** It would split after S5 into *Crash It on Purpose* (S0–S5, about 13 min) and *The Flight Recorder* (S6–S9, about 8 min). Recommended: keep it as one; the recorder answers the cold open.
- **Endianness (S4.9–S4.10).** The source doesn't discuss byte order, but its own variable name invites the question, and the answer is a one-line check. If time is short, cut the pause and its answer and keep S4.8 (−35 s).
- **The stacked frame (S6.3)** is added from the architecture to make "find where you were" concrete. Recommended to keep.
- **Cuts if time is short,** in order: S4.9–S4.10 (~35 s); S4.6 watchpoints (~30 s); S6.4's second half (~10 s); S3.3's bisection line (~10 s).

## Appendix E: Coverage of the source

| Source (PDF pages) | Beats |
|---|---|
| p. 266 the checklist | S1.1 |
| pp. 266–267 compiler warnings, vendor code | S1.2 |
| pp. 267–268 optimizations, `volatile`, initialization, four tricks, Heisenbugs | S2.1–S2.5 |
| p. 268 impossible bugs, two methods | S3.1 |
| pp. 268–269 reproduce the bug (steps 1–6) | S3.2, S3.3 |
| p. 269 explain the bug (steps 1–6), the duck | S3.4, S3.5 |
| pp. 269–270 hard faults, divide by zero | S4.1, S4.2 |
| pp. 270–271 null and uninitialized pointers | S4.3–S4.5 |
| p. 271 watchpoints | S4.6 |
| pp. 271–272 undefined instructions | S4.7 |
| p. 272 unaligned access | S4.8–S4.10 |
| pp. 272–274 stack memory, freed heap memory (Fig. 9-1) | S5.1, S5.2 |
| pp. 274–275 buffer and stack overflows, stack-smashing protection | S5.3, S5.4 |
| pp. 275–276 debugging hard faults, which stack, fault status, simple handler | S6.1–S6.4 |
| pp. 276–279 core dump, linker scripts, the dump region, the structure, the map file | S7.1–S7.7 |
| p. 280 merely very difficult bugs, red zones, high-water mark, fixed buffers | S8.1, S8.2 |
| pp. 280–281 consequences of being clever, take a break | S9.1, S9.2 |
| p. 281 further reading, interview question | left out |

**What was compressed, and why.** The checklist is said once, quickly, because the rest of the video expands most of its items. Vendor-code patches get one sentence. The linker-script primer is kept only as far as the dump region needs (sections, the cursor, `MEMORY` with permissions); the map file gets one line. The Linux behaviour of the fault examples is kept to one phrase, because the video's subject is the microcontroller.
