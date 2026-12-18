# Keep the Bytes Moving *(working title)*
### Clocks, wires and turns: how a processor talks to the chips around it, how to size up a bus you've never met, and how buffers keep the data coming while the processor does something else

*An outline for one video on Chapter 7, "Communicating with Peripherals", of Elecia White,* Making Embedded Systems, *2nd ed. (O'Reilly, 2024): `material/Making-Embedded-Systems-2e.pdf`, PDF pp. 202–233. The printed page number is one less. Figures 7-1 to 7-8 and Tables 7-1 and 7-2 were read from the rendered pages. Bracketed page tags are for the builder only. `check/check.py` checks the arithmetic and the circular-buffer model (102 checks pass).*

A rendered video (Remotion, 1920×1080) with an ElevenLabs voiceover: Clyde, with eleven_multilingual_v2 for experiments and eleven_v4 for the final.

**Video (2026-12-17).** Rendered: 40 scenes, 18:08, voiced by Clyde on eleven_v4. The MP4 is `out/keep-the-bytes-moving.mp4`, with `chapters.txt` and captions (`keep-the-bytes-moving.srt`) beside it. The player page is `deck/index.html` and the storyboard is `storyboard/index.html` (its stills were deleted after the render).

- **It is standalone.** It assumes no other video and never mentions one. Interrupts are re-explained in one line (S6.2).
- **It never points at its source.** Not "the book", "chapter", "section", "page", "figure", "the author" or "interview question". No forward references.
- **No people**, no chip part numbers, no vendor names.
- **Nothing is compiled or run.** The C was checked by reading and corrected where it's wrong (Appendix A). Its behaviour is checked with a Python model.
- **Names for the two ends of a bus.** *Controller* and *peripheral* throughout. The older names behind MISO and MOSI aren't used; the letters are expanded the modern way.
- **Short gaps between scenes,** about 0.6 s. **Four pause beats** (S2.2, S5.5, S6.4, S7.2), each with the 4-second countdown ring. Nothing else moves during a countdown.
- **One animation per slide,** written under its beat. No device is used twice, apart from the recurring elements below.
- **The world is a ski hill,** used where it shows the mechanism: the one-track slope, the start beeps, the funicular, the lift queue and the chairlift. Waveforms, timing diagrams and code stay plain. Skiers are drawn only as **coloured dots with two short lines**, never as people. Everything from the hill is tagged *illustration*.

**Recurring elements** (not counted as devices)

| | Element | Meaning |
|---|---|---|
| R1 | **Bit dots** | One bit: filled for 1, hollow for 0, always in the same size |
| R2 | **The scope strip** | A dark strip along the bottom where real waveforms are drawn, left to right |
| R3 | **The wire count** | A small badge, top left, with the number of signal wires of the bus on screen |
| R4 | **The chairlift** | The circular buffer, from S7.1 on |
| R5 | **The countdown ring** | Pause beats only |

**Heavy effects, each used once for one meaning**

| Effect | Slide | Meaning |
|---|---|---|
| `wave` | S2-4 | A signal losing its shape over distance |
| `brightness` | S2-6 | The glowing trace on a scope, lit bit by bit |
| `xyTranslate` | S5-1 | Eight lanes moving down together, in one step |
| `lightTrail` | S6-5 | Data streaming into memory with no processor involved |
| `venetianBlinds` | S6-6 | One buffer closing for refill as the other opens |
| `radialWipe` | S7-2 | The ring filling until full looks exactly like empty |

None is used by the other outlines of this group.

---

## 0. Production frame

| | |
|---|---|
| **Target runtime** | About 20 min: 9 parts, 40 beats, four 4 s pauses |
| **Audience** | Someone who can read a little C and has used a board, but picks SPI, I²C or a serial port by habit |
| **Thesis** | There's no best bus. Every one is a set of answers to the same few questions: whose clock, whose turn, how many wires, how many devices, how fast, how far. Learn the questions and a new protocol is only a new set of answers. Then moving data well is about buffers: let hardware collect it, interrupt rarely, and don't copy what you can leave where it is |
| **One-line answer** | Ask who keeps time and who may talk; then let a buffer do the waiting |

**Terms, each explained once where it first appears**
- **Peripheral**, **serial**, **parallel**, **bus**.
- **Synchronous** (the clock has its own wire), **asynchronous** (both sides agree a speed beforehand). **Symmetric** (either side may start), **asymmetric** (only the controller may). **Full duplex** (both directions at once), **half duplex** (taking turns). **Point-to-point**.
- **UART**, **baud rate**, **8N1**, **start and stop bits**, **throughput**.
- **SPI**: controller, chip select, clock. **Bit-bang**. **I²C**: address, acknowledge. **1-wire**.
- **FIFO**, **DMA**, **ping-pong buffer**, **circular buffer**, **atomic**.

**Palette.** Snow `#eaf1f7` on night slope `#12202f`; pine `#2f6f5e`; rope and cable `#7c8da0`; clock gold `#e9b44c`; controller blue `#5aa9e6`; peripheral coral `#f08a6b`; errors `#e5484d`.

**On screen.** Waveforms are drawn from the actual bits, never sketched. Units follow one rule, shown once: small **b** for bits, capital **B** for bytes.

---

## S0. Cold open (~0.5 min) *[p. 202]*

**S0.1: Which bus?**
- *On screen:* title, *Keep the Bytes Moving*; *UART? SPI? I²C?*

> Your processor needs to talk to the chips around it: a sensor, a memory, a screen. Those are its peripherals. So which connection is best? People ask that a lot, and there's no answer, because each one gives up something to gain something else. What there is, is a short list of questions. Learn to ask those, and the next connection you meet will already look familiar.

*Animation, slide S0-1 · The hill at opening time*
- Night. A hill in outline, with one hut at the top (*processor*) and five at the bottom, each with a sign: *sensor*, *memory*, *screen*, *radio*, *computer*.
- One by one, different ways down are switched on: a single track, a pair of rails, a rope, a slope eight lanes wide. Each lights up and dims again as the voice asks which is best.
- The title is set in the snow as a groomed track.

---

## S1. The questions to ask (~1.9 min) *[pp. 202–203]*

**S1.1: One at a time**
- *On screen:* *serial: one bit after another* · *parallel: several bits at once*.

> Serial just means sending data one bit at a time. By that definition even Ethernet is serial. The alternative is parallel, where several bits travel side by side on their own wires. Most of what you'll meet is serial, because wires cost money, space and pins.

*Animation, slide S1-1 · One track, or eight*
- Eight bit dots, 0 1 0 0 1 0 0 0, stand in a row at the top. They go down one narrow track in single file, and line up at the bottom as the same byte.
- The slope widens to eight tracks, and the next eight go down together. A price tag on the wide slope swings into view: *wires, pins, space*.

**S1.2: Who keeps time?**
- *On screen:* *synchronous: the clock has a wire* · *asynchronous: agree on a speed first*.

> First question: who keeps time? If the clock has a wire of its own, the connection is synchronous. Each tick says: now. If there's no clock wire, it's asynchronous. Both sides agree on a speed beforehand, and extra start and stop bits show where each piece begins and ends. That leaves room for small timing errors, so it has to run slower, and the extra bits take time. A clock wire can be much faster.

*Animation, slide S1-2 · The start beeps*
- Two tracks side by side. On the left, a gold **start gate** beeps and one dot leaves on each beep; a second gate at the bottom beeps in step and catches it.
- On the right there are no beeps, only two wristwatches, one at each end. The lower watch runs slightly fast. The catching point drifts towards the edge of a dot, and just before it misses, a *start* marker comes through and both watches snap back together.

**S1.3: Whose turn is it?**
- *On screen:* *symmetric / asymmetric* · *full duplex / half duplex*.

> Second question: who may talk? If either side can start, it's symmetric. If only one side, the controller, can start, it's asymmetric, and that's usually simpler. Third: can both talk at once? With a wire each way, yes: that's full duplex. If they share one wire and take turns, it's half duplex. That saves a wire, but it's harder to debug. Looking at the wire, you can't tell which chip is speaking.

*Animation, slide S1-3 · The swing sign*
- Two huts with a wire each way: blue dots go right and coral dots go left, at the same time.
- The wires merge into one. A **swing sign** in the middle flips to *this way* and *that way*, and dots pass only with the sign.
- On "you can't tell", the colour drains out of the dots, and a question mark sits over the wire.

**S1.4: The rest of the list**
- *On screen:* *How many wires? How many devices, and how do you pick one? How fast, and how much of it is overhead? How far?*

> And then: how many wires does it need? Is it one device to one, or one to many, and how do you pick the one you mean? How many bits a second, and how many of those are overhead? How far will it reach? Seven questions, and what they really tell you is how long the driver will take to write. Example code from the chip maker helps. Review it first, though. Some of it is excellent, and some only just works.

*Animation, slide S1-4 · The trail map*
- A folded **trail map** opens. Each question is a symbol in its legend, and they're stamped in one at a time: a clock, two arrows, a number of lines, a fork, a speed dial, a ruler.
- On "how long the driver will take", the legend folds over into a difficulty sign: green circle, blue square, black diamond. It stays blank; it'll be filled in at S5.5.

---

## S2. Two wires to a computer (~3.1 min) *[pp. 204–209, 214–215, Figures 7-2 and 7-3]*

**S2.1: Cross the wires**
- *On screen:* *TX → RX* both ways; *most common mistake: not crossed*. Wire count: 2.

> The oldest friend is the plain serial port, run by a part of the processor called a UART. It needs two signal wires: one to transmit, one to receive. And here's the most common mistake of all. Your transmit has to go to the other side's receive. Connect transmit to transmit and nobody hears anything. If a device is silent, check that first. Check the voltage too, because the cable has to match your processor's level.

*Animation, slide S2-1 · Mouth to ear*
- Two huts face each other, each with a small **speaking horn** (TX) and a small **ear trumpet** (RX).
- The wires are joined straight across: horn to horn, and the dots bounce off each other. The wires lift, **cross over**, and land horn to trumpet. The dots flow both ways.
- A voltage stamp on each plug reads *3 V* and *3 V*, with a brief *5 V* plug that's turned away.

**S2.2: Pause: how many bytes a second?**
- *On screen:* *8N1: 1 start bit · 8 data bits · no parity · 1 stop bit*; *19,200 baud*; the ring.

> There's no clock wire, so both sides have to agree on the speed. The usual choice is eight data bits, no parity, one stop bit, written eight N one, and there's always a start bit as well. Now set the speed to nineteen thousand, two hundred bits a second. How many bytes a second can you send? <gap 4>

*Animation, slide S2-2 · Bookends*
- On the scope strip, the byte `H` is drawn as eight cells. A *start* bookend slides in on the left and a *stop* bookend on the right, making ten cells in all. Then it's still.

**S2.3: Answer: 1,920**
- *On screen:* 19,200 ÷ 10 = **1,920 bytes a second**; *20% overhead*; *100 Mb Ethernet ≈ 11 MB a second*.

> One thousand, nine hundred and twenty. Each byte costs ten bits, so divide by ten. A fifth of everything you send is start and stop bits. Compare ordinary hundred-megabit Ethernet, at around eleven million bytes a second. Serial is slow. But it's simple, it's cheap, and nearly everything has one, even expensive routers, hidden round the back for whoever has to fix them.

*Animation, slide S2-3 · The toll*
- The ten-cell frames run through a counter in a stream; two cells of every ten drop into a tray marked *toll*.
- 1,920 stands as a single matchstick next to Ethernet's bar, and the camera has to travel up past the top of the frame to find the bar's end. Lengths are true to scale: over 5,700 to 1.

**S2.4: The long-distance version**
- *On screen:* *RS-232: ±12 V · about 15 m · special cable: about 20 × further*.

> The same bits can be sent at a higher voltage. That version is called RS-232, and it swings twelve volts either side of zero. Nothing changes in your software. What you gain is distance, about fifteen metres on an ordinary cable. People have been announcing its retirement for decades. It keeps coming back because it's easy and cheap.

*Animation, slide S2-4 · Down the mountain*
- Two square waves start down a long cable: a short one at 3 V and a tall one at 12 V. As they travel, `wave` bends and softens them.
- The short one sinks below a dotted line, *still readable?*, partway down. The tall one arrives battered but well above it, at a post marked *15 m*.

**S2.5: Layers**
- *On screen:* seven layers named at the left; *physical · data link · network · transport · session · presentation · application*.

> Big connections are described in layers. The bottom layer is the wire: how many, what voltage, what speed. The next is how bytes flow. Above that: how a message finds its address, how it survives a glitch, and so on up to the application, which decides what to say when a button's pressed. On a computer, that's a cable, Ethernet, IP, TCP, sockets, encryption and a web request. You don't need to learn all seven. Serial uses just the bottom two. The point is that every layer is more work.

*Animation, slide S2-5 · Getting dressed for the cold*
- A bare message, *hi*, is dressed for the weather from the inside out: thin layers first, then **scarf, coat, boots**, one per network layer, each with its label. It waddles.
- Beside it, the serial message goes out in a jumper and hat: two layers. They go down the hill, and the second is much quicker.

**S2.6: Make it easy to see**
- *On screen:* `H` = `0x48` = `0100 1000`; `U` = `0x55` = `0101 0101`; `3` = `0x33` = `0011 0011`; *'0' = 0x30, 'A' = 0x41, 'a' = 0x61*.

> When a new driver sends Hello, you won't see letters on the oscilloscope. You'll see numbers. H is hex forty-eight. Text uses only seven bits, so the first of the eight is always zero, which helps you find the start. Better still, send U, U, three. U is zero one zero one zero one zero one, so it looks just like a clock. And three looks like a clock at half the speed. Three codes are worth remembering: the digit zero is hex thirty, capital A is forty-one, and small a is sixty-one. The rest count up from there.

*Animation, slide S2-6 · Phosphor*
- The scope strip fills the frame. *Hel* is traced by a glowing dot (`brightness`: the trace flares where the dot is and fades behind it). It looks like nothing in particular.
- Then *UU3* is traced below it: two bars of even teeth, then teeth twice as wide. A dashed clock line laid over it matches exactly.
- The order of bits is *most significant first*, as drawn, with a small note: *a UART sends the last bit first* (Appendix A.4).

---

## S3. SPI: a clock and a swap (~2.1 min) *[pp. 209–210]*

**S3.1: Four wires**
- *On screen:* *MOSI: out to the sensor* · *MISO: in from the sensor* · *SCK: clock* · *CS: chip select, one per device*. Wire count: 4.

> SPI, usually said spy, fixes what's awkward about the serial port. It's synchronous: the controller sends a clock, so nothing has to be agreed, and neither side needs a precise clock of its own. There's one wire out, one wire in, and they're named from the controller's side, so nothing has to be crossed. And there's a chip select wire for each device. Pull a device's select low, and it's the one you're talking to. Everyone else ignores you.

*Animation, slide S3-1 · Blinds down, lights on*
- Four wires run along one slope past three coral huts; every hut is tapped into the first three wires.
- The fourth kind of wire goes to each hut separately, and ends in a **porch blind**. One blind goes down (*low = selected*) and that hut's windows light up. Dots go past the other two, which stay dark.

**S3.2: Always a trade**
- *On screen:* two eight-bit registers joined in a ring; *send 0xFF to receive*.

> SPI has one oddity. It always trades. On every tick, one bit goes out and one bit comes in, whether or not either side has something to say. So if you want to read a byte from a device, you have to send one as well. By tradition it's hex F F, eight ones, which means nothing in particular. It's called clocking out the data.

*Animation, slide S3-2 · The funicular*
- A **funicular**: two cars on one cable over a wheel at the top. One car can't come up unless the other goes down.
- Each clock tick turns the wheel one notch: a blue dot rides down and a coral dot rides up. After eight ticks the two bytes have changed places.
- On "eight ones", the blue car is loaded with eight identical dummy dots, and the coral byte comes up all the same.

**S3.3: How fast, and on which edge?**
- *On screen:* *8 MHz → 1 MB a second, no overhead* · *clock polarity and phase: which edge is safe?*

> There's no overhead, so eight megahertz gives you one million bytes a second. Some parts go up to a hundred megahertz. The clock doesn't have to be exact either, just no faster than both ends can manage. The price is distance: SPI usually stays on the board. There's only one tricky part, and that's agreeing when the data is safe to read: as the clock rises, or as it falls. The device's datasheet tells you which, and two settings on your processor match it.

*Animation, slide S3-3 · Step on at the right moment*
- A moving **magic-carpet lift** whose belt goes in steps: it moves, stands still, moves. Above it the clock; below it the data.
- A dot that steps on while the belt is moving tumbles, and the sample reads *?*. A dot that steps on while it's still is read cleanly. Rising and falling edges swap over, and the safe moment swaps with them.

**S3.4: Doing it by hand**
- *On screen:* four steps: *clock up · write a bit · clock down · read a bit* ; *4 interrupts a bit, 32 a byte*.

> What if your processor has no SPI hardware, or you've run out? You can do it with ordinary pins. That's called bit-banging. A timer interrupts four times per bit: move the clock, write a bit, move the clock, read a bit. So for a two-megahertz connection, the timer has to run at eight. Nothing about it is hard, but there are thirty-two interrupts for each byte, and the processor gets little else done. It's for desperate times.

*Animation, slide S3-4 · Turning the crank*
- The funicular's motor lifts out and a **hand crank** drops in. The processor's blue dot takes the handle. Four clicks move each pair of cars by one notch; each click lights one of the four steps.
- A queue of other jobs forms behind it. The tally reaches 32 and one byte lands. The queue hasn't moved.

---

## S4. Fewer wires (~1.5 min) *[pp. 211–212]*

**S4.1: Two wires, many devices**
- *On screen:* *I²C: SCL clock, SDA data*; *half duplex*; *7-bit addresses*. Wire count: 2.

> I squared C asks a different question: how few wires can connect a whole crowd of chips? The answer is two. One for the clock, and one for data, which flows both ways by turns. There are no select wires, so every device has an address, seven bits long. Need two of the same part? Many let you set the last few bits of the address with a pin or two. You save on wiring and pay for it in software.

*Animation, slide S4-1 · Washing on one line*
- Two bare wires are strung across the valley. Huts clip onto both with **pegs**, one after another, until there are eight, and the wire count still reads 2.
- Each hut has a seven-digit plate. Two identical huts arrive with the same plate and argue; one flips its last digit, and both are happy.

**S4.2: A conversation**
- *On screen:* *start → address + read/write → ACK → data → ACK → … → stop*; *standard mode: 100 kb a second, about 11 KB a second of data*.

> Every exchange follows a script. The controller says start, then an address, and whether it wants to read or write. The device with that address answers: here. That answer is an acknowledge, one bit long. Then come the bytes, each followed by its own acknowledge, and finally, stop. At the standard hundred thousand bits a second, that's about eleven thousand bytes a second. Because the wire keeps changing direction, the driver is always a state machine. It can reach a few metres, but mostly it stays close.

*Animation, slide S4-2 · Calling across the valley*
- A call goes out along the wire as a lettered flag string: *start · 1010000 · write*. Every hut reads it, and seven go back to sleep. One raises a little **flag**: *ACK*.
- Data flags follow in eights, with one coral flag after each. Every ninth flag is the acknowledge, and they're counted off as the 11 KB figure appears.

**S4.3: One wire**
- *On screen:* *1-wire: data and power on one wire, plus ground*; *16.3 kb a second · about 10 m*.

> Can you go lower? There's a bus with one wire, plus ground, and it can even power the device through that same wire. It's slow, but it reaches about ten metres. You'll find it in small temperature sensors, and in the little chips inside a printer cartridge that prove it came from the right maker.

*Animation, slide S4-3 · The last peg*
- One of the two wires on the line is unhooked and coiled up. A tiny hut hangs from the remaining one, and its lamp still glows: the wire charges a small jar of light on each pulse, and the lamp lives off it between pulses.
- A cartridge shape slides in, whispers a password as dots, and a latch lifts.

---

## S5. More wires (~2.9 min) *[pp. 212–214]*

**S5.1: Side by side**
- *On screen:* 320 × 480 × 3 bytes = 450 KB a screen; × 30 a second ≈ 13 MB a second ≈ **105 Mb a second**; over 8 wires: **13 Mb a second each**.

> Now the other direction: more wires. A small colour screen, three hundred and twenty by four hundred and eighty, at three bytes a dot, needs four hundred and fifty kilobytes for every picture. Thirty pictures a second is about thirteen million bytes, or a hundred and five million bits, a second. That's more than one wire can comfortably carry. Put eight side by side, and each one only has to carry thirteen million. The price is pins, and pins take up room on the chip.

*Animation, slide S5-1 · Eight abreast*
- One track with a single dot falling behind. A needle over it goes into the rose zone at 105.
- The track fans out into eight, and eight dots move down in one step, again and again, the whole block shifted at once by `xyTranslate`. The needle splits into eight small ones, each resting at 13.

**S5.2: Writing to a parallel bus**
- *On screen:*

```c
// put 8 bits on the port, leaving the others alone
P1OUT = (P1OUT & ~0xFF) | (data & 0xFF);
```

  *write line low → select the chip → set the data → write line high → back to the first step*

> Writing a byte takes four steps: drop the write line, select the chip, put all eight bits on the wires, and raise the write line. That last edge is what tells the chip to take them. Then go back and drop the line again for the next byte. One thing to watch: to put a byte on a port, clear the old bits before setting the new ones. If you only set bits, yesterday's ones stay behind.

*Animation, slide S5-2 · Yesterday's ones*
- Eight light switches in a row show `1111 0000`. The new byte `0000 1111` is ORed in: every switch ends up on, and the wrong result glows rose.
- It rewinds. The row is swept dark, then set, and reads `0000 1111`. The write line drops and rises, and a camera-like click takes the byte.

**S5.3: Hybrids, and USB**
- *On screen:* *dual SPI: 2 data wires* · *quad SPI: 4 data wires* · *USB: up to 127 devices, power too, needs a software stack*.

> You can mix the two. Dual and quad SPI begin like ordinary SPI, then turn their data wires to point the same way for a big transfer, two or four bits at a time, and then turn back. USB is in another class. It has no clock wire, it handles up to a hundred and twenty-seven devices, it carries power, and it uses nearly every one of those layers. You wouldn't write it yourself. You'd use an operating system, or a ready-made stack.

*Animation, slide S5-3 · Turning the lanes*
- Four lanes: one down, one up, two resting. On "turn", the **lane arrows painted on the snow** rotate until all four point up, and a wide load slides through. Then they turn back.
- A USB plug appears with its clothes rail from S2.5: the fully dressed message (a named callback), too wide for the lanes.

**S5.4: Easy or hard?**
- *On screen:* two columns, *easier* / *harder*: *explicit clock / implied* · *one to one / network* · *full duplex / half duplex* · *a controller / nobody in charge* · *few layers / many*.

> So you can judge a bus before you've written a line. A clock wire is easier than an agreed speed, because you know exactly when each bit arrives. One to one is easier than a network. Both ways at once is easier than taking turns. Having someone in charge is easier than arguing. And fewer layers are easier than more.

*Animation, slide S5-4 · Five toggles on a slope*
- A slope is drawn with a handle at its top corner. Five toggles sit beside it, and each one moved to *harder* tilts the slope a notch steeper. They're moved one at a time, then all back, and the slope eases flat.

**S5.5: Pause: the smart card**
- *On screen:* *half duplex · one to one · the controller sends the clock · rarely used · four or more layers*; the ring.

> Try one. You're asked to talk to a smart card. It's half duplex, one to one, and the controller provides the clock. It's fairly rare, so there's little example code. And it uses four or more of the layers. Is it closer to SPI, or to I squared C, or worse than both? <gap 4>

*Animation, slide S5-5 · The blank sign*
- The trail map from S1.4 opens again (a named callback) with its difficulty sign still blank. The five facts are written into the legend. Then it's still.

**S5.6: Answer: three times the work**
- *On screen:* *wires: between SPI and I²C* · *rare: add some* · *four layers: × 3, at least*.

> Going by the wires, it's harder than SPI, because of the turn-taking, and simpler than I squared C, because there are no addresses. Add a little because it's rare. But then the layers: four or more of them should make you multiply your estimate by three, at least. That's the point of the questions. You've never met this bus, and you already know roughly what you're in for.

*Animation, slide S5-6 · The sign fills in*
- A marker slides along a line from *SPI* to *I²C* and stops between them. It nudges right for *rare*.
- The four layers drop on one after another, and the marker is pushed off the end of the line and has to be followed by the camera. The sign on the map becomes a black diamond.

---

## S6. Getting data without waiting (~3.3 min) *[pp. 216–223, Figures 7-4 and 7-5, Table 7-2]*

**S6.1: Tell me when it's ready**
- *On screen:* *ask, ask, ask…* → *data ready line*.

> Now use it. A sensor measures something, and you want the numbers. While you're testing, just ask for them: start a measurement, then, is it ready? Is it ready? It works, and it wastes everybody's time. Many sensors have one more wire, called data ready. When there's something to read, the wire changes, and your processor gets an interrupt. Stop asking, and wait to be told.

*Animation, slide S6-1 · The oven window*
- In the valley café, a baker's oven. A blue dot walks to its window again and again, each trip leaving a track in the snow until there's a trench: *is it ready?*
- A small **timer with a ringer** is put on the oven. The dot sits down. It rings once; one trip, and the tray comes out.

**S6.2: A byte at a time**
- *On screen:* two time rails, *sensor* and *processor*: *data ready → send → swap a byte → swap a byte → done: set a flag*.

> An interrupt stops what the processor was doing to run a short piece of code. Here, data ready starts the transfer. Then, each time the transmitter runs empty, another interrupt sends the next byte, and, since this is SPI, a byte of measurement comes back in trade. After the last one, set a flag, so the main program knows the numbers are in.

*Animation, slide S6-2 · Four short visits*
- Two vertical rails with time running down. A coral arrow, *data ready*, starts it; then pairs of arrows cross between the rails, one pair per byte, each with a small notch cut out of the processor's main bar.
- The last notch raises a flag, and the main bar's next section reads *use the data*. The notches are counted: every byte cost an interruption.

**S6.3: A FIFO collects them**
- *On screen:* *FIFO: first in, first out, usually 8 or 16 bytes*; *half empty (sending) · half full (receiving)*.

> One interrupt per byte is a lot of interruptions. Many chips have a small hardware queue, called a FIFO: first in, first out. To send, you drop several bytes in, and the hardware feeds them onto the wire while you get on with something else. To receive, let them collect, then empty the lot. You choose when to be interrupted. Half empty, when sending. Half full, when receiving. Use the queue in the processor or the one in the sensor, not both.

*Animation, slide S6-3 · The lift queue*
- A **roped queue pen** with sixteen places at a lift. Dots drop in from the top in a handful, and leave at the bottom one by one at a steady pace.
- A painted line on the snow at the eighth place. When the queue shrinks back to it, a small bell-push lights up and another handful arrives just in time. The processor's dot spends the rest of its time at the café.

**S6.4: Pause: how early should it call?**
- *On screen:* *10 MHz → 1.25 MB a second → 0.8 µs a byte* · *response: up to 3 µs*; the ring.

> You want the stream never to run dry. The wire runs at ten megahertz, which takes zero point eight microseconds a byte. Your processor can take up to three microseconds to answer an interrupt. How many bytes should still be in the queue when it calls you? <gap 4>

*Animation, slide S6-4 · Where to paint the line*
- The queue pen from the side, with the painted line lifted off and hanging over it on a cord, not yet placed. Still during the countdown.

**S6.5: Answer: four. Then stop carrying**
- *On screen:* 3 ÷ 0.8 = 3.75 → **4 bytes**; *DMA: give it a pointer and a count*.

> Three divided by zero point eight is three and three quarters, so four. Now go further. Why should the processor carry the bytes at all? With direct memory access, or DMA, you hand the hardware a place in memory and a count, and walk away. It moves everything itself, and interrupts you once, at the end. It's like having someone else on the job. It takes more setting up, so it's worth it for large or constant streams.

*Animation, slide S6-5 · The goods lift*
- The painted line drops onto the fourth place, and the last dot leaves just as the next handful lands.
- The queue pen empties, and a **goods lift** opens beside it, straight from the wire to a shelf marked *memory*. `lightTrail` streaks run along it, hundreds of dots in a moment. The processor's dot isn't in the picture. One ring at the end.

**S6.6: Two buffers, taking turns**
- *On screen:* *ping-pong: hardware fills one, you use the other*.

> If the data never stops, when do you get to read it? Use two buffers. The hardware fills one while you work on the other, and then you swap. That's a ping-pong buffer. Nothing has to be copied. As long as you finish yours before the other is full, it can go on forever.

*Animation, slide S6-6 · Two hatches*
- Two serving hatches side by side in the café wall. One is open and the dot works through its tray. Behind the other, closed, dots pour in.
- When that tray fills, `venetianBlinds` closes the first hatch and opens the second, in one sweep. It happens three times, with the swaps coming at a steady beat.

**S6.7: What it's worth**
- *On screen:* a one-megabit stream, ten cycles for each interrupt:

| How | Interrupt cycles a second | Against bit-bang |
|---|---|---|
| Bit-bang | 40 million | 1 × |
| One interrupt a byte | 1.25 million | 32 × fewer |
| 16-byte FIFO, called at half | 156 thousand | 256 × fewer |
| DMA, 512 bytes | 2.4 thousand | 16,384 × fewer |

> Is it worth it? Take a stream of one million bits a second, and count only the cost of being interrupted, at a very modest ten cycles a time. By hand: forty million cycles a second. An interrupt for each byte: one and a quarter million. A queue that calls at half full: a hundred and fifty-six thousand. DMA with a five-hundred-and-twelve-byte buffer: under two and a half thousand. That's sixteen thousand times less than doing it by hand.

*Animation, slide S6-7 · Four snowballs*
- Four **snowballs** roll down, one per row, each true to scale by area. The first fills most of the frame. The second is a bowling ball, the third a marble, and the fourth needs a small pointing arrow to be seen at all.
- The snow of the first settles as the backdrop, with the other three sitting on it.

---

## S7. Round and round (~3.4 min) *[pp. 224–232, Figures 7-6 to 7-8]*

**S7.1: A queue in a circle**
- *On screen:* *producer writes · consumer reads*; pointers `write` and `read`.

> When the hardware's queue is too small, make your own in memory: a circular buffer. Something puts data in, at its own pace. Something else takes it out at its own pace, perhaps in big chunks. On average the two have to match, but from moment to moment they don't. You need a block of memory and two positions: where to write next, and where to read next. At the end, each goes back to the beginning.

*Animation, slide S7-1 · The chairlift*
- A row of eight memory cells bends round and joins its ends, and becomes a **chairlift** (R4) with eight chairs, seen from above, numbered 0 to 7.
- A coral hand marked `write` fills chairs one at a time, steadily. A blue hand marked `read` waits, then empties three at once.
- The chairs don't move; the two hands go round. This is said on screen: *nothing moves but the positions*.

**S7.2: Pause: full or empty?**
- *On screen:* two rings, both with `read = 3`, `write = 3`; the ring.

> When the buffer is empty, the two positions are equal. Now fill it completely, eight items in eight places. Where is the write position? And how will you tell the two apart? <gap 4>

*Animation, slide S7-2 · Full looks like empty*
- The empty ring with both hands at 3. A copy beside it fills chair by chair, and `radialWipe` sweeps the colour all the way round until `write` is back at 3.
- The numbers sit under both rings, identical. Then it's still.

**S7.3: Answer: leave one empty**
- *On screen:* *full when `write` is one behind `read`: 7 of 8* · *or keep a count*.

> Write has come all the way round, so it equals read again. Full looks exactly like empty. The simple fix is to leave one place unused: when write is one behind read, call it full. Eight places hold seven items. Or keep a separate count. But then both sides change the same variable, and if one of them is an interrupt, that's asking for trouble. With the gap, the writer only changes write and the reader only changes read. Each can do its job without disturbing the other, as long as each position is updated in a single step.

*Animation, slide S7-3 · The reserved seat*
- The last chair gets a **rope and a small sign**, *always empty*. The gap goes round with `read`, always just behind it.
- On "a separate count", a counter appears in the middle with both hands on its dial. They pull at once and it jams. It's taken away.

**S7.4: How much is in there?**
- *On screen:*

```c
uint16_t CBLengthData(struct sCircularBuffer *cb) {
  return (cb->write - cb->read) & (cb->size - 1);
}
```

  (5 − 6) & 7 = −1 & 7 = `1111 1111` & `0000 0111` = **7**

> How many items are waiting? Subtract read from write. But if write has already wrapped round, you get a negative number. There's a neat trick if the size is a power of two, like eight. Take five minus six. That's minus one, which a computer stores as all ones. Keep only the lowest three bits, and you have seven. Which is right: seven items. No ifs, no division, just one AND.

*Animation, slide S7-4 · The stencil*
- The ring shows `read = 6`, `write = 5`, with seven chairs filled. The subtraction happens in large digits, −1 turns into eight lit cells.
- A **card with three holes** slides over the cells. Five are covered, and the three that show read 111. They float up to the ring and count the seven chairs.

**S7.5: Writing and reading**
- *On screen:*

```c
if (CBLengthData(cb) == cb->size - 1) { return eErrorBufferFull; }
cb->buf[cb->write] = data;
cb->write = (cb->write + 1) & (cb->size - 1);   // one step
```

> Writing is three lines. If it's full, refuse. Store the item. Move write on by one, with the same AND to wrap it. Store first and move second, so the reader never sees an item that isn't there yet. Reading is the mirror image. And notice there's a decision hiding here. When you can't keep up, do you refuse the new data, or throw away the old? Either may be right. Make sure somebody chose it.

*Animation, slide S7-5 · Sit down, then raise the bar*
- Close on one chair. The item sits down first, then the `write` hand moves on. The other order is shown once as a ghost: the hand moves first, the reader reaches for the chair, and gets an empty one.
- On "a decision hiding", a full ring meets one more item. The picture splits: on the left the newcomer is turned away, and on the right the oldest is tipped out to make room.

**S7.6: Don't carry it, look at it**
- *On screen:* `free` ≤ `read` ≤ `write` round the ring; *free = 1, read = 4, write = 7: 3 in use, 3 waiting*.

> Reading this way copies each item out. Copies cost time and memory. Why not leave the data where it is? Add a third position, called free. Read moves on when you start using an item, and free moves on when you've finished with it. Now the writer stops at free, not at read. Between free and read are the items in use. Between read and write, the ones waiting. It's easiest to see on paper, so draw it.

*Animation, slide S7-6 · Two ropes*
- The ring is cut and laid out flat for a moment, as eight squares. Three arrows stand at 1, 4 and 7. Two **coloured ropes** are stretched between them: *in use* and *waiting*, three squares each.
- The worker sits *on* the chair and works there instead of carrying the item away. The `free` arrow steps up behind. The strip curls back into the ring.

**S7.7: In one end, out the other**
- *On screen:* *ADC → write · read → process → processed · DAC → free*; *amplify*.

> Put it all together with sound. A converter turns sound into numbers and writes them in at a steady rate. The processor reads a few, makes them louder, and leaves them in the same places. Another converter turns them back into sound, and frees the places behind it. Four positions, one ring, and nothing is ever copied. As long as nobody catches up with the one in front, it runs forever.

*Animation, slide S7-7 · Four on one lift*
- A small sound wave arrives at the ring from the left, chopped into dots, and goes onto the chairs. The four hands go round in order: `write`, `read`, `processed`, `free`.
- The dots grow taller as they pass the middle pair, and a taller wave leaves on the right. The ring makes a full turn and a half. The hands bunch and stretch but never pass each other.

---

## S8. Close (~0.9 min) *[p. 233]*

**S8.1: Choosing the processor**
- *On screen:* *What's the bottleneck today? · How much data, how fast? · What will change? · How many, at what cost? · How long will the part be sold?*

> All this matters most when you're choosing the processor. Start with questions. What's holding the current design back? How much data moves, and how fast? What might change before you ship? Often, what you need isn't a faster processor, but one whose hardware does the carrying. Pick a part that plenty of people use, that isn't about to be discontinued, and that has bigger and smaller relatives.

*Animation, slide S8-1 · A family portrait*
- A row of chips, small to large, with the same outline, stand for a **group photo**. The one in the middle is circled, and there's room on either side. One at the edge, in an old-fashioned grey, is fading out of the picture.

**S8.2: Keep the bytes moving**
- *On screen:* *Who keeps time? · Whose turn? · How many wires, how many devices? · How fast, how far?* Then *collect, interrupt rarely, don't copy*.

> So there's no best bus. Ask who keeps time, whose turn it is, how many wires, how many devices, how fast and how far, and the next one you meet will be a new set of answers to old questions. Then let the hardware collect the data, interrupt rarely, and don't copy what you can leave in place. That's how you keep the bytes moving.

*Animation, slide S8-2 · Last run*
- The whole hill from S0.1 again, now with every way down running at its own pace: the single track, the funicular, the two-wire line, the eight lanes, and the chairlift going round.
- The lights go off one by one from the bottom up, until only the chairlift is turning, with the title over it.

---

## Appendix A: Corrections and checks

1. **The long version of the length function is wrong (correction).** For a wrapped buffer the source returns `(size − write) + read`. It should be `(size − read) + write`. With size 8, write 3, read 7, the source's version gives 12 and the right answer is 4. Its comment has the two parts swapped as well. The video shows only the one-line version, which is right for all 64 positions (checked).
2. **Putting a byte on a port (correction).** `P1OUT |= data & 0xFF` can set bits but never clear them, so old ones stay. The video clears first (S5.2).
3. **The parallel write loop (correction).** The source's steps end "go to step 2", which skips lowering the write line, so only the first byte would get an edge. The video goes back to step 1.
4. **Bit order.** The source's `Hello` trace is drawn most significant bit first, with no start or stop bits. A UART sends the least significant bit first, and adds both. `U` still alternates either way round. S2.6 carries a small on-screen note.
5. **I²C throughput (correction).** The source gives 12.5 KB a second at 100 kb a second and calls the overhead negligible for large transfers. But every byte has an acknowledge bit, so it's nine clocks a byte: about 11.1 KB a second. The video says "about eleven".
6. **SPI and the screen.** The source says 105.5 Mb a second is faster than SPI can manage, but elsewhere gives SPI up to 100 MHz. The video says "more than one wire can comfortably carry".
7. **USB top speed** is given as 4,000 Mb a second. The signalling rate of that generation is 5,000, and there are faster ones. The video gives no speeds.
8. **UART expansion** has a typo in the source ("received/transmitter"). Not shown.
9. **Adding `free` changes the writer.** Once there's a third position, the "full" test has to compare `write` with `free`, not `read`. The source doesn't say so; S7.6 does.
10. **The FIFO sum:** 3 µs ÷ 0.8 µs = 3.75, rounded up to 4.
11. **The comparison table:** all four rows and all four ratios recomputed. The source's "more than 16,000 times" is exactly 16,384. The comparison counts only the interrupts' own cost.
12. **The screen sum** uses 1,024-byte kilobytes, as the source does: 450 KB, 13.2 MB a second, 105.5 Mb a second.
13. **Baking, the café, the snowballs and everything else from the hill** are illustrations.
14. **Left out:** named standards documents, named websites and blog posts, the Morse-code aside, Unicode, the DTE/DCE naming, the Xon/Xoff and RTS/CTS flow-control options, and RS-485 (named in Appendix D as an optional extra).

## Appendix B: Spoken forms (ElevenLabs)

| Written | Narration spelling |
|---|---|
| UART | "you-art" |
| SPI | "spy" |
| I²C | "I squared C" |
| TX, RX | "transmit", "receive" |
| 8N1 | "eight N one" |
| RS-232 | "R S two thirty-two" |
| TCP, IP | "T C P", "I P" |
| MISO, MOSI, SCK, CS | on screen only |
| ACK | "acknowledge" |
| 0xFF, 0x48 | "hex F F", "hex forty-eight" |
| FIFO | "fie-foe" (pretest) |
| DMA | "D M A" |
| µs | "microseconds" |
| ADC, DAC | "converter" |

## Appendix C: Build plan

- Current Remotion layout, script as data with `{cue}` marks and `<gap 4>` at the four pauses.
- Build the waveform component first. It takes a list of bits and draws the trace, so no waveform is drawn by hand.
- Build the ring from the same positions the Python model uses, so the hands are always right.
- Look at every `@end` frame with real timing before the full render.

## Appendix D: Decisions

- **Title.** *Keep the Bytes Moving* is a working title. Alternatives: *Whose Clock, Whose Turn?*; *How Many Wires?*
- **One video or two.** It splits cleanly after S5 into *Whose Clock, Whose Turn?* (the buses) and *Keep the Bytes Moving* (the buffers). They would run about 12 and 8 minutes. Recommended: keep it as one.
- **MISO and MOSI.** Keep the letters on screen, since every datasheet has them, with the modern expansions (recommended).
- **Optional extra:** RS-485 as a second exercise after the smart card (~25 s). Left out to keep one pause per idea.
- **Cuts if time is short,** in order: S2.5 cut to two sentences (~25 s); S4.3 (~25 s); S5.3 (~35 s); S8.1 (~30 s).

## Appendix E: Coverage of the source

| Source | Beats |
|---|---|
| p. 202 which is best; serial defined | S0.1, S1.1 |
| pp. 202–203 clock, symmetry, duplex, the question list | S1.2–S1.4 |
| pp. 203–204 line counts (Fig. 7-1) | R3 and each bus's first beat |
| p. 205 TTL serial, 8N1, baud, throughput | S2.1–S2.3 |
| pp. 205–206 RS-232 (Fig. 7-2) | S2.4 |
| pp. 207–208 layers (Table 7-1) | S2.5 |
| pp. 215–216 ASCII (Fig. 7-3) | S2.6 |
| pp. 209–210 SPI, bit-bang box | S3.1–S3.4 |
| p. 211 I²C | S4.1, S4.2 |
| pp. 211–212 1-wire | S4.3 |
| pp. 212–213 parallel, dual and quad SPI, USB | S5.1–S5.3 |
| pp. 213–214 other protocols | S5.4–S5.6 |
| pp. 216–218 data ready with SPI (Fig. 7-4) | S6.1, S6.2 |
| p. 219 FIFO | S6.3–S6.5 |
| pp. 219–222 DMA, ping-pong (Fig. 7-5) | S6.5, S6.6 |
| pp. 223–224 comparison (Table 7-2) | S6.7 |
| pp. 224–229 circular buffers, two's complement (Fig. 7-6) | S7.1–S7.5 |
| pp. 230–232 extra pointers (Figs. 7-7, 7-8) | S7.6, S7.7 |
| p. 232 further reading | left out |
| p. 233 choosing a processor | S8.1 |
